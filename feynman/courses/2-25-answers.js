Feynman.add('2-25', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 5,
  "why": "<p>Test the same quantity in a second inertial frame. For a boost along <span class=\"fl-inline\">x</span>, the temporal and longitudinal components must mix in the prescribed way, with the transverse components unchanged.</p><span class=\"fl-display\">A'^0=\\gamma(A^0-\\beta A^1)</span><span class=\"fl-display\">A'^1=\\gamma(A^1-\\beta A^0)</span><p>Knowing four numbers in one frame alone gives no information about this test.</p>",
  "other": {
   "A": "<p>A four-position provides a counterexample. Boost an event with <span class=\"fl-inline\">x=0</span> and <span class=\"fl-inline\">t\\ne0</span> along <span class=\"fl-inline\">x</span> to obtain <span class=\"fl-inline\">x'=-\\gamma vt</span>, while the spacetime interval stays fixed.</p>",
   "B": "<p>The energy and three temperatures measured in a lab also give four numbers. The list alone supplies no transformation law for those entries.</p>",
   "D": "<p>This only checks rotations. The three spatial components must also mix with the time component under boosts in the prescribed way.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 5,
  "why": "<p>Resolve the spatial displacement into components along and across the frame velocity. A pure boost along <span class=\"fl-inline\">x</span> acts in the <span class=\"fl-inline\">ct,x</span> plane. The two axes transverse to it satisfy <span class=\"fl-inline\">y'=y</span> and <span class=\"fl-inline\">z'=z</span>.</p>",
  "other": {
   "A": "<p>These are exactly the components that mix. A point fixed at <span class=\"fl-inline\">x=0</span> in the lab moves to <span class=\"fl-inline\">x'=-\\gamma vt</span> on a boosted coordinate grid.</p>",
   "B": "<p>Although <span class=\"fl-inline\">y'=y</span>, the time coordinate is <span class=\"fl-inline\">ct'=\\gamma(ct-\\beta x)</span>. Simultaneous events at different <span class=\"fl-inline\">x</span> can acquire different times.</p>",
   "C": "<p>An unchanged interval does not require unchanged coordinates. Pairs of events can have different time and space separations with the same difference of squares.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 6,
  "why": "<p>Put <span class=\"fl-inline\">\\beta=v/c</span>. The boost leaves the interval invariant only when <span class=\"fl-inline\">\\gamma^2(1-\\beta^2)=1</span>. The positive root gives <span class=\"fl-inline\">\\gamma=1</span> at rest and grows as <span class=\"fl-inline\">v</span> approaches <span class=\"fl-inline\">c</span>.</p>",
  "other": {
   "B": "<p>This would diverge at rest. A zero-speed boost is the identity and must give <span class=\"fl-inline\">\\gamma=1</span>.</p>",
   "C": "<p>The first correction at low speed looks right, but squaring and multiplying by <span class=\"fl-inline\">1-\\beta^2</span> gives <span class=\"fl-inline\">1-\\beta^4</span>. An exact boost must give one.</p>",
   "D": "<p>This is <span class=\"fl-inline\">1/\\gamma^2</span>. It tends to zero toward the light speed limit, whereas the time-dilation factor grows.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 6,
  "why": "<p>Differentiating a four-vector preserves its transformation law if every observer divides by the same increment. The proper time <span class=\"fl-inline\">d\\tau</span> of a massive particle is such an increment. A lab time interval <span class=\"fl-inline\">dt=\\gamma\\,d\\tau</span> depends on the observer.</p>",
  "other": {
   "A": "<p>Both <span class=\"fl-inline\">dt</span> and <span class=\"fl-inline\">d\\tau</span> have units of seconds. What matters is whether every observer uses the same value for the increment.</p>",
   "C": "<p>A future-directed massive particle advances in time in every inertial frame, even while accelerating. Different observers disagree on the size of that advance.</p>",
   "D": "<p>The derivative <span class=\"fl-inline\">d\\mathbf x/dt</span> is the ordinary velocity in that frame. Its transformation law includes a change of denominator when the observer changes.</p>"
  }
 },
 "MCQ-05": {
  "answer": "A",
  "page": 7,
  "why": "<p>For a massive particle <span class=\"fl-inline\">dt/d\\tau=\\gamma</span>. Differentiating all four coordinates along the worldline introduces this same factor in both time and space components.</p><span class=\"fl-display\">U^\\mu=\\frac{dx^\\mu}{dt}\\frac{dt}{d\\tau}=\\gamma(c,\\mathbf v)</span>",
  "other": {
   "B": "<p>The spatial derivative must use the same clock as the time derivative. Using <span class=\"fl-inline\">d\\mathbf x/dt</span> rather than <span class=\"fl-inline\">d\\mathbf x/d\\tau</span> loses the spatial factor <span class=\"fl-inline\">\\gamma</span>.</p>",
   "C": "<p>This is <span class=\"fl-inline\">dx^\\mu/dt</span>. Its square is <span class=\"fl-inline\">c^2-v^2</span>, so it cannot be the normalized four-velocity for observers measuring different speeds.</p>",
   "D": "<p>The time component is <span class=\"fl-inline\">d(ct)/d\\tau=c\\,dt/d\\tau</span>. Keeping it fixed at <span class=\"fl-inline\">c</span> would fail the rest-frame norm test for a moving particle.</p>"
  }
 },
 "MCQ-06": {
  "answer": "D",
  "page": 7,
  "why": "<p>Lowering the spatial indices changes their signs in the chosen metric. Contract with the original four-velocity and cancel the speed dependence.</p><span class=\"fl-display\">U^\\mu U_\\mu=\\gamma^2(c^2-v^2)=c^2</span><p>The value is the same as in the instantaneous rest frame.</p>",
  "other": {
   "A": "<p>Both copies of <span class=\"fl-inline\">U</span> supply a factor of <span class=\"fl-inline\">\\gamma</span> in the contraction. The product is <span class=\"fl-inline\">\\gamma^2(c^2-v^2)</span>, where both factors cancel the speed dependence.</p>",
   "B": "<p>A zero spacetime square characterizes a null direction. A massive particle's four-velocity is timelike and reduces to <span class=\"fl-inline\">(c,\\mathbf0)</span> in its rest frame.</p>",
   "C": "<p>Compare in the particle's rest frame. The three-speed there vanishes but the time component of the four-velocity is <span class=\"fl-inline\">c</span>, giving a nonzero square.</p>"
  }
 },
 "MCQ-07": {
  "answer": "B",
  "page": 8,
  "why": "<p>Multiply <span class=\"fl-inline\">U^\\mu=\\gamma(c,\\mathbf v)</span> by the invariant mass. The first entry is <span class=\"fl-inline\">\\gamma mc=E/c</span> and the spatial entries are <span class=\"fl-inline\">\\gamma m\\mathbf v=\\mathbf p</span>. Every entry has units of momentum.</p>",
  "other": {
   "A": "<p>This omits <span class=\"fl-inline\">\\gamma</span> in the spatial entries. For a fast particle the lab three-momentum is <span class=\"fl-inline\">\\gamma m\\mathbf v</span>.</p>",
   "C": "<p>The time entry would equal its rest value in every frame. A boost of a resting particle multiplies that component by <span class=\"fl-inline\">\\gamma</span>.</p>",
   "D": "<p>These entries have common energy units and form the scaled four-vector <span class=\"fl-inline\">cP^\\mu</span>. The definition <span class=\"fl-inline\">mU^\\mu</span> requires momentum units.</p>"
  }
 },
 "MCQ-08": {
  "answer": "D",
  "page": 8,
  "why": "<p>The invariant square is <span class=\"fl-inline\">P^\\mu P_\\mu=m^2c^2</span>. Subtract the spatial momentum squared from <span class=\"fl-inline\">(E/c)^2</span> and multiply through by <span class=\"fl-inline\">c^2</span>.</p><span class=\"fl-display\">E^2-p^2c^2=m^2c^4</span><p>At zero momentum the positive-energy root is the rest energy.</p>",
  "other": {
   "A": "<p>The proposed relation would give kinetic energy <span class=\"fl-inline\">pc</span> even for a slow massive particle. At low speed the leading kinetic energy is <span class=\"fl-inline\">p^2/(2m)</span>.</p>",
   "B": "<p>This applies at rest. In a frame with nonzero <span class=\"fl-inline\">\\mathbf p</span>, the total energy must exceed the rest energy for a massive particle.</p>",
   "C": "<p>A plus sign would force the energy to decrease as momentum increases. It also fails the massless limit, where a nonzero light pulse has <span class=\"fl-inline\">E=pc</span>.</p>"
  }
 },
 "MCQ-09": {
  "answer": "C",
  "page": 9,
  "why": "<p>Write the incoming and outgoing totals as four-vectors. Equality of the time components conserves total energy, and equality of the spatial entries conserves momentum separately along <span class=\"fl-inline\">x</span>, <span class=\"fl-inline\">y</span> and <span class=\"fl-inline\">z</span>.</p><span class=\"fl-display\">\\sum_{\\rm in}P^\\mu=\\sum_{\\rm out}P^\\mu</span><p>In a collision, kinetic energy can become internal energy while all four equations still hold.</p>",
  "other": {
   "A": "<p>In a perfectly inelastic collision some initial kinetic energy becomes internal energy. The total energy, including that internal contribution, still enters the conserved time component.</p>",
   "B": "<p>A reversal preserves the magnitude of momentum while changing its vector. Conservation in an isolated system requires equality of all three summed spatial components.</p>",
   "D": "<p>In a reaction producing new particles, the sum of rest masses can increase at the expense of kinetic energy. The conserved time component includes both.</p>"
  }
 },
 "MCQ-10": {
  "answer": "D",
  "page": 9,
  "why": "<p>Lowering the index on <span class=\"fl-inline\">B</span> with the specified metric changes the signs of the three spatial entries. Contracting with <span class=\"fl-inline\">A^\\mu</span> therefore gives</p><span class=\"fl-display\">A^\\mu B_\\mu=A^0B^0-\\mathbf A\\cdot\\mathbf B .</span><p>The spatial dot product on the right is the ordinary three-dimensional one.</p>",
  "other": {
   "A": "<p>This corresponds to the opposite metric convention. In the given signature a vector with only a nonzero time component has positive square.</p>",
   "B": "<p>An all-positive Euclidean sum would give a nonzero square to a lightlike displacement with <span class=\"fl-inline\">c|\\Delta t|=|\\Delta\\mathbf x|</span>. The time and space contributions must cancel there.</p>",
   "C": "<p>This assumes parallel spatial vectors. Their relative angle matters, so the spatial term must contain the factor <span class=\"fl-inline\">\\cos\\theta</span>.</p>"
  }
 },
 "MCQ-11": {
  "answer": "D",
  "page": 10,
  "why": "<p>A vacuum light signal travels distance <span class=\"fl-inline\">c|\\Delta t|</span> between the events. Squaring this relation makes the time and spatial contributions equal, so the interval vanishes.</p><span class=\"fl-display\">c^2\\Delta t^2-|\\Delta\\mathbf x|^2=0</span>",
  "other": {
   "A": "<p>The spatial separation then exceeds the distance light could cover in the elapsed time. Such events lie outside one another's light cone.</p>",
   "B": "<p>Light has time to cover more than the separation. A slower massive particle could connect the events, which makes the interval timelike.</p>",
   "C": "<p>Distinct simultaneous events have a negative interval in this signature. Their time separation can change sign under boosts, whereas a light signal always advances in time under ordinary boosts.</p>"
  }
 },
 "MCQ-12": {
  "answer": "D",
  "page": 10,
  "why": "<p>In a frame where these events are simultaneous, their interval is <span class=\"fl-inline\">-|\\Delta\\mathbf x|^2&lt;0</span> in the time-positive convention. A boost can reverse their temporal order while preserving this negative value.</p>",
  "other": {
   "A": "<p>Even a boost arbitrarily close to <span class=\"fl-inline\">c</span> preserves the difference <span class=\"fl-inline\">c^2\\Delta t^2-|\\Delta\\mathbf x|^2</span>. The individual terms may grow very large together.</p>",
   "B": "<p>A reversal of order is possible precisely because the separation is spacelike. It changes <span class=\"fl-inline\">\\Delta t</span> through zero while leaving the negative interval fixed.</p>",
   "C": "<p>In that frame the interval reduces to <span class=\"fl-inline\">-|\\Delta\\mathbf x'|^2</span>. The events are still separated in space, so the result is strictly negative.</p>"
  }
 },
 "MCQ-13": {
  "answer": "C",
  "page": 11,
  "why": "<p>In the center-of-momentum frame the total momentum vanishes. For massive products each energy <span class=\"fl-inline\">\\sqrt{m_i^2c^4+p_i^2c^2}</span> is smallest at zero momentum. All these minima can occur together at threshold, leaving no relative kinetic energy.</p>",
  "other": {
   "A": "<p>A pair with opposite nonzero momenta leaves the vector sum zero but adds kinetic energy to both particles. Threshold requires the minimum energy as well.</p>",
   "B": "<p>The laboratory may have nonzero total incoming momentum. In that case the products share the center-of-momentum velocity in the lab even when their relative velocities vanish.</p>",
   "D": "<p>Giving it momentum requires other products to recoil in this frame. Both contributions increase the final energy above the minimum.</p>"
  }
 },
 "MCQ-14": {
  "answer": "A",
  "page": 11,
  "why": "<p>In the given frame <span class=\"fl-inline\">\\mathbf p_1+\\mathbf p_2=0</span>, so the total energy is <span class=\"fl-inline\">Mc^2</span>. For equal rest masses <span class=\"fl-inline\">m</span> and individual momentum magnitudes <span class=\"fl-inline\">p</span>, it is</p><span class=\"fl-display\">Mc^2=2\\sqrt{m^2c^4+p^2c^2}.</span><p>For <span class=\"fl-inline\">p=mc</span> this gives <span class=\"fl-inline\">M=2\\sqrt2\\,m</span>. More generally the center-of-momentum energy includes both internal motion and interactions. Binding can lower a system's mass below the sum of its free-particle masses.</p>",
  "other": {
   "B": "<p>The momenta cancel as vectors. Each particle's energy still contains the square of its individual momentum and exceeds its rest energy.</p>",
   "C": "<p>Equal and opposite momenta identify exactly that frame. In it the total energy divided by <span class=\"fl-inline\">c^2</span> gives the mass of the pair.</p>",
   "D": "<p>Boosting one free particle changes its energy and momentum together while leaving its rest mass fixed. The extra energy here belongs to motion inside the pair.</p>"
  }
 },
 "MCQ-15": {
  "answer": "A",
  "page": 12,
  "why": "<p>In the lab the stationary target contributes one rest energy and zero momentum. The initial invariant is <span class=\"fl-inline\">(E_{\\rm beam}+m_pc^2)^2-p_{\\rm beam}^2c^2</span>. Insert <span class=\"fl-inline\">E_{\\rm beam}^2-p_{\\rm beam}^2c^2=m_p^2c^4</span>. At threshold the four final particles have minimum combined energy <span class=\"fl-inline\">4m_pc^2</span> in their center-of-momentum frame. Equating squared energies gives</p><span class=\"fl-display\">2m_p^2c^4+2m_pc^2E_{\\rm beam}=16m_p^2c^4.</span><p>Thus <span class=\"fl-inline\">E_{\\rm beam}=7m_pc^2</span>. Removing the incident proton's rest energy leaves <span class=\"fl-inline\">6m_pc^2</span> of kinetic energy.</p><p>Check the lab motion. The total energy is <span class=\"fl-inline\">8m_pc^2</span> and the final invariant mass is <span class=\"fl-inline\">4m_p</span>, so the products move together with <span class=\"fl-inline\">\\gamma=2</span>. Their combined kinetic energy of <span class=\"fl-inline\">4m_pc^2</span> accounts for the rest of the incident energy after the pair is created.</p>",
  "other": {
   "B": "<p>This is <span class=\"fl-inline\">E_{\\rm beam}</span> including the incident proton's own rest energy. Subtracting <span class=\"fl-inline\">m_pc^2</span> converts from the total to the requested kinetic energy.</p>",
   "C": "<p>This supplies just the new pair's rest energy. In the fixed-target lab the four products must also carry the initial beam momentum, so some energy remains in collective motion.</p>",
   "D": "<p>This is the minimum total energy of the four final particles in their center-of-momentum frame. The incident kinetic energy is specified in the lab, which moves relative to that frame.</p>"
  }
 },
 "MCQ-16": {
  "answer": "B",
  "page": 12,
  "why": "<p>Expand one contraction in each convention. For example <span class=\"fl-inline\">P^\\mu P_\\mu</span> becomes <span class=\"fl-inline\">m^2c^2</span> with time positive and <span class=\"fl-inline\">-m^2c^2</span> with time negative. Expanding both gives the same measured relation <span class=\"fl-inline\">E^2=p^2c^2+m^2c^4</span>.</p>",
  "other": {
   "A": "<p>A massive particle's momentum has a positive square in the time-positive convention and a negative square in the time-negative one. Treating either sign as a magnitude can obscure the difference from a spacelike vector.</p>",
   "C": "<p>Both contractions use the same metric in a given convention. Changing only the interval breaks the connection <span class=\"fl-inline\">P^\\mu=m\\,dx^\\mu/d\\tau</span> between the two squares.</p>",
   "D": "<p>Contracting two four-gradients with a Euclidean metric produces a plus sign between time and space derivatives. A traveling vacuum wave would then fail the wave equation.</p>"
  }
 },
 "MCQ-17": {
  "answer": "B",
  "page": 13,
  "why": "<p>Begin with the coordinate derivative <span class=\"fl-inline\">\\partial_\\mu=(c^{-1}\\partial_t,\\nabla)</span>. Raising the index with <span class=\"fl-inline\">\\eta^{\\mu\\nu}</span> preserves the time entry and multiplies each of the three spatial entries by <span class=\"fl-inline\">-1</span>.</p>",
  "other": {
   "A": "<p>Apply this operator to <span class=\"fl-inline\">f=ct</span>. It would give zero for the entire gradient, although differentiating with respect to <span class=\"fl-inline\">x^0</span> must return one.</p>",
   "C": "<p>These are the components of <span class=\"fl-inline\">\\partial_\\mu</span>. Raising the spatial indices reverses their signs in the stated signature.</p>",
   "D": "<p>The chain rule gives <span class=\"fl-inline\">\\partial/\\partial(ct)=c^{-1}\\partial_t</span>. Multiplying by <span class=\"fl-inline\">c</span> would also leave the temporal derivative with different units from the spatial ones.</p>"
  }
 },
 "MCQ-18": {
  "answer": "C",
  "page": 13,
  "why": "<p>Expanding the contraction gives the differential continuity equation. A region with positive net outward current loses charge at the corresponding rate.</p><span class=\"fl-display\">\\partial_\\mu J^\\mu=\\partial_t\\rho+\\nabla\\cdot\\mathbf J=0</span>",
  "other": {
   "A": "<p>The Lorenz condition has the same contraction pattern with <span class=\"fl-inline\">A^\\mu</span> in place of <span class=\"fl-inline\">J^\\mu</span>. The current equation restricts physical sources independently of the gauge.</p>",
   "B": "<p>A vacuum wave equation involves second derivatives of a propagating quantity. Here the two terms are first derivatives of charge and current densities.</p>",
   "D": "<p>A static nonuniform charge distribution with <span class=\"fl-inline\">\\mathbf J=0</span> satisfies the equation. The continuity law constrains how the charge density changes, without fixing its absolute value.</p>"
  }
 },
 "MCQ-19": {
  "answer": "D",
  "page": 14,
  "why": "<p>The time coordinate is <span class=\"fl-inline\">ct</span>. Differentiating the time component of the current therefore divides the time derivative by <span class=\"fl-inline\">c</span>, canceling the factor carried by the density.</p><span class=\"fl-display\">\\partial_0J^0=\\frac1c\\partial_t(c\\rho)=\\partial_t\\rho</span>",
  "other": {
   "A": "<p>The derivative with respect to <span class=\"fl-inline\">ct</span> contributes <span class=\"fl-inline\">1/c</span>, while <span class=\"fl-inline\">J^0</span> contributes <span class=\"fl-inline\">c</span>. Multiplying by <span class=\"fl-inline\">c</span> at both stages would introduce this spurious square.</p>",
   "B": "<p>This applies the correct time derivative to <span class=\"fl-inline\">\\rho</span> alone. The four-current uses <span class=\"fl-inline\">c\\rho</span> to match the units of its spatial entries.</p>",
   "C": "<p>The coordinate derivative <span class=\"fl-inline\">\\partial_0</span> acts on the upper component <span class=\"fl-inline\">J^0</span> directly. There is no sign change, and positive current divergence must give negative charge accumulation.</p>"
  }
 },
 "MCQ-20": {
  "answer": "B",
  "page": 14,
  "why": "<p>Contract the lower-index gradient with its raised version. Both time derivatives bring a factor <span class=\"fl-inline\">1/c</span> and the spatial derivatives give the negative Laplacian.</p><span class=\"fl-display\">\\mathcal D=\\partial_\\mu\\partial^\\mu=\\frac1{c^2}\\partial_t^2-\\nabla^2</span>",
  "other": {
   "A": "<p>This is the negative of the contraction for the stated signature. It is a useful alternate convention only when the source equation has its sign changed too.</p>",
   "C": "<p>Two four-derivatives supply two time derivatives. This version combines inverse-length and inverse-length-squared terms.</p>",
   "D": "<p>For <span class=\"fl-inline\">f(x-ct)</span> both positive second derivatives contribute the same <span class=\"fl-inline\">f''</span>. Adding them would leave <span class=\"fl-inline\">2f''</span> instead of annihilating a traveling wave.</p>"
  }
 },
 "MCQ-21": {
  "answer": "C",
  "page": 15,
  "why": "<p>An overall sign change multiplies the entire wave equation by <span class=\"fl-inline\">-1</span>. If <span class=\"fl-inline\">\\mathcal D\\phi=\\rho/\\epsilon_0</span> and <span class=\"fl-inline\">\\mathcal D'=-\\mathcal D</span>, the same physical potential obeys <span class=\"fl-inline\">\\mathcal D'\\phi=-\\rho/\\epsilon_0</span>. The source sign must change with the operator.</p>",
  "other": {
   "A": "<p>Rotating axes changes the individual second derivatives but leaves their spatial sum fixed. It cannot reverse the sign of the time term either.</p>",
   "B": "<p>Changing units can move factors of <span class=\"fl-inline\">c</span> into a coordinate definition. A choice between seconds and meters does not reverse the sign of the entire operator.</p>",
   "D": "<p>Multiplying both sides of an equation by <span class=\"fl-inline\">-1</span> leaves its solutions unchanged. Compare the sign of the source with that of the wave operator before drawing a conclusion.</p>"
  }
 },
 "MCQ-22": {
  "answer": "A",
  "page": 15,
  "why": "<p>Each time derivative contributes <span class=\"fl-inline\">-i\\omega</span> and each spatial derivative contributes <span class=\"fl-inline\">ik_j</span>. The Laplacian therefore gives <span class=\"fl-inline\">-k^2</span> times the wave. Subtracting that Laplacian gives</p><span class=\"fl-display\">\\mathcal D\\psi=(k^2-\\omega^2/c^2)\\psi .</span><p>This vanishes when <span class=\"fl-inline\">\\omega^2=c^2k^2</span>.</p>",
  "other": {
   "B": "<p>Only modes satisfying <span class=\"fl-inline\">\\omega^2=c^2k^2</span> solve the homogeneous vacuum equation. An arbitrary exponential can have frequency and wave number chosen independently.</p>",
   "C": "<p>Twice differentiating the spatial exponential gives <span class=\"fl-inline\">-k^2\\psi</span>. The operator subtracts that Laplacian, changing the contribution to <span class=\"fl-inline\">+k^2\\psi</span>.</p>",
   "D": "<p>This is the eigenvalue for the negative of the operator given here. A purely temporal oscillation with <span class=\"fl-inline\">k=0</span> has negative eigenvalue in the stated convention.</p>"
  }
 },
 "MCQ-23": {
  "answer": "C",
  "page": 16,
  "why": "<p>Adding a free wave to a particular solution preserves the same linear sourced wave equation. Initial data and the incoming radiation condition determine which of these fields describes the experiment.</p>",
  "other": {
   "A": "<p>The same conserved current sources both fields. Its divergence is zero even after a free transverse wave has been added.</p>",
   "B": "<p>Changing convention reverses matching signs in the operator and source. It does not distinguish an incoming pulse from an outgoing one.</p>",
   "D": "<p>The retarded solution and a solution with a free incident wave both transform as four-potentials. Covariance leaves the physical preparation to be specified.</p>"
  }
 },
 "MCQ-24": {
  "answer": "D",
  "page": 16,
  "why": "<p>Multiplying <span class=\"fl-inline\">\\rho</span> in coulombs per cubic meter by <span class=\"fl-inline\">c</span> gives amperes per square meter, just like <span class=\"fl-inline\">\\mathbf J</span>. This choice also turns the four-divergence into the familiar charge balance.</p>",
  "other": {
   "A": "<p>The time derivative then produces <span class=\"fl-inline\">\\partial_t\\rho/c</span>, whose units differ from those of <span class=\"fl-inline\">\\nabla\\cdot\\mathbf J</span>. The density entry needs one power of speed.</p>",
   "B": "<p>Those are the lowered components for the time-positive signature. Contracting them as upper components would reverse the sign of the divergence in the continuity equation.</p>",
   "C": "<p>With this time component the contraction forces <span class=\"fl-inline\">\\nabla\\cdot\\mathbf J=0</span>, excluding accumulation at locations such as a charging capacitor plate.</p>"
  }
 },
 "MCQ-25": {
  "answer": "A",
  "page": 17,
  "why": "<p>The two terms in <span class=\"fl-inline\">\\mathbf E=-\\nabla\\phi-\\partial_t\\mathbf A</span> have equal units. Thus <span class=\"fl-inline\">\\mathbf A</span> has units of volt-seconds per meter, which are also the units of <span class=\"fl-inline\">\\phi/c</span>.</p>",
  "other": {
   "B": "<p>From <span class=\"fl-inline\">\\partial_t\\mathbf A</span> in the electric field, <span class=\"fl-inline\">[\\mathbf A]=\\mathrm{V\\,s/m}</span>. Multiplying volts by speed puts the time and length factors on the wrong sides.</p>",
   "C": "<p>The two types of potential have different SI units. The shorthand with <span class=\"fl-inline\">c=1</span> hides the speed conversion in the time component.</p>",
   "D": "<p>The Lorenz condition contains two inverse powers of <span class=\"fl-inline\">c</span>, but one comes from the time derivative <span class=\"fl-inline\">\\partial_0</span>. Only the other belongs in the potential.</p>"
  }
 },
 "MCQ-26": {
  "answer": "B",
  "page": 17,
  "why": "<p>Defining the magnetic field as a curl makes its divergence vanish. For the electric field the scalar gradient has zero curl, while the vector-potential derivative supplies Faraday's law.</p><span class=\"fl-display\">\\nabla\\times\\mathbf E=-\\partial_t(\\nabla\\times\\mathbf A)=-\\partial_t\\mathbf B</span>",
  "other": {
   "A": "<p>The curl of this electric field is <span class=\"fl-inline\">+\\partial_t\\mathbf B</span>. The sign of the induced circulation must oppose the increasing magnetic flux.</p>",
   "C": "<p>A gradient has zero curl. This retains the electrostatic expression even when a changing magnetic field requires a nonzero electric curl.</p>",
   "D": "<p>Taking the curl would miss this sign error. In the static limit a positive charge would be pushed toward higher electric potential.</p>"
  }
 },
 "MCQ-27": {
  "answer": "C",
  "page": 18,
  "why": "<p>For a smooth function <span class=\"fl-inline\">\\chi</span>, add <span class=\"fl-inline\">\\nabla\\chi</span> to <span class=\"fl-inline\">\\mathbf A</span> and subtract <span class=\"fl-inline\">\\partial_t\\chi</span> from <span class=\"fl-inline\">\\phi</span>. The curl of the added gradient vanishes, and the two electric contributions cancel because spatial and time derivatives commute.</p>",
  "other": {
   "A": "<p>If <span class=\"fl-inline\">\\mathbf A</span> vanishes throughout an open region then its curl must vanish there too. A gauge choice cannot remove an existing magnetic field.</p>",
   "B": "<p>The scalar potential changes together with the vector potential. The two additional electric gradient terms have opposite signs and cancel.</p>",
   "D": "<p>A transverse boost of a purely electric field can give a nonzero magnetic field. A gauge change leaves both measured fields the same for a given observer.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 18,
  "why": "<p>Contract <span class=\"fl-inline\">\\partial_\\mu=(c^{-1}\\partial_t,\\nabla)</span> with <span class=\"fl-inline\">A^\\mu=(\\phi/c,\\mathbf A)</span>. One inverse power of <span class=\"fl-inline\">c</span> comes from each temporal component. Setting the contraction to zero gives</p><span class=\"fl-display\">\\frac{1}{c^2}\\partial_t\\phi+\\nabla\\cdot\\mathbf A=0.</span>",
  "other": {
   "A": "<p>Multiply the four-divergence condition by <span class=\"fl-inline\">c^2</span>. The two terms then have the same relative sign, since <span class=\"fl-inline\">\\partial_\\mu</span> here has positive spatial derivatives contracted with <span class=\"fl-inline\">A^\\mu</span>.</p>",
   "C": "<p>This is the Coulomb gauge. It agrees with the Lorenz condition in the special case of a time-independent scalar potential.</p>",
   "D": "<p>This forces the magnetic field to vanish. The Lorenz gauge can be used with a nonzero magnetic field.</p>"
  }
 },
 "MCQ-29": {
  "answer": "D",
  "page": 19,
  "why": "<p>The condition <span class=\"fl-inline\">\\partial_\\mu A^\\mu=0</span> sets a Lorentz scalar to zero. It removes the coupling through the four-divergence, leaving each potential component to obey its own wave equation with the corresponding current component as source.</p>",
  "other": {
   "A": "<p>A sourceless transverse plane wave can obey this gauge. Initial conditions are still needed to decide whether that free wave is present.</p>",
   "B": "<p>A gauge function obeying the homogeneous wave equation can still change the displayed potentials. The same physical fields can therefore have multiple representatives in Lorenz gauge.</p>",
   "C": "<p>Taking the divergence of the potential wave equation and imposing the gauge gives <span class=\"fl-inline\">\\partial_\\mu J^\\mu=0</span>. Charge conservation is a compatibility requirement.</p>"
  }
 },
 "MCQ-30": {
  "answer": "D",
  "page": 19,
  "why": "<p>Check the time component. Substituting <span class=\"fl-inline\">A^0=\\phi/c</span> and <span class=\"fl-inline\">J^0=c\\rho</span> gives <span class=\"fl-inline\">\\mathcal D\\phi=\\rho/\\epsilon_0</span>. For static charge this reduces to Poisson's equation with the required negative Laplacian.</p>",
  "other": {
   "A": "<p>Set all time derivatives to zero. This sign gives <span class=\"fl-inline\">\\nabla^2\\phi=+\\rho/\\epsilon_0</span>, reversing the sign of Poisson's equation.</p>",
   "B": "<p>A free wave obeys this homogeneous equation. The source terms inside a charge or current distribution require a nonzero right side.</p>",
   "C": "<p>The two sides carry differently placed indices. Lowering the current changes its spatial signs in the time-positive convention and reverses the response to a steady current.</p>"
  }
 },
 "MCQ-31": {
  "answer": "A",
  "page": 20,
  "why": "<p>Apply <span class=\"fl-inline\">\\partial_\\mu</span> to <span class=\"fl-inline\">\\mathcal D A^\\mu=\\mu_0J^\\mu</span>. For smooth potentials the derivatives commute, and the Lorenz condition makes the result zero.</p><span class=\"fl-display\">\\mu_0\\partial_\\mu J^\\mu=\\mathcal D(\\partial_\\mu A^\\mu)=0</span><p>The physical requirement is local conservation of charge.</p>",
  "other": {
   "B": "<p>The divergence of the left side is the wave operator applied to zero. An arbitrary nonzero constant would already violate this equality.</p>",
   "C": "<p>A steady closed circuit has nonzero current and can satisfy <span class=\"fl-inline\">\\nabla\\cdot\\mathbf J=0</span>. Conservation constrains derivatives of the components, leaving room for that flow.</p>",
   "D": "<p>During charging a nonzero current divergence can balance the time derivative of charge density. The contraction requires their sum to vanish.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 20,
  "why": "<p>In the convention <span class=\"fl-inline\">A'^\\mu=A^\\mu-\\partial^\\mu\\chi</span>, the change of the Lorenz condition is the negative wave operator on <span class=\"fl-inline\">\\chi</span>.</p><span class=\"fl-display\">\\partial_\\mu A'^\\mu=\\partial_\\mu A^\\mu-\\mathcal D\\chi</span><p>For both divergences to vanish, <span class=\"fl-inline\">\\chi</span> must obey the homogeneous wave equation with any required boundary constraints.</p>",
  "other": {
   "A": "<p>This omits the second time derivative. A spatially uniform <span class=\"fl-inline\">\\chi</span> proportional to <span class=\"fl-inline\">t^2</span> passes this test and changes the Lorenz condition.</p>",
   "B": "<p>A static choice still contributes <span class=\"fl-inline\">-\\nabla^2\\chi</span> to <span class=\"fl-inline\">\\mathcal D\\chi</span>. Conversely, a traveling wave can obey the homogeneous equation while changing with time.</p>",
   "D": "<p>For <span class=\"fl-inline\">\\chi=f(x-ct)</span> the two terms here add to <span class=\"fl-inline\">2f''</span>. A traveling gauge wave should instead make them cancel in the Lorenz condition.</p>"
  }
 },
 "MCQ-33": {
  "answer": "C",
  "page": 21,
  "why": "<p>The retarded and advanced Green functions solve the same local wave equation. Their difference solves the homogeneous equation. For an isolated emitter, causal preparation and the absence of incoming radiation select the retarded response.</p>",
  "other": {
   "A": "<p>The second time derivative permits waves in both time directions. A local differential equation leaves freedom to add a homogeneous field.</p>",
   "B": "<p>A conserved source admits both advanced and retarded solutions. The divergence constraint alone makes no choice between them.</p>",
   "D": "<p>Retarded potentials of a localized conserved source can obey the Lorenz condition. Selecting them depends on the radiation and initial data.</p>"
  }
 },
 "MCQ-34": {
  "answer": "B",
  "page": 21,
  "why": "<p>In the rest frame there is no source current. With no free radiation, the standard static Coulomb solution is <span class=\"fl-inline\">\\phi'=q/(4\\pi\\epsilon_0r')</span> and <span class=\"fl-inline\">\\mathbf A'=\\mathbf0</span>. A boost to the lab mixes part of the time component into the spatial components.</p>",
  "other": {
   "A": "<p>That would treat the source as moving at <span class=\"fl-inline\">-\\mathbf v</span> in its own frame. It is the lab origin that moves with this velocity in <span class=\"fl-inline\">S'</span>.</p>",
   "C": "<p>Removing one boost factor from a lab component ignores the mixing with the scalar potential. The full inverse transformation cancels the spatial component.</p>",
   "D": "<p>The relation uses the velocity of the source measured in the same frame as the potentials. That velocity is zero in <span class=\"fl-inline\">S'</span>.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 22,
  "why": "<p>The static charge has <span class=\"fl-inline\">A'^\\mu=(\\phi'/c,\\mathbf0)</span>. The inverse boost gives <span class=\"fl-inline\">\\phi=\\gamma\\phi'</span> and <span class=\"fl-inline\">A_\\parallel=\\gamma\\beta\\phi'/c</span>. Eliminating <span class=\"fl-inline\">\\phi'</span> yields the vector relation in the lab.</p><span class=\"fl-display\">\\mathbf A=\\frac{\\mathbf v}{c^2}\\phi</span>",
  "other": {
   "B": "<p>Both <span class=\"fl-inline\">\\phi</span> and the parallel vector component contain the same factor <span class=\"fl-inline\">\\gamma</span>. Retaining one more after taking the ratio counts the boost twice.</p>",
   "C": "<p>The boost mixes the nonzero time entry <span class=\"fl-inline\">\\phi'/c</span> into the longitudinal component. For nonzero speed, keeping the spatial part zero would also miss the lab magnetic field.</p>",
   "D": "<p>The source moves at <span class=\"fl-inline\">+\\mathbf v</span> in the lab. For positive charge and the usual zero at infinity, the boosted vector potential points in that same direction.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 22,
  "why": "<p>Transform the event before evaluating the rest-frame potential. The longitudinal coordinate is <span class=\"fl-inline\">x'=\\gamma(x-vt)</span>, while <span class=\"fl-inline\">y'=y</span> and <span class=\"fl-inline\">z'=z</span>.</p><span class=\"fl-display\">r'^2=\\gamma^2(x-vt)^2+y^2+z^2 .</span><p>Here <span class=\"fl-inline\">vt=0.6ct=3\\,\\mathrm m</span> and <span class=\"fl-inline\">\\gamma=1.25</span>. Hence <span class=\"fl-inline\">x'=1.25(7-3)\\,\\mathrm m=5\\,\\mathrm m</span> and <span class=\"fl-inline\">r'^2=(5^2+3^2)\\,\\mathrm{m^2}=34\\,\\mathrm{m^2}</span>.</p>",
  "other": {
   "A": "<p>This uses the simultaneous lab displacement <span class=\"fl-inline\">(4,3,0)\\,\\mathrm m</span> directly. The rest-frame longitudinal coordinate includes a factor of <span class=\"fl-inline\">\\gamma</span>.</p>",
   "C": "<p>This multiplies the transverse coordinate by <span class=\"fl-inline\">1.25</span> while leaving the longitudinal separation unchanged. For an <span class=\"fl-inline\">x</span> boost, <span class=\"fl-inline\">y</span> is unchanged.</p>",
   "D": "<p>Scaling the complete lab distance by <span class=\"fl-inline\">1.25</span> would stretch both components. Only the longitudinal coordinate mixes with time.</p>"
  }
 },
 "MCQ-37": {
  "answer": "A",
  "page": 23,
  "why": "<p>Faraday's law requires <span class=\"fl-inline\">\\nabla\\times\\mathbf E=-\\partial_t\\mathbf B</span>. The scalar gradient has zero curl, so <span class=\"fl-inline\">\\mathbf B=\\nabla\\times\\mathbf A</span> calls for the additional term <span class=\"fl-inline\">-\\partial_t\\mathbf A</span> in the electric field. For uniform motion it corrects the longitudinal component.</p>",
  "other": {
   "B": "<p>In a changing field the curl of this term would be <span class=\"fl-inline\">+\\partial_t\\mathbf B</span>. Faraday's law requires the opposite circulation.</p>",
   "C": "<p>The time derivative of the boosted Coulomb vector potential is along <span class=\"fl-inline\">\\mathbf v</span>. A cross product with <span class=\"fl-inline\">\\mathbf v</span> cannot supply that longitudinal correction.</p>",
   "D": "<p>The charge can move uniformly while the field varies at a fixed observation point. Differentiating <span class=\"fl-inline\">A_x\\propto\\phi(x-vt,y,z)</span> there generally gives a nonzero result.</p>"
  }
 },
 "MCQ-38": {
  "answer": "B",
  "page": 23,
  "why": "<p>For uniform velocity the present position is exactly <span class=\"fl-inline\">\\mathbf x_q(t_r)+\\mathbf v(t-t_r)</span>, where <span class=\"fl-inline\">t_r</span> is the retarded time. Replacing the two earlier quantities by this combination is an algebraic change of variables. A later acceleration cannot be inferred from that earlier tangent.</p>",
  "other": {
   "A": "<p>Constant velocity still gives a displacement <span class=\"fl-inline\">\\mathbf v(t-t_r)</span> between emission and observation. Only a stationary source keeps the same position throughout.</p>",
   "C": "<p>A gauge change leaves the field tensor unchanged. A change in the source trajectory after emission still has to reach the observation point at finite speed.</p>",
   "D": "<p>The direction and the intervening history matter. Motion along a curved path can have constant speed while the tangent from the retarded point misses the actual present position.</p>"
  }
 },
 "MCQ-39": {
  "answer": "A",
  "page": 24,
  "why": "<p>As <span class=\"fl-inline\">v\\to0</span> at fixed observation distance, <span class=\"fl-inline\">\\gamma\\to1</span>, <span class=\"fl-inline\">\\phi\\to q/(4\\pi\\epsilon_0r)</span> and <span class=\"fl-inline\">\\mathbf A=\\mathbf v\\phi/c^2\\to\\mathbf0</span>. This recovers the static field in the original Coulomb gauge choice.</p>",
  "other": {
   "B": "<p>The spatial current vanishes in the rest limit. The charge density remains and continues to source the scalar potential.</p>",
   "C": "<p>The finite rest potential is multiplied by the vanishing velocity in <span class=\"fl-inline\">\\mathbf A=\\mathbf v\\phi/c^2</span>. The old direction of travel cannot leave a finite vector component.</p>",
   "D": "<p>With <span class=\"fl-inline\">\\gamma\\to1</span> the time component returns to its Coulomb value. The scalar potential vanishes at infinity in this convention, independently of taking the speed to zero.</p>"
  }
 },
 "MCQ-40": {
  "answer": "C",
  "page": 24,
  "why": "<p>Add a smooth gradient to <span class=\"fl-inline\">\\mathbf A</span> and subtract the corresponding time derivative from <span class=\"fl-inline\">\\phi</span>. The curl of the gradient is zero and the two changes in <span class=\"fl-inline\">\\mathbf E</span> cancel. Therefore a test charge at the same event and velocity feels the same force.</p>",
  "other": {
   "A": "<p>The added vector potential is a gradient. Its curl vanishes, so every magnetic component stays fixed.</p>",
   "B": "<p>For a specified test-particle velocity the Lorentz force depends only on the two physical fields, which are preserved by the paired potential changes.</p>",
   "D": "<p>The changes in <span class=\"fl-inline\">-\\nabla\\phi</span> and <span class=\"fl-inline\">-\\partial_t\\mathbf A</span> cancel. With <span class=\"fl-inline\">\\mathbf E</span> unchanged, the power <span class=\"fl-inline\">q\\mathbf E\\cdot\\mathbf u</span> stays the same.</p>"
  }
 },
 "MCQ-41": {
  "answer": "A",
  "page": 25,
  "why": "<p>Transform the observation event, source four-current and field tensor together. The primed fields then satisfy the primed form of the same local equation.</p><span class=\"fl-display\">\\partial'_\\mu F'^{\\mu\\nu}=\\mu_0J'^\\nu</span><p>For a particular experiment the source history, apparatus motion and boundary data must also describe the corresponding transformed setup.</p>",
  "other": {
   "B": "<p>The homogeneous equations follow from the derivatives of the antisymmetric field tensor. Their covariant identity contains no source velocity or preferred rest frame.</p>",
   "C": "<p>A conducting wall moves relative to a boosted observer. The equations retain their form while that observer describes different boundary motion.</p>",
   "D": "<p>A transverse boost can turn a pure electric configuration into one with both electric and magnetic fields. Component values may change while the transformed fields satisfy the same laws.</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 25,
  "why": "<p>For an <span class=\"fl-inline\">x</span> boost, <span class=\"fl-inline\">E'_y=\\gamma(E_y-v B_z)</span>. The new electric component depends on a magnetic one. A single antisymmetric four-dimensional tensor has <span class=\"fl-inline\">4\\cdot3/2=6</span> independent entries, enough for all three components of each field.</p>",
  "other": {
   "A": "<p>The four-momentum of a particle moving along <span class=\"fl-inline\">y</span> still has a <span class=\"fl-inline\">y</span> component after an <span class=\"fl-inline\">x</span> boost. That untouched transverse entry is the useful comparison here.</p>",
   "B": "<p>The spatial part of a four-vector can change in magnitude. The decisive issue is that an <span class=\"fl-inline\">x</span> boost could not change its <span class=\"fl-inline\">y</span> entry, whereas <span class=\"fl-inline\">E_y</span> can mix with <span class=\"fl-inline\">B_z</span>.</p>",
   "D": "<p>Each has three spatial components. The pattern of their mixing under boosts, together with those six entries, determines the tensor representation.</p>"
  }
 },
 "MCQ-43": {
  "answer": "B",
  "page": 26,
  "why": "<p>The relation <span class=\"fl-inline\">F^{\\mu\\nu}=-F^{\\nu\\mu}</span> makes every diagonal entry zero. Of the twelve remaining positions, each pair reflected across the diagonal has only one independent value.</p><span class=\"fl-display\">N=\\frac{16-4}{2}=6</span>",
  "other": {
   "A": "<p>Halving the number of array entries would pair up the diagonal as well. Each diagonal entry is its own negative and must first be set to zero.</p>",
   "C": "<p>Sixteen counts a general array. Once an entry such as <span class=\"fl-inline\">F^{12}</span> is chosen, the value of <span class=\"fl-inline\">F^{21}</span> is fixed.</p>",
   "D": "<p>Four counts one index. The components here are labeled by two distinct indices, so count unordered pairs from the four possibilities.</p>"
  }
 },
 "MCQ-44": {
  "answer": "A",
  "page": 26,
  "why": "<p>Check a mixed component first. The raised spatial derivative contributes a minus sign. With <span class=\"fl-inline\">A_x</span> the ordinary spatial component,</p><span class=\"fl-display\">F^{01}=\\frac{\\partial_t A_x+\\partial_x\\phi}{c}=-\\frac{E_x}{c}.</span><p>The same definition gives <span class=\"fl-inline\">F^{12}=-\\partial_x A_y+\\partial_y A_x=-B_z</span>. Exchanging the two indices reverses the sign, and a smooth gauge shift adds equal mixed derivatives with opposite signs.</p>",
  "other": {
   "B": "<p>This remains antisymmetric but reverses the overall sign. Its time-space entry becomes <span class=\"fl-inline\">+E_i/c</span> in the convention of the question.</p>",
   "C": "<p>Adding the exchanged derivative produces a symmetric array. Its spatial entries cannot give the oriented differences required by <span class=\"fl-inline\">\\nabla\\times\\mathbf A</span>.</p>",
   "D": "<p>One derivative alone gives <span class=\"fl-inline\">F^{01}=\\partial_t A_x/c</span> for the ordinary <span class=\"fl-inline\">x</span> component, missing the scalar gradient and the cancellation of gauge terms.</p>"
  }
 },
 "MCQ-45": {
  "answer": "C",
  "page": 27,
  "why": "<p>Contracting the first field index leaves one free index <span class=\"fl-inline\">\\nu</span>, matching the upper four-current index.</p><span class=\"fl-display\">\\partial_\\mu F^{\\mu\\nu}=\\mu_0J^\\nu</span><p>For <span class=\"fl-inline\">\\nu=0</span>, use <span class=\"fl-inline\">F^{i0}=E_i/c</span> and <span class=\"fl-inline\">J^0=c\\rho</span>.</p><span class=\"fl-display\">\\frac{\\nabla\\cdot\\mathbf E}{c}=\\mu_0 c\\rho</span><p>Multiplication by <span class=\"fl-inline\">c</span> gives Gauss's law since <span class=\"fl-inline\">\\mu_0 c^2=1/\\epsilon_0</span>. For <span class=\"fl-inline\">\\nu=1</span>, the time derivative acts on <span class=\"fl-inline\">-E_x/c</span> and the two nonzero spatial derivatives form the <span class=\"fl-inline\">x</span> component of the magnetic curl.</p><span class=\"fl-display\">(\\nabla\\times\\mathbf B)_x-\\frac{1}{c^2}\\partial_t E_x=\\mu_0J_x</span><p>The other two spatial components follow by cycling the axes. Together they give the Ampère–Maxwell law.</p>",
  "other": {
   "A": "<p>Swapping the field indices reverses the sign. The time equation would predict negative electric divergence in a region of positive charge.</p>",
   "B": "<p>The current on the right has a lowered free index. Its spatial components would enter with a minus sign relative to the specified upper-index convention.</p>",
   "D": "<p>A zero divergence for every column works in a region with no four-current. Inside a charged body the time component must reproduce Gauss's law.</p>"
  }
 },
 "MCQ-46": {
  "answer": "D",
  "page": 27,
  "why": "<p>A free radiation field can be added to a particular solution without altering the prescribed sources. Specify initial and boundary data, check source continuity and compare the resulting field with a measurable force or flux.</p>",
  "other": {
   "A": "<p>A given conserved source can coexist with different free waves. It leaves the initial radiation field and the response of boundaries unspecified.</p>",
   "B": "<p>Incoming radiation or a current switched on later can alter subsequent fields. A finite region also needs suitable boundary data.</p>",
   "C": "<p>Gauge fixing organizes the representation. It cannot specify whether a physical pulse enters the apparatus or whether a wall reflects it.</p>"
  }
 },
 "MCQ-47": {
  "answer": "C",
  "page": 28,
  "why": "<p>For a source at rest with a purely electric field, an observer moving across the field generally also measures a magnetic component. The observed split depends on the frame while the tensor transformation links the two descriptions.</p>",
  "other": {
   "A": "<p>The contraction <span class=\"fl-inline\">P^\\mu P_\\mu=m^2c^2</span> gives the same mass even though boosting changes both the energy and the momentum.</p>",
   "B": "<p>Lorentz transformations preserve <span class=\"fl-inline\">c^2\\Delta t^2-|\\Delta\\mathbf x|^2</span> for the same two events. The numerical time and distance can each change.</p>",
   "D": "<p>The four-divergence <span class=\"fl-inline\">\\partial_\\mu J^\\mu</span> is a scalar. If the time and spatial terms cancel for one observer, the transformed terms cancel for all.</p>"
  }
 },
 "MCQ-48": {
  "answer": "D",
  "page": 28,
  "why": "<p>The time entry <span class=\"fl-inline\">c\\rho</span> mixes with the current along the boost. For material at rest in the original frame, <span class=\"fl-inline\">J_x=0</span>. Under an <span class=\"fl-inline\">x</span> boost,</p><span class=\"fl-display\">\\rho'=\\gamma\\rho,\\qquad J'_x=-\\gamma v\\rho .</span><p>On the new simultaneity slice the moving body's volume element is <span class=\"fl-inline\">dV'=dV/\\gamma</span>. Thus <span class=\"fl-inline\">\\rho'dV'=\\rho\\,dV</span> for this static example.</p><p>For a general localized conserved current, compare two spacelike slices using the four-dimensional divergence theorem. No charge crosses the outer boundary at infinity, so the charge integrals on the two slices agree even if the density changes in time.</p>",
  "other": {
   "A": "<p>The volume at one boosted time is smaller than the rest volume. Its change compensates the density increase in the integral.</p>",
   "B": "<p>An observer passing a charged body sees a moving charge distribution. The density term in the boosted four-current then contributes to the spatial current.</p>",
   "C": "<p>Boost a static charged body. Its simultaneous volume contracts, so its charge per unit volume changes even though the body carries the same total charge.</p>"
  }
 },
 "MCQ-49": {
  "answer": "A",
  "page": 29,
  "why": "<p>For a massive particle at rest, <span class=\"fl-inline\">\\mathbf p=0</span> and <span class=\"fl-inline\">E=mc^2</span>. Its four-momentum therefore has square <span class=\"fl-inline\">m^2c^2</span>, a value every boosted version must reproduce. This exposes missing factors of <span class=\"fl-inline\">c</span> or incorrect signs.</p>",
  "other": {
   "B": "<p>Spatial momentum vanishes for a massive particle at rest but becomes nonzero after a boost. Its rest-frame value helps determine the invariant square.</p>",
   "C": "<p>A single photon has no inertial rest frame. A rest-frame check applies to a particle or system with timelike total four-momentum.</p>",
   "D": "<p>Agreement at rest alone can miss an omitted velocity term. Checking a second frame tests whether the transformed components really give the same invariant.</p>"
  }
 },
 "MCQ-50": {
  "answer": "B",
  "page": 29,
  "why": "<p>Restore the dimensions of each term before adding. Momentum times speed has energy units, and mass times speed squared has energy units. Squaring these quantities in the original sum gives</p><span class=\"fl-display\">E^2=(pc)^2+(mc^2)^2 .</span><p>At rest this yields <span class=\"fl-inline\">E=mc^2</span> for the positive-energy branch. In the massless limit it gives <span class=\"fl-inline\">E=pc</span> when <span class=\"fl-inline\">p</span> denotes the momentum magnitude.</p><p>The same conversion restores <span class=\"fl-inline\">P^\\mu=(E,\\mathbf p)</span> in natural units to <span class=\"fl-inline\">(E/c,\\mathbf p)</span> with <span class=\"fl-inline\">x^0=ct</span> in SI.</p>",
  "other": {
   "A": "<p>Dividing momentum by <span class=\"fl-inline\">c</span> gives mass units. Its square cannot be added to a squared energy in SI.</p>",
   "C": "<p>The mass term is missing two powers of speed. At zero momentum this predicts <span class=\"fl-inline\">E=mc</span>, which has momentum units.</p>",
   "D": "<p>Both terms inside the square have energy units, but expanding the square introduces a cross term absent in the original relation. With <span class=\"fl-inline\">c=1</span> it would give <span class=\"fl-inline\">(p+m)^2</span>.</p>"
  }
 },
 "FRQ-01": {
  "page": 30,
  "why": "<p><b>(a)</b> Set <span class=\"fl-inline\">\\beta=v/c</span> and <span class=\"fl-inline\">\\gamma=(1-\\beta^2)^{-1/2}</span>. The origin of <span class=\"fl-inline\">S'</span> has <span class=\"fl-inline\">x=vt</span>, so its transformed position must vanish. This fixes the sign in the boost.</p><span class=\"fl-display\">ct'=\\gamma(ct-\\beta x)</span><span class=\"fl-display\">x'=\\gamma(x-\\beta ct),\\quad y'=y,\\quad z'=z</span><p><b>(b)</b> Write <span class=\"fl-inline\">u=ct</span> for brevity. The product terms <span class=\"fl-inline\">-2\\beta ux</span> cancel on subtraction.</p><span class=\"fl-display\">\\begin{aligned}u'^2-x'^2&amp;=\\gamma^2[(u-\\beta x)^2\\\\&amp;\\qquad -(x-\\beta u)^2]\\\\&amp;=\\gamma^2(1-\\beta^2)(u^2-x^2)\\\\&amp;=u^2-x^2.\\end{aligned}</span><p>Linearity gives the same result for differences between any two events.</p><p><b>(c)</b> The positive interval is timelike. A clock present at both events measures <span class=\"fl-inline\">3\\,\\mathrm m/c</span> of proper time. The zero interval is null, so light can join the events in vacuum. The negative interval is spacelike. A frame exists where the events are simultaneous and <span class=\"fl-inline\">3\\,\\mathrm m</span> apart.</p><p><b>(d)</b> Describe the same source and detector worldlines, transform the charge and current densities together and transform the fields. Compare detector readings at corresponding events. A boundary at rest in one frame generally moves in the other, and the clocks used to assign simultaneous readings must be synchronized within each frame.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify the relative velocity and boost factor. Transform both longitudinal coordinates with consistent signs. Keep the transverse coordinates fixed.</li><li><b>Part (b), 3 points.</b> Substitute both boosted coordinates. Show cancellation of cross terms. Use the defining identity for <span class=\"fl-inline\">\\gamma</span>.</li><li><b>Part (c), 3 points.</b> Interpret the timelike proper time. Identify a light signal for the null case. Give the simultaneous-frame separation in the spacelike case.</li><li><b>Part (d), 3 points.</b> Match source and detector events. Transform field and source data. Account for moving boundaries and synchronization.</li></ul><h4>Alternative approach</h4><p>A matrix proof checks <span class=\"fl-inline\">\\Lambda^T\\eta\\Lambda=\\eta</span>. The inverse follows by reversing <span class=\"fl-inline\">\\beta</span>. The opposite metric convention reverses all interval signs together.</p><h4>Common errors</h4><p>A plus sign between the time and space squares preserves a Euclidean length under rotations, which fails the boost test. Swapping frames also requires reversing the velocity.</p><h4>Further check</h4><p>Draw <span class=\"fl-inline\">ct</span> vertically against <span class=\"fl-inline\">x</span> with equal scales. The lines <span class=\"fl-inline\">ct=\\pm x</span> form the light cone. The boost rescales <span class=\"fl-inline\">ct+x</span> by <span class=\"fl-inline\">\\gamma(1-\\beta)</span> and <span class=\"fl-inline\">ct-x</span> by <span class=\"fl-inline\">\\gamma(1+\\beta)</span>, so each null line stays on itself.</p>"
 },
 "FRQ-02": {
  "page": 31,
  "why": "<p><b>(a)</b> Let the lab measure a displacement <span class=\"fl-inline\">d\\mathbf x=\\mathbf v\\,dt</span> of a massive particle. In the instantaneous rest frame the spatial displacement vanishes. Equating the two intervals gives</p><span class=\"fl-display\">c^2d\\tau^2=(c^2-v^2)dt^2</span><span class=\"fl-display\">d\\tau=dt\\sqrt{1-v^2/c^2}=\\frac{dt}{\\gamma}.</span><p>Choose the positive root for a future-directed clock.</p><p><b>(b)</b> Differentiate <span class=\"fl-inline\">x^\\mu=(ct,\\mathbf x)</span> with respect to the same invariant clock reading in every frame.</p><span class=\"fl-display\">U^\\mu=\\frac{dx^\\mu}{dt}\\frac{dt}{d\\tau}=\\gamma(c,\\mathbf v)</span><p>This multiplies the time component as well as all three spatial components by <span class=\"fl-inline\">\\gamma</span>.</p><p><b>(c)</b> The scalar product subtracts the spatial norm. Its value agrees with the rest-frame result <span class=\"fl-inline\">(c,\\mathbf 0)^2</span>.</p><span class=\"fl-display\">U^\\mu U_\\mu=\\gamma^2(c^2-v^2)=c^2</span><p><b>(d)</b> A comoving clock records <span class=\"fl-inline\">\\tau</span> directly. Lab clocks and tracked positions reconstruct it by adding <span class=\"fl-inline\">dt/\\gamma(t)</span> over the trip. A photon travels on a null path with <span class=\"fl-inline\">d\\tau=0</span>, so division by proper time fails and there is no photon rest frame.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Write the proper-time interval. Substitute the lab displacement. Choose the forward clock increment.</li><li><b>Part (b), 3 points.</b> Define the four-velocity. Use the time conversion. Give all four components.</li><li><b>Part (c), 3 points.</b> Use the Lorentz metric. Cancel the speed dependence. Verify the rest-frame value.</li><li><b>Part (d), 3 points.</b> Identify the comoving clock. Describe a lab reconstruction. Explain the null-path restriction.</li></ul><h4>Alternative approach</h4><p>In one dimension, set <span class=\"fl-inline\">v/c=\\tanh\\eta</span> to get <span class=\"fl-inline\">U^\\mu=c(\\cosh\\eta,\\sinh\\eta,0,0)</span>. The hyperbolic identity gives the normalization immediately.</p><h4>Common errors</h4><p>Differentiating with respect to coordinate time yields <span class=\"fl-inline\">(c,\\mathbf v)</span>, whose Minkowski norm changes with speed. It cannot serve as the four-velocity.</p><h4>Further check</h4><p>Differentiate the constant norm with respect to proper time. For <span class=\"fl-inline\">A^\\mu=dU^\\mu/d\\tau</span>, the result is <span class=\"fl-inline\">2U\\cdot A=0</span>. In the instantaneous rest frame <span class=\"fl-inline\">A^0=0</span> and the spatial components give proper acceleration.</p>"
 },
 "FRQ-03": {
  "page": 31,
  "why": "<p><b>(a)</b> Multiply the four-velocity by invariant mass <span class=\"fl-inline\">m</span>. Relativistic energy <span class=\"fl-inline\">E=\\gamma mc^2</span> and momentum <span class=\"fl-inline\">\\mathbf p=\\gamma m\\mathbf v</span> give</p><span class=\"fl-display\">P^\\mu=mU^\\mu=(E/c,\\mathbf p).</span><p>All four components have units of momentum.</p><p><b>(b)</b> Since <span class=\"fl-inline\">U^2=c^2</span>, the scalar square is fixed. With <span class=\"fl-inline\">p=|\\mathbf p|</span>,</p><span class=\"fl-display\">(E/c)^2-p^2=m^2c^2</span><span class=\"fl-display\">E^2=p^2c^2+m^2c^4.</span><p>The rest frame gives <span class=\"fl-inline\">E=mc^2</span> on the positive-energy branch.</p><p><b>(c)</b> For <span class=\"fl-inline\">p\\ll mc</span>, expand the positive square root with <span class=\"fl-inline\">\\sqrt{1+u}\\simeq1+u/2</span>.</p><span class=\"fl-display\">E\\simeq mc^2+\\frac{p^2}{2m}</span><p>For <span class=\"fl-inline\">m=0</span>, use the exact mass shell at finite <span class=\"fl-inline\">p</span>. It gives <span class=\"fl-inline\">E=pc</span>. The low-momentum expansion for a massive particle does not apply in that limit.</p><p><b>(d)</b> Let <span class=\"fl-inline\">\\Delta</span> mean the difference of total outgoing and incoming quantities for an isolated collision. Under an <span class=\"fl-inline\">x</span> boost,</p><span class=\"fl-display\">\\Delta E'=\\gamma(\\Delta E-v\\Delta p_x).</span><p>Even if <span class=\"fl-inline\">\\Delta E=0</span>, a momentum imbalance would create an energy imbalance in a moving frame. Requiring agreement for all boost directions enforces the full four-vector balance.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use invariant mass. Identify the energy component. Give the spatial momentum with matching units.</li><li><b>Part (b), 3 points.</b> Contract with the metric. Use the four-velocity normalization. Obtain and check the energy relation.</li><li><b>Part (c), 3 points.</b> State the expansion regime. Recover the rest and kinetic terms. Take the massless limit of the exact relation.</li><li><b>Part (d), 3 points.</b> Form totals for the isolated process. Exhibit the mixing under a boost. Explain why all spatial components matter.</li></ul><h4>Alternative approach</h4><p>With a lowered spatial index the signs of the spatial entries reverse. Contracting one raised with one lowered index gives the same mass shell.</p><h4>Common errors</h4><p>Using <span class=\"fl-inline\">E</span> beside <span class=\"fl-inline\">\\mathbf p</span> without the factor <span class=\"fl-inline\">1/c</span> mixes units. Removing rest energy before forming the invariant also fails, even at zero momentum.</p><h4>Further check</h4><p>Subtract <span class=\"fl-inline\">mc^2</span> from the positive energy root. Multiplying by the conjugate gives <span class=\"fl-inline\">K=p^2c^2/(E+mc^2)</span>, which approaches <span class=\"fl-inline\">p^2/(2m)</span> at small speed and avoids subtraction of nearly equal numbers.</p>"
 },
 "FRQ-04": {
  "page": 32,
  "why": "<p><b>(a)</b> Subtract the squared spatial distance from the squared time coordinate.</p><span class=\"fl-display\">s^2=(c\\Delta t)^2-(\\Delta x)^2</span><p>The results are <span class=\"fl-inline\">16\\,\\mathrm{m^2}</span> (timelike), <span class=\"fl-inline\">0</span> (null) and <span class=\"fl-inline\">-16\\,\\mathrm{m^2}</span> (spacelike), respectively.</p><p><b>(b)</b> To make the timelike separation purely temporal, require <span class=\"fl-inline\">\\Delta x'=\\gamma(\\Delta x-\\beta c\\Delta t)=0</span>. To make the spacelike separation purely spatial, set <span class=\"fl-inline\">c\\Delta t'=\\gamma(c\\Delta t-\\beta\\Delta x)=0</span>. The two ratios are reciprocal in form.</p><span class=\"fl-display\">\\beta_{\\rm place}=\\frac{\\Delta x}{c\\Delta t}=\\frac35</span><span class=\"fl-display\">\\beta_{\\rm time}=\\frac{c\\Delta t}{\\Delta x}=\\frac35</span><p>The numerical agreement follows from swapping the supplied coordinates. Both speeds are below <span class=\"fl-inline\">c</span>.</p><p><b>(c)</b> A signal connecting the spacelike pair in the original frame would need speed <span class=\"fl-inline\">5c/3</span>. Its interval stays negative under every boost, whereas light or slower signals have nonnegative intervals.</p><p><b>(d)</b> For the last pair the transformed time has the sign of <span class=\"fl-inline\">3-5\\beta</span>. It vanishes at <span class=\"fl-inline\">\\beta=3/5</span> and reverses beyond that speed. The timelike and null pairs have positive transformed time for all <span class=\"fl-inline\">|\\beta|&lt;1</span>, so their order is fixed.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Compute the timelike interval. Identify the null pair. Compute the spacelike interval.</li><li><b>Part (b), 3 points.</b> Impose zero transformed distance. Impose zero transformed time lapse. Evaluate and check the two allowed velocities.</li><li><b>Part (c), 3 points.</b> Find the required speed. Compare it with light speed. Relate the impossibility to the invariant sign.</li><li><b>Part (d), 3 points.</b> Show the spacelike reversal. Establish timelike order. Include the null case.</li></ul><h4>Alternative approach</h4><p>A spacetime diagram gives the same test. Choose the new time axis along the timelike separation or the new simultaneity line along the spacelike separation.</p><h4>Common errors</h4><p>Applying the same velocity ratio to both pairs would demand a superluminal frame for one. A boost at <span class=\"fl-inline\">c</span> cannot put a light signal at rest.</p><h4>Further check</h4><p>The invariant magnitudes give a proper time <span class=\"fl-inline\">4\\,\\mathrm m/c</span> for the timelike pair and a simultaneous separation <span class=\"fl-inline\">4\\,\\mathrm m</span> for the spacelike pair. Substituting <span class=\"fl-inline\">\\gamma=5/4</span> and <span class=\"fl-inline\">\\beta=3/5</span> in each transformation confirms both values.</p>"
 },
 "FRQ-05": {
  "page": 33,
  "why": "<p><b>(a)</b> The target contributes rest energy and no spatial momentum. Charge and baryon number allow the final state <span class=\"fl-inline\">p+p+p+\\bar p</span>. Sum all four outgoing momenta.</p><span class=\"fl-display\">P_i=(E_a/c+mc,\\mathbf p_a)</span><span class=\"fl-display\">P_f=P_1+P_2+P_3+P_{\\bar p}</span><p><b>(b)</b> In the center-of-momentum frame the minimum total energy occurs when no kinetic energy is left for relative motion. Each product is then at rest in that frame. Consequently <span class=\"fl-inline\">P_f^2=(4mc)^2</span>.</p><p><b>(c)</b> Square the incident sum and use <span class=\"fl-inline\">E_a^2/c^2-p_a^2=m^2c^2</span> to eliminate the beam momentum.</p><span class=\"fl-display\">2m^2c^2+2mE_a=16m^2c^2</span><span class=\"fl-display\">E_a=7mc^2,\\qquad K_a=6mc^2</span><p>The beam must also supply the kinetic energy of the products moving together in the lab.</p><p><b>(d)</b> Opposite equal beams have zero total momentum in the lab. Each needs total energy <span class=\"fl-inline\">2mc^2</span> and kinetic energy <span class=\"fl-inline\">mc^2</span>. The combined kinetic input is therefore <span class=\"fl-inline\">2mc^2</span>, one third of the fixed-target requirement.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Include the target rest energy. Set target three-momentum to zero. Include the entire four-particle final state.</li><li><b>Part (b), 3 points.</b> Choose the center-of-momentum frame. Minimize the relative kinetic energy. Square the threshold four-momentum.</li><li><b>Part (c), 3 points.</b> Evaluate the initial invariant including its cross term. Solve for total beam energy. Subtract one beam rest energy.</li><li><b>Part (d), 3 points.</b> Cancel the incident momenta. Find the energy per beam. Compare like quantities for the two machines.</li></ul><h4>Alternative approach</h4><p>In energy-squared units define <span class=\"fl-inline\">s=c^2P_i^2</span>. At threshold <span class=\"fl-inline\">\\sqrt{s}=4mc^2</span>. An explicit boost to the center-of-momentum frame gives the same energy.</p><h4>Common errors</h4><p>The stationary target does contribute to the energy. Putting all products at rest in that lab would violate the incoming momentum balance.</p><h4>Further check</h4><p>For beam mass <span class=\"fl-inline\">m_a</span>, stationary target mass <span class=\"fl-inline\">m_b</span> and total final rest mass <span class=\"fl-inline\">M_f</span>, the same cross term gives <span class=\"fl-inline\">E_{a,\\rm th}=(M_f^2-m_a^2-m_b^2)c^2/(2m_b)</span> for an endothermic threshold. Subtract <span class=\"fl-inline\">m_ac^2</span> for the required kinetic energy.</p>"
 },
 "FRQ-06": {
  "page": 34,
  "why": "<p><b>(a)</b> Each photon has <span class=\"fl-inline\">|\\mathbf p|=E/c</span>. For a common direction <span class=\"fl-inline\">\\hat{\\mathbf n}</span> the energies and momentum magnitudes both add.</p><span class=\"fl-display\">P^\\mu=\\frac{E_1+E_2}{c}(1,\\hat{\\mathbf n})</span><p>The two terms in the invariant square cancel. This holds for unequal energies too.</p><p><b>(b)</b> Let each energy be <span class=\"fl-inline\">E_\\gamma</span>. Opposite momenta cancel while both energies are positive.</p><span class=\"fl-display\">P^\\mu=(2E_\\gamma/c,\\mathbf0)</span><span class=\"fl-display\">M=\\frac{\\sqrt{P^\\mu P_\\mu}}c=\\frac{2E_\\gamma}{c^2}</span><p><b>(c)</b> The parallel pair has no rest frame. The equal counterpropagating pair already has zero total momentum, and all its energy contributes to its rest energy. Both individual photons remain massless in either experiment.</p><p><b>(d)</b> Record two coincident deposits in a calibrated calorimeter. Reconstruct the directions from their hit positions and the emission point. Add the vectors <span class=\"fl-inline\">E_i\\hat{\\mathbf n}_i/c</span> and compute</p><span class=\"fl-display\">M^2c^4=(E_1+E_2)^2-c^2|\\mathbf p_{\\rm tot}|^2.</span><p>A nearly back-to-back equal-energy pair should have very small total momentum.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use photon momentum. Add parallel four-momenta. Obtain a null sum.</li><li><b>Part (b), 3 points.</b> Cancel the spatial components. Add the energies. Convert the invariant to mass.</li><li><b>Part (c), 3 points.</b> Distinguish the individual masses from the system mass. Identify which system has a rest frame. Relate mass to energy in that frame.</li><li><b>Part (d), 3 points.</b> Identify both energies. Reconstruct two directions and vector momenta. Calculate and check the invariant.</li></ul><h4>Alternative approach</h4><p>Starting with the scalar product <span class=\"fl-inline\">P_1\\cdot P_2</span> automatically accounts for unequal energies and arbitrary directions.</p><h4>Common errors</h4><p>Adding the two zero photon masses loses the relative momentum information. Adding momentum magnitudes instead of vectors would incorrectly assign zero mass to every pair.</p><h4>Further check</h4><p>For opening angle <span class=\"fl-inline\">\\theta</span>, expanding the squared vector sum gives <span class=\"fl-inline\">M^2c^4=2E_1E_2(1-\\cos\\theta)</span>. The limits <span class=\"fl-inline\">\\theta=0</span> and <span class=\"fl-inline\">\\theta=\\pi</span> reproduce the two cases above.</p>"
 },
 "FRQ-07": {
  "page": 35,
  "why": "<p><b>(a)</b> Take <span class=\"fl-inline\">x^\\mu=(ct,\\mathbf x)</span>. The change of a scalar between neighboring events must have the same value in each frame.</p><span class=\"fl-display\">d\\Phi=\\partial_t\\Phi\\,dt+\\nabla\\Phi\\cdot d\\mathbf x</span><span class=\"fl-display\">=(\\partial_\\mu\\Phi)\\,dx^\\mu</span><p><b>(b)</b> Since <span class=\"fl-inline\">\\partial/\\partial(ct)=c^{-1}\\partial_t</span>, the derivative with a lower index and the one with a raised index are</p><span class=\"fl-display\">\\partial_\\mu=(c^{-1}\\partial_t,\\nabla)</span><span class=\"fl-display\">\\partial^\\mu=(c^{-1}\\partial_t,-\\nabla).</span><p>Every entry has units of inverse length.</p><p><b>(c)</b> The coordinate change sends <span class=\"fl-inline\">dx</span> to <span class=\"fl-inline\">\\Lambda\\,dx</span>. The chain rule uses the inverse transformation for the derivative covector, so the contraction stays fixed. Raising its index multiplies by <span class=\"fl-inline\">\\eta^{\\mu\\nu}</span>, whose three spatial diagonal entries are <span class=\"fl-inline\">-1</span>.</p><p><b>(d)</b> For a scalar plane wave <span class=\"fl-inline\">\\Phi=\\Phi_0\\cos\\chi</span>, set <span class=\"fl-inline\">\\chi=\\omega t-\\mathbf k\\cdot\\mathbf x</span>. Differentiating the phase and then the cosine gives</p><span class=\"fl-display\">\\partial_\\mu\\chi=(\\omega/c,-\\mathbf k)</span><span class=\"fl-display\">\\partial_\\mu\\Phi=-\\Phi_0\\sin\\chi\\,\\partial_\\mu\\chi.</span><p>Contracting this gradient with an observer's four-velocity gives the rate that observer measures per unit proper time.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Expand the differential. Contract the derivative with the displacement. Explain its scalar character.</li><li><b>Part (b), 3 points.</b> Convert the time derivative. Give the lower components. Give the raised components.</li><li><b>Part (c), 3 points.</b> Use the inverse Jacobian. Identify the metric. Explain the spatial signs.</li><li><b>Part (d), 3 points.</b> Choose a scalar phase. Differentiate it with the correct spatial sign. Apply the chain rule to the wave.</li></ul><h4>Alternative approach</h4><p>Apply an explicit inverse boost to <span class=\"fl-inline\">t</span> and <span class=\"fl-inline\">x</span> in <span class=\"fl-inline\">\\Phi(t,x)</span> and use the ordinary multivariable chain rule. The derivative components transform as the lower-index expression requires.</p><h4>Common errors</h4><p>Omitting <span class=\"fl-inline\">1/c</span> creates unlike units. Raising the index changes the spatial signs even though the ordinary differential has a plus sign between its two terms.</p><h4>Further check</h4><p>Raising the phase-gradient index gives <span class=\"fl-inline\">k^\\mu=(\\omega/c,\\mathbf k)</span>. A vacuum light wave has <span class=\"fl-inline\">\\omega=c|\\mathbf k|</span>, hence <span class=\"fl-inline\">k^\\mu k_\\mu=0</span> in every inertial frame.</p>"
 },
 "FRQ-08": {
  "page": 35,
  "why": "<p><b>(a)</b> With volume charge density <span class=\"fl-inline\">\\rho</span> and three-current density <span class=\"fl-inline\">\\mathbf J</span>, define</p><span class=\"fl-display\">J^\\mu=(c\\rho,\\mathbf J).</span><p>Multiplying charge per cubic meter by speed gives charge per square meter per second. All components therefore have SI units <span class=\"fl-inline\">\\mathrm{A/m^2}</span>.</p><p><b>(b)</b> Pair the lower-index derivative with the raised current. The time factors cancel, leaving the local conservation law as a Lorentz scalar.</p><span class=\"fl-display\">\\partial_\\mu J^\\mu=\\partial_t\\rho+\\nabla\\cdot\\mathbf J=0</span><p><b>(c)</b> For a fixed volume <span class=\"fl-inline\">V</span>, move the time derivative outside the integral of <span class=\"fl-inline\">\\rho</span>. Use the divergence theorem with the outward normal.</p><span class=\"fl-display\">\\frac{dQ_V}{dt}=-\\oint_{\\partial V}\\mathbf J\\cdot d\\mathbf a</span><p>Positive net outward current removes charge from the volume.</p><p><b>(d)</b> The divergence of the Ampère-Maxwell law has zero left side since a curl has zero divergence. Gauss's law converts its right side to <span class=\"fl-inline\">\\mu_0(\\nabla\\cdot\\mathbf J+\\partial_t\\rho)</span>. Prescribing a growing charge in a closed region with no inward current violates this identity. No fields solve both equations for those sources.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the density. Include the time factor <span class=\"fl-inline\">c</span>. Verify common units.</li><li><b>Part (b), 3 points.</b> Contract opposite index positions. Cancel the time conversion factors. Set the divergence to zero.</li><li><b>Part (c), 3 points.</b> Define the enclosed charge. Convert the divergence to a closed flux. Interpret the minus sign.</li><li><b>Part (d), 3 points.</b> Take the divergence of the curl equation. Use Gauss's law. Give an incompatible source or its consequence.</li></ul><h4>Alternative approach</h4><p>A flux balance on a small rectangular box recovers the differential law by dividing by the volume and shrinking all dimensions.</p><h4>Common errors</h4><p>The spatial terms add in the four-divergence. Reversing the outward normal without changing the sign of the flux makes outflow look like charge creation.</p><h4>Further check</h4><p>For a moving point charge take <span class=\"fl-inline\">\\rho=q\\delta^3(\\mathbf x-\\mathbf r(t))</span> and <span class=\"fl-inline\">\\mathbf J=\\rho\\dot{\\mathbf r}</span>. The chain rule gives <span class=\"fl-inline\">\\partial_t\\rho=-\\dot{\\mathbf r}\\cdot\\nabla\\rho</span>. The velocity is independent of the field coordinate, so the divergence cancels this derivative in the distributional sense.</p>"
 },
 "FRQ-09": {
  "page": 36,
  "why": "<p><b>(a)</b> Contract the lower derivative with the raised derivative. For signature <span class=\"fl-inline\">(+,-,-,-)</span> the spatial part is the negative of the Laplacian.</p><span class=\"fl-display\">\\mathcal D=\\partial_\\mu\\partial^\\mu=\\frac{1}{c^2}\\partial_t^2-\\nabla^2</span><p>Both terms have units of inverse length squared.</p><p><b>(b)</b> Choose <span class=\"fl-inline\">\\psi=e^{i(\\mathbf k\\cdot\\mathbf x-\\omega t)}</span> and <span class=\"fl-inline\">k=|\\mathbf k|</span>. A second time derivative contributes <span class=\"fl-inline\">-\\omega^2</span> and the Laplacian contributes <span class=\"fl-inline\">-k^2</span>. Subtracting the latter gives</p><span class=\"fl-display\">\\mathcal D\\psi=(k^2-\\omega^2/c^2)\\psi.</span><p><b>(c)</b> A nonzero source-free mode must have vanishing coefficient. Therefore <span class=\"fl-inline\">\\omega^2=c^2k^2</span> and the positive-frequency branch has <span class=\"fl-inline\">\\omega=ck</span>. The ratio <span class=\"fl-inline\">\\omega/k</span> is the light speed for <span class=\"fl-inline\">k&gt;0</span>.</p><p><b>(d)</b> The other convention defines <span class=\"fl-inline\">\\mathcal D_{\\rm opp}=-\\mathcal D</span>. Multiply the full equation by <span class=\"fl-inline\">-1</span>.</p><span class=\"fl-display\">\\mathcal D\\psi=S\\ \\Longleftrightarrow\\ \\mathcal D_{\\rm opp}\\psi=-S</span><p>For <span class=\"fl-inline\">S=0</span> the dispersion relation is unchanged, which is why the sign error can hide in a free-wave test.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use a raised and a lowered index. Convert the time derivative to length units. Give the spatial sign.</li><li><b>Part (b), 3 points.</b> Specify the mode. Evaluate the two second derivatives. Combine their signs.</li><li><b>Part (c), 3 points.</b> Set the source to zero. Solve the dispersion relation. Interpret the speed.</li><li><b>Part (d), 3 points.</b> Define the opposite operator. Reverse the source sign. Check the homogeneous limit.</li></ul><h4>Alternative approach</h4><p>A real sine or cosine acquires the same two second-derivative factors. Either one tests the signs without complex notation.</p><h4>Common errors</h4><p>Changing just the operator reverses the response to a fixed physical source. A source-free example alone cannot test that relative sign.</p><h4>Further check</h4><p>The wave four-vector <span class=\"fl-inline\">k^\\mu=(\\omega/c,\\mathbf k)</span> has square <span class=\"fl-inline\">\\omega^2/c^2-k^2</span>. The mode eigenvalue is minus this square. A null wave vector is therefore precisely the condition for a vacuum plane wave.</p>"
 },
 "FRQ-10": {
  "page": 37,
  "why": "<p><b>(a)</b> For a smooth scalar <span class=\"fl-inline\">\\chi</span> choose the transformation</p><span class=\"fl-display\">\\mathbf A'=\\mathbf A+\\nabla\\chi,\\qquad \\phi'=\\phi-\\partial_t\\chi.</span><p>With <span class=\"fl-inline\">A^\\mu=(\\phi/c,\\mathbf A)</span>, this is <span class=\"fl-inline\">A'^\\mu=A^\\mu-\\partial^\\mu\\chi</span>. The raised derivative accounts for the plus sign on the spatial gradient.</p><p><b>(b)</b> Take the curl for the magnetic field and evaluate <span class=\"fl-inline\">-\\nabla\\phi'-\\partial_t\\mathbf A'</span> for the electric field. The added terms are</p><span class=\"fl-display\">\\Delta\\mathbf B=\\nabla\\times\\nabla\\chi=\\mathbf0</span><span class=\"fl-display\">\\Delta\\mathbf E=\\nabla\\partial_t\\chi-\\partial_t\\nabla\\chi=\\mathbf0.</span><p>The electric terms cancel because mixed derivatives commute.</p><p><b>(c)</b> Substituting the potentials in Gauss's law gives <span class=\"fl-inline\">-\\nabla^2\\phi-\\partial_t(\\nabla\\cdot\\mathbf A)=\\rho/\\epsilon_0</span>. To turn the left side into the wave operator on <span class=\"fl-inline\">\\phi</span>, choose</p><span class=\"fl-display\">\\partial_\\mu A^\\mu=\\frac1{c^2}\\partial_t\\phi+\\nabla\\cdot\\mathbf A=0.</span><p>This Lorenz condition also removes the mixed gradient term in the vector equation.</p><p><b>(d)</b> Taking the four-divergence of the transformed potential gives</p><span class=\"fl-display\">\\partial_\\mu A'^\\mu=\\partial_\\mu A^\\mu-\\mathcal D\\chi.</span><p>If the original potential obeys the Lorenz condition, the new one does too whenever <span class=\"fl-inline\">\\mathcal D\\chi=0</span>, subject to the imposed boundary data.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> State the vector shift. Pair it with the scalar shift. Give a consistent sign convention.</li><li><b>Part (b), 3 points.</b> Apply the curl. Include both electric contributions. Justify their cancellation.</li><li><b>Part (c), 3 points.</b> Substitute into Gauss's law. Identify the gauge choice that produces a wave equation. Show the SI factor and four-divergence.</li><li><b>Part (d), 3 points.</b> Transform the four-divergence. Impose the original gauge. Identify the allowed homogeneous freedom.</li></ul><h4>Alternative approach</h4><p>Replace <span class=\"fl-inline\">\\chi</span> by <span class=\"fl-inline\">-\\chi</span> in both transformations. The fields stay the same and the residual function still solves the homogeneous wave equation.</p><h4>Common errors</h4><p>Gauge choice is a condition on potentials. Gauge-related potentials have identical fields even if only one of them satisfies the Lorenz condition.</p><h4>Further check</h4><p>Coulomb gauge imposes <span class=\"fl-inline\">\\nabla\\cdot\\mathbf A=0</span>, leaving a Poisson equation for <span class=\"fl-inline\">\\phi</span>. Lorenz gauge gives wave equations for both potentials. A transverse vacuum radiation mode with <span class=\"fl-inline\">\\phi=0</span> can satisfy both, and its measured fields agree.</p>"
 },
 "FRQ-11": {
  "page": 38,
  "why": "<p><b>(a)</b> For <span class=\"fl-inline\">A^\\mu=(\\phi/c,\\mathbf A)</span>, <span class=\"fl-inline\">J^\\mu=(c\\rho,\\mathbf J)</span> and <span class=\"fl-inline\">\\mathcal D=c^{-2}\\partial_t^2-\\nabla^2</span>, choose the Lorenz gauge. The potential equations read</p><span class=\"fl-display\">\\mathcal D A^\\mu=\\mu_0J^\\mu,\\qquad \\partial_\\mu A^\\mu=0.</span><p>The free index labels four equations.</p><p><b>(b)</b> Multiply the time equation <span class=\"fl-inline\">\\mathcal D(\\phi/c)=\\mu_0 c\\rho</span> by <span class=\"fl-inline\">c</span>. Since <span class=\"fl-inline\">\\mu_0c^2=1/\\epsilon_0</span>, the time and spatial equations reduce to</p><span class=\"fl-display\">\\mathcal D\\phi=\\frac{\\rho}{\\epsilon_0},\\qquad \\mathcal D\\mathbf A=\\mu_0\\mathbf J.</span><p>The spatial equation acts on each Cartesian component.</p><p><b>(c)</b> Differentiate with the contracted index and commute the constant-coefficient derivatives.</p><span class=\"fl-display\">\\mu_0\\partial_\\mu J^\\mu=\\mathcal D(\\partial_\\mu A^\\mu)=0</span><p>Thus admissible sources obey <span class=\"fl-inline\">\\partial_t\\rho+\\nabla\\cdot\\mathbf J=0</span>. The gauge condition must also be enforced by compatible data.</p><p><b>(d)</b> A Green function supplies a particular solution for the prescribed source. Retarded propagation uses earlier source events, while an advanced Green function also solves the local operator equation using later events. Initial conditions and incoming radiation fix any additional homogeneous wave. A causal preparation with no incoming radiation motivates the retarded choice.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the potentials and current. Give the operator and source sign. Include the gauge constraint.</li><li><b>Part (b), 3 points.</b> Expand the time component. Recover the scalar SI coefficient. Give the spatial equations.</li><li><b>Part (c), 3 points.</b> Take the divergence. Use commutation and the gauge. Obtain source continuity.</li><li><b>Part (d), 3 points.</b> Distinguish the two temporal choices. Explain homogeneous freedom. Identify physical data selecting a solution.</li></ul><h4>Alternative approach</h4><p>For <span class=\"fl-inline\">\\nabla^2-c^{-2}\\partial_t^2</span> both source signs must reverse. Multiplying each equation by <span class=\"fl-inline\">-1</span> verifies the equivalence.</p><h4>Common errors</h4><p>A time derivative in a local equation cannot specify whether boundary data come from the past or future. Conservation alone also leaves the incoming field undetermined.</p><h4>Further check</h4><p>In a fixed cell form the residual <span class=\"fl-inline\">R=(Q_{\\rm new}-Q_{\\rm old})/\\Delta t+I_{\\rm out}</span> using the step-averaged net outward current. Losing <span class=\"fl-inline\">6\\,\\mathrm{nC}</span> in <span class=\"fl-inline\">2\\,\\mathrm{ms}</span> gives <span class=\"fl-inline\">R=0</span> for <span class=\"fl-inline\">3\\,\\mu\\mathrm A</span> outward. A persistent residual under refinement signals incompatible data or discretization.</p>"
 },
 "FRQ-12": {
  "page": 39,
  "why": "<p><b>(a)</b> In the charge frame choose the usual static Coulomb potential with zero at infinity. Away from the charge,</p><span class=\"fl-display\">\\phi'=\\frac{q}{4\\pi\\epsilon_0r'},\\qquad\\mathbf A'=\\mathbf0.</span><p>There is no rest-frame current in this model.</p><p><b>(b)</b> Boost the rest four-potential <span class=\"fl-inline\">(\\phi'/c,\\mathbf0)</span> back to the lab. The inverse boost uses a positive mixing term, with <span class=\"fl-inline\">\\beta=v/c</span>.</p><span class=\"fl-display\">\\phi=\\gamma\\phi',\\qquad A_x=\\gamma\\beta\\,\\phi'/c</span><span class=\"fl-display\">\\mathbf A=\\frac{\\mathbf v}{c^2}\\phi</span><p>The transverse components remain zero.</p><p><b>(c)</b> To evaluate the potential, transform the observation event in the forward direction to the rest frame. Put <span class=\"fl-inline\">X=x-vt</span>. Then <span class=\"fl-inline\">x'=\\gamma X</span>, while <span class=\"fl-inline\">y'=y</span> and <span class=\"fl-inline\">z'=z</span>, so</p><span class=\"fl-display\">r'^2=\\gamma^2X^2+y^2+z^2.</span><p>The factor <span class=\"fl-inline\">\\gamma</span> acts only along the motion.</p><p><b>(d)</b> At <span class=\"fl-inline\">v=0</span>, <span class=\"fl-inline\">\\gamma=1</span> and <span class=\"fl-inline\">r'</span> is the ordinary lab radius. The vector potential vanishes and <span class=\"fl-inline\">\\phi</span> becomes Coulomb's potential. The ratio <span class=\"fl-inline\">A_x/\\phi=v/c^2</span> has units <span class=\"fl-inline\">\\mathrm{s/m}</span>, as required for <span class=\"fl-inline\">\\partial_t\\mathbf A</span> and <span class=\"fl-inline\">\\nabla\\phi</span> to share units.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the rest frame. Give the Coulomb potential. Choose the zero vector potential.</li><li><b>Part (b), 3 points.</b> Boost the time component. Find the parallel component with its sign. Account for both transverse components.</li><li><b>Part (c), 3 points.</b> Use coordinates of the same event. Compute the rest-frame longitudinal separation. Include unscaled transverse distances.</li><li><b>Part (d), 3 points.</b> Take the static limit. Check both potentials. Check dimensions through the electric field.</li></ul><h4>Alternative approach</h4><p>A calculation with <span class=\"fl-inline\">A_\\mu</span> gives a minus sign for the covariant spatial entry. Raise the spatial index before reading off <span class=\"fl-inline\">A_x</span> as the Cartesian vector component.</p><h4>Common errors</h4><p>Use the inverse boost for the potential components and the forward one for the event coordinates. Treating <span class=\"fl-inline\">r'</span> as the untransformed lab distance would miss the angular dependence.</p><h4>Further check</h4><p>Because <span class=\"fl-inline\">A_y=0</span>, the transverse field is <span class=\"fl-inline\">E_y=-\\partial_y\\phi=\\gamma qy/(4\\pi\\epsilon_0r'^3)</span>. For <span class=\"fl-inline\">X=0</span> the radius is purely transverse and this field is <span class=\"fl-inline\">\\gamma</span> times the static value at the same separation.</p>"
 },
 "FRQ-13": {
  "page": 39,
  "why": "<p><b>(a)</b> Only the combination <span class=\"fl-inline\">X</span> carries time dependence, so <span class=\"fl-inline\">\\partial_t\\phi=-v\\partial_x\\phi</span>. The vector potential has only an <span class=\"fl-inline\">x</span> component.</p><span class=\"fl-display\">-\\partial_t A_x=\\frac{v^2}{c^2}\\partial_x\\phi</span><span class=\"fl-display\">(E_y,E_z)=\\frac{\\gamma C}{r'^3}(y,z)</span><p>The transverse field comes entirely from the gradient.</p><p><b>(b)</b> The derivative of <span class=\"fl-inline\">r'^2</span> with respect to <span class=\"fl-inline\">x</span> is <span class=\"fl-inline\">2\\gamma^2X</span>. Combining the gradient with the time derivative gives</p><span class=\"fl-display\">-\\partial_x\\phi=\\frac{\\gamma^3 CX}{r'^3}</span><span class=\"fl-display\">E_x=-(1-\\beta^2)\\partial_x\\phi=\\frac{\\gamma CX}{r'^3}.</span><p>Using just the gradient would overestimate the nonzero longitudinal component by <span class=\"fl-inline\">\\gamma^2</span>.</p><p><b>(c)</b> Since <span class=\"fl-inline\">\\mathbf v</span> is constant, <span class=\"fl-inline\">\\nabla\\times\\mathbf A=(\\nabla\\phi\\times\\mathbf v)/c^2</span>. The time derivative of <span class=\"fl-inline\">\\mathbf A</span> is parallel to <span class=\"fl-inline\">\\mathbf v</span>, so crossing it with <span class=\"fl-inline\">\\mathbf v</span> gives zero. Hence</p><span class=\"fl-display\">\\mathbf B=\\frac{\\mathbf v\\times\\mathbf E}{c^2}.</span><p><b>(d)</b> This field applies off the worldline for uniform motion throughout the relevant history. Extrapolating the retarded position with the known constant velocity allows the present separation to appear. Changes in velocity cannot influence distant fields immediately. Acceleration also introduces radiation terms.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Differentiate the moving argument. Evaluate the vector-potential contribution. Give the transverse components.</li><li><b>Part (b), 3 points.</b> Obtain the factor <span class=\"fl-inline\">\\gamma^3</span>. Combine both signed terms. Quantify the error from omitting one.</li><li><b>Part (c), 3 points.</b> Expand the curl. Show which term drops out of the cross product. Recover the correct cross-product order.</li><li><b>Part (d), 3 points.</b> State the motion and observation domain. Explain the present-position expression. Identify what changes for acceleration.</li></ul><h4>Alternative approach</h4><p>Differentiate the equivalent potential <span class=\"fl-inline\">C/\\sqrt{X^2+(1-\\beta^2)(y^2+z^2)}</span> to recover the same components without a separate rest-frame radius.</p><h4>Common errors</h4><p>The magnetic relation alone cannot test the longitudinal term, because crossing with velocity removes that term. Check the field on the axis as well.</p><h4>Further check</h4><p>At the same lab distance <span class=\"fl-inline\">R</span> from the present charge position the axial magnitude is <span class=\"fl-inline\">|C|/(\\gamma^2R^2)</span> and the transverse magnitude is <span class=\"fl-inline\">\\gamma|C|/R^2</span>. Their ratio, transverse to axial, is <span class=\"fl-inline\">\\gamma^3</span> and approaches unity at low speed.</p>"
 },
 "FRQ-14": {
  "page": 40,
  "why": "<p><b>(a)</b> Use <span class=\"fl-inline\">A^\\mu=(\\phi/c,\\mathbf A)</span>, <span class=\"fl-inline\">\\partial^\\mu=(c^{-1}\\partial_t,-\\nabla)</span> and the metric <span class=\"fl-inline\">(+,-,-,-)</span>. Define the field tensor by the antisymmetric derivative</p><span class=\"fl-display\">F^{\\mu\\nu}=\\partial^\\mu A^\\nu-\\partial^\\nu A^\\mu.</span><p><b>(b)</b> Exchanging the two indices reverses the difference, so <span class=\"fl-inline\">F^{\\nu\\mu}=-F^{\\mu\\nu}</span>. The four diagonal entries vanish. Of the twelve remaining entries, one from each reflected pair is independent, leaving six.</p><p><b>(c)</b> Under <span class=\"fl-inline\">A^\\mu\\to A^\\mu-\\partial^\\mu\\chi</span>, the additional terms are</p><span class=\"fl-display\">\\Delta F^{\\mu\\nu}=-\\partial^\\mu\\partial^\\nu\\chi+\\partial^\\nu\\partial^\\mu\\chi.</span><p>For a smooth gauge function the two mixed derivatives are equal and the change vanishes.</p><p><b>(d)</b> The time-space entry is <span class=\"fl-inline\">(\\partial_t A_i+\\partial_i\\phi)/c=-E_i/c</span>, where <span class=\"fl-inline\">A_i</span> here denotes the Cartesian three-vector component. The spatial example <span class=\"fl-inline\">F^{12}=-\\partial_x A_y+\\partial_y A_x=-B_z</span> fixes the cyclic signs.</p><span class=\"fl-display\">F^{\\mu\\nu}=\\begin{pmatrix}0&amp;-e_x&amp;-e_y&amp;-e_z\\\\e_x&amp;0&amp;-B_z&amp;B_y\\\\e_y&amp;B_z&amp;0&amp;-B_x\\\\e_z&amp;-B_y&amp;B_x&amp;0\\end{pmatrix}</span><p>Here <span class=\"fl-inline\">e_i=E_i/c</span> has the same units as <span class=\"fl-inline\">B_i</span>.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify the potential. Declare the raised derivative. Form the ordered difference.</li><li><b>Part (b), 3 points.</b> Demonstrate antisymmetry. Remove the diagonal. Count the independent pairs.</li><li><b>Part (c), 3 points.</b> Transform the potential. Keep both derivative terms. Justify cancellation.</li><li><b>Part (d), 3 points.</b> Relate time-space entries to the electric field. Identify the spatial curl. Assemble consistent signs and units.</li></ul><h4>Alternative approach</h4><p>In differential-form notation the lowered tensor is <span class=\"fl-inline\">F=dA</span>. Adding an exact form to <span class=\"fl-inline\">A</span> leaves <span class=\"fl-inline\">F</span> unchanged because <span class=\"fl-inline\">d^2=0</span>.</p><h4>Common errors</h4><p>A symmetric sum of derivatives would leave gauge-dependent second derivatives. Lowering both indices also reverses the signs of the time-space entries, so label the matrix before reading off fields.</p><h4>Further check</h4><p>To check the matrix, choose a pure field <span class=\"fl-inline\">B_z</span> and set every other field component to zero. Only <span class=\"fl-inline\">F^{12}=-B_z</span> and <span class=\"fl-inline\">F^{21}=B_z</span> survive. Their opposite signs provide a quick orientation test.</p>"
 },
 "FRQ-15": {
  "page": 41,
  "why": "<p><b>(a)</b> With <span class=\"fl-inline\">J^\\nu=(c\\rho,\\mathbf J)</span> and <span class=\"fl-inline\">F^{0i}=-E_i/c</span>, the sourced Maxwell equations have one free index <span class=\"fl-inline\">\\nu</span> and one contracted index <span class=\"fl-inline\">\\mu</span>.</p><span class=\"fl-display\">\\partial_\\mu F^{\\mu\\nu}=\\mu_0J^\\nu</span><p><b>(b)</b> For <span class=\"fl-inline\">\\nu=0</span>, use <span class=\"fl-inline\">F^{i0}=E_i/c</span> to find <span class=\"fl-inline\">\\nabla\\cdot\\mathbf E/c=\\mu_0 c\\rho</span>. The identity <span class=\"fl-inline\">\\mu_0 c^2=1/\\epsilon_0</span> gives Gauss's law. For a spatial index, the time entry gives the negative electric derivative and the other entries form a curl.</p><span class=\"fl-display\">\\nabla\\cdot\\mathbf E=\\frac{\\rho}{\\epsilon_0}</span><span class=\"fl-display\">\\nabla\\times\\mathbf B-\\frac1{c^2}\\partial_t\\mathbf E=\\mu_0\\mathbf J</span><p><b>(c)</b> Differentiate with <span class=\"fl-inline\">\\partial_\\nu</span>. Interchange the two summed indices and use antisymmetry of the field tensor.</p><span class=\"fl-display\">\\partial_\\nu\\partial_\\mu F^{\\mu\\nu}=-\\partial_\\mu\\partial_\\nu F^{\\mu\\nu}</span><p>Commuting derivatives makes the left side equal to its negative. Thus <span class=\"fl-inline\">\\mu_0\\partial_\\nu J^\\nu=0</span>, enforcing continuity.</p><p><b>(d)</b> Check <span class=\"fl-inline\">\\nabla\\cdot\\mathbf B=0</span> and Faraday's law separately, then test the initial and boundary data. Verify units and gauge independence of the fields. Compare predicted energy flux and the force <span class=\"fl-inline\">q(\\mathbf E+\\mathbf u\\times\\mathbf B)</span> on a known probe with measurements.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> State the current convention. Contract the first tensor index. Give the correct source factor.</li><li><b>Part (b), 3 points.</b> Expand the temporal equation. Identify the magnetic curl. Obtain the displacement-current coefficient and sign.</li><li><b>Part (c), 3 points.</b> Differentiate the source. Show antisymmetric cancellation. Conclude four-current conservation.</li><li><b>Part (d), 3 points.</b> Check the homogeneous equations. Check data, gauge independence and units. Propose an energy or force measurement.</li></ul><h4>Alternative approach</h4><p>Expanding all four values of <span class=\"fl-inline\">\\nu</span> avoids index shorthand. For example the spatial derivative in the <span class=\"fl-inline\">x</span> equation is <span class=\"fl-inline\">\\partial_y B_z-\\partial_z B_y</span>.</p><h4>Common errors</h4><p>Summing over the free index too early loses the four distinct equations. The zero double divergence relies on the antisymmetry of <span class=\"fl-inline\">F</span>.</p><h4>Further check</h4><p>Define <span class=\"fl-inline\">\\widetilde F^{\\mu\\nu}=\\tfrac12\\epsilon^{\\mu\\nu\\alpha\\beta}F_{\\alpha\\beta}</span> with <span class=\"fl-inline\">\\epsilon^{0123}=+1</span>. In the absence of magnetic sources the remaining laws are <span class=\"fl-inline\">\\partial_\\mu\\widetilde F^{\\mu\\nu}=0</span>.</p>"
 },
 "FRQ-16": {
  "page": 42,
  "why": "<p><b>(a)</b> In a region with a smooth potential use the lowered components <span class=\"fl-inline\">A_\\mu=(\\phi/c,-\\mathbf A)</span> and write</p><span class=\"fl-display\">F_{\\mu\\nu}=\\partial_\\mu A_\\nu-\\partial_\\nu A_\\mu.</span><p>Raising both indices gives the equivalent definition in the question.</p><p><b>(b)</b> Differentiate and cycle the three labels.</p><span class=\"fl-display\">\\begin{aligned}0={}&amp;\\partial_\\alpha F_{\\beta\\gamma}\\\\&amp;+\\partial_\\beta F_{\\gamma\\alpha}\\\\&amp;+\\partial_\\gamma F_{\\alpha\\beta}.\\end{aligned}</span><p>For example, the terms containing <span class=\"fl-inline\">A_\\gamma</span> are <span class=\"fl-inline\">\\partial_\\alpha\\partial_\\beta A_\\gamma-\\partial_\\beta\\partial_\\alpha A_\\gamma</span>. They cancel by equality of mixed derivatives. Cycling gives the same cancellation for the other two potential components.</p><p><b>(c)</b> For <span class=\"fl-inline\">(1,2,3)</span> the identity reads <span class=\"fl-inline\">-\\nabla\\cdot\\mathbf B=0</span>. For <span class=\"fl-inline\">(0,1,2)</span>, use <span class=\"fl-inline\">F_{12}=-B_z</span> and <span class=\"fl-inline\">F_{0i}=E_i/c</span>. Multiplying the sum by <span class=\"fl-inline\">-c</span> gives</p><span class=\"fl-display\">\\partial_t B_z+\\partial_x E_y-\\partial_y E_x=0.</span><p>Two cyclic copies give the rest of Faraday's law.</p><p><b>(d)</b> The proof is local and assumes regular derivatives. A region surrounding an excluded singularity may need several potential patches. On overlaps the potentials can differ by a gauge transformation while defining the same field. Flux through a closed surface can reveal a global obstruction.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Start with a potential. Use consistent index positions. Form an antisymmetric difference.</li><li><b>Part (b), 3 points.</b> Form the cyclic sum. Exhibit a canceling pair. Explain cancellation of all six terms.</li><li><b>Part (c), 3 points.</b> Recover magnetic Gauss law. Show one Faraday component with signs. Recover the other two by cycling.</li><li><b>Part (d), 3 points.</b> State the local smoothness condition. Recognize a possible global obstruction. Explain matching across patches.</li></ul><h4>Alternative approach</h4><p>Taking <span class=\"fl-inline\">\\partial_\\mu\\widetilde F^{\\mu\\nu}=0</span> for the dual tensor collects the same four independent identities. This formulation also follows by contracting the cyclic sum with the alternating symbol.</p><h4>Common errors</h4><p>These relations follow locally from the potential definition, independent of electric charge and current. Applying the divergence theorem across an excluded point would add an unstated regularity assumption.</p><h4>Further check</h4><p>For an ideal radial monopole field <span class=\"fl-inline\">\\mathbf B=g\\hat{\\mathbf r}/r^2</span>, the divergence vanishes at <span class=\"fl-inline\">r&gt;0</span> but the sphere flux is <span class=\"fl-inline\">4\\pi g</span>. A single smooth potential on the entire sphere would give zero curl flux by Stokes's theorem. Nonzero flux therefore requires patches or a singular description.</p>"
 },
 "FRQ-17": {
  "page": 43,
  "why": "<p><b>(a)</b> A boost mixes the time and spatial indices of <span class=\"fl-inline\">F^{\\mu\\nu}</span>. For example, a boost along <span class=\"fl-inline\">x</span> mixes <span class=\"fl-inline\">F^{02}</span> with <span class=\"fl-inline\">F^{12}</span>. These entries contain <span class=\"fl-inline\">E_y</span> and <span class=\"fl-inline\">B_z</span>. Adding a zero time component to each three-vector would miss this mixing.</p><p><b>(b)</b> Antisymmetry removes four diagonal entries and pairs the twelve off-diagonal entries.</p><span class=\"fl-display\">N=\\frac{4(4-1)}{2}=6</span><p>Three independent pairs include index zero. The other three are purely spatial. These correspond to the three electric and three magnetic components.</p><p><b>(c)</b> Take <span class=\"fl-inline\">\\mathbf E=E\\hat{\\mathbf y}</span> and <span class=\"fl-inline\">\\mathbf B=0</span>. An observer moving with <span class=\"fl-inline\">\\mathbf v=v\\hat{\\mathbf x}</span> measures a magnetic field in the negative <span class=\"fl-inline\">z</span> direction as well as an electric field.</p><span class=\"fl-display\">E'_y=\\gamma E,\\qquad B'_z=-\\gamma vE/c^2</span><p>For a boost parallel to the original field the cross product would vanish.</p><p><b>(d)</b> Two invariant combinations under proper Lorentz transformations are</p><span class=\"fl-display\">I_1=E^2-c^2B^2,\\qquad I_2=\\mathbf E\\cdot\\mathbf B.</span><p>In this example <span class=\"fl-inline\">I_1'=\\gamma^2E^2(1-\\beta^2)=E^2</span> and <span class=\"fl-inline\">I_2'=0</span>. The spacetime interval and total charge of an isolated system are also invariant, and the equations retain their form.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the electric and magnetic entries. Exhibit a pair mixed by a boost. Explain the failure of two separate four-vectors.</li><li><b>Part (b), 3 points.</b> Eliminate diagonal entries. Count independent pairs. Relate both groups to the fields.</li><li><b>Part (c), 3 points.</b> Specify the original fields and frame. Describe the induced magnetic field. Give a direction or a limiting check.</li><li><b>Part (d), 3 points.</b> State a field invariant. Verify it for the example. Distinguish invariant quantities from the covariant equations.</li></ul><h4>Alternative approach</h4><p>Apply the explicit transverse-field transformations from the following chapter. Transforming back with <span class=\"fl-inline\">-v</span> must cancel the induced magnetic field.</p><h4>Common errors</h4><p>Comparing the magnitude of <span class=\"fl-inline\">\\mathbf E</span> alone in two frames misses the contribution carried by <span class=\"fl-inline\">\\mathbf B</span>. The magnetic sign also depends on which frame moves.</p><h4>Further check</h4><p>When <span class=\"fl-inline\">\\mathbf E\\perp\\mathbf B</span> and <span class=\"fl-inline\">E&gt;cB</span>, the boost <span class=\"fl-inline\">\\mathbf v=c^2\\mathbf E\\times\\mathbf B/E^2</span> has speed below <span class=\"fl-inline\">c</span> and sets <span class=\"fl-inline\">\\mathbf B'=0</span>. For <span class=\"fl-inline\">cB&gt;E</span>, use <span class=\"fl-inline\">\\mathbf v=\\mathbf E\\times\\mathbf B/B^2</span> to set <span class=\"fl-inline\">\\mathbf E'=0</span>. A nonzero null field would require speed <span class=\"fl-inline\">c</span> in either construction.</p>"
 },
 "FRQ-18": {
  "page": 43,
  "why": "<p><b>(a)</b> Use units in which one time unit has the same light-travel distance as one length unit. With <span class=\"fl-inline\">c=1</span>, the speed variable <span class=\"fl-inline\">v</span> is the fraction of light speed and energy and momentum use the same unit.</p><span class=\"fl-display\">t'=\\gamma(t-vx),\\qquad P^\\mu=(E,\\mathbf p)</span><p><b>(b)</b> Returning to SI, the time coordinate must have units of length and the time component of four-momentum must have units of momentum. Use the dimensionless speed <span class=\"fl-inline\">\\beta=v/c</span> for a dimensional velocity <span class=\"fl-inline\">v</span>.</p><span class=\"fl-display\">ct'=\\gamma(ct-\\beta x),\\qquad P^\\mu=(E/c,\\mathbf p)</span><p>Dividing the first equation by <span class=\"fl-inline\">c</span> gives <span class=\"fl-inline\">t'=\\gamma(t-vx/c^2)</span>.</p><p><b>(c)</b> From <span class=\"fl-inline\">\\mathbf E=-\\nabla\\phi-\\partial_t\\mathbf A</span>, the vector potential has units of volts times seconds per meter. The time entry <span class=\"fl-inline\">\\phi/c</span> has the same units.</p><span class=\"fl-display\">A^\\mu=(\\phi/c,\\mathbf A)</span><p>This choice also gives <span class=\"fl-inline\">\\mathbf A=\\mathbf v\\phi/c^2</span> for the boosted rest Coulomb potential.</p><p><b>(d)</b> Natural units identify conversion scales. They still distinguish, for example, energy from energy squared. Check a restored formula against a related equation and a physical limit. The rest-frame rule <span class=\"fl-inline\">P^2=m^2c^2</span> requires <span class=\"fl-inline\">E=mc^2</span> when <span class=\"fl-inline\">\\mathbf p=0</span>, fixing the energy normalization.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Declare the unit convention. Write the boost. Give the four-momentum.</li><li><b>Part (b), 3 points.</b> Distinguish velocity from <span class=\"fl-inline\">\\beta</span>. Restore the correct boost factors. Restore momentum units.</li><li><b>Part (c), 3 points.</b> Use the electric-field relation. Compare the component units. State a consistent potential convention.</li><li><b>Part (d), 3 points.</b> Explain what natural units identify. Check linked equations. Use the rest limit.</li></ul><h4>Alternative approach</h4><p>One may work with the time coordinate <span class=\"fl-inline\">t</span> and an explicit dimensionful metric if the metric and the components are changed together.</p><h4>Common errors</h4><p>Inserting an SI speed directly into <span class=\"fl-inline\">1-v^2</span> mixes unlike units. Setting <span class=\"fl-inline\">c=1</span> in one component alone leaves a four-vector with incompatible entries.</p><h4>Further check</h4><p>In units with <span class=\"fl-inline\">c=1</span>, Lorenz gauge reads <span class=\"fl-inline\">\\partial_t\\phi+\\nabla\\cdot\\mathbf A=0</span>. In SI one factor of <span class=\"fl-inline\">1/c</span> comes from the derivative with respect to <span class=\"fl-inline\">ct</span> and another from <span class=\"fl-inline\">\\phi/c</span>, giving <span class=\"fl-inline\">c^{-2}\\partial_t\\phi+\\nabla\\cdot\\mathbf A=0</span>.</p>"
 },
 "FRQ-19": {
  "page": 44,
  "why": "<p><b>(a)</b> Covariance means that a solution and its sources, transformed together to describe the same events, obey the same form of the equations. For a constant Lorentz transformation, the wave operator is invariant and the potential and source transform alike.</p><span class=\"fl-display\">\\mathcal D A^\\mu=\\mu_0J^\\mu</span><span class=\"fl-display\">\\Longrightarrow\\quad\\mathcal D' A'^\\mu=\\mu_0J'^\\mu</span><p>The component values can change.</p><p><b>(b)</b> For a vacuum scalar wave, take a smooth localized profile <span class=\"fl-inline\">f</span>. Two solutions with the same zero source are</p><span class=\"fl-display\">\\psi_+=f(x-ct),\\qquad \\psi_-=f(x+ct).</span><p>Twice differentiating either gives <span class=\"fl-inline\">\\partial_t^2\\psi=c^2\\partial_x^2\\psi</span>. The pulses travel in opposite directions, so specifying the differential equation alone leaves a physical ambiguity.</p><p><b>(c)</b> At <span class=\"fl-inline\">t=0</span> both profiles equal <span class=\"fl-inline\">f(x)</span>, but the velocity data are <span class=\"fl-inline\">\\mp cf'(x)</span>. Those data distinguish the solutions. For an isolated emitter, specifying the source history and excluding incoming free radiation selects the retarded field with compatible initial data.</p><p><b>(d)</b> Track a pulse emitted and absorbed at known events. Transform the source history, detector trajectory, fields and clock readings together. Each frame should predict the same intersection of pulse and detector worldline. In vacuum the endpoint interval is zero in both descriptions even though the elapsed coordinate times differ.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Transform coordinates and components. Include sources. Require agreement of equation form.</li><li><b>Part (b), 3 points.</b> Give two distinct waves. Verify the same equation. Describe how the solutions differ.</li><li><b>Part (c), 3 points.</b> Identify the missing initial derivative. Specify a radiation condition. Explain the retarded choice.</li><li><b>Part (d), 3 points.</b> Specify an observable event. Transform the moving apparatus and field. Compare invariant or coincident data.</li></ul><h4>Alternative approach</h4><p>Two Green functions with the same point source differ by a homogeneous solution. This gives the same distinction between a local equation and the preparation selecting its solution.</p><h4>Common errors</h4><p>Transforming the detector event while leaving the detector worldline fixed can compare two different experiments. Covariance alone cannot guarantee uniqueness.</p><h4>Further check</h4><p>For an outgoing pulse along <span class=\"fl-inline\">+x</span>, <span class=\"fl-inline\">x'-ct'=\\gamma(1+\\beta)(x-ct)</span>. The factor is positive for every physical boost, so the pulse still travels along <span class=\"fl-inline\">+x</span> at <span class=\"fl-inline\">c</span>. Its profile width and the motion of the source transform together.</p>"
 },
 "FRQ-20": {
  "page": 45,
  "why": "<p><b>(a)</b> The two occurrences of <span class=\"fl-inline\">\\alpha</span> form a dummy pair. The covector derivative contracts with the raised derivative to give the scalar operator <span class=\"fl-inline\">\\mathcal D</span>. The free upper index <span class=\"fl-inline\">\\nu</span> labels the components of two four-vectors, with scalar coefficient <span class=\"fl-inline\">\\mu_0</span>.</p><span class=\"fl-display\">A^\\nu=(\\phi/c,\\mathbf A),\\qquad J^\\nu=(c\\rho,\\mathbf J)</span><p><b>(b)</b> The operator is <span class=\"fl-inline\">c^{-2}\\partial_t^2-\\nabla^2</span>. The time component after multiplication by <span class=\"fl-inline\">c</span> is <span class=\"fl-inline\">\\mathcal D\\phi=\\rho/\\epsilon_0</span>, in volts per square meter. In the static limit with no current and vanishing potentials at infinity,</p><span class=\"fl-display\">\\nabla^2\\phi=-\\rho/\\epsilon_0,\\qquad\\mathbf A=\\mathbf0.</span><p>A positive point charge produces an outward electric field, as required. Taking the boost speed to zero recovers this rest description.</p><p><b>(c)</b> Require <span class=\"fl-inline\">\\partial_\\nu J^\\nu=0</span> and impose <span class=\"fl-inline\">\\partial_\\nu A^\\nu=0</span> with compatible initial derivatives. Select the retarded solution for an isolated prepared source with no incoming waves. When boosting, transform that source and its boundary data as well. Reconstruct <span class=\"fl-inline\">\\mathbf E,\\mathbf B</span> and check both sourced and homogeneous Maxwell equations.</p><p><b>(d)</b> Measure the force on a probe of known velocity and compare it with <span class=\"fl-inline\">q(\\mathbf E+\\mathbf u\\times\\mathbf B)</span>. Independently compute the Gauss residual on the numerical grid,</p><span class=\"fl-display\">R_h=\\nabla_h\\cdot\\mathbf E_h-\\rho_h/\\epsilon_0.</span><p>For smooth data, compare the norm on grids of spacing <span class=\"fl-inline\">h</span> and <span class=\"fl-inline\">h/2</span> away from singularities. A converging calculation should reduce the residual.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the dummy contraction. Identify the free index. Classify the fields and coefficient.</li><li><b>Part (b), 3 points.</b> Expand signs and SI factors. Check dimensions. Recover the correct electrostatic limit.</li><li><b>Part (c), 3 points.</b> Check source continuity. Enforce the gauge with consistent data. Specify and transform physical boundary conditions.</li><li><b>Part (d), 3 points.</b> Specify the measured quantity. Form a component residual. Explain refinement and the test domain.</li></ul><h4>Alternative approach</h4><p>The Lorenz residual <span class=\"fl-inline\">c^{-2}\\partial_t\\phi+\\nabla\\cdot\\mathbf A</span> or the continuity residual <span class=\"fl-inline\">\\partial_t\\rho+\\nabla\\cdot\\mathbf J</span> also tests compatibility, alongside a gauge-independent field measurement.</p><h4>Common errors</h4><p>Matching indices leaves signs, coefficients and source choices unchecked. A small residual at one grid spacing can also result from cancellation.</p><h4>Further check</h4><p>For a reproducible numerical check choose <span class=\"fl-inline\">\\phi=\\phi_0\\cos(kx)</span>, <span class=\"fl-inline\">\\rho=\\epsilon_0 k^2\\phi</span> and compatible periodic data. The centered second difference replaces <span class=\"fl-inline\">k^2</span> by <span class=\"fl-inline\">4\\sin^2(kh/2)/h^2</span>. The leading error scales as <span class=\"fl-inline\">h^2</span>, so halving <span class=\"fl-inline\">h</span> should reduce it by about four.</p>"
 }
});
