Feynman.add('1-25', 'lessons', [
 {
  "id": "1",
  "title": "Linear differential equations",
  "page": 4,
  "groups": [
   {
    "body": "<p>A driven damped oscillator may be written</p><span class=\"fl-display\">m\\ddot x+b\\dot x+kx=F(t)</span><p>where <i>m</i> is mass, <i>b</i> is a viscous damping coefficient, <i>k</i> is spring stiffness, and <i>F(t)</i> is the applied force. It is often useful to collect the operations performed on <i>x</i> into an operator,</p><span class=\"fl-display\">\\mathcal L[x]=m\\frac{d^2x}{dt^2}+b\\frac{dx}{dt}+kx</span><p>The equation becomes simply</p><span class=\"fl-display\">\\mathcal L[x]=F(t)</span><p>An operator accepts an entire function and returns another function. It is not an ordinary number-valued function of a single numerical variable. The notation prevents the essential pattern from being buried under repeated derivatives.</p><p>The operator is linear because, for any functions <i>x<sub>1</sub></i> and <i>x<sub>2</sub></i>, and constants <i>a,c</i>,</p><span class=\"fl-display\">\\mathcal L[ax_1+cx_2]=a\\mathcal L[x_1]+c\\mathcal L[x_2]</span><p>This combines two tests: <b>additivity</b>,</p><span class=\"fl-display\">\\mathcal L[x_1+x_2]=\\mathcal L[x_1]+\\mathcal L[x_2]</span><p>and <b>homogeneity under constant scaling</b>,</p><span class=\"fl-display\">\\mathcal L[ax_1]=a\\mathcal L[x_1]</span><p>Derivatives distribute over addition and constant multiplication, so every term above passes both tests. The coefficients may depend on time and the equation can still be linear, provided they do not depend on <i>x</i> or its derivatives. For example,</p><span class=\"fl-display\">m(t)\\ddot x+b(t)\\dot x+k(t)x=F(t)</span><p>is linear in <i>x</i>, though it is not time invariant. In contrast, <i>x<sup>2</sup></i>, <i>sin x</i>, <span class=\"fl-inline\">\\dot x\\,x</span>, and a coefficient such as <i>k(x)</i> generally destroy linearity.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-25T-05-22.webp\" alt=\"A linear operator preserves scaling and addition · x, y · inputs · L · linear operator · Lx, Ly · outputs · L(ax + by) = aL(x) + bL(y)\"></button><figcaption>A linear operator maps scaled and added inputs to equally scaled and added outputs, while a nonlinear element breaks the parallelogram.</figcaption></figure>",
    "heading": "The oscillator as an operator equation"
   },
   {
    "body": "<p>Consider</p><span class=\"fl-display\">\\mathcal A[x]=3\\ddot x+2t\\dot x+5x,\\quad \\mathcal B[x]=3\\ddot x+2x^2,\\quad \\mathcal C[x]=3\\ddot x+2\\dot x+5</span><p>For constants (a,c), direct distribution gives</p><span class=\"fl-display\">\\mathcal A[ax_1+cx_2]=a\\mathcal A[x_1]+c\\mathcal A[x_2]</span><p>The time-dependent coefficient <i>2t</i> does not harm linearity, so <i>A</i> is linear.</p><p>For <i>B</i>,</p><span class=\"fl-display\">(ax_1+cx_2)^2=a^2x_1^2+2acx_1x_2+c^2x_2^2</span><p>which is not <i>a x<sub>1</sub><sup>2</sup>+c x<sub>2</sub><sup>2</sup></i>; therefore <i>B</i> is nonlinear.</p><p>Finally, <i>C[0]=5</i>, whereas every linear operator must map zero to zero. Thus <i>C</i> is not a linear operator as written. The differential equation <i>C[x]=F</i> can be rearranged as <span class=\"fl-inline\">3\\ddot x+2\\dot x=F-5</span>; the operator on the left is then linear, while the constant belongs to the input. The quick zero-input test catches the issue without lengthy algebra.</p>",
    "heading": "Worked Example 1 - Test three operators",
    "kind": "example"
   },
   {
    "body": "<p>The homogeneous or free equation is</p><span class=\"fl-display\">\\mathcal L[x_h]=0</span><p>If <i>x<sub>1</sub></i> is a solution, then <i>a x<sub>1</sub></i> is also a solution because</p><span class=\"fl-display\">\\mathcal L[ax_1]=a\\mathcal L[x_1]=0</span><p>If <i>x<sub>1</sub></i> and <i>x<sub>2</sub></i> are solutions, their sum is a solution:</p><span class=\"fl-display\">\\mathcal L[x_1+x_2]=0+0=0</span><p>Consequently every linear combination <i>C<sub>1</sub>x<sub>1</sub>+C<sub>2</sub>x<sub>2</sub></i> is a homogeneous solution. For a second-order equation, two independent solutions normally span the solution space. \"Independent\" means that one cannot be made from the other by multiplying by a constant. Two adjustable constants are needed because two initial data, usually <i>x(0)</i> and <span class=\"fl-inline\">\\dot x(0)</span>, are needed to specify the motion.</p><p>For the undamped oscillator,</p><span class=\"fl-display\">\\ddot x+\\omega_0 ^2x=0</span><p>the functions <i>cosω<sub>0</sub>t</i> and <i>sinω<sub>0</sub>t</i> are independent, so</p><span class=\"fl-display\">x_h(t)=C_1\\cos \\omega_0  t+C_2\\sin \\omega_0  t</span><p>Although <span class=\"fl-inline\">e^{i\\omega_0 t}</span> and <span class=\"fl-inline\">e^{-i\\omega_0 t}</span> provide another independent pair, a physical displacement is real. The two bases are equivalent ways of representing the same two-dimensional solution space.</p>",
    "heading": "Homogeneous solutions and their linear combinations"
   },
   {
    "body": "<p>An ideal oscillator has <i>ω<sub>0</sub>=4.00 rad s<sup>−1</sup></i>, <i>x(0)=0.0300 m</i>, and <i>v(0)=-0.0800 m s<sup>−1</sup></i>. Start with</p><span class=\"fl-display\">x=C_1\\cos 4t+C_2\\sin 4t</span><p>At <i>t=0</i>, <i>C<sub>1</sub>=0.0300 m</i>. Differentiating,</p><span class=\"fl-display\">v=-4C_1\\sin 4t+4C_2\\cos 4t</span><p>so <i>4C<sub>2</sub>=-0.0800 m s<sup>−1</sup></i> and <i>C<sub>2</sub>=-0.0200 m</i>. Therefore</p><span class=\"fl-display\">x(t)=(0.0300\\ \\mathrm m)\\cos (4.00t)-(0.0200\\ \\mathrm m)\\sin (4.00t)</span><p>The amplitude is</p><span class=\"fl-display\">A=\\sqrt{C_1^2+C_2^2}=0.0361\\ \\mathrm m</span><p>Checking at <i>t=0</i> reproduces both stated initial conditions. The coefficients have length units, and the trigonometric arguments are dimensionless because angular frequency multiplies time.</p>",
    "heading": "Worked Example 2 - Build a free solution from initial data",
    "kind": "example"
   },
   {
    "body": "<p>Suppose a particular function <i>x<sub>p</sub></i> satisfies</p><span class=\"fl-display\">\\mathcal L[x_p]=F(t)</span><p>Adding any homogeneous solution leaves the same input:</p><span class=\"fl-display\">\\mathcal L[x_p+x_h]=F(t)+0=F(t)</span><p>Thus the complete solution is</p><span class=\"fl-display\">x(t)=x_p(t)+x_h(t)</span><p>For a damped system, the homogeneous part usually decays and is called a <b>transient</b>. The particular response maintained by a continuing periodic input is the <b>forced steady response</b>. Initial conditions select the transient coefficients; the input selects a particular response. The full motion immediately after switching generally contains both.</p><p>\"Steady state is unique\" requires qualifications. In a stable damped system, differences between solutions with the same input decay. In an undamped resonant system, they need not. In an unstable system, a homogeneous difference may grow. The long-time uniqueness statement therefore relies on the homogeneous dynamics being stable.</p>",
    "heading": "Particular solutions, transients, and the complete response"
   },
   {
    "body": "<p>An undamped oscillator satisfies</p><span class=\"fl-display\">\\ddot x+9x=8\\cos  t</span><p>and begins at rest at equilibrium. Try <i>x<sub>p</sub>=Acos t</i>. Substitution gives</p><span class=\"fl-display\">(-A+9A)\\cos  t=8\\cos  t</span><p>so <i>A=1</i> and <i>x<sub>p</sub>=cos t</i>. This particular solution alone has <i>x<sub>p</sub>(0)=1</i>, inconsistent with <i>x(0)=0</i>. The homogeneous solution is</p><span class=\"fl-display\">x_h=C\\cos 3t+D\\sin 3t</span><p>The initial displacement gives <i>1+C=0</i>, so <i>C=-1</i>. The initial velocity gives <i>3D=0</i>, so <i>D=0</i>. Hence</p><span class=\"fl-display\">x(t)=\\cos  t-\\cos 3t</span><p>Direct substitution returns <i>8cos t</i>, and both initial conditions are satisfied. The example shows why \"find the sinusoidal forced response\" and \"solve the initial-value problem\" are different instructions.</p>",
    "heading": "Worked Example 3 - Add the transient needed at switch-on",
    "kind": "example"
   },
   {
    "body": "<p>If <i>x<sub>1</sub></i> and <i>x<sub>2</sub></i> solve the same nonzero-input equation <i>L[x]=F</i>, is <i>x<sub>1</sub>+x<sub>2</sub></i> also a solution for input <i>F</i>?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Generally no. It solves the equation for <i>2F</i>. However, <i>x<sub>1</sub>-x<sub>2</sub></i> solves the homogeneous equation because the two input terms cancel.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Superposition of solutions",
  "page": 8,
  "groups": [
   {
    "body": "<p>Suppose</p><span class=\"fl-display\">\\mathcal L[x_a]=F_a(t),\\quad \\mathcal L[x_b]=F_b(t)</span><p>Linearity immediately gives</p><span class=\"fl-display\">\\mathcal L[x_a+x_b]=F_a+F_b</span><p>More generally, if <i>F=Σ<sub>j</sub> c<sub>j</sub>F<sub>j</sub></i>, then</p><span class=\"fl-display\">x=\\sum_jc_jx_j</span><p>is a response, subject to consistently treated initial conditions. This is the principle of superposition. It allows a difficult input to be broken into convenient pieces, each piece solved separately, and the results recombined.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-25T-09-15.webp\" alt=\"Two valid responses add to another valid response x1 · x2 · x1 + x2\"></button><figcaption>Separate responses to two inputs add point by point to make the response to the combined input.</figcaption></figure><p>Superposition is not a claim that parts do not interact in nature. It is a mathematical property of the chosen model over the range being used. A real amplifier may be nearly linear for small signals but clip at large amplitude; a spring may obey Hooke's law for small extensions but not near failure. When nonlinear terms matter, added inputs can produce new frequencies and cross-terms that are absent from the separate responses.</p>",
    "heading": "Superposition of inputs"
   },
   {
    "body": "<p><b>Problem.</b> Find a particular motion of a unit-mass oscillator driven by two frequencies,</p><span class=\"fl-display\">\\ddot x+4x=3\\cos  t+5\\cos 4t</span><p><b>Solution.</b> For a term <span class=\"fl-inline\">A\\cos\\omega t</span>, the second derivative multiplies that term by <span class=\"fl-inline\">-\\omega^2</span>. Adding <span class=\"fl-inline\">4x</span> therefore multiplies it by <span class=\"fl-inline\">4-\\omega^2</span>. At <span class=\"fl-inline\">\\omega=1</span>, matching the coefficient of <span class=\"fl-inline\">\\cos t</span> gives</p><span class=\"fl-display\">(-1+4)A=3,\\quad  A=1</span><p>At <span class=\"fl-inline\">\\omega=4</span>, matching <span class=\"fl-inline\">B\\cos4t</span> to the second drive gives</p><span class=\"fl-display\">(-16+4)B=5,\\quad  B=-\\frac5{12}</span><p>Linearity allows the two responses to be added,</p><span class=\"fl-display\">x_p=\\cos  t-\\frac5{12}\\cos 4t</span><p>The higher frequency lies above the natural frequency <span class=\"fl-inline\">2</span>, so its displacement has the opposite sign to the drive in this undamped model. A homogeneous term <span class=\"fl-inline\">C\\cos2t+D\\sin2t</span> remains available to fit the initial data.</p><p>For example, a start from rest at the origin requires <span class=\"fl-inline\">C=-x_p(0)=-7/12</span> and <span class=\"fl-inline\">D=0</span>. Substituting the homogeneous term adds no force because its frequency is exactly <span class=\"fl-inline\">2</span>.</p>",
    "heading": "Worked Example 4 - Two-frequency forcing",
    "kind": "example"
   },
   {
    "body": "<p>Electrostatics provides a spatial example. If one charge distribution produces field <b><i>E</i></b><i><sub>a</sub>(</i><b><i>r</i></b><i>)</i> and another produces <b><i>E</i></b><i><sub>b</sub>(</i><b><i>r</i></b><i>)</i>, the combined field is</p><span class=\"fl-display\">\\mathbf E(\\mathbf r)=\\mathbf E_a(\\mathbf r)+\\mathbf E_b(\\mathbf r)</span><p>The addition is vector addition at each point. Doubling every source charge doubles the field in the classical linear medium model. Maxwell's equations in vacuum are linear in the fields and sources, which is why waves can cross without permanently changing one another in the ideal theory. In material media, field-dependent polarization, saturation, or other nonlinear constitutive behavior can limit this simple rule.</p>",
    "heading": "Field superposition"
   },
   {
    "body": "<p>Many carriers arrive at an antenna together. A linear circuit combines their responses, and each frequency receives a different weight. To calculate that weight, consider the mechanical analogue</p><span class=\"fl-display\">m\\ddot x+b\\dot x+kx=F_0\\cos \\omega  t</span><p>After transients decay, write the displacement as the real part of <span class=\"fl-inline\">X e^{i\\omega t}</span>. A time derivative contributes <span class=\"fl-inline\">i\\omega</span>, so the complex coefficient obeys</p><span class=\"fl-display\">(k-m\\omega^2+i b\\omega)X=F_0.</span><p>The restoring and inertial terms oppose one another. The damping term is in quadrature with them. Taking the modulus of <span class=\"fl-inline\">X</span> gives the steady displacement amplitude,</p><span class=\"fl-display\">A(\\omega )=\\frac{F_0}{\\sqrt{(k-m\\omega ^2)^2+(b\\omega )^2}}</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-25T-11-16.webp\" alt=\"A narrow resonance selects one frequency from a mixture · frequency · response · station B tuned station A\"></button><figcaption>Equal carriers pass through a narrow response curve; the tuned carrier emerges large and the off-tuned carrier remains small.</figcaption></figure><p>A high-<span class=\"fl-inline\">Q</span> resonator favors a narrow frequency band. Changing inductance or capacitance moves the selected band across the available carriers. Frequency conversion, amplification, digital filtering and automatic control can follow the tuning stage. At each linear time-invariant stage, the gain and phase at each input frequency determine the combined output.</p>",
    "heading": "Resonant selection and radio tuning"
   },
   {
    "body": "<p><b>Problem.</b> An oscillator has <span class=\"fl-inline\">m=1.00\\,\\mathrm{kg}</span>, <span class=\"fl-inline\">\\omega_0=1000\\,\\mathrm{rad/s}</span> and <span class=\"fl-inline\">Q=50.0</span>. Compare the steady displacement amplitudes under equal forces applied separately at <span class=\"fl-inline\">\\omega_a=1000\\,\\mathrm{rad/s}</span> and <span class=\"fl-inline\">\\omega_b=1100\\,\\mathrm{rad/s}</span>.</p><p><b>Solution.</b> The viscous coefficient is <span class=\"fl-inline\">b=m\\omega_0/Q=20.0\\,\\mathrm{kg/s}</span>. At <span class=\"fl-inline\">\\omega_a=\\omega_0</span> the elastic and inertial terms cancel. The amplitude denominator reduces to <span class=\"fl-inline\">b\\omega_a=2.00\\times10^4\\,\\mathrm{N/m}</span>.</p><p>At the higher frequency, use <span class=\"fl-inline\">k=m\\omega_0^2</span> to find the real part of the denominator,</p><span class=\"fl-display\">k-m\\omega _b^2=m(\\omega_0 ^2-\\omega _b^2)=-2.10\\times10^5\\ \\mathrm{N\\,m^{-1}}</span><p>The damping term has magnitude <span class=\"fl-inline\">b\\omega_b=2.20\\times10^4\\,\\mathrm{N/m}</span>. Add the two components in quadrature,</p><span class=\"fl-display\">\\sqrt{(2.10\\times10^5)^2+(2.20\\times10^4)^2}=2.11\\times10^5\\ \\mathrm{N\\,m^{-1}}</span><p>For equal force amplitudes the displacement ratio is the inverse ratio of the denominators,</p><span class=\"fl-display\">\\frac{A(\\omega _a)}{A(\\omega _b)}=\\frac{2.11\\times10^5}{2.00\\times10^4}=10.6</span><p>The response at the natural frequency is about <span class=\"fl-inline\">10.6</span> times as large. The dimensions cancel because both denominators are stiffnesses. Increasing <span class=\"fl-inline\">Q</span> sharpens this selection by reducing <span class=\"fl-inline\">b</span>.</p><p><b>Which peak?</b> The absorbed power peaks at <span class=\"fl-inline\">\\omega_0</span>. The displacement peaks slightly below it. Minimizing the squared denominator gives <span class=\"fl-inline\">\\omega_{\\rm peak}^2=\\omega_0^2-b^2/(2m^2)</span>, or <span class=\"fl-inline\">\\omega_{\\rm peak}\\simeq999.9\\,\\mathrm{rad/s}</span> here.</p>",
    "heading": "Worked Example 5 - Quantify selectivity",
    "kind": "example"
   },
   {
    "body": "<p>A wide class of signals can be represented as sums or integrals of sinusoids. For a periodic input of period <i>T</i>, one writes schematically</p><span class=\"fl-display\">F(t)=a_0+\\sum_{n=1}^\\infty[a_n\\cos (n\\omega _1t)+b_n\\sin (n\\omega _1t)],\\quad \\omega _1=\\frac{2\\pi}T</span><p>For each sinusoidal component, a linear time-invariant system supplies an amplitude change and phase shift. The total response is the sum of those component responses. In complex notation, if the transfer function is <i>H(ω)</i>, then</p><span class=\"fl-display\">\\hat x(\\omega )=H(\\omega )\\hat F(\\omega )</span><p>Fourier analysis turns differentiation into multiplication by <i>iω</i>, so a differential equation becomes an algebraic equation at each frequency. The conceptual price is that the full time signal is represented by its frequency content.</p><p>The phrase \"every curve is a sum of sinusoids\" needs mathematical conditions. Discontinuities may be represented in a limiting sense, convergence can be pointwise or mean-square, and physically measured signals always have finite bandwidth and duration. These refinements do not weaken the core physical strategy: solve standard frequency inputs and superpose.</p>",
    "heading": "Fourier analysis: decompose by frequency"
   },
   {
    "body": "<p>Imagine dividing an input into narrow strips. A strip centered at time <span class=\"fl-inline\">\\tau</span> with width <span class=\"fl-inline\">d\\tau</span> has area <span class=\"fl-inline\">F(\\tau)d\\tau</span>. Let <span class=\"fl-inline\">h(t)</span> be the response of an initially resting linear time-invariant system to a unit impulse at zero. Time invariance shifts the response to the strip, and linearity scales it by the area,</p><span class=\"fl-display\">dx(t)=h(t-\\tau )F(\\tau )\\,d\\tau</span><p>Sum the strips up to the observation time <span class=\"fl-inline\">t</span>. For a causal response, this gives</p><span class=\"fl-display\">x(t)=\\int_{-\\infty}^t h(t-\\tau )F(\\tau )\\,d\\tau</span><p>The limit can be extended to <span class=\"fl-inline\">+\\infty</span> because <span class=\"fl-inline\">h(s)=0</span> for <span class=\"fl-inline\">s&lt;0</span>. The function <span class=\"fl-inline\">h</span> is called the impulse response or a time-domain Green’s function. A nonzero initial state can add an independent homogeneous response.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-25T-13-14.webp\" alt=\"A general drive is assembled from shifted impulse responses · drive as impulses · summed response\"></button><figcaption>A complicated input is treated as many shifted impulses; their delayed causal responses add to reconstruct the output.</figcaption></figure><p>When the input is force and the output is displacement, <span class=\"fl-inline\">h</span> has units <span class=\"fl-inline\">\\mathrm{m/(N\\,s)}</span>. Multiplying by a force and a time interval returns meters. Other input and output choices change the required units of <span class=\"fl-inline\">h</span>.</p>",
    "heading": "Impulse response and the time-domain Green’s function"
   },
   {
    "body": "<p><b>Problem.</b> An initially relaxed first-order system has time constant <span class=\"fl-inline\">\\tau&gt;0</span> and obeys</p><span class=\"fl-display\">\\tau \\dot x+x=F(t)</span><p>Here the drive <span class=\"fl-inline\">F</span> has the same units as <span class=\"fl-inline\">x</span>. It equals <span class=\"fl-inline\">F_0</span> for <span class=\"fl-inline\">0&lt;t&lt;T</span> and zero otherwise. Determine the rise and decay of <span class=\"fl-inline\">x</span>.</p><p><b>Solution.</b> A unit impulse at zero gives a jump <span class=\"fl-inline\">\\tau[h(0^+)-h(0^-)]=1</span> by integration across the impulse. After the jump, the homogeneous equation gives exponential decay. With <span class=\"fl-inline\">u(t)</span> the unit step,</p><span class=\"fl-display\">h(t)=\\frac1{\\tau }e^{-t/\\tau }u(t)</span><p>During the pulse only the input from <span class=\"fl-inline\">0</span> to the present time has contributed. The integration variable <span class=\"fl-inline\">\\tau'</span> labels the time of each input strip,</p><span class=\"fl-display\">x(t)=\\int_0^t\\frac1{\\tau }e^{-(t-\\tau ')/\\tau }F_0\\,d\\tau '=F_0(1-e^{-t/\\tau })</span><p>Once the pulse ends, the last input strip stays fixed at <span class=\"fl-inline\">T</span> while the response continues to age. The upper integration limit is now <span class=\"fl-inline\">T</span>,</p><span class=\"fl-display\">x(t)=\\int_0^T\\frac{F_0}{\\tau }e^{-(t-\\tau ')/\\tau }\\,d\\tau '=F_0(1-e^{-T/\\tau })e^{-(t-T)/\\tau }</span><p>Both expressions give <span class=\"fl-inline\">x(T)=F_0(1-e^{-T/\\tau})</span>. A finite step of the drive changes the derivative immediately while <span class=\"fl-inline\">x</span> stays continuous. A long pulse nearly reaches <span class=\"fl-inline\">F_0</span>. For <span class=\"fl-inline\">T\\ll\\tau</span>, expanding the exponential gives a peak <span class=\"fl-inline\">F_0T/\\tau</span>, proportional to the pulse area.</p>",
    "heading": "Worked Example 6 - Response of a first-order system to a pulse",
    "kind": "example"
   },
   {
    "body": "<p>Linearity is often an approximation near an operating point. For a pendulum,</p><span class=\"fl-display\">\\ddot\\theta+\\frac g\\ell\\sin \\theta =0</span><p>The sine makes the equation nonlinear. For <i>|θ|&lt;&lt;1</i> in radians,</p><span class=\"fl-display\">\\sin \\theta =\\theta -\\frac{\\theta ^3}6+\\cdots</span><p>so keeping the leading term gives</p><span class=\"fl-display\">\\ddot\\theta+\\frac g\\ell\\theta =0</span><p>The relative force error of replacing <i>sinθ</i> by <i>θ</i> is approximately <i>θ<sup>2</sup>/6</i>. The approximation is local: a model that is excellent at <i>5°</i> may be visibly inaccurate at <i>45°</i>. Likewise, Hooke's law, Ohm's law, and linear amplifier gain each describe a regime, not every possible amplitude or temperature.</p>",
    "heading": "Small-signal linearization"
   },
   {
    "body": "<p><b>Problem.</b> At a pendulum amplitude of <span class=\"fl-inline\">10.0^\\circ</span>, how much error does the small-angle approximation introduce in the peak restoring term? Does the period change by the same fraction?</p><p><b>Solution.</b> Measure the error relative to the linear term. The cubic correction to the sine is <span class=\"fl-inline\">-\\theta^3/6</span>, so after dividing by <span class=\"fl-inline\">\\theta</span> and converting <span class=\"fl-inline\">10.0^\\circ</span> to <span class=\"fl-inline\">0.1745\\,\\mathrm{rad}</span> we obtain</p><span class=\"fl-display\">\\frac{\\theta -\\sin \\theta }{\\theta }\\approx \\frac{\\theta ^2}6=0.00508</span><p>This estimates <span class=\"fl-inline\">0.508\\%</span>, close to the direct sine calculation of <span class=\"fl-inline\">0.507\\%</span>. At <span class=\"fl-inline\">30.0^\\circ</span> the leading estimate is <span class=\"fl-inline\">4.57\\%</span>.</p><p>The period depends on the whole swing. To see why its coefficient differs, put <span class=\"fl-inline\">\\theta\\simeq\\theta_0\\cos\\omega t</span> into the cubic term. The identity <span class=\"fl-inline\">\\cos^3 u=(3\\cos u+\\cos3u)/4</span> gives a fundamental component <span class=\"fl-inline\">3\\theta_0^3/4</span>. Matching the fundamental in the equation of motion gives</p><span class=\"fl-display\">\\omega^2\\simeq\\frac g\\ell\\left(1-\\frac{\\theta_0^2}{8}\\right).</span><p>The third harmonic changes the shape of the swing. At this order the period follows from <span class=\"fl-inline\">T=2\\pi/\\omega</span> and the expansion of the inverse square root,</p><span class=\"fl-display\">T\\approx  T_0\\left(1+\\frac{\\theta _0^2}{16}\\right)</span><p>At <span class=\"fl-inline\">10.0^\\circ</span> the predicted increase is about <span class=\"fl-inline\">0.190\\%</span>, less than half the fractional change in the peak restoring term.</p>",
    "heading": "Worked Example 7 - Estimate pendulum linearization error",
    "kind": "example"
   },
   {
    "body": "<p>Does a linear time-invariant system driven by two sustained sinusoids at positive frequencies <span class=\"fl-inline\">\\omega_1</span> and <span class=\"fl-inline\">\\omega_2</span> generate a new steady response at <span class=\"fl-inline\">\\omega_1+\\omega_2</span>?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p>Each sinusoid acquires its own gain and phase. Adding those responses produces no new frequency. A term proportional to the product of the two drives would instead give</p><span class=\"fl-display\">\\cos a\\cos b=\\tfrac12[\\cos(a+b)+\\cos(a-b)].</span><p>A sum-frequency component can signal such mixing. A transient from the initial conditions should be distinguished from the steady driven response.</p>"
   },
   {
    "body": "<p>Fourier and impulse decompositions look different. Why can both be valid?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer:</b> They use different bases for representing the same input. Linearity permits the response to be assembled from either set of elementary responses; time invariance permits shifted impulse responses to be copies of one causal kernel.</p>"
   },
   {
    "heading": "Self-check · Is the power ratio the amplitude ratio squared?",
    "kind": "check",
    "body": "<p>For the oscillator in Example 5, estimate the ratio of average powers dissipated at <span class=\"fl-inline\">\\omega_a</span> and <span class=\"fl-inline\">\\omega_b</span>. Use the unrounded amplitude ratio <span class=\"fl-inline\">10.55746</span>.</p>",
    "answer": "<p>Viscous loss is <span class=\"fl-inline\">b\\dot x^2</span>. With displacement amplitude <span class=\"fl-inline\">A</span>, the velocity amplitude is <span class=\"fl-inline\">\\omega A</span> and the mean of a squared sinusoid is <span class=\"fl-inline\">1/2</span>. Hence</p><span class=\"fl-display\">\\frac{\\overline P_a}{\\overline P_b}=\\left(\\frac{\\omega_a A_a}{\\omega_b A_b}\\right)^2=\\left(\\frac{1000}{1100}\\,10.55746\\right)^2\\simeq92.1.</span><p>Squaring the displacement ratio alone would miss the different rates at which the two displacements change.</p>"
   },
   {
    "heading": "Worked example 7A - Two pulses with the same area",
    "kind": "example",
    "body": "<p><b>Problem.</b> A relaxed first-order system receives a pulse of height <span class=\"fl-inline\">F_0</span> for time <span class=\"fl-inline\">\\tau</span>. A second trial starts from rest with height <span class=\"fl-inline\">2F_0</span> for time <span class=\"fl-inline\">\\tau/2</span>. Both inputs have the same area. Are their peak outputs equal?</p><p><b>Solution.</b> Each positive rectangular pulse gives its peak just as the drive ends. Use the rise formula from Example 6,</p><span class=\"fl-display\">\\begin{aligned}x_1&amp;=F_0(1-e^{-1})\\simeq0.632F_0,\\\\x_2&amp;=2F_0(1-e^{-1/2})\\simeq0.787F_0.\\end{aligned}</span><p>The shorter pulse gives a larger peak. Its earliest contributions have had less time to decay when the pulse ends. The peaks approach equality only in the limit in which both pulse durations are short compared with <span class=\"fl-inline\">\\tau</span>.</p>"
   },
   {
    "heading": "Self-check · Total response after the pulse",
    "kind": "check",
    "body": "<p>If the two output peaks differ, must the total areas under the two output curves differ? Include the entire decay after each pulse.</p>",
    "answer": "<p>Integrate <span class=\"fl-inline\">\\tau\\dot x+x=F(t)</span> from just before the pulse until the output has fully relaxed. Both endpoint values of <span class=\"fl-inline\">x</span> are zero, so the derivative term integrates to zero. Thus</p><span class=\"fl-display\">\\int_0^\\infty x(t)\\,dt=\\int_0^\\infty F(t)\\,dt=F_0\\tau</span><p>for each trial. A different peak can coexist with the same total area.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Oscillations in linear systems",
  "page": 15,
  "groups": [
   {
    "body": "<p>An ideal mass-spring system oscillates because a restoring force accelerates the mass toward equilibrium while inertia carries it past equilibrium. Energy alternates between spring potential energy and kinetic energy. Without loss, neither form permanently drains and the motion continues.</p><p>With viscous damping,</p><span class=\"fl-display\">m\\ddot x+b\\dot x+kx=0</span><p>The damping force is proportional to velocity. If the whole motion is scaled by a constant, inertia, spring force, and damping force all scale by the same constant. This is why successive cycles have the same shape while their amplitude shrinks by a constant factor in equal time intervals.</p><p>Writing</p><span class=\"fl-display\">\\beta =\\frac b{2m},\\quad \\omega_0 =\\sqrt{\\frac km}</span><p>the underdamped solution has the form</p><span class=\"fl-display\">x(t)=e^{-\\beta  t}(C\\cos \\omega _dt+D\\sin \\omega _dt),\\quad \\omega _d=\\sqrt{\\omega_0 ^2-\\beta ^2}</span><p>The amplitude envelope falls as <i>e<sup>−β t</sup></i>. After equal time intervals <i>Δ t</i>, it is multiplied by the same factor <i>e<sup>−βΔ t</sup></i>. After each damped period <i>T<sub>d</sub>=2π/ω<sub>d</sub></i>, like-signed peaks obey</p><span class=\"fl-display\">\\frac{A_{n+1}}{A_n}=e^{-\\beta  T_d}</span><p>The logarithmic decrement is</p><span class=\"fl-display\">\\delta =\\ln\\frac{A_n}{A_{n+1}}=\\beta  T_d</span><p>Energy is proportional to amplitude squared in weak damping, so its envelope decays approximately as <i>e<sup>−2β t</sup></i>.</p><p>Dry sliding friction behaves differently. Its magnitude is approximately constant and its direction reverses with velocity. Scaling the amplitude does not scale the friction force, so the equation is nonlinear. Peak amplitudes often decrease by roughly equal amounts per half-cycle rather than equal fractions, until sticking occurs. One should not fit an exponential merely because a trace \"gets smaller.\"</p>",
    "heading": "Inertia, restoring force, and oscillation"
   },
   {
    "body": "<p>Like-signed peaks of a freely decaying oscillator are <span class=\"fl-inline\">20.0</span> and <span class=\"fl-inline\">14.0\\ \\mathrm{mm}</span>, separated by <span class=\"fl-inline\">T_d=0.500\\ \\mathrm s</span>. At successive positive maxima the phase repeats, so the only change is the exponential factor <span class=\"fl-inline\">e^{-\\beta T_d}</span>. Taking the logarithm of the earlier amplitude divided by the later one gives</p><span class=\"fl-display\">\\delta =\\ln(20.0/14.0)=0.3567</span><p>This determines the decay rate, while one full turn of phase fixes the damped frequency.</p><span class=\"fl-display\">\\beta =\\frac{\\delta }{T_d}=0.713\\ \\mathrm s^{-1},\\quad \\omega _d=\\frac{2\\pi}{0.500}=12.57\\ \\mathrm{rad\\,s^{-1}}</span><p>Use <span class=\"fl-inline\">\\omega_d^2=\\omega_0^2-\\beta^2</span> to recover the undamped frequency.</p><span class=\"fl-display\">\\omega_0 =\\sqrt{\\omega _d^2+\\beta ^2}=12.59\\ \\mathrm{rad\\,s^{-1}}</span><p>Keep the unrounded logarithm and period in the quality factor.</p><span class=\"fl-display\">Q=\\frac{\\omega_0 }{2\\beta }\\approx 8.82</span><p>As a check, <span class=\"fl-inline\">e^{-\\beta T_d}=0.700</span> reproduces <span class=\"fl-inline\">14/20</span>. The small frequency shift is consistent with a decay rate much smaller than <span class=\"fl-inline\">\\omega_0</span>.</p>",
    "heading": "Worked Example 8 - Infer damping from successive peaks",
    "kind": "example"
   },
   {
    "body": "<p>Periodic driving transfers energy most effectively when its timing matches the oscillator's motion. Near resonance, force and velocity are favorably phased so that positive work accumulates over cycles. Without damping, an ideal sinusoidal force at exact resonance produces an amplitude that grows with time rather than a bounded steady response. The \"infinite resonance peak\" is therefore a warning that the assumed eternal steady state does not exist at exact resonance in the lossless model.</p><p>With damping, the steady amplitude remains finite because average input power balances average dissipated power. Increasing damping lowers and broadens the displacement-amplitude resonance. For light damping, a useful bandwidth relation is</p><span class=\"fl-display\">Q\\approx \\frac{\\omega_0 }{\\Delta\\omega }</span><p>where <i>Δω</i> is the full width between half-power frequencies. \"Half power\" corresponds to amplitude <i>1/√(2)</i> of its peak when the measured output and loading make power proportional to amplitude squared. It does not mean half the amplitude.</p><p>At sufficiently large viscous damping, the homogeneous response does not oscillate. Critical damping occurs at</p><span class=\"fl-display\">b_c=2\\sqrt{mk}</span><p>and overdamping occurs for <i>b&gt;b<sub>c</sub></i>. Overdamped motion is a sum of two decaying exponentials. It can return more slowly than the critically damped case because one root becomes small in magnitude as damping becomes very large.</p>",
    "heading": "Resonance as coherent energy transfer"
   },
   {
    "body": "<p>An oscillator has <span class=\"fl-inline\">m=0.500\\ \\mathrm{kg}</span>, <span class=\"fl-inline\">k=200\\ \\mathrm{N/m}</span> and viscous coefficient <span class=\"fl-inline\">b=4.00\\ \\mathrm{N\\,s/m}</span>. Divide <span class=\"fl-inline\">m\\ddot x+b\\dot x+kx=0</span> by the mass and identify its natural frequency and decay rate.</p><span class=\"fl-display\">\\omega_0 =\\sqrt{200/0.500}=20.0\\ \\mathrm{rad\\,s^{-1}}</span><span class=\"fl-display\">\\beta =\\frac{4.00}{2(0.500)}=4.00\\ \\mathrm s^{-1}</span><p>The characteristic roots are <span class=\"fl-inline\">-\\beta\\pm i\\omega_d</span>, with</p><span class=\"fl-display\">\\omega _d=\\sqrt{20.0^2-4.00^2}=19.60\\ \\mathrm{rad\\,s^{-1}}</span><p>At critical damping these roots coincide, so <span class=\"fl-inline\">\\beta=\\omega_0</span> and</p><span class=\"fl-display\">b_c=2\\sqrt{(0.500)(200)}=20.0\\ \\mathrm{N\\,s\\,m^{-1}}</span><p>The actual coefficient is only a fifth of this value. The oscillator is underdamped. The usual narrow-peak estimate gives</p><span class=\"fl-display\">Q=\\frac{m\\omega_0 }b=2.50,\\quad \\Delta\\omega \\approx \\frac{\\omega_0 }Q=8.00\\ \\mathrm{rad\\,s^{-1}}</span><p>For the <b>absorbed power</b> at fixed force amplitude we can verify this width exactly even at <span class=\"fl-inline\">Q=2.50</span>. The half-power condition <span class=\"fl-inline\">|m\\omega-k/\\omega|=b</span> gives</p><span class=\"fl-display\">\\omega_\\pm=\\sqrt{20^2+4^2}\\pm4\\ \\mathrm{rad/s},</span><p>with numerical values <span class=\"fl-inline\">16.40</span> and <span class=\"fl-inline\">24.40\\ \\mathrm{rad/s}</span>. The width remains <span class=\"fl-inline\">8.00\\ \\mathrm{rad/s}</span>, but the endpoints are asymmetric about <span class=\"fl-inline\">20.0\\ \\mathrm{rad/s}</span>. A displacement measurement has a different response curve.</p>",
    "heading": "Worked Example 9 - Damping regime and resonance scale",
    "kind": "example"
   },
   {
    "body": "<p>Why does a higher resonance peak usually appear narrower when response curves share the same absolute vertical scale?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Lower damping allows a much larger response only in a small frequency neighborhood of resonance. The same damping parameter that limits the peak sets the frequency interval over which the response is large. Normalizing every peak to the same height can hide the absolute suppression and emphasize width alone.</p>"
   },
   {
    "heading": "Self-check · Energy missing between peaks",
    "kind": "check",
    "body": "<p>At successive positive turning points in Worked Example 8, the displacements are <span class=\"fl-inline\">20.0</span> and <span class=\"fl-inline\">14.0\\ \\mathrm{mm}</span>. How much of the initial mechanical energy has been lost after two full periods if the decay rate stays fixed?</p>",
    "answer": "<p>At each turning point the kinetic energy vanishes, so the energy is <span class=\"fl-inline\">kx^2/2</span>. Each period multiplies the amplitude by <span class=\"fl-inline\">0.700</span> and the energy by <span class=\"fl-inline\">0.490</span>. After two periods the fraction lost is <span class=\"fl-inline\">1-0.700^4=0.7599</span>, about <span class=\"fl-inline\">76\\%</span>. This turning-point comparison requires no cycle averaging.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Analogs in physics",
  "page": 18,
  "groups": [
   {
    "body": "<p>An analogy in physics is stronger than a verbal resemblance when two systems obey equations of identical form. The series mechanical oscillator is</p><span class=\"fl-display\">m\\ddot x+b\\dot x+kx=F(t)</span><p>Using charge <i>q</i> as the electrical coordinate and current <span class=\"fl-inline\">I=\\dot q</span>, a series RLC circuit obeys</p><span class=\"fl-display\">L\\ddot q+R\\dot q+\\frac qC=V(t)</span><p>Term by term, the correspondence is</p><span class=\"fl-display\">F\\longleftrightarrow V,\\quad  x\\longleftrightarrow q,\\quad  v\\longleftrightarrow I</span><span class=\"fl-display\">m\\longleftrightarrow L,\\quad  b\\longleftrightarrow R,\\quad  k\\longleftrightarrow\\frac1C</span><p>The correspondence transfers equations, solution shapes, resonance conditions, and energy bookkeeping. It does not say that mass <i>is</i> inductance or that position <i>is</i> charge. Their dimensions and microscopic meanings differ. What is shared is the pattern of dependence among variables.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-25T-19-17.webp\" alt=\"Mechanical and electrical oscillators share one equation structure · mass-spring-damper · L R C · series RLC circuit · x ↔ q, velocity ↔ current, m ↔ L, damping ↔ R, stiffness ↔ 1/C\"></button><figcaption>A term-by-term bridge maps mass-damper-spring onto inductor-resistor-capacitor dynamics, including energy flow.</figcaption></figure>",
    "heading": "Same equation, different physical realization"
   },
   {
    "body": "<p>For an ohmic resistor,</p><span class=\"fl-display\">V_R=IR=R\\frac{dq}{dt}</span><p>Resistance <i>R</i> is measured in ohms,</p><span class=\"fl-display\">1\\ \\Omega =1\\ \\mathrm{V\\,A^{-1}}</span><p>Moving charge <i>dq</i> through potential difference <i>V</i> transfers energy <i>dW=V dq</i>. Therefore instantaneous power is</p><span class=\"fl-display\">P=\\frac{dW}{dt}=V\\frac{dq}{dt}=VI</span><p>For a resistor,</p><span class=\"fl-display\">P_R=I^2R=\\frac{V_R^2}R\\ge0</span><p>The resistor converts organized electrical energy into internal energy. In the mechanical analogue, viscous damping dissipates power <i>b v<sup>2</sup></i>. Both loss laws are quadratic in the flow variable and nonnegative for a passive element.</p><p>Ohm's law is a constitutive model, not a universal definition of all conductors. Resistance can vary with temperature, and diodes, lamps, electrolytes, and many semiconductor devices are not ohmic over their full ranges. A fixed <i>R</i> is a linear approximation when voltage and current remain within an appropriate regime.</p>",
    "heading": "Resistance: the electrical damping element"
   },
   {
    "body": "<p>A <i>12.0 Ω</i> resistor carries</p><span class=\"fl-display\">I(t)=(0.500\\ \\mathrm A)\\cos (200t)</span><p>The peak voltage is</p><span class=\"fl-display\">V_0=I_0R=(0.500)(12.0)=6.00\\ \\mathrm V</span><p>The rms current is <i>I<sub>rms</sub>=I<sub>0</sub>/√(2)=0.3536 A</i>, so average power is</p><span class=\"fl-display\">\\langle P\\rangle=I_{\\mathrm{rms}}^2R=\\frac{I_0^2R}2=1.50\\ \\mathrm W</span><p>The period is <i>T=2π/200=0.03142 s</i>, and the energy converted during one cycle is</p><span class=\"fl-display\">W_{\\mathrm{cycle}}=\\langle P\\rangle T=(1.50)(0.03142)=0.0471\\ \\mathrm J</span><p>Using peak current directly in <i>I<sup>2</sup>R</i> would give the maximum instantaneous power <i>3.00 W</i>, not the average. The answer's watt and joule units distinguish rate from energy.</p>",
    "heading": "Worked Example 10 - Resistor energy and heating",
    "kind": "example"
   },
   {
    "body": "<p>An ideal inductor obeys</p><span class=\"fl-display\">V_L=L\\frac{dI}{dt}=L\\frac{d^2q}{dt^2}</span><p>A constant current requires zero ideal inductor voltage; voltage appears when current changes. The inductor resists change in current in the same mathematical sense that mass resists change in velocity. Inductance is measured in henries,</p><span class=\"fl-display\">1\\ \\mathrm H=1\\ \\mathrm{V\\,s\\,A^{-1}}</span><p>Its stored magnetic energy is</p><span class=\"fl-display\">U_L=\\frac12 LI^2</span><p>This follows from power:</p><span class=\"fl-display\">P_L=V_LI=LI\\frac{dI}{dt}=\\frac d{dt}\\left(\\frac12 LI^2\\right)</span><p>An ideal inductor stores and returns energy rather than dissipating it. Real coils also have winding resistance, parasitic capacitance, magnetic-core loss, and possible saturation.</p>",
    "heading": "Inductance: electrical inertia"
   },
   {
    "body": "<p>For an ideal capacitor,</p><span class=\"fl-display\">V_C=\\frac qC,\\quad  I=C\\frac{dV_C}{dt}</span><p>Capacitance is measured in farads,</p><span class=\"fl-display\">1\\ \\mathrm F=1\\ \\mathrm{C\\,V^{-1}}</span><p>Its stored electric energy is</p><span class=\"fl-display\">U_C=\\frac{q^2}{2C}=\\frac12 CV_C^2</span><p>The reciprocal <i>1/C</i> corresponds to stiffness <i>k</i>. A larger capacitor corresponds to a more compliant spring: more charge is required to produce a given voltage, just as more displacement is produced by a given force when mechanical stiffness is smaller.</p>",
    "heading": "Capacitance: electrical spring compliance"
   },
   {
    "body": "<p>The mechanical energy ledger is</p><span class=\"fl-display\">E_m=\\frac12 mv^2+\\frac12 kx^2,\\quad \\frac{dE_m}{dt}=Fv-bv^2</span><p>The electrical series-circuit ledger is</p><span class=\"fl-display\">E_e=\\frac12 LI^2+\\frac{q^2}{2C},\\quad \\frac{dE_e}{dt}=VI-RI^2</span><p>Every term maps cleanly: source power, inertial or magnetic storage, elastic or electric storage, and irreversible loss. This energy mapping is an independent check on the differential-equation mapping.</p>",
    "heading": "Energy correspondence"
   },
   {
    "body": "<p>A mechanical oscillator has <i>m=2.00 kg</i>, <i>b=6.00 N s m<sup>−1</sup></i>, and <i>k=50.0 N m<sup>−1</sup></i>. Choose an electrical analogue with <i>L=2.00 H</i>. Using the same numerical scale gives</p><span class=\"fl-display\">R=6.00\\ \\Omega ,\\quad \\frac1C=50.0\\ \\mathrm F^{-1},\\quad  C=0.0200\\ \\mathrm F</span><p>Both natural frequencies are</p><span class=\"fl-display\">\\omega_0 =\\sqrt{\\frac km}=\\frac1{\\sqrt{LC}}=5.00\\ \\mathrm{rad\\,s^{-1}}</span><p>Both amplitude decay constants are</p><span class=\"fl-display\">\\beta =\\frac b{2m}=\\frac R{2L}=1.50\\ \\mathrm s^{-1}</span><p>The damped frequency is</p><span class=\"fl-display\">\\omega _d=\\sqrt{5.00^2-1.50^2}=4.77\\ \\mathrm{rad\\,s^{-1}}</span><p>The numerical component choice is pedagogical; a <i>0.0200 F</i> capacitor is large for many laboratory resonators. Analog simulation is free to rescale variables and parameters so practical components reproduce the same dimensionless equation.</p>",
    "heading": "Worked Example 11 - Translate a mechanical design into an RLC model",
    "kind": "example"
   },
   {
    "body": "<p>Before general-purpose digital computation became dominant, engineers could construct electrical networks whose voltages and currents obeyed the same equations as mechanical structures, vehicle suspensions, control systems, or fluid models. Component values represented model parameters. A knob could change a resistance corresponding to damping, and an oscilloscope could display a voltage corresponding to displacement.</p><p>The advantage was physical speed and adjustability, not a different mathematical answer. The analog system evolves continuously according to its own physics. A useful analogue must preserve the relevant equations, initial conditions, forcing, and dimensionless parameter ratios. It must also remain within component limits: amplifier saturation, resistor heating, parasitic capacitance, noise, and finite bandwidth can make the hardware depart from the intended equation.</p><p>Modern analog and mixed-signal computers continue this idea, while digital simulation usually discretizes the same differential equations. Each approach has limitations. A digital method introduces time-step and roundoff errors; a physical analogue introduces calibration, drift, loading, and nonideality. Agreement across implementations is strong evidence, not automatic proof, that the modeled equation and measurements are correct.</p>",
    "heading": "Analog computers and model scaling"
   },
   {
    "body": "<p>If mechanical mass corresponds to inductance, does doubling <i>L</i> always reproduce doubling a real mass?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer:</b> It reproduces that parameter change only within the chosen equation mapping and scaling. Initial conditions, forcing scale, other mapped elements, and nonideal circuit effects must also be handled consistently. The physical objects are analogous, not identical.</p>"
   },
   {
    "heading": "Worked Example 11A · Changing components without changing the time scale",
    "kind": "example",
    "body": "<p>The electrical analogue in Worked Example 11 has <span class=\"fl-inline\">L=2.00\\ \\mathrm H</span>, <span class=\"fl-inline\">R=6.00\\ \\Omega</span> and <span class=\"fl-inline\">C=0.0200\\ \\mathrm F</span>. Reduce the capacitance by a factor of ten while preserving the free charge motion for the same initial charge and current.</p><p><b>Solution.</b> Divide the loop equation by <span class=\"fl-inline\">L</span>.</p><span class=\"fl-display\">\\ddot q+\\frac{R}{L}\\dot q+\\frac{q}{LC}=0.</span><p>Keeping <span class=\"fl-inline\">LC</span> fixed requires <span class=\"fl-inline\">L'=20.0\\ \\mathrm H</span> when <span class=\"fl-inline\">C'=0.00200\\ \\mathrm F</span>. Keeping <span class=\"fl-inline\">R/L</span> fixed then requires <span class=\"fl-inline\">R'=60.0\\ \\Omega</span>. Both equations still have coefficients <span class=\"fl-inline\">3.00\\ \\mathrm{s^{-1}}</span> and <span class=\"fl-inline\">25.0\\ \\mathrm{s^{-2}}</span>. The two circuits have the same natural frequency, decay rate and free charge history, despite different voltage scales.</p>"
   },
   {
    "heading": "Self-check · Driving the rescaled circuit",
    "kind": "check",
    "body": "<p>The original circuit is now driven by a voltage <span class=\"fl-inline\">V(t)</span>. Which voltage makes the rescaled circuit reproduce the same charge history from matching initial data? What happens with the original drive if both start uncharged and at rest?</p>",
    "answer": "<p>The normalized drive is <span class=\"fl-inline\">V(t)/L</span>. The tenfold inductance requires <span class=\"fl-inline\">V'(t)=10V(t)</span> to keep that term unchanged. With the original voltage the normalized forcing is one tenth as large. From zero initial data linearity gives one tenth the charge and current at each time.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Series and parallel impedances",
  "page": 23,
  "groups": [
   {
    "body": "<p>For sinusoidal steady state at angular frequency <i>ω</i>, represent voltage and current by complex peak phasors,</p><span class=\"fl-display\">v(t)=\\Re[\\hat Ve^{i\\omega  t}],\\quad  i(t)=\\Re[\\hat Ie^{i\\omega  t}]</span><p>Differentiation corresponds to multiplication by <i>iω</i>. The element laws become</p><span class=\"fl-display\">\\hat V_R=R\\hat I</span><span class=\"fl-display\">\\hat V_L=i\\omega  L\\hat I</span><span class=\"fl-display\">\\hat V_C=\\frac1{i\\omega  C}\\hat I=-\\frac i{\\omega  C}\\hat I</span><p>Impedance is defined by</p><span class=\"fl-display\">\\hat V=Z\\hat I</span><p>Therefore</p><span class=\"fl-display\">Z_R=R,\\quad  Z_L=i\\omega  L,\\quad  Z_C=\\frac1{i\\omega  C}</span><p>Impedance has ohm units and contains both magnitude and phase. A positive imaginary impedance is inductive; a negative imaginary impedance is capacitive under the <i>e<sup>iω t</sup></i> convention. Choosing <i>e<sup>−iω t</sup></i> reverses these written signs but not observable physics, provided the convention is used consistently.</p>",
    "heading": "Phasors and element impedances"
   },
   {
    "body": "<p>Elements in series carry the same current. Their phasor voltage drops add:</p><span class=\"fl-display\">\\hat V=\\hat V_1+\\hat V_2=Z_1\\hat I+Z_2\\hat I</span><p>Thus</p><span class=\"fl-display\">Z_s=Z_1+Z_2</span><p>For a series RLC circuit,</p><span class=\"fl-display\">Z=R+i\\left(\\omega  L-\\frac1{\\omega  C}\\right)</span><p>Its magnitude and phase are</p><span class=\"fl-display\">|Z|=\\sqrt{R^2+\\left(\\omega  L-\\frac1{\\omega  C}\\right)^2}</span><span class=\"fl-display\">\\phi =\\tan^{-1}\\left(\\frac{\\omega  L-1/(\\omega  C)}R\\right)</span><p>At <i>ω<sub>0</sub>=1/√(LC)</i>, the reactive terms cancel and <i>Z=R</i>. The current is largest for a fixed source-voltage amplitude. Individual inductor and capacitor voltages can still be much larger than the source and opposite in phase; cancellation concerns their phasor sum.</p>",
    "heading": "Series combinations"
   },
   {
    "body": "<p>Elements in parallel have the same voltage. Branch currents add:</p><span class=\"fl-display\">\\hat I=\\frac{\\hat V}{Z_1}+\\frac{\\hat V}{Z_2}</span><p>Therefore</p><span class=\"fl-display\">\\frac1{Z_p}=\\frac1{Z_1}+\\frac1{Z_2}</span><p>Admittance <i>Y=1/Z</i> makes parallel calculations resemble series addition:</p><span class=\"fl-display\">Y_p=Y_1+Y_2</span><p>Admittance is measured in siemens. For two impedances,</p><span class=\"fl-display\">Z_p=\\frac{Z_1Z_2}{Z_1+Z_2}</span><p>provided the denominator is nonzero. Complex arithmetic is essential; one must not combine only magnitudes because phase controls cancellation and reinforcement.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-25T-26-20.webp\" alt=\"Series and parallel impedances follow different combination rules · series parallel · Z1 Z2 · Z1 · Z2 · Zeq = Z1 + Z2 · 1/Zeq = 1/Z1 + 1/Z2\"></button><figcaption>Series branches share current and add impedances; parallel branches share voltage and add admittances, including phase.</figcaption></figure>",
    "heading": "Parallel combinations and admittance"
   },
   {
    "body": "<p>A <i>20.0 Ω</i> resistor, <i>50.0 mH</i> inductor, and <i>100 μ F</i> capacitor are in series at <i>ω=200 rad s<sup>−1</sup></i>. The source has peak phasor <i>V̂=10.0 at phase 0° V</i>.</p><p>The reactances are</p><span class=\"fl-display\">X_L=\\omega  L=(200)(0.0500)=10.0\\ \\Omega</span><span class=\"fl-display\">X_C=\\frac1{\\omega  C}=\\frac1{(200)(100\\times10^{-6})}=50.0\\ \\Omega</span><p>Hence</p><span class=\"fl-display\">Z=(20.0-i40.0)\\ \\Omega =44.72\\angle(-63.4^\\circ)\\ \\Omega</span><p>The current is</p><span class=\"fl-display\">\\hat I=\\frac{10.0\\angle0^\\circ}{44.72\\angle(-63.4^\\circ)}=0.2236\\angle63.4^\\circ\\ \\mathrm A</span><p>The circuit is net capacitive, so current leads source voltage. The average resistor power, using peak phasors, is</p><span class=\"fl-display\">\\langle P\\rangle=\\frac12 I_0^2R=\\frac12(0.2236)^2(20.0)=0.500\\ \\mathrm W</span><p>As a check, the rms current is <i>0.1581 A</i>, and <i>I<sub>rms</sub><sup>2</sup>R</i> gives the same power.</p>",
    "heading": "Worked Example 12 - Series RLC current and phase",
    "kind": "example"
   },
   {
    "body": "<p>Place a <i>100 Ω</i> resistor in parallel with an inductor whose impedance is <i>i100 Ω</i> at the operating frequency. The total admittance is</p><span class=\"fl-display\">Y=\\frac1{100}+\\frac1{i100}=(0.0100-i0.0100)\\ \\mathrm S</span><p>Inverting,</p><span class=\"fl-display\">Z=\\frac1{0.0100-i0.0100}=(50.0+i50.0)\\ \\Omega =70.7\\angle45.0^\\circ\\ \\Omega</span><p>With <i>10.0 V</i> rms across the parallel network, the resistor current is <i>0.100 A</i> in phase, and the inductor current is <i>0.100 A</i> lagging by <i>90°</i>. Their vector sum has magnitude <i>0.1414 A</i> and phase <i>-45°</i>, so <i>V/I=70.7 at phase 45° Ω</i>, agreeing with the impedance result. Adding current magnitudes arithmetically would incorrectly give <i>0.200 A</i>.</p>",
    "heading": "Worked Example 13 - Parallel complex impedances",
    "kind": "example"
   },
   {
    "body": "<p>Kirchhoff's current law states that the algebraic sum of currents at a junction is zero:</p><span class=\"fl-display\">\\sum_j I_j=0</span><p>It expresses charge conservation when charge does not accumulate at the ideal node. Kirchhoff's voltage law states that the algebraic sum of potential changes around a closed loop is zero:</p><span class=\"fl-display\">\\sum_j V_j=0</span><p>It expresses energy per unit charge in the lumped-circuit approximation. These laws apply to instantaneous quantities and, for a single sinusoidal frequency in a linear circuit, to phasors. They generate node-voltage and loop-current equations for networks that cannot be reduced by simple series-parallel grouping.</p><p>There are limits. At high frequencies or large physical dimensions, propagation delay, distributed capacitance and inductance, radiation, and time-varying magnetic flux require a field description or transmission-line model. Kirchhoff's laws remain extraordinarily useful when components and wires are electrically small compared with the signal wavelength and parasitic effects are controlled.</p>",
    "heading": "Kirchhoff's laws"
   },
   {
    "body": "<p>A source with peak phasor <span class=\"fl-inline\">\\hat V_s=12.0\\ \\mathrm V</span> at zero phase feeds a node through <span class=\"fl-inline\">20.0\\ \\Omega</span>. The branches to ground have impedances <span class=\"fl-inline\">40.0\\ \\Omega</span> and <span class=\"fl-inline\">-i40.0\\ \\Omega</span>. Let <span class=\"fl-inline\">\\hat V</span> be the node voltage. Current entering through the source resistor equals the sum of outgoing branch currents.</p><span class=\"fl-display\">\\frac{\\hat V_s-\\hat V}{20}=\\frac{\\hat V}{40}+\\frac{\\hat V}{-i40}</span><p>Since <span class=\"fl-inline\">1/(-i40)=i/40</span>, multiplication by <span class=\"fl-inline\">40</span> gives</p><span class=\"fl-display\">2(\\hat V_s-\\hat V)=\\hat V+i\\hat V</span><p>Collect the node terms and multiply by the complex conjugate of the denominator.</p><span class=\"fl-display\">\\hat V=\\frac{2\\hat V_s}{3+i}=\\frac{24(3-i)}{10}=(7.20-i2.40)\\ \\mathrm V</span><p>The magnitude is <span class=\"fl-inline\">7.59\\ \\mathrm V</span> and the phase is <span class=\"fl-inline\">-18.4^\\circ</span>. Compute the two outgoing peak currents explicitly.</p><span class=\"fl-display\">\\hat I_R=(0.180-i0.060)\\ \\mathrm A,</span><span class=\"fl-display\">\\hat I_C=(0.060+i0.180)\\ \\mathrm A.</span><p>Their sum <span class=\"fl-inline\">(0.240+i0.120)\\ \\mathrm A</span> agrees with <span class=\"fl-inline\">(\\hat V_s-\\hat V)/20</span> in amperes. The imaginary part of the capacitive current is positive with this phase convention.</p>",
    "heading": "Worked Example 14 - Kirchhoff node with complex branches",
    "kind": "example"
   },
   {
    "body": "<p>Two impedances have magnitudes <i>30 Ω</i> and <i>40 Ω</i>. Is their series magnitude necessarily <i>70 Ω</i>?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. Complex impedances add as vectors. The magnitude is <i>70 Ω</i> only if their phases are equal. If one is <i>i30 Ω</i> and the other is <i>-i40 Ω</i>, the sum has magnitude <i>10 Ω</i>.</p>"
   },
   {
    "body": "<p>At series resonance, are the inductor and capacitor voltages individually zero?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. Their phasors are equal in magnitude and opposite in direction, so their sum is zero. Each can be large, especially in a high-<i>Q</i> circuit.</p>"
   },
   {
    "heading": "Self-check · Where the source power goes",
    "kind": "check",
    "body": "<p>Use the peak phasors of Worked Example 14 to compare the source's average delivered power with dissipation in the two resistors.</p>",
    "answer": "<p>The voltage reference is real. Only the in-phase source current contributes, giving <span class=\"fl-inline\">P_s=(12.0)(0.240)/2=1.44\\ \\mathrm W</span>. Each resistor dissipates half its resistance times the squared magnitude of its peak current.</p><span class=\"fl-display\">P_{20}=10(0.240^2+0.120^2)=0.720\\ \\mathrm W,</span><span class=\"fl-display\">P_{40}=20(0.180^2+0.060^2)=0.720\\ \\mathrm W.</span><p>Together these equal the input power. The ideal capacitor exchanges energy each cycle with zero mean absorption.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 29,
  "groups": [
   {
    "heading": "Integrated problem-solving strategy",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>State whether the equation is linear, time invariant, damped, sinusoidally driven, or limited to small signals. Identify whether phasors describe a steady state or whether a transient must be included. A correct formula used outside its regime is not a correct solution.</p>",
    "heading": "Declare the model and regime"
   },
   {
    "body": "<p>For mechanics, a natural state is <span class=\"fl-inline\">(x,v)</span>; for the series circuit it is <span class=\"fl-inline\">(q,I)</span>. Mark current directions and voltage polarities. Consistent signs make Kirchhoff's laws and the analogy reliable.</p>",
    "heading": "Choose state variables and sign conventions"
   },
   {
    "body": "<p>Use the input to find a particular solution and the initial data to determine the homogeneous part. If the system is stable, explain why the latter decays. Do not impose switch-on initial data on a steady phasor alone.</p>",
    "heading": "Separate homogeneous and particular responses"
   },
   {
    "body": "<p>When the input is a sum, solve its pieces. Choose frequency components when the transfer function is simple; choose impulse responses when timing and switching are central. Document how initial conditions are handled so they are not counted repeatedly.</p>",
    "heading": "Exploit superposition deliberately"
   },
   {
    "body": "<p>An impedance must have ohm units. An exponential exponent must be dimensionless. Resistor power must be nonnegative. Check zero damping, zero frequency, very high frequency, and resonance where applicable. Use energy or Kirchhoff identities as independent verification.</p>",
    "heading": "Check units, limits, and conservation"
   },
   {
    "body": "<p>Vary amplitude. If doubling the input doubles the response with unchanged waveform, linearity is supported over that range. Search for harmonic generation, frequency mixing, clipping, amplitude-dependent resonance, heating drift, and hysteresis. These reveal model limits.</p>",
    "heading": "Test the approximation experimentally"
   },
   {
    "body": "<p>Drive a low-amplitude linear oscillator or RLC circuit separately with two sinusoids, then with their sum. Record <i>x<sub>a</sub>(t)</i>, <i>x<sub>b</sub>(t)</i>, and <i>x<sub>ab</sub>(t)</i> using identical sampling and initial-state procedures. Construct a residual</p><span class=\"fl-display\">r(t)=x_{ab}(t)-x_a(t)-x_b(t)</span><p>Normalize its rms value by the rms combined response. Repeat at several input amplitudes. A residual consistent with measurement noise supports linearity; systematic harmonics or amplitude-dependent residuals suggest nonlinearity. Phase synchronization is essential-adding traces with different time origins creates a false failure.</p>",
    "heading": "Investigation A - Experimental superposition test",
    "major": true
   },
   {
    "body": "<p>Apply a short calibrated pulse whose duration is much smaller than the system's fastest important time scale, but not so short that the actuator or sensor bandwidth is exceeded. Measure the pulse area and the response. Predict the response to a longer input by numerically convolving the measured kernel with the new input. Compare prediction and observation.</p><p>The pulse is only an approximation to an ideal impulse. Report its width, area uncertainty, sampling interval, sensor loading, baseline subtraction, and whether the system returned to its initial state between trials. A pulse too large may leave the linear regime.</p>",
    "heading": "Investigation B - Measure an impulse response",
    "major": true
   },
   {
    "body": "<p>Choose mechanical parameters and RLC components with matched <i>ω<sub>0</sub></i> and <i>β</i>. Release the mechanical oscillator from a displacement and initialize the circuit capacitor with a voltage. Plot normalized <i>x/x<sub>0</sub></i> and <i>q/q<sub>0</sub>=V<sub>C</sub>/V<sub>C0</sub></i> against dimensionless time <i>ω<sub>0</sub>t</i>. Their ideal curves should overlap.</p><p>Differences can expose Coulomb friction, coil resistance, sensor loading, component tolerance, parasitic capacitance, or nonlinear spring behavior. The experiment tests an equation-level analogy, not a numerical coincidence between quantities with different units.</p>",
    "heading": "Investigation C - Map mechanical and electrical ringdown",
    "major": true
   },
   {
    "heading": "Further worked synthesis",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>For</p><span class=\"fl-display\">m\\ddot x+b\\dot x+kx=F(t)</span><p>let <i>F(t)=Re[F̂ e<sup>iω t</sup>]</i> and <i>x(t)=Re[x̂ e<sup>iω t</sup>]</i>. Substitution gives</p><span class=\"fl-display\">(-m\\omega ^2+ib\\omega +k)\\hat x=\\hat F</span><p>Thus</p><span class=\"fl-display\">H(\\omega )=\\frac{\\hat x}{\\hat F}=\\frac1{k-m\\omega ^2+ib\\omega }</span><p>For <i>m=1.00 kg</i>, <i>b=2.00 N s m<sup>−1</sup></i>, <i>k=100 N m<sup>−1</sup></i>, and input</p><span class=\"fl-display\">F(t)=[2.00\\cos (5t)+1.00\\cos (10t)]\\ \\mathrm N</span><p>the <i>5 rad s<sup>−1</sup></i> denominator is <i>75+i10 N m<sup>−1</sup></i>, whose magnitude is <i>75.66 N m<sup>−1</sup></i> and phase <i>7.59°</i>. The displacement component has amplitude <i>0.02643 m</i> and phase <i>-7.59°</i>.</p><p>At <i>10 rad s<sup>−1</sup></i>, the denominator is <i>i20 N m<sup>−1</sup></i>, so the amplitude is <i>0.0500 m</i> and phase is <i>-90°</i>. The steady response is their sum. Although the second force is smaller, resonance makes its response larger. Direct substitution frequency by frequency checks the result.</p>",
    "heading": "Worked Example 15 - Find a transfer function and use superposition",
    "kind": "example"
   },
   {
    "body": "<p>A device driven at <span class=\"fl-inline\">300</span> and <span class=\"fl-inline\">500\\,\\mathrm{Hz}</span> has steady output peaks at <span class=\"fl-inline\">300</span>, <span class=\"fl-inline\">500</span>, <span class=\"fl-inline\">600</span>, <span class=\"fl-inline\">800</span> and <span class=\"fl-inline\">1000\\,\\mathrm{Hz}</span>. What could produce the extra peaks?</p><p><b>Solution.</b> A linear time-invariant system changes the amplitudes and phases of the input tones. To test a quadratic contribution write <span class=\"fl-inline\">s=\\cos u+\\cos v</span>, where <span class=\"fl-inline\">u=2\\pi(300)t</span> and <span class=\"fl-inline\">v=2\\pi(500)t</span> for <span class=\"fl-inline\">t</span> in seconds. Squaring gives</p><span class=\"fl-display\">\\begin{aligned}s^2={}&amp;1+\\tfrac12(\\cos 2u+\\cos 2v)\\\\&amp;+\\cos(u+v)+\\cos(u-v).\\end{aligned}</span><p>The second harmonics are <span class=\"fl-inline\">600</span> and <span class=\"fl-inline\">1000\\,\\mathrm{Hz}</span>. The sum is <span class=\"fl-inline\">800\\,\\mathrm{Hz}</span>. The same model predicts a constant term and a <span class=\"fl-inline\">200\\,\\mathrm{Hz}</span> difference tone. If neither is seen, check the low-frequency response, background subtraction and noise floor before accepting the model.</p><p>Halve both input amplitudes. Linear spectral amplitudes should halve, while quadratic contributions should fall to one quarter. Check the source spectrum as well as the output.</p>",
    "heading": "Worked Example 16 - Diagnose nonlinearity from a spectrum",
    "kind": "example"
   },
   {
    "body": "<p>A <i>60.0 Ω</i> resistor is in parallel with a series <i>L=0.100 H</i>, <i>C=25.0 μ F</i> branch at <i>ω=400 rad s<sup>−1</sup></i>. The branch impedance is</p><span class=\"fl-display\">Z_{LC}=i\\omega  L+\\frac1{i\\omega  C}=(i40.0-i100)\\ \\Omega =i(-60.0)\\ \\Omega</span><p>The total admittance is</p><span class=\"fl-display\">Y=\\frac1{60.0}+\\frac1{-i60.0}=(0.01667+i0.01667)\\ \\mathrm S</span><p>Therefore</p><span class=\"fl-display\">Z=\\frac1Y=(30.0-i30.0)\\ \\Omega</span><p>with magnitude <i>42.4 Ω</i> and phase <i>-45°</i>. The ideal series LC branch would have zero impedance at</p><span class=\"fl-display\">\\omega_0 =\\frac1{\\sqrt{LC}}=\\frac1{\\sqrt{(0.100)(25.0\\times10^{-6})}}=632\\ \\mathrm{rad\\,s^{-1}}</span><p>At that frequency the ideal branch shorts the parallel combination, so the total ideal impedance tends to zero. A real coil's series resistance prevents a perfect short. This limiting check confirms that the network behavior changes strongly near branch resonance.</p>",
    "heading": "Worked Example 17 - Equivalent impedance with a resonance check",
    "kind": "example"
   },
   {
    "heading": "Deepening the connections",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Suppose <i>x<sub>1</sub></i> and <i>x<sub>2</sub></i> satisfy the same driven equation,</p><span class=\"fl-display\">\\mathcal L[x_1]=F,\\quad \\mathcal L[x_2]=F</span><p>Subtracting gives</p><span class=\"fl-display\">\\mathcal L[x_1-x_2]=0</span><p>Thus every difference between two responses to the same input is a homogeneous motion. This fact is more informative than simply memorizing \"particular plus homogeneous.\" It explains precisely where nonuniqueness comes from: different preparations differ only through free dynamics. If the homogeneous equation is asymptotically stable, that difference vanishes and all preparations approach the same long-time response. If a system has no damping, the difference may persist forever. If it is unstable, the difference can grow until the linear model itself fails.</p><p>Initial and boundary conditions restore uniqueness by fixing the coefficients of the independent homogeneous solutions. For a second-order ordinary differential equation, position and velocity at one time are a common pair. Other pairs can work-positions at two distinct times, for example-provided they supply independent information and do not accidentally produce a singular system of equations.</p>",
    "heading": "Difference of responses and uniqueness"
   },
   {
    "body": "<p>The impedances in this chapter are complex because sinusoidal response requires both magnitude and timing. A real number alone could say how much voltage per current exists but not whether current leads or lags. Multiplying a phasor by <i>i</i> rotates it <i>90°</i>; differentiating a sinusoid has exactly that phase effect. Therefore</p><span class=\"fl-display\">\\frac d{dt}(\\hat xe^{i\\omega  t})=i\\omega \\hat xe^{i\\omega  t}</span><p>encodes both the factor <i>ω</i> in amplitude and the quarter-cycle phase advance.</p><p>The physical signal is the real part. Products and powers require care: one must not square a complex peak phasor and treat it as instantaneous physical power. For two sinusoidal peak phasors at the same frequency, average real power is</p><span class=\"fl-display\">\\langle P\\rangle=\\frac12\\Re(\\hat V\\hat I^*)</span><p>The conjugate makes relative phase enter correctly. If rms phasors are used instead, the factor <i>1/2</i> is absent. Always declare the convention.</p>",
    "heading": "Complex numbers preserve phase information"
   },
   {
    "body": "<p>A load has peak phasor voltage <i>V̂=20.0 at phase 0° V</i> and current <i>Î=0.400 at phase (-60.0°) A</i>. The average power is</p><span class=\"fl-display\">\\langle P\\rangle=\\frac12 V_0I_0\\cos 60.0^\\circ=\\frac12(20.0)(0.400)(0.500)=2.00\\ \\mathrm W</span><p>The apparent peak-product scale is <i>V<sub>0</sub>I<sub>0</sub>/2=4.00 VA</i>, while the reactive component has magnitude</p><span class=\"fl-display\">|Q_{\\mathrm{reactive}}|=\\frac12 V_0I_0|\\sin (-60.0^\\circ)|=3.46\\ \\mathrm{var}</span><p>The load absorbs positive real power because the phase difference is less than <i>90°</i> in magnitude. A purely ideal inductor would have a <i>90°</i> lag and zero cycle-average power even though instantaneous energy flows into and out of its magnetic field.</p>",
    "heading": "Worked Example 18 - Complex power check",
    "kind": "example"
   },
   {
    "body": "<p>For a linear time-invariant system, the transfer function and impulse response are Fourier-transform partners. In formal notation,</p><span class=\"fl-display\">H(\\omega )=\\int_{-\\infty}^\\infty h(t)e^{-i\\omega  t}\\,dt</span><p>This relation connects two kinds of experiment. A frequency sweep measures amplitude and phase one sinusoid at a time. A sufficiently broadband impulse excites many frequencies at once; transforming the measured ringdown estimates the same transfer function. Neither experiment is automatically superior. A sweep can achieve excellent signal-to-noise ratio but takes time and can miss drift. An impulse is fast but demands adequate pulse and sensor bandwidth and can have poor energy at some frequencies.</p><p>Causality also constrains the response: a physical output cannot precede an input. A model kernel that is nonzero for negative delay is not causal unless the time origin or data processing has been defined unusually. Causality produces deeper mathematical relations between response magnitude and phase, but the immediate practical test is simple-inspect the timing.</p>",
    "heading": "Frequency response and impulse response are one system"
   },
   {
    "body": "<p>Analogies become clearer when equations are nondimensionalized. Put <i>u=x/x<sub>s</sub></i> and <i>s=ω<sub>0</sub>t</i>. Dividing the mechanical equation by <i>k x<sub>s</sub></i> gives</p><span class=\"fl-display\">\\frac{d^2u}{ds^2}+\\frac1Q\\frac{du}{ds}+u=f(s)</span><p>where <i>Q=mω<sub>0</sub>/b</i> and <i>f=F/(k x<sub>s</sub>)</i>. The corresponding series RLC equation takes the same form after choosing a charge scale, with</p><span class=\"fl-display\">\\omega_0 =\\frac1{\\sqrt{LC}},\\quad  Q=\\frac{\\omega_0  L}R</span><p>Systems with very different masses, component values, and units can therefore have identical normalized response if they share the same dimensionless damping and normalized input. This is why a manageable laboratory circuit can emulate a much larger mechanical structure without matching every raw number.</p>",
    "heading": "Scaling and dimensionless parameters"
   },
   {
    "body": "<p>A mechanical oscillator has <i>ω<sub>0</sub>=8.00 rad s<sup>−1</sup></i> and <i>Q=4.00</i>. Choose <i>L=0.500 H</i> for an electrical analogue. The required capacitance follows from</p><span class=\"fl-display\">C=\\frac1{L\\omega_0 ^2}=\\frac1{(0.500)(8.00)^2}=0.03125\\ \\mathrm F</span><p>The resistance needed for the same <i>Q</i> is</p><span class=\"fl-display\">R=\\frac{\\omega_0  L}Q=\\frac{(8.00)(0.500)}{4.00}=1.00\\ \\Omega</span><p>Both normalized free responses have decay constant</p><span class=\"fl-display\">\\frac{\\beta }{\\omega_0 }=\\frac1{2Q}=0.125</span><p>If the mechanical oscillator is released at <i>x/x<sub>s</sub>=1</i> with zero normalized velocity and the capacitor is initialized at <i>q/q<sub>s</sub>=1</i> with zero current, their dimensionless trajectories coincide in the ideal models. The raw displacement and charge values do not need to match numerically.</p>",
    "heading": "Worked Example 19 - Match two scaled systems",
    "kind": "example"
   },
   {
    "body": "<p>Near resonance, small parameter errors can cause large response errors. If <i>ω<sub>0</sub></i> is uncertain, the predicted peak position shifts. If damping is uncertain, peak height and bandwidth change. Therefore a resonance fit should estimate both parameters and report uncertainty, not merely read a single maximum from a coarse plot.</p><p>Model discrimination uses patterns rather than one number. Viscous damping predicts a straight line when <i>ln|A<sub>n</sub>|</i> is plotted against peak time. Dry friction predicts a more nearly linear decrease of peak amplitude itself. A weak cubic spring term shifts frequency with amplitude. Sensor saturation flattens only the measured peaks and may generate harmonics without changing the actual oscillator. Repeating the experiment with a second sensor or smaller input separates these possibilities.</p>",
    "heading": "Parameter uncertainty and model discrimination"
   },
   {
    "body": "<p>Three synchronized traces contain <i>N=1000</i> samples. Their rms values are</p><span class=\"fl-display\">\\mathrm{rms}(x_a)=1.20\\ \\mathrm V,\\quad \\mathrm{rms}(x_b)=0.800\\ \\mathrm V,\\quad \\mathrm{rms}(x_{ab})=1.43\\ \\mathrm V</span><p>The measured residual <i>r=x<sub>ab</sub>-x<sub>a</sub>-x<sub>b</sub></i> has rms value <i>0.0250 V</i>. Normalize it to the combined response:</p><span class=\"fl-display\">\\varepsilon=\\frac{\\mathrm{rms}(r)}{\\mathrm{rms}(x_{ab})}=\\frac{0.0250}{1.43}=0.0175</span><p>The superposition mismatch is <i>1.75%</i> on this measure. That number alone does not establish nonlinearity. If each independently acquired trace has uncorrelated rms noise <i>0.0100 V</i>, subtraction combines three noise contributions, predicting approximately</p><span class=\"fl-display\">\\sigma_r=\\sqrt3(0.0100)=0.0173\\ \\mathrm V</span><p>The observed residual is somewhat larger, so one should repeat trials, align time and phase carefully, and inspect the residual spectrum. A repeatable harmonic residual that grows faster than linearly with input is stronger evidence of nonlinearity than a single rms excess.</p>",
    "heading": "Worked Example 20 - Residual test for superposition",
    "kind": "example"
   },
   {
    "body": "<p>The chapter's final skill is not a formula but a habit. When confronted with a new system, ask which variable plays the role of coordinate, which quantity drives it, which term stores \"inertial\" energy, which stores \"elastic\" energy, and which dissipates. Then ask whether the mappings are linear, whether coefficients are time independent, and what observations specify the initial state. This structural reading often reveals a familiar oscillator, filter, diffusion law, or network hiding beneath unfamiliar vocabulary.</p>",
    "heading": "Reading equations as reusable structures"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 36,
  "groups": [
   {
    "body": "<ul><li>1 <b>\"Any differential equation is linear because derivatives are linear.\"</b> Derivative operations are linear, but terms such as <i>x<sup>2</sup></i>, <i>sin x</i>, and <span class=\"fl-inline\">x\\dot x</span> are not.</li><li>2 <b>\"A time-dependent coefficient makes an equation nonlinear.\"</b> A coefficient such as <i>k(t)</i> can preserve linearity in <i>x</i>. It makes the system time varying, which is a different property.</li><li>3 <b>\"The sum of two solutions always solves the same equation.\"</b> It solves the sum-input equation. Only homogeneous solutions can be added without changing a fixed input.</li><li>4 <b>\"A particular solution is the complete motion.\"</b> Initial conditions generally require a homogeneous addition. The particular solution is only one member of a family.</li><li>5 <b>\"A transient is an error.\"</b> A transient is a legitimate homogeneous component set by preparation and switching. It is not measurement noise.</li><li>6 <b>\"Superposition removes unwanted signals.\"</b> It preserves each component. A frequency-selective response can make one component much larger than another.</li><li>7 <b>\"A linear system can mix two radio frequencies.\"</b> Ideal linear time-invariant stages do not create sum or difference frequencies. Mixing requires a nonlinear or time-varying element.</li><li>8 <b>\"Every waveform has a simple, finite Fourier sum.\"</b> Many require infinitely many components and careful convergence statements. Physical measurements impose finite duration and bandwidth.</li><li>9 <b>\"An impulse has infinite energy in every useful model.\"</b> The ideal delta is a mathematical distribution characterized by area. A laboratory pulse has finite width and amplitude; one must state how it approximates the impulse relevant to the system.</li><li>10 <b>\"Small-angle means angles measured in degrees are numerically small.\"</b> The expansion <i>sinθ≈θ</i> requires <i>θ</i> in radians.</li><li>11 <b>\"All damping produces an exponential envelope.\"</b> Viscous linear damping does. Dry friction, quadratic drag, and amplitude-dependent losses can produce other decay laws.</li><li>12 <b>\"The lossless resonance peak is a physically achievable infinity.\"</b> It signals the breakdown of a bounded steady-state assumption. Finite time, damping, nonlinearity, and source limits prevent infinite physical amplitude.</li><li>13 <b>\"Mechanical and electrical analogues share units.\"</b> They share equation structure, not dimensions or microscopic identity.</li><li>14 <b>\"An inductor blocks all current.\"</b> It opposes change in current. An ideal inductor has zero voltage at constant current.</li><li>15 <b>\"A capacitor passes no alternating current.\"</b> Current flows while capacitor voltage changes. Its impedance magnitude decreases with frequency.</li><li>16 <b>\"Series impedance magnitudes add.\"</b> Complex impedances add. Their magnitudes add only when their phases align.</li><li>17 <b>\"Parallel impedances add directly.\"</b> Parallel admittances add. Impedances combine reciprocally.</li><li>18 <b>\"At series resonance every reactive voltage is zero.\"</b> Inductor and capacitor voltages cancel in the sum but can be individually large.</li><li>19 <b>\"Kirchhoff's rules have no limits.\"</b> Lumped rules can require correction when propagation, radiation, or distributed fields matter.</li><li>20 <b>\"A beautiful fit proves the model.\"</b> Multiple models can fit limited data. Residuals, amplitude sweeps, phase, independent parameter measurements, and out-of-sample predictions are needed.</li></ul>",
    "heading": "Common misconceptions and repairs",
    "major": true
   },
   {
    "body": "<ul><li>A linear operator obeys additivity and constant scaling.</li><li>Homogeneous solutions form a vector space. Two independent solutions normally span a second-order homogeneous problem.</li><li>A complete driven solution is a particular response plus a homogeneous response chosen by initial conditions.</li><li>Stable damping makes the homogeneous transient decay, leaving a unique long-time forced response.</li><li>Superposition maps sums of inputs to sums of responses.</li><li>Fourier analysis decomposes an input by frequency; a transfer function weights each component.</li><li>A Green's function or impulse response builds the output from shifted elementary responses through convolution.</li><li>Linear systems do not create new frequencies. Harmonics and mixing products reveal nonlinearity or time variation.</li><li>Small-signal linearization keeps the leading terms near an operating point and must be accompanied by an error or range statement.</li><li>Viscous damping creates an exponential amplitude envelope; dry friction generally does not.</li><li>Damping limits resonance height, broadens its useful frequency scale, and can eliminate oscillation.</li><li>The series mechanical oscillator and series RLC circuit obey matching equations under <i>m→ L</i>, <i>b→ R</i>, <i>k→1/C</i>, <i>x→ q</i>, and <i>F→ V</i>.</li><li>Resistors dissipate <i>I<sup>2</sup>R</i>; inductors and capacitors store <i>LI<sup>2</sup>/2</i> and <i>q<sup>2</sup>/(2C)</i>.</li><li>In sinusoidal steady state, impedance relates phasor voltage and current.</li><li>Series impedances add; parallel admittances add.</li><li>Kirchhoff's current and voltage laws express node charge balance and loop energy-per-charge balance in the lumped-circuit model.</li></ul>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\mathcal L[ax+by]=a\\mathcal L[x]+b\\mathcal L[y]</span><span class=\"fl-display\">\\mathcal L[x_h]=0,\\quad \\mathcal L[x_p]=F,\\quad  x=x_p+x_h</span><span class=\"fl-display\">\\mathcal L[x_a]=F_a,\\quad \\mathcal L[x_b]=F_b\\quad \\Rightarrow\\quad \\mathcal L[x_a+x_b]=F_a+F_b</span>",
    "heading": "Linear operator and solutions"
   },
   {
    "body": "<span class=\"fl-display\">\\hat x(\\omega )=H(\\omega )\\hat F(\\omega )</span><span class=\"fl-display\">x(t)=\\int_{-\\infty}^t h(t-\\tau )F(\\tau )\\,d\\tau</span><span class=\"fl-display\">H(\\omega )=\\frac1{k-m\\omega ^2+ib\\omega }</span>",
    "heading": "Frequency and impulse descriptions"
   },
   {
    "body": "<span class=\"fl-display\">\\omega_0 =\\sqrt{k/m},\\quad \\beta =b/(2m),\\quad \\omega _d=\\sqrt{\\omega_0 ^2-\\beta ^2}</span><span class=\"fl-display\">x_h=e^{-\\beta  t}(C\\cos \\omega _dt+D\\sin \\omega _dt)</span><span class=\"fl-display\">A(\\omega )=\\frac{F_0}{\\sqrt{(k-m\\omega ^2)^2+(b\\omega )^2}}</span><span class=\"fl-display\">b_c=2\\sqrt{mk},\\quad  Q\\approx \\frac{m\\omega_0 }b\\approx \\frac{\\omega_0 }{\\Delta\\omega }</span>",
    "heading": "Oscillator review"
   },
   {
    "body": "<span class=\"fl-display\">m\\ddot x+b\\dot x+kx=F</span><span class=\"fl-display\">L\\ddot q+R\\dot q+q/C=V,\\quad  I=\\dot q</span><span class=\"fl-display\">m\\leftrightarrow L,\\quad  b\\leftrightarrow R,\\quad  k\\leftrightarrow 1/C,\\quad  x\\leftrightarrow q,\\quad  v\\leftrightarrow I,\\quad  F\\leftrightarrow V</span><span class=\"fl-display\">P_R=I^2R,\\quad  U_L=\\frac12 LI^2,\\quad  U_C=\\frac{q^2}{2C}=\\frac12 CV_C^2</span>",
    "heading": "Mechanical-electrical map"
   },
   {
    "body": "<span class=\"fl-display\">Z_R=R,\\quad  Z_L=i\\omega  L,\\quad  Z_C=\\frac1{i\\omega  C}</span><span class=\"fl-display\">Z_{\\mathrm{series}}=\\sum_jZ_j,\\quad \\frac1{Z_{\\mathrm{parallel}}}=\\sum_j\\frac1{Z_j}</span><span class=\"fl-display\">Z_{\\mathrm{series\\ RLC}}=R+i\\left(\\omega  L-\\frac1{\\omega  C}\\right)</span><span class=\"fl-display\">\\sum I_j=0,\\quad \\sum V_j=0</span>",
    "heading": "Impedances"
   },
   {
    "body": "<p><b>Admittance:</b> Reciprocal of impedance, <i>Y=1/Z</i>, measured in siemens.</p><p><b>Analog computer:</b> A physical system arranged so its variables obey equations analogous to the target problem.</p><p><b>Causal response:</b> A response that does not occur before its input.</p><p><b>Convolution:</b> Integral that superposes shifted impulse responses weighted by an input.</p><p><b>Critical damping:</b> Boundary between oscillatory and nonoscillatory homogeneous decay.</p><p><b>Fourier analysis:</b> Representation of a signal in sinusoidal frequency components.</p><p><b>Green's function:</b> Response kernel to a point-like or impulsive source; in this time-dependent setting, the impulse response.</p><p><b>Homogeneous solution:</b> Solution of the zero-input equation.</p><p><b>Impedance:</b> Complex ratio of phasor voltage to phasor current.</p><p><b>Impulse:</b> Idealized input concentrated at an instant but with finite integral, or a short laboratory pulse approximating it.</p><p><b>Independent solutions:</b> Solutions none of which can be expressed as a linear combination of the others.</p><p><b>Kirchhoff's current law:</b> Algebraic sum of branch currents at an ideal node is zero.</p><p><b>Kirchhoff's voltage law:</b> Algebraic sum of voltage changes around an ideal lumped loop is zero.</p><p><b>Linear operator:</b> Operator preserving addition and multiplication by constants.</p><p><b>Linearization:</b> Approximation of a nonlinear relation by leading linear terms near an operating point.</p><p><b>Particular solution:</b> Any one solution of a specified nonzero-input equation.</p><p><b>Phasor:</b> Complex amplitude encoding magnitude and phase of a sinusoid at a chosen frequency.</p><p><b>Quality factor:</b> Dimensionless measure of weak loss or resonance sharpness, with convention stated.</p><p><b>Resonance:</b> Strong frequency-selective response caused by coherent driving near a natural mode.</p><p><b>Superposition:</b> Addition and scaling rule relating input combinations to response combinations in a linear system.</p><p><b>Time invariance:</b> Property that delaying an input delays the response without otherwise changing it.</p><p><b>Transfer function:</b> Frequency-dependent complex ratio <i>H(ω)=x̂/F̂</i>.</p><p><b>Transient:</b> Homogeneous, initial-condition-dependent part of a response, often decaying in a stable system.</p>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
