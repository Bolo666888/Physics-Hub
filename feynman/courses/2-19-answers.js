Feynman.add('2-19', 'answers', {
 "MCQ-01": {
  "answer": "B",
  "page": 4,
  "why": "<p>To evaluate the action, supply the whole path, compute the Lagrangian along it and integrate over the stated times.</p><span class=\"fl-display\">S[q]=\\int_{t_1}^{t_2}L(q(t),\\dot q(t),t)\\,dt.</span><p>The result is one number with units of energy times time. Two paths sharing their endpoints may have different actions.</p>",
  "other": {
   "A": "<p>Final velocity determines the final kinetic energy for a known constant mass. It does not tell us the kinetic or potential energy throughout the interval.</p>",
   "C": "<p>Specifying one initial position does not usually determine a motion. Evaluating the functional starts with a proposed path.</p>",
   "D": "<p>A time series of forces would be a function of time. Integrating the Lagrangian produces a single scalar.</p>"
  }
 },
 "MCQ-02": {
  "answer": "A",
  "page": 4,
  "why": "<p>Split the time integral at <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">b</span>. The paths and their velocities agree on the two outer pieces. Those contributions cancel in the difference, leaving</p><span class=\"fl-display\">S[q_2]-S[q_1]=\\int_a^b(L_2-L_1)\\,dt.</span><p>The local dependence on position and velocity is essential to this argument.</p>",
  "other": {
   "B": "<p>The two final velocities agree, yet the speed in the middle may differ.</p>",
   "C": "<p>The outer contributions are precisely the terms that cancel.</p>",
   "D": "<p>Equal endpoints restrict the paths being compared. They do not fix the integral between those endpoints.</p>"
  }
 },
 "MCQ-03": {
  "answer": "C",
  "page": 5,
  "why": "<p>Substitute <span class=\"fl-inline\">q_\\epsilon=q+\\epsilon\\eta</span> at each endpoint. The changes are <span class=\"fl-inline\">\\epsilon\\eta(t_1)</span> and <span class=\"fl-inline\">\\epsilon\\eta(t_2)</span>. To keep both positions fixed for all sufficiently small <span class=\"fl-inline\">\\epsilon</span>, each endpoint value of <span class=\"fl-inline\">\\eta</span> must vanish.</p>",
  "other": {
   "A": "<p>A common nonzero value moves both endpoints by the same amount. It fixes only their difference.</p>",
   "B": "<p>Zero area allows nonzero values of opposite sign at the two ends.</p>",
   "D": "<p>Vanishing derivatives would hold for any constant displacement, including one that shifts both endpoints.</p>"
  }
 },
 "MCQ-04": {
  "answer": "A",
  "page": 6,
  "why": "<p>At <span class=\"fl-inline\">0</span> and <span class=\"fl-inline\">T</span> the sine vanishes. Differentiate to see what happens to velocity.</p><span class=\"fl-display\">\\delta\\dot q=\\epsilon\\frac{\\pi}{T}\\cos(\\pi t/T).</span><p>The changes at the ends are <span class=\"fl-inline\">+\\epsilon\\pi/T</span> and <span class=\"fl-inline\">-\\epsilon\\pi/T</span>. Fixing endpoint positions leaves the endpoint slopes free.</p>",
  "other": {
   "B": "<p>The displacement is proportional to <span class=\"fl-inline\">\\sin0</span> and <span class=\"fl-inline\">\\sin\\pi</span>, both zero.</p>",
   "C": "<p>A zero of a sine need not be a zero of its derivative. Here both endpoint slopes change.</p>",
   "D": "<p>The two relevant cosines are <span class=\"fl-inline\">+1</span> and <span class=\"fl-inline\">-1</span>, so the velocity changes oppose each other.</p>"
  }
 },
 "MCQ-05": {
  "answer": "C",
  "page": 7,
  "why": "<p>Restrict the action to the one-parameter family and write <span class=\"fl-inline\">F(\\epsilon)=S[q+\\epsilon\\eta]</span>. The first variation in direction <span class=\"fl-inline\">\\eta</span> is the linear coefficient in the local expansion,</p><span class=\"fl-display\">F(\\epsilon)=F(0)+\\epsilon\\,\\delta S[q;\\eta]+O(\\epsilon^2).</span><p>Thus <span class=\"fl-inline\">\\delta S[q;\\eta]=F'(0)</span> when this expansion exists.</p>",
  "other": {
   "A": "<p>The value at zero is the action of the reference path itself.</p>",
   "B": "<p>A finite change includes higher powers of the displacement. It coincides with the derivative only in special cases.</p>",
   "D": "<p>The second derivative measures quadratic response after the linear term has been extracted.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 8,
  "why": "<p>For a stationary path the first variation must vanish in <b>every</b> admissible direction. A single direction can miss a change. For example, <span class=\"fl-inline\">F(x,y)=x</span> has zero derivative along <span class=\"fl-inline\">y</span> at the origin and derivative one along <span class=\"fl-inline\">x</span> there.</p>",
  "other": {
   "B": "<p>Scaling a direction scales its first variation. It does not probe an independent change of shape.</p>",
   "C": "<p>Adding a fixed constant to the Lagrangian changes the action value without changing its first variation for fixed times.</p>",
   "D": "<p>Curvature along one direction leaves the slopes along other directions undetermined.</p>"
  }
 },
 "MCQ-07": {
  "answer": "A",
  "page": 8,
  "why": "<p>Stationarity removes the linear term in each admissible direction. Quadratic changes may increase the action, decrease it, have mixed signs or vanish. The simple functions <span class=\"fl-inline\">x^2</span>, <span class=\"fl-inline\">-x^2</span> and <span class=\"fl-inline\">x^2-y^2</span> all have zero gradient at the origin but different local behavior.</p>",
  "other": {
   "B": "<p>Zero slopes give no global comparison, and they do not even guarantee a local minimum.</p>",
   "C": "<p>A positive quadratic change in any allowed direction rules out a maximum without spoiling stationarity.</p>",
   "D": "<p>The first-order change can vanish while a quadratic change remains.</p>"
  }
 },
 "MCQ-08": {
  "answer": "C",
  "page": 9,
  "why": "<p>Along a stationary path the second variation sets the leading change when it is nonzero.</p><span class=\"fl-display\">\\Delta S=\\tfrac12\\epsilon^2\\delta^2S[q;\\eta]+o(\\epsilon^2).</span><p>Opposite signs for two allowed directions give nearby paths above and below the reference action. That establishes a saddle.</p>",
  "other": {
   "A": "<p>The negative quadratic change provides nearby paths with smaller action.</p>",
   "B": "<p>The positive direction gives larger action, ruling out a maximum.</p>",
   "D": "<p>Curvature is independent of the vanishing of the first derivative. A saddle has zero first variation.</p>"
  }
 },
 "MCQ-09": {
  "answer": "D",
  "page": 10,
  "why": "<p>Differentiating <span class=\"fl-inline\">q_\\epsilon=q+\\epsilon\\eta</span> with respect to time gives <span class=\"fl-inline\">\\dot q_\\epsilon=\\dot q+\\epsilon\\dot\\eta</span>. At fixed <span class=\"fl-inline\">t</span>, apply the chain rule to both arguments.</p><span class=\"fl-display\">\\left.\\frac{dL}{d\\epsilon}\\right|_0=L_q\\eta+L_{\\dot q}\\dot\\eta.</span><p>Each change multiplies the partial derivative with respect to its own argument.</p>",
  "other": {
   "A": "<p>A position change also changes velocity for a time-dependent perturbation. This drops the velocity term.</p>",
   "B": "<p>This would suffice for a cyclic coordinate, but a general Lagrangian depends on position as well.</p>",
   "C": "<p>The two variations have been interchanged. A change of velocity multiplies <span class=\"fl-inline\">L_{\\dot q}</span>.</p>"
  }
 },
 "MCQ-10": {
  "answer": "B",
  "page": 11,
  "why": "<p>Once the function <span class=\"fl-inline\">\\eta(t)</span> has been chosen its derivative is fixed. For example, setting <span class=\"fl-inline\">\\eta</span> identically zero also eliminates <span class=\"fl-inline\">\\dot\\eta</span>. Integration by parts puts both interior contributions against the same arbitrary function and separates out the endpoint term.</p>",
  "other": {
   "A": "<p>Integration by parts displays a boundary contribution. Its value depends on the endpoint conditions.</p>",
   "C": "<p>For a moving free particle <span class=\"fl-inline\">L_{\\dot q}=m\\dot q</span> need not vanish even on the stationary path.</p>",
   "D": "<p>Rewriting the first variation preserves the stationarity condition. It supplies no second-order information.</p>"
  }
 },
 "MCQ-11": {
  "answer": "B",
  "page": 11,
  "why": "<p>Apply the product rule <span class=\"fl-inline\">d(p\\eta)/dt=\\dot p\\,\\eta+p\\dot\\eta</span>. Solve for the last term and integrate.</p><span class=\"fl-display\">\\int_{t_1}^{t_2}p\\dot\\eta\\,dt=[p\\eta]_{t_1}^{t_2}-\\int_{t_1}^{t_2}\\dot p\\,\\eta\\,dt.</span><p>The minus sign comes from moving the momentum derivative to the other side.</p>",
  "other": {
   "A": "<p>The product rule yields the sum of the two integrals equal to <span class=\"fl-inline\">B</span>. Isolating the required one subtracts <span class=\"fl-inline\">J</span>.</p>",
   "C": "<p>The endpoint evaluation enters as upper minus lower, with no extra overall minus sign.</p>",
   "D": "<p>This expression omits the bracket before any reason has been given for it to vanish.</p>"
  }
 },
 "MCQ-12": {
  "answer": "D",
  "page": 12,
  "why": "<p>Each endpoint product contains the variation of the endpoint position. Since <span class=\"fl-inline\">\\eta(t_1)=\\eta(t_2)=0</span>, both products vanish for any finite momenta. A free particle crossing a finite displacement provides an example with constant nonzero momentum.</p>",
  "other": {
   "A": "<p>A nonzero momentum can multiply a zero displacement at either end.</p>",
   "B": "<p>Even a time-dependent momentum has zero endpoint products if each displacement vanishes.</p>",
   "C": "<p>The bracket contains <span class=\"fl-inline\">\\eta</span>, and fixed position does not require its derivative to vanish.</p>"
  }
 },
 "MCQ-13": {
  "answer": "C",
  "page": 13,
  "why": "<p>Once the endpoints are fixed, the variation reduces to</p><span class=\"fl-display\">\\delta S=\\int_{t_1}^{t_2}\\left(L_q-\\frac{d}{dt}L_{\\dot q}\\right)\\eta\\,dt.</span><p>Arbitrary smooth interior variations force the bracket to vanish pointwise for a smooth path. Rearranging gives the Euler–Lagrange equation.</p>",
  "other": {
   "A": "<p>The two partial derivatives enter one equation because the position and velocity variations are linked.</p>",
   "B": "<p>This reverses the force sign. For <span class=\"fl-inline\">L=m\\dot q^2/2-V(q)</span> it would predict <span class=\"fl-inline\">m\\ddot q=+V'(q)</span>.</p>",
   "D": "<p>Integration by parts transfers a time derivative to the velocity derivative <span class=\"fl-inline\">L_{\\dot q}</span>.</p>"
  }
 },
 "MCQ-14": {
  "answer": "D",
  "page": 14,
  "why": "<p>Hold every coordinate but <span class=\"fl-inline\">q_i</span> fixed and vary only that coordinate. The resulting equation is</p><span class=\"fl-display\">\\frac{d}{dt}\\frac{\\partial L}{\\partial\\dot q_i}=\\frac{\\partial L}{\\partial q_i}.</span><p>Repeat for each independent coordinate. These equations can be coupled even though the variations can be chosen separately.</p>",
  "other": {
   "A": "<p>A scalar function can have several independent directional derivatives, one along each coordinate.</p>",
   "B": "<p>Endpoints provide data for the solution. Their number does not count the interior equations of motion.</p>",
   "C": "<p>Each velocity variation is already fixed by its corresponding coordinate variation.</p>"
  }
 },
 "MCQ-15": {
  "answer": "C",
  "page": 15,
  "why": "<p>If a continuous residual <span class=\"fl-inline\">R</span> were positive at some interior time, continuity would give an interval where it stays positive. A nonnegative smooth bump supported there would have <span class=\"fl-inline\">\\int R\\eta\\,dt&gt;0</span>. The same argument with reversed sign rules out a negative residual.</p>",
  "other": {
   "A": "<p>A sign change is unnecessary. A bump can isolate any interval of one sign, defeating cancellation elsewhere.</p>",
   "B": "<p>Arbitrarily localized tests give much more information than a single integral over the whole interval.</p>",
   "D": "<p>A nonzero constant times a bump with positive area has nonzero integral.</p>"
  }
 },
 "MCQ-16": {
  "answer": "A",
  "page": 15,
  "why": "<p>The unweighted integral of <span class=\"fl-inline\">R(t)=t-1/2</span> vanishes on <span class=\"fl-inline\">[0,1]</span> because the two halves cancel. Near <span class=\"fl-inline\">t=3/4</span>, however, the residual is positive. A nonnegative bump with nonzero area supported in that region gives a positive integral and detects the failure.</p>",
  "other": {
   "B": "<p>This shape is symmetric about <span class=\"fl-inline\">1/2</span>. Its product with the antisymmetric residual integrates to zero.</p>",
   "C": "<p>This sine has the same value at <span class=\"fl-inline\">t</span> and <span class=\"fl-inline\">1-t</span>, so the weighted contributions on opposite sides cancel.</p>",
   "D": "<p>The zero test yields zero for every residual and cannot discriminate between them.</p>"
  }
 },
 "MCQ-17": {
  "answer": "B",
  "page": 16,
  "why": "<p>For <span class=\"fl-inline\">L=m\\dot x^2/2-V(x)</span> the momentum is <span class=\"fl-inline\">\\partial L/\\partial\\dot x=m\\dot x</span> and the coordinate derivative is <span class=\"fl-inline\">-V'(x)</span>. The Euler–Lagrange equation therefore gives</p><span class=\"fl-display\">m\\ddot x=-V'(x).</span><p>For a quadratic potential with positive curvature the force points toward its minimum, checking the sign.</p>",
  "other": {
   "A": "<p>The sign would be positive if the Lagrangian contained <span class=\"fl-inline\">+V</span>. Here the potential is subtracted.</p>",
   "C": "<p>The potential gradient has force units, and must equal a rate of change of momentum.</p>",
   "D": "<p>The potential itself has energy units. Its spatial derivative supplies force units.</p>"
  }
 },
 "MCQ-18": {
  "answer": "D",
  "page": 17,
  "why": "<p>The shifted Lagrangian is <span class=\"fl-inline\">L-C</span>. For fixed times every trial action shifts by the same amount,</p><span class=\"fl-display\">S'[x]=S[x]-C(t_2-t_1).</span><p>This additive term has zero path variation. Equivalently, the derivative of <span class=\"fl-inline\">V+C</span> is still <span class=\"fl-inline\">V'</span>, leaving the force unchanged.</p>",
  "other": {
   "A": "<p>An additive energy has zero spatial derivative and therefore produces no force.</p>",
   "B": "<p>All candidate actions shift equally, so their stationary paths are unchanged.</p>",
   "C": "<p>The potential enters the Lagrangian with a minus sign. A positive shift of potential lowers the action.</p>"
  }
 },
 "MCQ-19": {
  "answer": "A",
  "page": 18,
  "why": "<p>For a free particle <span class=\"fl-inline\">L=m\\dot x^2/2</span>. The endpoints fix <span class=\"fl-inline\">\\int_0^T\\dot x\\,dt=\\Delta x</span>. By the Cauchy–Schwarz inequality,</p><span class=\"fl-display\">S=\\frac m2\\int_0^T\\dot x^2\\,dt\\ge\\frac{m(\\Delta x)^2}{2T}.</span><p>Equality requires constant signed velocity <span class=\"fl-inline\">\\Delta x/T</span>. Reversals spend part of the interval undoing displacement.</p>",
  "other": {
   "B": "<p>Equal times spent moving at opposite velocities would give zero displacement.</p>",
   "C": "<p>Covering the distance in half the time doubles the speed during motion, making the action twice the minimum.</p>",
   "D": "<p>Displacement fixes the integral of velocity, whereas the action depends on the integral of its square.</p>"
  }
 },
 "MCQ-20": {
  "answer": "D",
  "page": 18,
  "why": "<p>Write <span class=\"fl-inline\">v=\\bar v+u</span> with <span class=\"fl-inline\">\\bar v=\\Delta x/T</span>. The cross term vanishes because <span class=\"fl-inline\">\\int_0^T u\\,dt=0</span>. Expanding the kinetic action gives</p><span class=\"fl-display\">S=\\frac{mT}{2}\\bar v^2+\\frac m2\\int_0^T u^2\\,dt.</span><p>The second term is nonnegative and vanishes only for zero fluctuations up to sets of measure zero.</p>",
  "other": {
   "A": "<p>This is the cross term, which vanishes because the fluctuating velocity has zero mean.</p>",
   "B": "<p>Squaring the fluctuating part of the velocity contributes a positive term for a particle of positive mass.</p>",
   "C": "<p>Integrating before squaring would give zero even for large fluctuations of opposite signs.</p>"
  }
 },
 "MCQ-21": {
  "answer": "D",
  "page": 19,
  "why": "<p>With upward <span class=\"fl-inline\">y</span>, the potential is <span class=\"fl-inline\">mgy</span>. Hence <span class=\"fl-inline\">L_y=-mg</span> and <span class=\"fl-inline\">dL_{\\dot y}/dt=m\\ddot y</span>. Equating them gives <span class=\"fl-inline\">\\ddot y=-g</span>, independent of <span class=\"fl-inline\">m</span>. The negative sign agrees with a downward acceleration.</p>",
  "other": {
   "A": "<p>Increasing <span class=\"fl-inline\">y</span> raises the potential, so the force points in the negative direction.</p>",
   "B": "<p>Constant acceleration follows from the nonzero constant force. Zero acceleration would require zero potential gradient here.</p>",
   "C": "<p>The factor of two from differentiating the squared velocity cancels the one half. It does not multiply gravity.</p>"
  }
 },
 "MCQ-22": {
  "answer": "B",
  "page": 20,
  "why": "<p>Integrate <span class=\"fl-inline\">\\ddot y=-g</span> twice with <span class=\"fl-inline\">y(0)=y_0</span>. The second endpoint fixes the remaining constant.</p><span class=\"fl-display\">y(t)=y_0+v_0t-\\tfrac12gt^2,\\qquad v_0=\\frac{y_T-y_0}{T}+\\frac{gT}{2}.</span><p>If the endpoints have equal heights, the launch velocity is upward and the velocity vanishes midway through the flight.</p>",
  "other": {
   "A": "<p>The mean velocity is below the initial velocity because gravity slows the upward component throughout the interval.</p>",
   "C": "<p>This subtracts the gravitational correction, leaving the trajectory short of its target by <span class=\"fl-inline\">gT^2</span>.</p>",
   "D": "<p>The full velocity change has magnitude <span class=\"fl-inline\">gT</span>. The correction from mean to initial velocity is only half of it.</p>"
  }
 },
 "MCQ-23": {
  "answer": "C",
  "page": 21,
  "why": "<p>The potential <span class=\"fl-inline\">V=m\\omega^2x^2/2</span> gives <span class=\"fl-inline\">V'=m\\omega^2x</span>. The Euler–Lagrange equation is <span class=\"fl-inline\">m\\ddot x=-m\\omega^2x</span>. Its solutions are combinations of <span class=\"fl-inline\">\\cos\\omega t</span> and <span class=\"fl-inline\">\\sin\\omega t</span> with coefficients constrained by the endpoints.</p>",
  "other": {
   "A": "<p>This describes an inverted oscillator with a force directed away from zero.</p>",
   "B": "<p>The restoring force depends on displacement. The proposed velocity term also has the wrong units for acceleration.</p>",
   "D": "<p>Zero acceleration is the free-particle equation. The oscillator has a restoring force away from the origin.</p>"
  }
 },
 "MCQ-24": {
  "answer": "B",
  "page": 22,
  "why": "<p>Perturb the stationary zero path by <span class=\"fl-inline\">\\epsilon\\sin(\\pi t/T)</span>. Both endpoints stay fixed. The averages of the squared sine and cosine are each <span class=\"fl-inline\">1/2</span>, giving</p><span class=\"fl-display\">\\Delta S=\\frac{m\\epsilon^2T}{4}\\left[\\left(\\frac\\pi T\\right)^2-\\omega^2\\right].</span><p>For <span class=\"fl-inline\">T&gt;\\pi/\\omega</span> this direction lowers the action. Sufficiently rapid sine variations still raise it, confirming a saddle.</p>",
  "other": {
   "A": "<p>For a long interval the negative potential contribution outweighs the kinetic contribution of this perturbation.</p>",
   "C": "<p>The sine vanishes at both <span class=\"fl-inline\">0</span> and <span class=\"fl-inline\">T</span>.</p>",
   "D": "<p>The zero path is stationary. The negative change is quadratic in <span class=\"fl-inline\">\\epsilon</span>.</p>"
  }
 },
 "MCQ-25": {
  "answer": "C",
  "page": 22,
  "why": "<p>Insert <span class=\"fl-inline\">x+\\epsilon\\eta</span> into both squares in the Lagrangian. The coefficient of <span class=\"fl-inline\">\\epsilon^2</span> is half the second derivative of the action with respect to <span class=\"fl-inline\">\\epsilon</span>, so</p><span class=\"fl-display\">\\delta^2 S=\\int_0^T(m\\dot\\eta^2-k\\eta^2)\\,dt.</span><p>The negative term comes from subtracting the elastic potential. The result depends on the shape of the perturbation.</p>",
  "other": {
   "A": "<p>Adding the two terms would correspond to varying the integral of the energy. The action contains their difference.</p>",
   "B": "<p>This is the coefficient of <span class=\"fl-inline\">\\epsilon^2</span>. Differentiating twice gives an additional factor of two.</p>",
   "D": "<p>This expression is linear in the variation and belongs to the first derivative.</p>"
  }
 },
 "MCQ-26": {
  "answer": "A",
  "page": 23,
  "why": "<p>The mode <span class=\"fl-inline\">\\eta=\\sin(2\\pi t/T)</span> has derivative <span class=\"fl-inline\">(2\\pi/T)\\cos(2\\pi t/T)</span>. Both squared trigonometric factors integrate to <span class=\"fl-inline\">T/2</span>, hence</p><span class=\"fl-display\">\\delta^2 S=\\frac{mT}{2}\\left[(2\\pi/T)^2-\\omega^2\\right].</span><p>The sign changes at <span class=\"fl-inline\">T=2\\pi/\\omega</span>. This second mode needs twice the interval of the first mode to reach zero curvature.</p>",
  "other": {
   "B": "<p>This is the threshold for <span class=\"fl-inline\">\\sin(\\pi t/T)</span>. The stated variation has twice that angular frequency at fixed duration.</p>",
   "C": "<p>At this duration the test frequency is <span class=\"fl-inline\">4\\omega</span>, so the kinetic contribution still dominates.</p>",
   "D": "<p>Increasing the time reduces the derivative of the test function until the negative potential term dominates.</p>"
  }
 },
 "MCQ-27": {
  "answer": "B",
  "page": 24,
  "why": "<p>A smooth invertible change <span class=\"fl-inline\">x=x(q)</span> relabels the same physical histories. Variations obey <span class=\"fl-inline\">\\delta x=(dx/dq)\\,\\delta q</span>. Where <span class=\"fl-inline\">dx/dq\\ne0</span>, varying <span class=\"fl-inline\">q</span> can probe every local variation of <span class=\"fl-inline\">x</span>. Rewriting the Lagrangian in the new coordinates preserves the Euler–Lagrange form.</p>",
  "other": {
   "A": "<p>Angles are legitimate generalized coordinates. Their units are reflected in the Lagrangian and conjugate momenta.</p>",
   "C": "<p>Position-dependent kinetic coefficients are common in curved coordinates and enter the ordinary derivatives of <span class=\"fl-inline\">L</span>.</p>",
   "D": "<p>A cyclic coordinate yields a conserved momentum. Cyclicity is unnecessary for using the variational equations.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 25,
  "why": "<p>Write <span class=\"fl-inline\">x=q^2</span> on the branch <span class=\"fl-inline\">q&gt;0</span>. Even a free particle then has <span class=\"fl-inline\">L=2mq^2\\dot q^2</span>. The Euler–Lagrange equation simplifies to</p><span class=\"fl-display\">q\\ddot q+\\dot q^2=0.</span><p>Using <span class=\"fl-inline\">\\ddot x=2(q\\ddot q+\\dot q^2)</span> recovers zero physical acceleration. The extra term is geometric.</p>",
  "other": {
   "A": "<p>The trajectory in <span class=\"fl-inline\">x</span> is still a straight line at constant speed. No physical interaction has been introduced.</p>",
   "C": "<p>The change is time independent, and the same conserved kinetic energy is expressed in new variables.</p>",
   "D": "<p>On <span class=\"fl-inline\">q&gt;0</span> the mapping has a nonzero derivative and is invertible.</p>"
  }
 },
 "MCQ-29": {
  "answer": "D",
  "page": 26,
  "why": "<p>During <span class=\"fl-inline\">dt</span> the radial displacement is <span class=\"fl-inline\">dr</span> and the perpendicular arc displacement is <span class=\"fl-inline\">r\\,d\\theta</span>. The squared speed is their squared sum divided by <span class=\"fl-inline\">dt^2</span>. Multiplying by <span class=\"fl-inline\">m/2</span> gives</p><span class=\"fl-display\">T=\\tfrac12m(\\dot r^2+r^2\\dot\\theta^2).</span><p>With fixed radius only the tangential speed <span class=\"fl-inline\">r\\dot\\theta</span> remains.</p>",
  "other": {
   "A": "<p>Angular rate needs a factor of radius to have speed units.</p>",
   "B": "<p>This introduces a cross term between orthogonal radial and tangential directions.</p>",
   "C": "<p>Both components contribute positively to the squared speed. Pure rotation cannot give negative kinetic energy.</p>"
  }
 },
 "MCQ-30": {
  "answer": "B",
  "page": 26,
  "why": "<p>The angular term in <span class=\"fl-inline\">L</span> is <span class=\"fl-inline\">mr^2\\dot\\theta^2/2</span> when the potential is velocity independent. Differentiate with respect to <span class=\"fl-inline\">\\dot\\theta</span> while holding <span class=\"fl-inline\">r</span> fixed.</p><span class=\"fl-display\">p_\\theta=mr^2\\dot\\theta.</span><p>This equals the angular momentum about the origin because the tangential momentum is <span class=\"fl-inline\">mr\\dot\\theta</span> and its lever arm is <span class=\"fl-inline\">r</span>.</p>",
  "other": {
   "A": "<p>This is tangential linear momentum. The angular momentum includes a further factor of the radius.</p>",
   "C": "<p>Radial momentum is conjugate to <span class=\"fl-inline\">r</span>.</p>",
   "D": "<p>This is the kinetic energy of the angular motion. Differentiation removes one power of angular velocity.</p>"
  }
 },
 "MCQ-31": {
  "answer": "A",
  "page": 27,
  "why": "<p>A cyclic coordinate does not appear explicitly in the Lagrangian. Consequently <span class=\"fl-inline\">\\partial L/\\partial q=0</span>. The equation <span class=\"fl-inline\">\\dot p_q=\\partial L/\\partial q</span> now integrates to a constant <span class=\"fl-inline\">p_q=\\partial L/\\partial\\dot q</span>, even when the coordinate itself changes.</p>",
  "other": {
   "B": "<p>The coordinate can advance steadily while its conjugate momentum stays constant.</p>",
   "C": "<p>A position-dependent kinetic coefficient involving another coordinate can change the velocity at fixed momentum.</p>",
   "D": "<p>The Lagrangian can change when other coordinates or time change.</p>"
  }
 },
 "MCQ-32": {
  "answer": "B",
  "page": 28,
  "why": "<p>For a central potential the angle is cyclic, so <span class=\"fl-inline\">mr^2\\dot\\theta</span> is conserved. Setting <span class=\"fl-inline\">r'=2r</span> gives <span class=\"fl-inline\">4r^2\\dot\\theta'=r^2\\dot\\theta</span>. The angular speed drops by four while the angle can keep advancing.</p>",
  "other": {
   "A": "<p>Vanishing angular speed at a finite radius would require zero angular momentum.</p>",
   "C": "<p>Doubling angular speed along with radius would multiply angular momentum by eight.</p>",
   "D": "<p>Constant angular speed with doubled radius would quadruple the conserved angular momentum.</p>"
  }
 },
 "MCQ-33": {
  "answer": "C",
  "page": 29,
  "why": "<p>Integrating the total derivative gives <span class=\"fl-inline\">F(q_2,t_2)-F(q_1,t_1)</span>. Both endpoint events are fixed, so the variation of this contribution vanishes. The interior equations and stationary paths are unchanged, even if <span class=\"fl-inline\">L'</span> differs from <span class=\"fl-inline\">L</span> along the path.</p>",
  "other": {
   "A": "<p>The term <span class=\"fl-inline\">dF/dt=F_q\\dot q+F_t</span> shifts the canonical momentum by <span class=\"fl-inline\">F_q</span>.</p>",
   "B": "<p>A total time derivative can be nonzero throughout the interval. Only its integrated boundary values have fixed variation.</p>",
   "D": "<p>In the Euler–Lagrange expression the time derivative of the added momentum cancels the added coordinate derivative.</p>"
  }
 },
 "MCQ-34": {
  "answer": "B",
  "page": 29,
  "why": "<p>Apply the fundamental theorem of calculus to the added derivative. With <span class=\"fl-inline\">F(x)=ax^2</span>,</p><span class=\"fl-display\">S'-S=a[(3\\ell)^2-\\ell^2]=8a\\ell^2.</span><p>The shift is the same for every path with those endpoints. Hence two numerically different actions yield the same stationary paths.</p>",
  "other": {
   "A": "<p>The variation of the shift is zero. The value of the shift need not vanish.</p>",
   "C": "<p>Squaring the endpoint difference gives <span class=\"fl-inline\">4\\ell^2</span>. The integral requires the difference of the endpoint squares.</p>",
   "D": "<p>Adding the endpoint values misses the minus sign from the lower limit.</p>"
  }
 },
 "MCQ-35": {
  "answer": "C",
  "page": 30,
  "why": "<p>For a charge at rest the electrostatic potential energy is <span class=\"fl-inline\">q\\phi</span>, which enters <span class=\"fl-inline\">L</span> with a minus sign. The vector coupling must be linear in velocity to provide a magnetic term that reverses when the velocity reverses.</p><span class=\"fl-display\">L_{\\rm int}=q\\mathbf v\\cdot\\mathbf A-q\\phi.</span><p>Each contribution has energy units in SI.</p>",
  "other": {
   "A": "<p>The positive scalar term would give the wrong electrostatic force when the vector potential vanishes.</p>",
   "B": "<p>A function of position alone cannot produce the magnetic velocity dependence. In SI this expression also lacks a speed factor for energy units.</p>",
   "D": "<p>This reverses the magnetic coupling and gives the wrong sign for the induced electric field.</p>"
  }
 },
 "MCQ-36": {
  "answer": "C",
  "page": 31,
  "why": "<p>The momentum component is <span class=\"fl-inline\">mv_i+qA_i</span>. When differentiating it, include the time dependence along the moving trajectory. With repeated <span class=\"fl-inline\">j</span> summed, the equation becomes</p><span class=\"fl-display\">m\\dot v_i=q[-\\partial_i\\phi-\\partial_t A_i+v_j(\\partial_i A_j-\\partial_j A_i)].</span><p>The last difference of spatial derivatives is <span class=\"fl-inline\">(\\mathbf v\\times\\mathbf B)_i</span>. The other terms give <span class=\"fl-inline\">E_i</span>.</p>",
  "other": {
   "A": "<p>This drops the vector coupling and would miss both the magnetic force and the induced field.</p>",
   "B": "<p>This reverses the sign obtained from the antisymmetric pair of spatial derivatives of the vector potential.</p>",
   "D": "<p>Reversing the cross product changes its sign. Suppressing the time derivative of the vector potential also loses part of the electric field.</p>"
  }
 },
 "MCQ-37": {
  "answer": "B",
  "page": 32,
  "why": "<p>Substitute the changed potentials into <span class=\"fl-inline\">q\\mathbf v\\cdot\\mathbf A-q\\phi</span>. The extra terms combine by the chain rule along the particle’s path,</p><span class=\"fl-display\">\\Delta L=q(\\mathbf v\\cdot\\nabla\\chi+\\partial_t\\chi)=q\\frac{d\\chi}{dt}.</span><p>The total derivative includes both the spatial motion and the explicit time change.</p>",
  "other": {
   "A": "<p>This includes only the scalar-potential change and misses <span class=\"fl-inline\">q\\mathbf v\\cdot\\nabla\\chi</span>.</p>",
   "C": "<p>The sign of the change in the scalar potential is reversed again by the minus sign in <span class=\"fl-inline\">-q\\phi</span>.</p>",
   "D": "<p>Unchanged fields do not require unchanged Lagrangian values. The action can gain an endpoint contribution.</p>"
  }
 },
 "MCQ-38": {
  "answer": "A",
  "page": 33,
  "why": "<p>The gauge change adds a fixed endpoint difference to the action, leaving the same physical motion. Meanwhile</p><span class=\"fl-display\">\\mathbf p_{\\rm can}=m\\mathbf v+q\\mathbf A,\\qquad \\Delta\\mathbf p_{\\rm can}=q\\nabla\\chi.</span><p>The mechanical momentum <span class=\"fl-inline\">\\mathbf p_{\\rm can}-q\\mathbf A=m\\mathbf v</span> stays unchanged.</p>",
  "other": {
   "B": "<p>Adding a gradient to <span class=\"fl-inline\">\\mathbf A</span> does not change its curl.</p>",
   "C": "<p>The shift of canonical momentum cancels the vector potential shift in the mechanical momentum.</p>",
   "D": "<p>The potentials can change without changing either field.</p>"
  }
 },
 "MCQ-39": {
  "answer": "D",
  "page": 33,
  "why": "<p>Proper time satisfies <span class=\"fl-inline\">d\\tau=dt\\sqrt{1-v^2/c^2}</span>. Multiplying by <span class=\"fl-inline\">-mc^2</span> and identifying the coefficient of <span class=\"fl-inline\">dt</span> gives the Lagrangian. At low speed it expands to <span class=\"fl-inline\">-mc^2+mv^2/2+\\cdots</span>, recovering the Newtonian kinetic term up to a constant.</p>",
  "other": {
   "A": "<p>This is the total relativistic energy. The proper-time rate is <span class=\"fl-inline\">1/\\gamma</span>.</p>",
   "B": "<p>Relativistic kinetic energy vanishes at rest, whereas the specified proper-time integrand gives <span class=\"fl-inline\">-mc^2</span> there.</p>",
   "C": "<p>This flips the overall sign specified in the action and would give a negative leading kinetic term.</p>"
  }
 },
 "MCQ-40": {
  "answer": "C",
  "page": 34,
  "why": "<p>Differentiate the square root with respect to <span class=\"fl-inline\">v_i</span>. The minus sign inside the root cancels the overall minus sign and the factor <span class=\"fl-inline\">2v_i</span> cancels the one half.</p><span class=\"fl-display\">p_i=\\frac{\\partial L}{\\partial v_i}=\\frac{mv_i}{\\sqrt{1-v^2/c^2}}=\\gamma mv_i.</span><p>The low-speed limit is <span class=\"fl-inline\">mv_i</span>.</p>",
  "other": {
   "A": "<p>Differentiating the square root places it in the denominator.</p>",
   "B": "<p>There are two minus signs in the chain rule, producing positive momentum along the velocity.</p>",
   "D": "<p>This is the leading low-speed approximation. The exact derivative retains the Lorentz factor.</p>"
  }
 },
 "MCQ-41": {
  "answer": "D",
  "page": 35,
  "why": "<p>The small parameter is the dimensionless ratio <span class=\"fl-inline\">z=v^2/c^2</span>. The expansion <span class=\"fl-inline\">\\sqrt{1-z}=1-z/2+O(z^2)</span> gives</p><span class=\"fl-display\">-mc^2\\sqrt{1-v^2/c^2}=-mc^2+\\tfrac12mv^2+O(mv^4/c^2).</span><p>The overall minus sign makes the leading speed-dependent term positive.</p>",
  "other": {
   "A": "<p>The original expression equals <span class=\"fl-inline\">-mc^2</span> at rest, fixing the sign of the constant.</p>",
   "B": "<p>The derivative of the square root at unit argument gives the missing one half.</p>",
   "C": "<p>The square root decreases as speed increases. Multiplying by a negative constant makes the Lagrangian increase.</p>"
  }
 },
 "MCQ-42": {
  "answer": "A",
  "page": 36,
  "why": "<p>When the endpoints in time are fixed, the rest term integrates to <span class=\"fl-inline\">-mc^2(t_2-t_1)</span> on every candidate path. Its variation is zero. Neither the position derivative nor the velocity derivative of this constant affects the mechanical equation.</p>",
  "other": {
   "B": "<p>A spatially constant term has zero gradient and supplies no force.</p>",
   "C": "<p>The rest term has zero velocity derivative. Dropping it cannot alter the canonical momentum.</p>",
   "D": "<p>Removing a constant leaves the positive coefficient of <span class=\"fl-inline\">v^2</span> unchanged.</p>"
  }
 },
 "MCQ-43": {
  "answer": "B",
  "page": 36,
  "why": "<p>A test variation supported inside <span class=\"fl-inline\">(a,b)</span> leaves the rest of the action untouched. Stationarity therefore gives</p><span class=\"fl-display\">\\int_a^b\\left(L_q-\\frac{dL_{\\dot q}}{dt}\\right)\\eta\\,dt=0</span><p>for every smooth interior bump. The residual must vanish within that segment. The segment can be placed anywhere inside the full interval.</p>",
  "other": {
   "A": "<p>Stationarity constrains the change of the integral. Its numerical value can be nonzero.</p>",
   "C": "<p>Paths can have different Lagrangians while agreeing at both endpoints.</p>",
   "D": "<p>The local first-variation argument works for saddles as well as minima.</p>"
  }
 },
 "MCQ-44": {
  "answer": "A",
  "page": 37,
  "why": "<p>The fixed endpoints specify which histories are compared. Varying the action gives a local equation such as <span class=\"fl-inline\">m\\ddot x=-V'(x)</span>. Given position and velocity at one time, a smooth regular force law can be integrated forward without supplying a final position.</p>",
  "other": {
   "B": "<p>The comparison is a mathematical operation used to derive a differential equation. It requires no search carried out by the particle.</p>",
   "C": "<p>An ordinary mechanical Lagrangian can depend only on the current position, velocity and time.</p>",
   "D": "<p>The final position can select which solution of the local equation satisfies a boundary-value problem.</p>"
  }
 },
 "MCQ-45": {
  "answer": "A",
  "page": 38,
  "why": "<p>The action contribution to a real-time path amplitude is a unit complex phase. The ratio of phases for two paths is</p><span class=\"fl-display\">\\frac{e^{iS_2/\\hbar}}{e^{iS_1/\\hbar}}=e^{i(S_2-S_1)/\\hbar}.</span><p>Since action and <span class=\"fl-inline\">\\hbar</span> have the same units, the exponent is dimensionless. An action difference of <span class=\"fl-inline\">\\pi\\hbar</span> puts equal contributions in opposition.</p>",
  "other": {
   "B": "<p>A real exponential changes the magnitude instead of providing a unit phase.</p>",
   "C": "<p>This is a phase angle. Complex amplitudes use its exponential with the imaginary unit.</p>",
   "D": "<p>This inverse dependence would be singular at zero action and would fail to turn addition of segment actions into multiplication of phases.</p>"
  }
 },
 "MCQ-46": {
  "answer": "D",
  "page": 39,
  "why": "<p>For a perturbation of size <span class=\"fl-inline\">\\epsilon</span>, neighboring paths typically differ in phase by <span class=\"fl-inline\">\\epsilon\\,\\delta S/\\hbar</span> to first order. Near a stationary path this term vanishes. Rapidly rotating contributions elsewhere tend to cancel under summation, while a neighborhood of nearly equal phases can reinforce.</p>",
  "other": {
   "A": "<p>Cancellation is a property of the sum. A single phase factor has unit magnitude.</p>",
   "B": "<p>A saddle has nearby action values on both sides. Stationary phase depends on derivatives.</p>",
   "C": "<p>Adding a constant to the action changes its value at the saddle but leaves phase differences unchanged.</p>"
  }
 },
 "MCQ-47": {
  "answer": "A",
  "page": 40,
  "why": "<p>Vary the potential as <span class=\"fl-inline\">\\phi+\\epsilon\\eta</span> while keeping <span class=\"fl-inline\">\\rho</span> fixed. The linear term is <span class=\"fl-inline\">\\int(\\epsilon_0\\nabla\\phi\\cdot\\nabla\\eta-\\rho\\eta)\\,dV</span>. Integrate the gradient term by parts and use <span class=\"fl-inline\">\\eta=0</span> on the boundary.</p><span class=\"fl-display\">\\delta U=-\\int(\\epsilon_0\\nabla^2\\phi+\\rho)\\eta\\,dV.</span><p>Arbitrary interior variations then give Poisson’s equation with its negative source sign.</p>",
  "other": {
   "B": "<p>Integration by parts introduces a minus sign on the Laplacian term. The variation of <span class=\"fl-inline\">-\\rho\\phi</span> is also negative.</p>",
   "C": "<p>Laplace’s equation applies only in charge-free regions for this functional.</p>",
   "D": "<p>Stationarity with respect to field variations does not require a spatially uniform potential.</p>"
  }
 },
 "MCQ-48": {
  "answer": "D",
  "page": 40,
  "why": "<p>The divergence theorem applied to <span class=\"fl-inline\">\\eta\\nabla\\phi</span> gives the boundary contribution</p><span class=\"fl-display\">\\epsilon_0\\oint_{\\partial V}\\eta\\,\\partial_n\\phi\\,dA.</span><p>A fixed surface potential requires the <b>variation</b> <span class=\"fl-inline\">\\eta</span> to vanish there. The normal electric field can remain nonzero, for instance at a charged conductor.</p>",
  "other": {
   "A": "<p>The prescribed voltage can be nonzero. All admissible fields have the same boundary value.</p>",
   "B": "<p>Fixed potential constrains the tangential field on an equipotential. It does not force the normal field to vanish.</p>",
   "C": "<p>The argument uses pointwise boundary data and requires no neutrality assumption.</p>"
  }
 },
 "MCQ-49": {
  "answer": "C",
  "page": 41,
  "why": "<p>For uniform positive conductivity <span class=\"fl-inline\">\\sigma</span> and cross section <span class=\"fl-inline\">A</span>, write the axial current density as <span class=\"fl-inline\">J=I/A+u</span> with <span class=\"fl-inline\">\\int_A u\\,dA=0</span>. The power per unit length becomes</p><span class=\"fl-display\">P'=\\frac{I^2}{\\sigma A}+\\frac1\\sigma\\int_A u^2\\,dA.</span><p>The second term is nonnegative, giving a minimum for uniform current under these constraints.</p>",
  "other": {
   "A": "<p>The positive quadratic form follows from the stated linear Ohmic law. A different constitutive law needs its own analysis.</p>",
   "B": "<p>Zero current is the trivial unconstrained case. Fixing a nonzero total current makes the comparison meaningful.</p>",
   "D": "<p>Accumulation would violate the steady charge balance used for the conducting bar.</p>"
  }
 },
 "MCQ-50": {
  "answer": "D",
  "page": 42,
  "why": "<p>In the Ohmic problem the functional <span class=\"fl-inline\">\\int |\\mathbf J|^2/\\sigma\\,dV</span> is power. Current conservation and the imposed boundary currents restrict its competitors. Mechanical action <span class=\"fl-inline\">\\int L\\,dt</span> has units of energy times time, and its stationary paths can be saddles. The two variational arguments have different assumptions.</p>",
  "other": {
   "A": "<p>Power has units of joules per second. Action has units of joule-seconds.</p>",
   "B": "<p>Removing the imposed currents would admit zero current and change the minimization problem.</p>",
   "C": "<p>Conservative stationary motion can occur with no dissipation at all. Stationarity alone does not classify a minimum.</p>"
  }
 },
 "FRQ-01": {
  "page": 43,
  "why": "<p><b>(a)</b> An ordinary function maps finitely many numerical inputs to a number, whereas an action functional maps an entire history to one number. Since its integrand is a Lagrangian with energy units and it is integrated over time, action has units joule-second.</p><p><b>(b)</b> Use <i>q<sub>ε</sub>(t)=q(t)+εη(t)</i>, where <i>ε</i> is a small scalar and <i>η</i> is a sufficiently smooth arbitrary shape. Fixed endpoint positions require <i>η(t<sub>1</sub>)=η(t<sub>2</sub>)=0</i>; endpoint derivatives need not vanish.</p><p><b>(c)</b> The directional derivative is <i>δ S[q;η]=[dS(q+εη)/dε]<sub>ε=0</sub></i>. It retains the term linear in the deformation and depends on both the base path and direction.</p><p><b>(d)</b> A nonzero residual may be accidentally orthogonal to one chosen test function. Stationarity means zero first variation for every admissible localized deformation, which is strong enough to determine the interior equation.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: An ordinary function maps finitely many numerical inputs to a number, whereas an action functional maps an entire history to one number. Since its integrand is a Lagrangian with energy units and it is integrated over time, action has units joule-second.</li><li><b>Part (b), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Use <i>q<sub>ε</sub>(t)=q(t)+εη(t)</i>, where <i>ε</i> is a small scalar and <i>η</i> is a sufficiently smooth arbitrary shape. Fixed endpoint positions require <i>η(t<sub>1</sub>)=η(t<sub>2</sub>)=0</i>; endpoint derivatives need not vanish.</li><li><b>Part (c), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: The directional derivative is <i>δ S[q;η]=[dS(q+εη)/dε]<sub>ε=0</sub></i>. It retains the term linear in the deformation and depends on both the base path and direction.</li><li><b>Part (d), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: A nonzero residual may be accidentally orthogonal to one chosen test function. Stationarity means zero first variation for every admissible localized deformation, which is strong enough to determine the interior equation.</li></ul><p><b>Acceptable alternatives.</b> Equivalent notation for the first and second variations, an opposite but consistent sign convention for the Euler-Lagrange residual, component or vector derivations, direct Newtonian verification after a variational derivation, weak-form language, or a different admissible basis earns full credit. A student may choose shifted time origin, leave constants in symbolic form, or use a total-derivative-equivalent Lagrangian provided the endpoint contribution and physical equivalence are stated.</p><p><b>Common errors.</b> Typical mistakes are treating a functional as an ordinary function, checking only one variation, requiring endpoint velocity variations to vanish, declaring <i>η</i> and <i>(d(η)/dt)</i> independent, losing the integration-by-parts boundary term, asserting minimum when only stationarity is established, using <i>T+V</i>, omitting the polar metric factor, equating every canonical momentum with mass times coordinate rate, changing an electromagnetic gauge without the scalar potential, identifying the relativistic Lagrangian with energy, or applying a transport minimum outside linear steady response.</p>"
 },
 "FRQ-02": {
  "page": 44,
  "why": "<p><b>(a)</b> Taylor expansion gives <i>δ S=∫[(∂ L/∂ q)η+(∂ L/∂(d(q)/dt))(d(η)/dt)]dt</i>, with derivatives evaluated along the unvaried path.</p><p><b>(b)</b> Writing <i>p=∂ L/∂(d(q)/dt)</i>, integration by parts gives <i>∫ p(d(η)/dt) dt=</i><span class=\"fl-inline\">[p\\eta]_{t_1}^{t_2}</span><i>-∫(d(p)/dt) η dt</i>. The endpoint term must remain visible until the data are invoked.</p><p><b>(c)</b> Fixed endpoint positions make <i>η(t<sub>1</sub>)=η(t<sub>2</sub>)=0</i>. Thus <i>δ S=∫[∂ L/∂ q-d(∂ L/∂(d(q)/dt))/dt]η dt</i>. Arbitrariness of <i>η</i> makes the bracket zero.</p><p><b>(d)</b> For each independent <i>q<sub>i</sub></i>, vary only that component to obtain <i>d(∂ L/∂(d(q)/dt)<sub>i</sub>)/dt-∂ L/∂ q<sub>i</sub>=0</i>. Interactions couple the equations through the common Lagrangian.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Taylor expansion gives <i>δ S=∫[(∂ L/∂ q)η+(∂ L/∂(d(q)/dt))(d(η)/dt)]dt</i>, with derivatives evaluated along the unvaried path.</li><li><b>Part (b), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Writing <i>p=∂ L/∂(d(q)/dt)</i>, integration by parts gives <i>∫ p(d(η)/dt) dt=</i><span class=\"fl-inline\">[p\\eta]_{t_1}^{t_2}</span><i>-∫(d(p)/dt) η dt</i>. The endpoint term must remain visible until the data are invoked.</li><li><b>Part (c), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Fixed endpoint positions make <i>η(t<sub>1</sub>)=η(t<sub>2</sub>)=0</i>. Thus <i>δ S=∫[∂ L/∂ q-d(∂ L/∂(d(q)/dt))/dt]η dt</i>. Arbitrariness of <i>η</i> makes the bracket zero.</li><li><b>Part (d), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: For each independent <i>q<sub>i</sub></i>, vary only</li></ul><p>that component to obtain <i>d(∂ L/∂(d(q)/dt)<sub>i</sub>)/dt-∂ L/∂ q<sub>i</sub>=0</i>. Interactions couple the equations through the common Lagrangian.</p><p><b>Acceptable alternatives.</b> Equivalent notation for the first and second variations, an opposite but consistent sign convention for the Euler-Lagrange residual, component or vector derivations, direct Newtonian verification after a variational derivation, weak-form language, or a different admissible basis earns full credit. A student may choose shifted time origin, leave constants in symbolic form, or use a total-derivative-equivalent Lagrangian provided the endpoint contribution and physical equivalence are stated.</p><p><b>Common errors.</b> Typical mistakes are treating a functional as an ordinary function, checking only one variation, requiring endpoint velocity variations to vanish, declaring <i>η</i> and <i>(d(η)/dt)</i> independent, losing the integration-by-parts boundary term, asserting minimum when only stationarity is established, using <i>T+V</i>, omitting the polar metric factor, equating every canonical momentum with mass times coordinate rate, changing an electromagnetic gauge without the scalar potential, identifying the relativistic Lagrangian with energy, or applying a transport minimum outside linear steady response.</p>"
 },
 "FRQ-03": {
  "page": 45,
  "why": "<p><b>(a)</b> With <i>L=m(d(x)/dt)<sup>2</sup>/2</i>, Euler-Lagrange gives <i>d(m(d(x)/dt))/dt=0</i>, so acceleration vanishes.</p><p><b>(b)</b> The solution is <i>x(t)=x<sub>1</sub>+(x<sub>2</sub>-x<sub>1</sub>)(t-t<sub>1</sub>)/T</i>, with <i>v̄=(x<sub>2</sub>-x<sub>1</sub>)/T</i>. The two endpoint positions determine both constants.</p><p><b>(c)</b> Every competitor has <i>∫ u dt=0</i>. Expanding yields <i>S=(mT/2)v̄<sup>2</sup>+(m/2)∫ u<sup>2</sup>dt</i>. The second term is nonnegative and vanishes only for <i>u=0</i>, proving the minimum.</p><p><b>(d)</b> A path can keep the speed magnitude constant while reversing direction, but then it cannot keep the same signed velocity and generally needs discontinuities or extra travel. The variance proof concerns velocity consistent with fixed displacement.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: With <i>L=m(d(x)/dt)<sup>2</sup>/2</i>, Euler-Lagrange gives <i>d(m(d(x)/dt))/dt=0</i>, so acceleration vanishes.</li><li><b>Part (b), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: The solution is <i>x(t)=x<sub>1</sub>+(x<sub>2</sub>-x<sub>1</sub>)(t-t<sub>1</sub>)/T</i>, with <i>v̄=(x<sub>2</sub>-x<sub>1</sub>)/T</i>. The two endpoint positions determine both constants.</li><li><b>Part (c), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Every competitor has <i>∫ u dt=0</i>. Expanding yields <i>S=(mT/2)v̄<sup>2</sup>+(m/2)∫ u<sup>2</sup>dt</i>. The second term is nonnegative and vanishes only for <i>u=0</i>, proving the minimum.</li><li><b>Part (d), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: A path can keep the speed</li></ul><p>magnitude constant while reversing direction, but then it cannot keep the same signed velocity and generally needs discontinuities or extra travel. The variance proof concerns velocity consistent with fixed displacement.</p><p><b>Acceptable alternatives.</b> Equivalent notation for the first and second variations, an opposite but consistent sign convention for the Euler-Lagrange residual, component or vector derivations, direct Newtonian verification after a variational derivation, weak-form language, or a different admissible basis earns full credit. A student may choose shifted time origin, leave constants in symbolic form, or use a total-derivative-equivalent Lagrangian provided the endpoint contribution and physical equivalence are stated.</p><p><b>Common errors.</b> Typical mistakes are treating a functional as an ordinary function, checking only one variation, requiring endpoint velocity variations to vanish, declaring <i>η</i> and <i>(d(η)/dt)</i> independent, losing the integration-by-parts boundary term, asserting minimum when only stationarity is established, using <i>T+V</i>, omitting the polar metric factor, equating every canonical momentum with mass times coordinate rate, changing an electromagnetic gauge without the scalar potential, identifying the relativistic Lagrangian with energy, or applying a transport minimum outside linear steady response.</p>"
 },
 "FRQ-04": {
  "page": 46,
  "why": "<p><b>(a)</b> Use <i>L=m(d(y)/dt)<sup>2</sup>/2-mgy</i>. Then <i>d(m(d(y)/dt))/dt-(-mg)=0</i>, hence <i>(d²(y)/dt²)=-g</i>.</p><p><b>(b)</b> Integrating gives <i>y=At+B-gt<sup>2</sup>/2</i>. The initial endpoint gives <i>B=0</i>; the final endpoint gives <i>A=gT/2</i>. Therefore <i>y=(g/2)t(T-t)</i>.</p><p><b>(c)</b> The velocity is <i>g(T/2-t)</i>, so it vanishes at <i>t=T/2</i>. Substitution gives <i>y<sub>max</sub>=gT<sup>2</sup>/8</i>.</p><p><b>(d)</b> Rising increases potential energy, which enters with a minus sign, but reaching height rapidly raises kinetic action. Only the variation of their combined time integral determines the stationary balance.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Use <i>L=m(d(y)/dt)<sup>2</sup>/2-mgy</i>. Then <i>d(m(d(y)/dt))/dt-(-mg)=0</i>, hence <i>(d²(y)/dt²)=-g</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Integrating gives <i>y=At+B-gt<sup>2</sup>/2</i>. The initial endpoint gives <i>B=0</i>; the final endpoint gives <i>A=gT/2</i>. Therefore <i>y=(g/2)t(T-t)</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: The velocity is <i>g(T/2-t)</i>, so it vanishes at <i>t=T/2</i>. Substitution gives <i>y<sub>max</sub>=gT<sup>2</sup>/8</i>.</li><li><b>Part (d), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Rising increases potential energy, which enters with a minus sign, but reaching height rapidly raises kinetic action. Only the variation of their combined time integral determines the stationary balance.</li></ul><p><b>Acceptable alternatives.</b> Equivalent notation for the first and second variations, an opposite but consistent sign convention for the Euler-Lagrange residual, component or vector derivations, direct Newtonian verification after a variational derivation, weak-form language, or a different admissible basis earns full credit. A student may choose shifted time origin, leave constants in symbolic form, or use a total-derivative-equivalent Lagrangian provided the endpoint contribution and physical equivalence are stated.</p><p><b>Common errors.</b> Typical mistakes are treating a functional as an ordinary function, checking only one variation, requiring endpoint velocity variations to vanish, declaring <i>η</i> and <i>(d(η)/dt)</i> independent, losing the integration-by-parts boundary term, asserting minimum when only stationarity is established, using <i>T+V</i>, omitting the polar metric factor, equating every canonical momentum with mass times coordinate rate, changing an electromagnetic gauge without the scalar potential, identifying the relativistic Lagrangian with energy, or applying a transport minimum outside linear steady response.</p>"
 },
 "FRQ-05": {
  "page": 47,
  "why": "<p><b>(a)</b> Euler-Lagrange gives <i>m(d²(x)/dt²)+kx=0</i>, or <i>(d²(x)/dt²)+ω<sup>2</sup>x=0</i> with <i>ω=√(k/m)</i>.</p><p><b>(b)</b> The general path is <i>x=Acosω t+Bsinω t</i>. It is a family of stationary histories before endpoint constants are imposed.</p><p><b>(c)</b> The initial endpoint gives <i>A=x<sub>0</sub></i>. The final endpoint gives <i>B=[x<sub>T</sub>-x<sub>0</sub>cos(ω T)]/sin(ω T)</i>.</p><p><b>(d)</b> At those special durations the endpoint map is singular. Depending on the endpoint pair, there may be no compatible path or a family of paths. A second-order equation with two endpoint positions is not automatically uniquely solvable.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Euler-Lagrange gives <i>m(d²(x)/dt²)+kx=0</i>, or <i>(d²(x)/dt²)+ω<sup>2</sup>x=0</i> with <i>ω=√(k/m)</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: The general path is <i>x=Acosω t+Bsinω t</i>. It is a family of stationary histories before endpoint constants are imposed.</li><li><b>Part (c), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: The initial endpoint gives <i>A=x<sub>0</sub></i>. The final endpoint gives <i>B=[x<sub>T</sub>-x<sub>0</sub>cos(ω T)]/sin(ω T)</i>.</li><li><b>Part (d), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: At those special durations the endpoint map is singular. Depending on the endpoint pair, there may be no compatible path or a family of paths. A second-order equation with two endpoint positions is not automatically uniquely solvable.</li></ul><p><b>Acceptable alternatives.</b> Equivalent notation for the first and second variations, an opposite but consistent sign convention for the Euler-Lagrange residual, component or vector derivations, direct Newtonian verification after a</p><p>variational derivation, weak-form language, or a different admissible basis earns full credit. A student may choose shifted time origin, leave constants in symbolic form, or use a total-derivative-equivalent Lagrangian provided the endpoint contribution and physical equivalence are stated.</p><p><b>Common errors.</b> Typical mistakes are treating a functional as an ordinary function, checking only one variation, requiring endpoint velocity variations to vanish, declaring <i>η</i> and <i>(d(η)/dt)</i> independent, losing the integration-by-parts boundary term, asserting minimum when only stationarity is established, using <i>T+V</i>, omitting the polar metric factor, equating every canonical momentum with mass times coordinate rate, changing an electromagnetic gauge without the scalar potential, identifying the relativistic Lagrangian with energy, or applying a transport minimum outside linear steady response.</p>"
 },
 "FRQ-06": {
  "page": 48,
  "why": "<p><b>(a)</b> Because the oscillator Lagrangian is quadratic, the second variation is <i>δ<sup>2</sup>S=∫<sub>0</sub><sup>T</sup>(m(d(η)/dt)<sup>2</sup>-kη<sup>2</sup>)dt</i>, up to the chosen convention for an overall factor.</p><p><b>(b)</b> For the sine test, both squared integrals equal <i>T/2</i> times their coefficients, giving a sign proportional to <i>mπ<sup>2</sup>/T<sup>2</sup>-k</i>.</p><p><b>(c)</b> Set the coefficient to zero: <i>T=π√(m/k)=π/ω</i>. Shorter intervals give a positive value for this direction and longer intervals a negative value.</p><p><b>(d)</b> Euler-Lagrange asserts zero first variation, not positive second variation. A saddle is still stationary and therefore still supplies the classical local dynamics.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Because the oscillator Lagrangian is quadratic, the second variation is <i>δ<sup>2</sup>S=∫<sub>0</sub><sup>T</sup>(m(d(η)/dt)<sup>2</sup>-kη<sup>2</sup>)dt</i>, up to the chosen convention for an overall factor.</li><li><b>Part (b), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: For the sine test, both squared integrals equal <i>T/2</i> times their coefficients, giving a sign proportional to <i>mπ<sup>2</sup>/T<sup>2</sup>-k</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Set the coefficient to zero: <i>T=π√(m/k)=π/ω</i>. Shorter intervals give a positive value for this direction and longer intervals a negative value.</li><li><b>Part (d), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Euler-Lagrange asserts zero first variation, not positive second variation. A saddle is still stationary and therefore still supplies the classical local dynamics.</li></ul><p><b>Acceptable alternatives.</b> Equivalent notation for the first and second variations, an opposite but consistent sign convention for the Euler-Lagrange residual, component or vector derivations, direct Newtonian verification after a variational derivation, weak-form language, or a different admissible basis earns full credit. A student may choose shifted</p><p>time origin, leave constants in symbolic form, or use a total-derivative-equivalent Lagrangian provided the endpoint contribution and physical equivalence are stated.</p><p><b>Common errors.</b> Typical mistakes are treating a functional as an ordinary function, checking only one variation, requiring endpoint velocity variations to vanish, declaring <i>η</i> and <i>(d(η)/dt)</i> independent, losing the integration-by-parts boundary term, asserting minimum when only stationarity is established, using <i>T+V</i>, omitting the polar metric factor, equating every canonical momentum with mass times coordinate rate, changing an electromagnetic gauge without the scalar potential, identifying the relativistic Lagrangian with energy, or applying a transport minimum outside linear steady response.</p>"
 },
 "FRQ-07": {
  "page": 49,
  "why": "<p><b>(a)</b> The first variation contains the interior Euler-Lagrange integral plus <span class=\"fl-inline\">[p\\eta]_{t_1}^{t_2}</span>, where <i>p=∂ L/∂(d(q)/dt)</i>. If the initial coordinate is fixed, only the final term remains.</p><p><b>(b)</b> Since <i>η(t<sub>2</sub>)</i> is arbitrary, stationarity requires <i>p(t<sub>2</sub>)=0</i> unless another endpoint cost or geometric constraint supplies a different transversality relation.</p><p><b>(c)</b> A fixed endpoint makes the variation zero there and imposes no zero-momentum requirement. A natural condition arises because the endpoint variation is free.</p><p><b>(d)</b> Adding <i>dF/dt</i> changes the endpoint variation by derivatives of <i>F</i>. It preserves fixed-endpoint bulk equations but can modify the natural condition when endpoint values are allowed to vary.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: The first variation contains the interior Euler-Lagrange integral plus <span class=\"fl-inline\">[p\\eta]_{t_1}^{t_2}</span>, where <i>p=∂ L/∂(d(q)/dt)</i>. If the initial coordinate is fixed, only the final term remains.</li><li><b>Part (b), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Since <i>η(t<sub>2</sub>)</i> is arbitrary, stationarity requires <i>p(t<sub>2</sub>)=0</i> unless another endpoint cost or geometric constraint supplies a different transversality relation.</li><li><b>Part (c), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: A fixed endpoint makes the variation zero there and imposes no zero-momentum requirement. A natural condition arises because the endpoint variation is free.</li><li><b>Part (d), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Adding <i>dF/dt</i> changes the endpoint variation by derivatives of <i>F</i>. It preserves fixed-endpoint bulk equations but can modify the natural condition when endpoint values are allowed to vary.</li></ul><p><b>Acceptable alternatives.</b> Equivalent notation for the first and second variations, an opposite but consistent sign convention for the Euler-Lagrange residual, component or vector derivations, direct Newtonian verification after a variational derivation, weak-form language, or a different admissible basis earns full credit. A student may choose shifted time origin, leave constants in symbolic form, or use a total-derivative-equivalent Lagrangian provided the endpoint contribution and physical equivalence are stated.</p><p><b>Common errors.</b> Typical mistakes are treating a functional as an ordinary function, checking only one variation, requiring endpoint velocity variations to vanish, declaring <i>η</i> and <i>(d(η)/dt)</i> independent, losing the integration-by-parts boundary term, asserting minimum when only stationarity is established, using <i>T+V</i>, omitting the polar metric factor, equating every canonical momentum with mass times coordinate rate, changing an electromagnetic gauge without the scalar potential, identifying the relativistic Lagrangian with energy, or applying a transport minimum outside linear steady response.</p>"
 },
 "FRQ-08": {
  "page": 50,
  "why": "<p><b>(a)</b> The speed squared is <i>(d(r)/dt)<sup>2</sup>+r<sup>2</sup>(d(θ)/dt)<sup>2</sup></i>, so <i>L=m((d(r)/dt)<sup>2</sup>+r<sup>2</sup>(d(θ)/dt)<sup>2</sup>)/2</i>.</p><p><b>(b)</b> The radial derivatives give <i>m(d²(r)/dt²)-mr(d(θ)/dt)<sup>2</sup>=0</i>, or <i>(d²(r)/dt²)-r(d(θ)/dt)<sup>2</sup>=0</i>.</p><p><b>(c)</b> The angle is cyclic, so <i>d(mr<sup>2</sup>(d(θ)/dt))/dt=0</i>. This is angular momentum about the chosen origin.</p><p><b>(d)</b> These geometric-looking equations are exactly the Cartesian zero-acceleration condition rewritten in a moving polar basis. They do not represent new physical forces.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: The speed squared is <i>(d(r)/dt)<sup>2</sup>+r<sup>2</sup>(d(θ)/dt)<sup>2</sup></i>, so <i>L=m((d(r)/dt)<sup>2</sup>+r<sup>2</sup>(d(θ)/dt)<sup>2</sup>)/2</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: The radial derivatives give <i>m(d²(r)/dt²)-mr(d(θ)/dt)<sup>2</sup>=0</i>, or <i>(d²(r)/dt²)-r(d(θ)/dt)<sup>2</sup>=0</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: The angle is cyclic, so <i>d(mr<sup>2</sup>(d(θ)/dt))/dt=0</i>. This is angular momentum about the chosen origin.</li><li><b>Part (d), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: These geometric-looking equations are exactly the Cartesian zero-acceleration condition rewritten in a moving polar basis. They do not represent new physical forces.</li></ul><p><b>Acceptable alternatives.</b> Equivalent notation for the first and second variations, an opposite but consistent sign convention for the Euler-Lagrange residual, component or vector derivations, direct Newtonian verification after a variational derivation, weak-form language, or a different admissible basis earns full credit. A student may choose shifted</p><p>time origin, leave constants in symbolic form, or use a total-derivative-equivalent Lagrangian provided the endpoint contribution and physical equivalence are stated.</p><p><b>Common errors.</b> Typical mistakes are treating a functional as an ordinary function, checking only one variation, requiring endpoint velocity variations to vanish, declaring <i>η</i> and <i>(d(η)/dt)</i> independent, losing the integration-by-parts boundary term, asserting minimum when only stationarity is established, using <i>T+V</i>, omitting the polar metric factor, equating every canonical momentum with mass times coordinate rate, changing an electromagnetic gauge without the scalar potential, identifying the relativistic Lagrangian with energy, or applying a transport minimum outside linear steady response.</p>"
 },
 "FRQ-09": {
  "page": 51,
  "why": "<p><b>(a)</b> The radial equation is <i>m(d²(r)/dt²)-mr(d(θ)/dt)<sup>2</sup>=-dV/dr</i>, and the angular equation is <i>d(mr<sup>2</sup>(d(θ)/dt))/dt=0</i>.</p><p><b>(b)</b> The areal rate is <i>(d(A)/dt)=r<sup>2</sup>(d(θ)/dt)/2=p<sub>θ</sub>/(2m)</i>, so it is constant.</p><p><b>(c)</b> With angular momentum <i>ℓ=mr<sup>2</sup>(d(θ)/dt)</i>, energy becomes <i>E=m(d(r)/dt)<sup>2</sup>/2+V(r)+ℓ<sup>2</sup>/(2mr<sup>2</sup>)</i>. The last term is the centrifugal barrier in the reduced problem.</p><p><b>(d)</b> Rotational invariance makes the polar angle absent from the Lagrangian. The corresponding continuous symmetry is linked to angular-momentum conservation.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: The radial equation is <i>m(d²(r)/dt²)-mr(d(θ)/dt)<sup>2</sup>=-dV/dr</i>, and the angular equation is <i>d(mr<sup>2</sup>(d(θ)/dt))/dt=0</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: The areal rate is <i>(d(A)/dt)=r<sup>2</sup>(d(θ)/dt)/2=p<sub>θ</sub>/(2m)</i>, so it is constant.</li><li><b>Part (c), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: With angular momentum <i>ℓ=mr<sup>2</sup>(d(θ)/dt)</i>, energy becomes <i>E=m(d(r)/dt)<sup>2</sup>/2+V(r)+ℓ<sup>2</sup>/(2mr<sup>2</sup>)</i>. The last term is the centrifugal barrier in the reduced problem.</li><li><b>Part (d), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Rotational invariance makes the polar angle absent from the Lagrangian. The corresponding continuous symmetry is linked to angular-momentum conservation.</li></ul><p><b>Acceptable alternatives.</b> Equivalent notation for the first and second variations, an opposite but consistent sign convention for the Euler-Lagrange residual, component or vector derivations, direct Newtonian verification after a variational derivation, weak-form language, or a different admissible basis earns full credit. A student may choose shifted</p><p>time origin, leave constants in symbolic form, or use a total-derivative-equivalent Lagrangian provided the endpoint contribution and physical equivalence are stated.</p><p><b>Common errors.</b> Typical mistakes are treating a functional as an ordinary function, checking only one variation, requiring endpoint velocity variations to vanish, declaring <i>η</i> and <i>(d(η)/dt)</i> independent, losing the integration-by-parts boundary term, asserting minimum when only stationarity is established, using <i>T+V</i>, omitting the polar metric factor, equating every canonical momentum with mass times coordinate rate, changing an electromagnetic gauge without the scalar potential, identifying the relativistic Lagrangian with energy, or applying a transport minimum outside linear steady response.</p>"
 },
 "FRQ-10": {
  "page": 52,
  "why": "<p><b>(a)</b> Use <i>L=m<sub>1</sub>v<sub>1</sub><sup>2</sup>/2+m<sub>2</sub>v<sub>2</sub><sup>2</sup>/2-V(|</i> <b><i>r</i></b><i><sub>1</sub>-</i> <b><i>r</i></b><i><sub>2</sub>|)</i>.</p><p><b>(b)</b> Variation gives <i>m<sub>1</sub>(d²(</i> <b><i>r</i></b> <i>)/dt²)<sub>1</sub>=-</i> ∇ <i><sub>1</sub>V</i> and <i>m<sub>2</sub>(d²(</i> <b><i>r</i></b> <i>)/dt²)<sub>2</sub>=-</i> ∇ <i><sub>2</sub>V</i>.</p><p><b>(c)</b> Because the potential depends only on the difference, ∇ <i><sub>2</sub>V=-</i> ∇ <i><sub>1</sub>V</i>, so the two forces sum to zero.</p><p><b>(d)</b> There are six spatial configuration coordinates. Summing the equations gives constant total momentum and uniform center-of-mass motion in the absence of external forces.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Use <i>L=m<sub>1</sub>v<sub>1</sub><sup>2</sup>/2+m<sub>2</sub>v<sub>2</sub><sup>2</sup>/2-V(|</i> <b><i>r</i></b><i><sub>1</sub>-</i> <b><i>r</i></b><i><sub>2</sub>|)</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Variation gives <i>m<sub>1</sub>(d²(</i> <b><i>r</i></b> <i>)/dt²)<sub>1</sub>=-</i> ∇<i><sub>1</sub>V</i> and <i>m<sub>2</sub>(d²(</i> <b><i>r</i></b> <i>)/dt²)<sub>2</sub>=-</i> ∇ <i><sub>2</sub>V</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Because the potential depends only on the difference, ∇ <i><sub>2</sub>V=-</i> ∇ <i><sub>1</sub>V</i>, so the two forces sum to zero.</li><li><b>Part (d), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: There are six spatial configuration coordinates. Summing the equations gives constant total momentum and uniform center-of-mass motion in the absence of external forces.</li></ul><p><b>Acceptable alternatives.</b> Equivalent notation for the first and second variations, an opposite but consistent sign convention for the Euler-Lagrange residual, component or vector derivations, direct Newtonian verification after a variational derivation, weak-form language, or a different admissible basis earns full credit. A student may choose shifted time origin, leave constants in symbolic form, or use a total-derivative-equivalent Lagrangian provided the endpoint contribution and physical equivalence are stated.</p><p><b>Common errors.</b> Typical mistakes are treating a functional as an ordinary function, checking only one variation, requiring endpoint velocity variations to vanish, declaring <i>η</i> and <i>(d(η)/dt)</i> independent, losing the integration-by-parts boundary term, asserting minimum when only stationarity is established, using <i>T+V</i>, omitting the polar metric factor, equating every canonical momentum with mass times coordinate rate, changing an electromagnetic gauge without the scalar potential, identifying the relativistic Lagrangian with energy, or applying a transport minimum outside linear steady response.</p>"
 },
 "FRQ-11": {
  "page": 53,
  "why": "<p><b>(a)</b> Direct integration gives <i>S'=S+F(q<sub>2</sub>,t<sub>2</sub>)-F(q<sub>1</sub>,t<sub>1</sub>)</i>.</p><p><b>(b)</b> With fixed coordinates and times, the extra endpoint difference is constant throughout the comparison class, so its first variation vanishes. Both actions therefore yield the same Euler-Lagrange equation.</p><p><b>(c)</b> Since <i>dF/dt=(∂ F/∂ q)(d(q)/dt)+∂ F/∂ t</i>, the momentum becomes <i>p'=p+∂ F/∂ q</i>.</p><p><b>(d)</b> Trajectories and observable fields can agree while action values and canonical coordinates differ by representation-dependent boundary pieces. Physical equivalence does not require term-by-term identity.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Direct integration gives <i>S'=S+F(q<sub>2</sub>,t<sub>2</sub>)-F(q<sub>1</sub>,t<sub>1</sub>)</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: With fixed coordinates and times, the extra endpoint difference is constant throughout the comparison class, so its first variation vanishes. Both actions therefore yield the same Euler-Lagrange equation.</li><li><b>Part (c), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Since <i>dF/dt=(∂ F/∂ q)(d(q)/dt)+∂ F/∂ t</i>, the momentum becomes <i>p'=p+∂ F/∂ q</i>.</li><li><b>Part (d), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Trajectories and observable fields can agree while action values and canonical coordinates differ by representation-dependent boundary pieces. Physical equivalence does not require term-by-term identity.</li></ul><p><b>Acceptable alternatives.</b> Equivalent notation for the first and second variations, an opposite but consistent sign convention for the Euler-Lagrange residual, component or vector derivations, direct Newtonian verification after a variational derivation, weak-form language, or a different admissible basis earns full credit. A student may choose shifted time origin, leave constants in symbolic form, or use a total-derivative-equivalent Lagrangian provided the endpoint contribution and physical equivalence are stated.</p><p><b>Common errors.</b> Typical mistakes are treating a functional as an ordinary function, checking only one variation, requiring endpoint velocity variations to vanish, declaring <i>η</i> and <i>(d(η)/dt)</i> independent, losing the integration-by-parts boundary term, asserting minimum when only stationarity is established, using <i>T+V</i>, omitting the polar metric factor, equating every canonical momentum with mass times coordinate rate, changing an electromagnetic gauge without the scalar potential, identifying the relativistic Lagrangian with energy, or applying a transport minimum outside linear steady response.</p>"
 },
 "FRQ-12": {
  "page": 54,
  "why": "<p><b>(a)</b> Use <i>L=mv<sup>2</sup>/2+q</i> <b><i>v</i></b> <i>·</i> <b><i>A</i></b> <i>-qφ</i>.</p><p><b>(b)</b> The change is <i>q</i> <b><i>v</i></b> <i>·</i> ∇ <i>χ+q ∂χ/∂ t=q dχ/dt</i>.</p><p><b>(c)</b> The difference is a total derivative, so the action changes only by fixed endpoint values <i>q[χ<sub>2</sub>-χ<sub>1</sub>]</i>. Its first variation is zero.</p><p><b>(d)</b> Canonical momentum changes by <i>q</i> ∇ <i>χ</i>. The trajectory and the electric and magnetic fields remain unchanged.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Use <i>L=mv<sup>2</sup>/2+q</i> <b><i>v</i></b> <i>·</i> <b><i>A</i></b> <i>-qφ</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: The change is <i>q</i> <b><i>v</i></b> <i>·</i> ∇ <i>χ+q ∂χ/∂ t=q dχ/dt</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: The difference is a total derivative, so the action changes only by fixed endpoint values <i>q[χ<sub>2</sub>-χ<sub>1</sub>]</i>. Its first variation is zero.</li><li><b>Part (d), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Canonical momentum changes by <i>q</i> ∇ <i>χ</i>. The trajectory and the electric and magnetic fields remain unchanged.</li></ul><p><b>Acceptable alternatives.</b> Equivalent notation for the first and second variations, an opposite but consistent sign convention for the Euler-Lagrange residual, component or vector derivations, direct Newtonian verification after a variational derivation, weak-form language, or a different admissible basis earns full credit. A student may choose shifted time origin, leave constants in symbolic form, or use a total-derivative-equivalent Lagrangian provided the endpoint contribution and physical equivalence are stated.</p><p><b>Common errors.</b> Typical mistakes are treating a functional as an ordinary function, checking only one variation, requiring endpoint velocity variations to vanish, declaring <i>η</i> and <i>(d(η)/dt)</i> independent, losing the integration-by-parts boundary term, asserting minimum when only stationarity is established, using <i>T+V</i>, omitting the polar metric factor, equating every canonical momentum with mass times coordinate rate, changing an electromagnetic gauge without the</p><p>scalar potential, identifying the relativistic Lagrangian with energy, or applying a transport minimum outside linear steady response.</p>"
 },
 "FRQ-13": {
  "page": 55,
  "why": "<p><b>(a)</b> The velocity derivative is <i>mv<sub>i</sub>+qA<sub>i</sub></i>, whose total time derivative includes <i>m(d(v)/dt)<sub>i</sub>+q∂ A<sub>i</sub>/∂ t+qv<sub>j</sub>∂ A<sub>i</sub>/∂ x<sub>j</sub></i>.</p><p><b>(b)</b> The coordinate derivative is <i>qv<sub>j</sub>∂ A<sub>j</sub>/∂ x<sub>i</sub>-q∂φ/∂ x<sub>i</sub></i>.</p><p><b>(c)</b> Rearranging the antisymmetric derivatives of <b><i>A</i></b> gives <i>m(d(</i> <b><i>v</i></b> <i>)/dt)=q[-</i> ∇ <i>φ-∂</i> <b><i>A</i></b> <i>/∂ t+</i> <b><i>v</i></b> <i>×(</i> ∇ <i>×</i> <b><i>A</i></b> <i>)]</i>, or <i>q(</i> <b><i>E</i></b> <i>+</i> <b><i>v</i></b> <i>×</i> <b><i>B</i></b> <i>)</i>.</p><p><b>(d)</b> Magnetic force depends on velocity and is perpendicular to it. An ordinary scalar potential of position alone yields a velocity-independent gradient force.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: The velocity derivative is <i>mv<sub>i</sub>+qA<sub>i</sub></i>, whose total time derivative includes <i>m(d(v)/dt)<sub>i</sub>+q∂ A<sub>i</sub>/∂ t+qv<sub>j</sub>∂ A<sub>i</sub>/∂ x<sub>j</sub></i>.</li><li><b>Part (b), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: The coordinate derivative is <i>qv<sub>j</sub>∂ A<sub>j</sub>/∂ x<sub>i</sub>-q∂φ/∂ x<sub>i</sub></i>.</li><li><b>Part (c), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Rearranging the antisymmetric derivatives of <b><i>A</i></b> gives <i>m(d(</i> <b><i>v</i></b> <i>)/dt)=q[-</i> ∇ <i>φ-∂</i> <b><i>A</i></b> <i>/∂ t+</i> <b><i>v</i></b> <i>×(</i> ∇ <i>×</i> <b><i>A</i></b> <i>)]</i>, or <i>q(</i> <b><i>E</i></b> <i>+</i> <b><i>v</i></b> <i>×</i> <b><i>B</i></b> <i>)</i>.</li><li><b>Part (d), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Magnetic force depends on velocity and is perpendicular to it. An ordinary scalar potential of position alone yields a velocity-independent gradient force.</li></ul><p><b>Acceptable alternatives.</b> Equivalent notation for the first and second variations, an opposite but consistent sign convention for the Euler-Lagrange residual, component or vector derivations, direct Newtonian verification after a variational derivation, weak-form language, or a different admissible basis earns full credit. A student may choose shifted time origin, leave constants in symbolic form, or use a total-derivative-equivalent Lagrangian provided the endpoint contribution and physical equivalence are stated.</p><p><b>Common errors.</b> Typical mistakes are treating a functional as an ordinary function, checking only one variation, requiring endpoint velocity variations to vanish, declaring <i>η</i> and <i>(d(η)/dt)</i> independent, losing the integration-by-parts boundary term, asserting minimum when only stationarity is established, using <i>T+V</i>, omitting the polar metric factor, equating every canonical momentum with mass times coordinate rate, changing an electromagnetic gauge without the scalar potential, identifying the relativistic Lagrangian with energy, or applying a transport minimum outside linear steady response.</p>"
 },
 "FRQ-14": {
  "page": 56,
  "why": "<p><b>(a)</b> For <i>L<sub>0</sub>=-mc<sup>2</sup>√(1-v<sup>2</sup>/c<sup>2</sup>)</i>, differentiation gives <i>∂ L<sub>0</sub>/∂</i> <b><i>v</i></b> <i>=m</i> <b><i>v</i></b> <i>/√(1-v<sup>2</sup>/c<sup>2</sup>)=γ m</i> <b><i>v</i></b>.</p><p><b>(b)</b> The complete point-particle expression is <i>L=L<sub>0</sub>+q</i> <b><i>v</i></b> <i>·</i> <b><i>A</i></b> <i>-qφ</i>.</p><p><b>(c)</b> The expansion is <i>-mc<sup>2</sup>+mv<sup>2</sup>/2+O(mv<sup>4</sup>/c<sup>2</sup>)</i>. The remainder now has energy units. The constant term does not affect fixed-time equations, leaving the Newtonian kinetic term.</p><p><b>(d)</b> Energy is obtained by a Legendre combination <b><i>p</i></b> <i>·</i> <b><i>v</i></b> <i>-L</i>, not by identifying it with <i>L</i>. The square-root Lagrangian generates the correct momentum but is not itself kinetic energy.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: For <i>L<sub>0</sub>=-mc<sup>2</sup>√(1-v<sup>2</sup>/c<sup>2</sup>)</i>, differentiation gives <i>∂ L<sub>0</sub>/∂</i> <b><i>v</i></b> <i>=m</i> <b><i>v</i></b> <i>/√(1-v<sup>2</sup>/c<sup>2</sup>)=γ m</i> <b><i>v</i></b>.</li><li><b>Part (b), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: The complete point-particle expression is <i>L=L<sub>0</sub>+q</i> <b><i>v</i></b> <i>·</i> <b><i>A</i></b> <i>-qφ</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: The expansion is <i>-mc<sup>2</sup>+mv<sup>2</sup>/2+O(mv<sup>4</sup>/c<sup>2</sup>)</i>. The remainder now has energy units. The constant term does not affect fixed-time equations, leaving the Newtonian kinetic term.</li><li><b>Part (d), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Energy is obtained by a Legendre combination <b><i>p</i></b> <i>·</i> <b><i>v</i></b> <i>-L</i>, not by identifying it with <i>L</i>. The square-root Lagrangian generates the correct momentum but is not itself kinetic energy.</li></ul><p><b>Acceptable alternatives.</b> Equivalent notation for the first and second variations, an opposite but consistent sign convention for the Euler-Lagrange residual, component or vector derivations, direct Newtonian verification after a variational derivation, weak-form language, or a different admissible basis earns full credit. A student may choose shifted time origin, leave constants in symbolic form, or use a total-derivative-equivalent Lagrangian provided the endpoint contribution and physical equivalence are stated.</p><p><b>Common errors.</b> Typical mistakes are treating a functional as an ordinary function, checking only one variation, requiring endpoint velocity variations to vanish, declaring <i>η</i> and <i>(d(η)/dt)</i> independent, losing the integration-by-parts boundary term, asserting minimum when only stationarity is established, using <i>T+V</i>, omitting the polar metric factor, equating every canonical momentum with mass times coordinate rate, changing an electromagnetic gauge without the scalar potential, identifying the relativistic Lagrangian with energy, or applying a transport minimum outside linear steady response.</p>"
 },
 "FRQ-15": {
  "page": 57,
  "why": "<p><b>(a)</b> If an allowed deformation confined to one segment changed the action to first order, it would change the full additive action while leaving all other segments untouched. Therefore the segment must also be stationary.</p><p><b>(b)</b> The resulting Euler-Lagrange equation is local and can be evolved from initial data. Endpoint language selects a solution but is not a literal decision process performed by the particle.</p><p><b>(c)</b> A path contributes a phase factor proportional to <span class=\"fl-inline\">e^{iS/\\hbar}</span>. Both <i>S</i> and ℏ have action units, making the phase dimensionless.</p><p><b>(d)</b> Away from stationarity, nearby paths have rapidly changing phases that cancel in aggregate. Near stationarity, the first-order phase change vanishes and contributions can reinforce; nonstationary paths still enter the full quantum sum.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: If an allowed deformation confined to one segment changed the action to first order, it would change the full additive action while leaving all other segments untouched. Therefore the segment must also be stationary.</li><li><b>Part (b), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: The resulting Euler-Lagrange equation is local and can be evolved from initial data. Endpoint language selects a solution but is not a literal decision process performed by the particle.</li><li><b>Part (c), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: A path contributes a phase factor proportional to <span class=\"fl-inline\">e^{iS/\\hbar}</span>. Both <i>S</i> and ℏ have action units, making the phase dimensionless.</li><li><b>Part (d), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Away from stationarity, nearby paths have rapidly changing phases that cancel in aggregate. Near stationarity, the first-order phase change vanishes and contributions can reinforce; nonstationary paths still enter the full quantum sum.</li></ul><p><b>Acceptable alternatives.</b> Equivalent notation for the first and second variations, an opposite but consistent sign convention for the Euler-Lagrange residual, component or vector derivations, direct Newtonian verification after a variational derivation, weak-form language, or a different admissible basis earns full credit. A student may choose shifted time origin, leave constants in symbolic form, or use a total-derivative-equivalent Lagrangian provided the endpoint contribution and physical equivalence are stated.</p><p><b>Common errors.</b> Typical mistakes are treating a functional as an ordinary function, checking only one variation, requiring endpoint velocity variations to vanish, declaring <i>η</i> and <i>(d(η)/dt)</i> independent, losing the integration-by-parts boundary term, asserting minimum when only stationarity is established, using <i>T+V</i>, omitting the polar metric factor, equating every canonical momentum with mass times coordinate rate, changing an electromagnetic gauge without the</p><p>scalar potential, identifying the relativistic Lagrangian with energy, or applying a transport minimum outside linear steady response.</p>"
 },
 "FRQ-16": {
  "page": 58,
  "why": "<p><b>(a)</b> Use <i>U[φ]=∫[ε<sub>0</sub>|</i> ∇ <i>φ|<sup>2</sup>/2-ρφ]dV</i>, over the relevant region.</p><p><b>(b)</b> With <i>φ<sub>ε</sub>=φ+ε f</i>, the linear change is <i>δU=∫[ε<sub>0</sub></i> ∇ <i>φ·</i> ∇ <i>f-ρ f]dV</i>.</p><p><b>(c)</b> Use ∇ <i>φ·</i> ∇ <i>f=</i> ∇ <i>·(f</i> ∇ <i>φ)-f</i> ∇ <i><sup>2</sup>φ</i>. Since <i>f=0</i> on fixed-potential boundaries, the surface term vanishes. Arbitrariness of <i>f</i> gives ∇ <i><sup>2</sup>φ=-ρ/ε<sub>0</sub></i>.</p><p><b>(d)</b> Time is replaced by space, the path by a field, endpoint terms by surface terms, and the arbitrary temporal test function by an arbitrary spatial test field. The mathematical architecture is the same.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Use <i>U[φ]=∫[ε<sub>0</sub>|</i> ∇ <i>φ|<sup>2</sup>/2-ρφ]dV</i>, over the relevant region.</li><li><b>Part (b), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: With <i>φ<sub>ε</sub>=φ+ε f</i>, the linear change is <i>δU=∫[ε<sub>0</sub></i> ∇ <i>φ·</i> ∇ <i>f-ρ f]dV</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Use ∇ <i>φ·</i> ∇ <i>f=</i> ∇ <i>·(f</i> ∇ <i>φ)-f</i> ∇ <i><sup>2</sup>φ</i>. Since <i>f=0</i> on fixed-potential boundaries, the surface term vanishes. Arbitrariness of <i>f</i> gives ∇ <i><sup>2</sup>φ=-ρ/ε<sub>0</sub></i>.</li><li><b>Part (d), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Time is replaced by space, the path by a field, endpoint terms by surface terms, and the arbitrary temporal test function by an arbitrary spatial test field. The mathematical architecture is the same.</li></ul><p><b>Acceptable alternatives.</b> Equivalent notation for the first and second variations, an opposite but consistent sign convention for the Euler-Lagrange residual, component or vector derivations, direct Newtonian verification after a variational derivation, weak-form language, or a different admissible basis earns full credit. A student may choose shifted time origin, leave constants in symbolic form, or use a total-derivative-equivalent Lagrangian provided the endpoint contribution and physical equivalence are stated.</p><p><b>Common errors.</b> Typical mistakes are treating a functional as an ordinary function, checking only one variation, requiring endpoint velocity variations to vanish, declaring <i>η</i> and <i>(d(η)/dt)</i> independent, losing the integration-by-parts boundary term, asserting minimum when only stationarity is established, using <i>T+V</i>, omitting the polar metric factor, equating every canonical momentum with mass times coordinate rate, changing an electromagnetic gauge without the scalar potential, identifying the relativistic Lagrangian with energy, or applying a transport minimum outside linear steady response.</p>"
 },
 "FRQ-17": {
  "page": 59,
  "why": "<p><b>(a)</b> The surface contribution is <i>ε<sub>0</sub>∫<sub>∂ V</sub>f</i> ∇ <i>φ·</i> <b><i>n</i></b> <i>da</i>.</p><p><b>(b)</b> A fixed conductor potential means every admissible trial field has the same value there, so <i>f=0</i> on that surface.</p><p><b>(c)</b> If <i>f</i> is arbitrary on a boundary with no separate surface term, stationarity requires the normal derivative to vanish there. More generally, prescribed surface charge or an endpoint functional changes this natural condition.</p><p><b>(d)</b> The same bulk functional can represent different physical problems under different boundary constraints. Dropping the surface term prematurely erases which experiment is being modeled.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: The surface contribution is <i>ε<sub>0</sub>∫<sub>∂ V</sub>f</i> ∇ <i>φ·</i> <b><i>n</i></b> <i>da</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: A fixed conductor potential means every admissible trial field has the same value there, so <i>f=0</i> on that surface.</li><li><b>Part (c), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: If <i>f</i> is arbitrary on a boundary with no separate surface term, stationarity requires the normal derivative to vanish there. More generally, prescribed surface charge or an endpoint functional changes this natural condition.</li><li><b>Part (d), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: The same bulk functional can represent different physical problems under different boundary constraints. Dropping the surface term prematurely erases which experiment is being modeled.</li></ul><p><b>Acceptable alternatives.</b> Equivalent notation for the first and second variations, an opposite but consistent sign convention for the Euler-Lagrange residual, component or vector derivations, direct Newtonian verification after a variational derivation, weak-form language, or a different admissible basis earns full credit. A student may choose shifted time origin, leave constants in symbolic form, or use a total-derivative-equivalent Lagrangian provided the endpoint contribution and physical equivalence are stated.</p><p><b>Common errors.</b> Typical mistakes are treating a functional as an ordinary function, checking only one variation, requiring endpoint velocity variations to vanish, declaring <i>η</i> and <i>(d(η)/dt)</i> independent, losing the integration-by-parts boundary term, asserting minimum when only stationarity is established, using <i>T+V</i>, omitting the polar metric factor, equating every canonical momentum with mass times coordinate rate, changing an electromagnetic gauge without the scalar potential, identifying the relativistic Lagrangian with energy, or applying a transport minimum outside linear steady response.</p>"
 },
 "FRQ-18": {
  "page": 60,
  "why": "<p><b>(a)</b> Substitute the trial family into the functional and impose <i>dU/da=0</i>. This is the weak residual condition in the single test direction <i>f</i>.</p><p><b>(b)</b> The minimum occurs at <i>a=-c/(2d)</i>, with <i>U<sub>min</sub>=U<sub>0</sub>-c<sup>2</sup>/(4d)</i>.</p><p><b>(c)</b> The old trial family is contained in the enlarged family by setting every new coefficient to zero. Minimizing over a superset can only lower or preserve the best value.</p><p><b>(d)</b> A saddle-point functional, violated essential boundary data, or the wrong fixed-charge versus fixed-potential ensemble removes the simple upper-bound guarantee.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Substitute the trial family into the functional and impose <i>dU/da=0</i>. This is the weak residual condition in the single test direction <i>f</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: The minimum occurs at <i>a=-c/(2d)</i>, with <i>U<sub>min</sub>=U<sub>0</sub>-c<sup>2</sup>/(4d)</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: The old trial family is contained in the enlarged family by setting every new coefficient to zero. Minimizing over a superset can only lower or preserve the best value.</li><li><b>Part (d), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: A saddle-point functional, violated essential boundary data, or the wrong fixed-charge versus fixed-potential ensemble removes the simple upper-bound guarantee.</li></ul><p><b>Acceptable alternatives.</b> Equivalent notation for the first and second variations, an opposite but consistent sign convention for the Euler-Lagrange residual, component or vector derivations, direct Newtonian verification after a variational derivation, weak-form language, or a different admissible basis earns full credit. A student may choose shifted time origin, leave constants in symbolic form, or use a total-derivative-equivalent Lagrangian provided the endpoint contribution and physical equivalence are stated.</p><p><b>Common errors.</b> Typical mistakes are treating a functional as an ordinary function, checking only one variation, requiring endpoint velocity variations to vanish, declaring <i>η</i> and <i>(d(η)/dt)</i> independent, losing the integration-by-parts boundary term, asserting minimum when only stationarity is established, using <i>T+V</i>, omitting the polar metric factor, equating every canonical momentum with mass times coordinate rate, changing an electromagnetic gauge without the scalar potential, identifying the relativistic Lagrangian with energy, or applying a transport minimum outside linear steady response.</p>"
 },
 "FRQ-19": {
  "page": 61,
  "why": "<p><b>(a)</b> Using <b><i>J</i></b> <i>=σ</i> <b><i>E</i></b>, the power is <i>P=∫</i> <b><i>J</i></b> <i>·</i> <b><i>E</i></b> <i>dV=∫|</i> <b><i>J</i></b> <i>|<sup>2</sup>/σ dV</i>.</p><p><b>(b)</b> Write <i>J=I/A+u</i>, with cross-sectional integral of <i>u</i> zero. The cross term integrates to zero, leaving the uniform power plus the nonnegative integral of <i>u<sup>2</sup>/σ</i>.</p><p><b>(c)</b> Examples include steady state, linear Ohm's law, homogeneous or otherwise correctly weighted conductivity, fixed total current with compatible boundary data, and negligible thermal or magnetic feedback.</p><p><b>(d)</b> Mechanical action is an energy-time functional whose first variation gives reversible equations and may be a saddle. Joule power is a rate and, under the specified transport constraints, supplies a true dissipation minimum.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Using <b><i>J</i></b> <i>=σ</i> <b><i>E</i></b>, the power is <i>P=∫</i> <b><i>J</i></b> <i>·</i> <b><i>E</i></b> <i>dV=∫|</i> <b><i>J</i></b> <i>|<sup>2</sup>/σ dV</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Write <i>J=I/A+u</i>, with cross-sectional integral of <i>u</i> zero. The cross term integrates to zero, leaving the uniform power plus the nonnegative integral of <i>u<sup>2</sup>/σ</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Examples include steady state, linear Ohm's law, homogeneous or otherwise correctly weighted conductivity, fixed total current with compatible boundary data, and negligible thermal or magnetic feedback.</li><li><b>Part (d), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: Mechanical action is an energy-time functional whose first variation gives reversible equations and may be a saddle. Joule power is a rate and, under the specified transport constraints, supplies a true dissipation minimum.</li></ul><p><b>Acceptable alternatives.</b> Equivalent notation for the first and second variations, an opposite but consistent sign convention for the Euler-Lagrange residual, component or vector derivations, direct Newtonian verification after a variational derivation, weak-form language, or a different admissible basis earns full credit. A student may choose shifted time origin, leave constants in symbolic form, or use a total-derivative-equivalent Lagrangian provided the endpoint contribution and physical equivalence are stated.</p><p><b>Common errors.</b> Typical mistakes are treating a functional as an ordinary function, checking only one variation, requiring endpoint velocity variations to vanish, declaring <i>η</i> and <i>(d(η)/dt)</i> independent, losing the integration-by-parts boundary term, asserting minimum when only stationarity is established, using <i>T+V</i>, omitting the polar metric factor, equating every canonical momentum with mass times coordinate rate, changing an electromagnetic gauge without the</p><p>scalar potential, identifying the relativistic Lagrangian with energy, or applying a transport minimum outside linear steady response.</p>"
 },
 "FRQ-20": {
  "page": 62,
  "why": "<p><b>(a)</b> An adequate audit names the varied object, functional, admissible constraints, boundary data, and classification. It should also record model limits and the fate of boundary terms.</p><p><b>(b)</b> The fixed-time free particle is a genuine minimum; a long-interval oscillator path is stationary and may be a saddle; the fixed-potential electrostatic field minimizes its appropriate functional; steady linear Ohmic flow has a conditional dissipation minimum.</p><p><b>(c)</b> The note presents an investigation motivated by analogy and potential numerical usefulness. It should not be reported as a proved universal quantum minimum-entropy theorem.</p><p><b>(d)</b> A compelling origin story can motivate attention, but fascination must lead to sharper definitions: write the functional and comparison class, distinguish derivation from speculation, and label approximations and open questions honestly.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: An adequate audit names the varied object, functional, admissible constraints, boundary data, and classification. It should also record model limits and the fate of boundary terms.</li><li><b>Part (b), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: The fixed-time free particle is a genuine minimum; a long-interval oscillator path is stationary and may be a saddle; the fixed-potential electrostatic field minimizes its appropriate functional; steady linear Ohmic flow has a conditional dissipation minimum.</li><li><b>Part (c), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: The note presents an investigation motivated by analogy and potential numerical usefulness. It should not be reported as a proved universal quantum minimum-entropy theorem.</li><li><b>Part (d), 3 points:</b> 1 point for the relevant functional, derivative, or constraint; 1 point for valid development with boundary data; and 1 point for a checked physical conclusion. Expected content: A compelling origin story can motivate attention, but fascination must lead to sharper definitions: write the functional and comparison class, distinguish derivation from speculation, and label approximations and open questions honestly.</li></ul><p><b>Acceptable alternatives.</b> Equivalent notation for the first and second variations, an opposite but consistent sign convention for the Euler-Lagrange residual, component or vector derivations, direct Newtonian verification after a variational derivation, weak-form language, or a different admissible basis earns full credit. A student may choose shifted time origin, leave constants in symbolic form, or use a total-derivative-equivalent Lagrangian provided the endpoint contribution and physical equivalence are stated.</p><p><b>Common errors.</b> Typical mistakes are treating a functional as an ordinary function, checking only one variation, requiring endpoint velocity variations to vanish, declaring <i>η</i> and <i>(d(η)/dt)</i> independent, losing the integration-by-parts boundary term, asserting minimum when only stationarity is established, using <i>T+V</i>, omitting the polar metric factor, equating every canonical momentum with mass times coordinate rate, changing an electromagnetic gauge without the scalar potential, identifying the relativistic Lagrangian with energy, or applying a transport minimum outside linear steady response.</p>"
 }
});
