Feynman.add('1-13', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 3,
  "why": "<p>If the ball drops a vertical distance <span class=\"fl-inline\">d</span>, gravity does positive work <span class=\"fl-inline\">mgd</span> on it. Its kinetic energy rises by that amount while its gravitational potential energy decreases by the same amount.</p><span class=\"fl-display\">\\Delta K=mgd,\\qquad\\Delta U_g=-mgd</span><span class=\"fl-display\">\\Delta(K+U_g)=0.</span><p>Changing the zero of height adds a constant to the conserved sum and leaves the cancellation intact.</p>",
  "other": {
   "A": "<p>As the ball falls, height and <i>mgh</i> decrease, so gravitational potential energy alone is not constant.</p>",
   "B": "<p>The ball speeds up, making <span class=\"fl-inline\">\\tfrac12mv^2</span> increase.</p>",
   "D": "<p>Velocity and height have different units and cannot form an energy conservation sum.</p>"
  }
 },
 "MCQ-02": {
  "answer": "A",
  "page": 3,
  "why": "<p>For constant mass, write the kinetic energy as <span class=\"fl-inline\">T=m\\mathbf v\\cdot\\mathbf v/2</span>. Differentiating the two velocity factors gives equal terms. Use Newton's law on their sum.</p><span class=\"fl-display\">\\frac{dT}{dt}=m\\frac{d\\mathbf v}{dt}\\cdot\\mathbf v</span><span class=\"fl-display\">=\\mathbf F_{\\rm net}\\cdot\\mathbf v.</span><p>A purely transverse force changes direction without changing speed. Its dot product vanishes as the energy calculation requires.</p>",
  "other": {
   "B": "<p>Force divided by speed has neither power units nor the correct direction dependence.</p>",
   "C": "<p>A cross product is a vector, whereas energy rate is a scalar; it also vanishes for a parallel force when power should be largest.</p>",
   "D": "<p><i>mv</i> is momentum magnitude, not energy rate.</p>"
  }
 },
 "MCQ-03": {
  "answer": "D",
  "page": 3,
  "why": "<p>A bead constrained to a fixed track moves along its tangent. At every point the normal reaction is perpendicular to that local displacement, giving</p><span class=\"fl-display\">dW_N=\\mathbf N\\cdot d\\mathbf r=0.</span><p>A large normal force can still change the direction of the velocity. Its zero work means it does not change the kinetic energy directly.</p>",
  "other": {
   "A": "<p>The normal force can be large and is often essential for centripetal acceleration.</p>",
   "B": "<p>The bead can accelerate by changing speed, direction, or both.</p>",
   "C": "<p>Normal force and gravity generally point in different directions and need not cancel.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 4,
  "why": "<p>The stone starts from rest, so the lost gravitational energy <span class=\"fl-inline\">mgh</span> equals the final kinetic energy <span class=\"fl-inline\">mv^2/2</span>. Cancel the mass and solve for the nonnegative speed.</p><span class=\"fl-display\">v^2=2gh=98.1\\,\\mathrm{m^2/s^2}</span><span class=\"fl-display\">v\\simeq9.90\\,\\mathrm{m/s}.</span><p>Doubling the drop height would multiply the speed by <span class=\"fl-inline\">\\sqrt2</span>, since the energy depends on speed squared.</p>",
  "other": {
   "A": "<p>The speed does not equal the numerical height; those quantities have different units.</p>",
   "C": "<p><i>49.1</i> is <i>gh</i>, which has energy-per-mass units <i>m<sup>2</sup>/s<sup>2</sup></i>, not speed.</p>",
   "D": "<p><i>98.1</i> is <i>2gh</i> before taking the square root.</p>"
  }
 },
 "MCQ-05": {
  "answer": "D",
  "page": 4,
  "why": "<p>Instantaneous power is the dot product of force and velocity. They point the same way, so the cosine factor is one.</p><span class=\"fl-display\">P=Fv=(200\\,\\mathrm N)(3.0\\,\\mathrm{m/s})=600\\,\\mathrm W.</span><p>In one second at this speed, the object moves three meters and the force does <span class=\"fl-inline\">600\\,\\mathrm J</span> of work. That agrees with the power in joules per second.</p>",
  "other": {
   "A": "<p>Dividing force by speed does not produce power.</p>",
   "B": "<p>Adding force and speed is dimensionally invalid.</p>",
   "C": "<p>This value resembles multiplying by an unnecessary conversion factor.</p>"
  }
 },
 "MCQ-06": {
  "answer": "B",
  "page": 4,
  "why": "<p>First consider the crate alone. While it slides across a stationary floor, friction acts opposite its motion and does negative work. Now include the floor. On a level surface with negligible energy escaping,</p><span class=\"fl-display\">\\Delta U_{\\rm internal}\\simeq-\\Delta K_{\\rm crate}&gt;0.</span><p>Microscopic motion and deformation in both objects account for the decrease of organized motion.</p>",
  "other": {
   "A": "<p>Kinetic energy is transformed, not destroyed.</p>",
   "C": "<p>The floor exerts an external impulse on the crate alone. The crate loses forward momentum, and energy can cross the contact between the two bodies.</p>",
   "D": "<p>Kinetic friction on the sliding crate opposes displacement and therefore does negative work.</p>"
  }
 },
 "MCQ-07": {
  "answer": "A",
  "page": 4,
  "why": "<p>A kilowatt-hour is the energy delivered by a constant power of one kilowatt over one hour. Convert power and duration separately before multiplying.</p><span class=\"fl-display\">1\\,\\mathrm{kW}=10^3\\,\\mathrm{J/s}</span><span class=\"fl-display\">1\\,\\mathrm h=60(60\\,\\mathrm s)=3600\\,\\mathrm s</span><span class=\"fl-display\">E=Pt=3.6\\times10^6\\,\\mathrm J.</span>",
  "other": {
   "B": "<p>At one joule per second an hour gives <span class=\"fl-inline\">3600\\,\\mathrm J</span>. The kilowatt rating supplies a thousand joules each second.</p>",
   "C": "<p>One kilowatt delivers this amount in a single second. The specified run lasts <span class=\"fl-inline\">3600</span> seconds.</p>",
   "D": "<p>Multiplying the power by <span class=\"fl-inline\">60\\,\\mathrm s</span> gives the energy consumed in one minute. An hour contains sixty such intervals.</p>"
  }
 },
 "MCQ-08": {
  "answer": "C",
  "page": 4,
  "why": "<p>The force component along the displacement is positive over the path. Integrating that component over position gives the signed area of the triangle.</p><span class=\"fl-display\">W=\\int F_x\\,dx=\\tfrac12(4.0\\,\\mathrm m)(10\\,\\mathrm N)</span><span class=\"fl-display\">=20\\,\\mathrm J.</span><p>The horizontal axis supplies meters, so the area measures work. A force–time graph would instead give impulse in newton seconds.</p>",
  "other": {
   "A": "<p>Base times height gives the enclosing rectangle, twice the triangular area.</p>",
   "B": "<p>Dividing height by base produces a slope, not work.</p>",
   "D": "<p>Adding force and position cannot yield energy.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 5,
  "why": "<p>A force contributes work according to its projection along the displacement. At the instant in question the force and velocity are antiparallel, so</p><span class=\"fl-display\">P=\\mathbf F\\cdot\\mathbf v=Fv\\cos\\pi=-Fv&lt;0.</span><p>This force removes mechanical energy. Other forces may supply positive power at the same time, so the sign of the total power requires their contributions too.</p>",
  "other": {
   "B": "<p>Zero power occurs for a perpendicular force.</p>",
   "C": "<p>Positive power requires a force component along velocity.</p>",
   "D": "<p>The stated opposite directions determine the sign completely.</p>"
  }
 },
 "MCQ-10": {
  "answer": "C",
  "page": 5,
  "why": "<p>Newton's second law gives <span class=\"fl-inline\">dT/dt=\\mathbf F_{\\rm net}\\cdot\\mathbf v</span> for a particle. Integrate over the motion and use <span class=\"fl-inline\">\\mathbf v\\,dt=d\\mathbf r</span>.</p><span class=\"fl-display\">\\Delta T=\\int\\mathbf F_{\\rm net}\\cdot d\\mathbf r=W_{\\rm net}.</span><p>Friction is included in the net force. It may reduce <span class=\"fl-inline\">T+U</span> even though the work–energy equation still holds.</p>",
  "other": {
   "A": "<p>Friction work is generally path dependent.</p>",
   "B": "<p>Mechanical energy can become thermal or internal energy.</p>",
   "D": "<p>A closed trip out and back along a rough track gives negative friction work in both directions. Returning to the starting point does not cancel those contributions.</p>"
  }
 },
 "MCQ-11": {
  "answer": "B",
  "page": 5,
  "why": "<p>The load moves upward at constant velocity. The cable tension equals the weight <span class=\"fl-inline\">mg</span>. During a lift through height <span class=\"fl-inline\">h</span> the forces therefore do equal and opposite work.</p><span class=\"fl-display\">W_{\\rm cable}=+mgh,\\qquad W_g=-mgh</span><span class=\"fl-display\">W_{\\rm net}=0=\\Delta K.</span><p>The crane supplies energy to raise the load even though its speed stays fixed.</p>",
  "other": {
   "A": "<p>Constant speed makes net work zero, not the work of every individual force.</p>",
   "C": "<p>Gravity opposes the upward displacement and does negative work.</p>",
   "D": "<p>Both forces have components along displacement and therefore do nonzero individual work.</p>"
  }
 },
 "MCQ-12": {
  "answer": "D",
  "page": 5,
  "why": "<p>Torque about an origin uses the lever arm from that origin to the point of application. Work uses the displacement of that point. The two products are different,</p><span class=\"fl-display\">\\boldsymbol\\tau=\\mathbf r\\times\\mathbf F,\\qquad</span><span class=\"fl-display\">dW=\\mathbf F\\cdot d\\mathbf r.</span><p>Pushing on a locked door at its handle can produce torque about the hinge. With no movement of the handle the force does zero work, despite the common unit of newton meters.</p>",
  "other": {
   "A": "<p>The classifications are reversed: ordinary work is scalar, torque is axial-vector-like.</p>",
   "B": "<p>Radians are dimensionless and do not define torque's distinction.</p>",
   "C": "<p>Work can be negative when force opposes displacement.</p>"
  }
 },
 "MCQ-13": {
  "answer": "B",
  "page": 5,
  "why": "<p>Take increasing separation as positive. The gravitational force then has radial component <span class=\"fl-inline\">F_r=-GMm/r^2</span>. The change of potential energy is minus the work of this force.</p><span class=\"fl-display\">U(r)-U(\\infty)=-\\int_\\infty^r F_r(s)\\,ds</span><span class=\"fl-display\">=GMm\\int_\\infty^r\\frac{ds}{s^2}=-\\frac{GMm}{r}.</span><p>The value is negative and approaches zero from below as the masses separate.</p>",
  "other": {
   "A": "<p>Positive <i>GMm/r</i> would decrease toward zero during inward motion, predicting the wrong work sign for attraction.</p>",
   "C": "<p><i>1/r<sup>2</sup></i> belongs to force magnitude, not potential energy.</p>",
   "D": "<p>This has both the wrong sign and the dimensions of force rather than energy.</p>"
  }
 },
 "MCQ-14": {
  "answer": "D",
  "page": 6,
  "why": "<p>Use increasing <span class=\"fl-inline\">r</span> as positive. Integrate the negative radial force toward the smaller final radius.</p><span class=\"fl-display\">W_g=\\int_{r_1}^{r_2}-\\frac{GMm}{r^2}\\,dr</span><span class=\"fl-display\">=GMm\\left(\\frac1{r_2}-\\frac1{r_1}\\right).</span><p>The bracket is positive for inward motion. In free fall the gain in kinetic energy equals this work.</p>",
  "other": {
   "A": "<p>This is the negative of the gravitational work and equals <i>Δ U</i>.</p>",
   "B": "<p>Radial displacement has a force component; only circular tangential displacement gives zero work.</p>",
   "C": "<p>Inverse-square force cannot yield a work proportional simply to <i>r<sub>2</sub>−r<sub>1</sub></i>.</p>"
  }
 },
 "MCQ-15": {
  "answer": "C",
  "page": 6,
  "why": "<p>Subtract the surface energy from the energy at radius <span class=\"fl-inline\">R+h</span> and write <span class=\"fl-inline\">g=GM/R^2</span>.</p><span class=\"fl-display\">\\Delta U=GMm\\left(\\frac1R-\\frac{1}{R+h}\\right)</span><span class=\"fl-display\">=\\frac{mgh}{1+h/R}.</span><p>For <span class=\"fl-inline\">|h|/R\\ll1</span> the leading term is <span class=\"fl-inline\">mgh</span> and the first correction is <span class=\"fl-inline\">-mgh^2/R</span>. The curvature of the full potential becomes important over larger changes of height.</p>",
  "other": {
   "A": "<p>Spherical gravity weakens with altitude and is only approximately constant locally.</p>",
   "B": "<p>Potential is defined throughout the Newtonian field outside the source.</p>",
   "D": "<p>Gravity remains linear in each interacting mass at every radius; that fact does not create the height approximation.</p>"
  }
 },
 "MCQ-16": {
  "answer": "A",
  "page": 6,
  "why": "<p>Choose a reference point <span class=\"fl-inline\">A</span>. The negative work from <span class=\"fl-inline\">A</span> to <span class=\"fl-inline\">B</span> can define a unique potential energy change only if the choice of route makes no difference.</p><span class=\"fl-display\">U(B)-U(A)=-\\int_A^B\\mathbf F\\cdot d\\mathbf r.</span><p>For such a force, traveling back by any other route reverses the energy difference and cancels the work on the outward leg.</p>",
  "other": {
   "B": "<p>Gravity and spring force are conservative even though their magnitudes vary.</p>",
   "C": "<p>A conservative force can oppose, align with, or be perpendicular to instantaneous velocity.</p>",
   "D": "<p>Conservative work can be positive, negative, or zero depending on endpoints and direction.</p>"
  }
 },
 "MCQ-17": {
  "answer": "D",
  "page": 6,
  "why": "<p>A conservative force does work equal to the negative change in its single-valued potential. A closed trip begins and ends at the same point <span class=\"fl-inline\">A</span>, so</p><span class=\"fl-display\">\\oint\\mathbf F\\cdot d\\mathbf r=U(A)-U(A)=0.</span><p>Conversely, taking one route outward and another back shows that zero work around every closed path forces the outward work to be path independent.</p>",
  "other": {
   "A": "<p>A fixed positive circulation would allow net energy gain per cycle and is incompatible with a conservative force.</p>",
   "B": "<p>Reversing the loop would change a negative value to positive, again contradicting conservativeness.</p>",
   "C": "<p>For this force the endpoints determine the work. Neither traversal speed nor the shape of the return path can change the zero result for a closed loop.</p>"
  }
 },
 "MCQ-18": {
  "answer": "C",
  "page": 7,
  "why": "<p>Compare the differential <span class=\"fl-inline\">dU=(\\partial_x U)\\,dx+(\\partial_y U)\\,dy</span> with the energy change from work, <span class=\"fl-inline\">dU=-F_x\\,dx-F_y\\,dy</span>. The displacements can vary independently, so corresponding coefficients must agree.</p><span class=\"fl-display\">\\mathbf F=(-\\partial_x U,-\\partial_y U)=-\\nabla U.</span><p>Where the gradient is nonzero, the force points along the steepest local decrease of potential energy.</p>",
  "other": {
   "A": "<p>A positive gradient points toward increasing potential, opposite a conservative force.</p>",
   "B": "<p>Multiplying potential by position does not generally have force units or direction.</p>",
   "D": "<p>Dividing a scalar energy by the distance <span class=\"fl-inline\">r</span> can produce force units, but it supplies no vector direction. It would also change when a constant is added to <span class=\"fl-inline\">U</span>.</p>"
  }
 },
 "MCQ-19": {
  "answer": "A",
  "page": 7,
  "why": "<p>The spring pulls toward equilibrium with force <span class=\"fl-inline\">F_x=-kx</span>. Its potential energy change from equilibrium is the negative of the work done by the spring.</p><span class=\"fl-display\">U(x)-U(0)=-\\int_0^x(-ks)\\,ds</span><span class=\"fl-display\">=\\tfrac12kx^2.</span><p>For <span class=\"fl-inline\">U(0)=0</span> this is the stored energy. Equal extensions and compressions store the same amount even though their restoring forces point in opposite directions.</p>",
  "other": {
   "B": "<p>Its derivative would produce <i>F=+kx</i>, the wrong direction.</p>",
   "C": "<p><i>kx</i> has force units, not energy units.</p>",
   "D": "<p><i>-kx</i> is the spring force, not its potential energy.</p>"
  }
 },
 "MCQ-20": {
  "answer": "B",
  "page": 7,
  "why": "<p>Initially the energy is entirely elastic. At equilibrium the extension vanishes and the block's energy is entirely kinetic. With initial amplitude <span class=\"fl-inline\">A=0.20\\,\\mathrm m</span>,</p><span class=\"fl-display\">\\tfrac12kA^2=\\tfrac12mv^2</span><span class=\"fl-display\">v=A\\sqrt{k/m}</span><span class=\"fl-display\">=(0.20\\,\\mathrm m)(10\\,\\mathrm{s^{-1}})=2.0\\,\\mathrm{m/s}.</span><p>Both expressions for energy give <span class=\"fl-inline\">2.0\\,\\mathrm J</span>. The speed is maximal here even though the instantaneous spring force vanishes.</p>",
  "other": {
   "A": "<p>It corresponds to only <i>0.50 J</i>, less than the stored <i>2.0 J</i>.</p>",
   "C": "<p>This doubles the speed and quadruples the required energy.</p>",
   "D": "<p>The number <span class=\"fl-inline\">20</span> comes from the initial force magnitude <span class=\"fl-inline\">kx=20\\,\\mathrm N</span>. The speed at equilibrium depends on the stored energy and the mass.</p>"
  }
 },
 "MCQ-21": {
  "answer": "C",
  "page": 7,
  "why": "<p>Take the source to have mass <span class=\"fl-inline\">M</span> and both test particles to be outside it. Each has mechanical energy</p><span class=\"fl-display\">E=\\tfrac12mv^2-\\frac{GMm}{r}.</span><p>The two terms match separately because <span class=\"fl-inline\">m</span>, <span class=\"fl-inline\">v</span> and <span class=\"fl-inline\">r</span> match. A radial trajectory and a tangential one can nevertheless have different angular momenta, since <span class=\"fl-inline\">\\mathbf r\\times m\\mathbf v</span> retains direction information.</p>",
  "other": {
   "A": "<p>Direction affects angular momentum but kinetic energy uses speed squared, not velocity direction.</p>",
   "B": "<p>Radial motion is unnecessary; any direction with the same speed at the same radius gives the same <i>T+U</i>.</p>",
   "D": "<p>Acceleration is not needed to compare instantaneous energy states.</p>"
  }
 },
 "MCQ-22": {
  "answer": "A",
  "page": 7,
  "why": "<p>Equate the circular acceleration to gravity to obtain <span class=\"fl-inline\">v_c^2=GM/r</span>. With zero potential at infinity, the kinetic energy cancels only half the negative potential energy.</p><span class=\"fl-display\">E=\\frac{GMm}{2r}-\\frac{GMm}{r}</span><span class=\"fl-display\">=-\\frac{GMm}{2r}.</span><p>Thus <span class=\"fl-inline\">E=-T</span> for this bound circular orbit.</p>",
  "other": {
   "B": "<p>This has the correct magnitude but wrong sign; a circular orbit is bound.</p>",
   "C": "<p>This is gravitational potential energy alone, omitting positive kinetic energy.</p>",
   "D": "<p>Zero is the marginal escape energy with zero speed at infinity, not circular-orbit energy.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 8,
  "why": "<p>Circular force balance gives <span class=\"fl-inline\">v_c^2=GM/r</span>. To reach infinity with vanishing final speed, a particle starts with exactly enough kinetic energy to cancel its negative potential energy.</p><span class=\"fl-display\">\\tfrac12 mv_{\\rm esc}^2=\\frac{GMm}{r}</span><span class=\"fl-display\">v_{\\rm esc}=\\sqrt{2}\\,v_c.</span><p>The kinetic energy doubles when going from the circular speed to the escape threshold.</p>",
  "other": {
   "A": "<p>Escape requires more, not less, speed than circular orbit.</p>",
   "C": "<p>Doubling speed would quadruple kinetic energy, exceeding the minimum escape requirement.</p>",
   "D": "<p>Circular speed leaves negative total energy, so the object remains bound.</p>"
  }
 },
 "MCQ-24": {
  "answer": "D",
  "page": 8,
  "why": "<p>Independently calculate the specific orbital energy from the positions and speeds saved by the integrator. For an inverse-square orbit about a fixed mass,</p><span class=\"fl-display\">\\varepsilon(t)=\\tfrac12v(t)^2-\\frac{GM}{r(t)}.</span><p>Repeat with half the time step over the same physical duration and compare the drift. If it shrinks, discretization error is a plausible cause. If it persists, check the force, units, energy calculation and arithmetic before drawing physical conclusions.</p>",
  "other": {
   "A": "<p>Ideal Newtonian gravity is conservative; real energy transfer must be modeled rather than assumed from numerical drift.</p>",
   "B": "<p>Circularity does not follow from an energy error.</p>",
   "C": "<p>Potential energy is essential to the conserved mechanical total.</p>"
  }
 },
 "MCQ-25": {
  "answer": "A",
  "page": 8,
  "why": "<p>At a smooth reversal, the signed velocity passes through zero. Energy conservation then requires</p><span class=\"fl-display\">T=E-U(x)=0.</span><p>This condition is necessary. To identify an ordinary turn, check that the slope of <span class=\"fl-inline\">U</span> is nonzero there, since an equilibrium at the top of a barrier can also satisfy <span class=\"fl-inline\">U=E</span>.</p>",
  "other": {
   "B": "<p>The zero of potential is arbitrary and need not coincide with a turning point.</p>",
   "C": "<p>At the end of a spring's swing the restoring force is nonzero. The velocity reverses while the acceleration keeps pointing toward equilibrium.</p>",
   "D": "<p><i>T=E</i> occurs where <i>U=0</i> under a chosen reference, not generally at a turning point.</p>"
  }
 },
 "MCQ-26": {
  "answer": "D",
  "page": 8,
  "why": "<p>At a strict minimum the potential rises on both sides, confining a particle of sufficiently small excess energy. A positive second derivative is sufficient for a smooth stationary point to be a minimum. Even a flat one can be stable.</p><span class=\"fl-display\">U=ax^4,\\qquad F=-4ax^3.</span><p>For <span class=\"fl-inline\">a&gt;0</span> this force restores the particle toward zero although <span class=\"fl-inline\">U''(0)=0</span>.</p>",
  "other": {
   "A": "<p>An asymptote says nothing by itself about local stability.</p>",
   "B": "<p>Shifting the potential reference moves the <i>U=0</i> level without changing dynamics.</p>",
   "C": "<p>A local maximum is an unstable equilibrium: small displacements push the particle away.</p>"
  }
 },
 "MCQ-27": {
  "answer": "C",
  "page": 8,
  "why": "<p>On a counterclockwise circle of radius <span class=\"fl-inline\">R</span> centered at the origin, the force is tangent to the circle with signed component <span class=\"fl-inline\">CR</span>. One circuit gives</p><span class=\"fl-display\">\\oint\\mathbf F\\cdot d\\mathbf r=2\\pi CR^2.</span><p>For nonzero <span class=\"fl-inline\">C</span> this cannot equal the negative change in a single-valued potential, since the initial and final positions coincide.</p>",
  "other": {
   "A": "<p>The force is generally nonzero; on a circle its magnitude is <i>|C|r</i>.</p>",
   "B": "<p>Fixed-source Newtonian gravity has zero circulation on closed paths.</p>",
   "D": "<p>The nonzero circulation explicitly shows mechanical energy would change over a closed traversal.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 9,
  "why": "<p>Take <span class=\"fl-inline\">U'=U+C</span> with constant <span class=\"fl-inline\">C</span>. The two endpoints acquire identical shifts, and the derivative of the shift vanishes.</p><span class=\"fl-display\">U'_f-U'_i=U_f-U_i</span><span class=\"fl-display\">-\\nabla U'=-\\nabla U.</span><p>The total energy changes from <span class=\"fl-inline\">E</span> to <span class=\"fl-inline\">E+C</span>. The kinetic energy <span class=\"fl-inline\">E-U</span> therefore remains unchanged, as do the speeds and turning locations.</p>",
  "other": {
   "A": "<p><i>-∇(U+C)=-∇ U</i> because a constant has zero gradient.</p>",
   "C": "<p>Turning points solve <i>E-U=0</i>; both <i>E</i> and <i>U</i> shift consistently.</p>",
   "D": "<p>Adding a constant cannot create path dependence.</p>"
  }
 },
 "MCQ-29": {
  "answer": "B",
  "page": 9,
  "why": "<p>Pair the first particle with four others, the second with the three still uncounted, and so on. This gives <span class=\"fl-inline\">4+3+2+1=10</span>. In general each unordered pair appears twice in an ordered count, giving</p><span class=\"fl-display\">\\binom N2=\\frac{N(N-1)}2.</span>",
  "other": {
   "A": "<p>Five counts particles, not pair connections.</p>",
   "C": "<p><i>5(4)=20</i> counts each ordered pair twice.</p>",
   "D": "<p><i>5<sup>2</sup>=25</i> also includes five unphysical self-pairs.</p>"
  }
 },
 "MCQ-30": {
  "answer": "C",
  "page": 9,
  "why": "<p>List three masses first. Their distinct interactions are <span class=\"fl-inline\">(1,2)</span>, <span class=\"fl-inline\">(1,3)</span> and <span class=\"fl-inline\">(2,3)</span>. The same rule for <span class=\"fl-inline\">N</span> masses is to select a pair only when its first index is smaller than its second.</p><span class=\"fl-display\">U=-\\sum_{i&lt;j}\\frac{Gm_i m_j}{r_{ij}}.</span><p>This gives <span class=\"fl-inline\">N(N-1)/2</span> contributions, excludes self-pairs and assigns each interaction its attractive sign when the zero is at infinite separation.</p>",
  "other": {
   "A": "<p>It invents self-energy terms and lacks pair separations.</p>",
   "B": "<p>Including every ordered pair with <span class=\"fl-inline\">i\\ne j</span> counts <span class=\"fl-inline\">(i,j)</span> and <span class=\"fl-inline\">(j,i)</span> separately. The unrestricted sum would require a factor of <span class=\"fl-inline\">1/2</span>.</p>",
   "D": "<p>It has the wrong sign and a force-like <i>1/r<sup>2</sup></i> dependence.</p>"
  }
 },
 "MCQ-31": {
  "answer": "D",
  "page": 9,
  "why": "<p>Each edge of the triangle joins one pair of masses. All three edges have length <span class=\"fl-inline\">a</span> and all three products of masses equal <span class=\"fl-inline\">m^2</span>.</p><span class=\"fl-display\">U=U_{12}+U_{13}+U_{23}</span><span class=\"fl-display\">=3\\left(-\\frac{Gm^2}{a}\\right)=-\\frac{3Gm^2}{a}.</span><p>A separate count from each vertex would give six entries by including every edge twice.</p>",
  "other": {
   "A": "<p>It includes only one of the three triangle edges.</p>",
   "B": "<p>Six counts both directions for each of three unordered pairs.</p>",
   "C": "<p>The number of pairs is right, but attractive energy has the wrong positive sign.</p>"
  }
 },
 "MCQ-32": {
  "answer": "A",
  "page": 9,
  "why": "<p>Take two masses initially far apart. Moving them together slowly allows gravity to do positive work while their kinetic energy stays negligible. The external agent must remove that energy.</p><span class=\"fl-display\">U(r)-U(\\infty)=-\\frac{GMm}{r}&lt;0.</span><p>To separate the masses again at negligible speed, the agent must return <span class=\"fl-inline\">GMm/r</span>. This sign follows from the attractive interaction and the chosen zero.</p>",
  "other": {
   "B": "<p>Kinetic energy <span class=\"fl-inline\">mv^2/2</span> is nonnegative. A pair held fixed at finite separation has zero kinetic energy and still has negative gravitational potential energy.</p>",
   "C": "<p>Constituent masses remain positive; the negative sign is a reference-dependent interaction energy.</p>",
   "D": "<p>The released binding energy appears in kinetic, thermal, radiative, or extracted work forms.</p>"
  }
 },
 "MCQ-33": {
  "answer": "D",
  "page": 10,
  "why": "<p>With negligible outward transfer, write the conserved total as the sum of gravitational, bulk kinetic and internal energies. Solving for the last change gives</p><span class=\"fl-display\">\\Delta E_{\\rm int}=-\\Delta U_g-\\Delta K_{\\rm bulk}.</span><p>The released amount <span class=\"fl-inline\">-\\Delta U_g</span> exceeds the increase in bulk motion. The positive remainder can appear as random molecular motion, deformation or excitation inside the cloud.</p>",
  "other": {
   "A": "<p>A complete isolated energy inventory cannot lose the remainder.</p>",
   "B": "<p>Internal heating does not require negative mass.</p>",
   "C": "<p>Momentum conservation is a separate vector balance and does not absorb missing scalar energy.</p>"
  }
 },
 "MCQ-34": {
  "answer": "A",
  "page": 10,
  "why": "<p>The gravitational pair energy <span class=\"fl-inline\">U_{ij}=-Gm_i m_j/r_{ij}</span> changes if either particle moves relative to the other. It describes their configuration. Assigning the full value independently to both masses would count that interaction twice. One can split the amount equally for accounting, provided the two shares add back to <span class=\"fl-inline\">U_{ij}</span>.</p>",
  "other": {
   "B": "<p>Assigning the full value to both particles would double-count it.</p>",
   "C": "<p>Kinetic energy belongs to individual motion and can change independently of a particular pair term.</p>",
   "D": "<p>Potential energy depends on position, whether or not particles are moving.</p>"
  }
 },
 "MCQ-35": {
  "answer": "B",
  "page": 10,
  "why": "<p>Write <span class=\"fl-inline\">\\mathbf r_{ij}=\\mathbf r_i-\\mathbf r_j</span> and <span class=\"fl-inline\">r_{ij}=|\\mathbf r_{ij}|</span>. Differentiate the squared distance and then divide by <span class=\"fl-inline\">2r_{ij}</span> for distinct positions.</p><span class=\"fl-display\">2r_{ij}\\dot r_{ij}=2\\mathbf r_{ij}\\cdot(\\mathbf v_i-\\mathbf v_j)</span><span class=\"fl-display\">\\dot r_{ij}=\\hat{\\mathbf r}_{ij}\\cdot(\\mathbf v_i-\\mathbf v_j).</span><p>Only this radial relative motion changes the pair energy. Adding the same velocity to both particles cancels from the difference.</p>",
  "other": {
   "A": "<p>Total momentum may be nonzero; relative separation geometry does not require a center-of-momentum frame.</p>",
   "C": "<p>Equal velocities would make instantaneous separation constant, a special case only.</p>",
   "D": "<p>Newtonian gravitational force depends on positions and masses, not absolute velocity.</p>"
  }
 },
 "MCQ-36": {
  "answer": "C",
  "page": 10,
  "why": "<p>Suppose the cloud radiates an energy <span class=\"fl-inline\">E_\\gamma</span> and no radiation enters. When the stored energy inside includes all remaining forms, the signed balance is</p><span class=\"fl-display\">\\Delta E_{\\rm inside}=-E_\\gamma.</span><p>Expanding the system to include the escaped photons adds an equal positive term. The larger isolated system conserves energy while the subsystem left behind has less.</p>",
  "other": {
   "A": "<p>If the boundary still contains matter and radiation, energy exchanged between them remains internal.</p>",
   "B": "<p>By definition a complete isolated inventory retains total energy.</p>",
   "D": "<p>Explicitly including every outgoing photon restores the complete closed inventory.</p>"
  }
 },
 "MCQ-37": {
  "answer": "C",
  "page": 10,
  "why": "<p>Observe the sheet from height <span class=\"fl-inline\">z&gt;0</span>. A ring of radius <span class=\"fl-inline\">s</span> and width <span class=\"fl-inline\">ds</span> has mass <span class=\"fl-inline\">2\\pi s\\sigma_m\\,ds</span>. Opposite elements cancel the in-plane components. Project their attractions toward the sheet and integrate.</p><span class=\"fl-display\">g=2\\pi G\\sigma_m z\\int_0^\\infty\\frac{s\\,ds}{(s^2+z^2)^{3/2}}</span><span class=\"fl-display\">=2\\pi G\\sigma_m z\\left[\\frac{-1}{\\sqrt{s^2+z^2}}\\right]_0^\\infty</span><span class=\"fl-display\">=2\\pi G\\sigma_m.</span><p>The factor of <span class=\"fl-inline\">z</span> cancels. The acceleration points toward the sheet from either side.</p>",
  "other": {
   "A": "<p>This point-source-like expression introduces a distance that the ideal sheet result lacks.</p>",
   "B": "<p>A closed pillbox has two contributing faces. The total inward flux per face area is <span class=\"fl-inline\">4\\pi G\\sigma_m</span> when both are added, so a single face sees half that value.</p>",
   "D": "<p>It omits the essential geometric factor <i>2π</i>.</p>"
  }
 },
 "MCQ-38": {
  "answer": "B",
  "page": 11,
  "why": "<p>From the observation point, follow a narrow cone of solid angle <span class=\"fl-inline\">d\\Omega</span> to the sheet. A patch at distance <span class=\"fl-inline\">s</span> and incidence angle <span class=\"fl-inline\">\\theta</span> from the normal subtends <span class=\"fl-inline\">d\\Omega=dA\\cos\\theta/s^2</span>. Its normal contribution is</p><span class=\"fl-display\">dg_\\perp=\\frac{G\\sigma_m\\,dA}{s^2}\\cos\\theta</span><span class=\"fl-display\">=G\\sigma_m\\,d\\Omega.</span><p>The sheet fills the same hemisphere at every height. Integrating its normal contributions gives <span class=\"fl-inline\">2\\pi G\\sigma_m</span> independent of height, with the sideways parts canceling in pairs.</p>",
  "other": {
   "A": "<p>Every source element still contributes through the inverse-square law.</p>",
   "C": "<p>An infinite sheet has formally infinite total mass, though finite field.</p>",
   "D": "<p>Rings at every radius contribute; the result comes from integrating all of them.</p>"
  }
 },
 "MCQ-39": {
  "answer": "A",
  "page": 11,
  "why": "<p>Put the sheet at <span class=\"fl-inline\">z=0</span> and move a test mass <span class=\"fl-inline\">m</span> upward on the positive side. The gravitational force has the same downward magnitude <span class=\"fl-inline\">mg_0</span> at every height, with <span class=\"fl-inline\">g_0=2\\pi G\\sigma_m</span>.</p><span class=\"fl-display\">U(z)-U(0)=-\\int_0^z(-mg_0)\\,dz'</span><span class=\"fl-display\">=mg_0z.</span><p>This difference grows without bound as <span class=\"fl-inline\">z\\to\\infty</span>. Choosing the sheet as the zero gives the finite result <span class=\"fl-inline\">U(z)=mg_0|z|</span> on either side.</p>",
  "other": {
   "B": "<p>The ideal sheet field has constant nonzero magnitude.</p>",
   "C": "<p>Continuous sources have well-defined potential differences through integration.</p>",
   "D": "<p>Gravity remains attractive on both sides, with direction reversing toward the sheet.</p>"
  }
 },
 "MCQ-40": {
  "answer": "D",
  "page": 11,
  "why": "<p>Symmetry forces the field to be normal to the sheet, with equal magnitudes on the two sides. Draw a short cylinder through the sheet with each end of area <span class=\"fl-inline\">A</span>. Use the magnitude of Gauss's law for the flux through both ends.</p><span class=\"fl-display\">2EA=\\frac{|\\sigma_q|A}{\\varepsilon_0},</span><span class=\"fl-display\">E=\\frac{|\\sigma_q|}{2\\varepsilon_0}.</span><p>For two parallel sheets with opposite densities, the fields add between them and cancel outside.</p>",
  "other": {
   "A": "<p>This is the field between two opposite sheets, each contributing half that magnitude.</p>",
   "B": "<p>The two faces share a total flux magnitude <span class=\"fl-inline\">|\\sigma_q|A/\\varepsilon_0</span>. Multiplying by two would assign each face twice the whole flux.</p>",
   "C": "<p>The <span class=\"fl-inline\">4\\pi</span> in Coulomb's constant combines with the sheet's <span class=\"fl-inline\">2\\pi</span> solid angle to give a factor of <span class=\"fl-inline\">1/2</span>.</p>"
  }
 },
 "MCQ-41": {
  "answer": "A",
  "page": 11,
  "why": "<p>For <span class=\"fl-inline\">r&gt;a</span> the shell theorem gives the radial field <span class=\"fl-inline\">g_r=-GM/r^2</span>. Integrate inward from infinity with the potential fixed there.</p><span class=\"fl-display\">\\Phi(r)=-\\int_\\infty^r g_r(s)\\,ds</span><span class=\"fl-display\">=GM\\int_\\infty^r\\frac{ds}{s^2}=-\\frac{GM}{r}.</span><p>Differentiating recovers the inward inverse-square field. The shell radius sets the lower limit of the exterior region.</p>",
  "other": {
   "B": "<p>This gives the potential at the surface. Outside, the field is nonzero, so the potential must change with radius.</p>",
   "C": "<p>The chosen potential approaches zero only at infinity.</p>",
   "D": "<p>This linear potential would give a constant outward field <span class=\"fl-inline\">GM/a^2</span> on differentiation.</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 12,
  "why": "<p>Bringing a unit mass from infinity to the surface gives <span class=\"fl-inline\">\\Phi(a)=-GM/a</span>. Inside the shell, opposite contributions to the field cancel, so the remainder of the trip costs no work.</p><span class=\"fl-display\">\\Phi(r)-\\Phi(a)=-\\int_a^r 0\\,ds=0.</span><p>The potential stays continuous at the surface even though the field changes abruptly there.</p>",
  "other": {
   "A": "<p>Zero field means constant potential, not necessarily zero potential.</p>",
   "B": "<p>This would imply a central point mass with a field diverging as <span class=\"fl-inline\">r\\to0</span>. The actual interior field vanishes throughout.</p>",
   "D": "<p>The sign must be negative for an attractive shell relative to infinity.</p>"
  }
 },
 "MCQ-43": {
  "answer": "D",
  "page": 12,
  "why": "<p>With zero at infinity, the shell gives <span class=\"fl-inline\">\\Phi=-GM/a</span> throughout the hollow interior. Take the difference between two nearby points or compute the gradient directly.</p><span class=\"fl-display\">\\mathbf g=-\\nabla\\!\\left(-\\frac{GM}{a}\\right)=\\mathbf 0.</span><p>Adding <span class=\"fl-inline\">GM/a</span> everywhere would make the interior potential zero while leaving every force unchanged.</p>",
  "other": {
   "A": "<p>Using infinity as the reference gives a negative potential throughout the interior. Another reference could set the interior value to zero.</p>",
   "B": "<p>A constant nonzero field would require a nonzero slope in the potential along the field direction.</p>",
   "C": "<p>Varying potential has a nonzero gradient and therefore a field.</p>"
  }
 },
 "MCQ-44": {
  "answer": "B",
  "page": 12,
  "why": "<p>A shell of radius <span class=\"fl-inline\">a</span> has zero field just inside and inward field <span class=\"fl-inline\">GM/a^2</span> just outside. Its potential approaches the same value from either side.</p><span class=\"fl-display\">\\Phi(a^-)=-GM/a=\\Phi(a^+).</span><p>The surface mass produces a finite jump in the normal derivative. Integrating a bounded field across a layer of vanishing thickness produces no potential step.</p>",
  "other": {
   "A": "<p><i>G</i> is universal and does not change at matter boundaries.</p>",
   "C": "<p>The jump is a spatial field feature, not energy destruction.</p>",
   "D": "<p>The result is part of the shell theorem's ideal limit.</p>"
  }
 },
 "MCQ-45": {
  "answer": "B",
  "page": 12,
  "why": "<p>Split the source into concentric thin shells. A shell outside the observation radius contributes no net field there. Each interior shell pulls as if its mass were at the center. Adding those contributions gives</p><span class=\"fl-display\">M_{\\rm enc}(r)=4\\pi\\int_0^r \\rho(s)s^2\\,ds,</span><span class=\"fl-display\">\\mathbf g(r)=-\\frac{GM_{\\rm enc}(r)}{r^2}\\hat{\\mathbf r}.</span><p>Two bodies can have equal total masses and equal outer radii but different fields at the same interior radius.</p>",
  "other": {
   "A": "<p>Exterior shells give zero net field at an interior point.</p>",
   "C": "<p>This gives the surface field. For instance, the interior field of a uniform solid sphere tends to zero at its center even though <span class=\"fl-inline\">GM/R^2</span> stays finite.</p>",
   "D": "<p>Surface area alone contains no mass information.</p>"
  }
 },
 "MCQ-46": {
  "answer": "D",
  "page": 12,
  "why": "<p>Halving the radius leaves one eighth of the original volume, hence one eighth of the mass. The distance squared in the denominator also falls, to one quarter of its surface value.</p><span class=\"fl-display\">\\frac{g(R/2)}{g_s}=\\frac{G(M/8)}{(R/2)^2}\\frac{R^2}{GM}</span><span class=\"fl-display\">=\\frac{1/8}{1/4}=\\frac12.</span><p>More generally, the cubic dependence of enclosed mass leaves one power of radius in the field.</p>",
  "other": {
   "A": "<p>Interior field decreases toward the center rather than doubling.</p>",
   "B": "<p>The area drops by a factor of four, while the mass producing the field drops by a factor of eight. Both factors enter their ratio.</p>",
   "C": "<p>Surface magnitude occurs only at <i>r=R</i>.</p>"
  }
 },
 "MCQ-47": {
  "answer": "A",
  "page": 13,
  "why": "<p>Start at the surface, where <span class=\"fl-inline\">\\Phi(R)=-GM/R</span>. The interior radial field is <span class=\"fl-inline\">g_r=-GMr/R^3</span>. The extra change on moving inward to the center is</p><span class=\"fl-display\">\\Phi(0)-\\Phi(R)=\\int_R^0\\frac{GMr}{R^3}\\,dr</span><span class=\"fl-display\">=-\\frac{GM}{2R}.</span><p>Include the change from infinity to the surface as well.</p><span class=\"fl-display\">\\Phi(0)=-\\frac{GM}{R}-\\frac{GM}{2R}=-\\frac{3GM}{2R}.</span>",
  "other": {
   "B": "<p>This is the extra potential drop from the surface to the center. The potential at the surface is already negative.</p>",
   "C": "<p>Field is zero at the center, but potential is at its most negative value.</p>",
   "D": "<p>At the surface the potential has this value. Moving inward along the field lowers it further until the center is reached.</p>"
  }
 },
 "MCQ-48": {
  "answer": "C",
  "page": 13,
  "why": "<p>Assemble a sphere of fixed density from the inside out. At radius <span class=\"fl-inline\">r</span> the mass in place is <span class=\"fl-inline\">m(r)=Mr^3/R^3</span>. Bringing in the next shell from infinity counts its interaction with that mass exactly once.</p><span class=\"fl-display\">dU=-\\frac{Gm(r)}{r}\\,dm,\\quad dm=\\frac{3Mr^2}{R^3}\\,dr.</span><span class=\"fl-display\">U=-\\frac{3GM^2}{R^6}\\int_0^R r^4\\,dr</span><span class=\"fl-display\">=-\\frac{3GM^2}{5R}.</span><p>Separating the sphere completely would require supplying the positive magnitude of this energy.</p>",
  "other": {
   "A": "<p>This has the correct scale but omits the uniform-sphere coefficient.</p>",
   "B": "<p>This is the positive work needed to disperse the sphere. The energy change during assembly has the opposite sign.</p>",
   "D": "<p>This coefficient describes a thin shell assembled at fixed radius. A solid sphere also has pairs at smaller separations.</p>"
  }
 },
 "MCQ-49": {
  "answer": "B",
  "page": 13,
  "why": "<p>Let <span class=\"fl-inline\">x</span> be signed distance along a diameter. Inside a uniform sphere, enclosed mass scales as <span class=\"fl-inline\">|x|^3</span>. Dividing by distance squared and directing the acceleration toward the center gives</p><span class=\"fl-display\">\\ddot x=-\\frac{GM}{R^3}x=-\\omega^2 x.</span><p>Release from rest at the surface gives <span class=\"fl-inline\">x(t)=R\\cos(\\omega t)</span> with <span class=\"fl-inline\">\\omega=\\sqrt{GM/R^3}</span>. The acceleration reverses smoothly as the particle crosses the center.</p>",
  "other": {
   "A": "<p>Constant inward magnitude would give a parabola on each side and a sudden reversal of acceleration at the center.</p>",
   "C": "<p>In the solid sphere the interior potential rises quadratically from its central minimum. A flat potential would supply no restoring force.</p>",
   "D": "<p>Speed changes from zero at a surface turning point to maximum at the center.</p>"
  }
 },
 "MCQ-50": {
  "answer": "C",
  "page": 13,
  "why": "<p>Measure <span class=\"fl-inline\">r</span> from the center of mass and denote a source point by <span class=\"fl-inline\">\\mathbf s</span>. Each element contributes <span class=\"fl-inline\">-G\\,dm/|\\mathbf r-\\mathbf s|</span>. Far away, every denominator is nearly <span class=\"fl-inline\">r</span>, and the first correction linear in <span class=\"fl-inline\">\\mathbf s</span> integrates to zero because <span class=\"fl-inline\">\\int\\mathbf s\\,dm=\\mathbf0</span>.</p><span class=\"fl-display\">\\Phi\\simeq-\\frac{G}{r}\\int dm=-\\frac{GM}{r}.</span><p>The leading field is consequently <span class=\"fl-inline\">-GM\\hat{\\mathbf r}/r^2</span>. Near the body, unequal distances and directions can make shape effects substantial.</p>",
  "other": {
   "A": "<p>Spherical symmetry guarantees the point-mass result outside a sphere. For an elongated body, the nearer end can pull much more strongly than the farther end.</p>",
   "B": "<p>Zero cavity field holds for a centered spherical shell, not every cavity in an irregular body.</p>",
   "D": "<p>The potential can be integrated over the body's mass density, although the integral may require numerical methods.</p>"
  }
 },
 "FRQ-01": {
  "page": 18,
  "why": "<p><b>Model answer</b></p><p><b>(a)</b> With <i>h</i> positive upward,</p><span class=\"fl-display\">\\frac{dT}{dt}=mv\\frac{dv}{dt}=F_hv=(-mg)\\frac{dh}{dt}=-\\frac{d(mgh)}{dt}</span><p>Therefore <i>d(T+mgh)/dt=0</i>.</p><p><b>(b)</b> After falling <i>12.0 m</i>,</p><span class=\"fl-display\">mg(12.0)=\\frac12 mv^2,\\quad  v=\\sqrt{2(9.81)(12.0)}\\,\\mathrm{m/s}\\approx15.3\\,\\mathrm{m/s}</span><p>The kinetic energy is</p><span class=\"fl-display\">T=\\frac12 (0.80)v^2=(0.80)(9.81)(12.0)\\,\\mathrm{J}\\approx94.2\\,\\mathrm{J}</span><p><b>(c)</b> Set <i>U=0</i> at release. Then <i>U<sub>i</sub>=0</i> and <i>U<sub>f</sub>=-mg(12.0)=-94.2 J</i>. Conservation gives</p><span class=\"fl-display\">0=T_f-94.2\\,\\mathrm{J}</span><p>so <i>T<sub>f</sub>=94.2 J</i> and the same <i>v=15.3 m/s</i>. Shifting the reference shifts both total-energy values but not differences.</p><p><b>(d)</b> The measured kinetic energy is</p><span class=\"fl-display\">T_\\mathrm{meas}=\\frac12 (0.80)(14.8)^2\\,\\mathrm{J}\\approx87.6\\,\\mathrm{J}</span><p>The apparent mechanical-energy conversion is <i>94.2-87.6=6.6 J</i>. Air drag could transfer energy to air and heat. Uncertainty in fall distance, release motion, timing/video calibration, or speed extraction could also explain part of the discrepancy. A defensible claim compares <i>6.6 J</i> with propagated uncertainty.</p>",
  "review": "<p><b>Rubric (12 points)</b></p><ul><li>(a) 2: differentiates <i>T</i> and uses <i>F=-mg</i> (1); obtains the conserved derivative (1).</li><li>(b) 3: energy equation (1); speed (1); kinetic energy with units (1).</li><li>(c) 3: shifted potentials (1); correct balance (1); explains unchanged prediction (1).</li><li>(d) 4: measured energy (1); <i>6.6 J</i> difference (1); two causes/limitations (1); uncertainty qualification (1).</li></ul><p><b>Acceptable alternatives:</b> Constant-acceleration kinematics may verify part (b) but cannot replace the requested derivation in part (a).</p><p><b>Common errors:</b> Setting <i>U<sub>f</sub>=+mg(12)</i> under the shifted reference; using <i>20 m</i> instead of the stated fall; calling the difference destroyed energy; omitting measurement uncertainty.</p>"
 },
 "FRQ-02": {
  "page": 19,
  "why": "<p><b>Model answer</b></p><p><b>(a)</b> The bead's instantaneous displacement lies tangent to the fixed track, while the normal force is perpendicular. Thus</p><span class=\"fl-display\">dW_N=\\mathbf N\\cdot d\\mathbf r=0</span><p><b>(b)</b> Only tangential force changes speed:</p><span class=\"fl-display\">\\frac{dT}{dt}=mv\\frac{dv}{dt}=F_t v=F_t\\frac{ds}{dt}</span><p>For gravity, the tangential component is <i>F<sub>t</sub>=-mg dh/ds</i>. Hence</p><span class=\"fl-display\">\\frac{dT}{dt}=-mg\\frac{dh}{ds}\\frac{ds}{dt}=-mg\\frac{dh}{dt}</span><p><b>(c)</b> The height loss is <i>3.0 m</i>:</p><span class=\"fl-display\">mg(4.0)=\\frac12 mv^2+mg(1.0)</span><span class=\"fl-display\">v=\\sqrt{2g(3.0\\,\\mathrm{m})}\\approx7.67\\,\\mathrm{m/s}</span><p><b>(d)</b> Track friction would make speed lower and usually heat bead/track. A moving or vibrating support could do positive or negative normal-force work because its contact point moves. Measure bead position/velocity with video or photogates, track temperature or coast-down loss, and support motion with an accelerometer. Repeat with the support rigidly fixed and then driven; a loss correlated with path length suggests friction, while energy change correlated with support phase suggests support work.</p>",
  "review": "<p><b>Rubric (12 points)</b></p><ul><li>(a) 2: tangent displacement (1); perpendicular dot product and zero work (1).</li><li>(b) 3: kinetic-energy rate (1); tangential gravity relation (1); chain-rule result (1).</li><li>(c) 3: height difference (1); energy equation (1); <i>7.67 m/s</i> (1).</li><li>(d) 4: two failure mechanisms (1 each); distinguishing measurements (1); comparison/repetition logic (1).</li></ul><p><b>Acceptable alternatives:</b> A labeled geometry diagram may replace the verbal <i>dh/ds</i> explanation.</p><p><b>Common errors:</b> Assuming normal force is absent; using total path length instead of height loss; including mass in the final speed; treating any energy shortfall as proof of friction without testing support motion.</p>"
 },
 "FRQ-03": {
  "page": 20,
  "why": "<p><b>Model answer</b></p><p><b>(a)</b> The graph is a triangle from <i>0</i> to <i>2.0 m</i>, a rectangle at <i>16 N</i> from <i>2.0</i> to <i>5.0 m</i>, and a triangle down to zero from <i>5.0</i> to <i>6.0 m</i>.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-1-13-03.svg\" width=\"720\" height=\"462\" alt=\"From zero the force rises to 16 N at 2 m, holds to 5 m, then falls to zero at 6 m. The three areas are 16, 48 and 8 joules.\"></button><figcaption>The shading gives the work over each interval. The dotted line at <span class=\"fl-inline\">4\\,\\mathrm m</span> cuts the plateau after two meters, when the accumulated work is <span class=\"fl-inline\">48\\,\\mathrm J</span>.</figcaption></figure><p><b>(b)</b> Work is the signed area under the force versus position graph. Split it into the rising triangle, the rectangle, and the falling triangle.</p><span class=\"fl-display\">W=\\frac12 (2.0)(16)+(3.0)(16)+\\frac12 (1.0)(16)=(16+48+8)\\,\\mathrm{J}=72\\,\\mathrm{J}</span><p><b>(c)</b> Initial kinetic energy is</p><span class=\"fl-display\">T_i=\\frac12 (2.0)(3.0)^2\\,\\mathrm{J}=9.0\\,\\mathrm{J}</span><p>Thus <i>T<sub>f</sub>=81 J</i>, and</p><span class=\"fl-display\">v_f=\\sqrt{\\frac{2T_f}m}=\\sqrt{\\frac{162}{2.0}}\\,\\mathrm{m/s}=9.0\\,\\mathrm{m/s}</span><p><b>(d)</b> At <span class=\"fl-inline\">x=4.0\\,\\mathrm m</span> the force is <span class=\"fl-inline\">16\\,\\mathrm N</span> along the cart's motion. Taking the reported speed at face value gives</p><span class=\"fl-display\">\\mathcal P=Fv=(16)(6.0)\\,\\mathrm{W}=96\\,\\mathrm{W}</span><p>Check the report against the work already done. By <span class=\"fl-inline\">x=4.0\\,\\mathrm m</span> the rising triangle and two meters of the plateau have supplied <span class=\"fl-inline\">16+32=48\\,\\mathrm J</span>.</p><span class=\"fl-display\">K(4\\,\\mathrm m)=9\\,\\mathrm J+48\\,\\mathrm J=57\\,\\mathrm J,</span><span class=\"fl-display\">v(4\\,\\mathrm m)=\\sqrt{2K/m}\\simeq7.55\\,\\mathrm{m/s}.</span><p>Thus the stated run gives about <span class=\"fl-inline\">121\\,\\mathrm W</span> here. The <span class=\"fl-inline\">6.0\\,\\mathrm{m/s}</span> reading would imply just <span class=\"fl-inline\">36\\,\\mathrm J</span> of kinetic energy, inconsistent with the net force and initial speed.</p><p>Average power is the total work divided by the elapsed time. If no clock reading is available, use the accumulated work <span class=\"fl-inline\">W(x)</span> to obtain the speed at each position.</p><span class=\"fl-display\">\\Delta t=\\int_0^{6\\,\\mathrm m}\\frac{dx}{\\sqrt{v_i^2+2W(x)/m}}.</span><p>Integrating over the three segments gives about <span class=\"fl-inline\">1.105\\,\\mathrm s</span>, hence <span class=\"fl-inline\">\\overline{\\mathcal P}=72\\,\\mathrm J/\\Delta t\\simeq65.1\\,\\mathrm W</span>. The area under a force-time graph is impulse <span class=\"fl-inline\">\\Delta p</span>, measured in <span class=\"fl-inline\">\\mathrm{N\\,s}</span>.</p>",
  "review": "<p><b>Rubric (12 points)</b></p><ul><li>(a) 2: correct three segments (1); coordinates/labels (1).</li><li>(b) 3: component areas (1); sums all segments (1); <i>72 J</i> (1).</li><li>(c) 3: initial/final energy (1); work-energy use (1); <i>9.0 m/s</i> (1).</li><li>(d) 4 points. Power implied by the reading, <span class=\"fl-inline\">96\\,\\mathrm W</span> (1). Energy check that rejects the speed (1). Average power using elapsed time (1). Force-time area identified as impulse (1).</li></ul><p><b>Acceptable alternatives:</b> Integration of explicit piecewise functions is equivalent to graphical areas.</p><p><b>Common errors:</b> Omitting either triangle; treating <i>72</i> as force; adding work to speed; confusing instantaneous with average power.</p>"
 },
 "FRQ-04": {
  "page": 21,
  "why": "<p><b>Model answer</b></p><p><b>(a)</b> Use final kinetic energy minus initial kinetic energy. The block is at rest at the end, so the change must be negative.</p><span class=\"fl-display\">\\Delta T=0-\\frac12 (3.0)(8.0)^2\\,\\mathrm{J}=-96\\,\\mathrm{J}</span><p><b>(b)</b> Net horizontal work is <span class=\"fl-inline\">-f_k d=\\Delta T</span>:</p><span class=\"fl-display\">-f_k(12.0\\,\\mathrm{m})=-96\\,\\mathrm{J},\\quad  f_k=8.0\\,\\mathrm{N}</span><p>Friction does <i>-96 J</i> on the block.</p><p><b>(c)</b> For the block alone,</p><span class=\"fl-display\">\\Delta T=W_\\text{floor on block}=-96\\,\\mathrm{J}</span><p>with energy leaving the block's macroscopic motion through its boundary. For block plus floor, frictional contact is internal and, neglecting other transfers,</p><span class=\"fl-display\">\\Delta T+\\Delta E_\\mathrm{internal}=0</span><p>so <i>Δ E<sub>internal</sub>≈+96 J</i>.</p><p><b>(d)</b> Measure mass, initial/final speeds, stopping distance, block and track temperature, and ambient heat loss. Compute mechanical decrease and calorimetric increase using heat capacities; repeat trials and propagate speed, distance, and temperature uncertainty. Compare <i>96 J</i> with measured thermal gain plus estimated environmental loss. Limitations include tiny distributed temperature rise, heat escaping during measurement, sound, surface deformation, rotational/vibrational energy, and nonconstant friction.</p>",
  "review": "<p><b>Rubric (12 points)</b></p><ul><li>(a) 2: initial energy (1); signed change (1).</li><li>(b) 3: work equation (1); <i>8.0 N</i> (1); <i>-96 J</i> (1).</li><li>(c) 3: block-only balance (1); combined boundary (1); internal increase (1).</li><li>(d) 4: relevant measurements (1); calculation/comparison (1); uncertainty/repeats (1); two limitations (1).</li></ul><p><b>Acceptable alternatives:</b> A force sensor may directly measure frictional work; calorimetry may be qualitative if its precision limit is quantified.</p><p><b>Common errors:</b> Reporting <i>+96 J</i> friction work on the block; saying internal energy belongs only to the block; expecting temperature measurements to capture sound; no uncertainty criterion.</p>"
 },
 "FRQ-05": {
  "page": 22,
  "why": "<p><b>Model answer</b></p><p><b>(a)</b> Let <span class=\"fl-inline\">r</span> increase outward. The inward force and the inward displacement both carry negative radial signs, so gravity should do positive work.</p><span class=\"fl-display\">W_g=\\int_{3R}^R-\\frac{GMm}{r^2}\\,dr=GMm\\left(\\frac1R-\\frac1{3R}\\right)=\\frac{2GMm}{3R}</span><p><b>(b)</b> Starting from rest,</p><span class=\"fl-display\">\\frac12 mv_f^2=W_g</span><p>so</p><span class=\"fl-display\">v_f=\\sqrt{\\frac{4GM}{3R}}</span><p><b>(c)</b> For <i>r=R+h</i>,</p><span class=\"fl-display\">\\Delta U=GMm\\left(\\frac1R-\\frac1{R+h}\\right)</span><p>Using <i>(R+h)<sup>−1</sup>≈ R<sup>−1</sup>-hR<sup>−2</sup></i>,</p><span class=\"fl-display\">\\Delta U\\approx\\frac{GMm}{R^2}h=mgh</span><p>where <i>g=GM/R<sup>2</sup></i>.</p><p><b>(d)</b> Zero at infinity makes the attractive pair potential <i>U=-GMm/r&lt;0</i>; a bound configuration lies below the separated reference and needs positive energy for separation. Adding a constant would not alter motion. Treating <i>M</i> as fixed assumes <i>M≫ m</i> or an externally fixed source. For comparable masses both bodies move; use relative motion with reduced mass or the total two-body kinetic plus pair potential.</p>",
  "review": "<p><b>Rubric (12 points)</b></p><ul><li>(a) 2: correct integral/antiderivative (1); <i>2GMm/(3R)</i> (1).</li><li>(b) 3: work-energy equation (1); cancels mass (1); final expression (1).</li><li>(c) 3: exact difference (1); expansion (1); identifies <i>g</i> (1).</li><li>(d) 4: negative/reference meaning (1); separation work (1); fixed-source assumption (1); comparable-mass remedy (1).</li></ul><p><b>Acceptable alternatives:</b> A potential-energy difference may replace direct integration in part (a) if the sign is derived or justified.</p><p><b>Common errors:</b> Integrating <i>1/r<sup>2</sup></i> as <i>ln r</i>; reversing radii; writing <i>mgh</i> as globally exact; ignoring source recoil for comparable masses.</p>"
 },
 "FRQ-06": {
  "page": 23,
  "why": "<p><b>Model answer</b></p><p><b>(a)</b> On a circular arc centered on the source, <i>d</i><b><i>r</i></b> is tangential and gravity is radial. Therefore</p><span class=\"fl-display\">\\mathbf F_g\\cdot d\\mathbf r=0</span><p>and each arc has zero work.</p><p><b>(b)</b> The radial segment gives</p><span class=\"fl-display\">W_g=GMm\\left(\\frac1{2R}-\\frac1{4R}\\right)=\\frac{GMm}{4R}</span><p>Path 1 consists of that radial change. Path 2 adds two zero-work arcs, so it gives the same <i>GMm/(4R)</i>.</p><p><b>(c)</b> Approximate a smooth curve by many tiny radial and circular steps. Radial pieces reproduce endpoint changes; circular pieces do zero work. On a sufficiently small element the force is nearly constant, and replacing the two-step notch by its diagonal preserves <b><i>F</i></b><i>·Δ</i><b><i>r</i></b> because both have the same projection along force. The limit yields the smooth-path result.</p><p><b>(d)</b> Equivalent tests include path-independent endpoint work, zero closed-loop work, existence of a single-valued <i>U</i> with <b><i>F</i></b><i>=-∇ U</i>, and zero curl for a smooth field. Any three earn credit. The curl equivalence requires an appropriate simply connected region; the point-mass singularity at <i>r=0</i> must be excluded, and global topology can matter.</p>",
  "review": "<p><b>Rubric (12 points)</b></p><ul><li>(a) 2: perpendicular geometry (1); zero work for both arcs (1).</li><li>(b) 3: radial expression (1); value <i>GMm/(4R)</i> (1); same path totals (1).</li><li>(c) 3: notched approximation (1); local constant-force projection (1); limiting argument (1).</li><li>(d) 4: three valid tests (3); domain/singularity caveat (1).</li></ul><p><b>Acceptable alternatives:</b> Directly using <i>W=-Δ U</i> verifies the result but does not replace the requested geometric explanation.</p><p><b>Common errors:</b> Assigning work to circular arcs because distance is nonzero; treating path length as radial displacement; claiming all path work is zero; omitting domain conditions.</p>"
 },
 "FRQ-07": {
  "page": 24,
  "why": "<p><b>Model answer</b></p><p><b>(a)</b> Take the negative slope of the potential along each coordinate, holding the other coordinate fixed. The <span class=\"fl-inline\">y</span> term therefore drops out of the <span class=\"fl-inline\">x</span> derivative and conversely.</p><span class=\"fl-display\">F_x=-\\frac{\\partial U}{\\partial x}=-2\\alpha x,\\quad  F_y=-\\frac{\\partial U}{\\partial y}=-2\\beta y</span><p><b>(b)</b> At <i>(1.5,-0.50) m</i>,</p><span class=\"fl-display\">\\mathbf F=[-2(2.0)(1.5)]\\hat{\\mathbf i}+[-2(8.0)(-0.50)]\\hat{\\mathbf j}=(-6.0\\hat{\\mathbf i}+8.0\\hat{\\mathbf j})\\,\\mathrm{N}</span><p><b>(c)</b> Add the signed rates of work along the two axes. Since the potential has no explicit time dependence, a loss of kinetic energy corresponds to an equal gain in potential energy.</p><span class=\"fl-display\">\\mathcal P=\\mathbf F\\cdot \\mathbf v=(-6.0)(2.0)+(8.0)(1.0)=-4.0\\,\\mathrm{W}</span><p>For a conservative force,</p><span class=\"fl-display\">\\frac{dU}{dt}=\\nabla U\\cdot \\mathbf v=-\\mathbf F\\cdot \\mathbf v=+4.0\\,\\mathrm{W}</span><p><b>(d)</b> Equipotentials satisfy <i>α x<sup>2</sup>+β y<sup>2</sup>=C</i>, ellipses elongated in the <i>x</i> direction because <i>β&gt;α</i>. The gradient is normal to a constant-<i>U</i> curve, and force is antiparallel to it, so force is perpendicular to equipotentials. The origin is the unique minimum because <i>α,β&gt;0</i>; small displacements produce restoring components, so it is stable.</p>",
  "review": "<p><b>Rubric (12 points)</b></p><ul><li>(a) 2: each component (1 each).</li><li>(b) 3: substitutes point (1); both components/signs (1); vector/units (1).</li><li>(c) 3: dot product (1); <i>-4.0 W</i> (1); <i>dU/dt=+4.0 W</i> (1).</li><li>(d) 4: ellipse description (1); gradient normality (1); force direction (1); stable minimum (1).</li></ul><p><b>Acceptable alternatives:</b> A contour sketch with correct axes earns the equipotential description point.</p><p><b>Common errors:</b> Omitting the negative gradient; using <i>α x</i> rather than <i>2α x</i>; setting <i>dU/dt=P</i>; calling the minimum unstable.</p>"
 },
 "FRQ-08": {
  "page": 25,
  "why": "<p><b>Model answer</b></p><p><b>(a)</b> Spring work from <i>0</i> to <i>x</i> is</p><span class=\"fl-display\">W_s=\\int_0^x(-kx')\\,dx'=-\\frac12 kx^2</span><p>Because <i>W<sub>s</sub>=-Δ U<sub>s</sub></i> and <i>U<sub>s</sub>(0)=0</i>,</p><span class=\"fl-display\">U_s(x)=\\frac12 kx^2</span><p><b>(b)</b> The initial turning point has zero speed, so all the mechanical energy is elastic. The greatest speed occurs at the minimum of the spring potential.</p><span class=\"fl-display\">E=\\frac12 kA^2=\\frac12 (180)(0.240)^2\\,\\mathrm{J}=5.184\\,\\mathrm{J}</span><p>At equilibrium <i>U=0</i>, so</p><span class=\"fl-display\">v_\\mathrm{max}=\\sqrt{\\frac{2E}m}=\\sqrt{\\frac{10.368}{1.20}}\\,\\mathrm{m/s}\\approx2.94\\,\\mathrm{m/s}</span><p><b>(c)</b> At <i>x=0.100 m</i>,</p><span class=\"fl-display\">U=0.900\\,\\mathrm{J},\\quad  T=(5.184-0.900)\\,\\mathrm{J}=4.284\\,\\mathrm{J}</span><span class=\"fl-display\">v=\\sqrt{\\frac{2(4.284)}{1.20}}\\,\\mathrm{m/s}\\approx2.67\\,\\mathrm{m/s}</span><p><b>(d)</b> The potential <span class=\"fl-inline\">U=kx^2/2</span> opens upward. The kinetic energy <span class=\"fl-inline\">T=E-kx^2/2</span> opens downward over the accessible interval. The total <span class=\"fl-inline\">E</span> is horizontal in the frictionless model. At <span class=\"fl-inline\">x=\\pm A=\\pm0.240\\,\\mathrm m</span>, <span class=\"fl-inline\">T=0</span> and the block turns around.</p><p>Equal sharing occurs when <span class=\"fl-inline\">U=E/2</span>, so <span class=\"fl-inline\">|x|=A/\\sqrt2\\simeq0.170\\,\\mathrm m</span>.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-1-13-08.svg\" width=\"720\" height=\"492\" alt=\"Two parabolas cross twice. The spring potential opens upward and the kinetic energy opens downward. At either turning point only potential energy remains. The kinetic energy is greatest at the center.\"></button><figcaption>For a lossless spring, <span class=\"fl-inline\">T+U=5.184\\,\\mathrm J</span> everywhere between the turning points. At each crossing the two curves have equal height.</figcaption></figure><p>With a viscous force <span class=\"fl-inline\">-b\\dot x</span>, the instantaneous energy obeys</p><span class=\"fl-display\">\\frac{dE}{dt}=\\dot x(m\\ddot x+kx)=-b\\dot x^2.</span><p>The potential curve stays fixed. The total energy falls during the motion, and successive turning points move inward if the system continues to oscillate. At the same displacement on a later pass, the block has less kinetic energy. Horizontal lines at successively lower heights can approximate individual passes only for weak damping. The missing mechanical energy becomes internal energy of the system and its surroundings.</p>",
  "review": "<p><b>Rubric (12 points)</b></p><ul><li>(a) 2: integrates force (1); uses <i>W=-Δ U</i> (1).</li><li>(b) 3: total energy (1); equilibrium conversion (1); <i>2.94 m/s</i> (1).</li><li>(c) 3: potential/kinetic split (1); speed equation (1); <i>2.67 m/s</i> (1).</li><li>(d) 4: <i>U</i> shape (1); <i>T</i>/total shapes (1); turning points (1); damping evolution (1).</li></ul><p><b>Acceptable alternatives:</b> An accurately labeled sketch is preferable to prose for part (d).</p><p><b>Common errors:</b> Using <i>kx<sup>2</sup></i> without one-half; treating extension as path distance; adding rather than subtracting <i>U</i>; claiming damping destroys energy.</p>"
 },
 "FRQ-09": {
  "page": 27,
  "why": "<p><b>Model answer</b></p><p><b>(a)</b> Circular motion requires</p><span class=\"fl-display\">\\frac{mv_c^2}r=\\frac{GMm}{r^2}</span><p>so</p><span class=\"fl-display\">v_c=\\sqrt{\\frac{GM}r}</span><p><b>(b)</b> Circular motion requires <span class=\"fl-inline\">v_c^2/r=GM/r^2</span>. Marginal escape instead requires zero specific energy at infinity, so the initial kinetic energy per unit mass must be <span class=\"fl-inline\">GM/r</span>.</p><span class=\"fl-display\">v_c=\\sqrt{5.00\\times10^7}\\,\\mathrm{m/s}\\approx7.07\\times10^3\\,\\mathrm{m/s}</span><span class=\"fl-display\">v_\\mathrm{esc}=\\sqrt{2GM/r}=1.00\\times10^4\\,\\mathrm{m/s}</span><p>and <i>v<sub>esc</sub>/v<sub>c</sub>=√(2)=1.414</i>.</p><p><b>(c)</b> Circular specific energy is</p><span class=\"fl-display\">\\varepsilon_c=\\frac12 v_c^2-\\frac{GM}r=2.50\\times10^7-5.00\\times10^7=-2.50\\times10^7\\,\\mathrm{J/kg}</span><p>Minimum escape has <i>ε=0</i>, so an additional <i>+2.50×10<sup>7</sup> J/kg</i> is required.</p><p><b>(d)</b> Halve the time step repeatedly and check how oscillation and drift scale; compare with a higher-order or symplectic integrator; verify the force direction/magnitude and initial conditions; and test a known circular solution. Physical external work should correspond to a modeled external force or transfer and persist under numerical refinement. A <i>3%</i> drift that shrinks with step size is numerical. Bounded <i>0.2%</i> oscillation may be discretization error and must be compared with accuracy requirements.</p>",
  "review": "<p><b>Rubric (12 points)</b></p><ul><li>(a) 2: force balance (1); speed formula (1).</li><li>(b) 3: circular speed (1); escape speed (1); ratio (1).</li><li>(c) 3: specific-energy calculation (1); negative value (1); escape increment (1).</li><li>(d) 4: step convergence (1); alternative/force checks (1); physical-work criterion (1); interprets oscillation versus drift (1).</li></ul><p><b>Acceptable alternatives:</b> Speeds <i>7.1 km/s</i> and <i>10.0 km/s</i> are equivalent.</p><p><b>Common errors:</b> Equating gravity work to zero because orbit is circular when computing escape; using <i>E=U</i> for circular motion; calling drift physical without a modeled transfer; checking only one time step.</p>"
 },
 "FRQ-10": {
  "page": 28,
  "why": "<p><b>Model answer</b></p><p><b>(a)</b> Equilibrium requires zero force. Differentiate the potential with <span class=\"fl-inline\">x</span> expressed in meters and retain the root at the origin when factoring.</p><span class=\"fl-display\">\\frac{dU}{dx}=4x^3-8x=4x(x^2-2)=0</span><p>so equilibria are</p><span class=\"fl-display\">x=0,\\quad  x=\\pm\\sqrt2\\,\\mathrm{m}</span><p><b>(b)</b> At each stationary point inspect the sign of the quadratic term in the local expansion. Positive curvature makes a minimum and negative curvature makes a maximum.</p><span class=\"fl-display\">\\frac{d^2U}{dx^2}=12x^2-8</span><p>At <i>x=0</i>, curvature is <i>-8&lt;0</i>, a local maximum and unstable equilibrium. At <i>x=±√(2)</i>, curvature is <i>24-8=16&gt;0</i>, local minima and stable equilibria.</p><p><b>(c)</b> Zero-speed positions satisfy <i>U=E=0</i>:</p><span class=\"fl-display\">x^4-4x^2=x^2(x^2-4)=0</span><p>Thus <i>x=-2,0,+2 m</i>. The simple roots <i>x=±2 m</i> are ordinary turning points: the force is nonzero there and the particle reverses. The double root <i>x=0</i> is instead the unstable separatrix equilibrium. A trajectory in either well approaches it only asymptotically; it is not an ordinary finite-time reversal point.</p><p><b>(d)</b> Since <i>T=-U≥0</i>, the algebraically allowed set is <i>-2≤ x≤2</i>. At exactly <i>E=0</i>, the unstable point <i>x=0</i> separates the left and right well trajectories; a particle in one well approaches the barrier with zero speed rather than crossing under the ideal separatrix motion. Near either minimum and with energy slightly above <i>-4 J</i>, it oscillates stably in that well. Adding <i>C</i> shifts <i>U</i> and total <i>E</i> by <i>C</i>, leaving <i>E-U</i>, force, equilibria, and motion unchanged.</p>",
  "review": "<p><b>Rubric (12 points)</b></p><ul><li>(a) 2: derivative equation (1); all three equilibria (1).</li><li>(b) 3: curvature formula (1); classifies origin (1); classifies both minima (1).</li><li>(c) 3: zero-speed equation/factorization (1); identifies <i>±2</i> as ordinary turning points (1); identifies <i>0</i> as a separatrix equilibrium rather than an ordinary turn (1).</li><li>(d) 4: allowed region (1); separatrix/barrier behavior (1); near-minimum oscillation (1); reference shift (1).</li></ul><p><b>Acceptable alternatives:</b> A correctly annotated potential graph can carry much of parts (b)-(d).</p><p><b>Common errors:</b> Calling every root of <i>U=E</i> either an equilibrium or an ordinary turning point; missing <i>±√(2)</i>; assuming a particle crosses the barrier with nonzero speed at <i>E=0</i>; shifting <i>U</i> without shifting <i>E</i>.</p>"
 },
 "FRQ-11": {
  "page": 29,
  "why": "<p><b>Model answer</b></p><p><b>(a)</b> Count kinetic energy once per body and potential energy once per unordered pair. The restriction <span class=\"fl-inline\">i&lt;j</span> removes both self-interactions and the second ordering of each pair.</p><span class=\"fl-display\">T=\\sum_i\\frac12 m_iv_i^2,\\quad  U=-\\sum_{i&lt;j}\\frac{Gm_im_j}{r_{ij}}</span><p><b>(b)</b> Let <b><i>r</i></b><i><sub>ij</sub>=</i><b><i>r</i></b><i><sub>i</sub>−</i><b><i>r</i></b><i><sub>j</sub></i> and <i>r<sub>ij</sub>=|</i><b><i>r</i></b><i><sub>ij</sub>|</i>. Then</p><span class=\"fl-display\">\\frac{dr_{ij}}{dt}=\\frac{\\mathbf r_{ij}}{r_{ij}}\\cdot \\frac{d\\mathbf r_{ij}}{dt}=\\hat{\\mathbf r}_{ij}\\cdot (\\mathbf v_i-\\mathbf v_j)</span><p><b>(c)</b> For pair <i>ij</i>, force on <i>i</i> is</p><span class=\"fl-display\">\\mathbf F_{j\\to i}=-\\frac{Gm_i m_j}{r_{ij}^2}\\hat{\\mathbf r}_{ij}</span><p>Pair power on both particles is</p><span class=\"fl-display\">\\mathbf F_{j\\to i}\\cdot \\mathbf v_i+\\mathbf F_{i\\to j}\\cdot \\mathbf v_j=\\mathbf F_{j\\to i}\\cdot (\\mathbf v_i-\\mathbf v_j)=-\\frac{Gm_im_j}{r_{ij}^2}\\frac{dr_{ij}}{dt}</span><p>But</p><span class=\"fl-display\">\\frac d{dt}\\left(-\\frac{Gm_im_j}{r_{ij}}\\right)=+\\frac{Gm_im_j}{r_{ij}^2}\\frac{dr_{ij}}{dt}</span><p>Thus <i>dT/dt=-dU/dt</i>, so <i>d(T+U)/dt=0</i>.</p><p><b>(d)</b> Force equations are ordered by receiver: pair <i>ij</i> contributes once to particle <i>i</i>'s power and once to particle <i>j</i>'s. Interaction energy is one configuration property per unordered pair. In relativistic or field descriptions, energy can reside and propagate in the field; a particle pair sum alone may be incomplete, and radiation flux must be included.</p>",
  "review": "<p><b>Rubric (12 points)</b></p><ul><li>(a) 2: kinetic sum (1); one-count pair potential (1).</li><li>(b) 3: vector difference (1); differentiates (1); projected relative velocity (1).</li><li>(c) 3: pair power (1); potential derivative (1); conservation conclusion (1).</li><li>(d) 4: directed force terms (1); unordered energy meaning (1); field energy (1); propagation/radiation qualification (1).</li></ul><p><b>Acceptable alternatives:</b> A double-sum proof earns full credit if the factor <i>1/2</i> and pair matching are explicit.</p><p><b>Common errors:</b> Including <i>i=j</i>; omitting relative velocity; assigning two potential terms per pair; claiming Newtonian pair energy is the complete relativistic inventory.</p>"
 },
 "FRQ-12": {
  "page": 30,
  "why": "<p><b>(a)</b> The pairs are <span class=\"fl-inline\">(1,2)</span>, <span class=\"fl-inline\">(1,3)</span> and <span class=\"fl-inline\">(2,3)</span>. Reversing the order of the labels gives the same interaction.</p><p><b>(b) Check the geometry first.</b> Traveling from mass 2 to mass 3 via mass 1 covers <span class=\"fl-inline\">2.0+3.0=5.0\\,\\mathrm m</span>. A straight line between them cannot be longer than that path. The first reported <span class=\"fl-inline\">6.0\\,\\mathrm m</span> separation is impossible, so no configuration has all three reported separations.</p><p>The formal calculation still has a definite value. Insert the three reported distances in <span class=\"fl-inline\">U=-G\\sum_{i&lt;j}m_im_j/r_{ij}</span> and count each pair once.</p><span class=\"fl-display\">U_\\mathrm{formal}=-G\\left[\\frac{(2)(4)}{2}+\\frac{(2)(6)}{3}+\\frac{(4)(6)}{6}\\right]\\,\\mathrm{kg^2/m}</span><p>Every bracketed term is <i>4.0</i>, so</p><span class=\"fl-display\">U_\\mathrm{formal}=-12G\\,\\mathrm{kg^2/m}\\approx-8.01\\times10^{-10}\\,\\mathrm{J}</span><p><b>(c)</b> Keep the masses and the first two distances fixed. Use <span class=\"fl-inline\">r_{23}=4.0\\,\\mathrm m</span>, which lies between the difference and the sum of the other two lengths. Only the last pair changes.</p><span class=\"fl-display\">U=-G(4+4+6)\\,\\mathrm{kg^2/m}\\approx-9.34\\times10^{-10}\\,\\mathrm J</span><p>Bring mass 1 in from infinity. There is no pair yet. Placing mass 2 adds the interaction of 1 with 2. When mass 3 arrives, it interacts with both existing masses. In units of <span class=\"fl-inline\">G\\,\\mathrm{kg^2/m}</span>, these two stages contribute <span class=\"fl-inline\">-4</span> and <span class=\"fl-inline\">-(4+6)</span>, respectively. A different order counts the same three pairs once each.</p><p><b>(d)</b> With the potential energy set to zero at infinite separation, the potential energy change is the value for the second triangle. The particles start and end at rest, so gravity does positive work and the apparatus must remove <span class=\"fl-inline\">9.34\\times10^{-10}\\,\\mathrm J</span>.</p><span class=\"fl-display\">W_{\\rm ext}=\\Delta K+\\Delta U</span><span class=\"fl-display\">=\\left(0-9.34\\times10^{-10}\\right)\\,\\mathrm J.</span><p>The negative sign indicates energy transferred out of the masses and their gravitational interaction. Quasistatic assembly keeps the kinetic energy negligible along the way. If they fell freely, the decrease in potential energy would instead create motion.</p>",
  "review": "<p><b>Rubric (12 points)</b></p><ul><li>(a) 2 points. Identify all three distinct pairs. Give one point for two valid pairs.</li><li>(b) 3 points. Give one point each for testing the triangle inequality, writing the pair sum and evaluating the negative formal value with its units.</li><li>(c) 3 points. Give one point for verifying the revised triangle, one for counting the first interaction and both interactions of the last mass, and one for matching the revised total to the direct sum.</li><li>(d) 4 points. Give one point each for the zero of potential energy and the endpoint kinetic energies, the signed work with units, the direction of energy transfer and the distinction between slow assembly and free fall.</li></ul><p><b>Alternative approach.</b> Bring in masses 2 and 3 first for the second triangle. Their interaction contributes <span class=\"fl-inline\">-6G\\,\\mathrm{kg^2/m}</span>. Adding mass 1 contributes <span class=\"fl-inline\">-8G\\,\\mathrm{kg^2/m}</span>, giving the same total.</p><p><b>Geometry check.</b> With two sides fixed at <span class=\"fl-inline\">2.0\\,\\mathrm m</span> and <span class=\"fl-inline\">3.0\\,\\mathrm m</span>, a nondegenerate third side must be longer than <span class=\"fl-inline\">1.0\\,\\mathrm m</span> and shorter than <span class=\"fl-inline\">5.0\\,\\mathrm m</span>. A negative value of the formal sum alone cannot verify the configuration.</p>"
 },
 "FRQ-13": {
  "page": 31,
  "why": "<p><b>Model answer</b></p><p><b>(a)</b> Subtract the initial signed potential energy from the final one. The cloud has become more tightly bound, so the potential-energy change should be negative.</p><span class=\"fl-display\">\\Delta U=[(-4.5)-(-1.0)]\\times10^{31}\\,\\mathrm{J}=-3.5\\times10^{31}\\,\\mathrm{J}</span><p><b>(b)</b> Let positive <i>E<sub>rad</sub>,out=0.8×10<sup>31</sup> J</i>. Conservation gives</p><span class=\"fl-display\">\\Delta T+\\Delta U+\\Delta E_\\mathrm{int}+E_{\\mathrm{rad,out}}=0</span><p>Thus</p><span class=\"fl-display\">\\Delta E_\\mathrm{int}=-[1.2-3.5+0.8]\\times10^{31}\\,\\mathrm{J}=1.5\\times10^{31}\\,\\mathrm{J}</span><p><b>(c)</b> The released gravitational amount is <i>3.5×10<sup>31</sup> J</i>. It is partitioned as</p><span class=\"fl-display\">3.5=1.2+1.5+0.8</span><p>in units of <i>10<sup>31</sup> J</i>: bulk kinetic, internal, and outgoing radiation. The equality verifies the complete balance.</p><p><b>(d)</b> Matter alone loses the outgoing <i>0.8×10<sup>31</sup> J</i>, so its subsystem energy changes through boundary flux. Matter plus radiation remains closed only if the boundary continues to enclose the photons. A complete isolated system including all radiation conserves energy. Omitted processes can include rotation, magnetic fields, chemical/nuclear reactions, neutrinos, mass outflow, turbulence, or relativistic corrections.</p>",
  "review": "<p><b>Rubric (12 points)</b></p><ul><li>(a) 2: subtraction (1); signed value (1).</li><li>(b) 3: full equation (1); handles outward sign (1); <i>+1.5×10<sup>31</sup> J</i> (1).</li><li>(c) 3: released amount (1); three-way partition (1); numerical verification (1).</li><li>(d) 4: matter boundary (1); radiation-containing boundary (1); complete conservation (1); two omitted processes (1).</li></ul><p><b>Acceptable alternatives:</b> Treating outgoing radiation as a negative change inside the system is equivalent if signs are consistent.</p><p><b>Common errors:</b> Setting <i>Δ U=-5.5×10<sup>31</sup> J</i>; omitting radiation; obtaining negative heating; saying matter-only energy must remain constant.</p>"
 },
 "FRQ-14": {
  "page": 32,
  "why": "<p><b>Model answer</b></p><p><b>(a)</b> A ring of area <i>2piρ dρ</i> has</p><span class=\"fl-display\">dm=2\\pi\\rho\\sigma_m\\,d\\rho</span><p><b>(b)</b> At perpendicular distance <i>a</i>, <i>r<sup>2</sup>=ρ<sup>2</sup>+a<sup>2</sup></i>. The perpendicular contribution toward the sheet is</p><span class=\"fl-display\">dg_\\perp=-G\\frac{dm}{r^2}\\frac ar=-2\\pi G\\sigma_m a\\frac{\\rho\\,d\\rho}{(\\rho^2+a^2)^{3/2}}</span><p>Using <i>ρ dρ=r dr</i>,</p><span class=\"fl-display\">g_\\perp=-2\\pi G\\sigma_m a\\int_a^\\infty\\frac{dr}{r^2}=-2\\pi G\\sigma_m</span><p>Magnitude is <i>2π Gσ<sub>m</sub></i>.</p><p><b>(c)</b> In a fixed cone, intercepted sheet mass grows as distance squared while element strength falls as inverse distance squared. On the <i>x&gt;0</i> side, <b><i>g</i></b><i>=-2π Gσ<sub>m</sub></i><span class=\"fl-inline\">\\hat{\\mathbf{x}}</span>, so</p><span class=\"fl-display\">\\Phi(x_2)-\\Phi(x_1)=2\\pi G\\sigma_m(x_2-x_1)</span><p><b>(d)</b> One ideal charge sheet gives <i>E=|σ<sub>q</sub>|/(2ε<sub>0</sub>)</i>. Two opposite sheets give <i>E=|σ<sub>q</sub>|/ε<sub>0</sub></i> between them and zero outside. Real plates are finite, have edge fields, nonuniform density, thickness, and environmental sources; distances comparable with lateral size invalidate the infinite approximation.</p>",
  "review": "<p><b>Rubric (12 points)</b></p><ul><li>(a) 2: ring area (1); mass expression (1).</li><li>(b) 3: projected element (1); substitution/integral (1); result/direction (1).</li><li>(c) 3: cone explanation (1); field-potential relation (1); difference formula (1).</li><li>(d) 4: single sheet (1); two-sheet inside/outside (1); two limitations (1 each).</li></ul><p><b>Acceptable alternatives:</b> Gauss's law may verify the field, but the ring derivation is required for full part (b) credit.</p><p><b>Common errors:</b> Using total ring force without projection; obtaining <i>4π Gσ<sub>m</sub></i>; setting potential zero at infinity; forgetting cancellation outside opposite charge sheets.</p>"
 },
 "FRQ-15": {
  "page": 33,
  "why": "<p><b>Model answer</b></p><p><b>(a)</b> A spherical zone has area <i>dA=2π a dx</i>, so</p><span class=\"fl-display\">dm=\\sigma_m dA=2\\pi a\\sigma_m\\,dx</span><p><b>(b)</b> From</p><span class=\"fl-display\">s^2=a^2+R^2-2Rx</span><p>differentiation gives <i>2s ds=-2R dx</i>, hence</p><span class=\"fl-display\">\\frac{dx}s=-\\frac{ds}R</span><p><b>(c)</b> Sum the potentials of the rings. The substitution from axial coordinate <span class=\"fl-inline\">x</span> to distance <span class=\"fl-inline\">s</span> cancels the factor <span class=\"fl-inline\">1/s</span> and reverses the order of the distance limits.</p><span class=\"fl-display\">d\\Phi=-\\frac{G\\,dm}s=-2\\pi Ga\\sigma_m\\frac{dx}s=\\frac{2\\pi Ga\\sigma_m}R\\,ds</span><p>As <i>x</i> goes from <i>-a</i> to <i>+a</i>, <i>s</i> goes from <i>R+a</i> to <i>R-a</i>:</p><span class=\"fl-display\">\\Phi=\\frac{2\\pi Ga\\sigma_m}R\\int_{R+a}^{R-a}ds=-\\frac{4\\pi Ga^2\\sigma_m}R=-\\frac{GM}R</span><p><b>(d)</b> Spherical symmetry leaves only a radial derivative. Its negative gives the field, which should point inward for a positive shell mass.</p><span class=\"fl-display\">\\mathbf g=-\\nabla\\Phi=-\\frac{GM}{R^2}\\hat{\\mathbf r}</span><p>For <i>R≫ a</i>, this correctly looks like a localized point mass and approaches zero. Potential contributions are scalars, so equal-distance zones can be added without resolving directions. Direct field integration would require retaining and canceling vector components.</p>",
  "review": "<p><b>Rubric (12 points)</b></p><ul><li>(a) 2: zone-area rule (1); mass formula (1).</li><li>(b) 3: differentiates geometry (1); correct sign (1); transformed ratio (1).</li><li>(c) 3: potential element (1); endpoints/integration (1); <i>-GM/R</i> (1).</li><li>(d) 4: field derivative (1); direction (1); far limit (1); scalar-versus-vector explanation (1).</li></ul><p><b>Acceptable alternatives:</b> Reversing the axial coordinate reverses intermediate limits and signs but must give the same final potential.</p><p><b>Common errors:</b> Using zone circumference rather than area; omitting the <i>1/s</i> potential factor; integrating exterior <i>R</i> as if it varied over the shell; obtaining positive potential.</p>"
 },
 "FRQ-16": {
  "page": 34,
  "why": "<p><b>Model answer</b></p><p><b>(a)</b> Everywhere inside a uniform thin shell,</p><span class=\"fl-display\">\\Phi_\\mathrm{in}=-\\frac{GM}a,\\quad  \\mathbf g_\\mathrm{in}=\\mathbf0</span><p><b>(b)</b> A zero interior field means the potential is constant throughout the cavity. Match it to the exterior value <span class=\"fl-inline\">-GM/a</span> at the surface.</p><span class=\"fl-display\">\\Phi_\\mathrm{in}=-\\frac{(6.674\\times10^{-11})(2.0\\times10^{12})}{500}\\,\\mathrm{J/kg}\\approx-0.267\\,\\mathrm{J/kg}</span><p><b>(c)</b> Just inside, <i>Φ(a<sup>−</sup>)=-GM/a</i>. Just outside, the exterior formula gives <i>Φ(a<sup>+</sup>)=-GM/a</i>, so potential is continuous. Field is zero just inside, while just outside its magnitude is</p><span class=\"fl-display\">g(a^+)=\\frac{GM}{a^2}=\\frac{133.48}{(500)^2}\\,\\mathrm{m/s^2}\\approx5.34\\times10^{-4}\\,\\mathrm{m/s^2}</span><p>inward. The ideal surface density produces a derivative jump.</p><p><b>(d)</b> A nearby shell element pulls more strongly, but a corresponding far-side solid angle contains more shell area; uniform spherical symmetry yields exact cancellation. Zero field means zero potential gradient, not zero value. If surface density is nonuniform, symmetry and cancellation fail; the interior potential varies and the field is generally nonzero.</p>",
  "review": "<p><b>Rubric (12 points)</b></p><ul><li>(a) 2: interior potential (1); zero field (1).</li><li>(b) 3: substitution (1); magnitude (1); negative units/value (1).</li><li>(c) 3: potential continuity (1); inside field (1); outside field value/direction (1).</li><li>(d) 4: near/far cancellation (1); gradient distinction (1); nonuniform consequence for potential (1); nonzero field consequence (1).</li></ul><p><b>Acceptable alternatives:</b> <i>g=0.534 mm/s<sup>2</sup></i> is equivalent to the exterior field value.</p><p><b>Common errors:</b> Setting interior potential to zero; using <i>-GM/r</i> inside; demanding field continuity across a zero-thickness massive surface; assuming any shell shape cancels.</p>"
 },
 "FRQ-17": {
  "page": 35,
  "why": "<p><b>Model answer</b></p><p><b>(a)</b> Constant density is <i>ρ=3M/(4π R<sup>3</sup>)</i>. Thus</p><span class=\"fl-display\">M({&lt;}r)=\\rho\\frac{4\\pi r^3}3=M\\frac{r^3}{R^3}</span><p><b>(b)</b> Exterior shells give zero field, so</p><span class=\"fl-display\">\\mathbf g_\\mathrm{in}(r)=-\\frac{GM(&lt;r)}{r^2}\\hat{\\mathbf r}=-\\frac{GM}{R^3}r\\hat{\\mathbf r}</span><p>At <i>r=R</i>, this is <i>-GM/R<sup>2</sup></i> <span class=\"fl-inline\">\\hat{\\mathbf{r}}</span>, matching the exterior field.</p><p><b>(c)</b> Since <i>g<sub>r</sub>=-dΦ/dr=-GMr/R<sup>3</sup></i>,</p><span class=\"fl-display\">\\frac{d\\Phi}{dr}=\\frac{GM}{R^3}r</span><p>Using <i>Φ(R)=-GM/R</i>,</p><span class=\"fl-display\">\\Phi(r)=-\\frac{GM}R+\\frac{GM}{2R^3}(r^2-R^2)=-\\frac{GM}{2R}\\left(3-\\frac{r^2}{R^2}\\right)</span><p><b>(d)</b> At <i>r=0</i>: <i>g=0</i>, <i>Φ=-3GM/(2R)</i>. At <i>R/2</i>: <i>g=GM/(2R<sup>2</sup>)</i>, <i>Φ=-11GM/(8R)</i>. At <i>R</i>: <i>g=GM/R<sup>2</sup></i>, <i>Φ=-GM/R</i>. Field magnitude rises linearly inside and falls as <i>1/r<sup>2</sup></i> outside. Potential is quadratic inside with zero center slope and becomes <i>-GM/r</i> outside; both are continuous at the surface.</p>",
  "review": "<p><b>Rubric (12 points)</b></p><ul><li>(a) 2: density relation (1); enclosed mass (1).</li><li>(b) 3: shell argument (1); interior formula (1); surface match (1).</li><li>(c) 3: field-gradient relation (1); integration/matching constant (1); final potential (1).</li><li>(d) 4: center values (1); halfway values (1); surface values (1); graph descriptions (1).</li></ul><p><b>Acceptable alternatives:</b> Signed radial field or magnitude-plus-direction notation are equally valid.</p><p><b>Common errors:</b> Using total <i>M</i> at every interior radius; predicting <i>g∝1/r<sup>2</sup></i> inside; setting center potential to zero; failing to match the integration constant at the surface.</p>"
 },
 "FRQ-18": {
  "page": 36,
  "why": "<p><b>Model answer</b></p><p><b>(a)</b> Along a diameter coordinate <i>x</i>,</p><span class=\"fl-display\">a_x=-\\frac{GM}{R^3}x</span><p>The perpendicular components vanish because the tunnel passes through the center.</p><p><b>(b)</b> Comparing <i>a<sub>x</sub>=-ω<sup>2</sup>x</i> gives</p><span class=\"fl-display\">\\omega=\\sqrt{\\frac{GM}{R^3}}=\\sqrt{\\frac{g_s}R},\\quad  \\tau=2\\pi\\sqrt{\\frac R{g_s}}</span><p><b>(c)</b> Match the linear restoring acceleration to <span class=\"fl-inline\">-\\omega^2x</span>, giving <span class=\"fl-inline\">\\omega^2=g/R</span>. Release from rest at the surface corresponds to an extremum of this harmonic motion.</p><span class=\"fl-display\">\\tau=2\\pi\\sqrt{\\frac{6.37\\times10^6}{9.81}}\\,\\mathrm{s}\\approx5.06\\times10^3\\,\\mathrm{s}\\approx84.4\\,\\mathrm{min}</span><p>Surface to center is one-quarter period:</p><span class=\"fl-display\">\\tau/4\\approx21.1\\,\\mathrm{min}</span><p><b>(d)</b> Surface potential is <i>-GM/R</i>; center potential is <i>-3GM/(2R)</i>. The drop per unit mass is <span class=\"fl-inline\">GM/(2R)=g_s R/2</span>, so</p><span class=\"fl-display\">\\frac12 v_\\mathrm{max}^2=\\frac12 g_sR,\\quad  v_\\mathrm{max}=\\sqrt{g_sR}\\approx7.91\\times10^3\\,\\mathrm{m/s}</span><p>Real Earth has nonuniform density, rotation, atmosphere and drag, extreme pressure/temperature, no unsupported vacuum tunnel, and geological deformation. Any three explained limitations suffice.</p>",
  "review": "<p><b>Rubric (12 points)</b></p><ul><li>(a) 2: linear acceleration (1); inward sign/diameter interpretation (1).</li><li>(b) 3: identifies SHM (1); <i>ω</i> (1); period (1).</li><li>(c) 3: substitution (1); <i>84.4 min</i> (1); <i>21.1 min</i> (1).</li><li>(d) 4: potential drop (1); speed derivation (1); <i>7.91 km/s</i> (1); three limitations (1).</li></ul><p><b>Acceptable alternatives:</b> Maximum speed also follows from <i>v<sub>max</sub>=ω R</i>.</p><p><b>Common errors:</b> Using constant surface <i>g</i> throughout; taking surface-to-center time as half-period; using shell interior zero field for a solid sphere; overlooking Earth's density profile.</p>"
 },
 "FRQ-19": {
  "page": 37,
  "why": "<p><b>Model answer</b></p><p><b>(a)</b> Multiply the enclosed volume by the density. A thin added layer has volume equal to its surface area times its thickness to first order.</p><span class=\"fl-display\">M(r)=\\frac{4\\pi\\rho r^3}3,\\quad  dM=4\\pi\\rho r^2\\,dr</span><p><b>(b)</b> Adding a shell at radius <i>r</i> to the already assembled interior mass gives</p><span class=\"fl-display\">dU=-\\frac{GM(r)\\,dM}r</span><p>This counts interactions of the new shell with previous material once.</p><p><b>(c)</b> Each incoming layer interacts with the mass already assembled. Counting the work of addition in this order counts each pair only once. Substitute the two mass expressions before integrating.</p><span class=\"fl-display\">dU=-\\frac Gr\\left(\\frac{4\\pi\\rho r^3}3\\right)(4\\pi\\rho r^2\\,dr)=-\\frac{16\\pi^2 G\\rho^2}3r^4\\,dr</span><p>Therefore</p><span class=\"fl-display\">U=-\\frac{16\\pi^2G\\rho^2}3\\int_0^R r^4\\,dr=-\\frac{16\\pi^2 G\\rho^2 R^5}{15}</span><p>With <i>ρ=3M/(4π R<sup>3</sup>)</i>,</p><span class=\"fl-display\">U=-\\frac{3GM^2}{5R}</span><p><b>(d)</b> The negative sign means attractive assembly releases energy relative to dispersed matter at infinity. Multiplying <i>M</i> by one potential value ignores spatial variation and generally double-counts pair interactions; the shell assembly avoids both errors. Real objects are nonuniform, may rotate, have pressure and thermal/nuclear energy, deform, radiate, and may require relativistic gravity when compact. Any two explained limitations suffice.</p>",
  "review": "<p><b>Rubric (12 points)</b></p><ul><li>(a) 2: enclosed mass (1); shell mass differential (1).</li><li>(b) 3: correct interaction (1); denominator <i>r</i> (1); one-count interpretation (1).</li><li>(c) 3: substitution/integrand (1); integral (1); simplified result (1).</li><li>(d) 4: sign/assembly meaning (1); spatial-potential issue (1); double-counting issue (1); two limitations (1).</li></ul><p><b>Acceptable alternatives:</b> Integration using <i>M(r)=M(r/R)<sup>3</sup></i> directly is fully acceptable.</p><p><b>Common errors:</b> Using final <i>M</i> inside every shell step; adding shell self-energy separately; obtaining a positive sign; confusing self-binding with test-mass potential <i>mΦ</i>.</p>"
 },
 "FRQ-20": {
  "page": 38,
  "why": "<p><b>Model answer</b></p><p><b>(a)</b> Any two: <i>mgh</i> is a near-surface approximation, not universal; kinetic energy may be only one of many stores; not every force is conservative; zero field means constant rather than zero potential; exact point-mass replacement requires spherical symmetry and an exterior point.</p><p><b>(b)</b> Declare system and states; inventory kinetic, appropriate potential, internal, chemical, radiation, and other stores; identify external work/heat/matter transfer; test whether each force is conservative before defining <i>U</i>; choose and state a reference; use the geometry-appropriate potential; invoke sheet or shell theorems only after checking symmetry; then solve and check units, signs, allowed energy, and limits.</p><p><b>(c)</b> A sliding block loses kinetic mechanical energy while block-floor internal energy rises. An ideal spring oscillator exchanges <span class=\"fl-inline\">\\tfrac12mv^2</span> and <span class=\"fl-inline\">\\tfrac12kx^2</span>. An ideal fixed-source orbit conserves <span class=\"fl-inline\">\\tfrac12mv^2-GMm/r</span>. Inside a uniform thin shell, field is zero and potential is constant <i>-GM/a</i>; a resting test mass does not accelerate, though its reference potential is negative.</p><p><b>(d)</b> One example: release a cart from different spring compressions on a level track. Measure <i>m,k,x(t),v(t)</i> with calibrated photogates/video. Plot <i>T(t)</i>, <i>U<sub>s</sub>(t)</i>, and <i>T+U<sub>s</sub></i> with propagated uncertainties. Compare constant-energy and damped-energy models across repeated trials and time-step choices. Limitations include friction, spring mass/nonlinearity, velocity extraction, track tilt, air drag, sensor calibration, and energy in sound. A residual larger than uncertainty and correlated with path/time supports the richer model.</p>",
  "review": "<p><b>Rubric (12 points)</b></p><ul><li>(a) 2: two specific corrections (1 each).</li><li>(b) 3: boundary/stores/transfers (1); conservative/reference decision (1); symmetry/checks (1).</li><li>(c) 3: block (1); spring/orbit (1); shell (1).</li><li>(d) 4: measurements (1); energy graph/calculation (1); uncertainty/model comparison (1); two limitations (1).</li></ul><p><b>Acceptable alternatives:</b> A pendulum, rolling cart, falling object, or calorimetry experiment is acceptable if all requested design elements are explicit.</p><p><b>Common errors:</b> Merely restating \"energy is conserved\"; using <i>mgh</i> for orbit; calling friction potential energy; setting shell potential to zero because field vanishes; omitting uncertainty.</p>"
 }
});
