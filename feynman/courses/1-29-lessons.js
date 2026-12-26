Feynman.add('1-29', 'lessons', [
 {
  "id": "1",
  "title": "Electromagnetic waves",
  "page": 4,
  "groups": [
   {
    "body": "<p>For a charge <i>q</i> moving nonrelativistically with a small transverse acceleration, the far-zone radiation electric field has magnitude</p><span class=\"fl-display\">E_{\\mathrm{rad}}(t)=-\\frac{q\\,a(t-r/c)\\sin \\vartheta}{4\\pi\\epsilon _0c^2r}</span><p>Here <i>ϑ</i> is the angle between the acceleration direction and the line from source to observer. The vector field is transverse to the line of sight and lies in the plane containing that line and the acceleration. The formula carries four essential ideas.</p><p>First, causality appears through the retarded time <i>t-r/c</i>. A detector at time <i>t</i> responds to the acceleration that occurred one propagation time earlier. Second, the radiative amplitude falls as <i>1/r</i>, not <i>1/r<sup>2</sup></i>. Third, the angular amplitude factor is <i>sinϑ</i>: the radiation vanishes on the acceleration axis and is strongest perpendicular to it. Fourth, acceleration rather than merely position enters the far-zone field. A harmonic position therefore acquires two powers of angular frequency when translated into radiation amplitude.</p><p>The minus sign depends on the chosen positive polarization direction. It is physically important in a phase calculation but should not be interpreted as a negative field strength. Fields are signed vector components. Reversing a component direction is equivalent to adding a phase of <i>π</i> to a sinusoid.</p>",
    "heading": "Radiation records retarded acceleration"
   },
   {
    "body": "<p>At a fixed observation time, different radii sample different source times. Suppose the source acceleration contains a short positive pulse followed by a negative pulse. The positive part emitted earlier lies farther out, because it has traveled longer. The outward radial field profile is therefore a delayed and radially rescaled record of the source history. Increasing the observation time translates every recognizable feature outward at speed <i>c</i>, apart from the slowly changing <i>1/r</i> envelope.</p><p>This idea prevents a common visualization error. A source does not make an entire sinusoidal curve \"wiggle in place\" everywhere. It continually launches successive phases; each phase propagates. At fixed <i>r</i>, the field oscillates with time. At fixed <i>t</i>, the field oscillates with position. Those are two slices through the same traveling wave.</p>",
    "heading": "A spatial snapshot is a delayed time history"
   },
   {
    "body": "<p>A charge has transverse acceleration <i>a(t)=a<sub>0</sub>cosω t</i>. Compare otherwise identical detectors at distance <i>300 m</i>, one at <i>ϑ=90°</i> and one at <i>ϑ=30°</i>. Take <i>c=3.00×10<sup>8</sup> m s<sup>−1</sup></i>.</p><p>The delay is</p><span class=\"fl-display\">\\frac rc=\\frac{300\\ \\mathrm m}{3.00\\times10^8\\ \\mathrm{m\\,s^{-1}}}=1.00\\ \\mu\\mathrm s</span><p>The broadside detector has angular amplitude factor <i>1</i>. The second has factor <i>sin30°=0.500</i>. Thus its field amplitude is half as large and, if all other factors match, its time-averaged intensity is one quarter as large. The result is reasonable because the observation direction is closer to the acceleration axis, where transverse radiation must vanish. The delay is identical because the radii are identical.</p>",
    "heading": "Worked Example 1 - Retarded acceleration and angular response",
    "kind": "example"
   },
   {
    "body": "<p>Let a charged oscillator move as</p><span class=\"fl-display\">x(t)=x_0\\cos \\omega  t</span><p>Its acceleration is</p><span class=\"fl-display\">a(t)=-\\omega ^2x_0\\cos \\omega  t=a_0\\cos \\omega  t</span><p>where one may define the signed acceleration amplitude <i>a<sub>0</sub>=-ω<sup>2</sup>x<sub>0</sub></i>, or use a positive magnitude and include a phase shift of <i>π</i>. Substitution into the radiation formula gives a field component of the form</p><span class=\"fl-display\">E(r,t)=E_0(r,\\vartheta)\\cos [\\omega (t-\\frac rc)+\\phi _0]</span><p>with <i>E<sub>0</sub> ∝ |q| ω<sup>2</sup>x<sub>0</sub>sinϑ/r</i>. The oscillation at the detector has the same angular frequency as the source, but its phase is delayed by <i>ω r/c</i>.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-29T-06-16.webp\" alt=\"A sinusoidal field repeats in space and time · position x · field E · one wavelength λ\"></button><figcaption>A harmonic source launches successive phases; time slices show the sinusoidal profile translating outward at speed c.</figcaption></figure>",
    "heading": "Harmonic motion creates a sinusoidal wave"
   },
   {
    "body": "<p>Two otherwise identical small oscillators have equal charge, displacement amplitude, angle, and detector distance. Oscillator B has twice the frequency of oscillator A. In the nonrelativistic small-amplitude model,</p><span class=\"fl-display\">\\frac{E_{0,B}}{E_{0,A}}=\\frac{\\omega _B^2x_0}{\\omega _A^2x_0}=2^2=4</span><p>The intensity ratio is the square of the amplitude ratio:</p><span class=\"fl-display\">\\frac{I_B}{I_A}=4^2=16</span><p>This comparison assumes the mechanical displacement amplitude truly remains fixed, the source is electrically small, velocities stay much less than <i>c</i>, and the detector remains in the radiation zone for both wavelengths. If the driving system cannot maintain the same <i>x<sub>0</sub></i>, the simple ratio need not hold. The calculation is a scaling result, not a promise about a real antenna fed by a fixed-power source.</p>",
    "heading": "Worked Example 2 - Frequency sensitivity of dipole radiation",
    "kind": "example"
   },
   {
    "body": "<p>At time <i>t<sub>0</sub></i>, a particular zero crossing with positive outward slope is observed at <i>r=42.0 m</i>. What happens <i>25.0 ns</i> later in vacuum?</p><p><b>Solution.</b> Follow the same phase of an outward wave. Its retarded time <span class=\"fl-inline\">t-r/c</span> is constant, so a later observation must be made farther out.</p><span class=\"fl-display\">\\Delta r=c\\Delta t=(2.9979\\times10^8)(25.0\\times10^{-9})=7.49\\ \\mathrm m</span><p>The crossing is now at <span class=\"fl-inline\">42.0+7.49\\simeq49.5\\,\\mathrm m</span>. The field at the crossing is still <b>zero</b>. For a radiating field proportional to <span class=\"fl-inline\">1/r</span>, it is the surrounding envelope that has fallen by the factor <span class=\"fl-inline\">42.0/49.5\\simeq0.849</span>. The positive slope identifies the same crossing and its magnitude scales by that factor as well.</p>",
    "heading": "Worked Example 3 - Reading a wave snapshot",
    "kind": "example"
   },
   {
    "body": "<p>The field radiated by a linearly oscillating charge is linearly polarized. A receiving dipole responds to the component of electric field along its own sensitive axis. Therefore two waves can be perfectly phase matched yet fail to interfere visibly at a detector that adds powers in orthogonal polarization channels. The scalar formulas later in this chapter assume common polarization. In vector form, the cross term contains a polarization overlap.</p>",
    "heading": "Polarization belongs in every comparison"
   },
   {
    "body": "<p>Two stationary detectors lie on the same ray at distances <span class=\"fl-inline\">r</span> and <span class=\"fl-inline\">2r</span> in the radiation zone of a steady monochromatic source. At the same observation time, compare the source times, field amplitudes, mean intensities and frequencies they sample.</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p>In vacuum the detectors receive signals emitted at <span class=\"fl-inline\">t-r/c</span> and <span class=\"fl-inline\">t-2r/c</span>. The more distant one samples an earlier source time by <span class=\"fl-inline\">r/c</span>. Away from a radiation null,</p><span class=\"fl-display\">\\frac{E_{0,2}}{E_{0,1}}=\\frac12,\\qquad \\frac{\\bar I_2}{\\bar I_1}=\\frac14.</span><p>The extra distance changes the phase by a fixed lag <span class=\"fl-inline\">\\omega r/c</span>, so the frequencies are equal. Because of this lag the instantaneous signed fields need not have the same ratio as the amplitudes.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Energy of radiation",
  "page": 7,
  "groups": [
   {
    "body": "<p>A weak linear receiver has a charge displacement, voltage, or current amplitude proportional to the incident electric-field amplitude. The energy dissipated per cycle or average power delivered to a resistance is quadratic in that response, so the detected intensity is proportional to <i>E<sub>0</sub><sup>2</sup></i>. Modern field theory expresses this directly through the Poynting vector,</p><span class=\"fl-display\">\\mathbf S=\\frac1{\\mu _0}\\mathbf E\\times\\mathbf B</span><p>For a locally plane vacuum wave, <i>B<sub>0</sub>=E<sub>0</sub>/c</i>, and the electric field, magnetic field, and propagation direction are mutually perpendicular. The cycle average is</p><span class=\"fl-display\">\\langle S\\rangle=\\frac12 c\\epsilon _0E_0^2=c\\epsilon _0E_{\\mathrm{rms}}^2=\\frac{E_{\\mathrm{rms}}^2}{Z_0}</span><p>where <i>Z<sub>0</sub>=√(μ<sub>0</sub>/ε<sub>0</sub>)</i> is the vacuum wave impedance. These equalities apply to a sinusoidal plane wave. A pulse can still be treated with instantaneous <b><i>S</i></b>, but the factor of one half is specifically the cycle average of a squared sinusoid.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-29T-08-17.webp\" alt=\"Electric field, magnetic field, and energy flow are mutually perpendicular · S · E · B S follows E cross B\"></button><figcaption>Transverse electric and magnetic fields produce an outward Poynting vector; expanding area offsets the falling intensity.</figcaption></figure>",
    "heading": "Why intensity is proportional to field squared"
   },
   {
    "body": "<p>A sinusoidal plane wave in vacuum has peak electric field <span class=\"fl-inline\">E_0=12.0\\ \\mathrm{V/m}</span>. The magnetic field is in phase with it, so the instantaneous energy flux has a factor <span class=\"fl-inline\">\\cos^2\\phi</span>. Using <span class=\"fl-inline\">\\cos^2\\phi=(1+\\cos2\\phi)/2</span>, the oscillatory part integrates to zero over one cycle. With <span class=\"fl-inline\">\\epsilon_0=8.854\\times10^{-12}\\ \\mathrm{F/m}</span> the mean irradiance is</p><span class=\"fl-display\">\\langle S\\rangle=\\frac12(2.9979\\times10^8)(8.854\\times10^{-12})12^2=0.191\\ \\mathrm{W\\,m^{-2}}</span><p>An independent check uses the vacuum wave impedance <span class=\"fl-inline\">Z_0=1/(c\\epsilon_0)\\approx377\\ \\Omega</span> and the rms field <span class=\"fl-inline\">E_{\\rm rms}=12.0/\\sqrt2\\approx8.49\\ \\mathrm{V/m}</span>.</p><span class=\"fl-display\">\\langle S\\rangle=\\frac{E_{\\rm rms}^2}{Z_0}\\approx\\frac{72}{377}\\ \\mathrm{W/m^2}.</span><p>The rms conversion already includes the average over a cycle. Applying another factor of <span class=\"fl-inline\">1/2</span> would undercount the power.</p>",
    "heading": "Worked Example 4 - From electric field to irradiance",
    "kind": "example"
   },
   {
    "body": "<p>Since a radiation field amplitude scales as <i>1/r</i>, its intensity scales as <i>1/r<sup>2</sup></i>. Consider a narrow cone of solid angle <i>ΔΩ</i>. At radius <i>r</i>, its cross-sectional spherical area is</p><span class=\"fl-display\">\\Delta A=r^2\\Delta\\Omega</span><p>The power through that cone is <i>I(r,ϑ)Δ A</i>. The factor <i>r<sup>−2</sup></i> in intensity cancels the factor <i>r<sup>2</sup></i> in area, so the power remains constant in a lossless region. The radiation is diluted over a larger surface; it is not used up merely by traveling.</p><p>For a dipole the intensity is not isotropic. Its angular factor is proportional to <i>sin<sup>2</sup>ϑ</i>. Power conservation should therefore be applied direction by direction through a fixed solid-angle cone, or integrated over a sphere with the angular factor retained.</p>",
    "heading": "Spherical spreading and fixed solid angle"
   },
   {
    "body": "<p>At <i>r<sub>1</sub>=20.0 m</i>, the intensity in a small broadside cone is <i>4.00 W m<sup>−2</sup></i>. At <i>r<sub>2</sub>=80.0 m</i>, the intensity is</p><span class=\"fl-display\">I_2=I_1\\left(\\frac{r_1}{r_2}\\right)^2=4.00\\left(\\frac{20.0}{80.0}\\right)^2=0.250\\ \\mathrm{W\\,m^{-2}}</span><p>If the cone subtends <i>0.0100 sr</i>, its spherical areas are <i>4.00 m<sup>2</sup></i> and <i>64.0 m<sup>2</sup></i>. The corresponding powers are <i>16.0 W</i> and <i>16.0 W</i>. This check distinguishes a fixed solid angle from a fixed physical collecting area. A fixed <i>4.00 m<sup>2</sup></i> receiver at the second radius would collect only <i>1.00 W</i>.</p>",
    "heading": "Worked Example 5 - Power through an expanding cone",
    "kind": "example"
   },
   {
    "body": "<p>An outward energy flux must be supplied by something. A driven antenna takes energy from its generator. A freely oscillating radiating charge loses mechanical energy and its motion damps. The elementary retarded-field formula predicts the outgoing field but does not by itself solve the source's back-reaction. Radiation reaction is subtle because a charge interacts with its own field, and elementary models can produce unphysical behavior if pushed beyond their domain. For the interference calculations here, the transmitters are treated as maintained coherent sources whose amplitudes and phases are prescribed.</p><p>Interference does not destroy energy at a null. It redirects energy. Where the cross term is negative, less energy flows in that direction; where it is positive, more flows elsewhere. An array's total radiated power depends on its currents, mutual coupling, and feeding conditions, so one should be careful comparing \"same current\" and \"same total input power\" scenarios. The clean two-source formulas hold detector geometry and individual far-field amplitudes fixed.</p>",
    "heading": "Energy leaves the source"
   },
   {
    "body": "<p>A short dipole produces intensity <i>I<sub>max</sub>=9.00 W m<sup>−2</sup></i> in its equatorial plane at a given radius. At polar angle <i>ϑ=40.0°</i> from the dipole axis,</p><span class=\"fl-display\">I(\\vartheta)=I_{\\max}\\sin ^2\\vartheta=9.00\\sin ^240.0^\\circ =3.72\\ \\mathrm{W\\,m^{-2}}</span><p>The field amplitude ratio is <i>sin40.0°=0.643</i>, not <i>sin<sup>2</sup> 40.0°</i>. Squaring that amplitude gives the intensity ratio <i>0.413</i>. At <i>ϑ=0</i>, the transverse acceleration component and radiated intensity vanish, which supplies a useful limit check.</p>",
    "heading": "Worked Example 6 - Angular dipole scaling",
    "kind": "example"
   },
   {
    "body": "<p>Can two equal coherent sources produce four times the one-source intensity in one direction without violating energy conservation?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p>Yes. Where the fields reinforce, <span class=\"fl-inline\">|E_1+E_1|^2=4|E_1|^2</span>. To test conservation, integrate over all directions and compare with the actual power supplied. Separated sources can reinforce in some directions and cancel in others. Mutual interaction can also change the power needed to maintain their currents, so two independently measured source powers need not sum to the power drawn when both operate.</p>"
   },
   {
    "heading": "Self-check · A receiver with a variable area",
    "kind": "check",
    "body": "<p>In Worked Example 5 a <span class=\"fl-inline\">4.00\\ \\mathrm{m^2}</span> receiver at <span class=\"fl-inline\">20.0\\ \\mathrm m</span> collects <span class=\"fl-inline\">16.0\\ \\mathrm W</span>. At <span class=\"fl-inline\">80.0\\ \\mathrm m</span> each side of a square receiver is doubled. How much power is collected now if it still faces the source?</p>",
    "answer": "<p>In the small-receiver approximation the collected power scales as <span class=\"fl-inline\">A/r^2</span>. Doubling each side quadruples the area, while quadrupling the range divides irradiance by sixteen.</p><span class=\"fl-display\">P'=16.0\\,\\mathrm W\\times2^2\\left(\\frac{20.0}{80.0}\\right)^2=4.00\\,\\mathrm W.</span><p>To keep the original power, quadruple each side. This preserves the solid angle seen by the source.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Sinusoidal waves",
  "page": 10,
  "groups": [
   {
    "body": "<p>Write an outward sinusoidal field as</p><span class=\"fl-display\">E(r,t)=E_0\\cos (\\omega  t-kr+\\phi _0)</span><p>At fixed position, the field repeats when time increases by the period <i>T</i>, so</p><span class=\"fl-display\">\\omega  T=2\\pi,\\quad  T=\\frac{2\\pi}{\\omega },\\quad \\nu=\\frac1T=\\frac{\\omega }{2\\pi}</span><p>At fixed time, the field repeats when position increases by the wavelength <i>λ</i>, so</p><span class=\"fl-display\">k\\lambda =2\\pi,\\quad \\lambda =\\frac{2\\pi}k</span><p>For the retarded phase <i>ω(t-r/c)</i>, comparison with <i>ω t-kr</i> gives</p><span class=\"fl-display\">k=\\frac{\\omega }c</span><p>Consequently,</p><span class=\"fl-display\">\\lambda =cT,\\quad \\lambda \\nu=c,\\quad \\omega =ck</span><p>Angular frequency is measured in radians per second and wave number in radians per metre. Radians are dimensionless in dimensional analysis, but writing them explicitly helps prevent confusion with cycles.</p>",
    "heading": "One phase, two kinds of repetition"
   },
   {
    "body": "<p>A transmitter operates at <i>ν=150 MHz</i>. Its period is</p><span class=\"fl-display\">T=\\frac1\\nu=\\frac1{150\\times10^6}=6.67\\ \\mathrm{ns}</span><p>The vacuum wavelength is</p><span class=\"fl-display\">\\lambda =\\frac c\\nu=\\frac{2.9979\\times10^8}{150\\times10^6}=1.999\\ \\mathrm m</span><p>The angular frequency and wave number are</p><span class=\"fl-display\">\\omega =2\\pi\\nu=9.42\\times10^8\\ \\mathrm{rad\\,s^{-1}},\\quad  k=\\frac{2\\pi}{\\lambda }=3.14\\ \\mathrm{rad\\,m^{-1}}</span><p>Checking <i>ω/k</i> returns <i>3.00×10<sup>8</sup> m s<sup>−1</sup></i>. A frequent error is to use <i>c/ω</i> as the wavelength; it is smaller than the correct answer by <i>2π</i>.</p>",
    "heading": "Worked Example 7 - Radio frequency, period, wavelength, and wave number",
    "kind": "example"
   },
   {
    "body": "<p>For constant phase in <i>E=E<sub>0</sub>cos(ω t-kx)</i>,</p><span class=\"fl-display\">\\omega  t-kx=\\text{constant}</span><p>Differentiation gives <i>dx/dt=ω/k&gt;0</i>, so the pattern moves in the <i>+x</i> direction. For <i>cos(ω t+kx)</i>, the speed is <i>-ω/k</i>. The sign must be read from the whole phase, not from the sign of the electric field at one location.</p><p>In vacuum electromagnetic waves, <i>ω/k=c</i>. In matter or other wave systems, the relation between <i>ω</i> and <i>k</i> can be dispersive. Then the phase velocity <i>ω/k</i> and the group velocity <i>dω/dk</i> can differ. The chapter's array calculations use a single frequency in a uniform propagation medium, so only the phase relation at that frequency is needed.</p>",
    "heading": "Phase identifies propagation direction"
   },
   {
    "body": "<p>Consider <i>E=E<sub>0</sub>cos[(4.00×10<sup>7</sup>)t-0.200x]</i>, with SI-compatible arguments. Setting the phase to a constant gives</p><span class=\"fl-display\">x=\\frac{\\omega }kt-\\frac{\\text{constant}}k</span><p>The phase velocity is</p><span class=\"fl-display\">v_{\\mathrm p}=\\frac{\\omega }k=\\frac{4.00\\times10^7}{0.200}=2.00\\times10^8\\ \\mathrm{m\\,s^{-1}}</span><p>in <i>+x</i>. The value is below <i>c</i>, consistent with a wave in a medium whose phase index would be <i>c/v<sub>p</sub>≈1.50</i>. The equation alone does not determine whether the medium is absorbing or whether a pulse travels at the same speed.</p>",
    "heading": "Worked Example 8 - Following a constant phase",
    "kind": "example"
   },
   {
    "body": "<p>The exact field of an oscillating localized source contains terms with different powers of <i>1/r</i>. For an electrically small source, the ratio of a typical induction correction to the radiation term is of order</p><span class=\"fl-display\">\\frac1{kr}=\\frac{\\lambda }{2\\pi r}</span><p>up to geometry-dependent factors. Thus a distance of several wavelengths often makes the <i>1/r</i> term dominant. \"Several wavelengths\" is not a universal far-field rule, however. If an aperture has largest dimension <i>D</i>, phase curvature across it may require approximately</p><span class=\"fl-display\">r\\gtrsim\\frac{2D^2}{\\lambda }</span><p>for a Fraunhofer, or far-field, pattern. The precise criterion depends on the allowed phase error and geometry. An electrically small dipole can be in its radiation-dominated zone while a large array at the same range is not yet observed in its full far-field pattern.</p>",
    "heading": "The radiation zone and accuracy"
   },
   {
    "body": "<p>An array of width <span class=\"fl-inline\">D=12.0\\ \\mathrm m</span> radiates at <span class=\"fl-inline\">\\lambda=0.600\\ \\mathrm m</span>. A detector is on the perpendicular bisector at range <span class=\"fl-inline\">r=100\\ \\mathrm m</span>. This is about <span class=\"fl-inline\">167</span> wavelengths away, but the two edges are farther from the detector than the center. The edge-to-center excess is</p><span class=\"fl-display\">\\Delta r=\\sqrt{r^2+(D/2)^2}-r</span><span class=\"fl-display\">=\\frac{D^2/4}{\\sqrt{r^2+D^2/4}+r}\\approx\\frac{D^2}{8r}.</span><p>At this range the exact excess is about <span class=\"fl-inline\">0.180\\ \\mathrm m</span>, giving <span class=\"fl-inline\">360^\\circ\\Delta r/\\lambda\\approx108^\\circ</span> of phase error if curvature is ignored. Requiring <span class=\"fl-inline\">\\Delta r\\lesssim\\lambda/16</span> gives a common far-field range estimate</p><span class=\"fl-display\">\\frac{2D^2}{\\lambda }=\\frac{2(12.0)^2}{0.600}=480\\ \\mathrm m</span><p>Each small element can already be in its radiation zone while the whole aperture still requires curved propagation paths.</p>",
    "heading": "Worked Example 9 - Two far-zone tests",
    "kind": "example"
   },
   {
    "body": "<p>A vacuum wave has its frequency doubled while remaining in vacuum. What happens to its period, wavelength, wave number, and propagation speed?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Period and wavelength are halved, wave number is doubled, and the propagation speed remains <i>c</i>. The relation <i>λν=c</i> enforces the changes.</p>"
   },
   {
    "heading": "Self-check · Choosing a phase tolerance",
    "kind": "check",
    "body": "<p>The array in Worked Example 9 must have edge-to-center phase error below <span class=\"fl-inline\">10^\\circ</span> at broadside. Using the leading curvature correction, how far away should the detector be?</p>",
    "answer": "<p>Ten degrees corresponds to <span class=\"fl-inline\">\\lambda/36</span> of path. Set <span class=\"fl-inline\">D^2/(8r)&lt;\\lambda/36</span> and solve for range.</p><span class=\"fl-display\">r&gt;\\frac{36D^2}{8\\lambda}=1080\\ \\mathrm m.</span><p>The stricter tolerance demands more than twice the usual <span class=\"fl-inline\">480\\ \\mathrm m</span> estimate. At this range the exact path excess is slightly below the approximate value.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Two dipole radiators",
  "page": 13,
  "groups": [
   {
    "body": "<p>Place two identical vertical dipoles a distance <i>d</i> apart along a horizontal north-south line. Observe them far away in the horizontal plane, where each individual vertical dipole has the same maximum element factor. Broadside means east or west, perpendicular to the source line. Endfire means north or south, along the source line. If <i>θ</i> is measured from broadside toward one endfire direction, the far-zone path difference is</p><span class=\"fl-display\">\\Delta r=d\\sin \\theta</span><p>The propagation phase difference is <i>kΔ r</i>. If the second source is driven ahead of the first by intrinsic phase <i>α</i>, the arrival phase difference under our sign convention is</p><span class=\"fl-display\">\\Delta\\phi =\\alpha +kd\\sin \\theta =\\alpha +\\frac{2\\pi d}{\\lambda }\\sin \\theta</span><p>Only phase modulo <i>2π</i> affects a monochromatic intensity. A path difference of <i>λ</i> is equivalent to zero phase difference; a path difference of <i>λ/2</i> contributes a phase of <i>π</i>.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-29T-13-14.webp\" alt=\"Source spacing and observation angle set the far-field phase · d · observation angle θ ·  Delta r approximately d sin θ\"></button><figcaption>Two separated vertical dipoles send nearly parallel far-zone rays; direction determines their path difference.</figcaption></figure><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-29T-14-18.webp\" alt=\"Two rays reach one point on a striped screen. The oblique ray from the lower source travels farther.\"></button><figcaption>Both rays end at the same screen point. Far from the pair, the path difference is <span class=\"fl-inline\">\\Delta r\\simeq d\\sin\\theta</span> for an angle from broadside. It contributes a phase <span class=\"fl-inline\">k\\Delta r</span>.</figcaption></figure>",
    "heading": "Geometry converts direction into path difference"
   },
   {
    "body": "<p>Let <span class=\"fl-inline\">d=\\lambda/2</span> and feed two identical elements in phase. Define <span class=\"fl-inline\">\\theta</span> from broadside in a plane where the element responses are equal. The path difference is <span class=\"fl-inline\">d\\sin\\theta</span>, giving phase <span class=\"fl-inline\">\\Delta\\phi=\\pi\\sin\\theta</span>. Factor out the common field phasor <span class=\"fl-inline\">E_1</span>.</p><span class=\"fl-display\">E=E_1(1+e^{i\\Delta\\phi}),\\qquad I\\propto|E|^2.</span><p><b>Broadside.</b> At <span class=\"fl-inline\">\\theta=0</span> the path difference vanishes, so the field doubles and <span class=\"fl-inline\">I/I_1=4</span>.</p><p><b>Thirty degrees.</b> The extra path is <span class=\"fl-inline\">\\lambda/4</span>. The phasors are perpendicular, so <span class=\"fl-inline\">|E|=\\sqrt2|E_1|</span> and <span class=\"fl-inline\">I/I_1=2</span>.</p><p><b>Endfire.</b> At <span class=\"fl-inline\">\\theta=\\pm90^\\circ</span> the phase difference is <span class=\"fl-inline\">\\pm\\pi</span>. The equal fields cancel and <span class=\"fl-inline\">I/I_1=0</span>. These three directions check both the phase convention and the conversion from amplitude to intensity.</p>",
    "heading": "Two equal, in-phase sources separated by half a wavelength"
   },
   {
    "body": "<p>For equal amplitudes, <i>α=0</i>, and <i>d=λ/2</i>,</p><span class=\"fl-display\">\\frac{I(\\theta )}{I_1}=2+2\\cos (\\pi\\sin \\theta )=4\\cos ^2(\\frac\\pi2\\sin \\theta )</span><p>At <i>0°</i>, <i>30°</i>, and <i>90°</i>, the normalized values are <i>4</i>, <i>2</i>, and <i>0</i>. At <i>45°</i>, <i>sin45°=0.7071</i>, so</p><span class=\"fl-display\">\\frac I{I_1}=2+2\\cos (2.221)=0.789</span><p>The result lies between <i>0</i> and <i>4</i>, as every equal-source normalized intensity must. Symmetry gives the same intensity at <i>-45°</i> because <i>cos[πsin(-θ)]=cos[πsinθ]</i> when <i>α=0</i>.</p>",
    "heading": "Worked Example 10 - Full half-wave two-element pattern",
    "kind": "example"
   },
   {
    "body": "<p>Keep <i>d=λ/2</i> but set <i>α=π</i>, so the source currents are opposite in phase. Broadside propagation contributes no phase difference, leaving the intrinsic <i>π</i> difference; broadside becomes a null. At endfire, propagation adds <i>±π</i>, making the total difference <i>0</i> or <i>2π</i>; both endfire directions are maxima. At <i>θ=30°</i>, the total phase is <i>π±π/2</i>, whose cosine is zero, so the normalized intensity remains <i>2</i>.</p><p>Changing only source phase therefore changes the directional pattern without moving the antennas. This is the core of phase steering.</p>",
    "heading": "Reversing the feed phase reverses maxima and nulls"
   },
   {
    "body": "<p>Two equal elements have spacing <i>d=0.750λ</i>. We want a maximum at <i>θ<sub>0</sub>=20.0°</i>. A maximum requires <i>Δφ=2π m</i>. Choosing the nearest order <i>m=0</i>,</p><span class=\"fl-display\">\\alpha =-kd\\sin \\theta _0=-2\\pi(0.750)\\sin 20.0^\\circ =-1.61\\ \\mathrm{rad}</span><p>That is <i>-92.4°</i>: the second source must lag by that phase under the adopted labels. Adding <i>2π</i> gives the equivalent <i>267.6°</i>. A sign reversal in another convention is not an error if the physical source label and angle orientation are also reversed. Substitution gives <i>Δφ=0</i>, confirming the requested maximum.</p>",
    "heading": "Worked Example 11 - Steering a two-element maximum",
    "kind": "example"
   },
   {
    "body": "<p>Let <i>d=λ/4</i>. Suppose the northern source is delayed by a quarter period relative to the southern source. In one endfire direction, the source delay cancels the propagation delay; the arrivals are in phase and yield normalized intensity <i>4</i>. In the opposite endfire direction, the two delays add to half a cycle; the arrivals cancel. Broadside has no path difference, so the sources retain their quarter-cycle intrinsic phase and produce normalized intensity <i>2</i>.</p><p>This ideal two-element example is directional: one endfire direction is bright and the other dark. The pattern is not required to be left-right symmetric when the feed phase breaks that symmetry. However, a real receiving or transmitting antenna must obey reciprocity under the appropriate passive, linear conditions, and real source impedances and mutual coupling affect the currents. The prescribed-current model isolates interference geometry.</p>",
    "heading": "Quarter-wave spacing and a one-sided endfire pattern"
   },
   {
    "body": "<p>For a spacing <span class=\"fl-inline\">d=\\lambda/4</span>, take <span class=\"fl-inline\">\\alpha=-\\pi/2</span> and define the positive endfire direction so that propagation contributes <span class=\"fl-inline\">+\\pi/2</span> there. The relative phase is</p><span class=\"fl-display\">\\Delta\\phi =-\\frac\\pi2+\\frac\\pi2\\sin \\theta</span><p>Use <span class=\"fl-inline\">I/I_1=2+2\\cos\\Delta\\phi</span> in the plane of equal element responses. At <span class=\"fl-inline\">+90^\\circ</span> the two phase terms cancel and <span class=\"fl-inline\">I/I_1=4</span>. At <span class=\"fl-inline\">-90^\\circ</span> they add to <span class=\"fl-inline\">-\\pi</span> and <span class=\"fl-inline\">I/I_1=0</span>. At broadside the propagation term vanishes, leaving <span class=\"fl-inline\">I/I_1=2</span>.</p><p>Reversing the feed phase exchanges the two endfire directions. Spacing alone cannot specify which way the array radiates.</p>",
    "heading": "Worked Example 12 - Audit of the quarter-wave endfire array",
    "kind": "example"
   },
   {
    "body": "<p>When <i>d=10λ</i> and the two sources are in phase, the broadside maximum is narrow. The first null occurs when the path difference is <i>λ/2</i>:</p><span class=\"fl-display\">d\\sin \\theta _{\\mathrm{null}}=\\frac{\\lambda }2</span><p>Thus <i>sinθ<sub>null</sub>=1/20</i>, or <i>θ<sub>null</sub>≈2.87°</i>. Increasing separation reduces this first-null angle. But two widely separated elements do not produce one clean pencil beam. Every direction satisfying <i>dsinθ=mλ</i> is another maximum. Many lobes and nulls appear across the visible angular range.</p>",
    "heading": "Large spacing: narrow features and repeated lobes"
   },
   {
    "body": "<p>For <i>d=2λ</i> and <i>α=0</i>, maxima obey</p><span class=\"fl-display\">2\\lambda \\sin \\theta =m\\lambda ,\\quad \\sin \\theta =\\frac m2</span><p>Visible integer orders are <i>m=-2,-1,0,1,2</i>, giving <i>θ=-90°,-30°,0°,30°,90°</i>. The endfire cases can be geometrically special because the projected-aperture approximation and element pattern matter, but the array factor indeed equals its maximum there. If the elements are vertical dipoles and observation remains in their horizontal equatorial plane, the element factor does not suppress those directions.</p>",
    "heading": "Worked Example 13 - Count and locate two-source maxima",
    "kind": "example"
   },
   {
    "body": "<p>For <i>N</i> equal sources whose fields arrive in phase, field amplitude is <i>NE<sub>1</sub></i> and intensity is <i>N<sup>2</sup>I<sub>1</sub></i> at that direction. Away from the designed maximum, the phases progress across the array and many contributions cancel. Adding elements therefore can narrow the principal lobe and suppress regions where a two-element pattern remains large.</p><p>For a uniform linear array with adjacent phase increment <i>ψ=α+kdsinθ</i>, the array phasor is a geometric series:</p><span class=\"fl-display\">A_N=A_1\\sum_{n=0}^{N-1}e^{in\\psi}</span><p>Its magnitude can be written</p><span class=\"fl-display\">\\left|\\frac{A_N}{A_1}\\right|=\\left|\\frac{\\sin (N\\psi/2)}{\\sin (\\psi/2)}\\right|</span><p>with the limiting value <i>N</i> when <i>ψ</i> is a multiple of <i>2π</i>. Chapter 29 motivates this many-source extension qualitatively; the next chapter develops it systematically.</p>",
    "heading": "More elements: coherent gain and cancellation"
   },
   {
    "body": "<p>Six equal radiators are phased for broadside. At exact broadside, all phasors coincide:</p><span class=\"fl-display\">\\frac E{E_1}=6,\\quad \\frac I{I_1}=36</span><p>This is not six times the one-element intensity at that direction; it is thirty-six times because the fields add before squaring. If instead the six sources have random independent phases that wander rapidly during the detector's averaging time, the cross terms average toward zero and the expected intensity is about <i>6I<sub>1</sub></i>. The contrast between <i>36</i> and <i>6</i> is a direct signature of coherence.</p>",
    "heading": "Worked Example 14 - Six coherent radiators",
    "kind": "example"
   },
   {
    "body": "<p>If adjacent elements are separated by <i>2λ</i> and driven in phase, a direction with <i>sinθ=1/2</i> gives one full wavelength of extra path per element. All elements again arrive in phase at <i>θ=30°</i>; this unwanted full-strength maximum is a grating lobe. Spacing less than one wavelength prevents a nonzero integer path difference for an unsteered broadside array within <i>|sinθ|≤1</i>. For electronic scanning over a wide angular range, the stricter common design rule <i>d≤λ/2</i> prevents visible grating lobes across the full ideal scan sector. Exact limits depend on intended scan angle, bandwidth, and element pattern.</p>",
    "heading": "Spacing, grating lobes, and scanning"
   },
   {
    "body": "<p>The total field pattern is the product of two ideas:</p><span class=\"fl-display\">\\text{total field pattern}=\\text{element factor}\\times\\text{array factor}</span><p>The element factor describes how one dipole radiates with direction and polarization. The array factor describes relative phase and amplitude among element locations. A direction in which the array factor is large can still be suppressed by a zero of the element factor. The chapter's horizontal-plane vertical-dipole examples deliberately hold the individual element factor constant so that interference is visible without that extra complication.</p>",
    "heading": "Element factor versus array factor"
   },
   {
    "body": "<p>All <span class=\"fl-inline\">N</span> short dipoles are parallel and equally driven. Their far-field phasors line up along the dipole axis. Must that direction be bright?</p><p><b>Solution.</b> Let <span class=\"fl-inline\">\\vartheta</span> be the angle from the common dipole axis. For identical elements and negligible mutual coupling, multiply the element pattern by the array sum.</p><span class=\"fl-display\">E(\\vartheta)=E_0\\sin\\vartheta\\sum_{j=1}^{N}e^{i\\phi_j(\\vartheta)}.</span><p>Aligned phases give the largest possible magnitude <span class=\"fl-inline\">N</span> for the sum, but the element factor is zero on the axis. Thus <span class=\"fl-inline\">E(0)=0</span> even at this array maximum.</p><p>At <span class=\"fl-inline\">30^\\circ</span> the field magnitude cannot exceed <span class=\"fl-inline\">N|E_0|/2</span>. Squaring shows that even perfect phase alignment there gives only one quarter of the intensity possible with the same alignment at <span class=\"fl-inline\">90^\\circ</span>.</p>",
    "heading": "Worked Example 15 - A grating lobe that an element can suppress",
    "kind": "example"
   },
   {
    "body": "<p>Does larger element spacing always produce a better antenna because it narrows the broadside feature?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. Larger spacing can narrow a local lobe but also creates additional maxima, including grating lobes. Source size, element pattern, scan range, bandwidth, and far-zone distance must all be considered.</p>"
   },
   {
    "heading": "Worked Example 15A · A second maximum after steering",
    "kind": "example",
    "body": "<p>Worked Example 11 steers an array of spacing <span class=\"fl-inline\">d=0.750\\lambda</span> toward <span class=\"fl-inline\">\\theta_0=20.0^\\circ</span>. Is this the only direction of maximum array factor in <span class=\"fl-inline\">-90^\\circ\\le\\theta\\le90^\\circ</span>?</p><p><b>Solution.</b> Insert the steering phase <span class=\"fl-inline\">\\alpha=-kd\\sin\\theta_0</span> into the condition for alignment.</p><span class=\"fl-display\">kd(\\sin\\theta-\\sin\\theta_0)=2\\pi m,</span><span class=\"fl-display\">\\sin\\theta=\\sin20^\\circ+\\frac{m}{0.750}.</span><p>The intended direction has <span class=\"fl-inline\">m=0</span>. The order <span class=\"fl-inline\">m=-1</span> gives <span class=\"fl-inline\">\\sin\\theta\\approx-0.9913</span>, hence <span class=\"fl-inline\">\\theta\\approx-82.4^\\circ</span>. All other orders require a sine outside <span class=\"fl-inline\">[-1,1]</span>. A second full-strength maximum lies close to negative endfire. Its observed strength also depends on the individual radiator pattern.</p>"
   },
   {
    "heading": "Self-check · Removing the extra maximum",
    "kind": "check",
    "body": "<p>For the same <span class=\"fl-inline\">20.0^\\circ</span> steering angle, what upper bound on <span class=\"fl-inline\">d/\\lambda</span> excludes the <span class=\"fl-inline\">m=-1</span> maximum even at negative endfire? Assume the feed phase is retuned for the new spacing.</p>",
    "answer": "<p>Push the unwanted solution below <span class=\"fl-inline\">-1</span> by requiring <span class=\"fl-inline\">\\sin20^\\circ-\\lambda/d&lt;-1</span>. Solving gives</p><span class=\"fl-display\">\\frac d\\lambda&lt;\\frac1{1+\\sin20^\\circ}\\approx0.745.</span><p>Equality still gives a maximum at <span class=\"fl-inline\">-90^\\circ</span>. This is why <span class=\"fl-inline\">0.750\\lambda</span> was just large enough to introduce a second direction.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The mathematics of interference",
  "page": 17,
  "groups": [
   {
    "body": "<p>Consider two equal-frequency fields at one detector:</p><span class=\"fl-display\">E(t)=A_1\\cos (\\omega  t+\\phi _1)+A_2\\cos (\\omega  t+\\phi _2)</span><p>When <i>A<sub>1</sub>=A<sub>2</sub>=A</i>, the cosine addition identity gives</p><span class=\"fl-display\">E(t)=2A\\cos \\left(\\frac{\\phi _1-\\phi _2}2\\right)\\cos \\left(\\omega  t+\\frac{\\phi _1+\\phi _2}2\\right)</span><p>Thus the resultant amplitude magnitude is</p><span class=\"fl-display\">A_R=2A\\left|\\cos \\left(\\frac{\\Delta\\phi }2\\right)\\right|</span><p>Writing the absolute value keeps amplitude nonnegative. If the cosine factor is negative, one can instead keep a signed amplitude and shift the resultant phase by <i>π</i>. At <i>Δφ=0</i>, the amplitude is <i>2A</i>; at <i>π</i>, it is zero.</p>",
    "heading": "Trigonometric addition for equal amplitudes"
   },
   {
    "body": "<p>A sinusoid can be represented by the real projection of a vector rotating at angular speed <i>ω</i>. All same-frequency phasors rotate together, so their relative geometry is fixed. Adding the vectors once gives the resultant amplitude and phase for all time.</p><p>Using complex notation, omit the common <i>e<sup>iω t</sup></i> while adding:</p><span class=\"fl-display\">\\widetilde E=A_1e^{i\\phi _1}+A_2e^{i\\phi _2}=A_Re^{i\\phi _R}</span><p>The physical field is the real part of <span class=\"fl-inline\">\\tilde{E}</span><i> e<sup>iω t</sup></i>. Complex numbers are bookkeeping, not an assertion that the measured electric field is imaginary.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-29T-18-19.webp\" alt=\"The phase difference controls the resultant amplitude · resultant · phase difference phi\"></button><figcaption>Two fixed-angle phasors rotate together; their vector sum gives the resultant field amplitude and phase.</figcaption></figure><p>Multiplying by the complex conjugate yields</p><span class=\"fl-display\">A_R^2=A_1^2+A_2^2+2A_1A_2\\cos (\\phi _2-\\phi _1)</span><p>The first two terms are self contributions. The last is the interference cross term. It can be positive, zero, or negative.</p>",
    "heading": "Rotating vectors and complex phasors"
   },
   {
    "body": "<p>Let both amplitudes equal <i>A</i> and let <i>Δφ=120°=2π/3</i>. Then</p><span class=\"fl-display\">A_R^2=A^2+A^2+2A^2\\cos 120^\\circ =2A^2-A^2=A^2</span><p>Hence <i>A<sub>R</sub>=A</i>, and the resulting intensity equals the intensity of either source alone. This does not mean the other source has no effect; its cross term is negative enough to cancel its own self-intensity contribution in this direction. The amplitude lies within the triangle bounds <i>0≤ A<sub>R</sub>≤2A</i>.</p>",
    "heading": "Worked Example 16 - Equal phasors separated by 120°",
    "kind": "example"
   },
   {
    "body": "<p>For unequal amplitudes, varying phase gives</p><span class=\"fl-display\">A_{\\max}=A_1+A_2,\\quad  A_{\\min}=|A_1-A_2|</span><p>Corresponding intensities are proportional to <i>(A<sub>1</sub>+A<sub>2</sub>)<sup>2</sup></i> and <i>(A<sub>1</sub>-A<sub>2</sub>)<sup>2</sup></i>. A perfect null requires equal amplitudes and an odd-<i>π</i> phase difference. Phase opposition alone is not enough if one field is stronger.</p>",
    "heading": "Unequal amplitudes and perfect cancellation"
   },
   {
    "body": "<p>Take <i>A<sub>1</sub>=3.00 V m<sup>−1</sup></i>, <i>A<sub>2</sub>=2.00 V m<sup>−1</sup></i>, and <i>Δφ=60.0°</i>. Choose <i>φ<sub>1</sub>=0</i>. Then</p><span class=\"fl-display\">A_R^2=3.00^2+2.00^2+2(3.00)(2.00)\\cos 60.0^\\circ =19.0\\ (\\mathrm{V\\,m^{-1}})^2</span><p>so <i>A<sub>R</sub>=4.36 V m<sup>−1</sup></i>. The resultant phase is</p><span class=\"fl-display\">\\phi _R=\\tan^{-1}\\left(\\frac{2.00\\sin 60.0^\\circ }{3.00+2.00\\cos 60.0^\\circ }\\right)=23.4^\\circ</span><p>The amplitude is less than the constructive limit <i>5.00</i> and greater than the destructive limit <i>1.00</i>, so the answer satisfies the triangle bound. A quadrant-aware arctangent should be used in general.</p>",
    "heading": "Worked Example 17 - Unequal phasors",
    "kind": "example"
   },
   {
    "body": "<p>If each of two equal sources produces intensity <i>I<sub>1</sub></i> alone at the detector, their common-polarization coherent sum gives</p><span class=\"fl-display\">\\frac{I(\\theta )}{I_1}=2+2\\cos \\Delta\\phi =4\\cos ^2\\left(\\frac{\\Delta\\phi }2\\right)</span><p>where</p><span class=\"fl-display\">\\Delta\\phi =\\alpha +kd\\sin \\theta</span><p>This single equation generates all the patterns discussed in Section 29-4. It separates source control through <i>α</i>, geometry through <i>dsinθ</i>, and wave scale through <i>k=2π/λ</i>.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-29T-20-19.webp\" alt=\"Coherent amplitudes create alternating bright and dark fringes · screen position · intensity · I = 4I0 cos²(phi/2) for equal sources\"></button><figcaption>Normalized two-source intensity ranges from zero to four as relative phase advances through a full cycle.</figcaption></figure>",
    "heading": "Two-source intensity pattern"
   },
   {
    "body": "<p>Two equal in-phase sources are separated by <i>d=0.800λ</i>. At <i>θ=25.0°</i>,</p><span class=\"fl-display\">\\Delta\\phi =2\\pi(0.800)\\sin 25.0^\\circ =2.124\\ \\mathrm{rad}</span><p>Therefore</p><span class=\"fl-display\">\\frac I{I_1}=2+2\\cos (2.124)\\approx 0.949</span><p>The intensity is slightly below one-source intensity because the cross term is negative. The result remains nonnegative and below four. Directly squaring <i>2cosΔφ</i> would be wrong; the amplitude factor uses the half-angle.</p>",
    "heading": "Worked Example 18 - From measured direction to intensity",
    "kind": "example"
   },
   {
    "body": "<p>Field superposition is instantaneous. A practical intensity detector averages a quadratic response over many optical or radio cycles. If two sources have exactly the same frequency and stable relative phase, the cross term survives. If their relative phase wanders rapidly and uniformly during the averaging time, the average cosine approaches zero, leaving <i>I<sub>1</sub>+I<sub>2</sub></i>.</p><p>A modern compact description uses the complex degree of coherence <i>γ<sub>12</sub></i>:</p><span class=\"fl-display\">\\langle I\\rangle=I_1+I_2+2\\sqrt{I_1I_2}|\\gamma _{12}|\\cos (\\Delta\\phi +\\arg\\gamma _{12})</span><p>For full coherence, <i>|γ<sub>12</sub>|=1</i>. For no mutual coherence, it is zero. The fringe visibility for fully coherent sources of unequal intensities is</p><span class=\"fl-display\">\\mathcal V=\\frac{I_{\\max}-I_{\\min}}{I_{\\max}+I_{\\min}}=\\frac{2\\sqrt{I_1I_2}}{I_1+I_2}</span><p>Partial coherence multiplies the ideal visibility by <i>|γ<sub>12</sub>|</i> when other conditions are fixed.</p>",
    "heading": "Time averaging and coherence"
   },
   {
    "body": "<p>Two fully coherent beams individually give <i>I<sub>1</sub>=9.00 W m<sup>−2</sup></i> and <i>I<sub>2</sub>=4.00 W m<sup>−2</sup></i>. Their field-amplitude ratio is <i>3:2</i>. The extremes are</p><span class=\"fl-display\">I_{\\max}=(3+2)^2=25.0\\ \\mathrm{W\\,m^{-2}},\\quad  I_{\\min}=(3-2)^2=1.00\\ \\mathrm{W\\,m^{-2}}</span><p>Thus</p><span class=\"fl-display\">\\mathcal V=\\frac{25-1}{25+1}=\\frac{12}{13}=0.923</span><p>If the measured visibility were <i>0.646</i> with these intensities and good polarization overlap, the inferred coherence magnitude would be about <i>0.646/0.923=0.700</i>.</p>",
    "heading": "Worked Example 19 - Visibility from unequal intensities",
    "kind": "example"
   },
   {
    "body": "<p>A credible two-source experiment needs more than two generators and a meter. The sources should be phase locked or derived from one oscillator. Their polarizations must overlap. The detector should be in the far zone of the whole source arrangement, have a response proportional to time-averaged field squared over the operating range, and be small compared with the angular fringe scale. Reflections from walls, ground, cables, and supports create additional coherent paths that shift or fill nulls. Source amplitudes should be measured individually, because unequal amplitudes prevent perfect cancellation. Moving the detector changes both distance and direction unless the scan follows an arc centered on the array.</p>",
    "heading": "Experimental design: seeing the intended interference"
   },
   {
    "body": "<p>Two nominally equal sources are set for a destructive direction, but the measured minimum is <i>4%</i> of the single-source intensity <i>I<sub>1</sub></i>. Assume perfect coherence, phase difference exactly <i>π</i>, and no background. If the field amplitudes are <i>A</i> and <i>xA</i>, then</p><span class=\"fl-display\">\\frac{I_{\\min}}{I_1}=(1-x)^2=0.040</span><p>Thus <i>|1-x|=0.200</i>, giving <i>x=0.800</i> or <i>1.200</i>. An amplitude mismatch of <i>20%</i> could explain the result. But this inference is not unique: a phase error, polarization mismatch, detector averaging, noise, or multipath could also fill the null. A sound experiment varies one factor at a time and records each source separately.</p>",
    "heading": "Worked Example 20 - Diagnosing a filled null",
    "kind": "example"
   },
   {
    "body": "<p>Two independent lamps overlap on a wall. Should their ordinary brightness show stable bright and dark fringes?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Usually not. Their optical phases wander much faster than the detector averages, so the cross term averages nearly to zero. Interference can be observed when the fields have sufficient mutual coherence, as when beams are derived from the same source.</p>"
   },
   {
    "body": "<p>If two equal fields differ by <i>π/2</i>, is the total intensity the sum of their separate intensities?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Yes in this special case: the cosine cross term is zero, so <i>I=2I<sub>1</sub></i>. The fields still add coherently; their phasors are perpendicular. A zero cross term at one phase does not imply incoherence.</p>"
   },
   {
    "heading": "Worked example 20A - A phase that visits every angle",
    "kind": "example",
    "body": "<p>Two fields with the same polarization each supply intensity <span class=\"fl-inline\">I_1</span> alone. Their relative phase is <span class=\"fl-inline\">\\phi+\\delta</span>, with a controllable offset <span class=\"fl-inline\">\\phi</span>. During a long exposure the fluctuation <span class=\"fl-inline\">\\delta</span> visits the whole interval <span class=\"fl-inline\">0\\le\\delta&lt;2\\pi</span>, with probability density</p><span class=\"fl-display\">p(\\delta)=\\frac{1+\\tfrac12\\cos\\delta}{2\\pi}.</span><p>Do the fringes disappear when we scan <span class=\"fl-inline\">\\phi</span>?</p><p><b>Solution.</b> The cosine term in <span class=\"fl-inline\">p</span> integrates to zero over a full turn, so the density integrates to one. Near zero phase the detector spends more time accumulating signal than near <span class=\"fl-inline\">\\pi</span>. Average the two components of the fluctuating phasor with this weight.</p><span class=\"fl-display\">\\langle\\sin\\delta\\rangle=0,</span><span class=\"fl-display\">\\langle\\cos\\delta\\rangle=\\frac1{4\\pi}\\int_0^{2\\pi}\\cos^2\\delta\\,d\\delta=\\frac14.</span><p>Expanding <span class=\"fl-inline\">\\cos(\\phi+\\delta)</span> then gives</p><span class=\"fl-display\">\\frac{\\langle I\\rangle}{I_1}=2+\\frac12\\cos\\phi.</span><p>The extrema are <span class=\"fl-inline\">2.5I_1</span> and <span class=\"fl-inline\">1.5I_1</span>. Their difference divided by their sum gives visibility <span class=\"fl-inline\">1/4</span>. Sampling all phases leaves a fringe here because their weights differ.</p>"
   },
   {
    "heading": "Self-check - The same visibility at a different phase",
    "kind": "check",
    "body": "<p>Replace <span class=\"fl-inline\">\\cos\\delta</span> by <span class=\"fl-inline\">\\sin\\delta</span> in the probability density. What is the average intensity at <span class=\"fl-inline\">\\phi=0</span>? Does this one measurement determine the visibility?</p>",
    "answer": "<p>Averaging with the new weight gives <span class=\"fl-inline\">\\langle\\cos\\delta\\rangle=0</span> and <span class=\"fl-inline\">\\langle\\sin\\delta\\rangle=1/4</span>. Expand the cosine of the phase sum,</p><span class=\"fl-display\">\\frac{\\langle I\\rangle}{I_1}=2+2\\langle\\cos(\\phi+\\delta)\\rangle=2-\\tfrac12\\sin\\phi.</span><p>At zero offset the intensity is <span class=\"fl-inline\">2I_1</span>. Equal incoherent beams would give this same reading. The scan here peaks at <span class=\"fl-inline\">\\phi=-\\pi/2</span> modulo <span class=\"fl-inline\">2\\pi</span> and ranges from <span class=\"fl-inline\">1.5I_1</span> to <span class=\"fl-inline\">2.5I_1</span>. Its visibility is <span class=\"fl-inline\">(2.5-1.5)/(2.5+1.5)=1/4</span>.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 22,
  "groups": [
   {
    "heading": "A unified interference reasoning toolkit",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Electromagnetic interference begins with vector electric and magnetic fields, not with intensities. For a polarization-sensitive receiver one can often reduce the problem to one signed electric-field component, but that reduction must be justified. If the polarizations differ, project both fields onto the detector's sensitive direction or use their vector dot product in the cross term.</p><p>Do not add decibels, rms powers, photon counts, or separate-source intensities as though they were signed amplitudes. Those may be final reporting quantities, but the coherent sum occurs earlier. Conversely, if sources are mutually incoherent over the measurement time, the stable cross term is absent and adding average intensities is appropriate.</p>",
    "heading": "Step 1: state what is being superposed"
   },
   {
    "body": "<p>Set one source phase to zero unless an absolute phase matters. Write every other arrival phase relative to it. A useful ledger has separate columns for source phase, propagation phase, polarization sign, and any phase introduced by a receiver or reflection. Add these signed contributions once:</p><span class=\"fl-display\">\\Delta\\phi =\\Delta\\phi _{\\mathrm{source}}+\\Delta\\phi _{\\mathrm{path}}+\\Delta\\phi _{\\mathrm{device}}</span><p>Reducing the result modulo <i>2π</i> makes comparison easier, but retaining the unreduced expression can reveal how a pattern changes with direction or frequency.</p>",
    "heading": "Step 2: choose a reference phase"
   },
   {
    "body": "<p>For a far-zone linear array, project the separation vector onto the observation unit vector. The scalar result is the signed path difference. The approximation assumes nearly parallel rays. For a nearby detector, compute exact distances <i>r<sub>1</sub></i> and <i>r<sub>2</sub></i>, use <i>Δ r=r<sub>2</sub>-r<sub>1</sub></i>, and retain the unequal <i>1/r<sub>j</sub></i> amplitudes. Far-zone formulas are powerful because they separate the common large distance from the much smaller directional difference.</p>",
    "heading": "Step 3: convert geometry into path difference"
   },
   {
    "body": "<p>Use</p><span class=\"fl-display\">\\Delta\\phi _{\\mathrm{path}}=k\\Delta r=\\frac{2\\pi}{\\lambda }\\Delta r</span><p>A quick fraction-of-cycle method is often safer: <i>Δ r/λ</i> cycles equals <i>2πΔ r/λ</i> radians. Keep radians inside trigonometric functions unless a calculator is explicitly in degree mode. Frequency changes phase even when geometry is fixed because <i>λ=c/ν</i>.</p>",
    "heading": "Step 4: convert path into phase"
   },
   {
    "body": "<p>For two sources, use either components</p><span class=\"fl-display\">X=A_1\\cos \\phi _1+A_2\\cos \\phi _2,\\quad  Y=A_1\\sin \\phi _1+A_2\\sin \\phi _2</span><p>followed by <i>A<sub>R</sub>=√(X<sup>2</sup>+Y<sup>2</sup>)</i>, or use the cosine-law formula. For many regularly spaced sources, use a geometric series. A sketch of phasor directions catches many sign errors before calculation.</p>",
    "heading": "Step 5: add phasors"
   },
   {
    "body": "<p>For a linear power detector observing a sinusoid, output is proportional to <i>A<sub>R</sub><sup>2</sup></i>. If an absolute vacuum irradiance is requested, use <span class=\"fl-inline\">\\langle S\\rangle=\\tfrac12 c\\epsilon_0E_0^2</span> for a sinusoid with peak field <span class=\"fl-inline\">E_0</span>. If a normalized answer is requested, divide by a clearly named reference such as one-source intensity. Do not silently change the normalization from one source to the incoherent sum of two sources.</p>",
    "heading": "Step 6: convert the resultant to the detector output"
   },
   {
    "body": "<p>For two equal coherent sources normalized to <i>I<sub>1</sub></i>, the answer must lie from <i>0</i> to <i>4</i>. At zero phase difference it must be <i>4</i>, at <i>π/2</i> it must be <i>2</i>, and at <i>π</i> it must be <i>0</i>. Unequal-source amplitude must obey the triangle bounds. Patterns should display only the symmetries retained by both geometry and feed phases. Finally, state the assumptions: far zone, common frequency, stable relative phase, polarization overlap, linear detection, negligible multipath, and prescribed source amplitudes.</p>",
    "heading": "Step 7: audit limits and assumptions"
   },
   {
    "body": "<p>Two equal, vertically polarized transmitters share a phase-locked <i>600 MHz</i> oscillator. They are separated by <i>d=0.300 m</i>, are driven in phase, and are observed in their horizontal plane at <i>θ=30.0°</i> from broadside. Each alone produces peak field <i>E<sub>1</sub>=4.00 V m<sup>−1</sup></i> at the detector.</p><p>The vacuum wavelength is approximately</p><span class=\"fl-display\">\\lambda =\\frac{2.9979\\times10^8}{600\\times10^6}=0.500\\ \\mathrm m</span><p>The path difference is <i>dsinθ=0.150 m=0.300λ</i>, so</p><span class=\"fl-display\">\\Delta\\phi =2\\pi(0.300)=0.600\\pi</span><p>The normalized intensity is</p><span class=\"fl-display\">\\frac I{I_1}=2+2\\cos (0.600\\pi)=1.382</span><p>The one-source average intensity is</p><span class=\"fl-display\">I_1=\\frac12 c\\epsilon _0E_1^2=0.0212\\ \\mathrm{W\\,m^{-2}}</span><p>so the combined intensity is <i>0.0293 W m<sup>−2</sup></i>. The answer passes four checks: it lies between zero and <i>4I<sub>1</sub></i>; its negative cross term is consistent with a phase greater than <i>π/2</i>; dimensions enter only in the absolute intensity; and common vertical polarization permits the scalar sum. A complete experimental statement would still specify range, aperture size, reflection control, and phase stability.</p>",
    "heading": "Worked Example 21 - Complete interference audit from geometry to detector",
    "kind": "example"
   },
   {
    "body": "<p>Two sources are <i>0.600 m</i> apart. A detector is close enough that exact path lengths are <i>r<sub>1</sub>=3.00 m</i> and <i>r<sub>2</sub>=3.20 m</i>. The wavelength is <i>0.800 m</i>, the sources are in phase, and their equal source strengths would give amplitude <i>C/r<sub>j</sub></i> at each range.</p><p>The path difference is <i>0.200 m=λ/4</i>, hence <i>Δφ=π/2</i>. Because the amplitudes differ, the squared resultant is</p><span class=\"fl-display\">A_R^2=\\left(\\frac C{3.00}\\right)^2+\\left(\\frac C{3.20}\\right)^2</span><p>since the cross term vanishes at <i>π/2</i>. A far-zone equal-amplitude approximation would replace both denominators by one common range and could obscure the mismatch. At phase <i>π</i>, the exact amplitudes would leave residual <i>C|1/3.00-1/3.20|</i> rather than a perfect null. This example illustrates a general rule: when exact distances are available and not nearly equal, use them before invoking a projected path difference.</p>",
    "heading": "Worked Example 22 - Exact-range correction before the far zone",
    "kind": "example"
   },
   {
    "heading": "Further deductions and connections",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Across an aperture of length <i>D</i>, a small angle <i>θ</i> creates a path span approximately <i>Dθ</i>. Significant cancellation begins when that span becomes a substantial fraction of a wavelength. Therefore a characteristic angular width scales like <i>λ/D</i>. This is a phase argument, not a ray-counting rule. It connects radio arrays, optical diffraction, telescopes, microscopes, and acoustic beamforming.</p><p>More elements improve control because they sample many phases across the aperture. They do not abolish diffraction; they shape the aperture distribution whose Fourier-like angular transform is the far-zone pattern. Uniform excitation gives one compromise between main-lobe width and sidelobe level. Tapering edge amplitudes can lower sidelobes at the cost of a broader main lobe and reduced peak gain.</p>",
    "heading": "Why a narrower lobe comes from a larger aperture"
   },
   {
    "body": "<p>Calling an effect \"interference\" often emphasizes a few sources, while \"diffraction\" often emphasizes a continuous aperture or many secondary contributions. Mathematically, both require adding complex amplitudes with phase differences and then taking a squared magnitude. A two-slit pattern is a two-source array factor multiplied by each slit's diffraction envelope. A diffraction grating is a many-source array with repeated spacing.</p>",
    "heading": "Interference and diffraction are one superposition principle"
   },
   {
    "body": "<p>An array phase contains <i>kd=2π d/λ</i>. If fixed phase shifters steer a beam at one frequency, changing frequency changes <i>kd</i> and can move the beam, an effect called beam squint. A short pulse contains many frequencies, so its components can experience different array phases. True time-delay steering compensates propagation delay across a wider bandwidth than a frequency-independent phase shift.</p>",
    "heading": "Frequency bandwidth changes a pattern"
   },
   {
    "body": "<p>For a passive linear reciprocal antenna system, the directional sensitivity in reception is related to the radiation pattern in transmission. The interference reasoning therefore works in both directions: signals received by separated elements can be phase shifted and combined to favor one direction, just as phased currents can transmit preferentially. Active nonreciprocal devices, time variation, or nonlinear media require additional care.</p>",
    "heading": "Reciprocity of transmitting and receiving patterns"
   },
   {
    "body": "<p>At a destructive direction, the combined electric field can vanish locally. It is misleading to imagine each wave carrying a permanently labeled parcel of energy that is annihilated there. Energy flow is a property of the total field. In the complete spatial pattern, the Poynting flux is redistributed. Near sources, interference also affects the work done by fields on source currents, so global power accounting cannot always be reconstructed by adding two isolated-source radiation patterns.</p>",
    "heading": "Local nulls and global energy flow"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 25,
  "groups": [
   {
    "body": "<p>The far-zone field amplitude falls as <i>1/r</i>. Intensity is quadratic in field, so it falls as <i>1/r<sup>2</sup></i>. Repair the confusion by writing units: electric field uses volts per metre, while intensity uses watts per square metre. Doubling distance halves amplitude and quarters intensity.</p>",
    "heading": "Misconception 1: radiation intensity falls as 1/r",
    "kind": "alert"
   },
   {
    "body": "<p>The retarded phase <i>ω(t-r/c)</i> shows propagation. A fixed phase moves outward at <i>c</i>. At one location the field oscillates in time; in one snapshot it varies in space. Repair the picture by tracking a crest through two nearby times.</p>",
    "heading": "Misconception 2: a sinusoid is a stationary shape that oscillates everywhere at once",
    "kind": "alert"
   },
   {
    "body": "<p>Wave number in radians per metre is <i>k=2π/λ</i>. The reciprocal wavelength <i>1/λ</i> counts cycles per metre. Omitting <i>2π</i> corrupts every path-to-phase conversion. Repair it by remembering that one wavelength corresponds to <i>2π</i> radians.</p>",
    "heading": "Misconception 3: k=1/λ",
    "kind": "alert"
   },
   {
    "body": "<p>Equal in-phase fields double amplitude, and a power detector squares amplitude. The local intensity becomes four times the one-source value. Repair the intuition by distinguishing an amplitude scale from an energy-flow scale.</p>",
    "heading": "Misconception 4: two equal sources can at most double intensity",
    "kind": "alert"
   },
   {
    "body": "<p>Average intensities add directly for mutually incoherent contributions or orthogonal channels that the detector sums without a cross term. Stable coherent fields must be added first. Repair the workflow by asking whether the relative phase remains defined during the averaging time.</p>",
    "heading": "Misconception 5: intensities should always be added",
    "kind": "alert"
   },
   {
    "body": "<p>A directional null does not eliminate global power. Interference changes the total field pattern and redirects energy. Repair the claim by integrating the Poynting flux over a surface and by including source work when comparing feeding conditions.</p>",
    "heading": "Misconception 6: destructive interference destroys energy",
    "kind": "alert"
   },
   {
    "body": "<p>At phase difference <i>π</i>, the residual amplitude is <i>|A<sub>1</sub>-A<sub>2</sub>|</i>. A perfect null requires equal amplitude, same polarization, same frequency, spatial overlap, and stable phase. Repair the claim by applying the phasor triangle rather than a verbal phase rule.</p>",
    "heading": "Misconception 7: opposite phase guarantees zero intensity",
    "kind": "alert"
   },
   {
    "body": "<p>A quarter wavelength corresponds to <i>π/2</i>, not <i>π</i>. Equal fields then yield normalized intensity <i>2</i>. A half-wavelength path difference produces phase opposition, provided no intrinsic phase offsets alter the total. Repair the calculation by converting path fraction to a full <i>2π</i>-radian cycle.</p>",
    "heading": "Misconception 8: a quarter-wavelength path difference always gives a null",
    "kind": "alert"
   },
   {
    "body": "<p>In array language, broadside and endfire are defined relative to the line of element positions. An individual dipole also has an axis and an element pattern. These axes need not coincide. Repair the language by drawing both the array axis and each element's polarization axis.</p>",
    "heading": "Misconception 9: broadside and endfire are properties of a dipole alone",
    "kind": "alert"
   },
   {
    "body": "<p>Wider spacing produces faster phase change with angle, narrowing individual features, but it also introduces repeated maxima. Repair the design judgment by solving the maximum condition for every integer order within <i>|sinθ|≤1</i>.</p>",
    "heading": "Misconception 10: wider spacing produces only a narrower main beam",
    "kind": "alert"
   },
   {
    "body": "<p>For an unsteered broadside uniform array, <i>d&lt;λ</i> prevents a nonzero adjacent one-cycle path difference in the visible range. For wide electronic scanning, the feed phase can bring another order into view, and <i>d≤λ/2</i> is the familiar full-sector ideal limit. Repair the rule by specifying scan range and frequency bandwidth.</p>",
    "heading": "Misconception 11: spacing below one wavelength is always sufficient",
    "kind": "alert"
   },
   {
    "body": "<p>That condition helps suppress near-field terms of an electrically small element. An extended aperture may also require <i>r</i> large compared with <i>D<sup>2</sup>/λ</i> so that its rays are effectively parallel and phase curvature is small. Repair the approximation by checking both element scale and total source dimension.</p>",
    "heading": "Misconception 12: far zone means only r>>λ",
    "kind": "alert"
   },
   {
    "body": "<p>The measurable classical field is real. A complex exponential stores amplitude and phase compactly; its real part is taken after multiplication by the common time factor. Repair the interpretation by writing the last real-part operation at least once in every new convention.</p>",
    "heading": "Misconception 13: the complex phasor is the physical field",
    "kind": "alert"
   },
   {
    "body": "<p>Coherent equal sources at relative phase <i>π/2</i> have a zero cosine cross term at that detector. Incoherence means the phase relation fluctuates so that the averaged cross term vanishes across measurements. Repair the inference by changing path or phase: a coherent pair produces a reproducible fringe curve.</p>",
    "heading": "Misconception 14: a zero interference term proves incoherence",
    "kind": "alert"
   },
   {
    "body": "<p>The array factor ignores how one element radiates. The total field includes element factor, array factor, polarization, and often mutual coupling. Repair the conclusion by testing whether an array-factor maximum lies in an element null.</p>",
    "heading": "Misconception 15: the array factor alone is the antenna pattern",
    "kind": "alert"
   },
   {
    "body": "<p>An accelerated charge creates a transverse far-zone electric field proportional to retarded acceleration, <i>sinϑ</i>, and <i>1/r</i>. Harmonic acceleration produces a traveling sinusoid whose phase is <i>ω(t-r/c)</i>. The spatial oscillation has <i>k=ω/c</i> and wavelength <i>λ=2π/k</i>, while the temporal oscillation has period <i>T=2π/ω</i>; in vacuum <i>λν=c</i>.</p><p>The time-averaged energy flux of a sinusoidal vacuum wave is proportional to the square of field amplitude. A <i>1/r</i> field therefore gives <i>1/r<sup>2</sup></i> intensity. The increasing area of a fixed solid-angle cone exactly offsets that decrease in a lossless region.</p><p>Two source fields acquire a relative phase from both transmitter phase and propagation path. For a far-zone linear pair, <i>Δφ=α+kdsinθ</i>. Equal sources give normalized intensity <i>2+2cosΔφ</i>, ranging from zero to four. Half-wave, quarter-wave, and large spacings illustrate broadside beams, endfire beams, phase steering, repeated lobes, and grating lobes. An array's total pattern combines its element factor and array factor.</p><p>Phasors provide the general addition method. Two amplitudes produce squared resultant <i>A<sub>1</sub><sup>2</sup>+A<sub>2</sub><sup>2</sup>+2A<sub>1</sub>A<sub>2</sub>cosΔφ</i>. Unequal amplitudes cannot cancel completely. A detector sees stable fringes only when polarization overlaps and relative phase remains coherent during averaging. Sound predictions always state geometry, sign convention, normalization, far-zone validity, and detector assumptions.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "body": "<p>Far-zone field magnitude of a nonrelativistically accelerated charge:</p><span class=\"fl-display\">E_{\\mathrm{rad}}(t)=-\\frac{q\\,a(t-r/c)\\sin \\vartheta}{4\\pi\\epsilon _0c^2r}</span><p>Sinusoidal traveling wave and vacuum relations:</p><span class=\"fl-display\">E=E_0\\cos (\\omega  t-kr+\\phi _0),\\quad  T=\\frac{2\\pi}{\\omega },\\quad \\lambda =\\frac{2\\pi}k,\\quad \\omega =ck,\\quad \\lambda \\nu=c</span><p>Vacuum sinusoidal energy flux:</p><span class=\"fl-display\">\\langle S\\rangle=\\frac12 c\\epsilon _0E_0^2=c\\epsilon _0E_{\\mathrm{rms}}^2</span><p>Far-zone path and phase difference for a linear pair:</p><span class=\"fl-display\">\\Delta r=d\\sin \\theta ,\\quad \\Delta\\phi =\\alpha +kd\\sin \\theta</span><p>Two-phasor amplitude:</p><span class=\"fl-display\">A_R^2=A_1^2+A_2^2+2A_1A_2\\cos \\Delta\\phi</span><p>Equal-source normalized intensity:</p><span class=\"fl-display\">\\frac I{I_1}=2+2\\cos \\Delta\\phi =4\\cos ^2\\left(\\frac{\\Delta\\phi }2\\right)</span><p>Unequal coherent extrema and full-coherence visibility:</p><span class=\"fl-display\">I_{\\max}\\propto(A_1+A_2)^2,\\quad  I_{\\min}\\propto(A_1-A_2)^2,\\quad \\mathcal V=\\frac{2\\sqrt{I_1I_2}}{I_1+I_2}</span><p>Uniform <i>N</i>-element array-factor magnitude:</p><span class=\"fl-display\">\\left|\\frac{A_N}{A_1}\\right|=\\left|\\frac{\\sin (N\\psi/2)}{\\sin (\\psi/2)}\\right|,\\quad \\psi=\\alpha +kd\\sin \\theta</span>",
    "heading": "Formula sheet",
    "major": true
   },
   {
    "body": "<p><b>Angular frequency</b> <i>ω</i><b>:</b> Temporal phase advance in radians per second; <i>ω=2πν</i>.</p><p><b>Array factor:</b> Directional phasor sum determined by element positions, amplitudes, and feed phases.</p><p><b>Broadside:</b> Direction perpendicular to the line or plane of an array aperture.</p><p><b>Coherence:</b> Stability of a phase relationship over the relevant time, bandwidth, polarization, and spatial sampling.</p><p><b>Complex degree of coherence</b> <i>γ<sub>12</sub></i><b>:</b> Normalized correlation describing cross-term magnitude and phase between two fields.</p><p><b>Constructive interference:</b> A phase relation with a positive cross term; exact in-phase equal fields yield maximum amplitude.</p><p><b>Destructive interference:</b> A phase relation with a negative cross term; equal opposite-phase fields produce a null.</p><p><b>Element factor:</b> Directional field pattern and polarization of one array element.</p><p><b>Endfire:</b> Direction along the axis of a linear array.</p><p><b>Far zone:</b> Region where radiative terms dominate and the source is seen with sufficiently small wavefront curvature for the intended approximation.</p><p><b>Grating lobe:</b> An additional full or near-full array maximum caused by periodic spatial sampling and excessive spacing for the scan conditions.</p><p><b>Intensity:</b> Time-averaged energy flux per unit area, commonly in watts per square metre.</p><p><b>Path difference:</b> Signed difference between propagation distances from two sources to one observation point.</p><p><b>Phase:</b> Dimensionless position within an oscillation cycle, normally expressed in radians.</p><p><b>Phasor:</b> Complex or two-dimensional vector representation of a sinusoidal amplitude and phase at one frequency.</p><p><b>Poynting vector:</b> Electromagnetic energy-flux vector <b><i>S</i></b><i>=</i><b><i>E</i></b><i>×</i><b><i>B</i></b><i>/μ<sub>0</sub></i>.</p><p><b>Radiation zone:</b> Region where the outward <i>1/r</i> electromagnetic fields dominate source-near terms.</p><p><b>Retarded time:</b> Earlier source time whose signal traveling at finite speed reaches the observer now.</p><p><b>Solid angle:</b> Three-dimensional angular measure; an area on a sphere equals <i>r<sup>2</sup>ΔΩ</i>.</p><p><b>Visibility:</b> Normalized contrast <span class=\"fl-inline\">\\mathcal V=\\frac{I_{\\max}-I_{\\min}}{I_{\\max}+I_{\\min}}</span>.</p><p><b>Wave number</b> <i>k</i><b>:</b> Spatial phase advance in radians per metre; <i>k=2π/λ</i>.</p><p><b>Wavelength</b> <i>λ</i><b>:</b> Spatial distance over which phase advances by <i>2π</i>.</p>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
