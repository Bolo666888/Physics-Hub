Feynman.add('2-26', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 5,
  "why": "<p>In the stationary Coulomb solution the current vanishes. Choose <span class=\"fl-inline\">\\mathbf A'=\\mathbf0</span> and integrate the radial field from infinity to get <span class=\"fl-inline\">\\phi'=q/(4\\pi\\epsilon_0r')</span>. Differentiating recovers the electric field, which points outward for <span class=\"fl-inline\">q&gt;0</span>.</p><span class=\"fl-display\">\\mathbf E'=-\\nabla'\\phi'=\\frac{q\\hat{\\mathbf r}'}{4\\pi\\epsilon_0 r'^2}</span>",
  "other": {
   "A": "<p>Integrating the radial field from infinity cancels the minus sign in <span class=\"fl-inline\">\\mathbf E'=-\\nabla'\\phi'</span>. The proposed sign would direct the field of a positive charge inward.</p>",
   "B": "<p>Differentiating this potential gives a field falling as <span class=\"fl-inline\">1/r'^3</span>. Its flux through concentric spheres would depend on radius despite the fixed enclosed charge.</p>",
   "D": "<p>This gives the same electric field, but the zero of potential is at radius <span class=\"fl-inline\">a</span>. At infinity the constant <span class=\"fl-inline\">-kq/a</span> remains.</p>"
  }
 },
 "MCQ-02": {
  "answer": "A",
  "page": 5,
  "why": "<p>In the rest frame only the time entry <span class=\"fl-inline\">\\phi'/c</span> is nonzero. Boosting to a lab where the charge moves along <span class=\"fl-inline\">+x</span> gives <span class=\"fl-inline\">A_x=\\gamma\\beta\\phi'/c</span>. The inverse boost subtracts the mixing term and gives <span class=\"fl-inline\">A'_x=\\gamma(A_x-\\beta\\phi/c)=0</span>.</p>",
  "other": {
   "B": "<p>A spatial rotation of a zero three-vector gives zero. A boost also mixes the longitudinal component with the nonzero time component <span class=\"fl-inline\">\\phi'/c</span>.</p>",
   "C": "<p>The name scalar here refers to spatial rotations. The time component of a four-vector changes under boosts, giving <span class=\"fl-inline\">\\phi=\\gamma\\phi'</span> in this example.</p>",
   "D": "<p>A new observer assigns a different constant velocity to the same charge. The worldline remains straight and the boosted Coulomb solution contains no acceleration radiation.</p>"
  }
 },
 "MCQ-03": {
  "answer": "C",
  "page": 6,
  "why": "<p>For a charge moving along the boost, the lab components are <span class=\"fl-inline\">\\phi=\\gamma\\phi'</span> and <span class=\"fl-inline\">A_\\parallel=\\gamma(v/c)\\phi'/c</span>. Dividing eliminates both <span class=\"fl-inline\">\\gamma</span> and the unknown rest potential.</p><span class=\"fl-display\">\\mathbf A=\\frac{\\mathbf v}{c^2}\\phi</span><p>At fixed nonzero separation the vector potential tends to zero as the speed tends to zero.</p>",
  "other": {
   "A": "<p>The sign depends on which frame contains the moving charge. Here <span class=\"fl-inline\">\\mathbf v</span> is the charge velocity in the lab, so the inverse boost from the charge frame uses a plus sign.</p>",
   "B": "<p>The lab scalar potential <span class=\"fl-inline\">\\phi</span> already contains the factor <span class=\"fl-inline\">\\gamma</span> from <span class=\"fl-inline\">\\phi'</span>. It cancels the same factor in the spatial component when taking their ratio.</p>",
   "D": "<p>This amounts to using the rest-frame potential in place of the boosted one. Both lab components acquire the same boost factor when <span class=\"fl-inline\">\\mathbf A'=\\mathbf0</span>.</p>"
  }
 },
 "MCQ-04": {
  "answer": "A",
  "page": 6,
  "why": "<p>The field event has <span class=\"fl-inline\">x'=\\gamma(x-vt)</span>, <span class=\"fl-inline\">y'=y</span> and <span class=\"fl-inline\">z'=z</span> in the charge frame. Inserting these into the ordinary spatial distance there gives the longitudinal factor <span class=\"fl-inline\">\\gamma^2</span>. Directly beside the charge, <span class=\"fl-inline\">x=vt</span>, so <span class=\"fl-inline\">r'=\\sqrt{y^2+z^2}</span>.</p>",
  "other": {
   "B": "<p>Only the coordinate parallel to the boost mixes with time. Right beside the charge, the rest-frame distance should equal <span class=\"fl-inline\">\\sqrt{y^2+z^2}</span> for every speed.</p>",
   "C": "<p>This uses the lab distance at one lab time. The field event's longitudinal coordinate in the charge frame is <span class=\"fl-inline\">\\gamma(x-vt)</span>, so its square contains <span class=\"fl-inline\">\\gamma^2</span>.</p>",
   "D": "<p>A moving rod's lab length is its rest length divided by <span class=\"fl-inline\">\\gamma</span>. Here the task goes from a lab separation to the rest-frame field coordinate, inverting that factor.</p>"
  }
 },
 "MCQ-05": {
  "answer": "C",
  "page": 6,
  "why": "<p>Trace the observation event back along its past light cone. The delay is the distance from the emission point to the observer divided by <span class=\"fl-inline\">c</span>. For a stationary charge at <span class=\"fl-inline\">\\mathbf x_0</span> this solves explicitly as</p><span class=\"fl-display\">t_r=t-\\frac{|\\mathbf x-\\mathbf x_0|}{c}.</span>",
  "other": {
   "A": "<p>The wave travels from the position at emission. During that trip a moving charge can change its distance from the observer, so substituting its present position changes the delay.</p>",
   "B": "<p>A positive right side would place the source event after the observation. This selects the advanced light cone.</p>",
   "D": "<p>Both spacetime events are specified in the same frame. The null interval already determines their coordinate-time difference, with no conversion to the source's proper time.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 7,
  "why": "<p>During the light-travel interval a uniformly moving source covers exactly <span class=\"fl-inline\">\\mathbf v(t-t_r)</span>. Adding this displacement to its retarded position gives its current position. If the velocity changes, that extrapolation uses the wrong displacement, so the shortcut fails.</p>",
  "other": {
   "B": "<p>For nonzero velocity the charge has moved by <span class=\"fl-inline\">\\mathbf v(t-t_r)</span> since emission. The two positions enter different stages of the calculation.</p>",
   "C": "<p>The velocity field contains the factor <span class=\"fl-inline\">\\hat{\\mathbf n}-\\mathbf v/c</span> with <span class=\"fl-inline\">\\hat{\\mathbf n}</span> the retarded line of sight. Its second term accounts for motion after emission in the uniform-velocity construction.</p>",
   "D": "<p>In that gauge the potentials satisfy wave equations. Retarded solutions still use earlier source data, especially when the trajectory bends.</p>"
  }
 },
 "MCQ-07": {
  "answer": "D",
  "page": 7,
  "why": "<p>Extend the tangent to the trajectory at emission using the position and velocity at <span class=\"fl-inline\">t_r</span>. The result at observation time is</p><span class=\"fl-display\">\\mathbf x_{\\rm proj}=\\mathbf x_q(t_r)+\\mathbf v(t_r)(t-t_r).</span><p>Two trajectories agreeing up to emission can yield this same projected point and different actual positions at <span class=\"fl-inline\">t</span>.</p>",
  "other": {
   "A": "<p>This extrapolates from later data toward emission. The projected position uses only data available on the observer's past light cone.</p>",
   "B": "<p>Motion after emission can change without affecting the field already arriving. The true position can therefore differ from the extrapolation based on the emitted signal.</p>",
   "C": "<p>That is a second-order coordinate approximation to the actual position. The projection is defined by a straight tangent and excludes any bending.</p>"
  }
 },
 "MCQ-08": {
  "answer": "C",
  "page": 8,
  "why": "<p>A single boost of the Coulomb solution handles a uniformly moving source. For general motion the wave equation and the causal boundary choice select earlier source events. Linearity then permits adding the retarded contributions of many charges to obtain the total potential.</p>",
  "other": {
   "A": "<p>The factor <span class=\"fl-inline\">\\gamma</span> follows from the Lorentz transformation for any specified subluminal speed. It does not select a time direction for the field solution.</p>",
   "B": "<p>This is the starting Coulomb solution. The new issue is how changes in the motion affect a distant event.</p>",
   "D": "<p>A boost relates descriptions of the same events. That kinematic rule can be applied to either advanced or retarded solutions, so it cannot select between them.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 8,
  "why": "<p>At a fixed detector let <span class=\"fl-inline\">R=|\\mathbf x-\\mathbf x_q(t_r)|</span> and let <span class=\"fl-inline\">\\hat{\\mathbf n}</span> point from the emission point to the detector. A moving source changes the distance at the rate <span class=\"fl-inline\">dR/dt_r=-\\hat{\\mathbf n}\\cdot\\mathbf v(t_r)</span>. Differentiate <span class=\"fl-inline\">t=t_r+R/c</span> and invert.</p><span class=\"fl-display\">\\frac{\\partial t_r}{\\partial t}=\\frac{1}{1-\\hat{\\mathbf n}\\cdot\\mathbf v(t_r)/c}</span><p>Now apply the chain rule to the velocity in the retarded potential.</p><span class=\"fl-display\">\\partial_t\\mathbf v(t_r)=\\mathbf a(t_r)\\,\\partial_t t_r</span><p>For a point charge this differentiation supplies acceleration terms. The radiation field falls as <span class=\"fl-inline\">1/R</span> at large distance, while the velocity field falls as <span class=\"fl-inline\">1/R^2</span>.</p>",
  "other": {
   "B": "<p>In the point-charge potential the denominator contains the emission distance and radial velocity factor. The source acceleration first enters when taking derivatives to obtain the fields.</p>",
   "C": "<p>One derivative of the source distance brings in a source velocity. To produce acceleration with a single derivative one needs the dependence on velocity itself.</p>",
   "D": "<p>A field and a potential have different units. Differentiation of the potentials at a common observation event produces both the velocity and the acceleration parts of the field.</p>"
  }
 },
 "MCQ-10": {
  "answer": "C",
  "page": 8,
  "why": "<p>A field reading belongs to a specific detector event. Under an <span class=\"fl-inline\">x</span> boost, transform the detector's time and position along with the source trajectory, current and fields. For a detector at rest at <span class=\"fl-inline\">x=x_0</span> in the lab, eliminating lab time gives</p><span class=\"fl-display\">x'=\\frac{x_0}{\\gamma}-vt'.</span><p>The detector moves at <span class=\"fl-inline\">-v</span> in the primed description. Holding <span class=\"fl-inline\">x'</span> fixed instead would sample another path.</p>",
  "other": {
   "A": "<p>This would describe a detector at rest in the new frame. The original detector moves in that frame.</p>",
   "B": "<p>A boost mixes position and time. Keeping the old time while transforming only the source positions can assign a reading to the wrong source history.</p>",
   "D": "<p>The contracted separation gives the intercept at <span class=\"fl-inline\">t'=0</span>. For subsequent readings the detector position contains the additional term <span class=\"fl-inline\">-vt'</span>.</p>"
  }
 },
 "MCQ-11": {
  "answer": "D",
  "page": 9,
  "why": "<p>Check the signs under <span class=\"fl-inline\">\\mathbf A\\to\\mathbf A+\\nabla\\chi</span> and <span class=\"fl-inline\">\\phi\\to\\phi-\\partial_t\\chi</span>. The extra terms in <span class=\"fl-inline\">-\\nabla\\phi-\\partial_t\\mathbf A</span> cancel by equality of mixed derivatives.</p><span class=\"fl-display\">\\nabla\\partial_t\\chi-\\partial_t\\nabla\\chi=\\mathbf0</span><p>For static potentials the same formula gives the familiar field down the potential gradient.</p>",
  "other": {
   "A": "<p>In a time-independent potential this would direct a positive test charge uphill in electric potential. The work done by the field is the decrease in potential energy.</p>",
   "B": "<p>With this relative sign a change of gauge adds two copies of <span class=\"fl-inline\">\\nabla\\partial_t\\chi</span>. The physical electric field must be independent of the gauge function.</p>",
   "C": "<p>This gradient has zero curl for smooth <span class=\"fl-inline\">\\phi</span>. A changing magnetic field requires a circulating electric field that the vector potential supplies.</p>"
  }
 },
 "MCQ-12": {
  "answer": "B",
  "page": 9,
  "why": "<p>The profile depends on <span class=\"fl-inline\">x-vt</span>, so <span class=\"fl-inline\">\\partial_t\\phi=-v\\partial_x\\phi</span>. Substitution into <span class=\"fl-inline\">A_x=v\\phi/c^2</span> shows how the time derivative reduces the longitudinal field.</p><span class=\"fl-display\">E_x=-(1-\\beta^2)\\partial_x\\phi</span><p>Omitting that correction makes any nonzero longitudinal result too large by <span class=\"fl-inline\">\\gamma^2</span>.</p>",
  "other": {
   "A": "<p>This sign would reinforce the scalar contribution for a translating profile, giving a factor <span class=\"fl-inline\">1+\\beta^2</span> where cancellation is required.</p>",
   "C": "<p>That doubles even the static result. When <span class=\"fl-inline\">v=0</span>, the vector potential vanishes and the scalar gradient already gives the complete Coulomb field.</p>",
   "D": "<p>The profile translates past the observer. At a fixed lab point <span class=\"fl-inline\">A_x</span> varies with <span class=\"fl-inline\">x-vt</span> even when <span class=\"fl-inline\">v</span> stays constant.</p>"
  }
 },
 "MCQ-13": {
  "answer": "A",
  "page": 10,
  "why": "<p>For positive charge the uniform-motion formula multiplies the present displacement by a positive factor that depends on angle. For motion along <span class=\"fl-inline\">+x</span>, the arrows ahead and behind point toward <span class=\"fl-inline\">+x</span> and <span class=\"fl-inline\">-x</span>, and those above and below point toward <span class=\"fl-inline\">+y</span> and <span class=\"fl-inline\">-y</span>. A negative charge reverses all four arrows.</p>",
  "other": {
   "B": "<p>The velocity field points along <span class=\"fl-inline\">\\hat{\\mathbf n}-\\mathbf v/c</span>. Multiplying by the emission distance gives the displacement from the present position for uniform motion.</p>",
   "C": "<p>Directly ahead of the charge the electric field points along the motion. The transverse enhancement affects strength, without removing the axial field.</p>",
   "D": "<p>At a point both ahead of and above the charge the displacement has longitudinal and transverse components. Both survive in the electric field.</p>"
  }
 },
 "MCQ-14": {
  "answer": "C",
  "page": 10,
  "why": "<p>The angular factor is <span class=\"fl-inline\">(1-\\beta^2)/(1-\\beta^2\\sin^2\\theta)^{3/2}</span>. Directly ahead, <span class=\"fl-inline\">\\sin\\theta=0</span>, so only the numerator remains. At <span class=\"fl-inline\">\\beta=0.8</span> the field is <span class=\"fl-inline\">1-0.8^2=0.36</span> times the static field at that distance.</p>",
  "other": {
   "A": "<p>The longitudinal field is unchanged at a fixed event under a boost parallel to it. The resting charge's distance to that event is <span class=\"fl-inline\">\\gamma</span> times the lab separation, so the inverse square gives two powers.</p>",
   "B": "<p>This would enhance the axial field. At the same lab distance the rest-frame displacement is larger, reducing the Coulomb field there.</p>",
   "D": "<p>This enhancement applies in the equatorial plane. Directly ahead there is no transverse electric component to receive that factor.</p>"
  }
 },
 "MCQ-15": {
  "answer": "B",
  "page": 10,
  "why": "<p>At a side point <span class=\"fl-inline\">\\sin^2\\theta=1</span>. The denominator of the angular factor contributes one more square root than its numerator, giving</p><span class=\"fl-display\">\\frac{E_{\\rm side}}{E_C}=\\frac{1-\\beta^2}{(1-\\beta^2)^{3/2}}=\\gamma .</span><p>At <span class=\"fl-inline\">\\beta=0.6</span> the ratio is <span class=\"fl-inline\">1/0.8=1.25</span>, while the axial ratio is <span class=\"fl-inline\">0.64</span>.</p>",
  "other": {
   "A": "<p>The axial result uses <span class=\"fl-inline\">\\sin\\theta=0</span>. At a side point the angular denominator is <span class=\"fl-inline\">(1-\\beta^2)^{3/2}</span> and cannot be dropped.</p>",
   "C": "<p>At equal transverse distance a pure Coulomb field gains one factor of <span class=\"fl-inline\">\\gamma</span> in the boost. Squaring that factor would describe a change of electric energy density.</p>",
   "D": "<p>The transverse distance stays unchanged in the boost, but the transverse electric component transforms. The unchanged distance alone is insufficient to recover the lab field.</p>"
  }
 },
 "MCQ-16": {
  "answer": "C",
  "page": 11,
  "why": "<p>Sum the radial flux through spherical rings at one lab time. The rings near the equator carry enhanced flux, while the polar regions carry less. Their sum is fixed by the charge inside.</p><span class=\"fl-display\">\\oint\\mathbf E\\cdot d\\mathbf a=\\frac q{\\epsilon_0}</span><p>The same law holds for any closed surface that contains the source strictly inside.</p>",
  "other": {
   "A": "<p>This uses the weakest, axial field at all points of a sphere. The larger flux per area near its equator compensates for the weaker polar field.</p>",
   "B": "<p>The transverse enhancement by <span class=\"fl-inline\">\\gamma</span> applies only to the equatorial field. It does not multiply the charge or the flux through the entire closed surface.</p>",
   "D": "<p>A deformation of the closed surface changes local angles and areas. With no charge crossing it, Gauss's law gives the same total flux.</p>"
  }
 },
 "MCQ-17": {
  "answer": "D",
  "page": 11,
  "why": "<p>Take the curl of <span class=\"fl-inline\">\\mathbf A=\\mathbf v\\phi/c^2</span> for constant source velocity. Because <span class=\"fl-inline\">\\partial_t\\mathbf A</span> is parallel to <span class=\"fl-inline\">\\mathbf v</span>, it makes no contribution to <span class=\"fl-inline\">\\mathbf v\\times\\mathbf E</span>.</p><span class=\"fl-display\">\\mathbf B=\\frac{\\nabla\\phi\\times\\mathbf v}{c^2}=\\frac{\\mathbf v\\times\\mathbf E}{c^2}</span><p>On either side along the motion axis, the radial field is collinear with velocity and <span class=\"fl-inline\">\\mathbf B=0</span>.</p>",
  "other": {
   "A": "<p>The factor <span class=\"fl-inline\">v/c</span> is dimensionless. The resulting units would still be electric-field units, whereas <span class=\"fl-inline\">B</span> has the units of <span class=\"fl-inline\">E/c</span>.</p>",
   "B": "<p>The boosted electric field already includes the factor for the transverse transformation. Forming the ratio of the two lab fields cancels that factor.</p>",
   "C": "<p>Take a positive charge moving along <span class=\"fl-inline\">+x</span> and an observation point directly above it along <span class=\"fl-inline\">+y</span>. The circulation is along <span class=\"fl-inline\">+z</span> there. This reversed order would give <span class=\"fl-inline\">-z</span>.</p>"
  }
 },
 "MCQ-18": {
  "answer": "D",
  "page": 12,
  "why": "<p>On the axis the electric field of a uniformly moving point charge is collinear with its velocity. Their cross product vanishes.</p><span class=\"fl-display\">B=\\frac{vE}{c^2}|\\sin\\theta|</span><p>At fixed nonzero distance, moving slightly off the axis introduces a small transverse electric component and a magnetic field circulating around the axis.</p>",
  "other": {
   "A": "<p>The wave relation applies to transverse fields traveling at <span class=\"fl-inline\">c</span>. The electric field here is longitudinal on the motion axis.</p>",
   "B": "<p>This is the magnitude when <span class=\"fl-inline\">\\mathbf v</span> and <span class=\"fl-inline\">\\mathbf E</span> make a right angle. On the axis their angle is either zero or <span class=\"fl-inline\">\\pi</span>.</p>",
   "C": "<p>That describes the electric field of the moving charge. Its magnetic field circulates about the axis and cannot have a longitudinal component.</p>"
  }
 },
 "MCQ-19": {
  "answer": "D",
  "page": 12,
  "why": "<p>A compressed Coulomb pattern can depict one uniformly moving source. Superpose a magnetic background and a boost now adds a transverse electric contribution <span class=\"fl-inline\">\\gamma\\,\\mathbf v\\times\\mathbf B_{\\rm bg}</span>. Deforming the old electric lines alone would miss that contribution entirely.</p>",
  "other": {
   "A": "<p>The transformation at an event is linear and acts on the total field. All source contributions undergo the same boost.</p>",
   "B": "<p>A pure magnetic field starts with no electric lines at all, yet a transverse boost can produce a nonzero electric field. Rescaling the original line density could never produce it.</p>",
   "C": "<p>The parallel electric component remains unchanged. The transverse components can still be nonzero and depend on the original magnetic field.</p>"
  }
 },
 "MCQ-20": {
  "answer": "A",
  "page": 13,
  "why": "<p>The Lorentz forces act on particles while the fields also store and transport momentum. In Chapter 27 the vacuum field momentum density is</p><span class=\"fl-display\">\\mathbf g=\\epsilon_0\\mathbf E\\times\\mathbf B .</span><p>A complete momentum balance includes its rate of change and stresses on the surrounding surface. The two particle forces by themselves can have a nonzero sum.</p>",
  "other": {
   "B": "<p>The electric charge carried by each particle is invariant. The fields and currents used to compute its force transform between frames.</p>",
   "C": "<p>A transverse force changes the direction of a particle's momentum without changing its kinetic energy. A zero power contribution alone says nothing about the momentum balance.</p>",
   "D": "<p>The two observation events generally have different retarded source events. An earlier force pair cannot account for the momentum presently stored in the fields.</p>"
  }
 },
 "MCQ-21": {
  "answer": "B",
  "page": 13,
  "why": "<p>Choose the boost along <span class=\"fl-inline\">x</span>. The electric component <span class=\"fl-inline\">E_x</span> comes from the antisymmetric <span class=\"fl-inline\">0,x</span> pair. Its boost factor is the determinant <span class=\"fl-inline\">\\gamma^2(1-\\beta^2)=1</span>. The entry for <span class=\"fl-inline\">B_x</span> uses <span class=\"fl-inline\">y,z</span>, which are unaffected. Both parallel components stay fixed.</p>",
  "other": {
   "A": "<p>The mixing term <span class=\"fl-inline\">\\mathbf v\\times\\mathbf B</span> is transverse. The remaining longitudinal factors combine to leave the parallel component unchanged.</p>",
   "C": "<p>A pure electric field transverse to the boost grows in magnitude by <span class=\"fl-inline\">\\gamma</span>. One needs both fields to form the invariant <span class=\"fl-inline\">E^2-c^2B^2</span>.</p>",
   "D": "<p>A boost of a pure magnetic field can induce a transverse electric component starting from zero. The unchanged transverse position coordinates do not imply unchanged transverse fields.</p>"
  }
 },
 "MCQ-22": {
  "answer": "B",
  "page": 13,
  "why": "<p>For <span class=\"fl-inline\">S'</span> moving at <span class=\"fl-inline\">\\mathbf v</span> relative to <span class=\"fl-inline\">S</span>, a charge at rest in <span class=\"fl-inline\">S'</span> moves with <span class=\"fl-inline\">\\mathbf v</span> in <span class=\"fl-inline\">S</span>. Its lab magnetic force explains the positive cross product in the electric transformation.</p><span class=\"fl-display\">\\mathbf E'_\\perp=\\gamma(\\mathbf E_\\perp+\\mathbf v\\times\\mathbf B)</span><p>For the inverse, exchange primed and unprimed fields and replace <span class=\"fl-inline\">\\mathbf v</span> by <span class=\"fl-inline\">-\\mathbf v</span>.</p>",
  "other": {
   "A": "<p>The minus sign belongs to the inverse boost. With <span class=\"fl-inline\">\\mathbf E=0</span>, a test charge at rest in the primed frame moves with <span class=\"fl-inline\">+\\mathbf v</span> in the original frame and feels <span class=\"fl-inline\">q\\mathbf v\\times\\mathbf B</span>.</p>",
   "C": "<p>A transverse pure electric field would shrink under this rule. Together with the induced magnetic field that would reduce <span class=\"fl-inline\">E^2-c^2B^2</span>, violating invariance.</p>",
   "D": "<p>The boost acts on both tensor entries. Starting with a pure transverse magnetic field gives an electric magnitude <span class=\"fl-inline\">\\gamma vB</span>, so the factor on the cross term matters too.</p>"
  }
 },
 "MCQ-23": {
  "answer": "C",
  "page": 14,
  "why": "<p>The magnetic transformation contains the opposite mixing sign to the electric one. In SI, <span class=\"fl-inline\">vE/c^2</span> has the units of magnetic field. With <span class=\"fl-inline\">\\mathbf B=0</span> and a transverse electric field the equation reduces to</p><span class=\"fl-display\">\\mathbf B'=-\\frac{\\gamma}{c^2}\\mathbf v\\times\\mathbf E .</span><p>For velocity along <span class=\"fl-inline\">+x</span> and electric field along <span class=\"fl-inline\">+y</span> the induced field points toward <span class=\"fl-inline\">-z</span>.</p>",
  "other": {
   "A": "<p>With <span class=\"fl-inline\">\\mathbf E</span> along <span class=\"fl-inline\">+y</span> and the new frame moving along <span class=\"fl-inline\">+x</span>, sources at rest in the original frame move along <span class=\"fl-inline\">-x</span> in the new one. The induced magnetic field of a pure electric configuration points toward <span class=\"fl-inline\">-z</span>.</p>",
   "B": "<p>Dividing <span class=\"fl-inline\">vE</span> by <span class=\"fl-inline\">c</span> still leaves the units of electric field. The extra division by <span class=\"fl-inline\">c</span> converts those units to teslas.</p>",
   "D": "<p>Starting from a purely electric field, this rule predicts no magnetic field for any boost. Transverse relative motion of the charges can generate a nonzero magnetic field.</p>"
  }
 },
 "MCQ-24": {
  "answer": "B",
  "page": 14,
  "why": "<p>For a transverse boost of a pure electric field the measured magnitudes are <span class=\"fl-inline\">E'=\\gamma E</span> and <span class=\"fl-inline\">B'=\\gamma vE/c^2</span>. Both changes are needed to keep the invariant fixed.</p><span class=\"fl-display\">E'^2-c^2B'^2=\\gamma^2(1-\\beta^2)E^2=E^2</span>",
  "other": {
   "A": "<p>The invariant <span class=\"fl-inline\">E'^2-c^2 B'^2</span> would then exceed its original value. The new magnetic term makes up exactly the difference.</p>",
   "C": "<p>Keeping <span class=\"fl-inline\">E</span> fixed while generating a magnetic field would make the same invariant smaller. The electric field must also change.</p>",
   "D": "<p>For a boost parallel to the field the mixing term vanishes. Here the angle is <span class=\"fl-inline\">90^\\circ</span>, so the magnetic term <span class=\"fl-inline\">\\mathbf v\\times\\mathbf E</span> has maximum magnitude at this speed.</p>"
  }
 },
 "MCQ-25": {
  "answer": "A",
  "page": 15,
  "why": "<p>A parallel boost has <span class=\"fl-inline\">\\mathbf v\\times\\mathbf E=\\mathbf0</span>, so a pure electric field stays purely electric. Tilt the boost by angle <span class=\"fl-inline\">\\theta</span> at fixed speed and it generates</p><span class=\"fl-display\">B'=\\frac{\\gamma vE}{c^2}|\\sin\\theta| .</span><p>Near zero angle the magnitude grows linearly with <span class=\"fl-inline\">|\\theta|</span> in radians.</p>",
  "other": {
   "B": "<p>A parallel field would make the product <span class=\"fl-inline\">\\mathbf E'\\cdot\\mathbf B'</span> nonzero. That product vanishes in the initial frame and is invariant under boosts.</p>",
   "C": "<p>This magnitude uses the perpendicular case. In the stated geometry the sine of the angle between <span class=\"fl-inline\">\\mathbf v</span> and <span class=\"fl-inline\">\\mathbf E</span> is zero.</p>",
   "D": "<p>This ratio describes a traveling plane wave. It would incorrectly predict a finite induced field even as the speed approaches zero.</p>"
  }
 },
 "MCQ-26": {
  "answer": "A",
  "page": 15,
  "why": "<p>The four diagonal entries vanish and each off-diagonal entry fixes its reflected partner. That leaves <span class=\"fl-inline\">4\\cdot3/2=6</span> independent entries. In the convention <span class=\"fl-inline\">F^{0i}=-E_i/c</span>, three contain the electric field and <span class=\"fl-inline\">(F^{23},F^{31},F^{12})=-\\mathbf B</span> supplies the other three.</p>",
  "other": {
   "B": "<p>Four counts the entries in a single four-vector. Here each independent entry uses a pair of distinct indices from four choices.</p>",
   "C": "<p>Sixteen counts all the positions in a <span class=\"fl-inline\">4\\times4</span> array. The diagonals vanish and entries on opposite sides of the diagonal are negatives of one another.</p>",
   "D": "<p>Nine is the number of positions in the spatial block alone. Only three of those are independent, and the time-space pairs add three more.</p>"
  }
 },
 "MCQ-27": {
  "answer": "C",
  "page": 15,
  "why": "<p>A boost mixes, for example, <span class=\"fl-inline\">E_y</span> with <span class=\"fl-inline\">B_z</span>. This requires both sets of entries. In three dimensions the antisymmetric angular momentum array <span class=\"fl-inline\">L_{ij}=x_i p_j-x_j p_i</span> has just three independent spatial pairs. In spacetime the three additional time-space pairs give six.</p>",
  "other": {
   "A": "<p>A four-momentum is a counterexample. Its spatial momentum can change under boosts while its Minkowski norm stays fixed.</p>",
   "B": "<p>Three-momentum is precisely the spatial part of four-momentum. The obstruction here is the way boosts mix two different three-fields.</p>",
   "D": "<p>With no initial electric field, a transverse boost of a magnetic field produces an electric field. Separate transformations of the three components alone miss this effect.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 16,
  "why": "<p>Both indices of <span class=\"fl-inline\">F^{\\mu\\nu}</span> are raised, so each receives one Lorentz transformation. For an <span class=\"fl-inline\">x</span> boost the <span class=\"fl-inline\">y</span> index stays fixed while the <span class=\"fl-inline\">0</span> and <span class=\"fl-inline\">1</span> entries mix.</p><span class=\"fl-display\">F'^{02}=\\gamma(F^{02}-\\beta F^{12})</span><span class=\"fl-display\">F'^{12}=\\gamma(F^{12}-\\beta F^{02})</span><p>This is the pair that mixes <span class=\"fl-inline\">E_y</span> and <span class=\"fl-inline\">B_z</span>.</p>",
  "other": {
   "A": "<p>The second index still labels a component in the original frame. Transforming one index alone generally destroys the antisymmetry expected in the new frame.</p>",
   "C": "<p>A similarity transformation acts on an array with one index raised and one lowered. Two upper indices require <span class=\"fl-inline\">\\Lambda F\\Lambda^{\\mathsf T}</span> in matrix notation.</p>",
   "D": "<p>Pure boosts in standard axes have symmetric matrices and can mask this transpose error. A spatial rotation distinguishes this order from the one appropriate to two raised indices.</p>"
  }
 },
 "MCQ-29": {
  "answer": "C",
  "page": 16,
  "why": "<p>Contract the field tensor with its lowered version. The mixed and spatial entries contribute with opposite signs.</p><span class=\"fl-display\">F_{\\mu\\nu}F^{\\mu\\nu}=2(B^2-E^2/c^2)</span><p>Multiplying by <span class=\"fl-inline\">-c^2/2</span> gives the required invariant. For a vacuum plane wave <span class=\"fl-inline\">E=cB</span>, so it vanishes at every phase.</p>",
  "other": {
   "A": "<p>This component stays fixed for an <span class=\"fl-inline\">x</span> boost. A transverse boost of a pure field initially along <span class=\"fl-inline\">x</span> changes it by a factor <span class=\"fl-inline\">\\gamma</span>.</p>",
   "B": "<p>This sum is proportional to the standard field energy density. A transverse boost of a purely electric configuration increases the electric contribution and adds a magnetic one.</p>",
   "D": "<p>For a plane wave propagating along a boost, both magnitudes acquire the same Doppler factor. Their sum retains the factor instead of canceling it.</p>"
  }
 },
 "MCQ-30": {
  "answer": "B",
  "page": 17,
  "why": "<p>The contraction of the field tensor with its dual is proportional to <span class=\"fl-inline\">\\mathbf E\\cdot\\mathbf B</span>. This pseudoscalar is unchanged under boosts and ordinary rotations. A nonzero value immediately rules out every frame with a purely electric or purely magnetic field.</p>",
  "other": {
   "A": "<p>A transverse boost of a pure electric field produces a magnetic field and increases the electric magnitude. Both changes raise this sum.</p>",
   "C": "<p>A pure electric field has zero cross product. After a transverse boost the new electric and magnetic fields are perpendicular and both nonzero.</p>",
   "D": "<p>Electric divergence measures charge density by Gauss's law. Density mixes with the longitudinal current under a boost, so it is observer dependent.</p>"
  }
 },
 "MCQ-31": {
  "answer": "D",
  "page": 17,
  "why": "<p>If one field vanished in some frame, the scalar product there would be zero. That contradicts invariance under boosts. For example, parallel nonzero fields give <span class=\"fl-inline\">\\mathbf E\\cdot\\mathbf B=EB</span> and cannot be separated into a pure field by changing observers.</p>",
  "other": {
   "A": "<p>Perpendicular fields would have a vanishing scalar product. The nonzero value measured in the first frame survives every boost.</p>",
   "B": "<p>In a single vacuum plane wave <span class=\"fl-inline\">\\mathbf E\\cdot\\mathbf B=0</span>. A boost of these fields must retain the original nonzero product.</p>",
   "C": "<p>One longitudinal and one purely transverse vector are orthogonal. That would erase the measured nonzero scalar product.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 18,
  "why": "<p>To cancel <span class=\"fl-inline\">\\mathbf B</span>, choose a boost in the direction of <span class=\"fl-inline\">\\mathbf E\\times\\mathbf B</span>. Its velocity is <span class=\"fl-inline\">\\mathbf v=c^2\\mathbf E\\times\\mathbf B/E^2</span>. Perpendicularity gives <span class=\"fl-inline\">\\mathbf v\\times\\mathbf E=c^2\\mathbf B</span>, so the transverse magnetic field transforms to zero.</p><span class=\"fl-display\">\\frac{v}{c}=\\frac{cB}{E}=\\frac12</span><p>The remaining electric field follows from the first invariant.</p><span class=\"fl-display\">E'^2=E^2-c^2 B^2=3c^2 B^2</span><p>For the opposite inequality, <span class=\"fl-inline\">E&lt;cB</span> with the fields still perpendicular, a boost at <span class=\"fl-inline\">\\mathbf v=\\mathbf E\\times\\mathbf B/B^2</span> instead removes the electric field.</p>",
  "other": {
   "A": "<p>Here <span class=\"fl-inline\">E^2-c^2B^2=3c^2B^2&gt;0</span>. If both fields vanished this invariant would be zero.</p>",
   "B": "<p>Without an electric field the first invariant would be <span class=\"fl-inline\">-c^2B'^2\\leq0</span>. It cannot equal the positive value measured here.</p>",
   "D": "<p>Equal electric and scaled magnetic magnitudes would give zero for the first invariant. Orthogonality alone cannot guarantee that equality.</p>"
  }
 },
 "MCQ-33": {
  "answer": "D",
  "page": 18,
  "why": "<p>In a vacuum plane wave <span class=\"fl-inline\">E=cB</span> and the fields are perpendicular. Removing one while preserving <span class=\"fl-inline\">E^2-c^2B^2=0</span> would force both to vanish. An invertible boost cannot erase a nonzero tensor. For a boost along propagation both amplitudes scale by the positive factor</p><span class=\"fl-display\">\\sqrt{\\frac{1-\\beta}{1+\\beta}},\\qquad |\\beta|&lt;1 .</span>",
  "other": {
   "A": "<p>Moving along the direction of travel redshifts the wave and lowers both amplitudes. They can become very small without vanishing under a finite boost.</p>",
   "B": "<p>Transverse plane-wave fields are perpendicular, so this product is zero. By itself a zero product would also allow a purely electric field.</p>",
   "C": "<p>Boost along propagation and the direction stays fixed while the energy density changes by the square of the amplitude factor.</p>"
  }
 },
 "MCQ-34": {
  "answer": "A",
  "page": 18,
  "why": "<p>At low speed <span class=\"fl-inline\">\\gamma\\simeq1</span> and the leading change of electric field is <span class=\"fl-inline\">\\mathbf v\\times\\mathbf B</span>. For a rod of length <span class=\"fl-inline\">L</span> aligned with this cross product and moving perpendicular to a uniform field, the motional emf has magnitude <span class=\"fl-inline\">vBL</span>.</p>",
  "other": {
   "B": "<p>Consider a charge at rest with the observer. In the lab its magnetic force is <span class=\"fl-inline\">q\\mathbf v\\times\\mathbf B</span>, giving the opposite sign to this reversed product.</p>",
   "C": "<p>The product of a speed and a field in teslas already has units of electric field in SI. The extra division by <span class=\"fl-inline\">c</span> changes those units.</p>",
   "D": "<p>The factor <span class=\"fl-inline\">\\gamma-1</span> starts at order <span class=\"fl-inline\">v^2/c^2</span>. For a purely magnetic lab field this proposal would even miss the leading electric field entirely.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 19,
  "why": "<p>Match the observation events, then check the units and both invariants. Use an independently constructed inverse boost, with the primed velocity convention stated explicitly. An electric residual in field units is </p><span class=\"fl-display\">R_E=|\\mathbf E_{\\rm back}-\\mathbf E| .</span><p>Check the magnetic residual separately. For exact data both should vanish to rounding accuracy.</p><p>A consistent reversal of both boost signs could still pass a round trip. As a direction check, a frame moving along <span class=\"fl-inline\">+x</span> through a pure magnetic field along <span class=\"fl-inline\">+z</span> measures an electric field along <span class=\"fl-inline\">-y</span>.</p>",
  "other": {
   "B": "<p>These magnitudes can change, and they omit the orientation of the induced fields. An incorrect sign on a purely induced component can pass a magnitude test.</p>",
   "C": "<p>Applying the inverse boost in place of the forward one also preserves both invariants. A known direction case can detect the mistake.</p>",
   "D": "<p>Either sign of the mixing term gives the identity when <span class=\"fl-inline\">\\mathbf v=0</span>. A finite boost of a pure field exposes that sign.</p>"
  }
 },
 "MCQ-36": {
  "answer": "D",
  "page": 19,
  "why": "<p>For a particle of fixed rest mass, the relativistic three-momentum is <span class=\"fl-inline\">\\mathbf p=\\gamma_u m\\mathbf u</span>. The lab Lorentz force gives its rate of change. When <span class=\"fl-inline\">u\\ll c</span>, <span class=\"fl-inline\">\\gamma_u\\simeq1</span> and the result reduces to</p><span class=\"fl-display\">m\\frac{d\\mathbf u}{dt}\\simeq q(\\mathbf E+\\mathbf u\\times\\mathbf B).</span>",
  "other": {
   "A": "<p>Pulling <span class=\"fl-inline\">\\gamma_u</span> outside the derivative drops the contribution from a changing speed. This relation works for pure bending but fails for a force along the motion.</p>",
   "B": "<p>This is the low-speed limit. It would predict constant acceleration under a constant longitudinal electric force even as the speed approaches <span class=\"fl-inline\">c</span>.</p>",
   "C": "<p>The denominator here is proper time. Converting the lab force to this rate multiplies the right side by <span class=\"fl-inline\">dt/d\\tau=\\gamma_u</span>.</p>"
  }
 },
 "MCQ-37": {
  "answer": "C",
  "page": 20,
  "why": "<p>The moving source determines the field at the event. Evaluate <span class=\"fl-inline\">q(\\mathbf E+\\mathbf u\\times\\mathbf B)</span> with the test particle's velocity measured in that same frame. A stationary test charge has no magnetic force even if the source moves.</p>",
  "other": {
   "A": "<p>The frame choice determines the measured fields. Two test charges moving differently in that one frame can still feel different magnetic forces.</p>",
   "B": "<p>The lab force is a derivative with respect to lab time. The extra <span class=\"fl-inline\">\\gamma_u</span> enters when forming spatial four-force and then multiplies the electric term too.</p>",
   "D": "<p>A source velocity helps determine <span class=\"fl-inline\">\\mathbf B</span>, but the test particle can be at rest in that same field. It would then feel no magnetic force.</p>"
  }
 },
 "MCQ-38": {
  "answer": "A",
  "page": 20,
  "why": "<p>Work per time is the force dotted with velocity. Since <span class=\"fl-inline\">(\\mathbf u\\times\\mathbf B)\\cdot\\mathbf u=0</span>, only the electric force contributes.</p><span class=\"fl-display\">\\frac{d\\mathcal E}{dt}=q\\mathbf E\\cdot\\mathbf u</span><p>If <span class=\"fl-inline\">\\mathbf E</span> is also perpendicular to <span class=\"fl-inline\">\\mathbf u</span>, the instantaneous power vanishes even when the force changes the direction of motion.</p>",
  "other": {
   "B": "<p>This multiplies the lab power by <span class=\"fl-inline\">\\gamma_u</span>. It gives the energy change per unit proper time instead of per unit coordinate time.</p>",
   "C": "<p>At a right angle the electric field changes the direction of motion without doing instantaneous work. The component along <span class=\"fl-inline\">\\mathbf u</span> determines the power.</p>",
   "D": "<p>The sine of the angle appears in this magnitude, making it zero for parallel motion. That is precisely the direction giving the largest work rate at fixed speeds and field strength.</p>"
  }
 },
 "MCQ-39": {
  "answer": "D",
  "page": 20,
  "why": "<p>The numerator <span class=\"fl-inline\">dP^\\mu</span> transforms as a four-vector, but two observers use different coordinate-time increments between its endpoints. Dividing by the particle's common proper-time increment instead gives</p><span class=\"fl-display\">K^\\mu=\\frac{dP^\\mu}{d\\tau}=\\gamma_u\\frac{dP^\\mu}{dt}.</span>",
  "other": {
   "A": "<p>The same linear Lorentz matrix acts on both endpoint momenta. Subtraction commutes with that matrix, so their difference transforms correctly.</p>",
   "B": "<p>Dividing the energy by <span class=\"fl-inline\">c</span> puts every entry in momentum units. The problem lies in the time interval used for the rate.</p>",
   "C": "<p>Successive events along a massive particle's accelerating path still define timelike intervals. Integrating their proper-time increments gives the reading of a carried clock.</p>"
  }
 },
 "MCQ-40": {
  "answer": "A",
  "page": 21,
  "why": "<p>The invariant interval gives <span class=\"fl-inline\">c^2d\\tau^2=c^2dt^2-|\\mathbf u\\,dt|^2</span>. Divide by <span class=\"fl-inline\">c^2</span> and take the positive square root. At <span class=\"fl-inline\">u=0.6c</span>, <span class=\"fl-inline\">\\gamma_u=1.25</span> and <span class=\"fl-inline\">d\\tau=0.8\\,dt</span>.</p>",
  "other": {
   "B": "<p>At <span class=\"fl-inline\">u=0.6c</span> this would make the moving particle accumulate <span class=\"fl-inline\">1.25</span> seconds per lab second. The timelike interval subtracts a positive spatial term, shortening the particle's elapsed time.</p>",
   "C": "<p>The interval gives <span class=\"fl-inline\">d\\tau^2=dt^2/\\gamma_u^2</span>. Taking the future-directed square root removes one power of <span class=\"fl-inline\">\\gamma_u</span>.</p>",
   "D": "<p>A constant nonzero speed makes the ratio of the two increments constant. Equality requires the particle to be at rest in the lab.</p>"
  }
 },
 "MCQ-41": {
  "answer": "B",
  "page": 21,
  "why": "<p>Proper time is the particle's invariant clock reading, so differentiating the four-momentum by it gives a four-vector. For fixed rest mass, use <span class=\"fl-inline\">d\\mathcal E/dt=\\mathbf F\\cdot\\mathbf u</span> to expand the result.</p><span class=\"fl-display\">K^\\mu=\\gamma_u\\left(\\frac{\\mathbf F\\cdot\\mathbf u}{c},\\mathbf F\\right)</span>",
  "other": {
   "A": "<p>Observers use different coordinate-time intervals. Multiplying this lab derivative by <span class=\"fl-inline\">\\gamma_u</span> converts it to the rate with respect to the invariant interval of the particle's clock.</p>",
   "C": "<p>Since <span class=\"fl-inline\">d\\tau=dt/\\gamma_u</span>, dividing by that smaller time increment increases the rate by <span class=\"fl-inline\">\\gamma_u</span>.</p>",
   "D": "<p>This drops the time component when the particle gains energy. A force parallel to <span class=\"fl-inline\">\\mathbf u</span> has <span class=\"fl-inline\">\\mathbf F\\cdot\\mathbf u\\ne0</span> for nonzero motion.</p>"
  }
 },
 "MCQ-42": {
  "answer": "D",
  "page": 22,
  "why": "<p>The spatial part of <span class=\"fl-inline\">P^\\mu</span> is <span class=\"fl-inline\">\\mathbf p</span>, while the three-force is <span class=\"fl-inline\">\\mathbf F=d\\mathbf p/dt</span>. Multiplying by <span class=\"fl-inline\">dt/d\\tau</span> gives</p><span class=\"fl-display\">\\mathbf K=\\frac{d\\mathbf p}{d\\tau}=\\gamma_u\\mathbf F .</span><p>At instantaneous rest <span class=\"fl-inline\">\\gamma_u=1</span>, so the two spatial vectors agree.</p>",
  "other": {
   "A": "<p>Between the same two events the particle accumulates less proper time than lab time. The same momentum change divided by the shorter interval gives a larger rate.</p>",
   "B": "<p>The two rates agree at rest. At <span class=\"fl-inline\">u=0.6c</span>, for example, the proper-time rate for nonzero force is <span class=\"fl-inline\">1.25</span> times the coordinate-time rate.</p>",
   "C": "<p>The cube occurs in the relation between longitudinal force and acceleration. Here <span class=\"fl-inline\">\\mathbf F</span> is already a momentum derivative. Only the clock conversion remains.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 22,
  "why": "<p>Differentiate the temporal momentum <span class=\"fl-inline\">P^0=\\mathcal E/c</span> with respect to the particle's proper time. Converting to lab time brings in <span class=\"fl-inline\">\\gamma_u</span>.</p><span class=\"fl-display\">K^0=\\frac{\\gamma_u}{c}\\frac{d\\mathcal E}{dt}=\\frac{\\gamma_u}{c}\\mathbf F\\cdot\\mathbf u</span><p>A purely magnetic force is perpendicular to <span class=\"fl-inline\">\\mathbf u</span>, so it gives <span class=\"fl-inline\">K^0=0</span> even when the spatial force is nonzero.</p>",
  "other": {
   "B": "<p>This differentiates <span class=\"fl-inline\">\\mathcal E/c</span> with respect to lab time. A four-force uses proper time, requiring the additional factor <span class=\"fl-inline\">dt/d\\tau</span>.</p>",
   "C": "<p>The magnitudes discard the sign and direction of the work. Braking can give a negative time component, and a perpendicular force gives zero.</p>",
   "D": "<p>A purely magnetic force can have a large cross product with velocity. Its power is zero, so it cannot generate a time component of four-force.</p>"
  }
 },
 "MCQ-44": {
  "answer": "C",
  "page": 23,
  "why": "<p>Contract one field index with the lowered four-velocity <span class=\"fl-inline\">U_\\nu=\\gamma_u(c,-\\mathbf u)</span>. The remaining free index labels four-force. Dividing the spatial and time equations by the appropriate proper-time factors gives</p><span class=\"fl-display\">\\frac{d\\mathbf p}{dt}=q(\\mathbf E+\\mathbf u\\times\\mathbf B)</span><span class=\"fl-display\">\\frac{d\\mathcal E}{dt}=q\\mathbf E\\cdot\\mathbf u .</span>",
  "other": {
   "A": "<p>Swapping the field indices changes the sign by antisymmetry. In the instantaneous rest frame this would give a spatial force <span class=\"fl-inline\">-q\\mathbf E</span>.</p>",
   "B": "<p>Dividing the contraction by <span class=\"fl-inline\">\\gamma_u</span> gives the derivative of momentum with respect to the lab clock. The four-force is a proper-time derivative.</p>",
   "D": "<p>For a massive particle <span class=\"fl-inline\">P_\\nu=mU_\\nu</span>. Substituting momentum directly introduces an extra mass factor, so a formula written in terms of <span class=\"fl-inline\">P_\\nu</span> needs <span class=\"fl-inline\">q/m</span>.</p>"
  }
 },
 "MCQ-45": {
  "answer": "B",
  "page": 23,
  "why": "<p>Exchanging the dummy indices preserves <span class=\"fl-inline\">U_\\mu U_\\nu</span> and reverses <span class=\"fl-inline\">F^{\\mu\\nu}</span>. Thus <span class=\"fl-inline\">qU_\\mu F^{\\mu\\nu}U_\\nu</span> equals its own negative. Since <span class=\"fl-inline\">P=mU</span>, this implies</p><span class=\"fl-display\">\\frac{d(P^\\mu P_\\mu)}{d\\tau}=2mU_\\mu K^\\mu=0.</span><p>The mass shell is preserved even when the electric field changes the particle's energy.</p>",
  "other": {
   "A": "<p>An electric force can act along the particle's velocity. Its nonzero power contributes to the temporal component, which cancels the spatial term in the four-product.</p>",
   "C": "<p>For a massive particle, <span class=\"fl-inline\">U^\\mu U_\\mu=c^2</span> in the time-positive convention. It is the derivative of this constant norm that vanishes.</p>",
   "D": "<p>A charge accelerating in a pure electric field can gain energy. Orthogonality in spacetime permits a nonzero time component of the force.</p>"
  }
 },
 "MCQ-46": {
  "answer": "B",
  "page": 23,
  "why": "<p>The magnetic Lorentz force has zero dot product with velocity, so it preserves energy and momentum magnitude. In a uniform field with perpendicular velocity the momentum turns at rate <span class=\"fl-inline\">u/r</span>. Setting <span class=\"fl-inline\">pu/r=|q|uB</span> gives</p><span class=\"fl-display\">r=\\frac{p}{|q|B}.</span>",
  "other": {
   "A": "<p>A velocity perpendicular to a uniform magnetic field produces circular bending. The momentum rotates even though its magnitude stays fixed.</p>",
   "C": "<p>In a field along <span class=\"fl-inline\">z</span>, a particle initially moving along <span class=\"fl-inline\">x</span> develops <span class=\"fl-inline\">y</span> momentum. The component parallel to this uniform field remains constant.</p>",
   "D": "<p>The force magnitude depends on <span class=\"fl-inline\">B</span> and the angle to the velocity. Entering a stronger transverse field can tighten the curve while leaving the energy unchanged.</p>"
  }
 },
 "MCQ-47": {
  "answer": "D",
  "page": 24,
  "why": "<p>For collinear motion use <span class=\"fl-inline\">\\dot\\gamma_u=\\gamma_u^3u a_\\parallel/c^2</span>. Differentiate both factors in <span class=\"fl-inline\">p=\\gamma_u m u</span>.</p><span class=\"fl-display\">F_\\parallel=m(\\gamma_u a_\\parallel+u\\dot\\gamma_u)</span><span class=\"fl-display\">=\\gamma_u^3m a_\\parallel</span><p>For the same force the acceleration at <span class=\"fl-inline\">\\gamma_u=10</span> is only one thousandth of the value from rest.</p>",
  "other": {
   "A": "<p>This keeps only the derivative of <span class=\"fl-inline\">\\mathbf u</span> in <span class=\"fl-inline\">\\gamma_u m\\mathbf u</span>. For a longitudinal acceleration the changing speed also gives a term <span class=\"fl-inline\">mu\\dot\\gamma_u</span>.</p>",
   "B": "<p>At fixed lab force, increasing speed reduces longitudinal acceleration. This expression would require greater acceleration at larger <span class=\"fl-inline\">\\gamma_u</span> instead.</p>",
   "C": "<p>The derivative of <span class=\"fl-inline\">\\gamma_u</span> contributes <span class=\"fl-inline\">\\gamma_u^3 u^2ma_\\parallel/c^2</span> to the force. Adding the <span class=\"fl-inline\">\\gamma_u ma_\\parallel</span> term yields a cube after simplification.</p>"
  }
 },
 "MCQ-48": {
  "answer": "B",
  "page": 24,
  "why": "<p>In <span class=\"fl-inline\">d(\\gamma_u m\\mathbf u)/dt</span> the term <span class=\"fl-inline\">m\\dot\\gamma_u\\mathbf u</span> lies along the velocity. Projecting perpendicular removes it. For circular magnetic bending the result reads</p><span class=\"fl-display\">|q|uB=\\gamma_u m\\frac{u^2}{r}.</span><p>This gives the relativistic radius <span class=\"fl-inline\">r=\\gamma_u mu/(|q|B)</span>.</p>",
  "other": {
   "A": "<p>For pure transverse bending at constant speed, <span class=\"fl-inline\">p=\\gamma_u mu</span> rotates with the velocity. The momentum turn rate therefore carries a factor <span class=\"fl-inline\">\\gamma_u</span> in the numerator.</p>",
   "C": "<p>Even when the speed is constant, the momentum vector has magnitude <span class=\"fl-inline\">\\gamma_u mu</span>. Its turning requires more force than the nonrelativistic value at the same acceleration.</p>",
   "D": "<p>The extra powers in the longitudinal formula arise from <span class=\"fl-inline\">\\dot\\gamma_u\\mathbf u</span>. Projection perpendicular to <span class=\"fl-inline\">\\mathbf u</span> removes that entire term.</p>"
  }
 },
 "MCQ-49": {
  "answer": "B",
  "page": 25,
  "why": "<p>A timelike path has <span class=\"fl-inline\">c^2dt^2&gt;|d\\mathbf x|^2</span>, so its forward proper-time increment is positive. A photon follows a null path with <span class=\"fl-inline\">d\\tau=0</span>. Describing progress along that path requires another parameter, such as coordinate time in a chosen frame.</p>",
  "other": {
   "A": "<p>The interval <span class=\"fl-inline\">c^2dt^2-|d\\mathbf x|^2</span> is negative along a spacelike segment. A carried clock of a massive particle cannot follow that path.</p>",
   "C": "<p>For light the interval between successive points of a free ray is null. The resulting <span class=\"fl-inline\">d\\tau=0</span> cannot label successive events distinctly.</p>",
   "D": "<p>Even along an accelerated trajectory the clock advances at <span class=\"fl-inline\">d\\tau=dt\\sqrt{1-u^2/c^2}</span> for <span class=\"fl-inline\">u&lt;c</span>. Rest simply makes this increment equal to lab time.</p>"
  }
 },
 "MCQ-50": {
  "answer": "D",
  "page": 25,
  "why": "<p>Start from the initial event and momentum. At each time step use the mass shell to compute <span class=\"fl-inline\">\\mathcal E</span>, recover <span class=\"fl-inline\">\\mathbf u=c^2\\mathbf p/\\mathcal E</span>, and evaluate the fields at the evolving position. Integrate the velocity and force together. Halving the time step should give converging trajectories, and a purely magnetic run should conserve energy.</p>",
  "other": {
   "A": "<p>Two field configurations can agree at the starting event and differ farther along the trajectory. Their later forces can then steer the same initial momentum differently.</p>",
   "B": "<p>The mass shell fixes the initial momentum magnitude from the energy. Opposite launch directions can still have that same energy and lead to different paths.</p>",
   "C": "<p>In a nonuniform field, two particles launched with the same velocity at different places may experience different forces immediately.</p>"
  }
 },
 "FRQ-01": {
  "page": 26,
  "why": "<p><b>(a)</b> In the charge frame the current vanishes. Choose the static solution with <span class=\"fl-inline\">\\phi'=q/(4\\pi\\epsilon_0r')</span> and zero vector potential. The time component must have the units of a vector potential.</p><span class=\"fl-display\">A'^\\mu=\\left(\\frac{q}{4\\pi\\epsilon_0 c r'},0,0,0\\right)</span><p><b>(b)</b> The lab sees the charge move along <span class=\"fl-inline\">+x</span>, so the inverse boost mixes <span class=\"fl-inline\">A'^0</span> into <span class=\"fl-inline\">A^1</span> with a positive coefficient.</p><span class=\"fl-display\">\\binom{\\phi/c}{A_x}=\\gamma\\frac{\\phi'}{c}\\binom{1}{\\beta}</span><p>Consequently <span class=\"fl-inline\">\\phi=\\gamma\\phi'</span>, <span class=\"fl-inline\">A_x=v\\phi/c^2</span> and <span class=\"fl-inline\">A_y=A_z=0</span>. For a positive charge the vector potential points along the motion in this gauge.</p><p><b>(c)</b> Apply the forward transformation to the observation event. The charge is at the primed origin, while the event has coordinates <span class=\"fl-inline\">(\\gamma(x-vt),y,z)</span> in space.</p><span class=\"fl-display\">r'=\\sqrt{\\gamma^2(x-vt)^2+y^2+z^2}</span><p>For a point directly beside the charge, <span class=\"fl-inline\">x=vt</span>, the transverse distance is unchanged.</p><p><b>(d)</b> The ratio <span class=\"fl-inline\">A_x/\\phi</span> has units of inverse velocity. At fixed present separation, <span class=\"fl-inline\">\\gamma=1+O(\\beta^2)</span>, so the scalar potential first changes at second order in speed, while <span class=\"fl-inline\">A_x</span> vanishes linearly. At rest the electric potential reduces to the ordinary Coulomb value.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use the static rest solution. Include the factor <span class=\"fl-inline\">1/c</span>. Give all spatial components.</li><li><b>Part (b), 3 points.</b> Choose the boost direction. Obtain the lab scalar potential. Obtain all vector components.</li><li><b>Part (c), 3 points.</b> Transform the field event. Write the full rest distance. Check an event in the transverse plane.</li><li><b>Part (d), 3 points.</b> Compare component units. Give the scalar limit. Give the vector limit.</li></ul><h4>Alternative approach</h4><p>Boosting with covariant components gives a negative spatial entry. Raise the index to recover the stated Cartesian vector potential. In either convention <span class=\"fl-inline\">A^\\mu A_\\mu=(\\phi'/c)^2</span>.</p><h4>Common errors</h4><p>Treating the potential as a Lorentz scalar misses the factor <span class=\"fl-inline\">\\gamma</span>. Applying length contraction to every direction instead of transforming the field event distorts the transverse radius.</p><h4>Further check</h4><p>Differentiate with respect to <span class=\"fl-inline\">z</span>. Since <span class=\"fl-inline\">A_z=0</span>, one obtains <span class=\"fl-inline\">E_z=-\\partial_z\\phi=\\gamma qz/(4\\pi\\epsilon_0 r'^3)</span>. For <span class=\"fl-inline\">q&gt;0</span> this points toward increasing <span class=\"fl-inline\">z</span> above the plane <span class=\"fl-inline\">z=0</span>, and the static limit is the Coulomb component.</p>"
 },
 "FRQ-02": {
  "page": 27,
  "why": "<p><b>(a)</b> The retarded source event lies on the past light cone of the observation event <span class=\"fl-inline\">(t,\\mathbf x)</span>. A light signal emitted at <span class=\"fl-inline\">t_r</span> must have time to travel the separation from that emission point.</p><span class=\"fl-display\">c(t-t_r)=|\\mathbf x-\\mathbf x_q(t_r)|,\\qquad t_r\\le t</span><p><b>(b)</b> For uniform motion the source covers <span class=\"fl-inline\">\\mathbf v(t-t_r)</span> during that flight. Let <span class=\"fl-inline\">\\mathbf R_r=\\mathbf x-\\mathbf x_q(t_r)</span> and <span class=\"fl-inline\">\\mathbf R=\\mathbf x-\\mathbf x_q(t)</span>. Their relation is</p><span class=\"fl-display\">\\mathbf R=\\mathbf R_r-\\frac{\\mathbf v}{c}|\\mathbf R_r|.</span><p>It allows a formula using the present separation because the trajectory has already been specified. The propagating influence still comes from <span class=\"fl-inline\">t_r</span>.</p><p><b>(c)</b> On a curved trajectory extrapolate the tangent at emission. The resulting projected point is</p><span class=\"fl-display\">\\mathbf x_{\\rm proj}=\\mathbf x_q(t_r)+\\mathbf v(t_r)(t-t_r).</span><p>For constant acceleration during the interval the actual point differs by <span class=\"fl-inline\">\\tfrac12\\mathbf a(t-t_r)^2</span>. This makes the distinction measurable.</p><p><b>(d)</b> A boost of a static Coulomb field fixes the inertial case. Treating arbitrary trajectories also uses the four-potential wave equation, linear superposition and the retarded boundary condition. In the resulting point-source potentials the kinematic data are position and velocity at emission. A single global boost cannot bring an accelerated trajectory to rest.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the past light cone. Use the emission position. Select the past root.</li><li><b>Part (b), 3 points.</b> Use a straight trajectory. Relate the two displacement vectors. Explain why causality is preserved.</li><li><b>Part (c), 3 points.</b> Use the retarded velocity. Advance it through the light-travel time. Distinguish the projected and actual positions.</li><li><b>Part (d), 3 points.</b> Identify the limit of the boost argument. Specify linear field dynamics. State the causal choice and source data.</li></ul><h4>Alternative approach</h4><p>A spacetime diagram locates the past-light-cone intersection and the tangent there. Intersecting that tangent with the observation-time plane gives the projected point.</p><h4>Common errors</h4><p>Extending the tangent all the way to the observer's time predicts where the charge would be under uniform motion. Calling that point the actual position assumes away the acceleration being studied.</p><h4>Further check</h4><p>Differentiating <span class=\"fl-inline\">\\mathbf v(t_r)</span> produces <span class=\"fl-inline\">\\mathbf a(t_r)</span> multiplied by a derivative of the retarded time. In the far field these terms give the transverse radiation field proportional to inverse distance. They vanish for straight uniform motion.</p>"
 },
 "FRQ-03": {
  "page": 27,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">\\mathbf R=\\mathbf x-\\mathbf v t</span> be the displacement from the current charge position, with <span class=\"fl-inline\">X=x-vt</span> along the motion. Set <span class=\"fl-inline\">C=q/(4\\pi\\epsilon_0)</span> and <span class=\"fl-inline\">D^2=\\gamma^2 X^2+y^2+z^2</span>. The boosted static potentials are</p><span class=\"fl-display\">\\phi=\\frac{\\gamma C}{D},\\qquad\\mathbf A=\\frac{\\mathbf v}{c^2}\\phi .</span><p><b>(b)</b> There is no transverse vector potential. For example, differentiating <span class=\"fl-inline\">D^{-1}</span> with respect to <span class=\"fl-inline\">y</span> gives <span class=\"fl-inline\">-y/D^3</span>. Hence</p><span class=\"fl-display\">(E_y,E_z)=\\frac{\\gamma C}{D^3}(y,z).</span><p><b>(c)</b> Since <span class=\"fl-inline\">\\partial_t=-v\\partial_X</span> on this moving profile, <span class=\"fl-inline\">-\\partial_t A_x=\\beta^2\\partial_X\\phi</span>. Thus</p><span class=\"fl-display\">\\begin{aligned}E_x&amp;=-(1-\\beta^2)\\partial_X\\phi\\\\&amp;=(1-\\beta^2)\\frac{\\gamma^3 C X}{D^3}\\\\&amp;=\\frac{\\gamma C X}{D^3}.\\end{aligned}</span><p>Omitting the time derivative would spoil the common coefficient of all three components.</p><p><b>(d)</b> The electric field is radial with respect to the present position. Divide the numerator and denominator by <span class=\"fl-inline\">\\gamma^3</span> and put <span class=\"fl-inline\">R_\\perp^2=y^2+z^2</span>.</p><span class=\"fl-display\">\\mathbf E=\\frac{C(1-\\beta^2)\\mathbf R}{[X^2+(1-\\beta^2)R_\\perp^2]^{3/2}}</span><p>At zero speed the denominator becomes <span class=\"fl-inline\">R^3</span> as required.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the present separation. Include the anisotropic distance in <span class=\"fl-inline\">\\phi</span>. Relate the vector potential to <span class=\"fl-inline\">\\phi</span>.</li><li><b>Part (b), 3 points.</b> Identify the transverse derivative. Differentiate the inverse distance. Give both components.</li><li><b>Part (c), 3 points.</b> Apply the moving-profile chain rule. Combine gradient and induction terms. Cancel the extra <span class=\"fl-inline\">\\gamma^2</span>.</li><li><b>Part (d), 3 points.</b> Combine the components. Express the result using laboratory distances. Recover the static limit.</li></ul><h4>Alternative approach</h4><p>Transform the rest Coulomb field directly. The parallel field is unchanged by the boost at the same event, while the transverse field acquires <span class=\"fl-inline\">\\gamma</span>. The rest coordinate <span class=\"fl-inline\">x'=\\gamma X</span> then gives the common coefficient.</p><h4>Common errors</h4><p>Substituting the retarded separation for <span class=\"fl-inline\">\\mathbf R</span> here would use the travel-time correction twice. The compact form assumes uniform motion.</p><h4>Further check</h4><p>With <span class=\"fl-inline\">\\theta</span> the angle between <span class=\"fl-inline\">\\mathbf R</span> and the velocity, <span class=\"fl-inline\">X=R\\cos\\theta</span> and <span class=\"fl-inline\">R_\\perp=R\\sin\\theta</span>. The magnitude is <span class=\"fl-inline\">|C|(1-\\beta^2)/[R^2(1-\\beta^2\\sin^2\\theta)^{3/2}]</span>, largest in the transverse plane.</p>"
 },
 "FRQ-04": {
  "page": 28,
  "why": "<p><b>(a)</b> Compare magnitudes at fixed lab distance <span class=\"fl-inline\">R</span> from the present source. Let <span class=\"fl-inline\">E_C=|q|/(4\\pi\\epsilon_0 R^2)</span>. Setting <span class=\"fl-inline\">\\sin\\theta=0</span> in the angular field law gives</p><span class=\"fl-display\">E_{\\rm axis}=E_C(1-\\beta^2)=E_C/\\gamma^2.</span><p>Approaching from behind or ahead gives the same magnitude.</p><p><b>(b)</b> At <span class=\"fl-inline\">\\theta=\\pi/2</span> the denominator contributes <span class=\"fl-inline\">(1-\\beta^2)^{3/2}</span>. Dividing the numerator by this leaves</p><span class=\"fl-display\">E_{\\rm side}=\\frac{E_C}{\\sqrt{1-\\beta^2}}=\\gamma E_C.</span><p><b>(c)</b> At <span class=\"fl-inline\">\\beta=0.8</span>, <span class=\"fl-inline\">1-\\beta^2=0.36</span> and <span class=\"fl-inline\">\\gamma=5/3</span>. The side field therefore exceeds the axial one by</p><span class=\"fl-display\">\\frac{E_{\\rm side}}{E_{\\rm axis}}=\\frac{5/3}{0.36}=\\frac{125}{27}\\simeq4.63 .</span><p><b>(d)</b> For the signed outward flux, set <span class=\"fl-inline\">u=\\cos\\theta</span> and <span class=\"fl-inline\">a=1-\\beta^2</span>. The angular average of the radial factor is</p><span class=\"fl-display\">\\frac12\\int_{-1}^1\\frac{a\\,du}{(a+\\beta^2u^2)^{3/2}}</span><span class=\"fl-display\">=\\frac12\\left[\\frac{u}{\\sqrt{a+\\beta^2u^2}}\\right]_{-1}^1=1.</span><p>The stronger field near the equator compensates for the weaker polar field. The total flux stays <span class=\"fl-inline\">q/\\epsilon_0</span>.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the common reference distance. Evaluate the axial angle. Obtain the suppression factor.</li><li><b>Part (b), 3 points.</b> Choose the transverse angle. Evaluate the denominator. Obtain the enhancement.</li><li><b>Part (c), 3 points.</b> Evaluate the axial fraction. Evaluate the transverse fraction. Compute the ratio at matched distance.</li><li><b>Part (d), 3 points.</b> Integrate over solid angle or invoke Gauss's law. Account for both regions. State the signed flux.</li></ul><h4>Alternative approach</h4><p>A plot of flux per unit solid angle gives the same check. Normalize the plotted area over the full sphere to <span class=\"fl-inline\">q/\\epsilon_0</span>.</p><h4>Common errors</h4><p>Comparing the maximum alone overestimates the total flux. The enhanced band also narrows as <span class=\"fl-inline\">\\gamma</span> grows.</p><h4>Further check</h4><p>Near the equator write <span class=\"fl-inline\">\\theta=\\pi/2+\\alpha</span>. For large <span class=\"fl-inline\">\\gamma</span>, the magnitude divided by its peak approaches <span class=\"fl-inline\">(1+\\gamma^2\\alpha^2)^{-3/2}</span>. Its half-maximum occurs at <span class=\"fl-inline\">|\\alpha|\\simeq\\sqrt{2^{2/3}-1}/\\gamma</span>, so the angular width scales as <span class=\"fl-inline\">1/\\gamma</span>.</p>"
 },
 "FRQ-05": {
  "page": 29,
  "why": "<p><b>(a)</b> For uniform motion, <span class=\"fl-inline\">\\mathbf A=\\phi\\mathbf v/c^2</span> with constant <span class=\"fl-inline\">\\mathbf v</span>. Taking its curl gives</p><span class=\"fl-display\">\\mathbf B=\\frac{\\nabla\\phi\\times\\mathbf v}{c^2}.</span><p>In <span class=\"fl-inline\">\\mathbf E=-\\nabla\\phi-\\partial_t\\mathbf A</span> the time derivative is parallel to <span class=\"fl-inline\">\\mathbf v</span>. It vanishes from <span class=\"fl-inline\">\\mathbf v\\times\\mathbf E</span>, leaving precisely the numerator above.</p><p><b>(b)</b> In SI the field relation and the unit check are</p><span class=\"fl-display\">\\mathbf B=\\frac{\\mathbf v\\times\\mathbf E}{c^2}</span><span class=\"fl-display\">\\frac{\\mathrm{m/s}}{(\\mathrm{m/s})^2}\\frac{\\mathrm V}{\\mathrm m}=\\frac{\\mathrm{V\\,s}}{\\mathrm{m^2}}=\\mathrm T .</span><p>The velocity here belongs to the charge creating the field.</p><p><b>(c)</b> Choose <span class=\"fl-inline\">q&gt;0</span> moving along <span class=\"fl-inline\">+x</span> and observe directly beside it along <span class=\"fl-inline\">+y</span>. The electric field points along <span class=\"fl-inline\">+y</span>, so the magnetic field points along <span class=\"fl-inline\">+z</span>. The field circles the axis of motion and vanishes on it. A negative source reverses the directions.</p><p><b>(d)</b> At low speed insert the Coulomb field for the present separation <span class=\"fl-inline\">\\mathbf R</span>. Since <span class=\"fl-inline\">1/(\\epsilon_0 c^2)=\\mu_0</span>, the leading result is</p><span class=\"fl-display\">\\mathbf B\\simeq\\frac{\\mu_0 q}{4\\pi}\\frac{\\mathbf v\\times\\mathbf R}{R^3}.</span><p>It vanishes with velocity.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use the moving-charge vector potential. Evaluate its curl. Remove the parallel term from the cross product.</li><li><b>Part (b), 3 points.</b> Give the cross-product order. Restore <span class=\"fl-inline\">c^{-2}</span>. Verify magnetic units.</li><li><b>Part (c), 3 points.</b> Specify source and observation direction. Find the magnetic direction. Check the axis.</li><li><b>Part (d), 3 points.</b> Use the static electric field to leading order. Convert the SI coefficient. Recover the velocity dependence.</li></ul><h4>Alternative approach</h4><p>In the chosen axes <span class=\"fl-inline\">B_z=-\\partial_y A_x</span> and <span class=\"fl-inline\">E_y=-\\partial_y\\phi</span>. Dividing the two gives <span class=\"fl-inline\">B_z/E_y=v/c^2</span> away from zeros.</p><h4>Common errors</h4><p>The relation assumes a uniformly moving point source. Inserting the test charge's velocity or applying it to an arbitrary field superposition need not reproduce the magnetic field.</p><h4>Further check</h4><p>For a steady thin wire, superpose the moving charges and replace <span class=\"fl-inline\">dq\\,\\mathbf v</span> by <span class=\"fl-inline\">I\\,d\\boldsymbol\\ell</span>. The field element becomes <span class=\"fl-inline\">\\mu_0 I\\,d\\boldsymbol\\ell\\times\\mathbf R/(4\\pi R^3)</span>. For an infinite straight wire the integral gives <span class=\"fl-inline\">B=\\mu_0 I/(2\\pi r)</span> at perpendicular distance <span class=\"fl-inline\">r</span>.</p>"
 },
 "FRQ-06": {
  "page": 30,
  "why": "<p><b>(a)</b> Consider two positive charges on initially straight paths. At the chosen lab instant <span class=\"fl-inline\">A</span> is at the origin moving along <span class=\"fl-inline\">+x</span>, and <span class=\"fl-inline\">B</span> is at <span class=\"fl-inline\">x=R&gt;0</span> moving along <span class=\"fl-inline\">+y</span>. Evaluate their mutual fields using uniform incident motion, before appreciable deflection. At <span class=\"fl-inline\">B</span> the field of <span class=\"fl-inline\">A</span> is axial, so <span class=\"fl-inline\">\\mathbf B_A=0</span>. At <span class=\"fl-inline\">A</span> the electric field of <span class=\"fl-inline\">B</span> points along <span class=\"fl-inline\">-x</span>, giving</p><span class=\"fl-display\">\\mathbf B_B=\\frac{\\mathbf v_B\\times\\mathbf E_B}{c^2}\\ \\parallel\\ +\\hat{\\mathbf z}.</span><p>The magnetic force on <span class=\"fl-inline\">A</span> then points along <span class=\"fl-inline\">-y</span>, while the force on <span class=\"fl-inline\">B</span> has no <span class=\"fl-inline\">y</span> component.</p><p><b>(b)</b> The mutual forces at this lab time do not cancel, so the two particle momenta can have a changing sum. The force law uses fields with their own history, and simultaneity of the force evaluations is frame dependent. External agents holding the paths straight would also exchange momentum.</p><p><b>(c)</b> In vacuum the field carries momentum per unit volume</p><span class=\"fl-display\">\\mathbf g=\\epsilon_0\\mathbf E\\times\\mathbf B=\\frac{\\mathbf S}{c^2}.</span><p>Changing fields can store momentum locally or move it through a boundary. The conserved total includes matter and fields.</p><p><b>(d)</b> For a fixed volume containing smooth charge distributions, integrate <span class=\"fl-inline\">\\mathbf f=\\rho\\mathbf E+\\mathbf J\\times\\mathbf B</span>. Compare it with the field momentum change and the outward surface traction of the Maxwell stress <span class=\"fl-inline\">\\mathbf T</span>.</p><span class=\"fl-display\">\\int_V\\mathbf f\\,dV+\\frac{d}{dt}\\int_V\\mathbf g\\,dV</span><span class=\"fl-display\">=\\oint_{\\partial V}\\mathbf T\\cdot\\hat{\\mathbf n}\\,da</span><p>Account for every surface and any mechanical momentum transported across it in a full matter balance.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Choose noncollinear velocities. Show one magnetic field vanishes. Demonstrate an unmatched force component.</li><li><b>Part (b), 3 points.</b> Relate net force to particle momentum. Explain the equal-time limitation. Identify the role of external constraints.</li><li><b>Part (c), 3 points.</b> Identify field momentum. Give its density. Include transport in the balance.</li><li><b>Part (d), 3 points.</b> Integrate the force density. Include the field storage term. Check the closed-surface stress with consistent sign.</li></ul><h4>Alternative approach</h4><p>A spacetime argument may use pulses carrying momentum from one charge to another. Include momentum still in transit at the chosen observation time.</p><h4>Common errors</h4><p>An imbalance of two particle forces is only a test of that subsystem. Omitting the field and support forces can produce an apparent violation of total momentum conservation.</p><h4>Further check</h4><p>In this stress convention <span class=\"fl-inline\">T_{ij}=\\epsilon_0E_iE_j+B_iB_j/\\mu_0-u\\delta_{ij}</span>, where <span class=\"fl-inline\">u</span> is electromagnetic energy density. The outward field momentum flux tensor is <span class=\"fl-inline\">-\\mathbf T</span>, explaining the positive traction term on the right.</p>"
 },
 "FRQ-07": {
  "page": 30,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">S'</span> move with velocity <span class=\"fl-inline\">\\mathbf v</span> relative to <span class=\"fl-inline\">S</span>. At the same spacetime event resolve either field <span class=\"fl-inline\">\\mathbf F</span> using <span class=\"fl-inline\">\\hat{\\mathbf v}</span> along the boost.</p><span class=\"fl-display\">\\mathbf F_\\parallel=(\\mathbf F\\cdot\\hat{\\mathbf v})\\hat{\\mathbf v}</span><span class=\"fl-display\">\\mathbf F_\\perp=\\mathbf F-\\mathbf F_\\parallel</span><p><b>(b)</b> For a boost along <span class=\"fl-inline\">x</span>, the tensor entry in the <span class=\"fl-inline\">t,x</span> plane is unchanged because its two-dimensional boost has determinant one. The <span class=\"fl-inline\">y,z</span> entry is untouched. In vector form,</p><span class=\"fl-display\">\\mathbf E'_\\parallel=\\mathbf E_\\parallel,\\quad\\mathbf B'_\\parallel=\\mathbf B_\\parallel.</span><p><b>(c)</b> The transverse pairs mix a time-space entry with a space-space entry. With <span class=\"fl-inline\">\\gamma=(1-v^2/c^2)^{-1/2}</span>,</p><span class=\"fl-display\">\\mathbf E'_\\perp=\\gamma(\\mathbf E_\\perp+\\mathbf v\\times\\mathbf B)</span><span class=\"fl-display\">\\mathbf B'_\\perp=\\gamma\\left(\\mathbf B_\\perp-\\frac{\\mathbf v\\times\\mathbf E}{c^2}\\right).</span><p>Each cross product is already transverse.</p><p><b>(d)</b> Reverse the boost with <span class=\"fl-inline\">-\\mathbf v</span>. Substitution uses <span class=\"fl-inline\">\\mathbf v\\times(\\mathbf v\\times\\mathbf E)=-v^2\\mathbf E_\\perp</span>, so the recovered transverse electric field is <span class=\"fl-inline\">\\gamma^2(1-\\beta^2)\\mathbf E_\\perp</span>. The same factor restores <span class=\"fl-inline\">\\mathbf B_\\perp</span>. As a second check, expanding the dot products makes the mixed terms cancel and gives</p><span class=\"fl-display\">E'^2-c^2B'^2=E^2-c^2B^2</span><span class=\"fl-display\">\\mathbf E'\\cdot\\mathbf B'=\\mathbf E\\cdot\\mathbf B.</span>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify the frame direction. Project onto the boost. Subtract to obtain the transverse part.</li><li><b>Part (b), 3 points.</b> Keep the parallel electric field. Keep the parallel magnetic field. Distinguish these from transverse mixing.</li><li><b>Part (c), 3 points.</b> Apply <span class=\"fl-inline\">\\gamma</span> to both transverse equations. Give the electric mixing term. Give the magnetic sign and SI factor.</li><li><b>Part (d), 3 points.</b> Perform an inverse check. Test the difference of squares. Test the scalar product.</li></ul><h4>Alternative approach</h4><p>In a single full-vector formula subtract <span class=\"fl-inline\">(\\gamma-1)\\mathbf E_\\parallel</span> from <span class=\"fl-inline\">\\gamma(\\mathbf E+\\mathbf v\\times\\mathbf B)</span>. Subtract the corresponding magnetic projection from the full magnetic expression.</p><h4>Common errors</h4><p>A factor of <span class=\"fl-inline\">\\gamma</span> applied indiscriminately would change a purely parallel field. Omitting <span class=\"fl-inline\">1/c^2</span> in the magnetic equation also breaks the SI units.</p><h4>Further check</h4><p>For an <span class=\"fl-inline\">x</span> boost use <span class=\"fl-inline\">F^{02}=-E_y/c</span> and <span class=\"fl-inline\">F^{12}=-B_z</span>. Mixing the rows gives <span class=\"fl-inline\">F'^{02}=\\gamma(F^{02}-\\beta F^{12})</span>, hence <span class=\"fl-inline\">E'_y=\\gamma(E_y-vB_z)</span>. The partner equation is <span class=\"fl-inline\">B'_z=\\gamma(B_z-vE_y/c^2)</span>.</p>"
 },
 "FRQ-08": {
  "page": 31,
  "why": "<p><b>(a)</b> Let the lab contain <span class=\"fl-inline\">\\mathbf E=E_0\\hat{\\mathbf y}</span> with <span class=\"fl-inline\">E_0&gt;0</span> and <span class=\"fl-inline\">\\mathbf B=0</span>. The primed observer moves along <span class=\"fl-inline\">+x</span> at speed <span class=\"fl-inline\">v</span>. Both original parallel components vanish.</p><p><b>(b)</b> Since <span class=\"fl-inline\">\\hat{\\mathbf x}\\times\\hat{\\mathbf y}=\\hat{\\mathbf z}</span>, the minus sign in the magnetic transformation gives</p><span class=\"fl-display\">\\mathbf E'=\\gamma E_0\\hat{\\mathbf y}</span><span class=\"fl-display\">\\mathbf B'=-\\frac{\\gamma vE_0}{c^2}\\hat{\\mathbf z}.</span><p>The magnetic contribution vanishes smoothly as <span class=\"fl-inline\">v\\to0</span>.</p><p><b>(c)</b> The two transformed fields are perpendicular, so their dot product is still zero. For the other invariant,</p><span class=\"fl-display\">\\begin{aligned}E'^2-c^2B'^2&amp;=\\gamma^2 E_0^2(1-\\beta^2)\\\\&amp;=E_0^2.\\end{aligned}</span><p>The positive difference identifies an electric-dominated field.</p><p><b>(d)</b> A static source distribution in the lab moves in the primed frame. For charges originally at rest the transformed current has <span class=\"fl-inline\">J'_x=-\\gamma v\\rho</span>. The primed magnetic field is consistent with that current. Both observers describe the same field tensor at the same event.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Fix the electric direction. Set the magnetic field to zero. Specify the transverse boost.</li><li><b>Part (b), 3 points.</b> Find the electric magnitude. Obtain the magnetic sign. Include the correct velocity and SI factors.</li><li><b>Part (c), 3 points.</b> Verify the dot product. Compute the squared difference. Recover the positive rest value.</li><li><b>Part (d), 3 points.</b> Identify the source motion. Connect that motion to current. Explain the observer-dependent split.</li></ul><h4>Alternative approach</h4><p>Rotating the three chosen axes together gives an equivalent calculation if the axes retain their right-handed orientation.</p><h4>Common errors</h4><p>Using <span class=\"fl-inline\">\\mathbf E\\times\\mathbf v</span> in place of <span class=\"fl-inline\">\\mathbf v\\times\\mathbf E</span> with the original minus sign reverses the magnetic direction. The invariants alone would miss this particular sign error.</p><h4>Further check</h4><p>For the inverse boost, <span class=\"fl-inline\">B_z=\\gamma(B'_z+vE'_y/c^2)=0</span>. The electric equation gives <span class=\"fl-inline\">E_y=\\gamma(E'_y+vB'_z)=\\gamma^2(1-\\beta^2)E_0=E_0</span>, confirming the sign and magnitude together.</p>"
 },
 "FRQ-09": {
  "page": 32,
  "why": "<p><b>(a)</b> Choose the lab field <span class=\"fl-inline\">\\mathbf B=B_0\\hat{\\mathbf z}</span> with <span class=\"fl-inline\">B_0&gt;0</span> and <span class=\"fl-inline\">\\mathbf E=0</span>. Let the primed frame move along <span class=\"fl-inline\">+x</span>. Both fields are transverse to the boost.</p><p><b>(b)</b> The electric mixing term uses <span class=\"fl-inline\">\\hat{\\mathbf x}\\times\\hat{\\mathbf z}=-\\hat{\\mathbf y}</span>. The original electric field contributes nothing to the transformed magnetic field, so</p><span class=\"fl-display\">\\mathbf E'=-\\gamma v B_0\\hat{\\mathbf y}</span><span class=\"fl-display\">\\mathbf B'=\\gamma B_0\\hat{\\mathbf z}.</span><p>The electric term has units of speed times magnetic field.</p><p><b>(c)</b> The transformed fields remain perpendicular. Subtracting their squared magnitudes with matched units gives</p><span class=\"fl-display\">\\begin{aligned}E'^2-c^2B'^2&amp;=\\gamma^2(v^2-c^2)B_0^2\\\\&amp;=-c^2B_0^2.\\end{aligned}</span><p>The negative sign identifies a magnetic-dominated field. No inertial observer can remove its magnetic part.</p><p><b>(d)</b> When <span class=\"fl-inline\">v\\ll c</span>, <span class=\"fl-inline\">\\gamma=1+O(v^2/c^2)</span>. The leading motional field is <span class=\"fl-inline\">\\mathbf E'\\simeq\\mathbf v\\times\\mathbf B</span>. A positive charge at rest in the primed frame feels a force toward <span class=\"fl-inline\">-y</span>.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Choose a pure magnetic field. Specify its direction. Name the moving frame and transverse velocity.</li><li><b>Part (b), 3 points.</b> Obtain the cross-product sign. Include <span class=\"fl-inline\">\\gamma</span> in the electric field. Transform the magnetic field.</li><li><b>Part (c), 3 points.</b> Form the signed invariant. Use the boost identity. Interpret the negative sign.</li><li><b>Part (d), 3 points.</b> Take the low-speed limit. Identify the motional field. Relate it to the charge force.</li></ul><h4>Alternative approach</h4><p>In the lab the same charge moves along <span class=\"fl-inline\">+x</span>. Its magnetic force has the same transverse direction, providing a sign check without transforming the fields.</p><h4>Common errors</h4><p>In SI the electric mixing term is <span class=\"fl-inline\">\\mathbf v\\times\\mathbf B</span>. A factor <span class=\"fl-inline\">1/c^2</span> belongs in the magnetic mixing term. Interchanging these coefficients breaks the dimensions.</p><h4>Further check</h4><p>A rod of length <span class=\"fl-inline\">L</span> along <span class=\"fl-inline\">y</span> moving along <span class=\"fl-inline\">+x</span> cuts the field. At low speed <span class=\"fl-inline\">\\int(\\mathbf v\\times\\mathbf B)\\cdot d\\boldsymbol\\ell=-vB_0L</span> when traversed toward <span class=\"fl-inline\">+y</span>. Positive charge collects at the lower end until the internal electrostatic force balances the magnetic force in an open circuit.</p>"
 },
 "FRQ-10": {
  "page": 33,
  "why": "<p><b>(a)</b> Choose <span class=\"fl-inline\">x^0=ct</span>, <span class=\"fl-inline\">A^\\mu=(\\phi/c,\\mathbf A)</span> and signature <span class=\"fl-inline\">(+,-,-,-)</span>. The field tensor is the antisymmetric part of the potential derivative with both indices raised.</p><span class=\"fl-display\">F^{\\mu\\nu}=\\partial^\\mu A^\\nu-\\partial^\\nu A^\\mu</span><p><b>(b)</b> Swapping <span class=\"fl-inline\">\\mu</span> and <span class=\"fl-inline\">\\nu</span> interchanges the terms, so <span class=\"fl-inline\">F^{\\nu\\mu}=-F^{\\mu\\nu}</span>. All four diagonal components vanish. The twelve off-diagonal positions occur in six opposite-sign pairs.</p><p><b>(c)</b> Compare the derivative combinations to <span class=\"fl-inline\">\\mathbf E=-\\nabla\\phi-\\partial_t\\mathbf A</span> and <span class=\"fl-inline\">\\mathbf B=\\nabla\\times\\mathbf A</span>. In the order <span class=\"fl-inline\">(0,x,y,z)</span>, the six entries in time-space and cyclic spatial order are</p><span class=\"fl-display\">(F^{01},F^{02},F^{03})=-\\mathbf E/c</span><span class=\"fl-display\">(F^{23},F^{31},F^{12})=-\\mathbf B.</span><p>For example <span class=\"fl-inline\">F^{12}=-\\partial_x A_y+\\partial_y A_x=-B_z</span>, using ordinary Cartesian vector components. The ordered pair <span class=\"fl-inline\">31</span> fixes the sign of the <span class=\"fl-inline\">y</span> entry.</p><p><b>(d)</b> Each free index transforms with its own Lorentz matrix. For <span class=\"fl-inline\">x'=\\Lambda x</span>,</p><span class=\"fl-display\">F'^{\\mu\\nu}=\\Lambda^\\mu{}_\\alpha\\Lambda^\\nu{}_\\beta F^{\\alpha\\beta}</span><p>or in matrix form <span class=\"fl-inline\">F'=\\Lambda F\\Lambda^T</span>. Transposing this expression gives <span class=\"fl-inline\">-F'</span>, so antisymmetry survives the boost.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the coordinate and potential convention. Use the raised derivative. Subtract the exchanged term.</li><li><b>Part (b), 3 points.</b> Show the sign reversal. Eliminate diagonal entries. Count the independent pairs.</li><li><b>Part (c), 3 points.</b> Map the mixed entries. Map the cyclic spatial entries. Demonstrate a sign from the field definitions.</li><li><b>Part (d), 3 points.</b> Transform both indices. Keep the contractions paired. Check that antisymmetry survives.</li></ul><h4>Alternative approach</h4><p>The lowered tensor can be constructed from the exterior derivative of the potential one-form. Transform lower indices with the inverse Jacobian and raise them before comparing components.</p><h4>Common errors</h4><p>One matrix multiplication only transforms one index. Reading a lowered time-space entry as an upper one reverses the electric sign.</p><h4>Further check</h4><p>With <span class=\"fl-inline\">\\mathbf e=\\mathbf E/c</span> the explicit rows of <span class=\"fl-inline\">F^{\\mu\\nu}</span> are <span class=\"fl-inline\">(0,-e_x,-e_y,-e_z)</span>, <span class=\"fl-inline\">(e_x,0,-B_z,B_y)</span>, <span class=\"fl-inline\">(e_y,B_z,0,-B_x)</span> and <span class=\"fl-inline\">(e_z,-B_y,B_x,0)</span>. The negative transpose check works row by row.</p>"
 },
 "FRQ-11": {
  "page": 33,
  "why": "<p><b>(a)</b> Under proper Lorentz transformations the two useful field invariants are</p><span class=\"fl-display\">I_1=E^2-c^2B^2,\\qquad I_2=\\mathbf E\\cdot\\mathbf B.</span><p>The first has units of electric field squared. Unlike the sum in the energy density, it distinguishes which field can survive alone.</p><p><b>(b)</b> If <span class=\"fl-inline\">I_2=0</span> and <span class=\"fl-inline\">I_1&gt;0</span>, take a boost parallel to <span class=\"fl-inline\">\\mathbf E\\times\\mathbf B</span> with</p><span class=\"fl-display\">\\mathbf v=\\frac{c^2\\,\\mathbf E\\times\\mathbf B}{E^2}.</span><p>For perpendicular fields <span class=\"fl-inline\">\\mathbf v\\times\\mathbf E=c^2\\mathbf B</span>, so <span class=\"fl-inline\">\\mathbf B'=0</span>. The required speed <span class=\"fl-inline\">c^2B/E</span> is less than <span class=\"fl-inline\">c</span>, and <span class=\"fl-inline\">E'=\\sqrt{I_1}</span>.</p><p><b>(c)</b> For <span class=\"fl-inline\">I_2=0</span> and <span class=\"fl-inline\">I_1&lt;0</span> use</p><span class=\"fl-display\">\\mathbf v=\\frac{\\mathbf E\\times\\mathbf B}{B^2}.</span><p>Then <span class=\"fl-inline\">\\mathbf v\\times\\mathbf B=-\\mathbf E</span>. Its speed <span class=\"fl-inline\">E/B&lt;c</span> allows <span class=\"fl-inline\">\\mathbf E'=0</span> and <span class=\"fl-inline\">B'=\\sqrt{-I_1}/c</span>.</p><p><b>(d)</b> A nonzero <span class=\"fl-inline\">I_2</span> must remain nonzero. If either field vanished in the new frame their dot product would be zero, a contradiction. Also, a nonzero field with both invariants zero cannot be removed. Removing just one part would force both to vanish, which an invertible boost cannot do.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Give the difference with its SI factor. Give the scalar product. Identify what the sign tests.</li><li><b>Part (b), 3 points.</b> Specify the electric-dominated perpendicular case. Exhibit or justify a subluminal boost. Give the surviving electric field.</li><li><b>Part (c), 3 points.</b> Specify the magnetic-dominated perpendicular case. Verify electric cancellation. Give the surviving magnetic field.</li><li><b>Part (d), 3 points.</b> Use invariance of the dot product. Show the contradiction. Distinguish the nonzero null case.</li></ul><h4>Alternative approach</h4><p>Multiplying either invariant by a fixed nonzero conversion factor is valid if the sign convention in the classification is carried through consistently.</p><h4>Common errors</h4><p>The energy density changes under a boost. A vanishing dot product alone does not guarantee a physical boost to a pure field. The strict inequality in the speed test matters.</p><h4>Further check</h4><p>For perpendicular fields with <span class=\"fl-inline\">E=2cB</span> the electric-frame formula gives <span class=\"fl-inline\">v=c/2</span> and <span class=\"fl-inline\">E'=\\sqrt3\\,cB</span>. With <span class=\"fl-inline\">E=cB/2</span> the magnetic-frame formula gives the same speed but leaves <span class=\"fl-inline\">B'=\\sqrt3\\,B/2</span>. At equality <span class=\"fl-inline\">E=cB\\ne0</span> both constructions would require <span class=\"fl-inline\">v=c</span>.</p>"
 },
 "FRQ-12": {
  "page": 34,
  "why": "<p><b>(a)</b> Take a vacuum plane wave along <span class=\"fl-inline\">+x</span>. Choose <span class=\"fl-inline\">\\mathbf E=E\\hat{\\mathbf y}</span> and <span class=\"fl-inline\">\\mathbf B=(E/c)\\hat{\\mathbf z}</span> at a nonzero point of the wave. The fields are transverse and <span class=\"fl-inline\">\\mathbf E\\times\\mathbf B</span> points along propagation.</p><p><b>(b)</b> The right angle makes the scalar product zero, while the amplitude relation cancels the squared difference.</p><span class=\"fl-display\">\\mathbf E\\cdot\\mathbf B=0,\\qquad E^2-c^2B^2=0</span><p>These two zeros are compatible with a nonzero energy flux.</p><p><b>(c)</b> To eliminate one field, invariance of the difference would require eliminating both. An inverse boost of a zero field could only give zero in the lab. Equivalently the wave four-vector is null, so making its spatial part vanish would also set its frequency to zero.</p><p><b>(d)</b> A boost along propagation gives <span class=\"fl-inline\">\\mathbf v\\times\\mathbf B=-v(E/c)\\hat{\\mathbf y}</span>. Both amplitudes and the frequency acquire the same Doppler factor.</p><span class=\"fl-display\">D=\\gamma(1-\\beta)=\\sqrt{\\frac{1-\\beta}{1+\\beta}}</span><span class=\"fl-display\">E'=DE,\\quad B'=DB,\\quad\\omega'=D\\omega</span><p>The wave still travels at <span class=\"fl-inline\">c</span>. For <span class=\"fl-inline\">0&lt;v&lt;c</span> a chasing observer sees a redshift, with <span class=\"fl-inline\">D</span> strictly positive.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> State the propagation direction. Orient the transverse fields. Relate the amplitudes.</li><li><b>Part (b), 3 points.</b> Evaluate both geometrical and amplitude conditions. Obtain the two zeros. Recognize that energy can still flow.</li><li><b>Part (c), 3 points.</b> Show that a pure-field frame would imply a zero field. Invoke invertibility or the null wave vector. Exclude a physical rest frame.</li><li><b>Part (d), 3 points.</b> Find the Doppler factor. Apply it to the fields and frequency. Check the ratio and propagation speed.</li></ul><h4>Alternative approach</h4><p>Transform the phase using <span class=\"fl-inline\">k_x=\\omega/c</span>. Then <span class=\"fl-inline\">\\omega'=\\gamma(\\omega-vk_x)</span> and <span class=\"fl-inline\">k'_x=\\omega'/c</span>, preserving the null relation directly.</p><h4>Common errors</h4><p>Both invariants vanish for a plane wave even at its peak. Reaching the limit <span class=\"fl-inline\">D=0</span> would require an observer at light speed.</p><h4>Further check</h4><p>The ratio of electric amplitude to frequency stays constant under this collinear boost. Since the energy flux magnitude is <span class=\"fl-inline\">EB/\\mu_0</span>, its ratio is <span class=\"fl-inline\">D^2</span>. At <span class=\"fl-inline\">\\beta=0.6</span>, the frequency halves and the flux falls to one quarter.</p>"
 },
 "FRQ-13": {
  "page": 35,
  "why": "<p><b>(a)</b> Take two nearby events on the timelike path of a particle moving with lab velocity <span class=\"fl-inline\">\\mathbf u</span>. On the comoving clock there is only a time increment. Equate the two descriptions of the interval.</p><span class=\"fl-display\">c^2d\\tau^2=c^2dt^2-|d\\mathbf x|^2</span><span class=\"fl-display\">d\\tau=dt\\sqrt{1-u^2/c^2}=\\frac{dt}{\\gamma_u}</span><p><b>(b)</b> Along this path the chain rule multiplies each lab time derivative by <span class=\"fl-inline\">dt/d\\tau</span>. Hence for any quantity <span class=\"fl-inline\">Q</span> evaluated on the path,</p><span class=\"fl-display\">\\frac{dQ}{d\\tau}=\\gamma_u\\frac{dQ}{dt}.</span><p>The factor belongs to the particle's speed, even if some other relative frame speed is also given.</p><p><b>(c)</b> Differentiate <span class=\"fl-inline\">P^\\mu=(E/c,\\mathbf p)</span> with respect to <span class=\"fl-inline\">\\tau</span>. For fixed rest mass the ordinary force is <span class=\"fl-inline\">\\mathbf F=d\\mathbf p/dt</span> and the mechanical power is <span class=\"fl-inline\">\\mathbf F\\cdot\\mathbf u</span>. Thus</p><span class=\"fl-display\">K^\\mu=\\gamma_u\\left(\\frac{\\mathbf F\\cdot\\mathbf u}{c},\\mathbf F\\right).</span><p>The division by <span class=\"fl-inline\">c</span> gives the time component units of force.</p><p><b>(d)</b> At instantaneous rest <span class=\"fl-inline\">\\gamma_u=1</span>, <span class=\"fl-inline\">K^0=0</span> and <span class=\"fl-inline\">\\mathbf K=\\mathbf F</span>. A nonzero force can start the particle accelerating even though its power is zero at that instant.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the particle worldline. Substitute its displacement. Choose the positive proper-time increment.</li><li><b>Part (b), 3 points.</b> Use the chain rule. Obtain the correct factor. Identify the relevant speed.</li><li><b>Part (c), 3 points.</b> Define the four-force. Relate the temporal component to power. Convert the spatial derivatives.</li><li><b>Part (d), 3 points.</b> Take the correct speed limit. Evaluate both parts. Distinguish acceleration from power.</li></ul><h4>Alternative approach</h4><p>Writing <span class=\"fl-inline\">s</span> for proper time works if its units are seconds. If <span class=\"fl-inline\">s</span> instead denotes the interval length <span class=\"fl-inline\">c\\tau</span>, the force derivative is <span class=\"fl-inline\">c\\,dP^\\mu/ds</span>.</p><h4>Common errors</h4><p>Replacing <span class=\"fl-inline\">dt/d\\tau</span> with its reciprocal makes the proper-time rate too small. The four-force time component is power divided by <span class=\"fl-inline\">c</span> and multiplied by <span class=\"fl-inline\">\\gamma_u</span>.</p><h4>Further check</h4><p>For motion at <span class=\"fl-inline\">0.8c</span> along <span class=\"fl-inline\">x</span>, <span class=\"fl-inline\">\\gamma_u=5/3</span> and <span class=\"fl-inline\">K^\\mu=(4F_x/3,5F_x/3,5F_y/3,5F_z/3)</span>. Then <span class=\"fl-inline\">cK^0-uK^1=0</span>, the expected orthogonality check.</p>"
 },
 "FRQ-14": {
  "page": 35,
  "why": "<p><b>(a)</b> With signature <span class=\"fl-inline\">(+,-,-,-)</span>, use <span class=\"fl-inline\">U_\\nu=\\gamma_u(c,-\\mathbf u)</span> and <span class=\"fl-inline\">F^{0i}=-E_i/c</span>. The force equation for a particle of charge <span class=\"fl-inline\">q</span> is</p><span class=\"fl-display\">K^\\mu=\\frac{dP^\\mu}{d\\tau}=qF^{\\mu\\nu}U_\\nu .</span><p>Only <span class=\"fl-inline\">\\mu</span> remains free.</p><p><b>(b)</b> For the <span class=\"fl-inline\">x</span> component, the time term is <span class=\"fl-inline\">\\gamma_u E_x</span> and the spatial entries supply <span class=\"fl-inline\">\\gamma_u(u_y B_z-u_z B_y)</span> before multiplication by <span class=\"fl-inline\">q</span>. Cycle the axes and divide by <span class=\"fl-inline\">dt/d\\tau=\\gamma_u</span>.</p><span class=\"fl-display\">\\frac{d\\mathbf p}{dt}=q(\\mathbf E+\\mathbf u\\times\\mathbf B)</span><p><b>(c)</b> The time row has <span class=\"fl-inline\">F^{00}=0</span>. Its remaining entries contract with <span class=\"fl-inline\">-\\gamma_u\\mathbf u</span>, giving</p><span class=\"fl-display\">\\frac{\\gamma_u}{c}\\frac{dE}{dt}=\\frac{q\\gamma_u}{c}\\mathbf E\\cdot\\mathbf u .</span><p>Only the electric field contributes to the power <span class=\"fl-inline\">dE/dt=q\\mathbf E\\cdot\\mathbf u</span>, consistent with the force law.</p><p><b>(d)</b> The product <span class=\"fl-inline\">U_\\mu U_\\nu</span> is symmetric. Exchanging the two dummy indices reverses only the sign of the antisymmetric tensor. The contraction equals its own negative.</p><span class=\"fl-display\">U_\\mu K^\\mu=q U_\\mu F^{\\mu\\nu}U_\\nu=0</span>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Declare the index convention. Lower the four-velocity index. Give the contracted force equation.</li><li><b>Part (b), 3 points.</b> Evaluate one spatial row. Recover the cross-product signs. Convert to the lab derivative.</li><li><b>Part (c), 3 points.</b> Use the time row. Convert from <span class=\"fl-inline\">E/c</span> and proper time. Identify the work term.</li><li><b>Part (d), 3 points.</b> Form the scalar contraction. Compare the two symmetries. Prove orthogonality.</li></ul><h4>Alternative approach</h4><p>The three-force result also gives <span class=\"fl-inline\">U\\cdot K=\\gamma_u^2(dE/dt-\\mathbf u\\cdot\\mathbf F)</span>. Substituting the electric power and magnetic force sets this to zero.</p><h4>Common errors</h4><p>Lower the contracted index before multiplying. Using the source velocity instead of the test particle velocity can change both direction and magnitude of the magnetic term.</p><h4>Further check</h4><p>Since <span class=\"fl-inline\">P=mU</span>, differentiating the mass shell gives <span class=\"fl-inline\">d(P^2)/d\\tau=2P\\cdot K=0</span>. For a massive particle <span class=\"fl-inline\">P^2=m^2c^2</span>, so the Lorentz force preserves rest mass.</p>"
 },
 "FRQ-15": {
  "page": 36,
  "why": "<p><b>(a)</b> For one-dimensional motion take <span class=\"fl-inline\">u</span> and <span class=\"fl-inline\">a=du/dt</span> as signed components along a fixed axis. Differentiating <span class=\"fl-inline\">\\gamma_u=(1-u^2/c^2)^{-1/2}</span> first gives</p><span class=\"fl-display\">\\dot\\gamma_u=\\gamma_u^3\\frac{ua}{c^2}.</span><p>Consequently <span class=\"fl-inline\">d(\\gamma_u m u)/dt=m(\\gamma_u a+u\\dot\\gamma_u)</span> for constant mass.</p><p><b>(b)</b> Factor out <span class=\"fl-inline\">ma</span> and use <span class=\"fl-inline\">\\gamma_u^{-2}=1-u^2/c^2</span>.</p><span class=\"fl-display\">F_\\parallel=ma\\left(\\gamma_u+\\gamma_u^3\\frac{u^2}{c^2}\\right)</span><span class=\"fl-display\">=\\gamma_u^3 ma</span><p>For small speeds this reduces to <span class=\"fl-inline\">ma</span>.</p><p><b>(c)</b> At fixed finite force, <span class=\"fl-inline\">a=F_\\parallel/(m\\gamma_u^3)</span>. It approaches zero as <span class=\"fl-inline\">|u|</span> approaches <span class=\"fl-inline\">c</span> even though momentum still changes at rate <span class=\"fl-inline\">F_\\parallel</span>. At any finite subluminal speed a nonzero force gives nonzero acceleration.</p><p><b>(d)</b> The total energy is <span class=\"fl-inline\">\\gamma_u mc^2</span>. Differentiating it independently recovers the work rate</p><span class=\"fl-display\">\\frac{dE}{dt}=mc^2\\dot\\gamma_u=\\gamma_u^3mua=F_\\parallel u.</span><p>At rest the instantaneous power is zero even when the applied force is finite.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the collinear acceleration. Differentiate the boost factor. Retain both product terms.</li><li><b>Part (b), 3 points.</b> Identify the momentum derivative as force. Reduce the coefficient to <span class=\"fl-inline\">\\gamma_u^3</span>. Recover the low-speed limit.</li><li><b>Part (c), 3 points.</b> Solve for acceleration. Describe the limiting speed change. Distinguish momentum change from speed change.</li><li><b>Part (d), 3 points.</b> Differentiate energy. Recover the signed power. Check the rest case.</li></ul><h4>Alternative approach</h4><p>Begin with <span class=\"fl-inline\">dE/dt=F_\\parallel u</span> and differentiate <span class=\"fl-inline\">\\gamma_u mc^2</span>. For <span class=\"fl-inline\">u\\ne0</span> divide by <span class=\"fl-inline\">u</span>, then use continuity or the momentum derivative at rest.</p><h4>Common errors</h4><p>Only transverse acceleration leaves <span class=\"fl-inline\">\\gamma_u</span> instantaneously unchanged at nonzero velocity. Dropping the derivative of <span class=\"fl-inline\">\\gamma_u</span> here misses two powers of it.</p><h4>Further check</h4><p>For a constant force from rest, <span class=\"fl-inline\">p=Ft</span>. The mass shell gives <span class=\"fl-inline\">u=pc^2/E=Ft/\\sqrt{m^2+(Ft/c)^2}</span>. It starts at <span class=\"fl-inline\">Ft/m</span> to leading order and approaches the signed light speed only asymptotically.</p>"
 },
 "FRQ-16": {
  "page": 37,
  "why": "<p><b>(a)</b> With <span class=\"fl-inline\">\\mathbf E=0</span> the force is perpendicular to both velocity and field. For a positive charge its direction is given by the right-hand rule and a negative charge bends oppositely.</p><span class=\"fl-display\">\\mathbf F=q\\mathbf u\\times\\mathbf B,\\qquad |\\mathbf F|=|q|uB</span><p><b>(b)</b> Dotting the cross product with <span class=\"fl-inline\">\\mathbf u</span> gives <span class=\"fl-inline\">dE/dt=\\mathbf F\\cdot\\mathbf u=0</span>. Fixed <span class=\"fl-inline\">E=\\gamma_u mc^2</span> means constant speed and momentum magnitude. The direction of momentum remains free to change.</p><p><b>(c)</b> Differentiating <span class=\"fl-inline\">\\mathbf p=\\gamma_u m\\mathbf u</span> now gives <span class=\"fl-inline\">\\mathbf F=\\gamma_u m\\mathbf a_\\perp</span>. The constant transverse force magnitude and speed give circular motion in the plane normal to the field, with <span class=\"fl-inline\">a_\\perp=u^2/r</span>.</p><p><b>(d)</b> Equate the force magnitudes and cancel one factor of the nonzero speed.</p><span class=\"fl-display\">|q|uB=\\frac{\\gamma_u m u^2}{r}</span><span class=\"fl-display\">r=\\frac{\\gamma_u m u}{|q|B}=\\frac{p}{|q|B}</span><p>Charge reversal changes the sense of rotation and preserves the radius.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Give the force law. Evaluate its magnitude. Relate direction to the charge sign.</li><li><b>Part (b), 3 points.</b> Evaluate the work rate. Deduce constant <span class=\"fl-inline\">\\gamma_u</span>. Distinguish speed and direction.</li><li><b>Part (c), 3 points.</b> Use the momentum derivative. Explain why no derivative of <span class=\"fl-inline\">\\gamma_u</span> remains. Identify the centripetal acceleration.</li><li><b>Part (d), 3 points.</b> Equate the two force expressions. Obtain the momentum form. Interpret the absolute charge.</li></ul><h4>Alternative approach</h4><p>During a short arc the momentum turns by <span class=\"fl-inline\">d\\theta=u\\,dt/r</span> and changes by <span class=\"fl-inline\">p\\,d\\theta</span> in magnitude of the vector increment. Thus <span class=\"fl-inline\">|\\dot{\\mathbf p}|=pu/r</span>.</p><h4>Common errors</h4><p>Replacing <span class=\"fl-inline\">p</span> by <span class=\"fl-inline\">mu</span> underestimates the radius at high speed. A field that does no work can still redirect the velocity.</p><h4>Further check</h4><p>The angular frequency magnitude is <span class=\"fl-inline\">\\omega_c=u/r=|q|B/(\\gamma_u m)</span>. The low-speed limit is <span class=\"fl-inline\">|q|B/m</span>. At <span class=\"fl-inline\">u=0.8c</span> time dilation reduces the lab frequency to <span class=\"fl-inline\">0.6</span> of that value.</p>"
 },
 "FRQ-17": {
  "page": 38,
  "why": "<p><b>(a)</b> Choose uniform fields <span class=\"fl-inline\">\\mathbf E=E\\hat{\\mathbf y}</span> and <span class=\"fl-inline\">\\mathbf B=B\\hat{\\mathbf z}</span> with <span class=\"fl-inline\">E,B&gt;0</span>. A nonzero charge has zero force when the two contributions inside the Lorentz-force law cancel.</p><span class=\"fl-display\">\\mathbf E+\\mathbf u\\times\\mathbf B=\\mathbf0</span><p><b>(b)</b> In this geometry <span class=\"fl-inline\">+\\hat{\\mathbf x}\\times\\hat{\\mathbf z}=-\\hat{\\mathbf y}</span>, so take <span class=\"fl-inline\">u_x=E/B</span>. In vector form a transverse solution is</p><span class=\"fl-display\">\\mathbf u_\\perp=\\frac{\\mathbf E\\times\\mathbf B}{B^2}.</span><p>The triple-product rule gives <span class=\"fl-inline\">(\\mathbf E\\times\\mathbf B)\\times\\mathbf B=-B^2\\mathbf E</span> for these perpendicular fields. Adding a component along <span class=\"fl-inline\">\\mathbf B</span> leaves the force unchanged.</p><p><b>(c)</b> The smallest possible speed is <span class=\"fl-inline\">E/B</span>. A massive particle requires <span class=\"fl-inline\">E&lt;cB</span>. If it also has a parallel speed, the stronger constraint is</p><span class=\"fl-display\">u_\\parallel^2&lt;c^2-(E/B)^2.</span><p>The field is magnetic dominated because <span class=\"fl-inline\">E^2-c^2B^2&lt;0</span>.</p><p><b>(d)</b> Boost with <span class=\"fl-inline\">\\mathbf v=\\mathbf u_\\perp</span>. Since <span class=\"fl-inline\">\\mathbf E</span> is transverse, <span class=\"fl-inline\">\\mathbf E'=\\gamma(\\mathbf E+\\mathbf v\\times\\mathbf B)=0</span>. The particle with no parallel motion is at rest there. A particle with the extra parallel component moves along <span class=\"fl-inline\">\\mathbf B'</span> and also experiences zero force.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Choose perpendicular fields. Specify the test velocity. Set the full Lorentz force to zero.</li><li><b>Part (b), 3 points.</b> Give a velocity with the right direction. Verify the cancellation. Identify the unconstrained parallel component.</li><li><b>Part (c), 3 points.</b> Evaluate the transverse speed. Impose subluminal motion. Relate the inequality to the invariant sign.</li><li><b>Part (d), 3 points.</b> Choose the transverse drift frame. Transform the electric field. Explain the vanishing force in that frame.</li></ul><h4>Alternative approach</h4><p>Choosing the axes in a different order is valid if direct substitution produces <span class=\"fl-inline\">\\mathbf u\\times\\mathbf B=-\\mathbf E</span>.</p><h4>Common errors</h4><p>The ratio <span class=\"fl-inline\">B/E</span> is an inverse velocity. A formal drift with <span class=\"fl-inline\">E/B\\ge c</span> cannot be the velocity of a particle with nonzero rest mass.</p><h4>Further check</h4><p>A collimated beam along <span class=\"fl-inline\">+x</span> passes undeflected at <span class=\"fl-inline\">u=E/B</span> regardless of mass or charge sign. A faster positive particle bends toward <span class=\"fl-inline\">-y</span> and a slower one toward <span class=\"fl-inline\">+y</span>. Reversing its charge reverses the deflection.</p>"
 },
 "FRQ-18": {
  "page": 38,
  "why": "<p><b>(a)</b> Use <span class=\"fl-inline\">(+,-,-,-)</span> and contravariant <span class=\"fl-inline\">F</span> with <span class=\"fl-inline\">F^{0i}=-E_i/c</span> and <span class=\"fl-inline\">F^{12}=-B_z</span>. The only independent nonzero entries in microteslas are <span class=\"fl-inline\">F^{02}=-2</span> and <span class=\"fl-inline\">F^{12}=-1</span>. The boost acts on <span class=\"fl-inline\">(ct,x)</span> by</p><span class=\"fl-display\">L=\\begin{pmatrix}1.25&amp;-0.75\\\\-0.75&amp;1.25\\end{pmatrix}.</span><p>It leaves the other two coordinates unchanged. The stated fields have zero local charge and current densities.</p><p><b>(b)</b> Form <span class=\"fl-inline\">\\Lambda</span> from <span class=\"fl-inline\">L</span> and the transverse identity. Applying <span class=\"fl-inline\">x'=\\Lambda x</span> gives <span class=\"fl-inline\">(ct',x',y',z')=(11,-5,0,0)\\,\\mathrm m</span>. For <span class=\"fl-inline\">F'=\\Lambda F\\Lambda^T</span> the <span class=\"fl-inline\">y</span> index stays fixed. Only the two indicated entries mix.</p><span class=\"fl-display\">\\binom{F'^{02}}{F'^{12}}=L\\binom{-2}{-1}=\\binom{-1.75}{0.25}</span><p>The opposite triangle follows by antisymmetry.</p><p><b>(c)</b> Undo the original component mapping. In microteslas the transformed fields are</p><span class=\"fl-display\">\\mathbf E'/c=1.75\\hat{\\mathbf y},\\qquad\\mathbf B'=-0.25\\hat{\\mathbf z}.</span><p>The magnetic direction has reversed. The component formulas give the same numbers from <span class=\"fl-inline\">\\gamma(2-\\beta)</span> and <span class=\"fl-inline\">\\gamma(1-2\\beta)</span>.</p><p><b>(d)</b> The interval residual is <span class=\"fl-inline\">(11^2-5^2)-(10^2-2^2)=0</span> in square meters. The normalized field difference is <span class=\"fl-inline\">1.75^2-0.25^2=3=2^2-1^2</span> in squared microteslas, and both dot products vanish. Reverse the off-diagonal signs of <span class=\"fl-inline\">L</span> and check that the event and tensor return to their inputs. Compare residuals at two arithmetic precisions.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the metric and entries. Build the signed boost. Identify the source and observation data.</li><li><b>Part (b), 3 points.</b> Transform the event. Transform both tensor indices. Compute the signed pair.</li><li><b>Part (c), 3 points.</b> Restore the electric units. Recover the magnetic sign. Verify the pair by the component laws.</li><li><b>Part (d), 3 points.</b> Check the inverse transformation. Verify both field invariants. Test sensitivity to numerical precision.</li></ul><h4>Alternative approach</h4><p>A symbolic multiplication followed by evaluation at the specified event is equivalent. For floating-point comparisons, measure absolute error for quantities whose exact value is zero.</p><h4>Common errors</h4><p>The tensor needs one transformation per index. A magnetic sign error can survive both scalar checks here because the fields are perpendicular and the magnitude is squared.</p><h4>Further check</h4><p>At <span class=\"fl-inline\">\\beta=0.999</span> the entries of the field pair become large compared with their invariant difference. The exact check is <span class=\"fl-inline\">\\gamma^2[(2-\\beta)^2-(1-2\\beta)^2]=3</span>. Compare direct subtraction in single and double precision to expose cancellation.</p>"
 },
 "FRQ-19": {
  "page": 39,
  "why": "<p><b>(a)</b> For a small volume of charged matter, sum <span class=\"fl-inline\">q(\\mathbf E+\\mathbf u\\times\\mathbf B)</span> over carriers and divide by the volume. Their charges give <span class=\"fl-inline\">\\rho</span> and their charge-weighted velocities give <span class=\"fl-inline\">\\mathbf J</span>.</p><span class=\"fl-display\">\\mathbf f_{\\rm matter}=\\rho\\mathbf E+\\mathbf J\\times\\mathbf B</span><p>This is momentum transferred to matter per unit time per unit volume.</p><p><b>(b)</b> Separated charges interact through fields that depend on earlier source events. Magnetic forces also depend on the velocity of each receiving particle. The equal-time particle forces can therefore differ in direction and need not sum to zero.</p><p><b>(c)</b> In vacuum let <span class=\"fl-inline\">\\mathbf g</span> be the electromagnetic momentum density and <span class=\"fl-inline\">\\mathbf T</span> the Maxwell stress tensor. With traction <span class=\"fl-inline\">\\mathbf T\\cdot\\hat{\\mathbf n}</span> on the right side of the momentum balance, the outward momentum flux is <span class=\"fl-inline\">-\\mathbf T\\cdot\\hat{\\mathbf n}</span>.</p><span class=\"fl-display\">\\mathbf g=\\epsilon_0\\mathbf E\\times\\mathbf B</span><p><b>(d)</b> For a fixed volume integrate the local relation <span class=\"fl-inline\">\\partial_t\\mathbf g+\\mathbf f_{\\rm matter}=\\nabla\\cdot\\mathbf T</span>.</p><span class=\"fl-display\">\\frac{d\\mathbf P_{\\rm field}}{dt}+\\int_V\\mathbf f_{\\rm matter}\\,dV</span><span class=\"fl-display\">=\\oint_{\\partial V}\\mathbf T\\cdot\\hat{\\mathbf n}\\,da</span><p>If no matter crosses the surface and there are no other forces, the volume integral is the matter momentum rate. Include mechanical flux and support forces when present.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Sum electric forces. Identify the current in the magnetic term. Interpret the resulting density.</li><li><b>Part (b), 3 points.</b> Include the propagation delay. Identify the velocity dependence. Explain why an isolated pair-force argument fails.</li><li><b>Part (c), 3 points.</b> Give the field momentum density. Distinguish storage from flux. Declare the stress convention.</li><li><b>Part (d), 3 points.</b> Write a local exchange law. Include the entire surface. State when the matter term is the momentum rate.</li></ul><h4>Alternative approach</h4><p>The divergence of the sum of matter and field stress-energy tensors vanishes for an isolated system. The spatial equations reproduce the same balance.</p><h4>Common errors</h4><p>Pairwise cancellation would ignore momentum stored between the charges. Even when storage is steady, stress can carry momentum through the surface.</p><h4>Further check</h4><p>Chapter 27 uses <span class=\"fl-inline\">\\mathbf S=\\mathbf E\\times\\mathbf B/\\mu_0</span>. Dividing by <span class=\"fl-inline\">c^2</span> gives <span class=\"fl-inline\">\\mathbf g</span> because <span class=\"fl-inline\">\\mu_0\\epsilon_0 c^2=1</span>. A light pulse of energy <span class=\"fl-inline\">U</span> traveling in one direction in vacuum therefore carries momentum <span class=\"fl-inline\">U/c</span>.</p>"
 },
 "FRQ-20": {
  "page": 40,
  "why": "<p><b>(a)</b> The retarded source trajectory is straight, so one can use the boosted Coulomb potential at the same event. The rest distance here is <span class=\"fl-inline\">R</span>. With <span class=\"fl-inline\">\\gamma_v=5/4</span>, the scalar potential is <span class=\"fl-inline\">\\phi=\\gamma_v E_C R</span> and <span class=\"fl-inline\">A_x=v\\phi/c^2</span>. The transverse derivative of the potential and its curl give</p><span class=\"fl-display\">E_y=\\gamma_v E_C,\\qquad B_z=\\frac{vE_y}{c^2}.</span><p>The other components vanish.</p><p><b>(b)</b> Boost with the source velocity <span class=\"fl-inline\">v</span>. The electric transformation subtracts <span class=\"fl-inline\">vB_z</span> and the magnetic transformation subtracts <span class=\"fl-inline\">vE_y/c^2</span>.</p><span class=\"fl-display\">E'_y=\\gamma_v(E_y-vB_z)=E_C</span><span class=\"fl-display\">B'_z=\\gamma_v(B_z-vE_y/c^2)=0</span><p>This recovers the rest Coulomb field.</p><p><b>(c)</b> In the lab the magnetic force opposes the electric force for a positive test charge. Use the test speed <span class=\"fl-inline\">u</span> in that term.</p><span class=\"fl-display\">\\begin{aligned}F_y&amp;=q(E_y-uB_z)\\\\&amp;=q\\gamma_v E_C(1-uv/c^2)\\\\&amp;=0.65q E_C.\\end{aligned}</span><p>In the source frame <span class=\"fl-inline\">u'=(u-v)/(1-uv/c^2)=5c/13</span>. Since <span class=\"fl-inline\">B'=0</span>, <span class=\"fl-inline\">F'_y=qE_C</span>. Three-force components can differ between frames.</p><p><b>(d)</b> Check force units, the static-source limit, the transverse direction, and recovery of the lab fields under the inverse boost. The two invariants are <span class=\"fl-inline\">E_y^2-c^2B_z^2=E_C^2</span> and <span class=\"fl-inline\">\\mathbf E\\cdot\\mathbf B=0</span>. The force does zero instantaneous work because it is transverse to the test velocity. The assumed uniform source also satisfies charge continuity. Acceleration of the source would invalidate the simple boost throughout its history.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use the uniform trajectory and event. Find both potentials. Give the transverse fields.</li><li><b>Part (b), 3 points.</b> Boost to the source frame. Recover the Coulomb magnitude. Eliminate the magnetic field.</li><li><b>Part (c), 3 points.</b> Insert the test speed in the lab force. Transform the test velocity. Find the force in the source frame.</li><li><b>Part (d), 3 points.</b> Check geometry, units or a limiting case. Test the inverse boost and invariants. Check power, source consistency or the domain.</li></ul><h4>Alternative approach</h4><p>The transverse four-force is unchanged under an <span class=\"fl-inline\">x</span> boost. Thus <span class=\"fl-inline\">\\gamma_u F_y=\\gamma_{u'}F'_y</span>. Substituting <span class=\"fl-inline\">5/3</span> and <span class=\"fl-inline\">13/12</span> gives the same lab factor <span class=\"fl-inline\">13/20</span>.</p><h4>Common errors</h4><p>The velocity entering the source potential is <span class=\"fl-inline\">v</span>. The one entering the lab force is <span class=\"fl-inline\">u</span>. Substituting <span class=\"fl-inline\">v</span> in both places would incorrectly treat the test particle as comoving.</p><h4>Further check</h4><p>A reusable test varies both speeds independently, computes <span class=\"fl-inline\">u'</span> by velocity addition and checks <span class=\"fl-inline\">\\gamma_u F_y-\\gamma_{u'}F'_y</span> against zero. Include <span class=\"fl-inline\">u=v</span>, where the test particle is instantaneously at rest in the source frame, and <span class=\"fl-inline\">v=0</span>, where the frames agree.</p>"
 }
});
