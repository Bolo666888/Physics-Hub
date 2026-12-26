Feynman.add('1-20', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 3,
  "why": "<p>Project the two vectors onto the <span class=\"fl-inline\">xy</span> plane. A force along <span class=\"fl-inline\">+y</span> applied at positive <span class=\"fl-inline\">x</span> turns toward <span class=\"fl-inline\">+z</span> by the right-hand rule. A force along <span class=\"fl-inline\">+x</span> at positive <span class=\"fl-inline\">y</span> turns the other way. Adding gives</p><span class=\"fl-display\">\\tau_z=xF_y-yF_x.</span><p>The component <span class=\"fl-inline\">F_z</span> has no moment about an axis parallel to itself.</p>",
  "other": {
   "A": "<p>This is the dot product of the in-plane projections. A radial force could give a large value here while producing no torque.</p>",
   "B": "<p>This uses the <span class=\"fl-inline\">yz</span> plane. Its oriented area gives the component about <span class=\"fl-inline\">x</span>.</p>",
   "D": "<p>These are terms from the <span class=\"fl-inline\">zx</span> plane. They set the component about <span class=\"fl-inline\">y</span>.</p>"
  }
 },
 "MCQ-02": {
  "answer": "A",
  "page": 3,
  "why": "<p>In the cyclic order <span class=\"fl-inline\">x,y,z</span>, the pair giving <span class=\"fl-inline\">+y</span> is <span class=\"fl-inline\">\\hat{\\mathbf z}\\times\\hat{\\mathbf x}</span>. Its reverse gives <span class=\"fl-inline\">-y</span>. The two contributions are therefore</p><span class=\"fl-display\">\\tau_y=zF_x-xF_z.</span><p>For <span class=\"fl-inline\">\\mathbf r=2\\hat{\\mathbf z}\\,\\mathrm m</span> and <span class=\"fl-inline\">\\mathbf F=3\\hat{\\mathbf x}\\,\\mathrm N</span>, this gives <span class=\"fl-inline\">+6\\,\\mathrm{N\\,m}</span>.</p>",
  "other": {
   "B": "<p>This reverses the cross product. It predicts negative torque for the stated test force.</p>",
   "C": "<p>The <span class=\"fl-inline\">xy</span> projection gives the turning effect about <span class=\"fl-inline\">z</span> and omits the stated lever arm <span class=\"fl-inline\">z</span>.</p>",
   "D": "<p>Both terms use the <span class=\"fl-inline\">yz</span> plane and give the moment about <span class=\"fl-inline\">x</span>. Neither contains the applied <span class=\"fl-inline\">F_x</span>.</p>"
  }
 },
 "MCQ-03": {
  "answer": "D",
  "page": 3,
  "why": "<p>Label the proper rotation of component columns by <span class=\"fl-inline\">R</span>. With the same origin, the torque in the new coordinates must satisfy</p><span class=\"fl-display\">(R\\mathbf r)\\times(R\\mathbf F)=R(\\mathbf r\\times\\mathbf F).</span><p>This ensures that changing axes and computing torque commute. An arbitrary list of three physical quantities need not obey this rule.</p>",
  "other": {
   "A": "<p>Only the projection on the rotation axis is guaranteed to stay fixed. The perpendicular components can mix.</p>",
   "B": "<p>Rotating the axes while keeping the pivot fixed is different from moving the pivot. A translation can change the lever arm.</p>",
   "C": "<p>Both obey the same rule for proper rotations. A reflection or inversion is needed to distinguish their transformation properties.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 4,
  "why": "<p>Project the original torque on the three new axes. The <span class=\"fl-inline\">x'</span> projection is the old <span class=\"fl-inline\">y</span> component, the <span class=\"fl-inline\">y'</span> projection is the negative old <span class=\"fl-inline\">x</span> component and the <span class=\"fl-inline\">z</span> projection is unchanged. Thus</p><span class=\"fl-display\">\\boldsymbol\\tau'=(3,-2,4)\\,\\mathrm{N\\,m}.</span><p>Both triples have squared magnitude <span class=\"fl-inline\">29</span> in the same squared units.</p>",
  "other": {
   "A": "<p>This actively rotates the torque through <span class=\"fl-inline\">+90^\\circ</span>. The axes rotate here while the torque itself stays fixed.</p>",
   "C": "<p>Interchanging the first two entries without a sign change would reverse the handedness of the axes.</p>",
   "D": "<p>The <span class=\"fl-inline\">z</span> basis vector has not moved. The axial nature of torque produces no extra sign under a proper rotation.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 4,
  "why": "<p>Under inversion the force and lever arm each acquire a minus sign. Bilinearity of the cross product gives</p><span class=\"fl-display\">(-\\mathbf r)\\times(-\\mathbf F)=\\mathbf r\\times\\mathbf F.</span><p>This is the parity behavior of an axial vector. A proper rotation alone would transform it in the same way as a polar vector.</p>",
  "other": {
   "A": "<p>Reversing only one input reverses a cross product. Inversion reverses both inputs together.</p>",
   "C": "<p>This corresponds to moving just the application point to its opposite while leaving the applied force unchanged.</p>",
   "D": "<p>Polar vectors change sign under a full inversion. The torque is axial because it is built from two such vectors.</p>"
  }
 },
 "MCQ-06": {
  "answer": "D",
  "page": 4,
  "why": "<p>Move the origin by <span class=\"fl-inline\">\\mathbf a</span>. Each lever arm changes by <span class=\"fl-inline\">-\\mathbf a</span>, so</p><span class=\"fl-display\">\\boldsymbol\\tau'-\\boldsymbol\\tau=-\\mathbf a\\times\\mathbf F_{\\rm net}.</span><p>Zero resultant force makes this vanish for every shift. Conversely, if the resultant is nonzero, choose a shift perpendicular to it and the torque changes.</p>",
  "other": {
   "A": "<p>This is sufficient but too restrictive. Two nonzero, equal and opposite forces can have an origin-independent torque.</p>",
   "B": "<p>A single force through that point gives zero torque there but a nonzero torque about an off-axis point.</p>",
   "C": "<p>At release the body can be stationary even with a nonzero resultant force and an origin-dependent torque.</p>"
  }
 },
 "MCQ-07": {
  "answer": "A",
  "page": 4,
  "why": "<p>Apply <span class=\"fl-inline\">\\mathbf F</span> at <span class=\"fl-inline\">\\mathbf r_1</span> and <span class=\"fl-inline\">-\\mathbf F</span> at <span class=\"fl-inline\">\\mathbf r_2</span>. Their moments combine to give</p><span class=\"fl-display\">\\boldsymbol\\tau=(\\mathbf r_1-\\mathbf r_2)\\times\\mathbf F.</span><p>The magnitude is <span class=\"fl-inline\">Fd_\\perp</span>, where <span class=\"fl-inline\">d_\\perp</span> is the distance between the lines. A nonzero separation gives a torque independent of the chosen origin while the net force stays zero.</p>",
  "other": {
   "B": "<p>Their moments about the midpoint can cancel, but the two forces add to a nonzero resultant.</p>",
   "C": "<p>The forces cancel, and the separation has no component perpendicular to them. The total torque vanishes too.</p>",
   "D": "<p>The forces combine into a single force of twice the magnitude along that line.</p>"
  }
 },
 "MCQ-08": {
  "answer": "C",
  "page": 5,
  "why": "<p>The three force components determine the acceleration of the center of mass. Three more torque components determine the change of angular momentum about that center. For a body initially at rest, require</p><span class=\"fl-display\">\\sum_i\\mathbf F_i=\\mathbf0,\\qquad\\sum_i\\boldsymbol\\tau_{O,i}=\\mathbf0.</span><p>Once force balance holds, translating <span class=\"fl-inline\">O</span> leaves the total torque unchanged.</p>",
  "other": {
   "A": "<p>A pure couple gives zero force and can still start the body rotating.</p>",
   "B": "<p>A force through the center can accelerate the entire body with no torque about that center.</p>",
   "D": "<p>A horizontal force can produce translation even if the vertical balances hold. A horizontal torque can also tip the body.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 5,
  "why": "<p>The lever arm drawn from <span class=\"fl-inline\">O</span> to the point of application is parallel or antiparallel to the cable. Its angle to the force has zero sine, so</p><span class=\"fl-display\">|\\boldsymbol\\tau_O|=rF\\sin\\phi=0.</span><p>Moving the application point along the same line cannot change that result.</p>",
  "other": {
   "B": "<p>The product <span class=\"fl-inline\">rF</span> gives the largest possible moment, attained for a perpendicular lever arm. The cable here is radial.</p>",
   "C": "<p>A cross product is perpendicular to the force whenever it is nonzero. A force has no torque component along its own direction.</p>",
   "D": "<p>Only points on the cable line have zero moment arm. A point off that line has a positive perpendicular distance.</p>"
  }
 },
 "MCQ-10": {
  "answer": "B",
  "page": 5,
  "why": "<p>Replace every <span class=\"fl-inline\">\\mathbf r_i</span> by <span class=\"fl-inline\">\\mathbf r_i-\\mathbf a</span> and distribute the cross product,</p><span class=\"fl-display\">\\begin{aligned}\\boldsymbol\\tau_{O'}&amp;=\\sum_i(\\mathbf r_i-\\mathbf a)\\times\\mathbf F_i\\\\&amp;=\\boldsymbol\\tau_O-\\mathbf a\\times\\mathbf F_{\\rm net}.\\end{aligned}</span><p>For example, moving the origin in <span class=\"fl-inline\">+x</span> past a force applied at the old origin along <span class=\"fl-inline\">+y</span> creates a negative <span class=\"fl-inline\">z</span> moment.</p>",
  "other": {
   "A": "<p>This gives the torque for a shift by <span class=\"fl-inline\">-\\mathbf a</span>. With the stated direction, subtract <span class=\"fl-inline\">\\mathbf a</span> from each original position vector.</p>",
   "C": "<p>A particular shift parallel to the resultant changes no torque. A perpendicular shift does, so this cannot hold for arbitrary shifts.</p>",
   "D": "<p>This gives just the change in torque. In the limit <span class=\"fl-inline\">\\mathbf a=\\mathbf0</span> it would predict zero even for a system with a nonzero original torque.</p>"
  }
 },
 "MCQ-11": {
  "answer": "C",
  "page": 5,
  "why": "<p>Choose <span class=\"fl-inline\">\\mathbf A</span> as the base. The height is the component of <span class=\"fl-inline\">\\mathbf B</span> perpendicular to that base, <span class=\"fl-inline\">B\\sin\\phi</span>. Hence</p><span class=\"fl-display\">|\\mathbf A\\times\\mathbf B|=AB\\sin\\phi.</span><p>Parallel vectors give zero area. Perpendicular vectors enclose a rectangle of area <span class=\"fl-inline\">AB</span>.</p>",
  "other": {
   "A": "<p>This is the dot product. At a right angle it vanishes even though the parallelogram then has its largest area.</p>",
   "B": "<p>This is the area of a triangle formed by one diagonal and two edges. The full parallelogram contains two such triangles.</p>",
   "D": "<p>Only one side needs projection perpendicular to the base. A second sine would give the wrong height except in special directions.</p>"
  }
 },
 "MCQ-12": {
  "answer": "D",
  "page": 6,
  "why": "<p>Factor out the two positive magnitudes. In the given orientation <span class=\"fl-inline\">\\hat{\\mathbf x}\\times\\hat{\\mathbf y}=\\hat{\\mathbf z}</span>, giving <span class=\"fl-inline\">+6\\hat{\\mathbf z}</span> for the first order. Interchanging the inputs reverses the normal,</p><span class=\"fl-display\">\\mathbf B\\times\\mathbf A=-\\mathbf A\\times\\mathbf B.</span>",
  "other": {
   "A": "<p>Reversing the order reverses the right-hand orientation while leaving the area unchanged.</p>",
   "B": "<p>These signs would follow from taking <span class=\"fl-inline\">\\hat{\\mathbf x}\\times\\hat{\\mathbf y}=-\\hat{\\mathbf z}</span>, opposite to the stated handedness.</p>",
   "C": "<p>Perpendicular vectors have a zero dot product. Their cross product has the largest magnitude available for these lengths.</p>"
  }
 },
 "MCQ-13": {
  "answer": "A",
  "page": 6,
  "why": "<p>Decompose the momentum into a radial part and a transverse part. Only the latter contributes to the oriented moment about <span class=\"fl-inline\">O</span>,</p><span class=\"fl-display\">\\mathbf L_O=\\mathbf r\\times\\mathbf p,\\qquad |\\mathbf L_O|=r p_\\perp.</span><p>The direction is normal to the instantaneous plane of <span class=\"fl-inline\">\\mathbf r</span> and <span class=\"fl-inline\">\\mathbf p</span> when the cross product is nonzero.</p>",
  "other": {
   "B": "<p>Exchanging the inputs reverses the sense assigned to a given orbit. Positive <span class=\"fl-inline\">y</span> motion at positive <span class=\"fl-inline\">x</span> must give positive <span class=\"fl-inline\">L_z</span>.</p>",
   "C": "<p>This moment of force measures the rate at which angular momentum changes about a fixed inertial origin.</p>",
   "D": "<p>This points radially and is largest for radial motion. Purely radial motion has zero orbital angular momentum.</p>"
  }
 },
 "MCQ-14": {
  "answer": "C",
  "page": 6,
  "why": "<p>Differentiate both factors of the orbital angular momentum about the same origin,</p><span class=\"fl-display\">\\frac{d\\mathbf L}{dt}=\\mathbf v\\times\\mathbf p+\\mathbf r\\times\\dot{\\mathbf p}.</span><p>The first term vanishes for <span class=\"fl-inline\">\\mathbf p=m\\mathbf v</span>. The second is <span class=\"fl-inline\">\\mathbf r\\times\\mathbf F</span>, the net torque.</p>",
  "other": {
   "A": "<p>This reverses the moment arm and force. It gives the negative of the torque about the chosen origin.</p>",
   "B": "<p>Differentiating linear momentum gives the force. A lever arm is needed to compute its turning effect.</p>",
   "D": "<p>This is the term that vanishes when the moment arm is differentiated. The remaining term contains the applied force.</p>"
  }
 },
 "MCQ-15": {
  "answer": "B",
  "page": 6,
  "why": "<p>The cross term involves only velocity and momentum. For ordinary mechanical momentum the relation is instantaneous,</p><span class=\"fl-display\">\\mathbf v\\times\\mathbf p=m(\\mathbf v\\times\\mathbf v)=\\mathbf0.</span><p>The separate term <span class=\"fl-inline\">\\mathbf r\\times\\mathbf F</span> can remain nonzero, so the angular momentum can still change.</p>",
  "other": {
   "A": "<p>Perpendicular nonzero inputs would maximize the cross-product magnitude for the given lengths.</p>",
   "C": "<p>That would force the orbital angular momentum itself to vanish, contrary to the premise.</p>",
   "D": "<p>A particle moving in a circle has acceleration, but at each instant its momentum still points along its velocity.</p>"
  }
 },
 "MCQ-16": {
  "answer": "D",
  "page": 6,
  "why": "<p>Split the position into its radial and axial parts. The axial part is parallel to <span class=\"fl-inline\">\\boldsymbol\\omega</span> and drops out. The remaining cross product gives</p><span class=\"fl-display\">\\mathbf v=\\boldsymbol\\omega\\times\\mathbf r=3(2)\\hat{\\mathbf y}\\,\\mathrm{m/s}.</span><p>The distance from the axis is <span class=\"fl-inline\">2\\,\\mathrm m</span>, so the speed is <span class=\"fl-inline\">6\\,\\mathrm{m/s}</span>.</p>",
  "other": {
   "A": "<p>This corresponds to <span class=\"fl-inline\">\\mathbf r\\times\\boldsymbol\\omega</span>. Right-handed rotation about <span class=\"fl-inline\">+z</span> carries the positive <span class=\"fl-inline\">x</span> direction toward positive <span class=\"fl-inline\">y</span>.</p>",
   "B": "<p>This uses the full distance from the origin. The axial offset contributes nothing to the radius of the circular path.</p>",
   "C": "<p>This points outward. The velocity must be tangent to the circle and perpendicular to the radial displacement.</p>"
  }
 },
 "MCQ-17": {
  "answer": "A",
  "page": 7,
  "why": "<p>During <span class=\"fl-inline\">dt</span> the body turns through <span class=\"fl-inline\">d\\boldsymbol\\theta=\\boldsymbol\\omega\\,dt</span>. The work increment is the projection of torque along this small rotation times the angle, so</p><span class=\"fl-display\">P=\\frac{dW}{dt}=\\boldsymbol\\tau\\cdot\\boldsymbol\\omega=\\tau\\omega\\cos\\phi.</span><p>The units are newton meters per second, or watts.</p>",
  "other": {
   "B": "<p>This would give the greatest power for a perpendicular torque. Such a torque has zero projection along the rotation.</p>",
   "C": "<p>This is the maximum positive power. An opposing torque can remove energy at the same rate.</p>",
   "D": "<p>Taking the absolute value would hide the negative work of a braking torque when <span class=\"fl-inline\">\\phi&gt;\\pi/2</span>.</p>"
  }
 },
 "MCQ-18": {
  "answer": "C",
  "page": 7,
  "why": "<p>For nonzero angular momentum, differentiate the squared length using the torque law about a fixed inertial origin.</p><span class=\"fl-display\">\\frac{d}{dt}|\\mathbf L|^2=2\\mathbf L\\cdot\\boldsymbol\\tau.</span><p>A perpendicular torque makes this derivative zero. The tip of <span class=\"fl-inline\">\\mathbf L</span> still moves sideways at a rate set by the nonzero torque.</p>",
  "other": {
   "A": "<p>The vector derivative is the nonzero torque. Only the derivative of the length vanishes.</p>",
   "B": "<p>Increasing the magnitude without changing direction requires a torque along <span class=\"fl-inline\">\\mathbf L</span>.</p>",
   "D": "<p>Power involves <span class=\"fl-inline\">\\boldsymbol\\tau\\cdot\\boldsymbol\\omega</span>. For a general rigid body, <span class=\"fl-inline\">\\boldsymbol\\omega</span> need not be parallel to <span class=\"fl-inline\">\\mathbf L</span>.</p>"
  }
 },
 "MCQ-19": {
  "answer": "D",
  "page": 7,
  "why": "<p>In a short time <span class=\"fl-inline\">dt</span> the body turns by <span class=\"fl-inline\">d\\boldsymbol\\theta=\\boldsymbol\\Omega\\,dt</span>. A vector fixed to the body changes by <span class=\"fl-inline\">d\\boldsymbol\\theta\\times\\mathbf A</span> to first order. Dividing by <span class=\"fl-inline\">dt</span> gives</p><span class=\"fl-display\">\\left(\\frac{d\\mathbf A}{dt}\\right)_{\\rm lab}=\\boldsymbol\\Omega\\times\\mathbf A.</span><p>If only the direction were fixed in the body, a changing length would add another term.</p>",
  "other": {
   "A": "<p>Reversing the inputs reverses the motion. For <span class=\"fl-inline\">\\boldsymbol\\Omega</span> along <span class=\"fl-inline\">+z</span>, a vector along <span class=\"fl-inline\">+x</span> would incorrectly turn toward <span class=\"fl-inline\">-y</span>.</p>",
   "B": "<p>This changes the length of the vector along its own direction. A rigid rotation preserves that length.</p>",
   "C": "<p>The body-frame components stay fixed, but their basis vectors turn. Only a vector along the rotation axis has no rotational change for nonzero <span class=\"fl-inline\">\\boldsymbol\\Omega</span>.</p>"
  }
 },
 "MCQ-20": {
  "answer": "B",
  "page": 7,
  "why": "<p>Differentiate <span class=\"fl-inline\">\\dot{\\mathbf r}=\\boldsymbol\\omega\\times\\mathbf r</span> with constant <span class=\"fl-inline\">\\boldsymbol\\omega</span> and insert the velocity again. The vector triple product gives</p><span class=\"fl-display\">\\begin{aligned}\\mathbf a&amp;=\\boldsymbol\\omega\\times(\\boldsymbol\\omega\\times\\mathbf r)\\\\&amp;=\\boldsymbol\\omega(\\boldsymbol\\omega\\cdot\\mathbf r)-\\omega^2\\mathbf r\\\\&amp;=-\\omega^2\\mathbf r_\\perp.\\end{aligned}</span><p>The acceleration points toward the rotation axis and vanishes on the axis.</p>",
  "other": {
   "A": "<p>This has units of velocity and points along the tangent. Another time derivative is needed.</p>",
   "C": "<p>Only the component of <span class=\"fl-inline\">\\mathbf r</span> perpendicular to the axis traces a circle. The axial coordinate stays constant.</p>",
   "D": "<p>This has the correct magnitude but the outward sign. The inertial acceleration bends the trajectory inward.</p>"
  }
 },
 "MCQ-21": {
  "answer": "A",
  "page": 8,
  "why": "<p>Integrating <span class=\"fl-inline\">d\\mathbf L/dt=\\boldsymbol\\tau</span> over time yields angular impulse, a vector. For rotation about a fixed point, power is <span class=\"fl-inline\">\\boldsymbol\\tau\\cdot\\boldsymbol\\omega</span>. With <span class=\"fl-inline\">d\\boldsymbol\\theta=\\boldsymbol\\omega\\,dt</span> along the path, the two integrals are</p><span class=\"fl-display\">\\Delta\\mathbf L=\\int\\boldsymbol\\tau\\,dt,</span><span class=\"fl-display\">W=\\int\\boldsymbol\\tau\\cdot d\\boldsymbol\\theta.</span><p>The second expression is a scalar measured in joules. It can vanish even while the first integral is nonzero.</p>",
  "other": {
   "B": "<p>Torque times time has units of angular momentum. Torque dotted with angular displacement has units of energy.</p>",
   "C": "<p>The time integral is a vector, and even a conservative torque can do work along part of a path.</p>",
   "D": "<p>Perpendicular torque makes the work integral zero. Its time integral can still turn the angular momentum vector.</p>"
  }
 },
 "MCQ-22": {
  "answer": "C",
  "page": 8,
  "why": "<p>The opposite directions enclose angle <span class=\"fl-inline\">\\pi</span>, so the parallelogram has zero area. The algebra gives the same answer directly,</p><span class=\"fl-display\">\\mathbf A\\times(-3\\mathbf A)=-3(\\mathbf A\\times\\mathbf A)=\\mathbf0.</span><p>Parallel and antiparallel vectors both pass this test.</p>",
  "other": {
   "A": "<p>That scalar is the dot product. The cross product measures the oriented area of a pair of vectors.</p>",
   "B": "<p>A nonzero cross product would be perpendicular to each input. This proposed vector lies along the original line.</p>",
   "D": "<p>This would be the magnitude for perpendicular vectors. Collinear inputs do not specify a unique normal.</p>"
  }
 },
 "MCQ-23": {
  "answer": "D",
  "page": 8,
  "why": "<p>Choose the rider, chair and wheel together. Their total vertical angular momentum stays fixed. The wheel’s change and that of the rest of the system therefore obey</p><span class=\"fl-display\">\\Delta L_{{\\rm chair+rider},z}=-\\Delta L_{{\\rm wheel},z}=-L.</span><p>The chair’s moment of inertia sets the resulting angular speed, while the exchange sets the angular momentum.</p>",
  "other": {
   "A": "<p>Both subsystems would then gain angular momentum in the same direction. The total change would require an external angular impulse.</p>",
   "B": "<p>A hand torque is internal to the full system. It can still transfer angular momentum between the wheel and the rider.</p>",
   "C": "<p>The specified <span class=\"fl-inline\">L</span> is already the change of the wheel alone. Its full change must be balanced.</p>"
  }
 },
 "MCQ-24": {
  "answer": "A",
  "page": 8,
  "why": "<p>In uniform gravity the weight acts at the center of mass. Use the lever arm from the pivot and the right-handed relation <span class=\"fl-inline\">\\hat{\\mathbf x}\\times\\hat{\\mathbf z}=-\\hat{\\mathbf y}</span>,</p><span class=\"fl-display\">\\boldsymbol\\tau_g=d\\hat{\\mathbf x}\\times(-Mg\\hat{\\mathbf z})=Mgd\\,\\hat{\\mathbf y}.</span><p>The support can exert a force at the pivot without contributing a torque about that point.</p>",
  "other": {
   "B": "<p>This reverses the cross product. The downward force already contributes one minus sign, which cancels the sign from <span class=\"fl-inline\">\\hat{\\mathbf x}\\times\\hat{\\mathbf z}</span>.</p>",
   "C": "<p>Gravity points downward. Its torque must be perpendicular to both gravity and the lever arm.</p>",
   "D": "<p>A force acting at the pivot has zero moment there. It cannot cancel a separate gravitational moment by balancing the force alone.</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 9,
  "why": "<p>During a short interval <span class=\"fl-inline\">\\Delta t</span>, precession turns the angular momentum by the infinitesimal rotation <span class=\"fl-inline\">\\boldsymbol\\Omega\\Delta t</span>. Divide the resulting vector change by the interval to find</p><span class=\"fl-display\">\\boldsymbol\\tau=\\frac{d\\mathbf L}{dt}=\\boldsymbol\\Omega\\times\\mathbf L.</span><p>For example, precession about <span class=\"fl-inline\">+z</span> carries <span class=\"fl-inline\">\\mathbf L</span> along <span class=\"fl-inline\">+x</span> toward <span class=\"fl-inline\">+y</span>, which sets the cross-product order.</p>",
  "other": {
   "A": "<p>A torque along <span class=\"fl-inline\">\\mathbf L</span> would increase its magnitude. Precession changes the orientation.</p>",
   "B": "<p>A positive rotation about <span class=\"fl-inline\">z</span> takes an <span class=\"fl-inline\">x</span>-directed vector toward <span class=\"fl-inline\">+y</span>. This order would instead give <span class=\"fl-inline\">-y</span>.</p>",
   "C": "<p>The derivative of a rotating vector has zero projection on the fixed rotation axis. This candidate lies along that axis.</p>"
  }
 },
 "MCQ-26": {
  "answer": "C",
  "page": 9,
  "why": "<p>The weight has moment arm <span class=\"fl-inline\">d\\sin\\theta</span>. Meanwhile the tip of <span class=\"fl-inline\">\\mathbf L</span> circles the vertical at radius <span class=\"fl-inline\">L\\sin\\theta</span> in angular-momentum space. Match their rates,</p><span class=\"fl-display\">Mgd\\sin\\theta=\\Omega L\\sin\\theta.</span><p>For a nonvertical axle divide by <span class=\"fl-inline\">\\sin\\theta</span> and use <span class=\"fl-inline\">L\\simeq I_s\\omega_s</span>. This is the slow branch with angular momentum dominated by the spin.</p>",
  "other": {
   "A": "<p>This ratio has units of time. The requested rate is a torque divided by an angular momentum.</p>",
   "B": "<p>Only <span class=\"fl-inline\">L\\sin\\theta</span> moves around the vertical axis. The same sine occurs in the torque and cancels in the rate.</p>",
   "D": "<p>This accounts for the radius of the precession circle but uses the full distance <span class=\"fl-inline\">d</span> as the horizontal lever arm even at a tilt.</p>"
  }
 },
 "MCQ-27": {
  "answer": "B",
  "page": 9,
  "why": "<p>The two runs have the same gravitational torque. At fixed axle direction the dominant angular momentum reverses when spin reverses. Reversing the vertical precession vector as well gives</p><span class=\"fl-display\">(-\\boldsymbol\\Omega)\\times(-\\mathbf L)=\\boldsymbol\\Omega\\times\\mathbf L.</span><p>The magnitude is unchanged because both <span class=\"fl-inline\">I_s</span> and the spin speed stay fixed.</p>",
  "other": {
   "A": "<p>Keeping <span class=\"fl-inline\">\\boldsymbol\\Omega</span> fixed while reversing <span class=\"fl-inline\">\\mathbf L</span> would reverse <span class=\"fl-inline\">\\boldsymbol\\Omega\\times\\mathbf L</span>. Gravity has the same moment in both runs.</p>",
   "C": "<p>The vector difference between the two spins has magnitude <span class=\"fl-inline\">2L</span>, but each separate run has the same <span class=\"fl-inline\">L</span>.</p>",
   "D": "<p>The gravitational moment depends on the center of mass and the weight. Neither changes when the wheel is spun the other way.</p>"
  }
 },
 "MCQ-28": {
  "answer": "A",
  "page": 9,
  "why": "<p>The spin angular momentum <span class=\"fl-inline\">L=I_s\\omega_s</span> doubles to <span class=\"fl-inline\">24.0\\,\\mathrm{kg\\,m^2/s}</span>. The torque and tilt have the same values in both runs, so</p><span class=\"fl-display\">\\Omega_{\\rm new}=\\frac{Mgd}{2L_{\\rm old}}=\\frac{5.88}{24.0}\\,\\mathrm{rad/s}=0.245\\,\\mathrm{rad/s}.</span><p>The tip of a longer angular momentum vector takes more time to turn through the same angle.</p>",
  "other": {
   "B": "<p>This is the original rate. Doubling the spin angular momentum doubles the radius traversed by its tip at fixed tilt.</p>",
   "C": "<p>Precession at a fixed torque varies inversely with the angular momentum. This answer scales it directly with spin.</p>",
   "D": "<p>The spin energy quadruples. The angular momentum that enters the precession law only doubles.</p>"
  }
 },
 "MCQ-29": {
  "answer": "D",
  "page": 9,
  "why": "<p>Track the axle using its angle <span class=\"fl-inline\">\\theta</span> from the vertical and its azimuth <span class=\"fl-inline\">\\phi</span>. During ideal steady precession <span class=\"fl-inline\">\\theta</span> stays fixed while <span class=\"fl-inline\">\\phi</span> advances. A variation such as</p><span class=\"fl-display\">\\theta(t)=\\theta_0+\\epsilon\\cos(\\nu t)</span><p>adds a periodic change of tilt, called nutation. It can be much faster than the average precession.</p>",
  "other": {
   "A": "<p>Rotation of the wheel relative to the axle is spin. It can occur with no change in the direction of the axle.</p>",
   "B": "<p>A steady sweep at constant inclination is pure precession of the axis.</p>",
   "C": "<p>Spin decay changes how fast the rotor turns. It need not create any tilt oscillation.</p>"
  }
 },
 "MCQ-30": {
  "answer": "A",
  "page": 10,
  "why": "<p>Steady motion at fixed nonvertical tilt needs a transverse rate of change of angular momentum <span class=\"fl-inline\">\\boldsymbol\\Omega\\times\\mathbf L</span> that matches gravity’s torque. A release from zero precession cannot meet that steady condition immediately. The axis starts to change tilt, and the mismatch can persist as an oscillation.</p>",
  "other": {
   "B": "<p>The horizontal orientation gives the full gravitational lever arm. The torque magnitude is then <span class=\"fl-inline\">Mgd</span>.</p>",
   "C": "<p>At a horizontal orientation the required slow rate is nonzero for finite spin and a displaced center of mass. The specified initial rate is zero.</p>",
   "D": "<p>Nutation can exchange kinetic and potential energy without dissipating mechanical energy. Friction can damp it later.</p>"
  }
 },
 "MCQ-31": {
  "answer": "C",
  "page": 10,
  "why": "<p>For a simple resisting torque <span class=\"fl-inline\">-b\\dot\\theta</span> with <span class=\"fl-inline\">b&gt;0</span>, the power in the tilt coordinate is</p><span class=\"fl-display\">P_\\theta=-b\\dot\\theta^2\\le0.</span><p>The loss over a cycle can damp nutation. The energy appears as heating or other motion of the surroundings, so the combined energy balance still holds.</p>",
  "other": {
   "A": "<p>A fixed ideal point of support does no work, but friction can still act on moving parts or transfer energy to the air.</p>",
   "B": "<p>Damping of the tilt gives no such conversion rule. Drag can also reduce the wheel’s spin.</p>",
   "D": "<p>A condition on the vertical component of angular momentum cannot account for the energy balance. Dissipated energy remains in the larger system.</p>"
  }
 },
 "MCQ-32": {
  "answer": "D",
  "page": 10,
  "why": "<p>The pivot force acts at the point used to compute torque, so its lever arm there is zero. The center of mass still travels around a circle of radius <span class=\"fl-inline\">\\rho</span>. Its inward acceleration requires a horizontal force</p><span class=\"fl-display\">F_{\\rm horiz}=M\\Omega^2\\rho.</span><p>Gravity is vertical, so the pivot provides that horizontal component as well as supporting the weight.</p>",
  "other": {
   "A": "<p>This balances vertical acceleration but leaves no force to turn the horizontal velocity.</p>",
   "B": "<p>The horizontal part is correct. Without the vertical part, gravity would accelerate the center of mass downward.</p>",
   "C": "<p>The acceleration of a point traveling on a circle points toward its center in the inertial frame.</p>"
  }
 },
 "MCQ-33": {
  "answer": "B",
  "page": 10,
  "why": "<p>A torque perpendicular to <span class=\"fl-inline\">\\mathbf L</span> redirects it. Energy transfer instead depends on the projection along <span class=\"fl-inline\">\\boldsymbol\\omega</span>.</p><span class=\"fl-display\">\\dot K=\\boldsymbol\\tau\\cdot\\boldsymbol\\omega.</span><p>For a rotor about a fixed point with <span class=\"fl-inline\">\\mathbf L\\parallel\\boldsymbol\\omega</span>, a transverse torque has zero instantaneous power. For an asymmetric rotor the two vectors can differ in direction, so perpendicularity to <span class=\"fl-inline\">\\mathbf L</span> alone does not guarantee zero power.</p>",
  "other": {
   "A": "<p>If the two vectors <span class=\"fl-inline\">\\mathbf L</span> and <span class=\"fl-inline\">\\boldsymbol\\omega</span> are aligned, the given torque is perpendicular to both. Its power is then zero.</p>",
   "C": "<p>A nonzero torque is a nonzero vector derivative. Orthogonality only protects the instantaneous length of <span class=\"fl-inline\">\\mathbf L</span>.</p>",
   "D": "<p>When <span class=\"fl-inline\">\\boldsymbol\\omega</span> has a component perpendicular to <span class=\"fl-inline\">\\mathbf L</span>, a torque along that component can transfer energy.</p>"
  }
 },
 "MCQ-34": {
  "answer": "C",
  "page": 11,
  "why": "<p>The estimate treats the angular momentum as nearly axial and the tilt as nearly fixed. Compare the spin contribution <span class=\"fl-inline\">I_s\\omega_s</span> with a transverse contribution of order <span class=\"fl-inline\">I_\\perp\\Omega</span>. For comparable moments and rates, dropping the second term is unjustified. Large nutation also introduces a changing tilt into the torque balance.</p>",
  "other": {
   "A": "<p>A stable tilt is the steady-motion assumption used to obtain the estimate.</p>",
   "B": "<p>Widely separated rates support slow precession when the inertia scales are comparable. This observation alone does not contradict it.</p>",
   "D": "<p>Constant tilt during precession predicts exactly this circular motion. The support supplies the horizontal force.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 11,
  "why": "<p>Cross both sides on the left by <span class=\"fl-inline\">\\mathbf L</span>. The triple-product identity projects out the component of <span class=\"fl-inline\">\\boldsymbol\\Omega</span> perpendicular to <span class=\"fl-inline\">\\mathbf L</span>,</p><span class=\"fl-display\">\\begin{aligned}\\mathbf L\\times\\boldsymbol\\tau&amp;=L^2\\boldsymbol\\Omega-\\mathbf L(\\mathbf L\\cdot\\boldsymbol\\Omega)\\\\&amp;=L^2\\boldsymbol\\Omega_\\perp.\\end{aligned}</span><p>Thus <span class=\"fl-inline\">\\boldsymbol\\Omega_\\perp=(\\mathbf L\\times\\boldsymbol\\tau)/L^2</span> reverses with <span class=\"fl-inline\">\\mathbf L</span>. Specifying a precession axis supplies additional information.</p>",
  "other": {
   "B": "<p>The equation gives no information about a component along <span class=\"fl-inline\">\\mathbf L</span>, because crossing that component with <span class=\"fl-inline\">\\mathbf L</span> gives zero.</p>",
   "C": "<p>If the perpendicular component stayed fixed, reversing <span class=\"fl-inline\">\\mathbf L</span> would reverse the torque, contrary to the imposed condition.</p>",
   "D": "<p>The tip of <span class=\"fl-inline\">\\mathbf L</span> traces the same instantaneous motion for any added rotation about <span class=\"fl-inline\">\\mathbf L</span> itself. The parallel component is free.</p>"
  }
 },
 "MCQ-36": {
  "answer": "D",
  "page": 11,
  "why": "<p>A spin angular momentum contributes to the torque needed to redirect a rotating assembly. Canceling a net spin term leaves the translational and tilt equations, the steering constraints and the contact forces to be solved. Whether a small disturbance grows or decays depends on that coupled motion.</p>",
  "other": {
   "A": "<p>Steering can move the contact points relative to the center of mass. Spin cancellation does not eliminate that mechanism.</p>",
   "B": "<p>Removing a net spin contribution gives no guarantee that a small lean will decay. The remaining dynamics can still amplify disturbances.</p>",
   "C": "<p>The location and direction of the ground forces depend on how the steering assembly moves, regardless of net rotor angular momentum.</p>"
  }
 },
 "MCQ-37": {
  "answer": "A",
  "page": 11,
  "why": "<p>The velocities of the mass elements are linear in <span class=\"fl-inline\">\\boldsymbol\\omega</span>. Taking their moments and summing keeps that linear dependence,</p><span class=\"fl-display\">L_i=\\sum_j I_{ij}\\omega_j.</span><p>In a principal frame the matrix is diagonal, but the three diagonal moments of an asymmetric body are different. This is why a tensor is needed.</p>",
  "other": {
   "B": "<p>Unequal principal moments scale the components differently. A common scalar works for an isotropic tensor.</p>",
   "C": "<p>The moment about that axis determines the projection of <span class=\"fl-inline\">\\mathbf L</span> along it. A transverse component can remain.</p>",
   "D": "<p>For a spinning body with positive kinetic energy, <span class=\"fl-inline\">\\boldsymbol\\omega\\cdot\\mathbf L=2K&gt;0</span>. The two vectors cannot be perpendicular.</p>"
  }
 },
 "MCQ-38": {
  "answer": "B",
  "page": 12,
  "why": "<p>The inertia matrix is real and symmetric, so it has an orthonormal eigenbasis. Along any eigenvector <span class=\"fl-inline\">\\mathbf e_j</span> it obeys</p><span class=\"fl-display\">\\mathsf I\\mathbf e_j=I_j\\mathbf e_j.</span><p>Its matrix in that basis has diagonal entries <span class=\"fl-inline\">I_j</span>. Repeated eigenvalues allow several equally valid choices of principal directions.</p>",
  "other": {
   "A": "<p>Orthogonality alone leaves the products of inertia unrestricted. A general rotation of the axes can reintroduce off-diagonal entries.</p>",
   "C": "<p>The tensor is tied to the mass distribution. Its distinct principal axes generally rotate with the body.</p>",
   "D": "<p>Each principal moment contributes <span class=\"fl-inline\">I_i\\omega^2/2</span>. A positive moment gives positive energy.</p>"
  }
 },
 "MCQ-39": {
  "answer": "C",
  "page": 12,
  "why": "<p>Multiply the angular velocity by the diagonal inertia matrix, one component at a time,</p><span class=\"fl-display\">\\mathbf L=(2\\cdot1,3\\cdot2,5\\cdot0)\\,\\mathrm{kg\\,m^2/s}.</span><p>The nonzero ratios <span class=\"fl-inline\">L_1/\\omega_1</span> and <span class=\"fl-inline\">L_2/\\omega_2</span> differ. The output therefore points in a different direction from <span class=\"fl-inline\">\\boldsymbol\\omega</span>.</p>",
  "other": {
   "A": "<p>This uses the first moment for both components. The second component must use the second principal moment.</p>",
   "B": "<p>The second entry is correct. The first component has its own moment of <span class=\"fl-inline\">2\\,\\mathrm{kg\\,m^2}</span>.</p>",
   "D": "<p>This exchanges the first two outputs. A diagonal tensor scales each component without swapping its axis.</p>"
  }
 },
 "MCQ-40": {
  "answer": "D",
  "page": 12,
  "why": "<p>For a nonzero spin about a principal axis of positive moment <span class=\"fl-inline\">I_j</span>, the inertia tensor simply multiplies that direction by its eigenvalue.</p><span class=\"fl-display\">\\mathbf L=\\mathsf I\\boldsymbol\\omega=I_j\\boldsymbol\\omega.</span><p>Combining components with unequal principal moments generally changes the direction. In a degenerate eigenspace every direction in the subspace is itself principal.</p>",
  "other": {
   "A": "<p>A torque-free body can have components along several principal axes. Its inertial angular momentum stays fixed while its angular velocity can move.</p>",
   "B": "<p>Positive energy requires an acute angle or alignment. A positive dot product alone does not imply parallel vectors.</p>",
   "C": "<p>Multiplying two equal components by unequal moments makes the corresponding angular momentum components unequal.</p>"
  }
 },
 "MCQ-41": {
  "answer": "A",
  "page": 12,
  "why": "<p>In principal axes, sum the three contributions to the quadratic energy. With <span class=\"fl-inline\">L_i=I_i\\omega_i</span> the result can be expressed in any orthonormal frame,</p><span class=\"fl-display\">K=\\tfrac12\\sum_i I_i\\omega_i^2=\\tfrac12\\boldsymbol\\omega\\cdot\\mathbf L.</span><p>For <span class=\"fl-inline\">(I_1,I_2,I_3)=(2,3,5)</span> and <span class=\"fl-inline\">\\boldsymbol\\omega=(1,2,0)</span> in SI units this is <span class=\"fl-inline\">(2+12)/2=7\\,\\mathrm J</span>.</p>",
  "other": {
   "B": "<p>The product of magnitudes misses the cosine of the angle. A nonprincipal spin can make that angle nonzero.</p>",
   "C": "<p>This would give zero for a pure principal-axis spin. Such a rotation has positive energy for a positive moment.</p>",
   "D": "<p>The kinetic energy of each mass element contains a factor of one half. This expression gives twice the energy.</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 12,
  "why": "<p>Zero torque sets the inertial derivative of angular momentum to zero. Express that derivative in axes turning with the body,</p><span class=\"fl-display\">\\mathbf0=\\left(\\frac{d\\mathbf L}{dt}\\right)_{\\rm body}+\\boldsymbol\\omega\\times\\mathbf L.</span><p>When the cross product is nonzero, the body components of <span class=\"fl-inline\">\\mathbf L</span> change. The fixed principal moments then imply corresponding changes of the body components of <span class=\"fl-inline\">\\boldsymbol\\omega</span>.</p>",
  "other": {
   "A": "<p>For a spin with several nonzero components the Euler equations include products of those components and differences of the moments.</p>",
   "B": "<p>The axes themselves turn. A fixed vector in space can have changing projections onto those axes.</p>",
   "D": "<p>Free rigid motion conserves energy. Relaxation toward the lowest energy at fixed angular momentum would need a dissipation mechanism.</p>"
  }
 },
 "MCQ-43": {
  "answer": "B",
  "page": 13,
  "why": "<p>Pure rotation about a principal moment <span class=\"fl-inline\">I</span> has <span class=\"fl-inline\">K=L^2/(2I)</span>. The intermediate axis is a saddle of energy at fixed <span class=\"fl-inline\">L</span>. To test it directly, write <span class=\"fl-inline\">\\omega_2\\simeq\\Omega</span> and linearize the first and third torque-free Euler equations. They combine to give</p><span class=\"fl-display\">\\ddot\\omega_1=\\frac{(C-B)(B-A)}{AC}\\Omega^2\\omega_1.</span><p>The coefficient is positive, so a generic small error contains a growing exponential. A perfectly unperturbed spin about <span class=\"fl-inline\">B</span> is still an exact solution.</p>",
  "other": {
   "A": "<p>At fixed angular momentum magnitude this gives a strict minimum of the kinetic energy. Small perturbations stay near the minimum.</p>",
   "C": "<p>This gives a strict energy maximum at fixed angular momentum magnitude. Conservation of both quantities also confines small perturbations near a maximum.</p>",
   "D": "<p>Unequal moments allow one unstable direction, but the two extreme principal axes remain stable in ideal free motion.</p>"
  }
 },
 "MCQ-44": {
  "answer": "D",
  "page": 13,
  "why": "<p>In a rigid body the inertia matrix is fixed in body coordinates. If <span class=\"fl-inline\">\\boldsymbol\\omega</span> also has constant body components, the body derivative of <span class=\"fl-inline\">\\mathbf L=\\mathsf I\\boldsymbol\\omega</span> is zero. The inertial derivative still contains the rotation of the axes,</p><span class=\"fl-display\">\\boldsymbol\\tau=\\left(\\frac{d\\mathbf L}{dt}\\right)_{\\rm body}+\\boldsymbol\\omega\\times\\mathbf L=\\boldsymbol\\omega\\times\\mathbf L.</span><p>This is nonzero for a nonprincipal spin and perpendicular to the angular velocity.</p>",
  "other": {
   "A": "<p>The components of <span class=\"fl-inline\">\\mathbf L</span> are also fixed in the body. The rotating basis carries that vector around in inertial space.</p>",
   "B": "<p>This is the opposite of the torque required on the body. The transport term begins with the angular velocity of the axes.</p>",
   "C": "<p>The specified motion keeps <span class=\"fl-inline\">\\tfrac12\\boldsymbol\\omega\\cdot\\mathbf L</span> constant. The required turning torque has zero instantaneous power.</p>"
  }
 },
 "MCQ-45": {
  "answer": "A",
  "page": 13,
  "why": "<p>The vector identity <span class=\"fl-inline\">\\mathbf r\\times(\\boldsymbol\\omega\\times\\mathbf r)=r^2\\boldsymbol\\omega-\\mathbf r(\\mathbf r\\cdot\\boldsymbol\\omega)</span> gives the angular momentum per unit mass. In the <span class=\"fl-inline\">x</span> component the term multiplying <span class=\"fl-inline\">\\omega_y</span> is <span class=\"fl-inline\">-xy</span>. Integration gives</p><span class=\"fl-display\">I_{xy}=I_{yx}=-\\int xy\\,dm.</span><p>Equal mass at reflected points <span class=\"fl-inline\">(x,y,z)</span> and <span class=\"fl-inline\">(-x,y,z)</span> cancels this product.</p>",
  "other": {
   "B": "<p>Some conventions call this the product of inertia. In the stated matrix relation it enters with a minus sign.</p>",
   "C": "<p>This is the diagonal moment about the <span class=\"fl-inline\">z</span> axis. It measures the squared distance to that axis.</p>",
   "D": "<p>This couples the <span class=\"fl-inline\">z</span> component of angular velocity to <span class=\"fl-inline\">L_x</span>. The requested entry multiplies <span class=\"fl-inline\">\\omega_y</span>.</p>"
  }
 },
 "MCQ-46": {
  "answer": "B",
  "page": 13,
  "why": "<p>Reflection symmetry kills all mixed coordinate integrals. Rotations interchanging the axes give equal diagonal entries. The central tensor therefore has the form</p><span class=\"fl-display\">\\mathsf I=I_0\\mathsf 1,\\qquad\\mathbf L=I_0\\boldsymbol\\omega.</span><p>Any direction is an eigenvector. A spherical outer shape with a lopsided internal mass distribution would not suffice.</p>",
  "other": {
   "A": "<p>Rotating the chosen set leaves the mass distribution unchanged. No orientation is preferred.</p>",
   "C": "<p>A scalar multiple of the identity sends each nonzero vector into its own direction for positive moment.</p>",
   "D": "<p>Squared distances to a diameter add for opposite points. Signed displacements cancel in a first moment, not in the diagonal inertia.</p>"
  }
 },
 "MCQ-47": {
  "answer": "C",
  "page": 14,
  "why": "<p>Write <span class=\"fl-inline\">\\mathbf r_i=\\mathbf R+\\boldsymbol\\rho_i</span> and <span class=\"fl-inline\">\\mathbf v_i=\\mathbf V+\\dot{\\boldsymbol\\rho}_i</span>. The center-of-mass definition makes both <span class=\"fl-inline\">\\sum m_i\\boldsymbol\\rho_i</span> and <span class=\"fl-inline\">\\sum m_i\\dot{\\boldsymbol\\rho}_i</span> vanish. The two mixed terms cancel, leaving</p><span class=\"fl-display\">\\mathbf L_O=\\mathbf R\\times M\\mathbf V+\\sum_i\\boldsymbol\\rho_i\\times m_i\\dot{\\boldsymbol\\rho}_i.</span><p>The sum is the spin angular momentum about the center.</p>",
  "other": {
   "A": "<p>This is the angular momentum of a point mass following the center. It omits the rotation about that center.</p>",
   "B": "<p>A nonspinning translating body can still have angular momentum about a point off its path.</p>",
   "D": "<p>The orbital term has its factors reversed. The lever arm must precede the momentum.</p>"
  }
 },
 "MCQ-48": {
  "answer": "A",
  "page": 14,
  "why": "<p>Apply two positive quarter turns about fixed axes to a vector initially along <span class=\"fl-inline\">+z</span>. Turning about <span class=\"fl-inline\">x</span> first takes it to <span class=\"fl-inline\">-y</span>, where a turn about <span class=\"fl-inline\">y</span> leaves it. Turning about <span class=\"fl-inline\">y</span> first gives <span class=\"fl-inline\">+x</span>, which the <span class=\"fl-inline\">x</span> turn leaves unchanged. The final directions differ. For infinitesimal turns the first order-sensitive term is proportional to the product of the two small angles, so it drops out at first order.</p>",
  "other": {
   "B": "<p>Once the <span class=\"fl-inline\">x</span> turn has carried the vector to <span class=\"fl-inline\">-y</span>, a turn about <span class=\"fl-inline\">y</span> cannot move it to <span class=\"fl-inline\">+x</span>.</p>",
   "C": "<p>Both signs use negative quarter turns. The right-hand rule sends <span class=\"fl-inline\">+z</span> toward <span class=\"fl-inline\">-y</span> about <span class=\"fl-inline\">+x</span>.</p>",
   "D": "<p>Two quarter turns add to a half turn when performed about the same fixed axis. The axes here differ.</p>"
  }
 },
 "MCQ-49": {
  "answer": "D",
  "page": 14,
  "why": "<p>Fit the tilt with a constant plus an oscillatory term. At fixed vertical angular momentum, a variation in tilt can also vary the azimuthal rate. Compare the frequencies and phase of the two records over many cycles. A repeatable shared oscillation supports the nutation model, while calibration checks can rule out a common measurement artifact.</p>",
  "other": {
   "A": "<p>Changing a constant shifts the average but cannot reproduce the repeated departures tied to the tilt.</p>",
   "B": "<p>A secular loss of spin can change the mean precession rate. It cannot explain the observed alternating tilt in this model.</p>",
   "C": "<p>A fixed calibration offset changes the reported mean angle. The periodic change about that mean remains.</p>"
  }
 },
 "MCQ-50": {
  "answer": "B",
  "page": 14,
  "why": "<p>Compute the tensor about the same point used for torque. Then</p><span class=\"fl-display\">\\mathbf L=\\mathsf I\\boldsymbol\\omega,\\qquad K=\\tfrac12\\boldsymbol\\omega\\cdot\\mathbf L.</span><p>Apply <span class=\"fl-inline\">\\boldsymbol\\tau=(d\\mathbf L/dt)_{\\rm inertial}</span>. In rotating body axes the derivative includes <span class=\"fl-inline\">\\boldsymbol\\omega\\times\\mathbf L</span>, the term responsible for coupling the rotation equations.</p>",
  "other": {
   "A": "<p>In principal body axes this omits the term <span class=\"fl-inline\">\\boldsymbol\\omega\\times\\mathbf L</span>. The components generally couple even at zero torque.</p>",
   "C": "<p>A general spin with components along unequal principal moments is misaligned with its angular momentum.</p>",
   "D": "<p>Their product has units of power. Even the power also depends on the angle between those vectors.</p>"
  }
 },
 "FRQ-01": {
  "page": 21,
  "why": "<p><b>(a)</b> Start with <span class=\"fl-inline\">\\tau_x=yF_z-zF_y</span>. Cycle <span class=\"fl-inline\">x\\to y\\to z\\to x</span> in both products to obtain the other components with the same sign convention.</p><span class=\"fl-display\">\\tau_x=(-1)(-2)-3(5)=-13\\,\\mathrm{N\\,m}</span><span class=\"fl-display\">\\tau_y=3(4)-2(-2)=16\\,\\mathrm{N\\,m},\\quad  \\tau_z=2(5)-(-1)(4)=14\\,\\mathrm{N\\,m}</span><p><b>(b)</b> Expand the cross product as a sum of the three oriented minors. In units of <span class=\"fl-inline\">\\mathrm{N\\,m}</span> they give</p><span class=\"fl-display\">\\mathbf r\\times\\mathbf F=\\begin{pmatrix}2-15\\\\-(-4-12)\\\\10+4\\end{pmatrix}\\,\\mathrm{N\\,m}</span><span class=\"fl-display\">=(-13,16,14)\\,\\mathrm{N\\,m}.</span><p>As a check, <span class=\"fl-inline\">2(-13)-16+3(14)=0</span>, so the torque is perpendicular to the lever arm.</p><p><b>(c)</b> Turning the coordinate axes by <span class=\"fl-inline\">+90^\\circ</span> about <span class=\"fl-inline\">z</span> gives <span class=\"fl-inline\">\\hat{\\mathbf x}'=\\hat{\\mathbf y}</span> and <span class=\"fl-inline\">\\hat{\\mathbf y}'=-\\hat{\\mathbf x}</span>. Project onto those directions and keep the original vertical component.</p><span class=\"fl-display\">\\boldsymbol\\tau'=(16,13,14)\\,\\mathrm{N\\,m}</span><p><b>(d)</b> The rotation interchanges two component magnitudes and changes one sign. Squaring removes the sign and the order of addition is immaterial.</p><span class=\"fl-display\">|\\boldsymbol\\tau|^2=169+256+196=621\\,\\mathrm{N^2\\,m^2}</span><p>Both coordinate systems therefore give <span class=\"fl-inline\">\\sqrt{621}\\,\\mathrm{N\\,m}\\simeq24.9\\,\\mathrm{N\\,m}</span>. The same physical torque has different components in the two frames.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>cyclic formulas; substitutions; all components</td></tr><tr><th>(b)</th><td>cross-product setup; expansion; vector/units</td></tr><tr><th>(c)</th><td>transformation rule; two transverse values; unchanged <i>z</i></td></tr><tr><th>(d)</th><td>both norms; equality; vector interpretation</td></tr></table></div><p><b>Acceptable alternatives:</b> Rotation-matrix multiplication is equivalent. <b>Common errors:</b> Reversing <i>τ<sub>y</sub></i>; treating a coordinate rotation as physical torque change.</p>"
 },
 "FRQ-02": {
  "page": 22,
  "why": "<p><b>(a)</b> The force points along <span class=\"fl-inline\">+y</span>. A positive <span class=\"fl-inline\">z</span> offset gives a negative <span class=\"fl-inline\">x</span> torque, while a positive <span class=\"fl-inline\">x</span> offset gives a positive <span class=\"fl-inline\">z</span> torque.</p><span class=\"fl-display\">\\boldsymbol\\tau=(1,0,2)\\times(0,6,0)=(-12,0,6)\\,\\mathrm{N\\,m}</span><p><b>(b)</b> Relative to the new origin, <b><i>r</i></b><i>'=(0,0,2)</i>, so</p><span class=\"fl-display\">\\boldsymbol\\tau'=(-12,0,0)\\,\\mathrm{N\\,m}</span><p><b>(c)</b> From the new origin the lever arm is <span class=\"fl-inline\">\\mathbf r-\\mathbf a</span>. Distribute the cross product and subtract the moment of the force about the displacement vector.</p><span class=\"fl-display\">\\mathbf a\\times \\mathbf F=(1,0,0)\\times(0,6,0)=(0,0,6)\\,\\mathrm{N\\,m}</span><p>and <b><i>τ</i></b><i>-</i><b><i>a</i></b><i>×</i><b><i>F</i></b><i>=(-12,0,0)</i>.</p><p><b>(d)</b> Adding <i>-</i><b><i>F</i></b> at the old origin makes net force zero. Its old-origin torque is zero, so couple torque is <i>(-12,0,6) N m</i>. Under any shift, the correction <i>-</i><b><i>a</i></b><i>×</i><b><i>F</i></b><i><sub>net</sub></i> vanishes.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>cross product; components; units</td></tr><tr><th>(b)</th><td>relative position; direct product; result</td></tr><tr><th>(c)</th><td>shift cross product; subtraction; agreement</td></tr><tr><th>(d)</th><td>zero net force; couple torque; origin independence</td></tr></table></div><p><b>Acceptable alternatives:</b> Component formulas earn full credit. <b>Common errors:</b> Shifting force rather than origin coordinates; assuming every torque is origin-independent.</p>"
 },
 "FRQ-03": {
  "page": 23,
  "why": "<p><b>(a)</b> Sum corresponding components of the two applied forces. Their different application points affect torque but do not enter this sum.</p><span class=\"fl-display\">\\mathbf F_\\mathrm{app}=(10,0,-8)\\,\\mathrm{N}</span><p><b>(b)</b> Keep each force paired with its own lever arm. The first tends to turn the body about <span class=\"fl-inline\">-z</span>, the second about <span class=\"fl-inline\">+y</span>.</p><span class=\"fl-display\">\\mathbf r_1\\times \\mathbf F_1=(0,0,-20)\\,\\mathrm{N\\,m}</span><span class=\"fl-display\">\\mathbf r_2\\times \\mathbf F_2=(0,8,0)\\,\\mathrm{N\\,m}</span><p>so <b><i>τ</i></b><i><sub>app</sub>=(0,8,-20) N m</i>.</p><p><b>(c)</b> Static equilibrium requires reaction force</p><span class=\"fl-display\">\\mathbf R=(-10,0,8)\\,\\mathrm{N}</span><p>and support couple</p><span class=\"fl-display\">\\mathbf C=(0,-8,20)\\,\\mathrm{N\\,m}</span><p><b>(d)</b> An ideal ball-and-socket joint can supply force components but no reaction couple. Its force acts at the origin and has zero torque there, so it cannot cancel the nonzero applied torque.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>vector sum; components; units</td></tr><tr><th>(b)</th><td>both moments; sum; units</td></tr><tr><th>(c)</th><td>reaction force; reaction couple; equilibrium signs</td></tr><tr><th>(d)</th><td>support model; zero origin moment; conclusion</td></tr></table></div><p><b>Acceptable alternatives:</b> A fixed clamp model may include the stated couple. <b>Common errors:</b> Cancelling torque with a force applied at the origin; omitting one spatial component.</p>"
 },
 "FRQ-04": {
  "page": 24,
  "why": "<p><b>(a)</b> Form the <span class=\"fl-inline\">x</span> component as <span class=\"fl-inline\">(-1)(-2)-3(4)</span>. Apply the same cyclic order to the <span class=\"fl-inline\">zx</span> and <span class=\"fl-inline\">xy</span> products.</p><span class=\"fl-display\">\\mathbf A\\times \\mathbf B=(-10,7,9)</span><p><b>(b)</b> A vector normal to the plane must have zero projection on either input. Test this by evaluating both dot products.</p><span class=\"fl-display\">(-10,7,9)\\cdot (2,-1,3)=0</span><span class=\"fl-display\">(-10,7,9)\\cdot (1,4,-2)=0</span><p><b>(c)</b> Square the three signed components of the cross product and take the square root of their sum. The resulting length is the area of the parallelogram spanned by the two vectors.</p><span class=\"fl-display\">\\sqrt{100+49+81}=\\sqrt{230}</span><p>For a second calculation, the lengths are <span class=\"fl-inline\">|\\mathbf A|=\\sqrt{14}</span> and <span class=\"fl-inline\">|\\mathbf B|=\\sqrt{21}</span>, while <span class=\"fl-inline\">\\mathbf A\\cdot\\mathbf B=-8</span>. Use <span class=\"fl-inline\">\\cos\\phi=-8/\\sqrt{294}</span> and take the nonnegative sine for the angle between the vectors.</p><span class=\"fl-display\">\\sin\\phi=\\sqrt{1-\\frac{64}{294}}</span><p>The area formula then gives <span class=\"fl-inline\">|\\mathbf A||\\mathbf B|\\sin\\phi=\\sqrt{294-64}=\\sqrt{230}</span>, in agreement with the component calculation.</p><p><b>(d)</b> Interchanging the inputs reverses the order of subtraction in every component and keeps the area unchanged.</p><span class=\"fl-display\">\\mathbf B\\times \\mathbf A=(10,-7,-9)</span><p>Swapping oriented input order reverses the right-hand normal while preserving parallelogram area.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>determinant/components; arithmetic; vector</td></tr><tr><th>(b)</th><td>first dot product; second; perpendicular conclusion</td></tr><tr><th>(c)</th><td>magnitude; angle data; equality</td></tr><tr><th>(d)</th><td>reversed vector; anticommutativity; geometry</td></tr></table></div><p><b>Acceptable alternatives:</b> A numerical angle is acceptable. <b>Common errors:</b> Reversing only one component; using cosine for cross magnitude.</p>"
 },
 "FRQ-05": {
  "page": 25,
  "why": "<p><b>(a)</b> Momentum is <b><i>p</i></b><i>=(6,-2,8) kg m s<sup>−1</sup></i>, and</p><span class=\"fl-display\">\\mathbf L=\\mathbf r\\times\\mathbf p=(14,-14,-14)\\ \\mathrm{kg\\,m^2\\,s^{-1}}</span><p><b>(b)</b> Use the instantaneous position as the lever arm and the applied force as the second factor. The origin is fixed in an inertial frame.</p><span class=\"fl-display\">\\boldsymbol\\tau=\\mathbf r\\times \\mathbf F=(-6,-2,-10)\\,\\mathrm{N\\,m}=\\frac{d\\mathbf L}{dt}</span><p><b>(c)</b> Differentiate both factors in <span class=\"fl-inline\">\\mathbf L=\\mathbf r\\times\\mathbf p</span>, keeping their order because reversing the factors changes the sign.</p><span class=\"fl-display\">\\frac d{dt}(\\mathbf r\\times \\mathbf p)=\\mathbf v\\times \\mathbf p+\\mathbf r\\times\\dot{\\mathbf p}</span><p>Since <b><i>p</i></b><i>=m</i><b><i>v</i></b>, the first cross product is zero; <span class=\"fl-inline\">\\dot{\\mathbf p}=\\mathbf F</span>.</p><p><b>(d)</b> New relative position is <i>(0,2,-1)</i>, so</p><span class=\"fl-display\">\\mathbf L'=(14,-6,-12)\\,\\mathrm{kg\\,m^2/s}</span><p>It also equals <b><i>L</i></b><i>-</i><b><i>a</i></b><i>×</i><b><i>p</i></b>.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>momentum; cross product; <b><i>L</i></b>/units</td></tr><tr><th>(b)</th><td>torque product; components; derivative statement</td></tr><tr><th>(c)</th><td>product rule; parallel cancellation; Newton law</td></tr><tr><th>(d)</th><td>shifted position; new product; shift check</td></tr></table></div><p><b>Acceptable alternatives:</b> Direct shift theorem is sufficient in part (d). <b>Common errors:</b> Treating angular momentum as origin-independent; confusing torque with power.</p>"
 },
 "FRQ-06": {
  "page": 26,
  "why": "<p><b>(a)</b> With the reference point fixed, the point's velocity is perpendicular to the rotation axis and to its radius vector. The <span class=\"fl-inline\">z</span> offset does not contribute.</p><span class=\"fl-display\">\\mathbf v=\\boldsymbol\\omega\\times \\mathbf r=(-1.60,1.20,0)\\,\\mathrm{m/s}</span><p><b>(b)</b> Differentiate the angular velocity factor first. The result points along the tangent because the angular acceleration here is parallel to the rotation axis.</p><span class=\"fl-display\">\\mathbf a_t=\\dot{\\boldsymbol\\omega}\\times \\mathbf r=(-0.80,0.60,0)\\,\\mathrm{m/s^2}</span><p><b>(c)</b> The radius vector itself rotates. Differentiating that factor gives <span class=\"fl-inline\">\\boldsymbol\\omega\\times\\mathbf v</span>, which points toward the axis. Add it to the tangential acceleration component by component.</p><span class=\"fl-display\">\\mathbf a_r=\\boldsymbol\\omega\\times(\\boldsymbol\\omega\\times \\mathbf r)=(-4.80,-6.40,0)\\,\\mathrm{m/s^2}</span><span class=\"fl-display\">\\mathbf a=(-5.60,-5.80,0)\\,\\mathrm{m/s^2},\\quad  |\\mathbf a|\\approx8.06\\,\\mathrm{m/s^2}</span><p><b>(d)</b> Velocity and tangential acceleration are perpendicular to the radial projection in the <i>xy</i>-plane; inward acceleration points toward the <i>z</i>-axis. Coordinate <i>z</i> is parallel to the axis, so it contributes no perpendicular radius or speed.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>formula; cross product; vector/units</td></tr><tr><th>(b)</th><td>angular-acceleration product; result; direction</td></tr><tr><th>(c)</th><td>nested product; total vector; magnitude</td></tr><tr><th>(d)</th><td>tangent direction; inward direction; <i>z</i>-axis explanation</td></tr></table></div><p><b>Acceptable alternatives:</b> Cylindrical components are equivalent. <b>Common errors:</b> Reversing cross-product order; making inward acceleration outward.</p>"
 },
 "FRQ-07": {
  "page": 27,
  "why": "<p><b>(a)</b> Only the torque component along the angular velocity supplies rotational power. Take the dot product in the same coordinate basis.</p><span class=\"fl-display\">P=\\boldsymbol\\tau\\cdot \\boldsymbol\\omega=(3+8+10)\\,\\mathrm{W}=21\\,\\mathrm{W}</span><p><b>(b)</b> A parallel component has the form <span class=\"fl-inline\">a\\boldsymbol\\omega</span>. Require the remainder <span class=\"fl-inline\">\\boldsymbol\\tau-a\\boldsymbol\\omega</span> to have zero dot product with <span class=\"fl-inline\">\\boldsymbol\\omega</span>. Thus</p><span class=\"fl-display\">a=\\frac{\\boldsymbol\\tau\\cdot\\boldsymbol\\omega}{\\boldsymbol\\omega\\cdot\\boldsymbol\\omega}=\\frac{21}{1^2+2^2+5^2}\\,\\mathrm{N\\,m\\,s}.</span><p>Multiply by the angular velocity for the parallel part, then subtract that vector from the applied torque to obtain the perpendicular part,</p><span class=\"fl-display\">\\boldsymbol\\tau_\\parallel=\\frac{21}{30}\\boldsymbol\\omega=(0.70,1.40,3.50)\\,\\mathrm{N\\,m}</span><span class=\"fl-display\">\\boldsymbol\\tau_\\perp=(2.30,2.60,-1.50)\\,\\mathrm{N\\,m}</span><p><b>(c)</b> Check the remainder directly. In watts its contribution is <span class=\"fl-inline\">2.30+2(2.60)-5(1.50)=0</span>. The parallel part therefore supplies all <span class=\"fl-inline\">21\\,\\mathrm W</span> of instantaneous rotational power,</p><span class=\"fl-display\">\\boldsymbol\\tau_\\perp\\cdot \\boldsymbol\\omega=0</span><p><b>(d)</b> Power is a scalar, but <span class=\"fl-inline\">d\\mathbf L/dt=\\boldsymbol\\tau</span> is a vector equation. For example, take a spinning wheel with both <span class=\"fl-inline\">\\mathbf L</span> and <span class=\"fl-inline\">\\boldsymbol\\omega</span> along <span class=\"fl-inline\">+x</span>. A torque along <span class=\"fl-inline\">+y</span> adds a <span class=\"fl-inline\">y</span> component to <span class=\"fl-inline\">\\mathbf L</span> with zero instantaneous power. In a general rigid body, <span class=\"fl-inline\">\\mathbf L</span> and <span class=\"fl-inline\">\\boldsymbol\\omega</span> can point in different directions, so zero power alone does not guarantee fixed <span class=\"fl-inline\">|\\mathbf L|</span>.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>dot product; arithmetic; watts</td></tr><tr><th>(b)</th><td>projection coefficient; parallel vector; perpendicular remainder</td></tr><tr><th>(c)</th><td>identifies component; zero dot check; energy statement</td></tr><tr><th>(d)</th><td>vector-direction effect; distinguishes power; valid example</td></tr></table></div><p><b>Acceptable alternatives:</b> Unit-vector projection is valid. <b>Common errors:</b> Using cross-product magnitude for power; claiming perpendicular torque has no effect.</p>"
 },
 "FRQ-08": {
  "page": 28,
  "why": "<p><b>(a)</b> For each constant torque, integrate over its own time interval. Multiplying the torque vector by the duration keeps the direction of that impulse.</p><span class=\"fl-display\">\\mathbf J_1=(6,0,0),\\quad  \\mathbf J_2=(0,-4,0)</span><p>in <i>kg m<sup>2</sup> s<sup>−1</sup></i>.</p><p><b>(b)</b> Add the impulses to the initial angular momentum as vectors. Only after this addition should we take the Euclidean length.</p><span class=\"fl-display\">\\mathbf L_f=\\mathbf L_0+\\mathbf J_1+\\mathbf J_2=(6,-4,10)\\,\\mathrm{kg\\,m^2/s}</span><span class=\"fl-display\">|\\mathbf L_f|=\\sqrt{36+16+100}\\,\\mathrm{kg\\,m^2/s}=\\sqrt{152}\\,\\mathrm{kg\\,m^2/s}\\approx12.3\\,\\mathrm{kg\\,m^2/s}</span><p><b>(c)</b> Angular impulses point in different directions. Vector components must add; <i>10+6+4</i> treats orthogonal changes as collinear.</p><p><b>(d)</b> Energy requires the angular velocity or inertia tensor and configuration, because</p><span class=\"fl-display\">K=\\frac12\\boldsymbol\\omega\\cdot \\mathbf L</span><p>Angular momentum magnitude alone does not determine energy for a general body.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>first impulse; second; units</td></tr><tr><th>(b)</th><td>vector sum; magnitude; value</td></tr><tr><th>(c)</th><td>vector argument; rejects scalar sum; geometry</td></tr><tr><th>(d)</th><td>inertia/<i>ω</i> information; energy relation; explanation</td></tr></table></div><p><b>Acceptable alternatives:</b> A component-time graph is valid. <b>Common errors:</b> Adding magnitudes; assuming one scalar inertia without body information.</p>"
 },
 "FRQ-09": {
  "page": 29,
  "why": "<p><b>(a)</b> Include the rider, chair and wheel in one system. Hand torques are then internal. The external angular impulse about the bearing is negligible, so</p><span class=\"fl-display\">\\Delta L_z=\\int\\tau_{{\\rm ext},z}\\,dt=0.</span><p>The support can exert torque around horizontal axes. The argument conserves only the vertical component.</p><p><b>(b)</b> Initially the chair is still and the wheel’s spin is horizontal, so <span class=\"fl-inline\">L_z=0</span>. The wheel finishes with <span class=\"fl-inline\">L_{w,z}=+12\\,\\mathrm{kg\\,m^2/s}</span>. The chair and rider must supply an equal negative component. In SI units,</p><span class=\"fl-display\">I_c\\Omega_c+12=0,\\quad \\Omega_c=-3.0\\,\\mathrm{rad/s}</span><p><b>(c)</b> A negative angular velocity in part (b) means clockwise motion viewed from above. Turning the wheel downward instead reverses the wheel’s contribution. Starting again from zero,</p><span class=\"fl-display\">I_c\\Omega_c-12\\,\\mathrm{kg\\,m^2/s}=0,\\qquad \\Omega_c=+3.0\\,\\mathrm{rad/s}.</span><p>The chair now turns counterclockwise viewed from above.</p><p><b>(d)</b> For either turn the chair and rider gain rotational kinetic energy</p><span class=\"fl-display\">\\Delta K_c=\\tfrac12 I_c\\Omega_c^2=\\tfrac12(4.0)(3.0)^2\\,\\mathrm J=18\\,\\mathrm J.</span><p>Internal torques transfer opposite angular impulses, but the points where they act need not move together. The rider can convert chemical energy into mechanical work even while the total vertical angular momentum remains zero.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>full system; vertical component; external-torque condition</td></tr><tr><th>(b)</th><td>conservation equation; value; direction</td></tr><tr><th>(c)</th><td>reversed wheel component; equation; reversed result</td></tr><tr><th>(d)</th><td>internal work; energy source; separates conservation laws</td></tr></table></div><p><b>Acceptable alternatives:</b> A signed angular-impulse argument is equivalent. <b>Common errors:</b> Conserving chair angular momentum separately; assuming energy conservation from angular-momentum conservation.</p>"
 },
 "FRQ-10": {
  "page": 30,
  "why": "<p><b>(a)</b> Approximate the angular momentum by its spin contribution. The rotation about the axle dominates the much slower motion of the axle itself.</p><span class=\"fl-display\">L\\approx I_s\\omega_s=(0.080)(150)\\,\\mathrm{kg\\,m^2/s}=12.0\\,\\mathrm{kg\\,m^2/s}</span><p><b>(b)</b> For a horizontal axle,</p><span class=\"fl-display\">\\tau=Mgd=(2.0)(9.80)(0.30)\\,\\mathrm{N\\,m}=5.88\\,\\mathrm{N\\,m}</span><p><b>(c)</b> With a horizontal axle the angular momentum sweeps a circle of radius <span class=\"fl-inline\">L</span> in vector space. Its tip moves at rate <span class=\"fl-inline\">\\Omega L</span>, which must equal the torque magnitude.</p><span class=\"fl-display\">\\Omega=\\tau/L=(5.88/12.0)\\,\\mathrm{rad/s}=0.490\\,\\mathrm{rad/s}</span><p><b>(d)</b> Reversing spin reverses <b><i>L</i></b> and precession direction. Doubling spin speed doubles <i>L</i> and halves <i>|Ω|</i> to <i>0.245 rad s<sup>−1</sup></i>. Assumptions include rapid dominant spin, slow steady precession, nearly fixed tilt, symmetry, and a fixed low-friction pivot.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>spin relation; substitution; value</td></tr><tr><th>(b)</th><td>lever arm; gravitational torque; units</td></tr><tr><th>(c)</th><td>precession relation; calculation; rate</td></tr><tr><th>(d)</th><td>reversal; doubled-speed prediction; assumptions</td></tr></table></div><p><b>Acceptable alternatives:</b> Retaining <i>sinθ</i> and canceling it is rigorous. <b>Common errors:</b> Predicting faster precession for faster spin; omitting direction reversal.</p>"
 },
 "FRQ-11": {
  "page": 30,
  "why": "<p><b>(a)</b> The pivot force has zero moment about the pivot. For the weight take the displacement from pivot to center first in the cross product. The horizontal lever arm and downward force give</p><span class=\"fl-display\">\\boldsymbol\\tau=(d,0,0)\\times(0,0,-Mg)=(0,Mgd,0)</span><p>The torque is along <span class=\"fl-inline\">+y</span>.</p><p><b>(b)</b> The precession axis is vertical. A positive rotation about <span class=\"fl-inline\">z</span> turns the spin from <span class=\"fl-inline\">+x</span> toward <span class=\"fl-inline\">+y</span>, since</p><span class=\"fl-display\">(+\\hat z)\\times(+\\hat x)=+\\hat y</span><p>Thus <span class=\"fl-inline\">\\boldsymbol\\Omega=\\Omega\\hat{\\mathbf z}</span> satisfies <span class=\"fl-inline\">\\boldsymbol\\tau=\\boldsymbol\\Omega\\times\\mathbf L</span> with <span class=\"fl-inline\">\\Omega L=Mgd</span>. A constant vertical angular momentum component would contribute no turning term.</p><p><b>(c)</b> Steady circular motion gives speed <span class=\"fl-inline\">\\Omega d</span> and inward acceleration of magnitude <span class=\"fl-inline\">(\\Omega d)^2/d</span>. At the positive <span class=\"fl-inline\">x</span> point this means</p><span class=\"fl-display\">\\mathbf a_\\mathrm{CM}=(-\\Omega^2d,0,0)</span><p><b>(d)</b> The force balance is <span class=\"fl-inline\">\\mathbf F_P-Mg\\hat{\\mathbf z}=M\\mathbf a_{\\rm CM}</span>. Gravity accounts for the downward force, and the pivot must also accelerate the center horizontally.</p><span class=\"fl-display\">\\mathbf F_P=(-M\\Omega^2d,0,Mg)</span><p>The upward component balances the weight. The inward component supplies the centripetal force and vanishes with the precession rate.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>vectors; cross product; direction</td></tr><tr><th>(b)</th><td>precession equation; right-hand rule; direction</td></tr><tr><th>(c)</th><td>inward direction; magnitude; vector</td></tr><tr><th>(d)</th><td>translation equation; force vector; component interpretation</td></tr></table></div><p><b>Acceptable alternatives:</b> A consistently reversed azimuth convention is accepted. <b>Common errors:</b> Treating pivot force as absent because its pivot torque is zero.</p>"
 },
 "FRQ-12": {
  "page": 31,
  "why": "<p><b>(a)</b> Use a wheel encoder for <i>ω<sub>s</sub>(t)</i>, synchronized video or motion capture for tilt <i>θ(t)</i> and azimuth <i>φ(t)</i>, measured <i>M,d,I<sub>s</sub></i>, and calibrated time/axes.</p><p><b>(b)</b> Nutation appears as periodic tilt oscillation correlated with modulation of <span class=\"fl-inline\">\\dot\\phi</span>. Random noise is less coherent and not phase-locked across sensors.</p><p><b>(c)</b> Damping causes nutation amplitude and mechanical energy to decrease; bearing drag causes <i>ω<sub>s</sub></i> to fall. Slow-precession rate may drift upward as <i>L</i> decreases.</p><p><b>(d)</b> Compare measured mean <span class=\"fl-inline\">\\dot\\phi</span> with <i>Mgd/(I<sub>s</sub>ω<sub>s</sub>)</i> after transients, and verify <i>Ω/ω<sub>s</sub>&lt;&lt;1</i>, near-constant tilt, symmetry, and low pivot motion. Structured deviations require a fuller model.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>spin; tilt/azimuth; synchronized calibration</td></tr><tr><th>(b)</th><td>periodic signature; correlation; noise distinction</td></tr><tr><th>(c)</th><td>damping; spin decay; predicted drift</td></tr><tr><th>(d)</th><td>formula comparison; scale check; model conditions</td></tr></table></div><p><b>Acceptable alternatives:</b> Inertial sensors may replace optical tracking if drift is calibrated. <b>Common errors:</b> Comparing one instantaneous oscillatory rate to steady theory; calling all residuals noise.</p>"
 },
 "FRQ-13": {
  "page": 32,
  "why": "<p><b>(a)</b> Summing both masses:</p><span class=\"fl-display\">I_{xx}=2(0.40^2)=0.320,\\quad  I_{yy}=2(0.30^2)=0.180</span><span class=\"fl-display\">I_{zz}=2(0.30^2+0.40^2)=0.500</span><span class=\"fl-display\">I_{xy}=I_{yx}=-2(0.30)(0.40)=-0.240</span><p>and <i>I<sub>xz</sub>=I<sub>yz</sub>=0</i>, in <i>kg m<sup>2</sup></i>.</p><p><b>(b)</b> Place each moment about a coordinate axis on the diagonal. Symmetry requires the same negative <span class=\"fl-inline\">xy</span> entry on both sides of the diagonal.</p><span class=\"fl-display\">\\mathbf I=\\begin{pmatrix}0.32&amp;-0.24&amp;0\\\\-0.24&amp;0.18&amp;0\\\\0&amp;0&amp;0.50\\end{pmatrix}\\,\\mathrm{kg\\,m^2}</span><p><b>(c)</b> The in-plane axis along <i>(0.30,0.40,0)</i> has principal moment <i>0</i>. Its in-plane perpendicular and the <i>z</i>-axis each have moment <i>0.500 kg m<sup>2</sup></i>.</p><p><b>(d)</b> Original axes are not aligned with the mass line, so <i>xy</i> products do not cancel. Rotating axes along and perpendicular to the line diagonalizes the tensor.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>diagonal terms; <i>xy</i>; zero terms/units</td></tr><tr><th>(b)</th><td>complete symmetric matrix; values; reference point</td></tr><tr><th>(c)</th><td>three directions; eigenvalues; interpretation</td></tr><tr><th>(d)</th><td>geometric cause; rotation; diagonalization</td></tr></table></div><p><b>Acceptable alternatives:</b> Normalized principal vectors are optional. <b>Common errors:</b> Omitting the minus sign; assuming original coordinate axes are principal.</p>"
 },
 "FRQ-14": {
  "page": 33,
  "why": "<p><b>(a)</b> In principal axes the inertia tensor is diagonal. Multiply each angular velocity component by its own moment of inertia.</p><span class=\"fl-display\">\\mathbf L=(A\\omega_1,B\\omega_2,C\\omega_3)=(2,6,0)\\,\\mathrm{kg\\,m^2/s}</span><p><b>(b)</b> Normalize the dot product by the lengths of both vectors. The numerator is <span class=\"fl-inline\">1(2)+2(6)=14</span>, while the two squared lengths are <span class=\"fl-inline\">5</span> and <span class=\"fl-inline\">40</span>.</p><span class=\"fl-display\">\\cos\\gamma=\\frac{\\boldsymbol\\omega\\cdot \\mathbf L}{|\\boldsymbol\\omega||\\mathbf L|}=\\frac{14}{\\sqrt5\\sqrt{40}}</span><p>so <i>γ=8.13°</i>.</p><p><b>(c)</b> Holding body components fixed requires</p><span class=\"fl-display\">\\boldsymbol\\tau=\\boldsymbol\\omega\\times \\mathbf L=(0,0,2)\\,\\mathrm{N\\,m}</span><p><b>(d)</b> The required torque points along the third principal axis, while the angular velocity lies entirely in the plane of the first two axes.</p><span class=\"fl-display\">P=\\boldsymbol\\tau\\cdot \\boldsymbol\\omega=0</span><p>The constraint torque redirects <b><i>L</i></b> in inertial space without changing energy instantaneously.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>principal mapping; components; units</td></tr><tr><th>(b)</th><td>dot product; magnitudes; angle</td></tr><tr><th>(c)</th><td>transport relation; cross product; torque</td></tr><tr><th>(d)</th><td>dot product; zero; interpretation</td></tr></table></div><p><b>Acceptable alternatives:</b> Demonstrating unequal component ratios suffices for misalignment. <b>Common errors:</b> Using one averaged inertia; concluding zero power means zero bearing load.</p>"
 },
 "FRQ-15": {
  "page": 34,
  "why": "<p><b>(a)</b> In the specified principal basis, the three components are <span class=\"fl-inline\">2(1)</span>, <span class=\"fl-inline\">3(2)</span> and <span class=\"fl-inline\">5(3)</span> in angular momentum units.</p><span class=\"fl-display\">\\mathbf L=(2,6,15)\\,\\mathrm{kg\\,m^2/s}</span><p><b>(b)</b> Compute the sum of the three principal-axis energy contributions. As a check, use the angular momentum from part (a) in the scalar product <span class=\"fl-inline\">\\boldsymbol\\omega\\cdot\\mathbf L/2</span>.</p><span class=\"fl-display\">K=\\frac12 [2(1)^2+3(2)^2+5(3)^2]=\\frac12 (59)\\,\\mathrm{J}=29.5\\,\\mathrm{J}</span><p>Also <span class=\"fl-inline\">\\tfrac12\\boldsymbol\\omega\\cdot\\mathbf L=\\tfrac12(2+12+45)=29.5\\,\\mathrm J</span>.</p><p><b>(c)</b> Take the dot product of torque and angular velocity. The second component makes a negative contribution because its torque opposes that component of rotation.</p><span class=\"fl-display\">P=\\boldsymbol\\tau\\cdot \\boldsymbol\\omega=4(1)-1(2)+2(3)=8.0\\,\\mathrm{W}</span><p><b>(d)</b> Magnitude multiplication assumes <b><i>L</i></b><i>∥</i><b><i>ω</i></b>. Unequal principal moments with mixed components misalign them; the dot product includes the cosine automatically.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>tensor mapping; components; units</td></tr><tr><th>(b)</th><td>quadratic sum; dot-product check; value</td></tr><tr><th>(c)</th><td>torque dot velocity; arithmetic; watts</td></tr><tr><th>(d)</th><td>hidden parallel assumption; tensor cause; correct general formula</td></tr></table></div><p><b>Acceptable alternatives:</b> Matrix multiplication notation is valid. <b>Common errors:</b> Using <i>Lω/2</i> from magnitudes; using a cross product for power.</p>"
 },
 "FRQ-16": {
  "page": 35,
  "why": "<p><b>(a)</b> In body-fixed principal axes, Euler's equations are</p><span class=\"fl-display\">A\\dot\\omega_1+(C-B)\\omega_2\\omega_3=\\tau_1</span><span class=\"fl-display\">B\\dot\\omega_2+(A-C)\\omega_3\\omega_1=\\tau_2</span><span class=\"fl-display\">C\\dot\\omega_3+(B-A)\\omega_1\\omega_2=\\tau_3</span><p>The body is torque-free, so every right-hand side is zero. These equations are not obtained by simply setting <i>d(Aω<sub>1</sub>)/dt</i>, <i>d(Bω<sub>2</sub>)/dt</i>, and <i>d(Cω<sub>3</sub>)/dt</i> to zero: the body basis itself rotates, producing the product terms.</p><p><b>(b)</b> Substitution of <i>A=2</i>, <i>B=3</i>, <i>C=5</i>, and <i>(ω<sub>1</sub>,ω<sub>2</sub>,ω<sub>3</sub>)=(1,2,3)</i> gives</p><span class=\"fl-display\">\\dot\\omega_1=-\\frac{C-B}A\\omega_2\\omega_3=-\\frac22(2)(3)=-6.0\\,\\mathrm{rad/s^2}</span><span class=\"fl-display\">\\dot\\omega_2=-\\frac{A-C}B\\omega_3\\omega_1=-\\frac{-3}3(3)(1)=+3.0\\,\\mathrm{rad/s^2}</span><p>and</p><span class=\"fl-display\">\\dot\\omega_3=-\\frac{B-A}C\\omega_1\\omega_2=-\\frac15(1)(2)=-0.40\\,\\mathrm{rad/s^2}</span><p><b>(c)</b> The rotational kinetic energy is</p><span class=\"fl-display\">K=\\frac12 (A\\omega_1^2+B\\omega_2^2+C\\omega_3^2)</span><p>Its instantaneous derivative is</p><span class=\"fl-display\">\\dot K=A\\omega_1\\dot\\omega_1+B\\omega_2\\dot\\omega_2+C\\omega_3\\dot\\omega_3</span><p>Numerically,</p><span class=\"fl-display\">\\dot K=2(1)(-6)+3(2)(3)+5(3)(-0.40)=-12+18-6=0</span><p>Thus the nonzero component accelerations redistribute angular velocity without changing total kinetic energy.</p><p><b>(d)</b> In principal axes,</p><span class=\"fl-display\">L^2=A^2\\omega_1^2+B^2\\omega_2^2+C^2\\omega_3^2</span><p>Therefore</p><span class=\"fl-display\">\\frac{dL^2}{dt}=2(A^2\\omega_1\\dot\\omega_1+B^2\\omega_2\\dot\\omega_2+C^2\\omega_3\\dot\\omega_3)</span><p>The bracket equals</p><span class=\"fl-display\">4(1)(-6)+9(2)(3)+25(3)(-0.40)=-24+54-30=0</span><p>In an inertial frame, the entire vector <b><i>L</i></b> is constant because external torque is zero. Its body-frame components generally change because the principal-axis basis rotates relative to that fixed inertial vector.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>all three Euler equations; correct cyclic signs; zero external torque stated</td></tr><tr><th>(b)</th><td>correct substitutions; three derivatives; units and signs</td></tr><tr><th>(c)</th><td>differentiates <i>K</i>; substitutes consistently; demonstrates zero</td></tr><tr><th>(d)</th><td>differentiates <span class=\"fl-inline\">L^2</span>; demonstrates zero; distinguishes inertial and body frames</td></tr></table></div><p><b>Acceptable alternatives:</b> A cyclically permuted, consistently right-handed set of principal axes earns full credit. Conservation may also be shown algebraically by substituting Euler's equations before using the numbers. <b>Common</b> <b>errors:</b> Treating body components of <b><i>L</i></b> as separately constant; dropping one product term; or concluding that a nonzero <span class=\"fl-inline\">\\dot{\\boldsymbol\\omega}</span> contradicts torque-free motion.</p>"
 },
 "FRQ-17": {
  "page": 37,
  "why": "<p><b>(a)</b> Let <i>ω<sub>2</sub>≈Ω<sub>0</sub></i>, while <i>ω<sub>1</sub></i> and <i>ω<sub>3</sub></i> are small. Products of two small perturbations are neglected. The first and third torque-free Euler equations become</p><span class=\"fl-display\">A\\dot\\omega_1+(C-B)\\Omega_0\\omega_3=0</span><span class=\"fl-display\">C\\dot\\omega_3+(B-A)\\Omega_0\\omega_1=0</span><p>The second equation gives <span class=\"fl-inline\">\\dot\\omega_2</span> only at second order in the perturbations, so <i>ω<sub>2</sub></i> is approximately constant at linear order.</p><p><b>(b)</b> Differentiate the equation for the first component. At linear order the spin rate about axis 2 is constant, so only the third component in the product changes. The equation for that component supplies its derivative.</p><span class=\"fl-display\">A\\ddot\\omega_1+(C-B)\\Omega_0\\dot\\omega_3=0,\\quad  \\dot\\omega_3=-\\frac{B-A}C\\Omega_0\\omega_1</span><p>Hence</p><span class=\"fl-display\">\\ddot\\omega_1=\\frac{(C-B)(B-A)}{AC}\\Omega_0^2\\omega_1</span><p>An analogous equation holds for <i>ω<sub>3</sub></i>.</p><p><b>(c)</b> Because <i>A&lt;B&lt;C</i>, every factor in the coefficient is positive. If</p><span class=\"fl-display\">\\lambda=|\\Omega_0|\\sqrt{\\frac{(C-B)(B-A)}{AC}}</span><p>then the solutions contain <i>e<sup>+λ t</sup></i> and <i>e<sup>−λ t</sup></i>, rather than purely oscillatory sine and cosine terms. A generic small disturbance has a growing component, so ideal rotation about the intermediate principal axis is unstable.</p><p><b>(d)</b> Linearization about the smallest-moment axis or the largest-moment axis produces</p><span class=\"fl-display\">\\ddot\\varepsilon=-\\Omega_\\mathrm{stab}^2\\varepsilon</span><p>with a negative coefficient multiplying the perturbation. Those disturbances remain bounded and oscillatory. In a tossed rectangular book, rotation about either the longest- or shortest-associated principal axis appears steady, whereas a toss about the intermediate axis develops a conspicuous half-flip. The angular momentum remains nearly fixed in inertial space throughout; it is the body orientation and body-frame angular velocity that tumble.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>identifies small components; retains correct first-order terms; gives two linear equations</td></tr><tr><th>(b)</th><td>differentiates consistently; substitutes <span class=\"fl-inline\">\\dot\\omega_3</span>; obtains the positive coefficient</td></tr><tr><th>(c)</th><td>uses <i>A&lt;B&lt;C</i>; identifies exponential mode; states instability</td></tr><tr><th>(d)</th><td>smallest-axis stability; largest-axis stability; correct tossed-book interpretation</td></tr></table></div><p><b>Acceptable alternatives:</b> The stability result may be derived for <i>ω<sub>3</sub></i> instead of <i>ω<sub>1</sub></i>, or by analyzing energy at fixed <i>L</i>. <b>Common errors:</b> Calling the intermediate axis unstable merely because <i>B</i> is numerically \"in between,\" without a perturbation argument; retaining second-order <i>ω<sub>1</sub>ω<sub>3</sub></i> while claiming a linear theory; or saying angular momentum flips in inertial space.</p>"
 },
 "FRQ-18": {
  "page": 38,
  "why": "<p><b>(a)</b> In the principal-axis body frame,</p><span class=\"fl-display\">\\mathbf L=(A\\omega_1,B\\omega_2,C\\omega_3)=(2,6,0)\\,\\mathrm{kg\\,m^2/s}</span><p>The angular velocity is <i>(1,2,0) rad s<sup>−1</sup></i>. Parallel vectors require equal component ratios, but</p><span class=\"fl-display\">\\frac{L_1}{\\omega_1}=2,\\quad  \\frac{L_2}{\\omega_2}=3</span><p>Thus <b><i>L</i></b> is not parallel to <b><i>ω</i></b>.</p><p><b>(b)</b> The inertial derivative and body derivative of any vector are related by</p><span class=\"fl-display\">\\left(\\frac{d\\mathbf L}{dt}\\right)_I=\\left(\\frac{d\\mathbf L}{dt}\\right)_B+\\boldsymbol\\omega\\times \\mathbf L</span><p>The constraint keeps the body components of <b><i>ω</i></b>, and therefore those of <b><i>L</i></b>, constant. Consequently</p><span class=\"fl-display\">\\boldsymbol\\tau_\\mathrm{ext}=\\left(\\frac{d\\mathbf L}{dt}\\right)_I=\\boldsymbol\\omega\\times \\mathbf L</span><p><b>(c)</b> The cross product is</p><span class=\"fl-display\">\\boldsymbol\\tau=(1,2,0)\\times(2,6,0)=(0,0,1\\cdot6-2\\cdot2)=(0,0,2)\\,\\mathrm{N\\,m}</span><p>The instantaneous power is</p><span class=\"fl-display\">P=\\boldsymbol\\tau\\cdot \\boldsymbol\\omega=(0,0,2)\\cdot (1,2,0)=0</span><p>The constraint changes the direction of angular momentum while doing no work at this instant.</p><p><b>(d)</b> Bearings or supports must supply this transverse torque continuously as the rotor turns. In the laboratory, the direction of the required reaction rotates, creating cyclic bearing loads, vibration, fatigue, and noise even if the spin rate is constant. Dynamic balancing aims to place the rotation shaft through the center of mass and along a principal axis. Then <b><i>L</i></b><i>∥</i><b><i>ω</i></b>, the cross product vanishes for steady rotation, and the ideal bearing need not supply this rotating torque.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>computes <b><i>L</i></b>; compares component ratios; concludes misalignment</td></tr><tr><th>(b)</th><td>states transport theorem; sets body derivative to zero; obtains required torque</td></tr><tr><th>(c)</th><td>correct cross product; correct torque units; zero power by dot product</td></tr><tr><th>(d)</th><td>rotating bearing reaction; physical consequence; principal-axis balancing remedy</td></tr></table></div><p><b>Acceptable alternatives:</b> A determinant or component formula for the cross product is acceptable. The bearing force distribution need not be computed if its net couple is identified correctly. <b>Common errors:</b> Setting torque to zero because body components are constant; reversing the cross product to <b><i>L</i></b><i>×</i><b><i>ω</i></b>; or claiming zero power means zero force and zero bearing stress.</p>"
 },
 "FRQ-19": {
  "page": 40,
  "why": "<p><b>(a)</b> The center-of-mass linear momentum is</p><span class=\"fl-display\">\\mathbf P=M\\mathbf V_\\mathrm{CM}=4(0,3,0)=(0,12,0)\\,\\mathrm{kg\\,m/s}</span><p>The orbital contribution about the original origin is</p><span class=\"fl-display\">\\mathbf L_\\mathrm{orb}=\\mathbf R_\\mathrm{CM}\\times \\mathbf P=(10,0,0)\\times(0,12,0)=(0,0,120)\\,\\mathrm{kg\\,m^2/s}</span><p><b>(b)</b> Add the center-relative spin:</p><span class=\"fl-display\">\\mathbf L_O=\\mathbf L_\\mathrm{orb}+\\mathbf L_\\mathrm{CM}=(0,0,120)+(0,0,5)=(0,0,125)\\,\\mathrm{kg\\,m^2/s}</span><p><b>(c)</b> Let the new origin be displaced from the old one by</p><span class=\"fl-display\">\\mathbf a=(2,0,0)\\,\\mathrm{m}</span><p>The center position measured from the new origin is</p><span class=\"fl-display\">\\mathbf R'_\\mathrm{CM}=\\mathbf R_\\mathrm{CM}-\\mathbf a=(8,0,0)\\,\\mathrm{m}</span><p>Therefore</p><span class=\"fl-display\">\\mathbf L'_\\mathrm{orb}=(8,0,0)\\times(0,12,0)=(0,0,96)\\,\\mathrm{kg\\,m^2/s}</span><p>and</p><span class=\"fl-display\">\\mathbf L_{O'}=(0,0,96)+(0,0,5)=(0,0,101)\\,\\mathrm{kg\\,m^2/s}</span><p><b>(d)</b> The origin-shift relation is</p><span class=\"fl-display\">\\mathbf L_{O'}=\\mathbf L_O-\\mathbf a\\times\\mathbf P</span><p>Here</p><span class=\"fl-display\">\\mathbf a\\times \\mathbf P=(2,0,0)\\times(0,12,0)=(0,0,24)\\,\\mathrm{kg\\,m^2/s}</span><p>so <i>(0,0,125)-(0,0,24)=(0,0,101)</i>, as required. The orbital term depends on the chosen origin because it uses the center's position vector. The intrinsic spin <b><i>L</i></b><i><sub>CM</sub></i> is defined using positions relative to the center of mass and is unchanged by this translation.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>computes <b><i>P</i></b>; forms <b><i>R</i></b><i>×</i><b><i>P</i></b>; correct vector and units</td></tr><tr><th>(b)</th><td>adds orbital and spin vectors; preserves direction; correct total</td></tr><tr><th>(c)</th><td>uses shifted position; recomputes orbital term; adds unchanged spin</td></tr><tr><th>(d)</th><td>states shift relation; verifies <i>24</i> difference; distinguishes origin dependence</td></tr></table></div><p><b>Acceptable alternatives:</b> Direct summation over the satellite's particles is valid if it clearly separates center motion from motion relative to the center. <b>Common errors:</b> Subtracting the origin displacement from angular momentum without crossing it with <b><i>P</i></b>; changing the spin term under a mere translation; or adding vector magnitudes when directions differ.</p>"
 },
 "FRQ-20": {
  "page": 42,
  "why": "<p><b>(a)</b> Attach a rigid cluster of optical markers or calibrated inertial sensors to the body to measure orientation <i>R(t)</i> and obtain <b><i>ω</i></b><i>(t)</i>. Measure external forces and their application points with load cells, and measure any applied couples with torque sensors. Calibrate a single right-handed body frame, a right-handed inertial laboratory frame, the center-of-mass location, sensor lever arms, timestamps, scale factors, and zero offsets. A synchronization pulse or common clock is essential because a small time shift can resemble a torque error.</p><p><b>(b)</b> One route is a geometric mass calculation:</p><span class=\"fl-display\">\\mathbf I_\\mathrm{CM}=\\int(r^2\\mathbf1-\\mathbf r\\mathbf r^\\mathrm T)\\,dm</span><p>An experimental route applies several known, noncoplanar torque histories and fits the six independent entries of the symmetric tensor so that</p><span class=\"fl-display\">\\boldsymbol\\tau_B=\\mathbf I_B\\dot{\\boldsymbol\\omega}_B+\\boldsymbol\\omega_B\\times(\\mathbf I_B\\boldsymbol\\omega_B)</span><p>Multiple orientations and angular-velocity directions are needed to identify off-diagonal entries. The fitted tensor should be symmetric and positive definite; diagonalization supplies principal moments and axes.</p><p><b>(c)</b> Compute <b><i>L</i></b><i><sub>B</sub>=</i><b><i>I</i></b><i><sub>B</sub></i><b><i>ω</i></b><i><sub>B</sub></i>, transform it to the inertial frame with the measured orientation, and estimate <i>d</i><b><i>L</i></b><i><sub>I</sub>/dt</i>. Sum measured external moments about the same origin and express them in the same inertial basis. Because numerical differentiation amplifies noise, fit a differentiable local polynomial, smoothing spline, or physically constrained state model to the orientation and angular-velocity data before differentiating. Compare vectors with confidence intervals, withheld trials, and residuals rather than comparing only magnitudes.</p><p><b>(d)</b> A residual opposing angular velocity and growing with speed suggests drag. Oscillatory residuals correlated with body tilt or precession phase can indicate unmodeled nutation. A component fixed to a mislabeled sensor axis, or a persistent sign/permutation pattern after rotations, suggests axis calibration error. Residuals that grow with load, depend on oscillation amplitude, or show changing apparent principal moments suggest elastic deformation and failure of the rigid-body model. Random high-frequency spikes alone more often reveal differentiation noise than new physics.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>measures orientation and angular velocity; measures forces/torques and lever arms; calibrates frames and timing</td></tr><tr><th>(b)</th><td>valid tensor determination method; excites enough independent motions; checks symmetry/physicality</td></tr><tr><th>(c)</th><td>computes and transforms <b><i>L</i></b>; compares same-origin inertial vectors; uses defensible noise treatment</td></tr><tr><th>(d)</th><td>identifies at least two diagnostic patterns; correctly links patterns to mechanisms; distinguishes model error from noise</td></tr></table></div><p><b>Acceptable alternatives:</b> A torsional-pendulum method in several orientations can determine the tensor if the student explains how cross terms are recovered. A Bayesian filter or Kalman smoother is an acceptable alternative to spline fitting. <b>Common errors:</b> Differentiating raw noisy samples without uncertainty analysis; comparing a body-frame derivative directly with inertial torque; omitting lever-arm moments; or forcing a diagonal tensor in axes that have not been shown to be principal.</p>"
 }
});
