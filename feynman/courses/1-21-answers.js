Feynman.add('1-21', 'answers', {
 "MCQ-01": {
  "answer": "B",
  "page": 3,
  "why": "<p>A falling particle near Earth, with height measured upward, obeys <span class=\"fl-inline\">y''(t)=-g</span>. The equation constrains the curvature of an entire trajectory. Integrating twice gives</p><span class=\"fl-display\">y(t)=y_0+v_0t-\\tfrac12 gt^2.</span><p>Every choice of the constants <span class=\"fl-inline\">y_0</span> and <span class=\"fl-inline\">v_0</span> gives a function satisfying the equation. Initial height and velocity select one trajectory.</p>",
  "other": {
   "A": "<p>An algebraic equation can have only numbers and unknown constants, but a differential equation is specifically about a function and its rates of change.</p>",
   "C": "<p>\"Linear\" refers to the way the unknown function enters the operator. Curved sine and exponential graphs can solve linear differential equations.</p>",
   "D": "<p>Differential equations commonly describe families of motions. Initial or boundary data are what select the member appropriate to a physical preparation.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 3,
  "why": "<p>Test how the unknown enters the equation, then look for an independent driving term. For <span class=\"fl-inline\">L[x]=x''+4x</span>, differentiation and multiplication by four both distribute over a linear combination.</p><span class=\"fl-display\">L[au+bv]=aL[u]+bL[v].</span><p>This establishes linearity for constant <span class=\"fl-inline\">a,b</span>. The equation <span class=\"fl-inline\">L[x]=0</span> is also homogeneous. The highest derivative makes it second order, a separate classification.</p>",
  "other": {
   "A": "<p>Substituting <span class=\"fl-inline\">u+v</span> in the square produces the extra term <span class=\"fl-inline\">2uv</span>. This breaks linearity even though there is no external drive.</p>",
   "B": "<p>This equation is linear, but the nonzero cosine on the right makes it nonhomogeneous or driven.</p>",
   "C": "<p>Multiplying <i>x</i> by its own second derivative is nonlinear in the unknown function.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 4,
  "why": "<p>Put <span class=\"fl-inline\">y=5x_1-2x_2</span>. Differentiate twice, collect the terms belonging to each solution, and use the equation they satisfy.</p><span class=\"fl-display\">y''+9y=5(x_1''+9x_1)-2(x_2''+9x_2)</span><span class=\"fl-display\">=5(0)-2(0)=0.</span><p>For a counterexample to the sum of squares, take <span class=\"fl-inline\">x_1=\\cos3t</span> and <span class=\"fl-inline\">x_2=\\sin3t</span>. Their squares add to <span class=\"fl-inline\">1</span>, which gives a residual of <span class=\"fl-inline\">9</span>.</p>",
  "other": {
   "B": "<p>Choosing <span class=\"fl-inline\">\\sin3t</span> and <span class=\"fl-inline\">\\cos3t</span> gives the product <span class=\"fl-inline\">\\tfrac12\\sin6t</span>. Its angular frequency is twice the required value.</p>",
   "C": "<p>Squaring solutions is a nonlinear operation and generally creates constant and double-frequency terms.</p>",
   "D": "<p>A nonzero constant has second derivative zero but contributes <i>9(3)</i>, so it does not satisfy the homogeneous equation.</p>"
  }
 },
 "MCQ-04": {
  "answer": "C",
  "page": 4,
  "why": "<p>Apply the same linear operator to the two pieces. Only the particular response produces the drive.</p><span class=\"fl-display\">L[x_p+x_h]=L[x_p]+L[x_h]=F(t)+0.</span><p>For example, <span class=\"fl-inline\">x''+x=2</span> has the particular solution <span class=\"fl-inline\">2</span>. Adding <span class=\"fl-inline\">A\\cos t+B\\sin t</span> lets us fit the initial position and velocity while retaining the right-hand side <span class=\"fl-inline\">2</span>.</p>",
  "other": {
   "A": "<p>The particular part still produces <i>F(t)</i>, so adding a homogeneous motion cannot make the forcing disappear.</p>",
   "B": "<p>Only one summand produces the forcing; the homogeneous summand contributes zero rather than another copy of <i>F(t)</i>.</p>",
   "D": "<p>A definite result follows precisely because the same linear operator acts on both functions.</p>"
  }
 },
 "MCQ-05": {
  "answer": "C",
  "page": 4,
  "why": "<p>Write the unforced oscillator solution with two independent constants and differentiate it. At the initial instant the sine vanishes and the cosine is one.</p><span class=\"fl-display\">x(t)=A\\cos\\omega_0t+B\\sin\\omega_0t,</span><span class=\"fl-display\">x(0)=A,\\qquad v(0)=\\omega_0 B.</span><p>Knowing the position fixes only <span class=\"fl-inline\">A</span>. Two trajectories with the same <span class=\"fl-inline\">A</span> and opposite nonzero <span class=\"fl-inline\">B</span> cross that position in opposite directions.</p>",
  "other": {
   "A": "<p>Derivatives do not each represent a new force. The second derivative here is acceleration, while forces enter through the modeled equation.</p>",
   "B": "<p>One reference instant is sufficient; two different state values can be specified at that same instant.</p>",
   "D": "<p>Initial data select a solution within a model; they do not remove nonlinearities or make an approximation exact.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 5,
  "why": "<p>Each differentiation of a sinusoid brings down one factor of its angular frequency. Differentiating the proposed cosine twice gives</p><span class=\"fl-display\">x=3\\cos4t,\\qquad x'=-12\\sin4t,</span><span class=\"fl-display\">x''=-48\\cos4t=-16x.</span><p>The residual <span class=\"fl-inline\">x''+16x</span> vanishes at every time. The coefficient <span class=\"fl-inline\">16</span> is the square of the angular frequency.</p>",
  "other": {
   "B": "<p>The second derivative would be <span class=\"fl-inline\">-16^2 x=-256x</span>, leaving the nonzero residual <span class=\"fl-inline\">-240x</span>.</p>",
   "C": "<p>The real exponential has <span class=\"fl-inline\">x''=+16x</span>. An oscillation needs the opposite sign here.</p>",
   "D": "<p>A quadratic has constant second derivative, and <i>16x</i> remains time dependent.</p>"
  }
 },
 "MCQ-07": {
  "answer": "D",
  "page": 5,
  "why": "<p>Double a trial function <span class=\"fl-inline\">x(t)</span>. Both the acceleration and the linear spring term double, while the cubic term increases eightfold. With <span class=\"fl-inline\">L[x]=x''+\\omega_0^2x+\\alpha x^3</span>,</p><span class=\"fl-display\">L[2x]-2L[x]=6\\alpha x^3.</span><p>For nonzero <span class=\"fl-inline\">\\alpha</span> this generally prevents superposition. A linear approximation is still useful when <span class=\"fl-inline\">|\\alpha|x^2\\ll\\omega_0^2</span>.</p>",
  "other": {
   "A": "<p>A linear differential equation may be of first, second, or higher order; derivative order does not itself determine linearity.</p>",
   "B": "<p>Constant coefficients are fully compatible with linearity and often make solution methods simpler.</p>",
   "C": "<p>A zero right-hand side indicates the absence of an external drive here. Linearity still depends on how the unknown function enters the left-hand side.</p>"
  }
 },
 "MCQ-08": {
  "answer": "B",
  "page": 5,
  "why": "<p>A cosine at the driving frequency returns to the same shape after two derivatives. Try <span class=\"fl-inline\">x_p=C\\cos2t</span> and substitute it into the left side.</p><span class=\"fl-display\">\\ddot x_p+9x_p=(9-4)C\\cos2t.</span><p>Matching the applied term requires <span class=\"fl-inline\">5C=20</span>, so <span class=\"fl-inline\">C=4</span>. A cosine at frequency <span class=\"fl-inline\">3</span> would be annihilated by the operator and could add only free motion.</p>",
  "other": {
   "A": "<p>A quadratic trial does not match the sinusoidal forcing and would generate an unwanted polynomial contribution through <i>9x</i>.</p>",
   "C": "<p><i>cos3t</i> solves the homogeneous equation, so applying the operator gives zero rather than the required drive.</p>",
   "D": "<p>A constant produces a constant left side and cannot equal <i>20cos2t</i> for every time.</p>"
  }
 },
 "MCQ-09": {
  "answer": "D",
  "page": 5,
  "why": "<p>Let <span class=\"fl-inline\">x_1</span> and <span class=\"fl-inline\">x_2</span> be responses to the same input <span class=\"fl-inline\">F(t)</span>. Apply the linear operator to their difference.</p><span class=\"fl-display\">L[x_1-x_2]=L[x_1]-L[x_2]</span><span class=\"fl-display\">=F(t)-F(t)=0.</span><p>Their difference is a free motion fixed by the differences in their initial data. For a regular linear oscillator, equal initial positions and velocities make this free motion vanish.</p>",
  "other": {
   "A": "<p>Adding the two solutions would produce twice the forcing; subtraction cancels it.</p>",
   "B": "<p>The difference remains governed by the same linear operator, so no new nonlinearity appears.</p>",
   "C": "<p>The two identical drives cancel at every time, leaving no residual forcing.</p>"
  }
 },
 "MCQ-10": {
  "answer": "B",
  "page": 6,
  "why": "<p>Try <span class=\"fl-inline\">x=A\\cos\\omega t</span> with <span class=\"fl-inline\">A\\ne0</span>. Two derivatives give <span class=\"fl-inline\">x''=-\\omega^2x</span>. Substitution in the equation requires</p><span class=\"fl-display\">(25\\,\\mathrm{s}^{-2}-\\omega^2)x=0,</span><span class=\"fl-display\">\\omega_0=\\sqrt{25\\,\\mathrm{s}^{-2}}=5\\,\\mathrm{rad/s}.</span><p>The period is <span class=\"fl-inline\">2\\pi/\\omega_0=2\\pi/5\\,\\mathrm s</span>. The factor <span class=\"fl-inline\">2\\pi</span> enters only when converting between radians and full cycles.</p>",
  "other": {
   "A": "<p>The coefficient <i>25</i> is the square of angular frequency, not angular frequency itself.</p>",
   "C": "<p>This expression confuses the period conversion with extracting angular frequency.</p>",
   "D": "<p>Taking the reciprocal of the natural angular frequency gives the time for one radian of phase advance, here <span class=\"fl-inline\">0.20\\,\\mathrm s</span>.</p>"
  }
 },
 "MCQ-11": {
  "answer": "C",
  "page": 6,
  "why": "<p>Newton's law for a spring gives <span class=\"fl-inline\">m\\ddot x=-kx</span>. Divide by the mass and compare with <span class=\"fl-inline\">\\ddot x=-\\omega_0^2x</span>.</p><span class=\"fl-display\">\\omega_0^2=\\frac{k}{m}=\\frac{18.0\\,\\mathrm{N/m}}{2.00\\,\\mathrm{kg}}=9.00\\,\\mathrm{s}^{-2}.</span><p>Taking the positive square root gives <span class=\"fl-inline\">\\omega_0=3.00\\,\\mathrm{rad/s}</span>. The units work because <span class=\"fl-inline\">\\mathrm{N/m}=\\mathrm{kg/s^2}</span>.</p>",
  "other": {
   "A": "<p>The number <span class=\"fl-inline\">9.00</span> appears before taking the square root. The quantity <span class=\"fl-inline\">k/m</span> has units <span class=\"fl-inline\">\\mathrm{s}^{-2}</span>.</p>",
   "B": "<p>At this frequency a <span class=\"fl-inline\">2.00\\,\\mathrm{kg}</span> mass would require <span class=\"fl-inline\">k=m\\omega_0^2=72.0\\,\\mathrm{N/m}</span>, four times the given stiffness.</p>",
   "D": "<p>It takes a reciprocal after the square root, reversing the physical result.</p>"
  }
 },
 "MCQ-12": {
  "answer": "A",
  "page": 6,
  "why": "<p>Measure displacement from equilibrium. For a positive distance <span class=\"fl-inline\">d</span>, a spring with <span class=\"fl-inline\">k&gt;0</span> exerts the signed forces</p><span class=\"fl-display\">F_s(+d)=-kd,\\qquad F_s(-d)=+kd.</span><p>In each case the force points back toward <span class=\"fl-inline\">x=0</span>. While the mass is returning the force does positive work, so the minus sign alone says nothing about loss of energy.</p>",
  "other": {
   "B": "<p>Force magnitude is nonnegative. The coordinate component can be positive or negative depending on displacement.</p>",
   "C": "<p>Stable linear stiffness is positive; the explicit minus sign supplies the restoring direction.</p>",
   "D": "<p>An ideal spring stores and returns energy. Dissipation requires a separate damping or friction model.</p>"
  }
 },
 "MCQ-13": {
  "answer": "A",
  "page": 6,
  "why": "<p>Compare periods at the same stiffness using <span class=\"fl-inline\">T=2\\pi\\sqrt{m/k}</span>. The unchanged factors cancel in the ratio.</p><span class=\"fl-display\">\\frac{T(4m)}{T(m)}=\\sqrt{\\frac{4m/k}{m/k}}=2.</span><p>The same displacement still generates the same restoring force, but the acceleration is only one quarter as large. Each cycle takes twice as long.</p>",
  "other": {
   "B": "<p>Halving would correspond to multiplying stiffness, not mass, by four.</p>",
   "C": "<p>Period depends on the square root of mass rather than mass directly.</p>",
   "D": "<p>Greater inertia changes the time scale even though the equilibrium and stiffness remain the same.</p>"
  }
 },
 "MCQ-14": {
  "answer": "C",
  "page": 7,
  "why": "<p>Keep the mass fixed and write <span class=\"fl-inline\">\\omega_0=\\sqrt{k/m}</span>. Increasing <span class=\"fl-inline\">k</span> to <span class=\"fl-inline\">9k</span> increases the angular frequency by the ratio</p><span class=\"fl-display\">\\frac{\\omega_{\\rm new}}{\\omega_{\\rm old}}=\\sqrt{\\frac{9k/m}{k/m}}=3.</span><p>Ordinary frequency <span class=\"fl-inline\">f=\\omega_0/(2\\pi)</span> also triples. A full cycle therefore takes one third of its original time.</p>",
  "other": {
   "A": "<p>Increasing stiffness cannot make the restoring response nine times slower in this model.</p>",
   "B": "<p>Dividing by three reverses the direction of the frequency change.</p>",
   "D": "<p>The square-root dependence prevents a full factor of nine.</p>"
  }
 },
 "MCQ-15": {
  "answer": "B",
  "page": 7,
  "why": "<p>At a positive turning point <span class=\"fl-inline\">x=C&gt;0</span>, the oscillator momentarily stops. The spring is still stretched, so Newton's law gives</p><span class=\"fl-display\">a=-\\frac{kC}{m}=-\\omega_0^2C&lt;0.</span><p>A short time <span class=\"fl-inline\">\\Delta t</span> later the velocity is approximately <span class=\"fl-inline\">-\\omega_0^2 C\\Delta t</span>. The mass has reversed direction and is moving toward equilibrium.</p>",
  "other": {
   "A": "<p>Velocity vanishes at the turning point, but acceleration has maximum magnitude there.</p>",
   "C": "<p>Speed and kinetic energy are zero at a turning point and maximal at equilibrium.</p>",
   "D": "<p>A stable restoring force points inward, not farther away from equilibrium.</p>"
  }
 },
 "MCQ-16": {
  "answer": "D",
  "page": 7,
  "why": "<p>Set the potential energy zero at equilibrium. At <span class=\"fl-inline\">x=0</span> the displacement, restoring force and acceleration vanish. All the energy stored at the turning point <span class=\"fl-inline\">x=C</span> is now kinetic.</p><span class=\"fl-display\">\\tfrac12mv^2=\\tfrac12kC^2,</span><span class=\"fl-display\">|v|=\\sqrt{k/m}\\,C=\\omega_0C.</span><p>Any nonzero displacement puts some energy back into the spring, reducing the speed.</p>",
  "other": {
   "A": "<p>With the conventional spring reference, potential energy is zero at equilibrium and maximal at the turning points.</p>",
   "B": "<p>Equilibrium is <i>x=0</i>, so displacement magnitude is smallest.</p>",
   "C": "<p>Restoring acceleration is proportional to displacement and therefore zero at equilibrium.</p>"
  }
 },
 "MCQ-17": {
  "answer": "B",
  "page": 7,
  "why": "<p>At the turning point all energy is potential, <span class=\"fl-inline\">E=kC^2/2</span>. At displacement <span class=\"fl-inline\">x</span> only <span class=\"fl-inline\">kx^2/2</span> is stored in the spring. With the same reference zero, their ratio is</p><span class=\"fl-display\">\\frac UE=\\frac{kx^2/2}{kC^2/2}=\\left(\\frac xC\\right)^2=\\frac14.</span><p>The remaining three quarters is kinetic energy on either crossing of this position, even though the velocities have opposite signs.</p>",
  "other": {
   "A": "<p>This treats energy as proportional to displacement rather than displacement squared.</p>",
   "C": "<p><i>3/4</i> is the kinetic fraction at this position, not the potential fraction.</p>",
   "D": "<p>No cubic dependence appears in the ideal spring energy.</p>"
  }
 },
 "MCQ-18": {
  "answer": "D",
  "page": 8,
  "why": "<p>To prepare the oscillator at rest at displacement <span class=\"fl-inline\">C</span>, stretch the spring slowly against its restoring force. The required work is</p><span class=\"fl-display\">W=\\int_0^C kx\\,dx=\\tfrac12 kC^2.</span><p>At release this is the oscillator energy relative to equilibrium. Doubling the amplitude doubles both the stretching distance and the average applied force, quadrupling the energy while the period stays fixed.</p>",
  "other": {
   "A": "<p>Linear scaling would contradict the quadratic spring-potential expression at a turning point.</p>",
   "B": "<p>Different amplitudes correspond to different energy contours even though their periods match in the ideal model.</p>",
   "C": "<p>Energy increases rather than decreases when the oscillator is pulled farther from equilibrium.</p>"
  }
 },
 "MCQ-19": {
  "answer": "C",
  "page": 8,
  "why": "<p>Write <span class=\"fl-inline\">q=x-x_0</span>. At a smooth minimum with <span class=\"fl-inline\">U''(x_0)&gt;0</span>, the linear term in the potential vanishes and the first nonconstant term is quadratic.</p><span class=\"fl-display\">U(x)\\approx U(x_0)+\\tfrac12U''(x_0)q^2.</span><p>The leading force is <span class=\"fl-inline\">-U''(x_0)q</span>, so the curvature acts as a spring stiffness. A flat minimum such as <span class=\"fl-inline\">U\\propto q^4</span> is an exception. A period that changes with amplitude can reveal higher-order terms.</p>",
  "other": {
   "A": "<p>A smooth potential is only approximately quadratic near a suitable minimum; higher terms matter farther away.</p>",
   "B": "<p>Damping can remain present near equilibrium and is not the reason for a linear restoring term.</p>",
   "D": "<p>Effective restoring forces can arise from many microscopic mechanisms; harmonic behavior concerns local form, not fundamental classification.</p>"
  }
 },
 "MCQ-20": {
  "answer": "B",
  "page": 8,
  "why": "<p>In the small-angle model <span class=\"fl-inline\">\\sin\\theta\\simeq\\theta</span> and <span class=\"fl-inline\">T_0=2\\pi\\sqrt{\\ell/g}</span> is independent of release angle. The leading correction for peak angle <span class=\"fl-inline\">\\theta_0</span> in radians is</p><span class=\"fl-display\">\\frac{T-T_0}{T_0}\\simeq\\frac{\\theta_0^2}{16}.</span><p>At <span class=\"fl-inline\">0.20</span> rad the expected increase is about <span class=\"fl-inline\">0.25\\%</span>. Time several cycles at each amplitude with the same length and release method. Compare the trend with repeat-to-repeat uncertainty to judge whether a constant period is adequate.</p>",
  "other": {
   "A": "<p>Mass is part of the pendulum system but does not test the approximation <i>sinθ≈θ</i>.</p>",
   "C": "<p>Downward gravity is required for the model but does not establish that the angle is small enough.</p>",
   "D": "<p>One measurement cannot reveal an amplitude trend or separate random variation from nonlinearity.</p>"
  }
 },
 "MCQ-21": {
  "answer": "C",
  "page": 9,
  "why": "<p>The cosine derivative contributes a minus sign and the chain rule contributes the angular frequency.</p><span class=\"fl-display\">v(t)=\\frac d{dt}\\big[C\\cos(\\omega_0 t)\\big]</span><span class=\"fl-display\">=-\\omega_0 C\\sin(\\omega_0 t).</span><p>At <span class=\"fl-inline\">t=0</span> the oscillator is at its positive extreme with zero velocity. Just afterward it moves toward equilibrium, so the velocity must be negative.</p>",
  "other": {
   "A": "<p>It omits the angular-frequency factor and has the wrong sign for the derivative of cosine.</p>",
   "B": "<p>This keeps cosine rather than applying the quarter-cycle derivative shift.</p>",
   "D": "<p>Two derivatives give this expression. It has units of length per time squared and describes acceleration.</p>"
  }
 },
 "MCQ-22": {
  "answer": "D",
  "page": 9,
  "why": "<p>Differentiating <span class=\"fl-inline\">x=C\\cos(\\omega_0 t+\\phi)</span> twice shifts the phase by half a cycle and multiplies the amplitude by <span class=\"fl-inline\">\\omega_0^2</span>.</p><span class=\"fl-display\">a=-\\omega_0^2 C\\cos(\\omega_0t+\\phi)=-\\omega_0^2x.</span><p>The sign makes the acceleration point back toward equilibrium on either side. At a turning point the speed vanishes while the magnitude of acceleration is greatest.</p>",
  "other": {
   "A": "<p>Acceleration is sometimes parallel and sometimes antiparallel to velocity; their relation changes during a cycle.</p>",
   "B": "<p>Its value varies sinusoidally even though its proportionality to displacement is fixed.</p>",
   "C": "<p>Ideal restoring acceleration depends on displacement, not scalar speed.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 9,
  "why": "<p>Resolve a point moving around a circle of radius <span class=\"fl-inline\">C</span> into coordinates. Its angle advances uniformly, <span class=\"fl-inline\">\\theta=\\omega t+\\phi</span>. The projection onto one diameter is</p><span class=\"fl-display\">x=C\\cos\\theta,\\qquad \\ddot x=-\\omega^2 x.</span><p>The projected point slows and reverses at the ends of the diameter even though the point on the circle moves at constant speed. This geometry also represents phase for an oscillator moving only along a line.</p>",
  "other": {
   "A": "<p>The projection slows at extremes and reverses, so its speed along the diameter is not constant.</p>",
   "C": "<p>Projected acceleration changes magnitude and direction with the projected coordinate.</p>",
   "D": "<p>Constant-radius circular motion produces periodic rather than decaying projection.</p>"
  }
 },
 "MCQ-24": {
  "answer": "A",
  "page": 9,
  "why": "<p>One period <span class=\"fl-inline\">T</span> advances the phase by <span class=\"fl-inline\">2\\pi</span> radians. Multiply the angular frequency by one quarter of the period.</p><span class=\"fl-display\">\\Delta\\phi=\\omega\\frac T4=\\frac{2\\pi}{T}\\frac T4=\\frac{\\pi}{2}.</span><p>For example, at <span class=\"fl-inline\">2\\,\\mathrm{Hz}</span> the quarter-period is <span class=\"fl-inline\">0.125\\,\\mathrm s</span>. At <span class=\"fl-inline\">4\\,\\mathrm{Hz}</span> the same phase change takes half as long.</p>",
  "other": {
   "B": "<p><i>π/4</i> is one eighth of a full cycle.</p>",
   "C": "<p><i>π</i> is a half-cycle shift and reverses a sinusoid's sign.</p>",
   "D": "<p><i>2π</i> is a full-cycle shift and produces the same phase.</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 10,
  "why": "<p>Draw the two phasors from the same origin. Their relative angle of <span class=\"fl-inline\">\\pi/2</span> makes the cross term in the squared sum vanish.</p><span class=\"fl-display\">C^2=3^2+4^2+2(3)(4)\\cos(\\pi/2)=25.</span><p>Thus <span class=\"fl-inline\">C=5</span>. This is between the opposite-phase result <span class=\"fl-inline\">4-3=1</span> and the in-phase result <span class=\"fl-inline\">4+3=7</span>.</p>",
  "other": {
   "A": "<p>The amplitude difference applies when the components oppose with a phase difference of <i>π</i>, not <i>π/2</i>.</p>",
   "B": "<p>Averaging would give <span class=\"fl-inline\">3.5</span> regardless of phase. Adding sinusoidal displacements must also account for their phase difference.</p>",
   "C": "<p>The sum applies when the components are in phase.</p>"
  }
 },
 "MCQ-26": {
  "answer": "C",
  "page": 10,
  "why": "<p>For a nonzero amplitude <span class=\"fl-inline\">C</span>, write <span class=\"fl-inline\">x=C\\cos\\theta</span> and <span class=\"fl-inline\">v=-\\omega_0C\\sin\\theta</span>. Divide by the corresponding amplitudes, square and add.</p><span class=\"fl-display\">\\left(\\frac{x}{C}\\right)^2+\\left(\\frac{v}{\\omega_0C}\\right)^2=1.</span><p>Each ellipse is a curve of constant energy. Weak damping would make the trajectory spiral inward, while a suitably timed drive can replace the lost energy.</p>",
  "other": {
   "A": "<p>A parabola does not represent the quadratic sum of normalized position and velocity fixed by oscillator energy.</p>",
   "B": "<p>Position and velocity are not linearly proportional throughout a cycle; one vanishes when the other is extremal.</p>",
   "D": "<p>An outward spiral would require net energy gain rather than free conservative motion.</p>"
  }
 },
 "MCQ-27": {
  "answer": "B",
  "page": 10,
  "why": "<p>At each point of the phase plane the tangent is the pair of time derivatives <span class=\"fl-inline\">(\\dot x,\\dot v)</span>. At the rightmost turning point of an ideal oscillator,</p><span class=\"fl-display\">(\\dot x,\\dot v)=(v,-\\omega_0^2x)=(0,-\\omega_0^2C).</span><p>The tangent points straight down toward negative velocity. The mass begins to move left, but its instantaneous horizontal rate in the phase plane is still zero at the turning point.</p>",
  "other": {
   "A": "<p>At positive displacement the acceleration is negative, so velocity begins to become negative rather than positive.</p>",
   "C": "<p>The system is already at maximum positive <i>x</i>; restoring motion takes it toward smaller <i>x</i>.</p>",
   "D": "<p>Zero velocity is instantaneous. Nonzero acceleration prevents the state from remaining fixed.</p>"
  }
 },
 "MCQ-28": {
  "answer": "A",
  "page": 10,
  "why": "<p>Use a common angular frequency <span class=\"fl-inline\">\\omega</span> and take the real part after restoring the time factor. A complex number <span class=\"fl-inline\">Z=C e^{i\\phi}</span> represents a sinusoid through</p><span class=\"fl-display\">x(t)=\\operatorname{Re}\\{Z e^{i\\omega t}\\}=C\\cos(\\omega t+\\phi).</span><p>The phasor's length is the amplitude and its angle is the phase at the chosen time origin. Adding phasors adds the corresponding same-frequency motions.</p>",
  "other": {
   "B": "<p>The rotating representation need not be a literal hidden mechanism inside the physical oscillator.</p>",
   "C": "<p>Phasors describe conservative and driven sinusoids, not dissipation alone.</p>",
   "D": "<p>A phasor description still requires a common angular frequency to specify how its phase advances.</p>"
  }
 },
 "MCQ-29": {
  "answer": "A",
  "page": 11,
  "why": "<p>Substitute <span class=\"fl-inline\">t=0</span> into the two terms separately. The cosine starts at one and the sine starts at zero.</p><span class=\"fl-display\">x(0)=A\\cos0+B\\sin0=A.</span><p>Differentiating first gives <span class=\"fl-inline\">v(0)=B\\omega_0</span>. Thus the two independent coefficients encode position and velocity at the chosen origin of time.</p>",
  "other": {
   "B": "<p><i>B</i> controls the initial velocity contribution, not initial displacement in this basis.</p>",
   "C": "<p>The sine term vanishes at the reference instant, so the coefficients are not simply added.</p>",
   "D": "<p>Multiplying the sine coefficient by <span class=\"fl-inline\">\\omega_0</span> gives the initial velocity and has units of length per time.</p>"
  }
 },
 "MCQ-30": {
  "answer": "B",
  "page": 11,
  "why": "<p>The cosine term starts with zero slope. Differentiating the sine term brings down the angular frequency, giving</p><span class=\"fl-display\">v(t)=-A\\omega_0\\sin\\omega_0t+B\\omega_0\\cos\\omega_0t.</span><p>At <span class=\"fl-inline\">t=0</span> only <span class=\"fl-inline\">B\\omega_0</span> remains. Both <span class=\"fl-inline\">A</span> and <span class=\"fl-inline\">B</span> are lengths, so multiplication by frequency gives the correct velocity units.</p>",
  "other": {
   "A": "<p>The cosine derivative term contains a sine that vanishes at <i>t=0</i>, so <i>A</i> contributes no initial velocity.</p>",
   "C": "<p><i>A/ω<sub>0</sub></i> has displacement-time units, not velocity units.</p>",
   "D": "<p>Adding two displacement coefficients cannot directly produce velocity.</p>"
  }
 },
 "MCQ-31": {
  "answer": "C",
  "page": 11,
  "why": "<p>For the convention <span class=\"fl-inline\">x=C\\cos(\\omega_0t-\\phi)</span>, the initial conditions give <span class=\"fl-inline\">C\\cos\\phi=x_0</span> and <span class=\"fl-inline\">C\\sin\\phi=v_0/\\omega_0</span>. Squaring and adding eliminates the unknown phase.</p><span class=\"fl-display\">C=\\sqrt{x_0^2+(v_0/\\omega_0)^2}.</span><p>Both contributions under the root have units of length squared. Multiplying <span class=\"fl-inline\">C^2</span> by <span class=\"fl-inline\">k/2</span> recovers the initial spring plus kinetic energy since <span class=\"fl-inline\">k=m\\omega_0^2</span>.</p>",
  "other": {
   "A": "<p>Initial position and velocity have different units and cannot be added.</p>",
   "B": "<p>Squaring does not repair the unit mismatch between displacement and velocity.</p>",
   "D": "<p>This product does not follow from the amplitude-phase coefficient relations and has incorrect dimensions.</p>"
  }
 },
 "MCQ-32": {
  "answer": "D",
  "page": 11,
  "why": "<p>For <span class=\"fl-inline\">x=C\\cos(\\omega_0t-\\phi)</span>, the pair <span class=\"fl-inline\">(x_0,v_0/\\omega_0)</span> fixes the phase. The pairs <span class=\"fl-inline\">(1,1)</span> and <span class=\"fl-inline\">(-1,-1)</span> have the same ratio, yet their phases differ by <span class=\"fl-inline\">\\pi</span>. With nonzero amplitude use</p><span class=\"fl-display\">\\phi=\\operatorname{atan2}(v_0/\\omega_0,x_0).</span><p>This keeps both signs and also works for <span class=\"fl-inline\">x_0=0</span>. With zero amplitude the phase has no physical meaning.</p>",
  "other": {
   "A": "<p>Phase is dimensionless, while the amplitude coefficients carry length units.</p>",
   "B": "<p>Frequency sets phase evolution, but the initial quadrant problem exists even when frequency is known exactly.</p>",
   "C": "<p>Tangent is useful, but its periodicity makes multiple angles share one numerical ratio.</p>"
  }
 },
 "MCQ-33": {
  "answer": "C",
  "page": 12,
  "why": "<p>The instrument measuring the release position sees <span class=\"fl-inline\">x=x_p+x_h</span>. Subtract the known particular motion before choosing the free-motion constants.</p><span class=\"fl-display\">x_h(0)=x_0-x_p(0),</span><span class=\"fl-display\">\\dot x_h(0)=v_0-\\dot x_p(0).</span><p>For example, if the mass starts at the origin and the particular response starts at <span class=\"fl-inline\">+2\\,\\mathrm{cm}</span>, the homogeneous response must start at <span class=\"fl-inline\">-2\\,\\mathrm{cm}</span>.</p>",
  "other": {
   "A": "<p>A particular solution satisfies the drive equation but generally fails the stated release position or velocity.</p>",
   "B": "<p>The homogeneous component is only one part of the actual displacement after forcing is included.</p>",
   "D": "<p>The force is prescribed by the problem; initial conditions here specify the response state.</p>"
  }
 },
 "MCQ-34": {
  "answer": "A",
  "page": 12,
  "why": "<p>Subtract the two motions. The common drive cancels, leaving a homogeneous equation for <span class=\"fl-inline\">y=x_1-x_2</span> with <span class=\"fl-inline\">y(0)=\\dot y(0)=0</span>. For the ideal oscillator write</p><span class=\"fl-display\">y=A\\cos\\omega_0t+B\\sin\\omega_0t.</span><p>The initial data give <span class=\"fl-inline\">A=0</span> and <span class=\"fl-inline\">\\omega_0B=0</span>, hence <span class=\"fl-inline\">y=0</span> throughout. More generally the same conclusion follows from uniqueness for a well-posed linear initial-value problem.</p>",
  "other": {
   "B": "<p>Adding an arbitrary sinusoid would alter at least one initial datum unless its coefficients both vanished.</p>",
   "C": "<p>Deterministic equality follows immediately throughout the modeled interval, not only after a period.</p>",
   "D": "<p>Identical state and parameters imply identical ideal energy as well as identical motion.</p>"
  }
 },
 "MCQ-35": {
  "answer": "D",
  "page": 12,
  "why": "<p>At fixed initial phase, compare two predictions that differ in frequency by <span class=\"fl-inline\">\\delta\\omega</span>. Subtract their phases after elapsed time <span class=\"fl-inline\">t</span>.</p><span class=\"fl-display\">\\delta\\phi=(\\omega_0+\\delta\\omega)t-\\omega_0t=t\\,\\delta\\omega.</span><p>After <span class=\"fl-inline\">N</span> nominal cycles the phase error is <span class=\"fl-inline\">2\\pi N\\delta\\omega/\\omega_0</span>. A frequency error of only <span class=\"fl-inline\">0.1\\%</span> produces a half-cycle mismatch after <span class=\"fl-inline\">500</span> cycles.</p>",
  "other": {
   "A": "<p>Superposition is an exact structural property of the linear model and does not itself create uncertainty.</p>",
   "B": "<p>Ideal energy conservation constrains amplitude but does not guarantee exact long-term phase prediction.</p>",
   "C": "<p>Radian measure is merely the conventional dimensionless phase unit.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 13,
  "why": "<p>Try <span class=\"fl-inline\">x_p=C\\cos\\omega t</span>. The acceleration is <span class=\"fl-inline\">-\\omega^2C\\cos\\omega t</span>. Equating the cosine coefficients in the equation of motion gives</p><span class=\"fl-display\">(k-m\\omega^2)C=F_0,</span><span class=\"fl-display\">C=\\frac{F_0}{k-m\\omega^2}=\\frac{F_0/m}{\\omega_0^2-\\omega^2}.</span><p>The coefficient changes sign across resonance. The physical amplitude is <span class=\"fl-inline\">|C|</span>. A finite constant <span class=\"fl-inline\">C</span> cannot describe exact resonance for nonzero drive without damping.</p>",
  "other": {
   "A": "<p>The stiffness and inertial term oppose in the sinusoidal substitution; they do not add for an undamped displacement response.</p>",
   "C": "<p>This expression has the wrong dimensions for displacement and omits stiffness.</p>",
   "D": "<p>It reverses response and forcing and lacks the inertial frequency dependence.</p>"
  }
 },
 "MCQ-37": {
  "answer": "A",
  "page": 13,
  "why": "<p>Write the particular solution using <span class=\"fl-inline\">\\omega_0^2=k/m</span>. Separating the static response from the frequency dependence gives</p><span class=\"fl-display\">x_p(t)=\\frac{F_0}{k}\\frac{\\cos\\omega t}{1-(\\omega/\\omega_0)^2}.</span><p>At <span class=\"fl-inline\">\\omega\\ll\\omega_0</span> the denominator approaches one. The spring nearly balances the instantaneous force, so the response amplitude approaches <span class=\"fl-inline\">F_0/k</span>. An undamped free oscillation, if present, must be added separately.</p>",
  "other": {
   "B": "<p>A slowly varying nonzero force produces a finite displacement rather than zero response.</p>",
   "C": "<p>The inertial approximation applies at frequencies far above, not below, the natural frequency.</p>",
   "D": "<p>Linearity makes the response directly proportional to force amplitude.</p>"
  }
 },
 "MCQ-38": {
  "answer": "D",
  "page": 13,
  "why": "<p>Above the natural frequency, <span class=\"fl-inline\">m\\omega^2&gt;k</span>, so the coefficient <span class=\"fl-inline\">C=F_0/(k-m\\omega^2)</span> is negative for positive <span class=\"fl-inline\">F_0</span>. Shift the phase to express this response with positive amplitude.</p><span class=\"fl-display\">C\\cos\\omega t=|C|\\cos(\\omega t+\\pi).</span><p>The particular displacement reaches its most negative value when the applied force reaches its positive maximum. This describes the forced component alone.</p>",
  "other": {
   "A": "<p>Displacement is signed, but the issue is not an impossible negative distance or amplitude magnitude.</p>",
   "B": "<p>The physical mass remains positive; the sign arises from the dynamic denominator.</p>",
   "C": "<p>The ideal driven equation still conserves energy when the driver and oscillator are included in the accounting.</p>"
  }
 },
 "MCQ-39": {
  "answer": "B",
  "page": 13,
  "why": "<p>Let the free oscillation at <span class=\"fl-inline\">\\omega_0</span> and the forced motion at a nearby <span class=\"fl-inline\">\\omega</span> have equal amplitudes and start in phase. With <span class=\"fl-inline\">\\bar\\omega=(\\omega+\\omega_0)/2</span> and <span class=\"fl-inline\">\\Delta\\omega=\\omega-\\omega_0</span>, the sum becomes</p><span class=\"fl-display\">x(t)=2A\\cos\\!\\left(\\frac{\\Delta\\omega\\,t}{2}\\right)\\cos(\\bar\\omega t).</span><p>The first factor varies slowly and controls the size of the rapid oscillation. Unequal amplitudes also beat, but their cancellation at the minima is incomplete.</p>",
  "other": {
   "A": "<p>A constant offset cannot generate a waxing-and-waning envelope.</p>",
   "C": "<p>A static force shifts equilibrium without creating two close oscillatory frequencies.</p>",
   "D": "<p>Negative stiffness signals instability, not the standard beat mechanism.</p>"
  }
 },
 "MCQ-40": {
  "answer": "C",
  "page": 14,
  "why": "<p>Consecutive maxima of the beat magnitude occur when the two sinusoids gain a full cycle of relative phase. Therefore</p><span class=\"fl-display\">|\\Delta\\omega|T_{\\rm beat}=2\\pi,</span><span class=\"fl-display\">T_{\\rm beat}=\\frac{2\\pi}{0.50\\,\\mathrm{rad/s}}=4\\pi\\,\\mathrm s.</span><p>The signed envelope changes sign after this time. Its absolute magnitude has already returned to a maximum, so the beat period is about <span class=\"fl-inline\">12.6\\,\\mathrm s</span>.</p>",
  "other": {
   "A": "<p>The angular-frequency difference itself is not a time.</p>",
   "B": "<p>Taking a simple reciprocal omits the <i>2π</i> needed for a full phase cycle.</p>",
   "D": "<p>This is the full period of the signed cosine envelope. Its positive and negative extremes both produce maxima of the observed beat magnitude.</p>"
  }
 },
 "MCQ-41": {
  "answer": "D",
  "page": 14,
  "why": "<p>For a resonant force <span class=\"fl-inline\">F_0\\cos\\omega_0 t</span> on a mass initially at rest at equilibrium, try <span class=\"fl-inline\">x=At\\sin\\omega_0t</span>. Substituting gives</p><span class=\"fl-display\">\\ddot x+\\omega_0^2x=2A\\omega_0\\cos\\omega_0t.</span><p>Matching the drive divided by <span class=\"fl-inline\">m</span> gives <span class=\"fl-inline\">A=F_0/(2m\\omega_0)</span>. The displacement is bounded by the straight lines <span class=\"fl-inline\">\\pm At</span> for positive <span class=\"fl-inline\">A</span>. Its envelope grows linearly, while energy sampled at complete cycles grows quadratically.</p>",
  "other": {
   "A": "<p>Exponential growth is not the particular behavior of the ideal additively forced harmonic oscillator at resonance.</p>",
   "B": "<p>The displacement envelope, rather than energy, grows linearly in the ideal resonant solution.</p>",
   "C": "<p>Exact resonance produces cumulative growth, not relaxation toward a smaller static displacement.</p>"
  }
 },
 "MCQ-42": {
  "answer": "B",
  "page": 14,
  "why": "<p>Multiply <span class=\"fl-inline\">m\\ddot x+kx=F(t)</span> by <span class=\"fl-inline\">\\dot x</span>. The left side becomes the rate of change of the oscillator's mechanical energy.</p><span class=\"fl-display\">\\frac d{dt}\\left(\\frac12m\\dot x^2+\\frac12kx^2\\right)=F(t)\\dot x.</span><p>For the resonant response from rest, at integer periods <span class=\"fl-inline\">t=nT</span> the displacement vanishes and the speed is <span class=\"fl-inline\">F_0t/(2m)</span>. The energy <span class=\"fl-inline\">F_0^2t^2/(8m)</span> then equals the cumulative work supplied by the driver.</p>",
  "other": {
   "A": "<p>The oscillator does not create energy; its boundary excludes the source that is doing work.</p>",
   "C": "<p>Spring potential energy is nonnegative relative to its equilibrium reference and need not be redefined to explain the transfer.</p>",
   "D": "<p>Energy accounting applies at resonance as everywhere else.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 15,
  "why": "<p>Include a small viscous force <span class=\"fl-inline\">-b\\dot x</span> with <span class=\"fl-inline\">b&gt;0</span>. The amplitude of the steady response to <span class=\"fl-inline\">F_0\\cos\\omega t</span> becomes</p><span class=\"fl-display\">A(\\omega)=\\frac{F_0}{\\sqrt{(k-m\\omega^2)^2+b^2\\omega^2}}.</span><p>At <span class=\"fl-inline\">\\omega_0=\\sqrt{k/m}</span> this equals <span class=\"fl-inline\">F_0/(b\\omega_0)</span>, which is finite. The peak for weak damping lies slightly below <span class=\"fl-inline\">\\omega_0</span>. Over each steady cycle the driver replaces energy dissipated by the damping force.</p>",
  "other": {
   "B": "<p>Unit choice cannot regularize a physical singularity.</p>",
   "C": "<p>Shifting the coordinate origin changes notation but not resonant dynamics.</p>",
   "D": "<p>Second-order inertia is essential to oscillation and does not by itself limit ideal buildup.</p>"
  }
 },
 "MCQ-44": {
  "answer": "C",
  "page": 15,
  "why": "<p>Let the velocity lag a force <span class=\"fl-inline\">F_0\\cos\\omega t</span> by <span class=\"fl-inline\">\\delta</span>. The power is the product of force and velocity. Its double-frequency part averages to zero, leaving</p><span class=\"fl-display\">\\langle P\\rangle=\\tfrac12 F_0V\\cos\\delta.</span><p>A positive projection of the force along the velocity phasor gives positive average input. In a damped steady state this input replaces the losses.</p>",
  "other": {
   "A": "<p>A force opposite displacement is related to stiffness and can exchange stored energy without necessarily supplying positive average power.</p>",
   "B": "<p>A force in quadrature with velocity has an average product of zero over a cycle.</p>",
   "D": "<p>Static force on a stationary system has zero mechanical power despite its nonzero magnitude.</p>"
  }
 },
 "MCQ-45": {
  "answer": "B",
  "page": 15,
  "why": "<p>In a linear system the steady amplitude at a fixed frequency is the drive amplitude times a response factor determined by the oscillator.</p><span class=\"fl-display\">A=|H(\\omega)|F_0,\\qquad A'=|H(\\omega)|(2F_0)=2A.</span><p>The ratio <span class=\"fl-inline\">A/F_0</span> should stay constant when the force changes. A reproducible drift in that ratio warrants checking for heating, saturation or nonlinear restoring forces.</p>",
  "other": {
   "A": "<p>Force independence would contradict the linear particular-solution coefficient.</p>",
   "C": "<p>Quadratic scaling describes oscillator energy versus amplitude, not amplitude versus drive force in a linear equation.</p>",
   "D": "<p>Halving the amplitude when the force doubles would reduce the response per unit force by a factor of four. A fixed linear system has a constant response per unit force at a given frequency.</p>"
  }
 },
 "MCQ-46": {
  "answer": "D",
  "page": 15,
  "why": "<p>An ideal linear spring gives <span class=\"fl-inline\">T=2\\pi\\sqrt{m/k}</span> at every amplitude. A weak additional force <span class=\"fl-inline\">-\\alpha x^3</span> changes the restoring force per unit displacement to</p><span class=\"fl-display\">-F_s/x=k+\\alpha x^2\\quad (x\\ne0).</span><p>Larger excursions then sample different restoring strengths, which can shift the period. Randomize the order of amplitudes, repeat readings and check for harmonics to separate this effect from drift or scatter.</p>",
  "other": {
   "A": "<p>Direct proportionality is evidence supporting a linear response within that tested range.</p>",
   "B": "<p>Random scatter consistent with uncertainty does not establish a systematic amplitude effect.</p>",
   "C": "<p>Reporting conventional units says nothing about nonlinearity.</p>"
  }
 },
 "MCQ-47": {
  "answer": "C",
  "page": 16,
  "why": "<p>After the drive changes, the measured motion includes a free response determined by the preceding setting. For an underdamped oscillator with damping force <span class=\"fl-inline\">-b\\dot x</span>, its envelope satisfies</p><span class=\"fl-display\">A_h(t)=A_h(0)e^{-t/\\tau},\\qquad \\tau=2m/b.</span><p>After five time constants about <span class=\"fl-inline\">0.67\\%</span> of the initial transient amplitude remains. Compare that residual with the desired precision and the new signal amplitude before recording amplitude and phase.</p>",
  "other": {
   "A": "<p>Frequency can be measured throughout a run; waiting is about system response, not definitional impossibility.</p>",
   "B": "<p>The mass parameter can stay exactly fixed while the oscillator carries motion inherited from the previous frequency.</p>",
   "D": "<p>Superposition does not require integer-valued frequencies.</p>"
  }
 },
 "MCQ-48": {
  "answer": "A",
  "page": 16,
  "why": "<p>A normal mode of a stable undamped system has a fixed relative displacement pattern. For example, two equal carts with identical outer springs can move together, <span class=\"fl-inline\">x_1=x_2</span>, at <span class=\"fl-inline\">\\sqrt{k/m}</span>. The middle spring then stays unstretched. General motion can combine modes, and a drive near one mode's frequency must also project onto its pattern to excite it directly.</p>",
  "other": {
   "B": "<p>Constant-velocity motion is not an oscillatory normal mode of a stable coupled system, except special zero-frequency symmetries.</p>",
   "C": "<p>Normal modes belong to the linearized system rather than being large-amplitude corrections.</p>",
   "D": "<p>Unit conversion contains no spatial motion pattern.</p>"
  }
 },
 "MCQ-49": {
  "answer": "B",
  "page": 16,
  "why": "<p>A periodic force can be decomposed into a mean and harmonics of its fundamental frequency. For a linear oscillator with constant coefficients, solve the equation for each input. For example,</p><span class=\"fl-display\">L[x_1]=F_1\\cos\\omega t,\\qquad L[x_2]=F_2\\sin2\\omega t</span><p>imply <span class=\"fl-inline\">L[x_1+x_2]=F_1\\cos\\omega t+F_2\\sin2\\omega t</span>. Each harmonic may have its own amplitude factor and phase shift. Add the free motion once to satisfy any remaining initial conditions.</p>",
  "other": {
   "A": "<p>A general periodic waveform usually contains multiple sinusoidal harmonics rather than one cosine.</p>",
   "C": "<p>Nonlinear systems mix frequencies and do not generally permit componentwise superposition.</p>",
   "D": "<p>Fourier components include phase as well as amplitude information.</p>"
  }
 },
 "MCQ-50": {
  "answer": "D",
  "page": 16,
  "why": "<p>At a smooth equilibrium <span class=\"fl-inline\">x=0</span> with positive potential curvature <span class=\"fl-inline\">k=U''(0)</span>, the first derivative vanishes. Keeping the leading change in potential gives</p><span class=\"fl-display\">U(x)\\simeq U(0)+\\tfrac12kx^2,\\qquad F\\simeq-kx.</span><p>The predicted period is then independent of amplitude. Varying the amplitude tests neglected higher powers. If the quadratic curvature itself vanishes, as in a pure quartic well, stability alone does not give a nonzero harmonic frequency.</p>",
  "other": {
   "A": "<p>Large displacement, material limits, nonlinear geometry, and damping can all invalidate exact harmonic behavior.</p>",
   "B": "<p>A second-order free motion needs two initial data, while a driven motion also needs a specified input.</p>",
   "C": "<p>The model begins with forces or energy curvature and makes testable predictions beyond a fitted sinusoid.</p>"
  }
 },
 "FRQ-01": {
  "page": 19,
  "why": "<p><b>(a)</b> The highest derivative is second, so the equation is second order. The unknown and its derivatives appear to first power with fixed coefficients, so it is linear. The right side is nonzero, so it is nonhomogeneous or driven.</p><p><b>(b)</b> For <i>Acos2t</i>, the second derivative is <i>-4Acos2t</i>, which cancels <i>4Acos2t</i>. The same calculation holds for <i>Bsin2t</i>. Linearity makes their sum a homogeneous solution.</p><p><b>(c)</b> Try <i>x<sub>p</sub>=Ccos3t</i>. Then <i>x<sub>p</sub>''=-9Ccos3t</i>, so</p><span class=\"fl-display\">(-9+4)C\\cos3t=6\\cos3t</span><p>giving <i>C=-6/5=-1.20</i>. Thus <i>x<sub>p</sub>=-1.20cos3t</i>.</p><p><b>(d)</b> One particular solution satisfies the forcing but generally not a specified initial position and velocity. The two homogeneous constants supply the freedom to match those two data. The full family is <i>x=Acos2t+Bsin2t-1.20cos3t</i>.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Order (1), linearity with reason (1), nonhomogeneous classification (1).</li><li><b>(b), 3 points:</b> Two correct second derivatives (1), cancellation (1), superposition conclusion (1).</li><li><b>(c), 3 points:</b> Same-frequency trial (1), coefficient equation (1), <i>C=-1.20</i> (1).</li><li><b>(d), 3 points:</b> Initial-condition need (1), two homogeneous constants (1), correct full family (1).</li></ul><p><b>Acceptable alternatives:</b> Complex exponentials or direct operator notation are acceptable. A phase-shifted positive amplitude for the particular motion is equivalent.</p><p><b>Common errors:</b> Calling a driven equation homogeneous; using natural frequency <i>2</i> as the particular trial; losing the negative denominator; applying initial conditions to <i>x<sub>p</sub></i> alone.</p>"
 },
 "FRQ-02": {
  "page": 19,
  "why": "<p><b>(a)</b> Direct differentiation gives</p><span class=\"fl-display\">L[ax_1+bx_2]=ax_1''+bx_2''+\\omega_0^2(ax_1+bx_2)=aL[x_1]+bL[x_2]</span><p>The constants must not depend on time for this simple statement.</p><p><b>(b)</b> Linearity gives <i>L[x<sub>1</sub>-x<sub>2</sub>]=F-F=0</i> and <i>L[x<sub>1</sub>+x<sub>2</sub>]=F+F=2F</i>. Therefore the difference is homogeneous, while the sum solves an equation with twice the original drive.</p><p><b>(c)</b> For a nonlinear operator containing <i>α x<sup>3</sup></i>,</p><span class=\"fl-display\">\\alpha(ax_1+bx_2)^3</span><p>contains terms proportional to <i>x<sub>1</sub><sup>2</sup>x<sub>2</sub></i> and <i>x<sub>1</sub>x<sub>2</sub><sup>2</sup></i>. Those cross terms are absent from <i>aL[x<sub>1</sub>]+bL[x<sub>2</sub>]</i>, so the equality fails in general.</p><p><b>(d)</b> A pendulum is linear only when <i>sinθ≈θ</i>. Measure periods at several amplitudes using the same length and release method. A systematic period trend beyond uncertainty marks breakdown of the small-angle approximation.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Expands both derivative and stiffness terms (2); states constant-coefficient result (1).</li><li><b>(b), 3 points:</b> Difference equation (1), sum equation (1), interpretation (1).</li><li><b>(c), 3 points:</b> Expands or names cross terms (2); connects them to failed superposition (1).</li><li><b>(d), 3 points:</b> Valid physical example (1), controlled variable test (1), uncertainty-based criterion (1).</li></ul><p><b>Acceptable alternatives:</b> A real spring, large-amplitude molecular vibration, or Duffing oscillator is acceptable with a concrete proportionality or frequency-shift test.</p><p><b>Common errors:</b> Assuming nonzero forcing preserves same-force addition; treating derivative order as nonlinearity; giving an example without explaining how the range would be tested.</p>"
 },
 "FRQ-03": {
  "page": 20,
  "why": "<p><b>(a)</b> Let <i>x</i> be displacement to the right from equilibrium. The spring force is <i>-kx</i>, so Newton's law gives <i>mx''=-kx</i>, or</p><span class=\"fl-display\">x''+\\frac km x=0</span><p><b>(b)</b> Compare the free equation with <span class=\"fl-inline\">\\ddot x+\\omega_0^2x=0</span>. The coefficient of <span class=\"fl-inline\">x</span> is the squared angular frequency. Divide by <span class=\"fl-inline\">2\\pi</span> for cycles per second and invert for the period.</p><span class=\"fl-display\">\\omega_0=\\sqrt{\\frac{50.0}{0.800}}\\,\\mathrm{rad/s}\\approx7.906\\,\\mathrm{rad/s}</span><span class=\"fl-display\">f_0\\approx\\frac{7.906}{2\\pi}\\,\\mathrm{Hz}\\approx1.258\\,\\mathrm{Hz},\\quad  T_0\\approx0.795\\,\\mathrm{s}</span><p><b>(c)</b> Since <i>T<sub>0</sub>∝√(m)</i>, doubling mass multiplies period by <i>√(2)</i>. The new period is <i>1.12 s</i>.</p><p><b>(d)</b> Track friction or air drag would produce a decaying amplitude and possibly a small frequency change. Spring nonlinearity could make period depend on amplitude or distort the waveform. Sensor friction, spring mass, or track tilt are other credible limitations.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Coordinate/equilibrium (1), signed force law (1), differential equation (1).</li><li><b>(b), 3 points:</b> <i>ω<sub>0</sub></i> (1), <i>f<sub>0</sub></i> (1), <i>T<sub>0</sub></i> with units (1).</li><li><b>(c), 3 points:</b> Square-root scaling (1), factor <i>√(2)</i> (1), <i>1.12 s</i> (1).</li><li><b>(d), 3 points:</b> Two distinct omissions <i>1 each</i>, observable consequence for at least one (1).</li></ul><p><b>Acceptable alternatives:</b> Equivalent rounding is acceptable. Spring mass and finite cart rotation may replace drag or nonlinearity if their data signatures are explained.</p><p><b>Common errors:</b> Using <i>k/m</i> as <i>ω<sub>0</sub></i>; omitting <i>2π</i>; doubling period when mass doubles; listing \"human error\" without a physical mechanism.</p>"
 },
 "FRQ-04": {
  "page": 21,
  "why": "<p><b>(a)</b> Start with <span class=\"fl-inline\">A\\cos\\omega_0t+B\\sin\\omega_0t</span>. At <span class=\"fl-inline\">t=0</span> the cosine term fixes <span class=\"fl-inline\">A=x_0</span>, and the derivative of the sine term fixes <span class=\"fl-inline\">\\omega_0B=v_0</span>. The resulting initial-value solution is</p><span class=\"fl-display\">x=x_0\\cos\\omega_0 t+\\frac{v_0}{\\omega_0}\\sin\\omega_0 t</span><p>The sine coefficient is <span class=\"fl-inline\">-0.200/5.00=-0.0400</span> in meters. With <span class=\"fl-inline\">t</span> in seconds,</p><span class=\"fl-display\">x(t)=[0.0600\\cos(5.00t)-0.0400\\sin(5.00t)]\\,\\mathrm{m}</span><p><b>(b)</b> The initial displacement and the scaled initial velocity are the cosine and sine coefficients. They have the same units and form perpendicular components of the amplitude.</p><span class=\"fl-display\">C=\\sqrt{0.0600^2+(-0.0400)^2}\\,\\mathrm{m}\\approx0.0721\\,\\mathrm{m}</span><p><b>(c)</b> Expanding <span class=\"fl-inline\">C\\cos(5t-\\phi)</span> gives <span class=\"fl-inline\">C\\cos\\phi=0.0600\\,\\mathrm m</span> and <span class=\"fl-inline\">C\\sin\\phi=-0.0400\\,\\mathrm m</span>. A positive cosine and a negative sine place the phase in quadrant IV.</p><span class=\"fl-display\">\\phi=\\operatorname{atan2}(-0.0400,0.0600)\\simeq-0.588\\,\\mathrm{rad}.</span><p>Adding <span class=\"fl-inline\">2\\pi</span> gives the equivalent phase <span class=\"fl-inline\">5.695\\,\\mathrm{rad}</span>.</p><p><b>(d)</b> At <span class=\"fl-inline\">t=0</span> the sine vanishes and <span class=\"fl-inline\">x=0.0600\\,\\mathrm m</span>. Differentiation gives</p><span class=\"fl-display\">v(t)=[-0.300\\sin(5t)-0.200\\cos(5t)]\\,\\mathrm{m/s}.</span><p>Thus <span class=\"fl-inline\">v(0)=-0.200\\,\\mathrm{m/s}</span>. The oscillator starts on the positive side and moves toward equilibrium.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Initial-value formula (1), cosine coefficient (1), sine coefficient with units/sign (1).</li><li><b>(b), 3 points:</b> Quadrature setup (1), arithmetic (1), <i>0.0721 m</i> (1).</li><li><b>(c), 3 points:</b> Both coefficient relations (1), correct quadrant (1), phase value (1).</li><li><b>(d), 3 points:</b> Position check (1), velocity check (1), physical direction (1).</li></ul><p><b>Acceptable alternatives:</b> <i>x=Ccos(5t+0.588)</i> is identical. Keeping sine-cosine form after correctly establishing amplitude earns phase credit if the convention is explicit.</p><p><b>Common errors:</b> Adding <i>0.0600</i> and <i>-0.200</i>; omitting division by frequency; choosing positive <i>φ</i> from a one-argument tangent; failing to differentiate for the velocity check.</p>"
 },
 "FRQ-05": {
  "page": 22,
  "why": "<p><b>(a)</b> Multiply <i>mx''=-kx</i> by <i>x'=v</i>:</p><span class=\"fl-display\">mv\\frac{dv}{dt}+kx\\frac{dx}{dt}=0</span><p>This equals the time derivative of <span class=\"fl-inline\">\\tfrac12mv^2+\\tfrac12kx^2</span>, so that sum is constant.</p><p><b>(b)</b> At a turning point the mass is at rest, so the spring stores all the energy. At the center this same energy is entirely kinetic.</p><span class=\"fl-display\">E=\\frac12 (90.0)(0.120)^2\\,\\mathrm{J}=0.648\\,\\mathrm{J}</span><p>The angular frequency is <i>√(90.0/0.400)=15.0 rad s<sup>−1</sup></i>, so <i>v<sub>max</sub>=ω<sub>0</sub>C=1.80 m s<sup>−1</sup></i>.</p><p><b>(c)</b> Subtract the spring energy <span class=\"fl-inline\">kx^2/2</span> from <span class=\"fl-inline\">kC^2/2</span>, then use <span class=\"fl-inline\">k/m=\\omega_0^2</span> in the remaining kinetic energy. Either direction of travel gives the same speed.</p><span class=\"fl-display\">|v|=\\omega_0\\sqrt{C^2-x^2}=15.0\\sqrt{0.120^2-0.0800^2}\\,\\mathrm{m/s}\\approx1.34\\,\\mathrm{m/s}</span><p><b>(d)</b> The values are <i>v=+1.34</i> and <i>-1.34 m s<sup>−1</sup></i>. Energy contains <i>v<sup>2</sup></i>, so it fixes speed but not whether the mass is traveling right or left.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Multiplies by velocity (1), recognizes two total derivatives (1), states conservation (1).</li><li><b>(b), 3 points:</b> Energy (1), angular frequency (1), maximum speed (1).</li><li><b>(c), 3 points:</b> Energy relation (1), substitution (1), <i>1.34 m s<sup>−1</sup></i> (1).</li><li><b>(d), 3 points:</b> Both signs (1), squared-velocity explanation (1), direction interpretation (1).</li></ul><p><b>Acceptable alternatives:</b> Direct substitution of the sinusoidal solution is acceptable for the derivation if every step is shown. Slight rounding differences earn full credit.</p><p><b>Common errors:</b> Using <i>kx<sup>2</sup></i> without one half; reporting only one velocity; using <i>C-x</i> rather than <i>C<sup>2</sup>-x<sup>2</sup></i>; confusing maximum acceleration with maximum speed.</p>"
 },
 "FRQ-06": {
  "page": 23,
  "why": "<p><b>(a)</b> Taking the initial angular position as <i>π/6</i>, the horizontal coordinate is</p><span class=\"fl-display\">x(t)=0.150\\cos(8.00t+\\pi/6)\\,\\mathrm{m}</span><p><b>(b)</b> Apply the chain rule to the cosine projection. Each time derivative contributes a factor of <span class=\"fl-inline\">8.00\\ \\mathrm{s^{-1}}</span>, and the second derivative reverses the sign of the original cosine.</p><span class=\"fl-display\">v=-1.20\\sin(8.00t+\\pi/6)\\,\\mathrm{m/s}</span><span class=\"fl-display\">a=-9.60\\cos(8.00t+\\pi/6)\\,\\mathrm{m/s^2}=-(64\\,\\mathrm s^{-2})x</span><p><b>(c)</b> Using <i>cosπ/6=√(3)/2</i> and <i>sinπ/6=1/2</i>,</p><span class=\"fl-display\">x_0\\approx0.1299\\,\\mathrm{m},\\quad  v_0=-0.600\\,\\mathrm{m/s},\\quad  a_0\\approx-8.31\\,\\mathrm{m/s^2}</span><p><b>(d)</b> The circle represents phase, amplitude, and sinusoidal projection. It provides a geometric construction but does not require a literal hidden point or wheel to exist inside a spring oscillator.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Radius/amplitude (1), angular frequency (1), initial phase sign/convention (1).</li><li><b>(b), 3 points:</b> Velocity (1), acceleration (1), <i>a=-ω<sup>2</sup>x</i> link (1).</li><li><b>(c), 3 points:</b> Correct <i>x<sub>0</sub></i>, <i>v<sub>0</sub></i>, and <i>a<sub>0</sub> 1 each</i>.</li><li><b>(d), 3 points:</b> Phase representation (1), projection insight (1), no literal-mechanism claim (1).</li></ul><p><b>Acceptable alternatives:</b> Measuring the starting angle clockwise changes the phase sign if all evaluated values and direction statements are adjusted consistently.</p><p><b>Common errors:</b> Omitting frequency factors on derivatives; using <i>8</i> rather than <i>64</i> in acceleration; treating circular speed as projected speed at all phases.</p>"
 },
 "FRQ-07": {
  "page": 24,
  "why": "<p><b>(a)</b> With <i>x=Ccosψ</i> and <i>v=-ω<sub>0</sub>Csinψ</i>, squaring normalized expressions and adding gives</p><span class=\"fl-display\">\\frac{x^2}{C^2}+\\frac{v^2}{\\omega_0^2C^2}=1</span><p><b>(b)</b> At phase <i>0</i>: <i>(C,0)</i>. At <i>π/2</i>: <i>(0,-ω<sub>0</sub>C)</i>. At <i>π</i>: <i>(-C,0)</i>. At <i>3π/2</i>: <i>(0,+ω<sub>0</sub>C)</i>.</p><p><b>(c)</b> At <i>(C,0)</i>, acceleration is negative, so <i>v</i> becomes negative. The sequence in part (b) shows clockwise traversal when <i>x</i> is horizontal and <i>v</i> vertical upward.</p><p><b>(d)</b> Multiplying the ellipse equation appropriately gives <span class=\"fl-inline\">\\tfrac12kx^2+\\tfrac12mv^2=E</span>. Larger ellipses mean larger energy. Weak damping removes energy, so successive states spiral inward toward <i>(0,0)</i>.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Correct parameterization (1), elimination (1), ellipse equation (1).</li><li><b>(b), 3 points:</b> All four states (2), signs/axes clear (1).</li><li><b>(c), 3 points:</b> Uses acceleration sign (1), correct direction (1), explanatory link (1).</li><li><b>(d), 3 points:</b> Energy contours (1), size interpretation (1), inward damped spiral (1).</li></ul><p><b>Acceptable alternatives:</b> Reversing the vertical velocity axis reverses the drawn orientation if explicitly labeled. An energy derivation directly from the conservation law is acceptable.</p><p><b>Common errors:</b> Drawing a circle without scaled axes; reversing velocity signs; inferring direction from ellipse geometry alone; calling damping an outward spiral.</p>"
 },
 "FRQ-08": {
  "page": 24,
  "why": "<p><b>(a)</b> The first motion is already a pure cosine with coefficient <span class=\"fl-inline\">5.00\\,\\mathrm{cm}</span>. Apply the cosine difference identity to the second motion. The positive sine term comes from <span class=\"fl-inline\">\\sin(2\\pi/3)&gt;0</span>.</p><span class=\"fl-display\">\\cos(\\omega t-2\\pi/3)=-\\frac12 \\cos\\omega t+\\frac{\\sqrt3}2\\sin\\omega t</span><p>In centimeters the second pair of coefficients is <span class=\"fl-inline\">(-1,\\sqrt3)</span>. Adding the first pair <span class=\"fl-inline\">(5,0)</span> gives the total cosine coefficient <span class=\"fl-inline\">4.00\\,\\mathrm{cm}</span> and sine coefficient <span class=\"fl-inline\">\\sqrt3\\,\\mathrm{cm}\\simeq1.732\\,\\mathrm{cm}</span>.</p><p><b>(b)</b> Use the length of the resultant in the cosine-sine plane. The phase difference changes both components, so simply adding the two amplitudes would overestimate the result.</p><span class=\"fl-display\">C=\\sqrt{4.00^2+(\\sqrt3)^2}\\,\\mathrm{cm}=\\sqrt{19}\\,\\mathrm{cm}\\approx4.36\\,\\mathrm{cm}</span><p><b>(c)</b> In <i>Ccos(ω t-φ)</i>, <i>Ccosφ=4.00</i> and <i>Csinφ=1.732</i>. Therefore</p><span class=\"fl-display\">\\phi\\approx\\arctan(1.732/4.00)\\approx0.409\\,\\mathrm{rad}</span><p><b>(d)</b> Triangle bounds give <i>3.00≤ C≤7.00 cm</i>; <i>4.36 cm</i> fits. The phase separation makes the second phasor partly oppose the first, so the result is less than the in-phase sum.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Correct identity/components (2), combined coefficients (1).</li><li><b>(b), 3 points:</b> Quadrature setup (1), arithmetic (1), <i>4.36 cm</i> (1).</li><li><b>(c), 3 points:</b> Phase relations (1), correct quadrant (1), <i>0.409 rad</i> (1).</li><li><b>(d), 3 points:</b> Both bounds (1), verifies value (1), interference interpretation (1).</li></ul><p><b>Acceptable alternatives:</b> Direct law-of-cosines phasor addition or complex-exponential calculation is acceptable.</p><p><b>Common errors:</b> Using <i>5+2=7</i> regardless of phase; assigning the wrong sine sign; averaging amplitudes; choosing a phase in an inconsistent quadrant.</p>"
 },
 "FRQ-09": {
  "page": 25,
  "why": "<p><b>(a)</b> For angles small compared with one radian, <i>sinθ≈θ</i>, so</p><span class=\"fl-display\">\\theta''+\\frac gL\\theta=0,\\quad \\omega_0=\\sqrt{\\frac gL}</span><p><b>(b)</b> In the small-angle equation the angular frequency is <span class=\"fl-inline\">\\sqrt{g/L}</span>. One full swing through the starting point in the same direction takes <span class=\"fl-inline\">2\\pi</span> radians of phase.</p><span class=\"fl-display\">T_0=2\\pi\\sqrt{\\frac{1.20}{9.81}}\\,\\mathrm{s}\\approx2.20\\,\\mathrm{s}</span><p><b>(c)</b> For positive angle, <i>sinθ&lt;θ</i> at finite amplitude, so the exact restoring acceleration is weaker than the linear model predicts over part of the swing. The motion takes longer and period grows.</p><p><b>(d)</b> Use one bob and fixed measured length, release without push at several randomized amplitudes, record many cycles with a photogate or video, divide elapsed time by cycle count, repeat each amplitude, and compare period trends with timing and angle uncertainties.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> States approximation (1), obtains linear equation (1), identifies frequency (1).</li><li><b>(b), 3 points:</b> Period formula (1), substitution (1), <i>2.20 s</i> (1).</li><li><b>(c), 3 points:</b> Correct sine comparison (1), weaker restoring interpretation (1), longer-period conclusion (1).</li><li><b>(d), 3 points:</b> Amplitude protocol (1), two meaningful controls (1), repeats/uncertainty analysis (1).</li></ul><p><b>Acceptable alternatives:</b> A rotary sensor may replace timing gates. A fit to the exact elliptic-integral prediction is acceptable if the small-angle baseline remains clear.</p><p><b>Common errors:</b> Using degrees directly in a series approximation; claiming period decreases at high amplitude; changing length with amplitude; timing a single swing without repeats.</p>"
 },
 "FRQ-10": {
  "page": 26,
  "why": "<p><b>(a)</b> Differentiate each power of <span class=\"fl-inline\">x</span> and reverse the sign to get the restoring force. The arbitrary additive energy <span class=\"fl-inline\">U_0</span> disappears.</p><span class=\"fl-display\">F=-\\frac{dU}{dx}=-24.0x-160x^3</span><p>with force in newtons when <i>x</i> is in metres.</p><p><b>(b)</b> The linear force is <i>-kx</i>, so <i>k=24.0 N m<sup>−1</sup></i>. Then</p><span class=\"fl-display\">\\omega_0=\\sqrt{\\frac{24.0}{0.300}}\\,\\mathrm{rad/s}\\approx8.94\\,\\mathrm{rad/s}</span><p><b>(c)</b> Set <i>160x<sup>3</sup>=0.10(24.0x)</i> for <i>x&gt;0</i>. Then</p><span class=\"fl-display\">x^2=\\frac{2.40}{160}\\,\\mathrm{m^2}=0.0150\\,\\mathrm{m^2},\\quad  |x|\\approx0.122\\,\\mathrm{m}</span><p><b>(d)</b> Measure force or period at randomized positive and negative amplitudes with repeats. Random noise changes sign irregularly and averages down; a cubic correction creates a systematic magnitude-dependent residual with the predicted odd symmetry and approximately quadratic fractional growth.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Differentiates quadratic (1), quartic (1), applies negative gradient/sign (1).</li><li><b>(b), 3 points:</b> <i>k=24.0</i> (1), frequency setup (1), <i>8.94 rad s<sup>−1</sup></i> (1).</li><li><b>(c), 3 points:</b> Ratio equation (1), solves <i>x<sup>2</sup></i> (1), <i>0.122 m</i> (1).</li><li><b>(d), 3 points:</b> Repeats/randomization (1), residual symmetry or scaling (1), uncertainty distinction (1).</li></ul><p><b>Acceptable alternatives:</b> Fit the full potential or force model with confidence intervals. A period-amplitude test earns credit if its connection to hardening stiffness is explained.</p><p><b>Common errors:</b> Missing the negative force sign; identifying <i>12</i> rather than <i>24</i> as stiffness; comparing energy terms instead of requested force terms; using one data point to claim nonlinearity.</p>"
 },
 "FRQ-11": {
  "page": 27,
  "why": "<p><b>(a)</b> Set the applied force to zero to determine the frequency of free motion. This gives a scale against which to compare the drive at <span class=\"fl-inline\">6.00\\ \\mathrm{rad/s}</span>.</p><span class=\"fl-display\">\\omega_0=\\sqrt{\\frac km}=\\sqrt{\\frac{96.0}{1.50}}\\,\\mathrm{rad/s}=8.00\\,\\mathrm{rad/s}</span><p><b>(b)</b> Try <i>x<sub>p</sub>=Ccos6t</i>. Substitution into <i>mx''+kx=F<sub>0</sub>cos6t</i> gives</p><span class=\"fl-display\">C=\\frac{F_0}{k-m\\omega^2}=\\frac{3.00}{96.0-1.50(36.0)}\\,\\mathrm{m}\\approx0.0714\\,\\mathrm{m}</span><p><b>(c)</b> The denominator is positive, so the particular displacement is in phase with the cosine force in this undamped model.</p><p><b>(d)</b> The static scale is <i>F<sub>0</sub>/k=0.03125 m</i>. The drive lies below but fairly near <i>ω<sub>0</sub></i>, so dynamic amplification above the static value is plausible. As <i>ω→0</i>, the formula reduces exactly to <i>F<sub>0</sub>/k</i>.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Correct ratio (1), square root (1), <i>8.00 rad s<sup>−1</sup></i> (1).</li><li><b>(b), 3 points:</b> Trial/substitution (1), denominator (1), <i>0.0714 m</i> (1).</li><li><b>(c), 3 points:</b> Uses denominator sign (1), in-phase conclusion (1), identifies particular response (1).</li><li><b>(d), 3 points:</b> Static value (1), comparison (1), low-frequency limit (1).</li></ul><p><b>Acceptable alternatives:</b> Writing <i>C=(F<sub>0</sub>/m)/(ω<sub>0</sub><sup>2</sup>-ω<sup>2</sup>)</i> is equivalent. A negative-amplitude phase convention earns full credit when used consistently.</p><p><b>Common errors:</b> Adding <i>mω<sup>2</sup></i> to <i>k</i>; omitting mass in the inertial term; calling <i>C</i> total motion amplitude before initial conditions; interpreting positive denominator as a quarter-cycle phase.</p>"
 },
 "FRQ-12": {
  "page": 28,
  "why": "<p><b>(a)</b> The natural angular frequency is <span class=\"fl-inline\">\\sqrt{k/m}=8.00\\,\\mathrm{rad/s}</span>. Try <span class=\"fl-inline\">x_p=D\\cos(6t)</span> in <span class=\"fl-inline\">m\\ddot x+kx=F</span>. Matching cosine coefficients gives</p><span class=\"fl-display\">D=\\frac{3.00}{96.0-1.50(6.00)^2}\\,\\mathrm m=\\frac1{14}\\,\\mathrm m</span><p>Adding the free oscillation gives</p><span class=\"fl-display\">x=A\\cos8t+B\\sin8t+\\frac1{14}\\cos6t</span><p><b>(b)</b> At <i>t=0</i>, <i>0=A+1/14</i>, so <i>A=-1/14 m</i>. Differentiating and evaluating at zero gives <i>0=8B</i>, so <i>B=0</i>.</p><p><b>(c)</b> Add the forced motion and the free motion with the coefficients fixed by the starting conditions. The two cosines have opposite coefficients but different frequencies.</p><span class=\"fl-display\">x(t)=\\frac1{14}(\\cos6t-\\cos8t)\\,\\mathrm{m}</span><p>At <i>t=0</i> the cosines cancel. Its derivative is <i>(1/14)(-6sin6t+8sin8t)</i>, which also vanishes initially.</p><p><b>(d)</b> The drive creates a frequency-<i>6</i> particular response, while the homogeneous frequency <i>8</i> is required to cancel its initial displacement. In an undamped system that free component persists rather than decaying.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Both homogeneous functions (1), particular value (1), combined form (1).</li><li><b>(b), 3 points:</b> Position condition (1), velocity condition (1), constants (1).</li><li><b>(c), 3 points:</b> Final motion (1), position check (1), velocity check (1).</li><li><b>(d), 3 points:</b> Drive-frequency origin (1), natural-frequency origin (1), undamped persistence (1).</li></ul><p><b>Acceptable alternatives:</b> Decimal coefficients or beat-product form are acceptable. A shifted time origin earns credit if initial conditions are demonstrated.</p><p><b>Common errors:</b> Applying zero initial position to the homogeneous part alone; setting <i>A=0</i>; dropping the natural-frequency term; assuming \"steady state\" means the free term vanishes without damping.</p>"
 },
 "FRQ-13": {
  "page": 29,
  "why": "<p><b>(a)</b> Two checks come from different limits. The free equation gives the natural frequency, while a constant force displaces the spring until <span class=\"fl-inline\">kx=F_0</span>.</p><span class=\"fl-display\">\\omega_0=\\sqrt{25.0/0.250}\\,\\mathrm{rad/s}=10.0\\,\\mathrm{rad/s},\\quad  F_0/k=0.0200\\,\\mathrm{m}</span><p><b>(b)</b> Substitute a trial displacement <span class=\"fl-inline\">C\\cos\\omega t</span> into the undamped driven equation. The acceleration term subtracts <span class=\"fl-inline\">m\\omega^2 C</span> from the spring term <span class=\"fl-inline\">kC</span>, so <span class=\"fl-inline\">(k-m\\omega^2)C=F_0</span>.</p><span class=\"fl-display\">C(2)=\\frac{0.500}{25.0-0.250(2.00)^2}\\,\\mathrm{m}=\\frac{0.500}{24.0}\\,\\mathrm{m}\\approx0.02083\\,\\mathrm{m}</span><p><b>(c)</b> The drive is now above resonance, so the inertial term exceeds the spring term. Keep the sign of the coefficient to determine the phase.</p><span class=\"fl-display\">C(30)=\\frac{0.500}{25.0-0.250(900)}\\,\\mathrm{m}=-0.00250\\,\\mathrm{m}</span><p>The magnitude is <i>2.50 mm</i>, with phase reversal <i>π</i>.</p><p><b>(d)</b> When <i>mω<sup>2</sup>&gt;&gt; k</i>, <i>C≈-F<sub>0</sub>/(mω<sup>2</sup>)</i>. Numerically this gives <i>-0.500/[0.250(900)]=-0.00222 m</i>, within about <i>11%</i> of the exact result; <i>ω=3ω<sub>0</sub></i> is high but not asymptotically infinite.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Frequency (2), static scale (1).</li><li><b>(b), 3 points:</b> Denominator (1), arithmetic (1), <i>0.02083 m</i> (1).</li><li><b>(c), 3 points:</b> Signed coefficient (1), magnitude (1), phase (1).</li><li><b>(d), 3 points:</b> Approximation derivation (1), numerical value (1), comparison/limitation (1).</li></ul><p><b>Acceptable alternatives:</b> Phase may be reported through a positive amplitude multiplying <i>cos(30t-π)</i>. Relative-error calculations with nearby rounding are acceptable.</p><p><b>Common errors:</b> Using ordinary hertz; losing the negative high-frequency sign; treating the approximation as exact; comparing magnitudes without noting phase.</p>"
 },
 "FRQ-14": {
  "page": 29,
  "why": "<p><b>(a)</b> Use <i>cos a-cos b=-2sin[(a+b)/2]sin[(a-b)/2]</i>:</p><span class=\"fl-display\">x(t)=0.0800\\sin(10.00t)\\sin(0.200t)\\,\\mathrm{m}</span><p>The two minus signs from the identity and negative half-difference cancel.</p><p><b>(b)</b> The carrier angular frequency is <i>10.00 rad s<sup>−1</sup></i>. The component difference is <i>0.400 rad s<sup>−1</sup></i>, so</p><span class=\"fl-display\">T_{\\mathrm{beat}}=\\frac{2\\pi}{0.400}\\approx15.7\\ \\mathrm s</span><p><b>(c)</b> Envelope magnitude vanishes when <i>sin0.200t=0</i>, so the first two positive zeros are</p><span class=\"fl-display\">t=\\frac{\\pi}{0.200}\\,\\mathrm{s}\\approx15.7\\,\\mathrm{s},\\quad  t\\approx31.4\\,\\mathrm{s}</span><p><b>(d)</b> The slow factor arises algebraically from interference of the two component phases. The underlying solution still contains only angular frequencies <i>9.80</i> and <i>10.20 rad s<sup>−1</sup></i>; the envelope describes their relative phase.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Correct identity (1), carrier factor (1), envelope factor/amplitude (1).</li><li><b>(b), 3 points:</b> Carrier (1), difference (1), <i>15.7 s</i> (1).</li><li><b>(c), 3 points:</b> Zero condition (1), first time (1), second time (1).</li><li><b>(d), 3 points:</b> Interference explanation (1), names two actual frequencies (1), rejects independent-mode claim (1).</li></ul><p><b>Acceptable alternatives:</b> Defining successive maxima of envelope magnitude gives the same beat period. A global sign change in the product is immaterial.</p><p><b>Common errors:</b> Using the half-difference as the beat angular frequency without accounting for envelope magnitude; reporting <i>2π/10</i>; treating the envelope as a third force.</p>"
 },
 "FRQ-15": {
  "page": 30,
  "why": "<p><b>(a)</b> <i>Ccosω<sub>0</sub>t</i> is homogeneous. Applying <i>d<sup>2</sup>/dt<sup>2</sup>+ω<sub>0</sub><sup>2</sup></i> gives zero for any <i>C</i>, so it cannot equal a nonzero resonant drive.</p><p><b>(b)</b> A suitable particular solution is</p><span class=\"fl-display\">x_p=\\frac{F_0}{2m\\omega_0}t\\sin\\omega_0t</span><p>Differentiating <i>tsinω<sub>0</sub>t</i> twice and adding <i>ω<sub>0</sub><sup>2</sup>tsinω<sub>0</sub>t</i> leaves <i>2ω<sub>0</sub>cosω<sub>0</sub>t</i>. Multiplication by the coefficient yields <i>F<sub>0</sub>/mcosω<sub>0</sub>t</i>.</p><p><b>(c)</b> Read the envelope from the factor multiplying <span class=\"fl-inline\">\\sin\\omega_0t</span> in the growing resonant solution. This gives the amplitude scale at the specified time, even when the sine is between its extrema.</p><span class=\"fl-display\">C_\\mathrm{env}=\\frac{F_0t}{2m\\omega_0}=\\frac{(0.180)(20.0)}{2(0.600)(7.50)}\\,\\mathrm{m}=0.400\\,\\mathrm{m}</span><p><b>(d)</b> Damping dissipates energy, nonlinear stiffness shifts frequency, and finite actuator force or travel saturates. Material failure and finite drive duration also matter. Stop using the linear prediction before displacement reaches a regime where the force law, geometry, or apparatus limits are not validated.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Identifies duplicate homogeneous trial (1), operator gives zero (1), cannot match drive (1).</li><li><b>(b), 3 points:</b> Correct form (1), derivative residual <i>2ω<sub>0</sub>cos</i> (1), coefficient verification (1).</li><li><b>(c), 3 points:</b> Envelope formula (1), substitution (1), <i>0.400 m</i> (1).</li><li><b>(d), 3 points:</b> Three valid mechanisms (2), explicit domain/stop criterion (1).</li></ul><p><b>Acceptable alternatives:</b> Variation of parameters or a near-resonance limiting derivation is acceptable. Any three distinct physical limits earn credit.</p><p><b>Common errors:</b> Dividing by the zero off-resonance denominator; omitting the factor <i>2ω<sub>0</sub></i>; calling the envelope the instantaneous displacement; accepting arbitrarily large extension despite an untested spring law.</p>"
 },
 "FRQ-16": {
  "page": 31,
  "why": "<p><b>(a)</b> Average the product of the simultaneous force and velocity over one period. Only a component of velocity in phase with the force contributes to the mean.</p><span class=\"fl-display\">\\langle P\\rangle=F_0V\\langle\\cos\\omega t\\cos(\\omega t-\\delta)\\rangle</span><p>Using the product identity, the double-frequency term averages to zero and</p><span class=\"fl-display\">\\langle P\\rangle=\\frac12  F_0V\\cos\\delta</span><p><b>(b)</b> At <i>δ=0</i>, the result is <i>+F<sub>0</sub>V/2</i>. At <i>π/2</i>, it is zero. At <i>π</i>, it is <i>-F<sub>0</sub>V/2</i>.</p><p><b>(c)</b> Positive power means net energy flows from driver to oscillator; zero means energy is alternately exchanged with no cycle net; negative means the oscillator returns net energy to the agent represented by the force.</p><p><b>(d)</b> Displacement amplitude does not determine velocity amplitude without frequency and does not determine force-velocity phase. Both quantities and their phase are required for the time-averaged product.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Starts with <i>Fv</i> average (1), product identity/average (1), final formula (1).</li><li><b>(b), 3 points:</b> Correct values at all three phases <i>1 each</i>.</li><li><b>(c), 3 points:</b> Positive, zero, and negative energy-flow interpretations <i>1 each</i>.</li><li><b>(d), 3 points:</b> Mentions velocity magnitude/frequency (1), phase (1), insufficiency conclusion (1).</li></ul><p><b>Acceptable alternatives:</b> Phasor or complex-amplitude derivations are acceptable if the factor <i>1/2</i> convention is handled correctly.</p><p><b>Common errors:</b> Averaging force and velocity separately; using displacement phase in place of velocity phase; declaring zero average power means zero instantaneous work; losing the sign at <i>π</i>.</p>"
 },
 "FRQ-17": {
  "page": 32,
  "why": "<p><b>(a)</b> Measure actuator force and cart displacement versus a common time reference at each frequency. Fit their sinusoidal fundamental components to obtain force amplitude, displacement amplitude, angular frequency, and relative phase after checking waveform residuals.</p><p><b>(b)</b> Begin below resonance, change frequency in randomized or both upward and downward sequences, and wait several measured decay times before recording. Near resonance use finer frequency spacing and longer settling because the transient can be slow.</p><p><b>(c)</b> Calibrate position scale, timing, and force amplitude with independent standards. Repeat each setting. Include sensor noise, force calibration, frequency accuracy, support friction, drift, and fit covariance in uncertainty estimates.</p><p><b>(d)</b> Finite rounded peak and smooth phase turn indicate damping. Amplitude-dependent peak position or harmonics indicate nonlinearity. Order-dependent offset suggests drift or hysteresis. Flattened peaks and clipped waveforms suggest sensor or actuator saturation.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Common time data (1), amplitude extraction (1), phase extraction (1).</li><li><b>(b), 3 points:</b> Settling criterion (1), sweep-order control (1), fine/long near-resonance protocol (1).</li><li><b>(c), 3 points:</b> Calibration (1), repeats (1), at least two uncertainty sources (1).</li><li><b>(d), 3 points:</b> Correctly links at least three distinct residual patterns to mechanisms (3).</li></ul><p><b>Acceptable alternatives:</b> Lock-in detection, photogates, or frequency-domain fitting are acceptable. A carefully interleaved reference-frequency protocol may replace randomized order.</p><p><b>Common errors:</b> Measuring amplitude without phase; sweeping continuously too fast; fitting only a peak height; treating all deviations as random \"human error.\"</p>"
 },
 "FRQ-18": {
  "page": 33,
  "why": "<p><b>(a)</b> Assume the applied forces are known and the displacement readings have independent standard uncertainties of <span class=\"fl-inline\">0.2\\,\\mathrm{mm}</span>. The two low-force ratios are <span class=\"fl-inline\">3.0/0.20=15.0</span> and <span class=\"fl-inline\">6.1/0.40=15.25</span> in <span class=\"fl-inline\">\\mathrm{mm/N}</span>. Fit <span class=\"fl-inline\">x=CF</span> to those two points only. Minimizing <span class=\"fl-inline\">\\sum(x_i-CF_i)^2</span> gives</p><span class=\"fl-display\">C=\\frac{\\sum F_ix_i}{\\sum F_i^2}=\\frac{0.20(3.0)+0.40(6.1)}{0.20^2+0.40^2}\\,\\mathrm{mm/N}=15.2\\,\\mathrm{mm/N}.</span><p>Equal displacement uncertainties make the larger force more informative about the slope. The slope uncertainty is <span class=\"fl-inline\">\\sigma_C=\\sigma_x/\\sqrt{\\sum F_i^2}=0.447\\,\\mathrm{mm/N}</span>.</p><p><b>(b)</b> Predict the two remaining displacements with that fixed slope. Define the signed residual as the measured displacement minus the prediction.</p><span class=\"fl-display\">\\begin{aligned}0.60\\,\\mathrm N:\\quad &amp;8.80-9.12=-0.32\\,\\mathrm{mm},\\\\0.80\\,\\mathrm N:\\quad &amp;10.20-12.16=-1.96\\,\\mathrm{mm}.\\end{aligned}</span><p><b>(c)</b> The reading uncertainty alone would give discrepancies of <span class=\"fl-inline\">1.6</span> and <span class=\"fl-inline\">9.8</span> standard uncertainties. The slope also has uncertainty. Since the two higher-force readings were excluded from the fit, the variance of each residual is the sum of its measurement and prediction variances.</p><span class=\"fl-display\">\\sigma_r(F)=\\sqrt{\\sigma_x^2+F^2\\sigma_C^2}.</span><p>This gives <span class=\"fl-inline\">0.335</span> and <span class=\"fl-inline\">0.410\\,\\mathrm{mm}</span>. The first residual is about <span class=\"fl-inline\">0.96</span> standard uncertainties below zero. The last is about <span class=\"fl-inline\">4.78</span> below zero, strong evidence against the simple linear model with just the stated reading errors. The two residuals share a fitted slope and are correlated.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-1-21-18.svg\" width=\"720\" height=\"642\" alt=\"The low-force measurements define a straight line through zero. At 0.60 newton the measured amplitude is within one standard uncertainty of the prediction. At 0.80 newton it is 1.96 millimeters below the prediction, about 4.78 standard uncertainties.\"></button><figcaption>The first two readings determine the fitted line. The lower panel tests the other two. Its error bars include both the reading uncertainty and the uncertainty of the fitted slope.</figcaption></figure><p><b>Alternative estimate.</b> Giving the two ratios equal weight gives <span class=\"fl-inline\">C=15.125\\,\\mathrm{mm/N}</span>, about <span class=\"fl-inline\">15.1\\,\\mathrm{mm/N}</span>. The predictions become <span class=\"fl-inline\">9.075</span> and <span class=\"fl-inline\">12.10\\,\\mathrm{mm}</span>, with residuals <span class=\"fl-inline\">-0.275</span> and <span class=\"fl-inline\">-1.90\\,\\mathrm{mm}</span>. Both estimates identify the last point as the larger discrepancy.</p><p><b>(d)</b> Repeat the force levels in randomized order to expose slow drift. Measure the delivered force directly to check for actuator saturation. Repeat the sweep at another frequency and track harmonics or an amplitude-dependent period to test for nonlinear stiffness.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Two ratios (1), combined estimate (1), units (1).</li><li><b>(b), 3 points:</b> Two predictions (1), two signed residuals (1), arithmetic clarity (1).</li><li><b>(c), 3 points:</b> Compares with uncertainty (1), nuanced third-point judgment (1), strong fourth-point conclusion (1).</li><li><b>(d), 3 points:</b> Randomized repeat (1), saturation test (1), nonlinear-stiffness test (1).</li></ul><p><b>Acceptable alternatives.</b> Accept a clearly stated average of the low-force ratios and consistently rounded predictions. Credit a comparison with reading uncertainty alone when the student identifies its limits.</p><p><b>Common errors:</b> Fitting all points and then claiming linearity; using unsigned residuals; declaring every nonzero residual significant; proposing more repeats without a mechanism-discriminating change.</p>"
 },
 "FRQ-19": {
  "page": 33,
  "why": "<p><b>(a)</b> Put <i>x<sub>1</sub>=x<sub>2</sub>=q</i>. Either equation becomes</p><span class=\"fl-display\">mq''=-kq</span><p>so <i>ω<sub>+</sub>=√(k/m)</i>.</p><p><b>(b)</b> Put <i>x<sub>1</sub>=q,x<sub>2</sub>=-q</i>. The first equation gives</p><span class=\"fl-display\">mq''=-3kq</span><p>and the second is consistent, so <i>ω<sub>-</sub>=√(3k/m)</i>.</p><p><b>(c)</b> The symmetry patterns are eigenvectors of the coupling relation. Substitution makes both coordinate equations copies of one scalar oscillator equation, so the mode coordinate evolves without mixing into the other pattern.</p><p><b>(d)</b> Equal forces on both masses have the spatial pattern <i>(1,1)</i>, matching the in-phase mode and having zero ideal overlap with the antisymmetric <i>(1,-1)</i> mode. Therefore the in-phase mode is driven more strongly.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> In-phase substitution (1), scalar equation (1), <i>√(k/m)</i> (1).</li><li><b>(b), 3 points:</b> Out-of-phase substitution (1), scalar equation (1), <i>√(3k/m)</i> (1).</li><li><b>(c), 3 points:</b> Symmetry/eigenpattern idea (1), identical scalar equations (1), decoupling statement (1).</li><li><b>(d), 3 points:</b> Identifies in-phase mode (1), overlap/symmetry reason (1), antisymmetric cancellation (1).</li></ul><p><b>Acceptable alternatives:</b> Matrix eigenvalue notation is welcome. Drawing force patterns earns equivalent reasoning credit.</p><p><b>Common errors:</b> Assuming both frequencies equal; missing the center-spring stretch in the antisymmetric mode; claiming frequency match alone guarantees coupling; adding force magnitudes without spatial signs.</p>"
 },
 "FRQ-20": {
  "page": 34,
  "why": "<p><b>(a)</b> The homogeneous response is the natural-frequency motion needed to satisfy the measured initial state. The particular response follows the drive. Their sum must match <i>x<sub>0</sub>,v<sub>0</sub></i>; in a damped system the homogeneous part normally decays.</p><p><b>(b)</b> Near resonance the driver's force has a component in phase with velocity, so it supplies positive average power and amplitude grows. As amplitude rises, dissipative power rises until it balances input, producing a finite long-time level.</p><p><b>(c)</b> A peak-frequency shift with drive amplitude violates an amplitude-independent linear stiffness model. Add a nonlinear restoring term, for example <i>α x<sup>3</sup></i>, and possibly amplitude-dependent damping; then test whether the shift and waveform harmonics follow the extension.</p><p><b>(d)</b> Measure calibrated force and displacement amplitude and phase over randomized frequencies and several drive levels. Fit with parameter covariance, inspect time- and frequency-domain residuals, repeat to measure drift, withhold some trials for prediction, and independently measure free-decay frequency and damping for comparison.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Homogeneous role (1), particular role (1), initial-condition sum/decay (1).</li><li><b>(b), 3 points:</b> Positive-power phase (1), growth (1), input-loss balance (1).</li><li><b>(c), 3 points:</b> Identifies failed linear prediction (1), suitable nonlinear term (1), testable consequence (1).</li><li><b>(d), 3 points:</b> Amplitude/phase multi-level data (1), uncertainty/residual/withheld prediction (1), independent free-decay check (1).</li></ul><p><b>Acceptable alternatives:</b> A nonlinear pendulum or piecewise spring model may replace the cubic law if it predicts the observed shift. Bayesian or frequentist uncertainty analyses are both acceptable.</p><p><b>Common errors:</b> Calling the plateau energy conservation without damping; applying initial conditions only to one component; changing stiffness ad hoc at every point; judging adequacy from a smooth curve alone.</p>"
 }
});
