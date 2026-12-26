Feynman.add('1-49', 'lessons', [
 {
  "id": "1",
  "title": "The reflection of waves",
  "page": 6,
  "groups": [
   {
    "body": "<p>Suppose a string occupies <i>x≥0</i> and is clamped at <i>x=0</i>. A disturbance moving left toward the clamp can be written <i>F(x+ct)</i>. The most general motion near the boundary also includes a right-moving contribution. Enforcing</p><span class=\"fl-display\">y(0,t)=0</span><p>at every time requires the reflected contribution to cancel the incident displacement at the endpoint. One convenient image construction is</p><span class=\"fl-display\">y(x,t)=F(x+ct)-F(-x+ct)</span><p>where the first term is the stated left-moving incident pulse and the second is its right-moving inverted image. At <i>x=0</i>, the two terms are equal and opposite. The physical message is independent of notation: a displacement pulse reflects from a perfectly fixed end with inverted sign.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-49T-07-14.webp\" alt=\"A boundary condition determines the phase of a reflected wave\"></button><figcaption>A pulse approaching a fixed endpoint is paired with an inverted image so the boundary displacement remains zero at all times.</figcaption></figure><p>The image lives mathematically beyond the wall, where no physical string is required. It is a device for constructing the solution on the real domain. Boundary-value methods repeatedly use such fictitious extensions because symmetry enforces constraints efficiently.</p>",
    "heading": "A boundary demands a reflected wave",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A string on <span class=\"fl-inline\">x\\ge0</span> is clamped at <span class=\"fl-inline\">x=0</span>. A left-moving incident pulse has displacement <span class=\"fl-inline\">A\\exp[-(x+ct-x_0)^2/\\sigma^2]</span> for <span class=\"fl-inline\">x_0,c,\\sigma&gt;0</span>. Construct the total displacement.</p><p><b>Solution.</b> The incident center is at <span class=\"fl-inline\">x=x_0-ct</span>. Mirror that center about zero and reverse the sign of the reflected displacement. The image center is <span class=\"fl-inline\">ct-x_0</span> and the total field on the physical string is</p><span class=\"fl-display\">y=Ae^{-(x+ct-x_0)^2/\\sigma ^2}-Ae^{-(-x+ct-x_0)^2/\\sigma ^2}</span><p>At <span class=\"fl-inline\">x=0</span> both arguments become <span class=\"fl-inline\">ct-x_0</span>, so the two terms cancel for all times. The pulse returns on the positive half-line with the opposite sign.</p><p><b>Check.</b> At <span class=\"fl-inline\">t=x_0/c</span> the two exponents agree everywhere. The string is momentarily straight, yet the two time derivatives add away from the support. The pulse energy is then kinetic.</p>",
    "heading": "Worked Example 1 - Reflecting a Gaussian pulse",
    "kind": "example"
   },
   {
    "body": "<p>Inversion means a phase change of <i>π</i> for a sinusoid. It does not mean energy becomes negative. Energy density is quadratic in displacement rate and slope, so the reflected wave carries positive energy away from the boundary. An ideal rigid support does no net work because its point of attachment does not move.</p><p>For a monochromatic incident wave, combine opposite traveling waves:</p><span class=\"fl-display\">y=Ae^{i(\\omega  t-kx)}-Ae^{i(\\omega  t+kx)}=-2iAe^{i\\omega  t}\\sin  kx</span><p>Taking the real part with a suitable overall phase gives a standing wave</p><span class=\"fl-display\">y(x,t)=2A\\sin (kx)\\sin (\\omega  t)</span><p>or an equivalent sine-cosine form. Every point oscillates at the same angular frequency, but its amplitude depends on position. Points with <i>sin kx=0</i> never move. These are nodes.</p>",
    "heading": "Reflection phase and energy",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A standing pattern next to a clamp has wavelength <i>0.80 m</i>. Find the first three nonnegative nodes.</p><p><b>Solution.</b> Since <i>k=2π/λ</i>, nodes satisfy <i>kx=nπ</i>, so</p><span class=\"fl-display\">x_n=\\frac{n\\lambda }2</span><p>The first three are <i>0</i>, <i>0.40 m</i>, and <i>0.80 m</i>.</p><p><b>Interpretation.</b> Adjacent nodes are separated by half a wavelength.</p>",
    "heading": "Worked Example 2 - Node locations near one fixed end",
    "kind": "example"
   },
   {
    "body": "<p>Does a standing wave carry crests steadily from one endpoint to the other?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> No. The spatial pattern is fixed. Points oscillate with different amplitudes and sometimes opposite signs, while nodes remain stationary. The standing pattern is a superposition of traveling waves carrying energy in opposite directions.</p>"
   },
   {
    "body": "<p>A fixed endpoint requires zero displacement and produces an inverted reflected displacement. An ideal free endpoint requires zero transverse slope because no external transverse force acts there. It reflects without displacement inversion, producing an antinode at the end. Real supports lie between these ideals and may transmit or absorb some energy.</p>",
    "heading": "Fixed versus free reflection",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Which of <span class=\"fl-inline\">C\\cos(kx)\\cos(\\omega t)</span> and <span class=\"fl-inline\">C\\sin(kx)\\cos(\\omega t)</span> satisfies a clamp at <span class=\"fl-inline\">x=0</span>? Assume <span class=\"fl-inline\">C,k&gt;0</span> and <span class=\"fl-inline\">\\omega=ck</span>.</p><p><b>Solution.</b> At the clamp the first displacement is <span class=\"fl-inline\">C\\cos(\\omega t)</span> and the second is zero. Only the sine profile vanishes for all times. To test the other candidate, differentiate with respect to position,</p><span class=\"fl-display\">y_x=-Ck\\sin(kx)\\cos(\\omega t).</span><p>The cosine profile has zero slope at <span class=\"fl-inline\">x=0</span>, giving the ideal free-end condition.</p><p><b>Check.</b> A snapshot at <span class=\"fl-inline\">\\cos(\\omega t)=0</span> cannot tell the two boundaries apart. Both strings look straight at that instant.</p>",
    "heading": "Worked Example 3 - Testing a candidate boundary solution",
    "kind": "example"
   },
   {
    "heading": "Self-check · Is a straight string at rest?",
    "kind": "check",
    "body": "<p>The Gaussian above reaches its clamp at <span class=\"fl-inline\">t_*=x_0/c</span>. If the whole string is straight at that instant, what is its transverse velocity at <span class=\"fl-inline\">x=\\sigma</span>?</p>",
    "answer": "<p>For <span class=\"fl-inline\">F(s)=A\\exp[-(s-x_0)^2/\\sigma^2]</span> the two contributions give <span class=\"fl-inline\">y_t=cF'(x+ct)-cF'(ct-x)</span>. Substitute <span class=\"fl-inline\">ct_*=x_0</span>. At any <span class=\"fl-inline\">x\\ge0</span>,</p><span class=\"fl-display\">y_t(x,t_*)=-\\frac{4Acx}{\\sigma^2}e^{-x^2/\\sigma^2}.</span><p>The support stays still, while the requested point has velocity <span class=\"fl-inline\">-4Ac/(e\\sigma)</span>. This is why zero displacement throughout the string does not mean that the pulse has vanished.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Confined waves, with natural frequencies",
  "page": 9,
  "groups": [
   {
    "body": "<p>Let a uniform string of length <i>L</i> be fixed at <i>x=0</i> and <i>x=L</i>. A standing-wave mode can be written</p><span class=\"fl-display\">y_n(x,t)=A_n\\sin (k_nx)\\cos (\\omega _nt+\\phi _n)</span><p>The sine automatically vanishes at the left end. The right end requires</p><span class=\"fl-display\">\\sin (k_nL)=0</span><p>so</p><span class=\"fl-display\">k_nL=n\\pi,\\quad  n=1,2,3,\\ldots</span><p>The integer <i>n=0</i> gives zero displacement everywhere and is not a vibrating string mode. Therefore</p><span class=\"fl-display\">k_n=\\frac{n\\pi}L,\\quad \\lambda _n=\\frac{2L}n</span><p>and for nondispersive string waves,</p><span class=\"fl-display\">\\omega _n=ck_n=\\frac{n\\pi c}L,\\quad  f_n=\\frac{nc}{2L}</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-49T-10-19.webp\" alt=\"A confined string admits only wavelengths that fit its boundaries · n=1 · n=2 · n=3\"></button><figcaption>The first several fixed-string modes fit an integer number of half-wavelengths between the two endpoints.</figcaption></figure><p>The lowest mode <i>n=1</i> is the fundamental. Higher modes are harmonics because their frequencies are integer multiples of <i>f<sub>1</sub></i>. This exact harmonic relationship depends on uniform tension, uniform mass density, fixed ends, small displacement, and negligible stiffness or dispersion. It is not a universal property of every resonator.</p>",
    "heading": "Two clamps quantize the wave number",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A <span class=\"fl-inline\">0.750\\,\\mathrm m</span> string fixed at both ends supports waves at <span class=\"fl-inline\">120\\,\\mathrm{m/s}</span>. Find its first four natural frequencies.</p><p><b>Solution.</b> Both endpoints are displacement nodes. For the fundamental, the distance between them is half a wavelength, giving <span class=\"fl-inline\">\\lambda_1=2L</span>. Divide wave speed by that wavelength.</p><span class=\"fl-display\">f_1=\\frac{120}{2(0.750)}=80.0\\ \\mathrm{Hz}</span><p>Mode <span class=\"fl-inline\">n</span> fits <span class=\"fl-inline\">n</span> half-wavelengths, so <span class=\"fl-inline\">f_n=n f_1</span>. The next three frequencies are <span class=\"fl-inline\">160</span>, <span class=\"fl-inline\">240</span> and <span class=\"fl-inline\">320\\,\\mathrm{Hz}</span>. Doubling the length at fixed wave speed would halve all four.</p>",
    "heading": "Worked Example 4 - String spectrum",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A string with <i>μ=4.00×10<sup>−3</sup> kg m<sup>−1</sup></i> and <i>L=1.20 m</i> has fundamental <i>50.0 Hz</i>. Find wave speed and tension.</p><p><b>Solution.</b> The fundamental of the fixed string has wavelength <span class=\"fl-inline\">2L</span>. Multiplying by the measured frequency gives the speed without yet using the string’s mass per length.</p><span class=\"fl-display\">c=2Lf_1=120\\ \\mathrm{m\\,s^{-1}}</span><p>For a taut string <span class=\"fl-inline\">c=\\sqrt{T/\\mu}</span>. Square both sides and multiply by <span class=\"fl-inline\">\\mu</span> to recover the tension.</p><span class=\"fl-display\">T=\\mu  c^2=(4.00\\times10^{-3})(120)^2=57.6\\ \\mathrm N</span><p>Mass per length times squared speed has units <span class=\"fl-inline\">\\mathrm{kg\\,m/s^2}</span>, as required for a tension.</p>",
    "heading": "Worked Example 5 - Tension from a measured mode",
    "kind": "example"
   },
   {
    "body": "<p>For mode <i>n</i>, nodes occur at</p><span class=\"fl-display\">x_j=\\frac{jL}n,\\quad  j=0,1,\\ldots,n</span><p>There are <i>n-1</i> interior nodes and <i>n</i> loops or antinodal regions. Adjacent loops oscillate in opposite phase because the sine spatial factor changes sign across a node. \"Same frequency everywhere\" does not mean \"same displacement everywhere.\"</p>",
    "heading": "Nodes, loops, and mode shape",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A fixed string shows three interior nodes. Identify <i>n</i>, the wavelength, and the frequency in terms of <i>L</i> and <i>c</i>.</p><p><b>Solution.</b> Count both fixed ends as nodes. The three interior nodes bring the total to five, which creates four intervals. Each interval is a half-wavelength, so there are four loops and <span class=\"fl-inline\">n=4</span>.</p><span class=\"fl-display\">\\lambda _4=\\frac{2L}4=\\frac L2,\\quad  f_4=\\frac{4c}{2L}=\\frac{2c}L</span><p>As a check, the string contains two full wavelengths. At a fixed speed the frequency is four times the fundamental <span class=\"fl-inline\">c/(2L)</span>.</p>",
    "heading": "Worked Example 6 - Identifying a mode",
    "kind": "example"
   },
   {
    "body": "<p>Can a string fixed at both ends oscillate sinusoidally at a frequency halfway between <i>f<sub>2</sub></i> and <i>f<sub>3</sub></i> as one single mode?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> Not under the ideal model. That frequency fails the right-end boundary condition. The string can have a complicated forced response, but after free transients the natural single-frequency patterns are restricted to the allowed spectrum.</p>"
   },
   {
    "body": "<p>Linearity means that sums of mode solutions are also solutions:</p><span class=\"fl-display\">y(x,t)=\\sum_{n=1}^\\infty[a_n\\cos (\\omega _nt)+b_n\\sin (\\omega _nt)]\\sin \\left(\\frac{n\\pi x}L\\right)</span><p>The coefficients are determined by initial shape <i>y(x,0)</i> and velocity <i>∂ y/∂ t(x,0)</i>. A pluck excites many modes; a carefully prepared sine-shaped displacement with zero velocity excites one. Different modes evolve independently in the ideal linear system.</p><p>Two standing modes with selected phases can momentarily resemble a traveling pulse. This does not contradict the modal viewpoint. Traveling and standing descriptions are different bases for the same linear solution. On a finite string, reflections ensure the natural-frequency basis is particularly convenient.</p>",
    "heading": "General motion as a modal sum",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A string with fixed ends starts at rest with <span class=\"fl-inline\">y(x,0)=a\\sin(\\pi x/L)+b\\sin(3\\pi x/L)</span>. Find the displacement at later times.</p><p><b>Solution.</b> The initial profile is already a sum of modes 1 and 3. Each mode evolves independently. Its time factor must start at one with zero derivative to reproduce the given displacement and velocity, so use a cosine for each.</p><span class=\"fl-display\">y(x,t)=a\\sin \\left(\\frac{\\pi x}L\\right)\\cos (\\omega _1t)+b\\sin \\left(\\frac{3\\pi x}L\\right)\\cos (\\omega _3t)</span><p>Here <span class=\"fl-inline\">\\omega_1=\\pi c/L</span> and <span class=\"fl-inline\">\\omega_3=3\\omega_1</span>. Setting <span class=\"fl-inline\">t=0</span> recovers the given shape. At one quarter of the fundamental period both cosine factors vanish, so the string is momentarily straight even though it is moving.</p>",
    "heading": "Worked Example 7 - A two-mode initial shape",
    "kind": "example"
   },
   {
    "body": "<p>For an ideal linear string, orthogonality makes cross terms vanish when total energy is integrated over the length. Each mode behaves like an independent harmonic oscillator with its own amplitude and phase. Total energy is the sum of modal energies. Damping, nonuniformity, and nonlinear tension can couple or alter modes, but the ideal decomposition remains the starting point.</p>",
    "heading": "Energy in independent modes",
    "major": true
   },
   {
    "body": "<p>If a plucked string shape is not a sine curve, does it violate the wave equation?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> No. A nonsinusoidal shape is represented by a sum of allowed sine modes. Each mode has simple time dependence; their sum can have a complicated instantaneous shape.</p>"
   },
   {
    "heading": "Worked example 7A - Plucking a string one third of the way along",
    "kind": "example",
    "body": "<p><b>Problem.</b> A string of length <span class=\"fl-inline\">L</span> is pulled to height <span class=\"fl-inline\">h</span> at <span class=\"fl-inline\">x=L/3</span> and released from rest. Its sides are straight before release. Compare the first three displacement coefficients in the unnormalized basis <span class=\"fl-inline\">\\sin(n\\pi x/L)</span>.</p><p><b>Solution.</b> Write the initial displacement as <span class=\"fl-inline\">F(x)</span>. The left segment has slope <span class=\"fl-inline\">s_1=3h/L</span> and the right one has slope <span class=\"fl-inline\">s_2=-3h/(2L)</span>. Set <span class=\"fl-inline\">k_n=n\\pi/L</span>. The sine projection is</p><span class=\"fl-display\">a_n=\\frac2L\\int_0^L F(x)\\sin(k_nx)\\,dx.</span><p>Integrate by parts. Because <span class=\"fl-inline\">F(0)=F(L)=0</span>, the boundary term vanishes. Split the integral of <span class=\"fl-inline\">F'(x)\\cos(k_nx)</span> where the slope changes. The endpoint sines vanish and the two pieces leave</p><span class=\"fl-display\">a_n=\\frac{2(s_1-s_2)}{Lk_n^2}\\sin(k_nL/3)</span><span class=\"fl-display\">=\\frac{9h}{n^2\\pi^2}\\sin(n\\pi/3).</span><p>For <span class=\"fl-inline\">n=1,2</span> the sine has the same value, <span class=\"fl-inline\">\\sqrt3/2</span>. For <span class=\"fl-inline\">n=3</span> it vanishes. Thus <span class=\"fl-inline\">a_1=9\\sqrt3\\,h/(2\\pi^2)</span>, <span class=\"fl-inline\">a_2=a_1/4</span> and <span class=\"fl-inline\">a_3=0</span>.</p><p><b>Check.</b> Every third mode has a node at the pluck point. The projection gives zero for each of them. Zero initial velocity also sets every sine-in-time coefficient to zero.</p>"
   },
   {
    "heading": "Self-check · Reflecting the pluck point",
    "kind": "check",
    "body": "<p>Move the pluck from <span class=\"fl-inline\">L/3</span> to <span class=\"fl-inline\">2L/3</span> at the same height. How do the first three coefficients and the energy in each mode change?</p>",
    "answer": "<p>The new profile is <span class=\"fl-inline\">F(L-x)</span>. Substitute <span class=\"fl-inline\">u=L-x</span> in the projection and use</p><span class=\"fl-display\">\\sin[n\\pi(1-u/L)]=(-1)^{n+1}\\sin(n\\pi u/L).</span><p>The first coefficient is unchanged, the second reverses sign and the third stays zero. Every squared coefficient is unchanged. With the same string and zero release velocity, each mode's energy is proportional to <span class=\"fl-inline\">\\omega_n^2a_n^2</span> and is unchanged as well.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Modes in two dimensions",
  "page": 12,
  "groups": [
   {
    "body": "<p>Consider a rectangular membrane occupying <i>0&lt;x&lt;a</i>, <i>0&lt;y&lt;b</i>, fixed around its edge. A separated mode shape that vanishes on all boundaries is</p><span class=\"fl-display\">\\Phi_{nm}(x,y)=\\sin \\left(\\frac{n\\pi x}a\\right)\\sin \\left(\\frac{m\\pi y}b\\right)</span><p>with positive integers <i>n,m</i>. The full displacement can be</p><span class=\"fl-display\">u_{nm}(x,y,t)=A_{nm}\\Phi_{nm}(x,y)\\cos (\\omega _{nm}t+\\phi _{nm})</span><p>The component wave numbers are</p><span class=\"fl-display\">k_x=\\frac{n\\pi}a,\\quad  k_y=\\frac{m\\pi}b</span><p>For a membrane wave speed <i>c</i>,</p><span class=\"fl-display\">k^2=k_x^2+k_y^2</span><p>so</p><span class=\"fl-display\">\\omega _{nm}=\\pi c\\sqrt{\\left(\\frac na\\right)^2+\\left(\\frac mb\\right)^2}</span><p>or</p><span class=\"fl-display\">f_{nm}=\\frac c2\\sqrt{\\left(\\frac na\\right)^2+\\left(\\frac mb\\right)^2}</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-49T-13-18.webp\" alt=\"Two-dimensional boundaries support nodal lines and distinct mode shapes · (1,1) (2,1) (2,2)\"></button><figcaption>Rectangular membrane modes form nodal grids whose frequencies depend on two integer indices and both side lengths.</figcaption></figure><p>This result can be reached by separated variables or by combining four plane waves reflected from the boundaries. The four-wave construction is the two-dimensional analogue of building a standing wave from two counterpropagating waves.</p>",
    "heading": "Rectangular membrane boundaries",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A membrane has <i>a=0.60 m</i>, <i>b=0.40 m</i>, and <i>c=100 m s<sup>−1</sup></i>. Find <i>f<sub>11</sub></i>.</p><p><b>Solution.</b> In the fundamental of a rectangular membrane fixed along its edges, one half-wave spans each dimension. Thus <span class=\"fl-inline\">k_x=\\pi/a</span> and <span class=\"fl-inline\">k_y=\\pi/b</span>. The wave equation gives <span class=\"fl-inline\">\\omega=c\\sqrt{k_x^2+k_y^2}</span>. Divide by <span class=\"fl-inline\">2\\pi</span> to convert the angular frequency to cycles per second.</p><span class=\"fl-display\">f_{11}=50\\sqrt{\\left(\\frac1{0.60}\\right)^2+\\left(\\frac1{0.40}\\right)^2}\\ \\mathrm{Hz}=150.2\\ \\mathrm{Hz}</span><p>The two one-dimensional frequencies are about <span class=\"fl-inline\">83.3</span> and <span class=\"fl-inline\">125\\,\\mathrm{Hz}</span>. The root of their sum of squares exceeds either one, as expected because the membrane curves in both directions.</p>",
    "heading": "Worked Example 8 - Fundamental rectangular mode",
    "kind": "example"
   },
   {
    "body": "<p>On a rectangular membrane fixed along its edges, the pattern of a separated mode is proportional to <span class=\"fl-inline\">\\sin(n\\pi x/a)\\sin(m\\pi y/b)</span>. The first factor vanishes at <span class=\"fl-inline\">x=ja/n</span> for integers <span class=\"fl-inline\">j</span> from <span class=\"fl-inline\">0</span> to <span class=\"fl-inline\">n</span>. Discard the two boundaries to obtain <span class=\"fl-inline\">n-1</span> interior vertical nodal lines. The second factor similarly gives <span class=\"fl-inline\">m-1</span> interior horizontal lines. Each factor changes sign across an interior zero, so adjacent regions oscillate in opposite phase.</p>",
    "heading": "Nodal lines and spatial indices",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A single rectangular mode has two interior vertical nodal lines and three interior horizontal nodal lines. Identify <span class=\"fl-inline\">(n,m)</span> and the number of vibrating regions.</p><p><b>Solution.</b> The two vertical lines divide the width into three half-waves. Three horizontal lines divide the height into four. Thus</p><span class=\"fl-display\">n-1=2,\\qquad m-1=3,\\qquad (n,m)=(3,4).</span><p>Check the positions. The vertical nodes lie at <span class=\"fl-inline\">a/3</span> and <span class=\"fl-inline\">2a/3</span>. The horizontal ones lie at <span class=\"fl-inline\">b/4</span>, <span class=\"fl-inline\">b/2</span> and <span class=\"fl-inline\">3b/4</span>. The <span class=\"fl-inline\">3</span> columns and <span class=\"fl-inline\">4</span> rows give <span class=\"fl-inline\">12</span> vibrating regions. The fixed edges are nodes too and are excluded from the interior count.</p>",
    "heading": "Worked Example 9 - Reading a nodal pattern",
    "kind": "example"
   },
   {
    "body": "<p>Two independent modes can have the same frequency. This is degeneracy. On a square, <span class=\"fl-inline\">\\omega_{nm}</span> depends on <span class=\"fl-inline\">n^2+m^2</span>, so the <span class=\"fl-inline\">(1,2)</span> and <span class=\"fl-inline\">(2,1)</span> modes are degenerate. A nonzero linear combination is another spatial mode at that frequency, and its nodal lines need not lie along the axes.</p><p>On a nonsquare rectangle, exchanging different indices changes the frequency. Other pairs of indices can still yield equal frequencies. For any rectangle the two squared wave-number components add before the square root,</p><span class=\"fl-display\">f_{nm}=\\frac c2\\sqrt{(n/a)^2+(m/b)^2}.</span><p>On a square, <span class=\"fl-inline\">f_{12}/f_{11}=\\sqrt{5/2}</span>. Confinement picks out discrete frequencies, and this ratio shows why the resulting spectrum need not be a harmonic series.</p>",
    "heading": "Degeneracy and nonharmonic spectra",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> For a square membrane of side <i>a</i>, compare <i>f<sub>12</sub></i>, <i>f<sub>21</sub></i>, and <i>f<sub>22</sub></i>.</p><p><b>Solution.</b> In a square the mode formula is <span class=\"fl-inline\">f_{nm}=(c/2a)\\sqrt{n^2+m^2}</span>. Exchanging <span class=\"fl-inline\">n</span> and <span class=\"fl-inline\">m</span> rotates the nodal pattern but preserves the sum of squares. The first two index pairs give <span class=\"fl-inline\">1+4=5</span>, while the last gives <span class=\"fl-inline\">4+4=8</span>.</p><span class=\"fl-display\">f_{12}=f_{21}=\\frac c{2a}\\sqrt5,\\quad  f_{22}=\\frac c{2a}\\sqrt8</span><p>The <span class=\"fl-inline\">(1,2)</span> and <span class=\"fl-inline\">(2,1)</span> shapes are independent modes with the same frequency. The <span class=\"fl-inline\">(2,2)</span> frequency equals <span class=\"fl-inline\">2f_{11}</span> because both indices doubled, but <span class=\"fl-inline\">f_{12}/f_{11}=\\sqrt{5/2}</span> is nonintegral. The full spectrum is therefore inharmonic.</p>",
    "heading": "Worked Example 10 - Degenerate square modes",
    "kind": "example"
   },
   {
    "body": "<p>Does every two-dimensional resonator have frequencies at integer multiples of its lowest frequency?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> No. Boundary constraints use multiple indices, and their squared contributions add before a square root. Some accidental integer ratios occur, but a universal harmonic ladder does not.</p>"
   },
   {
    "body": "<p>A wave vector making angle <span class=\"fl-inline\">\\theta</span> with the positive <span class=\"fl-inline\">x</span> axis has components <span class=\"fl-inline\">k_x=k\\cos\\theta</span> and <span class=\"fl-inline\">k_y=k\\sin\\theta</span>. Reflection at a vertical edge reverses <span class=\"fl-inline\">k_x</span>, while reflection at a horizontal edge reverses <span class=\"fl-inline\">k_y</span>. The four directions combine to form the product of sines that vanishes on the edges. Each direction must fit an integer number of half-waves between opposite edges,</p><span class=\"fl-display\">k_xa=n\\pi,\\quad  k_yb=m\\pi</span><p>For a membrane of width <span class=\"fl-inline\">a=2b</span> and height <span class=\"fl-inline\">b</span>, substitute <span class=\"fl-inline\">k_x=n\\pi/(2b)</span> and <span class=\"fl-inline\">k_y=m\\pi/b</span> into <span class=\"fl-inline\">\\omega^2=c^2(k_x^2+k_y^2)</span>. This gives</p><span class=\"fl-display\">\\omega _{nm}^2=\\left(\\frac{\\pi c}b\\right)^2\\frac{n^2+4m^2}4</span><p>With this choice of axes the shorter vertical dimension makes a given vertical index contribute four times as much to the squared frequency as the same horizontal index.</p>",
    "heading": "Reflection geometry and the chapter's a=2b example",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A rectangular membrane fixed along its edges has dimensions <span class=\"fl-inline\">a=2b</span>. Find <span class=\"fl-inline\">f_{21}/f_{11}</span>.</p><p><b>Solution.</b> Use <span class=\"fl-inline\">f_{nm}=(c/2)\\sqrt{(n/a)^2+(m/b)^2}</span>. The speed factor cancels in the ratio. Only the index along the long side changes, giving a term <span class=\"fl-inline\">1/b^2</span> in place of <span class=\"fl-inline\">1/(4b^2)</span>.</p><span class=\"fl-display\">\\frac{f_{21}}{f_{11}}=\\sqrt{\\frac{(2/(2b))^2+(1/b)^2}{(1/(2b))^2+(1/b)^2}}=\\sqrt{\\frac2{1.25}}=1.265</span><p>A second half-wave along the long side increases the frequency by about <span class=\"fl-inline\">26.5\\%</span>. It does not double the whole frequency because the curvature contribution from the shorter side is unchanged.</p>",
    "heading": "Worked Example 11 - Frequency ratio on a 2:1 membrane",
    "kind": "example"
   },
   {
    "body": "<p>The mouth and vocal tract form a complicated resonant cavity. Vocal cords supply a source containing many frequencies; cavity modes emphasize some components more than others. Changing tongue and lip geometry changes resonances and therefore vowel quality even when vocal-cord pitch remains similar.</p><p>Sound speed depends on gas properties. Replacing air with a lower-density gas such as helium raises cavity resonant frequencies while vocal-cord mechanical frequency may change less. The resulting spectral filtering alters perceived voice quality. This is a mode effect, not simply \"the person speaks faster.\"</p>",
    "heading": "Cavities, vowels, and sound speed",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> If sound speed in an ideal cavity rises by a factor of <span class=\"fl-inline\">2.8</span>, how do the mode frequencies change?</p><p><b>Solution.</b> Hold the geometry and boundary conditions fixed. Each allowed wave number <span class=\"fl-inline\">k_j</span> stays the same. In the nondispersive model <span class=\"fl-inline\">\\omega_j=ck_j</span>, so for every nonzero mode</p><span class=\"fl-display\">\\frac{f'_j}{f_j}=\\frac{c'k_j}{ck_j}=2.8.</span><p>For instance, a <span class=\"fl-inline\">500\\,\\mathrm{Hz}</span> resonance moves to <span class=\"fl-inline\">1400\\,\\mathrm{Hz}</span>. Ratios between resonant frequencies stay fixed. A mechanical source driving the cavity need not change its own frequency by this factor.</p><p><b>Safety note.</b> This scaling example is theoretical. Inhaling gases can cause oxygen deprivation and should not be performed as a casual experiment.</p>",
    "heading": "Worked Example 12 - Scaling cavity modes",
    "kind": "example"
   },
   {
    "heading": "Worked example 12A - Degeneracy without a square",
    "kind": "example",
    "body": "<p><b>Problem.</b> The edges of a uniform rectangular membrane have lengths <span class=\"fl-inline\">a=2b</span> and <span class=\"fl-inline\">b</span>. Can two different patterns share a frequency even though interchanging the indices changes it?</p><p><b>Solution.</b> Factor the frequency as <span class=\"fl-inline\">f_{nm}=c\\sqrt{n^2+4m^2}/(4b)</span>. Compare a four-column pattern with one row to a two-column pattern with two rows,</p><span class=\"fl-display\">4^2+4(1)^2=20,\\qquad 2^2+4(2)^2=20.</span><p>Thus <span class=\"fl-inline\">f_{41}=f_{22}=c\\sqrt{20}/(4b)</span>. Their nodal grids differ. The first has three vertical interior lines and the second has one vertical and one horizontal. They are independent because their sine factors are orthogonal.</p><p><b>Check.</b> The swapped pair <span class=\"fl-inline\">(1,4)</span> instead gives <span class=\"fl-inline\">1+4(16)=65</span>. This degeneracy relies on the numerical aspect ratio, not a symmetry that interchanges the two axes.</p>"
   },
   {
    "heading": "Self-check · Splitting the rectangular pair",
    "kind": "check",
    "body": "<p>Start with <span class=\"fl-inline\">a=2b</span> and increase <span class=\"fl-inline\">a</span> slightly at fixed <span class=\"fl-inline\">b</span> and wave speed. Which of <span class=\"fl-inline\">(4,1)</span> and <span class=\"fl-inline\">(2,2)</span> has the lower frequency afterward?</p>",
    "answer": "<p>Compare the squares before taking square roots,</p><span class=\"fl-display\">f_{41}^2-f_{22}^2=\\frac{3c^2}{4}\\left(\\frac4{a^2}-\\frac1{b^2}\\right).</span><p>At <span class=\"fl-inline\">a=2b</span> the difference vanishes. For <span class=\"fl-inline\">a&gt;2b</span> it is negative, so <span class=\"fl-inline\">(4,1)</span> is lower. Increasing the width relaxes the curvature more for the shape with four columns.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Coupled pendulums",
  "page": 16,
  "groups": [
   {
    "body": "<p>Let two equal pendulums have uncoupled angular frequency <i>ω<sub>0</sub></i>, mass <i>m</i>, small displacements <i>x,y</i>, and coupling spring constant <i>k</i> in the linearized coordinate. Their equations are</p><span class=\"fl-display\">m\\ddot x=-m\\omega_0 ^2x-k(x-y)</span><span class=\"fl-display\">m\\ddot y=-m\\omega_0 ^2y-k(y-x)</span><p>For a single-frequency mode the ratio of the two displacements is fixed. Represent both motions by the real parts of</p><span class=\"fl-display\">x=Ae^{i\\omega  t},\\quad  y=Be^{i\\omega  t}</span><p>Each second derivative multiplies its amplitude by <span class=\"fl-inline\">-\\omega^2</span>. Divide out <span class=\"fl-inline\">m e^{i\\omega t}</span> and collect coefficients,</p><span class=\"fl-display\">\\left(\\omega ^2-\\omega_0 ^2-\\frac km\\right)A=-\\frac km B</span><span class=\"fl-display\">\\left(\\omega ^2-\\omega_0 ^2-\\frac km\\right)B=-\\frac km A</span><p>Write <span class=\"fl-inline\">D=\\omega^2-\\omega_0^2-k/m</span>. Combining the equations gives <span class=\"fl-inline\">D^2 A=(k/m)^2A</span>, and the same holds for <span class=\"fl-inline\">B</span>. A nonzero motion therefore requires</p><span class=\"fl-display\">D^2-(k/m)^2=0.</span><p>The allowed values of <span class=\"fl-inline\">\\omega^2</span> are the eigenvalues. At each one, the vector <span class=\"fl-inline\">(A,B)</span> describes the mode shape. The equations fix its direction for a nondegenerate mode, leaving its overall amplitude to the initial conditions.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-49T-17-14.webp\" alt=\"Coupled oscillators have in-phase and out-of-phase normal motions · in phase out of phase\"></button><figcaption>Equal coupled pendulums have symmetric motion with an unstretched spring and antisymmetric motion with extra restoring force.</figcaption></figure>",
    "heading": "Equations of motion",
    "major": true
   },
   {
    "body": "<p>For <i>A=B</i>, the spring extension vanishes. The frequency is</p><span class=\"fl-display\">\\omega _1^2=\\omega_0 ^2</span><p>For <i>A=-B</i>, relative extension doubles and</p><span class=\"fl-display\">\\omega _2^2=\\omega_0 ^2+\\frac{2k}m</span><p>The first mode is symmetric and lower in frequency. The second is antisymmetric and higher because the spring adds restoring force.</p>",
    "heading": "Symmetry solves the eigenproblem",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Two identical pendulums with uncoupled frequency <span class=\"fl-inline\">\\omega_0=3.00\\,\\mathrm{rad/s}</span> are connected by a spring with <span class=\"fl-inline\">k/m=0.500\\,\\mathrm{s^{-2}}</span>. Find the two small-oscillation angular frequencies.</p><p><b>Solution.</b> For equal displacements the spring’s length stays fixed. It adds no restoring force to the symmetric motion, leaving</p><span class=\"fl-display\">\\omega _1=3.00\\ \\mathrm{rad\\,s^{-1}}</span><p>For opposite displacements <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">-x</span>, the spring changes length by <span class=\"fl-inline\">2x</span> in magnitude. The restoring acceleration gains a term <span class=\"fl-inline\">-2kx/m</span>, giving <span class=\"fl-inline\">\\omega_2^2=\\omega_0^2+2k/m</span>.</p><span class=\"fl-display\">\\omega _2=\\sqrt{9.00+1.00}=3.162\\ \\mathrm{rad\\,s^{-1}}</span><p>The difference is about <span class=\"fl-inline\">0.162\\,\\mathrm{rad/s}</span>. Starting with just one pendulum displaced excites both modes, producing a slowly varying amplitude on top of the rapid oscillation.</p>",
    "heading": "Worked Example 13 - Coupled frequencies",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two identical spring-coupled pendulums have measured mode frequencies <span class=\"fl-inline\">4.00</span> and <span class=\"fl-inline\">4.50\\,\\mathrm{rad/s}</span>. Infer <span class=\"fl-inline\">k/m</span>.</p><p><b>Solution.</b> The symmetric mode measures the uncoupled squared frequency. Only the antisymmetric mode stretches the coupling spring. Subtract the two squared frequencies to remove the common pendulum term.</p><span class=\"fl-display\">\\omega _2^2-\\omega _1^2=\\frac{2k}m</span><p>Divide by two to isolate the stiffness per mass.</p><span class=\"fl-display\">\\frac km=\\frac{4.50^2-4.00^2}2=2.125\\ \\mathrm s^{-2}</span><p>As a check, adding twice this value to <span class=\"fl-inline\">4.00^2</span> gives <span class=\"fl-inline\">20.25\\,\\mathrm{s^{-2}}</span>, whose square root is <span class=\"fl-inline\">4.50\\,\\mathrm{rad/s}</span>. The difference of the squares is much larger here than the square of the difference.</p>",
    "heading": "Worked Example 14 - Recovering coupling",
    "kind": "example"
   },
   {
    "body": "<p>Define</p><span class=\"fl-display\">q_s=\\frac{x+y}{\\sqrt2},\\quad  q_a=\\frac{x-y}{\\sqrt2}</span><p>Adding and subtracting the original equations yields</p><span class=\"fl-display\">\\ddot q_s+\\omega_0 ^2q_s=0</span><span class=\"fl-display\">\\ddot q_a+\\left(\\omega_0 ^2+\\frac{2k}m\\right)q_a=0</span><p>The coupled coordinates <i>x,y</i> have become two independent oscillators. This transformation is the practical power of normal modes.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-49T-19-23.webp\" alt=\"Normal coordinates separate two coupled displacements · x1 · mass 1 · x2 · mass 2 · q plus · x1 + x2 · q minus · x1 - x2\"></button><figcaption>A coordinate rotation from physical displacements to symmetric and antisymmetric combinations diagonalizes the coupled equations.</figcaption></figure>",
    "heading": "Normal coordinates",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> At release <span class=\"fl-inline\">x(0)=X</span>, <span class=\"fl-inline\">y(0)=0</span> and both velocities vanish. Find <span class=\"fl-inline\">x(t)</span> and <span class=\"fl-inline\">y(t)</span>.</p><p><b>Solution.</b> The displacement projects equally onto the normalized modes, <span class=\"fl-inline\">q_s(0)=q_a(0)=X/\\sqrt2</span>. Both start from rest, so</p><span class=\"fl-display\">q_s=\\frac{X}{\\sqrt2}\\cos(\\omega_1t),\\qquad</span><span class=\"fl-display\">q_a=\\frac{X}{\\sqrt2}\\cos(\\omega_2t).</span><p>Take the normalized sum and difference to return to the physical coordinates,</p><span class=\"fl-display\">x(t)=\\frac X2[\\cos (\\omega _1t)+\\cos (\\omega _2t)]</span><span class=\"fl-display\">y(t)=\\frac X2[\\cos (\\omega _1t)-\\cos (\\omega _2t)]</span><p><b>Check.</b> At <span class=\"fl-inline\">t=0</span> the two terms in <span class=\"fl-inline\">x</span> add and those in <span class=\"fl-inline\">y</span> cancel. Both time derivatives vanish. The second bob initially accelerates toward the displaced one, since <span class=\"fl-inline\">\\ddot y(0)=X(\\omega_2^2-\\omega_1^2)/2=kX/m</span>.</p>",
    "heading": "Worked Example 15 - Initial displacement of one pendulum",
    "kind": "example"
   },
   {
    "body": "<p>For the release just considered, set <span class=\"fl-inline\">\\bar\\omega=(\\omega_1+\\omega_2)/2</span> and <span class=\"fl-inline\">\\Delta\\omega=\\omega_2-\\omega_1</span>. The sum and difference of the two mode cosines can be written as products.</p><span class=\"fl-display\">x=X\\cos(\\bar\\omega t)\\cos(\\Delta\\omega t/2),</span><span class=\"fl-display\">y=X\\sin(\\bar\\omega t)\\sin(\\Delta\\omega t/2).</span><p>The rapid factors describe individual swings. The slow factors tell us which pendulum has the larger amplitude. The first minimum of the <span class=\"fl-inline\">x</span> envelope occurs when <span class=\"fl-inline\">\\Delta\\omega t/2=\\pi/2</span>. Thus the transfer time is <span class=\"fl-inline\">\\pi/\\Delta\\omega</span> and the first return of the amplitude envelope takes twice as long. With weak coupling the small difference frequency explains how many swings can pass before the second pendulum takes over.</p>",
    "heading": "Timing the exchange between the pendulums"
   },
   {
    "body": "<p>If coupling <i>k</i> tends to zero, what happens to modes?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> The two frequencies become degenerate at <i>ω<sub>0</sub></i>. Any independent combination of the two pendulum motions is then allowed because there is no coupling to select symmetric and antisymmetric patterns uniquely.</p>"
   },
   {
    "heading": "Self-check · Has the whole state returned?",
    "kind": "check",
    "body": "<p>Two ideal modes start from rest with angular frequencies <span class=\"fl-inline\">3.50</span> and <span class=\"fl-inline\">3.90\\,\\mathrm{rad/s}</span>, treated as exact. When do their envelope magnitudes first recur? At that time have the pendulums returned to their original positions and velocities?</p>",
    "answer": "<p>Relative phase grows at <span class=\"fl-inline\">0.40\\,\\mathrm{rad/s}</span>, so the envelopes recur at</p><span class=\"fl-display\">T_b=\\frac{2\\pi}{0.40}\\,\\mathrm s=5\\pi\\,\\mathrm s.</span><p>The cycle counts are <span class=\"fl-inline\">3.50/0.40=8.75</span> and <span class=\"fl-inline\">3.90/0.40=9.75</span>. The two cosines are both zero at that instant, so both bobs pass through equilibrium. Their velocities are generally nonzero. Four such intervals give the first whole-state return, at <span class=\"fl-inline\">20\\pi\\,\\mathrm s</span>, after 35 and 39 cycles.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Linear systems",
  "page": 19,
  "groups": [
   {
    "body": "<p>For a linear system whose coefficients do not change with time, special solutions have a fixed spatial or coordinate pattern multiplied by exponential time dependence. For stable conservative vibration, the exponentials are imaginary and the motion is sinusoidal. A general motion can be expressed as a superposition of these special modes.</p><p>In finite-dimensional notation,</p><span class=\"fl-display\">\\mathbf M\\ddot{\\mathbf x}+\\mathbf K\\mathbf x=0</span><p>where <b><i>M</i></b> is the mass matrix and <b><i>K</i></b> the stiffness matrix. Try</p><span class=\"fl-display\">\\mathbf x=\\mathbf a e^{i\\omega  t}</span><p>Then</p><span class=\"fl-display\">(\\mathbf K-\\omega ^2\\mathbf M)\\mathbf a=0</span><p>Nonzero <b><i>a</i></b> requires</p><span class=\"fl-display\">\\det(\\mathbf K-\\omega ^2\\mathbf M)=0</span><p>The roots give natural frequencies; the corresponding vectors give mode shapes.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-49T-20-17.webp\" alt=\"A linear system evolves as a sum of independent modal responses · = + +\"></button><figcaption>A general linear vibration is decomposed into independent modal coordinates, each evolving as a simple oscillator.</figcaption></figure>",
    "heading": "The general normal-mode principle",
    "major": true
   },
   {
    "body": "<p>A system with <i>N</i> independent coordinates generally has <i>N</i> modes, counting degeneracy, under standard conservative assumptions. A continuous string has infinitely many degrees of freedom and an infinite sequence of modes. A rectangular membrane has a two-index infinity, but its modes are still countable.</p><p>Constraints reduce degrees of freedom. Symmetry can create degeneracy. Zero-frequency modes may represent free translation or rotation rather than vibration. Instability can produce real exponential growth instead of sinusoidal motion. The broad principle is exponential modal structure, not a guarantee that every exponent is purely imaginary.</p>",
    "heading": "Degrees of freedom and mode count",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Find the mode vectors and squared frequencies for <span class=\"fl-inline\">\\mathbf M=m\\mathbf I</span> and</p><span class=\"fl-display\">\\mathbf K=\\begin{pmatrix} k_0+k_c&amp;-k_c\\\\-k_c&amp;k_0+k_c\\end{pmatrix}</span><p><b>Solution.</b> Swapping the two coordinates leaves the system unchanged. Try the symmetric vector <span class=\"fl-inline\">(1,1)</span> and the antisymmetric vector <span class=\"fl-inline\">(1,-1)</span> in <span class=\"fl-inline\">\\mathbf K\\mathbf u=\\omega^2\\mathbf M\\mathbf u</span>.</p><p>In the symmetric case each row gives <span class=\"fl-inline\">(k_0+k_c)-k_c=k_0</span>. Dividing by <span class=\"fl-inline\">m</span> gives <span class=\"fl-inline\">\\omega_s^2=k_0/m</span>. In the antisymmetric case the two coupling terms reinforce. The row results have opposite signs and magnitude <span class=\"fl-inline\">k_0+2k_c</span>, so</p><span class=\"fl-display\">\\omega _a^2=\\frac{k_0+2k_c}m</span><p>Setting <span class=\"fl-inline\">k_c=0</span> makes the two frequencies coincide, as expected for independent identical oscillators.</p>",
    "heading": "Worked Example 16 - Two-degree matrix system",
    "kind": "example"
   },
   {
    "body": "<p>Consider real normal modes of a system with symmetric stiffness <span class=\"fl-inline\">K</span> and positive definite symmetric mass matrix <span class=\"fl-inline\">M</span>. Starting with <span class=\"fl-inline\">K\\mathbf a_s=\\omega_s^2M\\mathbf a_s</span>, multiply from the left by <span class=\"fl-inline\">\\mathbf a_r^T</span>. The left side can be written in two ways,</p><span class=\"fl-display\">\\mathbf a_r^TK\\mathbf a_s=(K\\mathbf a_r)^T\\mathbf a_s</span><span class=\"fl-display\">=\\omega_r^2\\mathbf a_r^TM\\mathbf a_s.</span><p>Subtracting the equation involving <span class=\"fl-inline\">\\omega_s^2</span> gives <span class=\"fl-inline\">(\\omega_s^2-\\omega_r^2)\\mathbf a_r^TM\\mathbf a_s=0</span>. For distinct nonnegative frequencies this yields</p><span class=\"fl-display\">\\mathbf a_r^{\\mathrm T}\\mathbf M\\mathbf a_s=0\\quad \\text{when }\\omega _r\\ne\\omega _s</span><p>Choose unit modal masses, <span class=\"fl-inline\">\\mathbf a_n^TM\\mathbf a_n=1</span>. Then the projection of a displacement onto mode <span class=\"fl-inline\">n</span> is</p><span class=\"fl-display\">q_n=\\mathbf a_n^TM\\mathbf x.</span><p>The cross terms in the kinetic and potential energies vanish in this basis. If several frequencies coincide, the subtraction no longer proves orthogonality. One can still choose a mass-orthonormal basis in that subspace. A drive can select a combination of those modes while leaving their free frequencies unchanged.</p>",
    "heading": "Orthogonality and independent evolution",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> An initial coordinate vector is <i>(3,1)</i>. Express it as a sum of symmetric <i>(1,1)</i> and antisymmetric <i>(1,-1)</i> vectors.</p><p><b>Solution.</b> Assign one unknown coefficient to each shape.</p><span class=\"fl-display\">(3,1)=a(1,1)+b(1,-1)</span><p>The first coordinates give <span class=\"fl-inline\">a+b=3</span> and the second give <span class=\"fl-inline\">a-b=1</span>. Adding yields <span class=\"fl-inline\">2a=4</span>, so <span class=\"fl-inline\">a=2</span>. Subtracting yields <span class=\"fl-inline\">2b=2</span>, so <span class=\"fl-inline\">b=1</span>. Reconstructing the vector gives <span class=\"fl-inline\">(2,2)+(1,-1)=(3,1)</span>. The symmetric coordinate starts at twice the antisymmetric amplitude in this basis.</p>",
    "heading": "Worked Example 17 - Modal projection concept",
    "kind": "example"
   },
   {
    "body": "<p>Superposition requires linearity. Large-amplitude strings can change tension; pendulum restoring force is not exactly proportional to angle; contacts can open; materials can yield. These nonlinearities mix modes and create new frequencies. Time-varying coefficients can parametrically couple modes. Damping may preserve approximate modes when proportional, or produce complex nonorthogonal modes more generally. External forcing does not erase modes but determines which are strongly driven through frequency and spatial overlap.</p><p>The modal method remains useful because many systems are nearly linear for small disturbances. Engineers compute structural modes, acousticians calculate room modes, chemists describe molecular vibrations, and electrical engineers diagonalize coupled resonators.</p>",
    "heading": "Limits of the principle",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A force pattern on two identical coupled masses is exactly antisymmetric. Which mode does it drive directly?</p><p><b>Solution.</b> Write the force vector as <span class=\"fl-inline\">(F,-F)</span>. Take its dot product with each normalized displacement pattern to find the generalized forces,</p><span class=\"fl-display\">Q_s=\\frac{F-F}{\\sqrt2}=0,\\qquad</span><span class=\"fl-display\">Q_a=\\frac{F+F}{\\sqrt2}=\\sqrt2F.</span><p>Only the antisymmetric mode is driven. Its response is enhanced near its resonance. A pre-existing symmetric motion can continue freely, even though the drive adds no energy to it.</p>",
    "heading": "Worked Example 18 - Resonant mode selection",
    "kind": "example"
   },
   {
    "body": "<p>Can a linear system move non-sinusoidally even though all its modes are sinusoidal?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> Yes. A sum of several sinusoids with different frequencies is generally not one sinusoid. The mode coordinates remain simple while physical coordinates can look complicated.</p>"
   },
   {
    "body": "<p>Quantum probability amplitudes satisfy linear evolution equations. A quantum system need not have definite energy, just as a vibrating object need not have a single frequency. Its state can be expanded in states of definite energy. Each energy eigenstate accumulates a phase at its characteristic angular frequency through <i>E=</i>ℏ<i>ω</i>.</p><p>The analogy is structural:</p><ul><li>classical natural frequency corresponds to quantum energy divided by ℏ;</li><li>classical mode shape corresponds to a quantum energy eigenfunction;</li><li>classical modal amplitude and phase correspond to complex expansion coefficients;</li><li>superposition reconstructs the general state.</li></ul><p>Measurement adds specifically quantum rules, so the analogy should not be pushed into classical hidden trajectories. The lecture's point is that the mathematics of linear modes is one of the most far-reaching patterns in physics.</p>",
    "heading": "Quantum connection",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A quantum amplitude contains energies <i>E<sub>1</sub></i> and <i>E<sub>2</sub></i>. What angular frequency governs their relative phase?</p><p><b>Solution.</b> The two components evolve with factors <span class=\"fl-inline\">e^{-iE_1t/\\hbar}</span> and <span class=\"fl-inline\">e^{-iE_2t/\\hbar}</span>. Factor out the first, common phase. The remaining factor is <span class=\"fl-inline\">e^{-i(E_2-E_1)t/\\hbar}</span>, so writing it as <span class=\"fl-inline\">e^{-i\\Delta\\omega t}</span> gives</p><span class=\"fl-display\">\\Delta\\omega =\\frac{E_2-E_1}{\\hbar }</span><p>An observable that mixes the two states can oscillate at <span class=\"fl-inline\">|\\Delta\\omega|</span>. Adding the same constant to both energies leaves this beat frequency unchanged. If the energies coincide there is no relative phase drift.</p>",
    "heading": "Worked Example 19 - Two-energy-state beating",
    "kind": "example"
   },
   {
    "heading": "Self-check · Projecting onto unequal masses",
    "kind": "check",
    "body": "<p>Two masses <span class=\"fl-inline\">m,2m</span> are connected only to one another by a spring. Their translation and vibration patterns are <span class=\"fl-inline\">(1,1)</span> and <span class=\"fl-inline\">(2,-1)</span>. Start from displacement <span class=\"fl-inline\">(3d,0)</span> and zero velocities. Which part stays constant?</p>",
    "answer": "<p>Write <span class=\"fl-inline\">(3d,0)=a(1,1)+b(2,-1)</span>. The second row gives <span class=\"fl-inline\">a=b</span> and the first gives <span class=\"fl-inline\">3b=3d</span>, so <span class=\"fl-inline\">a=b=d</span>. The common translation stays at <span class=\"fl-inline\">(d,d)</span> while the relative mode oscillates. The independent center-of-mass check is</p><span class=\"fl-display\">X_{\\rm cm}=\\frac{m(3d)+2m(0)}{3m}=d.</span><p>The uncoupled translation coordinate would drift if it started with nonzero velocity.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 23,
  "groups": [
   {
    "heading": "Integrated problem-solving clinic",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Before solving for frequency, test the shape at every boundary. A sine factor suits zero displacement at the origin; a cosine suits zero slope there. In two dimensions, each factor must satisfy its own pair of edges. A candidate that fails one boundary is not repaired by choosing a clever frequency.</p>",
    "heading": "Boundary-first reasoning",
    "major": true
   },
   {
    "body": "<p>Count half-wavelengths. A fixed string mode fits <i>n</i> half-wavelengths in <i>L</i>. A rectangular membrane fits independent integer counts along <i>a</i> and <i>b</i>. This geometric picture catches index swaps and missing factors of two.</p>",
    "heading": "Geometry-first reasoning",
    "major": true
   },
   {
    "body": "<p>For identical coupled systems, try symmetric and antisymmetric patterns. Symmetry often supplies eigenvectors without a determinant. Then use force reasoning to decide which frequency is higher. An eigenvector specifies ratios, not overall size; equations of free motion cannot determine amplitude without initial conditions.</p>",
    "heading": "Symmetry-first reasoning",
    "major": true
   },
   {
    "body": "<p>Stretch a low-tension string safely, drive it with a small mechanical shaker, and scan frequency while observing antinodes with a stroboscope or camera. Record resonance frequencies and compare them with integer multiples. Change tension and test the square-root scaling. For a two-dimensional analogue, sprinkle lightweight indicator particles on a safely driven plate at low amplitude to reveal nodal lines, while using hearing protection and keeping hands away from moving equipment. Real plates differ from ideal membranes because bending stiffness changes dispersion; that discrepancy is an opportunity to test model assumptions.</p>",
    "heading": "Laboratory proposal",
    "major": true
   },
   {
    "heading": "Deep reasoning extensions",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Assume one mode can be written as a product <i>y(x,t)=X(x)τ(t)</i>. Substitute into the wave equation:</p><span class=\"fl-display\">X\\ddot\\tau=c^2X''\\tau</span><p>Divide by <i>c<sup>2</sup>Xτ</i>:</p><span class=\"fl-display\">\\frac{X''}X=\\frac{\\ddot\\tau}{c^2\\tau }</span><p>The left side depends only on <i>x</i>, while the right depends only on <i>t</i>. For equality at every point and time, both must equal a constant. Stable oscillation requires a negative constant, conventionally <i>-k<sup>2</sup></i>:</p><span class=\"fl-display\">X''+k^2X=0,\\quad \\ddot\\tau+\\omega ^2\\tau =0,\\quad \\omega =ck</span><p>The spatial solution is <i>X=Csin kx+Dcos kx</i>. The left clamp sets <i>D=0</i>. The right clamp sets <i>sin kL=0</i>, yielding <i>k=nπ/L</i>. Boundary quantization is therefore not an extra postulate. It follows from asking a separated wave-equation solution to obey both endpoints.</p><p>The choice of negative separation constant also has physical content. A positive constant would produce exponential spatial functions and exponential temporal growth or decay rather than stable free vibration under the ideal conservative model. A zero constant produces a linear spatial function and uniform-velocity time function; with both endpoints fixed, only the trivial zero solution survives.</p>",
    "heading": "Extension 1 - Separation of variables on a fixed string",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A string mode satisfies <span class=\"fl-inline\">X''+k^2X=0</span>, <span class=\"fl-inline\">X(0)=0</span> and <span class=\"fl-inline\">X'(L)=0</span>. Find the allowed wave numbers.</p><p><b>Solution.</b> For <span class=\"fl-inline\">k&gt;0</span> the left clamp selects <span class=\"fl-inline\">X=C\\sin(kx)</span>. The massless free end requires</p><span class=\"fl-display\">X'(L)=Ck\\cos  kL=0</span><p>A nonzero mode then has <span class=\"fl-inline\">\\cos(kL)=0</span>, so</p><span class=\"fl-display\">kL=(n+\\frac12)\\pi,\\quad  n=0,1,2,\\ldots</span><p>The fundamental is a quarter-wave pattern, with <span class=\"fl-inline\">\\lambda_0=4L</span>. The following frequencies are odd multiples of the fundamental.</p><p><b>Check.</b> At <span class=\"fl-inline\">k=0</span> the general solution is <span class=\"fl-inline\">X=Ax+B</span>. The two endpoints force <span class=\"fl-inline\">B=0</span> and <span class=\"fl-inline\">A=0</span>. This special case yields no extra mode.</p>",
    "heading": "Worked Example 20 - Mixed boundary conditions",
    "kind": "example"
   },
   {
    "body": "<p>The ideal fixed endpoint has displacement reflection coefficient <i>-1</i>; the ideal free endpoint has <i>+1</i>. A junction between two strings generally has partial reflection and transmission. Their characteristic impedances are proportional to <i>√(Tμ)</i> under common tension. Matching displacement and transverse force at the junction produces coefficients determined by impedance contrast.</p><p>The two ideal endpoints are limiting cases. An infinitely heavy or rigid termination cannot move and approaches the fixed condition. A termination exerting negligible transverse force approaches the free condition. A matched termination absorbs or transmits energy with little reflection. This perspective clarifies that reflection phase is controlled by a boundary's response, not by a universal rule that every reflected pulse inverts.</p><p>Energy conservation requires reflected plus transmitted power to equal incident power in a lossless junction. Amplitude coefficients alone cannot be squared and added without accounting for impedance, because equal displacement amplitude in two media need not mean equal power.</p>",
    "heading": "Extension 2 - Reflection coefficients and impedance",
    "major": true
   },
   {
    "body": "<p>A displacement pulse inverts at a clamp. Does this reversal of sign also reverse the sign of the energy density? What happens to the energy flux?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p>For a string with mass per length <span class=\"fl-inline\">\\mu</span> and tension <span class=\"fl-inline\">T</span>, the quadratic density and the signed power through a point are</p><span class=\"fl-display\">\\mathcal E=\\tfrac12\\mu y_t^2+\\tfrac12Ty_x^2,\\qquad</span><span class=\"fl-display\">P_x=-Ty_xy_t.</span><p>Changing the sign of both derivatives preserves the density. A right-going profile has <span class=\"fl-inline\">y_t=-cy_x</span> and positive power, while a left-going profile has <span class=\"fl-inline\">y_t=cy_x</span> and negative power. It is the change in propagation direction that reverses the power. At the clamp itself <span class=\"fl-inline\">y_t=0</span>, so no energy crosses it.</p>"
   },
   {
    "body": "<p>The fixed-string spatial modes obey</p><span class=\"fl-display\">\\int_0^L\\sin \\left(\\frac{n\\pi x}L\\right)\\sin \\left(\\frac{m\\pi x}L\\right)\\,dx=\\begin{cases}0&amp;n\\ne m\\\\ L/2&amp;n=m\\ge1\\end{cases}</span><p>Orthogonality lets one extract coefficients. If initial displacement is <i>f(x)</i> and velocity is zero,</p><span class=\"fl-display\">f(x)=\\sum_{n=1}^\\infty a_n\\sin \\left(\\frac{n\\pi x}L\\right)</span><p>then multiply by mode <i>m</i>, integrate, and use the orthogonality sieve:</p><span class=\"fl-display\">a_m=\\frac2L\\int_0^L f(x)\\sin \\left(\\frac{m\\pi x}L\\right)\\,dx</span><p>Initial velocity has its own sine-series coefficients and supplies the sine-in-time terms. Thus normal-mode analysis and Fourier series are the same structural operation on a finite domain.</p>",
    "heading": "Extension 3 - Orthogonality on the string",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Let <span class=\"fl-inline\">f(x)=F\\sin(\\pi x/L)+G\\sin(2\\pi x/L)</span>. Calculate <span class=\"fl-inline\">a_2</span> by projection onto the second fixed-end mode.</p><p><b>Solution.</b> Multiply by the second mode shape and integrate. Its squared norm on <span class=\"fl-inline\">[0,L]</span> is <span class=\"fl-inline\">L/2</span>, so divide by <span class=\"fl-inline\">L/2</span> to isolate its coefficient.</p><span class=\"fl-display\">a_2=\\frac2L\\int_0^L[F\\sin (\\frac{\\pi x}L)+G\\sin (\\frac{2\\pi x}L)]\\sin (\\frac{2\\pi x}L)\\,dx</span><p>The product of the two different sines is half the difference between <span class=\"fl-inline\">\\cos(\\pi x/L)</span> and <span class=\"fl-inline\">\\cos(3\\pi x/L)</span>. Each cosine integrates to zero over the interval. The squared second sine averages to <span class=\"fl-inline\">1/2</span>, leaving <span class=\"fl-inline\">a_2=(2/L)G(L/2)=G</span>.</p>",
    "heading": "Worked Example 21 - One projected coefficient",
    "kind": "example"
   },
   {
    "body": "<p>Plucking at <span class=\"fl-inline\">x=pL</span>, with <span class=\"fl-inline\">0&lt;p&lt;1</span>, makes a triangular profile of height <span class=\"fl-inline\">h</span> in the small-displacement approximation,</p><span class=\"fl-display\">f(x)=\\begin{cases}\\frac{hx}{pL}&amp;0\\le x\\le pL\\\\[4pt]\\frac{h(L-x)}{(1-p)L}&amp;pL\\le x\\le L\\end{cases}</span><p>Project this shape onto <span class=\"fl-inline\">\\sin(n\\pi x/L)</span> with <span class=\"fl-inline\">k_n=n\\pi/L</span>. Integration by parts eliminates the zero endpoint values, leaving</p><span class=\"fl-display\">a_n=\\frac{2}{Lk_n}\\int_0^L f'(x)\\cos(k_nx)\\,dx.</span><p>The slopes are <span class=\"fl-inline\">h/(pL)</span> on the left and <span class=\"fl-inline\">-h/[(1-p)L]</span> on the right. Integrate each constant slope times the cosine. Since <span class=\"fl-inline\">\\sin(k_nL)=0</span>, the only surviving sine comes from <span class=\"fl-inline\">pL</span>. The difference in slopes is <span class=\"fl-inline\">h/[Lp(1-p)]</span>, so</p><span class=\"fl-display\">a_n=\\frac{2h\\sin(n\\pi p)}{n^2\\pi^2p(1-p)}.</span><p>Changing the overall height rescales every coefficient. At fixed height,</p><span class=\"fl-display\">a_n\\propto\\frac{\\sin (n\\pi p)}{n^2p(1-p)}</span><p>The <span class=\"fl-inline\">1/n^2</span> envelope reflects a continuous displacement with a corner. The sine factor controls the zeros. For a center pluck, <span class=\"fl-inline\">\\sin(n\\pi/2)=0</span> for even <span class=\"fl-inline\">n</span>. The bridge and body of a real instrument radiate different modes with different efficiencies, so the radiated spectrum also depends on the instrument.</p>",
    "heading": "Extension 4 - A triangular pluck",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Which of the first six ideal fixed-string modes vanish for a triangular center pluck of height <span class=\"fl-inline\">h</span>?</p><p><b>Solution.</b> In the coefficient formula put <span class=\"fl-inline\">p=1/2</span>. The result is</p><span class=\"fl-display\">a_n=\\frac{8h}{n^2\\pi^2}\\sin(n\\pi/2).</span><p>Even indices <span class=\"fl-inline\">2,4,6</span> give zero. Modes <span class=\"fl-inline\">1,3,5</span> remain with ratios <span class=\"fl-inline\">1,-1/9,1/25</span> relative to the fundamental. A negative coefficient describes reversed initial displacement.</p><p><b>Check.</b> Reflection about the midpoint leaves the pluck unchanged and reverses each even-indexed mode. The two halves of its projection cancel exactly.</p>",
    "heading": "Worked Example 22 - Center pluck selection",
    "kind": "example"
   },
   {
    "body": "<p>For a membrane, write <i>u=X(x)Y(y)τ(t)</i>. Separation leads to</p><span class=\"fl-display\">\\frac{X''}X+\\frac{Y''}Y=\\frac{\\ddot\\tau}{c^2\\tau }</span><p>Each spatial direction contributes its own negative constant:</p><span class=\"fl-display\">X''+k_x^2X=0,\\quad  Y''+k_y^2Y=0</span><p>while</p><span class=\"fl-display\">\\ddot\\tau+c^2(k_x^2+k_y^2)\\tau =0</span><p>Fixed boundaries produce <i>k<sub>x</sub>=nπ/a</i> and <i>k<sub>y</sub>=mπ/b</i>. The squared frequency adds because the Laplacian adds curvatures. This is why integer indices combine through a square root rather than simple addition.</p><p>For a square, the symmetry operation exchanging <i>x</i> and <i>y</i> maps <i>(n,m)</i> to <i>(m,n)</i> without changing the domain. Equal frequency follows from symmetry. For a rectangle with unequal sides, that exchange no longer preserves the domain, so degeneracy is generally lifted.</p><p>Within a degenerate pair, any combination</p><span class=\"fl-display\">A\\Phi_{nm}+B\\Phi_{mn}</span><p>is also a single-frequency mode. A small imperfection can select particular orientations and split the frequencies slightly. Observing that splitting is a sensitive way to diagnose broken symmetry.</p>",
    "heading": "Extension 5 - Two-dimensional separation and degeneracy",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A square membrane is stretched slightly so that its sides are <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">1.01a</span>. Compare the original <span class=\"fl-inline\">(1,2)</span> and <span class=\"fl-inline\">(2,1)</span> modes at fixed wave speed.</p><p><b>Solution.</b> After dividing the squared frequencies by <span class=\"fl-inline\">c^2/4</span>, the two factors are</p><span class=\"fl-display\">\\frac{1^2}{a^2}+\\frac{2^2}{(1.01a)^2}\\quad \\text{and}\\quad \\frac{2^2}{a^2}+\\frac{1^2}{(1.01a)^2}</span><p>The second exceeds the first by <span class=\"fl-inline\">3[1-(1.01)^{-2}]/a^2</span>. The <span class=\"fl-inline\">(2,1)</span> mode has more half-waves along the shorter side, giving the higher frequency. Quantitatively,</p><span class=\"fl-display\">\\frac{f_{21}}{f_{12}}=\\sqrt{\\frac{4+(1.01)^{-2}}{1+4(1.01)^{-2}}}\\simeq1.006.</span><p>The one-percent change of shape produces about a <span class=\"fl-inline\">0.6\\%</span> split. Setting the aspect ratio back to one restores the degeneracy.</p>",
    "heading": "Worked Example 23 - Degeneracy lifting",
    "kind": "example"
   },
   {
    "body": "<p>The lecture's reflected-wave construction can be visualized as rays bouncing between boundaries. Conditions such as <i>2acosθ=nλ</i> and <i>2bsinθ=mλ</i> ensure phase closure after reflections. The separated-variable method gives the same component wave numbers directly.</p><p>The ray picture emphasizes paths and phase matching. The mode picture emphasizes stationary patterns and eigenvalues. Neither is more \"real\"; they are complementary descriptions. At wavelengths much smaller than the cavity dimensions, many nearby modes exist and ray intuition becomes useful. Near the fundamental, full wave shapes and boundary conditions are essential.</p>",
    "heading": "Extension 6 - Ray picture versus mode picture",
    "major": true
   },
   {
    "body": "<p>For initial displacement <i>x(0)=X</i>, <i>y(0)=0</i>, zero velocities,</p><span class=\"fl-display\">x(t)=\\frac X2[\\cos \\omega _1t+\\cos \\omega _2t]</span><span class=\"fl-display\">y(t)=\\frac X2[\\cos \\omega _1t-\\cos \\omega _2t]</span><p>Use sum-to-product identities:</p><span class=\"fl-display\">x=X\\cos \\left(\\frac{\\Delta\\omega  t}2\\right)\\cos (\\bar\\omega t)</span><span class=\"fl-display\">y=X\\sin \\left(\\frac{\\Delta\\omega  t}2\\right)\\sin (\\bar\\omega t)</span><p>up to an overall sign for <i>y</i>. The slow factors show amplitude exchange. The first transfer occurs when <i>|Δω|t/2=π/2</i>:</p><span class=\"fl-display\">t_{\\mathrm{transfer}}=\\frac\\pi{|\\Delta\\omega |}</span><p>The full excitation pattern returns after <i>2π/|Δω|</i>.</p>",
    "heading": "Extension 7 - Coupled-pendulum beating in detail",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Two identical, weakly coupled pendulums have mode frequencies <span class=\"fl-inline\">5.00</span> and <span class=\"fl-inline\">5.20\\,\\mathrm{rad/s}</span>. Initially one is displaced and both are at rest. Find the first maximum of the other pendulum’s amplitude envelope and the first return of the original envelope.</p><p><b>Solution.</b> The two modes enter the initial displacement with equal weight. Their relative phase advances at <span class=\"fl-inline\">0.20\\,\\mathrm{rad/s}</span>. At a phase difference of <span class=\"fl-inline\">\\pi</span> the two contributions oppose one another at the first pendulum and reinforce at the second. At <span class=\"fl-inline\">2\\pi</span> the original envelope returns.</p><span class=\"fl-display\">t_{\\mathrm{transfer}}=\\frac\\pi{0.20}=15.7\\ \\mathrm s,\\quad  t_{\\mathrm{recur}}=\\frac{2\\pi}{0.20}=31.4\\ \\mathrm s</span><p>The rapid oscillation period is about <span class=\"fl-inline\">1.23\\,\\mathrm s</span>. These times describe the slow exchange of amplitude. An envelope recurrence need not restore the instantaneous positions and velocities of both masses.</p><p>If the pendulums have unequal lengths, symmetry no longer gives exactly <i>A=B</i> or <i>A=-B</i>. The eigenvectors lean toward one oscillator or the other. Weak coupling may then fail to transfer all energy, especially when the uncoupled frequencies are far detuned. This is the finite-system analogue of amplitude imbalance reducing complete beat cancellation.</p>",
    "heading": "Worked Example 24 - Transfer and recurrence",
    "kind": "example"
   },
   {
    "body": "<p>Suppose two real modes satisfy</p><span class=\"fl-display\">\\mathbf K\\mathbf a_r=\\omega _r^2\\mathbf M\\mathbf a_r,\\quad \\mathbf K\\mathbf a_s=\\omega _s^2\\mathbf M\\mathbf a_s</span><p>Transpose the first relation against <b><i>a</i></b><i><sub>s</sub></i> and the second against <b><i>a</i></b><i><sub>r</sub></i>. If <b><i>K</i></b> and <b><i>M</i></b> are symmetric, the stiffness products are equal. Subtraction gives</p><span class=\"fl-display\">(\\omega _r^2-\\omega _s^2)\\mathbf a_s^{\\mathrm T}\\mathbf M\\mathbf a_r=0</span><p>For distinct frequencies,</p><span class=\"fl-display\">\\mathbf a_s^{\\mathrm T}\\mathbf M\\mathbf a_r=0</span><p>This mass orthogonality is not arbitrary geometry. It follows from symmetry of conservative inertia and stiffness. One may normalize modes so each has unit modal mass, simplifying kinetic energy and projection.</p>",
    "heading": "Extension 8 - Proving mass orthogonality",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Can two modes fail the ordinary dot-product test yet be orthogonal in the coordinates of two unequal masses?</p><p><b>Solution.</b> Take masses <span class=\"fl-inline\">m,2m</span> and candidate vectors <span class=\"fl-inline\">\\mathbf u=(1,1)^T</span> and <span class=\"fl-inline\">\\mathbf v=(2,-1)^T</span>. Their ordinary dot product is <span class=\"fl-inline\">2-1=1</span>. With <span class=\"fl-inline\">M=\\operatorname{diag}(m,2m)</span> the relevant product is</p><span class=\"fl-display\">\\mathbf u^TM\\mathbf v=2m-2m=0.</span><p>For instance, two freely translating masses joined only by a spring have <span class=\"fl-inline\">\\mathbf u</span> as their rigid translation and <span class=\"fl-inline\">\\mathbf v</span> as their relative vibration. The center of mass stays fixed in the second pattern.</p><p><b>Check.</b> Rescale each displacement by the square root of its mass. The ordinary dot product in the new coordinates is <span class=\"fl-inline\">(M^{1/2}\\mathbf u)^T(M^{1/2}\\mathbf v)=\\mathbf u^TM\\mathbf v</span>, which vanishes.</p>",
    "heading": "Worked Example 25 - Mass-weighted versus ordinary orthogonality",
    "kind": "example"
   },
   {
    "body": "<p>With light proportional damping, each mode approximately obeys</p><span class=\"fl-display\">\\ddot q_n+2\\gamma _n\\dot q_n+\\omega _n^2q_n=F_n(t)</span><p>where <i>F<sub>n</sub></i> is the projection of the physical forcing onto the mode shape. A drive excites a mode strongly only if it overlaps spatially and lies near its resonance frequency. A force applied at a node of a particular mode has little direct coupling to it.</p><p>Frequency-response measurements reveal peaks near natural frequencies. Their widths reflect damping, and their spatial response maps mode shapes. Closely spaced modes may overlap and require fitting more than one resonance. Strong driving can enter nonlinear behavior, shifting frequencies or generating harmonics; then a linear modal fit ceases to be exact.</p>",
    "heading": "Extension 9 - Damping, forcing, and experimental spectra",
    "major": true
   },
   {
    "body": "<p>Why might a loudspeaker placed at a room-mode pressure node fail to excite or detect that mode efficiently?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> The source or detector has little spatial overlap with the mode at that location. Frequency matching alone is not enough; coupling depends on mode shape.</p>"
   },
   {
    "body": "<p>A time-independent quantum Hamiltonian has eigenstates satisfying</p><span class=\"fl-display\">\\hat H\\phi _n=E_n\\phi _n</span><p>The corresponding time dependence is</p><span class=\"fl-display\">\\psi_n(t)=\\phi _ne^{-iE_nt/\\hbar }</span><p>A general state is</p><span class=\"fl-display\">\\psi=\\sum_n c_n\\phi _ne^{-iE_nt/\\hbar }</span><p>This parallels</p><span class=\"fl-display\">y=\\sum_n A_n X_n(x)\\cos (\\omega _nt+\\phi _n)</span><p>for a classical vibrating system. Energy differences set relative-phase rates. A state containing one energy eigenmode has only an overall phase evolution and stationary probabilities for time-independent observables. Superpositions can produce time-dependent interference at difference frequencies.</p><p>The expansion coefficients are not ordinary mechanical displacements. Their absolute squares, under appropriate normalization, govern measurement probabilities. The analogy concerns linear eigenmodes and phase evolution, not classical waves hidden inside atoms.</p>",
    "heading": "Extension 10 - Quantum mode language",
    "major": true
   },
   {
    "body": "<p>Explain why a fixed-end pulse inverts without losing energy. Derive the standing-wave sine factor and locate its nodes. Add a second clamp and show exactly where the integer enters. Given a mode sketch, count interior nodes, infer <i>n</i>, and calculate wavelength.</p><p>Next, derive rectangular membrane modes by separation. Explain why two index squares add and when index exchange creates degeneracy. Use a cavity example to distinguish source pitch from resonant filtering. Then write coupled-pendulum equations, find both mode shapes by symmetry, and confirm their frequencies algebraically.</p><p>Finally, state the matrix eigenproblem for a general linear system. Explain why nonzero solutions require a determinant condition, why distinct conservative modes are mass-orthogonal, and how initial conditions choose modal amplitudes. Name one nonlinear or dissipative effect that limits the ideal theorem. Complete the sequence by translating frequency modes into quantum energy modes through <i>E=</i>ℏ<i>ω</i>.</p><p>If any step depends only on memorization, return to one of three foundations: boundary conditions select shapes, symmetry identifies coordinate ratios, and linearity permits reconstruction by superposition.</p>",
    "heading": "Extension 11 - An oral mastery sequence",
    "major": true
   },
   {
    "body": "<p>Consider identical masses <span class=\"fl-inline\">M</span> separated by <span class=\"fl-inline\">a</span> and coupled by identical springs of stiffness <span class=\"fl-inline\">K</span>. For a displacement <span class=\"fl-inline\">x_j</span> from equilibrium, the neighbors give a net force</p><span class=\"fl-display\">M\\ddot x_j=K(x_{j+1}-2x_j+x_{j-1}).</span><p>In a traveling pattern <span class=\"fl-inline\">x_j=Ae^{i(kja-\\omega t)}</span>, moving to the next site multiplies the displacement by <span class=\"fl-inline\">e^{ika}</span>. The neighbor sum therefore gives <span class=\"fl-inline\">2\\cos(ka)</span> times the original displacement. Rearranging gives</p><span class=\"fl-display\">\\omega^2=\\frac{2K}{M}(1-\\cos ka)=\\frac{4K}{M}\\sin^2\\frac{ka}{2}.</span><p>For <span class=\"fl-inline\">|ka|\\ll1</span>, the frequency approaches <span class=\"fl-inline\">c|k|</span> with <span class=\"fl-inline\">c=a\\sqrt{K/M}</span>. At shorter wavelengths the curve bends, changing the group velocity and the spacing of high-frequency modes.</p>",
    "heading": "Extension 12 - Discrete chains and the continuum limit",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Five masses can each move horizontally between fixed walls. How many independent normal modes are there, and what is needed to predict their frequencies?</p><p><b>Solution.</b> Five independent displacements give five modes. The masses, spring constants, connections and end constraints determine the frequencies.</p><p>For example, use five equal masses <span class=\"fl-inline\">M</span> and six identical springs <span class=\"fl-inline\">K</span>, one to each wall and four between neighbors. Number the fixed endpoints <span class=\"fl-inline\">0</span> and <span class=\"fl-inline\">6</span>. Standing waves <span class=\"fl-inline\">\\sin(kja)</span> vanish at both ends if <span class=\"fl-inline\">6ka=n\\pi</span>. The five independent, nonzero patterns have <span class=\"fl-inline\">n=1,\\ldots,5</span>, giving</p><span class=\"fl-display\">\\omega_n=2\\sqrt{\\frac KM}\\sin\\frac{n\\pi}{12}.</span><p>The choice <span class=\"fl-inline\">n=6</span> gives zero displacement at every site. The ratio <span class=\"fl-inline\">\\omega_2/\\omega_1\\approx1.93</span> already differs from the exact harmonic ratio <span class=\"fl-inline\">2</span> of a continuous ideal string.</p>",
    "heading": "Worked Example 26 - Mode count in a chain",
    "kind": "example"
   },
   {
    "body": "<p>An ideal membrane has restoring force from in-plane tension and dispersion <i>ω=ck</i>. A thin plate also resists bending. In a simplified plate model, <i>ω</i> scales roughly as <i>k<sup>2</sup></i>, so high spatial-frequency modes rise faster than membrane predictions. A metal plate's nodal patterns can resemble membrane patterns while its frequency ratios differ substantially.</p><p>The distinction is a model audit. If an experiment uses a drumhead, tension-dominated formulas may work. If it uses a stiff sheet, plate theory is more appropriate. Boundary conditions also differ: \"clamped\" can constrain both displacement and slope for a plate, whereas an ideal membrane has only transverse displacement as its field variable.</p>",
    "heading": "Extension 13 - Membranes versus plates",
    "major": true
   },
   {
    "body": "<p>If measured overtones are not integer multiples, must the experiment be wrong?</p>",
    "heading": "Concept Check 9",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> No. The object may be a membrane, plate, nonuniform string, or dispersive medium. Integer spacing is a prediction of a specific uniform nondispersive string model, not a definition of a valid resonance.</p>"
   },
   {
    "body": "<p>An eigenvector can be multiplied by any nonzero constant and remain an eigenvector. Therefore a mode shape does not determine absolute amplitude. Common conventions set the largest component to one, set ordinary norm to one, or choose mass normalization:</p><span class=\"fl-display\">\\mathbf a_n^{\\mathrm T}\\mathbf M\\mathbf a_n=1</span><p>Mass normalization makes a modal coordinate's kinetic energy take the simple form <span class=\"fl-inline\">\\dot q_n^2/2</span>. Other conventions are equally physical if coefficients are adjusted consistently. Comparing mode shapes from two sources requires checking normalization and arbitrary global sign. The vectors <i>(1,-1)</i> and <i>(-1,1)</i> describe the same antisymmetric pattern.</p>",
    "heading": "Extension 14 - Mode-shape normalization",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Two masses are <i>m</i> and <i>2m</i>, and a raw mode vector is <i>(1,1)</i>. Find the factor <i>C</i> for mass normalization.</p><p><b>Solution.</b> A common displacement moves both masses through the same distance, yet the heavier one contributes twice as much kinetic energy. Weight each squared component by its mass. For the scaled vector <span class=\"fl-inline\">\\mathbf u=C(1,1)^{\\mathsf T}</span> impose <span class=\"fl-inline\">\\mathbf u^{\\mathsf T}\\mathbf M\\mathbf u=1</span>.</p><span class=\"fl-display\">C^2(1,1)\\begin{pmatrix}m&amp;0\\\\0&amp;2m\\end{pmatrix}\\begin{pmatrix}1\\\\1\\end{pmatrix}=3mC^2=1</span><p>Taking the positive root gives <span class=\"fl-inline\">C=1/\\sqrt{3m}</span>. The negative root is equally valid because reversing the sign of the corresponding mode coordinate restores the same physical displacement.</p>",
    "heading": "Worked Example 27 - Normalizing a mode",
    "kind": "example"
   },
   {
    "body": "<p>Suppose a string experiment reports resonances at <i>100</i>, <i>199</i>, <i>302</i>, <i>401</i>, and <i>507 Hz</i>. A first model predicts <i>100n Hz</i>. Residuals are <i>0,-1,+2,+1,+7 Hz</i>. The increasing high-mode residual may signal stiffness, frequency-dependent boundary behavior, or measurement bias. One should not declare agreement merely because the values are \"close.\"</p><p>A useful audit fits <i>f<sub>n</sub>/n</i> versus <i>n</i>. Constancy supports the ideal model. Systematic trend signals dispersion or changing effective length. Random scatter may reflect measurement uncertainty. Repeating at several tensions tests <i>f<sub>n</sub> ∝ √(T)</i>. Measuring mass and length tests <i>c=√(T/μ)</i> independently.</p>",
    "heading": "Extension 15 - A measured-spectrum audit",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> String tension is increased from <i>40 N</i> to <i>90 N</i> with length and density fixed. Predict the fundamental-frequency ratio.</p><p><b>Solution.</b> Combine <span class=\"fl-inline\">f_1=c/(2L)</span> with <span class=\"fl-inline\">c=\\sqrt{T/\\mu}</span>. When <span class=\"fl-inline\">L</span> and <span class=\"fl-inline\">\\mu</span> stay fixed, the frequency ratio depends only on the square root of the tension ratio.</p><span class=\"fl-display\">\\frac{f'_1}{f_1}=\\sqrt{\\frac{90}{40}}=1.50</span><p>Every ideal mode frequency increases by fifty percent. The positions of the nodes for each particular mode are unchanged because both ends remain fixed at the same separation.</p>",
    "heading": "Worked Example 28 - Tension scaling test",
    "kind": "example"
   },
   {
    "body": "<p>If the question gives a pulse and one boundary, use reflection and verify the boundary at every time. If it gives a finite string and asks for free oscillations, fit half-wavelengths or separate variables. If it gives a membrane, use one integer per confined direction and add squared wave-number components. If it gives a few coupled coordinates, write a matrix or exploit symmetry. If it gives arbitrary initial motion, project onto the mode basis.</p><p>Next ask whether the system is uniform, linear, time independent, and conservative. Uniformity determines simple analytic shapes. Linearity permits superposition. Time independence permits fixed exponential rates. Conservation usually makes frequencies real and modes orthogonal. When an assumption fails, keep the mode framework as an approximation but state what changes.</p><p>The final check is physical. More tension should raise string frequencies. More length should lower them. Extra restoring force should raise a coupled-mode frequency. A nodal line must truly give zero field in the proposed shape. Removing coupling must recover independent objects. A square limit should restore index-exchange degeneracy. These limits are often faster and more reliable than repeating long algebra.</p>",
    "heading": "Extension 16 - Decision tree for mode problems",
    "major": true
   },
   {
    "body": "<p>Consider a string of length <i>L</i> fixed at both ends and coupled weakly at its midpoint to a second identical string. Begin by predicting the uncoupled spectrum <i>f<sub>n</sub>=nc/(2L)</i>. For any one string mode, coupling the pair creates two collective patterns: corresponding points move together or oppositely. The in-phase pattern strains the connector less and has the lower frequency; the out-of-phase pattern strains it more and has the higher frequency. Thus every uncoupled line can split into a pair, just as two coupled pendulums create two modes.</p><p>Now ask which string modes couple strongly through a midpoint connector. Even-<i>n</i> fixed-string modes have a node at <i>x=L/2</i>, so their midpoint displacement vanishes. An ideal displacement coupling there has little effect on them. Odd modes have an antinode at the midpoint and split more strongly. This one example combines boundary conditions, nodal geometry, spatial overlap, symmetry, and eigenfrequency splitting.</p><p>If only one string is plucked, each split pair is excited as a superposition. Energy can then move between strings at a slow rate determined by the pair's frequency difference. The exchange is the same modal beating seen in coupled pendulums, now repeated across an infinite spectrum. Damping makes each pair decay; nonuniformity detunes corresponding modes; strong coupling invalidates a simple small-splitting approximation.</p><p>To analyze data, record spectra with the connector removed and attached. Match each measured peak to a mode using nodal patterns, not frequency alone. Check whether midpoint-node modes shift less. Estimate coupling from squared-frequency splittings. Then pluck one string and compare the observed exchange time with half the inverse splitting in hertz. Agreement across both frequency- and time-domain measurements is a powerful model test.</p><p>This cumulative exercise illustrates why normal modes are far-reaching. A complicated motion is not solved by tracking every local pull separately. One finds the special patterns that respect equations and boundaries, lets each accumulate its own phase, and reconstructs what the physical coordinates do.</p><p>For a final written self-test, derive one result from each official section without consulting the formula sheet. Construct the inverted reflected pulse at a fixed boundary. Derive <i>k<sub>n</sub>=nπ/L</i> from two clamps. Substitute a rectangular sine-product into the two-dimensional wave equation. Diagonalize the equal coupled-pendulum equations using sums and differences. State the generalized matrix eigenproblem and explain how modal coefficients reconstruct arbitrary motion.</p><p>Then audit the assumptions behind each derivation. The reflected-pulse result assumes an ideal immovable boundary. The string ladder assumes uniform wave speed and linear dispersion. The membrane formula assumes tension-dominated dynamics and a rectangle. The pendulum result assumes identical small-angle oscillators and linear coupling. The general theorem assumes linear equations with time-independent coefficients. Changing any assumption does not make modes useless; it changes their shapes, frequencies, orthogonality, or degree of approximation.</p><p>Finally, explain every result in physical language. Boundary conditions select which wavelengths fit. Symmetry identifies which coordinates move together. Restoring force relative to inertia sets frequency. Orthogonality separates independent contributions. Relative phase between modes creates complex observable motion. If these five sentences feel connected rather than memorized, the chapter's main knowledge has become a reusable method.</p><p>As a numerical check, recompute one string frequency from wavelength and from <i>c/λ</i>, one membrane frequency from both component wave numbers, and one pendulum splitting from both the determinant and symmetry arguments. Agreement among independent routes is the strongest routine defense against index swaps, missing factors of two, and sign errors.</p>",
    "heading": "Extension 17 - Cumulative mastery exercise",
    "major": true
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 35,
  "groups": [
   {
    "body": "<p><b>Misconception 1: Reflection at a fixed end destroys the pulse.</b> It reverses displacement and propagation direction while conserving energy in the ideal support.</p><p><b>Misconception 2: A node is a point where waves stop existing.</b> Incident and reflected waves remain present; their displacements cancel there at every time.</p><p><b>Misconception 3: Any frequency fits a confined string if amplitude is small.</b> Small amplitude justifies linearity; boundary conditions still select discrete wave numbers.</p><p><b>Misconception 4: Mode number equals the number of interior nodes.</b> For a fixed string, mode <i>n</i> has <i>n-1</i> interior nodes and <i>n</i> loops.</p><p><b>Misconception 5: A complicated shape cannot solve a linear wave equation.</b> It can be a sum of many simple mode shapes.</p><p><b>Misconception 6: All resonator frequencies are harmonics.</b> The uniform fixed string is special. Membranes, chains, plates, and cavities generally have noninteger ratios.</p><p><b>Misconception 7: Swapping two membrane indices always gives the same frequency.</b> That is true for a square, not for a general rectangle.</p><p><b>Misconception 8: Degenerate modes are physically identical.</b> They have equal frequency but distinct shapes; combinations within the degenerate subspace are possible.</p><p><b>Misconception 9: Coupling always raises every natural frequency.</b> The symmetric pendulum mode does not stretch the coupling spring and retains the uncoupled frequency.</p><p><b>Misconception 10: A normal mode fixes the absolute amplitude.</b> It fixes relative amplitudes and phase pattern. Initial conditions set overall scale.</p><p><b>Misconception 11: Apparent energy transfer means the modes interact with time.</b> Ideal normal modes evolve independently; transfer appears when physical coordinates combine them.</p><p><b>Misconception 12: Two degrees of freedom can have infinitely many independent modes.</b> Under ordinary second-order linear mechanics, two independent coordinates give two modes.</p><p><b>Misconception 13: Linearity means every motion is one sinusoid.</b> It means sums of solutions are solutions; general motion can contain many frequencies.</p><p><b>Misconception 14: Quantum energy states are an unrelated trick.</b> They are the mode decomposition of a linear quantum evolution equation, with energy replacing ℏ times frequency.</p>",
    "heading": "Misconceptions and repairs"
   },
   {
    "body": "<ul><li>A fixed boundary forces an incident string wave to reflect with inverted displacement.</li><li>Incident and reflected sinusoids form a standing wave with fixed nodes.</li><li>Two fixed ends require <i>k<sub>n</sub>L=nπ</i>.</li><li>A uniform nondispersive string has <i>f<sub>n</sub>=nc/(2L)</i>.</li><li>Mode <i>n</i> has <i>n-1</i> interior nodes and <i>n</i> loops.</li><li>Arbitrary ideal string motion is a superposition of natural modes.</li><li>A rectangular membrane mode has a product of sine factors in <i>x</i> and <i>y</i>.</li><li>Membrane frequency depends on the square root of two squared index contributions.</li><li>Two-dimensional spectra are generally not harmonic.</li><li>Symmetry can produce degenerate modes, particularly in square domains.</li><li>Cavity modes filter source harmonics and shape vocal quality.</li><li>Two identical coupled pendulums have symmetric and antisymmetric modes.</li><li>The symmetric mode leaves the spring unstretched; the antisymmetric mode has higher frequency.</li><li>Normal coordinates decouple the coupled equations.</li><li>A general linear time-independent system reduces to independent modal exponentials or oscillators.</li><li>Mode number usually matches degrees of freedom for finite conservative systems.</li><li>Orthogonality supports projection of initial conditions and additive modal energy.</li><li>Nonlinearity, time dependence, and complicated damping limit simple superposition.</li><li>Quantum states of definite energy are normal modes of linear quantum evolution.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "body": "<p>String wave speed:</p><span class=\"fl-display\">c=\\sqrt{\\frac T{\\mu }}</span><p>General one-dimensional solution:</p><span class=\"fl-display\">y=F(x-ct)+G(x+ct)</span><p>Fixed-string modes:</p><span class=\"fl-display\">k_n=\\frac{n\\pi}L,\\quad \\lambda _n=\\frac{2L}n</span><span class=\"fl-display\">\\omega _n=\\frac{n\\pi c}L,\\quad  f_n=\\frac{nc}{2L}</span><p>Rectangular membrane:</p><span class=\"fl-display\">\\Phi_{nm}=\\sin \\left(\\frac{n\\pi x}a\\right)\\sin \\left(\\frac{m\\pi y}b\\right)</span><span class=\"fl-display\">\\omega _{nm}=\\pi c\\sqrt{\\left(\\frac na\\right)^2+\\left(\\frac mb\\right)^2}</span><p>Coupled equal pendulums:</p><span class=\"fl-display\">\\omega _s^2=\\omega_0 ^2,\\quad \\omega _a^2=\\omega_0 ^2+\\frac{2k}m</span><p>Normal coordinates:</p><span class=\"fl-display\">q_s=\\frac{x+y}{\\sqrt2},\\quad  q_a=\\frac{x-y}{\\sqrt2}</span><p>General matrix eigenproblem:</p><span class=\"fl-display\">(\\mathbf K-\\omega ^2\\mathbf M)\\mathbf a=0,\\quad \\det(\\mathbf K-\\omega ^2\\mathbf M)=0</span><p>Quantum phase-energy connection:</p><span class=\"fl-display\">E=\\hbar \\omega</span>",
    "heading": "Formula sheet"
   },
   {
    "body": "<p><b>Antinode:</b> Location of maximum amplitude in a standing-wave mode.</p><p><b>Boundary condition:</b> Constraint imposed on a field at the edge of its domain.</p><p><b>Degeneracy:</b> Occurrence of distinct independent mode shapes with the same natural frequency.</p><p><b>Degrees of freedom:</b> Minimum number of independent coordinates needed to specify a system's configuration.</p><p><b>Eigenvalue:</b> Special scalar, here commonly <i>ω<sup>2</sup></i>, for which a nonzero mode shape solves a homogeneous linear equation.</p><p><b>Eigenvector:</b> Fixed coordinate-amplitude ratio defining a finite-dimensional mode shape.</p><p><b>Fixed boundary:</b> Ideal boundary with zero displacement.</p><p><b>Free boundary:</b> Ideal boundary with zero transverse force or slope for a string.</p><p><b>Fundamental:</b> Lowest nonzero natural frequency.</p><p><b>Harmonic:</b> Frequency that is an integer multiple of a fundamental.</p><p><b>Linear system:</b> System whose equations respect addition and scalar multiplication of solutions.</p><p><b>Mode:</b> Pattern whose entire time dependence has one exponential or sinusoidal frequency.</p><p><b>Natural frequency:</b> Frequency of a free mode determined by system properties and boundaries.</p><p><b>Nodal line:</b> Curve on a two-dimensional mode that remains at zero displacement.</p><p><b>Node:</b> Location that remains at zero displacement in a standing mode.</p><p><b>Normal coordinate:</b> Combination of physical coordinates that evolves independently as one mode.</p><p><b>Orthogonality:</b> Vanishing inner product between distinct mode shapes under the appropriate weighting.</p><p><b>Reflection:</b> Return of a wave from a boundary, with phase behavior determined by the boundary condition.</p><p><b>Standing wave:</b> Superposition with a fixed spatial amplitude pattern and common sinusoidal time dependence.</p><p><b>Superposition:</b> Linear principle that sums of solutions are solutions.</p>",
    "heading": "Glossary"
   }
  ]
 }
]);
