Feynman.add('1-24', 'lessons', [
 {
  "id": "1",
  "title": "The energy of an oscillator",
  "page": 3,
  "groups": [
   {
    "body": "<p>For an ideal mass-spring oscillator,</p><span class=\"fl-display\">m\\ddot x+kx=0</span><p>Multiply by velocity <span class=\"fl-inline\">\\dot x</span>:</p><span class=\"fl-display\">m\\ddot x\\dot x+kx\\dot x=0</span><p>Each term is a total derivative,</p><span class=\"fl-display\">\\frac d{dt}\\left(\\frac12 m\\dot x^2+\\frac12 kx^2\\right)=0</span><p>Therefore</p><span class=\"fl-display\">E=K+U=\\frac12 mv^2+\\frac12 kx^2</span><p>is constant. The equation of motion and energy conservation are two compatible descriptions: the force law tells how the state changes instant by instant, while the energy relation constrains which <i>(x,v)</i> states are accessible.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-24T-04-19.webp\" alt=\"time · energy · potential · kinetic · An ideal oscillator continually trades kinetic and potential energy\"></button><figcaption>Kinetic and spring energy trade twice per cycle while their ideal total remains constant.</figcaption></figure><p>At a turning point <i>x=± A</i>, velocity is zero and</p><span class=\"fl-display\">E=\\frac12 kA^2</span><p>At equilibrium <i>x=0</i>, speed is maximal and</p><span class=\"fl-display\">E=\\frac12 mv_{\\max}^2</span><p>Using <i>ω<sub>0</sub>=√(k/m)</i> gives <i>v<sub>max</sub>=ω<sub>0</sub>A</i>. At intermediate displacement,</p><span class=\"fl-display\">v=\\pm\\omega_0 \\sqrt{A^2-x^2}</span><p>The two signs correspond to passing the same position in opposite directions. Energy alone does not encode direction; initial conditions or phase are also needed.</p>",
    "heading": "Energy conservation"
   },
   {
    "body": "<p>A <i>0.500 kg</i> cart is attached to a <i>200 N m<sup>−1</sup></i> spring and released from <i>A=0.0800 m</i>.</p><span class=\"fl-display\">\\omega_0 =\\sqrt{200/0.500}=20.0\\ \\mathrm{rad\\,s^{-1}}</span><p>The total energy is</p><span class=\"fl-display\">E=\\frac12(200)(0.0800)^2=0.640\\ \\mathrm J</span><p>The maximum speed is</p><span class=\"fl-display\">v_{\\max}=\\omega_0  A=(20.0)(0.0800)=1.60\\ \\mathrm{m\\,s^{-1}}</span><p>At <i>x=0.0500 m</i>,</p><span class=\"fl-display\">v=\\pm20.0\\sqrt{0.0800^2-0.0500^2}=\\pm1.25\\ \\mathrm{m\\,s^{-1}}</span><p>Substitution gives <i>K≈0.390 J</i> and <i>U=0.250 J</i>, summing to <i>0.640 J</i>. The two velocity signs are equally compatible with energy.</p>",
    "heading": "Worked Example 1 - Energy and speed",
    "kind": "example"
   },
   {
    "body": "<p>If <i>x=Acos(ω<sub>0</sub>t-φ)</i>, then</p><span class=\"fl-display\">U=\\frac12 kA^2\\cos ^2(\\omega_0  t-\\phi )</span><span class=\"fl-display\">K=\\frac12 kA^2\\sin ^2(\\omega_0  t-\\phi )</span><p>Each energy repeats after half a motion period because squaring removes the sign. Using double-angle identities,</p><span class=\"fl-display\">U=\\frac E2[1+\\cos (2\\omega_0  t-2\\phi )]</span><span class=\"fl-display\">K=\\frac E2[1-\\cos (2\\omega_0  t-2\\phi )]</span><p>Their time averages over a full cycle are equal:</p><span class=\"fl-display\">\\langle K\\rangle=\\langle U\\rangle=E/2</span><p>This equality holds for an ideal harmonic oscillator. It should not be generalized without checking the potential and motion.</p>",
    "heading": "Energy varies at twice the motion frequency"
   },
   {
    "body": "<p>Release an ideal oscillator from rest at <i>x=A</i>, so <i>x=Acosω<sub>0</sub>t</i>. Equal energies require</p><span class=\"fl-display\">\\cos ^2\\omega_0  t=\\sin ^2\\omega_0  t</span><p>so the first positive solution is <i>ω<sub>0</sub>t=π/4</i>. Thus</p><span class=\"fl-display\">t=\\frac\\pi{4\\omega_0 }=\\frac{T_0}8</span><p>The oscillator has moved to <i>x=A/√(2)</i>, not <i>A/2</i>. For <i>ω<sub>0</sub>=20.0 rad s<sup>−1</sup></i>, this time is <i>0.0393 s</i>. The result is one eighth of a motion period because the energy exchange has double frequency.</p>",
    "heading": "Worked Example 2 - Time to equal energies",
    "kind": "example"
   },
   {
    "body": "<p>Rearranging energy gives</p><span class=\"fl-display\">\\frac{x^2}{A^2}+\\frac{v^2}{(\\omega_0  A)^2}=1</span><p>An ideal oscillator traces an ellipse in the <i>(x,v)</i> plane. Larger ellipses mean larger energy. The traversal direction follows <span class=\"fl-inline\">\\dot x=v</span>: at the positive turning point, acceleration is negative, so the state moves toward negative velocity. With damping, the trajectory spirals inward as energy decreases.</p>",
    "heading": "Phase space and energy contours"
   },
   {
    "body": "<p>For a spring oscillator of amplitude <span class=\"fl-inline\">A</span>, is half the energy potential at <span class=\"fl-inline\">x=A/2</span>? Does the answer change on the return trip?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p>The potential energy is the area under the restoring-force magnitude graph between equilibrium and the chosen positive displacement. At half the amplitude both the base and height of this triangle are halved. The area is one quarter of its maximum. On returning through the same point, velocity reverses sign while both energies stay the same.</p>"
   },
   {
    "body": "<p>Why does energy conservation not determine whether the oscillator is moving left or right at a given <i>x</i>?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer:</b> The energy contains <i>v<sup>2</sup></i>, so it is unchanged when <i>v</i> changes sign. Phase or an additional state observation determines direction.</p>"
   },
   {
    "body": "<p>A complex exponential is an efficient representative of a real sinusoid. If</p><span class=\"fl-display\">\\hat A=A_0e^{i\\delta }</span><p>then the physical quantity is</p><span class=\"fl-display\">A_{\\mathrm{phys}}(t)=\\Re[\\hat Ae^{i\\omega  t}]=A_0\\cos (\\omega  t+\\delta )</span><p>Energy and power depend on squares of real physical quantities. Averaging over one period <i>T=2π/ω</i> gives</p><span class=\"fl-display\">\\langle A_{\\mathrm{phys}}^2\\rangle=\\frac1T\\int_0^T A_0^2\\cos ^2(\\omega  t+\\delta )\\,dt=\\frac12 A_0^2=\\frac12|\\hat A|^2</span><p>Thus the correct mean-square rule is</p><span class=\"fl-display\">\\langle A_{\\mathrm{phys}}^2\\rangle=\\frac12|\\hat A|^2</span><p>Do not square the complex representative and then take its real part. Those operations do not commute:</p><span class=\"fl-display\">\\Re[(\\hat Ae^{i\\omega  t})^2]=A_0^2\\cos (2\\omega  t+2\\delta )</span><p>whereas</p><span class=\"fl-display\">\\{\\Re[\\hat Ae^{i\\omega  t}]\\}^2=\\frac{A_0^2}2[1+\\cos (2\\omega  t+2\\delta )]</span><p>The first expression has zero cycle average and can be negative; the second is the physical nonnegative square with average <i>A<sub>0</sub><sup>2</sup>/2</i>. Complex notation remains useful, but the map back to the real observable must be applied correctly.</p>",
    "heading": "Complex representatives and physical mean squares"
   },
   {
    "body": "<p>Consider the steady response of a viscously damped driven oscillator:</p><span class=\"fl-display\">m\\ddot x+c\\dot x+m\\omega_0 ^2x=F(t)</span><p>It is convenient to write</p><span class=\"fl-display\">\\gamma =\\frac cm</span><p>so <i>γ</i> is the damping rate that multiplies velocity after division by <i>m</i>. Multiply the equation by <span class=\"fl-inline\">v=\\dot x</span>:</p><span class=\"fl-display\">Fv=m\\ddot x\\dot x+m\\omega_0 ^2x\\dot x+c\\dot x^2</span><p>The first two terms form the derivative of stored mechanical energy:</p><span class=\"fl-display\">P_{\\mathrm{in}}=Fv=\\frac d{dt}\\left(\\frac12 m\\dot x^2+\\frac12 m\\omega_0 ^2x^2\\right)+c\\dot x^2</span><p>In a periodic steady state, stored energy returns to the same value after every cycle, so its average derivative is zero. Consequently, mean input power equals mean viscous loss:</p><span class=\"fl-display\">\\langle P_{\\mathrm{in}}\\rangle=c\\langle\\dot x^2\\rangle</span><p>Let the physical steady displacement be</p><span class=\"fl-display\">x(t)=x_0\\cos (\\omega  t+\\delta )</span><p>The peak velocity is <i>ω x<sub>0</sub></i>. Applying the mean-square rule gives</p><span class=\"fl-display\">\\langle\\dot x^2\\rangle=\\frac12\\omega ^2x_0^2</span><p>and therefore</p><span class=\"fl-display\">\\langle P\\rangle=\\frac12 c\\omega ^2x_0^2</span><p>This is simultaneously the average power delivered by the source and the average power converted to heat by the damper in steady state. Instantaneously, some source power can increase or decrease stored energy; only the cycle average equates input and loss.</p><p>The electrical analogue replaces <i>m</i> by <i>L</i>, <i>c</i> by <i>R</i>, <i>x</i> by charge <i>q</i>, and <span class=\"fl-inline\">\\dot x</span> by current <i>I</i>. If <i>I<sub>0</sub></i> is peak current,</p><span class=\"fl-display\">\\langle P_R\\rangle=R\\langle I^2\\rangle=\\frac12 RI_0^2</span><p>The factor <i>1/2</i> appears because <i>I<sub>0</sub></i> is a peak amplitude. With rms current <i>I<sub>rms</sub>=I<sub>0</sub>/√(2)</i>, the same result is <i>R I<sub>rms</sub><sup>2</sup></i>.</p>",
    "heading": "Driven-oscillator power balance"
   },
   {
    "body": "<p>The cycle-averaged stored energy is</p><span class=\"fl-display\">\\langle E\\rangle=\\frac12 m\\langle\\dot x^2\\rangle+\\frac12 m\\omega_0 ^2\\langle x^2\\rangle=\\frac14m\\omega ^2x_0^2+\\frac14m\\omega_0 ^2x_0^2</span><p>Hence</p><span class=\"fl-display\">\\langle E\\rangle=\\frac14m(\\omega ^2+\\omega_0 ^2)x_0^2</span><p>For a driven response away from resonance, the average kinetic and spring energies are not equal: their ratio is <i>ω<sup>2</sup>/ω<sub>0</sub><sup>2</sup></i>. They become equal when <i>ω=ω<sub>0</sub></i>. This is why the free ideal result <span class=\"fl-inline\">\\langle K\\rangle=\\langle U\\rangle</span> cannot simply be reused at an arbitrary drive frequency.</p><p>Let <i>W<sub>cycle</sub></i> be the work supplied and dissipated during one steady cycle:</p><span class=\"fl-display\">W_{\\mathrm{cycle}}=\\langle P\\rangle\\frac{2\\pi}{\\omega }</span><p>The energy-based quality factor is defined by</p><span class=\"fl-display\">Q=2\\pi\\frac{\\langle E\\rangle}{W_{\\mathrm{cycle}}}</span><p>Equivalently,</p><span class=\"fl-display\">Q=\\frac{\\omega \\langle E\\rangle}{\\langle P\\rangle}</span><p>Substituting the preceding expressions and using <i>c=mγ</i> gives the drive-frequency-dependent result</p><span class=\"fl-display\">Q(\\omega )=\\frac{\\omega ^2+\\omega_0 ^2}{2\\gamma \\omega }</span><p>At resonance,</p><span class=\"fl-display\">Q(\\omega_0 )=\\frac{\\omega_0 }{\\gamma }=\\frac{m\\omega_0 }c</span><p>For a series electrical resonator, the corresponding resonant value is</p><span class=\"fl-display\">Q=\\frac{\\omega_0  L}R</span><p>Energy, bandwidth, and ringdown definitions agree closely for a lightly damped single mode when their frequency and amplitude conventions match. Away from that regime, state which definition and operating frequency are being used.</p>",
    "heading": "Average stored energy and the energy definition of Q"
   },
   {
    "body": "<p>A driven oscillator has <i>m=0.250 kg</i>, <i>ω<sub>0</sub>=30.0 rad s<sup>−1</sup></i>, <i>c=0.150 N s m<sup>−1</sup></i>, drive frequency <i>ω=28.0 rad s<sup>−1</sup></i>, and peak displacement <i>x<sub>0</sub>=0.0200 m</i>. Its mean stored energy is</p><span class=\"fl-display\">\\langle E\\rangle=\\frac14(0.250)(28.0^2+30.0^2)(0.0200)^2=0.0421\\ \\mathrm J</span><p>Mean dissipated and input power is</p><span class=\"fl-display\">\\langle P\\rangle=\\frac12(0.150)(28.0)^2(0.0200)^2=0.0235\\ \\mathrm W</span><p>Here</p><span class=\"fl-display\">\\gamma =\\frac{0.150}{0.250}=0.600\\ \\mathrm s^{-1}</span><p>so</p><span class=\"fl-display\">Q(28.0)=\\frac{28.0^2+30.0^2}{2(0.600)(28.0)}=50.1</span><p>The work per cycle is</p><span class=\"fl-display\">W_{\\mathrm{cycle}}\\approx0.02352\\frac{2\\pi}{28.0}=5.28\\times10^{-3}\\ \\mathrm J</span><p>Checking the definition gives</p><span class=\"fl-display\">2\\pi\\frac{0.0421}{5.28\\times10^{-3}}\\approx 50.1</span><p>The resonant value is <i>ω<sub>0</sub>/γ=50.0</i>, close because the drive is near resonance.</p>",
    "heading": "Worked Example 3A - Mean driven energy, power, and Q",
    "kind": "example"
   },
   {
    "body": "<p>A resistor in a steady series oscillator has <i>R=8.00 Ω</i> and peak current <i>I<sub>0</sub>=0.300 A</i>. The rms current is</p><span class=\"fl-display\">I_{\\mathrm{rms}}=\\frac{0.300}{\\sqrt2}=0.212\\ \\mathrm A</span><p>Its average heating is</p><span class=\"fl-display\">\\langle P_R\\rangle=\\frac12(8.00)(0.300)^2=0.360\\ \\mathrm W</span><p>which agrees with <i>R I<sub>rms</sub><sup>2</sup></i>. At <i>f=1.00 kHz</i>, one cycle lasts <i>1.00 ms</i>, so the energy dissipated per cycle is</p><span class=\"fl-display\">W_{\\mathrm{cycle}}=(0.360)(1.00\\times10^{-3})=3.60\\times10^{-4}\\ \\mathrm J</span><p>If the resonator stores a mean <i>1.43 mJ</i>, then</p><span class=\"fl-display\">Q=2\\pi\\frac{1.43\\times10^{-3}}{3.60\\times10^{-4}}=25.0</span><p>The checks distinguish peak from rms current and power from energy per cycle.</p>",
    "heading": "Worked Example 3B - Peak current, rms current, and heating",
    "kind": "example"
   },
   {
    "body": "<p>Why is</p><span class=\"fl-display\">\\Re[(\\hat Ae^{i\\omega  t})^2]</span><p>not the physical square used in an energy calculation?</p>",
    "heading": "Concept Check 2A",
    "kind": "check",
    "answer": "<p>Put <span class=\"fl-inline\">z=\\hat A e^{i\\omega t}</span>. If <span class=\"fl-inline\">z=i|\\hat A|</span>, the measured signal is zero, but <span class=\"fl-inline\">\\operatorname{Re}(z^2)=-|\\hat A|^2</span>. To square the measured quantity, use both the phasor and its conjugate,</p><span class=\"fl-display\">(\\operatorname{Re}z)^2=\\frac{(z+z^*)^2}{4}=\\frac{|z|^2}{2}+\\frac{\\operatorname{Re}(z^2)}{2}.</span><p>For nonzero <span class=\"fl-inline\">\\omega</span> the second term oscillates at <span class=\"fl-inline\">2\\omega</span> and averages to zero over a cycle. The mean physical square is therefore <span class=\"fl-inline\">|\\hat A|^2/2</span>.</p>"
   },
   {
    "body": "<p>Initial conditions specify how energy was placed into the oscillator. Compressing a spring slowly stores work <i>kA<sup>2</sup>/2</i>. Releasing it suddenly changes the constraint force, not the position or velocity instantaneously. Position remains continuous; velocity remains continuous unless a finite impulse is applied. Acceleration can jump because force can change abruptly.</p><p>This hierarchy is crucial for electrical switching. Capacitor voltage cannot jump without impulsive current, and inductor current cannot jump without impulsive voltage. Charge-like and momentum-like state variables carry continuity across an ideal ordinary switch.</p>",
    "heading": "Work and energy after a sudden release"
   },
   {
    "body": "<p>An oscillator is initially at equilibrium and at rest. A short impulse <i>J=0.300 N s</i> acts on a <i>0.600 kg</i> mass. The impulse changes momentum by <i>J</i>, so</p><span class=\"fl-display\">v(0^+)=J/m=0.500\\ \\mathrm{m\\,s^{-1}}</span><p>Position remains <i>x(0<sup>+</sup>)=0</i>. The injected energy is</p><span class=\"fl-display\">E=\\frac12 mv^2=\\frac12(0.600)(0.500)^2=0.0750\\ \\mathrm J</span><p>For <i>k=24.0 N m<sup>−1</sup></i>, the resulting amplitude is</p><span class=\"fl-display\">A=\\sqrt{2E/k}=0.0791\\ \\mathrm m</span><p>Momentum continuity was deliberately broken by the impulse, while position stayed continuous. A finite-duration force would require integrating the full motion during application.</p>",
    "heading": "Worked Example 3 - Impulse changes energy",
    "kind": "example"
   }
  ]
 },
 {
  "id": "2",
  "title": "Damped oscillations",
  "page": 14,
  "groups": [
   {
    "body": "<p>For free viscous damping,</p><span class=\"fl-display\">m\\ddot x+c\\dot x+kx=0</span><p>Multiplying by <span class=\"fl-inline\">\\dot x</span> gives</p><span class=\"fl-display\">\\frac{dE}{dt}=-c\\dot x^2\\le0</span><p>Energy never increases under positive viscous damping. The instantaneous loss rate is zero at turning points because velocity is zero and greatest in magnitude near equilibrium. A smooth exponential energy envelope is a cycle-averaged description for weak damping; the exact instantaneous energy has small within-cycle modulation.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-24T-15-15.webp\" alt=\"time · displacement · Damping creates an exponential amplitude envelope\"></button><figcaption>An underdamped displacement oscillates inside exponential envelopes while energy shrinks faster.</figcaption></figure><p>Define</p><span class=\"fl-display\">\\omega _0=\\sqrt{\\frac km},\\quad \\beta =\\frac c{2m}</span><p>Trying <i>x=e<sup>rt</sup></i> gives the characteristic equation</p><span class=\"fl-display\">r^2+2\\beta  r+\\omega_0 ^2=0</span><p>with roots</p><span class=\"fl-display\">r=-\\beta \\pm\\sqrt{\\beta ^2-\\omega_0 ^2}</span><p>The sign of <i>β<sup>2</sup>-ω<sub>0</sub><sup>2</sup></i> defines three regimes.</p>",
    "heading": "Energy loss law"
   },
   {
    "body": "<p>If <i>β&lt;ω<sub>0</sub></i>, define</p><span class=\"fl-display\">\\omega _d=\\sqrt{\\omega_0 ^2-\\beta ^2}</span><p>Then</p><span class=\"fl-display\">x(t)=e^{-\\beta  t}[C\\cos \\omega _dt+D\\sin \\omega _dt]</span><p>The oscillation frequency is lower than the undamped natural frequency. The envelope amplitude decays with time constant <i>1/β=2m/c</i>. The approximate energy envelope decays as <i>e<sup>−2β t</sup></i>.</p>",
    "heading": "Underdamping"
   },
   {
    "body": "<p>Let <i>m=1.00 kg</i>, <i>k=100 N m<sup>−1</sup></i>, <i>c=4.00 N s m<sup>−1</sup></i>, <i>x(0)=0.100 m</i>, and <i>v(0)=0</i>.</p><span class=\"fl-display\">\\omega_0 =10.0\\ \\mathrm{rad\\,s^{-1}},\\quad \\beta =2.00\\ \\mathrm s^{-1}</span><span class=\"fl-display\">\\omega _d=\\sqrt{100-4}=9.798\\ \\mathrm{rad\\,s^{-1}}</span><p>From <i>x(0)=C</i>, <i>C=0.100 m</i>. Differentiating and setting <i>t=0</i> gives</p><span class=\"fl-display\">v(0)=-\\beta  C+\\omega _dD=0</span><p>so</p><span class=\"fl-display\">D=\\frac{\\beta  C}{\\omega _d}=0.0204\\ \\mathrm m</span><p>Thus</p><span class=\"fl-display\">x=e^{-2.00t}[0.100\\cos (9.798t)+0.0204\\sin (9.798t)]\\ \\mathrm m</span><p>The sine term is required even though release is from rest because the decaying envelope itself contributes negative initial velocity unless compensated.</p>",
    "heading": "Worked Example 4 - Apply underdamped initial conditions",
    "kind": "example"
   },
   {
    "body": "<p>If <i>β=ω<sub>0</sub></i>, the root is repeated:</p><span class=\"fl-display\">x(t)=(C+Dt)e^{-\\omega_0  t}</span><p>Critical damping is the boundary between oscillatory and nonoscillatory decay. It is often described as the fastest return without overshoot for particular initial conditions and step-response definitions. That phrase should not be treated as universal for every cost function or nonlinear constraint.</p><p>The critical damping coefficient is</p><span class=\"fl-display\">c_{\\mathrm{crit}}=2m\\omega_0 =2\\sqrt{mk}</span>",
    "heading": "Critical damping"
   },
   {
    "body": "<p>If <i>β&gt;ω<sub>0</sub></i>, both characteristic roots are real and negative:</p><span class=\"fl-display\">r_{1,2}=-\\beta \\pm\\sqrt{\\beta ^2-\\omega_0 ^2}</span><p>The motion is a sum of two decaying exponentials. One may decay quickly and the other slowly. Increasing damping far beyond critical can make the slow root even closer to zero, producing a sluggish return rather than a faster one.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-24T-17-16.webp\" alt=\"underdamped critical overdamped · Damping strength determines whether equilibrium is crossed\"></button><figcaption>Under-, critical-, and overdamped responses differ by complex, repeated, and real roots.</figcaption></figure>",
    "heading": "Overdamping"
   },
   {
    "body": "<p>For <i>m=0.250 kg</i> and <i>k=100 N m<sup>−1</sup></i>,</p><span class=\"fl-display\">\\omega_0 =\\sqrt{100/0.250}=20.0\\ \\mathrm{rad\\,s^{-1}}</span><span class=\"fl-display\">c_{\\mathrm{crit}}=2(0.250)(20.0)=10.0\\ \\mathrm{N\\,s\\,m^{-1}}</span><p>Thus <i>c=4.0</i> is underdamped, <i>c=10.0</i> critical, and <i>c=20.0</i> overdamped. At <i>c=20.0</i>, <i>β=40.0 s<sup>−1</sup></i> and</p><span class=\"fl-display\">r_{1,2}=(-40.0\\pm\\sqrt{1600-400})\\ \\mathrm s^{-1}=(-40.0\\pm34.6)\\ \\mathrm s^{-1}</span><p>The slow root is <i>-5.36 s<sup>−1</sup></i>, giving a <i>0.187 s</i> time scale. The example shows why \"more damping means faster\" fails beyond critical.</p>",
    "heading": "Worked Example 5 - Compare damping regimes",
    "kind": "example"
   },
   {
    "body": "<p>For an underdamped oscillation, successive same-sign peaks separated by <i>T<sub>d</sub>=2π/ω<sub>d</sub></i> obey</p><span class=\"fl-display\">\\frac{x_n}{x_{n+1}}=e^{\\beta  T_d}</span><p>The logarithmic decrement is</p><span class=\"fl-display\">\\Lambda=\\ln\\frac{|x_n|}{|x_{n+1}|}=\\beta  T_d</span><p>Using peaks <i>N</i> cycles apart reduces sensitivity to readout noise:</p><span class=\"fl-display\">\\Lambda=\\frac1N\\ln\\frac{|x_n|}{|x_{n+N}|}</span><p>For weak damping,</p><span class=\"fl-display\">Q\\approx \\frac{\\omega_0 }{2\\beta }\\approx \\frac\\pi\\Lambda</span>",
    "heading": "Logarithmic decrement"
   },
   {
    "body": "<p>Positive displacement peaks are <i>8.00 mm</i> and, five cycles later, <i>4.00 mm</i>. The damped period is <i>0.200 s</i>. Then</p><span class=\"fl-display\">\\Lambda=\\frac15\\ln(8.00/4.00)=0.1386</span><p>per cycle. Since <i>T<sub>d</sub>=0.200 s</i>,</p><span class=\"fl-display\">\\beta =\\Lambda/T_d=0.693\\ \\mathrm s^{-1}</span><p>The damped frequency is <i>ω<sub>d</sub>=2π/0.200=31.42 rad s<sup>−1</sup></i>, so</p><span class=\"fl-display\">\\omega_0 =\\sqrt{\\omega _d^2+\\beta ^2}=31.42\\ \\mathrm{rad\\,s^{-1}}</span><p>The weak-damping quality factor is <i>Q≈ω<sub>0</sub>/(2β)=22.7</i>, also close to <i>π/Λ=22.7</i>. The five-cycle ratio makes the decay measurable without relying on adjacent noisy peaks.</p>",
    "heading": "Worked Example 6 - Infer damping from peaks",
    "kind": "example"
   },
   {
    "body": "<p>Does the displacement equal the upper exponential envelope at every time?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. The envelope bounds the oscillatory factor. Equality occurs only at phase-dependent peaks, and even those peaks may not fall exactly where a simplified cosine alone would place them when both sine and cosine coefficients are present.</p>"
   },
   {
    "body": "<p>Can an overdamped system cross equilibrium?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Depending on initial conditions, a sum of two real decays can cross once, but it does not repeatedly oscillate. \"Overdamped\" means no complex-root ringing, not an absolute prohibition on a single crossing.</p>"
   },
   {
    "body": "<p>For weak damping,</p><span class=\"fl-display\">Q\\approx \\frac{\\omega_0 }{2\\beta }=\\frac{m\\omega_0 }c</span><p>The amplitude decay time is</p><span class=\"fl-display\">\\tau _A=\\frac1{\\beta }\\approx \\frac{2Q}{\\omega_0 }</span><p>and the energy decay time is half as large. A high-<i>Q</i> oscillator rings longer. This time-domain statement matches the narrow frequency-domain resonance of Chapter 23. The relation is a bridge between transient and steady-state measurements.</p>",
    "heading": "Ringdown and Q"
   },
   {
    "body": "<p>A mode has <i>f<sub>0</sub>=2.00 kHz</i> and <i>Q=100</i>. With <i>ω<sub>0</sub>=2π f<sub>0</sub></i>,</p><span class=\"fl-display\">\\tau _A\\approx \\frac{2Q}{\\omega_0 }=\\frac{100}{\\pi(2000)}=0.0159\\ \\mathrm s</span><p>After five amplitude time constants, the envelope is <i>e<sup>−5</sup>=0.00674</i> of its initial value, requiring <i>79.6 ms</i>. A frequency sweep waiting only <i>5 ms</i> would retain substantial memory. If the detector noise floor is <i>1%</i>, about <i>4.6</i> time constants are needed for the transient envelope to fall below it.</p>",
    "heading": "Worked Example 7 - Predict settling from Q",
    "kind": "example"
   },
   {
    "body": "<p>An exponential envelope is evidence for a linear damping rate, but it is not proof of a unique microscopic mechanism. Coulomb friction can produce nearly linear amplitude decrease per cycle until sticking. Quadratic drag can give amplitude-dependent decay. Internal material loss may be described more naturally by a complex stiffness. Multiple modes can create beating that masquerades as nonexponential damping.</p><p>Plotting <i>ln</i> of peak amplitude versus time tests a single exponential: it should be a straight line. Curvature may indicate noise floor, changing damping, multiple modes, or an offset. Fit uncertainty must include peak-picking, timebase calibration, baseline, and the chosen fit interval.</p>",
    "heading": "Nonviscous and nonlinear decay"
   },
   {
    "heading": "Self-check - A single crossing at critical damping",
    "kind": "check",
    "body": "<p>A critically damped oscillator has <span class=\"fl-inline\">\\omega_0=5.0\\ \\mathrm{s^{-1}}</span> and <span class=\"fl-inline\">x(0)=0.10\\ \\mathrm m</span>. Compare release from rest with a launch toward equilibrium at <span class=\"fl-inline\">v(0)=-1.0\\ \\mathrm{m/s}</span>. Does either trajectory cross zero? Could it cross more than once?</p>",
    "answer": "<p>Differentiate <span class=\"fl-inline\">x=(C+Dt)e^{-\\omega_0t}</span> at <span class=\"fl-inline\">t=0</span>. Then <span class=\"fl-inline\">C=x(0)</span> and <span class=\"fl-inline\">D=v(0)+\\omega_0 C</span>. From rest, <span class=\"fl-inline\">D=+0.50\\ \\mathrm{m/s}</span> and the bracket stays positive. For the launch, <span class=\"fl-inline\">D=-0.50\\ \\mathrm{m/s}</span>, so</p><span class=\"fl-display\">t_{\\rm cross}=-C/D=0.20\\ \\mathrm s.</span><p>The exponential stays positive. A nonzero linear factor has at most one zero, so the second trajectory crosses once and then approaches equilibrium from below without ringing.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Electrical transients",
  "page": 20,
  "groups": [
   {
    "body": "<p>For a capacitor,</p><span class=\"fl-display\">i_C=C\\frac{dv_C}{dt}</span><p>A finite current cannot change capacitor voltage instantaneously. For an inductor,</p><span class=\"fl-display\">v_L=L\\frac{di_L}{dt}</span><p>A finite voltage cannot change inductor current instantaneously. These continuity rules set initial conditions immediately after switching:</p><span class=\"fl-display\">v_C(0^+)=v_C(0^-),\\quad  i_L(0^+)=i_L(0^-)</span><p>unless the idealized switch applies an impulse. Resistor voltage and current can jump because a resistor stores no state energy.</p>",
    "heading": "State variables and switching continuity"
   },
   {
    "body": "<p>For a source-free series RLC loop,</p><span class=\"fl-display\">L\\ddot q+R\\dot q+\\frac qC=0</span><p>The mechanical correspondence is</p><span class=\"fl-display\">L\\leftrightarrow m,\\quad  R\\leftrightarrow c,\\quad \\frac1C\\leftrightarrow k,\\quad  q\\leftrightarrow x,\\quad  i=\\dot q\\leftrightarrow v</span><p>Define</p><span class=\"fl-display\">\\alpha =\\frac R{2L},\\quad \\omega_0 =\\frac1{\\sqrt{LC}}</span><p>Then the roots are</p><span class=\"fl-display\">s=-\\alpha \\pm\\sqrt{\\alpha ^2-\\omega_0 ^2}</span><p>For <i>α&lt;ω<sub>0</sub></i>, the ring frequency is</p><span class=\"fl-display\">\\omega _d=\\sqrt{\\omega_0 ^2-\\alpha ^2}</span><p>and charge or capacitor voltage is an exponentially damped sinusoid. The critical resistance is</p><span class=\"fl-display\">R_{\\mathrm{crit}}=2\\sqrt{\\frac LC}</span><p>The series quality factor is</p><span class=\"fl-display\">Q=\\frac{\\omega_0  L}R=\\frac1R\\sqrt{\\frac LC}=\\frac{\\omega_0 }{2\\alpha }</span><p>Increasing <i>R</i> lowers <i>Q</i>, accelerates the underdamped envelope, reduces <i>ω<sub>d</sub></i>, and eventually removes ringing at critical damping. Beyond critical, additional resistance can slow the dominant return.</p>",
    "heading": "Series RLC ringdown"
   },
   {
    "body": "<p>A series circuit has <i>L=20.0 mH</i>, <i>C=2.00 μF</i>, and <i>R=40.0 Ω</i>.</p><span class=\"fl-display\">\\omega_0 =\\frac1{\\sqrt{(0.0200)(2.00\\times10^{-6})}}=5000\\ \\mathrm{rad\\,s^{-1}}</span><span class=\"fl-display\">\\alpha =\\frac{40.0}{2(0.0200)}=1000\\ \\mathrm s^{-1}</span><p>Thus the circuit is underdamped and</p><span class=\"fl-display\">\\omega _d=\\sqrt{5000^2-1000^2}=4899\\ \\mathrm{rad\\,s^{-1}}</span><p>Its ring period is <i>2π/ω<sub>d</sub>=1.283 ms</i>, envelope time is <i>1.00 ms</i>, and</p><span class=\"fl-display\">Q=\\frac{(5000)(0.0200)}{40.0}=2.50</span><p>The low <i>Q</i> means only a few visibly strong cycles. Direct substitution confirms <i>Q=ω<sub>0</sub>/(2α)=2.50</i>.</p>",
    "heading": "Worked Example 8 - RLC ringdown parameters",
    "kind": "example"
   },
   {
    "body": "<p>Apply a constant voltage <i>V<sub>0</sub></i> at <i>t=0</i> to an initially uncharged series RLC circuit. The charge equation is</p><span class=\"fl-display\">L\\ddot q+R\\dot q+\\frac qC=V_0</span><p>The final values are <i>q(∞)=CV<sub>0</sub></i> and <i>i(∞)=0</i>. For capacitor voltage <i>v<sub>C</sub>=q/C</i>, define the deviation <i>y=v<sub>C</sub>-V<sub>0</sub></i>. It obeys the homogeneous equation</p><span class=\"fl-display\">\\ddot y+\\frac RL\\dot y+\\frac1{LC}y=0</span><p>For the underdamped case with <i>v<sub>C</sub>(0)=0</i> and <i>i(0)=0</i>,</p><span class=\"fl-display\">v_C(t)=V_0\\left[1-e^{-\\alpha  t}\\left(\\cos \\omega _dt+\\frac{\\alpha }{\\omega _d}\\sin \\omega _dt\\right)\\right]</span><p>The capacitor voltage can overshoot the source because stored inductor energy continues to charge it after first reaching <i>V<sub>0</sub></i>. The first overshoot fraction relative to the step is</p><span class=\"fl-display\">M_p=e^{-\\pi\\alpha /\\omega _d}</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-24T-23-17.webp\" alt=\"RC RL RLC · Component order determines monotone or oscillatory transient response\"></button><figcaption>Changing series resistance transforms an RLC step from ringing to critical and slow overdamped return.</figcaption></figure>",
    "heading": "RLC step response"
   },
   {
    "body": "<p>Apply a <span class=\"fl-inline\">5.00\\ \\mathrm V</span> step to a series circuit initially at rest with <span class=\"fl-inline\">L=20.0\\ \\mathrm{mH}</span>, <span class=\"fl-inline\">C=2.00\\ \\mu\\mathrm F</span> and <span class=\"fl-inline\">R=40.0\\ \\Omega</span>. The decay rate is <span class=\"fl-inline\">\\alpha=1000\\ \\mathrm{s^{-1}}</span> and <span class=\"fl-inline\">\\omega_d=\\sqrt{1/(LC)-\\alpha^2}=\\sqrt{24}\\,\\alpha</span>. At the first peak, <span class=\"fl-inline\">\\omega_dt=\\pi</span> and the fractional overshoot is</p><span class=\"fl-display\">M_p=e^{-\\pi/\\sqrt{24}}\\approx0.52662</span><p>Use the fraction before rounding it to three significant figures. The predicted first peak is</p><span class=\"fl-display\">v_{C,\\mathrm{peak}}=5.00(1+M_p)\\,\\mathrm V\\approx7.63\\ \\mathrm V</span><p>If <i>R</i> is increased to the critical value,</p><span class=\"fl-display\">R_{\\mathrm{crit}}=2\\sqrt{0.0200/(2.00\\times10^{-6})}=200\\ \\Omega</span><p>the overshoot disappears. Increasing to <i>400 Ω</i> gives an overdamped response with a slow dominant root; it does not produce an even faster monotonic settling.</p>",
    "heading": "Worked Example 9 - Step overshoot and changed R",
    "kind": "example"
   },
   {
    "body": "<p>An oscilloscope channel displays voltage versus time. To infer current, measure resistor voltage and use <i>i=v<sub>R</sub>/R</i>, accounting for probe and resistor tolerances. Capacitor voltage emphasizes charge-like motion. Inductor voltage emphasizes current derivative and may contain sharp switching features. These traces are not interchangeable.</p><p>A stable trigger aligns repeated transients to the switching event. Single-shot acquisition is preferable when repetitions vary. Sample rate must exceed the highest relevant frequency by a comfortable margin, and analog bandwidth must preserve rise time and ringing. A bandwidth-limited scope can make a fast underdamped response look slower or less oscillatory.</p><p>Probe input resistance and capacitance load the circuit. A <i>10×</i> probe usually reduces capacitance compared with a <i>1×</i> probe but also changes scale and noise. Ground clips on ordinary bench scopes may be earth referenced; attaching them to a non-ground node can short the circuit or create a hazard. Use a proper differential probe or isolated method where required.</p>",
    "heading": "What an oscilloscope actually displays"
   },
   {
    "body": "<p>A circuit rings at <span class=\"fl-inline\">4.90\\,\\mathrm{kHz}</span> after a switching edge lasting <span class=\"fl-inline\">5\\,\\mu\\mathrm s</span>. Can a <span class=\"fl-inline\">20\\,\\mathrm{kHz}</span> oscilloscope sampling at <span class=\"fl-inline\">100\\,\\mathrm{kS/s}</span> show both?</p><p><b>Solution.</b> One ring cycle takes about <span class=\"fl-inline\">204\\,\\mu\\mathrm s</span>. At the stated sample rate there are <span class=\"fl-inline\">100/4.90\\approx20.4</span> samples per cycle. But the sample interval of <span class=\"fl-inline\">10\\,\\mu\\mathrm s</span> is twice the edge duration.</p><p>The analog bandwidth <span class=\"fl-inline\">B</span> imposes a second limit. For a single-pole response the approximate <span class=\"fl-inline\">10</span>–<span class=\"fl-inline\">90\\%</span> rise time is</p><span class=\"fl-display\">t_r=\\frac{\\ln 9}{2\\pi B}\\approx\\frac{0.35}{B}.</span><p>At <span class=\"fl-inline\">20\\,\\mathrm{kHz}</span> this is <span class=\"fl-inline\">17.5\\,\\mu\\mathrm s</span>. The ring can be seen, while the displayed edge is broadened even if the sample rate is increased.</p><p>At <span class=\"fl-inline\">1\\,\\mathrm{MHz}</span> the analog rise time falls to about <span class=\"fl-inline\">0.35\\,\\mu\\mathrm s</span>. Sampling at <span class=\"fl-inline\">5\\,\\mathrm{MS/s}</span> then gives about <span class=\"fl-inline\">25</span> sample intervals during the original edge.</p>",
    "heading": "Worked Example 10 - Scope bandwidth check",
    "kind": "example"
   },
   {
    "body": "<p>Place known resistors in series and record capacitor-voltage step responses. For each <i>R</i>, fit the envelope or characteristic roots. Under underdamping,</p><span class=\"fl-display\">\\alpha =\\frac{R_{\\mathrm{total}}}{2L}</span><p>where <i>R<sub>total</sub></i> includes the added resistor, source resistance, inductor winding resistance, switch resistance, and other effective losses. Plot fitted <i>α</i> versus added <i>R</i>. The slope should be <i>1/(2L)</i>, while a nonzero intercept estimates unlisted resistance.</p><p>As <i>R</i> rises:</p><ul><li>the exponential envelope decays faster while the circuit remains underdamped;</li><li>the damped frequency falls from <i>ω<sub>0</sub></i>;</li><li>step overshoot decreases;</li><li><i>Q</i> decreases;</li><li>critical damping occurs at <i>R<sub>crit</sub></i>;</li><li>beyond critical, the slow root can lengthen settling.</li></ul><p>This sequence is the central experimental narrative of electrical transients.</p>",
    "heading": "Changing Q in the laboratory"
   },
   {
    "body": "<p>With <i>L=10.0 mH</i>, fits give <i>α=750 s<sup>−1</sup></i> when an added <i>10.0 Ω</i> resistor is used. The total resistance inferred from</p><span class=\"fl-display\">R_{\\mathrm{total}}=2L\\alpha =2(0.0100)(750)=15.0\\ \\Omega</span><p>Thus source, winding, switch, and wiring contribute <i>5.0 Ω</i> beyond the labeled resistor. Repeating for several added resistances tests the linear relation. A changing intercept with current amplitude could indicate temperature-dependent winding resistance or nonlinear switch behavior.</p>",
    "heading": "Worked Example 11 - Infer hidden series resistance",
    "kind": "example"
   },
   {
    "body": "<p>For a resistor charging a capacitor from a step <i>V<sub>0</sub></i>,</p><span class=\"fl-display\">RC\\frac{dv_C}{dt}+v_C=V_0</span><p>With <i>v<sub>C</sub>(0)=0</i>,</p><span class=\"fl-display\">v_C(t)=V_0(1-e^{-t/(RC)})</span><p>For discharge from <i>V<sub>i</sub></i>,</p><span class=\"fl-display\">v_C(t)=V_ie^{-t/(RC)}</span><p>The time constant is <i>τ<sub>RC</sub>=RC</i>. After one time constant, charging reaches <i>1-e<sup>−1</sup>=63.2%</i> of its final change; discharge retains <i>36.8%</i>. RC motion has one real root and no exchange with an inductor, so it does not ring.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-24T-26-19.webp\" alt=\"time · capacitor voltage · charging · discharging · An RC time constant sets exponential voltage change\"></button><figcaption>Capacitor voltage charges toward its final value and discharges exponentially with time constant RC.</figcaption></figure>",
    "heading": "RC transients as a first-order extension"
   },
   {
    "body": "<p>Let <i>R=100 kΩ</i> and <i>C=10.0 nF</i>. Ideally,</p><span class=\"fl-display\">\\tau =RC=1.00\\ \\mathrm{ms}</span><p>A scope input capacitance of <i>20 pF</i> in parallel changes the total capacitance by only <i>0.20%</i>. But a <i>1×</i> probe with <i>100 pF</i> changes it by <i>1.0%</i>. The scope's <i>1 MΩ</i> input resistance also lies in parallel with the discharge resistor, giving <i>R<sub>eff</sub>=90.9 kΩ</i> and a much larger <i>-9.1%</i> shift if connected directly. Probe resistance, not capacitance, dominates this example.</p>",
    "heading": "Worked Example 12 - RC measurement and probe loading",
    "kind": "example"
   },
   {
    "body": "<p>For a series resistor and inductor driven by a voltage step,</p><span class=\"fl-display\">L\\frac{di}{dt}+Ri=V_0</span><p>With <i>i(0)=0</i>,</p><span class=\"fl-display\">i(t)=\\frac{V_0}R(1-e^{-tR/L})</span><p>and the time constant is</p><span class=\"fl-display\">\\tau _{RL}=\\frac LR</span><p>After source removal through a safe discharge path, current decays exponentially. Inductor current continuity can produce a large voltage if a switch tries to interrupt it abruptly, so a flyback diode or snubber is commonly used when appropriate. The protection element changes the transient and must be included in the model.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-24T-27-16.webp\" alt=\"time · current · steady current Inductance prevents current from changing instantaneously\"></button><figcaption>Inductor current rises and falls exponentially; continuity can create a large switch voltage.</figcaption></figure>",
    "heading": "RL transients as a first-order extension"
   },
   {
    "body": "<p>For <i>L=50.0 mH</i>, <i>R=25.0 Ω</i>, and a <i>10.0 V</i> step,</p><span class=\"fl-display\">\\tau =L/R=2.00\\ \\mathrm{ms},\\quad  I_\\infty=V_0/R=0.400\\ \\mathrm A</span><p>At <i>t=τ</i>, current is <i>0.400(1-e<sup>−1</sup>)=0.253 A</i>. If the source is opened with no intended current path, the inductor attempts to maintain this current by generating whatever voltage the parasitic capacitance, arc, or insulation permits. An ideal infinite voltage is a sign that the ideal switch model has omitted necessary physics, not a literal prediction.</p>",
    "heading": "Worked Example 13 - RL current and switch voltage",
    "kind": "example"
   },
   {
    "body": "<p>RC and RL circuits teach one-state exponential relaxation and continuity rules. The RLC circuit contains two independent energy stores, so it can exchange energy, overshoot, and ring. Its characteristic equation is second order and has three damping regimes. The first-order circuits are limiting cases or subsystems; they cannot display the changing-<i>Q</i> transition from underdamped ringing through critical damping to overdamped return.</p>",
    "heading": "Why RC and RL do not replace RLC"
   },
   {
    "body": "<p>A <span class=\"fl-inline\">6.0\\,\\mathrm V</span> step drives a series RLC circuit with <span class=\"fl-inline\">L=3.0\\,\\mathrm{mH}</span>. Initially the capacitor is uncharged and the inductor current is zero. What are <span class=\"fl-inline\">v_C(0^+)</span>, <span class=\"fl-inline\">i_L(0^+)</span> and the initial current slope?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p>A finite voltage step cannot change the inductor current instantaneously. The capacitor voltage also stays continuous because there is no impulse of current. Thus <span class=\"fl-inline\">i_L(0^+)=0</span> and <span class=\"fl-inline\">v_C(0^+)=0</span>. The resistor drop starts at zero, leaving the full step across the inductor.</p><span class=\"fl-display\">\\left.\\frac{di}{dt}\\right|_{0^+}=\\frac{6.0\\,\\mathrm V}{3.0\\,\\mathrm{mH}}=2.0\\times10^3\\,\\mathrm{A/s}.</span><p>Knowing the capacitor charge alone would leave the initial inductor current unspecified.</p>"
   },
   {
    "body": "<p>Increasing the series resistance makes an underdamped envelope decay faster. Why can still more resistance eventually make settling slower? Estimate the dominant time constant when <span class=\"fl-inline\">R</span> is very large.</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p>The current and charge transients share the characteristic equation <span class=\"fl-inline\">Ls^2+Rs+1/C=0</span>. In the underdamped case the decay rate is <span class=\"fl-inline\">R/(2L)</span>. Far beyond critical damping the slow root is small, so balance <span class=\"fl-inline\">Rs</span> against <span class=\"fl-inline\">1/C</span>.</p><span class=\"fl-display\">s_{\\rm slow}\\simeq-\\frac1{RC},\\qquad \\tau_{\\rm slow}\\simeq RC.</span><p>At this root the neglected term is smaller than <span class=\"fl-inline\">1/C</span> by a factor of about <span class=\"fl-inline\">L/(R^2C)</span>. When this is small, doubling <span class=\"fl-inline\">R</span> nearly doubles the slow settling time because the capacitor charges through a larger resistance.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 28,
  "groups": [
   {
    "heading": "Experimental workflow for switched RLC transients",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Measure <i>L</i>, <i>C</i>, winding resistance, source resistance, and added <i>R</i>. Predict <i>ω<sub>0</sub></i>, <i>R<sub>crit</sub></i>, <i>α</i>, <i>ω<sub>d</sub></i>, and <i>Q</i>. Include probe loading in the effective circuit. Select component voltage and current ratings that survive expected overshoot.</p>",
    "heading": "Build and predict"
   },
   {
    "body": "<p>Use a repeatable step with rise time much shorter than the expected ring period, but avoid claiming an ideal discontinuity. Trigger from the applied step or a synchronized reference. Record capacitor voltage and resistor voltage when safe, preserving pretrigger baseline. Choose bandwidth and sample rate based on both edge and ring frequency.</p>",
    "heading": "Acquire"
   },
   {
    "body": "<p>Fit the measured trace to the appropriate under-, critical-, or overdamped form with baseline and time-zero parameters. Inspect residuals. A wrong decay rate produces envelope-correlated residuals; a wrong frequency produces alternating phase drift; clipping flattens peaks; inadequate bandwidth rounds edges; an extra mode creates beats; AC coupling can shift the baseline.</p><p>Repeat for several added resistances. Plot fitted <i>α</i> and <i>1/Q</i> versus total or added <i>R</i>. Compare the measured critical transition with <i>2√(L/C)</i>. Report whether <i>Q</i> comes from component values, ringdown, or a frequency sweep.</p>",
    "heading": "Fit and diagnose"
   },
   {
    "body": "<p>A capacitor-voltage trace has successive positive deviations from its final value of <i>2.40</i>, <i>1.20</i>, and <i>0.60 V</i>, separated by <i>0.800 ms</i>. The constant ratio indicates an exponential envelope. The logarithmic decrement is</p><span class=\"fl-display\">\\Lambda=\\ln2=0.693</span><p>so</p><span class=\"fl-display\">\\alpha =\\Lambda/T_d=0.693/(0.800\\times10^{-3})=866\\ \\mathrm s^{-1}</span><p>The damped angular frequency is</p><span class=\"fl-display\">\\omega _d=2\\pi/T_d=7854\\ \\mathrm{rad\\,s^{-1}}</span><p>Therefore</p><span class=\"fl-display\">\\omega_0 =\\sqrt{\\omega _d^2+\\alpha ^2}=7902\\ \\mathrm{rad\\,s^{-1}}</span><p>and <i>Q=ω<sub>0</sub>/(2α)=4.56</i>. The equal ratios support a single underdamped mode over the observed range.</p>",
    "heading": "Worked Example 14 - Classify a measured trace",
    "kind": "example"
   },
   {
    "heading": "Deepening studies",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Energy accounting can test a measured trajectory without first fitting a phase. Given calibrated samples of <i>x(t)</i> and <i>v(t)</i>, calculate</p><span class=\"fl-display\">E_{\\mathrm{mech}}(t)=\\frac12 mv^2+\\frac12 kx^2</span><p>For the ideal model this should be constant within uncertainty. A periodic modulation at twice the motion frequency can signal a gain mismatch between displacement and velocity channels, an incorrect stiffness or mass, derivative noise, or a real neglected energy term. A steady downward trend indicates loss. A steady upward trend requires external work, negative effective damping, or a calibration error.</p><p>For a damped model, compare the finite difference in energy with measured dissipative work:</p><span class=\"fl-display\">E(t_2)-E(t_1)=-\\int_{t_1}^{t_2}cv^2\\,dt</span><p>Agreement checks the damping coefficient in a way that uses the full waveform. If a force sensor is available, include external work <i>∫ F<sub>ext</sub>v dt</i>. The energy equation then separates energy input, stored-state change, and dissipation.</p><p>Numerical differentiation can make velocity noisy. Fit a local polynomial or the full oscillator waveform rather than differentiating raw samples blindly. Report how filtering changes energy residuals; aggressive filtering can create artificial agreement by suppressing the very dynamics under test.</p>",
    "heading": "Study 1 - Energy balance as a model diagnostic"
   },
   {
    "body": "<p>Take <i>m=0.400 kg</i>, <i>k=90.0 N m<sup>−1</sup></i>, <i>x=0.0400 m</i>, and <i>v=-0.500 m s<sup>−1</sup></i>. Then</p><span class=\"fl-display\">U=\\frac12(90.0)(0.0400)^2=0.0720\\ \\mathrm J</span><span class=\"fl-display\">K=\\frac12(0.400)(0.500)^2=0.0500\\ \\mathrm J</span><p>so <i>E=0.122 J</i>. The corresponding ideal amplitude is</p><span class=\"fl-display\">A=\\sqrt{\\frac{2E}k}=0.0521\\ \\mathrm m</span><p>Since <i>|x|&lt;A</i> and the kinetic contribution is positive, the state is physically admissible. If a later undriven measurement reports <i>E=0.130 J</i> with uncertainty <i>0.001 J</i>, passive viscous damping cannot explain the increase; timing, gain, external force, or model assumptions require investigation.</p>",
    "heading": "Worked Example 15 - Audit energy from a measured state",
    "kind": "example"
   },
   {
    "body": "<p>It is tempting to say the energy is exactly <i>E<sub>0</sub>e<sup>−2β t</sup></i>. The displacement envelope is exponential, but instantaneous kinetic and potential energy do not generally share a common factor times a constant. For</p><span class=\"fl-display\">x=Ae^{-\\beta  t}\\cos (\\omega _dt-\\phi )</span><p>velocity includes both <i>-βcos</i> and <i>-ω<sub>d</sub>sin</i> terms. Substitution into <i>K+U</i> leaves within-cycle terms. The exact derivative remains</p><span class=\"fl-display\">\\frac{dE}{dt}=-cv^2</span><p>For weak damping, averaging over a cycle makes the stored energy envelope nearly exponential with rate <i>2β</i>. The approximation improves when parameters and envelope change little during one period. A high-<i>Q</i> ringdown satisfies that separation of time scales.</p><p>This distinction matters when estimating damping from only one or two cycles or from a low-<i>Q</i> waveform. Fitting peak amplitude directly to <i>e<sup>−β t</sup></i> is exact for the ideal underdamped solution's multiplicative envelope. Fitting instantaneous energy to a pure exponential may show structured residuals even when the differential equation is correct.</p>",
    "heading": "Study 2 - Exact instantaneous energy under underdamping"
   },
   {
    "body": "<p>If instantaneous energy does not follow a perfectly smooth exponential, has viscous damping failed?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. The instantaneous power of the viscous force is <span class=\"fl-inline\">dE/dt=(-cv)v=-cv^2</span>. It vanishes at a turning point and is most negative near equilibrium. For weak damping the energy changes little per cycle, so <span class=\"fl-inline\">m\\langle v^2\\rangle\\simeq E</span>. Averaging then gives</p><span class=\"fl-display\">\\frac{d\\bar E}{dt}\\simeq-\\frac{c}{m}\\bar E,\\qquad \\bar E(t)\\simeq\\bar E(0)e^{-ct/m}.</span><p>The smooth exponential describes the cycle average.</p>"
   },
   {
    "body": "<p>The characteristic roots provide more than labels. Their sum and product are</p><span class=\"fl-display\">r_1+r_2=-2\\beta ,\\quad  r_1r_2=\\omega_0 ^2</span><p>These identities catch algebra errors and reveal limiting behavior. In the overdamped large-<i>β</i> limit,</p><span class=\"fl-display\">\\sqrt{\\beta ^2-\\omega_0 ^2}\\approx \\beta -\\frac{\\omega_0 ^2}{2\\beta }</span><p>Therefore</p><span class=\"fl-display\">r_{\\mathrm{slow}}\\approx -\\frac{\\omega_0 ^2}{2\\beta }=-\\frac kc</span><p>while</p><span class=\"fl-display\">r_{\\mathrm{fast}}\\approx -2\\beta =-\\frac cm</span><p>The slow equation is approximately <span class=\"fl-inline\">c\\dot x+kx=0</span>: inertia becomes negligible because motion is so constrained. The fast component rapidly adjusts velocity. This explains why a strongly overdamped mass resembles a first-order relaxer after an initial boundary layer.</p><p>At zero damping, roots become <i>± iω<sub>0</sub></i>. At critical damping, two modes coalesce and a second independent solution gains the factor <i>t</i>. These are continuous limits of the same quadratic structure, not unrelated formulas.</p>",
    "heading": "Study 3 - Root geometry and limiting cases"
   },
   {
    "body": "<p>Let <i>ω<sub>0</sub>=10.0 s<sup>−1</sup></i> and <i>β=50.0 s<sup>−1</sup></i>. Exact roots are</p><span class=\"fl-display\">r=-50.0\\pm\\sqrt{2500-100}</span><p>or approximately <i>-1.010</i> and <i>-98.99 s<sup>−1</sup></i>. The asymptotic estimates give</p><span class=\"fl-display\">r_{\\mathrm{slow}}\\approx -\\frac{100}{100}=-1.00\\ \\mathrm s^{-1}</span><span class=\"fl-display\">r_{\\mathrm{fast}}\\approx -100\\ \\mathrm s^{-1}</span><p>Both are accurate to about one percent. The dominant return time is nearly one second, much longer than the critical scale <i>0.100 s</i>.</p>",
    "heading": "Worked Example 16 - Test the large-damping approximation",
    "kind": "example"
   },
   {
    "body": "<p>A second-order equation needs two initial state values. For mechanics they are often <i>x</i> and <i>v</i>; for a charge-form circuit they are <i>q</i> and <i>i</i>. A sudden change in external force can change acceleration without changing <i>x</i> or <i>v</i>. A finite voltage step can change <i>di/dt</i> and <i>dv<sub>C</sub>/dt</i> without changing <i>i<sub>L</sub></i> or <i>v<sub>C</sub></i>.</p><p>The coefficients in a solution basis may jump when the basis or forcing changes, but the physical state continuity remains. For example, when a sinusoidal drive is removed, the subsequent free-ringdown constants are chosen so free response matches the driven displacement and velocity at switch time. Starting a ringdown at an arbitrary cosine maximum when the actual switch occurred elsewhere introduces a phase error.</p><p>State-space notation makes this explicit:</p><span class=\"fl-display\">\\frac d{dt}\\begin{pmatrix}x\\\\v\\end{pmatrix}=\\begin{pmatrix}0&amp;1\\\\-\\omega_0 ^2&amp;-2\\beta \\end{pmatrix}\\begin{pmatrix}x\\\\v\\end{pmatrix}</span><p>The matrix eigenvalues are the characteristic roots. Switching changes the matrix or input, while the state vector remains continuous under ordinary finite actions.</p>",
    "heading": "Study 4 - Initial conditions as state continuity"
   },
   {
    "body": "<p>\"Settled\" has no unique time until a tolerance and observed variable are named. For a simple exponential envelope <i>Ae<sup>−β t</sup></i>, falling below fraction <i>ε</i> requires</p><span class=\"fl-display\">t_s=\\frac1{\\beta }\\ln\\frac1\\varepsilon</span><p>Two-percent settling needs <i>3.91</i> amplitude time constants; one-percent settling needs <i>4.61</i>; <i>0.1%</i> needs <i>6.91</i>. An underdamped step response can re-enter and leave a tolerance band, so settling means it enters and remains.</p><p>Critical and overdamped responses require their exact slow terms. A critically damped term <i>(C+Dt)</i><span class=\"fl-inline\">e^{-\\omega_0 t}</span> is not bounded by a single constant times the exponential at all early times unless that polynomial factor is included. In an overdamped response, the smallest-magnitude root controls late settling unless its coefficient happens to vanish for a special initial condition.</p><p>Measurement noise imposes a practical floor. Waiting until a modeled transient is <i>10<sup>−6</sup></i> of full scale is meaningless if baseline drift is <i>10<sup>−3</sup></i>. State the tolerance relative to final value, peak change, or noise.</p>",
    "heading": "Study 5 - Settling is a tolerance statement"
   },
   {
    "body": "<p>An RLC voltage deviation has fitted envelope <i>4.00e<sup>−800t</sup> V</i>, and the required residual is below <i>10.0 mV</i>. Then</p><span class=\"fl-display\">4.00e^{-800t}&lt;0.0100</span><p>requires</p><span class=\"fl-display\">t&gt;\\frac{\\ln400}{800}=7.49\\ \\mathrm{ms}</span><p>If acquisition noise is <i>20 mV</i>, the requested <i>10 mV</i> criterion cannot be confirmed from a single trace. Averaging may reduce random noise but not a systematic baseline shift.</p>",
    "heading": "Worked Example 17 - Choose a settling wait",
    "kind": "example"
   },
   {
    "body": "<p>Peak ratios are intuitive, but a fitted damped sinusoid uses every sample and jointly estimates amplitude, decay, frequency, phase, baseline, and time origin. It is usually statistically stronger when noise is well characterized. Peak ratios remain valuable as initial estimates and independent checks.</p><p>If peak uncertainty is approximately constant in volts, late small peaks have large relative error and can bias a logarithm. Weight the fit by uncertainty or stop before the noise floor. A constant baseline offset is especially dangerous: it makes positive peaks appear to decay toward a nonzero value and bends the log plot.</p><p>For a waveform containing two close modes,</p><span class=\"fl-display\">x=e^{-\\beta _1t}A_1\\cos \\omega _1t+e^{-\\beta _2t}A_2\\cos \\omega _2t</span><p>peak heights can rise and fall through beating even though each modal envelope decays. A single decrement is then not meaningful. Residual oscillation and a spectrum of the early ringdown can reveal the second mode.</p>",
    "heading": "Study 6 - Logarithmic decrement beyond hand-picked peaks"
   },
   {
    "body": "<p>The source-free series RLC circuit has stored energy</p><span class=\"fl-display\">E_{\\mathrm{RLC}}=\\frac12 Li^2+\\frac12 Cv_C^2=\\frac12 L\\dot q^2+\\frac{q^2}{2C}</span><p>Multiply</p><span class=\"fl-display\">L\\ddot q+R\\dot q+\\frac qC=0</span><p>by <span class=\"fl-inline\">\\dot q=i</span>:</p><span class=\"fl-display\">\\frac{dE_{\\mathrm{RLC}}}{dt}=-Ri^2</span><p>This is exactly parallel to <i>dE/dt=-cv<sup>2</sup></i>. Energy loss is greatest when current magnitude is large and zero when current is momentarily zero. During underdamped ringdown, electric and magnetic energies exchange while their total falls.</p><p>With a source,</p><span class=\"fl-display\">\\frac{dE_{\\mathrm{RLC}}}{dt}=V_si-Ri^2</span><p>The source power either increases stored energy or supplies resistor loss. Integrating this equation across a measured step provides a powerful consistency check if current and capacitor voltage are both recorded.</p>",
    "heading": "Study 7 - RLC energy law"
   },
   {
    "body": "<p>A <i>4.00 μF</i> capacitor reaches <i>8.00 V</i> when loop current is zero. Stored energy is</p><span class=\"fl-display\">E=\\frac12(4.00\\times10^{-6})(8.00)^2=128\\ \\mu\\mathrm J</span><p>Later, <i>v<sub>C</sub>=4.00 V</i> and <i>i=40.0 mA</i> through <i>L=0.100 H</i>. Then</p><span class=\"fl-display\">E_C=32.0\\ \\mu\\mathrm J,\\quad  E_L=\\frac12(0.100)(0.0400)^2=80.0\\ \\mu\\mathrm J</span><p>Total is <i>112 μJ</i>, so <i>16 μJ</i> has been dissipated since the peak if no source acted. The energy remains below the prior value, as a passive ringdown requires.</p>",
    "heading": "Worked Example 18 - RLC energy at a capacitor peak",
    "kind": "example"
   },
   {
    "body": "<p>For a constant step <i>V<sub>0</sub></i>, the particular solution is <i>v<sub>C</sub>=V<sub>0</sub></i>. Let <i>y=v<sub>C</sub>-V<sub>0</sub></i>. Under underdamping,</p><span class=\"fl-display\">y=e^{-\\alpha  t}(A\\cos \\omega _dt+B\\sin \\omega _dt)</span><p>An initially uncharged capacitor gives <i>y(0)=-V<sub>0</sub></i>, so <i>A=-V<sub>0</sub></i>. Zero initial current means <i>dv<sub>C</sub>/dt(0)=0</i>, hence</p><span class=\"fl-display\">-\\alpha  A+\\omega _dB=0,\\quad  B=-\\frac{\\alpha }{\\omega _d}V_0</span><p>Substitution gives the standard formula. The first extremum after the step occurs at <i>t<sub>p</sub>=π/ω<sub>d</sub></i>. Evaluating the exponential factor there yields the overshoot fraction <span class=\"fl-inline\">e^{-\\pi\\alpha/\\omega_d}</span>.</p><p>These formulas assume a step rise time short compared with the ring period. A slow ramp excites less ringing because its high-frequency content is smaller. The source waveform is part of the experiment, not merely a trigger label.</p>",
    "heading": "Study 8 - Derive the RLC step response from state conditions"
   },
   {
    "body": "<p>Can a passive capacitor voltage exceed the source step without violating energy conservation?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Yes. Inductor energy continues to drive current after the capacitor first reaches the source voltage; later resistance dissipates the total supplied energy.</p>"
   },
   {
    "body": "<p>For fixed <i>L,C</i>, resistance changes several coupled quantities:</p><span class=\"fl-display\">\\alpha \\propto R,\\quad  Q\\propto\\frac1R,\\quad \\omega _d^2=\\omega_0 ^2-\\alpha ^2</span><p>Near critical damping, a small resistance uncertainty can produce a large relative uncertainty in <i>ω<sub>d</sub></i> because <i>ω<sub>d</sub></i> approaches zero. Component tolerances, winding temperature, generator output resistance, and switch on-resistance may decide which side of critical the actual circuit occupies.</p><p>The nominal added resistor is not necessarily <i>R<sub>total</sub></i>. One can infer the latter from ringdown:</p><span class=\"fl-display\">R_{\\mathrm{total}}=2L\\alpha</span><p>Repeating across added resistors and fitting a line separates a fixed hidden resistance from the controlled value. If slope disagrees with <i>1/(2L)</i>, inductance calibration or the viscous-series-loss model may be wrong.</p><p>Step overshoot is also sensitive to rise time and initial state. Do not infer <i>Q</i> from overshoot alone unless the input and initial conditions are measured. Combine envelope decay, ring frequency, and component values.</p>",
    "heading": "Study 9 - Resistance changes more than peak height"
   },
   {
    "body": "<p>Let <i>L=(10.0±0.1) mH</i> and <i>C=(10.0±0.2) μF</i>. Nominal critical resistance is <i>63.25 Ω</i>. For independent small uncertainties,</p><span class=\"fl-display\">\\left(\\frac{u_R}R\\right)^2=\\frac14\\left[\\left(\\frac{u_L}L\\right)^2+\\left(\\frac{u_C}C\\right)^2\\right]</span><p>The relative uncertainty is</p><span class=\"fl-display\">\\frac12\\sqrt{(1.0\\%)^2+(2.0\\%)^2}=1.12\\%</span><p>so <i>u<sub>R</sub>≈0.71 Ω</i>. An added <i>63.2 Ω</i> resistor does not establish critical damping more closely than this without measuring total circuit parameters.</p>",
    "heading": "Worked Example 19 - Propagate resistance uncertainty near critical",
    "kind": "example"
   },
   {
    "body": "<p>Capacitor voltage is proportional to charge and is continuous. Resistor voltage is proportional to current and is also continuous when inductor current is continuous, though its derivative may jump. Inductor voltage is proportional to current derivative and can change immediately with a step. Source voltage contains the input and may include finite generator dynamics.</p><p>In an underdamped free ringdown, current is approximately a quarter cycle from charge for weak damping, but decay slightly modifies exact phase. The resistor voltage peaks near capacitor-voltage zero crossings. Inductor and capacitor voltages can be large and opposite. Recording two channels with a shared timebase makes energy and phase checks possible.</p><p>Channel deskew matters when phase is used. A time offset <i>Δ t</i> produces phase error <i>ωΔ t</i>. At <i>100 kHz</i>, a <i>20 ns</i> mismatch gives <i>0.0126 rad</i>, or <i>0.72°</i>. Probe types and cable lengths can contribute such delay.</p>",
    "heading": "Study 10 - What each voltage trace emphasizes"
   },
   {
    "body": "<p>For a single-pole-like instrument response, <i>t<sub>r</sub>≈0.35/B</i> is a useful estimate, not a universal exact law. To keep observed rise time close to a device rise time, scope bandwidth should be several times the inverse event scale. Probe bandwidth is part of the chain.</p><p>Sampling creates a separate issue. A sample rate below twice the highest input frequency can alias, but merely exceeding Nyquist is poor for waveform shape and parameter fitting. Ten to twenty points per period is a practical minimum for simple rings; fast edges require much more. Anti-alias filtering and record memory affect the chosen settings.</p><p>Interleaved high sample rates may have timing artifacts. Averaging repeated traces reduces uncorrelated noise but can blur jittered events. Single-shot capture avoids repeat variability but may have lower effective resolution. State which acquisition mode was used.</p><p>AC coupling removes DC and can distort a step's baseline and long tail. Use DC coupling for absolute capacitor final voltage unless a deliberate high-pass model is included.</p>",
    "heading": "Study 11 - Scope bandwidth, rise time, and aliasing"
   },
   {
    "body": "<p>A ring frequency is <i>25.0 kHz</i>. A timebase or channel alignment error of <i>0.50 μs</i> gives</p><span class=\"fl-display\">\\Delta\\phi =2\\pi f\\Delta t=2\\pi(25\\,000)(0.50\\times10^{-6})=0.0785\\ \\mathrm{rad}</span><p>or <i>4.50°</i>. That may be negligible for a qualitative regime plot but too large for a one-degree phase claim. A shared-channel calibration or known simultaneous edge can estimate the offset.</p>",
    "heading": "Worked Example 20 - Predict phase error from sample timing",
    "kind": "example"
   },
   {
    "body": "<p>A passive voltage probe is commonly modeled by input resistance in parallel with capacitance. Across the capacitor, its capacitance adds to circuit <i>C</i>, lowering <i>ω<sub>0</sub></i>; its resistance adds a leakage path that changes topology and damping. Across a sense resistor, probe capacitance can introduce a frequency-dependent shunt and distort current inference.</p><p>The generator may be specified for a matched load. Its displayed amplitude can differ when the circuit is not matched, and its output resistance becomes part of series <i>R</i>. Measure the actual step at the circuit input with an appropriate probe rather than assuming the front-panel value.</p><p>Loading can be tested by changing probe attenuation, using a second probe type, or extrapolating versus known input capacitance. If the fitted ring frequency changes, capacitance loading is likely. If decay changes strongly with little frequency change, resistive loading or source loss is more likely.</p>",
    "heading": "Study 12 - Probe loading as a parameter change"
   },
   {
    "body": "<p>An RC circuit arises when inductive dynamics are negligible on the time scale of interest. An RL circuit arises when capacitive dynamics are negligible. In a strongly overdamped RLC circuit, a fast root may die so quickly that the remaining trace looks first order. This does not mean the second state never existed; it means it has become unresolved or eliminated in an approximation.</p><p>State reduction requires scale evidence. If the fast root time is <i>10 μs</i> but the scope bandwidth gives <i>50 μs</i> rise time, only the slow exponential may be visible. Fitting a one-state model can describe the display while failing to describe the true switching stress.</p><p>Conversely, parasitic capacitance can turn an intended RL circuit into a high-frequency RLC circuit and create voltage ringing. Lead inductance can do the same to an intended RC network. The ideal first-order models have defined ranges.</p>",
    "heading": "Study 13 - RC and RL as limits of state reduction"
   },
   {
    "body": "<p>An overdamped circuit has <span class=\"fl-inline\">\\omega_0=1000\\,\\mathrm{s^{-1}}</span> and <span class=\"fl-inline\">\\alpha=10{,}000\\,\\mathrm{s^{-1}}</span>. Why might a measurement starting <span class=\"fl-inline\">0.50\\,\\mathrm{ms}</span> after switching look like an RC decay?</p><p><b>Solution.</b> The characteristic equation is <span class=\"fl-inline\">s^2+2\\alpha s+\\omega_0^2=0</span>. The fast root uses the negative sign. Compute the slow root from the product to avoid subtracting two nearly equal numbers.</p><span class=\"fl-display\">s_f=-\\alpha-\\sqrt{\\alpha^2-\\omega_0^2}\\approx-19{,}950\\,\\mathrm{s^{-1}},</span><span class=\"fl-display\">s_s=\\frac{\\omega_0^2}{s_f}\\approx-50.1\\,\\mathrm{s^{-1}}.</span><p>The corresponding times <span class=\"fl-inline\">-1/s</span> are about <span class=\"fl-inline\">50.1\\,\\mu\\mathrm s</span> and <span class=\"fl-inline\">19.95\\,\\mathrm{ms}</span>. Evaluate the remaining fraction of each component at the first sample.</p><span class=\"fl-display\">e^{s_f t}\\approx4.66\\times10^{-5},\\qquad e^{s_s t}\\approx0.975.</span><p>For comparable initial amplitudes the slow term dominates the recorded trace. The unresolved fast term can still matter for the peak current or voltage just after switching.</p>",
    "heading": "Worked Example 21 - Strongly overdamped RLC looks like RC",
    "kind": "example"
   },
   {
    "body": "<p>Fit residuals should be plotted against time and, when useful, against fitted phase. A wrong baseline gives a long-time offset. A wrong decay rate produces residuals whose peak envelope changes systematically. A wrong frequency accumulates alternating phase error. A wrong time zero distorts the earliest cycle. Finite input rise time concentrates mismatch near the step. Clipping produces flat-topped measured peaks and one-sided residuals.</p><p>A second mode creates beating or a second oscillatory residual frequency. Random noise should lack these structures. Autocorrelation or a residual spectrum can quantify patterns, but visual inspection remains valuable. Parameter uncertainty from a fit that leaves structure is conditional on a wrong model and should not be treated as final.</p><p>Split-data validation is possible even in a single ringdown: fit early samples and predict later ones, or fit alternate repeated traces. Parameters that drift with fit window suggest nonexponential damping, heating, multiple modes, or baseline interaction.</p>",
    "heading": "Study 14 - Residuals as fingerprints"
   },
   {
    "body": "<p>Choose <i>L</i> and <i>C</i> so the ring frequency lies well inside oscilloscope bandwidth and far below parasitic self-resonances. Measure their values at a relevant frequency if possible. Estimate winding and generator resistance, then select added resistors spanning perhaps <i>R<sub>crit</sub>/4</i> to several times <i>R<sub>crit</sub></i>.</p><p>For every configuration, predict total <i>R</i>, <i>α</i>, roots, <i>Q</i>, and step overshoot. Acquire capacitor and sense-resistor voltages with fixed probe configuration. Record the actual input step. Use a pretrigger interval, sufficient sample rate for the edge, and enough record length for the slowest overdamped tail.</p><p>Fit underdamped traces to the complete step or ringdown formula, not only an envelope. Fit critical and overdamped traces to repeated- or two-real-root forms. Allow a common time-zero correction and baseline only when justified. Compare fitted roots with component predictions and check root sum/product.</p><p>Plot <i>1/Q</i> and <i>α</i> against added resistance. The underdamped data should show increasing decay and falling <i>Q</i>. Inspect the near-critical trace for absence of resolvable oscillation and rapid monotonic approach. Show that the high-resistance trace has a slower tail, completing the nonmonotonic settling story.</p><p>Repeat one configuration with a different probe or generator setting to quantify loading. Report component tolerances, fit uncertainty, repeat scatter, timebase, probe effects, and model residuals. The conclusion should state where the lumped linear model succeeds and where the earliest edge or late tail reveals nonideality.</p>",
    "heading": "Study 15 - Capstone changing-Q experiment"
   },
   {
    "body": "<p>Why should the high-resistance trace be recorded longer than the moderately damped trace?</p>",
    "heading": "Concept Check 9",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Its slow overdamped root can have a long time constant even though its fast root decays quickly and it does not ring.</p>"
   },
   {
    "body": "<p>A transient report should identify the observed node, probe attenuation and impedance, source impedance, component values and tolerances, switch waveform, grounding arrangement, analog bandwidth, sample rate, coupling mode, trigger reference, record length, and averaging. Give the exact fit function and state whether resistance is added or total.</p><p>Report rates in inverse seconds, angular frequencies in radians per second, ordinary frequencies in hertz, and time constants in seconds. State whether <i>Q</i> came from <i>ω<sub>0</sub>/(2α)</i>, component values, logarithmic decrement, or a frequency sweep. Agreement among methods is evidence; disagreement is a result to explain.</p><p>Archive raw traces and metadata. A screenshot cannot support later baseline, delay, or alternative-root fits. Preserve calibration runs and null tests. A reproducible waveform is more scientifically valuable than an ornate plot with no acquisition record.</p>",
    "heading": "Study 16 - Communication and reproducibility"
   },
   {
    "body": "<p>Consider <i>L=25.0 mH</i> and <i>C=4.00 μF</i>. The ideal undamped angular frequency is</p><span class=\"fl-display\">\\omega_0 =\\frac1{\\sqrt{LC}}=3162\\ \\mathrm{rad\\,s^{-1}}</span><p>and the critical total resistance is</p><span class=\"fl-display\">R_{\\mathrm{crit}}=2\\sqrt{\\frac LC}=158.1\\ \\Omega</span><p>Three added-resistor settings produce fitted total resistances of <i>40.0</i>, <i>150</i>, and <i>400 Ω</i>. The first has</p><span class=\"fl-display\">\\alpha =\\frac{40.0}{2(0.0250)}=800\\ \\mathrm s^{-1}</span><span class=\"fl-display\">\\omega _d=\\sqrt{3162^2-800^2}\\approx 3059\\ \\mathrm{rad\\,s^{-1}}</span><p>and <i>Q=ω<sub>0</sub>/(2α)=1.98</i>. Its capacitor step response should ring with visible overshoot</p><span class=\"fl-display\">M_p=e^{-\\pi(800)/3059}=0.440</span><p>For a <i>6.00 V</i> step, the ideal first peak is about <i>8.64 V</i>.</p><p>At <i>150 Ω</i>, <i>α=3000 s<sup>−1</sup></i> and <i>ω<sub>d</sub>=1000 rad s<sup>−1</sup></i>. The circuit remains underdamped but is close to critical. Its overshoot fraction is</p><span class=\"fl-display\">e^{-3\\pi}=8.07\\times10^{-5}</span><p>far below ordinary display noise. A trace may look monotonic even though the mathematical roots are still complex. Classification and observability must therefore be distinguished.</p><p>At <i>400 Ω</i>, <i>α=8000 s<sup>−1</sup></i>. The roots are</p><span class=\"fl-display\">s=-8000\\pm\\sqrt{8000^2-3162^2}</span><p>approximately <i>-652</i> and <i>-15 348 s<sup>−1</sup></i>. The slow time is <i>1.53 ms</i>; the fast time is <i>65.2 μs</i>. A record optimized for the early edge but ending after <i>0.5 ms</i> will falsely suggest that the response never reaches its final value. A long record with adequate early sampling is needed.</p><p>Suppose the measured first setting rings at <i>2.90×10<sup>3</sup> rad s<sup>−1</sup></i>, lower than prediction, while decay agrees. Extra probe capacitance is a plausible cause because it lowers both <i>ω<sub>0</sub></i> and <i>ω<sub>d</sub></i> without necessarily changing series decay much. If switching from a <i>1×</i> to a <i>10×</i> probe raises the frequency, that hypothesis gains support.</p><p>Suppose instead measured <i>α</i> is <i>1000 s<sup>−1</sup></i>, not <i>800</i>. With known <i>L</i>, hidden resistance is</p><span class=\"fl-display\">\\Delta R=2L(1000-800)=10.0\\ \\Omega</span><p>Source and winding resistance can explain the excess. A resistance sweep should show the same intercept. If the excess grows after repeated switching, winding heating may be changing resistance.</p><p>Now suppose the high-resistance tail appears to cross its final value once. Overdamped roots do not force every coefficient to have the same sign; a one-time crossing can occur for some initial conditions or measurement baselines. What overdamping forbids is sustained alternating ringing. Fit the two exponentials and verify state conditions before declaring the classification wrong.</p><p>Finally, compare energy. In a source-free portion, compute <i>Cv<sub>C</sub><sup>2</sup>/2+Li<sup>2</sup>/2</i>. It must decrease apart from uncertainty. During the applied step, include <i>∫ V<sub>s</sub>i dt</i>. This energy audit can reveal a current-channel polarity error: the wrong polarity may make inferred source work negative while stored energy rises.</p><p>The capstone combines numerical prediction, visibility limits, probe loading, hidden resistance, slow-tail acquisition, and energy balance. No single trace feature is sufficient. The strongest conclusion comes from roots, state continuity, multiple channels, controlled resistance changes, and residuals agreeing.</p>",
    "heading": "Study 17 - Capstone data audit across the damping boundary"
   },
   {
    "body": "<p>Is a visually monotonic near-critical trace proof of real characteristic roots?</p>",
    "heading": "Concept Check 10",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. Complex-root overshoot may lie below noise or bandwidth. Component prediction and a sufficiently sensitive fit are needed to distinguish mathematical regime from visible behavior.</p>"
   },
   {
    "body": "<p>Not every parameter can be inferred from every trace. An underdamped ringdown supplies an envelope rate <i>α</i> and ring frequency <i>ω<sub>d</sub></i>. Together they give</p><span class=\"fl-display\">\\omega_0 =\\sqrt{\\omega _d^2+\\alpha ^2}</span><p>If <i>L</i> is independently known, then</p><span class=\"fl-display\">R=2L\\alpha ,\\quad  C=\\frac1{L\\omega_0 ^2}</span><p>Without any known component scale, the two measured rates cannot uniquely determine all three of <i>R,L,C</i>. Multiplying every impedance by a common scale can preserve the normalized differential equation while changing currents and energies. An amplitude calibration or component measurement supplies the missing information.</p><p>A capacitor-voltage trace alone may determine roots but not current polarity or source work. Adding a sense-resistor trace makes current observable. A step response with unknown input rise time can trade source dynamics against circuit dynamics; record the source node. An overdamped trace dominated by one slow root may not identify the fast root if bandwidth or time resolution is insufficient.</p><p>Identifiability should guide experiment design. Ask which combinations of parameters appear in the equation:</p><span class=\"fl-display\">\\frac RL=2\\alpha ,\\quad \\frac1{LC}=\\omega_0 ^2</span><p>Then choose an independent measurement of <i>L</i>, <i>C</i>, impedance magnitude, current scale, or energy to separate them. More samples of the same single observable do not automatically create a missing independent constraint.</p>",
    "heading": "Study 18 - Transient parameter identifiability"
   },
   {
    "body": "<p>A ringdown fit gives <i>α=500 s<sup>−1</sup></i> and <i>ω<sub>d</sub>=4000 rad s<sup>−1</sup></i>. Thus</p><span class=\"fl-display\">\\omega_0 =\\sqrt{4000^2+500^2}=4031\\ \\mathrm{rad\\,s^{-1}}</span><p>The data determine</p><span class=\"fl-display\">\\frac RL=1000\\ \\mathrm s^{-1},\\quad  LC=\\frac1{\\omega_0 ^2}=6.15\\times10^{-8}\\ \\mathrm s^2</span><p>If <i>L=10.0 mH</i>, then <i>R=10.0 Ω</i> and <i>C=6.15 μF</i>. If instead <i>L=20.0 mH</i>, the same normalized voltage roots allow <i>R=20.0 Ω</i> and <i>C=3.08 μF</i>. A measured current amplitude or an independent component value distinguishes them.</p><p>The reasonableness check is dimensional: <i>R/L</i> is a rate and <i>LC</i> is time squared. Reporting three separately precise components from only two rate combinations would overstate what the transient establishes.</p>",
    "heading": "Worked Example 22 - Two rings, one missing scale",
    "kind": "example"
   },
   {
    "body": "<p>Does a longer record always make the fast overdamped root identifiable?</p>",
    "heading": "Concept Check 11",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. A longer record helps the slow tail, but the fast root requires adequate early-time bandwidth, sample rate, and signal-to-noise.</p>"
   },
   {
    "body": "<p>Before accepting a solution or trace, write five lines:</p><ul><li>1 <b>States:</b> mechanical <i>x,v</i> or electrical <i>v<sub>C</sub>,i<sub>L</sub></i>.</li><li>2 <b>Roots:</b> their regime, sum, product, and units.</li><li>3 <b>Limits:</b> values at <i>0<sup>+</sup></i>, initial derivatives, and values at infinity.</li><li>4 <b>Energy:</b> storage terms, source work, and nonnegative passive loss.</li><li>5 <b>Instrument:</b> measured node, loading, bandwidth, sampling, trigger, and record length.</li></ul><p>If any two lines conflict, the analysis is incomplete. For example, a fitted underdamped voltage may have plausible roots but violate zero initial current; a smooth monotonic display may reflect bandwidth rather than real roots; an energy increase may reveal current polarity rather than active physics.</p><p>The card also prevents RC and RL from replacing RLC. Their state line contains only one energy-storage variable, so their root line contains one real rate. The RLC line contains two states and a quadratic, enabling exchange, overshoot, and all three damping regimes.</p><p>Use the card in reverse when designing an experiment. Choose channels that observe both states, component values that place roots inside the measurable band, a switch that establishes known limits, and a duration that includes both fast and slow behavior. Analysis and apparatus then test the same model.</p>",
    "heading": "Study 19 - A compact transient audit card"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 29,
  "groups": [
   {
    "body": "<p>Weak damping reduces the oscillation frequency slightly and adds decay. Only at and above critical damping do complex-root oscillations disappear. Compute the roots rather than judging from one noisy trace.</p>",
    "heading": "\"Damping makes frequency disappear immediately\""
   },
   {
    "body": "<p>The envelope bounds peak magnitude; the displacement oscillates within it. Initial phase affects where peaks touch the envelope. Fit the full waveform or correctly sampled peaks.</p>",
    "heading": "\"The envelope is the displacement\""
   },
   {
    "body": "<p>Critical damping is a boundary. Overdamped systems have still more damping and no ringing, but may return more slowly because of a small-magnitude dominant root.</p>",
    "heading": "\"Critical damping is maximum damping\""
   },
   {
    "body": "<p>They are state variables tied to stored energy and remain continuous under finite current and voltage. Resistor voltage, acceleration-like derivatives, or inductor voltage may jump.</p>",
    "heading": "\"Capacitor voltage and inductor current can jump at a switch\""
   },
   {
    "body": "<p>Probe resistance, capacitance, grounding, bandwidth, and source impedance can shift time constants, damping, and safety conditions. Model the measurement connection.</p>",
    "heading": "\"A scope only observes and never changes the circuit\""
   },
   {
    "body": "<p>Each first-order circuit has one energy store and one exponential root. Ringing requires exchange between two stores and a second-order equation. Use RC and RL as limits, not replacements.</p>",
    "heading": "\"RC or RL is enough to explain RLC ringing\""
   },
   {
    "body": "<ul><li>Ideal oscillator energy is the sum of kinetic and spring terms and is conserved.</li><li>Kinetic and potential energies exchange at twice the displacement frequency.</li><li>Energy determines speed magnitude but not direction.</li><li>For a physical sinusoid represented by <span class=\"fl-inline\">\\operatorname{Re}(\\hat A e^{i\\omega t})</span>, take the real part before squaring. The mean square over a cycle is <span class=\"fl-inline\">|\\hat A|^2/2</span>.</li><li>A steady driven oscillator dissipates average power <span class=\"fl-inline\">\\frac12c\\omega^2x_0^2</span> and stores average energy <span class=\"fl-inline\">\\frac14m(\\omega^2+\\omega_0^2)x_0^2</span>.</li><li>The energy definition <span class=\"fl-inline\">Q=2\\pi\\langle E\\rangle/W_{\\rm cycle}</span> gives <span class=\"fl-inline\">Q=(\\omega^2+\\omega_0^2)/(2\\gamma\\omega)</span>, reducing to <span class=\"fl-inline\">\\omega_0/\\gamma</span> at resonance for <span class=\"fl-inline\">\\gamma=c/m</span>.</li><li>In free motion with viscous damping, <span class=\"fl-inline\">dE/dt=-cv^2</span>. A drive adds the input power <span class=\"fl-inline\">F(t)v</span>.</li><li>Characteristic roots classify underdamped, critical, and overdamped motion.</li><li>Underdamped amplitude decays as <i>e<sup>−β t</sup></i> and rings at <i>ω<sub>d</sub>&lt;ω<sub>0</sub></i>.</li><li>Logarithmic decrement extracts damping from peak ratios.</li><li>High <i>Q</i> means slow ringdown and narrow frequency response.</li><li>In a series RLC circuit, <i>L</i>, <i>R</i>, and <i>1/C</i> correspond to mass, damping, and stiffness.</li><li>Increasing series <i>R</i> lowers <i>Q</i>, reduces overshoot, and moves the circuit through the three damping regimes.</li><li>Capacitor voltage and inductor current are continuous across an ordinary finite switch event.</li><li>Oscilloscope bandwidth, sample rate, trigger, probe loading, and grounding affect interpretation.</li><li>RC and RL circuits provide first-order exponential limits but do not reproduce RLC ringing.</li></ul>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">E=\\frac12 mv^2+\\frac12 kx^2,\\quad \\frac{dE}{dt}=-cv^2</span><span class=\"fl-display\">A_{\\mathrm{phys}}=\\Re[\\hat Ae^{i\\omega  t}],\\quad \\langle A_{\\mathrm{phys}}^2\\rangle=\\frac12|\\hat A|^2</span><span class=\"fl-display\">\\langle P\\rangle=\\frac12 c\\omega ^2x_0^2,\\quad \\langle P_R\\rangle=\\frac12 RI_0^2</span><span class=\"fl-display\">\\langle E\\rangle=\\frac14m(\\omega ^2+\\omega_0 ^2)x_0^2</span><span class=\"fl-display\">Q=2\\pi\\frac{\\langle E\\rangle}{W_{\\mathrm{cycle}}}=\\frac{\\omega \\langle E\\rangle}{\\langle P\\rangle}=\\frac{\\omega ^2+\\omega_0 ^2}{2\\gamma \\omega },\\quad \\gamma =\\frac cm</span><span class=\"fl-display\">Q(\\omega_0 )=\\frac{\\omega_0 }{\\gamma }=\\frac{m\\omega_0 }c</span><span class=\"fl-display\">\\omega _0=\\sqrt{\\frac km},\\quad \\beta =\\frac c{2m}</span><span class=\"fl-display\">r=-\\beta \\pm\\sqrt{\\beta ^2-\\omega_0 ^2}</span><span class=\"fl-display\">\\omega _d=\\sqrt{\\omega_0 ^2-\\beta ^2}</span><span class=\"fl-display\">x_{\\mathrm{under}}=e^{-\\beta  t}(C\\cos \\omega _dt+D\\sin \\omega _dt)</span><span class=\"fl-display\">x_{\\mathrm{critical}}=(C+Dt)e^{-\\omega_0  t}</span><span class=\"fl-display\">\\Lambda=\\frac1N\\ln\\frac{|x_n|}{|x_{n+N}|}=\\beta  T_d</span><span class=\"fl-display\">Q\\approx \\frac{\\omega_0 }{2\\beta }\\approx \\frac\\pi\\Lambda</span><span class=\"fl-display\">L\\ddot q+R\\dot q+\\frac qC=V(t)</span><span class=\"fl-display\">\\alpha =\\frac R{2L},\\quad \\omega_0 =\\frac1{\\sqrt{LC}},\\quad  R_{\\mathrm{crit}}=2\\sqrt{\\frac LC}</span><span class=\"fl-display\">Q=\\frac{\\omega_0  L}R=\\frac{\\omega_0 }{2\\alpha }</span><span class=\"fl-display\">v_C(t)=V_0\\left[1-e^{-\\alpha  t}\\left(\\cos \\omega _dt+\\frac{\\alpha }{\\omega _d}\\sin \\omega _dt\\right)\\right]</span><span class=\"fl-display\">M_p=e^{-\\pi\\alpha /\\omega _d}</span><span class=\"fl-display\">v_C^{RC}=V_0(1-e^{-t/(RC)}),\\quad \\tau _{RC}=RC</span><span class=\"fl-display\">i^{RL}=\\frac{V_0}R(1-e^{-tR/L}),\\quad \\tau _{RL}=\\frac LR</span>",
    "heading": "Formula sheet",
    "major": true
   },
   {
    "body": "<ul><li><b>Amplitude envelope:</b> Smooth bound describing decay of oscillation peaks.</li><li><b>Characteristic equation:</b> Algebraic equation for exponential solution rates.</li><li><b>Critical damping:</b> Repeated-root boundary between oscillatory and nonoscillatory response.</li><li><b>Damped frequency:</b> Oscillation frequency remaining under underdamping.</li><li><b>Energy decay time:</b> Time for stored energy envelope to fall by <i>e<sup>−1</sup></i>.</li><li><b>Impulse:</b> Time integral of force or voltage-like drive that can change a momentum-like state.</li><li><b>Logarithmic decrement:</b> Log ratio of same-sign peaks separated by a known number of cycles.</li><li><b>Oscilloscope bandwidth:</b> Analog frequency range over which displayed amplitude is acceptably preserved.</li><li><b>Overdamping:</b> Two distinct real negative characteristic roots.</li><li><b>Overshoot:</b> Step response exceeding its final value.</li><li><b>Probe loading:</b> Change in circuit dynamics caused by measurement impedance.</li><li><b>Quality factor:</b> Inverse fractional-loss or center-to-bandwidth measure under stated assumptions.</li><li><b>Mean square:</b> Cycle average of the square of a real signal; for a sinusoid with peak phasor <i>Â</i>, it is <span class=\"fl-inline\">|\\hat A|^2/2</span>.</li><li><b>Ringdown:</b> Free decaying response after stored energy is released or drive removed.</li><li><b>Settling time:</b> Time required to enter and remain within a specified final-value tolerance.</li><li><b>State variable:</b> Quantity whose initial value is required to predict future system evolution.</li><li><b>Time constant:</b> Exponential decay or approach scale.</li><li><b>Transient:</b> Initial-condition-dependent response after a change.</li><li><b>Underdamping:</b> Complex-conjugate roots producing decaying oscillation.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
