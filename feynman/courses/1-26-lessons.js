Feynman.add('1-26', 'lessons', [
 {
  "id": "1",
  "title": "Light",
  "page": 7,
  "groups": [
   {
    "body": "<p>Visible light is a narrow interval in the electromagnetic spectrum. Moving from long wavelength to short wavelength, familiar labels include radio, microwave, infrared, visible, ultraviolet, x-ray, and gamma radiation. Nature does not insert borders where human vocabulary changes. Adjacent regions overlap in wavelength, and a name often reflects production method, detection method, or historical practice as much as a strict numerical interval.</p><p>Wavelength and frequency in vacuum satisfy</p><span class=\"fl-display\">c=\\lambda _0f</span><p>where <i>λ<sub>0</sub></i> is vacuum wavelength and <i>f</i> is frequency. When light enters a stationary ordinary medium, its frequency is set by the source and remains continuous across the interface, while phase speed and wavelength change:</p><span class=\"fl-display\">v=\\frac cn,\\quad \\lambda =\\frac vf=\\frac{\\lambda _0}n</span><p>The visible sensation called color is strongly associated with frequency or vacuum wavelength, but perception also depends on intensity, spectrum, adaptation, and the visual system. A monochromatic beam does not acquire a new frequency merely because it slows in glass.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-26T-07-15.webp\" alt=\"Rays are perpendicular to local wavefronts in an isotropic medium · rays · equal-phase wavefronts\"></button><figcaption>Wavefront spacing, propagation direction, and a ray normal connect wave and geometrical descriptions.</figcaption></figure>",
    "heading": "One electromagnetic family, many convenient names",
    "major": true
   },
   {
    "body": "<p>A physical theory is used at a scale. Geometrical optics is appropriate when the wavelength is much smaller than apertures, obstacles, surface-curvature radii, and spatial changes of refractive index relevant to the experiment. In that limit, energy propagation can often be organized into narrow rays that travel straight in uniform media and bend at boundaries.</p><p>Wave optics becomes essential when wavelength is comparable to an aperture or structure. Diffraction, interference, polarization, and phase then cannot be discarded. Closing an aperture may broaden the outgoing beam; two paths may reinforce or cancel; and a sharp geometrical shadow develops fringes.</p><p>A photon description is essential when the discreteness of detection matters. A sufficiently sensitive detector records individual events even when the average pattern is wave-like. Photon energy is</p><span class=\"fl-display\">E=hf=\\frac{hc}{\\lambda _0}</span><p>These are not three unrelated kinds of light. They are descriptions emphasizing different limits of one physical phenomenon. Geometrical optics suppresses wavelength and photon granularity. Classical wave optics retains phase and field amplitudes but ignores quantum event statistics. Quantum electrodynamics supplies probability amplitudes for detection outcomes and recovers the other approximations where appropriate.</p>",
    "heading": "Three useful regimes",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A <i>600 nm</i> laser illuminates (i) a <i>5.0 cm</i> mirror and (ii) a <i>2.0 μ m</i> slit. Which situation is well described by a single geometrical ray?</p><p><b>Assumptions.</b> Compare wavelength with the transverse scale controlling the behavior. Use <i>600 nm=0.600 μ m</i>.</p><p><b>Calculation.</b> For the mirror,</p><span class=\"fl-display\">\\frac{\\lambda }D=\\frac{6.00\\times10^{-7}\\ \\mathrm m}{5.0\\times10^{-2}\\ \\mathrm m}=1.2\\times10^{-5}</span><p>The wavelength is tiny relative to the mirror. For the slit,</p><span class=\"fl-display\">\\frac{\\lambda }a=\\frac{0.600\\ \\mu\\mathrm m}{2.0\\ \\mu\\mathrm m}=0.30</span><p><b>Interpretation.</b> Specular reflection from the large mirror is well approximated by rays away from its edges. The slit width is only a few wavelengths, so strong diffraction makes a single outgoing ray inadequate.</p><p><b>Reasonableness check.</b> A ratio near zero favors geometrical optics; a ratio of order one signals wave effects. The classifications match those limits.</p>",
    "heading": "Worked Example 1 - Choosing an optical model",
    "kind": "example"
   },
   {
    "body": "<p>In a uniform isotropic medium, rays are straight lines. A ray indicates a direction of phase propagation and, in many ordinary materials, the direction of energy transport. In an inhomogeneous medium it can curve. In anisotropic crystals, the wavevector direction and energy-flow direction need not coincide, so a single scalar index and the elementary ray picture require refinement.</p><p>Light reaching the eye has traveled from a luminous source or has been scattered or reflected by objects. The historical idea that vision occurs because something is emitted by the eye fails basic tests: an object in a dark sealed room is not visible merely because an observer looks toward it. Ray diagrams trace light into the eye, not exploratory beams out of it.</p><p>Many light beams cross without permanently altering one another in ordinary linear media. That is consistent with wave superposition and with photons whose mutual interactions are ordinarily negligible at familiar intensities. It does not prove that light consists of classical particles, nor does it mean nonlinear optical interactions are impossible.</p>",
    "heading": "What a ray says-and does not say",
    "major": true
   },
   {
    "body": "<p>A radio wave and green light are both electromagnetic radiation. Why can the radio wave exhibit obvious diffraction around a building while green light makes comparatively sharp shadows?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The radio wavelength can be comparable with the building or its openings, whereas a green-light wavelength is millions of times smaller. Diffraction depends on the wavelength-to-structure ratio, not on whether the radiation belongs to a fundamentally different family.</p>"
   },
   {
    "body": "<p><b>Problem.</b> Light has vacuum wavelength <i>520 nm</i> and enters glass with <i>n=1.50</i>. Find its frequency, phase speed, and wavelength in the glass. Use <i>c=3.00×10<sup>8</sup> m s<sup>−1</sup></i>.</p><p><b>Calculation.</b> The frequency is</p><span class=\"fl-display\">f=\\frac c{\\lambda _0}=\\frac{3.00\\times10^8}{520\\times10^{-9}}=5.77\\times10^{14}\\ \\mathrm{Hz}</span><p>The speed and wavelength in glass are</p><span class=\"fl-display\">v=\\frac cn=2.00\\times10^8\\ \\mathrm{m\\,s^{-1}}</span><span class=\"fl-display\">\\lambda =\\frac{\\lambda _0}n=347\\ \\mathrm{nm}</span><p><b>Interpretation.</b> Frequency stays fixed while phase speed and wavelength fall by the factor <i>n</i>.</p><p><b>Reasonableness check.</b> The product <i>fλ</i> gives <i>2.00×10<sup>8</sup> m s<sup>−1</sup></i>, the calculated glass speed.</p>",
    "heading": "Worked Example 2 - Frequency and wavelength in glass",
    "kind": "example"
   },
   {
    "heading": "Self-check · Wavelength and angular spread",
    "kind": "check",
    "body": "<p>Replace the <span class=\"fl-inline\">600\\ \\mathrm{nm}</span> laser in Worked Example 1 with a <span class=\"fl-inline\">400\\ \\mathrm{nm}</span> laser. For the same <span class=\"fl-inline\">2.0\\ \\mu\\mathrm m</span> slit, compare the angles to the first diffraction minimum. Assume normal incidence and observe the far field in air.</p>",
    "answer": "<p>Opposite halves of the uniformly illuminated slit cancel in pairs at <span class=\"fl-inline\">a\\sin\\theta=\\lambda</span>. Convert the width to <span class=\"fl-inline\">2000\\,\\mathrm{nm}</span> so the ratios use matching units.</p><span class=\"fl-display\">\\theta_{600}=\\arcsin(600/2000)\\approx17.5^\\circ,</span><span class=\"fl-display\">\\theta_{400}=\\arcsin(400/2000)\\approx11.5^\\circ.</span><p>The sine of the angle falls by exactly one third. The angles themselves have a slightly different ratio because the sine is nonlinear.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Reflection and refraction",
  "page": 10,
  "groups": [
   {
    "body": "<p>At a smooth plane mirror, the incident ray, reflected ray, and surface normal lie in one plane. Their angles from the normal obey</p><span class=\"fl-display\">\\theta _i=\\theta _r</span><p>Measuring from the surface instead gives complementary angles that are also equal, but mixing the two conventions creates errors. The law describes directions, not reflected intensity. How much light is reflected depends on polarization, angle, materials, surface quality, and wavelength.</p>",
    "heading": "Reflection",
    "major": true
   },
   {
    "body": "<p>At an interface between two homogeneous isotropic media,</p><span class=\"fl-display\">n_1\\sin \\theta _1=n_2\\sin \\theta _2</span><p>Equivalently,</p><span class=\"fl-display\">\\frac{\\sin \\theta _1}{\\sin \\theta _2}=\\frac{v_1}{v_2}=\\frac{n_2}{n_1}</span><p>When <i>n<sub>2</sub>&gt;n<sub>1</sub></i>, the transmitted ray bends toward the normal, so <i>θ<sub>2</sub>&lt;θ<sub>1</sub></i>. When <i>n<sub>2</sub>&lt;n<sub>1</sub></i>, it bends away. At normal incidence both angles are zero and the ray direction does not change, although speed, wavelength, reflected fraction, and transmitted phase can change.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-26T-11-18.webp\" alt=\"A speed change bends the stationary-time path · medium 1: n1 · medium 2: n2 · n1 sin θ1 = n2 sin θ2\"></button><figcaption>At a flat boundary, normal-referenced angles obey Snell's law and the slower medium has the smaller angle.</figcaption></figure><p>Historical tables of paired angles were an important stage between qualitative observation and a compact physical law. A good scientific law compresses many measurements, predicts new ones, and invites a deeper explanation. Snell's law supplies the compact rule; stationary optical time supplies an organizing reason for it.</p>",
    "heading": "Refraction and Snell's law",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A ray in air strikes water at <i>48.0°</i> from the normal. Take <i>n<sub>air</sub>=1.000</i> and <i>n<sub>water</sub>=1.333</i>. Find the refracted angle.</p><p><b>Calculation.</b> Snell's law gives</p><span class=\"fl-display\">\\sin \\theta _2=\\frac{n_1}{n_2}\\sin \\theta _1=\\frac{1.000}{1.333}\\sin 48.0^\\circ=0.557</span><p>Thus</p><span class=\"fl-display\">\\theta _2=\\sin ^{-1}(0.557)=33.9^\\circ</span><p><b>Interpretation.</b> Water has the greater index and the lower phase speed, so the ray bends toward the normal.</p><p><b>Reasonableness check.</b> The result is between <i>0°</i> and <i>48.0°</i>, as required. Substitution gives both sides approximately <i>0.743</i>.</p>",
    "heading": "Worked Example 3 - Air to water",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Measurements for air-to-glass refraction give <i>(20.0°,13.2°)</i>, <i>(40.0°,25.4°)</i>, and <i>(60.0°,35.3°)</i>, with each pair listed as incidence and refraction. Estimate <i>n<sub>glass</sub></i> from each pair.</p><p><b>Calculation.</b> With <i>n<sub>air</sub>≈1</i>, calculate <i>n=sinθ<sub>i</sub>/sinθ<sub>r</sub></i>:</p><span class=\"fl-display\">n_1=\\frac{\\sin 20.0^\\circ}{\\sin 13.2^\\circ}=1.50</span><span class=\"fl-display\">n_2=\\frac{\\sin 40.0^\\circ}{\\sin 25.4^\\circ}=1.50</span><span class=\"fl-display\">n_3=\\frac{\\sin 60.0^\\circ}{\\sin 35.3^\\circ}=1.50</span><p><b>Interpretation.</b> A nearly constant sine ratio supports Snell's law more strongly than a constant ratio of the angles would.</p><p><b>Reasonableness check.</b> All three estimates agree to the quoted precision; a systematic trend would suggest dispersion, angle bias, or an unsuitable model.</p>",
    "heading": "Worked Example 4 - Testing an angle table",
    "kind": "example"
   },
   {
    "body": "<p>A student says that a ray entering glass bends because its frequency decreases. What is wrong?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A stationary boundary does not change the temporal frequency of monochromatic light. The phase speed and wavelength change. Refraction follows from phase matching along the boundary, or equivalently from stationary optical time in the ray limit.</p>"
   },
   {
    "body": "<p>Define an absolute refractive index relative to vacuum by <i>n<sub>i</sub>=c/v<sub>i</sub></i>. A useful relative index for passage from medium <i>i</i> to medium <i>j</i> is</p><span class=\"fl-display\">n_{ij}=\\frac{v_i}{v_j}=\\frac{n_j}{n_i}</span><p>Therefore relative indices compose:</p><span class=\"fl-display\">n_{23}=\\frac{n_{13}}{n_{12}}</span><p>If light travels from a higher index <i>n<sub>1</sub></i> to a lower index <i>n<sub>2</sub></i>, Snell's law has no propagating transmitted-ray solution when <i>n<sub>1</sub>sinθ<sub>1</sub>&gt;n<sub>2</sub></i>. The critical angle satisfies</p><span class=\"fl-display\">\\sin \\theta _c=\\frac{n_2}{n_1},\\quad  n_1&gt;n_2</span><p>Above <i>θ<sub>c</sub></i>, geometrical optics describes total internal reflection. Wave optics adds an evanescent field in the lower-index region, reminding us that \"total\" refers to far-field transmitted power at an ideal interface, not to a literally absent field.</p>",
    "heading": "Relative index and total internal reflection",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Find the critical angle for light leaving glass of index <span class=\"fl-inline\">1.50</span> for air of index <span class=\"fl-inline\">1.00</span>.</p><p><b>Solution.</b> Increase the angle from the normal until the transmitted ray would run along the interface. Its sine is then one, so Snell's law reduces to <span class=\"fl-inline\">n_{\\rm glass}\\sin\\theta_c=n_{\\rm air}</span>.</p><span class=\"fl-display\">\\theta _c=\\sin ^{-1}\\left(\\frac{1.00}{1.50}\\right)=41.8^\\circ</span><p>Above this angle Snell's law would require <span class=\"fl-inline\">\\sin\\theta_{\\rm air}&gt;1</span>. A lossless semi-infinite air region supports a decaying field there, with no propagating refracted ray carrying power away from the surface. Reversing the media makes the required critical-angle sine exceed one, ruling out this effect for incidence from air.</p>",
    "heading": "Worked Example 5 - Critical angle",
    "kind": "example"
   },
   {
    "heading": "Self-check · Immersing the glass",
    "kind": "check",
    "body": "<p>A ray meets the glass surface from inside at <span class=\"fl-inline\">50.0^\\circ</span>. Will it still undergo total internal reflection if the air is replaced by water with <span class=\"fl-inline\">n=1.333</span>?</p>",
    "answer": "<p>The component parallel to the surface is fixed by <span class=\"fl-inline\">1.50\\sin50.0^\\circ\\approx1.149</span>. This exceeds the air index but lies below the water index. In water the transmitted angle is</p><span class=\"fl-display\">\\theta_w=\\sin^{-1}\\!\\left(\\frac{1.50\\sin50^\\circ}{1.333}\\right)\\approx59.5^\\circ.</span><p>Replacing air with water opens a propagating direction. Some light may still reflect.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Fermat's principle of stationary time",
  "page": 13,
  "groups": [
   {
    "body": "<p>In a uniform medium, minimizing travel time is equivalent to minimizing distance, and the shortest curve between two fixed points is a straight segment. At a reflecting surface, a constraint forces the route to touch the surface. At a refracting interface, the geometrically shortest path is generally not fastest because different parts of the route are traveled at different speeds.</p><p>The broad principle is</p><span class=\"fl-display\">\\delta  t=0,\\quad  t=\\int\\frac{ds}v=\\frac1c\\int n\\,ds</span><p>For nondispersive stationary media, making travel time stationary is equivalent to making optical path length stationary:</p><span class=\"fl-display\">\\delta \\int n\\,ds=0</span><p>The endpoints and physical constraints must be specified. A reflected path is compared with nearby paths that also touch the mirror. It is not compared with the direct path that ignores the required reflection.</p>",
    "heading": "From several rules to one variational principle",
    "major": true
   },
   {
    "body": "<p>Reflect destination <i>B</i> across a plane mirror to an image point <i>B'</i>. Any candidate contact point <i>X</i> has <i>XB=XB'</i>, so the reflected route length <i>AX+XB</i> equals the broken-line length <i>AX+XB'</i>. That sum is shortest when <i>A</i>, <i>X</i>, and <i>B'</i> are collinear. Geometry then makes the incident and reflected angles equal.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-26T-14-15.webp\" alt=\"The reflected route is stationary when the angles are equal S P · θi θr\"></button><figcaption>Reflecting the destination converts a two-segment mirror route into one straight minimum-length line.</figcaption></figure><p>The same construction explains a plane mirror's virtual image. Rays reaching an observer after reflection have the same directions they would have had if they originated behind the mirror. The visual system extrapolates those incoming rays backward. No light must physically travel behind the mirror for the image to appear there.</p>",
    "heading": "Reflection by an image construction",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A source is <i>2.0 m</i> above a horizontal mirror and <i>3.0 m</i> left of a chosen origin. A detector is <i>1.0 m</i> above the mirror and <i>5.0 m</i> right of the origin. Find the horizontal coordinate <i>x</i> of the reflection point.</p><p><b>Construction.</b> Reflect the detector to <i>(5.0,-1.0) m</i>. The source is <i>(-3.0,2.0) m</i>. A straight line between them crosses <i>y=0</i>.</p><p>Parameterize the line. Its vertical coordinate is <i>y=2.0-3.0s</i>, so <i>y=0</i> at <i>s=2/3</i>. The horizontal coordinate is</p><span class=\"fl-display\">x=-3.0+(8.0)\\left(\\frac23\\right)=2.33\\ \\mathrm m</span><p><b>Interpretation.</b> The light strikes the mirror <i>2.33 m</i> to the right of the origin.</p><p><b>Reasonableness check.</b> Horizontal runs are <i>5.33 m</i> before reflection and <i>2.67 m</i> after. Their ratios to vertical drops are both <i>2.67</i>, so the tangent magnitudes and therefore angles are equal.</p>",
    "heading": "Worked Example 6 - Where does a reflected ray strike?",
    "kind": "example"
   },
   {
    "body": "<p>Let the mirror be the <i>x</i>-axis, <i>A=(x<sub>A</sub>,a)</i>, <i>B=(x<sub>B</sub>,b)</i>, and the contact point <i>X=(x,0)</i>. At constant speed, stationary time means stationary length:</p><span class=\"fl-display\">L(x)=\\sqrt{(x-x_A)^2+a^2}+\\sqrt{(x_B-x)^2+b^2}</span><p>Differentiating,</p><span class=\"fl-display\">\\frac{dL}{dx}=\\frac{x-x_A}{\\sqrt{(x-x_A)^2+a^2}}-\\frac{x_B-x}{\\sqrt{(x_B-x)^2+b^2}}</span><p>At the stationary point this derivative is zero. Each fraction is the sine of its ray angle measured from the normal. Thus <i>sinθ<sub>i</sub>=sinθ<sub>r</sub></i>, and for angles between <i>0°</i> and <i>90°</i>, <i>θ<sub>i</sub>=θ<sub>r</sub></i>.</p>",
    "heading": "Reflection by differentiation",
    "major": true
   },
   {
    "body": "<p>Let an interface lie along <i>y=0</i>. Point <i>A=(0,a)</i> is in medium 1, point <i>B=(D,-b)</i> is in medium 2, and a candidate crossing point is <i>X=(x,0)</i>. Travel time is</p><span class=\"fl-display\">t(x)=\\frac{\\sqrt{x^2+a^2}}{v_1}+\\frac{\\sqrt{(D-x)^2+b^2}}{v_2}</span><p>Differentiate:</p><span class=\"fl-display\">\\frac{dt}{dx}=\\frac x{v_1\\sqrt{x^2+a^2}}-\\frac{D-x}{v_2\\sqrt{(D-x)^2+b^2}}</span><p>At a stationary crossing point,</p><span class=\"fl-display\">\\frac{\\sin \\theta _1}{v_1}=\\frac{\\sin \\theta _2}{v_2}</span><p>Using <i>n=c/v</i> gives Snell's law:</p><span class=\"fl-display\">n_1\\sin \\theta _1=n_2\\sin \\theta _2</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-26T-16-15.webp\" alt=\"Nearby path variations leave travel time unchanged to first order · stationary route · First-order travel-time change is zero\"></button><figcaption>Shifting the interface crossing point shows equal first-order time gains and losses at the stationary route.</figcaption></figure><p>This is a local statement. At the stationary point, small changes in <i>x</i> produce no first-order change in time; the remaining difference begins at second order. That flatness is central to the later phase explanation.</p>",
    "heading": "Refraction by varying the crossing point",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A source is <i>3.00 m</i> above a flat interface and a detector is <i>4.00 m</i> below it. Their horizontal separation is <i>6.00 m</i>. Medium 1 has <i>n<sub>1</sub>=1.00</i>; medium 2 has <i>n<sub>2</sub>=1.50</i>. Estimate the crossing coordinate <i>x</i>, measured from the vertical below the source.</p><p><b>Method.</b> Solve</p><span class=\"fl-display\">\\frac{n_1x}{\\sqrt{x^2+3.00^2}}=\\frac{n_2(6.00-x)}{\\sqrt{(6.00-x)^2+4.00^2}}</span><p>Trial at <i>x=4.00 m</i> gives left side <i>0.800</i> and right side <i>0.671</i>; the crossing should move left. At <i>x=3.60 m</i>, the sides are</p><span class=\"fl-display\">\\frac{3.60}{\\sqrt{3.60^2+9.00}}=0.768</span><span class=\"fl-display\">\\frac{1.50(2.40)}{\\sqrt{2.40^2+16.0}}=0.772</span><p>Numerical refinement gives <i>x≈3.61 m</i>, where both sides are approximately <i>0.769</i>.</p><p><b>Interpretation.</b> The path uses more horizontal distance in the faster upper medium and becomes closer to the normal in the slower lower medium.</p><p><b>Reasonableness check.</b> A straight geometrical connection would cross at <i>x=6(3/7)=2.57 m</i>. The optimal crossing is farther right, as expected when travel above the interface is faster.</p>",
    "heading": "Worked Example 7 - Solving a fastest-path crossing",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For the geometry of Worked Example 7 compare the optical path lengths at <span class=\"fl-inline\">x=3.61\\ \\mathrm m</span> and <span class=\"fl-inline\">x=3.71\\ \\mathrm m</span>. Would a small fractional change of path length guarantee a small phase change?</p><p><b>Solution.</b> Multiply each geometric segment length by the index of the medium in which it lies. The first crossing gives</p><span class=\"fl-display\">\\mathcal L(3.61)=1.00\\sqrt{3.61^2+3.00^2}+1.50\\sqrt{(6.00-3.61)^2+4.00^2}\\approx 11.6833\\ \\mathrm m</span><p>Moving the crossing <span class=\"fl-inline\">0.10\\ \\mathrm m</span> to the right shortens the lower segment's horizontal run from <span class=\"fl-inline\">2.39</span> to <span class=\"fl-inline\">2.29\\ \\mathrm m</span>.</p><span class=\"fl-display\">\\mathcal L(3.71)=1.00\\sqrt{3.71^2+3.00^2}+1.50\\sqrt{2.29^2+4.00^2}\\approx 11.6849\\ \\mathrm m</span><p>Subtract <b>before</b> rounding. The change is about <span class=\"fl-inline\">1.59916\\ \\mathrm{mm}</span>, or <span class=\"fl-inline\">5.33\\ \\mathrm{ps}</span> in travel time. That is small compared with the full trip, yet at vacuum wavelength <span class=\"fl-inline\">600\\ \\mathrm{nm}</span> the idealized geometry gives</p><span class=\"fl-display\">\\frac{\\Delta\\phi}{2\\pi}=\\frac{\\Delta\\mathcal L}{\\lambda_0}\\approx2665.27.</span><p>The fractional cycle matters for interference. The dimensions given to centimeters could never fix that fraction experimentally. Stationarity suppresses the first-order path change, but the remaining change still needs to be compared with a wavelength. A larger excursion to <span class=\"fl-inline\">x=1.0\\ \\mathrm m</span> gives an optical path of about <span class=\"fl-inline\">12.77\\ \\mathrm m</span>.</p>",
    "heading": "Worked Example 8 - Comparing nearby travel times",
    "kind": "example"
   },
   {
    "body": "<p>Why is \"light chooses the shortest geometrical distance\" wrong for refraction?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Distance is not the quantity being optimized when speed differs between regions. A longer segment in a faster medium can reduce total time. The stationary quantity is <i>∫ ds/v</i>, or equivalently <i>∫ n ds</i> for the stated assumptions.</p>"
   },
   {
    "heading": "Worked Example 8A · Width of the stationary region",
    "kind": "example",
    "body": "<p>How far from the true stationary crossing can the path move before the phase changes by <span class=\"fl-inline\">\\pi/2</span> at <span class=\"fl-inline\">600\\ \\mathrm{nm}</span>? Treat the dimensions of Worked Example 7 as exact model parameters.</p><p><b>Solution.</b> The stationary point is <span class=\"fl-inline\">x_*\\approx3.6108684\\ \\mathrm m</span>. With all lengths in meters, differentiate the two weighted distances twice.</p><span class=\"fl-display\">\\mathcal L''(x)=\\frac{9}{(x^2+9)^{3/2}}</span><span class=\"fl-display\">\\quad+\\frac{24}{[(6-x)^2+16]^{3/2}}.</span><p>At the stationary point the curvature is about <span class=\"fl-inline\">0.3243\\ \\mathrm{m^{-1}}</span>. Since <span class=\"fl-inline\">\\mathcal L'(x_*)=0</span>, the leading change is <span class=\"fl-inline\">\\mathcal L''(x_*)h^2/2</span>. A quarter cycle requires an optical path change <span class=\"fl-inline\">\\lambda_0/4</span>, so</p><span class=\"fl-display\">|h|\\approx\\sqrt{\\frac{\\lambda_0}{2\\mathcal L''(x_*)}}\\approx0.962\\ \\mathrm{mm}.</span><p>The two sides are symmetric to this order. A one-millimeter shift already matters for visible light in this geometry.</p>"
   },
   {
    "heading": "Self-check · Halving the wavelength",
    "kind": "check",
    "body": "<p>Keep the indices and geometry fixed. If the vacuum wavelength is halved, does the width for a quarter-cycle phase change also halve?</p>",
    "answer": "<p>Near the stationary crossing, a shift <span class=\"fl-inline\">h</span> changes the optical path by about <span class=\"fl-inline\">\\mathcal L''h^2/2</span>. The allowed change is <span class=\"fl-inline\">\\lambda_0/4</span>. With fixed curvature,</p><span class=\"fl-display\">\\frac{|h'|}{|h|}=\\sqrt{\\frac{\\lambda'_0}{\\lambda_0}}=\\frac1{\\sqrt2}.</span><p>Each half-width falls from about <span class=\"fl-inline\">0.962</span> to <span class=\"fl-inline\">0.680\\,\\mathrm{mm}</span>. The full width scales by the same factor. Halving the width would require a fourfold reduction of wavelength in this approximation.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Applications of Fermat's principle",
  "page": 17,
  "groups": [
   {
    "body": "<p>If optical properties are unchanged when a path is traversed backward, reversing a stationary route produces another allowed stationary route with the same optical time. This is optical reciprocity: if a ray can travel from <i>A</i> to <i>B</i>, it can follow the same geometrical route from <i>B</i> to <i>A</i>.</p><p>The assumptions matter. Ordinary stationary isotropic dielectrics are reciprocal. Magneto-optic materials under an applied magnetic field, moving media, gain, nonlinear response, or explicitly time-varying systems can require more careful statements and can break simple ray reversal.</p>",
    "heading": "Reciprocity",
    "major": true
   },
   {
    "body": "<p>A ray entering a higher-index slab bends toward the normal. At the parallel exit face it bends away by a matching amount, so the emerging ray is parallel to the incident ray but laterally displaced. For slab thickness <i>d</i>, incidence angle <i>i</i>, and internal angle <i>r</i>, the lateral displacement is</p><span class=\"fl-display\">s=d\\frac{\\sin (i-r)}{\\cos  r}</span>",
    "heading": "A plane-parallel slab",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A plate of glass <span class=\"fl-inline\">8.00\\ \\mathrm{mm}</span> thick has index <span class=\"fl-inline\">1.50</span> and air on both sides. A ray arrives at <span class=\"fl-inline\">45.0^\\circ</span> to the normal. Find the internal angle and the lateral displacement.</p><p><b>Solution.</b> Snell's law at the entrance fixes the internal angle.</p><span class=\"fl-display\">\\sin  r=\\frac{1.00}{1.50}\\sin 45.0^\\circ =0.4714,\\quad  r=28.1^\\circ</span><p>Inside the plate the ray travels a distance <span class=\"fl-inline\">d/\\cos r</span>. Its component perpendicular to the original ray is the displacement <span class=\"fl-inline\">s</span>. Substituting the displayed, rounded angle gives</p><span class=\"fl-display\">s=(8.00\\ \\mathrm{mm})\\frac{\\sin (45.0^\\circ -28.1^\\circ )}{\\cos 28.1^\\circ }=2.64\\ \\mathrm{mm}</span><p>Retaining <span class=\"fl-inline\">r=\\sin^{-1}(\\sin45^\\circ/1.50)</span> until the end gives <span class=\"fl-inline\">s=2.6331\\ \\mathrm{mm}</span>, or <b><span class=\"fl-inline\">2.63\\ \\mathrm{mm}</span></b> to three significant figures. The second surface restores the incident direction because it is parallel to the first and the external media match. The ray emerges displaced. At normal incidence <span class=\"fl-inline\">i=r=0</span>, so <span class=\"fl-inline\">s</span> vanishes.</p>",
    "heading": "Worked Example 9 - Lateral shift through glass",
    "kind": "example"
   },
   {
    "body": "<p>An atmosphere is not a stack of perfectly sharp layers, but it can be approximated by many thin layers. Snell's law across those layers tends toward a continuous invariant for a horizontally stratified isotropic medium:</p><span class=\"fl-display\">n(y)\\sin \\theta (y)=\\text{constant}</span><p>where <i>θ</i> is measured from the local vertical normal to each horizontal layer. A ray curves gradually toward regions of greater refractive index, where its phase speed is smaller.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-26T-19-20.webp\" alt=\"A continuously varying index bends a ray smoothly · n=1.30 · n=1.34 · n=1.38 · n=1.42 · n=1.46 · n=1.50\"></button><figcaption>Successive thin layers turn a ray smoothly toward larger refractive index, producing a curved path.</figcaption></figure><p>Near Earth's surface, air density and index usually decrease with altitude. Light from the setting Sun can curve downward, so the observer traces the arriving ray backward along a straight tangent and assigns the Sun an apparent position above its true geometric position. Temperature, pressure, humidity, wavelength, and vertical profiles make the exact correction variable. A familiar approximate horizon displacement is about half a degree, comparable to the Sun's apparent angular diameter, but it is not a universal constant.</p><p>Over a hot road, air next to the surface can be hotter, less dense, and lower in refractive index than air above. Downward-traveling skylight bends away from the normal as it enters successively lower-index layers. It may turn upward before reaching the road and enter an observer's eye. Backward straight-line extrapolation places the source below, creating an <b>inferior mirage</b> resembling a reflection from water. The ray is not reflecting from dry pavement; it is continuously refracted through a gradient.</p>",
    "heading": "Continuously graded media and curved rays",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A ray passes from cooler air with <i>n<sub>1</sub>=1.00030</i> into hotter air with <i>n<sub>2</sub>=1.00020</i> at <i>80.0°</i> from the normal. Find the lower-layer angle, or determine whether a propagating transmitted ray exists.</p><p><b>Calculation.</b> Snell's law would require</p><span class=\"fl-display\">\\sin \\theta _2=\\frac{n_1}{n_2}\\sin 80.0^\\circ =\\frac{1.00030}{1.00020}(0.98481)=0.98491</span><p>Thus <i>θ<sub>2</sub>≈80.03°</i>, a tiny bend away from the normal.</p><p><b>Interpretation.</b> One layer produces a minute deflection, but many layers can accumulate a visible curved path. At still more grazing incidence the layered model can reach a turning condition.</p><p><b>Reasonableness check.</b> Atmospheric index differences are only parts in ten thousand, so a single-step angular change should be small.</p>",
    "heading": "Worked Example 10 - A layered approximation to a mirage",
    "kind": "example"
   },
   {
    "body": "<p>Does a mirage prove that light always follows a globally shortest path?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. It illustrates a stationary path through a spatially varying index. More than one stationary path can connect endpoints, and a stationary path need not be the global minimum among every imaginable route.</p>"
   },
   {
    "body": "<p>To form a sharp image of point <i>P</i> at point <i>P'</i>, neighboring rays through the optical system should arrive with equal phase, which in a monochromatic treatment means equal optical path length modulo a wavelength. In the geometrical limit, ideal focusing is often described as equal optical time for all relevant rays.</p><p>A lens uses extra thickness of high-index material to delay rays by different amounts. Its surface shapes are arranged so that geometrically unequal routes from object to image acquire matching optical paths. A real simple spherical lens achieves this only approximately; aberrations reveal residual path differences. Perfect imaging conditions depend on wavelength, aperture, object position, and surface form.</p><p>For reflection in one uniform medium, an ellipse has</p><span class=\"fl-display\">r_1+r_2=\\text{constant}</span><p>for every point on the curve, where <i>r<sub>1</sub></i> and <i>r<sub>2</sub></i> are distances to the two foci. A ray leaving one focus and reflecting from an ideal ellipsoidal mirror reaches the other focus with the same geometrical length for all reflection points.</p><p>A parabola is the locus of points equidistant from a focus and a directrix. Incoming plane waves from a very distant on-axis source have equal phase on a plane perpendicular to the propagation direction. A paraboloidal reflector supplies equal total path from that reference plane to the focus. By reciprocity, a source at the focus produces a collimated outgoing beam.</p>",
    "heading": "Equal optical time and focusing",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> One ray travels <i>2.00 mm</i> farther in air than a reference ray. What extra thickness <i>d</i> of glass with <i>n=1.50</i>, replacing the same thickness of air, makes their optical path lengths equal? Take <i>n<sub>air</sub>=1.00</i>.</p><p><b>Calculation.</b> Inserting glass adds optical path <i>(n<sub>glass</sub>-n<sub>air</sub>)d</i>. Set this equal to <i>2.00 mm</i>:</p><span class=\"fl-display\">(1.50-1.00)d=2.00\\ \\mathrm{mm},\\quad  d=4.00\\ \\mathrm{mm}</span><p><b>Interpretation.</b> Four millimetres of glass adds the same delay as two additional millimetres of air path.</p><p><b>Reasonableness check.</b> Glass adds only <i>0.50d</i> beyond the air it replaces, so the required thickness must exceed <i>2.00 mm</i>.</p>",
    "heading": "Worked Example 11 - Optical path compensation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An ellipse has semi-major axis <i>a=0.80 m</i>. What is the path length from one focus to a reflection point and then to the other focus? What is the travel time in air approximated as vacuum?</p><p><b>Calculation.</b> The defining property gives</p><span class=\"fl-display\">r_1+r_2=2a=1.60\\ \\mathrm m</span><p>Then</p><span class=\"fl-display\">t=\\frac{1.60\\ \\mathrm m}{3.00\\times10^8\\ \\mathrm{m\\,s^{-1}}}=5.33\\ \\mathrm{ns}</span><p><b>Interpretation.</b> Every ideal specular route from one focus to the other has the same length and time.</p><p><b>Reasonableness check.</b> Light travels roughly <i>0.30 m</i> per nanosecond, so <i>1.60 m</i> should take a little over <i>5 ns</i>.</p>",
    "heading": "Worked Example 12 - Elliptical reflector timing",
    "kind": "example"
   },
   {
    "body": "<p>If <i>n<sub>i</sub>=c/v<sub>i</sub></i>, then the relative index from medium <i>i</i> to <i>j</i> is <i>n<sub>j</sub>/n<sub>i</sub></i>. Pairwise measurements cannot be arbitrary. For media 1, 2, and 3,</p><span class=\"fl-display\">n_{13}=n_{12}n_{23},\\quad  n_{23}=\\frac{n_{13}}{n_{12}}</span><p>This transitivity is a genuine prediction of assigning one speed or absolute index to each medium. Fermat's theory also predicted that the material into which a ray bends toward the normal should have a lower light speed. Nineteenth-century measurements confirmed that light travels more slowly in water than in air, supporting the wave-compatible speed relation rather than an older emission picture that predicted the opposite trend.</p>",
    "heading": "Predictive relations among indices and speeds",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Relative to air, water has index <span class=\"fl-inline\">1.333</span> and glass has index <span class=\"fl-inline\">1.520</span>. Find the index of glass relative to water and the refracted angle in glass for incidence from water at <span class=\"fl-inline\">50.0^\\circ</span>.</p><p><b>Solution.</b> Each index divides the same reference speed by the speed in the material. To obtain <span class=\"fl-inline\">v_{\\rm water}/v_{\\rm glass}</span>, divide the glass index by the water index.</p><span class=\"fl-display\">n_{\\mathrm{water}\\to\\mathrm{glass}}=\\frac{1.520}{1.333}=1.140</span><p>The wave component parallel to the boundary is continuous, so Snell's law yields</p><span class=\"fl-display\">1.333\\sin 50.0^\\circ =1.520\\sin \\theta _g</span><p>Divide by the glass index before taking the inverse sine.</p><span class=\"fl-display\">\\theta _g=\\sin ^{-1}\\left(\\frac{1.333}{1.520}\\sin 50.0^\\circ \\right)=42.2^\\circ</span><p>The higher glass index gives a smaller angle with the normal. The result also passes a reversal check. Launching a ray in glass at this refracted angle sends it back into water at <span class=\"fl-inline\">50.0^\\circ</span>.</p>",
    "heading": "Worked Example 13 - A missing relative index",
    "kind": "example"
   },
   {
    "body": "<p>Why is equal travel time, rather than one uniquely least ray, useful for a focusing device?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A focus requires a family of rays from the object to arrive with nearly the same phase. If only one route were uniquely fastest and neighboring routes had rapidly different times, their wave contributions would cancel rather than form a strong coherent focus.</p>"
   },
   {
    "heading": "Self-check · Turning at a shallow angle",
    "kind": "check",
    "body": "<p>Use the two air layers of Worked Example 10. Does a ray entering the lower-index layer from the higher-index one at <span class=\"fl-inline\">89.5^\\circ</span> to the normal have a propagating transmitted direction? What is the limiting angle?</p>",
    "answer": "<p>Setting the transmitted sine equal to one gives</p><span class=\"fl-display\">\\theta_c=\\sin^{-1}\\!\\left(\\frac{1.00020}{1.00030}\\right)\\approx89.19^\\circ.</span><p>The trial angle exceeds that value. Even this small difference of indices prevents propagation into the lower layer at sufficiently grazing incidence. A smoothly varying atmosphere bends a ray continuously toward its turning point instead of reflecting it at a single abrupt step.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "A more precise statement of Fermat's principle",
  "page": 22,
  "groups": [
   {
    "body": "<p>The phrase \"principle of least time\" is historically memorable but mathematically too narrow. A physical ray makes first-order time variation vanish:</p><span class=\"fl-display\">\\delta  t=0</span><p>If a path is described by a parameter <i>q</i>, then near a stationary value <i>q<sub>0</sub></i>,</p><span class=\"fl-display\">t(q_0+\\varepsilon)=t(q_0)+\\frac12 t''(q_0)\\varepsilon^2+\\frac16t'''(q_0)\\varepsilon^3+\\cdots</span><p>because <i>t'(q<sub>0</sub>)=0</i>. A positive second derivative indicates a local minimum in that one-parameter comparison; a negative one indicates a local maximum; mixed signs for different variations indicate a saddle. The defining condition is absence of a first-order change.</p><p>The allowed comparison family matters. A mirror-constrained ray is stationary among neighboring reflected paths, even though the unconstrained straight path between endpoints would be faster. Fermat's principle never says a ray must visit a mirror; it says that when the optical boundary-value problem includes reflection, physical reflected paths are stationary within that class.</p>",
    "heading": "Stationary does not always mean least",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Near a stationary ray, suppose the travel time is modeled by</p><span class=\"fl-display\">t(x)=20.000\\ \\mathrm{ns}+(0.080\\ \\mathrm{ns\\,mm^{-2}})(x-3.00\\ \\mathrm{mm})^2</span><p>Compare shifts of <span class=\"fl-inline\">0.10\\ \\mathrm{mm}</span> and <span class=\"fl-inline\">0.20\\ \\mathrm{mm}</span> away from <span class=\"fl-inline\">x_*=3.00\\ \\mathrm{mm}</span>.</p><p><b>Solution.</b> Subtract the value at <span class=\"fl-inline\">x_*</span>. The constant time cancels and the remaining term is proportional to the square of the shift <span class=\"fl-inline\">h=x-x_*</span>. Thus</p><span class=\"fl-display\">\\Delta t_{0.10}=0.080(0.10)^2\\ \\mathrm{ns} =0.0008\\ \\mathrm{ns}</span><span class=\"fl-display\">\\Delta t_{0.20}=0.080(0.20)^2\\ \\mathrm{ns} =0.0032\\ \\mathrm{ns}</span><p>The increases are <span class=\"fl-inline\">0.8</span> and <span class=\"fl-inline\">3.2\\ \\mathrm{ps}</span>. Doubling the shift quadruples the delay, and reversing either shift leaves it unchanged. The derivative vanishes at <span class=\"fl-inline\">x_*</span> and the quadratic coefficient is positive, making this a local minimum.</p>",
    "heading": "Worked Example 14 - First- versus second-order change",
    "kind": "example"
   },
   {
    "body": "<p>If a broad opening admits many paths, contributions far from a stationary route possess rapidly varying phase and largely cancel. Near the stationary route, phase changes slowly and contributions reinforce. Narrowing the opening can remove many of the paths that formerly canceled one another. The remaining field can spread into directions that geometrical optics would call shadow. This is diffraction.</p><p>For a slit of width <i>a</i>, the first minimum for monochromatic light in the Fraunhofer regime obeys approximately</p><span class=\"fl-display\">\\sin \\theta _1=\\frac{\\lambda }a</span><p>This formula belongs to wave optics, not the ray model, but it quantifies the chapter's warning: smaller openings cause greater angular spread. If <i>a&gt;&gt;λ</i>, the central maximum is narrow and rays work well. If <i>a</i> is only a few wavelengths, geometrical optics fails conspicuously.</p>",
    "heading": "Apertures reveal the missing wave physics",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A <i>3.00 cm</i> radio wave passes through a <i>12.0 cm</i> slit. Estimate the first-minimum angle. What happens if the slit is narrowed to <i>6.00 cm</i>?</p><p><b>Calculation.</b> For <i>a=12.0 cm</i>,</p><span class=\"fl-display\">\\theta _1=\\sin ^{-1}(0.0300/0.120)=14.5^\\circ</span><p>For <i>a=6.00 cm</i>,</p><span class=\"fl-display\">\\theta _1=\\sin ^{-1}(0.0300/0.0600)=30.0^\\circ</span><p><b>Interpretation.</b> Halving the slit width approximately doubles the small-angle spread, and here the exact angle grows from <i>14.5°</i> to <i>30.0°</i>.</p><p><b>Reasonableness check.</b> As <i>a/λ</i> approaches one, spreading becomes broad; as <i>a/λ</i> grows, the ray limit returns.</p>",
    "heading": "Worked Example 15 - Narrower means wider",
    "kind": "example"
   },
   {
    "body": "<p>Why can closing a slit increase the signal at some off-axis detector positions?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> With a wide slit, many admitted contributions can cancel at that position because their phases span different directions. Closing part of the slit may remove contributions that caused cancellation. Total transmitted power usually falls, but intensity at a particular off-axis point can rise.</p>"
   },
   {
    "body": "<p>The elementary expression <i>t=∫ n ds/c</i> assumes a stationary medium characterized by a real scalar index at the frequency of interest. In a dispersive medium, <i>n</i> depends on frequency. Phase accumulation involves the phase index, while pulse or information timing requires group velocity and may be modified by absorption and reshaping. In an absorbing medium the index can be complex, and minimizing a simple real travel time is not a complete description. In anisotropic media, direction-dependent constitutive behavior replaces the scalar-index formula.</p><p>These qualifications do not make Fermat's principle useless. They identify the domain in which its elementary form is a controlled approximation and point toward broader variational formulations of wave propagation.</p>",
    "heading": "Scope of the optical-time form",
    "major": true
   },
   {
    "heading": "Worked example 15A - A reflected ray at a saddle",
    "kind": "example",
    "body": "<p>A source and receiver share the point <span class=\"fl-inline\">(0,h,0)</span> in air above a small concave mirror patch <span class=\"fl-inline\">y=x^2/(2R)</span>, with <span class=\"fl-inline\">R&gt;0</span>. The mirror is flat along <span class=\"fl-inline\">z</span>. A ray goes straight down to the vertex and returns along the normal. Must it be the shortest of the nearby reflected paths?</p><p><b>Solution.</b> Allow the reflection point to move to <span class=\"fl-inline\">(x,x^2/(2R),z)</span>. The two legs have equal length, so the round-trip path length <span class=\"fl-inline\">\\ell</span> satisfies</p><span class=\"fl-display\">\\frac{\\ell^2}{4}=x^2+z^2+\\left(h-\\frac{x^2}{2R}\\right)^2</span><span class=\"fl-display\">=h^2+(1-h/R)x^2+z^2+\\frac{x^4}{4R^2}.</span><p>There are no linear terms. Since <span class=\"fl-inline\">\\ell(0,0)=2h&gt;0</span>, both first derivatives of <span class=\"fl-inline\">\\ell</span> vanish at the vertex. This agrees with the law of reflection there.</p><p>Set <span class=\"fl-inline\">h=2R</span>. Small shifts in <span class=\"fl-inline\">x</span> shorten the path because the coefficient of <span class=\"fl-inline\">x^2</span> is negative. Shifts along <span class=\"fl-inline\">z</span> lengthen it. With a uniform light speed, the travel time has a saddle among these broken-line paths. The returning ray is stationary even though some neighboring trial paths take less time.</p>"
   },
   {
    "heading": "Self-check - When the quadratic term disappears",
    "kind": "check",
    "body": "<p>Move the same source and receiver to <span class=\"fl-inline\">h=R</span>. What type of stationary point is the vertex now? Would inspecting only the quadratic term along <span class=\"fl-inline\">x</span> settle the question?</p>",
    "answer": "<p>With <span class=\"fl-inline\">h=R</span> the quadratic term along <span class=\"fl-inline\">x</span> vanishes. Subtract the vertex value of the squared one-way length from its value at a nearby reflection point,</p><span class=\"fl-display\">\\frac{\\ell^2}{4}-R^2=z^2+\\frac{x^4}{4R^2}.</span><p>This is positive for every nonzero displacement. Since length is positive, the vertex is a strict minimum. Along <span class=\"fl-inline\">x</span> the first nonzero term is fourth order, which is why the zero second derivative alone leaves the question open.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "How it works: phase, amplitudes, and the ray limit",
  "page": 24,
  "groups": [
   {
    "body": "<p>For monochromatic angular frequency <i>ω=2π f</i>, a path with travel time <i>t</i> acquires phase</p><span class=\"fl-display\">\\phi =\\omega  t</span><p>up to path-independent and interaction-dependent phase terms. Represent its contribution by a complex amplitude</p><span class=\"fl-display\">A=\\rho e^{i\\phi }</span><p>Alternative indistinguishable ways of reaching the same detection outcome contribute amplitudes, which are added before taking the squared magnitude:</p><span class=\"fl-display\">P\\propto\\left|\\sum_j A_j\\right|^2</span><p>This differs fundamentally from adding classical probabilities. Phase-aligned amplitudes reinforce; oppositely directed ones cancel.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-26T-25-12.webp\" alt=\"Nearby stationary-phase contributions reinforce one another · near stationary phase rapidly varying phase · reinforcement                         cancellation\"></button><figcaption>Phase arrows cancel for rapidly changing times but align near a stationary optical path.</figcaption></figure><p>Near a stationary path, small path variations change travel time only to second order, so neighboring phase arrows point nearly together. Far from stationary behavior, a small path change causes a substantial phase change; successive arrows wind around and cancel. The result is a concentrated contribution around classical rays. This is the <b>stationary-phase</b> <b>mechanism</b> behind geometrical optics.</p><p>It is tempting to say a photon inspects paths and chooses the best one. That metaphor can guide intuition but is not a literal microscopic movie. Quantum theory assigns a total amplitude to the experimental alternatives. A photon is not assumed to travel along one secretly selected classical trajectory while consulting the rest.</p>",
    "heading": "Phase arrows for alternative paths",
    "major": true
   },
   {
    "body": "<p>For a large smooth mirror, regions near the specular stationary point add coherently. Remote regions generate rapidly rotating phase contributions whose net sum is small. Removing some remote mirror area can therefore change the specular signal only modestly. But an edge introduces diffraction, and deliberately patterned surfaces can control phases so that non-specular directions reinforce. The conclusion is not \"only one point reflects\"; rather, the coherent sum is organized around stationary phase in an ordinary mirror geometry.</p>",
    "heading": "Why mirror edges often matter little-and sometimes matter greatly",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> For light of vacuum wavelength <i>600 nm</i>, compare two paths whose optical path lengths differ by (i) <i>600 nm</i>, (ii) <i>300 nm</i>, and (iii) <i>150 nm</i>.</p><p><b>Calculation.</b> Phase difference is</p><span class=\"fl-display\">\\Delta\\phi =2\\pi\\frac{\\Delta\\mathcal L}{\\lambda _0}</span><p>Therefore the three phase differences are <i>2π</i>, <i>π</i>, and <i>π/2</i>, respectively.</p><p><b>Interpretation.</b> Equal amplitudes differing by one full cycle reinforce; those differing by half a cycle cancel; quarter-cycle contributions add at right angles.</p><p><b>Reasonableness check.</b> Phase must repeat whenever optical path increases by one vacuum wavelength, which the first result does.</p>",
    "heading": "Worked Example 16 - Phase sensitivity to a delay",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Near a stationary path, suppose optical path varies with transverse coordinate as</p><span class=\"fl-display\">\\mathcal L(x)=\\mathcal L_0+\\frac{x^2}{2R}</span><p>with <i>R=2.00 m</i> and <i>λ<sub>0</sub>=500 nm</i>. Estimate the magnitude of <i>x</i> at which the extra phase reaches <i>π</i>.</p><p><b>Calculation.</b> A phase change <i>π</i> corresponds to <i>ΔL=λ<sub>0</sub>/2</i>. Hence</p><span class=\"fl-display\">\\frac{x^2}{2R}=\\frac{\\lambda _0}2,\\quad  x=\\sqrt{R\\lambda _0}=\\sqrt{(2.00)(500\\times10^{-9})}=1.00\\ \\mathrm{mm}</span><p><b>Interpretation.</b> A millimetre-scale neighborhood contributes before phase rotates by half a cycle in this simplified geometry. As wavelength decreases, that neighborhood narrows like <i>√(λ<sub>0</sub>)</i>, sharpening the ray limit.</p><p><b>Reasonableness check.</b> Substitution gives <i>x<sup>2</sup>/(2R)=2.50×10<sup>−7</sup> m</i>, exactly half the wavelength.</p>",
    "heading": "Worked Example 17 - A coherence-width estimate",
    "kind": "example"
   },
   {
    "body": "<p>Does the stationary-phase explanation say that all nonstationary paths have zero amplitude individually?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Individual alternatives contribute amplitudes. Their phases vary rapidly across neighboring paths, so their vector sum is small through cancellation. The distinction between zero contribution and destructive summation is essential.</p>"
   },
   {
    "body": "<p>A classical electromagnetic field predicts intensity and interference patterns. A photon counter records discrete events whose long-run distribution follows the quantum probability calculated from amplitudes. At high flux, many events reconstruct the smooth classical intensity pattern. At low flux, events arrive one at a time yet eventually build the same interference structure when the experimental alternatives remain coherent.</p><p>Modern quantum electrodynamics is more precise than a statement that every arbitrary geometrical curve contributes an identical little arrow. Amplitudes include propagation factors, polarization, interactions with matter, boundary conditions, and normalization. The chapter's phase-arrow story is a powerful qualitative bridge, not a complete calculation rule for every optical system.</p>",
    "heading": "Classical fields and quantum events",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Two indistinguishable paths contribute <span class=\"fl-inline\">A_1=1/2</span> and <span class=\"fl-inline\">A_2=e^{i\\phi}/2</span> to a detector. Find the detection probabilities at <span class=\"fl-inline\">\\phi=0</span>, <span class=\"fl-inline\">\\pi/2</span> and <span class=\"fl-inline\">\\pi</span>.</p><p><b>Solution.</b> Add the amplitudes, then multiply the sum by its complex conjugate. The two diagonal products contribute <span class=\"fl-inline\">1/4</span> each. The remaining terms depend on both paths.</p><span class=\"fl-display\">A_1^*A_2+A_2^*A_1=\\frac{e^{i\\phi}+e^{-i\\phi}}4=\\frac{\\cos\\phi}2.</span><p>Combining the contributions gives</p><span class=\"fl-display\">P=\\left|\\frac12+\\frac12 e^{i\\phi }\\right|^2=\\frac12(1+\\cos \\phi )</span><p>The three probabilities are <span class=\"fl-inline\">1</span>, <span class=\"fl-inline\">1/2</span> and <span class=\"fl-inline\">0</span>. Only at the middle phase does the result equal the sum of the individual probabilities. The cosine bounds the total between zero and one for every phase in this setup.</p>",
    "heading": "Worked Example 18 - Amplitudes are not probabilities",
    "kind": "example"
   },
   {
    "body": "<p>How can light produce discrete detector clicks and still be governed by phase interference?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Discreteness describes individual detection outcomes. Phase governs the probability amplitude for where those outcomes occur. Repeating the experiment reveals an interference distribution even though each detection is localized.</p>"
   },
   {
    "body": "<p>A wavefront is a surface on which phase is constant. Write a monochromatic field locally in the form</p><span class=\"fl-display\">\\Psi(\\mathbf r,t)=A(\\mathbf r)\\cos [k_0S(\\mathbf r)-\\omega  t]</span><p>where <i>S</i> is an optical phase function and <i>k<sub>0</sub>=2π/λ<sub>0</sub></i>. In an isotropic medium, the gradient <i>grad S</i> points normal to constant-<i>S</i> wavefronts. Ray curves follow this normal direction. In the short-wavelength limit, the leading wave equation yields the eikonal relation</p><span class=\"fl-display\">|\\nabla S|=n(\\mathbf r)</span><p>The accumulated change in <i>S</i> along a ray is the optical path length. This supplies a second bridge between wave optics and Fermat's principle: wavefront normals follow paths that make the phase integral stationary. The amplitude <i>A</i> changes as neighboring rays spread or converge. Thus a ray diagram alone can describe direction and imaging geometry but cannot automatically predict brightness; one must also track amplitude, reflection losses, absorption, and the density of rays.</p><p>At a planar boundary, phase must match along the interface. Imagine successive incident wave crests striking two points on the surface. During the time one crest advances through medium 1, the transmitted crest advances through medium 2. The common distance along the boundary makes the tangential wavevector component continuous:</p><span class=\"fl-display\">k_1\\sin \\theta _1=k_2\\sin \\theta _2</span><p>Since <i>k<sub>i</sub>=n<sub>i</sub>ω/c</i> at a fixed frequency, Snell's law follows again. The variational derivation and the phase-matching derivation are not competing stories; they are two views of the same short-wavelength physics.</p>",
    "heading": "From wavefronts to rays",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A <span class=\"fl-inline\">10.0\\ \\mathrm{mm}</span> window of index <span class=\"fl-inline\">1.52</span> replaces an equal thickness of air at normal incidence. Take <span class=\"fl-inline\">n_{\\rm air}=1.00</span>, neglect dispersion and use <span class=\"fl-inline\">c=3.00\\times10^8\\ \\mathrm{m/s}</span>. Find the additional travel time.</p><p><b>Solution.</b> The geometric distance stays fixed. Subtract the optical length of the air that was removed.</p><span class=\"fl-display\">\\Delta\\mathcal L=(1.52-1.00)(0.0100\\ \\mathrm m)=5.20\\times10^{-3}\\ \\mathrm m</span><p>Since each travel time is the optical length divided by <span class=\"fl-inline\">c</span> in this model,</p><span class=\"fl-display\">\\Delta t=\\frac{\\Delta\\mathcal L}c=\\frac{5.20\\times10^{-3}}{3.00\\times10^8}=1.73\\times10^{-11}\\ \\mathrm s=17.3\\ \\mathrm{ps}</span><p>The beam remains undeviated. The delay is <span class=\"fl-inline\">0.52</span> times the <span class=\"fl-inline\">33.3\\ \\mathrm{ps}</span> vacuum transit time. For the envelope of a narrow pulse in dispersive glass one would instead need its group index.</p>",
    "heading": "Worked Example 19 - Extra delay through a window",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A coin lies <i>1.20 m</i> below the flat surface of water with <i>n=1.333</i>. Viewed from air near normal incidence, estimate its apparent depth.</p><p><b>Derivation.</b> For a ray reaching the surface a small horizontal distance <i>x</i> from the vertical, small-angle geometry gives <i>θ<sub>w</sub>≈ x/d</i>, where <i>d</i> is real depth. Backward extrapolation in air gives <i>θ<sub>a</sub>≈ x/d<sub>app</sub></i>. Snell's law at small angle is</p><span class=\"fl-display\">n_w\\theta _w\\approx  n_a\\theta _a</span><p>Thus</p><span class=\"fl-display\">d_{\\mathrm{app}}\\approx  d\\frac{n_a}{n_w}=1.20\\ \\mathrm m\\left(\\frac{1.000}{1.333}\\right)=0.900\\ \\mathrm m</span><p><b>Interpretation.</b> The coin appears <i>0.300 m</i> closer to the surface because the observer extrapolates refracted rays as straight.</p><p><b>Reasonableness check.</b> An object under water should appear shallower when viewed from air, so <i>d<sub>app</sub>&lt;d</i>, as found.</p>",
    "heading": "Worked Example 20 - Apparent depth at small angle",
    "kind": "example"
   },
   {
    "body": "<p>It helps to arrange the chapter's ideas as a hierarchy rather than a contest. At the first level, empirical ray laws state that rays are straight in uniform media, reflect at equal angles, and refract according to the sine law. At the second level, stationary optical time unifies those rules and predicts new relations among media and optical devices. At the third level, classical wave phase explains why broad families of rapidly changing paths cancel and why apertures cause diffraction. At the fourth level, quantum amplitudes predict discrete outcomes and their statistical interference.</p><p>Each level answers some questions efficiently. A surveyor aligning a mirror does not need a path integral. A designer estimating a diffraction-limited spot cannot stop at a ray trace. A single-photon experiment needs probability amplitudes, yet its macroscopic mirrors may still be positioned with geometrical optics. Scientific understanding often consists of knowing which description is controlled, what it leaves out, and how it emerges from a deeper one.</p>",
    "heading": "A hierarchy of descriptions",
    "major": true
   },
   {
    "heading": "Self-check · A second output",
    "kind": "check",
    "body": "<p>A second detector has amplitudes <span class=\"fl-inline\">1/2</span> and <span class=\"fl-inline\">-e^{i\\phi}/2</span> while the first has the amplitudes of Worked Example 18. What happens to the counts missing at the first detector at <span class=\"fl-inline\">\\phi=\\pi</span>?</p>",
    "answer": "<p>Reversing the relative sign reverses the cross term. The new output probability is</p><span class=\"fl-display\">P_2=\\left|\\frac{1-e^{i\\phi}}2\\right|^2=\\frac{1-\\cos\\phi}{2}.</span><p>At <span class=\"fl-inline\">\\phi=\\pi</span> it equals one while the first output probability vanishes. Adding <span class=\"fl-inline\">P_1=(1+\\cos\\phi)/2</span> gives <span class=\"fl-inline\">P_1+P_2=1</span> for every phase. The counts missing at the first detector go to the second.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 29,
  "groups": [
   {
    "heading": "Experiments and deeper investigations",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Place a semicircular acrylic block on polar paper and direct a narrow laser through its center so the curved entry face is normal to the beam. Vary the incidence angle at the flat face, measure incident and transmitted angles from the normal, and graph <i>sinθ<sub>1</sub></i> against <i>sinθ<sub>2</sub></i>. The slope estimates the index ratio. Include angular uncertainty, beam width, block alignment, and the distinction between a best-fit slope and any one ratio.</p>",
    "heading": "Investigation A - Test Snell's law",
    "major": true
   },
   {
    "body": "<p>Choose two points above a horizontal line representing a mirror. Measure total broken-path length through many candidate reflection points. Plot length against contact position. Independently reflect one endpoint and use a straightedge to predict the minimum. Near the minimum, test whether equal positive and negative displacements change length approximately quadratically.</p>",
    "heading": "Investigation B - Reflection as a stationary path",
    "major": true
   },
   {
    "body": "<p>A safe classroom demonstration may use a transparent tank with a controlled sugar-concentration gradient rather than a dangerous hot surface. Send a laser nearly horizontally through the graded solution and photograph its path with a small amount of scatterer. Measure curvature and relate its direction to the index gradient. Do not stare into a laser or place reflective jewelry in the beam path.</p>",
    "heading": "Investigation C - A thermal gradient and a curved beam",
    "major": true
   },
   {
    "body": "<p>Illuminate adjustable slits with a laser of known wavelength. At fixed screen distance <i>L</i>, measure the central-maximum width <i>w</i>. For small angle, <i>w≈2Lλ/a</i>. Test whether <i>w</i> is proportional to <i>1/a</i>. The experiment shows precisely where \"light travels in straight lines\" becomes an inadequate approximation.</p>",
    "heading": "Investigation D - Single-slit spreading",
    "major": true
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 30,
  "groups": [
   {
    "body": "<ul><li>1 <b>\"Least time means the globally shortest time among every imaginable curve.\"</b> The correct condition is stationary time among nearby allowed paths for a specified boundary-value problem.</li><li>2 <b>\"Light knows the destination and makes a conscious choice.\"</b> Variational language summarizes the result. Wave or quantum amplitudes provide the dynamical account.</li><li>3 <b>\"Angles in Snell's law are measured from the surface.\"</b> Standard optical angles are measured from the normal.</li><li>4 <b>\"A larger index means light has a larger phase speed.\"</b> In the elementary transparent-medium model, <i>v=c/n</i>, so larger <i>n</i> means smaller phase speed.</li><li>5 <b>\"Frequency falls when light enters glass.\"</b> At a stationary interface frequency stays fixed; wavelength and phase speed change.</li><li>6 <b>\"A ray always bends at an interface.\"</b> At normal incidence its direction is unchanged, though other wave properties may change.</li><li>7 <b>\"Reflection law determines how bright the reflection is.\"</b> It determines direction. Fresnel coefficients and losses determine amplitude and power fractions.</li><li>8 <b>\"A plane-parallel slab leaves the ray completely unchanged.\"</b> The emerging ray is parallel but generally laterally shifted and delayed.</li><li>9 <b>\"A mirage is reflection from a wet road.\"</b> It is usually curved refraction through a vertical index gradient.</li><li>10 <b>\"The apparent setting Sun is at its unrefracted geometric position.\"</b> Atmospheric bending generally raises its apparent position near the horizon.</li><li>11 <b>\"A focus exists because one ray wins a race.\"</b> Strong focusing requires a family of contributions with matched optical phase.</li><li>12 <b>\"All paths away from a stationary ray contribute nothing.\"</b> Their amplitudes largely cancel when summed because phase varies quickly.</li><li>13 <b>\"A narrower slit makes a narrower beam.\"</b> Diffraction makes the angular distribution wider as the slit narrows.</li><li>14 <b>\"A photon follows one definite classical path through the apparatus.\"</b> Standard quantum theory predicts amplitudes for alternatives; a hidden classical trajectory is not part of the ordinary calculation.</li><li>15 <b>\"Refractive index is one constant for every wavelength.\"</b> Real media are dispersive, so index normally depends on wavelength or frequency.</li><li>16 <b>\"Reciprocity is unconditional.\"</b> Simple reversal assumes reciprocal, stationary, linear optical conditions.</li><li>17 <b>\"Geometrical optics is false because diffraction exists.\"</b> It is an approximation whose errors become small when wavelength is much smaller than relevant dimensions.</li><li>18 <b>\"Equal optical path always means equal geometrical distance.\"</b> High-index material contributes more optical path per unit geometrical length.</li></ul>",
    "heading": "Misconceptions and repairs"
   },
   {
    "body": "<ul><li>Light occupies one portion of the electromagnetic spectrum; the named spectral bands have conventional, overlapping borders.</li><li>Geometrical optics applies when wavelength and quantum granularity can be neglected for the apparatus and measurement.</li><li>In uniform isotropic media, rays are straight. At a plane mirror, <i>θ<sub>i</sub>=θ<sub>r</sub></i>.</li><li>Refraction obeys <i>n<sub>1</sub>sinθ<sub>1</sub>=n<sub>2</sub>sinθ<sub>2</sub></i>, with <i>n=c/v</i> in the elementary model.</li><li>Optical path length is <i>L=∫ n ds</i>, and travel time is <i>t=L/c</i> for stationary nondispersive media.</li><li>Fermat's precise principle is <i>δL=0</i>: a physical ray has stationary, not necessarily globally least, optical time.</li><li>An image-point construction turns the reflected broken path into a straight-line minimum and yields equal angles.</li><li>Varying the interface crossing point yields Snell's law.</li><li>Reciprocal systems permit ray reversal. A parallel slab gives a parallel, laterally shifted emerging ray.</li><li>Graded-index media bend rays continuously toward larger index; this underlies atmospheric refraction and mirages.</li><li>Equal optical time or phase across a family of rays is the foundation of focusing. Ellipses join two finite foci; parabolas connect a finite focus with a plane wave.</li><li>Relative indices compose because each medium has an absolute index: <i>n<sub>ij</sub>=n<sub>j</sub>/n<sub>i</sub></i>.</li><li>A small aperture produces diffraction, exposing the limit of the ray description.</li><li>Quantum amplitudes add before probabilities are formed. Rapidly varying phases cancel; paths near stationary phase reinforce and generate classical rays.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "body": "<p>Vacuum wave relation:</p><span class=\"fl-display\">c=\\lambda _0f</span><p>Photon energy:</p><span class=\"fl-display\">E=hf=\\frac{hc}{\\lambda _0}</span><p>Index, phase speed, and wavelength:</p><span class=\"fl-display\">n=\\frac cv,\\quad  v=\\frac cn,\\quad \\lambda =\\frac{\\lambda _0}n</span><p>Reflection:</p><span class=\"fl-display\">\\theta _i=\\theta _r</span><p>Snell's law:</p><span class=\"fl-display\">n_1\\sin \\theta _1=n_2\\sin \\theta _2</span><p>Relative index:</p><span class=\"fl-display\">n_{ij}=\\frac{v_i}{v_j}=\\frac{n_j}{n_i}</span><p>Critical angle, for <i>n<sub>1</sub>&gt;n<sub>2</sub></i>:</p><span class=\"fl-display\">\\theta _c=\\sin ^{-1}\\left(\\frac{n_2}{n_1}\\right)</span><p>Optical path and travel time:</p><span class=\"fl-display\">\\mathcal L=\\int n\\,ds,\\quad  t=\\frac{\\mathcal L}c</span><p>Fermat's stationary condition:</p><span class=\"fl-display\">\\delta \\mathcal L=0</span><p>Plane-parallel slab shift:</p><span class=\"fl-display\">s=d\\frac{\\sin (i-r)}{\\cos  r}</span><p>Single-slit first minimum:</p><span class=\"fl-display\">\\sin \\theta _1\\approx \\frac{\\lambda }a</span><p>Phase from optical path:</p><span class=\"fl-display\">\\phi =\\frac{2\\pi}{\\lambda _0}\\mathcal L=\\omega  t</span><p>Amplitude rule:</p><span class=\"fl-display\">P\\propto\\left|\\sum_j A_j\\right|^2</span><p>Ellipse and parabola properties:</p><span class=\"fl-display\">r_1+r_2=\\text{constant},\\quad \\text{distance to focus}=\\text{distance to directrix}</span>",
    "heading": "Formula sheet"
   },
   {
    "body": "<p><b>Amplitude:</b> A generally complex quantity whose squared magnitude contributes to a quantum probability or, in wave optics, whose magnitude and phase describe a field.</p><p><b>Critical angle:</b> The incidence angle in a higher-index medium for which the refracted ray would be tangent to the boundary.</p><p><b>Diffraction:</b> Spreading and interference caused when waves encounter finite apertures, edges, or structures comparable with wavelength.</p><p><b>Dispersion:</b> Dependence of refractive index and phase speed on frequency or wavelength.</p><p><b>Electromagnetic spectrum:</b> The continuous family of electromagnetic radiation classified by frequency, wavelength, energy, or usage.</p><p><b>Fermat's principle:</b> The statement that physical ray paths make optical time stationary under small allowed path variations.</p><p><b>Geometrical optics:</b> The short-wavelength approximation that organizes propagation into rays.</p><p><b>Group velocity:</b> The speed associated with an envelope or pulse in a dispersive medium, subject to careful interpretation in strongly absorbing regions.</p><p><b>Index gradient:</b> Spatial variation of refractive index that can bend a ray continuously.</p><p><b>Inferior mirage:</b> An apparent image below an object, commonly produced by index decreasing toward a hot surface.</p><p><b>Law of reflection:</b> Equality of incidence and reflection angles measured from the normal.</p><p><b>Optical path length:</b> The index-weighted path <i>∫ n ds</i>, equal to <i>ct</i> under the elementary assumptions.</p><p><b>Phase:</b> The cyclic angle locating an oscillation within its period; phase differences control interference.</p><p><b>Phase index:</b> The refractive index relating phase velocity to <i>c</i>.</p><p><b>Ray:</b> A curve representing propagation direction in the geometrical-optics approximation.</p><p><b>Reciprocity:</b> Under suitable stationary reciprocal conditions, the ability to reverse an optical route.</p><p><b>Refraction:</b> Change of propagation direction caused by a change in wave speed or index across a boundary or gradient.</p><p><b>Refractive index:</b> In the simplest transparent isotropic case, <i>n=c/v</i>, with <i>v</i> the phase velocity.</p><p><b>Snell's law:</b> The interface relation <i>n<sub>1</sub>sinθ<sub>1</sub>=n<sub>2</sub>sinθ<sub>2</sub></i>.</p><p><b>Stationary phase:</b> A region where phase changes only to second order under small variation, allowing neighboring amplitudes to reinforce.</p><p><b>Total internal reflection:</b> Reflection when incidence from higher to lower index exceeds the critical angle, leaving no far-field propagating transmitted ray in the ideal lossless model.</p><p><b>Virtual image:</b> An apparent source location obtained by backward extension of rays, with no physical convergence there.</p><p><b>Wavefront:</b> A surface of equal phase; in an isotropic medium a ray is normal to it.</p>",
    "heading": "Glossary"
   }
  ]
 }
]);
