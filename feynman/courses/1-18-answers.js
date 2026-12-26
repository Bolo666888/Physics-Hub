Feynman.add('1-18', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 3,
  "why": "<p>The mass moment of all particles about the origin must equal the moment of the total mass <span class=\"fl-inline\">M</span> placed at <span class=\"fl-inline\">\\mathbf R</span>.</p><span class=\"fl-display\">M\\mathbf R=\\sum_i m_i\\mathbf r_i,\\qquad M=\\sum_i m_i</span><p>Divide by <span class=\"fl-inline\">M</span> to obtain the weighted average. For equal masses this reduces to the arithmetic mean.</p>",
  "other": {
   "A": "<p>An unweighted average treats each location equally. It gives the midpoint of two particles even when one carries almost all the mass.</p>",
   "B": "<p>The mass weights already sum to one after division by total mass. For <span class=\"fl-inline\">N</span> particles at the same point this extra division would move the result toward the origin.</p>",
   "D": "<p>Doubling a mass doubles its contribution to the first mass moment. This weighting would quadruple that contribution.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 3,
  "why": "<p>Put the origin at the center. For each mass element at <span class=\"fl-inline\">\\mathbf r</span> there is an equal element at <span class=\"fl-inline\">-\\mathbf r</span>, giving</p><span class=\"fl-display\">\\mathbf r\\,dm+(-\\mathbf r)\\,dm=\\mathbf0.</span><p>All pairs cancel in the first moment. Dividing by the total mass leaves <span class=\"fl-inline\">\\mathbf R=\\mathbf0</span> even when the center is empty.</p>",
  "other": {
   "A": "<p>The weighted coordinates can fall between points. Two equal particles already have a center of mass halfway across the empty gap.</p>",
   "B": "<p>Turning a uniform hoop about its center leaves its mass distribution unchanged. No point on the rim is singled out.</p>",
   "C": "<p>Masses and positions at one instant determine the average. Its calculation needs no velocities or time average.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 4,
  "why": "<p>Differentiate the center-of-mass definition twice. The masses are constant, so the derivatives act only on the positions.</p><span class=\"fl-display\">M\\mathbf a_{\\rm CM}=\\sum_i m_i\\mathbf a_i</span><span class=\"fl-display\">=\\sum_i\\mathbf F_{i,\\rm ext}+\\sum_i\\mathbf F_{i,\\rm int}</span><p>Every internal pair adds to zero. The remaining total is the external force, whether the particles translate together or also move relative to each other.</p>",
  "other": {
   "B": "<p>The internal sum vanishes in pairs even while gravity accelerates the entire system.</p>",
   "C": "<p>With a fixed net force, doubling the mass halves the acceleration. Multiplication by <span class=\"fl-inline\">M</span> also gives the wrong units.</p>",
   "D": "<p>Rigidity constrains particle separations. An intact ball in free fall still accelerates at <span class=\"fl-inline\">\\mathbf g</span>.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 4,
  "why": "<p>Write the force on particle 1 due to particle 2 as <span class=\"fl-inline\">\\mathbf F_{12}</span>. In the equation for <span class=\"fl-inline\">\\dot{\\mathbf p}_1+\\dot{\\mathbf p}_2</span> the corresponding internal contribution is</p><span class=\"fl-display\">\\mathbf F_{12}+\\mathbf F_{21}=\\mathbf F_{12}-\\mathbf F_{12}=\\mathbf0.</span><p>Add both particle equations before canceling the pair. In the equation for particle 1 alone only <span class=\"fl-inline\">\\mathbf F_{12}</span> is present.</p>",
  "other": {
   "A": "<p>When a compressed spring pushes two masses apart both can gain kinetic energy. Their displacements differ, so opposite forces need not cancel in the work sum.</p>",
   "C": "<p>One mass attached to a stretched spring can feel a substantial pull. Its partner feels the opposite pull.</p>",
   "D": "<p>Internal collisions can transfer momentum from one particle to another while leaving their sum unchanged.</p>"
  }
 },
 "MCQ-05": {
  "answer": "D",
  "page": 4,
  "why": "<p>Multiply each coordinate by its mass, then divide the total by the combined mass <span class=\"fl-inline\">3m</span>. The object at the origin contributes to the denominator even though its position term is zero.</p><span class=\"fl-display\">X=\\frac{2m(0)+m(6\\,\\mathrm m)}{3m}=2\\,\\mathrm m.</span><p>The result is closer to the heavier object. About this point the two mass moments balance.</p>",
  "other": {
   "A": "<p>Four meters would place the average closer to the lighter mass, contrary to mass weighting.</p>",
   "B": "<p>Three meters is the unweighted midpoint and ignores that the mass at zero is twice as heavy.</p>",
   "C": "<p>Six meters is the lighter particle's position; the center of mass cannot coincide there unless the other mass vanishes.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 4,
  "why": "<p>Measure both velocities in the original rest frame. The astronaut of mass <span class=\"fl-inline\">m</span> and the craft of mass <span class=\"fl-inline\">M</span> must retain zero total momentum.</p><span class=\"fl-display\">mv+MV=0,\\qquad V=-\\frac mM v.</span><p>The minus sign gives the recoil. Once the astronaut stops walking and both move together, their common velocity must again be zero.</p>",
  "other": {
   "B": "<p>The floor's forward push on the walker is balanced by the walker's backward push on the floor. There is no net external impulse.</p>",
   "C": "<p>A large but finite craft needs a small backward velocity to carry the compensating momentum.</p>",
   "D": "<p>Their mass-weighted displacements balance. Equal distances would require equal masses.</p>"
  }
 },
 "MCQ-07": {
  "answer": "C",
  "page": 5,
  "why": "<p>Sum the gravitational forces. Since each mass sees the same <span class=\"fl-inline\">\\mathbf g</span>, the total force is <span class=\"fl-inline\">M\\mathbf g</span>. Integrating the center-of-mass acceleration gives</p><span class=\"fl-display\">X=X_0+V_{0x}t,\\qquad Y=Y_0+V_{0y}t-\\tfrac12gt^2.</span><p>Eliminating time with the horizontal equation gives a parabola. Rotation affects the positions of individual marks relative to this trajectory.</p>",
  "other": {
   "A": "<p>A rim mark moves relative to the center. Its changing offset can add loops or ripples to the projectile motion.</p>",
   "B": "<p>Spin provides no upward force. The sum of the gravitational forces is still <span class=\"fl-inline\">M\\mathbf g</span>.</p>",
   "D": "<p>Circular motion would require an inward acceleration whose direction changes. Uniform gravitational acceleration has fixed direction.</p>"
  }
 },
 "MCQ-08": {
  "answer": "B",
  "page": 5,
  "why": "<p>Split each velocity as <span class=\"fl-inline\">\\mathbf v_i=\\mathbf V+\\mathbf u_i</span>, where <span class=\"fl-inline\">\\mathbf V</span> is the center-of-mass velocity. The relative momenta sum to zero, so the cross term in the kinetic energy vanishes.</p><span class=\"fl-display\">\\sum_i m_i\\mathbf u_i=\\mathbf0</span><span class=\"fl-display\">K=\\tfrac12 MV^2+\\sum_i\\tfrac12m_i u_i^2.</span><p>The second term can include rotation, vibration and other internal motion.</p>",
  "other": {
   "A": "<p>The laboratory sum already includes translation of the center of mass. Adding that term again counts it twice.</p>",
   "C": "<p>A pair of masses vibrating along their line of centers can store relative kinetic energy with no rotation.</p>",
   "D": "<p>A system moving together at constant speed has zero relative velocities and positive laboratory kinetic energy.</p>"
  }
 },
 "MCQ-09": {
  "answer": "D",
  "page": 5,
  "why": "<p>Choose a fixed mass consisting of the rocket and the fuel about to leave. In a short time the rocket of initial mass <span class=\"fl-inline\">M</span> loses positive mass <span class=\"fl-inline\">\\delta m</span> backward with relative speed <span class=\"fl-inline\">u</span>.</p><span class=\"fl-display\">Mv=(M-\\delta m)(v+\\delta v)+\\delta m(v-u)</span><p>To first order <span class=\"fl-inline\">M\\,\\delta v=u\\,\\delta m</span>. A balance on the vehicle alone must include the momentum carried across its boundary.</p>",
  "other": {
   "A": "<p>At each time one can still average the positions of the mass elements on board. Their membership changes with time.</p>",
   "B": "<p>The rocket and the expelled gas together retain the initial momentum. The vehicle can speed up as the gas carries momentum away.</p>",
   "C": "<p>The gas and vehicle exert opposite forces on each other. Thrust is internal to the combined system.</p>"
  }
 },
 "MCQ-10": {
  "answer": "A",
  "page": 5,
  "why": "<p>Draw a line from the axis through each mark. The angle between those lines stays fixed as the disk turns. Differentiate their constant angular separation.</p><span class=\"fl-display\">\\frac{d}{dt}(\\theta_2-\\theta_1)=0,\\qquad \\omega_2=\\omega_1.</span><p>Each linear distance or speed also carries a factor of radius, so those quantities differ.</p>",
  "other": {
   "B": "<p>The outer mark travels twice as far in the same time, so it has twice the tangential speed.</p>",
   "C": "<p>Both have the same angular speed but <span class=\"fl-inline\">a_{\\rm in}=r\\omega^2</span> doubles at twice the radius.</p>",
   "D": "<p>The radii give circumferences <span class=\"fl-inline\">2\\pi r</span> and <span class=\"fl-inline\">4\\pi r</span>.</p>"
  }
 },
 "MCQ-11": {
  "answer": "B",
  "page": 6,
  "why": "<p>At fixed distance <span class=\"fl-inline\">r</span> from the axis, an angular change <span class=\"fl-inline\">d\\theta</span> sweeps arc length <span class=\"fl-inline\">r\\,d\\theta</span>. Divide by elapsed time.</p><span class=\"fl-display\">v=r|\\omega|</span><span class=\"fl-display\">=(0.40\\,\\mathrm m)(5.0\\,\\mathrm{s^{-1}})</span><span class=\"fl-display\">=2.0\\,\\mathrm{m/s}.</span><p>The radian measures a ratio of lengths, so the product has speed units.</p>",
  "other": {
   "A": "<p>Dividing <i>5.0</i> by <i>0.40</i> gives <i>12.5</i>, but the arc relation requires multiplication.</p>",
   "C": "<p>This divides radius by angular speed and has no kinematic basis.</p>",
   "D": "<p>Adding radius and angular speed is dimensionally invalid.</p>"
  }
 },
 "MCQ-12": {
  "answer": "C",
  "page": 6,
  "why": "<p>Write the position in the disk plane and differentiate it twice at constant angular rate.</p><span class=\"fl-display\">\\mathbf r(t)=r(\\cos\\omega t,\\sin\\omega t)</span><span class=\"fl-display\">\\mathbf a(t)=-\\omega^2\\mathbf r(t).</span><p>The minus sign selects the inward direction. Reversing the sense of rotation preserves the acceleration at each given point.</p>",
  "other": {
   "A": "<p>A tangential acceleration would change the speed. The point covers equal arc lengths in equal times.</p>",
   "B": "<p>Velocity changes as the tangent turns. Its derivative can be nonzero even if its magnitude is constant.</p>",
   "D": "<p>An outward centrifugal term belongs in an equation written on the turning disk. In the inertial frame the path curves toward the axis.</p>"
  }
 },
 "MCQ-13": {
  "answer": "B",
  "page": 6,
  "why": "<p>For counterclockwise rotation write <span class=\"fl-inline\">x=r\\cos\\theta</span> and <span class=\"fl-inline\">y=r\\sin\\theta</span> with fixed <span class=\"fl-inline\">r</span>. Differentiating gives</p><span class=\"fl-display\">v_x=-r\\omega\\sin\\theta=-\\omega y</span><span class=\"fl-display\">v_y=r\\omega\\cos\\theta=\\omega x.</span><p>At a point on the positive <span class=\"fl-inline\">x</span> axis this predicts upward motion, checking the sign.</p>",
  "other": {
   "A": "<p>These components point radially outward, not tangent to a circle.</p>",
   "C": "<p>This is the velocity for the opposite, clockwise sign convention.</p>",
   "D": "<p>These components point opposite the radius and describe contraction rather than rigid rotation.</p>"
  }
 },
 "MCQ-14": {
  "answer": "C",
  "page": 6,
  "why": "<p>In a small positive rotation the application point moves by <span class=\"fl-inline\">(-y\\,d\\theta,x\\,d\\theta)</span>. Calculate the work.</p><span class=\"fl-display\">dW=F_x(-y\\,d\\theta)+F_y(x\\,d\\theta)</span><span class=\"fl-display\">=(xF_y-yF_x)\\,d\\theta</span><p>Comparing with <span class=\"fl-inline\">dW=\\tau\\,d\\theta</span> gives the signed torque. The units are force times distance.</p>",
  "other": {
   "A": "<p>This dot product is largest for a radial outward force, whose line of action actually passes through the pivot.</p>",
   "B": "<p>Try an upward force at positive <span class=\"fl-inline\">x</span>. This sign would call its counterclockwise torque negative.</p>",
   "D": "<p>At positive <span class=\"fl-inline\">y</span>, a rightward force gives a clockwise torque. Its contribution needs a minus sign.</p>"
  }
 },
 "MCQ-15": {
  "answer": "A",
  "page": 6,
  "why": "<p>Draw the line through the point along the force. It passes through the axis, so the perpendicular distance is zero. Equivalently the angle between the outward radius and the force is <span class=\"fl-inline\">\\pi</span>.</p><span class=\"fl-display\">|\\tau|=rF\\sin\\pi=0</span><p>The same force can still supply the inward acceleration needed for a circular path.</p>",
  "other": {
   "B": "<p>The positive maximum requires a force tangent to the circle in the positive direction of rotation.</p>",
   "C": "<p>Pointing inward specifies a radial direction. A negative maximum would require a clockwise tangential push.</p>",
   "D": "<p>No component of a radial force acts along the tangent. A half-maximum torque needs a tangential component <span class=\"fl-inline\">F/2</span>.</p>"
  }
 },
 "MCQ-16": {
  "answer": "D",
  "page": 7,
  "why": "<p>Extend the line in both directions if necessary. The right triangle with hypotenuse <span class=\"fl-inline\">r</span> and angle <span class=\"fl-inline\">\\phi</span> between the force and radius gives</p><span class=\"fl-display\">\\ell=r\\sin\\phi,\\qquad 0\\le\\phi\\le\\pi.</span><p>Sliding the application point along that same line changes <span class=\"fl-inline\">r</span> and the angle but preserves their product <span class=\"fl-inline\">r\\sin\\phi</span>.</p>",
  "other": {
   "A": "<p>This radius equals the lever arm only for a force perpendicular to it. A radial force can act far from the pivot with zero lever arm.</p>",
   "B": "<p>The parallel projection would give <span class=\"fl-inline\">r|\\cos\\phi|</span>, largest for a force through the pivot.</p>",
   "C": "<p>The traveled arc depends on how far the body turns. A stationary wrench already has a lever arm.</p>"
  }
 },
 "MCQ-17": {
  "answer": "B",
  "page": 7,
  "why": "<p>The magnitude of a moment equals the force times its perpendicular distance from the axis. A perpendicular force here has the full radius as its lever arm.</p><span class=\"fl-display\">|\\tau|=rF\\sin90^\\circ</span><span class=\"fl-display\">=(0.50\\,\\mathrm m)(20\\,\\mathrm N)=10\\,\\mathrm{N\\,m}.</span><p>At the same radius a force along the radius would have zero torque.</p>",
  "other": {
   "A": "<p>Forty results from dividing force by radius, which is not the torque formula.</p>",
   "C": "<p>Adding force and distance is dimensionally meaningless.</p>",
   "D": "<p>Torque would vanish only if the force were radial or applied at the axis.</p>"
  }
 },
 "MCQ-18": {
  "answer": "A",
  "page": 7,
  "why": "<p>For the center of mass to stay at rest, both Cartesian force sums must vanish. Rotation also has to stay absent.</p><span class=\"fl-display\">\\sum F_x=0,\\qquad\\sum F_y=0,\\qquad\\sum\\tau_O=0.</span><p>Once the resultant force vanishes, the total torque has the same value about every origin. A single moment balance therefore suffices.</p>",
  "other": {
   "B": "<p>A couple has no net force and can still start a rotation.</p>",
   "C": "<p>A single force through <span class=\"fl-inline\">O</span> gives zero moment there and still accelerates the center of mass.</p>",
   "D": "<p>A vertical resultant through <span class=\"fl-inline\">O</span> would satisfy both proposed tests and move the body vertically.</p>"
  }
 },
 "MCQ-19": {
  "answer": "D",
  "page": 7,
  "why": "<p>A force <span class=\"fl-inline\">\\mathbf F</span> at point 1 and <span class=\"fl-inline\">-\\mathbf F</span> at point 2 add to zero. Their moments about a common origin add to</p><span class=\"fl-display\">\\boldsymbol\\tau=(\\mathbf r_1-\\mathbf r_2)\\times\\mathbf F.</span><p>Its magnitude is <span class=\"fl-inline\">Fd</span>, where <span class=\"fl-inline\">d</span> is the perpendicular separation of their lines of action. The couple can turn the body without accelerating its center of mass.</p>",
  "other": {
   "A": "<p>Equal opposite forces cancel net force rather than producing one.</p>",
   "B": "<p>Separated lines of action prevent their torques from canceling; a couple is designed to twist.</p>",
   "C": "<p>Net force remains zero even though torque is nonzero.</p>"
  }
 },
 "MCQ-20": {
  "answer": "A",
  "page": 8,
  "why": "<p>Shift the origin by <span class=\"fl-inline\">\\mathbf d</span>. Each force then has moment arm <span class=\"fl-inline\">\\mathbf r_i-\\mathbf d</span>, so the summed torque changes by</p><span class=\"fl-display\">\\boldsymbol\\tau'-\\boldsymbol\\tau=-\\mathbf d\\times\\sum_i\\mathbf F_i.</span><p>The given zero resultant makes this correction vanish. A force couple shows that the common torque can still be nonzero.</p>",
  "other": {
   "B": "<p>Equal and opposite forces on separate parallel lines produce the same nonzero couple about either origin.</p>",
   "C": "<p>The correction uses the vector sum of the forces. Adding magnitudes discards the cancellation between opposing forces.</p>",
   "D": "<p>Individual moments may change signs. Their sum changes by a term proportional to the net force, which here vanishes.</p>"
  }
 },
 "MCQ-21": {
  "answer": "C",
  "page": 8,
  "why": "<p>The angular momentum component along the axis is <span class=\"fl-inline\">I\\omega</span>. Differentiate at fixed <span class=\"fl-inline\">I</span> and use the torque law.</p><span class=\"fl-display\">\\tau=\\frac{d(I\\omega)}{dt}=I\\alpha,\\qquad\\alpha=\\frac{\\tau}{I}.</span><p>For a time interval <span class=\"fl-inline\">T</span> the spin rate therefore changes by <span class=\"fl-inline\">\\tau T/I</span>, including its sign.</p>",
  "other": {
   "A": "<p>The reciprocal has units of time squared. At fixed torque it also predicts that greater inertia makes the acceleration larger.</p>",
   "B": "<p>Increasing the inertia at fixed torque reduces the change in spin rate per second. This product grows with inertia.</p>",
   "D": "<p>A rotor can accelerate from rest with a finite torque. Dividing by the initial angular velocity would then be undefined.</p>"
  }
 },
 "MCQ-22": {
  "answer": "B",
  "page": 8,
  "why": "<p>The small amount of work done by a fixed-axis torque is <span class=\"fl-inline\">dW=\\tau\\,d\\theta</span>. Divide by the time interval to obtain the instantaneous power.</p><span class=\"fl-display\">P=\\frac{dW}{dt}=\\tau\\frac{d\\theta}{dt}=\\tau\\omega.</span><p>A braking torque gives negative power when it opposes the rotation.</p>",
  "other": {
   "A": "<p>At fixed torque, turning twice as fast means twice as much work per second. Division would predict half the power.</p>",
   "C": "<p>Squaring the acceleration loses the sign needed for a braking torque. The units would also be <span class=\"fl-inline\">\\mathrm{kg\\,m^2\\,s^{-4}}</span>.</p>",
   "D": "<p>For constant torque and displacement <span class=\"fl-inline\">\\theta</span>, this gives the work over the turn. Power requires the rate of that work.</p>"
  }
 },
 "MCQ-23": {
  "answer": "A",
  "page": 8,
  "why": "<p>Torque measures a force's turning effect about an axis. Energy transferred by rotation is a scalar obtained by accumulating the signed torque through the angle turned.</p><span class=\"fl-display\">W=\\int_{\\theta_i}^{\\theta_f}\\tau\\,d\\theta</span><p>For the stationary bolt <span class=\"fl-inline\">d\\theta=0</span> throughout. A constant <span class=\"fl-inline\">6\\,\\mathrm{N\\,m}</span> torque would transfer <span class=\"fl-inline\">3\\,\\mathrm J</span> if the bolt instead moved half a radian in the direction of the torque.</p>",
  "other": {
   "B": "<p>The lever arm still multiplies the force while the wrench is held still. Its length contributes the meter.</p>",
   "C": "<p>Work per second is <span class=\"fl-inline\">\\tau\\omega</span> and the angular speed of this bolt is zero.</p>",
   "D": "<p>The ideal bolt is stationary. No displacement is available for either applied force to do work on it.</p>"
  }
 },
 "MCQ-24": {
  "answer": "D",
  "page": 9,
  "why": "<p>For a rigid wheel rotating about its fixed symmetry axis, <span class=\"fl-inline\">L=I\\omega</span> with constant <span class=\"fl-inline\">I</span>. Differentiate to get <span class=\"fl-inline\">\\tau=I\\alpha</span>, then solve.</p><span class=\"fl-display\">\\alpha=\\frac{6.0\\,\\mathrm{N\\,m}}{2.0\\,\\mathrm{kg\\,m^2}}</span><span class=\"fl-display\">=3.0\\,\\mathrm{rad/s^2}.</span><p>A newton-meter divided by a kilogram-meter squared leaves inverse seconds squared, as required for angular acceleration.</p>",
  "other": {
   "A": "<p>Multiplying the given numbers gives <span class=\"fl-inline\">12</span>. The torque is already the product <span class=\"fl-inline\">I\\alpha</span>, so solving for <span class=\"fl-inline\">\\alpha</span> requires division by <span class=\"fl-inline\">I</span>.</p>",
   "B": "<p>This number is <span class=\"fl-inline\">I/\\tau</span>, with units of seconds squared. The acceleration must have inverse seconds squared.</p>",
   "C": "<p>The factor <span class=\"fl-inline\">1/2</span> in rotational kinetic energy does not appear in <span class=\"fl-inline\">\\tau=I\\alpha</span>. This rate would account for only <span class=\"fl-inline\">3.0\\,\\mathrm{N\\,m}</span>.</p>"
  }
 },
 "MCQ-25": {
  "answer": "C",
  "page": 9,
  "why": "<p>Resolve momentum along the tangent <span class=\"fl-inline\">\\hat{\\boldsymbol\\phi}=(-y,x)/r</span> for <span class=\"fl-inline\">r&gt;0</span>. Multiplying that component by the radius removes the denominator.</p><span class=\"fl-display\">L_z=r\\,\\mathbf p\\cdot\\hat{\\boldsymbol\\phi}=xp_y-yp_x.</span><p>The component expression also gives zero at the origin, where the lever arm vanishes.</p>",
  "other": {
   "A": "<p>This is the dot product with position. It vanishes for circular motion, precisely where all the momentum contributes to angular momentum.</p>",
   "B": "<p>A particle moving upward at positive <span class=\"fl-inline\">x</span> has positive angular momentum. This expression gives the opposite sign.</p>",
   "D": "<p>This is the moment of the force. It gives the rate of change of the angular momentum.</p>"
  }
 },
 "MCQ-26": {
  "answer": "B",
  "page": 9,
  "why": "<p>Take the positive tangent in the direction of increasing polar angle. Write <span class=\"fl-inline\">\\mathbf p=p_r\\hat{\\mathbf r}+p_\\phi\\hat{\\boldsymbol\\phi}</span> and cross it with <span class=\"fl-inline\">r\\hat{\\mathbf r}</span>.</p><span class=\"fl-display\">L_z=rp_r(0)+rp_\\phi(1)=rp_\\phi.</span><p>The radial part affects the distance from the origin but sweeps no area by itself.</p>",
  "other": {
   "A": "<p>A radial component has its line of action through the origin and gives zero moment even if the particle moves rapidly.</p>",
   "C": "<p>This works at a point on the positive <span class=\"fl-inline\">x</span> axis. At a point on the positive <span class=\"fl-inline\">y</span> axis that same component is radial.</p>",
   "D": "<p>A magnitude cannot distinguish clockwise from counterclockwise motion. It also includes any radial momentum.</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 9,
  "why": "<p>The velocity is <span class=\"fl-inline\">v\\hat{\\mathbf r}</span>, so both position and momentum point along the same line. Their cross product is</p><span class=\"fl-display\">\\mathbf L=r\\hat{\\mathbf r}\\times mv\\hat{\\mathbf r}=\\mathbf0.</span><p>The statement is about the specified origin. An observer using a different origin off that line can find a nonzero angular momentum.</p>",
  "other": {
   "B": "<p>This is the positive value for motion perpendicular to the radius in the counterclockwise sense.</p>",
   "C": "<p>A negative value of this magnitude needs clockwise tangential motion. Outward motion is radial.</p>",
   "D": "<p>The factor of one half belongs in the area formula. A purely radial displacement sweeps zero area even before multiplying by that factor.</p>"
  }
 },
 "MCQ-28": {
  "answer": "C",
  "page": 9,
  "why": "<p>Differentiate <span class=\"fl-inline\">\\mathbf L=\\mathbf r\\times\\mathbf p</span> using the product rule. Since <span class=\"fl-inline\">\\mathbf p=m\\mathbf v</span>, the first cross product vanishes.</p><span class=\"fl-display\">\\dot{\\mathbf L}=\\mathbf v\\times\\mathbf p+\\mathbf r\\times\\dot{\\mathbf p}</span><span class=\"fl-display\">=\\mathbf r\\times\\mathbf F=\\boldsymbol\\tau</span><p>Taking the component perpendicular to the plane gives the instantaneous signed relation. Integrating it over time gives the finite change in angular momentum.</p>",
  "other": {
   "A": "<p>A particle with constant nonzero <span class=\"fl-inline\">L</span> has zero torque. Dividing its current angular momentum by elapsed time would predict a spurious torque.</p>",
   "B": "<p>This quotient is the average torque over the interval. For a rising torque its average is lower than the final value.</p>",
   "D": "<p>Multiplying by the spin rate can give a nonzero product during uniform circular motion, even though <span class=\"fl-inline\">L</span> is constant.</p>"
  }
 },
 "MCQ-29": {
  "answer": "D",
  "page": 10,
  "why": "<p>In the derivative of <span class=\"fl-inline\">L=xp_y-yp_x</span>, differentiating the position factors produces</p><span class=\"fl-display\">v_xp_y-v_yp_x=m(v_xv_y-v_yv_x)=0.</span><p>Momentum is parallel to velocity. The remaining terms differentiate momentum and give <span class=\"fl-inline\">xF_y-yF_x</span>, exactly the torque about the chosen origin.</p>",
  "other": {
   "A": "<p>The cancellation holds at arbitrary <span class=\"fl-inline\">x,y</span>, including an orbit that never reaches the origin.</p>",
   "B": "<p>The terms in question depend on velocity and momentum. A force parallel to the velocity would give the same cancellation.</p>",
   "C": "<p>The terms with <span class=\"fl-inline\">\\dot p_x,\\dot p_y</span> can be nonzero. They supply the torque even while the position-derivative terms cancel.</p>"
  }
 },
 "MCQ-30": {
  "answer": "C",
  "page": 10,
  "why": "<p>The position used in the new cross product is the displacement from the new origin to the particle.</p><span class=\"fl-display\">\\mathbf L'=(\\mathbf r-\\mathbf d)\\times\\mathbf p</span><span class=\"fl-display\">=\\mathbf L-\\mathbf d\\times\\mathbf p</span><p>For instance, move the origin onto the straight line through the particle parallel to <span class=\"fl-inline\">\\mathbf p</span>. The revised lever arm is zero, so the new angular momentum vanishes.</p>",
  "other": {
   "A": "<p>Momentum is the same, but the lever arm in <span class=\"fl-inline\">\\mathbf r\\times\\mathbf p</span> changes for a transverse shift.</p>",
   "B": "<p>Moving the origin forward subtracts <span class=\"fl-inline\">\\mathbf d</span> from the old position vector. Adding it would move the particle instead.</p>",
   "D": "<p>A shift parallel to momentum leaves angular momentum unchanged. It could have been nonzero to begin with.</p>"
  }
 },
 "MCQ-31": {
  "answer": "C",
  "page": 10,
  "why": "<p>Write a central force as a scalar radial component times the radial unit vector. The moment about the center is then</p><span class=\"fl-display\">\\boldsymbol\\tau=r\\hat{\\mathbf r}\\times F_r\\hat{\\mathbf r}=\\mathbf0.</span><p>Both attraction and repulsion give the same zero torque. The particle can still accelerate and change its linear momentum.</p>",
  "other": {
   "A": "<p>A central spring force proportional to radius also has zero moment. The distance law alone does not determine the direction.</p>",
   "B": "<p>A perpendicular force gives the largest possible torque magnitude for a given radius and force.</p>",
   "D": "<p>On an eccentric orbit the force does work as the radius changes. The torque can still vanish at every point.</p>"
  }
 },
 "MCQ-32": {
  "answer": "A",
  "page": 10,
  "why": "<p>Over a short interval <span class=\"fl-inline\">dt</span>, only the transverse displacement contributes to the area of the swept triangle. Use the magnitude <span class=\"fl-inline\">L=mr v_\\perp</span>.</p><span class=\"fl-display\">dA=\\tfrac12 r v_\\perp\\,dt,\\qquad \\frac{dA}{dt}=\\frac{L}{2m}</span><p>The force has zero torque about its center, keeping <span class=\"fl-inline\">L</span> constant. The resulting constant area rate applies to any central force, including gravity.</p>",
  "other": {
   "B": "<p>The planet's speed varies around the orbit. The conserved mechanical energy includes a position-dependent potential term.</p>",
   "C": "<p>Near the center the planet sweeps a shorter radius through a larger angle per second. Its transverse speed must increase.</p>",
   "D": "<p>An eccentric orbit has distinct closest and farthest distances. The equal-area rule holds at both.</p>"
  }
 },
 "MCQ-33": {
  "answer": "B",
  "page": 11,
  "why": "<p>During <span class=\"fl-inline\">dt</span> the radius sweeps a narrow triangle of height <span class=\"fl-inline\">r</span> and transverse base <span class=\"fl-inline\">v_\\perp dt</span>. Since <span class=\"fl-inline\">L=mrv_\\perp</span> in magnitude,</p><span class=\"fl-display\">\\frac{dA}{dt}=\\tfrac12rv_\\perp=\\frac{L}{2m}.</span><p>The central force exerts zero torque, so this area rate is constant.</p>",
  "other": {
   "A": "<p>This equals radius times transverse speed. The infinitesimal triangle occupies half the corresponding parallelogram.</p>",
   "C": "<p>For a circular orbit this would predict <span class=\"fl-inline\">4\\pi r^2</span> in one revolution. The actual disk has area <span class=\"fl-inline\">\\pi r^2</span>.</p>",
   "D": "<p>This expression has units of time per area. The requested rate has units of area per time.</p>"
  }
 },
 "MCQ-34": {
  "answer": "C",
  "page": 11,
  "why": "<p>Integrate the torque law from the start of the interval to any later time within it.</p><span class=\"fl-display\">L_z(t)-L_z(t_0)=\\int_{t_0}^t\\tau_{\\rm ext,z}\\,dt'=0</span><p>The initial value is carried through the interval. Torques perpendicular to this axis can still change other angular momentum components.</p>",
  "other": {
   "A": "<p>A flywheel already spinning in an ideal bearing can retain nonzero angular momentum without an applied torque.</p>",
   "B": "<p>A skater can increase inertia and slow down while the product <span class=\"fl-inline\">I\\omega</span> stays fixed.</p>",
   "D": "<p>The energy of a rotor involves an extra factor of angular speed, <span class=\"fl-inline\">K=L\\omega/2</span>, and has different units.</p>"
  }
 },
 "MCQ-35": {
  "answer": "D",
  "page": 11,
  "why": "<p>The instantaneous rate of change of angular momentum is the external torque. Accumulate the signed areas on a torque-time graph.</p><span class=\"fl-display\">\\Delta L=\\int_{t_i}^{t_f}\\tau_{\\rm ext}(t)\\,dt</span><p>For <span class=\"fl-inline\">+4\\,\\mathrm{N\\,m}</span> over <span class=\"fl-inline\">2\\,\\mathrm s</span> and <span class=\"fl-inline\">-3\\,\\mathrm{N\\,m}</span> over <span class=\"fl-inline\">1\\,\\mathrm s</span>, the result is <span class=\"fl-inline\">(8-3)\\,\\mathrm{N\\,m\\,s}=5\\,\\mathrm{kg\\,m^2/s}</span>.</p>",
  "other": {
   "A": "<p>A freely spinning rotor has nonzero <span class=\"fl-inline\">L</span> and zero angular impulse. Integrating that <span class=\"fl-inline\">L</span> would give a nonzero result.</p>",
   "B": "<p>This area on a spin-rate graph is angular displacement, measured in radians.</p>",
   "C": "<p>Integrating torque over angle gives work. A brake can exert appreciable angular impulse during a small angular displacement.</p>"
  }
 },
 "MCQ-36": {
  "answer": "A",
  "page": 11,
  "why": "<p>Let <span class=\"fl-inline\">\\mathbf F</span> act on particle 1 and <span class=\"fl-inline\">-\\mathbf F</span> on particle 2. Combine their moments before using the direction of the force.</p><span class=\"fl-display\">\\boldsymbol\\tau_{\\rm pair}=(\\mathbf r_1-\\mathbf r_2)\\times\\mathbf F</span><p>The separation is parallel to the force line, so this product vanishes. Equal and opposite forces on distinct parallel lines would cancel in the force sum while leaving a moment.</p>",
  "other": {
   "B": "<p>Two orbiting masses can each carry angular momentum about their common center. Their mutual torques still sum to zero.</p>",
   "C": "<p>Opposite forces perpendicular to the separation would form a couple and produce a nonzero total moment.</p>",
   "D": "<p>The torque sum depends on the difference between the two positions. A common shift of origin cancels from that difference.</p>"
  }
 },
 "MCQ-37": {
  "answer": "C",
  "page": 12,
  "why": "<p>The skater starts with nonzero angular momentum. Negligible external angular impulse keeps it constant during the change of shape.</p><span class=\"fl-display\">I_1\\omega_1=I_2\\omega_2</span><span class=\"fl-display\">\\frac{\\omega_2}{\\omega_1}=\\frac{I_1}{I_2}.</span><p>Halving the inertia, for instance, doubles the final angular speed.</p>",
  "other": {
   "A": "<p>Decreasing both factors in <span class=\"fl-inline\">I\\omega</span> would remove angular momentum. That requires an external angular impulse.</p>",
   "B": "<p>With constant angular speed a smaller inertia would reduce <span class=\"fl-inline\">L</span> in direct proportion.</p>",
   "D": "<p>That scaling would keep <span class=\"fl-inline\">\\tfrac12 I\\omega^2</span> constant. The skater's muscles can transfer energy to the rotation.</p>"
  }
 },
 "MCQ-38": {
  "answer": "B",
  "page": 12,
  "why": "<p>Express the angular speed of a fixed-axis rotor in terms of its angular momentum, <span class=\"fl-inline\">\\omega=L/I</span>. Substitution gives</p><span class=\"fl-display\">K=\\tfrac12 I\\left(\\frac{L}{I}\\right)^2=\\frac{L^2}{2I}.</span><p>At fixed nonzero <span class=\"fl-inline\">L</span>, reducing <span class=\"fl-inline\">I</span> increases <span class=\"fl-inline\">K</span>. For a skater, muscles do work during the inward pull.</p>",
  "other": {
   "A": "<p>This equals <span class=\"fl-inline\">I\\omega^2</span>. The energy sum over the moving mass elements contains the factor <span class=\"fl-inline\">1/2</span>.</p>",
   "C": "<p>This expression has units of inverse energy and increases with <span class=\"fl-inline\">I</span> for fixed <span class=\"fl-inline\">L</span>.</p>",
   "D": "<p>Halving the inertia doubles the angular speed at fixed <span class=\"fl-inline\">L</span>. The product <span class=\"fl-inline\">L\\omega/2</span> therefore doubles.</p>"
  }
 },
 "MCQ-39": {
  "answer": "D",
  "page": 12,
  "why": "<p>Compare the initial and final rigid poses at the same angular momentum. With <span class=\"fl-inline\">I_2&lt;I_1</span> the change in rotational energy is positive.</p><span class=\"fl-display\">\\Delta K=\\frac{L^2}{2}\\left(\\frac1{I_2}-\\frac1{I_1}\\right)&gt;0</span><p>The muscular pull does work while the arms move inward. Chemical energy decreases, with some also going to heat. The rotational energy alone is free to change.</p>",
  "other": {
   "A": "<p>Internal forces redistribute angular momentum among body parts. The skater's total angular momentum about the vertical stays fixed.</p>",
   "B": "<p>The problem fixes the gravitational potential energy. Gravity therefore supplies no net energy over the pull.</p>",
   "C": "<p>A stationary contact point has zero velocity and the contact force supplies no power there.</p>"
  }
 },
 "MCQ-40": {
  "answer": "A",
  "page": 12,
  "why": "<p>Take the putty and turntable together. Let <span class=\"fl-inline\">I</span> be the turntable's inertia and <span class=\"fl-inline\">m</span> the mass of the small lump at radius <span class=\"fl-inline\">r</span>. The axial angular impulse from outside is negligible.</p><span class=\"fl-display\">I\\omega_i=(I+mr^2)\\omega_f</span><span class=\"fl-display\">\\frac{\\omega_f}{\\omega_i}=\\frac{I}{I+mr^2}</span><p>The same fraction of the original turntable rotational energy remains as rotation of the joined system. The missing rotational energy went into the inelastic capture.</p>",
  "other": {
   "B": "<p>The putty and rim have different tangential velocities before contact. Sticking removes their relative motion and converts part of the kinetic energy into deformation and heat.</p>",
   "C": "<p>The putty acquires angular momentum on the rim. With zero initial axial angular momentum it must draw this from the spinning turntable, slowing it.</p>",
   "D": "<p>Contact exerts an angular impulse on the putty and an equal opposite one on the turntable. These cancel only for the combined system.</p>"
  }
 },
 "MCQ-41": {
  "answer": "B",
  "page": 12,
  "why": "<p>The disk has a single angular velocity about its fixed axis. Each mass element contributes angular momentum proportional to that rate, giving</p><span class=\"fl-display\">L=I\\omega=(0.50)(8.0)\\,\\mathrm{kg\\,m^2/s}</span><span class=\"fl-display\">=4.0\\,\\mathrm{kg\\,m^2/s}.</span><p>Doubling the angular speed at the same inertia would double this value.</p>",
  "other": {
   "A": "<p>Sixteen is the rotational kinetic energy in joules, not angular momentum.</p>",
   "C": "<p>Adding inertia and angular speed has no physical meaning.</p>",
   "D": "<p>This divides inertia by angular speed, the wrong dependence.</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 13,
  "why": "<p>Rotational energy depends on the square of angular speed. Square the speed first, then multiply by half the disk's moment of inertia.</p><span class=\"fl-display\">K=\\tfrac12 I\\omega^2</span><span class=\"fl-display\">=\\tfrac12(0.50)(8.0)^2\\,\\mathrm J=16\\,\\mathrm J.</span><p>The same result follows from <span class=\"fl-inline\">K=L\\omega/2</span> with <span class=\"fl-inline\">L=4.0\\,\\mathrm{kg\\,m^2/s}</span>.</p>",
  "other": {
   "A": "<p>Omitting one power of angular speed gives the numerical value two but leaves the units of angular momentum.</p>",
   "B": "<p>The product <span class=\"fl-inline\">I\\omega^2</span> gives <span class=\"fl-inline\">32\\,\\mathrm J</span>. The energy is half that product because the angular speed grows from zero when the disk spins up.</p>",
   "D": "<p>Multiplying <span class=\"fl-inline\">I</span> by <span class=\"fl-inline\">\\omega</span> gives the angular momentum <span class=\"fl-inline\">4.0\\,\\mathrm{kg\\,m^2/s}</span>. Multiplying by another factor of <span class=\"fl-inline\">\\omega/2</span> yields the energy.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 13,
  "why": "<p>Angular impulse equals the signed area under the torque-time graph. The torque is constant during the stated interval, so the area is rectangular.</p><span class=\"fl-display\">\\Delta L=\\tau\\Delta t=(-2.0)(3.0)\\,\\mathrm{N\\,m\\,s}</span><span class=\"fl-display\">=-6.0\\,\\mathrm{kg\\,m^2/s}.</span><p>The minus sign records the direction of the change. Finding the final angular momentum also requires its initial value.</p>",
  "other": {
   "B": "<p>This has the right magnitude but ignores the negative braking sign.</p>",
   "C": "<p>Dividing torque by time does not give angular impulse.</p>",
   "D": "<p>A nonzero torque acting for finite time changes angular momentum.</p>"
  }
 },
 "MCQ-44": {
  "answer": "C",
  "page": 13,
  "why": "<p>The pin force can be hard to measure over a short collision. At the pin its position relative to the chosen origin is zero at every instant.</p><span class=\"fl-display\">\\int\\mathbf r_{\\rm pin}\\times\\mathbf F_{\\rm pin}\\,dt=\\mathbf0</span><p>This removes one unknown angular impulse. For the bar and projectile together, still check for other external moments, such as gravity or a bearing couple.</p>",
  "other": {
   "A": "<p>The pin can deliver a large impulse to prevent translation of the attachment point. Changing the origin leaves the forces intact.</p>",
   "B": "<p>A projectile can stick or deform the bar. Moving the reference point cannot reverse those internal energy transfers.</p>",
   "D": "<p>Every mass element away from the pin contributes <span class=\"fl-inline\">r^2\\,dm</span> to the moment of inertia about that pin.</p>"
  }
 },
 "MCQ-45": {
  "answer": "B",
  "page": 13,
  "why": "<p>Use the position of the application point relative to each origin. The radius from the pin vanishes, while the radius from the center is perpendicular to the force.</p><span class=\"fl-display\">\\tau_{\\rm pin}=0,\\qquad |\\tau_{\\rm CM}|=dF.</span><p>The force itself enters the linear momentum equation in either description. Changing the origin changes only how its moment is calculated.</p>",
  "other": {
   "A": "<p>The distance <span class=\"fl-inline\">d</span> is measured from the center of mass. The lever arm about the pin itself is zero.</p>",
   "C": "<p>Every external force enters <span class=\"fl-inline\">M\\mathbf a_{\\rm CM}=\\sum\\mathbf F</span>, including the pin reaction.</p>",
   "D": "<p>Here the force is horizontal and the center-to-pin radius is vertical. The lever arm about the center is the full distance <span class=\"fl-inline\">d</span>.</p>"
  }
 },
 "MCQ-46": {
  "answer": "D",
  "page": 14,
  "why": "<p>Compare the endpoints using the conserved component <span class=\"fl-inline\">L=I\\omega</span> for each rigid configuration.</p><span class=\"fl-display\">I_1\\omega_1=2I_1\\omega_2,\\qquad \\omega_2=\\frac{\\omega_1}{2}</span><p>The rotational energy <span class=\"fl-inline\">L^2/(2I)</span> then falls to half its initial value. This gives a separate check on the change in angular speed.</p>",
  "other": {
   "A": "<p>Doubling both inertia and spin rate would quadruple angular momentum.</p>",
   "B": "<p>This would conserve rotational kinetic energy. Shape changes can exchange that energy with internal energy.</p>",
   "C": "<p>Keeping the spin rate unchanged when inertia doubles would require twice the angular momentum.</p>"
  }
 },
 "MCQ-47": {
  "answer": "A",
  "page": 14,
  "why": "<p>For rigid rotation about a fixed axis, every marker sweeps the same angle during the same time. Each off-axis marker should therefore satisfy</p><span class=\"fl-display\">\\frac{v_i}{r_i}=|\\omega|.</span><p>A reproducible disagreement beyond measurement uncertainty rules out the common rotation model. Larger linear speed at larger radius is expected.</p>",
  "other": {
   "B": "<p>The rigid-disk relation <span class=\"fl-inline\">v=r|\\omega|</span> predicts a larger linear speed for an outer marker.</p>",
   "C": "<p>Equal angular velocities keep the angles between the radii fixed, as required for rigid rotation.</p>",
   "D": "<p>Their directions of motion turn continuously. Inward acceleration <span class=\"fl-inline\">r\\omega^2</span> is expected even for a perfectly rigid disk.</p>"
  }
 },
 "MCQ-48": {
  "answer": "B",
  "page": 14,
  "why": "<p>For the wheel alone, a resisting bearing torque is external. With positive initial spin and a constant opposing torque of magnitude <span class=\"fl-inline\">b</span>,</p><span class=\"fl-display\">\\Delta L_z=-b\\,\\Delta t</span><p>until the wheel stops. Including the support moves that interaction inside the system. Any torque from the ground on the enlarged system then needs its own accounting.</p>",
  "other": {
   "A": "<p>Even with constant <span class=\"fl-inline\">I</span> the product <span class=\"fl-inline\">I\\omega</span> falls as the bearing torque slows the wheel.</p>",
   "C": "<p>One torque acts on the wheel, the other on the bearing. Only the first belongs in the wheel's balance.</p>",
   "D": "<p>Energy loss integrates power <span class=\"fl-inline\">\\tau\\omega</span>. Angular momentum change integrates torque <span class=\"fl-inline\">\\tau</span>, so the spin rate matters to their relation.</p>"
  }
 },
 "MCQ-49": {
  "answer": "C",
  "page": 14,
  "why": "<p>Keep the spin direction fixed, vary the applied torque, and measure acceleration at comparable speeds. The net torque is the applied torque minus the resistance.</p><span class=\"fl-display\">I\\alpha=\\tau_{\\rm app}-b,\\qquad \\alpha=\\frac{\\tau_{\\rm app}}{I}-\\frac bI</span><p>The slope determines inertia. The horizontal crossing at zero acceleration gives <span class=\"fl-inline\">b</span>. Curved residuals or a drift with speed would call the constant-resistance model into question.</p>",
  "other": {
   "A": "<p>This describes the inverse plot of applied torque against acceleration, since <span class=\"fl-inline\">\\tau_{\\rm app}=I\\alpha+b</span>.</p>",
   "B": "<p>A coasting rotor at zero applied torque still decelerates at <span class=\"fl-inline\">-b/I</span>. A zero intercept ignores the bearing losses.</p>",
   "D": "<p>The positive intercept would predict that the bearing speeds up a freely coasting rotor. The resisting torque enters with a minus sign.</p>"
  }
 },
 "MCQ-50": {
  "answer": "A",
  "page": 15,
  "why": "<p>Add the particle equations. For paired central internal forces, their sum and their total moment both vanish. The remaining balances are</p><span class=\"fl-display\">M\\mathbf a_{\\rm CM}=\\sum\\mathbf F_{\\rm ext}</span><span class=\"fl-display\">\\frac{d\\mathbf L_{\\rm CM}}{dt}=\\sum\\boldsymbol\\tau_{\\rm ext,CM}.</span><p>A force applied through the center illustrates translation with zero moment. A couple illustrates a moment with zero resultant force.</p>",
  "other": {
   "B": "<p>A pure couple has zero net force but a nonzero moment. Moving every force to the center erases that information.</p>",
   "C": "<p>Newtonian internal force pairs cancel in the vector sum. Summing magnitudes instead would turn internal stresses into a spurious resultant.</p>",
   "D": "<p>Energy supplies one scalar. It cannot determine the directions of either the resultant force or its moment.</p>"
  }
 },
 "FRQ-01": {
  "page": 19,
  "why": "<p><b>(a)</b> The total mass is</p><span class=\"fl-display\">M=(2.0+3.0+5.0)\\,\\mathrm{kg}=10.0\\,\\mathrm{kg}</span><p>The mass-weighted coordinates are</p><span class=\"fl-display\">X=\\frac{2(0)+3(4.0)+5(0)}{10}\\,\\mathrm{m}=1.20\\,\\mathrm{m},\\quad  Y=\\frac{2(0)+3(0)+5(3.0)}{10}\\,\\mathrm{m}=1.50\\,\\mathrm{m}</span><p>Thus <b><i>R</i></b><i><sub>CM</sub>=(1.20,1.50) m</i>. The result lies inside the triangle of particle positions and is pulled most strongly toward the <i>5.0 kg</i> mass.</p><p><b>(b)</b> Total momentum is</p><span class=\"fl-display\">\\mathbf P=2(1,0)+3(0,2)+5(-1,1)=(-3,11)\\,\\mathrm{kg\\,m/s}</span><p>Therefore</p><span class=\"fl-display\">\\mathbf V_\\mathrm{CM}=\\frac{\\mathbf P}M=(-0.300,1.10)\\,\\mathrm{m/s}</span><p><b>(c)</b> Only the net external force determines center-of-mass acceleration:</p><span class=\"fl-display\">\\mathbf a_\\mathrm{CM}=\\frac{(20,-10)}{10}\\,\\mathrm{m/s^2}=(2.00,-1.00)\\,\\mathrm{m/s^2}</span><p><b>(d)</b> Internal forces can change individual particle velocities, separations, rotation, vibration, and internal kinetic energy. They cannot change the system's total momentum or center-of-mass acceleration when the chosen particle set is closed and Newtonian internal forces cancel in pairs. Internal rearrangement can change the numerical center-of-mass coordinates relative to a body-fixed marker, but not the inertial motion dictated by the external force.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>1 point total mass; 1 point correct weighted sums; 1 point both coordinates with units</td></tr><tr><th>(b)</th><td>1 point mass-weighted momentum sum; 1 point division by total mass; 1 point correct vector and units</td></tr><tr><th>(c)</th><td>1 point invokes <span class=\"fl-inline\">\\mathbf F_{\\rm ext}=M\\mathbf a_{\\rm CM}</span>; 1 point component calculation; 1 point vector units/signs</td></tr><tr><th>(d)</th><td>1 point distinguishes internal from external effects; 1 point states conserved total momentum condition; 1 point names a valid internal change</td></tr></table></div><p><b>Acceptable alternatives:</b> Component tables or direct weighted-velocity averaging are equivalent. <b>Common errors:</b> Averaging positions or velocities without mass weights; dividing force by one particle's mass; claiming that internal forces vanish individually.</p>"
 },
 "FRQ-02": {
  "page": 20,
  "why": "<p>Resolve the launch velocity:</p><span class=\"fl-display\">v_{0x}=12\\cos35^\\circ\\,\\mathrm{m/s}\\approx9.83\\,\\mathrm{m/s},\\quad  v_{0y}=12\\sin35^\\circ\\,\\mathrm{m/s}\\approx6.88\\,\\mathrm{m/s}</span><p><b>(a)</b> Taking launch position as the origin,</p><span class=\"fl-display\">X(t)=9.83t,\\quad  Y(t)=6.88t-4.90t^2</span><p>These describe the wrench's center of mass even while the wrench rotates.</p><p><b>(b)</b> At the top, <i>V<sub>y</sub>=6.88-9.80t=0</i>, so</p><span class=\"fl-display\">t_\\mathrm{top}\\approx0.702\\,\\mathrm{s},\\quad  H=\\frac{v_{0y}^2}{2g}\\approx2.42\\,\\mathrm{m}</span><p><b>(c)</b> Return to launch height occurs at</p><span class=\"fl-display\">T=\\frac{2v_{0y}}g\\approx1.405\\,\\mathrm{s}</span><p>The range is</p><span class=\"fl-display\">R=v_{0x}T\\approx(9.83)(1.405)\\,\\mathrm{m}\\approx13.8\\,\\mathrm{m}</span><p><b>(d)</b> A marked end has position <b><i>r</i></b><i><sub>end</sub>=</i><b><i>R</i></b><i><sub>CM</sub>+</i><b><i>ρ</i></b><i><sub>end</sub></i>. The first term follows the parabola, while the rotating relative vector makes the marked point loop or oscillate around it. Nonuniform aerodynamic drag is one coupling effect: drag depends on orientation and acts at a center of pressure that may not coincide with the center of mass, so it can alter both translation and rotation.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>1 point resolves velocity; 1 point horizontal function; 1 point vertical function with gravity sign</td></tr><tr><th>(b)</th><td>1 point top condition; 1 point time; 1 point height with units</td></tr><tr><th>(c)</th><td>1 point flight time; 1 point range method; 1 point numerical result and units</td></tr><tr><th>(d)</th><td>1 point CM-plus-relative-position idea; 1 point explains different trajectory; 1 point valid coupling effect</td></tr></table></div><p><b>Acceptable alternatives:</b> The standard range formula earns full credit if its assumptions are stated. <b>Common errors:</b> Applying centripetal acceleration to the center of mass; using <i>12 m s<sup>−1</sup></i> as the horizontal speed; assuming every material point is parabolic.</p>"
 },
 "FRQ-03": {
  "page": 21,
  "why": "<p><b>(a)</b> Choose person plus cart as the system. The track exerts vertical normal forces but no horizontal force, so horizontal total momentum is constant and the horizontal center of mass remains fixed because it starts at rest.</p><p><b>(b)</b> Let the cart move <i>x<sub>c</sub></i> and let the person's displacement relative to the cart be <i>3.00 m</i>. The person's ground displacement is <i>x<sub>p</sub>=x<sub>c</sub>+3.00</i>. Fixed center of mass gives</p><span class=\"fl-display\">240x_c+60(x_c+3.00)=0</span><p>so</p><span class=\"fl-display\">x_c=-0.600\\,\\mathrm{m}</span><p>The cart recoils left.</p><p><b>(c)</b> The person moves</p><span class=\"fl-display\">x_p=(-0.600+3.00)\\,\\mathrm{m}=2.40\\,\\mathrm{m}</span><p>to the right relative to the ground. The relative displacement is not the same as the ground displacement.</p><p><b>(d)</b> With a constant external horizontal friction force <i>f</i> acting for duration <i>T</i>, the center of mass accelerates: <i>a<sub>CM</sub>=f/(300 kg)</i>. If it starts from rest, its displacement is <i>fT<sup>2</sup>/(600 kg)</i>. The internal relative-position constraint still fixes <i>x<sub>p</sub>-x<sub>c</sub>=3.00 m</i>, but both displacements gain the common center-of-mass translation. A numerical answer requires the force direction, magnitude, and walking time.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>1 point system; 1 point external-force inventory; 1 point fixed-CM conclusion</td></tr><tr><th>(b)</th><td>1 point relative displacement relation; 1 point weighted equation; 1 point <i>-0.600 m</i> with direction</td></tr><tr><th>(c)</th><td>1 point combines displacements; 1 point <i>2.40 m</i>; 1 point direction/frame</td></tr><tr><th>(d)</th><td>1 point states CM accelerates; 1 point gives force/mass relation; 1 point explains missing time data or common translation</td></tr></table></div><p><b>Acceptable alternatives:</b> Momentum integration over the walking interval is valid. <b>Common errors:</b> Treating <i>3.00 m</i> as the person's ground displacement; conserving the cart's momentum separately; assigning equal and opposite displacements instead of mass-weighted ones.</p>"
 },
 "FRQ-04": {
  "page": 22,
  "why": "<p><b>(a)</b> Total momentum is</p><span class=\"fl-display\">\\mathbf P=(5,2)+(1,-2)=(6,0)\\,\\mathrm{kg\\,m/s}</span><p>and total mass is <i>2.0 kg</i>. Hence</p><span class=\"fl-display\">\\mathbf V_\\mathrm{CM}=(3,0)\\,\\mathrm{m/s}</span><p><b>(b)</b> The laboratory kinetic energy is</p><span class=\"fl-display\">K=\\frac12 (1)(5^2+2^2)+\\frac12 (1)(1^2+(-2)^2)=(14.5+2.5)\\,\\mathrm{J}=17.0\\,\\mathrm{J}</span><p><b>(c)</b> Center-of-mass translational energy is</p><span class=\"fl-display\">K_\\mathrm{CM}=\\frac12 MV_\\mathrm{CM}^2=\\frac12 (2)(3^2)\\,\\mathrm{J}=9.0\\,\\mathrm{J}</span><p>Therefore the energy relative to the center of mass is <i>K<sub>rel</sub>=17.0-9.0=8.0 J</i>. Directly, the relative velocities are <i>(2,2)</i> and <i>(-2,-2) m s<sup>−1</sup></i>, each contributing <i>4.0 J</i>.</p><p><b>(d)</b> Writing <b><i>v</i></b><i><sub>i</sub>=</i><b><i>V</i></b><i><sub>CM</sub>+</i><b><i>u</i></b><i><sub>i</sub></i> gives <i>Σ m<sub>i</sub></i><b><i>u</i></b><i><sub>i</sub>=0</i>, so cross terms vanish in the energy sum. The <b><i>u</i></b><i><sub>i</sub></i> motions can represent rigid rotation, vibration, impact motion, or random thermal motion. They can exchange energy internally, yet their mass-weighted momentum sum remains zero and therefore does not alter total momentum <i>M</i><b><i>V</i></b><i><sub>CM</sub></i>.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>1 point vector momentum sum; 1 point total mass; 1 point CM velocity</td></tr><tr><th>(b)</th><td>1 point both speed squares; 1 point sum; 1 point <i>17.0 J</i></td></tr><tr><th>(c)</th><td>1 point CM-energy formula; 1 point <i>9.0 J</i>; 1 point <i>8.0 J</i> or direct check</td></tr><tr><th>(d)</th><td>1 point velocity decomposition; 1 point zero weighted relative momentum; 1 point valid internal-motion interpretation</td></tr></table></div><p><b>Acceptable alternatives:</b> A Galilean transformation to the center-of-mass frame is equivalent. <b>Common errors:</b> Adding velocity magnitudes rather than vectors; forgetting the one-half in kinetic energy; calling all relative energy rotational without a rigid-body constraint.</p>"
 },
 "FRQ-05": {
  "page": 24,
  "why": "<p><b>(a)</b> Set <i>ω=ω<sub>0</sub>+α t=0</i>:</p><span class=\"fl-display\">t_\\mathrm{stop}=\\frac{-4.0}{-0.80}\\,\\mathrm{s}=5.00\\,\\mathrm{s}</span><p><b>(b)</b> The angular displacement is</p><span class=\"fl-display\">\\Delta\\theta=\\omega_0t+\\frac12 \\alpha t^2=(4.0)(5.0)+\\frac12 (-0.80)(25)=10.0\\,\\mathrm{rad}</span><p>In turns this is <i>10.0/(2π)=1.59</i> revolutions.</p><p><b>(c)</b> An arc of length <span class=\"fl-inline\">s=r\\theta</span> has tangential velocity <span class=\"fl-inline\">r\\omega</span> at fixed radius. The wheel initially spins in the positive direction, so the initial speed is</p><span class=\"fl-display\">v_t=r\\omega_0=(0.30)(4.0)\\,\\mathrm{m/s}=1.20\\,\\mathrm{m/s}</span><p>and the signed tangential acceleration is</p><span class=\"fl-display\">a_t=r\\alpha=(0.30)(-0.80)\\,\\mathrm{m/s^2}=-0.240\\,\\mathrm{m/s^2}</span><p>The negative sign means opposite the positive tangential direction.</p><p><b>(d)</b> The initial inward acceleration magnitude is</p><span class=\"fl-display\">a_r=r\\omega_0^2=(0.30)(16)\\,\\mathrm{m/s^2}=4.80\\,\\mathrm{m/s^2}</span><p>It points radially inward and changes the velocity's direction. Tangential acceleration changes angular speed. Because radial and tangential directions are perpendicular, <i>a<sub>r</sub></i> is not algebraically added to <i>a<sub>t</sub></i> in the one-dimensional angular stopping equation; the vector acceleration magnitude would be <i>√(a<sub>r</sub><sup>2</sup>+a<sub>t</sub><sup>2</sup>)</i>.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>1 point angular-velocity equation; 1 point substitution; 1 point time and units</td></tr><tr><th>(b)</th><td>1 point kinematic relation; 1 point <i>10.0 rad</i>; 1 point <i>1.59</i> turns</td></tr><tr><th>(c)</th><td>1 point speed; 1 point tangential acceleration; 1 point signs/units</td></tr><tr><th>(d)</th><td>1 point inward-acceleration formula; 1 point <span class=\"fl-inline\">4.80\\,\\mathrm{m/s^2}</span>; 1 point perpendicular-component explanation</td></tr></table></div><p><b>Acceptable alternatives:</b> <i>ω<sup>2</sup>=ω<sub>0</sub><sup>2</sup>+2αΔθ</i> is an efficient route to part (b). <b>Common errors:</b> Treating revolutions as radians; using <i>rω</i> for acceleration; adding inward acceleration as a signed scalar to tangential acceleration.</p>"
 },
 "FRQ-06": {
  "page": 25,
  "why": "<p><b>(a)</b> A positive quarter-turn maps the radius <span class=\"fl-inline\">(x,y)</span> to the tangent <span class=\"fl-inline\">(-y,x)</span>. Multiply that tangent by the angular speed to find velocity. Differentiating once gives a tangential term from changing speed and a radial term from turning.</p><span class=\"fl-display\">\\mathbf v=(-\\omega y,\\omega x),\\quad  \\mathbf a_t=(-\\alpha y,\\alpha x),\\quad  \\mathbf a_r=-\\omega^2(x,y)</span><p>Insert the marked point's coordinates in the first expression.</p><span class=\"fl-display\">\\mathbf v=(-6.0(0.15),6.0(0.20))\\,\\mathrm{m/s}=(-0.900,1.20)\\,\\mathrm{m/s}</span><p><b>(b)</b> The angular acceleration points the tangential term along the direction of motion. The radial term points opposite to the position vector.</p><span class=\"fl-display\">\\mathbf a_t=(-2.0(0.15),2.0(0.20))\\,\\mathrm{m/s^2}=(-0.300,0.400)\\,\\mathrm{m/s^2}</span><span class=\"fl-display\">\\mathbf a_r=-36(0.20,0.15)\\,\\mathrm{m/s^2}=(-7.20,-5.40)\\,\\mathrm{m/s^2}</span><p><b>(c)</b> Add corresponding components before taking the magnitude. The sum is <span class=\"fl-inline\">(-7.50,-5.00)\\,\\mathrm{m/s^2}</span>, so</p><span class=\"fl-display\">|\\mathbf a|=\\sqrt{7.50^2+5.00^2}\\,\\mathrm{m/s^2}\\approx9.01\\,\\mathrm{m/s^2}</span><p>As a check, the radius is <span class=\"fl-inline\">0.250\\,\\mathrm m</span>. The orthogonal acceleration components have magnitudes <span class=\"fl-inline\">0.500</span> and <span class=\"fl-inline\">9.00\\,\\mathrm{m/s^2}</span>, yielding the same resultant.</p><p><b>(d)</b> The scalar product <span class=\"fl-inline\">\\mathbf r\\cdot\\mathbf v</span> vanishes, since in SI units</p><span class=\"fl-display\">(0.20)(-0.900)+(0.15)(1.20)=0</span><p>Thus the velocity is tangent. Every point on the rigid plate undergoes the same angular displacement and shares <span class=\"fl-inline\">\\omega</span> and <span class=\"fl-inline\">\\alpha</span>. Their polar angles can have different starting offsets. Their linear velocities and accelerations depend on their positions relative to the rotation axis.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>1 point component rule; 1 point substitution; 1 point vector with units</td></tr><tr><th>(b)</th><td>1 point tangential vector; 1 point inward vector; 1 point correct directions/units</td></tr><tr><th>(c)</th><td>1 point vector addition; 1 point magnitude method; 1 point <span class=\"fl-inline\">9.01\\,\\mathrm{m/s^2}</span></td></tr><tr><th>(d)</th><td>1 point dot-product test; 1 point zero result; 1 point distinguishes shared angular from radius-dependent linear quantities</td></tr></table></div><p><b>Acceptable alternatives:</b> Unit-vector or polar-coordinate solutions earn full credit. <b>Common errors:</b> Reversing the inward vector; using <i>rω</i> as an acceleration; omitting the tangential term because the point moves on a circle.</p>"
 },
 "FRQ-07": {
  "page": 26,
  "why": "<p><b>(a)</b> The force angle is measured from the positive horizontal axis. Its adjacent and opposite components are both positive.</p><span class=\"fl-display\">F_x=50\\cos30^\\circ\\,\\mathrm{N}\\approx43.3\\,\\mathrm{N},\\quad  F_y=50\\sin30^\\circ\\,\\mathrm{N}=25.0\\,\\mathrm{N}</span><p><b>(b)</b> The upward component at positive <span class=\"fl-inline\">x</span> tends to turn the body counterclockwise. The rightward component at positive <span class=\"fl-inline\">y</span> tends to turn it clockwise. Their contributions have opposite signs.</p><span class=\"fl-display\">\\tau=xF_y-yF_x\\approx(0.40)(25.0)-(0.30)(43.3)\\approx-2.99\\,\\mathrm{N\\,m}</span><p>The negative result gives clockwise rotation tendency.</p><p><b>(c)</b> The radius length is <span class=\"fl-inline\">r=\\sqrt{0.40^2+0.30^2}\\,\\mathrm m=0.500\\,\\mathrm m</span>. Its direction is <span class=\"fl-inline\">\\tan^{-1}(0.30/0.40)=36.87^\\circ</span> above <span class=\"fl-inline\">+x</span>. The directed angle from radius to force is <span class=\"fl-inline\">\\phi=30.0^\\circ-36.87^\\circ=-6.87^\\circ</span>.</p><span class=\"fl-display\">\\tau=rF\\sin\\phi\\approx(0.500)(50)\\sin(-6.87^\\circ)\\,\\mathrm{N\\,m}\\approx-2.99\\,\\mathrm{N\\,m}</span><p>The magnitude requested is <span class=\"fl-inline\">2.99\\,\\mathrm{N\\,m}</span>.</p><p><b>(d)</b> Drop a perpendicular from the pivot to the force's line of action. This distance is</p><span class=\"fl-display\">\\ell=r|\\sin\\phi|\\approx(0.500)\\sin6.87^\\circ\\,\\mathrm{m}\\approx0.0598\\,\\mathrm{m}</span><p>Multiplying by <span class=\"fl-inline\">50.0\\,\\mathrm N</span> recovers <span class=\"fl-inline\">2.99\\,\\mathrm{N\\,m}</span>. Each method evaluates the same parallelogram area <span class=\"fl-inline\">|\\mathbf r\\times\\mathbf F|</span>. The direction of the turning tendency supplies the clockwise sign.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>1 point trigonometric decomposition; 1 point <span class=\"fl-inline\">F_x</span>; 1 point <span class=\"fl-inline\">F_y</span> with units</td></tr><tr><th>(b)</th><td>1 point correct determinant form; 1 point arithmetic; 1 point sign interpretation</td></tr><tr><th>(c)</th><td>1 point radius and relative angle; 1 point sine formula; 1 point signed result</td></tr><tr><th>(d)</th><td>1 point lever-arm definition; 1 point numerical value; 1 point equivalence explanation</td></tr></table></div><p><b>Acceptable alternatives:</b> Finding the distance from the origin to the line of action analytically is equivalent. <b>Common</b> <b>errors:</b> Using the force's <i>30°</i> angle as <i>φ</i>; using <i>rFcosφ</i>; discarding the negative sign after correctly finding clockwise rotation.</p>"
 },
 "FRQ-08": {
  "page": 27,
  "why": "<p><b>(a)</b> The complete force diagram has upward reactions <i>R<sub>L</sub></i> and <i>R<sub>R</sub></i> at the supports, the beam's <i>300 N</i> weight downward at its midpoint <i>3.0 m</i> from the left, and the machine's <i>900 N</i> weight downward <i>1.5 m</i> from the left.</p><p><b>(b)</b> Taking counterclockwise torque as positive about the left support,</p><span class=\"fl-display\">6.0R_R-(300)(3.0)-(900)(1.5)=0</span><p>so</p><span class=\"fl-display\">R_R=\\frac{2250}{6.0}\\,\\mathrm{N}=375\\,\\mathrm{N}</span><p><b>(c)</b> Vertical force balance gives</p><span class=\"fl-display\">R_L+375-300-900=0,\\quad  R_L=825\\,\\mathrm{N}</span><p>About the right end,</p><span class=\"fl-display\">-6(825)+3(300)+4.5(900)=0</span><p>so the independent torque check succeeds.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-1-18-08.svg\" width=\"720\" height=\"484\" alt=\"The end supports exert 825 and 375 newtons upward. A machine at 1.5 meters applies 900 newtons downward. The beam weight of 300 newtons acts at the 3 meter midpoint.\"></button><figcaption>The force arrows are to scale. The machine is closer to the left support, so that support carries more than half the total load.</figcaption></figure><p><b>(d)</b> Force balance prevents translational acceleration but does not prevent angular acceleration; torque balance is independently necessary. If the beam were nonuniform, its weight would act through its actual center of mass rather than automatically at the geometric midpoint. The total beam weight alone would not locate that line of action.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>1 point both reactions; 1 point beam weight/location; 1 point machine weight/location</td></tr><tr><th>(b)</th><td>1 point torque equation; 1 point lever arms/signs; 1 point <i>375 N</i></td></tr><tr><th>(c)</th><td>1 point force balance; 1 point <i>825 N</i>; 1 point successful second-axis check</td></tr><tr><th>(d)</th><td>1 point independent translation/rotation conditions; 1 point actual CM location; 1 point consequence for torque</td></tr></table></div><p><b>Acceptable alternatives:</b> Taking torques about the right support first is equally efficient. <b>Common errors:</b> Applying beam weight at an endpoint; including an unknown support torque about its own point; using force balance alone to split the reactions equally.</p>"
 },
 "FRQ-09": {
  "page": 28,
  "why": "<p><b>(a)</b> Add both torques about the shaft. The net <span class=\"fl-inline\">7.5\\,\\mathrm{N\\,m}</span> determines the angular acceleration through <span class=\"fl-inline\">\\tau_{\\rm net}=I\\alpha</span>.</p><span class=\"fl-display\">\\alpha=\\frac{\\tau_\\mathrm{net}}I=\\frac{7.5}{1.50}\\,\\mathrm{rad/s^2}=5.00\\,\\mathrm{rad/s^2}</span><p><b>(b)</b> Constant torque makes the angular speed increase linearly. The angular displacement equals the triangular area under the speed graph from rest to <span class=\"fl-inline\">4.0\\,\\mathrm s</span>.</p><span class=\"fl-display\">\\omega=\\alpha t=20.0\\,\\mathrm{rad/s},\\quad  \\theta=\\frac12 \\alpha t^2=40.0\\,\\mathrm{rad}</span><p><b>(c)</b> Both torques act through the same angle. Integrating each constant torque over that angle gives positive motor work and negative friction work.</p><span class=\"fl-display\">W_\\mathrm{motor}=(9.0)(40.0)\\,\\mathrm{J}=360\\,\\mathrm{J},\\quad  W_\\mathrm{fric}=(-1.5)(40.0)\\,\\mathrm{J}=-60.0\\,\\mathrm{J}</span><p><b>(d)</b> Compute the final stored energy directly from the measured angular speed.</p><span class=\"fl-display\">K_f=\\frac12  I\\omega^2=\\frac12 (1.50)(20.0)^2\\,\\mathrm{J}=300\\,\\mathrm{J}</span><p>Starting from rest, the work balance gives <span class=\"fl-inline\">360-60=300\\,\\mathrm J</span>, the same change in kinetic energy. For the instantaneous motor power use the motor torque before subtracting friction.</p><span class=\"fl-display\">P_\\mathrm{motor}=\\tau_\\mathrm{motor}\\omega=(9.0)(20.0)\\,\\mathrm{W}=180\\,\\mathrm{W}</span><p>The average motor power over the four seconds is <span class=\"fl-inline\">360\\,\\mathrm J/(4.0\\,\\mathrm s)=90\\,\\mathrm W</span>. It is half the final value because motor power rises linearly from zero. Friction removes <span class=\"fl-inline\">30\\,\\mathrm W</span> at the final instant, leaving <span class=\"fl-inline\">150\\,\\mathrm W</span> going into kinetic energy.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>1 point net torque; 1 point <i>τ=Iα</i>; 1 point result and units</td></tr><tr><th>(b)</th><td>1 point angular speed; 1 point displacement; 1 point values/units</td></tr><tr><th>(c)</th><td>1 point motor work; 1 point friction work; 1 point signs</td></tr><tr><th>(d)</th><td>1 point kinetic energy; 1 point energy check; 1 point instantaneous power</td></tr></table></div><p><b>Acceptable alternatives:</b> Integrating power over time gives the same two work values. <b>Common errors:</b> Using motor torque rather than net torque for acceleration; making friction work positive; equating <i>180 W</i> with <i>180 J</i>.</p>"
 },
 "FRQ-10": {
  "page": 29,
  "why": "<p><b>(a)</b> Multiply the velocity by the mass, keeping each component’s sign. The cross product with the position vector then determines the sense of rotation about the origin.</p><span class=\"fl-display\">\\mathbf p=m\\mathbf v=0.50(-1.0,4.0)\\,\\mathrm{kg\\,m/s}=(-0.500,2.00)\\,\\mathrm{kg\\,m/s}</span><p>About the coordinate origin,</p><span class=\"fl-display\">L=xp_y-yp_x=(3.0)(2.00)-(-2.0)(-0.500)=5.00\\,\\mathrm{kg\\,m^2/s}</span><p>Positive means counterclockwise angular momentum.</p><p><b>(b)</b> Since <i>r=√(3<sup>2</sup>+(-2)<sup>2</sup>)=√(13) m</i>,</p><span class=\"fl-display\">p_\\perp=\\frac Lr=\\frac{5.00}{\\sqrt{13}}\\,\\mathrm{kg\\,m/s}\\approx1.387\\,\\mathrm{kg\\,m/s}</span><p>The remaining signed projection is radial; it contributes no angular momentum about this origin.</p><p><b>(c)</b> Relative to the new origin <i>(1.0,0)</i>, the position is <b><i>r</i></b><i>'=(2.0,-2.0) m</i>. Thus</p><span class=\"fl-display\">L'=2.0(2.00)-(-2.0)(-0.500)=3.00\\,\\mathrm{kg\\,m^2/s}</span><p><b>(d)</b> Both answers are correct because angular momentum is always about a named origin. Under a shift <b><i>a</i></b>, total angular momentum changes by <i>-</i><b><i>a</i></b><i>×</i><b><i>P</i></b>. It is independent of origin translations when total linear momentum <b><i>P</i></b><i>=0</i>, as in a center-of-mass frame for a closed system, or for a particular shift parallel to <b><i>P</i></b>.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>1 point momentum; 1 point <span class=\"fl-inline\">xp_y-yp_x</span>; 1 point signed value/units</td></tr><tr><th>(b)</th><td>1 point radius; 1 point <i>p<sub>⊥</sub>=L/r</i>; 1 point value and interpretation</td></tr><tr><th>(c)</th><td>1 point new relative position; 1 point recomputed moment; 1 point value/units</td></tr><tr><th>(d)</th><td>1 point origin dependence; 1 point shift relation or equivalent argument; 1 point zero-total-momentum condition</td></tr></table></div><p><b>Acceptable alternatives:</b> Directly using <b><i>L</i></b><i>'=</i><b><i>L</i></b><i>-</i><b><i>a</i></b><i>×</i><b><i>p</i></b> earns full credit. <b>Common errors:</b> Reusing absolute coordinates after shifting the origin; using <i>rp</i> without selecting the perpendicular component; treating angular momentum as origin-independent because momentum is.</p>"
 },
 "FRQ-11": {
  "page": 31,
  "why": "<p><b>(a)</b> Gravity points along the line from the satellite to Earth's center. Therefore <b><i>r</i></b> and <b><i>F</i></b><i><sub>g</sub></i> are antiparallel and</p><span class=\"fl-display\">\\tau=rF_g\\sin180^\\circ=0</span><p>Angular momentum about Earth's center is constant.</p><p><b>(b)</b> At the first turning point the velocity is tangential, so</p><span class=\"fl-display\">L=mr_1v_1=(1000)(8.0\\times10^6)(7.0\\times10^3)\\,\\mathrm{kg\\,m^2/s}=5.60\\times10^{13}\\,\\mathrm{kg\\,m^2/s}</span><p><b>(c)</b> At the second turning point, <i>mr<sub>1</sub>v<sub>1</sub>=mr<sub>2</sub>v<sub>2</sub></i>. Hence</p><span class=\"fl-display\">v_2=v_1\\frac{r_1}{r_2}=7.0\\frac{8.0\\times10^6}{1.20\\times10^7}\\,\\mathrm{km/s}\\approx4.67\\,\\mathrm{km/s}</span><p><b>(d)</b> In time <i>dt</i>, the radius sweeps a thin triangle of area</p><span class=\"fl-display\">dA=\\frac12 r(v_\\perp\\,dt)</span><p>Since <i>L=mrv<sub>⊥</sub></i>,</p><span class=\"fl-display\">\\frac{dA}{dt}=\\frac L{2m}</span><p>For this orbit the area rate is <i>2.80×10<sup>10</sup> m<sup>2</sup> s<sup>−1</sup></i>. Its constancy is Kepler's equal-area law and does not imply constant speed.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>1 point identifies central direction; 1 point zero lever arm/cross product; 1 point conservation conclusion</td></tr><tr><th>(b)</th><td>1 point tangential <i>mrv</i>; 1 point unit conversion; 1 point value/units</td></tr><tr><th>(c)</th><td>1 point conservation equation; 1 point solve; 1 point <span class=\"fl-inline\">4.67\\,\\mathrm{km/s}</span></td></tr><tr><th>(d)</th><td>1 point swept-triangle area; 1 point substitution of <i>L</i>; 1 point interpretation or numerical area rate</td></tr></table></div><p><b>Acceptable alternatives:</b> A vector cross-product derivation is equivalent. <b>Common errors:</b> Conserving linear momentum for the satellite alone; assuming gravitational force is zero; concluding equal areas require equal distances traveled.</p>"
 },
 "FRQ-12": {
  "page": 32,
  "why": "<p><b>(a)</b> Angular impulse is signed area under the graph. The first triangle contributes <span class=\"fl-inline\">\\tfrac12(2)(6)=6\\,\\mathrm{N\\,m\\,s}</span>, the rectangle contributes <span class=\"fl-inline\">(3)(6)=18\\,\\mathrm{N\\,m\\,s}</span>, and the final triangle contributes <span class=\"fl-inline\">\\tfrac12(1)(6)=3\\,\\mathrm{N\\,m\\,s}</span>. Therefore</p><span class=\"fl-display\">J_\\theta=27\\,\\mathrm{kg\\,m^2/s}</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-1-18-12.svg\" width=\"720\" height=\"462\" alt=\"Torque rises to 6 newton meters at 2 seconds, stays flat until 5 seconds, then drops to zero at 6 seconds. Three areas add to an angular impulse of 27 newton meter seconds.\"></button><figcaption>The shaded areas are angular impulses in <span class=\"fl-inline\">\\mathrm{N\\,m\\,s}</span>. Together they change the angular momentum from <span class=\"fl-inline\">-4</span> to <span class=\"fl-inline\">+23\\,\\mathrm{kg\\,m^2/s}</span>.</figcaption></figure><p><b>(b)</b> Add the impulse to the signed initial angular momentum. A positive torque first reduces the magnitude of the initial negative momentum and then makes it positive.</p><span class=\"fl-display\">L_f=L_i+J_\\theta=(-4.0+27)\\,\\mathrm{kg\\,m^2/s}=23.0\\,\\mathrm{kg\\,m^2/s}</span><p>In fact the first triangle alone adds <span class=\"fl-inline\">6\\,\\mathrm{kg\\,m^2/s}</span>, more than enough to reverse the wheel before <span class=\"fl-inline\">t=2\\,\\mathrm s</span>.</p><p><b>(c)</b> Divide each endpoint angular momentum by the same constant inertia <span class=\"fl-inline\">I=2.0\\,\\mathrm{kg\\,m^2}</span>. The sign of the angular velocity gives the direction.</p><span class=\"fl-display\">\\omega_i=L_i/I=-2.00\\,\\mathrm{rad/s},\\quad  \\omega_f=L_f/I=11.5\\,\\mathrm{rad/s}</span><p><b>(d)</b> An impulse delivered early changes the angular velocity for longer than an equal impulse delivered late. The total area fixes <span class=\"fl-inline\">\\Delta L</span>, but displacement requires <span class=\"fl-inline\">\\Delta\\theta=\\int_0^T\\omega(t)\\,dt</span>.</p><p>With the full graph, each element of impulse <span class=\"fl-inline\">\\tau(t)\\,dt</span> adds velocity <span class=\"fl-inline\">\\tau(t)\\,dt/I</span> for the remaining time <span class=\"fl-inline\">T-t</span>. Adding these contributions to the initial motion gives</p><span class=\"fl-display\">\\Delta\\theta=\\omega_i T+\\frac1I\\int_0^T(T-t)\\tau(t)\\,dt.</span><p>For <span class=\"fl-inline\">T=6\\,\\mathrm s</span>, the three intervals contribute <span class=\"fl-inline\">28</span>, <span class=\"fl-inline\">45</span> and <span class=\"fl-inline\">2</span> to the weighted integral in <span class=\"fl-inline\">\\mathrm{N\\,m\\,s^2}</span>. The net displacement is</p><span class=\"fl-display\">\\Delta\\theta=\\left[-2(6)+\\frac{28+45+2}{2}\\right]\\mathrm{rad}</span><span class=\"fl-display\">=25.5\\,\\mathrm{rad}.</span><p>The time weighting is information that the single impulse value alone cannot supply.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>1 point triangle areas; 1 point rectangle area; 1 point total with units</td></tr><tr><th>(b)</th><td>1 point impulse-momentum relation; 1 point signed addition; 1 point final value</td></tr><tr><th>(c)</th><td>1 point <i>L=Iω</i>; 1 point initial speed; 1 point final speed</td></tr><tr><th>(d)</th><td>1 point distinguishes impulse from displacement; 1 point identifies <span class=\"fl-inline\">\\int\\omega\\,dt</span>; 1 point explains what additional time-resolved integration provides</td></tr></table></div><p><b>Acceptable alternatives:</b> Piecewise equations for <i>τ(t)</i> earn full credit. <b>Common errors:</b> Adding graph heights instead of areas; discarding the negative initial <i>L</i>; claiming angular impulse itself equals angular displacement.</p>"
 },
 "FRQ-13": {
  "page": 33,
  "why": "<p><b>(a)</b> Initial angular momentum is</p><span class=\"fl-display\">L_i=I_i\\omega_i=(4.5)(1.6)\\,\\mathrm{kg\\,m^2/s}=7.20\\,\\mathrm{kg\\,m^2/s}</span><p><b>(b)</b> With negligible external angular impulse,</p><span class=\"fl-display\">I_i\\omega_i=I_f\\omega_f,\\quad  \\omega_f=\\frac{7.20}{1.8}\\,\\mathrm{rad/s}=4.00\\,\\mathrm{rad/s}</span><p><b>(c)</b> The energies are</p><span class=\"fl-display\">K_i=\\frac12 (4.5)(1.6)^2\\,\\mathrm{J}=5.76\\,\\mathrm{J}</span><span class=\"fl-display\">K_f=\\frac12 (1.8)(4.00)^2\\,\\mathrm{J}=14.4\\,\\mathrm{J}</span><p>Mechanical rotational energy rises by <i>8.64 J</i>.</p><p><b>(d)</b> Pulling mass inward requires the skater to do positive internal work against the effective outward tendency of the moving limbs. Biochemical energy is converted into rotational kinetic energy. Angular momentum conservation constrains <i>Iω</i>, while energy depends on <i>Iω<sup>2</sup>/2=L<sup>2</sup>/(2I)</i>; decreasing <i>I</i> at fixed <i>L</i> therefore increases <i>K</i>. No conservation law is contradicted.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>1 point formula; 1 point substitution; 1 point value/units</td></tr><tr><th>(b)</th><td>1 point states negligible external torque; 1 point conservation equation; 1 point angular speed</td></tr><tr><th>(c)</th><td>1 point initial energy; 1 point final energy; 1 point difference</td></tr><tr><th>(d)</th><td>1 point identifies internal work/energy source; 1 point distinguishes laws; 1 point uses <span class=\"fl-inline\">K=L^2/(2I)</span> or equivalent</td></tr></table></div><p><b>Acceptable alternatives:</b> An energy-work calculation for the limb motion is valid if consistent. <b>Common errors:</b> Conserving angular speed; assuming angular momentum conservation forces kinetic-energy conservation; assigning the energy gain to an external torque.</p>"
 },
 "FRQ-14": {
  "page": 34,
  "why": "<p><b>(a)</b> The disk contributes</p><span class=\"fl-display\">L_d=I_d\\omega_d=(0.60)(3.0)\\,\\mathrm{kg\\,m^2/s}=1.80\\,\\mathrm{kg\\,m^2/s}</span><p>The tangential clay contributes</p><span class=\"fl-display\">L_c=mrv=(0.20)(0.50)(8.0)\\,\\mathrm{kg\\,m^2/s}=0.800\\,\\mathrm{kg\\,m^2/s}</span><p>Thus <i>L<sub>i</sub>=2.60 kg m<sup>2</sup> s<sup>−1</sup></i>.</p><p><b>(b)</b> The final inertia is</p><span class=\"fl-display\">I_f=0.60+mr^2=0.60+0.20(0.50)^2=0.650\\,\\mathrm{kg\\,m^2}</span><p>Conservation about the bearing axis gives</p><span class=\"fl-display\">\\omega_f=\\frac{2.60}{0.650}\\,\\mathrm{rad/s}=4.00\\,\\mathrm{rad/s}</span><p><b>(c)</b> Before impact the disk carries rotational kinetic energy and the clay carries translational kinetic energy. Add these two contributions before comparing with the energy of the stuck pair.</p><span class=\"fl-display\">K_i=\\frac12 (0.60)(3.0)^2+\\frac12 (0.20)(8.0)^2=(2.70+6.40)\\,\\mathrm{J}=9.10\\,\\mathrm{J}</span><p>Finally <span class=\"fl-inline\">K_f=\\tfrac12(0.650)(4.00)^2\\,\\mathrm J=5.20\\,\\mathrm J</span>. The <i>3.90 J</i> loss becomes deformation, heat, and sound.</p><p><b>(d)</b> The system is disk plus clay. During the short impact, the external bearing force has zero lever arm about the chosen axis and bearing angular impulse is assumed negligible, so angular momentum is conserved. Sticking forces are internal but dissipative, so they can convert mechanical energy. The same force classification does not imply the same conservation conclusion for momentum and energy.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>1 point disk <i>L</i>; 1 point clay <i>mrv</i>; 1 point signed total</td></tr><tr><th>(b)</th><td>1 point final inertia; 1 point conservation equation; 1 point <span class=\"fl-inline\">4.00\\,\\mathrm{rad/s}</span></td></tr><tr><th>(c)</th><td>1 point initial energy; 1 point final energy; 1 point loss/interpretation</td></tr><tr><th>(d)</th><td>1 point system and axis; 1 point bearing-torque argument; 1 point dissipative internal-force explanation</td></tr></table></div><p><b>Acceptable alternatives:</b> Treating the clay as a point particle before and after impact is the intended model. <b>Common</b> <b>errors:</b> Using clay linear momentum as if conserved; omitting its pre-impact angular momentum; conserving kinetic energy through the sticking collision.</p>"
 },
 "FRQ-15": {
  "page": 35,
  "why": "<p><b>(a)</b> About the vertical bearing axis, take turntable plus person as the system. Negligible bearing angular impulse gives</p><span class=\"fl-display\">I_t\\omega_i=(I_t+mr^2)\\omega_f</span><p>The person's initial angular momentum is zero because the person is initially at rest relative to the ground.</p><p><b>(b)</b> Initial angular momentum is <i>L<sub>i</sub>=(4.0)(2.0)=8.0 kg m<sup>2</sup> s<sup>−1</sup></i>. Final inertia is</p><span class=\"fl-display\">I_f=[4.0+50(0.80)^2]\\,\\mathrm{kg\\,m^2}=36.0\\,\\mathrm{kg\\,m^2}</span><p>so</p><span class=\"fl-display\">\\omega_f=\\frac{8.0}{36.0}\\,\\mathrm{rad/s}\\approx0.222\\,\\mathrm{rad/s}</span><p><b>(c)</b> Initially <span class=\"fl-inline\">K_i=\\tfrac12(4.0)(2.0)^2\\,\\mathrm J=8.00\\,\\mathrm J</span>. Finally</p><span class=\"fl-display\">K_f=\\frac12 (36.0)(8/36)^2\\,\\mathrm{J}\\approx0.889\\,\\mathrm{J}</span><p>About <i>7.11 J</i> becomes internal energy.</p><p><b>(d)</b> During the landing the tangential contact impulse accelerates the person and slows the platform. These internal torques are equal and opposite. Deformation during landing or sliding at the contact can absorb rotational energy. After co-rotation, static friction supplies the centripetal force <span class=\"fl-inline\">m\\omega_f^2r</span> on the person. It is perpendicular to the velocity and does no work in steady rotation. The fixed bearing can deliver a horizontal impulse to the combined system while exerting zero torque about its own axis. Thus angular momentum about the axis is conserved even though linear momentum can change.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>1 point system/axis; 1 point assumption; 1 point correct conservation equation</td></tr><tr><th>(b)</th><td>1 point final inertia; 1 point angular-momentum value; 1 point final angular speed</td></tr><tr><th>(c)</th><td>1 point initial energy; 1 point final energy; 1 point loss</td></tr><tr><th>(d)</th><td>1 point friction role; 1 point bearing external impulse; 1 point explains zero bearing torque about chosen axis</td></tr></table></div><p><b>Acceptable alternatives:</b> A signed-angular-impulse treatment during the landing is equivalent. <b>Common errors:</b> Giving the person initial <i>mrv</i> despite being at rest; omitting <i>mr<sup>2</sup></i>; assuming a force with zero torque must also have zero impulse.</p>"
 },
 "FRQ-16": {
  "page": 36,
  "why": "<p><b>(a)</b> The pellet approaches perpendicular to the <i>1.00 m</i> radius, so its angular momentum just before impact is</p><span class=\"fl-display\">L_i=mrv=(0.020)(1.00)(200)\\,\\mathrm{kg\\,m^2/s}=4.00\\,\\mathrm{kg\\,m^2/s}</span><p><b>(b)</b> After embedding, both point masses are at the rod end:</p><span class=\"fl-display\">I_f=(0.80+0.020)(1.00)^2\\,\\mathrm{kg\\,m^2}=0.820\\,\\mathrm{kg\\,m^2}</span><p>The pivot force has zero lever arm about the pivot. During the brief collision the angular impulse of gravity is negligible. Thus</p><span class=\"fl-display\">\\omega_+=\\frac{L_i}{I_f}\\approx4.878\\,\\mathrm{rad/s}</span><p><b>(c)</b> Immediately after impact,</p><span class=\"fl-display\">K_+=\\frac12  I_f\\omega_+^2\\approx9.756\\,\\mathrm{J}</span><p>During the subsequent rise this becomes gravitational potential energy. Here the embedded final mass is <i>M<sub>f</sub>=0.820 kg</i> at radius <i>r=1.00 m</i>:</p><span class=\"fl-display\">M_fgr(1-\\cos\\theta_\\mathrm{max})=(0.820)(9.80)(1.00)(1-\\cos\\theta_\\mathrm{max})\\approx9.756\\,\\mathrm{J}</span><p>Thus <i>1-cosθ<sub>max</sub>=1.214</i>, so <i>cosθ<sub>max</sub>=-0.214</i> and</p><span class=\"fl-display\">\\theta_\\mathrm{max}\\approx102^\\circ</span><p>measured from the vertically downward position.</p><p><b>(d)</b> During the short inelastic collision, the pivot force may be large but has zero moment about the pivot, making angular momentum the robust ledger; mechanical energy is lost. After the collision, the embedded system swings under conservative gravity while the ideal pivot does no work, so mechanical energy is conserved over that later interval. The two laws apply to different time intervals.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>1 point <i>mrv<sub>⊥</sub></i>; 1 point substitution; 1 point value/units</td></tr><tr><th>(b)</th><td>1 point combined inertia; 1 point angular-momentum conservation; 1 point angular speed</td></tr><tr><th>(c)</th><td>1 point post-impact energy; 1 point potential-energy relation; 1 point angle with reference direction</td></tr><tr><th>(d)</th><td>1 point separates intervals; 1 point impact-law reasoning; 1 point swing-energy reasoning</td></tr></table></div><p><b>Acceptable alternatives:</b> Using total endpoint mass <i>0.820 kg</i> directly in the rise equation is equivalent. <b>Common errors:</b> Conserving energy through impact; using linear momentum despite pivot impulse; reporting <i>78°</i> without specifying it is measured from the upward vertical.</p>"
 },
 "FRQ-17": {
  "page": 38,
  "why": "<p><b>(a)</b> About the coordinate origin,</p><span class=\"fl-display\">\\tau_O=xF_y-yF_x=(2.0)(6.0)-(1.0)(4.0)=8.0\\,\\mathrm{N\\,m}</span><p><b>(b)</b> Relative to <i>A=(1.0,1.0)</i>, the application point is <i>(1.0,0)</i>, so</p><span class=\"fl-display\">\\tau_A=(1.0)(6.0)-(0)(4.0)=6.0\\,\\mathrm{N\\,m}</span><p>The single force has different torque about a different origin.</p><p><b>(c)</b> Add <i>-</i><b><i>F</i></b><i>=(-4,-6) N</i> at the coordinate origin. Net force is zero. About <i>O</i>, the added force has zero torque, so total torque is <i>8.0 N m</i>. About <i>A</i>, its relative position is <i>(-1,-1)</i>, giving</p><span class=\"fl-display\">\\tau_{2,A}=(-1)(-6)-(-1)(-4)=2.0\\,\\mathrm{N\\,m}</span><p>Thus total torque about <i>A</i> is <i>6.0+2.0=8.0 N m</i>.</p><p><b>(d)</b> Shifting an origin changes torque by a term proportional to net force. When net force is zero, that change vanishes. Two equal, opposite, non-collinear forces form a couple: zero resultant force but a nonzero torque independent of origin. A couple can create angular acceleration without center-of-mass acceleration.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>1 point component formula; 1 point arithmetic; 1 point sign/units</td></tr><tr><th>(b)</th><td>1 point relative position; 1 point recomputation; 1 point result</td></tr><tr><th>(c)</th><td>1 point zero net force; 1 point total torque about <i>O</i>; 1 point total torque about <i>A</i></td></tr><tr><th>(d)</th><td>1 point origin-shift condition; 1 point defines couple; 1 point translational/rotational consequence</td></tr></table></div><p><b>Acceptable alternatives:</b> The vector identity <b><i>τ</i></b><i>'=</i><b><i>τ</i></b><i>-</i><b><i>a</i></b><i>×</i><b><i>F</i></b><i><sub>net</sub></i> is sufficient. <b>Common errors:</b> Assuming every torque is origin-independent; treating opposite forces as having opposite torques automatically; moving force vectors without preserving their lines of action.</p>"
 },
 "FRQ-18": {
  "page": 39,
  "why": "<p><b>(a)</b> Apply a known tangential string tension <i>T</i> at measured pulley radius <i>r</i>, giving signed torque <i>τ<sub>app</sub>=rT</i>. Measure unwrapped angular position with an encoder or calibrated video, fit <i>θ(t)</i>, and infer <i>α</i> from the fit. Record torque in <i>N m</i>, acceleration in <i>rad s<sup>−2</sup></i>, and define counterclockwise as positive.</p><p><b>(b)</b> Run several positive and negative applied torques. If Coulomb-like friction opposes motion with approximately constant magnitude, fit</p><span class=\"fl-display\">\\tau_\\mathrm{app}=I\\alpha+\\tau_f\\operatorname{sgn}(\\omega)</span><p>For trials in one direction, a plot of <i>τ<sub>app</sub></i> versus <i>α</i> has slope <i>I</i> and intercept <i>τ<sub>f</sub></i>. Reversing rotation checks the intercept's sign. A single trial cannot reliably separate inertia and friction.</p><p><b>(c)</b> Random uncertainties include frame-to-frame marker localization and tension fluctuations. Systematic uncertainties include a biased pulley-radius calibration and encoder clock-scale error; axle tilt or an unmodeled hanging-mass acceleration can also bias results. Repeat trials estimate scatter, whereas changing calibration or method probes systematics.</p><p><b>(d)</b> An angular-impulse check compares <i>∫(τ<sub>app</sub>-τ<sub>f</sub>) dt</i> with <i>I(ω<sub>f</sub>-ω<sub>i</sub>)</i>. An energy check compares <i>∫τ<sub>app</sub> dθ</i> with <i>Δ(Iω<sup>2</sup>/2)</i> plus estimated frictional loss. Residuals curving with <i>α</i> suggest nonlinear drag or deformation; residuals depending on sign suggest asymmetric friction; drift with temperature suggests changing bearings.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>1 point calibrated torque; 1 point angular-data method; 1 point signs/units</td></tr><tr><th>(b)</th><td>1 point multi-trial graph; 1 point slope/intercept meanings; 1 point reversal or friction treatment</td></tr><tr><th>(c)</th><td>1 point two random sources; 1 point two systematic sources; 1 point distinguishes their diagnosis</td></tr><tr><th>(d)</th><td>1 point independent ledger; 1 point correct comparison; 1 point patterned-residual interpretation</td></tr></table></div><p><b>Acceptable alternatives:</b> A torsion pendulum or falling-mass rotor design can earn full credit if torque and loss corrections are explicit. <b>Common errors:</b> Using applied force as torque without a lever arm; differentiating noisy raw position twice without fitting; calling every discrepancy random error.</p>"
 },
 "FRQ-19": {
  "page": 40,
  "why": "<p><b>(a)</b> Speed alone is insufficient. One needs moment of inertia and the relation between measured speed and angular speed, plus a specified axis and system. The conservation test is</p><span class=\"fl-display\">L_f-L_i=\\int\\tau_\\mathrm{ext}\\,dt</span><p>with uncertainties on both sides. A <i>2%</i> speed change may be significant or insignificant depending on measurement precision and changing <i>I</i>.</p><p><b>(b)</b> Since <i>L=Iω</i>, simultaneous changes can conceal one another. For example, a <i>10%</i> decrease in <i>I</i> and a <i>2%</i> decrease in <i>ω</i> produce about a <i>11.8%</i> decrease in <i>L</i>, much larger than the speed change. Conversely, a <i>2%</i> rise in <i>ω</i> with about a <i>2%</i> fall in <i>I</i> can leave <i>L</i> nearly constant. Measuring only one factor cannot establish conservation.</p><p><b>(c)</b> Measure all external forces, their lines of action and time dependence, especially bearing friction, air drag, motor/brake torque, and contact impulses. Calibrate lever arms, record <i>θ(t)</i>, estimate <i>ω</i>, and integrate the signed external torque. A spin-down control trial can bound bearing torque. Measure mass distribution before and after to estimate <i>I</i>.</p><p><b>(d)</b> Report <i>Δ L± u<sub>Δ L</sub></i> and <i>J<sub>ext</sub>± u<sub>J</sub></i>, and compare their difference with combined uncertainty. Agreement within uncertainty supports the model but does not prove exact conservation. A consistent residual across repeated trials indicates model error, such as omitted torque or changing inertia, even if individual error bars overlap zero.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>1 point identifies <i>I</i> and <i>ω</i>; 1 point system/axis; 1 point external-impulse criterion</td></tr><tr><th>(b)</th><td>1 point product relation; 1 point valid hiding example; 1 point valid compensating example</td></tr><tr><th>(c)</th><td>1 point external-torque inventory; 1 point time integration/control; 1 point inertia measurement</td></tr><tr><th>(d)</th><td>1 point uncertainty comparison; 1 point qualified conclusion; 1 point patterned model-error diagnosis</td></tr></table></div><p><b>Acceptable alternatives:</b> A careful upper bound instead of a best estimate is valid. <b>Common errors:</b> Declaring conservation from a small percentage alone; ignoring inertia; treating \"within uncertainty\" as proof that external torque is exactly zero.</p>"
 },
 "FRQ-20": {
  "page": 41,
  "why": "<p><b>(a)</b> Total mass is <i>4.0 kg</i>. The center-of-mass momentum and translational energy are</p><span class=\"fl-display\">P_\\mathrm{CM}=MV=12.0\\,\\mathrm{kg\\,m/s},\\quad  K_\\mathrm{trans}=\\frac12 (4.0)(3.0)^2\\,\\mathrm{J}=18.0\\,\\mathrm{J}</span><p><b>(b)</b> Initially each mass is <i>0.50 m</i> from the center:</p><span class=\"fl-display\">I_i=2(2.0)(0.50)^2\\,\\mathrm{kg\\,m^2}=1.00\\,\\mathrm{kg\\,m^2}</span><p>Thus <i>L<sub>i</sub>=I<sub>i</sub>ω<sub>i</sub>=4.00 kg m<sup>2</sup> s<sup>−1</sup></i> and <span class=\"fl-inline\">K_{\\rm rot,i}=\\tfrac12(1.00)(4.0)^2\\,\\mathrm J=8.00\\,\\mathrm J</span>.</p><p><b>(c)</b> Finally each radius is <i>0.25 m</i>, so</p><span class=\"fl-display\">I_f=2(2.0)(0.25)^2\\,\\mathrm{kg\\,m^2}=0.250\\,\\mathrm{kg\\,m^2}</span><p>With no external torque, <i>ω<sub>f</sub>=L/I<sub>f</sub>=16.0 rad s<sup>−1</sup></i>, and</p><span class=\"fl-display\">K_{\\mathrm{rot},f}=\\frac{L^2}{2I_f}=32.0\\,\\mathrm{J}</span><p><b>(d)</b> Zero external force keeps <i>P<sub>CM</sub></i>, <i>V<sub>CM</sub></i>, and translational kinetic energy fixed. Zero external torque about the center of mass keeps rotational <i>L</i> fixed. Rotational kinetic energy rises by <i>24.0 J</i>, supplied by positive internal work in shortening the connector. Internal work can alter relative motion without altering center-of-mass momentum.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>1 point total mass; 1 point momentum; 1 point translational energy</td></tr><tr><th>(b)</th><td>1 point initial radius/inertia; 1 point angular momentum; 1 point rotational energy</td></tr><tr><th>(c)</th><td>1 point final inertia; 1 point angular speed; 1 point final rotational energy</td></tr><tr><th>(d)</th><td>1 point translational invariants; 1 point rotational angular momentum; 1 point internal-work source</td></tr></table></div><p><b>Acceptable alternatives:</b> Computing each mass's tangential speed and summing particle energies is equivalent. <b>Common</b> <b>errors:</b> Using full separation as each radius; allowing internal work to accelerate the center of mass; assuming unchanged angular momentum means unchanged rotational energy.</p>"
 }
});
