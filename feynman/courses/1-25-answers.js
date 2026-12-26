Feynman.add('1-25', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 3,
  "why": "<p>This single identity states additivity and homogeneity for arbitrary functions <i>x,y</i> and constants <i>a,b</i>.</p><p>A useful consequence of C is <i>L[0]=0</i>, obtained by setting both constants to zero. The test must hold for arbitrary functions and constants, not only a few examples.</p>",
  "other": {
   "A": "<p>Linearity concerns sums and constant multiples, not products of two input functions. Product preservation is a different algebraic property.</p>",
   "B": "<p>A constant added to the input need not pass through unchanged; derivatives and coefficients act on it according to the operator.</p>",
   "D": "<p>Some linear operators commute with differentiation under suitable conditions, but that is not the definition and need not hold for time-varying coefficients.</p>"
  }
 },
 "MCQ-02": {
  "answer": "A",
  "page": 3,
  "why": "<p>Every occurrence of <i>x</i> or a derivative is to the first power and is multiplied only by a prescribed function of time. Time variation does not by itself break linearity.</p><p>One can move the constant in D to the right side and then use the remaining differential terms as a linear operator. That rearrangement does not make the original mapping linear.</p>",
  "other": {
   "B": "<p>Squaring <i>x</i> creates cross-terms under addition, so the operator fails superposition.</p>",
   "C": "<p>Absolute value fails constant scaling for negative constants and does not distribute over sums.</p>",
   "D": "<p>The added constant makes <i>L[0]=4</i>, whereas a linear operator must map zero to zero.</p>"
  }
 },
 "MCQ-03": {
  "answer": "D",
  "page": 3,
  "why": "<p>Subtract the two equations. A linear operator acts on the difference as the difference of its outputs.</p><span class=\"fl-display\">L[x_1-x_2]=L[x_1]-L[x_2]=F-F=0.</span><p>Thus any dependence on different initial conditions lives in a homogeneous solution. If all homogeneous solutions decay, the two responses converge even though the same drive continues.</p>",
  "other": {
   "A": "<p>The difference subtracts the two identical inputs; it does not add them.</p>",
   "B": "<p>A difference of two same-input solutions does not retain one copy of the input.</p>",
   "C": "<p>Reversing the subtraction would change the sign of a homogeneous difference, but zero remains zero.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 3,
  "why": "<p>A second-order initial-value problem normally needs two independent data, such as <i>x(0)</i> and <span class=\"fl-inline\">\\dot x(0)</span>, so its general homogeneous solution needs two adjustable constants.</p>",
  "other": {
   "A": "<p>The order of an equation is not counted by the number of applied forces; one total forcing function can contain many contributions.</p>",
   "C": "<p>Both independent functions describe the same coordinate motion; neither is reserved exclusively for a conserved quantity.</p>",
   "D": "<p>Complex roots often occur in conjugate pairs for real coefficients, but overdamped equations have two real roots and still require two solutions.</p><p>\"Independent\" means one solution is not a constant multiple of the other. A dependent pair cannot fit arbitrary initial data.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 4,
  "why": "<p><i>L[x<sub>p</sub>+x<sub>h</sub>]=L[x<sub>p</sub>]+L[x<sub>h</sub>]=F+0=F</i>.</p><p>The particular solution is not unique: adding any homogeneous solution makes another particular member of the driven family. Initial conditions determine which member is physically realized.</p>",
  "other": {
   "A": "<p>It equals zero and therefore produces zero input, not <i>F</i>, unless <i>F=0</i>.</p>",
   "C": "<p>It produces <i>2F</i> because the particular response has been doubled.</p>",
   "D": "<p>Products of solutions are not generally preserved by a linear differential operator; product differentiation generates cross-terms.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 4,
  "why": "<p>Neither <i>cos2t</i> nor <i>sin2t</i> is a constant multiple of the other, and together they span all real solutions of <span class=\"fl-inline\">\\ddot x+4x=0</span>.</p><p>Their values and derivatives at <i>t=0</i> form independent directions: cosine sets displacement while sine sets initial velocity after the appropriate frequency factor.</p>",
  "other": {
   "B": "<p>The second function is three times the first, so the pair contributes only one independent shape.</p>",
   "C": "<p>The functions differ only by a factor of <i>-1</i>.</p>",
   "D": "<p>Neither squared function satisfies the homogeneous equation; each contains a constant and a <i>4t</i> harmonic.</p>"
  }
 },
 "MCQ-07": {
  "answer": "C",
  "page": 4,
  "why": "<p>For <i>x<sub>p</sub>=Acos t</i>, substitution gives <i>(9-1)Acos t=8cos t</i>, so <i>A=1</i>.</p><p>The natural frequency is <i>3 rad s<sup>−1</sup></i>, while the drive is <i>1 rad s<sup>−1</sup></i>. A homogeneous term may be added to impose initial conditions without changing the forcing.</p>",
  "other": {
   "A": "<p>Substitution gives <i>(-8+72)cos t=64cos t</i>, eight times too large.</p>",
   "B": "<p>This treats the static stiffness alone; the acceleration term changes the required coefficient.</p>",
   "D": "<p>It produces <i>-8cos t</i>, the opposite forcing.</p>"
  }
 },
 "MCQ-08": {
  "answer": "D",
  "page": 5,
  "why": "<p>Two same-input solutions differ homogeneously; if that difference decays, the long-time responses converge.</p><p>The statement assumes stability. At exact resonance without damping, a bounded steady sinusoidal solution may not exist, and an unstable system magnifies rather than forgets initial differences.</p>",
  "other": {
   "A": "<p>Order determines how many initial data are needed, not whether their influence decays.</p>",
   "B": "<p>Sinusoidal input does not erase an undamped or unstable homogeneous component.</p>",
   "C": "<p>Without damping, free oscillations generally persist, so different initial conditions remain visible.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 5,
  "why": "<p>The cubic term generates <i>a<sup>3</sup>x<sup>3</sup></i> under scaling and cross-terms under addition, violating linearity.</p><p>Real springs often acquire nonlinear terms at large extension. The original equation can remain a useful small-amplitude approximation when <i>|α x<sup>3</sup>|&lt;&lt;|kx|</i>.</p>",
  "other": {
   "B": "<p>A prescribed <i>k(t)</i> still multiplies <i>x</i> linearly, although the system is no longer time invariant.</p>",
   "C": "<p>Adding external forces is exactly the situation superposition handles.</p>",
   "D": "<p>A consistent unit conversion rescales variables and constants but does not change the equation's structural linearity.</p>"
  }
 },
 "MCQ-10": {
  "answer": "C",
  "page": 5,
  "why": "<p><i>A[0]=5</i>, directly contradicting the necessary condition that a linear map send the zero function to zero.</p><p>The zero test is necessary but not sufficient: an operator can map zero to zero and still fail additivity, as <i>x maps to x<sup>2</sup></i> does.</p>",
  "other": {
   "A": "<p>Derivatives are linear operations; their order does not make an operator nonlinear.</p>",
   "B": "<p>Constant coefficients are compatible with linearity but do not overcome an additive offset.</p>",
   "D": "<p>Rearrangement can define a different linear operator and move <i>5</i> into the input, but it does not change the original mapping.</p>"
  }
 },
 "MCQ-11": {
  "answer": "B",
  "page": 5,
  "why": "<p>Constant scaling and additivity give <i>L[2x<sub>a</sub>-3x<sub>b</sub>]=2L[x<sub>a</sub>]-3L[x<sub>b</sub>]=2F<sub>a</sub>-3F<sub>b</sub></i>.</p><p>Initial conditions must be combined consistently. If <i>x<sub>a</sub></i> and <i>x<sub>b</sub></i> include different homogeneous preparations, the weighted response includes the corresponding weighted initial states as well.</p>",
  "other": {
   "A": "<p>It ignores the specified coefficients and signs.</p>",
   "C": "<p>The minus sign on the second response must also appear on its input.</p>",
   "D": "<p>The weights cannot be discarded because a linear system preserves them.</p>"
  }
 },
 "MCQ-12": {
  "answer": "D",
  "page": 6,
  "why": "<p>In steady state each input tone passes through a linear time-invariant system with changed amplitude and phase. Neither input contains <span class=\"fl-inline\">550\\ \\mathrm{Hz}</span>. A quadratic term in the sum of two cosines would give a cross term</p><span class=\"fl-display\">2\\cos a\\cos b=\\cos(a+b)+\\cos(a-b),</span><p>which produces both <span class=\"fl-inline\">550</span> and <span class=\"fl-inline\">150\\ \\mathrm{Hz}</span>. Time-varying coefficients can also shift frequency, so the new line challenges the combined linear, time-invariant model without identifying a unique cause.</p>",
  "other": {
   "A": "<p>The <i>200 Hz</i> input can legitimately produce a <i>200 Hz</i> output with altered amplitude and phase.</p>",
   "B": "<p>The same is true of the <i>350 Hz</i> component.</p>",
   "C": "<p>Different gains and phase shifts at the two input frequencies are ordinary linear filtering.</p>"
  }
 },
 "MCQ-13": {
  "answer": "C",
  "page": 6,
  "why": "<p>The transfer magnitude peaks near resonance, so the tuned carrier contributes far more output than equally strong off-resonant carriers.</p><p>Selection is weighting, not deletion. A finite-<i>Q</i> filter leaves some unwanted response, and nearby stations can interfere if the bandwidth is too broad.</p>",
  "other": {
   "A": "<p>A passive tuned circuit does not selectively violate charge conservation.</p>",
   "B": "<p>Superposition remains the reason the separate carrier responses add.</p>",
   "D": "<p>Converting a modulated carrier to audio or baseband requires detection; the initial resonator primarily selects frequency.</p>"
  }
 },
 "MCQ-14": {
  "answer": "A",
  "page": 6,
  "why": "<p>The transfer function <i>H(ω)</i> supplies a complex multiplier, encoding gain and phase for each component.</p><p>After solving each \"easy\" sinusoidal problem, inverse Fourier synthesis reconstructs the total response. The method rests on linearity, while the simple unshifted transfer-function description also rests on time invariance.</p>",
  "other": {
   "B": "<p>Impulse decomposition is a different basis representation; it is not what happens to each Fourier component.</p>",
   "C": "<p>New harmonics require nonlinearity or time variation rather than ideal LTI filtering.</p>",
   "D": "<p>Frequency dependence is the entire point of filtering; output amplitudes generally differ.</p>"
  }
 },
 "MCQ-15": {
  "answer": "B",
  "page": 6,
  "why": "<p>The impulse is characterized by unit integral, and <i>h(t)</i> is the output it produces under specified zero-state conditions.</p><p>Once <i>h(t)</i> is known for a linear time-invariant system, shifted and scaled copies can be integrated to predict the response to an arbitrary input.</p>",
  "other": {
   "A": "<p>A unit constant input produces a step or DC response, not an impulse response.</p>",
   "C": "<p>A zero-frequency Fourier coefficient is a DC component, not the full time-domain kernel.</p>",
   "D": "<p>A transient may arise from initial energy rather than an applied impulse and need not have unit normalization.</p>"
  }
 },
 "MCQ-16": {
  "answer": "D",
  "page": 7,
  "why": "<p>Causality requires no output contribution before the impulse acts, so <i>h(t)=0</i> for negative delay.</p><p>Electronic measurement and offline filtering can introduce apparent pre-ringing or shifted time origins; those must be distinguished from the physical causal system being modeled.</p>",
  "other": {
   "A": "<p>A causal response generally occurs at and after the input, so setting it to zero for positive time reverses the condition.</p>",
   "B": "<p>An even kernel would usually have a pre-response mirroring the future response and would not be causal.</p>",
   "C": "<p>Oscillatory impulse responses can change sign while remaining perfectly causal.</p>"
  }
 },
 "MCQ-17": {
  "answer": "A",
  "page": 7,
  "why": "<p>An input slice <span class=\"fl-inline\">F(\\tau)\\,d\\tau</span> acts like a small impulse applied at time <span class=\"fl-inline\">\\tau</span>. At the observation time <span class=\"fl-inline\">t</span> its response is weighted by the elapsed-time factor <span class=\"fl-inline\">h(t-\\tau)</span>. Causality excludes <span class=\"fl-inline\">\\tau&gt;t</span>, giving</p><span class=\"fl-display\">x(t)=\\int_{-\\infty}^{t}h(t-\\tau)F(\\tau)\\,d\\tau.</span><p>For a mechanical displacement response, <span class=\"fl-inline\">h</span> has units of length per impulse, so the integral gives a length.</p>",
  "other": {
   "B": "<p>Pointwise multiplication does not account for memory or delayed responses.</p>",
   "C": "<p>It depends on future input values and is acausal under the stated interpretation.</p>",
   "D": "<p>It uses the wrong delay structure and integrates with respect to <i>t</i>, the fixed observation variable.</p>"
  }
 },
 "MCQ-18": {
  "answer": "C",
  "page": 7,
  "why": "<p>Small radian magnitude makes the neglected cubic and higher terms small compared with the linear term.</p><p>At <i>10°=0.1745 rad</i>, the leading restoring-term error is roughly <i>θ<sup>2</sup>/6</i>, about <i>0.5%</i>.</p>",
  "other": {
   "A": "<p>The Taylor series <span class=\"fl-inline\">\\sin\\theta=\\theta-\\theta^3/6+\\cdots</span> uses a dimensionless radian measure; numerical degrees cannot be inserted directly.</p>",
   "B": "<p>Pendulum mass cancels from the ideal equation and does not control the approximation.</p>",
   "D": "<p>Damping changes the equation but is not what justifies replacing sine by its argument.</p>"
  }
 },
 "MCQ-19": {
  "answer": "C",
  "page": 8,
  "why": "<p>Dividing the leading absolute error <i>θ<sup>3</sup>/6</i> by the retained value <i>θ</i> gives <i>θ<sup>2</sup>/6</i>.</p><p>The error estimate concerns the restoring term. The pendulum period has a different leading fractional correction, approximately <i>θ<sub>0</sub><sup>2</sup>/16</i>.</p>",
  "other": {
   "A": "<p>The relative error is quadratic, not linear, in small amplitude.</p>",
   "B": "<p><i>θ<sup>3</sup>/6</i> is the leading absolute difference <i>θ-sinθ</i>, not that difference divided by <i>θ</i>.</p>",
   "D": "<p>This does not tend to zero as <i>θ→0</i>, so it cannot describe a good small-angle approximation.</p>"
  }
 },
 "MCQ-20": {
  "answer": "B",
  "page": 8,
  "why": "<p>Phase or trigger misalignment makes point-by-point addition compare different stages of the cycles, producing a systematic false residual.</p><p>A defensible test synchronizes the acquisitions, preserves identical initial conditions, and compares the residual with independent noise and calibration uncertainties.</p>",
  "other": {
   "A": "<p>Voltage is a legitimate common response unit; units do not create a superposition residual if calibration is consistent.</p>",
   "C": "<p>A gain below unity is entirely compatible with a linear passive system.</p>",
   "D": "<p>Additional cycles can improve averaging and do not by themselves violate superposition.</p>"
  }
 },
 "MCQ-21": {
  "answer": "D",
  "page": 8,
  "why": "<p>If <i>k(t)</i> is prescribed independently of <i>x</i>, then <i>k(t)(ax+by)=a k(t)x+b k(t)y</i>.</p><p>Such a system is linear but time varying. Delaying the input need not simply delay the output, so a single convolution kernel depending only on <i>t-τ</i> may no longer describe it.</p>",
  "other": {
   "A": "<p>The mathematical form of the independent variable does not establish operator linearity.</p>",
   "B": "<p>A time-varying equation may be either homogeneous or driven.</p>",
   "C": "<p>A changing coefficient affects the response and cannot generally be discarded.</p>"
  }
 },
 "MCQ-22": {
  "answer": "A",
  "page": 8,
  "why": "<p>Fourier analysis builds a signal from sinusoids, whereas the Green's-function method builds it from shifted impulses and their causal responses.</p><p>The two representations are themselves connected: the transfer function is the Fourier transform of the impulse response for an LTI system.</p>",
  "other": {
   "B": "<p>Both methods depend on adding scaled elementary responses.</p>",
   "C": "<p>Ordinary Fourier transfer methods are especially powerful for linear time-invariant systems.</p>",
   "D": "<p>When both are applied correctly to the same model and conditions, they are alternative representations of the same physical output.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 9,
  "why": "<p>Roots <i>-β± iω<sub>d</sub></i> produce an oscillation multiplied by <i>e<sup>−β t</sup></i>.</p><p>Because oscillator energy is approximately proportional to amplitude squared, its weak-damping envelope falls as <i>e<sup>−2β t</sup></i>, twice the exponent of amplitude.</p>",
  "other": {
   "A": "<p>A linear decline is only a short-time approximation to an exponential and can become negative if extended.</p>",
   "C": "<p>A positive exponent describes instability or active gain, not passive viscous damping.</p>",
   "D": "<p>The envelope is nonoscillatory; cosine describes the carrier motion within it.</p>"
  }
 },
 "MCQ-24": {
  "answer": "C",
  "page": 9,
  "why": "<p><i>δ=ln(A<sub>n</sub>/A<sub>n+1</sub>)=ln(1/0.80)≈0.223</i>.</p><p>If the peaks are one period apart, <i>β=δ/T<sub>d</sub></i>. If they are <i>N</i> periods apart, divide <i>ln(A<sub>n</sub>/A<sub>n+N</sub>)</i> by <i>N</i> before using the per-cycle relation.</p>",
  "other": {
   "A": "<p>The peak ratio is not itself the logarithmic decrement.</p>",
   "B": "<p>A decaying amplitude gives a positive decrement under the conventional definition.</p>",
   "D": "<p><i>ln0.80</i> is negative and corresponds to <i>ln(A<sub>n+1</sub>/A<sub>n</sub>)</i>.</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 9,
  "why": "<p>Constant-magnitude sliding friction tends to remove a roughly fixed energy-related displacement amount each half-cycle, unlike the equal fractional peak reduction of linear viscous damping.</p><p>A plot of <i>ln|A<sub>n</sub>|</i> against peak time should be straight for ideal viscous exponential decay. Curvature or an approximately linear <i>A<sub>n</sub></i> plot can support an alternative friction model.</p>",
  "other": {
   "A": "<p>Both viscous damping and dry friction dissipate energy.</p>",
   "B": "<p>Acceleration changes sign in many oscillations regardless of the loss law.</p>",
   "C": "<p>Both models can have turning points while motion continues.</p>"
  }
 },
 "MCQ-26": {
  "answer": "B",
  "page": 9,
  "why": "<p>At exact resonance the drive can do positive net work cycle after cycle. With no damping or other limiting mechanism, energy and amplitude continue to grow.</p><p>The divergent \"steady-state amplitude\" flags that a bounded eternal steady state was assumed where none exists. Finite drive duration, damping, source limits, and nonlinearity bound every real experiment.</p>",
  "other": {
   "A": "<p>The restoring force vanishes only at equilibrium, not throughout resonant motion.</p>",
   "C": "<p>Resonance occurs near the nonzero natural frequency, not at zero drive frequency.</p>",
   "D": "<p>Mass remains in the equation and helps set the natural frequency.</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 10,
  "why": "<p>Stronger loss limits the resonant energy buildup and makes the system respond appreciably over a wider frequency range relative to its lower peak.</p><p>For light damping, <i>Q≈ mω<sub>0</sub>/b</i> and <i>Δω≈ω<sub>0</sub>/Q</i>. Increasing <i>b</i> lowers <i>Q</i> and increases the half-power bandwidth.</p>",
  "other": {
   "B": "<p>Raising and narrowing are effects of reducing, not increasing, damping.</p>",
   "C": "<p>A linear system preserves input frequencies; it does not convert them all to the natural frequency.</p>",
   "D": "<p>The damping term appears explicitly in the transfer-function denominator.</p>"
  }
 },
 "MCQ-28": {
  "answer": "D",
  "page": 10,
  "why": "<p>Setting the characteristic discriminant <i>b<sup>2</sup>-4mk</i> to zero gives <i>b<sub>c</sub>=2√(mk)</i>.</p><p>Below <i>b<sub>c</sub></i>, roots are complex and the free response oscillates. At <i>b<sub>c</sub></i> the root is repeated; above it, two negative real roots produce nonoscillatory decay for positive parameters.</p>",
  "other": {
   "A": "<p>It is smaller than the required value by a factor of two.</p>",
   "B": "<p>Its dimensions are not those of a damping coefficient.</p>",
   "C": "<p>It also has incorrect dimensions and inverse parameter dependence.</p>"
  }
 },
 "MCQ-29": {
  "answer": "C",
  "page": 10,
  "why": "<p>Energy scales quadratically with the oscillation amplitude, so <i>(e<sup>−β t</sup>)<sup>2</sup>=e<sup>−2β t</sup></i> in the weak-damping envelope approximation.</p><p>The exact instantaneous energy has within-cycle variation relative to a smooth envelope. The exponential envelope becomes especially clean when damping is weak and many cycles occur before large decay.</p>",
  "other": {
   "A": "<p>This is the amplitude envelope, not the energy envelope.</p>",
   "B": "<p>Passive damping cannot create exponential energy growth.</p>",
   "D": "<p>Mechanical energy decreases because the damping power is <span class=\"fl-inline\">b\\dot x^2</span>.</p>"
  }
 },
 "MCQ-30": {
  "answer": "A",
  "page": 10,
  "why": "<p>In the large-damping limit, one root is approximately <i>-k/b</i>, whose magnitude becomes small as <i>b</i> grows, creating a slow mode.</p><p>Critical damping gives the fastest nonoscillatory return under commonly specified initial conditions. Adding far more damping can impede motion so strongly that equilibration becomes sluggish.</p>",
  "other": {
   "B": "<p>Overdamped roots are real, so there is no oscillation frequency.</p>",
   "C": "<p>The spring still stores potential energy and supplies the restoring tendency.</p>",
   "D": "<p>Purely imaginary roots describe undamped oscillation, not overdamping.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 11,
  "why": "<p>The inertial terms match as <span class=\"fl-inline\">m\\ddot x\\to L\\ddot q</span>.</p><p>The associated state correspondence is velocity <span class=\"fl-inline\">v=\\dot x\\to I=\\dot q</span>. The analogy transfers differential-equation structure, not units or material identity.</p>",
  "other": {
   "A": "<p>Capacitance corresponds inversely to spring stiffness in this force-voltage analogy.</p>",
   "C": "<p>Resistance corresponds to viscous damping <i>b</i>.</p>",
   "D": "<p>Conductance is reciprocal resistance and has no direct role in the stated series equation mapping.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 11,
  "why": "<p>Compare the restoring terms in the two equations, using <span class=\"fl-inline\">x</span> for displacement and <span class=\"fl-inline\">q</span> for charge.</p><span class=\"fl-display\">m\\ddot x+b\\dot x+kx=F,</span><span class=\"fl-display\">L\\ddot q+R\\dot q+\\frac qC=V.</span><p>The factor multiplying <span class=\"fl-inline\">q</span> is <span class=\"fl-inline\">1/C</span>. Replacing <span class=\"fl-inline\">m</span> by <span class=\"fl-inline\">L</span> and <span class=\"fl-inline\">k</span> by <span class=\"fl-inline\">1/C</span> also converts the natural frequency <span class=\"fl-inline\">\\sqrt{k/m}</span> into <span class=\"fl-inline\">1/\\sqrt{LC}</span>.</p>",
  "other": {
   "A": "<p>A larger <i>C</i> reduces electrical restoring voltage for a given charge, so it corresponds to greater compliance, not greater stiffness.</p>",
   "B": "<p>Inductance multiplies charge acceleration and corresponds to mass.</p>",
   "D": "<p>Reciprocal resistance is conductance, associated with loss rather than energy storage.</p>"
  }
 },
 "MCQ-33": {
  "answer": "A",
  "page": 11,
  "why": "<p>The coordinate corresponding to displacement is charge. Taking a time derivative maps <span class=\"fl-inline\">\\dot x</span> to <span class=\"fl-inline\">\\dot q=I</span>. As checks, the input power <span class=\"fl-inline\">Fv</span> becomes <span class=\"fl-inline\">VI</span> and the viscous loss rate <span class=\"fl-inline\">bv^2</span> becomes <span class=\"fl-inline\">RI^2</span>.</p>",
  "other": {
   "B": "<p>Charge corresponds to mechanical displacement itself.</p>",
   "C": "<p>Voltage is the generalized drive corresponding to force.</p>",
   "D": "<p>Resistance is a parameter corresponding to viscous damping.</p>"
  }
 },
 "MCQ-34": {
  "answer": "D",
  "page": 11,
  "why": "<p>Combining <i>P=VI</i> with <i>V=IR</i> gives <i>P=I<sup>2</sup>R≥0</i> for a passive resistor.</p><p>For a sinusoidal current, this is instantaneous power when <i>I</i> is instantaneous. Average power uses <i>I<sub>rms</sub><sup>2</sup>R</i>, or one half the peak-current square times <i>R</i>.</p>",
  "other": {
   "A": "<p><i>IR</i> is voltage, not power, and its units are volts.</p>",
   "B": "<p><i>I/R</i> has neither the correct physical dependence nor watt units.</p>",
   "C": "<p>Dividing by <i>R</i> applies when voltage is squared, not current.</p>"
  }
 },
 "MCQ-35": {
  "answer": "B",
  "page": 12,
  "why": "<p><i>V<sub>L</sub>=L dI/dt=0</i> for constant <i>I</i>, but <i>U<sub>L</sub>=LI<sup>2</sup>/2</i> can be nonzero.</p><p>The phrase \"inductors oppose current\" is misleading. They oppose rapid <i>change</i> in current, analogous to how mass resists acceleration rather than velocity itself.</p>",
  "other": {
   "A": "<p>Constant current requires zero ideal inductor voltage, while stored energy can remain finite.</p>",
   "C": "<p>An ideal inductor can carry steady direct current.</p>",
   "D": "<p>The voltage depends on the rate of current change, not current divided by inductance.</p>"
  }
 },
 "MCQ-36": {
  "answer": "D",
  "page": 12,
  "why": "<p>Integrating <i>dW=V dq=(q/C)dq</i> from zero to <i>q=CV</i> yields <i>U<sub>C</sub>=q<sup>2</sup>/(2C)=CV<sup>2</sup>/2</i>.</p><p>An ideal capacitor can return this energy. Dielectric loss, leakage, and series resistance make real capacitors imperfectly conservative.</p>",
  "other": {
   "A": "<p>It is twice the correct stored energy.</p>",
   "B": "<p><i>q/C</i> is capacitor voltage, not energy.</p>",
   "C": "<p>It has inappropriate dimensions and inverse voltage dependence.</p>"
  }
 },
 "MCQ-37": {
  "answer": "C",
  "page": 12,
  "why": "<p>Kirchhoff voltage addition gives <span class=\"fl-inline\">L\\ddot q+R\\dot q+q/C=V(t)</span>, directly matching <span class=\"fl-inline\">m\\ddot x+b\\dot x+kx=F(t)</span>.</p><p>With <span class=\"fl-inline\">I=\\dot q</span>, the same equation can be described through current, but the charge-coordinate form makes the analogy term by term.</p>",
  "other": {
   "A": "<p>Capacitance does not multiply charge acceleration in the chosen force-voltage analogy.</p>",
   "B": "<p>It assigns resistance to inertia and inductance to damping, reversing physical roles.</p>",
   "D": "<p>It has incorrect derivative assignments and omits the drive.</p>"
  }
 },
 "MCQ-38": {
  "answer": "A",
  "page": 13,
  "why": "<p>A circuit can emulate the same normalized differential equations while component values, inputs, and measured voltages are changed conveniently.</p><p>The analogue does not make the mathematics easier in principle. It realizes the mathematics in a physical system that may be faster to alter and observe.</p>",
  "other": {
   "B": "<p>Real circuits have noise, tolerance, heating, parasitics, saturation, and finite bandwidth.</p>",
   "C": "<p>Analogous initial states must still be prepared or included in the solution.</p>",
   "D": "<p>Both systems obey energy conservation; their storage and dissipation terms map structurally.</p>"
  }
 },
 "MCQ-39": {
  "answer": "D",
  "page": 13,
  "why": "<p>Use <span class=\"fl-inline\">P(t)=RI(t)^2</span> with <span class=\"fl-inline\">I(t)=I_0\\cos\\omega t</span>. Since <span class=\"fl-inline\">\\cos^2\\omega t=(1+\\cos2\\omega t)/2</span>, the mean square current is <span class=\"fl-inline\">I_0^2/2</span>. Thus</p><span class=\"fl-display\">\\langle P\\rangle=R\\langle I^2\\rangle=\\tfrac12 R I_0^2.</span><p>The equivalent rms formula is <span class=\"fl-inline\">RI_{\\rm rms}^2</span>, where <span class=\"fl-inline\">I_{\\rm rms}=I_0/\\sqrt2</span>. Inserting the peak instead would double the heating estimate.</p>",
  "other": {
   "A": "<p>It has voltage rather than power dimensions.</p>",
   "B": "<p>It is maximum instantaneous power because it uses the peak current square without averaging.</p>",
   "C": "<p>Division by <i>R</i> belongs to a voltage-squared form.</p>"
  }
 },
 "MCQ-40": {
  "answer": "B",
  "page": 13,
  "why": "<p>The correspondence transfers mathematical relationships and normalized behavior while the underlying physical quantities remain distinct.</p><p>A sound model specifies scaling, parameter correspondences, initial conditions, and the range in which both physical realizations remain linear.</p>",
  "other": {
   "A": "<p>Analogous variables normally have different units; equality of equation form is what matters.</p>",
   "C": "<p>Parasitics and nonlinearities can make the circuit cease to obey the intended analogue equation.</p>",
   "D": "<p>The analogy is especially useful for transients and oscillations at nonzero frequency.</p>"
  }
 },
 "MCQ-41": {
  "answer": "C",
  "page": 13,
  "why": "<p>From <i>V<sub>L</sub>=L dI/dt</i> and differentiation of <i>e<sup>iω t</sup></i>, <i>V̂<sub>L</sub>=iω LÎ</i>, so <i>Z<sub>L</sub>=iω L</i>.</p><p>The positive imaginary impedance means voltage leads current by <i>90°</i>, or equivalently current lags voltage by <i>90°</i>.</p>",
  "other": {
   "A": "<p>This reciprocal form is capacitor-like and has inverse inductive frequency dependence.</p>",
   "B": "<p>The sign would correspond to choosing the opposite exponential convention without changing all other definitions consistently.</p>",
   "D": "<p>It has the wrong frequency dependence and dimensions.</p>"
  }
 },
 "MCQ-42": {
  "answer": "D",
  "page": 14,
  "why": "<p>From <i>Î=iω CV̂</i>, one gets <i>Z<sub>C</sub>=V̂/Î=1/(iω C)=-i/(ω C)</i>.</p><p>Its magnitude decreases with frequency. At low frequency an ideal capacitor approaches an open circuit; at high frequency its impedance becomes small within the lumped model.</p>",
  "other": {
   "A": "<p><i>iω C</i> is the capacitor admittance, not impedance.</p>",
   "B": "<p>It has the wrong sign under the stated <i>e<sup>iω t</sup></i> convention.</p>",
   "C": "<p>It has incorrect dimensions and omits the imaginary phase factor.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 14,
  "why": "<p>Series elements carry the same phasor current, while their phasor voltage drops add, giving <i>Z<sub>s</sub>=Z<sub>1</sub>+Z<sub>2</sub></i>.</p><p>For example, <i>i40 Ω</i> in series with <i>-i40 Ω</i> sums to zero ideal reactance, not <i>80 Ω</i>.</p>",
  "other": {
   "B": "<p>This is the two-branch parallel formula.</p>",
   "C": "<p>It is total admittance for parallel elements, not a series impedance.</p>",
   "D": "<p>Magnitudes add only when the impedance phasors share a direction; reactive parts may cancel.</p>"
  }
 },
 "MCQ-44": {
  "answer": "C",
  "page": 14,
  "why": "<p>The common voltage produces <i>Î<sub>j</sub>=Y<sub>j</sub>V̂</i>; adding currents gives <i>Y<sub>p</sub>=Σ<sub>j</sub>Y<sub>j</sub></i>.</p><p>Since <i>Y=1/Z</i>, the equivalent impedance satisfies <i>1/Z<sub>p</sub>=1/Z<sub>1</sub>+1/Z<sub>2</sub></i>. Complex reciprocals must be evaluated before addition.</p>",
  "other": {
   "A": "<p>Phase angles do not simply add for parallel branches.</p>",
   "B": "<p>Branch currents may have different phases, so magnitude addition is generally wrong.</p>",
   "D": "<p>Parallel branch voltages are equal rather than added.</p>"
  }
 },
 "MCQ-45": {
  "answer": "B",
  "page": 14,
  "why": "<p>Equal inductive and capacitive reactances cancel, leaving a purely resistive series impedance.</p><p>Solving <i>ω L=1/(ω C)</i> gives <i>ω<sub>0</sub>=1/√(LC)</i>. At this frequency a fixed-voltage ideal series RLC current is maximal.</p>",
  "other": {
   "A": "<p>Resistance need not vanish; it sets the finite current and loss.</p>",
   "C": "<p>Inductance and capacitance have different units and do not become equal.</p>",
   "D": "<p>This ratio is a damping scale, not the LC resonance condition.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 14,
  "why": "<p><i>V̂<sub>L</sub>=iω LÎ</i> and <i>V̂<sub>C</sub>=-iÎ/(ω C)</i> are opposite and equal at resonance, so their sum vanishes.</p><p>In a high-<i>Q</i> circuit, each reactive voltage can greatly exceed the source voltage even while the two cancel in the loop sum. Component ratings must account for that magnification.</p>",
  "other": {
   "B": "<p>Current is generally largest, not zero, for fixed source voltage.</p>",
   "C": "<p>Resistor voltage is in phase with current.</p>",
   "D": "<p>The total ideal series impedance is <i>R</i>, not infinity.</p>"
  }
 },
 "MCQ-47": {
  "answer": "D",
  "page": 15,
  "why": "<p>With negligible node charge accumulation, total current entering equals total current leaving, expressing charge conservation.</p><p>Using signed currents, one writes <i>Σ<sub>j</sub> I<sub>j</sub>=0</i>. The law applies to phasors at one frequency as well as instantaneous currents under the lumped-circuit approximation.</p>",
  "other": {
   "A": "<p>Loop energy-per-charge balance is associated with Kirchhoff's voltage law.</p>",
   "B": "<p>Only series elements necessarily share current; junction branches generally differ.</p>",
   "C": "<p>A node can have any reference-relative voltage.</p>"
  }
 },
 "MCQ-48": {
  "answer": "B",
  "page": 15,
  "why": "<p>Inductive and capacitive contributions point in opposite imaginary directions and can partially or completely cancel.</p><p>For orthogonal real and imaginary parts, the combined magnitude follows a square root of squares rather than an arithmetic sum.</p>",
  "other": {
   "A": "<p>An ohm is a real SI derived unit; complex values encode phase rather than exotic units.</p>",
   "C": "<p>The rule applies to every mixture of resistive and reactive impedances.</p>",
   "D": "<p>Addition is performed at a fixed operating frequency and does not change that frequency.</p>"
  }
 },
 "MCQ-49": {
  "answer": "C",
  "page": 15,
  "why": "<p>Series elements share the same current phasor, so their complex impedances add. The resistive and reactive contributions are perpendicular in the complex plane.</p><span class=\"fl-display\">Z=(30+40i)\\,\\Omega,</span><span class=\"fl-display\">|Z|=\\sqrt{30^2+40^2}\\,\\Omega=50\\,\\Omega.</span><p>The phase is <span class=\"fl-inline\">\\arctan(40/30)\\approx53.1^\\circ</span>. With the <span class=\"fl-inline\">e^{i\\omega t}</span> convention, the positive angle means voltage leads current.</p>",
  "other": {
   "A": "<p><i>70 Ω</i> adds the magnitudes as if the two phasors were aligned.</p>",
   "B": "<p><i>10 Ω</i> would be the magnitude of opposing collinear reactances <i>i30</i> and <i>-i40</i>.</p>",
   "D": "<p><i>1200</i> is a product of the numbers and has no role in the series magnitude.</p>"
  }
 },
 "MCQ-50": {
  "answer": "A",
  "page": 16,
  "why": "<p>When signal travel time is not negligible, voltage and current vary with position and a distributed field or transmission-line model is needed.</p><p>Radiation, mutual coupling, distributed inductance and capacitance, and component size relative to wavelength are related warning signs. Kirchhoff methods remain excellent when the network is electrically small and parasitics are controlled.</p>",
  "other": {
   "B": "<p>Resistor heating is explicitly included in ordinary lumped analysis.</p>",
   "C": "<p>Capacitor energy storage is likewise part of the lumped element model.</p>",
   "D": "<p>Sinusoidal sources are routinely handled by phasor Kirchhoff equations.</p>"
  }
 },
 "FRQ-01": {
  "page": 18,
  "why": "<p><b>(a)</b> For constants <i>a,b</i> and functions <i>x,y</i>,</p><span class=\"fl-display\">\\mathcal L[ax+by]=(1+t)(a\\ddot x+b\\ddot y)+2(a\\dot x+b\\dot y)+4(ax+by)=a\\mathcal L[x]+b\\mathcal L[y]</span><p>The prescribed factor <i>1+t</i> does not depend on the dependent variable, so it preserves linearity.</p><p><b>(b)</b> If both functions are homogeneous solutions,</p><span class=\"fl-display\">\\mathcal L[Ax_1+Bx_2]=A\\mathcal L[x_1]+B\\mathcal L[x_2]=0</span><p><b>(c)</b> Independence means no constants, not both zero, satisfy <i>Ax<sub>1</sub>+Bx<sub>2</sub>=0</i> for all <i>t</i>. A second-order equation normally requires two independent initial data, such as <i>x(t<sub>0</sub>)</i> and <span class=\"fl-inline\">\\dot x(t_0)</span>; two independent basis functions provide two constants that can fit them.</p><p><b>(d)</b> For <i>N[x]=L[x]+α x<sup>2</sup></i>,</p><span class=\"fl-display\">\\mathcal N[ax+by]=a\\mathcal L[x]+b\\mathcal L[y]+\\alpha(a^2x^2+2abxy+b^2y^2)</span><p>which is not <i>aN[x]+bN[y]</i> in general. The cross-term and squared coefficients break superposition.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> substitutes arbitrary combination (1), distributes derivatives/coefficient (1), concludes correctly about time dependence (1).</li><li><b>(b), 3 points:</b> invokes linearity (1), uses both zero equations (1), reaches zero for arbitrary constants (1).</li><li><b>(c), 3 points:</b> defines independence (1), links order to two data (1), links data to two constants (1).</li><li><b>(d), 3 points:</b> expands square (1), identifies cross/scaling terms (1), states failure of linearity (1).</li></ul><p><b>Acceptable alternatives:</b> A Wronskian criterion may establish independence where differentiability permits. <b>Common</b> <b>errors:</b> Calling every time-varying equation nonlinear; testing only <i>a=b=1</i>; omitting the <i>2abxy</i> term.</p>"
 },
 "FRQ-02": {
  "page": 19,
  "why": "<p><b>(a)</b> Try <i>x<sub>p</sub>=Acos t</i>. Then</p><span class=\"fl-display\">(-A+4A)\\cos t=6\\cos t,\\quad  A=2</span><p>so <i>x<sub>p</sub>=2cos t m</i>.</p><p><b>(b)</b> The homogeneous equation has natural angular frequency <i>2 rad s<sup>−1</sup></i>:</p><span class=\"fl-display\">x_h=C\\cos2t+D\\sin2t</span><p><b>(c)</b> The particular solution accounts for the force but misses both initial conditions. Add the free oscillation before evaluating the position and velocity at <span class=\"fl-inline\">t=0</span>.</p><span class=\"fl-display\">x=2\\cos t+C\\cos2t+D\\sin2t</span><p>The position condition gives <span class=\"fl-inline\">0=2+C</span>, so <span class=\"fl-inline\">C=-2\\,\\mathrm m</span>. Differentiate the entire sum, including the particular solution, to use the velocity condition.</p><span class=\"fl-display\">\\dot x=-2\\sin t-2C\\sin2t+2D\\cos2t</span><p>At <span class=\"fl-inline\">t=0</span> the sine terms in the derivative vanish. Thus <span class=\"fl-inline\">1.00=2D</span> in the stated units, giving <span class=\"fl-inline\">D=0.500\\,\\mathrm m</span>. The complete motion is</p><span class=\"fl-display\">x=(2\\cos t-2\\cos2t+0.500\\sin2t)\\,\\mathrm{m}</span><p><b>(d)</b> Acting on the first term gives <i>6cos t</i>; acting on each <i>2t</i> term gives zero. The <i>2cos t</i> term is a particular forced response. The remaining natural-frequency terms are the free response selected by the initial state. In this undamped example they persist rather than decay, so \"transient\" does not necessarily mean short-lived.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> trial form (1), coefficient equation (1), <i>x<sub>p</sub>=2cos t</i> (1).</li><li><b>(b), 3 points:</b> correct characteristic/natural frequency (1), cosine term (1), sine term (1).</li><li><b>(c), 3 points:</b> applies displacement (1), applies velocity (1), correct complete expression (1).</li><li><b>(d), 3 points:</b> verifies input (1), identifies particular part (1), identifies persistent free part (1).</li></ul><p><b>Acceptable alternatives:</b> Complex exponentials or an amplitude-phase homogeneous form are equivalent. <b>Common</b> <b>errors:</b> Using <i>6/4</i> and ignoring acceleration; imposing initial data on <i>x<sub>p</sub></i> alone; differentiating <i>sin2t</i> without the factor two.</p>"
 },
 "FRQ-03": {
  "page": 20,
  "why": "<p><b>(a)</b> For <i>x<sub>a</sub>=2e<sup>−t</sup></i>,</p><span class=\"fl-display\">\\ddot x_a+5\\dot x_a+6x_a=(2-10+12)e^{-t}=4e^{-t}=F_a</span><p>For <i>x<sub>b</sub>=0.30cos t+0.30sin t</i>, the cosine coefficient after applying the operator is</p><span class=\"fl-display\">-0.30+5(0.30)+6(0.30)=3.00</span><p>and the sine coefficient is</p><span class=\"fl-display\">-0.30-5(0.30)+6(0.30)=0</span><p>Thus the result is <i>3cos t=F<sub>b</sub></i>.</p><p><b>(b)</b> Write <span class=\"fl-inline\">Lx=\\ddot x+5\\dot x+6x</span>. Each derivative distributes over the sum and commutes with constant factors, so <span class=\"fl-inline\">L(2x_a-x_b)=2F_a-F_b</span>. Use exactly those coefficients on the two supplied responses.</p><span class=\"fl-display\">x=2x_a-x_b=4e^{-t}-0.30\\cos t-0.30\\sin t</span><p>It responds to <i>2F<sub>a</sub>-F<sub>b</sub>=8e<sup>−t</sup>-3cos t</i>.</p><p><b>(c)</b> Evaluate the combined response before adding any free motion. The exponential and cosine are one at <span class=\"fl-inline\">t=0</span> and the sine is zero, giving</p><span class=\"fl-display\">x(0)=4-0.30=3.70</span><p>The derivative of the sine contributes to the initial velocity even though the sine itself vanishes there.</p><span class=\"fl-display\">\\dot x=-4e^{-t}+0.30\\sin t-0.30\\cos t,\\quad  \\dot x(0)=-4.30</span><p>The units follow whatever displacement and time units define the original equation.</p><p><b>(d)</b> Any <i>x<sub>h</sub></i> satisfying <span class=\"fl-inline\">\\ddot x_h+5\\dot x_h+6x_h=0</span> may be added. Its form is <i>C e<sup>−2t</sup>+D e<sup>−3t</sup></i>. Constants <i>C,D</i> change initial displacement and velocity while <i>L[x<sub>h</sub>]=0</i> leaves the input unchanged.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> verifies exponential (1), cosine coefficient (1), sine cancellation (1).</li><li><b>(b), 3 points:</b> correct weighting (1), expression (1), combined input connection (1).</li><li><b>(c), 3 points:</b> displacement (1), differentiates (1), velocity (1).</li><li><b>(d), 3 points:</b> correct homogeneous equation/form (1), arbitrary constants (1), input unchanged explanation (1).</li></ul><p><b>Acceptable alternatives:</b> Direct substitution of the combined response earns full credit. <b>Common errors:</b> Subtracting inputs but adding responses; losing the derivative sign; treating the supplied particular responses as uniquely determined motions.</p>"
 },
 "FRQ-04": {
  "page": 21,
  "why": "<p><b>(a)</b> Drive the device with <i>F<sub>a</sub></i>, then <i>F<sub>b</sub></i>, then their calibrated sum using the same sampling clock, trigger reference, device operating point, and initial-state reset. Record the applied input and output on separate channels. Align traces by the common trigger and verify that the summed input trace actually equals the pointwise sum of the two separate input traces.</p><p><b>(b)</b> Subtract the prediction formed from the separate runs from the measured joint response, using the same time samples. Divide its root mean square by the measured response level when that level is nonzero.</p><span class=\"fl-display\">r(t)=x_{ab}(t)-x_a(t)-x_b(t),\\quad \\varepsilon=\\frac{\\mathrm{rms}(r)}{\\mathrm{rms}(x_{ab})}</span><p>Overlay <span class=\"fl-inline\">x_a+x_b</span> on <span class=\"fl-inline\">x_{ab}</span>, then plot the residual in time and its spectrum. Repeat over a range of input amplitudes. If the responses nearly cancel, report the absolute residual alongside the noise level because the normalized ratio can be large even for small errors.</p><p><b>(c)</b> With independent equal trace noise,</p><span class=\"fl-display\">\\sigma_r=\\sqrt{\\sigma_{ab}^2+\\sigma_a^2+\\sigma_b^2}=\\sqrt3(5.0\\,\\mathrm{mV})\\approx8.66\\,\\mathrm{mV}</span><p>This is a baseline expectation, not a hard threshold for one finite record.</p><p><b>(d)</b> False residuals can come from trigger/phase error, source-amplitude drift, changed initial state, sensor loading, digitizer offset, or temperature drift. For a quadratic device term, halving both input amplitudes halves linear response components but reduces quadratic residual components by about a factor of four. Repeated coherent scaling is stronger evidence than a single residual.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> three input conditions (1), synchronization/initial control (1), verifies actual summed input (1).</li><li><b>(b), 3 points:</b> residual definition (1), normalization (1), useful time/spectral plots (1).</li><li><b>(c), 3 points:</b> variance addition (1), <i>√(3)</i> factor (1), <i>8.66 mV</i> (1).</li><li><b>(d), 3 points:</b> three valid artifacts (1), amplitude sweep (1), linear-versus-quadratic scaling (1).</li></ul><p><b>Acceptable alternatives:</b> Interleaved trials and ensemble averaging are excellent drift controls. <b>Common errors:</b> Adding rms noises linearly; comparing unsynchronized traces; declaring any nonzero residual proof of nonlinearity.</p>"
 },
 "FRQ-05": {
  "page": 22,
  "why": "<p><b>(a)</b> Use the steady oscillation convention <span class=\"fl-inline\">e^{i\\omega t}</span>. The velocity acquires the factor <span class=\"fl-inline\">i\\omega</span> and the acceleration acquires <span class=\"fl-inline\">-\\omega^2</span>. Inserting these factors into the force balance gives</p><span class=\"fl-display\">(k-m\\omega^2+ib\\omega)\\hat x=\\hat F</span><p>Divide by the complex stiffness and take the magnitude. Its real and imaginary parts contribute in quadrature, giving</p><span class=\"fl-display\">A(\\omega)=\\frac{F_0}{\\sqrt{(k-m\\omega^2)^2+(b\\omega)^2}},\\quad  k=m\\omega_0^2</span><p><b>(b)</b> The damping coefficient is</p><span class=\"fl-display\">b=\\frac{m\\omega_0}Q=\\frac{(1.00)(1000)}{40.0}=25.0\\,\\mathrm{N\\,s/m}</span><p>At <i>ω<sub>1</sub></i>, the denominator per unit force is <i>bω<sub>1</sub>=2.50×10<sup>4</sup> N m<sup>−1</sup></i>. At <i>ω<sub>2</sub></i>,</p><span class=\"fl-display\">k-m\\omega_2^2=(10^6-1080^2)\\,\\mathrm{N/m}=-1.664\\times10^5\\,\\mathrm{N/m}</span><span class=\"fl-display\">b\\omega_2=2.70\\times10^4\\,\\mathrm{N/m}</span><p>so the denominator is <i>1.686×10<sup>5</sup> N m<sup>−1</sup></i>. Therefore</p><span class=\"fl-display\">\\frac{A(\\omega_1)}{A(\\omega_2)}\\approx\\frac{1.686\\times10^5}{2.50\\times10^4}\\approx6.74</span><p><b>(c)</b> Light damping gives</p><span class=\"fl-display\">\\Delta\\omega\\approx\\frac{\\omega_0}Q=25.0\\,\\mathrm{rad/s}</span><p>The <i>80 rad s<sup>−1</sup></i> separation is <i>3.2</i> bandwidths, so substantial selection is expected.</p><p><b>(d)</b> Superposition says the two responses add; resonance says their gains differ. The unwanted station remains but is smaller. Limitations include finite <i>Q</i>, nearby-channel modulation bandwidth, antenna and amplifier response, later nonlinear detection, or modern frequency-conversion architecture.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> phasor equation (1), magnitude denominator (1), <i>k=mω<sub>0</sub><sup>2</sup></i> relation (1).</li><li><b>(b), 3 points:</b> <i>b</i> (1), both denominators (1), ratio <i>6.74</i> (1).</li><li><b>(c), 3 points:</b> bandwidth formula (1), <i>25.0</i> value (1), comparison (1).</li><li><b>(d), 3 points:</b> addition retained (1), gain weighting (1), valid limitation (1).</li></ul><p><b>Acceptable alternatives:</b> Exact half-power computation earns full credit. <b>Common errors:</b> Comparing denominator values in the wrong order; treating <i>Q</i> as bandwidth; claiming the off-tuned component becomes exactly zero.</p>"
 },
 "FRQ-06": {
  "page": 23,
  "why": "<p><b>(a)</b> At <i>ω=2</i>,</p><span class=\"fl-display\">\\hat x_2=H(2)(4)=\\frac4{12+2i}\\approx(0.3243-0.05405i)\\,\\mathrm{m}</span><p>Its magnitude is <i>0.3288 m</i>, with phase <i>-9.46°</i>.</p><p><b>(b)</b> At <i>ω=6</i>,</p><span class=\"fl-display\">\\hat x_6=\\frac2{-20+6i}\\approx(-0.09174-0.02752i)\\,\\mathrm{m}</span><p>Its magnitude is <i>0.09578 m</i>, with phase <i>-163.3°</i>.</p><p><b>(c)</b> The real steady response is</p><span class=\"fl-display\">x(t)\\approx0.3288\\cos(2t-9.46^\\circ)\\,\\mathrm{m}+0.09578\\cos(6t-163.3^\\circ)\\,\\mathrm{m}</span><p>The two frequency responses are added point by point.</p><p><b>(d)</b> The ideal LTI model cannot create <i>8 rad s<sup>−1</sup></i> because it is absent from the input. An observed <i>8=2+6</i> component suggests nonlinear mixing, intentional time variation, contamination in the source, or a measurement artifact such as spectral leakage. One should first measure the applied input spectrum.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> evaluates denominator (1), rectangular phasor (1), magnitude/phase (1).</li><li><b>(b), 3 points:</b> evaluates denominator (1), rectangular phasor (1), magnitude/phase (1).</li><li><b>(c), 3 points:</b> first real component (1), second component (1), correct sum/convention (1).</li><li><b>(d), 3 points:</b> excludes new frequency in LTI model (1), mixing interpretation (1), alternative/source check (1).</li></ul><p><b>Acceptable alternatives:</b> Phases <i>196.7°</i> and <i>-163.3°</i> are equivalent. <b>Common errors:</b> Multiplying denominators by force; dropping complex phase; adding phasors of different frequencies into one phasor.</p>"
 },
 "FRQ-07": {
  "page": 24,
  "why": "<p><b>(a)</b> The causal response is</p><span class=\"fl-display\">x(t)=\\int_{-\\infty}^t h(t-t')F(t')\\,dt'</span><p>Here <i>h</i> has inverse-time units if input and output share units; multiplying by <i>F dτ'</i> returns output units.</p><p><b>(b)</b> For <i>0&lt;t&lt;T</i>,</p><span class=\"fl-display\">x(t)=\\int_0^t\\frac{F_0}\\tau e^{-(t-t')/\\tau}\\,dt'=F_0(1-e^{-t/\\tau})</span><p>With the values, <i>x(t)=3.00(1-e<sup>−2t</sup>)</i>.</p><p><b>(c)</b> For <i>t&gt;T</i>,</p><span class=\"fl-display\">x(t)=F_0(1-e^{-T/\\tau})e^{-(t-T)/\\tau}</span><p>At switch-off,</p><span class=\"fl-display\">x(T)=3.00(1-e^{-2})\\approx2.594</span><p>Both pieces give this same value, confirming continuity.</p><p><b>(d)</b> If <i>T&gt;&gt;τ</i>, the response approaches <i>F<sub>0</sub></i> before switch-off and then decays. If <i>T&lt;&lt;τ</i>, <i>1-e<sup>−T/τ</sup>≈ T/τ</i>, so the peak is approximately <i>F<sub>0</sub>T/τ</i>, proportional to pulse area. A laboratory pulse has finite width, limited bandwidth, uncertain area, and may become large enough to cause nonlinearity.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> correct delay (1), causal limit (1), units check (1).</li><li><b>(b), 3 points:</b> limits (1), integration (1), numerical <i>τ</i> form (1).</li><li><b>(c), 3 points:</b> post-pulse form (1), <i>2.594</i> (1), continuity check (1).</li><li><b>(d), 3 points:</b> long limit (1), short limit (1), valid laboratory limitation (1).</li></ul><p><b>Acceptable alternatives:</b> Unit-step expressions combining both intervals are valid. <b>Common errors:</b> Integrating future input; omitting the delay <i>t-τ'</i>; resetting the response discontinuously to zero at <i>T</i>.</p>"
 },
 "FRQ-08": {
  "page": 25,
  "why": "<p><b>(a)</b> The exact equation is</p><span class=\"fl-display\">\\ddot\\theta+\\frac g\\ell\\sin \\theta =0</span><p>Using <i>sinθ≈θ</i> gives</p><span class=\"fl-display\">\\ddot\\theta+\\frac g\\ell\\theta=0,\\quad \\omega_0=\\sqrt{\\frac{9.81}{0.800}}\\,\\mathrm{rad/s}\\approx3.502\\,\\mathrm{rad/s}</span><p><b>(b)</b> Convert <i>20.0°</i> to <i>0.3491 rad</i>. The leading relative restoring-term error is</p><span class=\"fl-display\">\\frac{\\theta_0^2}6\\approx\\frac{(0.3491)^2}6\\approx0.02031</span><p>or <i>2.03%</i>.</p><p><b>(c)</b> The small-angle period is</p><span class=\"fl-display\">T_0=\\frac{2\\pi}{\\omega_0}\\approx1.794\\,\\mathrm{s}</span><p>The correction factor is <i>1+θ<sub>0</sub><sup>2</sup>/16=1.007615</i>, so</p><span class=\"fl-display\">T\\approx1.808\\,\\mathrm{s},\\quad  T-T_0\\approx0.0137\\,\\mathrm{s}</span><p><b>(d)</b> Measure period at several amplitudes with the same length and low damping. Plot <i>T/T<sub>0</sub>-1</i> against <i>θ<sub>0</sub><sup>2</sup></i> in radians squared; the weakly nonlinear prediction is a line of slope <i>1/16</i>. Equivalently, <i>T</i> should be nearly flat at very small amplitude. Use repeated timing over many cycles and account for decay during a run.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> exact equation (1), linearization (1), <i>ω<sub>0</sub>=3.502</i> (1).</li><li><b>(b), 3 points:</b> radians (1), error expression (1), <i>2.03%</i> (1).</li><li><b>(c), 3 points:</b> <i>T<sub>0</sub></i> (1), correction (1), finite period/increase (1).</li><li><b>(d), 3 points:</b> amplitude sweep (1), suitable axes/prediction (1), control or repeated timing (1).</li></ul><p><b>Acceptable alternatives:</b> Direct comparison of <i>sinθ/θ</i> over amplitude earns credit. <b>Common errors:</b> Inserting <i>20</i> into the Taylor series; confusing force error with period error; changing length between trials.</p>"
 },
 "FRQ-09": {
  "page": 26,
  "why": "<p><b>(a)</b> Five periods take <i>2.00 s</i>, so</p><span class=\"fl-display\">T_d=0.400\\,\\mathrm{s},\\quad \\omega_d=\\frac{2\\pi}{T_d}\\approx15.708\\,\\mathrm{rad/s}</span><p>The per-cycle decrement is</p><span class=\"fl-display\">\\delta=\\frac15\\ln\\frac{18.0}{9.00}=\\frac{\\ln2}5\\approx0.13863</span><p><b>(b)</b> The amplitude envelope falls by <span class=\"fl-inline\">e^{-\\beta T_d}</span> per period. Divide the per-cycle logarithmic decrement by the period for <span class=\"fl-inline\">\\beta</span>, then undo the damping shift in the observed frequency.</p><span class=\"fl-display\">\\beta=\\frac\\delta{T_d}\\approx0.34657\\,\\mathrm{s^{-1}}</span><span class=\"fl-display\">\\omega_0=\\sqrt{\\omega_d^2+\\beta^2}\\approx15.712\\,\\mathrm{rad/s}</span><p><b>(c)</b> Compare the natural angular frequency with the power bandwidth <span class=\"fl-inline\">2\\beta</span>. For the decay times, use the amplitude exponent <span class=\"fl-inline\">\\beta</span> and twice that exponent for the energy envelope.</p><span class=\"fl-display\">Q\\approx\\frac{\\omega_0}{2\\beta}\\approx22.7</span><p>The amplitude e-folding time is</p><span class=\"fl-display\">\\tau_A=1/\\beta\\approx2.89\\,\\mathrm{s}</span><p>and the weak-damping energy e-folding time is</p><span class=\"fl-display\">\\tau_E=1/(2\\beta)\\approx1.44\\,\\mathrm{s}</span><p><b>(d)</b> A plot of <i>ln|A<sub>n</sub>|</i> versus time should be straight for viscous damping. A plot of <i>|A<sub>n</sub>|</i> versus half-cycle count may be approximately straight for constant dry friction. Sensor noise near small amplitude, changing friction regime, multiple modes, or an amplitude-dependent spring can curve either plot.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> <i>T<sub>d</sub></i> (1), <i>ω<sub>d</sub></i> (1), per-cycle decrement (1).</li><li><b>(b), 3 points:</b> <i>β</i> relation (1), value (1), <i>ω<sub>0</sub></i> (1).</li><li><b>(c), 3 points:</b> <i>Q</i> (1), amplitude time (1), energy time (1).</li><li><b>(d), 3 points:</b> log plot (1), linear-amplitude plot (1), valid curvature cause (1).</li></ul><p><b>Acceptable alternatives:</b> A fit using all peaks is preferable to the two-point calculation. <b>Common errors:</b> Treating the total <i>ln2</i> as a per-cycle decrement; using <i>2β</i> for amplitude; confusing hertz and radians per second.</p>"
 },
 "FRQ-10": {
  "page": 27,
  "why": "<p><b>(a)</b> The free restoring force sets <span class=\"fl-inline\">\\omega_0</span>. For linear viscous drag the ratio <span class=\"fl-inline\">b/m</span> sets the angular-frequency width of the absorbed-power peak. Divide <span class=\"fl-inline\">\\omega_0</span> by this width to obtain <span class=\"fl-inline\">Q</span>.</p><span class=\"fl-display\">\\omega_0=\\sqrt{k/m}=\\sqrt{200/0.500}\\,\\mathrm{rad/s}=20.0\\,\\mathrm{rad/s}</span><span class=\"fl-display\">Q=\\frac{m\\omega_0}b=\\frac{(0.500)(20.0)}{2.00}=5.00,\\quad  \\Delta\\omega\\approx\\frac{\\omega_0}Q=4.00\\,\\mathrm{rad/s}</span><p><b>(b)</b> At <i>ω<sub>0</sub></i>, reactive terms cancel:</p><span class=\"fl-display\">A=\\frac{F_0}{b\\omega_0}=\\frac{4.00}{(2.00)(20.0)}\\,\\mathrm{m}=0.100\\,\\mathrm{m}</span><p>Displacement lags force by <i>90°</i>; velocity is in phase with force.</p><p><b>(c)</b> The peak speed is <i>v<sub>0</sub>=ω<sub>0</sub>A=2.00 m s<sup>−1</sup></i>. Hence</p><span class=\"fl-display\">\\langle P_\\mathrm{loss}\\rangle=\\frac12 bv_0^2=\\frac12 (2.00)(2.00)^2\\,\\mathrm{W}=4.00\\,\\mathrm{W}</span><p>At resonance force and velocity are in phase, so</p><span class=\"fl-display\">\\langle P_\\mathrm{in}\\rangle=\\frac12  F_0v_0=4.00\\,\\mathrm{W}</span><p><b>(d)</b> The critical coefficient is</p><span class=\"fl-display\">b_c=2\\sqrt{mk}=20.0\\,\\mathrm{N\\,s/m}</span><p>Raising <i>b</i> from <i>2</i> to <i>20</i> lowers and broadens the driven peak. The free response changes from ringing to the fastest ideal nonoscillatory critical return. The light-damping bandwidth and <i>Q</i> approximations are no longer quantitatively precise at critical damping.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> <i>ω<sub>0</sub></i> (1), <i>Q</i> (1), bandwidth (1).</li><li><b>(b), 3 points:</b> resonance denominator (1), <i>0.100 m</i> (1), phase (1).</li><li><b>(c), 3 points:</b> speed (1), damping power (1), equal input power (1).</li><li><b>(d), 3 points:</b> <i>b<sub>c</sub></i> (1), peak/width changes (1), critical free-motion interpretation (1).</li></ul><p><b>Acceptable alternatives:</b> Exact resonance frequency for displacement may be distinguished from <i>ω<sub>0</sub></i>; at <i>Q=5</i> the difference is small. <b>Common errors:</b> Using rms force with peak amplitude formulas; saying displacement is in phase at resonance; extending weak-damping formulas to critical damping without qualification.</p>"
 },
 "FRQ-11": {
  "page": 29,
  "why": "<p><b>(a)</b> The natural frequency follows from the ratio of stiffness to mass. At critical damping <span class=\"fl-inline\">b/(2m)=\\omega_0</span>, so the characteristic equation has a repeated root.</p><span class=\"fl-display\">\\omega_0=\\sqrt{\\frac{25.0}{0.250}}\\,\\mathrm{rad/s}=10.0\\,\\mathrm{rad/s}</span><span class=\"fl-display\">b_c=2\\sqrt{mk}=2\\sqrt{(0.250)(25.0)}\\,\\mathrm{N\\,s/m}=5.00\\,\\mathrm{N\\,s/m}</span><p><b>(b)</b> The case <i>b=2.00&lt;b<sub>c</sub></i> is underdamped, <i>b=5.00=b<sub>c</sub></i> is critically damped, and <i>b=8.00&gt;b<sub>c</sub></i> is overdamped.</p><p><b>(c)</b> The roots solve <i>mr<sup>2</sup>+br+k=0</i>:</p><span class=\"fl-display\">r_\\pm=\\frac{-8.00\\pm\\sqrt{8.00^2-4(0.250)(25.0)}}{2(0.250)}=\\frac{-8.00\\pm\\sqrt{39.0}}{0.500}\\,\\mathrm{s^{-1}}</span><p>Therefore</p><span class=\"fl-display\">r_+\\approx-3.51\\,\\mathrm{s^{-1}},\\quad  r_-\\approx-28.5\\,\\mathrm{s^{-1}}</span><p>Both are real and negative, consistent with nonoscillatory stable decay.</p><p><b>(d)</b> For <i>b<sup>2</sup>&gt;&gt;4mk</i>, expanding the square root gives one fast root approximately <i>-b/m</i> and one slow root approximately <i>-k/b</i>. Increasing <i>b</i> makes <i>|-k/b|</i> smaller, so the slow tail lasts longer. The exact slow value <i>-3.51 s<sup>−1</sup></i> is reasonably near <i>-25/8=-3.125 s<sup>−1</sup></i>, though the asymptotic condition is only moderate here.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> <i>ω<sub>0</sub></i> formula (1), value (1), <i>b<sub>c</sub></i> value/units (1).</li><li><b>(b), 3 points:</b> all three classifications, one point each.</li><li><b>(c), 3 points:</b> characteristic formula (1), discriminant (1), both roots (1).</li><li><b>(d), 3 points:</b> two-root approximation (1), identifies slow root (1), explains increasing return time (1).</li></ul><p><b>Acceptable alternatives:</b> Root time constants <i>0.285 s</i> and <i>0.0351 s</i> may be used. <b>Common errors:</b> Comparing <i>b</i> with <i>ω<sub>0</sub></i>; omitting the <i>2m</i> denominator; assuming more damping always means faster settling.</p>"
 },
 "FRQ-12": {
  "page": 30,
  "why": "<p><b>(a)</b> The force-voltage mapping is</p><span class=\"fl-display\">F\\leftrightarrow V,\\quad  x\\leftrightarrow q,\\quad  \\dot x\\leftrightarrow I</span><span class=\"fl-display\">m\\leftrightarrow L,\\quad  b\\leftrightarrow R,\\quad  k\\leftrightarrow1/C</span><p>It maps <span class=\"fl-inline\">m\\ddot x+b\\dot x+kx=F</span> onto <span class=\"fl-inline\">L\\ddot q+R\\dot q+q/C=V</span>.</p><p><b>(b)</b> With direct numerical scaling,</p><span class=\"fl-display\">R=3.00\\,\\Omega,\\quad \\frac1C=24.0\\,\\mathrm F^{-1},\\quad  C\\approx0.04167\\,\\mathrm F</span><p><b>(c)</b> Divide the mechanical equation by <span class=\"fl-inline\">m</span> and compare the coefficients with <span class=\"fl-inline\">\\ddot x+2\\beta\\dot x+\\omega_0^2x=0</span> for free motion. The damped frequency follows from <span class=\"fl-inline\">\\omega_d^2=\\omega_0^2-\\beta^2</span>.</p><span class=\"fl-display\">\\omega_0=\\sqrt{24.0/1.50}\\,\\mathrm{rad/s}=4.00\\,\\mathrm{rad/s},\\quad  \\beta=\\frac{3.00}{2(1.50)}\\,\\mathrm{s^{-1}}=1.00\\,\\mathrm{s^{-1}}</span><span class=\"fl-display\">\\omega_d=\\sqrt{4.00^2-1.00^2}\\,\\mathrm{rad/s}=\\sqrt{15}\\,\\mathrm{rad/s}\\approx3.873\\,\\mathrm{rad/s}</span><p>The electrical analogue gives <span class=\"fl-inline\">1/\\sqrt{LC}=4.00\\,\\mathrm{rad/s}</span> and <span class=\"fl-inline\">R/(2L)=1.00\\,\\mathrm{s^{-1}}</span>. The same subtraction of squared rates gives <span class=\"fl-inline\">\\omega_d=\\sqrt{15}\\,\\mathrm{rad/s}</span>.</p><p><b>(d)</b> The ledgers are</p><span class=\"fl-display\">\\frac d{dt}\\left(\\frac12 m\\dot x^2+\\frac12 kx^2\\right)=F\\dot x-b\\dot x^2</span><span class=\"fl-display\">\\frac d{dt}\\left(\\frac12  LI^2+\\frac{q^2}{2C}\\right)=VI-RI^2</span><p>They share algebraic structure. Their variables and parameters have different SI dimensions because an analogy relates equations, not physical identity.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> variables/drive (1), three parameters (1), mapped equations (1).</li><li><b>(b), 3 points:</b> <i>R</i> (1), reciprocal-capacitance relation (1), <i>C</i> (1).</li><li><b>(c), 3 points:</b> <i>ω<sub>0</sub></i> (1), <i>β</i> (1), <i>ω<sub>d</sub></i> and electrical check (1).</li><li><b>(d), 3 points:</b> stored terms (1), source/loss terms (1), units-versus-structure explanation (1).</li></ul><p><b>Acceptable alternatives:</b> Rescaled component values preserving normalized <i>ω<sub>0</sub></i> and <i>Q</i> are valid if the scaling is shown. <b>Common errors:</b> Mapping <i>k</i> to <i>C</i>; mapping velocity to charge; claiming numerical equality requires equal units.</p>"
 },
 "FRQ-13": {
  "page": 31,
  "why": "<p><b>(a)</b> With peak current <i>I<sub>0</sub>=0.300 A</i>,</p><span class=\"fl-display\">\\langle P_R\\rangle=\\frac12  I_0^2R=\\frac12 (0.300)^2(20.0)\\,\\mathrm{W}=0.900\\,\\mathrm{W}</span><p>The period is <i>T=2π/100=0.06283 s</i>, so</p><span class=\"fl-display\">W_\\mathrm{cycle}=\\langle P_R\\rangle T\\approx0.0565\\,\\mathrm{J}</span><p><b>(b)</b> Since <i>V<sub>L</sub>=L dI/dt</i>,</p><span class=\"fl-display\">V_{L0}=\\omega LI_0=(100)(0.200)(0.300)\\,\\mathrm{V}=6.00\\,\\mathrm{V}</span><p>The maximum magnetic energy is</p><span class=\"fl-display\">U_{L,\\mathrm{max}}=\\frac12  LI_0^2=0.00900\\,\\mathrm{J}</span><p><b>(c)</b> With current entering the positive voltage terminal, <span class=\"fl-inline\">V_L=L\\,dI/dt</span>. Multiply by the same instantaneous current and identify the derivative of magnetic energy.</p><span class=\"fl-display\">P_L=V_LI=LI\\frac{dI}{dt}=\\frac d{dt}\\left(\\frac12 LI^2\\right)</span><p>The stored energy has the same value after a full cycle, so its integrated power change is zero. Directly, <i>I ∝ cosω t</i> and <i>V<sub>L</sub> ∝ -sinω t</i>; the average of their product is zero.</p><p><b>(d)</b> Winding resistance produces <i>I<sub>rms</sub><sup>2</sup>R<sub>coil</sub></i>. Core hysteresis and eddy currents, skin effect, and dielectric or parasitic losses can also absorb average power. Heating may change these parameters during a run.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> peak-to-average factor (1), <i>0.900 W</i> (1), <i>0.0565 J</i> (1).</li><li><b>(b), 3 points:</b> derivative relation (1), <i>6.00 V</i> (1), <i>0.00900 J</i> (1).</li><li><b>(c), 3 points:</b> total derivative (1), periodic energy argument (1), zero average (1).</li><li><b>(d), 3 points:</b> winding resistance (1), two other losses (1), measurement/heating qualification (1).</li></ul><p><b>Acceptable alternatives:</b> Rms phasor calculations are equivalent when consistently labeled. <b>Common errors:</b> Using peak current as rms; treating inductor peak voltage as <i>LI<sub>0</sub></i>; claiming zero instantaneous inductor power.</p>"
 },
 "FRQ-14": {
  "page": 32,
  "why": "<p><b>(a)</b> With no source,</p><span class=\"fl-display\">L\\ddot q+R\\dot q+\\frac qC=0</span><p>or</p><span class=\"fl-display\">0.500\\ddot q+4.00\\dot q+50.0q=0</span><p>Because <i>R<sub>c</sub>=2√(L/C)=10.0 Ω</i> and <i>R=4.00 Ω</i>, the circuit is underdamped.</p><p><b>(b)</b> Compare the charge equation divided by <span class=\"fl-inline\">L</span> with the free mechanical equation. The coefficient of current is <span class=\"fl-inline\">2\\beta</span> and the coefficient of charge is <span class=\"fl-inline\">\\omega_0^2</span>.</p><span class=\"fl-display\">\\beta=\\frac R{2L}=4.00\\,\\mathrm{s^{-1}},\\quad  \\omega_0=\\frac1{\\sqrt{LC}}=10.0\\,\\mathrm{rad/s}</span><span class=\"fl-display\">\\omega_d=\\sqrt{\\omega_0^2-\\beta^2}=\\sqrt{84}\\,\\mathrm{rad/s}\\approx9.165\\,\\mathrm{rad/s}</span><p><b>(c)</b> The conjugate roots have real part <span class=\"fl-inline\">-4\\,\\mathrm{s^{-1}}</span> and imaginary parts <span class=\"fl-inline\">\\pm\\sqrt{84}\\,\\mathrm{s^{-1}}</span>. The two real solutions share the exponential decay. Keep both coefficients until the charge and current conditions have been applied.</p><span class=\"fl-display\">q\\approx e^{-4t}[A\\cos(9.165t)+B\\sin(9.165t)]</span><p>The initial charge gives <i>A=0.0100 C</i>. Since <span class=\"fl-inline\">I=\\dot q</span>,</p><span class=\"fl-display\">I(0)=-4A+\\omega_dB=0</span><p>so</p><span class=\"fl-display\">B=\\frac{4A}{\\omega_d}\\approx0.00436\\,\\mathrm{C}</span><p>Therefore</p><span class=\"fl-display\">q(t)\\approx e^{-4t}[0.0100\\cos(9.165t)+0.00436\\sin(9.165t)]\\,\\mathrm{C}</span><p><b>(d)</b> Map <i>L→ m</i>, <i>R→ b</i>, <i>1/C→ k</i>, <i>q→ x</i>, and <i>V→ F</i>. Circuit current <span class=\"fl-inline\">I=\\dot q</span> corresponds to mechanical velocity <span class=\"fl-inline\">v=\\dot x</span>. The initial capacitor charge maps to an initial displacement, and zero current maps to release from rest.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> equation (1), critical resistance or discriminant (1), underdamped classification (1).</li><li><b>(b), 3 points:</b> <i>β</i> (1), <i>ω<sub>0</sub></i> (1), <i>ω<sub>d</sub></i> (1).</li><li><b>(c), 3 points:</b> form/<i>A</i> (1), applies current condition (1), correct <i>B</i> and complete response (1).</li><li><b>(d), 3 points:</b> parameter map (1), state map (1), initial-state interpretation (1).</li></ul><p><b>Acceptable alternatives:</b> An amplitude-phase form with equivalent phase earns full credit. <b>Common errors:</b> Treating current as charge; using <i>R/L</i> rather than <i>R/(2L)</i> for amplitude decay; setting the sine coefficient to zero merely because initial current is zero.</p>"
 },
 "FRQ-15": {
  "page": 33,
  "why": "<p><b>(a)</b> Use <span class=\"fl-inline\">e^{i\\omega t}</span> for the time dependence. The resistor contributes a real impedance, the inductor a positive imaginary impedance and the capacitor a negative imaginary impedance. Add all three because the current is common.</p><span class=\"fl-display\">Z_R=30.0\\,\\Omega,\\quad  Z_L=i\\omega L=40.0i\\,\\Omega</span><span class=\"fl-display\">Z_C=\\frac1{i\\omega C}=-50.0i\\,\\Omega</span><p>Thus</p><span class=\"fl-display\">Z=(30.0-10.0i)\\,\\Omega\\approx31.62\\angle(-18.43^\\circ)\\,\\Omega</span><p><b>(b)</b> Divide the peak source phasor by the total impedance. Multiply numerator and denominator by <span class=\"fl-inline\">30+10i</span> to obtain the real and imaginary current components.</p><span class=\"fl-display\">\\hat I=\\frac{12.0}{30-10i}\\,\\mathrm{A}=(0.360+0.120i)\\,\\mathrm{A}\\approx0.3795\\angle18.43^\\circ\\,\\mathrm{A}</span><p><b>(c)</b> Multiply the same complex current by each element impedance. Kirchhoff's voltage law requires the real components to sum to <span class=\"fl-inline\">12.0\\ \\mathrm V</span> and the imaginary components to cancel.</p><span class=\"fl-display\">\\hat V_R=30\\hat I=(10.8+3.6i)\\,\\mathrm{V}</span><span class=\"fl-display\">\\hat V_L=40i\\hat I=(-4.8+14.4i)\\,\\mathrm{V}</span><span class=\"fl-display\">\\hat V_C=-50i\\hat I=(6.0-18.0i)\\,\\mathrm{V}</span><p>Their sum is <i>12.0+i0 V</i>, exactly the source phasor. Individual reactive voltages need not be smaller than their phasor sum.</p><p><b>(d)</b> The current magnitude is a peak value. Divide its square by two for the mean square current, then multiply by <span class=\"fl-inline\">R</span>. The sign of the net reactance determines the phase relation.</p><span class=\"fl-display\">\\langle P_R\\rangle=\\frac12  I_0^2R\\approx\\frac12 (0.3795)^2(30.0)\\,\\mathrm{W}\\approx2.16\\,\\mathrm{W}</span><p>Since total reactance is negative, the circuit is net capacitive and current leads source voltage.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> three elements (1), rectangular total (1), polar total (1).</li><li><b>(b), 3 points:</b> division (1), rectangular current (1), polar current (1).</li><li><b>(c), 3 points:</b> resistor voltage (1), both reactive voltages (1), KVL sum (1).</li><li><b>(d), 3 points:</b> peak convention/factor (1), <i>2.16 W</i> (1), capacitive interpretation (1).</li></ul><p><b>Acceptable alternatives:</b> Rms phasors give the same power without the factor <i>1/2</i>. <b>Common errors:</b> Using <i>C=50</i> rather than <i>50×10<sup>−6</sup></i>; adding impedance magnitudes; dropping current phase when finding element voltages.</p>"
 },
 "FRQ-16": {
  "page": 35,
  "why": "<p><b>(a)</b> Each branch sees the same rms voltage. Divide each branch current by this common voltage to obtain its admittance, then add the three admittances.</p><span class=\"fl-display\">Y_R=0.0100\\,\\mathrm S,\\quad  Y_L=\\frac1{100i}\\,\\mathrm S=-0.0100i\\,\\mathrm S</span><span class=\"fl-display\">Y_C=\\frac1{-200i}\\,\\mathrm S=0.00500i\\,\\mathrm S</span><p>Therefore</p><span class=\"fl-display\">Y=(0.0100-0.00500i)\\,\\mathrm S</span><p><b>(b)</b> Take the reciprocal of the total admittance by multiplying numerator and denominator by its conjugate. Inversion reverses the sign of the phase.</p><span class=\"fl-display\">Z=\\frac1Y=\\frac{0.0100+0.00500i}{0.0100^2+0.00500^2}\\,\\Omega=(80.0+40.0i)\\,\\Omega</span><p>Thus</p><span class=\"fl-display\">Z\\approx89.44\\angle26.57^\\circ\\,\\Omega</span><p><b>(c)</b> Taking voltage as the reference rms phasor,</p><span class=\"fl-display\">\\hat I_R=0.200\\,\\mathrm{A},\\quad \\hat I_L=-0.200i\\,\\mathrm{A},\\quad \\hat I_C=0.100i\\,\\mathrm{A}</span><p>Their sum is</p><span class=\"fl-display\">\\hat I=(0.200-0.100i)\\,\\mathrm{A}\\approx0.2236\\angle(-26.57^\\circ)\\,\\mathrm{A}</span><p>consistent with <i>20/Z</i>.</p><p><b>(d)</b> Only the resistor absorbs average ideal power:</p><span class=\"fl-display\">P=\\frac{V_\\mathrm{rms}^2}R=\\frac{20.0^2}{100}\\,\\mathrm{W}=4.00\\,\\mathrm{W}</span><p>Inductor and capacitor currents are opposite in phase and partially cancel, so adding their magnitudes would overstate the source current.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> three admittances (1), signs (1), total (1).</li><li><b>(b), 3 points:</b> inversion (1), rectangular result (1), polar result (1).</li><li><b>(c), 3 points:</b> branch currents (1), complex sum (1), polar/check (1).</li><li><b>(d), 3 points:</b> resistor power (1), reactive zero-average power (1), cancellation explanation (1).</li></ul><p><b>Acceptable alternatives:</b> Peak phasors are valid if the given rms source is first converted. <b>Common errors:</b> Adding impedances directly in parallel; reversing capacitor and inductor current signs; adding <i>0.2+0.2+0.1</i> arithmetically.</p>"
 },
 "FRQ-17": {
  "page": 36,
  "why": "<p><b>(a)</b> Current entering through the source resistor equals currents leaving:</p><span class=\"fl-display\">\\frac{\\hat V_s-\\hat V}{10}=\\frac{\\hat V}{20}+\\frac{\\hat V}{-20i}</span><p><b>(b)</b> Since <i>1/(-i20)=i/20</i>, multiply by <i>20</i>:</p><span class=\"fl-display\">2(10-\\hat V)=\\hat V+i\\hat V</span><span class=\"fl-display\">\\hat V=\\frac{20}{3+i}\\,\\mathrm{V}=(6.00-2.00i)\\,\\mathrm{V}\\approx6.325\\angle(-18.43^\\circ)\\,\\mathrm{V}</span><p><b>(c)</b> Take the source current as entering the node and the two branch currents as leaving. For each path divide the voltage drop in that direction by its impedance.</p><span class=\"fl-display\">\\hat I_s=\\frac{10-(6-2i)}{10}\\,\\mathrm{A}=(0.400+0.200i)\\,\\mathrm{A}</span><span class=\"fl-display\">\\hat I_1=\\frac{6-2i}{20}\\,\\mathrm{A}=(0.300-0.100i)\\,\\mathrm{A}</span><span class=\"fl-display\">\\hat I_2=\\frac{6-2i}{-20i}\\,\\mathrm{A}=(0.100+0.300i)\\,\\mathrm{A}</span><p>Indeed <i>Î<sub>1</sub>+Î<sub>2</sub>=0.400+i0.200=Î<sub>s</sub></i>.</p><p><b>(d)</b> The equation expresses charge conservation: negligible charge accumulation at an ideal node means current in equals current out. At high frequency, conductor propagation delay, distributed capacitance/inductance, radiation, or a node large relative to wavelength can invalidate the simple lumped-node model.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> source current (1), two branch currents (1), correct signs/equality (1).</li><li><b>(b), 3 points:</b> algebraic equation (1), rectangular voltage (1), polar voltage (1).</li><li><b>(c), 3 points:</b> source current (1), branch currents (1), explicit balance (1).</li><li><b>(d), 3 points:</b> charge conservation (1), lumped assumption (1), valid high-frequency limitation (1).</li></ul><p><b>Acceptable alternatives:</b> Nodal admittance or equivalent-parallel reduction earns full credit. <b>Common errors:</b> Using the source voltage across both shunt branches; treating <i>-i20</i> reciprocal as <i>-i/20</i>; adding current magnitudes.</p>"
 },
 "FRQ-18": {
  "page": 37,
  "why": "<p><b>(a)</b> For a series circuit, equate the natural angular frequency and the ratio of that frequency to the damping bandwidth to their mechanical targets.</p><span class=\"fl-display\">\\omega_0 =\\frac1{\\sqrt{LC}},\\quad  Q=\\frac{\\omega_0  L}R</span><p>Solve the frequency condition for the capacitance and the quality-factor condition for the resistance.</p><span class=\"fl-display\">C=\\frac1{L\\omega_0^2}=\\frac1{(0.250)(20.0)^2}\\,\\mathrm F=0.0100\\,\\mathrm F</span><span class=\"fl-display\">R=\\frac{\\omega_0L}Q=\\frac{(20.0)(0.250)}{5.00}\\,\\Omega=1.00\\,\\Omega</span><p><b>(b)</b> If <i>u=x/x<sub>s</sub></i>, <i>s=ω<sub>0</sub>t</i>, and <i>f=F/(kx<sub>s</sub>)</i>, the mechanical equation becomes</p><span class=\"fl-display\">\\frac{d^2u}{ds^2}+\\frac1Q\\frac{du}{ds}+u=f(s)</span><p>so here the damping coefficient in normalized time is <i>1/Q=0.200</i>. The electrical charge equation has the same normalized form.</p><p><b>(c)</b> Charge or capacitor voltage represents displacement: choose <i>q/q<sub>s</sub>=x/x<sub>s</sub></i>. Current represents velocity because <i>I=dq/dt</i>. Precharging the capacitor sets initial displacement; arranging initial inductor current sets initial velocity. Scaling prevents unsafe or impractical values.</p><p><b>(d)</b> Winding resistance, capacitor tolerance/leakage, parasitic capacitance, source impedance, oscilloscope loading, noise, finite bandwidth, and component heating can spoil the mapping. Validate by comparing a normalized ringdown or frequency response against an independent numerical solution using measured component values.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> frequency relation/<i>C</i> (1), quality relation (1), <i>R</i> (1).</li><li><b>(b), 3 points:</b> defines scaled time/state (1), normalized equation (1), <i>1/Q=0.200</i> (1).</li><li><b>(c), 3 points:</b> charge/voltage map (1), current map (1), initial preparation/scaling (1).</li><li><b>(d), 3 points:</b> four valid nonidealities (1), comparison observable (1), independent prediction/measured parameters (1).</li></ul><p><b>Acceptable alternatives:</b> A different impedance-scaling choice is valid if it preserves <i>ω<sub>0</sub></i>, <i>Q</i>, and normalized forcing. <b>Common errors:</b> Demanding numerical equality of metres and coulombs; omitting initial current; validating only one uncalibrated point.</p>"
 },
 "FRQ-19": {
  "page": 38,
  "why": "<p><b>(a)</b> An ideal LTI system may directly retain only the input frequencies <i>300</i> and <i>500 Hz</i>, with altered amplitudes and phases. The other listed frequencies require another mechanism.</p><p><b>(b)</b> Represent the two incident tones by cosines with amplitudes <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">b</span>. Their phases can be set to zero for identifying the generated frequencies.</p><span class=\"fl-display\">s=a\\cos\\omega_1 t+b\\cos\\omega_2 t</span><p>Squaring produces a constant and a second harmonic from each squared cosine. Use <span class=\"fl-inline\">2\\cos u\\cos v=\\cos(u-v)+\\cos(u+v)</span> on the cross term.</p><span class=\"fl-display\">s^2=\\frac{a^2}2[1+\\cos(2\\omega_1t)]+\\frac{b^2}2[1+\\cos(2\\omega_2t)]+ab\\cos[(\\omega_1-\\omega_2)t]+ab\\cos[(\\omega_1+\\omega_2)t]</span><p>This produces <i>600</i>, <i>1000</i>, <i>200</i>, and <i>800 Hz</i>, respectively, plus DC.</p><p><b>(c)</b> Halving both inputs halves the linear <i>300</i> and <i>500 Hz</i> response amplitudes. Every quadratic coefficient contains <i>a<sup>2</sup></i>, <i>b<sup>2</sup></i>, or <i>ab</i>, so those components fall by a factor of four.</p><p><b>(d)</b> First measure the generator spectrum directly. Sweep input amplitude below clipping and record output with two digitizer ranges or an independent analyzer. Use coherent sampling or a suitable window to control leakage; verify that tones fall on resolved bins. If the extra components persist in the device output, scale quadratically, and remain when the digitizer operates far below full scale, device nonlinearity is supported. If they disappear with digitizer range, clipping was likely.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> identifies two permitted lines (1), excludes four products (1), mentions gain/phase allowed (1).</li><li><b>(b), 3 points:</b> expands squares (1), cross identity (1), maps all four frequencies (1).</li><li><b>(c), 3 points:</b> linear half-scaling (1), quadratic quarter-scaling (1), explains degree dependence (1).</li><li><b>(d), 3 points:</b> input-spectrum check (1), clipping control/amplitude sweep (1), leakage/coherent-sampling control (1).</li></ul><p><b>Acceptable alternatives:</b> A two-device cascade or deliberate mixer test may isolate the nonlinear stage. <b>Common errors:</b> Calling harmonics a violation of Fourier analysis; predicting all products halve; overlooking source distortion.</p>"
 },
 "FRQ-20": {
  "page": 39,
  "why": "<p><b>(a)</b> The measured bandwidth is</p><span class=\"fl-display\">\\Delta f=(1050-950)\\,\\mathrm{Hz}=100\\,\\mathrm{Hz}</span><p>so</p><span class=\"fl-display\">Q\\approx\\frac{f_0}{\\Delta f}=10.0</span><p>The angular bandwidth is</p><span class=\"fl-display\">\\Delta\\omega=2\\pi\\Delta f\\approx628.3\\,\\mathrm{rad/s}</span><p><b>(b)</b> The resonance angular frequency is</p><span class=\"fl-display\">\\omega_0=2\\pi(1000)\\,\\mathrm{rad/s}\\approx6283.2\\,\\mathrm{rad/s}</span><p>Then</p><span class=\"fl-display\">C=\\frac1{L\\omega_0^2}\\approx\\frac1{(0.0100)(6283.2)^2}\\,\\mathrm F\\approx2.53\\times10^{-6}\\,\\mathrm F</span><p>For a series circuit,</p><span class=\"fl-display\">Q=\\frac{\\omega_0 L}R,\\quad  R=\\frac{\\omega_0L}Q\\approx6.28\\,\\Omega</span><p><b>(c)</b> The amplitude envelope is <i>e<sup>−β t</sup></i>, with</p><span class=\"fl-display\">\\beta=\\frac R{2L}\\approx314.2\\,\\mathrm{s^{-1}}</span><p>Ten natural periods take <i>t=10/f<sub>0</sub>=0.0100 s</i>. Hence</p><span class=\"fl-display\">\\frac A{A_0}=e^{-\\beta t}\\approx e^{-3.142}\\approx0.0432</span><p>Equivalently, the per-cycle factor is <i>e<sup>−π/Q</sup></i>, giving <i>e<sup>−π</sup></i> after ten cycles.</p><p><b>(d)</b> Disagreement can result from non-light damping, multiple modes, amplitude-dependent loss, drive or sensor loading, coarse sweep resolution, incorrect half-power interpretation, source resistance, noise-floor bias, or fitting amplitude instead of power. Measure ringdowns at several initial amplitudes, repeat frequency sweeps at several drive levels and both sweep directions, include source/probe impedance in <i>R</i>, fit phase as well as magnitude, and compare results using measured component values. Linear behavior should show amplitude-independent normalized curves and no new harmonics.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> bandwidth (1), <i>Q=10.0</i> (1), angular bandwidth (1).</li><li><b>(b), 3 points:</b> <i>ω<sub>0</sub></i> (1), <i>C=2.53 μ F</i> (1), <i>R=6.28 Ω</i> (1).</li><li><b>(c), 3 points:</b> <i>β</i> or per-cycle relation (1), ten-period time (1), factor <i>0.0432</i> (1).</li><li><b>(d), 3 points:</b> two plausible disagreement causes (1), amplitude/loading controls (1), phase/spectrum or repeated-fit validation (1).</li></ul><p><b>Acceptable alternatives:</b> An exact damped-frequency correction may be included; it is small at <i>Q=10</i>. <b>Common errors:</b> Using <i>100 Hz</i> as radians per second; using <i>e<sup>−2β t</sup></i> for amplitude; omitting generator and probe loading from the inferred resistance.</p>"
 }
});
