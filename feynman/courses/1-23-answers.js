Feynman.add('1-23', 'answers', {
 "MCQ-01": {
  "answer": "D",
  "page": 3,
  "why": "<p>Multiply the amplitude by the time factor before projecting onto the real axis.</p><span class=\"fl-display\">Xe^{i\\omega t}=Ae^{i(\\omega t-\\delta)}.</span><p>The real part is <span class=\"fl-inline\">A\\cos(\\omega t-\\delta)</span>. The modulus <span class=\"fl-inline\">A</span> tells us the radius of the phasor, while the projection gives the displacement at each instant.</p>",
  "other": {
   "A": "<p>The modulus is constant, but the real projection varies sinusoidally.</p>",
   "B": "<p>It changes cosine to sine and reverses the stated lag convention.</p>",
   "C": "<p><i>Ae<sup>+iδ</sup></i>, not <i>Ae<sup>−iδ</sup></i>, would give this phase under the real-part rule.</p>"
  }
 },
 "MCQ-02": {
  "answer": "C",
  "page": 3,
  "why": "<p>Keep the constant amplitude outside the derivative and differentiate the exponential by the chain rule.</p><span class=\"fl-display\">\\frac d{dt}(Xe^{i\\omega t})=(i\\omega X)e^{i\\omega t}.</span><p>For positive frequency, the factor <span class=\"fl-inline\">i</span> rotates the phasor through a quarter turn and <span class=\"fl-inline\">\\omega</span> supplies the scale and inverse-time units.</p>",
  "other": {
   "A": "<p>Exponential decay describes a transient, not differentiation of a pure harmonic factor.</p>",
   "B": "<p><i>-ω<sup>2</sup></i> is the factor for two derivatives.</p>",
   "D": "<p>Division by <i>iω</i> corresponds to harmonic integration, subject to a constant.</p>"
  }
 },
 "MCQ-03": {
  "answer": "B",
  "page": 3,
  "why": "<p>For the same angular frequency, add the complex coefficients before taking a magnitude. Their real and imaginary parts form the legs of a right triangle.</p><span class=\"fl-display\">Z=3+4i,\\qquad |Z|=\\sqrt{3^2+4^2}=5.</span><p>The phase relative to the first signal is <span class=\"fl-inline\">\\arctan(4/3)\\simeq53.1^\\circ</span>. The amplitude lies between the two collinear limits <span class=\"fl-inline\">4-3=1</span> and <span class=\"fl-inline\">4+3=7</span>.</p>",
  "other": {
   "A": "<p>Multiplying components does not compute a sum's modulus.</p>",
   "C": "<p>Adding magnitudes assumes the phasors point in the same direction.</p>",
   "D": "<p>Subtracting magnitudes applies only to opposite collinear phasors.</p>"
  }
 },
 "MCQ-04": {
  "answer": "A",
  "page": 3,
  "why": "<p>Choosing <i>e<sup>iω t</sup></i> versus <i>e<sup>−iω t</sup></i> reverses how phase signs and imaginary impedances are recorded.</p><p>Observable amplitude and relative timing remain invariant after a consistent conversion.</p>",
  "other": {
   "B": "<p>A representation convention does not change the physical frequency.</p>",
   "C": "<p>Both exponential signs support differentiation when used consistently.</p>",
   "D": "<p>Damping is a physical/model parameter, not selected by notation.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 4,
  "why": "<p>At fixed frequency take the modulus of <span class=\"fl-inline\">X=\\chi(\\omega)F</span>. Complex magnitudes multiply and the force amplitude is nonzero, so</p><span class=\"fl-display\">|X|=|\\chi(\\omega)|\\,|F|,\\qquad |\\chi|=\\frac{|X|}{|F|}.</span><p>For instance, a <span class=\"fl-inline\">2\\,\\mathrm N</span> drive producing a <span class=\"fl-inline\">6\\,\\mathrm{mm}</span> displacement amplitude gives <span class=\"fl-inline\">|\\chi|=3\\,\\mathrm{mm/N}</span>. The argument of <span class=\"fl-inline\">\\chi</span> specifies the phase shift separately.</p>",
  "other": {
   "A": "<p>Frequency is the independent argument of the susceptibility.</p>",
   "C": "<p>Energy loss also requires the phase and a power calculation.</p>",
   "D": "<p>A frequency-domain steady transfer function does not encode arbitrary initial data.</p>"
  }
 },
 "MCQ-06": {
  "answer": "C",
  "page": 4,
  "why": "<p>A sensor returns a calibrated real quantity such as displacement, voltage, amplitude, or quadrature.</p><p>Complex notation organizes two real quadratures; it does not make a physical coordinate nonreal.</p>",
  "other": {
   "A": "<p>The symbol <i>i</i> is part of the representation and is not a sensor output.</p>",
   "B": "<p>A readout rule is necessary to connect complex notation to an observable.</p>",
   "D": "<p>Modulus is constant for one pure phasor and need not equal instantaneous displacement.</p>"
  }
 },
 "MCQ-07": {
  "answer": "D",
  "page": 4,
  "why": "<p>Multiplication by <i>iω</i> advances the phasor argument by <i>π/2</i>.</p><p>The sign of an instantaneous real velocity still depends on time; the statement concerns harmonic phase.</p>",
  "other": {
   "A": "<p>Velocity is not generally in phase with harmonic displacement.</p>",
   "B": "<p>A half-cycle shift relates acceleration to displacement.</p>",
   "C": "<p>A full turn represents no phase change.</p>"
  }
 },
 "MCQ-08": {
  "answer": "A",
  "page": 4,
  "why": "<p><i>√((-6)<sup>2</sup>+8<sup>2</sup>)=10 mm</i>.</p><p>The point lies in quadrant II, a separate fact needed for its argument but not its modulus.</p>",
  "other": {
   "B": "<p>Fourteen is the sum of component magnitudes, not Euclidean length.</p>",
   "C": "<p>Two is their absolute difference and has no general modulus role.</p>",
   "D": "<p>One hundred is modulus squared and has units of square millimetres.</p>"
  }
 },
 "MCQ-09": {
  "answer": "D",
  "page": 4,
  "why": "<p>It combines inertia, viscous damping, restoring force, and the stated drive.</p><p>Each left-side term has force units, providing a rapid dimensional check.</p>",
  "other": {
   "A": "<p>Its spring and damping signs do not represent the standard force balance as written.</p>",
   "B": "<p>It is first order and lacks inertial acceleration.</p>",
   "C": "<p><i>cx<sup>2</sup></i> is nonlinear and no sinusoidal drive is present.</p>"
  }
 },
 "MCQ-10": {
  "answer": "A",
  "page": 5,
  "why": "<p>A viscous coefficient multiplies speed to give force. Dividing the newton by the meter per second gives</p><span class=\"fl-display\">[c]=\\frac{\\mathrm N}{\\mathrm{m/s}}=\\mathrm{N\\,s/m}=\\mathrm{kg/s}.</span><p>The minus sign in the force specifies opposition to motion and leaves the units unchanged.</p>",
  "other": {
   "B": "<p>Multiplying <span class=\"fl-inline\">\\mathrm{N/m}</span> by displacement would give a force. Velocity requires one more factor of time in the coefficient.</p>",
   "C": "<p>These are units of momentum. Dividing that momentum by distance gives the required <span class=\"fl-inline\">\\mathrm{kg/s}</span>.</p>",
   "D": "<p>Joules per second measure power. Dissipated power is <span class=\"fl-inline\">c\\dot x^2</span>, so two factors of speed separate those units from the units of <span class=\"fl-inline\">c</span>.</p>"
  }
 },
 "MCQ-11": {
  "answer": "B",
  "page": 5,
  "why": "<p>Differentiate <span class=\"fl-inline\">Xe^{i\\omega t}</span> once to multiply by <span class=\"fl-inline\">i\\omega</span> and twice to multiply by <span class=\"fl-inline\">-\\omega^2</span>. Cancel the common exponential in the equation of motion.</p><span class=\"fl-display\">(k-m\\omega^2+ic\\omega)X=F_0.</span><p>Divide by the complex stiffness to find <span class=\"fl-inline\">X</span>. Its magnitude is the displacement amplitude and its argument gives the phase relative to a real positive <span class=\"fl-inline\">F_0</span>.</p>",
  "other": {
   "A": "<p>A decaying factor would leave no response at long times even though the periodic drive continues. The steady phasor is constant.</p>",
   "C": "<p>The second derivative contributes <span class=\"fl-inline\">-\\omega^2</span> and the first contributes <span class=\"fl-inline\">i\\omega</span>. Replacing both by positive real factors loses the phase lag.</p>",
   "D": "<p>The proposed quotient has units of inverse length. Dividing force by dynamic stiffness gives a displacement.</p>"
  }
 },
 "MCQ-12": {
  "answer": "C",
  "page": 5,
  "why": "<p>The denominator is the modulus of <i>k-mω<sup>2</sup>+icω</i>.</p><p>The formula approaches <i>F<sub>0</sub>/k</i> at low frequency and <i>F<sub>0</sub>/(mω<sup>2</sup>)</i> at high frequency.</p>",
  "other": {
   "A": "<p>Its units and frequency dependence do not match compliance.</p>",
   "B": "<p>It omits damping and would diverge at the undamped natural frequency.</p>",
   "D": "<p>Magnitudes of perpendicular complex components do not add linearly.</p>"
  }
 },
 "MCQ-13": {
  "answer": "C",
  "page": 5,
  "why": "<p>Above <i>ω<sub>0</sub></i>, real dynamic stiffness is negative and its imaginary part positive, placing the lag in quadrant II.</p><p>This is why <i>atan2</i> is safer than a one-argument inverse tangent.</p>",
  "other": {
   "A": "<p>Such a small lag describes frequencies well below resonance.</p>",
   "B": "<p>Positive viscous damping does not make the displacement lead the positive-frequency drive under this convention.</p>",
   "D": "<p>A lag beyond <i>π</i> is not the continuous physical branch here.</p>"
  }
 },
 "MCQ-14": {
  "answer": "D",
  "page": 6,
  "why": "<p>At fixed drive amplitude, both the inertial and viscous terms vanish relative to <span class=\"fl-inline\">k</span> as <span class=\"fl-inline\">\\omega\\to0</span>. Thus <span class=\"fl-inline\">X=F_0/(k-m\\omega^2+ic\\omega)</span> tends to the real positive static displacement <span class=\"fl-inline\">F_0/k</span>. The phase lag tends to zero.</p>",
  "other": {
   "A": "<p>Inertial dominance is the high-frequency limit.</p>",
   "B": "<p>The spring has finite static compliance <span class=\"fl-inline\">1/k</span>. Under a slowly varying nonzero load it follows the force with a finite displacement.</p>",
   "C": "<p>Damping does not dominate as frequency tends to zero when <i>k&gt;0</i>.</p>"
  }
 },
 "MCQ-15": {
  "answer": "A",
  "page": 6,
  "why": "<p>The real part of the dynamic stiffness approaches <span class=\"fl-inline\">-m\\omega^2</span> in the high-frequency limit. Taking the magnitude gives</p><span class=\"fl-display\">|X|=\\frac{F_0}{\\sqrt{(k-m\\omega^2)^2+c^2\\omega^2}}\\sim\\frac{F_0}{m\\omega^2}.</span><p>The negative real sign makes the displacement nearly opposite to the force. Doubling a sufficiently high frequency reduces the amplitude by about a factor of four.</p>",
  "other": {
   "B": "<p>A response set only by the spring is appropriate when inertia and damping are negligible. At high frequency the inertial term dominates.</p>",
   "C": "<p>The damping term grows linearly in frequency. Its ratio to <span class=\"fl-inline\">m\\omega^2</span> is <span class=\"fl-inline\">c/(m\\omega)</span>, which tends to zero.</p>",
   "D": "<p>This amplitude would grow with frequency. A fixed force produces a limited acceleration, so the displacement needed to produce it falls as frequency rises.</p>"
  }
 },
 "MCQ-16": {
  "answer": "B",
  "page": 6,
  "why": "<p>Elastic and inertial terms cancel, leaving the positive imaginary damping term and a quarter-cycle displacement lag.</p><p>At this frequency, velocity is in phase with the applied force.</p>",
  "other": {
   "A": "<p>Zero lag occurs only in the low-frequency limit.</p>",
   "C": "<p>A half-cycle lag is approached at very high frequency.</p>",
   "D": "<p>Drive amplitude scales response magnitude but not this linear phase relation.</p>"
  }
 },
 "MCQ-17": {
  "answer": "D",
  "page": 6,
  "why": "<p>For a fixed drive amplitude, maximize displacement by minimizing the squared magnitude of the dynamic stiffness, <span class=\"fl-inline\">D=(k-m\\omega^2)^2+c^2\\omega^2</span>. At a positive peak, <span class=\"fl-inline\">dD/d\\omega=0</span> implies</p><span class=\"fl-display\">2m(k-m\\omega^2)=c^2.</span><p>With <span class=\"fl-inline\">\\beta=c/(2m)</span> this gives <span class=\"fl-inline\">\\omega_{\\rm peak}=\\sqrt{\\omega_0^2-2\\beta^2}</span>. For weak damping this is slightly below <span class=\"fl-inline\">\\omega_0</span>. A nonzero displacement peak requires <span class=\"fl-inline\">\\omega_0^2&gt;2\\beta^2</span>.</p>",
  "other": {
   "A": "<p>At frequencies far above <span class=\"fl-inline\">\\omega_0</span> the displacement decreases as <span class=\"fl-inline\">1/\\omega^2</span>. The inertial term prevents a large response there.</p>",
   "B": "<p>A resonant peak, when present, is not the static endpoint.</p>",
   "C": "<p>For positive damping the displacement peak satisfies <span class=\"fl-inline\">\\omega_{\\rm peak}^2=\\omega_0^2-2\\beta^2</span> when a finite-frequency peak exists. The power peak stays at <span class=\"fl-inline\">\\omega_0</span>.</p>"
  }
 },
 "MCQ-18": {
  "answer": "B",
  "page": 7,
  "why": "<p>With fixed peak drive <span class=\"fl-inline\">F_0</span> and <span class=\"fl-inline\">c&gt;0</span>, the mean absorbed power equals <span class=\"fl-inline\">c\\omega^2 A^2/2</span>. Substituting the displacement amplitude and dividing numerator and denominator by <span class=\"fl-inline\">\\omega^2</span> gives</p><span class=\"fl-display\">\\langle P\\rangle=\\frac{cF_0^2/2}{(k/\\omega-m\\omega)^2+c^2}.</span><p>The square in the denominator vanishes at <span class=\"fl-inline\">\\omega=\\sqrt{k/m}</span>. The power peaks there even though the displacement peak shifts with damping.</p>",
  "other": {
   "A": "<p>Static displacement is a zero-frequency compliance, not a resonance peak.</p>",
   "C": "<p>Displacement peak shifts with damping and can disappear as a nonzero maximum.</p>",
   "D": "<p>Initial transient amplitude is selected by initial conditions, not this frequency criterion.</p>"
  }
 },
 "MCQ-19": {
  "answer": "A",
  "page": 7,
  "why": "<p>The force must be multiplied by velocity. Differentiating the displacement and expanding the shifted sine gives</p><span class=\"fl-display\">v=A\\omega(\\sin\\delta\\cos\\omega t-\\cos\\delta\\sin\\omega t).</span><p>Over a cycle <span class=\"fl-inline\">\\cos^2\\omega t</span> averages to <span class=\"fl-inline\">1/2</span> and <span class=\"fl-inline\">\\cos\\omega t\\sin\\omega t</span> averages to zero. Therefore</p><span class=\"fl-display\">\\langle Fv\\rangle=\\tfrac12 F_0 A\\omega\\sin\\delta.</span><p>This is nonnegative over the passive lag range <span class=\"fl-inline\">0\\le\\delta\\le\\pi</span>.</p>",
  "other": {
   "B": "<p>It lacks a frequency factor and uses the displacement-phase cosine.</p>",
   "C": "<p>The velocity relation changes the relevant phase factor from cosine to sine.</p>",
   "D": "<p>Force times displacement is energy. Dividing that product by angular frequency gives joule seconds, whereas power requires joules per second.</p>"
  }
 },
 "MCQ-20": {
  "answer": "D",
  "page": 7,
  "why": "<p>The mechanical energy returns to its starting value after one complete steady cycle. Its mean rate of change therefore vanishes. For a viscous force <span class=\"fl-inline\">-c\\dot x</span>, balancing work and dissipation gives</p><span class=\"fl-display\">\\langle P_{\\rm in}\\rangle=c\\langle\\dot x^2\\rangle</span><span class=\"fl-display\">=\\tfrac12c\\omega^2A^2.</span><p>The last step uses the mean square of a sinusoidal velocity of amplitude <span class=\"fl-inline\">\\omega A</span>. The energy dissipated in one cycle is this average power times the period.</p>",
  "other": {
   "A": "<p>Average stored energy is steady, so its cycle-average time derivative is zero.</p>",
   "B": "<p>Positive damping permits positive net input that replaces losses.</p>",
   "C": "<p>Maximum spring energy is energy, not an average rate.</p>"
  }
 },
 "MCQ-21": {
  "answer": "C",
  "page": 7,
  "why": "<p>For a viscous force <span class=\"fl-inline\">-c\\dot x</span>, the power response falls to half its peak when <span class=\"fl-inline\">|k-m\\omega^2|=c\\omega</span>. The two positive roots have separation <span class=\"fl-inline\">\\Delta\\omega=c/m</span>. Thus</p><span class=\"fl-display\">Q=\\frac{\\omega_0}{\\Delta\\omega}=\\frac{m\\omega_0}{c}.</span><p>A smaller damping coefficient gives a narrower peak. For weak loss the fractional energy loss per cycle during free decay is approximately <span class=\"fl-inline\">2\\pi/Q</span>.</p>",
  "other": {
   "A": "<p>With drive force amplitude <span class=\"fl-inline\">F_0</span> and displacement amplitude <span class=\"fl-inline\">A</span>, this ratio has units of inverse seconds. A quality factor is dimensionless.</p>",
   "B": "<p>It is the reciprocal of the desired weak-loss measure.</p>",
   "D": "<p>Substituting <span class=\"fl-inline\">k=m\\omega_0^2</span> reduces this expression to <span class=\"fl-inline\">m/c</span>, a time. It still needs a frequency factor.</p>"
  }
 },
 "MCQ-22": {
  "answer": "D",
  "page": 8,
  "why": "<p>Subtract the lower half-power frequency from the upper to obtain the full width. Divide the peak frequency by that width.</p><span class=\"fl-display\">\\Delta\\omega=(104-96)\\,\\mathrm{rad/s}=8\\,\\mathrm{rad/s},</span><span class=\"fl-display\">Q\\simeq\\frac{100}{8}=12.5.</span><p>The angular-frequency units cancel. The distance from the peak to one side is only about half the width and would overestimate <span class=\"fl-inline\">Q</span> by a factor of two.</p>",
  "other": {
   "A": "<p>Multiplying center and width gives a dimensional quantity, not <i>Q</i>.</p>",
   "B": "<p>Eight is the bandwidth, not the quality factor.</p>",
   "C": "<p>Twenty-five would follow from using a width of four instead of the full eight-unit separation.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 8,
  "why": "<p>For a lightly damped mode with a fixed central frequency, the power bandwidth is <span class=\"fl-inline\">\\Delta\\omega=\\omega_0/Q</span> while the amplitude decay time is <span class=\"fl-inline\">\\tau_A=2Q/\\omega_0</span>. A larger <span class=\"fl-inline\">Q</span> sharpens the frequency selection but increases the wait for the old oscillation to die away.</p>",
  "other": {
   "A": "<p>The fractional energy lost per cycle is about <span class=\"fl-inline\">2\\pi/Q</span> for a weakly damped mode. A large finite <span class=\"fl-inline\">Q</span> still allows loss.</p>",
   "C": "<p>The bandwidth varies inversely with <span class=\"fl-inline\">Q</span>, and the settling time grows with <span class=\"fl-inline\">Q</span>. A broader, faster response comes from more damping.</p>",
   "D": "<p>After a drive change, the transient decays more slowly as the losses decrease. It can dominate a measurement taken too soon.</p>"
  }
 },
 "MCQ-24": {
  "answer": "A",
  "page": 8,
  "why": "<p>A particular phasor solution does not supply the homogeneous coefficients fixed by initial conditions.</p><p>The complete stable motion is transient plus steady state.</p>",
  "other": {
   "B": "<p>The assumed frequency is explicit in the phasor.</p>",
   "C": "<p>Damping appears in the complex denominator.</p>",
   "D": "<p>Argument of the response gives steady phase.</p>"
  }
 },
 "MCQ-25": {
  "answer": "B",
  "page": 8,
  "why": "<p>Several decay times make the initial-condition-dependent component negligible relative to the desired steady response.</p><p>The required wait generally grows with <i>Q</i>.</p>",
  "other": {
   "A": "<p>Immediate recording retains strong memory of the previous condition.</p>",
   "C": "<p>Reverse or randomized sweeps are useful diagnostics.</p>",
   "D": "<p>Large steps can skip a narrow peak and do not cure settling.</p>"
  }
 },
 "MCQ-26": {
  "answer": "C",
  "page": 8,
  "why": "<p>The transfer function is independent of <i>F<sub>0</sub></i>, so response scales proportionally.</p><p>Failure of proportional scaling is a practical nonlinearity diagnostic.</p>",
  "other": {
   "A": "<p>Drive amplitude does not set the imposed frequency.</p>",
   "B": "<p>Linear phase depends on frequency and parameters, not force scale.</p>",
   "D": "<p>Initial-condition response remains unless enough time passes.</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 9,
  "why": "<p>A drive-dependent transfer magnitude contradicts linear proportionality when other conditions are controlled.</p><p>Heating or actuator saturation must be excluded before assigning the change solely to the resonator.</p>",
  "other": {
   "B": "<p>Quarter-cycle phase is expected near resonance.</p>",
   "C": "<p>High-frequency suppression is an expected inertial limit.</p>",
   "D": "<p>Linear damped systems also have transients.</p>"
  }
 },
 "MCQ-28": {
  "answer": "D",
  "page": 9,
  "why": "<p>Express the loop voltage in terms of charge <span class=\"fl-inline\">q</span> and the mechanical force in terms of displacement <span class=\"fl-inline\">x</span>.</p><span class=\"fl-display\">L\\ddot q+R\\dot q+q/C=V,</span><span class=\"fl-display\">m\\ddot x+c\\dot x+kx=F.</span><p>The second derivatives identify inductance with mass in this mapping. The stored energies <span class=\"fl-inline\">LI^2/2</span> and <span class=\"fl-inline\">m\\dot x^2/2</span> confirm the same correspondence because <span class=\"fl-inline\">I=\\dot q</span>.</p>",
  "other": {
   "A": "<p>Resistance multiplies current, the first derivative of charge. Its mechanical counterpart is the coefficient of viscous drag.</p>",
   "B": "<p>Inverse capacitance corresponds to stiffness in the charge equation.</p>",
   "C": "<p>Charge is the variable differentiated twice. Mass corresponds to the coefficient of that second derivative.</p>"
  }
 },
 "MCQ-29": {
  "answer": "B",
  "page": 9,
  "why": "<p>The series current is common to all three elements. For the stated time factor the inductor contributes <span class=\"fl-inline\">i\\omega L</span> to the voltage divided by current, and the capacitor contributes <span class=\"fl-inline\">1/(i\\omega C)=-i/(\\omega C)</span>. The loop voltages add, giving</p><span class=\"fl-display\">Z=R+i\\left(\\omega L-\\frac1{\\omega C}\\right).</span><p>Only the resistance contributes to the real part of the ideal impedance. At resonance the two imaginary terms cancel.</p>",
  "other": {
   "A": "<p>The derivative and integral of the common current produce opposite phase shifts. Adding the two reactance magnitudes would remove the resonance cancellation.</p>",
   "C": "<p>The resistor voltage is in phase with current. A term <span class=\"fl-inline\">iR</span> would make it a quarter-cycle out of phase.</p>",
   "D": "<p>This is the conjugate impedance used with <span class=\"fl-inline\">e^{-i\\omega t}</span>. For the specified time factor, differentiating the current gives <span class=\"fl-inline\">+i\\omega I</span>.</p>"
  }
 },
 "MCQ-30": {
  "answer": "A",
  "page": 9,
  "why": "<p>For fixed driving voltage magnitude, <span class=\"fl-inline\">|I|=|V|/|Z|</span> is largest at the smallest impedance magnitude. In a series circuit,</p><span class=\"fl-display\">|Z|^2=R^2+\\left(\\omega L-\\frac1{\\omega C}\\right)^2.</span><p>The square vanishes when the reactance magnitudes match. This gives <span class=\"fl-inline\">\\omega_0=1/\\sqrt{LC}</span> and the finite peak current <span class=\"fl-inline\">|V|/R</span>.</p>",
  "other": {
   "B": "<p>Both written terms are positive magnitudes and cannot sum to zero.</p>",
   "C": "<p>The resonance condition depends on both reactive elements. Changing <span class=\"fl-inline\">C</span> at fixed <span class=\"fl-inline\">R,L</span> changes the peak frequency.</p>",
   "D": "<p>Equality of dimensional component values is meaningless and not the condition.</p>"
  }
 },
 "MCQ-31": {
  "answer": "C",
  "page": 10,
  "why": "<p>Negative impedance angle makes the reciprocal current phasor lead the voltage.</p><p>The familiar statement \"current leads in a capacitor\" supplies a sign check.</p>",
  "other": {
   "A": "<p>Finite source voltage and impedance give a nonzero current.</p>",
   "B": "<p>Below resonance, capacitive rather than inductive reactance has larger magnitude.</p>",
   "D": "<p>Exact phase alignment occurs at resonance.</p>"
  }
 },
 "MCQ-32": {
  "answer": "D",
  "page": 10,
  "why": "<p>Resonance occurs when <span class=\"fl-inline\">\\omega_0L=1/(\\omega_0C)</span>. As frequency increases, the first term grows and the second shrinks. Thus <span class=\"fl-inline\">X=\\omega L-1/(\\omega C)&gt;0</span> above resonance with the stated convention. A positive impedance angle means current lags the applied voltage.</p>",
  "other": {
   "A": "<p>Exact cancellation occurs only at resonance.</p>",
   "B": "<p>At lower frequencies <span class=\"fl-inline\">1/(\\omega C)</span> is larger. Above resonance it is the smaller term, so the signed difference is positive.</p>",
   "C": "<p>The derivative <span class=\"fl-inline\">dX/d\\omega=L+1/(\\omega^2 C)</span> is positive. The net reactance grows as frequency increases.</p>"
  }
 },
 "MCQ-33": {
  "answer": "A",
  "page": 10,
  "why": "<p>For the series combination add the three complex impedances. The inductor and capacitor have opposite imaginary parts at resonance.</p><span class=\"fl-display\">Z=R+i\\left(\\omega L-\\frac1{\\omega C}\\right).</span><p>Since <span class=\"fl-inline\">\\omega_0^2LC=1</span>, the bracket vanishes at <span class=\"fl-inline\">\\omega_0</span>. The remaining real impedance puts voltage and current in phase.</p>",
  "other": {
   "B": "<p>The inductor alone has this impedance. Its positive imaginary part cancels the capacitor contribution in the series sum.</p>",
   "C": "<p>The negative imaginary impedance belongs to the capacitor alone. At resonance the inductor contributes its opposite.</p>",
   "D": "<p>Only the sum of the two reactances vanishes. A steady current still dissipates power in the resistor.</p>"
  }
 },
 "MCQ-34": {
  "answer": "B",
  "page": 10,
  "why": "<p>For in-phase sinusoids, let <span class=\"fl-inline\">V=V_0\\cos\\omega t</span> and <span class=\"fl-inline\">I=I_0\\cos\\omega t</span>. Multiply before averaging,</p><span class=\"fl-display\">VI=V_0I_0\\frac{1+\\cos(2\\omega t)}{2}.</span><p>Over a cycle the double-frequency term integrates to zero, giving <span class=\"fl-inline\">\\langle P\\rangle=V_0 I_0/2</span>. Using rms values already incorporates the two factors of <span class=\"fl-inline\">1/\\sqrt2</span>.</p>",
  "other": {
   "A": "<p>This would apply to rms values, not peak amplitudes.</p>",
   "C": "<p>It doubles rather than averages the product.</p>",
   "D": "<p>Voltage divided by current is resistance, not power.</p>"
  }
 },
 "MCQ-35": {
  "answer": "C",
  "page": 11,
  "why": "<p>At the power maximum the impedance has magnitude <span class=\"fl-inline\">R</span>. With fixed voltage, half power requires <span class=\"fl-inline\">|Z|^2=2R^2</span>, so <span class=\"fl-inline\">\\omega L-1/(\\omega C)=\\pm R</span>. The two positive solutions are</p><span class=\"fl-display\">\\omega_\\pm=\\frac{\\sqrt{R^2+4L/C}\\pm R}{2L}.</span><p>Subtracting cancels the square root, giving <span class=\"fl-inline\">\\Delta\\omega=R/L</span> and <span class=\"fl-inline\">Q=\\omega_0L/R</span>. The result uses the full width between half-power points.</p>",
  "other": {
   "A": "<p>It is the reciprocal and has time units.</p>",
   "B": "<p>This has angular-frequency units but is not the series bandwidth.</p>",
   "D": "<p>It adds an unnecessary center-frequency factor and has wrong dimensions.</p>"
  }
 },
 "MCQ-36": {
  "answer": "A",
  "page": 11,
  "why": "<p>The power response peaks at <span class=\"fl-inline\">\\omega_0=1/\\sqrt{LC}</span> and its full width at half maximum is <span class=\"fl-inline\">\\Delta\\omega=R/L</span>. Their ratio gives</p><span class=\"fl-display\">Q=\\frac{\\omega_0}{\\Delta\\omega}=\\frac{\\omega_0 L}{R}</span><span class=\"fl-display\">=\\frac{1}{\\omega_0RC}.</span><p>The last equality follows from <span class=\"fl-inline\">\\omega_0^2LC=1</span>. Increasing <span class=\"fl-inline\">R</span> broadens the peak and lowers this dimensionless ratio.</p>",
  "other": {
   "B": "<p>Dividing the bandwidth by the center frequency gives the reciprocal of the quality factor.</p>",
   "C": "<p>At resonance <span class=\"fl-inline\">1/(\\omega_0 C)=\\omega_0 L</span>. The extra two would halve the correct ratio, as if the full power bandwidth were counted twice.</p>",
   "D": "<p>The resonance condition gives <span class=\"fl-inline\">L/(R^2C)=(\\omega_0L/R)^2</span>. This squares the frequency ratio and predicts a fourfold reduction on doubling <span class=\"fl-inline\">R</span>.</p>"
  }
 },
 "MCQ-37": {
  "answer": "B",
  "page": 11,
  "why": "<p>At series resonance the peak current is <span class=\"fl-inline\">V_s/R</span>. Multiply it by the inductive reactance to find</p><span class=\"fl-display\">\\frac{V_L}{V_s}=\\frac{\\omega_0L}{R}=Q.</span><p>The capacitor has the same voltage magnitude with opposite phase. In the loop sum these two voltages cancel while the resistive drop equals the supply voltage. Large internal voltages therefore coexist with finite current and positive resistance.</p>",
  "other": {
   "A": "<p>Kirchhoff's rule remains valid for phasor voltages.</p>",
   "C": "<p>The large ratio follows from <span class=\"fl-inline\">\\omega_0L</span> being large compared with a positive <span class=\"fl-inline\">R</span>. Negative resistance is unnecessary.</p>",
   "D": "<p>At resonance the impedance magnitude reaches <span class=\"fl-inline\">R</span>, so a finite source and <span class=\"fl-inline\">R&gt;0</span> give a finite maximum current.</p>"
  }
 },
 "MCQ-38": {
  "answer": "D",
  "page": 11,
  "why": "<p>Independent loss rates add, broadening the loaded resonance.</p><p>Inferring an intrinsic <i>Q</i> requires a coupling model or extrapolation.</p>",
  "other": {
   "A": "<p>Added energy extraction increases loss and lowers <i>Q</i>.</p>",
   "B": "<p>Loading changes the physical damping and usually the fitted width.</p>",
   "C": "<p>Loading is distinct from display resolution.</p>"
  }
 },
 "MCQ-39": {
  "answer": "B",
  "page": 12,
  "why": "<p>Positive and negative parts of a mode can cancel under a poorly matched drive pattern.</p><p>Changing drive location can reveal a mode hidden by symmetry.</p>",
  "other": {
   "A": "<p>Alternating energy storage is common to resonances and does not suppress coupling.</p>",
   "C": "<p>Zero damping would sharpen response but does not guarantee coupling.</p>",
   "D": "<p>Phase measurement improves information without causing failed excitation.</p>"
  }
 },
 "MCQ-40": {
  "answer": "D",
  "page": 12,
  "why": "<p>A decaying oscillation has a limited time over which its phase can contribute coherently. Even with a perfect analyzer this finite duration gives a line of nonzero width. For an exponential energy lifetime <span class=\"fl-inline\">\\tau</span> with no other dephasing, the Lorentzian full width in hertz is <span class=\"fl-inline\">\\Delta f=1/(2\\pi\\tau)</span>.</p>",
  "other": {
   "A": "<p>A label error changes interpretation, not the physical line.</p>",
   "B": "<p>A distribution of centers produces inhomogeneous broadening.</p>",
   "C": "<p>Finite analyzer bandwidth broadens the recorded spectrum even for a much narrower source. Changing that bandwidth tests the instrument contribution.</p>"
  }
 },
 "MCQ-41": {
  "answer": "C",
  "page": 12,
  "why": "<p>Different environments or velocities can spread resonance centers across an ensemble.</p><p>Individual-member spectra can separate this mechanism from intrinsic width.</p>",
  "other": {
   "A": "<p>One finite-lived oscillator illustrates homogeneous natural broadening.</p>",
   "B": "<p>Identical centers eliminate the defining ensemble distribution.</p>",
   "D": "<p>A short observation window affects the measured line even for one oscillator. Inhomogeneous broadening needs a spread among the oscillators themselves.</p>"
  }
 },
 "MCQ-42": {
  "answer": "A",
  "page": 12,
  "why": "<p>Dependence on an analyzer setting directly demonstrates a measurement-chain contribution.</p><p>Extrapolating versus resolution may help estimate the underlying width under a valid convolution model.</p>",
  "other": {
   "B": "<p>A Lorentzian shape alone does not establish instrumental independence.</p>",
   "C": "<p>Temperature can affect several mechanisms but is not direct proof.</p>",
   "D": "<p>Finite amplitude is universal and uninformative about resolution.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 12,
  "why": "<p>Independent broadening mechanisms often combine by convolution. For two Gaussian profiles, variances add and the full widths obey <span class=\"fl-inline\">W^2=W_1^2+W_2^2</span>. For two Lorentzian profiles, full widths add directly. Widths of <span class=\"fl-inline\">3</span> and <span class=\"fl-inline\">4\\ \\mathrm{Hz}</span> therefore give <span class=\"fl-inline\">5\\ \\mathrm{Hz}</span> or <span class=\"fl-inline\">7\\ \\mathrm{Hz}</span> for those two models. Identify the profiles and the width convention before removing the instrumental contribution.</p>",
  "other": {
   "B": "<p>Linewidths reported in hertz carry units of frequency. Converting to common units is necessary, but it does not specify how two profiles combine.</p>",
   "C": "<p>Finite lifetime can give nonzero natural width.</p>",
   "D": "<p>Finite resolution and observation time can broaden measured spectra.</p>"
  }
 },
 "MCQ-44": {
  "answer": "C",
  "page": 13,
  "why": "<p>The ensemble combines narrow responses centered at different frequencies.</p><p>The comparison between individuals and ensemble is a direct diagnostic.</p>",
  "other": {
   "A": "<p>Narrow individual lines contradict natural width as the dominant ensemble contribution.</p>",
   "B": "<p>Negative damping would imply gain or instability, not a distribution of centers.</p>",
   "D": "<p>Degenerate centers would coincide rather than spread.</p>"
  }
 },
 "MCQ-45": {
  "answer": "D",
  "page": 13,
  "why": "<p>Ringdown observes the time-domain decay that is Fourier-related to homogeneous width.</p><p>Detector loading and multi-exponential behavior still need assessment.</p>",
  "other": {
   "A": "<p>Peak height mixes drive, coupling, and damping.</p>",
   "B": "<p>A photograph provides no decay timescale.</p>",
   "C": "<p>Larger drive may introduce nonlinearity and does not isolate lifetime.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 13,
  "why": "<p>A narrow resonance rejects nearby frequencies but responds and settles slowly.</p><p>Sensors, filters, and control systems choose <i>Q</i> by balancing these tradeoffs.</p>",
  "other": {
   "B": "<p>High <i>Q</i> increases, not reduces, ideal selectivity.</p>",
   "C": "<p>The quality factor is the ratio of a resonance frequency to a bandwidth in the same units. The design question is how much settling time can be tolerated for the desired selectivity.</p>",
   "D": "<p>High <i>Q</i> indicates low fractional loss, not absence of stored energy.</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 13,
  "why": "<p>Convert the center frequency to hertz before using <span class=\"fl-inline\">Q=f_0/\\Delta f</span>. Solving for the full width gives</p><span class=\"fl-display\">\\Delta f=\\frac{2000\\ \\mathrm{Hz}}{200}=10.0\\ \\mathrm{Hz}.</span><p>If the response is nearly symmetric, each half-power point lies about <span class=\"fl-inline\">5\\ \\mathrm{Hz}</span> from the peak. The ratio is unchanged if both frequencies are converted to angular units.</p>",
  "other": {
   "A": "<p>The quotient <span class=\"fl-inline\">2.00/200=0.0100</span> is in kilohertz. Restoring the factor of <span class=\"fl-inline\">1000</span> gives the required width in hertz.</p>",
   "C": "<p>A width of <span class=\"fl-inline\">200\\ \\mathrm{Hz}</span> at <span class=\"fl-inline\">2000\\ \\mathrm{Hz}</span> corresponds to <span class=\"fl-inline\">Q=10</span>. That resonance is twenty times broader than the one specified.</p>",
   "D": "<p>Multiplying the center frequency by <span class=\"fl-inline\">Q</span> increases the width as loss falls. The definition instead makes width inversely proportional to <span class=\"fl-inline\">Q</span> for fixed center frequency.</p>"
  }
 },
 "MCQ-48": {
  "answer": "D",
  "page": 14,
  "why": "<p>A time delay multiplies a phasor by <span class=\"fl-inline\">e^{-i\\omega\\tau_d}</span>, adding phase <i>-ωτ<sub>d</sub></i>.</p><p>The slope directly estimates the delay.</p>",
  "other": {
   "A": "<p>A resonance phase change is localized rather than a broad linear trend.</p>",
   "B": "<p>Saturation primarily changes amplitude and may distort phase nonlinearly.</p>",
   "C": "<p>Ensemble width does not create a simple universal delay slope.</p>"
  }
 },
 "MCQ-49": {
  "answer": "A",
  "page": 14,
  "why": "<p>Two quadratures constrain magnitude and phase, while residual patterns expose missed physics and calibration errors.</p><p>Repeat sweeps and drive-level checks strengthen the diagnosis.</p>",
  "other": {
   "B": "<p>The largest sampled point depends on grid placement.</p>",
   "C": "<p>Appearance without uncertainty is not a quantitative model test.</p>",
   "D": "<p>Width and <i>Q</i> require multiple frequencies.</p>"
  }
 },
 "MCQ-50": {
  "answer": "C",
  "page": 14,
  "why": "<p>Stored-energy exchange, dissipation, input coupling, and chosen readout jointly shape the response.</p><p>The unification is structural and testable, not a claim of identical physical ingredients.</p>",
  "other": {
   "A": "<p>The mathematical analogy does not make all systems literal mechanical devices.</p>",
   "B": "<p>Resonance enables useful selection, sensing, spectroscopy, and sound.</p>",
   "D": "<p>Complex notation simplifies calculation but still requires calibrated real observations.</p>"
  }
 },
 "FRQ-01": {
  "page": 20,
  "why": "<p><b>(a)</b> Write <span class=\"fl-inline\">x_j(t)=\\operatorname{Re}(X_j e^{i\\omega t})</span>. The first amplitude is <span class=\"fl-inline\">X_1=4.00\\,\\mathrm{mm}</span>. The second oscillation lags by a quarter cycle, so its amplitude points down the imaginary axis.</p><span class=\"fl-display\">X_2=(3.00e^{-i\\pi/2})\\,\\mathrm{mm}=-3.00i\\,\\mathrm{mm}</span><p><b>(b)</b> The common factor <span class=\"fl-inline\">e^{i\\omega t}</span> lets us add the two amplitudes first. The sum is <span class=\"fl-inline\">X=(4.00-3.00i)\\,\\mathrm{mm}</span>. Its components are perpendicular, so use the Pythagorean theorem.</p><span class=\"fl-display\">A=|X|=\\sqrt{4.00^2+3.00^2}\\,\\mathrm{mm}=5.00\\,\\mathrm{mm}</span><p><b>(c)</b> The phasor lies in the fourth quadrant. Its argument is negative, while the requested lag in <span class=\"fl-inline\">X=Ae^{-i\\delta}</span> is positive.</p><span class=\"fl-display\">\\delta=\\tan^{-1}(3/4)\\simeq0.644\\,\\mathrm{rad}.</span><p>Thus <span class=\"fl-inline\">x(t)\\simeq(5.00\\,\\mathrm{mm})\\cos(\\omega t-0.644)</span>.</p><p><b>(d)</b> Subtract and add the two magnitudes to bound the resultant, <span class=\"fl-inline\">1.00\\,\\mathrm{mm}\\le A\\le7.00\\,\\mathrm{mm}</span>. The value <span class=\"fl-inline\">5.00\\,\\mathrm{mm}</span> lies inside. At <span class=\"fl-inline\">t=0</span> the sensor reads the real part <span class=\"fl-inline\">4.00\\,\\mathrm{mm}</span> and one quarter period later it reads <span class=\"fl-inline\">3.00\\,\\mathrm{mm}</span>. The modulus gives the peak over time.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Convention (1), <i>X<sub>1</sub></i> (1), <i>X<sub>2</sub></i> with sign (1).</li><li><b>(b), 3 points:</b> Rectangular sum (1), modulus method (1), value and units (1).</li><li><b>(c), 3 points:</b> Correct quadrant (1), phase value (1), real motion (1).</li><li><b>(d), 3 points:</b> Lower bound (1), upper bound (1), readout distinction (1).</li></ul><p><b>Acceptable alternatives:</b> A sine-cosine expansion or scale drawing earns full credit if the same amplitude and phase result.</p><p><b>Common errors:</b> Adding amplitudes to get <i>7 mm</i>; reversing the lag sign; treating <i>|Xe<sup>iω t</sup>|</i> as the varying displacement.</p>"
 },
 "FRQ-02": {
  "page": 20,
  "why": "<p><b>(a)</b> Combine the initial phase <span class=\"fl-inline\">-\\pi/3</span> with the phase of the time factor. Taking the real part selects the cosine of the total angle.</p><span class=\"fl-display\">x(t)=(0.0500\\,\\mathrm{m})\\cos(8.00t-\\pi/3)</span><p><b>(b)</b> The velocity amplitude is</p><span class=\"fl-display\">V=i\\omega X=(0.400e^{i\\pi/6})\\,\\mathrm{m/s}</span><p>It has magnitude <i>0.400 m s<sup>−1</sup></i> and argument <i>π/6</i>.</p><p><b>(c)</b> A second derivative supplies a second factor of <span class=\"fl-inline\">i\\omega</span>. It multiplies the displacement amplitude by <span class=\"fl-inline\">64</span> and adds <span class=\"fl-inline\">\\pi</span> to its phase.</p><span class=\"fl-display\">\\mathcal A=(i\\omega)^2X=-\\omega^2 X=(3.20e^{i2\\pi/3})\\,\\mathrm{m/s^2}</span><p>This is exactly the phasor form of <i>a(t)=-64.0x(t)</i>.</p><p><b>(d)</b> At <span class=\"fl-inline\">t=0</span> the time factor equals one. Take the real part of each phasor, using the displacement phase <span class=\"fl-inline\">-\\pi/3</span> and the velocity phase <span class=\"fl-inline\">-\\pi/3+\\pi/2=\\pi/6</span>.</p><span class=\"fl-display\">x(0)=0.0500\\cos(-\\pi/3)\\,\\mathrm{m}=0.0250\\,\\mathrm{m}</span><span class=\"fl-display\">v(0)=0.400\\cos(\\pi/6)\\,\\mathrm{m/s}\\approx0.346\\,\\mathrm{m/s}</span><p>The oscillator begins on the positive side and moves toward increasing <i>x</i>.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Amplitude (1), frequency (1), phase sign (1).</li><li><b>(b), 3 points:</b> <i>iω</i> factor (1), magnitude/units (1), phase (1).</li><li><b>(c), 3 points:</b> <i>-ω<sup>2</sup></i> factor (1), value/units (1), verification (1).</li><li><b>(d), 3 points:</b> <i>x(0)</i> (1), <i>v(0)</i> (1), sign interpretation (1).</li></ul><p><b>Acceptable alternatives:</b> Direct real differentiation is acceptable with equivalent phases.</p><p><b>Common errors:</b> Applying <i>-ω<sup>2</sup></i> to velocity; omitting units; reading the phasor modulus as <i>x(0)</i>.</p>"
 },
 "FRQ-03": {
  "page": 21,
  "why": "<p><b>(a)</b> Substituting <i>xe<sup>iω t</sup></i> in complex form gives</p><span class=\"fl-display\">(-m\\omega^2+ic\\omega+k)X=F_0,\\quad  X=\\frac{F_0}{k-m\\omega^2+ic\\omega}</span><p><b>(b)</b> First identify the frequency of free motion without damping. Then evaluate the real part <span class=\"fl-inline\">k-m\\omega^2</span> and the imaginary part <span class=\"fl-inline\">c\\omega</span> of the dynamic stiffness at the drive frequency.</p><span class=\"fl-display\">\\omega_0=\\sqrt{144/0.400}\\,\\mathrm{rad/s}\\approx18.97\\,\\mathrm{rad/s}</span><p>At <i>15.0 rad s<sup>−1</sup></i>,</p><span class=\"fl-display\">k-m\\omega^2=144-(0.400)(225)=54.0\\,\\mathrm{N/m}</span><span class=\"fl-display\">c\\omega=(2.40)(15.0)\\,\\mathrm{N/m}=36.0\\,\\mathrm{N/m}</span><p><b>(c)</b> The denominator magnitude is <i>64.9 N m<sup>−1</sup></i>, so</p><span class=\"fl-display\">A=\\frac{2.00}{\\sqrt{54^2+36^2}}\\,\\mathrm{m}\\approx0.0308\\,\\mathrm{m},\\quad \\delta=\\operatorname{atan2}(36.0,54.0)\\approx0.588\\,\\mathrm{rad}</span><p><b>(d)</b> The drive is below <i>ω<sub>0</sub></i>; elastic contribution exceeds inertia and the lag should be between zero and <i>π/2</i>, as found.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Trial response (1), substituted factor (1), solved <i>X</i> (1).</li><li><b>(b), 3 points:</b> <i>ω<sub>0</sub></i> (1), real part (1), imaginary part (1).</li><li><b>(c), 3 points:</b> denominator magnitude (1), amplitude/units (1), lag (1).</li><li><b>(d), 3 points:</b> comparison (1), expected interval (1), consistency statement (1).</li></ul><p><b>Acceptable alternatives:</b> Rectangular real-coefficient simultaneous equations are acceptable.</p><p><b>Common errors:</b> Adding denominator components linearly; losing the inertial minus sign; reporting a lead.</p>"
 },
 "FRQ-04": {
  "page": 22,
  "why": "<p><b>(a)</b> For a steady response at the driving frequency, differentiation multiplies a complex amplitude by <span class=\"fl-inline\">i\\omega</span>. Applying that rule twice gives the displacement amplitude</p><span class=\"fl-display\">X=\\frac{F_0}{k-m\\omega^2+ic\\omega}</span><p>As <span class=\"fl-inline\">\\omega\\to0</span> the damping term <span class=\"fl-inline\">ic\\omega</span> and the inertia term <span class=\"fl-inline\">-m\\omega^2</span> both vanish. Thus <span class=\"fl-inline\">X\\to F_0/k</span>, a positive real amplitude for a positive drive. The phase lag tends to zero.</p><p><b>(b)</b> At <i>ω<sub>0</sub>=√(k/m)</i>, the real denominator vanishes:</p><span class=\"fl-display\">X=\\frac{F_0}{ic\\omega_0}=-i\\frac{F_0}{c\\omega_0}</span><p>Thus <i>A=F<sub>0</sub>/(cω<sub>0</sub>)</i> and <i>δ=π/2</i>.</p><p><b>(c)</b> As <i>ω→∞</i>, <i>X~-F<sub>0</sub>/(mω<sup>2</sup>)</i>. Hence <i>A~ F<sub>0</sub>/(mω<sup>2</sup>)</i> and lag tends to <i>π</i>.</p><p><b>(d)</b> The spring balances a quasi-static drive, damping is the surviving denominator term at <i>ω<sub>0</sub></i>, and inertia balances a rapid drive. Real drag may be nonlinear or frequency dependent, and real stiffness can depend on amplitude.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Dominant term (1), amplitude (1), phase (1).</li><li><b>(b), 3 points:</b> cancellation (1), amplitude (1), quarter-cycle lag (1).</li><li><b>(c), 3 points:</b> inertial dominance (1), scaling (1), phase (1).</li><li><b>(d), 3 points:</b> three balances (2), substantive limitation (1).</li></ul><p><b>Acceptable alternatives:</b> Verbal asymptotic reasoning with the correct formulas is acceptable.</p><p><b>Common errors:</b> Claiming divergence despite <i>c&gt;0</i>; using <i>1/ω</i> at high frequency; failing to distinguish phase <i>π</i> from zero.</p>"
 },
 "FRQ-05": {
  "page": 23,
  "why": "<p><b>(a)</b> The steady displacement phasor is <span class=\"fl-inline\">X=F_0/(k-m\\omega^2+ic\\omega)</span>. Maximizing <span class=\"fl-inline\">|X|^2=F_0^2/D</span> at fixed drive amplitude requires minimizing</p><span class=\"fl-display\">D=(k-m\\omega^2)^2+c^2\\omega^2</span><p>Differentiate both squares with respect to angular frequency.</p><span class=\"fl-display\">\\frac{dD}{d\\omega}=-4m\\omega(k-m\\omega^2)+2c^2\\omega</span><p>For a nonzero stationary frequency, divide by <span class=\"fl-inline\">2\\omega</span> to get <span class=\"fl-inline\">2m(k-m\\omega^2)=c^2</span>. Equivalently, <span class=\"fl-inline\">D</span> is an upward-opening quadratic in <span class=\"fl-inline\">\\omega^2</span>. Its minimum occurs at a positive frequency only if <span class=\"fl-inline\">c^2&lt;2mk</span>, in which case</p><span class=\"fl-display\">\\omega_\\mathrm{peak}^2=\\frac km-\\frac{c^2}{2m^2}=\\omega_0^2-2\\beta^2</span><p><b>(b)</b> The parameters give <span class=\"fl-inline\">\\omega_0=\\sqrt{k/m}=10.0\\,\\mathrm{rad/s}</span> and <span class=\"fl-inline\">\\beta=c/(2m)=2.00\\,\\mathrm{s^{-1}}</span>. Subtracting <span class=\"fl-inline\">2\\beta^2=8.00\\,\\mathrm{s^{-2}}</span> from <span class=\"fl-inline\">\\omega_0^2</span> gives</p><span class=\"fl-display\">\\omega_\\mathrm{peak}=\\sqrt{92}\\,\\mathrm{rad/s}\\approx9.59\\,\\mathrm{rad/s}</span><p><b>(c)</b> Divide the difference in angular frequencies by the undamped value. Use the unrounded root in this calculation.</p><span class=\"fl-display\">\\frac{10.0-\\sqrt{92}}{10.0}\\times100\\%\\approx4.08\\%</span><p><b>(d)</b> In steady state the cycle-averaged input power equals the loss <span class=\"fl-inline\">c\\langle\\dot x^2\\rangle</span>. The velocity amplitude is <span class=\"fl-inline\">\\omega |X|</span>. For <span class=\"fl-inline\">\\omega&gt;0</span> divide the numerator and denominator by <span class=\"fl-inline\">\\omega^2</span>.</p><span class=\"fl-display\">\\langle P\\rangle=\\frac{cF_0^2\\omega^2}{2D}</span><span class=\"fl-display\">=\\frac{cF_0^2/2}{(k/\\omega-m\\omega)^2+c^2}.</span><p>The square vanishes at <span class=\"fl-inline\">\\omega=\\sqrt{k/m}=\\omega_0</span>. Thus the velocity and power peaks occur at <span class=\"fl-inline\">10.0\\,\\mathrm{rad/s}</span>, above the displacement peak. A reported resonance frequency should specify which response was measured.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Correct <i>D</i> (1), derivative (1), solved expression (1).</li><li><b>(b), 3 points:</b> <i>ω<sub>0</sub></i> (1), <i>β</i> (1), peak value (1).</li><li><b>(c), 3 points:</b> Difference (1), normalization (1), percent (1).</li><li><b>(d), 3 points:</b> Power distinction (1), response-variable point (1), complete-language conclusion (1).</li></ul><p><b>Acceptable alternatives:</b> Direct differentiation of <i>A</i> or <i>A<sup>2</sup></i> earns credit.</p><p><b>Common errors:</b> Differentiating only <i>k-mω<sup>2</sup></i>; reporting the peak above <i>ω<sub>0</sub></i>; treating all response maxima as identical.</p>"
 },
 "FRQ-06": {
  "page": 24,
  "why": "<p><b>(a)</b> Take <span class=\"fl-inline\">F=F_0\\cos\\omega t</span> and differentiate the lagging displacement <span class=\"fl-inline\">A\\cos(\\omega t-\\delta)</span> to obtain the velocity.</p><span class=\"fl-display\">v=-\\omega A\\sin(\\omega t-\\delta)</span><p>Expand the shifted sine and multiply by the force. The mixed product <span class=\"fl-inline\">\\sin\\omega t\\cos\\omega t</span> averages to zero, while <span class=\"fl-inline\">\\cos^2\\omega t</span> averages to <span class=\"fl-inline\">1/2</span>. The surviving term gives</p><span class=\"fl-display\">\\langle Fv\\rangle=\\frac12  F_0 A\\omega\\sin\\delta</span><p><b>(b)</b> The velocity leads the displacement by <span class=\"fl-inline\">\\pi/2</span>. Here it is in phase with the force, so the average of their product is half the product of their peak values.</p><span class=\"fl-display\">\\langle P_\\mathrm{in}\\rangle=\\frac12 (1.50)(0.0300)(20.0)(1)\\,\\mathrm{W}=0.450\\,\\mathrm{W}</span><p><b>(c)</b> The drag force removes energy at rate <span class=\"fl-inline\">cv^2</span>. The mean square velocity is half the square of its peak value <span class=\"fl-inline\">\\omega A</span>.</p><span class=\"fl-display\">\\langle P_\\mathrm{loss}\\rangle=\\frac12 c\\omega^2 A^2=\\frac12 (2.50)(20.0)^2(0.0300)^2\\,\\mathrm{W}=0.450\\,\\mathrm{W}</span><p>The averages agree.</p><p><b>(d)</b> Disagreement would mean the supplied quantities are inconsistent with a steady viscous model, or that calibration/transients/other losses matter. Instantaneous power oscillates and may briefly be negative; its full-cycle mean balances loss.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Velocity (1), product/averaging (1), formula (1).</li><li><b>(b), 3 points:</b> Substitution (1), value (1), watts (1).</li><li><b>(c), 3 points:</b> Loss formula (1), value (1), comparison (1).</li><li><b>(d), 3 points:</b> Model implication (1), transient/calibration possibility (1), instantaneous distinction (1).</li></ul><p><b>Acceptable alternatives:</b> Phasor power methods are acceptable with peak-amplitude factor one half.</p><p><b>Common errors:</b> Using <i>cosδ</i>; omitting <i>ω</i>; mixing peak and rms formulas.</p>"
 },
 "FRQ-07": {
  "page": 25,
  "why": "<p><b>(a)</b> For a constant-amplitude force and viscous drag the half-power frequencies satisfy <span class=\"fl-inline\">|k-m\\omega^2|=c\\omega</span>. The two positive roots give <span class=\"fl-inline\">\\omega_-\\omega_+=k/m</span> and <span class=\"fl-inline\">\\omega_+-\\omega_-=c/m</span>. The power peak is at <span class=\"fl-inline\">\\sqrt{196(204)}\\approx199.96\\ \\mathrm{rad/s}</span>. To the precision of the data the midpoint <span class=\"fl-inline\">200\\ \\mathrm{rad/s}</span> gives the same estimate. The bandwidth is <span class=\"fl-inline\">(204-196)\\ \\mathrm{rad/s}=8.00\\ \\mathrm{rad/s}</span>, so</p><span class=\"fl-display\">Q=\\frac{200}{8.00}=25.0</span><p><b>(b)</b> In the weak-damping model,</p><span class=\"fl-display\">c=m\\Delta\\omega=(0.500)(8.00)\\,\\mathrm{N\\,s/m}=4.00\\,\\mathrm{N\\,s/m}</span><p><b>(c)</b> The weak-loss energy fraction per cycle is approximately</p><span class=\"fl-display\">\\frac{\\Delta E}E\\approx\\frac{2\\pi}Q\\approx0.251</span><p>or <span class=\"fl-inline\">25.1\\%</span>. At resonance this compares the energy dissipated in a driven cycle with the energy stored while the drive replenishes the loss.</p><p>After switch-off, a freely decaying oscillator has less energy to dissipate as the cycle proceeds. Over one damped period <span class=\"fl-inline\">T_d=2\\pi/\\sqrt{\\omega_0^2-(c/2m)^2}</span>, the displacement and velocity each acquire a factor <span class=\"fl-inline\">e^{-cT_d/(2m)}</span>. The actual fractional energy decrease is <span class=\"fl-inline\">1-e^{-cT_d/m}\\approx22.2\\%</span>. Expanding the exponential gives the weak-loss estimate to leading order.</p><p><b>(d)</b> Detector or support loading can add loss; multiple unresolved modes, nonviscous damping, frequency calibration, or finite analyzer resolution can change the width.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Center (1), width (1), <i>Q</i> (1).</li><li><b>(b), 3 points:</b> Relation (1), value (1), units (1).</li><li><b>(c), 3 points:</b> <i>2π/Q</i> (1), value (1), approximation comment (1).</li><li><b>(d), 3 points:</b> Two distinct mechanisms (2), intrinsic-value caution (1).</li></ul><p><b>Acceptable alternatives:</b> An exact exponential-loss interpretation is acceptable if its energy-versus-amplitude convention is explicit.</p><p><b>Common errors:</b> Using half-width rather than full width without labeling; taking <i>Q=Δω/ω<sub>0</sub></i>; missing detector loading.</p>"
 },
 "FRQ-08": {
  "page": 26,
  "why": "<p><b>(a)</b> The quality factor compares the center frequency with the full width between the half-power points. Use hertz for both frequencies.</p><span class=\"fl-display\">\\Delta f\\approx\\frac{f_0}Q=\\frac{500}{100}\\,\\mathrm{Hz}=5.00\\,\\mathrm{Hz}</span><p><b>(b)</b> Insert <span class=\"fl-inline\">f_0</span> in hertz in the stated decay formula. Waiting five amplitude time constants leaves a fraction <span class=\"fl-inline\">e^{-5}\\approx0.0067</span> of the initial transient amplitude.</p><span class=\"fl-display\">\\tau_A=\\frac{100}{\\pi(500)}\\,\\mathrm{s}\\approx0.0637\\,\\mathrm{s}</span><p>so five time constants are <i>0.318 s</i>.</p><p><b>(c)</b> A <i>20 ms</i> wait is only <i>0.314τ<sub>A</sub></i>. The old amplitude component is still about <i>e<sup>−0.314</sup>=0.731</i> of its initial value, so fitted amplitude and phase will be strongly biased toward the preceding point.</p><p><b>(d)</b> Sweep upward and downward with identical waits; opposite memory patterns that diminish with longer waits indicate transients. Repeat at different drive amplitudes after full settling: genuine nonlinearity changes normalized steady response with drive level.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Formula (1), value (1), units (1).</li><li><b>(b), 3 points:</b> time formula (1), one-time value (1), five-time value (1).</li><li><b>(c), 3 points:</b> fraction of time constant (1), residual estimate or qualitative severity (1), bias direction (1).</li><li><b>(d), 3 points:</b> reverse sweep (1), longer-wait criterion (1), drive-level control (1).</li></ul><p><b>Acceptable alternatives:</b> Direct ring-up fitting can replace a fixed waiting rule.</p><p><b>Common errors:</b> Treating <i>Q</i> as a time; waiting one period; interpreting all sweep-direction dependence as material hysteresis.</p>"
 },
 "FRQ-09": {
  "page": 27,
  "why": "<p><b>(a)</b> The dynamic-stiffness magnitude is</p><span class=\"fl-display\">|D|=\\frac{F_0}A=\\frac{1.20}{0.0300}\\,\\mathrm{N/m}=40.0\\,\\mathrm{N/m}</span><p><b>(b)</b> With <span class=\"fl-inline\">X=Ae^{-i\\delta}</span> and a real force amplitude, <span class=\"fl-inline\">D=F_0/X=(F_0/A)e^{i\\delta}</span>. Project onto the real and imaginary axes using <span class=\"fl-inline\">\\cos0.644</span> and <span class=\"fl-inline\">\\sin0.644</span>. Rounded to three significant figures, the components are</p><span class=\"fl-display\">k-m\\omega^2=32.0\\,\\mathrm{N/m},\\quad  c\\omega=24.0\\,\\mathrm{N/m}</span><p><b>(c)</b> Divide the imaginary component by <span class=\"fl-inline\">\\omega</span> to isolate <span class=\"fl-inline\">c</span> and add <span class=\"fl-inline\">m\\omega^2</span> to the real component to recover <span class=\"fl-inline\">k</span>. Using the rounded stiffness components gives</p><span class=\"fl-display\">c=(24.0/25.0)\\,\\mathrm{N\\,s/m}=0.960\\,\\mathrm{N\\,s/m}</span><span class=\"fl-display\">k=[32.0+(0.300)(25.0)^2]\\,\\mathrm{N/m}=219.5\\,\\mathrm{N/m}</span><p>Keeping the measured phase through the last step gives <span class=\"fl-inline\">c=40\\sin(0.644)/25\\approx0.961\\ \\mathrm{N\\,s/m}</span>. The difference in the last digit comes from rounding the intermediate stiffness.</p><p><b>(d)</b> Amplitude supplies only <span class=\"fl-inline\">\\sqrt{D_R^2+D_I^2}</span>. Phase separates the two components. Cable delay, trigger offset, sensor latency, or channel mismatch can bias phase.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Ratio (1), value (1), units (1).</li><li><b>(b), 3 points:</b> cosine projection (1), sine projection (1), values (1).</li><li><b>(c), 3 points:</b> <i>c</i> (1), inertial restoration (1), <i>k</i> with units (1).</li><li><b>(d), 3 points:</b> underdetermination (1), phase role (1), specific systematic (1).</li></ul><p><b>Acceptable alternatives:</b> Rectangular inversion of <i>X=F<sub>0</sub>/D</i> is acceptable.</p><p><b>Common errors:</b> Using <i>k=32</i>; dividing both components by <i>ω</i>; assigning the lag to the wrong quadrant.</p>"
 },
 "FRQ-10": {
  "page": 28,
  "why": "<p><b>(a)</b> Reference both sensors to the shaker command or measured force. Demodulate force and displacement into in-phase and quadrature components, then form <i>X/F</i> with amplitude, phase, and units.</p><p><b>(b)</b> Sweep broadly and coarsely to locate modes, then use several points per estimated width. Hold delivered force constant, wait several ringdown times at each point, and repeat upward and downward.</p><p><b>(c)</b> Calibrate frequency, sensor gains, and interchannel phase. Repeat points, record environmental conditions, propagate random uncertainty, and include force variation, drift, noise, saturation, and timing delay.</p><p><b>(d)</b> An antisymmetric amplitude residual suggests center error; a symmetric peak/dip mismatch suggests wrong width; nearly linear phase residual suggests delay; localized paired structure in amplitude and phase suggests another mode.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Reference (1), two quadratures (1), complex ratio (1).</li><li><b>(b), 3 points:</b> coarse/refined strategy (1), spacing (1), settling/reverse sweep (1).</li><li><b>(c), 3 points:</b> calibration (1), repeat/uncertainty (1), at least two named systematics (1).</li><li><b>(d), 3 points:</b> center/width patterns (1), delay (1), extra mode (1).</li></ul><p><b>Acceptable alternatives:</b> A lock-in amplifier, sine fit, or Fourier-bin method is acceptable when leakage and timing are controlled.</p><p><b>Common errors:</b> Fitting only peak height; assuming generator setting equals delivered force; ignoring phase calibration.</p>"
 },
 "FRQ-11": {
  "page": 28,
  "why": "<p><b>(a)</b> The loop voltage sum is</p><span class=\"fl-display\">L\\frac{dI}{dt}+RI+\\frac qC=V_0\\cos\\omega t</span><p>With <span class=\"fl-inline\">I=\\dot q</span>,</p><span class=\"fl-display\">L\\ddot q+R\\dot q+\\frac qC=V_0\\cos \\omega  t</span><p><b>(b)</b> The map is <i>L→ m</i>, <i>R→ c</i>, <i>1/C→ k</i>, <i>q→ x</i>, and <i>V→ F</i>.</p><p><b>(c)</b> Capacitor energy <i>q<sup>2</sup>/(2C)</i> corresponds to spring energy; inductor energy <i>LI<sup>2</sup>/2</i> corresponds to kinetic energy; the resistor dissipates <i>I<sup>2</sup>R</i>.</p><p><b>(d)</b> Real components have parasitics and frequency-dependent loss; a parallel topology has different response variables; detector and source impedance load the circuit. The analogy maps equations, not physical substance.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Three element voltages (1), <span class=\"fl-inline\">I=\\dot q</span> (1), final equation (1).</li><li><b>(b), 3 points:</b> Five correspondences, with one point per roughly two correct mappings (3).</li><li><b>(c), 3 points:</b> Capacitor (1), inductor (1), resistor (1).</li><li><b>(d), 3 points:</b> Two substantive limits (2), analogy interpretation (1).</li></ul><p><b>Acceptable alternatives:</b> Flux-coordinate circuit analogies earn credit if defined consistently.</p><p><b>Common errors:</b> Mapping <i>R</i> to stiffness; omitting reciprocal on <i>C</i>; claiming mass and inductance are physically identical.</p>"
 },
 "FRQ-12": {
  "page": 29,
  "why": "<p><b>(a)</b> Convert millihenries and microfarads to SI units. At resonance the two reactance magnitudes coincide, <span class=\"fl-inline\">\\omega_0 L=1/(\\omega_0 C)</span>, which determines <span class=\"fl-inline\">\\omega_0</span>.</p><span class=\"fl-display\">\\omega_0=\\frac1{\\sqrt{(0.0800)(50.0\\times10^{-6})}}\\,\\mathrm{rad/s}=500\\,\\mathrm{rad/s}</span><p>so <i>400 rad s<sup>−1</sup></i> is below resonance.</p><p><b>(b)</b> Evaluate both reactance magnitudes at the drive frequency. In the <span class=\"fl-inline\">e^{i\\omega t}</span> convention the signed imaginary part of <span class=\"fl-inline\">Z</span> is <span class=\"fl-inline\">X_L-X_C</span>.</p><span class=\"fl-display\">X_L=\\omega L=32.0\\,\\Omega,\\quad  X_C=\\frac1{\\omega C}=50.0\\,\\Omega</span><p>so <i>Z=30.0-18.0i Ω</i>.</p><p><b>(c)</b> <i>|Z|=√(30.0<sup>2</sup>+18.0<sup>2</sup>)=35.0 Ω</i>, giving</p><span class=\"fl-display\">I_0\\approx(12.0/35.0)\\,\\mathrm{A}\\approx0.343\\,\\mathrm{A}</span><p>The impedance angle is <i>-0.540 rad</i>; current leads voltage by <i>0.540 rad</i>.</p><p><b>(d)</b> Only the resistor dissipates energy on average. Since <span class=\"fl-inline\">I_0</span> is a peak value, use <span class=\"fl-inline\">\\langle I^2\\rangle=I_0^2/2</span> when averaging <span class=\"fl-inline\">I^2R</span>.</p><span class=\"fl-display\">\\langle P_R\\rangle=\\frac12  I_0^2R\\approx1.76\\,\\mathrm{W}</span><p>Below resonance, capacitive dominance and current lead check the sign.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Formula (1), value (1), classification (1).</li><li><b>(b), 3 points:</b> <i>X<sub>L</sub></i> (1), <i>X<sub>C</sub></i> (1), complex <i>Z</i> (1).</li><li><b>(c), 3 points:</b> magnitude (1), current (1), lead/phase (1).</li><li><b>(d), 3 points:</b> peak-power factor (1), value/units (1), check (1).</li></ul><p><b>Acceptable alternatives:</b> Rms conversion is acceptable if applied to both voltage and current.</p><p><b>Common errors:</b> Adding reactance magnitudes; making current lag below resonance; omitting the one-half power factor.</p>"
 },
 "FRQ-13": {
  "page": 30,
  "why": "<p><b>(a)</b> Denote the reactance by <span class=\"fl-inline\">X=\\omega L-1/(\\omega C)</span>. At resonance <span class=\"fl-inline\">X=0</span>, so the peak drive voltage gives <span class=\"fl-inline\">P_{\\max}=V_0^2/(2R)=2.40\\,\\mathrm W</span>. At any frequency,</p><span class=\"fl-display\">\\frac{P}{P_{\\max}}=\\frac{R^2}{R^2+X^2}.</span><p>For <span class=\"fl-inline\">P=1.20\\,\\mathrm W</span> this ratio is <span class=\"fl-inline\">1/2</span>, so <span class=\"fl-inline\">X^2=R^2</span>. The two signs give the half-power condition</p><span class=\"fl-display\">\\left|\\omega  L-\\frac1{\\omega  C}\\right|=R</span><p><b>(b)</b> The reactance is negative below resonance and positive above it. Multiplying the two signed equations by <span class=\"fl-inline\">\\omega</span> gives <span class=\"fl-inline\">L\\omega^2+R\\omega-1/C=0</span> below and <span class=\"fl-inline\">L\\omega^2-R\\omega-1/C=0</span> above. Keep the positive root of each.</p><span class=\"fl-display\">\\omega_\\mathrm{low}=\\frac{-R+\\sqrt{R^2+4L/C}}{2L}\\approx346.5\\,\\mathrm{rad/s}</span><span class=\"fl-display\">\\omega_\\mathrm{high}=\\frac{R+\\sqrt{R^2+4L/C}}{2L}\\approx721.5\\,\\mathrm{rad/s}</span><p><b>(c)</b> The common square-root terms cancel on subtraction. The full width therefore follows exactly, even for strong damping in this series circuit.</p><span class=\"fl-display\">\\Delta\\omega=\\frac{R-(-R)}{2L}=\\frac{30.0}{0.0800}\\,\\mathrm{rad/s}=375\\,\\mathrm{rad/s}.</span><p><b>(d)</b> Substituting the exact width gives the equivalent circuit expression</p><span class=\"fl-display\">Q=\\frac{\\omega_0}{\\Delta\\omega}=\\frac{500}{375}\\approx1.33</span><p>Here <span class=\"fl-inline\">\\Delta\\omega/\\omega_0=0.75</span>. A narrow-band approximation would require that ratio to be much smaller than one. The half-power points have geometric mean <span class=\"fl-inline\">\\sqrt{\\omega_{\\rm low}\\omega_{\\rm high}}=\\omega_0</span>, while their arithmetic mean is about <span class=\"fl-inline\">534\\,\\mathrm{rad/s}</span>.</p><span class=\"fl-display\">Q=\\frac{\\omega_0L}R=\\frac{(500)(0.0800)}{30.0}\\approx1.33</span><p>This broad resonance is not strongly narrow-band.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Power ratio (1), impedance condition (1), reactance condition (1).</li><li><b>(b), 3 points:</b> Two quadratics or formulas (1), low value (1), high value (1).</li><li><b>(c), 3 points:</b> Difference (1), <i>R/L</i> value (1), equality check (1).</li><li><b>(d), 3 points:</b> Bandwidth <i>Q</i> (1), component <i>Q</i> (1), approximation comment (1).</li></ul><p><b>Acceptable alternatives:</b> Numerically solving the two reactance equations is acceptable with visible equations.</p><p><b>Common errors:</b> Using half the full width; selecting two positive-reactance roots; assuming symmetric frequencies around <i>ω<sub>0</sub></i>.</p>"
 },
 "FRQ-14": {
  "page": 31,
  "why": "<p><b>(a)</b> At the resonant frequency the reactive terms in the impedance cancel. Use the remaining resistance to obtain the peak current, then divide the inductive reactance by that resistance for <span class=\"fl-inline\">Q</span>.</p><span class=\"fl-display\">\\omega_0=\\frac1{\\sqrt{(0.200)(20.0\\times10^{-6})}}\\,\\mathrm{rad/s}=500\\,\\mathrm{rad/s}</span><span class=\"fl-display\">I_0=V_0/R=2.00\\,\\mathrm{A},\\quad  Q=\\omega_0 L/R=20.0</span><p><b>(b)</b> Multiply the common peak current by each impedance magnitude. The inductor and capacitor have equal reactance magnitudes and opposite voltage phases.</p><span class=\"fl-display\">V_R=I_0R=10.0\\,\\mathrm{V}</span><span class=\"fl-display\">V_L=I_0\\omega_0 L=200\\,\\mathrm{V},\\quad  V_C=I_0/(\\omega_0C)=200\\,\\mathrm{V}</span><p><b>(c)</b> Taking current as the real-axis reference,</p><span class=\"fl-display\">\\mathcal V_R=10\\,\\mathrm{V},\\quad  \\mathcal V_L=+200i\\,\\mathrm{V},\\quad \\mathcal V_C=-200i\\,\\mathrm{V}</span><p>so their sum is <i>10.0 V</i>, the source phasor.</p><p><b>(d)</b> Components need voltage ratings above source voltage; winding resistance and parasitics may lower <i>Q</i>. With peak values, average power is <span class=\"fl-inline\">\\tfrac12 V_0 I_0=10.0\\,\\mathrm W</span>; rms values remove the one-half.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> <i>ω<sub>0</sub></i> (1), current (1), <i>Q</i> (1).</li><li><b>(b), 3 points:</b> Each component voltage (1 each).</li><li><b>(c), 3 points:</b> Phases (1), cancellation (1), source sum (1).</li><li><b>(d), 3 points:</b> Safety/model issue (1), peak convention (1), power value or rms relation (1).</li></ul><p><b>Acceptable alternatives:</b> A labeled phasor diagram earns the loop-sum points.</p><p><b>Common errors:</b> Adding <i>200+200+10</i> as scalars; claiming reactive voltages vanish; using peak values in an rms formula.</p>"
 },
 "FRQ-15": {
  "page": 32,
  "why": "<p><b>(a)</b> At stored energy <span class=\"fl-inline\">U</span> define the quality factor for a loss channel by <span class=\"fl-inline\">Q_j=\\omega_0U/P_j</span>. The same stored energy supplies both loss channels. Since <span class=\"fl-inline\">P_\\ell=P_i+P_c</span>, dividing by <span class=\"fl-inline\">\\omega_0U</span> gives</p><span class=\"fl-display\">\\frac1{Q_\\ell}=\\frac1{Q_i}+\\frac1{Q_c}</span><p>Substituting the specified quality factors yields</p><span class=\"fl-display\">Q_\\ell=\\frac1{1/800+1/1200}=480</span><p><b>(b)</b> For this isolated, weakly damped resonance the full half-power width is <span class=\"fl-inline\">\\Delta f=f_0/Q</span>. With <span class=\"fl-inline\">f_0=10\\,000\\,\\mathrm{Hz}</span> the intrinsic width is</p><span class=\"fl-display\">\\Delta f_i=\\frac{10000}{800}\\,\\mathrm{Hz}=12.5\\,\\mathrm{Hz}</span><p>Including the detector adds <span class=\"fl-inline\">10\\,000/1200\\simeq8.33\\,\\mathrm{Hz}</span> to that width, giving</p><span class=\"fl-display\">\\Delta f_\\ell=\\frac{10000}{480}\\,\\mathrm{Hz}\\approx20.8\\,\\mathrm{Hz}</span><p><b>(c)</b> The detector removes energy or otherwise changes the boundary conditions, so the resonator's decay rate changes before any display processing. Resolution blur could broaden a recorded curve without changing ringdown.</p><p><b>(d)</b> Measure the energy ringdown for several calibrated couplings. Fit <span class=\"fl-inline\">1/Q_\\ell</span> against <span class=\"fl-inline\">1/Q_c</span>. The intercept at zero coupling is <span class=\"fl-inline\">1/Q_i</span>. Alternatively, subtract the calibrated rate in a single measurement.</p><span class=\"fl-display\">Q_i=(1/480-1/1200)^{-1}=800.</span><p>A calibration error in <span class=\"fl-inline\">Q_c</span> changes the subtracted rate and biases the inferred intrinsic loss.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Rate-addition equation (1), substitution (1), value (1).</li><li><b>(b), 3 points:</b> intrinsic width (1), loaded width (1), units/comparison (1).</li><li><b>(c), 3 points:</b> energy extraction (1), changed decay (1), distinction from resolution (1).</li><li><b>(d), 3 points:</b> varying coupling (1), inference method (1), uncertainty source (1).</li></ul><p><b>Acceptable alternatives:</b> Time-domain decay rates may replace frequency widths.</p><p><b>Common errors:</b> Adding <i>Q</i> values directly; expecting loading to narrow the line; calling every detector effect instrumental resolution.</p>"
 },
 "FRQ-16": {
  "page": 33,
  "why": "<p><b>(a)</b> Modal drive strength is an overlap between the spatial force pattern and mode shape. Opposite lobes of an antisymmetric mode cancel under an ideal symmetric force.</p><p><b>(b)</b> The <i>98 Hz</i> peak should be prominent. The <i>102 Hz</i> mode may be absent or weak despite its natural frequency lying inside the sweep.</p><p><b>(c)</b> Drive one side, use an antisymmetric pair of actuators, or place a local detector where the second mode has a large antinode and the first has a node.</p><p><b>(d)</b> Change drive/detector geometry: a coupling-limited mode changes dramatically, while a heavily damped mode remains broad under every geometry. Ringdown can reveal the damping rate if the mode can be excited; a narrow weak signal suggests poor coupling, whereas a broad response suggests loss.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Spatial pattern (1), overlap idea (1), cancellation (1).</li><li><b>(b), 3 points:</b> First peak (1), missing/weak second (1), correct interpretation (1).</li><li><b>(c), 3 points:</b> Valid asymmetry (1), detector placement or second method (1), rationale (1).</li><li><b>(d), 3 points:</b> Geometry test (1), linewidth/ringdown test (1), distinction (1).</li></ul><p><b>Acceptable alternatives:</b> Any physically realizable drive that has nonzero antisymmetric overlap is acceptable.</p><p><b>Common errors:</b> Assuming frequency match guarantees equal peaks; declaring a hidden mode nonexistent; confusing detector node with high damping.</p>"
 },
 "FRQ-17": {
  "page": 34,
  "why": "<p><b>(a)</b> Solve the given full-width relation for <span class=\"fl-inline\">\\tau</span>. Express the width in cycles per second before using the factor of <span class=\"fl-inline\">2\\pi</span> to convert to angular frequency.</p><span class=\"fl-display\">\\tau=\\frac1{2\\pi(4.00\\times10^6)}\\,\\mathrm{s}\\approx3.98\\times10^{-8}\\,\\mathrm{s}=39.8\\,\\mathrm{ns}</span><p><b>(b)</b> Doubling lifetime halves the width, giving <i>2.00 MHz</i>.</p><p><b>(c)</b> \"Corrected\" should mean instrumental and other known contributions were modeled or removed. \"Lorentzian full width\" fixes the line shape, width definition, and the factor connecting frequency width to lifetime. Angular-frequency or half-width conventions would change factors.</p><p><b>(d)</b> Verify independence from analyzer resolution and source linewidth; measure single members or homogenize the environment; compare with time-domain ringdown; test the predicted inverse relation as lifetime changes.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Relation (1), seconds value (1), nanosecond value/precision (1).</li><li><b>(b), 3 points:</b> Inverse scaling (1), value (1), units (1).</li><li><b>(c), 3 points:</b> correction meaning (1), line-shape/width convention (1), factor caution (1).</li><li><b>(d), 3 points:</b> Two distinct tests (2), lifetime interpretation (1).</li></ul><p><b>Acceptable alternatives:</b> A coherence-time convention earns credit if explicitly distinguished from the supplied lifetime formula.</p><p><b>Common errors:</b> Using <i>1/Δ f</i> without <i>2π</i>; treating raw ensemble width as natural; mixing hertz and radians per second.</p>"
 },
 "FRQ-18": {
  "page": 35,
  "why": "<p><b>(a)</b> The spread of individual centers across roughly <i>18 MHz</i> nearly accounts for the <i>20 MHz</i> ensemble width, so inhomogeneous broadening dominates the ensemble.</p><p><b>(b)</b> Individual measured lines narrow when analyzer resolution improves from <i>2</i> to <i>0.5 MHz</i>, directly demonstrating an instrumental contribution.</p><p><b>(c)</b> The ensemble width combines center distribution, individual homogeneous width, and measurement response. Inserting it into a single-oscillator natural-lifetime formula would assign static variation and instrument blur to decay and underestimate lifetime.</p><p><b>(d)</b> First characterize analyzer response with a narrow reference and several settings. Then measure individual members and extrapolate their widths versus resolution. Measure center distribution across members. Finally compare corrected individual linewidth with ringdown and synthesize the ensemble by convolving the inferred distributions.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Center spread (1), scale comparison (1), diagnosis (1).</li><li><b>(b), 3 points:</b> Setting change (1), width response (1), instrumental conclusion (1).</li><li><b>(c), 3 points:</b> Three contributions (1), invalid single-width inference (1), lifetime bias direction (1).</li><li><b>(d), 3 points:</b> Instrument calibration (1), individual/distribution measurements (1), ringdown or synthesis validation (1).</li></ul><p><b>Acceptable alternatives:</b> Hole burning or echo methods may replace individual-member measurements if their selectivity is explained.</p><p><b>Common errors:</b> Subtracting all widths linearly; calling every broadening natural; ignoring the analyzer-setting evidence.</p>"
 },
 "FRQ-19": {
  "page": 35,
  "why": "<p><b>(a)</b> An antisymmetric sign change around the fitted center is consistent with a small center-frequency offset. Refit the center while holding or jointly fitting width, then check whether both amplitude and phase residuals whiten and whether the shift is stable across repeats.</p><p><b>(b)</b> A delay contributes <i>-ωτ<sub>d</sub></i>. The stated phase slope therefore gives</p><span class=\"fl-display\">\\tau_d=1.50\\,\\mu\\mathrm s</span><p><b>(c)</b> A second mode generally creates localized curvature, shoulders, or an additional phase rotation that a single center shift cannot remove simultaneously from both quadratures. Its feature may vary with drive or detector location.</p><p><b>(d)</b> Add a calibrated delay term and refit the complex data. Compare one- and two-mode models using held-out points or justified information criteria, inspect residual autocorrelation, repeat sweeps, and propagate sensor, frequency, and model-selection uncertainty.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Center hypothesis (1), refit test (1), residual criterion (1).</li><li><b>(b), 3 points:</b> Delay relation (1), sign interpretation (1), value/units (1).</li><li><b>(c), 3 points:</b> Localized extra structure (1), two-quadrature effect (1), geometry test (1).</li><li><b>(d), 3 points:</b> Delay-aware complex refit (1), model validation (1), uncertainty/repeats (1).</li></ul><p><b>Acceptable alternatives:</b> A through-path calibration may determine delay before the resonance fit.</p><p><b>Common errors:</b> Calling the phase slope damping; fitting amplitude alone; adding a second mode solely because it improves in-sample error.</p>"
 },
 "FRQ-20": {
  "page": 36,
  "why": "<p><b>(a)</b> For a linear mode write the output phasor as a complex response times its drive. The response modulus sets the gain and its argument gives the phase shift. Using <span class=\"fl-inline\">e^{i\\omega t}</span> and denoting the charge phasor by <span class=\"fl-inline\">q</span>, the displacement and charge equations are</p><span class=\"fl-display\">(k-m\\omega^2+ic\\omega)X=F,</span><span class=\"fl-display\">(1/C-L\\omega^2+iR\\omega)q=V.</span><p>In these equations the real terms describe restoring and inertial effects. The imaginary terms describe drag or resistance. If we measure <b>current</b> instead, <span class=\"fl-inline\">I=i\\omega q</span> gives</p><span class=\"fl-display\">\\frac VI=R+i\\left(\\omega L-\\frac1{\\omega C}\\right).</span><p>Now the loss is in the real part. Each member of an ensemble can have a resonant response, while the measured line can combine many centers and need not have a single such denominator.</p><p><b>(b)</b> Mechanical energy terms <span class=\"fl-inline\">mv^2/2</span> and <span class=\"fl-inline\">kx^2/2</span> correspond to <span class=\"fl-inline\">Li^2/2</span> and <span class=\"fl-inline\">q_{\\rm real}^2/(2C)</span> for instantaneous current <span class=\"fl-inline\">i</span> and charge <span class=\"fl-inline\">q_{\\rm real}</span>. Loss rates <span class=\"fl-inline\">cv^2</span> and <span class=\"fl-inline\">Ri^2</span> remove energy. At fixed force or voltage amplitude the full half-power widths for the ideal viscous and series models are <span class=\"fl-inline\">c/m</span> and <span class=\"fl-inline\">R/L</span>. Increasing either loss coefficient broadens the peak and reduces <span class=\"fl-inline\">Q=\\omega_0/\\Delta\\omega</span>.</p><p><b>(c)</b> Intrinsic mechanical damping and natural lifetime width belong to the isolated mode model. Detector loading adds a real loss channel. Inhomogeneous broadening distributes centers across an ensemble. Instrumental broadening arises from finite source or analyzer resolution, observation time, and processing.</p><p><b>(d)</b> Name the measured quantity, time convention and width definition. Calibrate drive, gain, phase and frequency. Sample several points across a linewidth, allow transients to decay, then repeat in both sweep directions and at multiple drive levels. Vary spatial coupling, loading and instrument resolution. Fit the complex response and inspect residuals. Compare the ensemble line with individual lines and ringdown before reporting an intrinsic width and its uncertainty.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Common response structure (1), real role (1), imaginary/magnitude-phase role (1).</li><li><b>(b), 3 points:</b> Energy mapping (1), loss mapping (1), bandwidth/<i>Q</i> comparison (1).</li><li><b>(c), 3 points:</b> Intrinsic/natural (1), loading/inhomogeneous (1), instrumental distinction (1).</li><li><b>(d), 3 points:</b> Calibration/convention (1), transient/coupling protocol (1), linewidth/residual/uncertainty checks (1).</li></ul><p><b>Acceptable alternatives:</b> Parallel electrical resonance or an optical cavity may replace the series circuit if variables and bandwidth definitions are explicit.</p><p><b>Common errors:</b> Equating all broadening with damping; omitting phase; assuming a missing peak means no mode; inserting raw ensemble width into a lifetime formula.</p>"
 }
});
