Feynman.add('1-23', 'lessons', [
 {
  "id": "1",
  "title": "Complex numbers and harmonic motion",
  "page": 4,
  "groups": [
   {
    "body": "<p>Euler's relation,</p><span class=\"fl-display\">e^{i\\theta}=\\cos\\theta+i\\sin\\theta</span><p>packages two quadrature sinusoids into one rotating complex number. The measured coordinate remains real. We choose the convention</p><span class=\"fl-display\">x(t)=\\Re[Xe^{i\\omega  t}]</span><p>where <i>X=Ae<sup>−iδ</sup></i> is a complex amplitude. Its modulus <i>A</i> is the response amplitude and its argument <i>-δ</i> records a lag <i>δ</i> behind the reference cosine. Another author may use <i>e<sup>−iω t</sup></i>; that convention reverses several imaginary signs but predicts the same real motion if used consistently.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-23T-04-16.webp\" alt=\"time · projection · A rotating complex amplitude packages magnitude and phase\"></button><figcaption>A rotating phasor projects to a real sinusoid; its angle records phase relative to the drive.</figcaption></figure><p>Differentiation becomes multiplication:</p><span class=\"fl-display\">\\frac d{dt}(Xe^{i\\omega  t})=i\\omega  Xe^{i\\omega  t},\\quad \\frac{d^2}{dt^2}(Xe^{i\\omega  t})=-\\omega ^2Xe^{i\\omega  t}</span><p>Thus velocity is advanced by a quarter cycle relative to displacement, while acceleration is opposite displacement. The operator <i>d/dt</i> rotates a phasor by <i>+π/2</i> and scales it by <i>ω</i>. This is a computational statement about the representation, not a claim that a physical coordinate is imaginary.</p>",
    "heading": "One rotating quantity, two real harmonics"
   },
   {
    "body": "<p>The real-part rule is justified by <b>linearity</b>, not by a general property of complex numbers. Let <i>L</i> be a differential operator with real coefficients that is linear in its input. For a complex trial function <i>z=u+iv</i>,</p><span class=\"fl-display\">\\mathcal L[z]=\\mathcal L[u+iv]=\\mathcal L[u]+i\\mathcal L[v]</span><p>If <i>L[z]=g=p+iq</i>, equality of real and imaginary parts gives</p><span class=\"fl-display\">\\mathcal L[u]=p,\\quad  \\mathcal L[v]=q</span><p>Consequently, the real part <i>u=Rez</i> solves the original real equation driven by <i>p=Reg</i>. This argument applies to the damped oscillator because differentiation, multiplication by the real constants <i>m</i>, <i>c</i>, and <i>k</i>, and addition are all linear operations. It also explains why complex superposition is so effective: the two quadratures obey separate copies of the same real equation.</p><p>A nonlinear term breaks that separation. Consider the illustrative equation</p><span class=\"fl-display\">\\ddot x+\\omega _0^2x+\\lambda x^2=f(t)</span><p>If one substitutes <i>z=u+iv</i>, then</p><span class=\"fl-display\">z^2=(u^2-v^2)+2iuv</span><p>The real part of the complexified equation therefore contains <i>λ(u<sup>2</sup>-v<sup>2</sup>)</i>, not merely the desired <i>λ u<sup>2</sup></i>. The artificial quadrature <i>v</i> has entered the real equation. Thus a complex solution cannot in general be converted into a nonlinear real solution just by taking its real part. Complex variables remain useful in nonlinear analysis, but harmonic generation and quadrature coupling must then be retained explicitly.</p>",
    "heading": "Why taking the real part works-and where it fails"
   },
   {
    "body": "<p>Why may a complex phasor solve <span class=\"fl-inline\">m\\ddot x+c\\dot x+kx=F(t)</span>, but not automatically solve the same equation after adding <i>λ x<sup>2</sup></i>?</p>",
    "heading": "Concept Check 1A",
    "kind": "check",
    "answer": "<p><b>Answer:</b> The first equation is linear, so its real and imaginary parts separate into independent real equations. Squaring <i>u+iv</i> produces both <i>u<sup>2</sup>-v<sup>2</sup></i> and <i>2uv</i>, coupling the artificial imaginary part back into the real equation.</p>"
   },
   {
    "body": "<p>Suppose two same-frequency motions are</p><span class=\"fl-display\">x_1=A_1\\cos(\\omega  t-\\delta_1),\\quad  x_2=A_2\\cos(\\omega  t-\\delta_2)</span><p>Their complex amplitudes are <i>X<sub>1</sub>=A<sub>1</sub></i><span class=\"fl-inline\">e^{-i\\delta_1}</span> and <i>X<sub>2</sub>=A<sub>2</sub></i><span class=\"fl-inline\">e^{-i\\delta_2}</span>. The sum is obtained from <i>X=X<sub>1</sub>+X<sub>2</sub></i>, after which <i>A=|X|</i> and <i>δ=-arg X</i>. The vector geometry explains constructive and destructive interference without expanding every trigonometric identity.</p>",
    "heading": "Complex amplitudes and addition"
   },
   {
    "body": "<p>Two actuators apply</p><span class=\"fl-display\">F_1=(6.00\\ \\mathrm N)\\cos\\omega  t,\\quad  F_2=(8.00\\ \\mathrm N)\\cos(\\omega  t-\\pi/2)</span><p>With the chosen convention, <i>F<sub>1</sub>=6.00 N</i> and <i>F<sub>2</sub>=8.00e<sup>−iπ/2</sup> N=-8.00i N</i>. Therefore</p><span class=\"fl-display\">\\mathcal F=(6.00-8.00i)\\ \\mathrm N</span><p>Its magnitude is <i>10.0 N</i>, and its argument is <i>-tan<sup>−1</sup>(8/6)=-0.927 rad</i>. The real force is</p><span class=\"fl-display\">F(t)=(10.0\\ \\mathrm N)\\cos(\\omega  t-0.927)</span><p>The magnitude satisfies the triangle bound <i>2≤10≤14 N</i>, and the right-triangle result is expected because the original forces differ by a quarter cycle.</p>",
    "heading": "Worked Example 1 - Add two force phasors",
    "kind": "example"
   },
   {
    "body": "<p>Let</p><span class=\"fl-display\">x(t)=\\Re[(0.0400e^{-i\\pi/6}\\ \\mathrm m)e^{i(12.0\\ \\mathrm s^{-1})t}]</span><p>The displacement amplitude is <i>0.0400 m</i> with lag <i>π/6</i>. The velocity amplitude is</p><span class=\"fl-display\">v_0=\\omega  A=(12.0)(0.0400)=0.480\\ \\mathrm{m\\,s^{-1}}</span><p>and its phasor argument is <i>-π/6+π/2=π/3</i>. The acceleration amplitude is</p><span class=\"fl-display\">a_0=\\omega ^2A=(12.0)^2(0.0400)=5.76\\ \\mathrm{m\\,s^{-2}}</span><p>with argument <i>-π/6+π=5π/6</i>. Direct differentiation gives the same phases. The units confirm that each time derivative contributes one factor of inverse time.</p>",
    "heading": "Worked Example 2 - Read displacement, velocity, and acceleration",
    "kind": "example"
   },
   {
    "body": "<p>Why is <i>|Xe<sup>iω t</sup>|</i> not the oscillating coordinate?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Its value is the constant <i>|X|</i>. The chosen real readout, <i>Re[Xe<sup>iω t</sup>]</i>, oscillates. Modulus and real projection answer different questions.</p>"
   },
   {
    "body": "<p>A linear driven system at fixed frequency maps a force phasor <i>F</i> to a response phasor <i>X</i>:</p><span class=\"fl-display\">X=\\chi(\\omega )\\mathcal F</span><p>The complex function <i>χ(ω)</i> is a susceptibility or transfer function. Its modulus gives response per unit drive, and its argument gives response phase relative to drive. Resonance is therefore best understood from both parts. A large magnitude alone does not say how much net energy enters per cycle; the phase between force and velocity controls average power.</p>",
    "heading": "Susceptibility as a response map"
   }
  ]
 },
 {
  "id": "2",
  "title": "Forced oscillations with damping",
  "page": 7,
  "groups": [
   {
    "body": "<p>For viscous damping, the equation is</p><span class=\"fl-display\">m\\ddot x+c\\dot x+kx=F_0\\cos\\omega  t</span><p>where <i>m&gt;0</i>, <i>k&gt;0</i>, and <i>c≥0</i>. The damping force <span class=\"fl-inline\">-c\\dot x</span> opposes velocity and converts organized mechanical energy to other forms. Its coefficient has units <i>kg s<sup>−1</sup></i>, or equivalently <i>N s m<sup>−1</sup></i>.</p><p>Use the complex drive <i>F<sub>0</sub>e<sup>iω t</sup></i> and trial response <i>Xe<sup>iω t</sup></i>. Substitution gives</p><span class=\"fl-display\">(k-m\\omega ^2+ic\\omega )X=F_0</span><p>so</p><span class=\"fl-display\">X=\\frac{F_0}{k-m\\omega ^2+ic\\omega }</span><p>The denominator has a real elastic-minus-inertial part and an imaginary dissipative part. Define</p><span class=\"fl-display\">\\omega _0=\\sqrt{\\frac km},\\quad \\beta =\\frac c{2m}</span><p>Then the displacement amplitude and lag are</p><span class=\"fl-display\">A(\\omega )=\\frac{F_0}{\\sqrt{(k-m\\omega ^2)^2+(c\\omega )^2}}</span><span class=\"fl-display\">\\delta(\\omega )=\\operatorname{atan2}(c\\omega ,k-m\\omega ^2)</span><p>For positive <i>ω</i>, the lag rises continuously from near zero through <i>π/2</i> to near <i>π</i>. The two-argument angle is essential above <i>ω<sub>0</sub></i>, where <i>k-mω<sup>2</sup>&lt;0</i>. A plain inverse tangent could return the wrong quadrant.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-23T-08-17.webp\" alt=\"periodic drive · Spring, damping, and drive compete to set amplitude and phase\"></button><figcaption>Spring, mass, dashpot, and sinusoidal force define the damped driven oscillator and its signs.</figcaption></figure>",
    "heading": "Model and steady state"
   },
   {
    "body": "<p>To compare resonance formulas, first make the notation explicit. Define</p><span class=\"fl-display\">\\gamma =\\frac cm=2\\beta ,\\quad  k=m\\omega _0^2</span><p>With the chapter's <i>e<sup>iω t</sup></i> convention, a possibly complex drive amplitude <i>F</i> gives</p><span class=\"fl-display\">X=\\frac{\\mathcal F}{m(\\omega _0^2-\\omega ^2+i\\gamma \\omega )}</span><p>Suppose the damping is weak, <i>γ&lt;&lt;ω<sub>0</sub></i>, and the drive lies close to the natural frequency. Factor the real part of the denominator:</p><span class=\"fl-display\">\\omega _0^2-\\omega ^2=(\\omega _0-\\omega )(\\omega _0+\\omega )\\approx2\\omega _0(\\omega _0-\\omega )</span><p>while <i>γω≈γω<sub>0</sub></i>. The complete denominator then becomes</p><span class=\"fl-display\">m(\\omega _0^2-\\omega ^2+i\\gamma \\omega )\\approx2m\\omega _0\\left(\\omega _0-\\omega +i\\frac{\\gamma }2\\right)</span><p>and therefore</p><span class=\"fl-display\">X\\approx\\frac{\\mathcal F}{2m\\omega _0(\\omega _0-\\omega +i\\gamma /2)}</span><p>The sign of the imaginary term belongs to the chosen time convention. If every phasor instead uses <i>e<sup>−iω t</sup></i>, the same derivation produces <i>-iγ/2</i>; after taking the corresponding real part, the physical lag and amplitude are unchanged.</p><p>The squared magnitude has the near-center Lorentzian form</p><span class=\"fl-display\">|X|^2\\approx\\frac{|\\mathcal F|^2}{4m^2\\omega _0^2[(\\omega -\\omega _0)^2+(\\gamma /2)^2]}</span><p>It reaches half its central value at <i>|ω-ω<sub>0</sub>|=γ/2</i>, so the full width at half maximum is</p><span class=\"fl-display\">\\Delta\\omega =\\gamma =\\frac cm,\\quad  Q=\\frac{\\omega _0}{\\gamma }</span><p>These are weak-damping, near-resonance results for the squared response. They do not erase the small shift of the exact displacement-amplitude maximum discussed below.</p>",
    "heading": "Near-resonance form and its sign convention"
   },
   {
    "body": "<p>At low frequency, <i>mω<sup>2</sup></i> and <i>cω</i> are small relative to <i>k</i>, so</p><span class=\"fl-display\">A\\to\\frac{F_0}k,\\quad \\delta \\to0</span><p>The system follows the force quasi-statically. At <i>ω=ω<sub>0</sub></i>, the elastic and inertial terms cancel, giving</p><span class=\"fl-display\">A(\\omega_0 )=\\frac{F_0}{c\\omega_0 },\\quad \\delta (\\omega_0 )=\\frac\\pi2</span><p>At very high frequency, inertia dominates:</p><span class=\"fl-display\">A\\sim\\frac{F_0}{m\\omega ^2},\\quad \\delta \\to\\pi</span><p>The displacement is small and nearly opposite the force. These limits are powerful error checks because they do not depend on detailed plotting.</p>",
    "heading": "Three frequency regimes"
   },
   {
    "body": "<p>A system has <i>m=0.500 kg</i>, <i>k=200 N m<sup>−1</sup></i>, <i>c=4.00 N s m<sup>−1</sup></i>, and <i>F<sub>0</sub>=3.00 N</i>. At <i>ω=18.0 rad s<sup>−1</sup></i>,</p><span class=\"fl-display\">k-m\\omega ^2=200-(0.500)(18.0)^2=38.0\\ \\mathrm{N\\,m^{-1}}</span><p>and</p><span class=\"fl-display\">c\\omega =(4.00)(18.0)=72.0\\ \\mathrm{N\\,m^{-1}}</span><p>Therefore</p><span class=\"fl-display\">A=\\frac{3.00}{\\sqrt{38.0^2+72.0^2}}=0.0368\\ \\mathrm m</span><p>and</p><span class=\"fl-display\">\\delta =\\operatorname{atan2}(72.0,38.0)=1.09\\ \\mathrm{rad}</span><p>The natural frequency is <i>20.0 rad s<sup>−1</sup></i>, so the frequency is slightly below resonance and a lag smaller than <i>π/2</i> is reasonable. Substitution of the complex amplitude into the phasor equation reproduces a <i>3.00 N</i> drive.</p>",
    "heading": "Worked Example 3 - Compute amplitude and phase",
    "kind": "example"
   },
   {
    "body": "<p>Use the same oscillator at <i>ω=24.0 rad s<sup>−1</sup></i>. Now</p><span class=\"fl-display\">k-m\\omega ^2=200-288=-88.0\\ \\mathrm{N\\,m^{-1}},\\quad  c\\omega =96.0\\ \\mathrm{N\\,m^{-1}}</span><p>The amplitude is</p><span class=\"fl-display\">A=\\frac{3.00}{\\sqrt{(-88.0)^2+(96.0)^2}}=0.0230\\ \\mathrm m</span><p>The correct lag is</p><span class=\"fl-display\">\\delta =\\operatorname{atan2}(96.0,-88.0)=2.31\\ \\mathrm{rad}</span><p>not <i>-0.829 rad</i>. The latter is the value a one-argument tangent may return before quadrant correction. Since the drive is above the natural frequency, a lag between <i>π/2</i> and <i>π</i> is physically expected.</p>",
    "heading": "Worked Example 4 - Above resonance and quadrant discipline",
    "kind": "example"
   },
   {
    "body": "<p>The maximum of displacement amplitude minimizes</p><span class=\"fl-display\">D(\\omega )=(k-m\\omega ^2)^2+c^2\\omega ^2</span><p>For a nonzero-frequency stationary point,</p><span class=\"fl-display\">\\omega _{\\mathrm{peak}}^2=\\omega_0 ^2-2\\beta ^2=\\frac km-\\frac{c^2}{2m^2}</span><p>This peak exists away from zero only when damping is sufficiently weak. It lies slightly below <i>ω<sub>0</sub></i>. By contrast, the velocity amplitude <i>ω A</i> and the average absorbed power peak at <i>ω<sub>0</sub></i> for this viscously damped model. Saying \"the resonance frequency\" without naming the measured response can therefore hide a small but real distinction.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-23T-12-18.webp\" alt=\"frequency · amplitude · light damping · strong damping · Damping lowers and broadens the resonance peak\"></button><figcaption>Damping lowers and broadens the displacement peak while phase passes through a quarter-cycle lag.</figcaption></figure>",
    "heading": "Displacement resonance"
   },
   {
    "body": "<p>For the oscillator above,</p><span class=\"fl-display\">\\omega_0 =20.0\\ \\mathrm{rad\\,s^{-1}},\\quad \\beta =\\frac{4.00}{2(0.500)}=4.00\\ \\mathrm s^{-1}</span><p>Thus</p><span class=\"fl-display\">\\omega _{\\mathrm{peak}}=\\sqrt{20.0^2-2(4.00)^2}=19.18\\ \\mathrm{rad\\,s^{-1}}</span><p>The shift is about <i>4.1%</i> below <i>ω<sub>0</sub></i>, large enough that the weak-damping approximation should be labeled rather than assumed. At <i>ω<sub>0</sub></i>, however, the velocity and power response have their model-defined maxima. Different detectors could consequently report different peak frequencies.</p>",
    "heading": "Worked Example 5 - Locate the displacement peak",
    "kind": "example"
   },
   {
    "body": "<p>Let</p><span class=\"fl-display\">F(t)=F_0\\cos \\omega  t,\\quad  x(t)=A\\cos (\\omega  t-\\delta )</span><p>Then <i>v(t)=-ω Asin(ω t-δ)</i>. Averaging <i>Fv</i> over a cycle gives</p><span class=\"fl-display\">\\langle P\\rangle=\\frac12 F_0A\\omega \\sin \\delta</span><p>In steady state this equals the average dissipative loss,</p><span class=\"fl-display\">\\langle P\\rangle=\\frac12 c\\omega ^2A^2</span><p>At low frequency, force and displacement are nearly in phase, so velocity is nearly a quarter cycle away and little net work is done. At <i>ω<sub>0</sub></i>, displacement lags force by <i>π/2</i>, so velocity is in phase with force and energy transfer is most effective.</p>",
    "heading": "Average power"
   },
   {
    "body": "<p>For the same oscillator at <i>ω<sub>0</sub>=20.0 rad s<sup>−1</sup></i>,</p><span class=\"fl-display\">A=\\frac{F_0}{c\\omega_0 }=\\frac{3.00}{(4.00)(20.0)}=0.0375\\ \\mathrm m</span><p>The average input power is</p><span class=\"fl-display\">\\langle P\\rangle=\\frac12 F_0A\\omega_0 =\\frac12(3.00)(0.0375)(20.0)=1.125\\ \\mathrm W</span><p>The damping loss gives</p><span class=\"fl-display\">\\frac12 c\\omega_0 ^2A^2=\\frac12(4.00)(20.0)^2(0.0375)^2=1.125\\ \\mathrm W</span><p>Agreement is an independent check on amplitude, phase, and units. It does not mean instantaneous power is constant; only the cycle averages balance after the transient has died away.</p>",
    "heading": "Worked Example 6 - Power balance at resonance",
    "kind": "example"
   },
   {
    "body": "<p>A weakly damped power peak has a nearly symmetric shape near <span class=\"fl-inline\">\\omega_0</span>. Its half-power angular frequencies are separated by</p><span class=\"fl-display\">\\Delta \\omega \\approx \\frac cm=2\\beta</span><p>The quality factor compares the peak frequency with this <b>full</b> width.</p><span class=\"fl-display\">Q=\\frac{\\omega_0 }{\\Delta \\omega }\\approx \\frac{m\\omega_0 }c</span><p>For a constant force amplitude and a single oscillator with viscous drag, the bandwidth relation is actually exact. Divide the velocity response by its value at resonance and square to obtain the power ratio.</p><span class=\"fl-display\">\\frac{P(\\omega)}{P_{\\max}}=\\frac{c^2}{c^2+(m\\omega-k/\\omega)^2}.</span><p>Half power requires <span class=\"fl-inline\">m\\omega-k/\\omega=\\pm c</span>. The positive roots are</p><span class=\"fl-display\">\\omega_\\pm=\\sqrt{\\omega_0^2+\\beta^2}\\pm\\beta.</span><p>Subtract to obtain <span class=\"fl-inline\">2\\beta=c/m</span>. Their product is <span class=\"fl-inline\">\\omega_0^2</span>, so the peak lies at the geometric mean. Weak damping allows both frequencies to be treated as equally spaced about the peak on a linear frequency axis. The width identity itself needs no such assumption here.</p><p>For small fractional loss one can also write</p><span class=\"fl-display\">Q=2\\pi\\frac{\\text{energy stored}}{\\text{energy lost per cycle}}</span><p>Use the stored energy and loss for the same motion. Large <span class=\"fl-inline\">Q</span> means slow energy loss and long settling time. Weak drive coupling or measurement at a node can still hide the peak.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-23T-14-17.webp\" alt=\"frequency · power · bandwidth · Quality factor compares resonance frequency with bandwidth\"></button><figcaption>The two half-power frequencies bound the bandwidth. Divide the peak frequency by that full width to obtain the quality factor.</figcaption></figure>",
    "heading": "Bandwidth and quality factor"
   },
   {
    "body": "<p>A mechanical power response has half-power points at <span class=\"fl-inline\">48.0</span> and <span class=\"fl-inline\">52.0\\ \\mathrm{rad/s}</span>. The geometric mean is <span class=\"fl-inline\">\\sqrt{48.0(52.0)}=49.96\\ \\mathrm{rad/s}</span>, consistent with a quoted peak of <span class=\"fl-inline\">50.0\\ \\mathrm{rad/s}</span>. The full width is <span class=\"fl-inline\">4.0\\ \\mathrm{rad/s}</span>, so</p><span class=\"fl-display\">Q=\\frac{50.0}{4.0}=12.5</span><p>With <span class=\"fl-inline\">m=0.250\\ \\mathrm{kg}</span>, a flat force amplitude and viscous damping give</p><span class=\"fl-display\">c=m\\Delta \\omega =(0.250)(4.0)=1.00\\ \\mathrm{N\\,s\\,m^{-1}}</span><p>The fractional width is <span class=\"fl-inline\">0.080</span>. The arithmetic midpoint is close to the peak here because the damping is small. For a broad peak the two centers can differ appreciably. If the driving force varies across the scan, divide out its squared amplitude before identifying the half-power points.</p>",
    "heading": "Worked Example 7 - Infer damping from bandwidth",
    "kind": "example"
   },
   {
    "body": "<p>Does maximum displacement necessarily occur where average absorbed power is maximum?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p>For a fixed force amplitude and positive viscous damping, velocity amplitude and average power peak at <span class=\"fl-inline\">\\omega_0</span>. Displacement has a nonzero-frequency maximum only if <span class=\"fl-inline\">\\beta&lt;\\omega_0/\\sqrt2</span>. In that case its peak is at <span class=\"fl-inline\">\\sqrt{\\omega_0^2-2\\beta^2}</span>. For stronger damping the largest displacement is the static response.</p>"
   },
   {
    "body": "<p>Why does a high-<i>Q</i> resonance demand a longer wait at each sweep frequency?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Weak loss gives a long decay or ring-up time. If the frequency is changed before the transient decays, the recorded amplitude and phase retain memory of the preceding point.</p>"
   },
   {
    "body": "<p>The phasor result is a particular solution. The full motion is</p><span class=\"fl-display\">x(t)=x_{\\mathrm{transient}}(t)+x_{\\mathrm{steady}}(t)</span><p>For underdamping, the transient oscillates near the damped natural frequency with an exponentially decaying envelope. Initial conditions determine its coefficients. A frequency sweep made too quickly mixes transient and steady responses, producing hysteresis-like artifacts even in a perfectly linear system.</p><p>Real damping may depend on frequency, amplitude, temperature, or contact conditions. Coulomb friction is not proportional to velocity. Fluid drag may become nonlinear. A spring may soften or stiffen with amplitude. Resonance curves are therefore model tests, not automatic proofs of a viscous linear law.</p>",
    "heading": "What the steady solution omits"
   },
   {
    "heading": "Self-check · A broad resonance",
    "kind": "check",
    "body": "<p>A power scan has half-power angular frequencies <span class=\"fl-inline\">10</span> and <span class=\"fl-inline\">40\\ \\mathrm{rad/s}</span> for a viscously damped mode driven at constant force amplitude. Where is the peak? Does the displacement show a finite-frequency peak?</p>",
    "answer": "<p>The product gives <span class=\"fl-inline\">\\omega_0=\\sqrt{10(40)}=20\\ \\mathrm{rad/s}</span>, well below the arithmetic midpoint of <span class=\"fl-inline\">25\\ \\mathrm{rad/s}</span>. Half the width gives <span class=\"fl-inline\">\\beta=15\\ \\mathrm{s^{-1}}</span>. Then <span class=\"fl-inline\">\\omega_0^2-2\\beta^2=400-450&lt;0</span>. Displacement falls from its static value, although the velocity and absorbed power still peak at <span class=\"fl-inline\">20\\ \\mathrm{rad/s}</span>.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Electrical resonance",
  "page": 15,
  "groups": [
   {
    "body": "<p>A series circuit containing resistance <i>R</i>, inductance <i>L</i>, capacitance <i>C</i>, and applied voltage <i>V<sub>0</sub>cosω t</i> obeys Kirchhoff's loop rule. In terms of charge <i>q</i>,</p><span class=\"fl-display\">L\\ddot q+R\\dot q+\\frac qC=V_0\\cos \\omega  t</span><p>This has the same form as the mechanical equation under the map</p><span class=\"fl-display\">m\\leftrightarrow L,\\quad  c\\leftrightarrow R,\\quad  k\\leftrightarrow\\frac1C,\\quad  x\\leftrightarrow q,\\quad  F\\leftrightarrow V</span><p>The current <span class=\"fl-inline\">I=\\dot q</span> corresponds to velocity. Electrical energy alternates between the capacitor's electric field and the inductor's magnetic field, while the resistor converts electrical energy to thermal energy.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-23T-16-14.webp\" alt=\"source · L C · R · Electrical resonance balances inductive and capacitive reactance\"></button><figcaption>In a series RLC circuit, inductive and capacitive reactances cancel at the current resonance.</figcaption></figure>",
    "heading": "Series RLC circuit"
   },
   {
    "body": "<p>It is often simplest to work directly with current. The series impedance is</p><span class=\"fl-display\">Z(\\omega )=R+i\\left(\\omega  L-\\frac1{\\omega  C}\\right)</span><p>For the real voltage convention <i>V(t)=Re[V<sub>0</sub>e<sup>iω t</sup>]</i>, the current phasor is</p><span class=\"fl-display\">\\mathcal I=\\frac{V_0}Z</span><p>Hence</p><span class=\"fl-display\">I_0=\\frac{V_0}{\\sqrt{R^2+\\left(\\omega  L-\\frac1{\\omega  C}\\right)^2}}</span><p>and the current phase relative to voltage is</p><span class=\"fl-display\">\\phi _I=-\\operatorname{atan2}\\left(\\omega  L-\\frac1{\\omega  C},R\\right)</span><p>Below resonance, capacitive reactance dominates, the impedance has negative imaginary part, and current leads voltage. Above resonance, inductive reactance dominates and current lags voltage. At</p><span class=\"fl-display\">\\omega_0 =\\frac1{\\sqrt{LC}}</span><p>the reactances cancel, the impedance is <i>R</i>, and current is in phase with source voltage.</p>",
    "heading": "Impedance"
   },
   {
    "body": "<p>Let <i>R=20.0 Ω</i>, <i>L=0.100 H</i>, <i>C=100 μF</i>, and <i>V<sub>0</sub>=5.00 V</i>. The resonance angular frequency is</p><span class=\"fl-display\">\\omega_0 =\\frac1{\\sqrt{(0.100)(100\\times10^{-6})}}=316\\ \\mathrm{rad\\,s^{-1}}</span><p>At <i>ω=200 rad s<sup>−1</sup></i>,</p><span class=\"fl-display\">X_L=\\omega  L=20.0\\ \\Omega ,\\quad  X_C=\\frac1{\\omega  C}=50.0\\ \\Omega</span><p>Thus <i>Z=20.0-30.0i Ω</i>, with magnitude <i>36.1 Ω</i>. The current amplitude is</p><span class=\"fl-display\">I_0=\\frac{5.00}{36.1}=0.139\\ \\mathrm A</span><p>Because the impedance angle is <i>-0.983 rad</i>, current leads voltage by <i>0.983 rad</i>. The low-frequency, capacitive sign provides a qualitative check.</p>",
    "heading": "Worked Example 8 - Series RLC response",
    "kind": "example"
   },
   {
    "body": "<p>At <i>ω<sub>0</sub></i>, the same circuit has</p><span class=\"fl-display\">I_0=\\frac{V_0}R=\\frac{5.00}{20.0}=0.250\\ \\mathrm A</span><p>Using peak amplitudes, average resistor power is</p><span class=\"fl-display\">\\langle P\\rangle=\\frac12 I_0^2R=\\frac12(0.250)^2(20.0)=0.625\\ \\mathrm W</span><p>The source gives the same average power because current and source voltage are in phase:</p><span class=\"fl-display\">\\langle P\\rangle=\\frac12 V_0I_0=0.625\\ \\mathrm W</span><p>Confusing peak and root-mean-square values would introduce a factor of two. With rms quantities the familiar formula is <i>P=I<sub>rms</sub><sup>2</sup>R</i>.</p>",
    "heading": "Worked Example 9 - Resonant current and power",
    "kind": "example"
   },
   {
    "body": "<p>The series circuit's half-power points occur when</p><span class=\"fl-display\">\\left|\\omega  L-\\frac1{\\omega  C}\\right|=R</span><p>Their exact separation in angular frequency is</p><span class=\"fl-display\">\\Delta \\omega =\\frac RL</span><p>Thus</p><span class=\"fl-display\">Q=\\frac{\\omega_0 }{\\Delta \\omega }=\\frac{\\omega_0  L}R=\\frac1{\\omega_0  RC}</span><p>At high <i>Q</i>, the voltage amplitudes across <i>L</i> or <i>C</i> near resonance can greatly exceed the source amplitude even though their phasors nearly cancel in the loop sum. Component voltage ratings therefore matter.</p>",
    "heading": "Circuit bandwidth and Q"
   },
   {
    "body": "<p>For the preceding series circuit, <span class=\"fl-inline\">L=0.100\\ \\mathrm H</span>, <span class=\"fl-inline\">C=100\\ \\mu\\mathrm F</span> and <span class=\"fl-inline\">R=20.0\\ \\Omega</span>. Thus</p><span class=\"fl-display\">Q=\\frac{(316)(0.100)}{20.0}=1.58,\\quad \\Delta \\omega =\\frac{20.0}{0.100}=200\\ \\mathrm{rad\\,s^{-1}}</span><p>The peak is broad. To find its edges, set the squared impedance to twice its resonant value <span class=\"fl-inline\">R^2</span>. This gives</p><span class=\"fl-display\">\\omega  L-\\frac1{\\omega  C}=\\pm R</span><p>Multiplication by <span class=\"fl-inline\">\\omega</span> gives two quadratics. Keep the positive root of each.</p><span class=\"fl-display\">\\omega_\\pm=\\sqrt{\\frac1{LC}+\\left(\\frac{R}{2L}\\right)^2}\\ \\pm\\frac R{2L}.</span><p>The midpoint is <span class=\"fl-inline\">\\sqrt{110000}\\approx331.7\\ \\mathrm{rad/s}</span>. The two edges are about <span class=\"fl-inline\">232</span> and <span class=\"fl-inline\">432\\ \\mathrm{rad/s}</span>, with the expected separation of <span class=\"fl-inline\">200\\ \\mathrm{rad/s}</span>. At resonance, <span class=\"fl-inline\">I_0=0.250\\ \\mathrm A</span>, so</p><span class=\"fl-display\">V_L=I_0\\omega_0  L=(0.250)(316)(0.100)=7.90\\ \\mathrm V</span><p>This exceeds the <span class=\"fl-inline\">5.00\\ \\mathrm V</span> source amplitude by the factor <span class=\"fl-inline\">Q</span>. The capacitor has the opposite voltage phasor. The two reactive voltages cancel in the loop sum.</p>",
    "heading": "Worked Example 10 - Half-power points and voltage magnification",
    "kind": "example"
   },
   {
    "body": "<p>At series resonance, are the inductor and capacitor voltage amplitudes zero?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. They may each be large, but their phasors are opposite and cancel in the series sum. The remaining source voltage appears across the resistance.</p>"
   },
   {
    "body": "<p>The analogy maps equations and energy bookkeeping, not physical substance. Mass does not \"become\" inductance, and displacement does not literally become charge. The mapping is valuable because a result derived for one linear second-order system can be translated to another after units and measured variables are checked.</p><p>Not every circuit is a series RLC circuit. A parallel resonator has different current and voltage response variables. Source resistance, inductor winding resistance, dielectric loss, and detector loading change the effective damping. At high frequencies, components may have parasitic capacitance and inductance. A measured <i>Q</i> belongs to the entire loaded system and protocol.</p>",
    "heading": "Mechanical and electrical analogies: use and limits"
   },
   {
    "body": "<p>A series circuit with <i>L=(25.0±0.2) mH</i> resonates at <i>f<sub>0</sub>=(2.00±0.01) kHz</i>. Since <i>ω<sub>0</sub>=2π f<sub>0</sub></i>,</p><span class=\"fl-display\">C=\\frac1{\\omega_0 ^2L}=\\frac1{(2\\pi\\cdot2000)^2(0.0250)}=2.53\\times10^{-7}\\ \\mathrm F</span><p>Thus <i>C=0.253 μF</i>. For independent standard uncertainties,</p><span class=\"fl-display\">\\left(\\frac{u_C}C\\right)^2=\\left(2\\frac{u_f}f\\right)^2+\\left(\\frac{u_L}L\\right)^2</span><p>The relative value is <i>√((1.00%)<sup>2</sup>+(0.80%)<sup>2</sup>)=1.28%</i>, so <i>u<sub>C</sub>≈0.003 μF</i>. The result is <i>C=(0.253±0.003) μF</i>, subject to neglected parasitic elements and frequency dependence.</p>",
    "heading": "Worked Example 11 - Infer an unknown capacitance",
    "kind": "example"
   },
   {
    "heading": "Self-check · Reading the two edges",
    "kind": "check",
    "body": "<p>For the same <span class=\"fl-inline\">5.00\\ \\mathrm V</span> source, find the peak current and the phase of the current relative to the voltage at each half-power point. Use phasors proportional to <span class=\"fl-inline\">e^{i\\omega t}</span>.</p>",
    "answer": "<p>At the lower edge <span class=\"fl-inline\">Z=R-iR</span>, and at the upper edge <span class=\"fl-inline\">Z=R+iR</span>. In both cases <span class=\"fl-inline\">|Z|=\\sqrt2R</span>, giving <span class=\"fl-inline\">I_0=5.00/(20.0\\sqrt2)=0.177\\ \\mathrm A</span>. Dividing by the impedance makes the current lead by <span class=\"fl-inline\">45^\\circ</span> below resonance and lag by <span class=\"fl-inline\">45^\\circ</span> above. The resistor dissipates half its resonant average power at either edge.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Resonance in nature",
  "page": 20,
  "groups": [
   {
    "body": "<p>Natural systems generally have many degrees of freedom. Linearizing near equilibrium and finding normal modes turns a coupled problem into a set of approximate oscillators, each with its own natural frequency and coupling to a particular drive. Resonance selects modes whose spatial pattern and frequency overlap the drive. Frequency matching alone is insufficient if symmetry makes the coupling nearly zero.</p><p>Examples span many scales: strings and air columns, elastic structures, seismological modes, molecular vibrations, atomic transitions, optical cavities, nuclear magnetic resonance, and collective modes in matter. In each case, one should identify the stored-energy forms, the loss channels, the drive, the observed response, and the limits of the linear model.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-23T-20-21.webp\" alt=\"bridge · mechanical · molecule · atomic · cavity · acoustic · circuit · electrical · drive + natural frequency + energy storage · The same resonance logic appears across very different systems\"></button><figcaption>Distinct natural modes respond selectively according to frequency, damping, coupling, and observation.</figcaption></figure>",
    "heading": "Modes and selective response"
   },
   {
    "body": "<p>Two modes lie at <span class=\"fl-inline\">100</span> and <span class=\"fl-inline\">102\\ \\mathrm{Hz}</span>. Model their displacements at two accessible points by <span class=\"fl-inline\">\\mathbf u_+=(1,1)/\\sqrt2</span> and <span class=\"fl-inline\">\\mathbf u_-=(1,-1)/\\sqrt2</span>. A spatially uniform drive supplies equal forces <span class=\"fl-inline\">\\mathbf F=(F,F)</span>. Project the force onto each shape to find the driving coefficients.</p><span class=\"fl-display\">\\mathbf F\\cdot\\mathbf u_+=\\sqrt2 F,\\qquad \\mathbf F\\cdot\\mathbf u_-=0.</span><p>The lobes of the second mode cancel exactly in the projection. Even a sweep that covers both resonances can show just one peak. Driving a single point instead gives <span class=\"fl-inline\">(F,0)\\cdot\\mathbf u_\\pm=F/\\sqrt2</span> for <b>both</b> modes. With a local detector and adequate frequency resolution, the second peak can then appear. This test separates drive cancellation from strong damping.</p>",
    "heading": "Worked Example 12 - A weakly coupled mode",
    "kind": "example"
   },
   {
    "body": "<p>The following examples paraphrase the concrete sequence used in the original 1963 lecture. They show that the horizontal axis need not literally be a generator frequency: an experiment may instead vary a field, an incident energy, or a Doppler velocity that changes the detuning. Short <b>modern notes</b> are labeled separately so that later terminology is not mistaken for wording or interpretation from the historical source.</p><p><b>Atmospheric tide and the Krakatoa check</b></p><p><b>Historical source content.</b> Treat the atmosphere's large-scale tidal motion as a forced oscillator. The Moon supplies a semidiurnal drive with a period near <i>12.42 h</i>. In principle, the measured tidal amplitude and phase at that single drive frequency can be used to infer two oscillator parameters and then draw an entire resonance curve. But fitting two unknowns from two observations is not an independent test; the constructed curve is guaranteed to reproduce the data used to make it.</p><p>The 1883 Krakatoa explosion supplied a different kind of evidence: a sharp atmospheric disturbance followed by free oscillation. The reported free period was about <i>10.5 h</i>, close to the roughly <i>10 h 20 min</i> natural period inferred from the tidal response. The important lesson is methodological: a prediction gains force when a separate event tests a parameter that was not fitted from that event.</p><p><b>Modern note.</b> Real atmospheric tides involve rotation, stratification, many modes, and complicated forcing. The single-oscillator picture is an instructive parameter-inference example, not a complete modern atmospheric model.</p><p><b>Sodium chloride and infrared absorption</b></p><p><b>Historical source content.</b> A sodium chloride crystal contains oppositely charged ionic sublattices. In an optical vibration, the positive and negative ions move oppositely. An oscillating electric field therefore couples directly to the mode, and infrared transmission or absorption reveals a resonance. A plot against wavelength still represents frequency selectivity because wavelength and frequency are inversely related for the radiation.</p><p>The observed width need not equal one intrinsic damping constant. Strain or other spatial variation can give different regions slightly different center frequencies, superposing many narrow responses into a broad line. A spectrometer admitting a finite band of wavelengths through its slit can broaden the displayed line as well. The crystal example therefore motivates the distinction among intrinsic width, inhomogeneous width, and instrumental resolution.</p><p><b>Modern note.</b> The opposite motion is described as an infrared-active optical-phonon mode. Modern line-shape analysis may include anharmonic decay, disorder, isotope effects, and a measured instrument response; a raw width should not be converted into a lifetime without that model.</p><p><b>Magnetic resonance by sweeping the static field</b></p><p><b>Historical source content.</b> An atomic magnetic moment with angular momentum precesses in a static magnetic field. A transverse oscillating field can drive that motion and produce resonant absorption. In the cited experiment, the drive frequency was held fixed while the strength of the static field was varied. Because the natural precession frequency depends on that field, sweeping the field sweeps <i>ω<sub>0</sub></i> through a fixed <i>ω</i>. The resulting curve is still a resonance curve even though its horizontal axis is field rather than frequency.</p><p><b>Modern note.</b> Electron-spin and nuclear-magnetic-resonance experiments commonly use frequency sweeps, field sweeps, or pulse sequences. Calibration must convert the swept control variable into detuning before widths from different protocols are compared.</p><p><b>Nuclear reaction resonance and the energy axis</b></p><p><b>Historical source content.</b> Bombarding lithium with protons produces a sharply enhanced gamma-ray yield at a particular incident energy. The resonance is plotted against proton energy rather than a classical driving frequency. Quantum mechanics links energy and angular frequency through</p><span class=\"fl-display\">E=\\hbar \\omega</span><p>so an energy scan can reveal the same frequency-selective structure in a quantum transition or intermediate state.</p><p><b>Modern note.</b> A nuclear-reaction curve also contains kinematic factors, channel thresholds, angular-momentum selection rules, and nonresonant background. The oscillator analogy identifies the pole-like resonant response, but a quantitative reaction analysis requires the appropriate quantum line shape.</p><p><b>Mössbauer resonance and a Doppler scan</b></p><p><b>Historical source content.</b> The lecture highlights a nuclear gamma-ray line with a characteristic energy near <i>10<sup>5</sup> eV</i> and a width near <i>10<sup>−5</sup> eV</i>. Their ratio is</p><span class=\"fl-display\">Q\\sim\\frac{E_0}\\Gamma\\sim10^{10}</span><p>an extraordinarily sharp resonance. Rather than changing the nuclear transition itself, the experiment moves source and absorber relative to one another. The small Doppler shift changes their relative detuning, so a horizontal axis of velocity-only centimeters per second in the historical example-scans the resonance.</p><p><b>Modern note.</b> Mössbauer spectroscopy uses recoil-free gamma-ray emission and absorption in solids. In the nonrelativistic limit, <i>Δ E/E≈ v/c</i>; velocity calibration, absorber environment, source width, and instrumental motion all matter when interpreting an extremely narrow line.</p><p><b>Particle resonances</b></p><p><b>Historical source content.</b> In reactions involving a negative kaon and a proton, the number and type of outgoing particles vary with incident momentum. Peaks appearing at a common energy in different reaction channels indicate an intermediate state. A very narrow peak behaves like a state with a sharply defined energy; a wider peak corresponds to a less sharply defined, shorter-lived state. This is why the language of \"particle\" and \"resonance\" can meet at the same observed structure.</p><p><b>Modern note.</b> Particle physicists fit cross sections or invariant-mass distributions with resonant amplitudes plus backgrounds, thresholds, and interference. In the simplest isolated-state picture, an energy width <i>Γ</i> is related to a lifetime scale by <i>τ~ℏ/Γ</i>, but broad or overlapping structures demand a fuller scattering model.</p>",
    "heading": "Historical examples emphasized in the lecture"
   },
   {
    "body": "<p>A resonance line has a center, strength, shape, and width. The measured width is not automatically the intrinsic lifetime width. Three broadening categories must be separated:</p><ul><li>1 <b>Natural linewidth</b> is intrinsic homogeneous broadening associated with finite coherence or excited-state lifetime. A finite-duration oscillation cannot have an infinitely sharp frequency. Under a simple exponential decay model, shorter lifetime means wider Lorentzian response.</li><li>2 <b>Inhomogeneous broadening</b> arises because different members of an ensemble have different resonance frequencies. Variations in local field, strain, temperature, velocity, composition, or geometry create a distribution of centers. A Doppler-broadened gas is a classic example.</li><li>3 <b>Instrumental broadening</b> comes from the measurement system and protocol: finite observation time, analyzer resolution bandwidth, source linewidth, windowing, frequency-step size, detector filtering, or calibration drift.</li></ul><p>These mechanisms can coexist. Natural and other homogeneous processes act on each oscillator; inhomogeneous broadening combines different oscillators; instrumental response convolves or otherwise filters what reaches the display. A reported linewidth must say whether it is raw, instrument-corrected, ensemble-averaged, or interpreted as a lifetime.</p>",
    "heading": "Line shape and linewidth"
   },
   {
    "body": "<p>An isolated mode has energy <span class=\"fl-inline\">U(t)=U_0e^{-t/\\tau}</span>. In the absence of extra phase noise the amplitude decays as <span class=\"fl-inline\">e^{-t/(2\\tau)}</span>. At frequency offset <span class=\"fl-inline\">\\delta f</span> the Fourier amplitude of that decaying oscillation is proportional to</p><span class=\"fl-display\">\\int_0^\\infty e^{-t/(2\\tau)}e^{-2\\pi i\\delta f t}\\,dt</span><span class=\"fl-display\">=\\frac{1}{1/(2\\tau)+2\\pi i\\delta f}.</span><p>The squared magnitude falls to half its peak at <span class=\"fl-inline\">2\\pi|\\delta f|=1/(2\\tau)</span>. Doubling this one-sided offset gives the full width in ordinary frequency.</p><span class=\"fl-display\">\\Delta f=\\frac1{2\\pi\\tau}</span><p>If the full width is <span class=\"fl-inline\">5.00\\ \\mathrm{MHz}</span>, the energy lifetime is</p><span class=\"fl-display\">\\tau=\\frac1{2\\pi\\Delta f}=\\frac1{2\\pi(5.00\\times10^6)}=31.8\\ \\mathrm{ns}</span><p>The amplitude lifetime is twice this value. An instrumental response or a distribution of local fields can widen the observed line and make the inferred lifetime too short. Check that the width is homogeneous, measured at half power and reported in hertz before using this formula.</p>",
    "heading": "Worked Example 13 - Lifetime estimate and its limitation",
    "kind": "example"
   },
   {
    "body": "<p>A set of nominally identical resonators has individual Lorentzian widths near <i>2 Hz</i>, but their center frequencies have a standard deviation of <i>8 Hz</i>. An analyzer contributes a <i>1 Hz</i> resolution width. The ensemble line will be dominated by the distribution of centers, not by the <i>2 Hz</i> natural or homogeneous width. Simply subtracting all three widths linearly is unjustified because Lorentzian and Gaussian-like contributions combine differently.</p><p>One useful test is to measure individual resonators. If each line is narrow but the ensemble is broad, inhomogeneity is implicated. Varying analyzer bandwidth tests instrumental broadening. Time-domain ringdown probes decay more directly, although detector loading and multiple decay channels still require modeling.</p>",
    "heading": "Worked Example 14 - Separate ensemble and instrumental width",
    "kind": "example"
   },
   {
    "body": "<p>An observed spectral line narrows when analyzer resolution bandwidth is reduced. Was the original width necessarily natural?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. Dependence on the analysis setting demonstrates an instrumental contribution. A natural linewidth should be inferred only after the instrument response and other broadening mechanisms are assessed.</p>"
   },
   {
    "body": "<p>If two samples have the same average lifetime, must their ensemble spectra have the same width?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. Different distributions of local resonance frequencies can produce different inhomogeneous widths even when individual homogeneous lifetimes are equal.</p>"
   },
   {
    "body": "<p>Resonance does not automatically imply unlimited amplitude. Linear damping gives a finite steady response, nonlinearities shift the frequency or redistribute energy, and finite drive strength limits input. Nevertheless, resonance can amplify stress or voltage enough to damage components. Engineering controls include detuning, adding damping, changing stiffness or mass, isolating the drive, limiting input, and monitoring the relevant response rather than frequency alone.</p><p>Conversely, resonance is often desirable. Radios use frequency selectivity; spectroscopies identify structure from resonant absorption; resonant sensors convert small parameter changes into measurable shifts; musical instruments shape sound through modes. A high <i>Q</i> improves selectivity but slows response and can narrow the usable bandwidth. Design is a tradeoff, not a contest to maximize <i>Q</i>.</p>",
    "heading": "Resonance, instability, and safety"
   },
   {
    "body": "<p>A resonator has <span class=\"fl-inline\">f_0=1.00\\ \\mathrm{kHz}</span> and <span class=\"fl-inline\">Q=100</span>. Its full half-power width is</p><span class=\"fl-display\">\\Delta f=\\frac{f_0}Q=10.0\\ \\mathrm{Hz}</span><p>A <span class=\"fl-inline\">20\\ \\mathrm{Hz}</span> frequency step could skip the peak. Use steps of about <span class=\"fl-inline\">1</span> to <span class=\"fl-inline\">2\\ \\mathrm{Hz}</span> across it. The amplitude transient for a lightly damped mode decays with time constant</p><span class=\"fl-display\">\\tau_A=\\frac{Q}{\\pi f_0}\\approx31.8\\ \\mathrm{ms}.</span><p>After <span class=\"fl-inline\">5\\ \\mathrm{ms}</span> the remaining transient fraction is <span class=\"fl-inline\">e^{-5/31.8}\\approx0.855</span>. To reduce this below <span class=\"fl-inline\">1\\%</span> of its initial size, allow at least <span class=\"fl-inline\">\\tau_A\\ln100\\approx147\\ \\mathrm{ms}</span> per step.</p><p>Sweep in both directions and repeat with a longer wait to test for memory of earlier settings. Calibrate the drive across the scan, record phase as well as amplitude, repeat selected points, avoid detector saturation and report the frequency reference uncertainty.</p>",
    "heading": "Worked Example 15 - Sweep design and settling bias",
    "kind": "example"
   },
   {
    "body": "<p>Why can adding damping make a resonant device more useful?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer:</b> It lowers extreme response, shortens settling time, and broadens the operating band. The cost is reduced selectivity and peak amplitude. The useful balance depends on the application.</p>"
   },
   {
    "heading": "Self-check · A peak hidden by the detector",
    "kind": "check",
    "body": "<p>The drive now acts at one point, but the detector reports the average of the two point displacements. Can it see the <span class=\"fl-inline\">102\\ \\mathrm{Hz}</span> antisymmetric mode? What readout would isolate that mode?</p>",
    "answer": "<p>In this mode the displacements have the form <span class=\"fl-inline\">(q,-q)</span>. Their average vanishes even though a local force excites the mode. Read out <span class=\"fl-inline\">(x_1-x_2)/2</span> instead. This returns <span class=\"fl-inline\">q</span> for the antisymmetric mode and zero for the symmetric one. Excitation and detection are two separate projections.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 25,
  "groups": [
   {
    "heading": "Experimental practice: measuring a resonance responsibly",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>First measure or estimate the center and width. Sweep coarsely over a broad range to find all visible modes, then refine with multiple points across each width. Hold the drive amplitude at the system input constant rather than trusting only the generator setting. At each frequency, wait long enough for the transient to decay, acquire several cycles, fit amplitude and phase, and store uncertainty and residuals.</p><p>Randomize or reverse part of the frequency order. Agreement between upward and downward sweeps supports steady linear behavior; disagreement may indicate insufficient settling, drift, heating, backlash, or nonlinearity. Repeat at several drive strengths. In a linear system, normalized response <i>A/F<sub>0</sub></i> should remain constant. Peak shifts or shape changes with amplitude signal a model boundary.</p>",
    "heading": "Frequency-sweep protocol"
   },
   {
    "body": "<p>The largest sampled point is not generally the true peak. Fit the complex response when possible, because amplitude and phase together constrain the model. Include a background term if the detector sees direct feedthrough. Inspect residuals against frequency. A symmetric amplitude residual may suggest wrong width; an antisymmetric pattern may suggest center-frequency error; structured phase residual can reveal delay or extra modes.</p><p>Uncertainty in a fitted <i>Q</i> includes frequency calibration, amplitude noise, phase delay, model inadequacy, and correlations among fitted parameters. Quoting many digits from a nonlinear least-squares routine does not remove these sources.</p>",
    "heading": "Fit rather than read a single maximum"
   },
   {
    "body": "<p>A measured phase contains the oscillator phase plus a cable delay:</p><span class=\"fl-display\">\\phi _{\\mathrm{meas}}(\\omega )=\\phi _{\\mathrm{osc}}(\\omega )-\\omega \\tau_d</span><p>Far from resonance, the residual phase decreases nearly linearly with angular frequency at slope <i>-2.00×10<sup>−6</sup> s</i>. Therefore <i>τ<sub>d</sub>=2.00 μs</i>. Subtracting <i>-ωτ<sub>d</sub></i> before interpreting the resonant phase prevents the delay from being mistaken for extra damping. A second cable length or a through calibration can verify the correction.</p>",
    "heading": "Worked Example 16 - Detect a cable delay",
    "kind": "example"
   },
   {
    "heading": "Further worked synthesis",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>At <i>ω=30.0 rad s<sup>−1</sup></i>, a mass <i>m=0.200 kg</i> driven by <i>F<sub>0</sub>=1.00 N</i> has <i>A=0.0400 m</i> and lag <i>δ=0.927 rad</i>. The complex dynamic stiffness has magnitude</p><span class=\"fl-display\">\\frac{F_0}A=25.0\\ \\mathrm{N\\,m^{-1}}</span><p>Its real and imaginary components are</p><span class=\"fl-display\">k-m\\omega ^2=25.0\\cos0.927=15.0\\ \\mathrm{N\\,m^{-1}}</span><span class=\"fl-display\">c\\omega =25.0\\sin0.927=20.0\\ \\mathrm{N\\,m^{-1}}</span><p>Thus <i>c=0.667 N s m<sup>−1</sup></i>, and</p><span class=\"fl-display\">k=15.0+(0.200)(30.0)^2=195\\ \\mathrm{N\\,m^{-1}}</span><p>Amplitude alone would provide only one equation for two unknown response components; phase supplies the second constraint. Reconstructing the phasor denominator checks the inference.</p>",
    "heading": "Worked Example 17 - Parameter inference from amplitude and phase",
    "kind": "example"
   },
   {
    "body": "<p>An isolated resonator has <i>Q<sub>int</sub>=500</i>. Coupling to a detector introduces an additional loss channel with <i>Q<sub>load</sub>=1000</i> when acting alone. Independent weak loss rates add:</p><span class=\"fl-display\">\\frac1{Q_{\\mathrm{total}}}=\\frac1{Q_{\\mathrm{int}}}+\\frac1{Q_{\\mathrm{load}}}</span><p>Therefore</p><span class=\"fl-display\">Q_{\\mathrm{total}}=\\frac1{1/500+1/1000}\\approx333</span><p>Attaching the detector broadens the resonance. This is not merely \"instrumental resolution\"; it is physical loading that changes the system being measured. Extrapolation to zero coupling or a calibrated loading model is needed to infer the unloaded value.</p>",
    "heading": "Worked Example 18 - Loaded and unloaded quality factor",
    "kind": "example"
   },
   {
    "heading": "Deepening studies",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Complex notation is efficient, but the underlying result should not depend on it. Write a real trial response</p><span class=\"fl-display\">x=a\\cos \\omega  t+b\\sin \\omega  t</span><p>Then</p><span class=\"fl-display\">\\dot x=-a\\omega \\sin \\omega  t+b\\omega \\cos \\omega  t</span><span class=\"fl-display\">\\ddot x=-a\\omega ^2\\cos \\omega  t-b\\omega ^2\\sin \\omega  t</span><p>Substitution into the damped equation and collection of cosine and sine coefficients gives</p><span class=\"fl-display\">(k-m\\omega ^2)a+c\\omega  b=F_0</span><span class=\"fl-display\">(k-m\\omega ^2)b-c\\omega  a=0</span><p>Solving the simultaneous equations yields</p><span class=\"fl-display\">a=\\frac{F_0(k-m\\omega ^2)}{(k-m\\omega ^2)^2+c^2\\omega ^2}</span><span class=\"fl-display\">b=\\frac{F_0c\\omega }{(k-m\\omega ^2)^2+c^2\\omega ^2}</span><p>Because <i>Acos(ω t-δ)=Acosδcosω t+Asinδsinω t</i>, the identifications are <i>a=Acosδ</i> and <i>b=Asinδ</i>. Squaring and adding recovers the amplitude formula; taking the quadrant-aware angle of <i>(a,b)</i> recovers the lag. This derivation explains the positive sine coefficient for a positive lag under the chosen real-time convention.</p><p>The real-coefficient route is useful for debugging a complex-sign disagreement. If two conventions seem to predict opposite lags, both should be converted to the same real <i>a</i> and <i>b</i>. A true physical disagreement remains; a notational disagreement vanishes.</p>",
    "heading": "Study 1 - Derive amplitude and phase without complex numbers"
   },
   {
    "body": "<p>Let <i>k-mω<sup>2</sup>=-30.0 N m<sup>−1</sup></i>, <i>cω=40.0 N m<sup>−1</sup></i>, and <i>F<sub>0</sub>=5.00 N</i>. The squared denominator is <i>2500 N<sup>2</sup> m<sup>−2</sup></i>. Therefore</p><span class=\"fl-display\">a=\\frac{(5.00)(-30.0)}{2500}=-0.0600\\ \\mathrm m</span><span class=\"fl-display\">b=\\frac{(5.00)(40.0)}{2500}=0.0800\\ \\mathrm m</span><p>The amplitude is <i>0.100 m</i>. Since <i>a&lt;0</i> and <i>b&gt;0</i>, the angle <i>δ</i> lies in quadrant II:</p><span class=\"fl-display\">\\delta =\\operatorname{atan2}(0.0800,-0.0600)=2.21\\ \\mathrm{rad}</span><p>The response is above resonance because the real dynamic stiffness is negative. A one-argument tangent of <i>b/a</i> would return a negative reference angle and must not be accepted without the sign audit.</p>",
    "heading": "Worked Example 19 - Reconstruct the real coefficients",
    "kind": "example"
   },
   {
    "body": "<p>For weakly damped free oscillation, mechanical energy decays approximately as</p><span class=\"fl-display\">E(t)=E_0e^{-2\\beta  t}</span><p>while displacement amplitude decays as <i>e<sup>−β t</sup></i>. Over one period <i>T≈2π/ω<sub>0</sub></i>, the small fractional energy loss is</p><span class=\"fl-display\">\\frac{\\Delta E}E\\approx 2\\beta  T=\\frac{4\\pi\\beta }{\\omega_0 }</span><p>Using <i>Q≈ω<sub>0</sub>/(2β)</i> gives</p><span class=\"fl-display\">\\frac{\\Delta E}E\\approx \\frac{2\\pi}Q</span><p>The approximation presumes this fraction is small. For <i>Q=10</i>, the estimate is <i>0.628</i>, which is not especially small; an exact exponential comparison is better. For <i>Q=1000</i>, the estimate is <i>0.00628</i>, and the weak-loss interpretation is excellent.</p><p>Quality factor is sometimes defined from stored energy and loss, sometimes from a fitted bandwidth, and sometimes from a decay time. These definitions agree for a simple lightly damped mode under compatible conventions. They can diverge when damping is strong, loss varies with frequency, multiple modes overlap, or the selected observable has an unusual numerator. A careful report says how <i>Q</i> was obtained.</p>",
    "heading": "Study 2 - Energy storage, loss, and the meaning of Q"
   },
   {
    "body": "<p>For <i>Q=20.0</i>, the weak-loss estimate gives <i>2π/Q=0.314</i>, or <i>31.4%</i>. Model the energy envelope as <i>E(t)=E<sub>0</sub></i><span class=\"fl-inline\">e^{-(\\omega_0 /Q)t}</span>. After one period <i>2π/ω<sub>0</sub></i>, the exact remaining fraction is</p><span class=\"fl-display\">\\frac{E(T)}{E_0}=e^{-2\\pi/Q}\\approx  e^{-0.314}\\approx 0.730</span><p>The exact loss is <i>27.0%</i>, not <i>31.4%</i>. The first-order estimate overstates loss because the energy decreases throughout the cycle. This example shows why \"high <i>Q</i>\" is not a decorative adjective: it states when linearized fractional-loss formulas are quantitatively reliable.</p>",
    "heading": "Worked Example 20 - Compare approximate and exact cycle loss",
    "kind": "example"
   },
   {
    "body": "<p>An amplitude ringdown falls by <i>e<sup>−1</sup></i> in <i>0.50 s</i>. Does the energy also fall by <i>e<sup>−1</sup></i> in that time?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. Energy is proportional to amplitude squared, so it falls by <i>e<sup>−2</sup></i> over the amplitude time constant under the simple exponential model.</p>"
   },
   {
    "body": "<p>The phrase \"half-power point\" is unambiguous only after power is defined. For a forced mechanical oscillator, dissipated power is proportional to <i>ω<sup>2</sup>A<sup>2</sup></i>, not merely <i>A<sup>2</sup></i>. The numerator's <i>ω<sup>2</sup></i> matters away from a narrow peak. A graph of displacement amplitude, velocity amplitude, acceleration amplitude, transmitted power, or stored energy may therefore have a different maximum or apparent width.</p><p>For high <i>Q</i>, <i>ω</i> varies little across the narrow line, so factors of <i>ω</i> in the numerator can be treated as nearly constant. This is why many line shapes converge to a familiar Lorentzian approximation near the center. Outside that regime, exact transfer functions should be fitted.</p><p>Widths can be quoted as full width at half maximum, half width at half maximum, full width at half power, or decay rate. A Lorentzian amplitude and its squared magnitude do not reach half of their maxima at the same offsets. Angular-frequency widths differ from ordinary-frequency widths by <i>2π</i>. Every reported width should carry a symbol, unit, response definition, and full-versus-half qualifier.</p>",
    "heading": "Study 3 - Width conventions and response numerators"
   },
   {
    "body": "<p>A resonance has <i>f<sub>0</sub>=12.000 kHz</i> and a full power width <i>Δ f=24.0 Hz</i>. Then</p><span class=\"fl-display\">Q=\\frac{12\\,000}{24.0}=500</span><p>The angular center and width are</p><span class=\"fl-display\">\\omega_0 =2\\pi(12\\,000)=7.540\\times10^4\\ \\mathrm{rad\\,s^{-1}}</span><span class=\"fl-display\">\\Delta \\omega =2\\pi(24.0)=151\\ \\mathrm{rad\\,s^{-1}}</span><p>Their ratio remains <i>500</i>. Dividing the angular center by a width still expressed in hertz would introduce a spurious factor of <i>2π</i>. If someone reports a half width of <i>12.0 Hz</i>, the same line is being described, but the formula must use the corresponding factor of two.</p>",
    "heading": "Worked Example 21 - Convert a frequency width carefully",
    "kind": "example"
   },
   {
    "body": "<p>The oscillator's phase changes most rapidly near resonance. For a narrow response, the derivative of phase with respect to angular frequency has units of time and is related to how long energy is stored. Measurement paths also contribute phase. A pure delay <i>τ<sub>d</sub></i> multiplies the transfer function by <span class=\"fl-inline\">e^{-i\\omega\\tau_d}</span>, so</p><span class=\"fl-display\">\\phi _{\\mathrm{meas}}=\\phi _{\\mathrm{device}}-\\omega \\tau _d</span><p>The delay term is broadly linear in <i>ω</i>; the resonator's phase rotation is localized. Fitting both allows the two to be separated, provided the measured band extends far enough beyond the resonance. An arbitrary constant phase offset may come from reference definition, while a slope comes from delay.</p><p>Phase unwrapping is needed when a plotted principal angle jumps by <i>2π</i>. Unwrapping should remove representation discontinuities, not erase a genuine sharp feature. The safest method compares neighboring complex points and preserves continuous rotation unless the signal magnitude is too close to zero for phase to be reliable.</p>",
    "heading": "Study 4 - Exact phase and group delay"
   },
   {
    "body": "<p>Why can phase uncertainty grow where response amplitude is extremely small?</p>",
    "heading": "Concept Check 9",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Noise then dominates both quadratures, so their angle becomes poorly determined even if each sensor's absolute noise remains constant.</p>"
   },
   {
    "body": "<p>The half-power roots of a series RLC circuit are not symmetrically spaced about <i>ω<sub>0</sub></i> on a linear frequency axis unless the resonance is narrow. They do satisfy two exact identities. From the roots</p><span class=\"fl-display\">\\omega _\\pm=\\frac{\\sqrt{R^2+4L/C}\\pm R}{2L}</span><p>with the lower root using the minus sign, one finds</p><span class=\"fl-display\">\\omega _+\\omega _-=\\frac1{LC}=\\omega_0 ^2</span><p>and</p><span class=\"fl-display\">\\omega _+-\\omega _-=\\frac RL</span><p>Thus the geometric mean, not the arithmetic mean, equals the resonance frequency exactly. On a logarithmic frequency axis, reciprocal offsets around <i>ω<sub>0</sub></i> appear symmetric.</p><p>The current resonance of an ideal series circuit occurs exactly at reactance cancellation. If the observable is capacitor voltage, however, its numerator includes <i>1/(ω C)</i>, and its peak may shift. This mirrors the mechanical distinction between displacement and velocity response.</p>",
    "heading": "Study 5 - Exact series RLC identities"
   },
   {
    "body": "<p>Suppose <i>R/L=60.0 rad s<sup>−1</sup></i> and <i>ω<sub>0</sub>=300 rad s<sup>−1</sup></i>. Let <i>ω<sub>+</sub>-ω<sub>-</sub>=60.0</i> and <i>ω<sub>+</sub>ω<sub>-</sub>=90 000</i>. Substituting <i>ω<sub>+</sub>=ω<sub>-</sub>+60.0</i> gives</p><span class=\"fl-display\">\\omega _-^2+60.0\\omega _--90\\,000=0</span><p>The positive solution is <i>271.5 rad s<sup>−1</sup></i>, and the upper root is <i>331.5 rad s<sup>−1</sup></i>. Their arithmetic mean is <i>301.5</i>, not <i>300</i>, while their geometric mean is <i>300</i>. The modest asymmetry is consistent with <i>Q=300/60=5</i>; it would shrink for a larger <i>Q</i>.</p>",
    "heading": "Worked Example 22 - Check asymmetric half-power roots",
    "kind": "example"
   },
   {
    "body": "<p>An ideal voltage source has zero internal impedance, but a laboratory generator commonly has a specified output resistance. If this resistance is in series with the resonator, it adds to <i>R</i>, lowers current, broadens the line, and reduces <i>Q</i>. A voltage probe has finite capacitance and resistance; connected at a sensitive node, it can shift both <i>ω<sub>0</sub></i> and loss. A mechanical displacement sensor may add mass, stiffness, or drag.</p><p>There are therefore two different \"instrument\" effects. Instrumental resolution changes how the response is represented or estimated after it exists. Loading changes the differential equation and the actual response. Some apparatus does both. A useful check varies coupling or uses sensors with different input impedance. If the center or ringdown changes, loading is physical.</p><p>For independent weak loss channels,</p><span class=\"fl-display\">\\frac1{Q_{\\mathrm{loaded}}}=\\frac1{Q_1}+\\frac1{Q_2}+\\cdots</span><p>This rate addition resembles parallel conductances rather than direct addition of quality factors. The smallest <i>Q</i>, representing the strongest loss channel, tends to dominate.</p>",
    "heading": "Study 6 - Source and detector loading"
   },
   {
    "body": "<p>A nominal resonator has <i>L=10.0 mH</i>, <i>C=1.00 μF</i>, and internal <i>R=2.00 Ω</i>. Its resonance is</p><span class=\"fl-display\">\\omega_0 =10\\,000\\ \\mathrm{rad\\,s^{-1}}</span><p>and its intrinsic series <i>Q</i> is</p><span class=\"fl-display\">Q_i=\\frac{\\omega_0  L}R=\\frac{(10\\,000)(0.0100)}{2.00}=50.0</span><p>A generator adds <i>5.00 Ω</i> in series, so total resistance is <i>7.00 Ω</i> and loaded <i>Q</i> is <i>14.3</i>. The response broadens by a factor of <i>50.0/14.3=3.50</i>, and resonant current at fixed source voltage falls by the same resistance ratio. Ignoring source impedance would badly misidentify component loss.</p>",
    "heading": "Worked Example 23 - Include generator resistance",
    "kind": "example"
   },
   {
    "body": "<p>The linear response assumes force proportional to displacement, damping proportional to velocity, and parameter values independent of amplitude. A cubic stiffness correction produces an amplitude-dependent frequency; the peak may bend toward higher frequency for stiffening behavior or lower frequency for softening behavior. At sufficiently strong drive, multiple steady solutions and jump phenomena can occur. A fast sweep can mimic hysteresis through transients, so settling tests remain essential before a nonlinear interpretation.</p><p>Nonlinear damping changes peak height and width with amplitude. Contact friction can produce harmonics not present in the drive. Sensor saturation can flatten a peak without changing the physical oscillator. Distinguish these cases by recording the time waveform, harmonic spectrum, normalized fundamental response, phase, and actuator output at several drive levels.</p><p>A linear model is still valuable near a working point. Its parameters become small-signal quantities and can be tracked as environment changes. The correct response to nonlinearity is not to discard resonance theory but to state its operating range and add the smallest justified extension.</p>",
    "heading": "Study 7 - Nonlinear resonance boundaries"
   },
   {
    "body": "<p>A peak becomes flatter at high generator settings. What should be checked before concluding that damping increased?</p>",
    "heading": "Concept Check 10",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Verify delivered force, sensor range, heating, settling, harmonic distortion, and amplitude-dependent frequency shift. Several mechanisms can flatten a sampled peak.</p>"
   },
   {
    "body": "<p>When modes overlap, the response is a coherent complex sum,</p><span class=\"fl-display\">\\chi(\\omega )=\\sum_j\\frac{g_j}{k_j-m_j\\omega ^2+ic_j\\omega }+\\chi_{\\mathrm{background}}(\\omega )</span><p>where the coupling coefficients <i>g<sub>j</sub></i> may be positive, negative, or complex depending on drive and readout geometry. Amplitudes do not simply add. Interference can create shoulders, asymmetric lines, or even a response zero between modes.</p><p>A single-mode amplitude-only fit may interpret this structure as unusual damping. Phase usually exposes the problem because each pole produces a characteristic rotation and a response zero contributes another rapid change. Moving the actuator or detector changes coupling coefficients while leaving true mode frequencies nearly fixed, providing an experimental diagnostic.</p><p>Degenerate or nearly degenerate modes require special care. Symmetry breaking can split them. Environmental drift can move them through one another. A reported linewidth that actually covers two unresolved peaks is not the decay width of either mode.</p>",
    "heading": "Study 8 - Multiple modes and interference"
   },
   {
    "body": "<p>Consider two idealized equal-strength terms at a frequency exactly between two narrow modes, with real contributions <i>+G/Δ</i> and <i>-G/Δ</i>. Their sum can vanish even though each modal response is large. Adding small damping makes the cancellation incomplete and phase sensitive. A detector placed elsewhere may reverse one coupling sign and turn the dip into a peak.</p><p>The reasonableness check is conservation of linear superposition: a zero in one readout does not mean the structure stores no energy. It means the chosen drive-detector path has destructive interference.</p>",
    "heading": "Worked Example 24 - Coupling sign and a response zero",
    "kind": "example"
   },
   {
    "body": "<p>Recording a sinusoid for a finite duration multiplies the infinite signal by a time window. In frequency space, multiplication becomes convolution with the window transform. A rectangular observation window produces a sinc-like instrumental response with a characteristic width of order <i>1/T<sub>obs</sub></i>. Tapered windows suppress sidelobes but broaden the central lobe. There is no window that provides infinite resolution from finite time.</p><p>This effect is distinct from the resonator's natural decay, although both involve time-frequency tradeoffs. Extending the observation narrows a window-limited line. It cannot make a genuinely lifetime-limited line narrower once instrumental width is negligible. Measuring width versus observation time is therefore diagnostic.</p><p>Frequency step size also matters. A finely resolved analyzer cannot recover a peak skipped by a coarse commanded sweep. Source frequency noise can broaden the effective drive. Trigger jitter can blur phase. Instrumental broadening is a property of the full acquisition protocol, not just a specification printed on one box.</p>",
    "heading": "Study 9 - From finite observation to instrumental width"
   },
   {
    "body": "<p>Natural linewidth is one homogeneous mechanism: finite intrinsic lifetime or coherence affects every identically prepared member. Collisions, homogeneous field fluctuations, or other dephasing can also broaden every member without being the irreducible natural lifetime width. Thus \"homogeneous\" should not automatically be replaced by \"natural.\"</p><p>Inhomogeneous broadening is often reversible or refocusable in ways homogeneous decay is not. Selecting a narrow subensemble, improving field uniformity, cooling a velocity distribution, or using echo techniques can reveal a narrower homogeneous response. The precise method depends on the system, and no one intervention works universally.</p><p>Observed profiles may be Voigt-like combinations of Lorentzian and Gaussian contributions. Their full widths do not generally add or combine by a single elementary rule. Fitting requires adequate signal-to-noise, a calibrated instrument response, and a justified line model. Reporting an \"intrinsic width\" without these checks gives a number more precise than the inference.</p>",
    "heading": "Study 10 - Natural and homogeneous are related, not identical labels"
   },
   {
    "body": "<p>Noise in amplitude does not translate uniformly into frequency uncertainty. Near a steep response slope, a small amplitude error may imply a small frequency error; at a flat peak top, the same noise gives a poorly located maximum. Phase often has a steep, monotonic crossing near resonance and can improve center estimates, provided delay is calibrated.</p><p>Fitted center and width are correlated. A wrong background model can shift both. Repeated sweeps quantify short-term repeatability but not necessarily calibration bias. A complete uncertainty statement may include frequency-reference accuracy, fit covariance, repeat scatter, temperature drift, drive dependence, loading correction, and model selection.</p><p>Do not report a fitted <i>Q</i> with six significant figures merely because software returns them. Compare alternative fit ranges, remove points systematically, examine residuals, and quote precision supported by stability under reasonable analysis choices.</p>",
    "heading": "Study 11 - Uncertainty in center and width"
   },
   {
    "body": "<p>When confronting an unfamiliar peak, ask these questions in order:</p><ul><li>What variable is driven, and what variable is observed?</li><li>What real convention defines amplitude and phase?</li><li>Which forms store energy, and which channels remove it?</li><li>Is the response steady, or does it include a transient?</li><li>Is the peak position expected for this particular numerator and denominator?</li><li>Does response scale linearly with drive?</li><li>Are other modes or backgrounds coherent with the signal?</li><li>Does changing drive or detector geometry alter coupling?</li><li>Does changing detector coupling alter the physical decay?</li><li>Does changing resolution, window, or step size alter the recorded width?</li><li>Do individual members and ensembles show the same width?</li><li>Which width and frequency convention is being reported?</li></ul><p>This sequence prevents the most common category errors. It separates representation from observation, mode existence from coupling, intrinsic loss from loading, ensemble variation from lifetime, and physical width from instrumental blur. The same protocol applies to a vibrating beam, an RLC circuit, an acoustic cavity, or a spectroscopic transition.</p>",
    "heading": "Study 12 - A resonance reasoning protocol"
   },
   {
    "body": "<p>Imagine an unknown device driven by a sinusoidal force. A coarse scan shows a peak near <i>80 Hz</i>. The largest recorded displacement occurs at <i>79.6 Hz</i>; average input power peaks at <i>80.0 Hz</i>; half-power points are <i>78.0</i> and <i>82.0 Hz</i>. This pattern is compatible with a damped oscillator: the displacement peak is slightly lower than the power center, and</p><span class=\"fl-display\">Q=\\frac{80.0}{82.0-78.0}=20.0</span><p>The weak-loss estimate gives an energy-loss fraction per cycle of <i>2π/Q≈0.314</i>. Because that fraction is not tiny, the exact response and decay should be fitted before quoting precision better than several percent.</p><p>Now suppose upward and downward sweeps disagree when the wait is <i>0.05 s</i> but agree when the wait is <i>0.50 s</i>. This dependence favors transient memory over genuine steady hysteresis. If disagreement persisted after many measured decay times and grew with drive amplitude, nonlinear stiffness or heating would become more plausible. The protocol changes one variable at a time rather than assigning a mechanism from the graph's appearance.</p><p>The phase curve contains an extra nearly linear slope. A through-path calibration finds a delay of <i>120 μs</i>. At <i>80 Hz</i>, this delay contributes phase</p><span class=\"fl-display\">\\omega \\tau _d=2\\pi(80)(120\\times10^{-6})=0.0603\\ \\mathrm{rad}</span><p>Subtracting it is small but necessary if the desired phase uncertainty is <i>0.01 rad</i>. After correction, the displacement lag crosses near <i>π/2</i> at the power center, consistent with the viscous model.</p><p>Next, attaching a heavier sensor broadens the half-power width from <i>4.0</i> to <i>5.5 Hz</i> and lowers the ringdown time. This is physical loading. By contrast, changing analyzer resolution from <i>0.5</i> to <i>0.1 Hz</i> leaves center and ringdown unchanged but makes a fitted width shift slightly from <i>4.2</i> to <i>4.0 Hz</i>; that smaller change is instrumental broadening. Both involve the apparatus, but only one changes the resonator dynamics.</p><p>Finally, moving the actuator reveals a second weak peak at <i>83 Hz</i>. The first drive position lay near a coupling cancellation for that mode. The original single-mode residual had a small shoulder that can now be explained. A two-mode complex fit should be compared with the single-mode fit on repeated or held-out data. If the second peak position stays fixed while its strength changes with actuator location, modal coupling is the likely cause.</p><p>This capstone illustrates the order of inference. Begin with the response variable and convention; estimate center and width; test settling; calibrate delay; vary loading and resolution separately; alter spatial coupling; then increase model complexity. Each intervention answers one physical question. A resonance curve becomes trustworthy not because it is smooth, but because alternative explanations have been made experimentally distinguishable.</p>",
    "heading": "Study 13 - Capstone case: characterize an unknown resonator"
   },
   {
    "body": "<p>In the capstone case, why should the <i>83 Hz</i> shoulder not be called inhomogeneous broadening?</p>",
    "heading": "Concept Check 11",
    "kind": "check",
    "answer": "<p><b>Answer:</b> It behaves as a second coherent mode whose coupling changes with actuator location. Inhomogeneous broadening refers to a distribution of resonance centers across an ensemble, not simply any extra structure near a line.</p>"
   },
   {
    "body": "<p>A concise technical report should make the result reproducible. State the fitted observable, drive reference, complex convention, frequency unit, amplitude convention, and whether the reported width is full or half. Give the model equation and name parameters that were fixed, calibrated, or fitted. Report the sweep range, step spacing, settling criterion, number of repeats, and drive level. Include both amplitude and phase plots when available, with residuals on a scale that makes systematic structure visible.</p><p>A numerical line might read: \"The calibrated force-to-displacement power response was centered at <i>f<sub>0</sub>=(80.02±0.03) Hz</i>, with full half-power width <i>Δ f=(4.06±0.10) Hz</i> and loaded <i>Q=19.7±0.5</i>.\" The words \"force-to-displacement,\" \"power response,\" \"full,\" and \"loaded\" prevent several ambiguities. The uncertainty should include repeatability and the sensitivity to delay correction, fit range, and background model, not just software covariance.</p><p>For a spectral line, add whether the value is raw or instrument-corrected, individual or ensemble, and homogeneous, inhomogeneous, or merely observed. If a lifetime is inferred, display the exact relation and width convention. For a circuit, say whether voltages and currents are peak or rms and whether source resistance is included. For a mechanical device, say whether sensor mass or damping was corrected.</p><p>The final paragraph should state limitations. Examples include a single-mode approximation, weak-loss bandwidth relation, assumed viscous damping, finite drive range, unresolved nearby modes, or incomplete separation of line-shape components. Limitations are not admissions of failure; they define where the reported inference is supported. A result that names its boundary is more useful than a longer decimal without one.</p><p>Archive the complex data, not only the plotted magnitude. Future analysts can then change delay calibration, background model, width convention, or mode count without repeating the experiment. Preserve raw frequency, force quadratures, response quadratures, timestamps, drive settings, environmental readings, and calibration metadata. A magnitude-only export permanently discards phase evidence that could distinguish damping, delay, coupling, and interference.</p><p>Finally, record null results. A mode not seen under one geometry, a width unchanged under finer resolution, or a peak unchanged with lower detector coupling constrains explanations. When controls and null results are reported beside the main peak, another reader can judge which interpretations were actually tested.</p><p>That complete evidence trail also makes later comparisons meaningful: a changed center, width, phase, or <i>Q</i> can be attributed to the specimen only when conventions, loading, resolution, drive level, and settling protocol remain traceable.</p>",
    "heading": "Study 14 - Communicating a resonance result"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 25,
  "groups": [
   {
    "body": "<p>That statement belongs only to an ideal undamped, linear, eternally driven model at exact frequency match. Any positive viscous damping gives a finite steady amplitude. Real systems also have finite time, limited drive, nonlinear response, and failure thresholds. Repair the claim by naming the model and the measured response.</p>",
    "heading": "\"At resonance the amplitude is infinite\""
   },
   {
    "body": "<p>The displacement peak of a damped oscillator lies below <i>ω<sub>0</sub></i>, while velocity and absorbed-power peaks occur at <i>ω<sub>0</sub></i> in the standard viscous model. Other damping laws and response definitions can shift peaks. Repair the statement by specifying which transfer function is maximized.</p>",
    "heading": "\"Resonance always occurs exactly at the natural frequency\""
   },
   {
    "body": "<p>The ratio <i>cω/(k-mω<sup>2</sup>)</i> does not by itself identify the quadrant. Above <i>ω<sub>0</sub></i>, the real denominator part is negative and the lag must lie between <i>π/2</i> and <i>π</i>. Use a two-argument angle or inspect signs.</p>",
    "heading": "\"Phase is obtained from an ordinary inverse tangent\""
   },
   {
    "body": "<p>High <i>Q</i> gives narrow selectivity and large buildup under suitable coupling, but it also gives long settling, narrow bandwidth, sensitivity to drift, and possible overvoltage or stress. The optimal <i>Q</i> is application-specific.</p>",
    "heading": "\"High Q is always better\""
   },
   {
    "body": "<p>A wide line may be inhomogeneously broadened or limited by instrument resolution, source linewidth, finite observation time, or unresolved neighboring modes. Test instrument settings, individual members, time-domain decay, and environmental dependence before assigning a lifetime.</p>",
    "heading": "\"A wide measured line proves a short natural lifetime\""
   },
   {
    "body": "<p>The complex quantity is a representation. A real instrument returns a defined projection, amplitude, power, or demodulated pair. State the convention and calibration that connect the phasor to the observable.</p>",
    "heading": "\"The complex current or displacement is what the meter reads\""
   },
   {
    "body": "<ul><li>A real harmonic signal can be represented as the real part of a rotating complex amplitude.</li><li>Taking the real part preserves a solution because the governing equation is linear with real coefficients; a nonlinear term such as <i>x<sup>2</sup></i> couples the two quadratures and defeats that shortcut.</li><li>Differentiation multiplies a harmonic phasor by <i>iω</i>.</li><li>A transfer function's magnitude gives gain and its argument gives phase.</li><li>The damped driven oscillator has complex dynamic stiffness <i>k-mω<sup>2</sup>+icω</i>.</li><li>Low-frequency displacement follows the drive; high-frequency displacement is small and nearly opposite.</li><li>Damping makes the response finite and determines width and settling time.</li><li>For <i>e<sup>iω t</sup></i>, the weak-damping denominator near resonance is <i>2mω<sub>0</sub>(ω<sub>0</sub>-ω+iγ/2)</i>, giving full half-power width <i>γ=c/m</i>.</li><li>Displacement, velocity, and power resonance need not peak at exactly the same frequency.</li><li>Average steady input power equals average dissipative loss.</li><li>In a series RLC circuit, inductive and capacitive reactances cancel at current resonance.</li><li>The series-circuit bandwidth is <i>R/L</i>, and <i>Q=ω<sub>0</sub>L/R</i>.</li><li>Resonant response also depends on spatial coupling and observation.</li><li>The lecture's atmospheric, infrared-crystal, magnetic, nuclear, Mössbauer, and particle examples use different scan variables but share the logic of detuning, coupling, loss, and observed response.</li><li>Natural linewidth reflects intrinsic finite coherence or lifetime; inhomogeneous broadening reflects a distribution of centers; instrumental broadening reflects the measurement chain.</li><li>A reliable resonance measurement uses adequate settling, calibrated drive, amplitude and phase, repeat sweeps, uncertainty, and residual inspection.</li></ul>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">x(t)=\\Re[Xe^{i\\omega  t}],\\quad \\frac d{dt}\\leftrightarrow i\\omega</span><span class=\"fl-display\">m\\ddot x+c\\dot x+kx=F_0\\cos \\omega  t</span><span class=\"fl-display\">X=\\frac{F_0}{k-m\\omega ^2+ic\\omega }</span><span class=\"fl-display\">\\gamma =\\frac cm,\\quad  X\\approx \\frac{\\mathcal F}{2m\\omega_0 (\\omega_0 -\\omega +i\\gamma /2)}\\quad (\\gamma \\ll\\omega_0 ,\\omega \\approx \\omega_0 )</span><span class=\"fl-display\">A=\\frac{F_0}{\\sqrt{(k-m\\omega ^2)^2+(c\\omega )^2}}</span><span class=\"fl-display\">\\delta =\\operatorname{atan2}(c\\omega ,k-m\\omega ^2)</span><span class=\"fl-display\">\\omega_0 =\\sqrt{\\frac km},\\quad \\omega _{\\mathrm{peak}}=\\sqrt{\\omega_0 ^2-2\\beta ^2},\\quad \\beta =\\frac c{2m}</span><span class=\"fl-display\">\\langle P\\rangle=\\frac12 F_0A\\omega \\sin \\delta =\\frac12 c\\omega ^2A^2</span><span class=\"fl-display\">\\Delta \\omega \\approx \\frac cm,\\quad  Q\\approx \\frac{m\\omega_0 }c</span><span class=\"fl-display\">Z=R+i\\left(\\omega  L-\\frac1{\\omega  C}\\right)</span><span class=\"fl-display\">I_0=\\frac{V_0}{|Z|},\\quad \\omega_0 =\\frac1{\\sqrt{LC}}</span><span class=\"fl-display\">\\Delta \\omega =\\frac RL,\\quad  Q=\\frac{\\omega_0  L}R=\\frac1{\\omega_0  RC}</span>",
    "heading": "Formula sheet",
    "major": true
   },
   {
    "body": "<ul><li><b>Bandwidth:</b> Separation of specified response points, commonly the two half-power frequencies.</li><li><b>Complex amplitude:</b> Frequency-domain number encoding amplitude and phase under a stated time convention.</li><li><b>Coupling:</b> Strength with which a drive excites or a detector observes a mode.</li><li><b>Damping:</b> Mechanism that removes organized oscillation energy.</li><li><b>Dynamic stiffness:</b> Complex factor relating displacement phasor to force phasor.</li><li><b>Half-power point:</b> Frequency where absorbed power is half its maximum under the stated response definition.</li><li><b>Homogeneous broadening:</b> Width mechanism acting similarly on each member of an ensemble.</li><li><b>Impedance:</b> Complex ratio of voltage phasor to current phasor.</li><li><b>Inhomogeneous broadening:</b> Ensemble width from a distribution of resonance centers or environments.</li><li><b>Instrumental broadening:</b> Apparent width contributed by finite measurement resolution or protocol.</li><li><b>Natural linewidth:</b> Intrinsic lifetime- or coherence-limited homogeneous width.</li><li><b>Near-resonance approximation:</b> Weak-damping form obtained by expanding the exact response about <i>ω<sub>0</sub></i>.</li><li><b>Normal mode:</b> Independent small-oscillation pattern of a linearized coupled system.</li><li><b>Phasor:</b> Complex amplitude representing a sinusoid at a fixed frequency.</li><li><b>Quality factor:</b> Dimensionless measure of resonance sharpness or inverse fractional loss.</li><li><b>Reactance:</b> Imaginary part of impedance associated with energy storage.</li><li><b>Resonance:</b> Frequency-selective response associated with stored-energy exchange and coupling.</li><li><b>Ringdown:</b> Decaying free response after a drive is removed.</li><li><b>Steady state:</b> Driven response remaining after transients become negligible.</li><li><b>Susceptibility:</b> Complex response per unit generalized drive.</li><li><b>Transient:</b> Initial-condition-dependent part that decays in a stable damped system.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
