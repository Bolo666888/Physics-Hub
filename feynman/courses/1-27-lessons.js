Feynman.add('1-27', 'lessons', [
 {
  "id": "1",
  "title": "Introduction",
  "page": 6,
  "groups": [
   {
    "body": "<p>At an elementary level, a handful of ray rules predicts approximate image position and size. At a professional design level, an optical system may contain dozens of curved, aspheric, diffractive, or gradient-index surfaces. The governing principles are still refraction, reflection, and propagation, but performance depends on tracing many rays and wavelengths through each surface. Modern computers make this repeated calculation natural. Optimization can vary curvatures, thicknesses, glasses, spacings, and stops to reduce a chosen merit function.</p><p>No new fundamental force is introduced by lens design. The complexity is organizational. Hamilton's advanced formulation of geometrical optics is historically important because its mathematical structure parallels analytical mechanics; the optical action and mechanical action share a variational form. That deeper connection lies beyond elementary imaging, but it reminds us that rays are not merely lines drawn with a ruler: they are stationary paths of optical phase or travel time.</p><p>Geometrical optics works best when optical features and propagation distances are large compared with wavelength, interfaces vary smoothly over a wavelength, and the question does not depend on interference, diffraction, or polarization. The approximation may give an excellent centroid of a focused spot while failing to predict the spot's finite width.</p><p>It helps to view optical modeling as a hierarchy. Gaussian optics keeps only first-order terms and answers where an image lies and how large it is. Finite ray tracing retains full surface geometry and predicts geometrical aberration. Scalar diffraction adds wave phase and finite-aperture spreading when polarization is unimportant. Vector electromagnetic theory is needed for structures comparable with wavelength, strong polarization coupling, evanescent fields, or material anisotropy. No layer is \"more scientific\" merely because it is harder; the appropriate layer is the simplest one that controls the requested observable within tolerance. A focal-length estimate for a classroom lens rarely needs Maxwell-field simulation, whereas a nanostructured optic cannot be certified by two paraxial construction rays.</p><p>Approximation also differs from error. A paraxial calculation can be exactly correct within its stated first-order model while differing from a measured marginal-ray focus. The discrepancy measures model scope, not careless algebra. Conversely, using an elaborate solver does not remove measurement uncertainty or uncertain material data. Good practice records the model, inputs, wavelength, aperture, and coordinate convention so another person can reproduce both the prediction and its limitations.</p>",
    "heading": "Two levels of geometrical optics",
    "major": true
   },
   {
    "body": "<p>Let a right triangle have long horizontal side <i>d</i>, small altitude <i>h</i>, and hypotenuse</p><span class=\"fl-display\">s=\\sqrt{d^2+h^2}</span><p>The excess diagonal distance is <i>Δ=s-d</i>. Rationalizing gives an exact expression:</p><span class=\"fl-display\">\\Delta=\\frac{s^2-d^2}{s+d}=\\frac{h^2}{s+d}</span><p>When <i>h&lt;&lt; d</i>, both <i>s</i> and <i>d</i> are nearly equal, so</p><span class=\"fl-display\">\\Delta\\approx \\frac{h^2}{2d}\\approx \\frac{h^2}{2s}</span><p>The same result follows from the binomial expansion</p><span class=\"fl-display\">\\sqrt{d^2+h^2}=d\\sqrt{1+(h/d)^2}\\approx  d+\\frac{h^2}{2d}-\\frac{h^4}{8d^3}+\\cdots</span><p>The neglected leading correction is <i>-h<sup>4</sup>/(8d<sup>3</sup>)</i>. The approximation is second order in the ray height because upward and downward displacements of equal magnitude have the same path excess. This compact geometry underlies the paraxial travel-time derivation for a spherical surface.</p>",
    "heading": "The small-height path formula",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A straight ray in a uniform medium spans a base <span class=\"fl-inline\">d=0.800\\,\\mathrm m</span> and a transverse offset <span class=\"fl-inline\">h=0.0400\\,\\mathrm m</span>. Compare the path excess over the base with <span class=\"fl-inline\">h^2/(2d)</span>.</p><p><b>Solution.</b> Use the Pythagorean theorem for the diagonal <span class=\"fl-inline\">s</span>.</p><span class=\"fl-display\">s=\\sqrt{(0.800)^2+(0.0400)^2}=0.800999\\ \\mathrm m</span><p>The difference of squares <span class=\"fl-inline\">s^2-d^2=h^2</span> lets us calculate the small excess as <span class=\"fl-inline\">h^2/(s+d)</span> without subtracting rounded lengths. With the unrounded diagonal this gives</p><span class=\"fl-display\">\\Delta_{\\mathrm{exact}}=s-d=9.994\\times10^{-4}\\ \\mathrm m</span><p>Since <span class=\"fl-inline\">h/d=0.050</span>, replace <span class=\"fl-inline\">s+d</span> by <span class=\"fl-inline\">2d</span> to leading order.</p><span class=\"fl-display\">\\Delta_{\\mathrm{approx}}=\\frac{(0.0400)^2}{2(0.800)}=1.000\\times10^{-3}\\ \\mathrm m</span><p>The estimate is a little high because its denominator is smaller. The relative excess of the estimate over the exact result is <span class=\"fl-inline\">(s-d)/(2d)\\simeq6.25\\times10^{-4}</span>, about <span class=\"fl-inline\">0.0625\\%</span>. Doubling the height at fixed base should approximately quadruple the path excess.</p>",
    "heading": "Worked Example 1 - Accuracy of the path-excess approximation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Compare the optical path lengths of <i>0.300 m</i> in air with <i>0.200 m</i> in glass of index <i>1.50</i>, and <i>0.610 m</i> entirely in air. Take <i>n<sub>air</sub>=1.00</i>.</p><p><b>Assumptions.</b> Indices are uniform and quoted for one wavelength.</p><p><b>Calculation.</b> Optical path length is <i>OPL=Σ<sub>i</sub> n<sub>i</sub>ℓ<sub>i</sub></i>. The mixed route has</p><span class=\"fl-display\">\\mathrm{OPL}_A=(1.00)(0.300)+(1.50)(0.200)=0.600\\ \\mathrm m</span><p>The all-air route has</p><span class=\"fl-display\">\\mathrm{OPL}_B=(1.00)(0.610)=0.610\\ \\mathrm m</span><p>Travel time is <i>OPL/c</i>, so route A is shorter in time by</p><span class=\"fl-display\">\\Delta t=\\frac{0.0100\\ \\mathrm m}{2.99792458\\times10^8\\ \\mathrm{m\\,s^{-1}}}=33.4\\ \\mathrm{ps}</span><p><b>Interpretation.</b> A shorter geometric distance is not automatically a shorter travel time; refractive index weights distance.</p><p><b>Reasonableness check.</b> Ten millimetres of vacuum-equivalent optical path corresponds to roughly <i>10<sup>−2</sup>/(3×10<sup>8</sup>)≈3.3×10<sup>−11</sup> s</i>.</p>",
    "heading": "Worked Example 2 - Optical path versus geometric path",
    "kind": "example"
   },
   {
    "body": "<p>If ray tracing predicts a point image, must the physical image be a mathematical point?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p>A point in geometrical optics still produces a diffraction pattern through a finite aperture. For a circular, uniformly illuminated opening the first dark ring has small angular radius <span class=\"fl-inline\">\\theta_1\\simeq1.22\\lambda/D</span>. At a lens's focal plane its radius is</p><span class=\"fl-display\">r_1\\simeq f\\theta_1=1.22\\lambda\\frac fD.</span><p>For example, at <span class=\"fl-inline\">f/D=4</span> and <span class=\"fl-inline\">\\lambda=500\\,\\mathrm{nm}</span> this is <span class=\"fl-inline\">2.44\\,\\mu\\mathrm m</span>. The central spot has finite size even in a perfectly corrected lens.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The focal length of a spherical surface",
  "page": 9,
  "groups": [
   {
    "body": "<p>Place an object point <i>O</i> in medium <i>n<sub>1</sub></i> and a desired image point <i>O'</i> in medium <i>n<sub>2</sub></i>. For every ray crossing the boundary at a point <i>P</i> to arrive with the same phase, the optical path</p><span class=\"fl-display\">\\mathrm{OPL}(P)=n_1OP+n_2PO'</span><p>must be stationary with respect to small changes in <i>P</i>. An exactly equal path for all admitted rays is a stronger sufficient condition for perfect point-to-point imaging. The required boundary is generally a Cartesian oval, not a sphere. For an object at infinity, special conic sections appear. Spheres are used because they are comparatively easy to manufacture and test, not because they give exact finite-aperture imaging.</p><p>Near the axis, a sphere approximates the required surface to low order. Rays whose heights and angles are small enough for <i>sinθ≈tanθ≈θ</i> are <b>paraxial</b>. The size of \"small enough\" depends on the allowed image error.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-27T-09-13.webp\" alt=\"A spherical boundary maps object rays toward an image object · image\"></button><figcaption>A paraxial ray crosses a spherical boundary; object, vertex, center, image, height, and signed distances are labeled.</figcaption></figure>",
    "heading": "Point-to-point refraction and stationary optical path",
    "major": true
   },
   {
    "body": "<p>Let a ray meet a spherical surface at height <i>h</i>. Relative to the axial route, the incident geometric path is longer by approximately <i>h<sup>2</sup>/(2s)</i>, and the outgoing path is longer by <i>h<sup>2</sup>/(2s')</i>. These contributions are weighted by <i>n<sub>1</sub></i> and <i>n<sub>2</sub></i>. The sag of a sphere near its vertex is approximately <i>h<sup>2</sup>/(2R)</i>. Replacing incident medium with outgoing medium across that sag changes optical path by <i>(n<sub>2</sub>-n<sub>1</sub>)h<sup>2</sup>/(2R)</i>. Equalizing the second-order optical paths gives</p><span class=\"fl-display\">\\frac{n_1h^2}{2s}+\\frac{n_2h^2}{2s'}=\\frac{(n_2-n_1)h^2}{2R}</span><p>Canceling the common factor yields</p><span class=\"fl-display\">\\frac{n_1}s+\\frac{n_2}{s'}=\\frac{n_2-n_1}R</span><p>The same relation follows from Snell's law after replacing small sines by their angles. The travel-time derivation emphasizes why focusing is an optical-path condition; the angular derivation is often easier for sequential ray tracing.</p>",
    "heading": "Derivation of the spherical-surface equation",
    "major": true
   },
   {
    "body": "<p>With the object at infinity, incident rays are parallel and <i>s→∞</i>. The rear focal length is</p><span class=\"fl-display\">f'=\\frac{n_2R}{n_2-n_1}</span><p>With the desired outgoing beam parallel, <i>s'→∞</i>, so the front focal distance is</p><span class=\"fl-display\">f=\\frac{n_1R}{n_2-n_1}</span><p>Therefore,</p><span class=\"fl-display\">\\frac{f'}{n_2}=\\frac f{n_1}=\\frac R{n_2-n_1}</span><p>The two focal distances need not be equal when the first and last media differ. Optical reciprocity means a valid ray path can be traversed in reverse, with the roles of object and image exchanged. Reciprocity does not mean that signed distances remain numerically identical under an unchanged coordinate description.</p>",
    "heading": "Focal lengths and reciprocity",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Parallel rays in air enter glass of index <span class=\"fl-inline\">1.60</span> through a convex spherical surface with <span class=\"fl-inline\">R=+90.0\\ \\mathrm{mm}</span>. Find the paraxial rear focal distance from the vertex.</p><p><b>Solution.</b> For a single spherical boundary between uniform media use</p><span class=\"fl-display\">\\frac{n_1}{s}+\\frac{n_2}{s'}=\\frac{n_2-n_1}{R}.</span><p>A parallel incident bundle corresponds to <span class=\"fl-inline\">1/s=0</span>. The outgoing rays converge at <span class=\"fl-inline\">s'=f'</span>, so the material on the image side sets the numerator.</p><span class=\"fl-display\">f'=\\frac{n_2R}{n_2-n_1}=\\frac{(1.60)(90.0\\ \\mathrm{mm})}{1.60-1.00}=240\\ \\mathrm{mm}</span><p>The positive result places a real focus inside the glass. As the two indices approach equality the power tends to zero and the focal distance grows without bound.</p>",
    "heading": "Worked Example 3 - Rear focus of a spherical air-glass surface",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An object in air is <i>s=300 mm</i> left of a spherical glass surface with <i>n<sub>2</sub>=1.50</i> and <i>R=+100 mm</i>. Locate the paraxial image.</p><p><b>Solution.</b> Each object ray arrives diverging from the source. The surface has to cancel this divergence before it can produce a real focus. In the paraxial equation with millimeters as the length unit,</p><span class=\"fl-display\">\\frac{1.00}{300}+\\frac{1.50}{s'}=\\frac{0.50}{100}</span><p>subtract the incident term from the surface power to obtain the outgoing convergence.</p><span class=\"fl-display\">\\frac{1.50}{s'}=0.00500-0.003333=0.001667\\ \\mathrm{mm}^{-1}</span><p>Divide <span class=\"fl-inline\">1.50</span> by this positive result.</p><span class=\"fl-display\">s'=900\\ \\mathrm{mm}</span><p>The image is real. Parallel incident rays would focus <span class=\"fl-inline\">300\\ \\mathrm{mm}</span> inside the glass. Starting with a diverging bundle moves the intersection farther from the surface, consistent with the calculated <span class=\"fl-inline\">900\\ \\mathrm{mm}</span>.</p>",
    "heading": "Worked Example 4 - Finite conjugates at one refracting surface",
    "kind": "example"
   },
   {
    "body": "<p>If a calculation gives <i>s'&lt;0</i>, outgoing rays do not meet on the right. Their backward extensions meet on the left, so the image is virtual. A screen placed at a virtual-image point does not capture a focused spot.</p><p>For a plane boundary, <i>R→∞</i>, and</p><span class=\"fl-display\">\\frac{n_1}s+\\frac{n_2}{s'}=0,\\quad  s'=-\\frac{n_2}{n_1}s</span><p>An object in water viewed from air has <i>n<sub>1</sub>≈1.33</i> and <i>n<sub>2</sub>≈1.00</i>, so the virtual image depth is about <i>0.75</i> of the real depth. This is a paraxial result; looking at a steep angle introduces distortion.</p>",
    "heading": "Virtual images and a plane interface",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A marker is <i>1.80 m</i> below a flat water surface. Find its paraxial apparent depth for an observer in air, using <i>n<sub>water</sub>=1.333</i>.</p><p><b>Calculation.</b> Treat light as traveling from water to air:</p><span class=\"fl-display\">s'=-\\frac{1.000}{1.333}(1.80\\ \\mathrm m)=-1.35\\ \\mathrm m</span><p><b>Interpretation.</b> The negative sign places the virtual image on the object side of the interface, <i>1.35 m</i> below the surface. The bottom appears shallower.</p><p><b>Reasonableness check.</b> The apparent depth must be less than <i>1.80 m</i>, and <i>1.80/1.333≈1.35</i>.</p>",
    "heading": "Worked Example 5 - Apparent depth of a submerged marker",
    "kind": "example"
   },
   {
    "body": "<p>Under the signed convention above, formal substitution <i>n<sub>2</sub>=-n<sub>1</sub></i> into the spherical-surface relation reproduces reflection. For a concave mirror whose center and real image lie to the left, <i>R&lt;0</i> and <i>s'&lt;0</i>. Defining positive mirror distances <i>p=s</i>, <i>q=-s'</i>, and <i>R<sub>m</sub>=-R</i> gives the familiar form</p><span class=\"fl-display\">\\frac1p+\\frac1q=\\frac2{R_m}=\\frac1{f_m}</span><p>The negative-index device is algebraic shorthand, not a claim that an ordinary mirror contains a bulk material of refractive index <i>-1</i>. Modern metamaterials can exhibit negative effective refraction in restricted regimes, but that is a different physical statement.</p>",
    "heading": "Reflection as a related limiting rule",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> An object in air is <i>40.0 mm</i> left of a glass surface with <i>n<sub>2</sub>=1.50</i> and <i>R=+80.0 mm</i>. Find the image position.</p><p><b>Solution.</b> The front focal distance for incidence from air is <span class=\"fl-inline\">R/(1.50-1)=160\\ \\mathrm{mm}</span>. This object is much closer, so its incident divergence exceeds the power available from the surface. Substitute in the same signed equation as for a real image.</p><span class=\"fl-display\">\\frac{1.00}{40.0}+\\frac{1.50}{s'}=\\frac{0.50}{80.0}</span><p>The outgoing term must be negative.</p><span class=\"fl-display\">\\frac{1.50}{s'}=0.00625-0.0250=-0.01875\\ \\mathrm{mm}^{-1}</span><p>Solving for the distance gives</p><span class=\"fl-display\">s'=-80.0\\ \\mathrm{mm}</span><p>The actual transmitted rays diverge in the glass. Their backward extensions meet <span class=\"fl-inline\">80.0\\ \\mathrm{mm}</span> to the left of the surface. This point is a virtual image.</p>",
    "heading": "Worked Example 6 - A virtual image from a convex refracting surface",
    "kind": "example"
   },
   {
    "body": "<p>Does a negative image distance mean the equation failed?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. It encodes a virtual image on the side opposite the convention's positive image direction. The ray diagram should show diverging actual rays and converging backward extensions.</p>"
   },
   {
    "heading": "Self-check · Two unequal focal distances",
    "kind": "check",
    "body": "<p>Use the surface of Worked Example 3, separating air and glass of index <span class=\"fl-inline\">1.60</span> with radius <span class=\"fl-inline\">+90.0\\ \\mathrm{mm}</span>. Where should a point source in air be placed to make the outgoing rays parallel? Why is that distance different from <span class=\"fl-inline\">240\\ \\mathrm{mm}</span>?</p>",
    "answer": "<p>Set <span class=\"fl-inline\">1/s'=0</span> instead of <span class=\"fl-inline\">1/s=0</span>. The remaining numerator is now the air index.</p><span class=\"fl-display\">s=\\frac{(1.00)(90.0\\ \\mathrm{mm})}{1.60-1.00}=150\\ \\mathrm{mm}.</span><p>Place the source that far to the left. The two focal distances differ in the ratio <span class=\"fl-inline\">n_2/n_1=1.60</span> because the boundary has different media on its two sides.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "The focal length of a lens",
  "page": 13,
  "groups": [
   {
    "body": "<p>A lens normally has at least two refracting surfaces. The image predicted by the first surface becomes the object for the second. If the first surface sends rays toward a point beyond the second surface, that point is a virtual object for the second surface: the rays arrive converging, so its object distance is negative under our convention. This sequential procedure scales to any number of surfaces. A computer implementation stores ray height and direction, intersects the next surface, applies Snell's law, and repeats.</p><p>The surface equation</p><span class=\"fl-display\">\\frac{n_1}s+\\frac{n_2}{s'}=\\frac{n_2-n_1}R</span><p>is therefore more useful than a special air-to-glass formula. At each surface, the local incident direction and vertex set the signs.</p>",
    "heading": "Successive surfaces",
    "major": true
   },
   {
    "body": "<p><b>Eliminate the intermediate image.</b> A thin lens of index <span class=\"fl-inline\">n_\\ell</span> is surrounded on both sides by a medium of index <span class=\"fl-inline\">n_m</span>. Write <span class=\"fl-inline\">s</span> for the object distance, <span class=\"fl-inline\">s'_1</span> for the first image distance and <span class=\"fl-inline\">s'</span> for the final image distance. With negligible thickness, <span class=\"fl-inline\">s_2=-s'_1</span>. The two signed surface relations are</p><span class=\"fl-display\">\\frac{n_m}{s}+\\frac{n_\\ell}{s'_1}=\\frac{n_\\ell-n_m}{R_1},</span><span class=\"fl-display\">-\\frac{n_\\ell}{s'_1}+\\frac{n_m}{s'}=\\frac{n_m-n_\\ell}{R_2}.</span><p>Add them. The two terms involving the intermediate image cancel. For parallel incident rays <span class=\"fl-inline\">1/s=0</span> and <span class=\"fl-inline\">s'=f</span>. Divide by <span class=\"fl-inline\">n_m</span> to obtain</p><span class=\"fl-display\">\\frac1f=\\left(\\frac{n_\\ell}{n_m}-1\\right)\\left(\\frac1{R_1}-\\frac1{R_2}\\right)</span><p>This is the thin-lens maker relation. For light incident from the left, a biconvex lens has <span class=\"fl-inline\">R_1&gt;0</span> and <span class=\"fl-inline\">R_2&lt;0</span>. It converges rays when <span class=\"fl-inline\">n_\\ell&gt;n_m</span>. A biconcave lens with the same index contrast diverges them. Reversing either lens replaces <span class=\"fl-inline\">(R_1,R_2)</span> by <span class=\"fl-inline\">(-R_2,-R_1)</span>, which keeps the curvature difference unchanged.</p><p>The calculation assumes paraxial rays, spherical surfaces and homogeneous isotropic media at a specified wavelength. The center thickness must be negligible on the scale of the radii and relevant conjugate distances. Finite thickness can change the power and move the principal planes. Variation of <span class=\"fl-inline\">n_\\ell</span> with wavelength changes the focus even for a thin lens.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-27T-14-18.webp\" alt=\"Three principal rays locate a thin-lens image · image\"></button><figcaption>A converging and a diverging thin lens show three principal paraxial rays, focal points, and real or virtual image construction.</figcaption></figure>",
    "heading": "Thin-lens maker relation",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A thin glass lens in air has <span class=\"fl-inline\">n_\\ell=1.520</span>, <span class=\"fl-inline\">R_1=+120\\,\\mathrm{mm}</span> and <span class=\"fl-inline\">R_2=-80.0\\,\\mathrm{mm}</span>. Find the focal length and power.</p><p><b>Solution.</b> Set the air index to one. Keep both radii in millimetres for the initial calculation.</p><span class=\"fl-display\">\\frac1f=(1.520-1)\\left(\\frac1{120}-\\frac1{-80.0}\\right)\\ \\mathrm{mm}^{-1}</span><p>The negative second radius makes its contribution add to the first.</p><span class=\"fl-display\">0.008333+0.01250=0.020833\\ \\mathrm{mm}^{-1}</span><p>Multiplying by the index contrast <span class=\"fl-inline\">0.520</span> and taking the reciprocal gives</p><span class=\"fl-display\">\\frac1f=0.010833\\ \\mathrm{mm}^{-1},\\quad  f=92.3\\ \\mathrm{mm}</span><p>Convert <span class=\"fl-inline\">92.3\\,\\mathrm{mm}</span> to <span class=\"fl-inline\">0.0923\\,\\mathrm m</span> before calculating the air power in diopters.</p><span class=\"fl-display\">P=\\frac1{0.0923\\ \\mathrm m}=+10.8\\ \\mathrm D</span><p>The positive sign agrees with convergence. Setting the glass index equal to the air index would remove the refraction and make the power zero.</p>",
    "heading": "Worked Example 7 - Lens maker calculation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Immerse the same lens, with index <span class=\"fl-inline\">1.520</span> and radii <span class=\"fl-inline\">+120\\,\\mathrm{mm}</span> and <span class=\"fl-inline\">-80.0\\,\\mathrm{mm}</span>, in a liquid of index <span class=\"fl-inline\">1.330</span>. Find its new focal length.</p><p><b>Solution.</b> The curvature factor stays at <span class=\"fl-inline\">0.020833\\,\\mathrm{mm^{-1}}</span>. The relative index is <span class=\"fl-inline\">1.520/1.330\\simeq1.14286</span>, so the factor multiplying that curvature is now <span class=\"fl-inline\">0.14286</span>.</p><span class=\"fl-display\">\\frac1f=(0.14286)(0.020833\\ \\mathrm{mm}^{-1})=0.002976\\ \\mathrm{mm}^{-1}</span><p>Inverting gives</p><span class=\"fl-display\">f=336\\ \\mathrm{mm}</span><p>The focal length grows by the ratio <span class=\"fl-inline\">0.520/0.14286\\simeq3.64</span> from the air value of <span class=\"fl-inline\">92.3\\,\\mathrm{mm}</span>. As the indices approach equality the focal length grows without bound because a ray crosses each surface without changing direction.</p>",
    "heading": "Worked Example 8 - Immersion changes focal length",
    "kind": "example"
   },
   {
    "body": "<p>Once focal length is known for a thin lens surrounded by the same medium on both sides, the conjugate relation is</p><span class=\"fl-display\">\\frac1s+\\frac1{s'}=\\frac1f</span><p>If <i>s→∞</i>, then <i>s'=f</i>. If <i>s=f</i>, then <i>s'→∞</i>. If a converging lens has <i>0&lt;s&lt;f</i>, then <i>s'&lt;0</i> and the image is virtual. A diverging lens with <i>f&lt;0</i> forms a virtual, upright image for an ordinary real object.</p><p>At <i>s=2f</i>, the image also lies at <i>s'=2f</i>. This symmetric pair is useful for focal-length measurement because object and image have equal magnitudes of transverse size.</p>",
    "heading": "Thin-lens imaging equation",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A <i>+75.0 mm</i> thin lens images an object <i>s=125 mm</i> away. Find <i>s'</i>.</p><p><b>Solution.</b> An object farther away than the positive focal length gives <span class=\"fl-inline\">1/s&lt;1/f</span>. In the thin-lens equation subtract <span class=\"fl-inline\">1/s</span> from <span class=\"fl-inline\">1/f</span> to find a positive outgoing convergence.</p><span class=\"fl-display\">\\frac1{s'}=\\frac1{75.0}-\\frac1{125}=0.005333\\ \\mathrm{mm}^{-1}</span><p>Invert the difference using its unrounded value.</p><span class=\"fl-display\">s'=187.5\\ \\mathrm{mm}</span><p>The positive distance places a real image on the far side of the lens. Since <span class=\"fl-inline\">f&lt;s&lt;2f</span>, the image distance should exceed <span class=\"fl-inline\">2f=150\\ \\mathrm{mm}</span>. The result satisfies this check.</p>",
    "heading": "Worked Example 9 - Real image from a converging lens",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An object is <i>300 mm</i> in front of a thin lens with <i>f=-100 mm</i>. Find the image distance.</p><p><b>Solution.</b> The object is real, so <span class=\"fl-inline\">s</span> is positive. The diverging lens has negative power. Subtracting the positive object term from it makes the outgoing term more negative.</p><span class=\"fl-display\">\\frac1{s'}=\\frac1{-100}-\\frac1{300}=-0.013333\\ \\mathrm{mm}^{-1}</span><p>Taking the reciprocal gives</p><span class=\"fl-display\">s'=-75.0\\ \\mathrm{mm}</span><p>The virtual image lies on the object side, between the lens and the point <span class=\"fl-inline\">100\\ \\mathrm{mm}</span> in front of it. As the object recedes to infinity, the image approaches <span class=\"fl-inline\">s'=f=-100\\ \\mathrm{mm}</span>.</p>",
    "heading": "Worked Example 10 - Diverging lens",
    "kind": "example"
   },
   {
    "body": "<p>A thin lens has power <span class=\"fl-inline\">+5.0\\,\\mathrm D</span>. Is its magnification five?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p>No. The power fixes <span class=\"fl-inline\">f=1/(5.0\\,\\mathrm{m^{-1}})=0.20\\,\\mathrm m</span> in air. Put an object <span class=\"fl-inline\">0.40\\,\\mathrm m</span> from this lens. The thin-lens equation places its image <span class=\"fl-inline\">0.40\\,\\mathrm m</span> on the other side, so the magnification is <span class=\"fl-inline\">-1</span>. Moving the object changes magnification while leaving the power fixed.</p>"
   },
   {
    "heading": "Self-check · A converging shape in a denser liquid",
    "kind": "check",
    "body": "<p>Put the same <span class=\"fl-inline\">1.520</span> glass lens with radii <span class=\"fl-inline\">+120\\,\\mathrm{mm}</span> and <span class=\"fl-inline\">-80.0\\,\\mathrm{mm}</span> in a liquid of index <span class=\"fl-inline\">1.600</span>. Which side contains the focus for initially parallel rays traveling to the right?</p>",
    "answer": "<p>The relative index is <span class=\"fl-inline\">1.520/1.600=0.950</span>. The curvature difference is positive, but its coefficient is now negative.</p><span class=\"fl-display\">\\frac1f=(-0.050)(0.020833)\\,\\mathrm{mm^{-1}},</span><span class=\"fl-display\">f\\simeq-960\\,\\mathrm{mm}.</span><p>The emergent rays diverge. Their backward extensions meet at a virtual focus to the left of the lens.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Magnification",
  "page": 17,
  "groups": [
   {
    "body": "<p>An extended object is treated as a collection of points. In the paraxial approximation, rays from each object point converge to or appear to diverge from a corresponding image point. Three convenient rays for a converging thin lens are:</p><ul><li>1 an incident ray parallel to the axis exits through the rear focal point;</li><li>2 a ray directed through the front focal point exits parallel to the axis;</li><li>3 a ray through the optical center of an ideal thin lens continues approximately undeviated.</li></ul><p>Only two are needed to locate a paraxial image. These construction rays need not represent the only rays admitted by a physical stop. Their intersection expresses the mapping already contained in the lens equation.</p>",
    "heading": "From an axial point to an extended image",
    "major": true
   },
   {
    "body": "<p>Similar triangles give</p><span class=\"fl-display\">m=\\frac{y'}y=-\\frac{s'}s</span><p>The minus sign records inversion under the stated height convention. A real image from a single converging lens is usually inverted, so <i>m&lt;0</i>. A virtual image of a real object is often upright, so <i>m&gt;0</i>. The magnitude <i>|m|</i> gives the size ratio.</p><p>Magnification is dimensionless. It does not by itself specify detail. Enlarging a blurred or diffraction-limited image makes the blur larger too.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-27T-18-17.webp\" alt=\"Similar triangles determine transverse magnification ho · hi m = hi/ho = -si/so\"></button><figcaption>Similar triangles relate object and image heights to signed distances; focal offsets x and x prime are also shown.</figcaption></figure>",
    "heading": "Signed lateral magnification",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> The lens in Worked Example 9 images an upright arrow of height <i>18.0 mm</i>. Find image height and orientation.</p><p><b>Calculation.</b> With <i>s'=187.5 mm</i> and <i>s=125 mm</i>,</p><span class=\"fl-display\">m=-\\frac{187.5}{125}=-1.50</span><p>Thus</p><span class=\"fl-display\">y'=my=(-1.50)(18.0\\ \\mathrm{mm})=-27.0\\ \\mathrm{mm}</span><p><b>Interpretation.</b> The image is <i>1.50</i> times larger and inverted.</p><p><b>Reasonableness check.</b> An object between <i>f</i> and <i>2f</i> produces an enlarged real image beyond <i>2f</i>, consistent with <i>|m|&gt;1</i>.</p>",
    "heading": "Worked Example 11 - Image size and orientation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A <i>+80.0 mm</i> lens views an object <i>50.0 mm</i> in front of it. Find <i>s'</i> and <i>m</i>.</p><p><b>Solution.</b> The object is inside the focal distance. Keeping <span class=\"fl-inline\">s=+50.0\\ \\mathrm{mm}</span> gives</p><span class=\"fl-display\">\\frac1{s'}=\\frac1{80.0}-\\frac1{50.0}=-0.00750\\ \\mathrm{mm}^{-1}</span><p>The negative outgoing term locates a virtual image.</p><span class=\"fl-display\">s'\\approx -133\\ \\mathrm{mm}</span><p>Use the signed, unrounded distance in <span class=\"fl-inline\">m=-s'/s</span>. The two minus signs cancel.</p><span class=\"fl-display\">m=-\\frac{-133.33\\ldots}{50.0}\\approx +2.67</span><p>The upright image is about <span class=\"fl-inline\">2.67</span> times taller. Moving the object toward the focal point from inside makes <span class=\"fl-inline\">1/s'</span> approach zero from below. The backward intersection recedes and the transverse magnification increases.</p>",
    "heading": "Worked Example 12 - Virtual magnifier geometry",
    "kind": "example"
   },
   {
    "body": "<p>Define positive focal offsets for a real-object, real-image arrangement:</p><span class=\"fl-display\">x=s-f,\\quad  x'=s'-f</span><p>Substitute <i>s=x+f</i> and <i>s'=x'+f</i> into the thin-lens equation. Algebra gives</p><span class=\"fl-display\">xx'=f^2</span><p>The signed magnification can be written</p><span class=\"fl-display\">m=-\\frac fx=-\\frac{x'}f</span><p>The official chapter presents magnitude relations through similar triangles; the signed form above adds orientation explicitly. Newtonian distances are convenient on an optical bench because they are measured from focal planes rather than from the lens.</p>",
    "heading": "Newtonian form",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A thin lens has <i>f=60.0 mm</i>. An object is <i>x=30.0 mm</i> beyond the front focal point. Find <i>x'</i>, <i>s</i>, <i>s'</i>, and <i>m</i>.</p><p><b>Solution.</b> Write <span class=\"fl-inline\">s=f+x</span> and <span class=\"fl-inline\">s'=f+x'</span> in <span class=\"fl-inline\">ss'=f(s+s')</span>. Expanding both sides cancels <span class=\"fl-inline\">f(x+x')</span> and leaves <span class=\"fl-inline\">xx'=f^2</span>. These distances are measured from the focal points.</p><span class=\"fl-display\">x'=\\frac{f^2}x=\\frac{(60.0)^2}{30.0}=120\\ \\mathrm{mm}</span><p>Add the focal length to each to locate the object and image relative to the lens.</p><span class=\"fl-display\">s=x+f=90.0\\ \\mathrm{mm},\\quad  s'=x'+f=180\\ \\mathrm{mm}</span><p>Substituting <span class=\"fl-inline\">x'=f^2/x</span> into <span class=\"fl-inline\">m=-(f+x')/(f+x)</span> reduces the ratio to</p><span class=\"fl-display\">m=-\\frac fx=-\\frac{60.0}{30.0}=-2.00</span><p>The image is real, inverted and twice as tall. Direct substitution confirms both <span class=\"fl-inline\">1/90+1/180=1/60</span> and <span class=\"fl-inline\">-180/90=-2</span>.</p>",
    "heading": "Worked Example 13 - Newtonian conjugates",
    "kind": "example"
   },
   {
    "body": "<p>If an image has <i>m=+0.40</i>, what can be inferred immediately?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> It is upright relative to the object and <i>40%</i> as tall under the stated sign convention. Magnification alone does not reveal the lens type or every distance, though a single real object and thin lens strongly constrain the possibilities.</p>"
   },
   {
    "heading": "Self-check · Swapping screen and source",
    "kind": "check",
    "body": "<p>For the <span class=\"fl-inline\">60.0\\ \\mathrm{mm}</span> lens, put the object <span class=\"fl-inline\">180\\ \\mathrm{mm}</span> away and the screen <span class=\"fl-inline\">90.0\\ \\mathrm{mm}</span> away on the other side. Is the image sharp? What is the magnification?</p>",
    "answer": "<p>Check the reciprocal distances in inverse millimetres. They give</p><span class=\"fl-display\">\\frac1{180}+\\frac1{90}=\\frac3{180}=\\frac1{60}.</span><p>The screen coincides with the image plane. The signed magnification is <span class=\"fl-inline\">m=-s'/s=-90/180=-0.500</span>, so the inverted image is half as tall as the object. Swapping the distances preserves focus and inverts the magnification ratio. The two signed magnifications multiply to one.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Compound lenses",
  "page": 20,
  "groups": [
   {
    "body": "<p>For multiple lenses, solve one stage at a time:</p><ul><li>1 find the first image;</li><li>2 locate it relative to the second lens;</li><li>3 decide whether it is a real object <i>s<sub>2</sub>&gt;0</i> or a virtual object <i>s<sub>2</sub>&lt;0</i> for that lens;</li><li>4 solve for the next image;</li><li>5 multiply transverse magnifications.</li></ul><p>Suppose lenses are separated by <i>d</i>, and the first image is at signed distance <i>s<sub>1</sub>'</i> to the right of lens 1. Relative to lens 2, its object distance is</p><span class=\"fl-display\">s_2=d-s_1'</span><p>If <i>s<sub>1</sub>'&lt;d</i>, the intermediate image lies left of lens 2 and <i>s<sub>2</sub>&gt;0</i>. If <i>s<sub>1</sub>'&gt;d</i>, rays reach lens 2 while still converging toward a point to its right, so <i>s<sub>2</sub>&lt;0</i>.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-27T-21-14.webp\" alt=\"The first image becomes the object for the second lens · intermediate image · final image\"></button><figcaption>Two separated lenses show an intermediate image, signed second-lens object distance, principal planes, and final image.</figcaption></figure>",
    "heading": "Sequential imaging",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Lens 1 has <i>f<sub>1</sub>=+100 mm</i>; lens 2, <i>f<sub>2</sub>=+80.0 mm</i>. They are separated by <i>d=250 mm</i>. An object lies <i>150 mm</i> left of lens 1. Find the final image relative to lens 2 and the total magnification.</p><p><b>Calculation.</b> First lens:</p><span class=\"fl-display\">\\frac1{s_1'}=\\frac1{100}-\\frac1{150}=\\frac1{300},\\quad  s_1'=300\\ \\mathrm{mm}</span><p>This point lies <i>50.0 mm</i> to the right of lens 2, so</p><span class=\"fl-display\">s_2=d-s_1'=250-300=-50.0\\ \\mathrm{mm}</span><p>For lens 2,</p><span class=\"fl-display\">\\frac1{s_2'}=\\frac1{80.0}-\\frac1{-50.0}=0.0325\\ \\mathrm{mm}^{-1}</span><span class=\"fl-display\">s_2'=30.8\\ \\mathrm{mm}</span><p>Magnifications are</p><span class=\"fl-display\">m_1=-\\frac{300}{150}=-2.00,\\quad  m_2=-\\frac{30.769\\ldots}{-50.0}\\approx +0.615</span><p>Therefore,</p><span class=\"fl-display\">m_{\\mathrm{total}}=m_1m_2=-1.23</span><p><b>Interpretation.</b> Lens 2 intercepts a converging beam, so it has a virtual object. The final real image is <i>30.8 mm</i> right of lens 2 and is inverted with <i>1.23</i> times the original height.</p><p><b>Reasonableness check.</b> Positive <i>s<sub>2</sub>'</i> is consistent with actual convergence after lens 2. Multiplying the two stage magnifications gives the total orientation.</p>",
    "heading": "Worked Example 14 - Two-lens relay",
    "kind": "example"
   },
   {
    "body": "<p><b>Follow one parallel input ray.</b> In air, a ray at height <span class=\"fl-inline\">y</span> leaves the first thin lens at small angle <span class=\"fl-inline\">\\theta_1=-y/f_1</span>. After travel over <span class=\"fl-inline\">d</span> its height at the second lens is</p><span class=\"fl-display\">y_2=y+d\\theta_1=y(1-d/f_1).</span><p>The second lens bends it by <span class=\"fl-inline\">-y_2/f_2</span>. Defining the effective focal length by <span class=\"fl-inline\">\\theta_{\\rm out}=-y/F</span>, we have</p><span class=\"fl-display\">-\\frac yF=-\\frac y{f_1}-\\frac{y(1-d/f_1)}{f_2}.</span><p>Dividing through by <span class=\"fl-inline\">-y</span> for a nonaxial ray gives</p><span class=\"fl-display\">\\frac1F=\\frac1{f_1}+\\frac1{f_2}-\\frac d{f_1f_2}</span><p>In terms of powers in inverse metres, with <span class=\"fl-inline\">d</span> in metres,</p><span class=\"fl-display\">P_{\\mathrm{eq}}=P_1+P_2-dP_1P_2</span><p>For <span class=\"fl-inline\">d=0</span> the powers add. With separation, the ray height at the second lens differs from its input height. The distance to focus from that lens can therefore differ from <span class=\"fl-inline\">F</span>.</p>",
    "heading": "Equivalent power of separated thin lenses",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Two thin lenses in air have <span class=\"fl-inline\">f_1=0.200\\,\\mathrm m</span>, <span class=\"fl-inline\">f_2=0.100\\,\\mathrm m</span> and separation <span class=\"fl-inline\">d=0.0500\\,\\mathrm m</span>. Find their effective focal length <span class=\"fl-inline\">F</span> and the distance from the second lens to the focus for parallel input.</p><p><b>Solution.</b> Their individual powers are <span class=\"fl-inline\">5.00</span> and <span class=\"fl-inline\">10.0</span> diopters. The separation term reduces their sum by <span class=\"fl-inline\">2.50\\,\\mathrm{m^{-1}}</span>.</p><span class=\"fl-display\">\\frac1F=5.00+10.0-(0.0500)(5.00)(10.0)=12.5\\ \\mathrm m^{-1}</span><p>Taking the reciprocal gives</p><span class=\"fl-display\">F=0.0800\\ \\mathrm m=80.0\\ \\mathrm{mm}</span><p>In contact the focal length would be <span class=\"fl-inline\">1/(15.0\\,\\mathrm{m^{-1}})=66.7\\,\\mathrm{mm}</span>. Here the ray reaches lens two at <span class=\"fl-inline\">y_2=0.75y</span> and leaves at angle <span class=\"fl-inline\">-y/F</span>. The remaining distance to the axis is</p><span class=\"fl-display\">b=-\\frac{y_2}{\\theta_{\\rm out}}=0.75F=60.0\\,\\mathrm{mm}.</span><p>The rear principal plane lies <span class=\"fl-inline\">80.0-60.0=20.0\\,\\mathrm{mm}</span> to the left of lens two.</p>",
    "heading": "Worked Example 15 - Effective focal length",
    "kind": "example"
   },
   {
    "body": "<p>A centered paraxial system beginning and ending in the same medium can be represented by two principal planes and an effective focal length. Parallel input from the left focuses one focal length from the rear principal plane. Parallel input from the right focuses one focal length from the front principal plane. Object and image distances used in the Gaussian imaging equation are measured from the corresponding principal planes, not arbitrarily from the first or last glass surface.</p><p>The principal planes need not lie inside the physical instrument. A telephoto design can place an effective focal length longer than its physical length; a retrofocus design can create a long back focal distance. If initial and final media differ, front and rear focal distances scale with their refractive indices rather than being equal.</p><p>A modern paraxial method uses a ray vector and matrices. With height <i>y</i> and reduced angle <i>u=nθ</i>, translation and refraction are linear to first order. Multiplying the matrices for successive components produces one system matrix. Its entries determine effective power and principal-plane positions. Matrix optics is not a new physical law; it is efficient bookkeeping for the same paraxial refraction.</p>",
    "heading": "Principal planes and cardinal behavior",
    "major": true
   },
   {
    "body": "<p>First-order matrices deliberately discard terms nonlinear in height and angle, so they cannot predict spherical aberration or coma. Exact sequential tracing retains the surface geometry. For each ray, a design program finds the intersection with the next surface, computes the local normal, applies vector Snell refraction or reflection, advances through the next homogeneous region, and records intersection with an image surface. Repeating this for a pupil grid, field points, and wavelengths produces spot diagrams and ray fans. A merit function may then penalize RMS spot radius, wavefront error, distortion, telecentricity error, or mechanical constraints.</p><p>The computer does not decide whether a model is meaningful. A ray-trace result can be wrong because a radius sign was reversed, glass dispersion data were used outside their range, a stop was misplaced, total internal reflection was ignored, or a tolerance was unrealistically exact. Conservation checks help: the tangential wave-vector condition must satisfy Snell's law, reflected angles must match, and rays should reverse through a reciprocal lossless system. Comparing an exact trace with a paraxial prediction for progressively smaller ray heights is especially useful. The two should converge as height tends to zero; failure indicates an implementation or convention error.</p><p>A designer also distinguishes optimization from tolerancing. Optimization finds a nominal prescription. Tolerancing asks how decenter, tilt, thickness, curvature, index, and surface-figure errors distribute manufactured performance. A nominally excellent design may be impractical if tiny fabrication deviations ruin it. Principal planes summarize the nominal first-order system, while exact tracing and tolerancing establish whether the physical instrument will meet its specification.</p>",
    "heading": "From paraxial matrices to exact ray tracing",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A <i>+4.00 D</i> lens and a <i>-1.50 D</i> lens are in contact. Find equivalent focal length. Explain what changes if they are separated.</p><p><b>Calculation.</b> In contact,</p><span class=\"fl-display\">P_{\\mathrm{eq}}=4.00-1.50=2.50\\ \\mathrm D</span><span class=\"fl-display\">F=\\frac1{2.50}=0.400\\ \\mathrm m</span><p><b>Interpretation.</b> The contact pair behaves paraxially like a <i>+0.400 m</i> thin lens at their common plane.</p><p><b>Reasonableness check.</b> A negative component weakens but does not overcome the positive lens, so the result remains converging.</p><p>If separated, the term <i>-dP<sub>1</sub>P<sub>2</sub></i> changes power; because <i>P<sub>1</sub>P<sub>2</sub>&lt;0</i>, separation increases the net positive power in this example. The principal planes also separate from the element planes, so focal distance must be measured from the correct principal plane.</p>",
    "heading": "Worked Example 16 - Contact pair and principal-plane warning",
    "kind": "example"
   },
   {
    "body": "<p>Can the intermediate image of lens 1 be used as the object for lens 2 if it lies beyond lens 2?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. It is then a virtual object for lens 2, represented by <i>s<sub>2</sub>&lt;0</i>. The incident rays at lens 2 are already converging.</p>"
   },
   {
    "heading": "Self-check · Reverse the order",
    "kind": "check",
    "body": "<p>Swap the <span class=\"fl-inline\">200\\,\\mathrm{mm}</span> and <span class=\"fl-inline\">100\\,\\mathrm{mm}</span> lenses of the previous example while keeping their separation at <span class=\"fl-inline\">50.0\\,\\mathrm{mm}</span>. Which of the two focal distances changes?</p>",
    "answer": "<p>The effective power <span class=\"fl-inline\">P_1+P_2-dP_1P_2</span> is symmetric in the two lenses. The effective focal length stays <span class=\"fl-inline\">F=80.0\\,\\mathrm{mm}</span>. But a parallel incident ray at height <span class=\"fl-inline\">y</span> now leaves the stronger first lens with slope <span class=\"fl-inline\">-y/(100\\,\\mathrm{mm})</span>. At the second lens its height is <span class=\"fl-inline\">y_2=(1-50/100)y</span>.</p><p>The outgoing slope is <span class=\"fl-inline\">-y/F</span>, so the remaining distance to the axis is</p><span class=\"fl-display\">d_{\\rm back}=\\frac{y_2}{y/F}=0.50F=40.0\\,\\mathrm{mm}.</span><p>The rear focal point moves relative to the second lens even though the effective focal length stays fixed.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Aberrations",
  "page": 24,
  "groups": [
   {
    "body": "<p>The Gaussian formulas keep only leading terms in ray height and angle. A spherical lens can make those paraxial terms converge, yet marginal rays sample higher-order geometry and generally cross the axis elsewhere. A point object then produces a distribution rather than one ray intersection. The discrepancy between ideal first-order imaging and actual ray behavior is an aberration.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-27T-25-18.webp\" alt=\"Real lenses do not send every color and ray to one point · marginal focus · color-dependent focus\"></button><figcaption>Ray fans compare spherical and chromatic longitudinal focus shifts with coma from an off-axis point and their correction strategies.</figcaption></figure>",
    "heading": "Why paraxial perfection is not finite-aperture perfection",
    "major": true
   },
   {
    "body": "<p>Spherical aberration occurs even for an on-axis monochromatic point when rays at different aperture heights have different focal positions. In a typical positive spherical lens, marginal rays focus closer to the lens than paraxial rays, although sign and magnitude depend on shape and conjugates. The blur can be reduced by:</p><ul><li>stopping down the aperture, which excludes marginal rays;</li><li>bending the lens so its two curvatures distribute refraction more favorably;</li><li>using an aspheric surface;</li><li>combining elements whose aberrations partially cancel.</li></ul><p>Stopping down is not free. It reduces collected light and eventually enlarges diffraction blur.</p>",
    "heading": "Spherical aberration",
    "major": true
   },
   {
    "body": "<p>Dispersion means <i>n=n(λ)</i>. For ordinary visible glasses, shorter wavelengths often have larger refractive index than longer wavelengths. The lens maker relation then gives different focal lengths for blue and red light. <b>Longitudinal chromatic</b> <b>aberration</b> shifts best focus along the axis; <b>lateral chromatic aberration</b> changes image scale with wavelength.</p><p>An achromatic doublet combines positive and negative elements made from glasses with different dispersions so two selected wavelengths share a focus. It does not eliminate all chromatic error. Apochromatic and modern multi-element designs control more wavelengths and higher-order residuals.</p>",
    "heading": "Chromatic aberration",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A thin biconvex lens has <i>R<sub>1</sub>=+100 mm</i>, <i>R<sub>2</sub>=-100 mm</i>. Its refractive index is <i>1.530</i> for blue light and <i>1.515</i> for red light. Find the two focal lengths and longitudinal shift.</p><p><b>Calculation.</b> The curvature factor is</p><span class=\"fl-display\">\\frac1{R_1}-\\frac1{R_2}=0.0200\\ \\mathrm{mm}^{-1}</span><p>For blue,</p><span class=\"fl-display\">f_B=\\frac1{(0.530)(0.0200)}=94.34\\ \\mathrm{mm}</span><p>For red,</p><span class=\"fl-display\">f_R=\\frac1{(0.515)(0.0200)}=97.09\\ \\mathrm{mm}</span><p>The longitudinal separation is</p><span class=\"fl-display\">\\Delta f=f_R-f_B=2.75\\ \\mathrm{mm}</span><p><b>Interpretation.</b> Blue focuses closer because its refractive index and lens power are larger.</p><p><b>Reasonableness check.</b> The index difference is small, so the focal difference should be a few percent rather than comparable with the focal length. <i>2.75/96≈2.9%</i>.</p>",
    "heading": "Worked Example 17 - Chromatic focal shift",
    "kind": "example"
   },
   {
    "body": "<p>Off-axis fields introduce additional errors:</p><ul><li><b>Coma:</b> an off-axis point produces an asymmetric comet-like patch.</li><li><b>Astigmatism:</b> tangential and sagittal ray bundles focus at different axial positions.</li><li><b>Field curvature:</b> best-focus points lie on a curved surface rather than a plane detector.</li><li><b>Distortion:</b> image position varies nonlinearly across the field, changing shape even when local points may be sharp. Barrel and pincushion distortion are common forms.</li></ul><p>These categories describe different aspects of a wavefront or ray mapping. Correcting one can worsen another. Optical design is an optimization across field angle, wavelength, focus, aperture, manufacturing tolerances, mass, cost, and detector properties.</p>",
    "heading": "Off-axis aberrations",
    "major": true
   },
   {
    "body": "<p>For an ideal image point, optical paths from an object point through the pupil agree up to a constant phase. A real system produces an optical-path difference <i>W</i> across the pupil. Phase error is</p><span class=\"fl-display\">\\Delta\\phi =\\frac{2\\pi W}{\\lambda }</span><p>The official chapter's order-of-magnitude lesson is that correcting travel-time differences much smaller than an optical period yields no indefinitely sharper geometrical point, because wave optics has become essential. One period corresponds to one vacuum wavelength of optical path. Modern engineering often demands tighter wavefront tolerances: a \"one-wave\" peak-to-valley error can be poor, while criteria such as quarter-wave peak-to-valley or small RMS wavefront error are context-dependent quality rules, not universal laws. Image quality is better summarized by a point-spread function, modulation transfer function, encircled energy, or Strehl ratio for a specified wavelength and pupil.</p>",
    "heading": "Optical-path difference and wavefront error",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> At wavelength <i>550 nm</i>, an edge ray has optical path <i>110 nm</i> longer than a reference ray. Find its phase difference in cycles and radians.</p><p><b>Solution.</b> An optical path difference <span class=\"fl-inline\">W</span> corresponds to a time delay <span class=\"fl-inline\">W/c</span> for the phase. Divide this delay by the vacuum period <span class=\"fl-inline\">\\lambda/c</span> to obtain the phase difference in cycles.</p><span class=\"fl-display\">\\frac W{\\lambda }=\\frac{110}{550}=0.200\\ \\text{cycle}</span><p>Multiplying by <span class=\"fl-inline\">2\\pi</span> converts cycles to radians.</p><span class=\"fl-display\">\\Delta\\phi =2\\pi(0.200)=0.400\\pi=1.26\\ \\mathrm{rad}</span><p>A full wavelength of optical path would give a complete turn. Here the two contributions differ by a fifth of a turn, enough to change their sum appreciably.</p>",
    "heading": "Worked Example 18 - Optical-path error as phase",
    "kind": "example"
   },
   {
    "body": "<p>Why can reducing aperture improve a spherical-aberration blur yet eventually worsen resolution?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A smaller stop removes high-angle rays that carry large geometrical aberration, but the reduced aperture increases diffraction spreading. The best stop balances the two effects for the task.</p>"
   },
   {
    "heading": "Worked Example 18A · Two halves of an aperture",
    "kind": "example",
    "body": "<p>At the center of the image of an on-axis point source, two parts of a pupil would each contribute the same amplitude <span class=\"fl-inline\">A</span>. One part introduces a uniform extra optical path of <span class=\"fl-inline\">110\\ \\mathrm{nm}</span> at <span class=\"fl-inline\">550\\ \\mathrm{nm}</span>. What fraction of the ideal central intensity remains? Ignore reflection and absorption.</p><p><b>Solution.</b> The undisturbed field is <span class=\"fl-inline\">2A</span>, and the shifted field is <span class=\"fl-inline\">A(1+e^{i\\phi})</span> with <span class=\"fl-inline\">\\phi=0.4\\pi</span>. Divide the squared magnitudes.</p><span class=\"fl-display\">\\frac{I}{I_{\\rm ideal}}=\\frac{|1+e^{i\\phi}|^2}{4}</span><span class=\"fl-display\">=\\cos^2(\\phi/2)\\approx0.655.</span><p>The central intensity falls by about <span class=\"fl-inline\">35\\%</span>. A lossless phase change redistributes energy in the image. This calculation uses two uniform phase regions. An edge error by itself would not specify a general lens's full pupil phase.</p>"
   },
   {
    "heading": "Self-check · The same delay everywhere",
    "kind": "check",
    "body": "<p>Suppose both halves acquire the same <span class=\"fl-inline\">110\\ \\mathrm{nm}</span> extra optical path. What fraction of the ideal central intensity remains?</p>",
    "answer": "<p>The extra path gives the same phase <span class=\"fl-inline\">\\phi</span> to both contributions. Factor it out before taking the intensity ratio,</p><span class=\"fl-display\">\\frac{I}{I_{\\rm ideal}}=\\frac{|Ae^{i\\phi}+Ae^{i\\phi}|^2}{|2A|^2}=1.</span><p>The full central intensity remains. A path difference between the halves would change their interference. The common delay could still be detected against an independent phase reference.</p>"
   }
  ]
 },
 {
  "id": "7",
  "title": "Resolving power",
  "page": 28,
  "groups": [
   {
    "body": "<p>Geometrical optics maps each object point to a point. If that were exact at every scale, one could add magnifying stages forever and reveal arbitrarily fine structure. A finite aperture instead maps a point to a diffraction pattern. Two nearby objects produce overlapping patterns; enlarging the combined pattern cannot restore spatial information that the aperture never transmitted.</p><p>Resolution depends on a criterion and signal conditions. Rayleigh's criterion, Abbe's spatial-frequency reasoning, Sparrow's criterion, detector sampling, contrast, noise, coherence, and computational priors answer related but not identical questions. A quoted \"resolution\" should therefore include wavelength, numerical aperture or diameter, medium, criterion, and often contrast.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-27T-28-14.webp\" alt=\"Diffraction sets a finite separation needed to resolve two points · position · intensity · two diffraction-limited point images\"></button><figcaption>Two Airy patterns progress to Rayleigh overlap; aperture diameter, angle, wavelength, and numerical aperture are labeled.</figcaption></figure>",
    "heading": "Magnification is not resolution",
    "major": true
   },
   {
    "body": "<p>For an object in refractive index <i>n</i> and objective half-angle <i>θ</i>, numerical aperture is</p><span class=\"fl-display\">\\mathrm{NA}=n\\sin \\theta</span><p>A common Abbe-scale lateral resolution is</p><span class=\"fl-display\">d_{\\min}\\approx \\frac{\\lambda _0}{2\\mathrm{NA}}</span><p>where <i>λ<sub>0</sub></i> is vacuum wavelength. The wavelength in the medium is <i>λ<sub>0</sub>/n</i>, which explains why immersion and larger accepted angle can improve resolution. The precise coefficient depends on illumination and criterion.</p><p>The time-difference argument says that rays from a neighboring point must accumulate a phase difference of order a cycle across the extreme pupil paths to become distinguishable. In wave language, the aperture must transmit sufficiently different spatial phase for the two points.</p>",
    "heading": "Microscope scale and numerical aperture",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Estimate Abbe-scale resolution at <i>λ<sub>0</sub>=550 nm</i> for objectives with <i>NA=0.65</i> and <i>NA=1.30</i>.</p><p><b>Solution.</b> At the Abbe scale <span class=\"fl-inline\">d=\\lambda_0/(2\\,\\mathrm{NA})</span>, the vacuum wavelength is used because the refractive index is already included in <span class=\"fl-inline\">\\mathrm{NA}=n\\sin\\alpha</span>. Substituting the dry objective's aperture gives</p><span class=\"fl-display\">d_{0.65}=\\frac{550\\ \\mathrm{nm}}{2(0.65)}=423\\ \\mathrm{nm}</span><p>For the oil-immersion objective, the larger numerical aperture admits twice the transverse wave-number range under the same illumination convention.</p><span class=\"fl-display\">d_{1.30}=\\frac{550\\ \\mathrm{nm}}{2(1.30)}=212\\ \\mathrm{nm}</span><p>Doubling the aperture halves the limiting period in this estimate. Dividing the wavelength by the oil index a second time would count the immersion medium twice.</p>",
    "heading": "Worked Example 19 - Dry versus oil-immersion objective",
    "kind": "example"
   },
   {
    "body": "<p>For a uniformly illuminated circular aperture of diameter <i>D</i>, the first dark ring of the Airy pattern occurs at small angle</p><span class=\"fl-display\">\\theta _{\\mathrm{Airy}}\\approx 1.22\\frac{\\lambda }D</span><p>Rayleigh's two-point criterion sets one source's central maximum at the other's first minimum, giving an angular separation of the same scale. The official chapter's <i>λ/D</i> estimate captures the dependence; <i>1.22</i> is the circular-pupil coefficient.</p>",
    "heading": "Circular-aperture angular resolution",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Find the Rayleigh angular resolution of a <i>0.250 m</i> circular aperture at <i>500 nm</i>, in radians and arcseconds.</p><p><b>Solution.</b> For two equally bright incoherent point sources, the Rayleigh criterion places the center of one diffraction pattern at the first dark ring of the other. For a clear circular aperture at small angles, convert nanometers to meters before taking the ratio <span class=\"fl-inline\">\\lambda/D</span>.</p><span class=\"fl-display\">\\theta _R=1.22\\frac{500\\times10^{-9}}{0.250}=2.44\\times10^{-6}\\ \\mathrm{rad}</span><p>One radian is <span class=\"fl-inline\">180/\\pi</span> degrees, each with <span class=\"fl-inline\">3600</span> arcseconds.</p><span class=\"fl-display\">\\theta _R=(2.44\\times10^{-6})(206265)=0.503\\ \\mathrm{arcsec}</span><p>The ideal separation is roughly half an arcsecond. Quadrupling the diameter to <span class=\"fl-inline\">1\\ \\mathrm m</span> would reduce this to about <span class=\"fl-inline\">0.126</span> arcsecond at the same wavelength.</p>",
    "heading": "Worked Example 20 - Telescope angular resolution",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An ideal camera has aperture diameter <i>D=40.0 mm</i> and operates at <i>λ=600 nm</i>. Two lights are <i>2.00 km</i> away. Estimate their minimum Rayleigh lateral separation.</p><p>Assume a clear circular aperture, equally bright mutually incoherent monochromatic point sources and no atmospheric blur.</p><p><b>Solution.</b> First find the angle subtended by a pair at the Rayleigh limit. The aperture diameter is <span class=\"fl-inline\">0.0400\\ \\mathrm m</span>.</p><span class=\"fl-display\">\\theta _R=1.22\\frac{600\\times10^{-9}}{0.0400}=1.83\\times10^{-5}\\ \\mathrm{rad}</span><p>For a small angle in radians the transverse separation is <span class=\"fl-inline\">L\\tan\\theta_R\\approx L\\theta_R</span>. Substitute the range <span class=\"fl-inline\">L=2000\\ \\mathrm m</span>.</p><span class=\"fl-display\">D_{\\min}\\approx  L\\theta _R=(2000)(1.83\\times10^{-5})=0.0366\\ \\mathrm m</span><p>The ideal resolution scale is <span class=\"fl-inline\">3.66\\ \\mathrm{cm}</span> at this range. Doubling the aperture would halve the required separation. Turbulence, defocus, motion, detector sampling and contrast can all make a wider gap necessary.</p>",
    "heading": "Worked Example 21 - Linear separation at a distance",
    "kind": "example"
   },
   {
    "body": "<p>Geometrical optics is the short-wavelength limit of wave optics. It remains invaluable for first-order layout and aberration ray tracing, but diffraction propagates complex amplitude, not independent intensity rays. Modern systems may combine refractive, reflective, diffractive, metasurface, adaptive, and computational elements. Super-resolution methods can exceed a conventional far-field criterion by changing illumination, exploiting fluorescence state transitions, using near fields, imposing priors, or synthesizing apertures. Such methods do not show that the aperture formula was \"wrong\"; they alter its assumptions and information channels.</p>",
    "heading": "Modern boundary of the approximation",
    "major": true
   },
   {
    "body": "<p>An optical image is normally measured by a detector with finite pixels. Nyquist sampling requires at least two samples per period for a band-limited signal, but two pixels across a quoted \"resolution distance\" is not automatically sufficient for every point-source task. Pixel aperture averages intensity, color filters separate bands, charge may spread, and read noise and photon statistics reduce contrast. The final resolution belongs to the chain of object, illumination, optics, detector, processing, display, and decision criterion.</p><p>The modulation transfer function measures how image contrast depends on spatial frequency. Aberration and diffraction may leave low-frequency shape clear while suppressing fine alternating detail. A system can therefore have high magnification and many pixels yet low useful contrast at the desired object frequency. Conversely, deconvolution can improve an image if the point-spread function is known and signal-to-noise ratio supports the inversion, but it amplifies noise where optical transfer is weak. No algorithm can recover arbitrary information from an exact zero of the transfer function without additional prior information or new measurements.</p><p>For extended incoherent objects, intensities from object points add through the intensity point-spread function. For coherent illumination, complex amplitudes add before the magnitude is squared, producing different transfer behavior and artifacts such as speckle. This is one reason a single resolution coefficient should not be moved uncritically between a fluorescence microscope, coherent laser system, telescope, and camera.</p>",
    "heading": "Resolution, sampling, and contrast",
    "major": true
   },
   {
    "body": "<p>A microscope image is enlarged from <i>1000×</i> to <i>5000×</i> digitally. Does its optical resolution improve fivefold?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Digital enlargement changes display sampling and apparent size, not the spatial frequencies admitted by the optical system. It may aid viewing or enable model-based processing, but it cannot by itself create independently measured detail.</p>"
   },
   {
    "body": "<p>An exact ray trace and a paraxial calculation disagree for a high-aperture lens. Which one should be trusted?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The exact trace better represents geometrical propagation if its prescription and implementation are correct, but it still omits diffraction unless coupled to wave propagation. Shrinking the traced aperture should make the exact result approach the paraxial result; that convergence is an important diagnostic.</p>"
   },
   {
    "heading": "Self-check · Two lamps at twice the range",
    "kind": "check",
    "body": "<p>The two lights from Worked Example 21 move out to <span class=\"fl-inline\">4.00\\ \\mathrm{km}</span>, and the wavelength changes from <span class=\"fl-inline\">600</span> to <span class=\"fl-inline\">450\\ \\mathrm{nm}</span>. What aperture maintains the same <span class=\"fl-inline\">3.66\\ \\mathrm{cm}</span> Rayleigh separation?</p>",
    "answer": "<p>At fixed linear separation the aperture diameter must scale with <span class=\"fl-inline\">L\\lambda</span>.</p><span class=\"fl-display\">D_{\\rm new}=40.0\\ \\mathrm{mm}\\cdot\\frac{4.00}{2.00}\\frac{450}{600}=60.0\\ \\mathrm{mm}.</span><p>The shorter wavelength helps, but it compensates for only part of the increased range.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 31,
  "groups": [
   {
    "heading": "Experimental investigation: focal length, aberration, and diffraction",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<ul><li>Does a thin-lens model predict image distance within measurement uncertainty?</li><li>Does marginal-ray blocking reduce longitudinal spherical aberration?</li><li>When the aperture becomes small, does diffraction enlarge the focus?</li></ul>",
    "heading": "Research questions",
    "major": true
   },
   {
    "body": "<p>Use an optical bench, illuminated object or collimated LED, lens holder, positive lens, adjustable iris, screen, metre scale, calipers, filters of known central wavelength, and camera or translation-stage detector. A low-power laser may be used only under appropriate eye-safety procedures; never view a focused beam directly.</p>",
    "heading": "Apparatus",
    "major": true
   },
   {
    "body": "<ul><li>Establish the bench axis and measure the lens-holder reference offset from the estimated principal plane. A thin commercial singlet's mechanical center is only an approximation to its principal plane.</li><li>Focus a distant target to estimate <i>f</i>. Record target distance rather than declaring it infinite.</li><li>For at least six object distances greater than <i>f</i>, measure <i>s</i> and the screen position <i>s'</i>. Repeat focus judgments from both directions to expose backlash and subjective bias.</li><li>Plot <i>1/s'</i> against <i>1/s</i>. The thin-lens model predicts slope <i>-1</i> and intercept <i>1/f</i>.</li><li>With object fixed, record best-focus position for a wide and a narrow iris. If possible, compare central and annular pupils to isolate paraxial and marginal rays.</li><li>Use two spectral filters to measure chromatic focal shift.</li><li>At very small aperture, record the point-spread width and compare its trend with <i>λ/D</i>.</li></ul>",
    "heading": "Calibration and procedure",
    "major": true
   },
   {
    "body": "<p>Define the lens-equation residual</p><span class=\"fl-display\">r=\\frac1s+\\frac1{s'}-\\frac1f</span><p>For independent distance uncertainties, a first estimate is</p><span class=\"fl-display\">\\sigma _r=\\sqrt{\\left(\\frac{\\sigma _s}{s^2}\\right)^2+\\left(\\frac{\\sigma _{s'}}{s'^2}\\right)^2+\\left(\\frac{\\sigma _f}{f^2}\\right)^2}</span><p>A structured residual versus ray height suggests aberration rather than random measurement noise. A constant offset may indicate an incorrect principal-plane reference. Wavelength-dependent offsets suggest dispersion. A blur that decreases with stopping down and then increases is evidence for an aberration-diffraction tradeoff.</p>",
    "heading": "Uncertainty and residuals",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A lens is labeled <i>f=100.0 mm</i>. Measurements give <i>s=250.0±1.0 mm</i> and <i>s'=166.0±1.0 mm</i>. Treat the label uncertainty as negligible for this test. Find <i>r</i>, <i>σ<sub>r</sub></i>, and whether the discrepancy is notable.</p><p><b>Solution.</b> Treat the two distance errors as independent and interpret the quoted uncertainties as standard uncertainties. Evaluate the difference between the measured sum of reciprocal distances and the labeled optical power.</p><span class=\"fl-display\">r=\\frac1{250.0}+\\frac1{166.0}-\\frac1{100.0}=2.41\\times10^{-5}\\ \\mathrm{mm}^{-1}</span><p>A small distance change <span class=\"fl-inline\">ds</span> alters <span class=\"fl-inline\">1/s</span> by <span class=\"fl-inline\">-ds/s^2</span>. Apply this derivative to both distances, then combine the independent contributions in quadrature.</p><span class=\"fl-display\">\\sigma _r=\\sqrt{\\left(\\frac{1.0}{250.0^2}\\right)^2+\\left(\\frac{1.0}{166.0^2}\\right)^2}=3.97\\times10^{-5}\\ \\mathrm{mm}^{-1}</span><p>The standardized residual is <span class=\"fl-inline\">r/\\sigma_r\\approx0.61</span>. The measured point is compatible with the thin-lens prediction within the stated uncertainties. For a direct distance check the predicted image is at <span class=\"fl-inline\">166.7\\ \\mathrm{mm}</span>, within the quoted <span class=\"fl-inline\">1\\ \\mathrm{mm}</span> scale. A displacement of a shared lens reference could correlate the two measured distances and would require a different uncertainty calculation.</p>",
    "heading": "Worked Example 22 - Testing a focal-length measurement",
    "kind": "example"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 33,
  "groups": [
   {
    "body": "<p><b>Repair.</b> A ray is a short-wavelength construction indicating phase propagation direction. Wave optics is required for interference, diffraction, polarization, and finite spot size.</p>",
    "heading": "Misconception 1: Rays are tiny physical threads",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> The physical path makes optical time stationary. It may be a local minimum, maximum, or saddle under suitable variations.</p>",
    "heading": "Misconception 2: Fermat's principle always means globally shortest time",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> The spherical-surface equation is paraxial. Marginal rays generally produce spherical aberration.</p>",
    "heading": "Misconception 3: A spherical surface focuses every ray perfectly",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> It identifies a virtual image under the chosen convention. Backward ray extensions, not actual rays, meet there.</p>",
    "heading": "Misconception 4: A negative image distance is meaningless",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> They are equal for a system beginning and ending in the same refractive index. In different media, focal distances scale with the respective indices.</p>",
    "heading": "Misconception 5: The focal lengths on two sides are always equal",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Power depends on both curvature and relative refractive index. A glass lens immersed in a higher-index medium can weaken, vanish, or reverse power.</p>",
    "heading": "Misconception 6: A convex shape always means a converging lens",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Power is <i>1/f</i>. Magnification depends on both focal length and conjugate distances.</p>",
    "heading": "Misconception 7: Optical power and magnification are the same",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> That rule belongs to an ideal thin lens. A compound system is described by principal planes or explicit ray tracing.</p>",
    "heading": "Misconception 8: The center ray of a thick compound system is undeviated",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> It is a virtual object for that lens; incident rays are converging and the signed object distance is negative.</p>",
    "heading": "Misconception 9: An intermediate image beyond the next lens cannot be used",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> It initially reduces many aberrations but increases diffraction and reduces light. An optimum aperture balances effects.</p>",
    "heading": "Misconception 10: Stopping down always sharpens an image",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> It results primarily from wavelength-dependent refractive index and thus wavelength-dependent focal power.</p>",
    "heading": "Misconception 11: Chromatic aberration is caused by different source brightnesses",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> A finite aperture still diffracts. Aberration correction cannot remove the wave-optical point-spread function.</p>",
    "heading": "Misconception 12: An aberration-free lens has infinite resolution",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Magnification beyond the system's optical and detector resolution is empty magnification.</p>",
    "heading": "Misconception 13: More magnification always reveals more information",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> It belongs to the first zero of a uniformly illuminated circular aperture. Other pupils, illumination, coherence, and criteria give different coefficients.</p>",
    "heading": "Misconception 14: The number 1.22 applies to every resolution problem",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> One wave is an order-of-magnitude boundary for phase significance, not a universal imaging specification. High-quality systems often require much smaller errors.</p>",
    "heading": "Misconception 15: A one-wave optical-path error is always acceptable",
    "kind": "alert"
   },
   {
    "body": "<ul><li>Geometrical optics is a powerful short-wavelength approximation; detailed lens design usually relies on numerical ray tracing.</li><li>For <i>h&lt;&lt; d</i>, a diagonal path exceeds its base by approximately <i>h<sup>2</sup>/(2d)</i>.</li><li>Point imaging is governed by stationary optical path. The exact finite-conjugate refracting surface is generally not spherical.</li><li>Spherical surfaces are practical and focus paraxial rays according to <i>n<sub>1</sub>/s+n<sub>2</sub>/s'=(n<sub>2</sub>-n<sub>1</sub>)/R</i>.</li><li>Signed distances distinguish real and virtual conjugates. A negative result is information, not failure.</li><li>A plane interface gives apparent-depth effects through <i>s'=-(n<sub>2</sub>/n<sub>1</sub>)s</i>.</li><li>Front and rear focal lengths divided by their corresponding indices are equal for the same centered system.</li><li>The thin-lens maker relation connects focal length with relative index and two curvatures.</li><li>In the same surrounding medium, <i>1/s+1/s'=1/f</i>.</li><li>Signed lateral magnification is <i>m=-s'/s</i>, and Newtonian conjugates satisfy <i>xx'=f<sup>2</sup></i>.</li><li>Multiple lenses are solved sequentially; an intermediate point beyond the next lens is its virtual object.</li><li>A compound paraxial system is summarized by effective focal length and principal planes.</li><li>Spherical, chromatic, and off-axis aberrations describe systematic departures from Gaussian imaging.</li><li>Wavefront error is optical-path difference across the pupil; phase error is <i>2π W/λ</i>.</li><li>Diffraction sets a finite point-spread width even in a perfectly corrected system.</li><li>Microscope resolution scales as <i>λ/(2 NA)</i>; circular-aperture angular resolution scales as <i>1.22λ/D</i> under Rayleigh's criterion.</li><li>Magnification changes size, while resolution determines distinguishable information.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\Delta=\\sqrt{d^2+h^2}-d=\\frac{h^2}{\\sqrt{d^2+h^2}+d}\\approx \\frac{h^2}{2d}</span><span class=\"fl-display\">\\mathrm{OPL}=\\sum_i n_i\\ell_i,\\quad  t=\\frac{\\mathrm{OPL}}c</span>",
    "heading": "Geometry and optical path",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">\\frac{n_1}s+\\frac{n_2}{s'}=\\frac{n_2-n_1}R</span><span class=\"fl-display\">f=\\frac{n_1R}{n_2-n_1},\\quad  f'=\\frac{n_2R}{n_2-n_1}</span><span class=\"fl-display\">\\frac f{n_1}=\\frac{f'}{n_2}</span><span class=\"fl-display\">R\\to\\infty\\quad \\Rightarrow\\quad  s'=-\\frac{n_2}{n_1}s</span>",
    "heading": "Spherical refracting surface",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">\\frac1f=\\left(\\frac{n_\\ell}{n_m}-1\\right)\\left(\\frac1{R_1}-\\frac1{R_2}\\right)</span><span class=\"fl-display\">\\frac1s+\\frac1{s'}=\\frac1f</span><span class=\"fl-display\">P=\\frac1f,\\quad 1\\ \\mathrm D=1\\ \\mathrm m^{-1}</span><span class=\"fl-display\">m=\\frac{y'}y=-\\frac{s'}s</span><span class=\"fl-display\">x=s-f,\\quad  x'=s'-f,\\quad  xx'=f^2</span>",
    "heading": "Thin lenses",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">s_2=d-s_1'</span><span class=\"fl-display\">\\frac1F=\\frac1{f_1}+\\frac1{f_2}-\\frac d{f_1f_2}</span><span class=\"fl-display\">m_{\\mathrm{total}}=\\prod_i m_i</span>",
    "heading": "Compound lenses",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">\\Delta\\phi =\\frac{2\\pi W}{\\lambda }</span><span class=\"fl-display\">\\mathrm{NA}=n\\sin \\theta</span><span class=\"fl-display\">d_{\\min}\\approx \\frac{\\lambda _0}{2\\mathrm{NA}}</span><span class=\"fl-display\">\\theta _R\\approx 1.22\\frac{\\lambda }D</span>",
    "heading": "Aberration and resolution",
    "major": true
   },
   {
    "body": "<p><b>Aberration:</b> A systematic departure of an optical image from ideal paraxial mapping.</p><p><b>Airy pattern:</b> The diffraction pattern of a circular pupil, with a central disk and surrounding rings.</p><p><b>Apparent depth:</b> Virtual-image depth produced by refraction at a plane interface.</p><p><b>Cartesian oval:</b> A curve whose weighted distances from two points satisfy a point-imaging optical-path condition.</p><p><b>Chromatic aberration:</b> Wavelength-dependent focus or magnification caused by dispersion.</p><p><b>Coma:</b> An asymmetric off-axis aberration producing a comet-like point image.</p><p><b>Conjugate points:</b> Object and image points mapped into one another by an optical system.</p><p><b>Diopter:</b> Unit of optical power equal to one inverse metre.</p><p><b>Diffraction:</b> Wave spreading and interference caused by finite apertures or structures.</p><p><b>Dispersion:</b> Dependence of refractive index on wavelength or frequency.</p><p><b>Distortion:</b> Field-dependent mapping error that changes image geometry without necessarily blurring local points.</p><p><b>Effective focal length:</b> Focal length of the paraxial equivalent system measured from its principal planes.</p><p><b>Focal point:</b> Axial point associated with parallel input or output rays.</p><p><b>Geometrical optics:</b> Short-wavelength approximation describing propagation with rays.</p><p><b>Lateral magnification:</b> Signed ratio <i>y'/y</i> of image height to object height.</p><p><b>Numerical aperture:</b> <i>nsinθ</i>, measuring the object-side angular acceptance in a medium.</p><p><b>Optical path length:</b> Refractive-index-weighted distance <i>∫ n ds</i>.</p><p><b>Optical power:</b> Reciprocal focal length in metres.</p><p><b>Paraxial ray:</b> Ray sufficiently close to the axis and at sufficiently small angle for first-order approximations.</p><p><b>Principal planes:</b> Reference planes from which Gaussian object, image, and focal distances of a compound system are measured.</p><p><b>Real image:</b> Image at which actual rays converge, allowing capture on a screen.</p><p><b>Resolution:</b> Ability to distinguish object detail under a stated criterion and signal condition.</p><p><b>Spherical aberration:</b> Aperture-dependent focus error of spherical surfaces for an on-axis point.</p><p><b>Stationary optical path:</b> Path for which first-order variation of optical travel time vanishes.</p><p><b>Virtual image:</b> Image point located by backward extensions of diverging rays.</p><p><b>Wavefront error:</b> Optical-path difference between an actual wavefront and a chosen ideal reference.</p>",
    "heading": "Glossary"
   }
  ]
 }
]);
