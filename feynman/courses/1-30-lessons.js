Feynman.add('1-30', 'lessons', [
 {
  "id": "1",
  "title": "The resultant amplitude due to N equal oscillators",
  "page": 6,
  "groups": [
   {
    "body": "<p>Let <i>N</i> contributors have equal complex amplitude magnitude <i>A</i>, with a constant phase increment <i>φ</i> from one to the next. Their total complex amplitude is</p><span class=\"fl-display\">E=A\\sum_{s=0}^{N-1}e^{is\\phi }</span><p>Using the finite geometric series,</p><span class=\"fl-display\">E=A\\frac{1-e^{iN\\phi }}{1-e^{i\\phi }}</span><p>Factor numerator and denominator about their midphases:</p><span class=\"fl-display\">E=Ae^{i(N-1)\\phi /2}\\frac{\\sin (N\\phi /2)}{\\sin (\\phi /2)}</span><p>The prefactor changes only the overall phase. The resultant magnitude is</p><span class=\"fl-display\">|E|=A\\left|\\frac{\\sin (N\\phi /2)}{\\sin (\\phi /2)}\\right|</span><p>If one oscillator alone produces intensity <i>I<sub>0</sub></i>, then</p><span class=\"fl-display\">I=I_0\\frac{\\sin ^2(N\\phi /2)}{\\sin ^2(\\phi /2)}</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-30T-07-16.webp\" alt=\"Equally stepped phasors form a geometric sum · resultant phasor · constant phase step between neighbors\"></button><figcaption>Equal phasors form a polygon; their chord gives the array amplitude and closes at a minimum.</figcaption></figure><p>Geometrically, equal arrows turning by equal angles lie along a regular polygon inscribed in a circle. The individual arrow length is a chord subtending <i>φ</i>; the resultant is a chord subtending <i>Nφ</i>. Algebra and geometry encode the same construction.</p>",
    "heading": "The geometric series of phasors",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Six equal oscillators have successive phase difference <i>φ=60.0°</i>. Find their resultant amplitude and intensity.</p><p><b>Calculation.</b> Here <i>Nφ/2=6(60°)/2=180°</i>, so</p><span class=\"fl-display\">|E|=A\\left|\\frac{\\sin 180^\\circ }{\\sin 30^\\circ }\\right|=0,\\quad  I=0</span><p><b>Interpretation.</b> The six phasors form a complete regular hexagon and return to their starting point.</p><p><b>Reasonableness check.</b> Equal vectors uniformly distributed around one full turn must sum to zero.</p>",
    "heading": "Worked Example 1 - A closed six-arrow polygon",
    "kind": "example"
   },
   {
    "body": "<p>When <i>φ→0</i>, both sines vanish, but their ratio tends to <i>N</i>:</p><span class=\"fl-display\">\\lim_{\\phi \\to0}\\frac{\\sin (N\\phi /2)}{\\sin (\\phi /2)}=N</span><p>Thus the field amplitude at a principal maximum is <i>NA</i> and the peak intensity is <i>N<sup>2</sup>I<sub>0</sub></i>. More generally, the same result occurs when <i>φ=2π m</i>, because adjacent contributions then differ by an integer number of cycles.</p><p>The first zeros around a principal maximum occur when the numerator first vanishes without the denominator also vanishing:</p><span class=\"fl-display\">\\frac{N\\phi }2=\\pm\\pi,\\quad \\phi =\\pm\\frac{2\\pi}N</span><p>Increasing <i>N</i> narrows each principal peak in phase. Weak subsidiary maxima remain between zeros. For large <i>N</i>, the first subsidiary maximum is only a few percent of the principal peak for a uniformly weighted line, though its exact location is not obtained merely by setting the numerator to one.</p>",
    "heading": "Principal maxima and first zeros",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Ten equal sources are in phase at a detector. Compare total amplitude and intensity with one source.</p><p><b>Solution.</b> The amplitude is <i>10A</i>, so</p><span class=\"fl-display\">\\frac{I_{10}}{I_0}=\\left|\\frac{10A}A\\right|^2=100</span><p><b>Interpretation.</b> Coherent addition creates a hundredfold peak intensity.</p><p><b>Reasonableness check.</b> The amplitude scales linearly and the detected intensity quadratically.</p>",
    "heading": "Worked Example 2 - Coherent enhancement",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For <i>N=20</i>, find the successive phase difference at the first zero from a principal maximum.</p><p><b>Solution.</b> Measure the phase increment from the nearest principal maximum. When <span class=\"fl-inline\">N</span> adjacent phasors are equally spaced around one full turn, their tips form a closed polygon. Equivalently, the first zero of <span class=\"fl-inline\">\\sin(N\\phi/2)</span> away from the maximum occurs at <span class=\"fl-inline\">N\\phi/2=\\pi</span>, where the denominator <span class=\"fl-inline\">\\sin(\\phi/2)</span> is nonzero.</p><span class=\"fl-display\">\\phi _1=\\frac{2\\pi}{20}=0.314\\ \\mathrm{rad}=18.0^\\circ</span><p>The other first zero is at <span class=\"fl-inline\">-18.0^\\circ</span>, so the zero-to-zero width in phase is <span class=\"fl-inline\">36.0^\\circ</span>. Doubling <span class=\"fl-inline\">N</span> halves this width. Converting it to an angular width in space also requires the element spacing and observing direction.</p>",
    "heading": "Worked Example 3 - Phase width of the main lobe",
    "kind": "example"
   },
   {
    "body": "<p>The <i>N<sup>2</sup></i> peak does not mean the sources radiate <i>N</i> times more total power than allowed. Coherent interference redistributes power: enhancement in narrow directions is balanced by suppression elsewhere. Total radiated power also depends on how sources are driven and coupled. The integrated pattern of an ideal prescribed array scales consistently with its total source power; treating each source as fixed while ignoring mutual coupling is an approximation.</p>",
    "heading": "Where the energy goes",
    "major": true
   },
   {
    "body": "<p>Why is it wrong to add the individual intensities <i>NI<sub>0</sub></i> for phase-locked oscillators?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Stable relative phases create cross terms. Fields must be added first, producing an intensity that depends on phase and can range from zero to <i>N<sup>2</sup>I<sub>0</sub></i> in a direction.</p>"
   },
   {
    "body": "<p>For equally spaced sources separated by <i>d</i>, observed at angle <i>θ</i> from the array normal, propagation contributes a phase increment</p><span class=\"fl-display\">\\phi =\\alpha +kd\\sin \\theta ,\\quad  k=\\frac{2\\pi}{\\lambda }</span><p>where <i>α</i> is an imposed drive phase increment. If <i>α=0</i>, the central direction <i>θ=0</i> is a principal maximum. The first zero satisfies approximately</p><span class=\"fl-display\">Nd\\sin \\theta _1=\\lambda</span><p>Strictly, an array of <i>N</i> elements spaced by <i>d</i> spans <i>(N-1)d</i>, while the phase-width derivation uses <i>Nd</i> in the large-<i>N</i> approximation. This distinction is negligible for large arrays but worth stating when precise geometry matters.</p><p>Principal maxima occur at</p><span class=\"fl-display\">d\\sin \\theta _m=m\\lambda</span><p>Only orders satisfying <i>|mλ/d|≤1</i> propagate. If <i>d&lt;λ</i>, only the zero order is available for normal incidence. In antenna language, additional orders are grating lobes.</p>",
    "heading": "A linear array",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A uniformly illuminated line array has effective length <i>L=0.500 m</i> and wavelength <i>3.00 cm</i>. Estimate its first-null angle.</p><p><b>Solution.</b> For a broadside beam the propagation phase changes across the aperture by <span class=\"fl-inline\">2\\pi L\\sin\\theta/\\lambda</span>. Under uniform illumination the first complete cancellation occurs when this phase spans one turn. Pairing points half an aperture apart then gives opposite contributions.</p><span class=\"fl-display\">\\sin \\theta _1\\approx \\frac{\\lambda }L=0.0600,\\quad \\theta _1=3.44^\\circ</span><p>The central lobe runs from approximately <span class=\"fl-inline\">-3.44^\\circ</span> to <span class=\"fl-inline\">+3.44^\\circ</span>. Increasing the aperture or decreasing the wavelength moves the first null closer to broadside.</p>",
    "heading": "Worked Example 4 - Beam width of a radio array",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Sources separated by <i>d=0.50λ</i> have drive phase increment <i>α=-π/3</i>. Find the principal direction nearest the normal.</p><p><b>Calculation.</b> Set total increment to zero:</p><span class=\"fl-display\">-\\frac\\pi3+2\\pi\\left(\\frac{0.50\\lambda }{\\lambda }\\right)\\sin \\theta =0</span><p>Thus <i>sinθ=1/3</i> and</p><span class=\"fl-display\">\\theta =19.5^\\circ</span><p><b>Interpretation.</b> A progressive drive phase electronically steers the beam without moving the array.</p><p><b>Reasonableness check.</b> Zero drive phase would restore <i>θ=0</i>.</p>",
    "heading": "Worked Example 5 - A steered array",
    "kind": "example"
   },
   {
    "heading": "Self-check · Removing a single source",
    "kind": "check",
    "body": "<p>Twenty equal phasors cancel at the first null in Worked Example 3. If exactly one radiator is switched off and all the others keep their original amplitudes and phases, how bright is that direction relative to the original principal maximum?</p>",
    "answer": "<p>The original sum at the null is zero. Removing the <span class=\"fl-inline\">j</span>th phasor leaves <span class=\"fl-inline\">-Ae^{i\\phi_j}</span>. Its magnitude is <span class=\"fl-inline\">|A|</span>, compared with <span class=\"fl-inline\">20|A|</span> at the original principal maximum. Thus</p><span class=\"fl-display\">\\frac{I_{\\rm residual}}{I_{\\rm max,original}}=\\frac{|A|^2}{|20A|^2}=\\frac1{400}.</span><p>Changing which element is absent changes the residual phase, but its magnitude stays the same for any single omission.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The diffraction grating",
  "page": 10,
  "groups": [
   {
    "body": "<p>A plane wave drives charges in every ruling or opening of a periodic structure. Each driven region becomes a secondary scatterer. For normal incidence, adjacent rulings radiate in phase toward the normal. In a direction <i>θ</i>, their path difference is <i>dsinθ</i>. Principal orders satisfy</p><span class=\"fl-display\">d\\sin \\theta _m=m\\lambda</span><p>Because <i>θ<sub>m</sub></i> depends on wavelength, white light spreads into spectra. The zero order does not disperse; in first order, longer visible wavelengths occur at larger angles than shorter wavelengths for a fixed <i>d</i>.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-30T-11-16.webp\" alt=\"A grating maximum occurs when neighboring paths differ by whole wavelengths · incident plane wave · d sin θ = mλ · spacing d\"></button><figcaption>Adjacent grooves create a path difference; integer-wavelength differences form separated spectral orders.</figcaption></figure>",
    "heading": "Grooves as coherent scatterers",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A grating has <i>600</i> lines per millimetre and is illuminated normally with <i>500 nm</i> light. Find the first-order angle and the largest possible order.</p><p><b>Calculation.</b> The spacing is</p><span class=\"fl-display\">d=\\frac{1.00\\ \\mathrm{mm}}{600}=1.667\\ \\mu\\mathrm m</span><p>For <i>m=1</i>,</p><span class=\"fl-display\">\\theta _1=\\sin ^{-1}\\left(\\frac{0.500}{1.667}\\right)=17.5^\\circ</span><p>The order condition gives</p><span class=\"fl-display\">|m|\\le\\frac d{\\lambda }=3.33</span><p>so the largest integer magnitude is <i>3</i>.</p><p><b>Interpretation.</b> Orders <i>0,±1,±2,±3</i> are geometrically allowed, though their efficiencies need not match.</p><p><b>Reasonableness check.</b> The fourth order would require <i>sinθ&gt;1</i>.</p>",
    "heading": "Worked Example 6 - Grating angle and allowed orders",
    "kind": "example"
   },
   {
    "body": "<p>For one common signed-angle convention, the adjacent-groove path difference is</p><span class=\"fl-display\">\\Delta\\ell=d(\\sin \\theta _{\\mathrm{out}}-\\sin \\theta _{\\mathrm{in}})</span><p>so the grating equation is</p><span class=\"fl-display\">d(\\sin \\theta _{\\mathrm{out}}-\\sin \\theta _{\\mathrm{in}})=m\\lambda</span><p>Other texts assign positive angles differently and display a plus sign. A diagram and a declared sign convention are more reliable than memorizing the sign. The zero-order solution represents scattering in a specular or forward-compatible direction depending on geometry. The transmitted incident field and the newly scattered field are distinct contributions even when they propagate together and interfere.</p>",
    "heading": "Oblique incidence and sign conventions",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A grating of pitch <span class=\"fl-inline\">d=2.00\\ \\mu\\mathrm m</span> receives <span class=\"fl-inline\">600\\ \\mathrm{nm}</span> light at a signed angle of <span class=\"fl-inline\">10.0^\\circ</span>. Find the outgoing direction in order <span class=\"fl-inline\">m=1</span>.</p><p><b>Solution.</b> Under the stated angle convention the path increment is <span class=\"fl-inline\">d(\\sin\\theta_{\\rm out}-\\sin\\theta_{\\rm in})</span>. Equate it to <span class=\"fl-inline\">m\\lambda</span> and use <span class=\"fl-inline\">\\lambda=0.600\\ \\mu\\mathrm m</span>.</p><span class=\"fl-display\">\\sin \\theta _{\\mathrm{out}}=\\sin 10.0^\\circ +\\frac{0.600}{2.00}=0.47365</span><p>The sine is below one, so this order can propagate. Taking the outgoing solution in the specified half-space gives</p><span class=\"fl-display\">\\theta _{\\mathrm{out}}=28.3^\\circ</span><p>Using the unrounded sine difference recovers an extra <span class=\"fl-inline\">0.600\\ \\mu\\mathrm m</span> of path per groove, exactly one wavelength.</p>",
    "heading": "Worked Example 7 - An obliquely illuminated grating",
    "kind": "example"
   },
   {
    "body": "<p>The finite-array factor determines where narrow orders and zeros lie. The shape of one groove, slit, or antenna determines an <b>element factor</b> that weights those directions. The total far-field amplitude can often be factored schematically as</p><span class=\"fl-display\">E(\\theta )=E_{\\mathrm{element}}(\\theta )E_{\\mathrm{array}}(\\theta )</span><p>A symmetric idealized set of point scatterers could send comparable power into several orders. Real grooves are shaped. A sawtooth profile can align strong single-groove scattering with a selected order, a process called <b>blazing</b>. Blaze increases efficiency in a desired wavelength and order but does not change the basic periodic order condition.</p>",
    "heading": "Array factor and element factor",
    "major": true
   },
   {
    "body": "<p>Two orders satisfy the grating equation, but one is almost dark. Has the grating equation failed?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. The equation locates possible coherent maxima. Groove shape, polarization, coatings, and absorption determine the element factor and efficiency at those locations.</p>"
   },
   {
    "body": "<p>Let <i>N→∞</i> and <i>d→0</i> while the aperture length <i>L=Nd</i> stays fixed. The discrete array approaches a uniform continuous line. With total end-to-end phase <i>Φ</i>, normalized intensity becomes</p><span class=\"fl-display\">\\frac I{I_{\\max}}=\\left[\\frac{\\sin (\\Phi/2)}{\\Phi/2}\\right]^2</span><p>This is a squared sinc pattern: one central maximum and decreasing side lobes, without widely separated grating orders caused by finite periodic spacing. A long slot also has its own directional factor, so complex apertures can often be built by multiplying separable one-dimensional factors.</p>",
    "heading": "Continuous limit",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A uniform line aperture is <i>L=0.100 m</i> wide and radiates at <i>λ=1.00 cm</i>. Estimate the first zero.</p><p><b>Solution.</b> Let the uniform aperture be excited in phase. The two points <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">x+L/2</span> radiate in opposition when <span class=\"fl-inline\">(L/2)\\sin\\theta=\\lambda/2</span>. Such pairs cover the entire aperture, giving its first zero.</p><span class=\"fl-display\">L\\sin \\theta _1=\\lambda ,\\quad \\theta _1=\\sin ^{-1}(0.100)=5.74^\\circ</span><p>The small-angle estimate <span class=\"fl-inline\">0.100\\ \\mathrm{rad}=5.73^\\circ</span> agrees. A continuous aperture retains sidelobes, but lacks the repeated full-strength maxima due to a discrete sampling period.</p>",
    "heading": "Worked Example 8 - A continuous aperture zero",
    "kind": "example"
   },
   {
    "heading": "Self-check · Counting orders on both sides",
    "kind": "check",
    "body": "<p>For the oblique grating of Worked Example 7, which integer orders have a propagating outgoing direction? Does a negative order always mirror the corresponding positive order here?</p>",
    "answer": "<p>Impose both bounds on the outgoing sine.</p><span class=\"fl-display\">-1\\le\\sin10^\\circ+0.300m\\le1.</span><p>This gives <span class=\"fl-inline\">-3.91\\lesssim m\\lesssim2.75</span>, so the orders are <span class=\"fl-inline\">-3,-2,-1,0,1,2</span>. The <span class=\"fl-inline\">-1</span> order is at about <span class=\"fl-inline\">-7.26^\\circ</span>, whereas the <span class=\"fl-inline\">+1</span> order is at <span class=\"fl-inline\">28.3^\\circ</span>. The incident phase shifts the entire set in sine space.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Resolving power of a grating",
  "page": 13,
  "groups": [
   {
    "body": "<p>Two nearby wavelengths produce nearby diffraction patterns. Rayleigh's conventional \"just resolved\" condition places the principal maximum of one at the first minimum of the other. For a grating with <i>N</i> illuminated lines used in order <i>m</i>, the result is</p><span class=\"fl-display\">R\\equiv\\frac{\\lambda }{\\Delta\\lambda }=mN</span><p>The derivation compares the phase change across the full grating. At an order-<i>m</i> maximum, adjacent lines differ by <i>m</i> cycles, so the extreme lines differ by roughly <i>mN</i> cycles. Changing wavelength enough to add one full cycle across the aperture shifts a peak by one first-zero width:</p><span class=\"fl-display\">mN\\Delta\\lambda \\approx \\lambda</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-30T-14-17.webp\" alt=\"A wider illuminated grating makes principal maxima narrower · angle · intensity · more illuminated lines -&gt; narrower maxima\"></button><figcaption>Rayleigh resolution places one wavelength's maximum at its neighbor's first minimum.</figcaption></figure><p>Rayleigh's criterion is a convention, not an information-theoretic wall. With high signal-to-noise data, a calibrated line-spread function, and statistical model fitting, sources closer than the Rayleigh spacing may sometimes be distinguished. Aberrations, finite slit width, detector pixels, noise, and incoherent background can make practical resolution worse.</p>",
    "heading": "Rayleigh's operational criterion",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A grating is illuminated over <span class=\"fl-inline\">10\\,000</span> lines in second order at <span class=\"fl-inline\">\\lambda=500.0\\ \\mathrm{nm}</span>. Find the Rayleigh wavelength separation.</p><p><b>Solution.</b> At the peak for one wavelength the path increment is <span class=\"fl-inline\">m\\lambda</span>. Changing wavelength by a small <span class=\"fl-inline\">\\Delta\\lambda</span> changes the phase increment in magnitude by approximately <span class=\"fl-inline\">2\\pi |m|\\Delta\\lambda/\\lambda</span> at that same direction. The adjacent line's first null requires a shift of <span class=\"fl-inline\">2\\pi/N</span>. Equating these gives</p><span class=\"fl-display\">R=mN=20\\,000,\\quad \\Delta\\lambda =\\frac{500.0\\ \\mathrm{nm}}{20\\,000}=0.0250\\ \\mathrm{nm}</span><p>The ideal separation is <span class=\"fl-inline\">25\\ \\mathrm{pm}</span>. Doubling the order or the illuminated line count halves this scale, provided the chosen order exists and aberrations or slit widths do not dominate.</p>",
    "heading": "Worked Example 9 - Smallest wavelength spacing",
    "kind": "example"
   },
   {
    "body": "<p>The maximum path delay <i>T</i> between coherent extreme contributors limits frequency resolution:</p><span class=\"fl-display\">\\Delta\\nu\\sim\\frac1T</span><p>For an order-<i>m</i> grating, the extreme path difference is approximately <i>mNλ</i>, so <i>T=mNλ/c</i>. Since <i>ν=c/λ</i> and small changes obey <i>|Δν|/ν≈|Δλ|/λ</i>, the relation reproduces <i>R=mN</i>. Long coherent delay provides a longer phase \"lever arm\" for distinguishing close frequencies.</p>",
    "heading": "Time-delay viewpoint",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> An interferometric device supports a maximum coherent time delay of <i>2.00 ns</i>. Estimate its frequency resolution.</p><p><b>Solution.</b> At delay <span class=\"fl-inline\">\\tau</span> the phase difference between frequencies separated by <span class=\"fl-inline\">\\Delta\\nu</span> is <span class=\"fl-inline\">2\\pi\\Delta\\nu\\,\\tau</span>. For a full cycle of relative phase across the available range of delays require <span class=\"fl-inline\">\\Delta\\nu\\,\\tau_{\\max}\\sim1</span>.</p><span class=\"fl-display\">\\Delta\\nu\\sim\\frac1{2.00\\times10^{-9}\\ \\mathrm s}=5.00\\times10^8\\ \\mathrm{Hz}</span><p>The estimate is <span class=\"fl-inline\">0.50\\ \\mathrm{GHz}</span>. A tenfold longer coherent delay span yields a tenfold finer scale. The exact width depends on the weighting of those delays and the chosen resolution criterion.</p>",
    "heading": "Worked Example 10 - Delay and spectral resolution",
    "kind": "example"
   },
   {
    "body": "<p>Why does using a higher grating order improve ideal resolving power but not guarantee a brighter spectrum?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Higher order multiplies phase sensitivity across the aperture, increasing <i>mN</i>. Efficiency is controlled separately by the groove element factor and may fall in that order.</p>"
   },
   {
    "heading": "Self-check · Halving the illuminated width",
    "kind": "check",
    "body": "<p>A mask covers half of the <span class=\"fl-inline\">10\\,000</span> illuminated grooves, leaving one contiguous half exposed. At <span class=\"fl-inline\">500.0\\ \\mathrm{nm}</span> in second order, can the ideal grating still resolve a pair separated by <span class=\"fl-inline\">0.0400\\ \\mathrm{nm}</span> under the Rayleigh criterion?</p>",
    "answer": "<p>The groove spacing stays fixed, so the principal directions stay fixed too. The contiguous mask leaves <span class=\"fl-inline\">N=5000</span> active grooves. In order <span class=\"fl-inline\">m=2</span> the ideal resolution limit is now</p><span class=\"fl-display\">\\Delta\\lambda_{\\rm min}=\\frac{\\lambda}{mN}=\\frac{500.0\\,\\mathrm{nm}}{2(5000)}=0.0500\\,\\mathrm{nm}.</span><p>The separation <span class=\"fl-inline\">0.0400\\,\\mathrm{nm}</span> exceeds the original limit of <span class=\"fl-inline\">0.0250\\,\\mathrm{nm}</span> but falls below the new one. The masked grating cannot resolve this pair by the stated criterion.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "The parabolic antenna",
  "page": 15,
  "groups": [
   {
    "body": "<p>A receiving line array combines signals from an on-axis plane wave in phase. An off-axis wave introduces a progressive delay; when phase spans a full turn across the array, contributions cancel. A characteristic first-null angle is</p><span class=\"fl-display\">\\theta \\sim\\frac{\\lambda }L</span><p>for small angle and aperture length <i>L</i>. By reciprocity, the same array used as a transmitter has the same directional pattern under reciprocal linear conditions.</p><p>A parabolic reflector replaces many explicit feed delays with geometry. An incoming on-axis plane wave reflects to the focus with equal optical path. Conversely, a feed at the focus launches an approximately plane wave. The dish shape provides phase alignment; the projected aperture diameter controls diffraction width.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-30T-16-14.webp\" alt=\"A parabola converts waves at its focus into a parallel beam · focus · parallel output\"></button><figcaption>A paraboloid equalizes path to its focus while finite diameter sets the diffraction-limited beam.</figcaption></figure>",
    "heading": "Aperture sets angular selectivity",
    "major": true
   },
   {
    "body": "<p>For a uniformly illuminated circular aperture of diameter <i>D</i>, the first dark ring of the Airy pattern lies at</p><span class=\"fl-display\">\\theta _1\\approx 1.22\\frac{\\lambda }D</span><p>The factor <i>1.22</i> arises from the two-dimensional circular Fourier transform and the first zero of a Bessel function, not merely from a vague reduction of effective diameter. The simpler <i>λ/L</i> captures scaling. Illumination taper reduces sidelobes but broadens the main beam; central obstruction and surface errors alter the pattern.</p>",
    "heading": "Circular aperture",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A <i>25.0 m</i> dish observes wavelength <i>0.210 m</i>. Estimate the first-null angle for a circular aperture.</p><p><b>Solution.</b> Assume uniform illumination across an unobstructed circular aperture. The first zero of its far-field amplitude occurs at <span class=\"fl-inline\">\\pi D\\sin\\theta/\\lambda\\approx3.832</span>. Thus <span class=\"fl-inline\">\\sin\\theta\\approx1.22\\lambda/D</span>. With <span class=\"fl-inline\">D/\\lambda\\approx119</span>, replacing the sine by the angle in radians gives</p><span class=\"fl-display\">\\theta _1=1.22\\frac{0.210}{25.0}=0.01025\\ \\mathrm{rad}=0.587^\\circ</span><p>This is the angular radius from the center to the first null. The full central lobe spans about <span class=\"fl-inline\">1.17^\\circ</span>. Distinguishing two equally bright point sources much closer than the null radius is difficult using the ideal beam alone.</p>",
    "heading": "Worked Example 11 - Radio-dish beam",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Estimate the Rayleigh angle for a <i>0.200 m</i> telescope at <i>550 nm</i>.</p><p><b>Solution.</b> For equally bright incoherent point sources, the Rayleigh criterion puts one central maximum at the other's first minimum. Convert <span class=\"fl-inline\">550\\ \\mathrm{nm}</span> to meters and use the circular-aperture factor from the dish calculation.</p><span class=\"fl-display\">\\theta _R=1.22\\frac{550\\times10^{-9}}{0.200}=3.36\\times10^{-6}\\ \\mathrm{rad}</span><p>Retain the unrounded <span class=\"fl-inline\">3.355\\times10^{-6}\\ \\mathrm{rad}</span> and multiply by <span class=\"fl-inline\">206\\,265</span> arcseconds per radian.</p><span class=\"fl-display\">\\theta _R=0.692\\ \\mathrm{arcsec}</span><p>Increasing the aperture reduces this ideal angle. In a ground-based telescope atmospheric turbulence can produce a larger blur than the diffraction estimate.</p>",
    "heading": "Worked Example 12 - Optical telescope resolution",
    "kind": "example"
   },
   {
    "body": "<p>If all points on a perfect dish focus in phase, why is the image not an infinitesimal point?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The aperture is finite. Its truncated wavefront has a finite angular spectrum and forms an Airy-like diffraction pattern rather than a delta function.</p>"
   },
   {
    "heading": "Self-check · Mistaking the diameter for the radius",
    "kind": "check",
    "body": "<p>A scan across the center of a circular dish's beam shows the first nulls separated by <span class=\"fl-inline\">1.17^\\circ</span>. At <span class=\"fl-inline\">0.210\\ \\mathrm m</span> wavelength what diameter does this imply for a uniformly illuminated aperture?</p>",
    "answer": "<p>The scan gives a full null-to-null width. The first minimum lies at <span class=\"fl-inline\">\\theta_1=1.17^\\circ/2=0.585^\\circ</span> from the central maximum. Use the circular aperture condition,</p><span class=\"fl-display\">D=\\frac{1.22\\lambda}{\\sin\\theta_1}=\\frac{1.22(0.210\\,\\mathrm m)}{\\sin0.585^\\circ}\\approx25.1\\,\\mathrm m.</span><p>This agrees with the original dish to the accuracy of the scan. Using the full angular width would give roughly half the diameter.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Colored films; crystals",
  "page": 17,
  "groups": [
   {
    "body": "<p>Two principal reflected rays from a thin transparent film acquire a propagation phase difference because one travels down and back through the film. At internal angle <i>θ<sub>t</sub></i>, the propagation optical-path difference is</p><span class=\"fl-display\">2nt\\cos \\theta _t</span><p>Reflection from a boundary leading to higher refractive index adds a phase reversal of <i>π</i> for the electric-field reflection coefficient in the elementary lossless normal-incidence picture; reflection toward lower index does not. Therefore one must count both propagation phase and boundary phase before labeling constructive or destructive reflection.</p><p>For a film surrounded by lower-index media, one of the two reflected rays receives a <i>π</i> reversal. At normal incidence, constructive reflected interference occurs when</p><span class=\"fl-display\">2nt=\\left(m+\\frac12\\right)\\lambda _0</span><p>while destructive reflected interference occurs when <i>2nt=mλ<sub>0</sub></i>. Different index orderings change these conditions.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-30T-18-17.webp\" alt=\"Layered reflections interfere according to optical path difference · film path difference · crystal planes\"></button><figcaption>Thin-film path and phase reversals select colors; periodic crystal planes select x-ray directions.</figcaption></figure>",
    "heading": "Thin-film phase accounting",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A soap film with <i>n=1.33</i> is surrounded by air. Find the smallest nonzero thickness that strongly reflects <i>550 nm</i> light at normal incidence.</p><p><b>Calculation.</b> There is one phase reversal, so for the first constructive case,</p><span class=\"fl-display\">2nt=\\frac12\\lambda _0,\\quad  t=\\frac{550\\ \\mathrm{nm}}{4(1.33)}=103\\ \\mathrm{nm}</span><p><b>Interpretation.</b> A thickness comparable with a fraction of a visible wavelength selects color.</p><p><b>Reasonableness check.</b> Higher index shortens the required physical distance relative to a vacuum path.</p>",
    "heading": "Worked Example 13 - A soap-film reflection color",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A film of index <span class=\"fl-inline\">1.40</span> is <span class=\"fl-inline\">250\\ \\mathrm{nm}</span> thick. The internal angle is <span class=\"fl-inline\">30.0^\\circ</span> from the normal. Find the propagation contribution to the optical path difference for two reflected rays.</p><p><b>Solution.</b> The internal round trip travels <span class=\"fl-inline\">2t/\\cos\\theta_t</span> geometrically, but the returning beam emerges a lateral distance <span class=\"fl-inline\">2t\\tan\\theta_t</span> from the initial reflection. Compare phases on a <b>common outgoing wavefront</b>. Subtract the lateral phase advance expressed as an optical length, using Snell's law.</p><span class=\"fl-display\">\\Delta\\mathcal L=\\frac{2nt}{\\cos\\theta_t}-2nt\\sin\\theta_t\\tan\\theta_t.</span><p>Combining the terms leaves a factor <span class=\"fl-inline\">(1-\\sin^2\\theta_t)/\\cos\\theta_t=\\cos\\theta_t</span>.</p><span class=\"fl-display\">\\Delta\\mathcal L=2nt\\cos \\theta _t=2(1.40)(250\\ \\mathrm{nm})\\cos 30.0^\\circ =606\\ \\mathrm{nm}</span><p>This is less than the normal-incidence result of <span class=\"fl-inline\">700\\ \\mathrm{nm}</span>. Any relative phase change on reflection must be added separately when predicting bright wavelengths.</p>",
    "heading": "Worked Example 14 - Oblique film phase",
    "kind": "example"
   },
   {
    "body": "<p>A crystal contains a periodic arrangement of scatterers in three dimensions. Visible wavelength is much larger than typical atomic spacing, so x-rays, electrons, or neutrons with comparable wavelengths are used. A convenient plane-family description is Bragg's law:</p><span class=\"fl-display\">2d\\sin \\theta =m\\lambda</span><p>where <i>d</i> is plane spacing and <i>θ</i> is the angle between incident beam and the planes. Full crystallography uses reciprocal lattices and structure factors. Peak positions reveal lattice periodicity; peak intensities depend on which atoms occupy which locations and on atomic scattering factors. Phase information is not measured directly in a standard intensity experiment, creating the crystallographic phase problem.</p>",
    "heading": "Crystals as three-dimensional gratings",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> X-rays of wavelength <i>0.154 nm</i> encounter planes spaced <i>0.200 nm</i>. Find the first-order Bragg angle.</p><p><b>Solution.</b> Measure the angle from the crystal planes. The incoming and outgoing legs each contribute an extra distance <span class=\"fl-inline\">d\\sin\\theta</span> at the next plane. First-order reinforcement therefore requires <span class=\"fl-inline\">2d\\sin\\theta=\\lambda</span>.</p><span class=\"fl-display\">\\theta =\\sin ^{-1}\\left(\\frac{0.154}{2(0.200)}\\right)=22.6^\\circ</span><p>The sine argument <span class=\"fl-inline\">0.385</span> is below one, so first order is allowed. In symmetric reflection the beam deflection is twice the Bragg angle. Doubling the unrounded angle gives <span class=\"fl-inline\">2\\theta=45.3^\\circ</span>.</p>",
    "heading": "Worked Example 15 - Bragg angle",
    "kind": "example"
   },
   {
    "body": "<p>Why do diffraction intensities, not only peak positions, matter in crystallography?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Positions encode periodic spacings and symmetry. Intensities arise from the complex structure factor and carry information about the types and relative locations of atoms within the repeating cell.</p>"
   },
   {
    "heading": "Self-check · How many Bragg orders?",
    "kind": "check",
    "body": "<p>At the same wavelength and plane spacing as Worked Example 15, is a second-order peak geometrically possible? What about third order? Give the second-order detector angle if it exists.</p>",
    "answer": "<p>Bragg's law gives <span class=\"fl-inline\">\\sin\\theta_m=m\\lambda/(2d)=0.385m</span>. At second order this is <span class=\"fl-inline\">0.770</span>, so the angle from the planes is about <span class=\"fl-inline\">50.35^\\circ</span>. The detector turns through twice that angle,</p><span class=\"fl-display\">2\\theta_2=2\\arcsin(0.770)\\approx100.7^\\circ.</span><p>Third order would require a sine of <span class=\"fl-inline\">1.155</span> and is geometrically impossible. Even at an allowed angle, cancellation within a unit cell can weaken a peak.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Diffraction by opaque screens",
  "page": 20,
  "groups": [
   {
    "body": "<p>The Huygens-Fresnel method replaces an illuminated opening by a distribution of secondary contributions whose phases match the unobstructed incident wave. There are no literal oscillators suspended in empty holes; this is an equivalent boundary representation derived more carefully from wave equations and boundary conditions. It works because fields on an aperture can reproduce the transmitted solution when the opaque screen's boundary conditions are included approximately.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-30T-20-12.webp\" alt=\"Edges redirect wave amplitude into the geometric shadow · geometric shadow · edge-diffracted field\"></button><figcaption>A finite-distance edge creates quadratic phase, a Cornu spiral, and fringes around the geometric shadow.</figcaption></figure><p>In the far field, phase across a small aperture is approximately linear in transverse coordinate. Near an edge at finite detector distance <i>s</i>, geometry gives</p><span class=\"fl-display\">r=\\sqrt{s^2+h^2}\\approx  s+\\frac{h^2}{2s}</span><p>so the path difference is quadratic:</p><span class=\"fl-display\">\\Delta r\\approx \\frac{h^2}{2s}</span><p>The associated phasors turn ever more rapidly as <i>|h|</i> grows. Their cumulative sum traces a Cornu spiral. Moving the observation point changes which segment of the spiral remains unblocked, producing overshoot and oscillations on the illuminated side and a smooth decay into the shadow.</p>",
    "heading": "Effective aperture sources",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A plane wave of wavelength <span class=\"fl-inline\">500\\ \\mathrm{nm}</span> illuminates a screen. A detector lies a distance <span class=\"fl-inline\">s=2.00\\ \\mathrm m</span> downstream. Find the transverse height <span class=\"fl-inline\">h</span> for which the extra propagation distance to the detector is one wavelength.</p><p><b>Solution.</b> An off-axis point is <span class=\"fl-inline\">\\sqrt{s^2+h^2}</span> from the detector. Subtract the axial path and rationalize to avoid subtracting two nearly equal distances.</p><span class=\"fl-display\">\\Delta r=\\frac{h^2}{\\sqrt{s^2+h^2}+s}\\approx\\frac{h^2}{2s}.</span><p>Set this equal to one full wavelength.</p><span class=\"fl-display\">\\frac{h^2}{2s}=\\lambda ,\\quad  h=\\sqrt{2s\\lambda }=\\sqrt{2(2.00)(500\\times10^{-9})}=1.41\\ \\mathrm{mm}</span><p>The small ratio <span class=\"fl-inline\">h/s\\approx7\\times10^{-4}</span> justifies the expansion. Successive half-period Fresnel zones use increments of <span class=\"fl-inline\">\\lambda/2</span>, so this height marks the end of the second such zone.</p>",
    "heading": "Worked Example 16 - Fresnel transverse scale",
    "kind": "example"
   },
   {
    "body": "<p>Far in the unobstructed illuminated region, the complex amplitude corresponds to the vector connecting both limiting ends of the Cornu spiral. Exactly at the geometrical edge, half of the symmetric aperture contribution is blocked. The amplitude is therefore half the unobstructed value:</p><span class=\"fl-display\">E_{\\mathrm{edge}}=\\frac12 E_{\\mathrm{free}}</span><p>Intensity is the squared magnitude, so</p><span class=\"fl-display\">I_{\\mathrm{edge}}=\\frac14I_{\\mathrm{free}}</span><p>This ideal scalar result assumes a sharp straight half-plane, coherent illumination, and appropriate observation geometry. Real edge roughness, finite source size, polarization, bandwidth, detector averaging, and three-dimensional vector fields wash out or modify fringes.</p>",
    "heading": "Intensity exactly at an ideal straight edge",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Coherent plane illumination provides an unobstructed irradiance of <span class=\"fl-inline\">80.0\\ \\mathrm{W/m^2}</span>. Estimate the irradiance exactly on the geometric shadow boundary of an ideal straight opaque edge.</p><p><b>Solution.</b> At this point the propagation phase is an even function of transverse distance from the edge. In the unobstructed Fresnel integral the two half-planes therefore contribute equal complex amplitudes. Covering one leaves <span class=\"fl-inline\">E_{\\rm edge}=E_{\\rm free}/2</span>. The ratio of irradiances is the squared amplitude ratio.</p><span class=\"fl-display\">I_{\\mathrm{edge}}=\\frac14(80.0)=20.0\\ \\mathrm{W\\,m^{-2}}</span><p>The result depends on the symmetry at the boundary. Away from it the two halves no longer contribute equally.</p>",
    "heading": "Worked Example 17 - Edge intensity is not one half",
    "kind": "example"
   },
   {
    "body": "<p>Why can the irradiance just outside a geometric shadow exceed the unobstructed level even for a steady source?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p>The open and covered regions contribute complex fields with different phases. If the covered region would have partially canceled the open region at this detector, blocking it increases the length of the remaining phasor. The resulting bright fringe is a local redistribution of energy.</p>"
   },
   {
    "heading": "Self-check · Moving the screen",
    "kind": "check",
    "body": "<p>For the same plane-wave illumination, the detector distance is increased from <span class=\"fl-inline\">2.00</span> to <span class=\"fl-inline\">8.00\\ \\mathrm m</span>. What happens to the transverse scale of the diffraction fringes and to the boundary irradiance as a fraction of the unobstructed value?</p>",
    "answer": "<p>Since the path excess varies as <span class=\"fl-inline\">h^2/(2s)</span>, the same phase occurs at <span class=\"fl-inline\">h\\propto\\sqrt{s}</span>. Quadrupling the distance doubles the transverse scale. The two half-planes still give equal contributions at the geometric boundary, so the fractional irradiance there remains <span class=\"fl-inline\">1/4</span>.</p>"
   },
   {
    "heading": "Worked Example 17A · A bright fringe beside a straight edge",
    "kind": "example",
    "body": "<p><b>Problem.</b> A coherent plane wave of wavelength <span class=\"fl-inline\">500\\,\\mathrm{nm}</span> would give <span class=\"fl-inline\">I_0=80.0\\,\\mathrm{W/m^2}</span> without a screen. A straight opaque edge is placed <span class=\"fl-inline\">s=2.00\\,\\mathrm m</span> before the detector. Find the irradiance at a point <span class=\"fl-inline\">0.849\\,\\mathrm{mm}</span> into the illuminated side, using the Fresnel values below.</p><p><b>Solution.</b> Let <span class=\"fl-inline\">x</span> be the signed distance from the geometric boundary, positive toward the illuminated side. Use the dimensionless coordinate <span class=\"fl-inline\">u=x\\sqrt{2/(\\lambda s)}</span>. The chosen displacement gives <span class=\"fl-inline\">u\\simeq1.20</span>.</p><p>The path excess <span class=\"fl-inline\">h^2/(2s)</span> for a transverse separation <span class=\"fl-inline\">h</span> gives the quadratic phase <span class=\"fl-inline\">\\pi h^2/(\\lambda s)</span>. In the scaled coordinate, define the accumulated complex amplitude by</p><span class=\"fl-display\">F(u)=\\int_0^u e^{i\\pi v^2/2}\\,dv=C(u)+iS(u).</span><p>The full Cornu spiral runs from <span class=\"fl-inline\">-F_\\infty</span> to <span class=\"fl-inline\">F_\\infty</span>, with <span class=\"fl-inline\">F_\\infty=(1+i)/2</span>. At this detector the open half-plane contributes the chord from <span class=\"fl-inline\">-F_\\infty</span> to <span class=\"fl-inline\">F(u)</span>. Divide by the full chord before squaring.</p><span class=\"fl-display\">\\frac{I(u)}{I_0}=\\left|\\frac{F_\\infty+F(u)}{2F_\\infty}\\right|^2</span><span class=\"fl-display\">=\\frac{[1/2+C(u)]^2+[1/2+S(u)]^2}{2}.</span><p>Using <span class=\"fl-inline\">C(1.20)\\simeq0.7154</span> and <span class=\"fl-inline\">S(1.20)\\simeq0.6234</span> gives</p><span class=\"fl-display\">\\frac I{I_0}\\simeq\\frac{1.2154^2+1.1234^2}{2}\\simeq1.370.</span><p>The local irradiance is about <span class=\"fl-inline\">1.10\\times10^2\\,\\mathrm{W/m^2}</span>, roughly <span class=\"fl-inline\">37\\%</span> above the unobstructed level. At <span class=\"fl-inline\">u=0</span> the formula gives <span class=\"fl-inline\">1/4</span>, and far on the illuminated side it approaches one. The screen has removed an opposing field contribution at this particular bright fringe.</p>"
   },
   {
    "heading": "Self-check · Across the geometric shadow boundary",
    "kind": "check",
    "body": "<p>Use the same screen, illumination and <span class=\"fl-inline\">I_0=80.0\\,\\mathrm{W/m^2}</span>. At the point <span class=\"fl-inline\">0.849\\,\\mathrm{mm}</span> inside the shadow, <span class=\"fl-inline\">u\\simeq-1.20</span>. Given <span class=\"fl-inline\">F(1.20)\\simeq0.7154+0.6234i</span> and <span class=\"fl-inline\">F_\\infty=(1+i)/2</span>, what irradiance remains? Why does changing sides fail to give a mirror image of the bright fringe?</p>",
    "answer": "<p>The integrand <span class=\"fl-inline\">e^{i\\pi v^2/2}</span> is even, so reversing the integration limit gives <span class=\"fl-inline\">F(-u)=-F(u)</span>. The constant half-plane term stays fixed.</p><span class=\"fl-display\">\\frac{I(-1.20)}{I_0}\\simeq\\frac{(0.5-0.7154)^2+(0.5-0.6234)^2}{2}</span><span class=\"fl-display\">\\simeq0.0308.</span><p>About <span class=\"fl-inline\">2.47\\,\\mathrm{W/m^2}</span> reaches this point. The chord now nearly cancels the fixed contribution from the first half-plane. The total amplitude changes from <span class=\"fl-inline\">F_\\infty+F(u)</span> to <span class=\"fl-inline\">F_\\infty-F(u)</span> before normalization, so the two intensities need not match.</p>"
   }
  ]
 },
 {
  "id": "7",
  "title": "The field of a plane of oscillating charges",
  "page": 22,
  "groups": [
   {
    "body": "<p>Consider a plane at <span class=\"fl-inline\">z=0</span> with <span class=\"fl-inline\">\\eta</span> charges per unit area. Each charge <span class=\"fl-inline\">q</span> has the same small displacement along <span class=\"fl-inline\">x</span>,</p><span class=\"fl-display\">x(t)=x_0e^{i\\omega  t}</span><p>so <span class=\"fl-inline\">\\ddot x=-\\omega^2x</span>. At <span class=\"fl-inline\">P=(0,0,z)</span> with <span class=\"fl-inline\">z&gt;0</span>, a charge at radius <span class=\"fl-inline\">\\rho</span> contributes at the retarded time <span class=\"fl-inline\">t-r/c</span>, where</p><span class=\"fl-display\">r=\\sqrt{z^2+\\rho^2}</span><p>First use a scalar approximation to see how the phases combine. In the radiation zone, for a direction close to the normal, the transverse projection factor is close to one. The outgoing field from a single charge then has the dependence</p><span class=\"fl-display\">dE\\propto\\frac{q\\omega ^2x_0}{4\\pi\\epsilon _0c^2}\\frac{e^{i\\omega (t-r/c)}}r</span><p>The near-normal approximation cannot hold uniformly over an infinite plane. A ring at large <span class=\"fl-inline\">\\rho</span> includes directions far from the normal. We will check the ideal plane result independently using the field boundary condition.</p><p>A ring of radius <span class=\"fl-inline\">\\rho</span> and width <span class=\"fl-inline\">d\\rho</span> contains <span class=\"fl-inline\">2\\pi\\eta\\rho\\,d\\rho</span> charges. With the scalar approximation, the formal sum for the <span class=\"fl-inline\">x</span> component is</p><span class=\"fl-display\">E(P)=\\frac{\\eta q\\omega ^2x_0e^{i\\omega  t}}{2\\epsilon _0c^2}\\int_0^\\infty\\frac{e^{-i\\omega  r/c}}r\\rho\\,d\\rho</span><p>Differentiate <span class=\"fl-inline\">r^2=z^2+\\rho^2</span> at fixed <span class=\"fl-inline\">z</span>. The factor <span class=\"fl-inline\">\\rho\\,d\\rho=r\\,dr</span> cancels the <span class=\"fl-inline\">1/r</span> in the field. The remaining integral starts at <span class=\"fl-inline\">r=z</span>.</p><span class=\"fl-display\">\\int_z^\\infty e^{-i\\omega  r/c}\\,dr</span>",
    "heading": "Set up the radiation sum",
    "major": true
   },
   {
    "body": "<p>For <span class=\"fl-inline\">k=\\omega/c&gt;0</span>, stopping the radial integral at a finite path length <span class=\"fl-inline\">R</span> gives</p><span class=\"fl-display\">\\int_z^R e^{-ikr}\\,dr=\\frac{e^{-ikz}-e^{-ikR}}{ik}.</span><p>The endpoint term keeps rotating with fixed magnitude as <span class=\"fl-inline\">R</span> increases. A sharp edge therefore gives no ordinary limit. Instead multiply by <span class=\"fl-inline\">e^{-\\varepsilon r}</span>, integrate for <span class=\"fl-inline\">\\varepsilon&gt;0</span>, and only then remove the taper.</p><span class=\"fl-display\">\\lim_{\\varepsilon\\to0^+}\\int_z^\\infty e^{-(\\varepsilon+i\\omega /c)r}\\,dr=\\frac c{i\\omega }e^{-i\\omega  z/c}</span><p>Putting the constants back gives</p><span class=\"fl-display\">E(P)=-\\frac{\\eta q}{2\\epsilon _0c}i\\omega  x_0e^{i\\omega (t-z/c)}</span><p>Since <span class=\"fl-inline\">i\\omega x_0e^{i\\omega t}</span> is the velocity phasor with its time dependence included, the result is</p><span class=\"fl-display\">E(P)=-\\frac{\\eta q}{2\\epsilon _0c}v_x(t-z/c)</span><p><b>Boundary check.</b> The ideal uniform sheet carries <span class=\"fl-inline\">K_x=\\eta qv_x</span>. In vacuum, with no incident wave, symmetry gives two outgoing plane waves with a common tangential electric field <span class=\"fl-inline\">E_x</span> at the sheet. Their magnetic fields are <span class=\"fl-inline\">H_y^+=E_x/Z_0</span> above and <span class=\"fl-inline\">H_y^-=-E_x/Z_0</span> below, with <span class=\"fl-inline\">Z_0=1/(\\epsilon_0c)</span>. The surface current sets their jump.</p><span class=\"fl-display\">K_x=H_y^--H_y^+=-\\frac{2E_x}{Z_0}.</span><p>Propagation to <span class=\"fl-inline\">z&gt;0</span> delays that field by <span class=\"fl-inline\">z/c</span>. This derivation fixes the sign and factor of two without extending the near-normal radiation formula to grazing angles.</p>",
    "heading": "Why the upper limit needs physics",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Let surface charge amplitude be <i>η q=1.00×10<sup>−6</sup> C m<sup>−2</sup></i>, frequency <i>f=1.00 GHz</i>, and displacement amplitude <i>x<sub>0</sub>=1.00 nm</i>. Estimate field amplitude using <i>ε<sub>0</sub>=8.854×10<sup>−12</sup> F m<sup>−1</sup></i>.</p><p><b>Calculation.</b> The velocity amplitude is</p><span class=\"fl-display\">v_0=\\omega  x_0=2\\pi(1.00\\times10^9)(1.00\\times10^{-9})=6.283\\ \\mathrm{m\\,s^{-1}}</span><p>Then</p><span class=\"fl-display\">E_0=\\frac{(1.00\\times10^{-6})(6.283)}{2(8.854\\times10^{-12})(3.00\\times10^8)}=1.18\\times10^{-3}\\ \\mathrm{V\\,m^{-1}}</span><p><b>Interpretation.</b> The coherent sheet field scales with surface current, not with <i>1/z</i> like a point source, in the ideal plane-wave regime.</p><p><b>Reasonableness check.</b> The units <i>K/(ε<sub>0</sub>c)</i> reduce to electric field.</p>",
    "heading": "Worked Example 18 - Field amplitude of a charge sheet",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For <span class=\"fl-inline\">z&gt;0</span>, <span class=\"fl-inline\">k&gt;0</span> and <span class=\"fl-inline\">\\varepsilon&gt;0</span>, evaluate <span class=\"fl-inline\">J_\\varepsilon=\\int_z^\\infty e^{-(\\varepsilon+ik)r}\\,dr</span>. Then take <span class=\"fl-inline\">\\varepsilon\\to0^+</span>.</p><p><b>Solution.</b> Hold the damping fixed while moving the upper endpoint to infinity. The magnitude of the upper-end exponential is <span class=\"fl-inline\">e^{-\\varepsilon r}</span>, so that endpoint tends to zero. The lower endpoint gives</p><span class=\"fl-display\">J_\\varepsilon=\\left[-\\frac{e^{-(\\varepsilon+ik)r}}{\\varepsilon+ik}\\right]_z^\\infty=\\frac{e^{-(\\varepsilon+ik)z}}{\\varepsilon+ik}</span><p>The resulting expression is continuous in <span class=\"fl-inline\">\\varepsilon</span> at zero for nonzero <span class=\"fl-inline\">k</span>. Removing the taper now gives</p><span class=\"fl-display\">\\lim_{\\varepsilon\\to0^+}J_\\varepsilon=\\frac{e^{-ikz}}{ik}</span><p>With <span class=\"fl-inline\">k=\\omega/c</span> the result is <span class=\"fl-inline\">ce^{-i\\omega z/c}/(i\\omega)</span>, with units of length. Removing the taper <b>before</b> taking the infinite-distance limit leaves an oscillating endpoint and gives no ordinary improper integral.</p>",
    "heading": "Worked Example 19 - Regularizing the radial integral",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A four-element array has an in-phase array-factor maximum at <i>30°</i>, but each dipole's field element factor there is <i>0.60</i> of its broadside value. Compare peak intensity with the hypothetical isotropic-element array.</p><p><b>Calculation.</b> The array amplitude is multiplied by <i>0.60</i>, so</p><span class=\"fl-display\">\\frac I{I_{\\mathrm{isotropic}}}=(0.60)^2=0.36</span><p><b>Interpretation.</b> Phase alignment locates an array maximum, while the individual radiator pattern weights its strength.</p><p><b>Reasonableness check.</b> An element-factor magnitude below one must reduce, not increase, this directional intensity.</p>",
    "heading": "Worked Example 20 - Array factor versus element factor",
    "kind": "example"
   },
   {
    "body": "<p>Why does an ideal infinite coherent sheet not produce a field falling as <i>1/z</i>?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The number of contributing charges grows with ring radius while phase cancellation organizes the radiation into a plane wave. Point-source geometric spreading does not apply to an infinite translationally symmetric sheet.</p>"
   },
   {
    "body": "<p>Is setting <i>e<sup>−i∞</sup>=0</i> an ordinary algebraic identity?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. The oscillatory limit does not exist conventionally. Zero is selected by a physical taper, finite aperture, projection factor, or an explicit convergence prescription.</p>"
   },
   {
    "heading": "Self-check - Two ways to enlarge a sharp aperture",
    "kind": "check",
    "body": "<p>For the scalar radial integral, let the upper path limit be <span class=\"fl-inline\">R=z+N\\lambda</span> or <span class=\"fl-inline\">R=z+(N+\\tfrac12)\\lambda</span>, where <span class=\"fl-inline\">N</span> is a positive integer. What do the two sequences give as <span class=\"fl-inline\">N</span> grows?</p>",
    "answer": "<p>Evaluate the finite integral first,</p><span class=\"fl-display\">\\int_z^R e^{-ikr}\\,dr=\\frac{e^{-ikz}-e^{-ikR}}{ik}.</span><p>Since <span class=\"fl-inline\">k\\lambda=2\\pi</span>, the endpoint phasor is <span class=\"fl-inline\">e^{-ikz}</span> after an integer number of wavelengths and <span class=\"fl-inline\">-e^{-ikz}</span> after an extra half wavelength. The two sequences therefore give <span class=\"fl-inline\">0</span> and <span class=\"fl-inline\">2e^{-ikz}/(ik)</span> for every <span class=\"fl-inline\">N</span>.</p><p>Distinct subsequences exclude an ordinary infinite-limit integral. The value <span class=\"fl-inline\">e^{-ikz}/(ik)</span> requires the specified taper before removing the cutoff.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 25,
  "groups": [
   {
    "heading": "Deeper studies and derivations",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>The compact ratio of sines contains several apparent singularities. At <i>φ=2π m</i>, numerator and denominator both vanish. One must take a limit rather than declare a zero. Write <i>φ=2π m+ε</i>; because integer cycles do not change a phasor, the ratio behaves as</p><span class=\"fl-display\">\\frac{\\sin (N\\varepsilon/2)}{\\sin (\\varepsilon/2)}\\longrightarrow N</span><p>These points are principal maxima. By contrast, if <i>Nφ/2=pπ</i> while <i>φ/2</i> is not an integer multiple of <i>π</i>, the numerator alone vanishes and the intensity is zero. Between two adjacent principal orders are <i>N-1</i> true zeros and <i>N-2</i> subsidiary maxima for an ideal equal array.</p><p>The cases <i>N=1</i> and <i>N=2</i> provide valuable checks. For one source the ratio is one. For two,</p><span class=\"fl-display\">\\frac{\\sin \\phi }{\\sin (\\phi /2)}=2\\cos (\\phi /2)</span><p>so</p><span class=\"fl-display\">I=4I_0\\cos ^2(\\phi /2)</span><p>the familiar two-source result. A correct general formula should reduce smoothly to both.</p><p>The principal peak narrows like <i>1/N</i> in phase while growing like <i>N<sup>2</sup></i> in height. Its height-times-width therefore scales roughly like <i>N</i>, consistent with power from <i>N</i> independently supplied ideal contributors. Sidelobes carry additional area.</p><p>Precise integrated-power bookkeeping must include element radiation, mutual coupling, and the work done by the drives, but the qualitative redistribution is already visible.</p><p>Uniform amplitude is not compulsory. Let source <i>s</i> have weight <i>w<sub>s</sub></i>. Then</p><span class=\"fl-display\">E(\\theta )=\\sum_{s=0}^{N-1}w_se^{is\\phi (\\theta )}</span><p>Reducing weights smoothly toward array edges, called apodization or tapering, suppresses sidelobes because it removes the abrupt aperture discontinuity. The cost is a broader principal lobe and reduced peak gain. This tradeoff recurs in spectroscopy, imaging, antenna engineering, and digital signal processing: narrow response, low sidelobes, and high throughput cannot all be optimized independently.</p>",
    "heading": "A. Reading the finite-array formula",
    "major": true
   },
   {
    "body": "<p>When facing an unfamiliar phase, sketch only a few phasors. If successive arrows nearly align, expect a large response. If they uniformly fill a circle, expect cancellation. If they turn through several cycles, expect a small remainder sensitive to the endpoint. This qualitative test catches calculator mistakes and clarifies why a principal maximum can recur after a full-cycle increment.</p>",
    "heading": "A phase-circle diagnostic"
   },
   {
    "body": "<p>A periodic array samples a continuous wavefront at intervals <i>d</i>. Phase increments differing by <i>2π m</i> are indistinguishable to that sampling, just as temporal sampling confuses frequencies separated by a sampling rate. Grating orders are spatial aliases. Keeping <i>d&lt;λ</i> at normal incidence suppresses nonzero propagating aliases; antenna arrays often use <i>d≤λ/2</i> so electronic steering over a range of directions does not create unwanted visible grating lobes.</p><p>Different wavelengths satisfy the same integer order at different angles. Different order-wavelength pairs can also overlap: wavelength <i>600 nm</i> in first order appears at the same angle as <i>300 nm</i> in second order. Real spectrometers may require order-sorting filters or cross-dispersion to distinguish them.</p><p>Differentiate the normal-incidence grating equation with fixed <i>m</i> and <i>d</i>:</p><span class=\"fl-display\">d\\cos \\theta \\,d\\theta =m\\,d\\lambda</span><p>The angular dispersion is therefore</p><span class=\"fl-display\">\\frac{d\\theta }{d\\lambda }=\\frac m{d\\cos \\theta }</span><p>Higher order and smaller groove spacing increase angular separation per unit wavelength. Dispersion grows as <i>cosθ</i> decreases, although efficiency, aberration, and available orders constrain usable geometry.</p><p>Blazing can be understood by multiplying two patterns. The periodic positions establish narrow allowed orders. The tilted groove facet behaves somewhat like a small mirror or aperture with its own broad maximum. Orienting that broad maximum to coincide with a chosen grating order directs more power there. A blaze wavelength quoted by a manufacturer is therefore condition- and order-specific rather than an alteration of the periodic spacing law.</p><p>The phrase \"new scattered light\" is also important. Incident fields drive charges in matter. Their radiation joins the incident field. Forward interference can reduce the phase velocity and contribute to refraction; backward coherent radiation produces reflection. At a macroscopic level, Maxwell boundary conditions summarize the same collective response. Treating a groove as an isolated point source is a model for its contribution, not a claim that the incoming field disappears and a wholly unrelated wave replaces it.</p>",
    "heading": "B. Gratings as spatial sampling devices",
    "major": true
   },
   {
    "body": "<p>At the center of order <i>m</i> for wavelength <i>λ</i>, adjacent grooves differ in path by <i>mλ</i>. Across <i>N</i> intervals, total path difference is approximately <i>mNλ</i>. The first zero of that wavelength occurs when the phase across the aperture changes by one additional cycle. At the same observation angle, let nearby wavelength be <i>λ+Δλ</i> and place its principal maximum there. The two total path statements are approximately</p><span class=\"fl-display\">\\Delta_{\\mathrm{ap}}=mN(\\lambda +\\Delta\\lambda )</span><p>and</p><span class=\"fl-display\">\\Delta_{\\mathrm{ap}}=mN\\lambda +\\lambda</span><p>Equating them yields</p><span class=\"fl-display\">mN\\Delta\\lambda =\\lambda ,\\quad \\frac{\\lambda }{\\Delta\\lambda }=mN</span><p>The derivation silently assumes all <i>N</i> lines are coherently illuminated with comparable weight, the entrance slit and detector do not dominate width, aberrations are small, and the chosen order is separated from overlaps. If the illumination falls toward the edges, an effective line count smaller than the geometrical count may better describe width.</p><p>The time-delay version is broader. A monochromatic field of frequency <i>ν</i> accumulates phase <i>2πν T</i> over delay <i>T</i>. Changing frequency by <i>Δν</i> changes that phase lever arm by <i>2πΔν T</i>. A change of order one cycle becomes distinguishable when <i>Δν T~1</i>. Fourier analysis makes the relation precise for a specified window function: a finite observation or delay window has a transform with width proportional to its reciprocal.</p><p>Rayleigh's criterion describes two equal incoherent point-source patterns under a particular visual convention. A detector with known point-spread function and low noise can fit two sources at closer spacing, though uncertainty rises rapidly.</p><p>Conversely, broad source linewidth, vibrations, finite pixel size, and stray light may prevent nominal Rayleigh performance. Always state a criterion and noise model when quoting \"resolution.\"</p>",
    "heading": "C. A full resolving-power derivation",
    "major": true
   },
   {
    "body": "<p>The field in the focal plane of an ideal lens or reflector is essentially the Fourier transform of the complex aperture illumination. A one-dimensional uniform aperture transforms into a sinc amplitude. A circular uniform aperture transforms into a Bessel-function expression,</p><span class=\"fl-display\">E(\\theta )\\propto\\frac{2J_1(u)}u,\\quad  u=\\frac{\\pi D}{\\lambda }\\sin \\theta</span><p>The first positive zero of <i>J<sub>1</sub></i> is near <i>u=3.832</i>, producing <i>sinθ<sub>1</sub>≈1.22λ/D</i>. This explains why aperture shape changes the numerical factor and sidelobe pattern while retaining inverse-diameter scaling.</p><p>A parabolic reflector is one way to make aperture phase uniform. If the feed is misplaced, different parts of the dish arrive with residual phase errors and the focus broadens or shifts. Surface deviations also matter. A rough engineering rule requires root-mean-square surface error to be a small fraction of wavelength. A dish adequate for <i>21 cm</i> radio may be useless at submillimetre wavelengths even though its diameter is unchanged.</p><p>Receive-transmit reciprocity applies to linear time-invariant reciprocal materials and networks. It does not promise identical total power when transmitter and receiver electronics have different gains or losses; it equates appropriately normalized directional coupling. Magnetically biased nonreciprocal elements and time modulation require modified reasoning.</p><p>A single dish's diameter is not the only way to obtain a large effective baseline. Interferometric arrays correlate signals from separated antennas. The finest angular scale then depends on maximum baseline rather than one element diameter, while incomplete baseline sampling complicates image reconstruction. This modern extension preserves the chapter's central idea: spatially separated coherent samples provide phase leverage for angular discrimination.</p>",
    "heading": "D. Apertures, dishes, and information",
    "major": true
   },
   {
    "body": "<p>Thin-film problems should be solved with a phase ledger. First compute propagation phase</p><span class=\"fl-display\">\\Delta\\phi _{\\mathrm{prop}}=\\frac{2\\pi}{\\lambda _0}(2nt\\cos \\theta _t)</span><p>Then add <i>0</i> or <i>π</i> for the relative boundary reflection phase in the elementary real-index case. Finally, compare the total with <i>2π m</i> for constructive field addition or <i>(2m+1)π</i> for destructive addition. This avoids memorizing separate formulas for every index ordering.</p><p>Real multilayer coatings require more. Every interface produces transmitted and reflected fields; waves make repeated round trips; reflection coefficients are complex and polarization dependent; absorption gives a complex index. Transfer-matrix methods sum the infinite families efficiently. Anti-reflection coatings and high-reflectivity dielectric mirrors are engineered applications of the same phase addition.</p><p>The colors of a wedge or soap bubble vary spatially because thickness changes. White light contains many wavelengths, and only a subset is enhanced at each point and angle. If the source coherence length is shorter than the round-trip optical delay, sharp interference fades. A film can therefore be geometrically thin yet too optically thick for a broad low-coherence source to show vivid fringes.</p><p>For crystals, Bragg's law treats reflection from parallel plane families, while the reciprocal-lattice condition is more general. Let incident and outgoing wavevectors be <b><i>k</i></b><i><sub>i</sub></i> and <b><i>k</i></b><i><sub>f</sub></i>, with equal magnitudes for elastic scattering. A peak occurs when</p><span class=\"fl-display\">\\mathbf k_f-\\mathbf k_i=\\mathbf G</span><p>where <b><i>G</i></b> is a reciprocal-lattice vector. The structure factor</p><span class=\"fl-display\">F(\\mathbf G)=\\sum_j f_je^{i\\mathbf G\\cdot \\mathbf r_j}</span><p>adds atomic scattering amplitudes inside one unit cell. Measured intensity is proportional to <i>|F|<sup>2</sup></i>, so phase is lost. Modern structure solution combines symmetry, chemical constraints, anomalous scattering, direct methods, or iterative reconstruction to address that phase problem.</p>",
    "heading": "E. Film and crystal phase beyond the first formula",
    "major": true
   },
   {
    "body": "<p>For finite distance, divide an aperture into zones whose successive boundaries add half a wavelength of path. Contributions from adjacent half-period zones tend to oppose. Blocking or exposing zones can therefore increase or decrease intensity in counterintuitive ways. A Fresnel zone plate deliberately alternates transparent and opaque zones so contributions reaching a chosen focus reinforce.</p><p>A useful dimensionless measure is the Fresnel number</p><span class=\"fl-display\">N_F=\\frac{a^2}{\\lambda  s}</span><p>where <i>a</i> is aperture scale and <i>s</i> a propagation distance. Values much smaller than one favor far-field behavior; values of order one or larger require near-field phase curvature, though source distance and exact geometry also enter.</p><p>Babinet's principle states, in an ideal scalar setting, that complementary screens have fields that sum to the unobstructed field away from the direct forward singularity. Thus an opaque disk and a matching circular hole have closely related diffraction patterns. The bright spot at the center of a circular obstacle's shadow is not a violation of straight-line rays but a coherent edge effect. Vector polarization and finite thickness create qualifications.</p><p>The Cornu spiral turns Fresnel integrals into geometry. Each position along the aperture maps to a point on the spiral; the chord between the lower and upper integration limits is the complex amplitude. Moving an edge slides one endpoint, so chord length oscillates. The spiral is not drawn in real space. It is a cumulative amplitude map, and squared chord length gives relative intensity.</p><p>At a single ideal half-plane boundary, symmetry makes the edge amplitude half the unobstructed amplitude. This statement does not mean every physical half of a real aperture independently supplies exactly half under arbitrary illumination. It depends on uniform coherent illumination and the scalar half-plane construction.</p>",
    "heading": "F. Fresnel zones, edges, and complements",
    "major": true
   },
   {
    "body": "<p>The sheet's surface current is</p><span class=\"fl-display\">K_x(t)=\\eta qv_x(t)</span><p>A spatially uniform time-harmonic surface current cannot select a transverse wavevector, so it radiates plane waves normal to the sheet. Symmetry gives equal-magnitude outgoing waves on both sides. The magnetic field reverses tangential direction across the sheet, and Maxwell's boundary condition gives</p><span class=\"fl-display\">\\hat{\\mathbf n}\\times(\\mathbf H_2-\\mathbf H_1)=\\mathbf K</span><p>For plane waves, <i>|E|=Z<sub>0</sub>|H|</i> with <i>Z<sub>0</sub>=1/(ε<sub>0</sub>c)</i>. Two symmetric magnetic contributions produce the factor two, leading to</p><span class=\"fl-display\">E=-\\frac{K_x}{2\\epsilon _0c}</span><p>with sign determined by orientation conventions. This derivation confirms the integrated result and clarifies why the field does not fall with <i>z</i>: the source and emitted plane wave are translationally invariant.</p><p>The retarded dependence <i>t-z/c</i> respects causality. Although rings farther away have longer path, their phases cancel so that the surviving sum behaves as if delayed by the minimum axial travel time. That is an interference statement, not superluminal signaling. Turning the current on produces transients whose fronts still propagate at <i>c</i>.</p><p>The original far-field single-charge formula is not uniformly valid over an actually infinite plane: arbitrarily remote charges violate the assumed small observation angle. A taper or boundary-condition method controls this issue. Modern analysis should not replace the physical regularization by the unsupported equality <i>e<sup>−i∞</sup>=0</i>. It should state the limiting procedure and the source model.</p>",
    "heading": "G. The oscillating sheet as a Maxwell boundary problem",
    "major": true
   },
   {
    "heading": "Experiments and deeper investigations",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Before reaching for a named formula, ask whether the contributors are discrete or continuous. A grating with resolved rulings begins as a sum; a uniformly illuminated slit begins as an integral; a large finite sum can approach the integral. Next ask whether successive phase is constant. A far-field linear array has constant phase step and admits the sine-ratio shortcut. An edge at finite distance has quadratic phase and requires Fresnel integrals or a numerical sum. Applying the finite-array formula to a quadratic-phase problem is a category error even though both use phasors.</p><p>Separate three angular scales. The <b>element pattern</b> describes one contributor. The <b>array envelope</b> associated with total illuminated size gives width of a principal beam. The <b>order spacing</b> associated with periodic separation gives locations of repeated beams. In a grating, changing groove width affects the element envelope, changing total illuminated width affects line width, and changing period affects order angles. This three-scale distinction makes many otherwise confusing experimental changes predictable.</p><p>Use normalized variables to compare devices. For a uniform line, the central response depends on <i>u=π Lsinθ/λ</i>. Data at different wavelengths and apertures collapse when plotted against <i>u</i> if the ideal model applies. Failure to collapse can reveal nonuniform illumination, aberration, polarization dependence, or an incorrectly measured aperture.</p><p>Treat \"resolution\" as a complete statement with four pieces: the objects being separated, the instrument response, the criterion, and the noise. Saying only \"the resolution is <i>1.22λ/D</i>\" omits that this is an angular Rayleigh criterion for two ideal point sources through a circular aperture. Spectral grating resolution uses <i>mN</i>, and imaging precision from a fitted high-signal centroid can be much finer than the spot width without resolving two arbitrary unknown sources.</p><p>For film problems, draw each interfering route and mark every reflection. A path that reflects from lower to higher index acquires the elementary <i>π</i> phase reversal; a path that reflects from higher to lower does not. Count propagation phase in the film wavelength or, equivalently, with vacuum wavelength and optical path. If two phase reversals occur, their relative boundary contribution cancels. If one occurs, constructive and destructive thickness conditions swap.</p><p>For crystallography, keep the angle definition visible. In Bragg's law, <i>θ</i> is measured between the beam and lattice planes, not between the beam and plane normal. A diffractometer often reports the scattering angle <i>2θ</i>. Confusing these produces a factor-of-two angular error even when the sine ratio is otherwise correct.</p><p>For opaque-edge calculations, determine whether the detector is in the far field. If aperture scale is <i>a</i>, compute <i>N<sub>F</sub>=a<sup>2</sup>/(λ s)</i>. A small value supports a Fraunhofer transform; a value near or above one warns that quadratic phase matters. Then check paraxial validity: transverse coordinate should be small compared with propagation distance so <i>√(s<sup>2</sup>+h<sup>2</sup>)≈ s+h<sup>2</sup>/(2s)</i> is controlled.</p><p>For the charge sheet, audit dimensions before trusting the integral. Surface current <i>K</i> has units <i>A m<sup>−1</sup></i>. Because <i>1/(ε<sub>0</sub>c)</i> is the vacuum impedance, <i>K/(ε<sub>0</sub>c)</i> has units <i>V m<sup>−1</sup></i>. The final field's lack of <i>1/z</i> follows from infinite-sheet symmetry; applying it to a small finite sheet far away would be wrong, because that sheet eventually behaves like a localized radiator.</p><p>Finally, distinguish a zero caused by symmetry from a small value caused by imperfect cancellation. Ideal formulas assume identical amplitude, exact positions, monochromatic coherence, and perfect detector averaging. Manufacturing error or finite bandwidth fills zeros. A measured nonzero minimum is therefore an invitation to estimate imperfections, not immediate evidence that wave superposition failed.</p><p>A strong written solution closes the loop between mathematics and observation. After computing an order angle, say which side and color trend it predicts. After calculating a resolving power, state whether the requested separation is above or below it. After finding a sheet field, identify the retarded time and propagation direction. Report units and reasonable significant figures, but retain extra digits until the last step. These short interpretations reveal sign mistakes that can survive flawless algebra and make the calculation scientifically testable.</p><p>When a result depends on an approximation, name the neglected next term. For small-angle work, compare <i>sinθ</i> with <i>θ</i>; for the Fresnel path expansion, compare <i>h<sup>4</sup>/s<sup>3</sup></i> with <i>h<sup>2</sup>/s</i>; for a large array, compare <i>(N-1)d</i> with <i>Nd</i>. Quantifying the discarded scale turns \"approximately\" from a vague disclaimer into an auditable physical claim.</p>",
    "heading": "A diagnostic problem-solving laboratory",
    "major": true
   },
   {
    "body": "<p>Illuminate a grating of known line density with a low-power laser. Measure screen positions of several orders and compute <i>sinθ<sub>m</sub></i>. A graph of <i>sinθ<sub>m</sub></i> against order <i>m</i> should be linear with slope <i>λ/d</i>. Include grating-to-screen distance, zero-order location, beam-centroid, and alignment uncertainties. Never look into the beam or its specular reflections.</p>",
    "heading": "Investigation A - Measure a grating pattern",
    "major": true
   },
   {
    "body": "<p>Mask portions of a grating so different numbers of lines are illuminated. Observe two nearby spectral lines with a calibrated spectrometer. Record line-spread width versus illuminated line count. The ideal prediction is inverse width proportional to <i>1/N</i>, while entrance-slit width and detector sampling create a floor.</p>",
    "heading": "Investigation B - Resolution versus illuminated width",
    "major": true
   },
   {
    "body": "<p>Use a microwave transmitter, receiver, and adjustable slit or reflecting dish. Map received power versus angle for several aperture widths. Normalize each pattern and compare first-null angle with <i>λ/L</i>. This makes diffraction visible on centimetre scales and tests transmit-receive reciprocity.</p>",
    "heading": "Investigation C - Microwave diffraction",
    "major": true
   },
   {
    "body": "<p>Illuminate a straight razor edge with an expanded coherent beam and record intensity using a camera at several distances. Plot transverse coordinates scaled by <i>x/√(λ s)</i>. Fresnel theory predicts approximate collapse of the normalized profiles. Shield the blade and follow laser safety practice.</p>",
    "heading": "Investigation D - Edge Fresnel fringes",
    "major": true
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 32,
  "groups": [
   {
    "body": "<ul><li>1 <b>\"Interference and diffraction are different physical forces.\"</b> Both arise from coherent amplitude addition; the names mainly describe customary source arrangements.</li><li>2 <b>\"Intensities always add.\"</b> Coherent alternatives require field addition before squaring.</li><li>3 <b>\"An</b> <i>N<sup>2</sup></i> <b>peak creates energy.\"</b> The peak narrows and other directions are suppressed; power is redistributed.</li><li>4 <b>\"Every zero of the numerator is a minimum.\"</b> If numerator and denominator vanish together at <i>φ=2π m</i>, the limit is a principal maximum.</li><li>5 <b>\"Array length is always exactly</b> <i>Nd</i><b>.\"</b> <i>N</i> elements have end-to-end span <i>(N-1)d</i>; <i>Nd</i> is a common large-<i>N</i> aperture approximation.</li><li>6 <b>\"The grating equation predicts order brightness.\"</b> It predicts direction. Groove shape and element factor govern efficiency.</li><li>7 <b>\"All grating orders exist.\"</b> A propagating order requires <i>|mλ/d|≤1</i> for normal incidence.</li><li>8 <b>\"The sign in an oblique grating equation can be memorized without a diagram.\"</b> Sign depends on angle convention; derive the adjacent-groove path difference.</li><li>9 <b>\"Rayleigh resolution is an absolute information limit.\"</b> It is a practical conventional criterion; inference can depend on signal-to-noise and model knowledge.</li><li>10 <b>\"A perfect parabolic dish makes a point image.\"</b> Finite aperture produces diffraction.</li><li>11 <b>\"The factor</b> <i>1.22</i> <b>is universal for any aperture.\"</b> It belongs to a uniformly illuminated circular aperture's first Airy zero.</li><li>12 <b>\"Thin-film color comes only from extra distance.\"</b> Reflection phase reversals must also be counted.</li><li>13 <b>\"A crystal diffraction peak position fully determines the crystal.\"</b> Intensities and phases encode the basis; many structures share lattice spacings.</li><li>14 <b>\"Holes literally contain radiating charges.\"</b> Aperture sources are an equivalent wave-boundary construction.</li><li>15 <b>\"A geometrical shadow edge is perfectly sharp.\"</b> Fresnel diffraction creates fringes and nonzero shadow-side intensity.</li><li>16 <b>\"Half the amplitude means half the intensity.\"</b> Intensity is magnitude squared, so half amplitude gives one quarter intensity.</li><li>17 <b>\"The Cornu spiral is a ray trajectory.\"</b> It is a curve in the complex-amplitude plane.</li><li>18 <b>\"An oscillatory exponential at infinity equals zero.\"</b> A convergence mechanism is required.</li><li>19 <b>\"All parts of an antenna contribute equally in every direction.\"</b> Element patterns, polarization, and aperture illumination weight them.</li><li>20 <b>\"A point-source</b> <i>1/r</i> <b>field law can be applied to a coherent infinite sheet without summing.\"</b> Translational symmetry and coherent integration produce plane-wave behavior.</li></ul>",
    "heading": "Misconceptions and repairs"
   },
   {
    "body": "<ul><li>Diffraction and interference are the same amplitude-summation physics in different customary settings.</li><li><i>N</i> equal phasors with increment <i>φ</i> produce <i>E=Ae<sup>i(N-1)φ/2</sup>sin(Nφ/2)/sin(φ/2)</i>.</li><li>Principal intensity is <i>N<sup>2</sup>I<sub>0</sub></i>; first neighboring zeros occur at <i>φ=±2π/N</i>.</li><li>A periodic array gives principal orders <i>dsinθ=mλ</i> at normal incidence.</li><li>Oblique grating equations must follow a declared signed-angle convention.</li><li>Order position comes from the array factor; order efficiency comes from the element factor and groove shape.</li><li>The continuous-aperture limit gives a sinc-squared pattern.</li><li>An ideal grating resolves <i>R=λ/Δλ=mN</i> by Rayleigh's criterion.</li><li>Maximum coherent delay gives the related scale <i>Δν~1/T</i>.</li><li>Finite aperture imposes angular width of order <i>λ/L</i>; a uniform circular aperture has first zero <i>1.22λ/D</i>.</li><li>A paraboloid equalizes path to a focus, while its diameter determines diffraction.</li><li>Thin-film colors arise from propagation phase plus boundary reflection phase.</li><li>Crystal diffraction uses atomic-scale periodicity; Bragg's law is <i>2dsinθ=mλ</i>.</li><li>Effective aperture sources generate Fresnel diffraction. Quadratic phase near an edge produces a Cornu spiral.</li><li>At an ideal half-plane edge, half amplitude gives one-quarter unobstructed intensity.</li><li>A coherent oscillating charge sheet yields a plane-wave field proportional to its retarded surface current.</li><li>Infinite oscillatory integrals require a physical taper or convergence prescription.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "body": "<p>Finite equal-source array:</p><span class=\"fl-display\">E=Ae^{i(N-1)\\phi /2}\\frac{\\sin (N\\phi /2)}{\\sin (\\phi /2)},\\quad  I=I_0\\frac{\\sin ^2(N\\phi /2)}{\\sin ^2(\\phi /2)}</span><p>Linear-array phase:</p><span class=\"fl-display\">\\phi =\\alpha +\\frac{2\\pi d}{\\lambda }\\sin \\theta</span><p>Normal-incidence grating orders:</p><span class=\"fl-display\">d\\sin \\theta _m=m\\lambda</span><p>One signed oblique convention:</p><span class=\"fl-display\">d(\\sin \\theta _{\\mathrm{out}}-\\sin \\theta _{\\mathrm{in}})=m\\lambda</span><p>Continuous uniform line:</p><span class=\"fl-display\">\\frac I{I_{\\max}}=\\left[\\frac{\\sin (\\Phi/2)}{\\Phi/2}\\right]^2</span><p>Grating resolving power:</p><span class=\"fl-display\">R=\\frac{\\lambda }{\\Delta\\lambda }=mN</span><p>Delay resolution:</p><span class=\"fl-display\">\\Delta\\nu\\sim\\frac1T</span><p>Line-aperture scale and circular-aperture first zero:</p><span class=\"fl-display\">\\theta \\sim\\frac{\\lambda }L,\\quad \\theta _1=1.22\\frac{\\lambda }D</span><p>Thin-film propagation optical path:</p><span class=\"fl-display\">\\Delta\\mathcal L=2nt\\cos \\theta _t</span><p>Bragg's law:</p><span class=\"fl-display\">2d\\sin \\theta =m\\lambda</span><p>Fresnel path excess:</p><span class=\"fl-display\">\\Delta r\\approx \\frac{h^2}{2s}</span><p>Ideal half-plane edge:</p><span class=\"fl-display\">E_{\\mathrm{edge}}=\\frac12 E_{\\mathrm{free}},\\quad  I_{\\mathrm{edge}}=\\frac14I_{\\mathrm{free}}</span><p>Oscillating charge sheet:</p><span class=\"fl-display\">E(P)=-\\frac{\\eta q}{2\\epsilon _0c}v_x(t-z/c)</span>",
    "heading": "Formula sheet"
   },
   {
    "body": "<p><b>Airy pattern:</b> Circular-aperture diffraction pattern with a central disk and rings.</p><p><b>Amplitude:</b> Complex field quantity added coherently before intensity is formed.</p><p><b>Angular dispersion:</b> Rate at which diffraction angle changes with wavelength.</p><p><b>Array factor:</b> Directional interference factor determined by contributor positions and phases.</p><p><b>Blaze:</b> Groove shaping that concentrates grating efficiency into a selected order and wavelength range.</p><p><b>Bragg's law:</b> Plane-spacing condition <i>2dsinθ=mλ</i> for crystal diffraction maxima.</p><p><b>Coherence:</b> Stability of relative phase sufficient for interference cross terms to survive averaging.</p><p><b>Cornu spiral:</b> Complex-plane curve representing accumulated Fresnel integrals.</p><p><b>Diffraction:</b> Redistribution of wave amplitude caused by coherent contributions from a finite or structured region.</p><p><b>Element factor:</b> Directional amplitude pattern of one array element or groove.</p><p><b>Fraunhofer diffraction:</b> Far-field approximation with essentially linear transverse phase.</p><p><b>Fresnel diffraction:</b> Finite-distance diffraction retaining quadratic phase curvature.</p><p><b>Grating lobe:</b> Additional principal maximum of a periodically sampled array.</p><p><b>Huygens-Fresnel principle:</b> Representation of a wavefront or aperture by secondary coherent contributions.</p><p><b>Order:</b> Integer <i>m</i> labeling a principal periodic-array maximum.</p><p><b>Phasor:</b> Complex vector representing sinusoidal amplitude and phase.</p><p><b>Rayleigh criterion:</b> Conventional just-resolved condition placing one pattern's maximum at another's first zero.</p><p><b>Reciprocity:</b> Under appropriate linear reciprocal conditions, equality of transmit pattern and receive sensitivity pattern.</p><p><b>Resolving power:</b> Ratio <i>λ/Δλ</i> for spectral separation under a declared criterion.</p><p><b>Structure factor:</b> Complex sum of scattering contributions from atoms in a crystal unit cell.</p><p><b>Surface current:</b> Current per unit transverse length, here <i>K=η qv</i>, describing a moving charge sheet.</p>",
    "heading": "Glossary"
   }
  ]
 }
]);
