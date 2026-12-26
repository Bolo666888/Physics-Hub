Feynman.add('1-24', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 3,
  "why": "<p>Write the peak phasor as <span class=\"fl-inline\">\\hat A=|\\hat A|e^{i\\theta}</span>. The physical signal is <span class=\"fl-inline\">|\\hat A|\\cos(\\omega t+\\theta)</span>. Square the real signal first,</p><span class=\"fl-display\">A(t)^2=\\tfrac12|\\hat A|^2[1+\\cos(2\\omega t+2\\theta)].</span><p>Only the constant part survives a full cycle. Thus <span class=\"fl-inline\">\\langle A^2\\rangle=|\\hat A|^2/2</span> and <span class=\"fl-inline\">A_{\\rm rms}=|\\hat A|/\\sqrt2</span>. Taking the real part after squaring the complex exponential would miss the constant term.</p>",
  "other": {
   "A": "<p><i>|Â|</i> is the peak amplitude, not the rms amplitude; using its square without the factor <i>1/2</i> doubles the mean square.</p>",
   "B": "<p>The sinusoid itself averages to zero, but its square is nonnegative and has a nonzero mean.</p>",
   "D": "<p>A factor <i>1/4</i> would correspond to incorrectly halving the peak amplitude before squaring.</p>"
  }
 },
 "MCQ-02": {
  "answer": "B",
  "page": 3,
  "why": "<p>If <span class=\"fl-inline\">z=\\hat A e^{i\\omega t}</span>, then </p><span class=\"fl-display\">(\\operatorname{Re}z)^2=\\tfrac14\\left(z^2+2zz^*+(z^*)^2\\right)</span><p> The middle term supplies the constant contribution whose average is <span class=\"fl-inline\">|\\hat A|^2/2</span>, whereas <i>Re(z<sup>2</sup>)</i> averages to zero.</p><p>The safe order is: construct the physical real signal, square it, and then average. An equivalent phasor identity may be used only if the complex conjugate is retained.</p>",
  "other": {
   "A": "<p>A complex square generally contains both real and imaginary parts; it is not automatically a physical real observable.</p>",
   "C": "<p>Squaring changes the dimensions in the expected way for either a real or complex quantity; dimensional change is not the problem.</p>",
   "D": "<p>Taking the real part selects the physical sinusoid and does not automatically halve its peak amplitude.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 3,
  "why": "<p>The loss rate is <span class=\"fl-inline\">c\\dot x^2</span>. Since the velocity has peak magnitude <i>ω x<sub>0</sub></i>, its mean square is <i>ω<sup>2</sup>x<sub>0</sub><sup>2</sup>/2</i>, giving <span class=\"fl-inline\">\\langle P\\rangle=c\\langle\\dot x^2\\rangle=\\tfrac12 c\\omega^2 x_0^2</span>.</p><p>In a steady state, the drive supplies this same average power because the stored energy returns to its original value after each cycle.</p>",
  "other": {
   "B": "<p>It is linear in both peak speed and amplitude and therefore lacks the squared-velocity dependence of viscous dissipation.</p>",
   "C": "<p>It omits the two powers of angular frequency required when <span class=\"fl-inline\">\\dot x</span> is squared.</p>",
   "D": "<p>It uses the correct dependencies but treats a peak-square value as an average; <span class=\"fl-inline\">\\langle\\sin^2\\omega t\\rangle=1/2</span>.</p>"
  }
 },
 "MCQ-04": {
  "answer": "D",
  "page": 3,
  "why": "<p>Over a full cycle <span class=\"fl-inline\">\\langle x^2\\rangle=x_0^2/2</span> and <span class=\"fl-inline\">\\langle\\dot x^2\\rangle=\\omega^2x_0^2/2</span>. Multiply by <span class=\"fl-inline\">k/2</span> and <span class=\"fl-inline\">m/2</span>, respectively, and add the two energies.</p><span class=\"fl-display\">\\langle E\\rangle=\\tfrac14m(\\omega^2+\\omega_0^2)x_0^2.</span><p>Their ratio <span class=\"fl-inline\">\\langle K\\rangle/\\langle U\\rangle=\\omega^2/\\omega_0^2</span> equals one at resonance. In driven motion away from resonance the two means differ.</p>",
  "other": {
   "A": "<p>It equals the maximum spring energy and ignores the time average as well as the kinetic contribution.</p>",
   "B": "<p>It equals the maximum kinetic energy and ignores the time average as well as the spring contribution.</p>",
   "C": "<p>It adds the two peak energy expressions but fails to multiply each by <span class=\"fl-inline\">\\langle\\sin^2\\omega t\\rangle=\\langle\\cos^2\\omega t\\rangle=1/2</span>.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 4,
  "why": "<p>The dissipated work per cycle is <span class=\"fl-inline\">W_{\\rm cycle}=\\langle P\\rangle(2\\pi/\\omega)</span>, so <span class=\"fl-inline\">Q=\\omega\\langle E\\rangle/\\langle P\\rangle</span>. Use <span class=\"fl-inline\">\\langle P\\rangle=c\\omega^2x_0^2/2</span> and the mean kinetic plus spring energy to get</p><span class=\"fl-display\">Q=\\frac{m(\\omega^2+\\omega_0^2)}{2c\\omega}</span><span class=\"fl-display\">=\\frac{\\omega^2+\\omega_0^2}{2\\gamma\\omega}.</span><p>At resonance this gives <span class=\"fl-inline\">Q=\\omega_0/\\gamma=m\\omega_0/c</span>. With <span class=\"fl-inline\">\\gamma=2\\beta</span> the same resonant result is <span class=\"fl-inline\">\\omega_0/(2\\beta)</span>.</p>",
  "other": {
   "A": "<p>It is one half of the resonant result and contains no dependence on the actual drive frequency, so it cannot be the general expression.</p>",
   "C": "<p>It is the reciprocal of the correct quality factor; it grows with loss instead of shrinking with loss.</p>",
   "D": "<p>Stored kinetic and potential energies add, so the numerator contains a sum, not their frequency-squared difference.</p>"
  }
 },
 "MCQ-06": {
  "answer": "C",
  "page": 4,
  "why": "<p>Differentiating gives <span class=\"fl-inline\">v=-A\\omega_0\\sin(\\omega_0t)</span>. The kinetic energy depends on speed squared, so</p><span class=\"fl-display\">K=\\frac{mA^2\\omega_0^2}{4}\\left[1-\\cos(2\\omega_0t)\\right].</span><p>The constant part is half the total energy. The oscillatory part reaches a maximum on each passage through equilibrium, twice per displacement cycle. The potential energy has the same mean and an opposite oscillatory part.</p>",
  "other": {
   "A": "<p>The kinetic energy repeats in half the displacement <b>period</b>. The shorter period doubles the frequency.</p>",
   "B": "<p>Opposite velocities give equal kinetic energy, so a full displacement cycle contains two equal energy cycles.</p>",
   "D": "<p>The total mechanical energy is constant. The kinetic part varies from zero at each turning point to the full energy at equilibrium.</p>"
  }
 },
 "MCQ-07": {
  "answer": "D",
  "page": 4,
  "why": "<p>Subtract the spring energy from the conserved total to obtain the kinetic energy. For amplitude <span class=\"fl-inline\">A</span> at any interior point <span class=\"fl-inline\">|x|&lt;A</span>,</p><span class=\"fl-display\">\\tfrac12mv^2=\\tfrac12k(A^2-x^2),</span><span class=\"fl-display\">v=\\pm\\sqrt{\\frac km(A^2-x^2)}.</span><p>The mass passes this point going in both directions each cycle. Its phase or a nearby position measurement identifies which velocity sign applies.</p>",
  "other": {
   "A": "<p>The known values <span class=\"fl-inline\">m,k,A,x</span> give the kinetic energy by subtraction. Even exact values leave two possible signs for the velocity.</p>",
   "B": "<p>Energy is nonnegative and constant in the ideal model.</p>",
   "C": "<p>Displacement is signed. The mass can cross the same positive displacement once going outward and once returning.</p>"
  }
 },
 "MCQ-08": {
  "answer": "A",
  "page": 5,
  "why": "<p>Constant quadratic energy becomes an ellipse in scaled <i>x,v</i> coordinates.</p><p>Damping turns nested constant-energy ellipses into an inward spiral.</p>",
  "other": {
   "B": "<p>A straight decay is not ideal periodic motion.</p>",
   "C": "<p>An outward spiral would require energy gain.</p>",
   "D": "<p>Constant power does not define the trajectory.</p>"
  }
 },
 "MCQ-09": {
  "answer": "C",
  "page": 5,
  "why": "<p>Multiply the equation by <span class=\"fl-inline\">\\dot x=v</span>. The inertial and elastic terms become the rates of change of the kinetic and spring energies.</p><span class=\"fl-display\">\\frac{d}{dt}\\left(\\tfrac12mv^2+\\tfrac12kx^2\\right)=-cv^2.</span><p>The rate is nonpositive for <span class=\"fl-inline\">c&gt;0</span>. At a turning point the drag briefly removes no energy because the velocity vanishes.</p>",
  "other": {
   "A": "<p>Positive damping cannot systematically add energy.</p>",
   "B": "<p>Viscous loss depends on speed, not displacement.</p>",
   "D": "<p>Only the undamped model conserves mechanical energy.</p>"
  }
 },
 "MCQ-10": {
  "answer": "D",
  "page": 5,
  "why": "<p>In the viscous law <span class=\"fl-inline\">F_d=-cv</span>, solve for the magnitude of the coefficient by dividing force by speed.</p><span class=\"fl-display\">[c]=\\mathrm{N\\,s/m}=\\mathrm{kg/s}.</span><p>This also ensures <span class=\"fl-inline\">c/m</span> has the reciprocal-time units needed for exponential decay.</p>",
  "other": {
   "A": "<p>A coefficient with units <span class=\"fl-inline\">\\mathrm{N/m}</span> multiplies a displacement in Hooke's law. Here the factor being multiplied is velocity.</p>",
   "B": "<p>These units describe momentum. A damping force divided by speed has units of mass per time.</p>",
   "C": "<p>These are not force divided by velocity.</p>"
  }
 },
 "MCQ-11": {
  "answer": "A",
  "page": 5,
  "why": "<p>For a trial motion <span class=\"fl-inline\">x=e^{rt}</span>, the first derivative is <span class=\"fl-inline\">rx</span> and the second is <span class=\"fl-inline\">r^2x</span>. Substitute into the normalized damped oscillator equation.</p><span class=\"fl-display\">(r^2+2\\beta r+\\omega_0^2)e^{rt}=0.</span><p>The exponential never vanishes, so its coefficient must be zero. Each term in that coefficient has units of inverse time squared.</p>",
  "other": {
   "B": "<p>A second-order equation requires a quadratic characteristic equation.</p>",
   "C": "<p>Its signs imply growth rather than passive decay.</p>",
   "D": "<p>The term <span class=\"fl-inline\">2\\beta</span> has units of inverse time, so it cannot be added directly to <span class=\"fl-inline\">r^2</span>. The derivative contributes the missing factor <span class=\"fl-inline\">r</span>.</p>"
  }
 },
 "MCQ-12": {
  "answer": "B",
  "page": 5,
  "why": "<p>Divide <span class=\"fl-inline\">m\\ddot x+c\\dot x+kx=0</span> by <span class=\"fl-inline\">m</span> and compare it with the normalized form</p><span class=\"fl-display\">\\ddot x+2\\beta\\dot x+\\omega_0^2x=0.</span><p>Matching the first-derivative coefficient gives <span class=\"fl-inline\">2\\beta=c/m</span>. Thus <span class=\"fl-inline\">\\beta=c/(2m)</span> is the amplitude decay rate for free underdamped motion.</p>",
  "other": {
   "A": "<p>The coefficient of velocity is <span class=\"fl-inline\">2\\beta</span> after division by mass. Completing the square in <span class=\"fl-inline\">s^2+(c/m)s+k/m</span> gives the real root part <span class=\"fl-inline\">-c/(2m)</span>.</p>",
   "C": "<p>The rate <span class=\"fl-inline\">k/c</span> approximates the slow decay of a strongly overdamped system when the inertial term can be neglected.</p>",
   "D": "<p>This is the undamped natural angular frequency. It stays finite as <span class=\"fl-inline\">c</span> goes to zero, while the decay rate vanishes.</p>"
  }
 },
 "MCQ-13": {
  "answer": "C",
  "page": 6,
  "why": "<p>Substitute <span class=\"fl-inline\">x=e^{st}</span> into the normalized equation to obtain the roots</p><span class=\"fl-display\">s=-\\beta\\pm\\sqrt{\\beta^2-\\omega_0^2}.</span><p>A negative discriminant produces complex conjugate roots. Their common real part <span class=\"fl-inline\">-\\beta</span> controls decay, and <span class=\"fl-inline\">\\sqrt{\\omega_0^2-\\beta^2}</span> is the nonzero oscillation frequency.</p>",
  "other": {
   "A": "<p>This produces two real roots and overdamping.</p>",
   "B": "<p>Equality gives a repeated real root. The solution contains <span class=\"fl-inline\">te^{-\\beta t}</span> instead of an oscillatory factor.</p>",
   "D": "<p>At <span class=\"fl-inline\">\\beta=0.8\\omega_0</span> the damped frequency is still <span class=\"fl-inline\">0.6\\omega_0</span>. An oscillation persists even above the proposed threshold.</p>"
  }
 },
 "MCQ-14": {
  "answer": "D",
  "page": 6,
  "why": "<p>Complete the square in the characteristic equation. For <span class=\"fl-inline\">0&lt;\\beta&lt;\\omega_0</span> the right side is negative.</p><span class=\"fl-display\">(r+\\beta)^2=-(\\omega_0^2-\\beta^2),</span><span class=\"fl-display\">r=-\\beta\\pm i\\sqrt{\\omega_0^2-\\beta^2}.</span><p>The positive magnitude of the imaginary part is the oscillation frequency <span class=\"fl-inline\">\\omega_d</span>. It tends to <span class=\"fl-inline\">\\omega_0</span> for negligible damping and to zero at critical damping.</p>",
  "other": {
   "A": "<p>Damping lowers rather than raises the ring frequency.</p>",
   "B": "<p>At critical damping this expression tends to <span class=\"fl-inline\">2\\omega_0</span>, even though the oscillatory part must disappear.</p>",
   "C": "<p>For <span class=\"fl-inline\">\\beta=0.6\\omega_0</span> the imaginary root magnitude is <span class=\"fl-inline\">0.8\\omega_0</span>. Linear subtraction would give only <span class=\"fl-inline\">0.4\\omega_0</span>.</p>"
  }
 },
 "MCQ-15": {
  "answer": "A",
  "page": 6,
  "why": "<p>A trial <span class=\"fl-inline\">x=e^{rt}</span> gives the quadratic <span class=\"fl-inline\">mr^2+cr+k=0</span>. At the boundary between real and complex roots, its discriminant vanishes and both roots equal <span class=\"fl-inline\">-\\omega_0</span>. The general solution still needs two constants.</p><span class=\"fl-display\">x(t)=(C+Dt)e^{-\\omega_0t}.</span><p>The second term makes an independent initial velocity possible.</p>",
  "other": {
   "B": "<p>Pure imaginary roots describe no damping.</p>",
   "C": "<p>A positive root would be unstable.</p>",
   "D": "<p>Critical damping can occur with positive stiffness.</p>"
  }
 },
 "MCQ-16": {
  "answer": "B",
  "page": 6,
  "why": "<p>Set the discriminant of <span class=\"fl-inline\">mr^2+cr+k=0</span> to zero. For positive mass and stiffness select the positive damping coefficient.</p><span class=\"fl-display\">c_{\\rm crit}^2=4mk,\\qquad c_{\\rm crit}=2\\sqrt{mk}.</span><p>This also gives <span class=\"fl-inline\">c_{\\rm crit}/(2m)=\\sqrt{k/m}=\\omega_0</span>. The units are <span class=\"fl-inline\">\\mathrm{kg/s}</span> as required for force per unit velocity.</p>",
  "other": {
   "A": "<p>It is half the required value.</p>",
   "C": "<p>Since <span class=\"fl-inline\">m/k=1/\\omega_0^2</span>, this choice has units of time squared.</p>",
   "D": "<p>The factor <span class=\"fl-inline\">k/(2m)</span> has units of inverse time squared. A damping coefficient must have units of mass per time.</p>"
  }
 },
 "MCQ-17": {
  "answer": "D",
  "page": 7,
  "why": "<p>In the overdamped case <span class=\"fl-inline\">\\beta&gt;\\omega_0&gt;0</span>, set <span class=\"fl-inline\">d=\\sqrt{\\beta^2-\\omega_0^2}</span>. Because <span class=\"fl-inline\">0&lt;d&lt;\\beta</span>, both roots <span class=\"fl-inline\">-\\beta\\pm d</span> are negative and real. Thus</p><span class=\"fl-display\">x(t)=Ae^{(-\\beta+d)t}+Be^{(-\\beta-d)t}.</span><p>The initial displacement fixes <span class=\"fl-inline\">A+B</span> and the initial velocity fixes a second combination. Special initial data can suppress one of the two terms.</p>",
  "other": {
   "A": "<p>With positive damping, the energy decreases whenever the mass is moving. A sinusoid with fixed amplitude would return to the same energy on every cycle.</p>",
   "B": "<p>Positive passive parameters give negative roots.</p>",
   "C": "<p>A decaying sinusoid requires a pair of roots with nonzero imaginary parts. Overdamped motion has two real decay rates.</p>"
  }
 },
 "MCQ-18": {
  "answer": "B",
  "page": 7,
  "why": "<p>For <span class=\"fl-inline\">\\beta=c/(2m)\\gg\\omega_0</span>, rationalize the difference in the slow root to expose its scale.</p><span class=\"fl-display\">r_s=-\\frac{\\omega_0^2}{\\beta+\\sqrt{\\beta^2-\\omega_0^2}}</span><span class=\"fl-display\">\\approx-\\frac{\\omega_0^2}{2\\beta}=-\\frac kc.</span><p>If the initial conditions excite this mode, the long return time is roughly <span class=\"fl-inline\">c/k</span>. More drag therefore lengthens the late part of the return.</p>",
  "other": {
   "A": "<p>Damping does not change positive stiffness into negative stiffness.</p>",
   "C": "<p>Real roots do not restore sinusoidal ringing.</p>",
   "D": "<p>With no drive the mechanical energy obeys <span class=\"fl-inline\">\\dot E=-c\\dot x^2\\le0</span>. A long, slow approach to equilibrium is possible even while energy continually decreases.</p>"
  }
 },
 "MCQ-19": {
  "answer": "A",
  "page": 7,
  "why": "<p>Differentiate the exponential envelope as well as the oscillating bracket. At zero the cosine is one and the sine vanishes, leaving</p><span class=\"fl-display\">v(0)=-\\beta C+\\omega_dD.</span><p>To start at rest the sine term must cancel the initial slope of the envelope. Thus <span class=\"fl-inline\">D=\\beta C/\\omega_d</span>.</p>",
  "other": {
   "B": "<p>It would leave the envelope's negative initial slope uncompensated.</p>",
   "C": "<p>This expression has units of length, but its negative sign makes the initial velocity more negative. Both derivative terms would point the same way.</p>",
   "D": "<p>It violates the stated initial displacement.</p><p>\"Released from rest\" does not always mean a pure decaying cosine.</p>"
  }
 },
 "MCQ-20": {
  "answer": "D",
  "page": 7,
  "why": "<p>Write the free motion as <span class=\"fl-inline\">x=Ae^{-\\beta t}\\cos(\\omega_dt+\\phi)</span> with <span class=\"fl-inline\">A&gt;0</span>. Since the absolute cosine never exceeds one,</p><span class=\"fl-display\">|x(t)|\\le Ae^{-\\beta t}.</span><p>A displacement extremum requires <span class=\"fl-inline\">\\dot x=0</span>, giving <span class=\"fl-inline\">\\tan(\\omega_dt+\\phi)=-\\beta/\\omega_d</span>. The extrema therefore occur slightly away from the times when the cosine itself is at an extreme.</p>",
  "other": {
   "A": "<p>The waveform oscillates between the two bounds.</p>",
   "B": "<p>After one damped period <span class=\"fl-inline\">T_d</span> both displacement and velocity acquire the factor <span class=\"fl-inline\">e^{-\\beta T_d}</span>. The quadratic mechanical energy acquires its square.</p>",
   "C": "<p>Phase and coefficient mixture affect peak timing.</p>"
  }
 },
 "MCQ-21": {
  "answer": "B",
  "page": 8,
  "why": "<p>Over <span class=\"fl-inline\">N</span> full periods <span class=\"fl-inline\">T_d</span>, same-sign peak magnitudes fall by a factor <span class=\"fl-inline\">e^{-\\beta NT_d}</span>. Taking the logarithm of the earlier magnitude divided by the later one gives <span class=\"fl-inline\">N\\beta T_d</span>. The loss per cycle is therefore</p><span class=\"fl-display\">\\Lambda=\\frac1N\\ln\\left|\\frac{x_n}{x_{n+N}}\\right|=\\beta T_d.</span><p>Several cycles can separate the readings more clearly, provided the later peak stays above the noise.</p>",
  "other": {
   "A": "<p>It multiplies rather than averages the log loss per cycle.</p>",
   "C": "<p>Linear differences depend on amplitude scale.</p>",
   "D": "<p>With <span class=\"fl-inline\">N=1</span> this gives zero regardless of how much the peak decays. It takes the logarithm of the cycle count instead of the amplitude ratio.</p>"
  }
 },
 "MCQ-22": {
  "answer": "C",
  "page": 8,
  "why": "<p>For weak damping the energy envelope falls as <span class=\"fl-inline\">e^{-2\\beta t}</span>. Over <span class=\"fl-inline\">T\\simeq2\\pi/\\omega_0</span> the fractional loss is <span class=\"fl-inline\">1-e^{-2\\beta T}\\simeq2\\beta T</span>. Hence</p><span class=\"fl-display\">Q\\simeq\\frac{2\\pi}{2\\beta T}\\simeq\\frac{\\omega_0}{2\\beta}.</span><p>The ratio is dimensionless. Less damping means smaller loss per cycle and a larger <span class=\"fl-inline\">Q</span>.</p>",
  "other": {
   "A": "<p>It is the inverse <i>Q</i>-like fractional rate.</p>",
   "B": "<p>It also inverts the dependence and misses two.</p>",
   "D": "<p>Multiplying two rates produces inverse seconds squared. The ratio of stored energy to energy lost per cycle must be dimensionless.</p>"
  }
 },
 "MCQ-23": {
  "answer": "A",
  "page": 8,
  "why": "<p>For the same natural frequency, a larger <span class=\"fl-inline\">Q</span> means less fractional energy loss per cycle. The amplitude time constant is <span class=\"fl-inline\">1/\\beta=2Q/\\omega_0</span>, so the oscillator completes roughly <span class=\"fl-inline\">Q/\\pi</span> cycles before its amplitude falls to <span class=\"fl-inline\">1/e</span> of the initial envelope.</p>",
  "other": {
   "B": "<p>High <i>Q</i> concerns slow loss of stored energy.</p>",
   "C": "<p>A high quality factor means many oscillations per decay time. A fast monotonic return would require a different damping regime.</p>",
   "D": "<p><i>Q</i> is a ratio and does not alone set frequency.</p>"
  }
 },
 "MCQ-24": {
  "answer": "D",
  "page": 8,
  "why": "<p>At corresponding turning points all the energy is in the spring. Its value is proportional to the square of the peak displacement.</p><span class=\"fl-display\">\\frac{E_{n+1}}{E_n}=\\left(e^{-\\beta T_d}\\right)^2=e^{-2\\beta T_d}.</span><p>Thus the energy envelope decays twice as fast as the amplitude envelope, with time constant <span class=\"fl-inline\">1/(2\\beta)</span>. The instantaneous energy between peaks need not be a pure exponential.</p>",
  "other": {
   "A": "<p>It decays more slowly than amplitude.</p>",
   "B": "<p>A growing envelope would imply that some mechanism continuously supplies energy. Viscous damping in a free oscillator only removes it.</p>",
   "C": "<p>Over a complete cycle the integral of <span class=\"fl-inline\">c\\dot x^2</span> is positive for nonzero motion and positive damping. Successive turning points therefore have less stored energy.</p>"
  }
 },
 "MCQ-25": {
  "answer": "B",
  "page": 8,
  "why": "<p>Integrate the capacitor and inductor laws over a short interval straddling the switch.</p><span class=\"fl-display\">\\Delta v_C=\\frac1C\\int i_C\\,dt,</span><span class=\"fl-display\">\\Delta i_L=\\frac1L\\int v_L\\,dt.</span><p>If the current and voltage stay bounded, both integrals vanish as the interval shrinks. An impulsive source could give a finite integral and would violate the assumption.</p>",
  "other": {
   "A": "<p>A resistor stores no state, so its voltage and current may jump.</p>",
   "C": "<p>Capacitor current and inductor voltage may change abruptly.</p>",
   "D": "<p>Loop constraints often require some variables to jump.</p>"
  }
 },
 "MCQ-26": {
  "answer": "C",
  "page": 9,
  "why": "<p>In the series loop, write the voltage law in terms of capacitor charge <span class=\"fl-inline\">q</span>.</p><span class=\"fl-display\">L\\ddot q+R\\dot q+q/C=V(t).</span><p>Compare the derivative orders with <span class=\"fl-inline\">m\\ddot x+c\\dot x+kx=F(t)</span>. Charge corresponds to <span class=\"fl-inline\">x</span>, and capacitor energy <span class=\"fl-inline\">q^2/(2C)</span> has the same form as spring energy <span class=\"fl-inline\">kx^2/2</span>.</p>",
  "other": {
   "A": "<p>Source voltage maps to generalized force.</p>",
   "B": "<p>The resistor contributes the term <span class=\"fl-inline\">R\\dot q</span>. Its coefficient maps to mechanical damping, while <span class=\"fl-inline\">q</span> is the coordinate being differentiated.</p>",
   "D": "<p>Current, the derivative of charge, maps to velocity.</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 9,
  "why": "<p>For charge <span class=\"fl-inline\">q</span> the source-free series loop gives <span class=\"fl-inline\">L\\ddot q+R\\dot q+q/C=0</span>. Divide by <span class=\"fl-inline\">L</span> and compare with the standard equation <span class=\"fl-inline\">\\ddot q+2\\alpha\\dot q+\\omega_0^2q=0</span>.</p><span class=\"fl-display\">2\\alpha=\\frac RL,\\qquad \\alpha=\\frac R{2L}.</span><p>In the underdamped case the amplitude falls as <span class=\"fl-inline\">e^{-\\alpha t}</span>. The time constant is <span class=\"fl-inline\">2L/R</span>.</p>",
  "other": {
   "B": "<p>It has time units rather than inverse time.</p>",
   "C": "<p>This has the right units and applies to the voltage in a parallel RLC circuit. The series charge equation instead pairs the resistance with the inductance.</p>",
   "D": "<p>It is twice the amplitude decay rate.</p>"
  }
 },
 "MCQ-28": {
  "answer": "D",
  "page": 9,
  "why": "<p>At critical damping the two characteristic roots coincide, so <span class=\"fl-inline\">(R/2L)^2=1/(LC)</span>. Multiply by <span class=\"fl-inline\">4L^2</span> and take the positive root.</p><span class=\"fl-display\">R_{\\rm crit}=2\\sqrt{\\frac LC}.</span><p>The resistance in this condition includes every series loss represented by the model, including the source and winding resistances.</p>",
  "other": {
   "A": "<p>Since <span class=\"fl-inline\">\\omega_0=1/\\sqrt{LC}</span>, the product's square root has units of seconds. The critical resistance needs <span class=\"fl-inline\">L</span> divided by a time.</p>",
   "B": "<p>It has inverse-time units, not ohms.</p>",
   "C": "<p>It misses a factor of four relative to the stated form.</p>"
  }
 },
 "MCQ-29": {
  "answer": "B",
  "page": 9,
  "why": "<p>Write the zero-input equation as <span class=\"fl-inline\">\\ddot q+2\\alpha\\dot q+q/(LC)=0</span>. The roots are</p><span class=\"fl-display\">s_\\pm=-\\alpha\\pm i\\sqrt{1/(LC)-\\alpha^2}.</span><p>The square root is nonzero and real in this range. The imaginary parts give oscillation and the negative real part gives decay.</p>",
  "other": {
   "A": "<p>Both roots have real part <span class=\"fl-inline\">-\\alpha&lt;0</span>, so the envelope shrinks with time.</p>",
   "C": "<p>At critical damping the two roots coincide. The strict inequality instead leaves two distinct complex roots.</p>",
   "D": "<p>The capacitor and inductor both store energy. The homogeneous equation still has two independent solutions.</p>"
  }
 },
 "MCQ-30": {
  "answer": "A",
  "page": 10,
  "why": "<p>The full half-power bandwidth of a series circuit is <span class=\"fl-inline\">\\Delta\\omega=R/L</span>. Divide the resonance angular frequency by that width.</p><span class=\"fl-display\">Q=\\frac{\\omega_0}{\\Delta\\omega}=\\frac{\\omega_0 L}{R}.</span><p>For example, <span class=\"fl-inline\">L=0.10\\ \\mathrm H</span>, <span class=\"fl-inline\">C=10\\ \\mu\\mathrm F</span> and <span class=\"fl-inline\">R=20\\ \\Omega</span> give <span class=\"fl-inline\">\\omega_0=1000\\ \\mathrm{rad/s}</span> and <span class=\"fl-inline\">\\Delta\\omega=200\\ \\mathrm{rad/s}</span>, so <span class=\"fl-inline\">Q=5</span>. The same ratio follows in hertz if both frequencies are converted.</p>",
  "other": {
   "B": "<p>This is the fractional bandwidth <span class=\"fl-inline\">\\Delta\\omega/\\omega_0</span>. It increases when the resistance broadens the peak, whereas <span class=\"fl-inline\">Q</span> decreases.</p>",
   "C": "<p>The factor of two belongs in the relation between the amplitude decay rate and the bandwidth. The full bandwidth is already <span class=\"fl-inline\">2\\alpha=R/L</span>.</p>",
   "D": "<p>Both the numerator and bandwidth are angular frequencies. Converting only the bandwidth to hertz introduces an extra factor of <span class=\"fl-inline\">2\\pi</span>.</p>"
  }
 },
 "MCQ-31": {
  "answer": "C",
  "page": 10,
  "why": "<p>Hold <span class=\"fl-inline\">L</span> and <span class=\"fl-inline\">C</span> fixed. The envelope is <span class=\"fl-inline\">e^{-Rt/(2L)}</span>, so increasing <span class=\"fl-inline\">R</span> makes it decay faster. At the same time <span class=\"fl-inline\">Q=\\omega_0L/R</span> falls since <span class=\"fl-inline\">\\omega_0=1/\\sqrt{LC}</span> stays fixed. The oscillatory response disappears at critical damping.</p>",
  "other": {
   "A": "<p>Resistance increases loss, lowering both <i>Q</i> and overshoot.</p>",
   "B": "<p>Envelope decay rate is proportional to total <i>R</i>.</p>",
   "D": "<p>The oscillation frequency <span class=\"fl-inline\">\\sqrt{\\omega_0^2-(R/2L)^2}</span> decreases as <span class=\"fl-inline\">R</span> increases. It reaches zero at the critical boundary.</p>"
  }
 },
 "MCQ-32": {
  "answer": "D",
  "page": 10,
  "why": "<p>The slow root of <span class=\"fl-inline\">Ls^2+Rs+1/C=0</span> becomes small for large <span class=\"fl-inline\">R</span>. Balancing the two terms that still matter gives</p><span class=\"fl-display\">Rs+\\frac1C\\approx0,\\qquad s\\approx-\\frac1{RC}.</span><p>The late settling time is then approximately <span class=\"fl-inline\">RC</span>. Increasing the resistance reduces the current available to redistribute charge and extends this slow tail.</p>",
  "other": {
   "A": "<p>More positive resistance does not recreate complex roots.</p>",
   "B": "<p>A finite voltage gives a finite current slope through <span class=\"fl-inline\">V_L=L\\,dI/dt</span>. Increasing a finite resistor cannot produce a jump in the inductor current.</p>",
   "C": "<p>The two real roots sum to <span class=\"fl-inline\">-R/L&lt;0</span> and have positive product <span class=\"fl-inline\">1/(LC)</span>. Both must therefore be negative.</p>"
  }
 },
 "MCQ-33": {
  "answer": "A",
  "page": 10,
  "why": "<p>For positive resistance the free response dies away. At long times the capacitor current <span class=\"fl-inline\">C\\,dV_C/dt</span> vanishes, so the resistor drop <span class=\"fl-inline\">RI</span> and inductor drop <span class=\"fl-inline\">L\\,dI/dt</span> both vanish. The loop equation then leaves <span class=\"fl-inline\">V_C=V_s</span>.</p>",
  "other": {
   "B": "<p>Zero is the initial capacitor voltage for an uncharged circuit.</p>",
   "C": "<p>The first maximum can approach twice the step in a weakly damped circuit. Subsequent oscillations decay toward the applied voltage.</p>",
   "D": "<p>Sustained oscillation after the step would require the absence of dissipation. Here <span class=\"fl-inline\">I^2R</span> removes energy from the oscillatory motion.</p>"
  }
 },
 "MCQ-34": {
  "answer": "B",
  "page": 11,
  "why": "<p>When <span class=\"fl-inline\">V_C</span> first reaches <span class=\"fl-inline\">V_s</span> in an underdamped step response, the current is still positive. The loop equation gives <span class=\"fl-inline\">L\\dot I=-RI</span> at this instant. Current is decreasing but <span class=\"fl-inline\">dV_C/dt=I/C</span> is still positive, so the capacitor voltage continues to rise until the current reaches zero.</p>",
  "other": {
   "A": "<p>The additional plate charge is exactly the time integral of the continued current. Overshoot follows the charge balance.</p>",
   "C": "<p>Resistance dissipates rather than supplies energy.</p>",
   "D": "<p>Phasor and time-domain Kirchhoff laws remain valid.</p>"
  }
 },
 "MCQ-35": {
  "answer": "C",
  "page": 11,
  "why": "<p>The capacitor current satisfies <span class=\"fl-inline\">i=C\\,dv_C/dt</span>. Integrate across a shrinking interval around the switching time.</p><span class=\"fl-display\">v_C(0^+)-v_C(0^-)=\\frac1C\\int_{0^-}^{0^+} i(t)\\,dt=0.</span><p>A finite series resistance keeps the current bounded during a finite voltage step. The initially uncharged capacitor therefore starts at zero voltage. The resistor initially takes the full source step.</p>",
  "other": {
   "A": "<p>Finite source and passive elements give a finite voltage.</p>",
   "B": "<p>An instantaneous voltage jump would require a finite amount of charge in zero time. The resistor limits the initial current to <span class=\"fl-inline\">V_s/R</span>.</p>",
   "D": "<p>Positive components yield positive time scales.</p>"
  }
 },
 "MCQ-36": {
  "answer": "A",
  "page": 11,
  "why": "<p>Finite voltage cannot deliver an impulsive change of inductor current.</p><p>Current continuity is the electrical analogue of momentum-like state continuity.</p>",
  "other": {
   "B": "<p>Current approaches its final value over a transient.</p>",
   "C": "<p>Initially zero current means zero magnetic energy.</p>",
   "D": "<p>Inductor voltage may initially carry much of the source step.</p>"
  }
 },
 "MCQ-37": {
  "answer": "B",
  "page": 11,
  "why": "<p>An oscilloscope's analog front end filters the signal before sampling. For example, a one-pole response with cutoff <span class=\"fl-inline\">f_c</span> transmits the amplitude fraction</p><span class=\"fl-display\">|H(f)|=\\frac1{\\sqrt{1+(f/f_c)^2}}.</span><p>At <span class=\"fl-inline\">3f_c</span> this is about <span class=\"fl-inline\">0.316</span>. A sharp edge needs many high-frequency components, so attenuating them rounds the recorded edge. A faster sample clock alone cannot restore the original amplitudes.</p>",
  "other": {
   "A": "<p>Display bandwidth does not increase the physical resonator's quality factor.</p>",
   "C": "<p>Limited analog bandwidth already attenuates the fast components that define the edge. A downstream stage cannot recover them simply by restricting the bandwidth further.</p>",
   "D": "<p>Input impedance continues to load the circuit.</p>"
  }
 },
 "MCQ-38": {
  "answer": "D",
  "page": 11,
  "why": "<p>Digitization cannot reconstruct frequencies the analog front end already suppressed.</p><p>Bandwidth and sample rate are distinct links in the acquisition chain.</p>",
  "other": {
   "A": "<p>Sampling settings do not change physical component resistance.</p>",
   "B": "<p>Bandwidth is especially relevant to changing signals.</p>",
   "C": "<p><i>Q</i> belongs to circuit dynamics, though measurement may bias its estimate.</p>"
  }
 },
 "MCQ-39": {
  "answer": "A",
  "page": 12,
  "why": "<p>Model a probe by <span class=\"fl-inline\">R_p</span> and <span class=\"fl-inline\">C_p</span> in parallel at the measured node. For a capacitor <span class=\"fl-inline\">C</span> initially discharging through <span class=\"fl-inline\">R</span>, attaching the probe gives</p><span class=\"fl-display\">\\tau_{\\rm measured}=\\frac{RR_p}{R+R_p}(C+C_p).</span><p>The added resistive path can shorten the decay while added capacitance can lengthen it. Both effects depend on the circuit being measured.</p>",
  "other": {
   "B": "<p>A finite probe resistance draws current even at low frequencies. The capacitive part draws additional current during rapid changes.</p>",
   "C": "<p>A capacitor carries current when its voltage changes. Probe capacitance can therefore change the transient even when it leaves the final DC reading unchanged.</p>",
   "D": "<p>Earth-referenced grounds can short a non-ground node and create danger.</p>"
  }
 },
 "MCQ-40": {
  "answer": "C",
  "page": 12,
  "why": "<p>A calibrated resistor inserted in series carries the same current as the branch. Define positive current as entering the terminal marked positive for the measured voltage. Then</p><span class=\"fl-display\">i(t)=\\frac{v_R(t)}R.</span><p>A measured <span class=\"fl-inline\">-20\\,\\mathrm{mV}</span> across <span class=\"fl-inline\">0.50\\,\\Omega</span> means <span class=\"fl-inline\">-40\\,\\mathrm{mA}</span> with this convention. Reversing the voltage leads reverses the reported sign.</p>",
  "other": {
   "A": "<p>Capacitor voltage divided by capacitance has wrong dimensions for current.</p>",
   "B": "<p>Source derivative does not isolate branch current.</p>",
   "D": "<p>Dividing an ideal inductor's voltage by <span class=\"fl-inline\">L</span> gives the current's time derivative. Finding the current then requires integration and an initial value.</p>"
  }
 },
 "MCQ-41": {
  "answer": "B",
  "page": 12,
  "why": "<p><i>RC</i> has seconds and sets capacitor approach or decay.</p><p>Effective parallel resistance and total capacitance must be used when probes load the node.</p>",
  "other": {
   "A": "<p>It has units inconsistent with time.</p>",
   "C": "<p>It is not a circuit time constant.</p>",
   "D": "<p>It is a rate, the reciprocal of the time constant.</p>"
  }
 },
 "MCQ-42": {
  "answer": "D",
  "page": 12,
  "why": "<p>The voltage still missing from the final value decays exponentially. For initially zero capacitor voltage and a constant step <span class=\"fl-inline\">V_s</span>,</p><span class=\"fl-display\">\\frac{v_C(t)}{V_s}=1-e^{-t/(RC)}.</span><p>At <span class=\"fl-inline\">t=RC</span> the fraction is <span class=\"fl-inline\">1-e^{-1}\\simeq0.632</span>, or <span class=\"fl-inline\">63.2\\%</span>. At <span class=\"fl-inline\">5RC</span> only <span class=\"fl-inline\">e^{-5}\\simeq0.674\\%</span> of the final voltage remains to be added.</p>",
  "other": {
   "A": "<p>This is the fraction still missing or remaining during discharge.</p>",
   "B": "<p>Setting the fraction to <span class=\"fl-inline\">1/2</span> gives <span class=\"fl-inline\">t=RC\\ln2\\simeq0.693RC</span>, earlier than one full time constant.</p>",
   "C": "<p>Exponential approach reaches the ideal final value only asymptotically.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 13,
  "why": "<p>For a source-free series loop, <span class=\"fl-inline\">L\\dot I+RI=0</span>. Divide by <span class=\"fl-inline\">LI</span> and integrate over time to obtain</p><span class=\"fl-display\">I(t)=I(0)e^{-Rt/L}.</span><p>One time constant reduces the current to <span class=\"fl-inline\">1/e</span> of its initial value. Setting <span class=\"fl-inline\">Rt/L=1</span> gives <span class=\"fl-inline\">\\tau=L/R</span>. Doubling <span class=\"fl-inline\">R</span> at fixed <span class=\"fl-inline\">L</span> halves this time.</p>",
  "other": {
   "B": "<p>A henry is an ohm second. Multiplying by resistance produces <span class=\"fl-inline\">\\Omega^2\\,\\mathrm s</span>, whereas division leaves seconds.</p>",
   "C": "<p>The factor <span class=\"fl-inline\">R/L</span> multiplies time in the exponent. Its units are reciprocal seconds and it is the decay rate.</p>",
   "D": "<p>Inverting a product gives units <span class=\"fl-inline\">1/(\\Omega^2\\,\\mathrm s)</span>. It would also predict faster decay for a larger inductance at fixed resistance.</p>"
  }
 },
 "MCQ-44": {
  "answer": "C",
  "page": 13,
  "why": "<p>The diode supplies a safe continuation path and clamps voltage, while modifying the decay rate.</p><p>Protection components must be included when interpreting the measured waveform.</p>",
  "other": {
   "A": "<p>Inductor current remains continuous at switching.</p>",
   "B": "<p>Stored energy dissipates over the diode-path transient.</p>",
   "D": "<p>The protected loop is dissipative, not an ideal oscillator.</p>"
  }
 },
 "MCQ-45": {
  "answer": "D",
  "page": 13,
  "why": "<p>The natural roots of a single ideal RC or RL loop are <span class=\"fl-inline\">-1/(RC)</span> and <span class=\"fl-inline\">-R/L</span>, respectively. Each loop has only one real decay rate. Underdamped RLC ringing requires two coupled storage variables and a complex conjugate pair of roots, which permits energy exchange between the electric and magnetic fields.</p>",
  "other": {
   "A": "<p>A series RLC loop can ring with positive resistance below the critical value. The resistor sets the loss rate.</p>",
   "B": "<p>A charged capacitor or current-carrying inductor already holds energy at switch-off. Its release through the resistor produces the transient.</p>",
   "C": "<p>At one time constant a decaying state retains <span class=\"fl-inline\">e^{-1}</span> of its initial magnitude. Exponential decay has no abrupt end time.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 13,
  "why": "<p>A single exponential envelope becomes a straight line with slope <i>-β</i> or <i>-α</i>.</p><p>Curvature can reveal offsets, multiple modes, or changing damping.</p>",
  "other": {
   "B": "<p>A frequency sweep does not directly test time-envelope exponentiality.</p>",
   "C": "<p>One instant contains no decay history.</p>",
   "D": "<p>Sample indexing tests acquisition timing, not amplitude decay law.</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 14,
  "why": "<p>Each peak is half the previous one. Over the full two-cycle record the logarithmic amplitude ratio must therefore be divided by two.</p><span class=\"fl-display\">\\Lambda=\\frac12\\ln\\frac{4.0}{1.0}=\\ln 2.</span><p>Using just the first pair yields <span class=\"fl-inline\">\\ln(4.0/2.0)</span>, the same result. The third reading checks whether the decay ratio is constant.</p>",
  "other": {
   "A": "<p>Two is the amplitude ratio, not its logarithm.</p>",
   "C": "<p>One half is the ratio of the later peak to the earlier one. The positive logarithmic decrement is <span class=\"fl-inline\">-\\ln(1/2)</span>.</p>",
   "D": "<p><i>ln4</i> would apply across two cycles without dividing by two.</p>"
  }
 },
 "MCQ-48": {
  "answer": "D",
  "page": 14,
  "why": "<p>A small frequency mismatch accumulates phase, reversing residual sign through successive cycles.</p><p>Refit frequency and inspect whether the alternating pattern disappears.</p>",
  "other": {
   "A": "<p>A constant baseline gives a nonalternating offset.</p>",
   "B": "<p>Correct frequency would not accumulate phase drift.</p>",
   "C": "<p>Clipping produces flattened extrema localized at amplitude limits.</p>"
  }
 },
 "MCQ-49": {
  "answer": "A",
  "page": 14,
  "why": "<p>Let <span class=\"fl-inline\">R_{\\rm fixed}</span> collect the series losses present before adding a resistor. The fitted rate in the underdamped regime should satisfy</p><span class=\"fl-display\">\\alpha=\\frac{R_{\\rm added}}{2L}+\\frac{R_{\\rm fixed}}{2L}.</span><p>The vertical intercept is a decay rate. Multiply it by <span class=\"fl-inline\">2L</span> to estimate the fixed resistance. The slope independently checks the assumed inductance.</p>",
  "other": {
   "B": "<p>A change in <span class=\"fl-inline\">C</span> alters the damped oscillation frequency. For fixed series losses it leaves the real part of the roots, <span class=\"fl-inline\">-R/(2L)</span>, unchanged.</p>",
   "C": "<p>In a linear ringdown a larger initial voltage changes the amplitude scale. The ratio of successive peaks at the same component settings stays fixed.</p>",
   "D": "<p>Unit conversion multiplies all rates by the same positive scale factor. A zero intercept stays zero in either time unit.</p>"
  }
 },
 "MCQ-50": {
  "answer": "C",
  "page": 14,
  "why": "<p>Prediction, calibrated acquisition, controlled resistance variation, waveform fitting, and residuals form a reproducible test.</p><p>The workflow connects component values, time-domain roots, and <i>Q</i>.</p>",
  "other": {
   "A": "<p>One trace cannot establish parameter trends or stable triggering.</p>",
   "B": "<p>A first-order substitute deletes the required energy exchange.</p>",
   "D": "<p>Probe and source impedance can dominate the measured damping.</p>"
  }
 },
 "FRQ-01": {
  "page": 23,
  "why": "<p><b>(a)</b> Multiplying <span class=\"fl-inline\">m\\ddot x+kx=0</span> by <span class=\"fl-inline\">\\dot x</span> gives</p><span class=\"fl-display\">\\frac d{dt}\\left(\\frac12 m\\dot x^2+\\frac12 kx^2\\right)=0</span><p><b>(b)</b> At the amplitude the kinetic energy vanishes, so the spring stores the total energy. At equilibrium the spring releases that energy to the mass and the speed is greatest.</p><span class=\"fl-display\">E=\\frac12 (75.0)(0.120)^2\\,\\mathrm{J}=0.540\\,\\mathrm{J}</span><span class=\"fl-display\">\\omega_0=\\sqrt{75.0/0.300}\\,\\mathrm{rad/s}\\approx15.81\\,\\mathrm{rad/s},\\quad  v_\\mathrm{max}=\\omega_0A\\approx1.90\\,\\mathrm{m/s}</span><p><b>(c)</b> Set the kinetic energy equal to <span class=\"fl-inline\">k(A^2-x^2)/2</span> and solve for <span class=\"fl-inline\">v</span>. The two signs distinguish the two passages through this displacement.</p><span class=\"fl-display\">v=\\pm\\omega_0\\sqrt{A^2-x^2}\\approx\\pm1.41\\,\\mathrm{m/s}</span><p><b>(d)</b> Energy contains <i>v<sup>2</sup></i> and cannot distinguish direction. A phase value, two closely spaced position samples, or a velocity sensor selects the sign.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Multiply by velocity (1), total derivatives (1), constant energy (1).</li><li><b>(b), 3 points:</b> Energy (1), <i>ω<sub>0</sub></i> (1), maximum speed/units (1).</li><li><b>(c), 3 points:</b> Energy rearrangement (1), magnitude (1), both signs (1).</li><li><b>(d), 3 points:</b> Squared-speed explanation (1), valid extra information (1), direction interpretation (1).</li></ul><p><b>Acceptable alternatives:</b> Direct substitution of the sinusoidal solution can establish constancy.</p><p><b>Common errors:</b> Using <i>x/A</i> rather than its square; giving one velocity sign; confusing force with energy.</p>"
 },
 "FRQ-02": {
  "page": 24,
  "why": "<p><b>(a)</b> Let <i>z=x̂ e<sup>iω t</sup></i>, so the measurable displacement is</p><span class=\"fl-display\">x=\\operatorname{Re}z=\\frac12 (z+z^*)</span><p>Therefore</p><span class=\"fl-display\">x^2=\\frac14\\left(z^2+2zz^*+(z^*)^2\\right)</span><p>The first and last terms oscillate at <i>2ω</i> and average to zero, while <span class=\"fl-inline\">zz^*=|\\hat x|^2</span>. Hence</p><span class=\"fl-display\">\\langle x^2\\rangle=\\frac12 |\\hat x|^2</span><p>Taking <i>Re(z<sup>2</sup>)</i> instead would retain only a double-frequency term, whose average is zero. In general, <span class=\"fl-inline\">\\operatorname{Re}(z^2)\\ne[\\operatorname{Re}z]^2</span>. The real physical signal must be formed before it is squared, or an equivalent conjugate-product identity must be used.</p><p><b>(b)</b> For the stated steady sinusoid,</p><span class=\"fl-display\">\\langle E\\rangle=\\left\\langle\\frac12 m\\dot x^2+\\frac12 m\\omega_0^2 x^2\\right\\rangle=\\frac14m(\\omega^2+\\omega_0^2)x_0^2</span><p>Numerically,</p><span class=\"fl-display\">\\langle E\\rangle=\\frac14(0.500)(18.0^2+20.0^2)(0.0300)^2\\,\\mathrm{J}=0.08145\\,\\mathrm{J}</span><p>The viscous element removes instantaneous power <span class=\"fl-inline\">c\\dot x^2</span>, so</p><span class=\"fl-display\">\\langle P\\rangle=c\\langle\\dot x^2\\rangle=\\frac12 c\\omega^2 x_0^2=\\frac12 (0.400)(18.0)^2(0.0300)^2\\,\\mathrm{W}=0.05832\\,\\mathrm{W}</span><p>In steady state, the drive supplies the same average power.</p><p><b>(c)</b> The damping rate in the convention requested is</p><span class=\"fl-display\">\\gamma=\\frac cm=\\frac{0.400}{0.500}\\,\\mathrm{s^{-1}}=0.800\\,\\mathrm{s^{-1}}</span><p>Since <span class=\"fl-inline\">W_{\\rm cycle}=\\langle P\\rangle(2\\pi/\\omega)</span>,</p><span class=\"fl-display\">Q=\\frac{2\\pi\\langle E\\rangle}{W_\\mathrm{cycle}}=\\frac{\\omega\\langle E\\rangle}{\\langle P\\rangle}=\\frac{\\omega^2+\\omega_0^2}{2\\gamma\\omega}</span><p>Thus</p><span class=\"fl-display\">Q(18.0)=\\frac{18.0^2+20.0^2}{2(0.800)(18.0)}\\approx25.14</span><p>At resonance,</p><span class=\"fl-display\">Q_\\mathrm{res}=\\frac{\\omega_0}{\\gamma}=\\frac{20.0}{0.800}=25.0</span><p>The values are close because the drive frequency is near <i>ω<sub>0</sub></i>. The small off-resonance difference is expected from the exact energy definition; it is not evidence that the arithmetic should be forced to the resonant formula.</p><p><b>(d)</b> For a current whose stated amplitude is the peak value,</p><span class=\"fl-display\">I_\\mathrm{rms}=\\frac{I_0}{\\sqrt2},\\quad \\langle P_R\\rangle=RI_\\mathrm{rms}^2=\\frac12  RI_0^2</span><p>Therefore</p><span class=\"fl-display\">\\langle P_R\\rangle=\\frac12 (12.0)(0.250)^2\\,\\mathrm{W}=0.375\\,\\mathrm{W}</span><p>At <i>f=1.00×10<sup>3</sup> Hz</i>, one cycle lasts <i>1/f</i>, so</p><span class=\"fl-display\">W_\\mathrm{cycle}=\\frac{\\langle P_R\\rangle}f=\\frac{0.375}{1.00\\times10^3}\\,\\mathrm{J}=3.75\\times10^{-4}\\,\\mathrm{J}</span><p>For either the electrical or mechanical resonator, the energy definition is</p><span class=\"fl-display\">Q=2\\pi\\frac{\\text{mean stored energy}}{\\text{energy lost per cycle}}</span>",
  "review": "<ul><li><b>(a), 3 points:</b> Writes the real-part/conjugate expansion or an equivalent cosine form (1), obtains <i>|x̂|<sup>2</sup>/2</i> (1), explains why real-part-after-squaring fails (1).</li><li><b>(b), 3 points:</b> Correct stored-energy expression and value (1), correct dissipated-power expression and value (1), units or steady-state power-balance statement (1).</li><li><b>(c), 3 points:</b> Calculates <i>γ</i> (1), obtains <i>Q(18.0)=25.14</i> and <i>Q<sub>res</sub>=25.0</i> (1), gives the near-resonance interpretation (1).</li><li><b>(d), 3 points:</b> Calculates <i>0.375 W</i> with the peak-to-rms factor (1), calculates <i>3.75×10<sup>−4</sup> J</i> per cycle (1), states the correct energy/work-per-cycle definition (1).</li></ul><p><b>Acceptable alternatives:</b> In part (a), writing <i>x=x<sub>0</sub>cos(ω t+θ)</i> and using <span class=\"fl-inline\">\\langle\\cos^2(\\omega t+\\theta)\\rangle=1/2</span> is fully acceptable if the ordering warning is also explained. In part (c), direct use of <span class=\"fl-inline\">Q=\\omega\\langle E\\rangle/\\langle P\\rangle</span> earns full credit. Rounding the numerical results to three significant figures is acceptable.</p><p><b>Common errors:</b> Squaring the complex exponential and taking its real part; omitting the <i>1/2</i> mean-square factor; using <i>ω<sub>0</sub></i> instead of the actual <i>ω</i> in the kinetic energy or damping loss; assuming <span class=\"fl-inline\">\\langle K\\rangle=\\langle U\\rangle</span> off resonance; using peak current directly as rms current; or defining <i>Q</i> without the factor <i>2π</i>.</p>"
 },
 "FRQ-03": {
  "page": 26,
  "why": "<p><b>(a)</b> Integrate the equation of motion over the short kick. The spring force stays finite and contributes negligible impulse. The position remains <span class=\"fl-inline\">x(0^+)=0</span>, while the total impulse <span class=\"fl-inline\">J</span> changes the momentum from zero to <span class=\"fl-inline\">mv(0^+)</span>.</p><span class=\"fl-display\">v(0^+)=J/m=(0.400/0.800)\\,\\mathrm{m/s}=0.500\\,\\mathrm{m/s}</span><p><b>(b)</b> The kick acts so briefly that the displacement stays zero. The kinetic energy just after the kick becomes spring energy at the first turning point.</p><span class=\"fl-display\">E=\\frac12 (0.800)(0.500)^2\\,\\mathrm{J}=0.100\\,\\mathrm{J}</span><span class=\"fl-display\">A=\\sqrt{2E/k}=\\sqrt{0.200/32.0}\\,\\mathrm{m}\\approx0.0791\\,\\mathrm{m}</span><p><b>(c)</b> The motion begins at zero displacement with positive velocity. Choose a sine with positive coefficient, so that <span class=\"fl-inline\">x(0)=0</span> and <span class=\"fl-inline\">\\dot x(0)=A\\omega_0</span>. With <span class=\"fl-inline\">\\omega_0=\\sqrt{k/m}\\simeq6.325\\,\\mathrm{rad/s}</span> and <span class=\"fl-inline\">t</span> in seconds,</p><span class=\"fl-display\">x(t)\\approx(0.0791\\,\\mathrm{m})\\sin(6.325t)</span><p><b>(d)</b> In the impulse limit velocity jumps by <span class=\"fl-inline\">J/m</span> while position stays continuous. For a real force of duration <span class=\"fl-inline\">\\Delta t</span>, the approximation requires <span class=\"fl-inline\">\\omega_0\\Delta t\\ll1</span> and a negligible spring impulse compared with <span class=\"fl-inline\">J</span>. A longer push allows appreciable displacement and gives the spring time to change the momentum during the kick.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Position continuity (1), impulse relation (1), velocity (1).</li><li><b>(b), 3 points:</b> Energy (1), amplitude relation (1), value (1).</li><li><b>(c), 3 points:</b> Frequency (1), phase form (1), units/initial check (1).</li><li><b>(d), 3 points:</b> Discontinuous state (1), continuous state (1), limitation (1).</li></ul><p><b>Acceptable alternatives:</b> A cosine with phase <i>-π/2</i> is equivalent.</p><p><b>Common errors:</b> Making position jump; using <i>J</i> as energy; choosing negative initial velocity.</p>"
 },
 "FRQ-04": {
  "page": 27,
  "why": "<p><b>(a)</b> Multiply the equation by <span class=\"fl-inline\">v=\\dot x</span>:</p><span class=\"fl-display\">\\frac d{dt}\\left(\\frac12 mv^2+\\frac12 kx^2\\right)=-cv^2</span><p><b>(b)</b> At each turning point <span class=\"fl-inline\">v=0</span>, so the instantaneous loss vanishes. Between turns, maximum loss occurs at a maximum of <span class=\"fl-inline\">v^2</span>. For nonzero speed that requires <span class=\"fl-inline\">\\dot v=0</span>, hence <span class=\"fl-inline\">kx=-cv</span>. In a weakly damped oscillator this happens just before the equilibrium crossing.</p><p><b>(c)</b> If amplitude is proportional to <i>e<sup>−β t</sup></i>, weak-damping energy envelope is proportional to amplitude squared:</p><span class=\"fl-display\">E_\\mathrm{env}\\propto e^{-2\\beta t}</span><p><b>(d)</b> At a turning point all the mechanical energy is spring energy. For baseline-corrected peak magnitudes <span class=\"fl-inline\">A_n</span> of a single underdamped mode, use a fixed reference amplitude <span class=\"fl-inline\">A_{\\rm ref}</span> to make the logarithm dimensionless.</p><span class=\"fl-display\">\\ln(A_n/A_{\\rm ref})=\\text{constant}-\\beta t_n.</span><p>A straight line has slope <span class=\"fl-inline\">-\\beta</span>. Curvature can result from a noise floor, a baseline offset, amplitude-dependent damping or overlapping modes.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Multiplication (1), energy derivatives (1), loss law (1).</li><li><b>(b), 3 points:</b> Equilibrium maximum (1), turning zero (1), speed reasoning (1).</li><li><b>(c), 3 points:</b> Quadratic energy (1), doubled exponent (1), time-scale distinction (1).</li><li><b>(d), 3 points:</b> Log plot (1), straight-line criterion (1), two causes (1).</li></ul><p><b>Acceptable alternatives:</b> Energy-versus-time fitting is acceptable when the factor-of-two slope is stated.</p><p><b>Common errors:</b> Using <i>-cx<sup>2</sup></i>; claiming smooth instantaneous exponential energy at all damping levels.</p>"
 },
 "FRQ-05": {
  "page": 28,
  "why": "<p><b>(a)</b> Divide the equation of motion by <span class=\"fl-inline\">m</span> to identify <span class=\"fl-inline\">\\omega_0^2=k/m</span> and <span class=\"fl-inline\">2\\beta=c/m</span>. Since <span class=\"fl-inline\">\\beta&lt;\\omega_0</span>, the roots have imaginary parts <span class=\"fl-inline\">\\pm\\omega_d</span>.</p><span class=\"fl-display\">\\omega_0=10.0\\,\\mathrm{rad/s},\\quad \\beta=\\frac{2.00}{2(0.500)}\\,\\mathrm{s^{-1}}=2.00\\,\\mathrm{s^{-1}}</span><span class=\"fl-display\">\\omega _d=\\sqrt{100-4}=9.798\\ \\mathrm{rad\\,s^{-1}}</span><p><b>(b)</b> <i>C=x(0)=0.0600 m</i>. From</p><span class=\"fl-display\">v(0)=-\\beta C+\\omega_dD=-0.100\\,\\mathrm{m/s}</span><span class=\"fl-display\">D\\approx\\frac{-0.100+0.120}{9.798}\\,\\mathrm{m}\\approx0.00204\\,\\mathrm{m}</span><p><b>(c)</b> Insert both constants into the decaying sinusoid. Check the derivative using the product rule, including the derivative of the exponential envelope.</p><span class=\"fl-display\">x\\approx e^{-2.00t}[0.0600\\cos(9.798t)+0.00204\\sin(9.798t)]\\,\\mathrm{m}</span><p>At zero it gives <i>0.0600 m</i>; differentiation gives <i>-0.100 m s<sup>−1</sup></i>.</p><p><b>(d)</b> Amplitude time is <i>1/β=0.500 s</i>; weak-damping energy time is <i>1/(2β)=0.250 s</i>.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Three frequencies/rates (1 each).</li><li><b>(b), 3 points:</b> <i>C</i> (1), velocity equation (1), <i>D</i> (1).</li><li><b>(c), 3 points:</b> Complete solution (1), displacement check (1), velocity check (1).</li><li><b>(d), 3 points:</b> Amplitude time (1), energy time (1), distinction (1).</li></ul><p><b>Acceptable alternatives:</b> Amplitude-phase form earns credit after correct conversion.</p><p><b>Common errors:</b> Setting <i>D=v<sub>0</sub>/ω<sub>d</sub></i> and ignoring envelope derivative; equating amplitude and energy time constants.</p>"
 },
 "FRQ-06": {
  "page": 29,
  "why": "<p><b>(a)</b> The characteristic roots merge when the discriminant <span class=\"fl-inline\">c^2-4mk</span> vanishes. Take the positive damping coefficient at this boundary.</p><span class=\"fl-display\">\\omega_0=\\sqrt{80.0/0.200}\\,\\mathrm{rad/s}=20.0\\,\\mathrm{rad/s}</span><span class=\"fl-display\">c_\\mathrm{crit}=2m\\omega_0=8.00\\,\\mathrm{N\\,s/m}</span><p><b>(b)</b> The trial solution <span class=\"fl-inline\">e^{rt}</span> gives <span class=\"fl-inline\">mr^2+cr+k=0</span>. Compare <span class=\"fl-inline\">c</span> with <span class=\"fl-inline\">c_{\\rm crit}</span>. The ratio <span class=\"fl-inline\">c/c_{\\rm crit}</span> is <span class=\"fl-inline\">0.5</span>, <span class=\"fl-inline\">1</span> and <span class=\"fl-inline\">2</span>, respectively. These give a complex conjugate pair (underdamped), a repeated real root (critical) and two distinct real roots (overdamped).</p><p><b>(c)</b> Divide the characteristic equation by <span class=\"fl-inline\">m</span> and complete the square. With <span class=\"fl-inline\">\\beta=c/(2m)=40.0\\,\\mathrm{s^{-1}}</span>, the equation becomes <span class=\"fl-inline\">(r+\\beta)^2=\\beta^2-\\omega_0^2</span>. Thus</p><span class=\"fl-display\">r=\\left(-40.0\\pm\\sqrt{40.0^2-20.0^2}\\right)\\,\\mathrm{s^{-1}}</span><p>The roots are about <span class=\"fl-inline\">-5.36\\,\\mathrm{s^{-1}}</span> and <span class=\"fl-inline\">-74.6\\,\\mathrm{s^{-1}}</span>. Before rounding they sum to <span class=\"fl-inline\">-c/m=-80.0\\,\\mathrm{s^{-1}}</span> and their product is <span class=\"fl-inline\">k/m=400\\,\\mathrm{s^{-2}}</span>.</p><p><b>(d)</b> The two decay times are about <span class=\"fl-inline\">0.187\\,\\mathrm s</span> and <span class=\"fl-inline\">0.0134\\,\\mathrm s</span>. Unless its coefficient vanishes, the slow term dominates late in the return. For very large <span class=\"fl-inline\">c</span>, inertia is small in this slow mode and <span class=\"fl-inline\">c\\dot x\\simeq-kx</span>. Its time constant approaches <span class=\"fl-inline\">c/k</span>, increasing with damping.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> <i>ω<sub>0</sub></i> (1), critical formula (1), value/units (1).</li><li><b>(b), 3 points:</b> Three classifications (1 each).</li><li><b>(c), 3 points:</b> <i>β</i> (1), root expression (1), both values (1).</li><li><b>(d), 3 points:</b> Slow root (1), time scale (1), physical explanation (1).</li></ul><p><b>Acceptable alternatives:</b> Comparing discriminants directly is acceptable.</p><p><b>Common errors:</b> Calling critical \"most damped\"; selecting the fast root as settling controller.</p>"
 },
 "FRQ-07": {
  "page": 29,
  "why": "<p><b>(a)</b> At critical damping the equation factors as <span class=\"fl-inline\">(d/dt+\\omega_0)^2x=0</span>. Set <span class=\"fl-inline\">x=u(t)e^{-\\omega_0t}</span>. Each application of <span class=\"fl-inline\">d/dt+\\omega_0</span> differentiates <span class=\"fl-inline\">u</span> once while retaining the exponential. Thus <span class=\"fl-inline\">\\ddot u=0</span> and <span class=\"fl-inline\">u=C+Dt</span>. With time in seconds,</p><span class=\"fl-display\">x=(C+Dt)e^{-5.00t}</span><p><b>(b)</b> The initial displacement sets <span class=\"fl-inline\">C=0.100\\,\\mathrm m</span>. By the product rule</p><span class=\"fl-display\">v(t)=[D-\\omega_0(C+Dt)]e^{-\\omega_0t}.</span><p>At zero this gives <span class=\"fl-inline\">D=\\omega_0C=0.500\\,\\mathrm{m/s}</span> because the initial velocity vanishes.</p><p><b>(c)</b> The constant terms cancel, leaving <span class=\"fl-inline\">-\\omega_0Dt</span> times the exponential. Using the numerical time in seconds,</p><span class=\"fl-display\">v=-2.50t e^{-5t}\\,\\mathrm{m/s}</span><p>The velocity is negative for every finite <span class=\"fl-inline\">t&gt;0</span>. No later extremum exists. The maximum on <span class=\"fl-inline\">t\\ge0</span> is the initial <span class=\"fl-inline\">0.100\\,\\mathrm m</span>, and the displacement tends to zero from above.</p><p><b>(d)</b> At fixed mass and spring constant, release from this displacement at rest gives overshoot with weaker damping. Stronger damping introduces a more slowly decaying real mode. Critical damping gives the fastest monotone return within this family. If the target is simply the first crossing of zero, an underdamped oscillator can reach it in finite time.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Repeated root (1), generalized second solution (1), form (1).</li><li><b>(b), 3 points:</b> <i>C</i> (1), derivative condition (1), <i>D</i> (1).</li><li><b>(c), 3 points:</b> Derivative (1), sign (1), extremum conclusion (1).</li><li><b>(d), 3 points:</b> Under comparison (1), over comparison (1), qualified fastest claim (1).</li></ul><p><b>Acceptable alternatives:</b> A limit of two distinct roots is acceptable.</p><p><b>Common errors:</b> Omitting <i>t </i><span class=\"fl-inline\">e^{-\\omega_0 t}</span>; inventing a later overshoot.</p>"
 },
 "FRQ-08": {
  "page": 30,
  "why": "<p><b>(a)</b> Four complete periods separate the two same-sign maxima. The logarithm converts the product of four identical amplitude ratios into a sum, so divide it by four.</p><span class=\"fl-display\">\\Lambda=\\frac14\\ln(12.0/6.00)\\approx0.1733</span><p><b>(b)</b> <i>T<sub>d</sub>=0.320/4=0.0800 s</i>,</p><span class=\"fl-display\">\\omega_d=2\\pi/T_d\\approx78.54\\,\\mathrm{rad/s}</span><span class=\"fl-display\">\\beta=\\Lambda/T_d\\approx2.166\\,\\mathrm{s^{-1}}</span><p><b>(c)</b> The observed peak spacing measures the damped frequency. Add back the squared decay rate to recover <span class=\"fl-inline\">\\omega_0^2</span> before calculating the quality factor.</p><span class=\"fl-display\">\\omega_0=\\sqrt{\\omega_d^2+\\beta^2}\\approx78.57\\,\\mathrm{rad/s}</span><span class=\"fl-display\">Q\\approx\\frac{\\omega_0}{2\\beta}\\approx18.1</span><p><b>(d)</b> Peak noise, baseline offset, timebase error, nonexponential decay, or multiple modes should be checked. More peaks and a log-linear residual plot help.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Ratio/log (1), divide by four (1), value (1).</li><li><b>(b), 3 points:</b> Period (1), <i>ω<sub>d</sub></i> (1), <i>β</i> (1).</li><li><b>(c), 3 points:</b> <i>ω<sub>0</sub></i> relation/value (1), <i>Q</i> relation (1), value (1).</li><li><b>(d), 3 points:</b> Two sources (2), diagnostic (1).</li></ul><p><b>Acceptable alternatives:</b> A direct exponential fit to all peaks is acceptable.</p><p><b>Common errors:</b> Using the four-cycle log ratio as one-cycle decrement; confusing hertz and radians per second.</p>"
 },
 "FRQ-09": {
  "page": 31,
  "why": "<p><b>(a)</b> In weak damping the amplitude envelope is <span class=\"fl-inline\">e^{-\\beta t}</span>, with <span class=\"fl-inline\">\\beta\\approx\\omega_0/(2Q)</span>. Use <span class=\"fl-inline\">\\omega_0=2\\pi f_0</span> and take the reciprocal of <span class=\"fl-inline\">\\beta</span>.</p><span class=\"fl-display\">\\tau_A\\approx\\frac Q{\\pi f_0}=\\frac{300}{\\pi(1500)}\\,\\mathrm{s}\\approx0.0637\\,\\mathrm{s}</span><p><b>(b)</b> Require <span class=\"fl-inline\">e^{-t/\\tau_A}</span><i>&lt;0.005</i>:</p><span class=\"fl-display\">t&gt;\\tau_A\\ln200\\approx0.337\\,\\mathrm{s}</span><p><b>(c)</b> Use the full width at half maximum of the power curve. The ratio <span class=\"fl-inline\">Q=f_0/\\Delta f</span> uses ordinary frequency in both numerator and denominator.</p><span class=\"fl-display\">\\Delta f\\approx f_0/Q=5.00\\,\\mathrm{Hz}</span><p><b>(d)</b> Low fractional loss produces both long memory and narrow response. Loading, frequency-dependent damping, multiple modes, or inconsistent full-width/amplitude conventions can cause disagreement.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Relation (1), value (1), units (1).</li><li><b>(b), 3 points:</b> Threshold equation (1), logarithm (1), value (1).</li><li><b>(c), 3 points:</b> Relation (1), value (1), hertz (1).</li><li><b>(d), 3 points:</b> Connection (2), reason (1).</li></ul><p><b>Acceptable alternatives:</b> Using angular frequency throughout is acceptable.</p><p><b>Common errors:</b> Waiting <i>0.5τ</i> for <i>0.5%</i>; mixing energy and amplitude thresholds.</p>"
 },
 "FRQ-10": {
  "page": 32,
  "why": "<p><b>(a)</b> Calibrate the displacement scale and record the equilibrium position. Release from a reproducible offset with negligible initial velocity, or measure both initial values. Track position against a common clock. If velocity is obtained by differentiating the position trace, check how the result changes with the smoothing interval.</p><p><b>(b)</b> Trigger on release and retain a pretrigger record to estimate the baseline and timing offset. Use a pilot run to estimate the shortest period and the decay time. As a starting point, take at least 20 samples per cycle over several decay times, then repeat at a higher sampling rate to check convergence. Repeat releases at the same and different amplitudes.</p><p><b>(c)</b> For an underdamped mode take <span class=\"fl-inline\">t=0</span> from the trigger, fit a baseline <span class=\"fl-inline\">x_b</span> and allow both phase coefficients to vary.</p><span class=\"fl-display\">x(t)=x_b+e^{-\\beta t}[A\\cos(\\omega_dt)+B\\sin(\\omega_dt)].</span><p>The frequency is <span class=\"fl-inline\">f_d=\\omega_d/(2\\pi)</span> and the envelope has decay time <span class=\"fl-inline\">1/\\beta</span>. A free phase already absorbs a time shift, so an independent trigger is needed to identify the absolute release time. Check parameter covariance, repeat scatter, clock calibration and sensitivity to the fitted time interval.</p><p><b>(d)</b> A constant residual suggests a baseline error. A progressively shifting phase suggests an incorrect frequency. Beats can signal another nearby mode. If the slope of the log peak envelope changes reproducibly with launch amplitude, test for nonlinear damping after checking the baseline and noise floor.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Initial control (1), displacement (1), velocity method (1).</li><li><b>(b), 3 points:</b> Trigger/pretrigger (1), sampling/duration (1), repeats (1).</li><li><b>(c), 3 points:</b> Fit model (1), uncertainty (1), residuals (1).</li><li><b>(d), 3 points:</b> Baseline/frequency (1), multiple mode (1), nonlinear decay (1).</li></ul><p><b>Acceptable alternatives:</b> Laser vibrometry, encoder, or accelerometer methods are acceptable with calibration/integration limits.</p><p><b>Common errors:</b> Measuring too briefly; fitting envelope without subtracting offset; calling beats damping.</p>"
 },
 "FRQ-11": {
  "page": 32,
  "why": "<p><b>(a)</b> With <span class=\"fl-inline\">i=\\dot q</span>, the source-free loop gives</p><span class=\"fl-display\">L\\ddot q+R\\dot q+\\frac qC=0</span><p>and <i>s<sup>2</sup>+(R/L)s+1/(LC)=0</i>.</p><p><b>(b)</b> Convert <span class=\"fl-inline\">L</span> and <span class=\"fl-inline\">C</span> to henries and farads. In <span class=\"fl-inline\">s^2+2\\alpha s+\\omega_0^2=0</span>, compare the constant and linear coefficients to identify the two rates.</p><span class=\"fl-display\">\\omega_0=1/\\sqrt{LC}=2000\\,\\mathrm{rad/s},\\quad  \\alpha=R/(2L)=600\\,\\mathrm{s^{-1}}</span><p>Since <i>α&lt;ω<sub>0</sub></i>, it is underdamped.</p><p><b>(c)</b> The imaginary part of the roots gives the observed oscillation frequency. Use it for the period, and use the undamped frequency for <span class=\"fl-inline\">Q</span>.</p><span class=\"fl-display\">\\omega_d=\\sqrt{2000^2-600^2}\\,\\mathrm{rad/s}\\approx1908\\,\\mathrm{rad/s}</span><span class=\"fl-display\">T_d=2\\pi/\\omega_d\\approx3.29\\,\\mathrm{ms},\\quad  Q=\\omega_0L/R\\approx1.67</span><p><b>(d)</b> The two roots coincide when <span class=\"fl-inline\">R/(2L)=1/\\sqrt{LC}</span>. Solve this equality for the resistance.</p><span class=\"fl-display\">R_\\mathrm{crit}=2\\sqrt{L/C}=200\\,\\Omega</span><p>At this resistance the repeated root gives <span class=\"fl-inline\">q=(A+Bt)e^{-\\omega_0t}</span>. Ringing disappears. If the initial current is zero, the charge returns monotonically from its initial value. With arbitrary initial current the linear factor can still pass through zero once.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Loop equation (1), exponential trial (1), characteristic equation (1).</li><li><b>(b), 3 points:</b> <i>ω<sub>0</sub></i> (1), <i>α</i> (1), class (1).</li><li><b>(c), 3 points:</b> Frequency (1), period (1), <i>Q</i> (1).</li><li><b>(d), 3 points:</b> formula (1), value (1), prediction (1).</li></ul><p><b>Acceptable alternatives:</b> Current-based roots are acceptable.</p><p><b>Common errors:</b> Using only added rather than total <i>R</i>; setting <i>ω<sub>d</sub>=ω<sub>0</sub></i>.</p>"
 },
 "FRQ-12": {
  "page": 34,
  "why": "<p><b>(a)</b> The loop equation is <span class=\"fl-inline\">LC\\ddot v_C+RC\\dot v_C+v_C=0</span>. Its roots are <span class=\"fl-inline\">-\\alpha\\pm i\\omega_d</span>, with <span class=\"fl-inline\">\\alpha=R/(2L)=600\\,\\mathrm{s^{-1}}</span> and <span class=\"fl-inline\">\\omega_0=1/\\sqrt{LC}=2000\\,\\mathrm{rad/s}</span>. Hence <span class=\"fl-inline\">\\omega_d=\\sqrt{\\omega_0^2-\\alpha^2}</span> is about <span class=\"fl-inline\">1908\\,\\mathrm{rad/s}</span> and the voltage has the form</p><span class=\"fl-display\">v_C\\approx e^{-600t}[A\\cos(1908t)+B\\sin(1908t)]</span><p><b>(b)</b> At <span class=\"fl-inline\">t=0</span> the cosine coefficient is the measured voltage <span class=\"fl-inline\">A=10.0\\,\\mathrm V</span>. Since <span class=\"fl-inline\">i=C\\dot v_C</span> and the initial current vanishes, the initial slope must be zero. Differentiating the envelope as well as the sine gives <span class=\"fl-inline\">\\dot v_C(0)=-\\alpha A+\\omega_d B</span>.</p><span class=\"fl-display\">-600A+1908B=0,\\quad  B\\approx3.14\\,\\mathrm{V}</span><p><b>(c)</b> The initial condition cancels the cosine coefficient in the derivative at every time. The sine coefficient reduces to <span class=\"fl-inline\">-\\alpha B-\\omega_dA=-A(\\alpha^2+\\omega_d^2)/\\omega_d</span>. Use <span class=\"fl-inline\">\\alpha^2+\\omega_d^2=\\omega_0^2</span> and multiply by <span class=\"fl-inline\">C</span>.</p><span class=\"fl-display\">i(t)=-C\\frac{A\\omega_0^2}{\\omega_d}e^{-\\alpha t}\\sin\\omega_dt</span><p>Thus <i>i(0)=0</i>, and from the loop equation</p><span class=\"fl-display\">\\left.\\frac{di}{dt}\\right|_0=-\\frac{v_C(0)}L=-200\\,\\mathrm{A/s}</span><p><b>(d)</b> With zero initial current, the initial energy is entirely electric. Use the measured voltage and <span class=\"fl-inline\">C=5.00\\,\\mu\\mathrm F</span>.</p><span class=\"fl-display\">E_0=\\frac12  C(10.0)^2=2.50\\times10^{-4}\\,\\mathrm{J}</span><p>The field energy moves between capacitor and inductor as the circuit oscillates. Multiply the loop equation by <span class=\"fl-inline\">i</span> and use <span class=\"fl-inline\">i=C\\dot v_C</span> to see the loss in each cycle.</p><span class=\"fl-display\">\\frac{d}{dt}\\left(\\frac12 Cv_C^2+\\frac12 Li^2\\right)=-Ri^2.</span><p>Both fields decay to zero. The resistor ultimately receives the full initial energy as heat.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Envelope (1), sine/cosine (1), numerical rates (1).</li><li><b>(b), 3 points:</b> <i>A</i> (1), current condition (1), <i>B</i> (1).</li><li><b>(c), 3 points:</b> current relation (1), derivative equation (1), value/units (1).</li><li><b>(d), 3 points:</b> energy formula (1), value (1), exchange/dissipation (1).</li></ul><p><b>Acceptable alternatives:</b> Charge coefficients earn full credit after conversion.</p><p><b>Common errors:</b> Setting <i>B=0</i> despite envelope derivative; making current discontinuous.</p>"
 },
 "FRQ-13": {
  "page": 35,
  "why": "<p><b>(a)</b> Use <span class=\"fl-inline\">\\omega_0^2=1/(LC)</span> and <span class=\"fl-inline\">\\alpha=R/(2L)</span>. The complex roots give <span class=\"fl-inline\">\\omega_d=\\sqrt{\\omega_0^2-\\alpha^2}</span> and the ratio <span class=\"fl-inline\">\\omega_0/(2\\alpha)</span> gives <span class=\"fl-inline\">Q</span>.</p><span class=\"fl-display\">\\omega_0\\approx3162\\,\\mathrm{rad/s},\\quad  \\alpha=1000\\,\\mathrm{s^{-1}},\\quad  \\omega_d=3000\\,\\mathrm{rad/s},\\quad  Q\\approx1.581</span><p><b>(b)</b> Subtract the final voltage to get a free response. Zero initial capacitor voltage sets the cosine coefficient to <span class=\"fl-inline\">-5.00\\ \\mathrm V</span>. Zero current imposes <span class=\"fl-inline\">\\dot v_C(0)=0</span>, making the sine coefficient <span class=\"fl-inline\">\\alpha/\\omega_d</span> times the cosine coefficient.</p><span class=\"fl-display\">v_C=5.00\\big[1-e^{-1000t}\\big(\\cos3000t+\\frac13\\sin3000t\\big)\\big]\\,\\mathrm{V}</span><p><b>(c)</b> Differentiating the step response cancels the cosine terms and leaves a positive constant times <span class=\"fl-inline\">e^{-\\alpha t}\\sin\\omega_d t</span>. Its first positive-time zero occurs at <span class=\"fl-inline\">\\omega_d t=\\pi</span>, where the decaying factor is the fractional overshoot.</p><span class=\"fl-display\">M_p=e^{-\\pi\\alpha/\\omega_d}=e^{-\\pi/3}\\approx0.351</span><p>Keep the unrounded overshoot fraction to get a first peak of <span class=\"fl-inline\">5.00(1+e^{-\\pi/3})\\ \\mathrm V\\approx6.75\\ \\mathrm V</span> at</p><span class=\"fl-display\">t_p=\\pi/\\omega_d\\approx1.047\\,\\mathrm{ms}</span><p><b>(d)</b> The formula gives <i>v<sub>C</sub>(0)=0</i>, <i>dv<sub>C</sub>/dt(0)=0</i>, and <i>v<sub>C</sub>(∞)=5.00 V</i>. Source resistance, winding loss, probe loading, or finite step rise changes the result.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Four values, with one point for each two correct values and one for regime/units (3).</li><li><b>(b), 3 points:</b> Final value (1), exponential bracket (1), coefficient (1).</li><li><b>(c), 3 points:</b> overshoot (1), peak voltage (1), peak time (1).</li><li><b>(d), 3 points:</b> initial check (1), final check (1), nonideality (1).</li></ul><p><b>Acceptable alternatives:</b> A homogeneous-deviation derivation is acceptable.</p><p><b>Common errors:</b> Treating <i>M<sub>p</sub></i> as total peak ratio; omitting the sine term.</p>"
 },
 "FRQ-14": {
  "page": 35,
  "why": "<p><b>(a)</b> Set the discriminant of the charge equation to zero. Compare each total resistance with the unrounded critical value before classifying the roots.</p><span class=\"fl-display\">R_\\mathrm{crit}=2\\sqrt{0.0100/(10.0\\times10^{-6})}\\,\\Omega\\approx63.25\\,\\Omega</span><p><i>20.0 Ω</i> is underdamped, <i>63.2 Ω</i> is just under critical within its rounding, and <i>200 Ω</i> is overdamped.</p><p><b>(b)</b> For <i>20.0 Ω</i>: <i>Q=1.581</i>, <i>α=1000 s<sup>−1</sup></i>, <i>ω<sub>d</sub>=3000 rad s<sup>−1</sup></i>. For <i>63.2 Ω</i>: <i>Q=0.5004</i>, <i>α=3160 s<sup>−1</sup></i>, and <i>ω<sub>d</sub>≈120 rad s<sup>−1</sup></i>; treating <i>63.2</i> as rounded critical gives <i>ω<sub>d</sub>≈0</i>.</p><p><b>(c)</b> At <i>200 Ω</i>, <i>α=10 000 s<sup>−1</sup></i>:</p><span class=\"fl-display\">s\\approx\\left(-10000\\pm\\sqrt{10000^2-3162^2}\\right)\\,\\mathrm{s^{-1}}</span><p>or <i>-513</i> and <i>-19 487 s<sup>−1</sup></i>. The slow time is <i>1/513=1.95 ms</i>.</p><p><b>(d)</b> The first trace rings and overshoots; the near-critical trace approaches rapidly without visible ringing; the overdamped trace is a two-exponential monotonic return with a slow tail. Excessive <i>R</i> limits current and makes the slow root smaller in magnitude.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Critical value (1), three classes (2).</li><li><b>(b), 3 points:</b> <i>20 Ω</i> set (1), <i>63.2 Ω</i> set (1), rounding comment (1).</li><li><b>(c), 3 points:</b> root setup (1), roots (1), slow time (1).</li><li><b>(d), 3 points:</b> three trace descriptions (2), large-<i>R</i> explanation (1).</li></ul><p><b>Acceptable alternatives:</b> Treating <i>63.2 Ω</i> exactly as critical earns full credit because the value is rounded.</p><p><b>Common errors:</b> Calling <i>200 Ω</i> fastest; predicting ringing above critical.</p>"
 },
 "FRQ-15": {
  "page": 36,
  "why": "<p><b>(a)</b> Use a high-impedance probe or suitable differential probe for <i>v<sub>C</sub></i>, and infer current from a calibrated low-inductance sense resistor. Keep an earth-referenced ground clip only at circuit ground; otherwise use a rated differential/isolated method.</p><p><b>(b)</b> Analog bandwidth should exceed ring and edge content; sample rate should provide many points per fastest feature. Trigger on the step, preserve pretrigger baseline, and record several envelope times.</p><p><b>(c)</b> Include probe <i>R,C</i>, generator resistance, winding and switch resistance. Fit <i>α=R<sub>total</sub>/(2L)</i> versus added <i>R</i>; the intercept estimates hidden series loss.</p><p><b>(d)</b> Calibrate timebase, gains, probe attenuation, and phase/polarity. Repeat resistances and directions, propagate component and fit uncertainty, inspect residuals, and compare <i>Q</i> from decay with component prediction.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Voltage probe (1), current method (1), grounding safety (1).</li><li><b>(b), 3 points:</b> Bandwidth/sample (1), trigger (1), record length (1).</li><li><b>(c), 3 points:</b> Loading list (1), <i>α</i> relation (1), intercept inference (1).</li><li><b>(d), 3 points:</b> Calibration (1), repeats/uncertainty (1), residual/independent check (1).</li></ul><p><b>Acceptable alternatives:</b> A rated current probe may replace the sense resistor.</p><p><b>Common errors:</b> Grounding a floating node; relying on sample rate while ignoring analog bandwidth.</p>"
 },
 "FRQ-16": {
  "page": 37,
  "why": "<p><b>(a)</b> Channel 1 represents the charge state through <i>q=Cv<sub>C</sub></i>. Channel 2 gives current:</p><span class=\"fl-display\">i=v_R/R</span><p>with signed probe polarity.</p><p><b>(b)</b> At <i>0<sup>+</sup></i>, <i>v<sub>C</sub>=0</i> and <i>i=0</i>, so ideal <i>v<sub>R</sub>=0</i>. The source step initially appears mainly across the inductor.</p><p><b>(c)</b> At long DC time, <i>v<sub>C</sub>=V<sub>0</sub></i>, current and <i>v<sub>R</sub></i> are zero.</p><p><b>(d)</b> Capacitor electric and inductor magnetic energies exchange; current peaks between capacitor-voltage extrema, while resistance shrinks the envelope. Probe delay, AC-coupling baseline, clipping, or bandwidth can distort the apparent relation.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Charge link (1), current equation (1), polarity (1).</li><li><b>(b), 3 points:</b> Capacitor value (1), current/resistor value (1), inductor interpretation (1).</li><li><b>(c), 3 points:</b> Capacitor final (1), current final (1), resistor final (1).</li><li><b>(d), 3 points:</b> Energy exchange (1), phase relation (1), artifact (1).</li></ul><p><b>Acceptable alternatives:</b> Direct current-probe interpretation is acceptable.</p><p><b>Common errors:</b> Assuming capacitor voltage instantly equals source; treating resistor voltage as charge.</p>"
 },
 "FRQ-17": {
  "page": 38,
  "why": "<p><b>(a)</b> Current through the resistor is <span class=\"fl-inline\">(V_0-v_C)/R</span>. Equate this to <span class=\"fl-inline\">C\\,dv_C/dt</span>. The remaining voltage <span class=\"fl-inline\">V_0-v_C</span> then decays exponentially from <span class=\"fl-inline\">V_0</span> with time constant <span class=\"fl-inline\">RC</span>.</p><span class=\"fl-display\">RC\\frac{dv_C}{dt}+v_C=V_0,\\quad  v_C=V_0(1-e^{-t/(RC)})</span><span class=\"fl-display\">\\tau=RC=(15.0\\,\\mathrm{k}\\Omega)(20.0\\,\\mu\\mathrm F)=0.300\\,\\mathrm{s}</span><p><b>(b)</b> After one time constant the resistor carries the fraction <span class=\"fl-inline\">e^{-1}</span> of the original step voltage. The capacitor has acquired the rest. Using the resistor voltage to find the current gives</p><span class=\"fl-display\">v_C=9.00(1-e^{-1})\\,\\mathrm{V}\\approx5.69\\,\\mathrm{V}</span><span class=\"fl-display\">i=\\frac{V_0}R e^{-1}=(0.600\\,\\mathrm{mA})e^{-1}\\approx0.221\\,\\mathrm{mA}</span><p><b>(c)</b> Reaching <span class=\"fl-inline\">99.0\\%</span> means the voltage still missing is <span class=\"fl-inline\">1.0\\%</span> of the final step. It is this remaining fraction that decays exponentially.</p><span class=\"fl-display\">0.01=e^{-t/\\tau}\\implies t=\\tau\\ln100\\approx1.38\\,\\mathrm{s}</span><p><b>(d)</b> The probe places its resistance <span class=\"fl-inline\">R_p</span> and capacitance <span class=\"fl-inline\">C_p</span> across the capacitor. At steady state the two resistors form a divider. To find the time constant, set the ideal voltage source to zero, so the capacitor sees the two resistors in parallel.</p><span class=\"fl-display\">V_\\infty=V_0\\frac{R_p}{R+R_p},</span><span class=\"fl-display\">\\tau_{\\rm loaded}=(R\\parallel R_p)(C+C_p).</span><p>Finite <span class=\"fl-inline\">R_p</span> lowers the final voltage and reduces the effective resistance. Extra capacitance lengthens the time constant at fixed resistance. Both capacitors share one voltage, leaving a single real decay rate and no oscillatory mode.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Equation (1), solution (1), time constant (1).</li><li><b>(b), 3 points:</b> Voltage (1), current form (1), value/units (1).</li><li><b>(c), 3 points:</b> remaining-error equation (1), logarithm (1), time (1).</li><li><b>(d), 3 points:</b> two loading effects (2), one-state explanation (1).</li></ul><p><b>Acceptable alternatives:</b> Charge form is acceptable.</p><p><b>Common errors:</b> Using <i>R/C</i>; calling <i>36.8%</i> the charged fraction.</p>"
 },
 "FRQ-18": {
  "page": 39,
  "why": "<p><b>(a)</b> With zero initial current, the transient must cancel the eventual value <span class=\"fl-inline\">V_0/R</span> at <span class=\"fl-inline\">t=0</span>. The source-free equation gives the decay rate <span class=\"fl-inline\">R/L</span>.</p><span class=\"fl-display\">L\\frac{di}{dt}+Ri=V_0,\\quad  i=\\frac{V_0}R(1-e^{-tR/L})</span><span class=\"fl-display\">I_\\infty=0.500\\,\\mathrm{A},\\quad \\tau=L/R=2.50\\,\\mathrm{ms}</span><p><b>(b)</b> At one <i>τ</i>,</p><span class=\"fl-display\">i=0.500(1-e^{-1})\\,\\mathrm{A}\\approx0.316\\,\\mathrm{A}</span><span class=\"fl-display\">v_L=V_0e^{-1}\\approx8.83\\,\\mathrm{V}</span><p><b>(c)</b> Opening the path forces the inductor to generate a potentially large voltage to maintain current. A flyback path allows current continuity and dissipates energy over a controlled, usually slower transient.</p><p><b>(d)</b> Winding resistance, core loss/saturation, parasitic capacitance, and diode drop are nonideal. One inductive store plus resistance gives one first-order root; RLC ringing requires capacitor exchange.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Equation/solution (1), final current (1), time constant (1).</li><li><b>(b), 3 points:</b> current (1), voltage relation (1), value/units (1).</li><li><b>(c), 3 points:</b> continuity/high voltage (1), flyback path (1), changed decay (1).</li><li><b>(d), 3 points:</b> two nonidealities (2), no-ringing explanation (1).</li></ul><p><b>Acceptable alternatives:</b> A snubber or clamp may replace the diode if its path is explained.</p><p><b>Common errors:</b> Making current jump to zero; claiming the diode removes energy instantly.</p>"
 },
 "FRQ-19": {
  "page": 39,
  "why": "<p><b>(a)</b> Each ratio is <i>0.750</i>, supporting one exponential over these peaks. Thus</p><span class=\"fl-display\">\\Lambda=\\ln(1/0.750)\\approx0.2877,\\quad  \\alpha=\\frac{\\Lambda}{0.500\\,\\mathrm{ms}}\\approx575\\,\\mathrm{s^{-1}}</span><p><b>(b)</b> The interval between successive positive peaks is one full period. Recover the undamped frequency by combining the observed angular frequency and the fitted decay rate in quadrature.</p><span class=\"fl-display\">\\omega_d=\\frac{2\\pi}{0.500\\,\\mathrm{ms}}\\approx12566\\,\\mathrm{rad/s}</span><span class=\"fl-display\">\\omega_0=\\sqrt{\\omega_d^2+\\alpha^2}\\approx12580\\,\\mathrm{rad/s}</span><span class=\"fl-display\">Q=\\frac{\\omega_0}{2\\alpha}\\approx10.9</span><p><b>(c)</b> Once <span class=\"fl-inline\">L</span> is known, solve <span class=\"fl-inline\">\\alpha=R/(2L)</span> for total resistance and <span class=\"fl-inline\">\\omega_0^2=1/(LC)</span> for capacitance.</p><span class=\"fl-display\">R=2L\\alpha\\approx2(0.00800)(575.36)\\,\\Omega\\approx9.21\\,\\Omega</span><span class=\"fl-display\">C=\\frac1{L\\omega_0^2}\\approx0.790\\,\\mu\\mathrm F</span><p><b>(d)</b> Fit all samples and inspect log-envelope linearity and alternating residuals. Voltage noise/baseline, timebase, peak interpolation, extra modes, or component tolerance contribute uncertainty.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Ratios (1), decrement (1), <i>α</i> (1).</li><li><b>(b), 3 points:</b> <i>ω<sub>d</sub></i> (1), <i>ω<sub>0</sub></i> (1), <i>Q</i> (1).</li><li><b>(c), 3 points:</b> resistance (1), capacitance relation (1), value/units (1).</li><li><b>(d), 3 points:</b> residual test (1), two sources (2).</li></ul><p><b>Acceptable alternatives:</b> A nonlinear fit with confidence intervals is acceptable.</p><p><b>Common errors:</b> Using adjacent opposite-sign peaks; forgetting total rather than added resistance.</p>"
 },
 "FRQ-20": {
  "page": 41,
  "why": "<p><b>(a)</b> Mechanical <i>x,v</i> map to electrical <i>q,i</i>. Spring/capacitor and mass/inductor store potential/electric and kinetic/magnetic energy; damper/resistor dissipates. Both second-order characteristic equations have under-, critical-, and overdamped roots.</p><p><b>(b)</b> Ordinary release keeps position and velocity continuous unless there is impulse; force and acceleration may jump. Finite electrical switching keeps capacitor voltage and inductor current continuous; resistor or inductor voltage may jump.</p><p><b>(c)</b> Weak loss gives high <i>Q</i>, long ringdown, narrow bandwidth, and large overshoot. In series RLC, raising total <i>R</i> raises <i>α</i>, lowers <i>Q</i>, lowers <i>ω<sub>d</sub></i>, and reduces overshoot until critical; excessive <i>R</i> creates a slow overdamped root.</p><p><b>(d)</b> Predict roots and state limits; calibrate components, drive, probes, timebase, bandwidth, and sample rate; trigger with prehistory; record several decay times; repeat several <i>R</i>; fit full complex/state traces; inspect residuals; include loading and uncertainty. RC and RL validate individual continuity/time constants but lack two-store exchange.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> State mapping (1), energy/loss mapping (1), roots (1).</li><li><b>(b), 3 points:</b> Mechanical continuity (1), electrical continuity (1), jump distinction (1).</li><li><b>(c), 3 points:</b> Time-frequency <i>Q</i> link (1), resistance trends (1), overdamped caveat (1).</li><li><b>(d), 3 points:</b> Acquisition/calibration (1), fitting/validation (1), RC/RL distinction (1).</li></ul><p><b>Acceptable alternatives:</b> Flux/current state variables or a parallel resonator are acceptable if mapped consistently.</p><p><b>Common errors:</b> Replacing RLC with one exponential; ignoring probe/source loading; assuming more resistance always settles faster.</p>"
 }
});
