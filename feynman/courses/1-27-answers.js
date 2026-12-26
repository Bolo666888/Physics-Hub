Feynman.add('1-27', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 5,
  "why": "<p>Geometrical optics is the short-wavelength or high-frequency approximation in which light propagation is represented by rays. It predicts paths and first-order images while wave optics supplies interference and finite-aperture spreading.</p>",
  "other": {
   "A": "<p>Spherical lenses obey exact refraction at each point, but the simple Gaussian focus is paraxial. Marginal rays generally exhibit aberration, and all finite pupils diffract.</p>",
   "B": "<p>Ray language does not automatically imply a particle theory, and ordinary geometrical ray tracing omits diffraction rather than including it.</p>",
   "D": "<p>The approximation applies to reflection, refraction, graded media, and compound instruments, provided the relevant scales and observables justify it.</p>"
  }
 },
 "MCQ-02": {
  "answer": "A",
  "page": 5,
  "why": "<p>Rationalization gives <i>Δ=h<sup>2</sup>/(√(d<sup>2</sup>+h<sup>2</sup>)+d)</i>. When <i>h&lt;&lt; d</i>, the denominator is approximately <i>2d</i>.</p><p>The dimensional and limiting checks identify A even before detailed algebra.</p>",
  "other": {
   "B": "<p><i>h/d</i> is dimensionless, while <i>Δ</i> must have dimensions of length. It also has the wrong leading dependence on height.</p>",
   "C": "<p>This is four times the correct leading term. The factor <i>1/2</i> comes from the expansion of the square root.</p>",
   "D": "<p><i>d<sup>2</sup>/(2h)</i> has length dimensions but grows as the offset shrinks, contrary to the exact geometry. The excess must tend to zero when <i>h→0</i>.</p>"
  }
 },
 "MCQ-03": {
  "answer": "D",
  "page": 5,
  "why": "<p><i>OPL=(1.50)(0.20)+(1.00)(0.40)=0.30+0.40=0.70 m</i>.</p><p>Optical path length is refractive-index-weighted distance. Dividing it by <i>c</i> gives travel time in a stationary, nondispersive description at the specified wavelength.</p>",
  "other": {
   "A": "<p>This value omits part of the index weighting and is smaller than the <i>0.60 m</i> geometric length even though all indices are at least one.</p>",
   "B": "<p><i>0.60 m</i> is the geometric path, not the optical path. It would be correct only if both segments had index one.</p>",
   "C": "<p>This can result from weighting only half the glass contribution.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 6,
  "why": "<p>Perfect finite-conjugate point imaging requires an equal or stationary optical-path surface, generally a Cartesian oval. A sphere matches the needed sag to leading paraxial order but differs at larger ray heights.</p><p>Thus the limitation comes from using a manufacturable spherical approximation, not from an absence of refraction.</p>",
  "other": {
   "A": "<p>Spheres refract normally according to Snell's law; their ease of fabrication is why they are common.</p>",
   "C": "<p>A sphere has a well-defined center and radius everywhere, including its vertex.</p>",
   "D": "<p>Refraction occurs for both paraxial and marginal rays. The issue is that their intersection points differ when higher-order terms matter.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 6,
  "why": "<p>A paraxial ray lies close enough to the optical axis and at a small enough angle that <i>sinθ</i>, <i>tanθ</i>, and <i>θ</i> can be identified to first order.</p>",
  "other": {
   "A": "<p>Zero wavelength is neither physical nor the definition. Geometrical optics uses wavelength small relative to system scales.</p>",
   "C": "<p>A chief or construction ray may cross a center, but most paraxial rays do not pass through every lens center.</p>",
   "D": "<p>Paraxial optics works in any homogeneous optical medium; the index is included in refraction and reduced-angle formulas.</p><p>\"Paraxial\" is a model tolerance, not one universal numerical angle. The acceptable range depends on required accuracy.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 6,
  "why": "<p>With light initially left to right, the radius is positive when the center is right of the vertex and negative when it is left.</p><p>Keeping each sign tied to a drawn location prevents one property from being confused with another.</p>",
  "other": {
   "B": "<p>Image reality determines the sign of <i>s'</i>, not automatically the sign of <i>R</i>. A positive-radius surface can form either real or virtual images depending on object distance and indices.</p>",
   "C": "<p>Index decrease affects the power factor <i>n<sub>2</sub>-n<sub>1</sub></i>; it does not redefine the geometric center.</p>",
   "D": "<p>An object on the right would affect the sign of <i>s</i>, while radius retains its separate geometrical definition.</p>"
  }
 },
 "MCQ-07": {
  "answer": "C",
  "page": 6,
  "why": "<p>A single refracting surface obeys <span class=\"fl-inline\">n_1/s+n_2/s'=(n_2-n_1)/R</span>. Using millimetres throughout, isolate the image term.</p><span class=\"fl-display\">\\frac{1.50}{s'}=\\frac{0.50}{100}-\\frac1{200}=0.</span><p>The object is at the front focal point. The refracted rays are parallel, so no finite image distance satisfies the equation.</p>",
  "other": {
   "A": "<p>A negative finite image would require the object to lie inside the front focal distance, which it does not in the special boundary case here.</p>",
   "B": "<p>Substitution does not yield a remaining outgoing vergence corresponding to <i>150 mm</i>.</p>",
   "D": "<p><i>600 mm</i> would require <i>1.5/s'=0.0025 mm<sup>−1</sup></i>, which would overfill the right side.</p>"
  }
 },
 "MCQ-08": {
  "answer": "D",
  "page": 7,
  "why": "<p>From <i>f=n<sub>1</sub>R/(n<sub>2</sub>-n<sub>1</sub>)</i> and <i>f'=n<sub>2</sub>R/(n<sub>2</sub>-n<sub>1</sub>)</i>, division gives <i>f/n<sub>1</sub>=f'/n<sub>2</sub></i>.</p><p>This relation is a paraxial cardinal property and agrees with reciprocity. It is important to associate each focal distance with the refractive index of its corresponding object- or image-space medium.</p>",
  "other": {
   "A": "<p>Multiplying each index by the opposite focal length reverses the established ratio.</p>",
   "B": "<p>Equal focal distances hold when the first and last refractive indices are equal, not for an arbitrary single interface.</p>",
   "C": "<p>Their sum is not generally the radius and even carries sign complications.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 7,
  "why": "<p>A negative image distance places the image on the incident side. Actual outgoing rays diverge, while their backward extensions meet at the virtual image.</p><p>A screen at the negative coordinate cannot intercept a focused outgoing bundle, although an eye or later optical element can respond to the diverging bundle as if it came from that point.</p>",
  "other": {
   "B": "<p>A powered surface can form a virtual image; zero power is neither necessary nor implied.</p>",
   "C": "<p>Actual convergence on the outgoing side is the definition of a positive-distance real image under this convention.</p>",
   "D": "<p>A negative result can be physically correct. The sign should trigger a ray interpretation, not automatic correction.</p>"
  }
 },
 "MCQ-10": {
  "answer": "C",
  "page": 7,
  "why": "<p>For water-to-air plane refraction, the virtual-image magnitude is <i>1.20/1.33=0.902 m</i>, so the apparent depth is about <i>0.90 m</i>.</p><p>The signed result is <i>s'=-(1.00/1.33)(1.20)=-0.902 m</i>; the negative sign places the virtual image below the surface.</p>",
  "other": {
   "A": "<p>This is one third the real depth and does not follow the index ratio.</p>",
   "B": "<p>It corresponds to a much larger effective refractive index than water.</p>",
   "D": "<p>Multiplying by <i>1.33</i> describes the reverse viewing arrangement, such as observing an air-side object from the denser medium.</p>"
  }
 },
 "MCQ-11": {
  "answer": "B",
  "page": 8,
  "why": "<p>Treating the outgoing index formally as the negative of the incident index reverses propagation direction algebraically and yields the signed spherical-mirror relation.</p><p>The device is useful only when the radius, object, and image signs stay consistent. A separate mirror convention can then convert the result to positive real distances.</p>",
  "other": {
   "A": "<p>Dispersion requires wavelength-dependent index; the substitution is unrelated to color dependence.</p>",
   "C": "<p>The substitution is a mnemonic. An ordinary reflecting coating does not thereby become a homogeneous negative-index medium.</p>",
   "D": "<p>The resulting mirror equation remains paraxial for a spherical mirror, so marginal-ray spherical aberration remains.</p>"
  }
 },
 "MCQ-12": {
  "answer": "D",
  "page": 8,
  "why": "<p><i>1/f=(0.50)[1/0.20-1/(-0.20)]=(0.50)(10)=5.0 m<sup>−1</sup></i>, so <i>f=0.20 m</i>.</p><p>The limiting check <i>n→1</i> would send the focal length to infinity. The positive answer agrees with a converging biconvex lens in lower-index air.</p>",
  "other": {
   "A": "<p>The two curvatures of this biconvex lens add positive power; a negative focal length has the wrong sign.</p>",
   "B": "<p>This doubles the correct power, commonly from forgetting the factor <i>n-1=0.50</i>.</p>",
   "C": "<p>This uses only one of the two equal-magnitude surfaces.</p>"
  }
 },
 "MCQ-13": {
  "answer": "C",
  "page": 8,
  "why": "<p>When <i>n<sub>m</sub>→ n<sub>ℓ</sub></i>, the relative-index factor tends to zero, interfaces become optically invisible, and focal length tends to infinity.</p><p>If the surrounding index exceeds the lens index, the relative-index factor becomes negative, so the sign of the lens's power can reverse.</p>",
  "other": {
   "A": "<p>Power depends on relative index <i>n<sub>ℓ</sub>/n<sub>m</sub>-1</i>, which shrinks rather than grows as the values approach.</p>",
   "B": "<p>Immersion changes refraction even though surface shapes remain fixed.</p>",
   "D": "<p>Wavefront error is not fixed at one wave by index matching; ideally the lens simply loses refractive power.</p>"
  }
 },
 "MCQ-14": {
  "answer": "A",
  "page": 9,
  "why": "<p>Power is reciprocal focal length in metres: <i>P=1/(-0.250)=-4.00 m<sup>−1</sup>=-4.00 D</i>.</p><p>Negative power identifies a diverging element under the stated convention. Power is not magnification; image scale still depends on object distance.</p>",
  "other": {
   "B": "<p>This repeats focal length as though diopters were metres rather than inverse metres.</p>",
   "C": "<p>It has both the wrong dimension conversion and wrong sign.</p>",
   "D": "<p>Its magnitude is the reciprocal correctly, but the positive sign would describe a converging lens.</p>"
  }
 },
 "MCQ-15": {
  "answer": "B",
  "page": 9,
  "why": "<p>Use positive distances for a real object and image on opposite sides of the lens. Subtract the object vergence from the lens power.</p><span class=\"fl-display\">\\frac1{s'}=\\frac1f-\\frac1s</span><span class=\"fl-display\">=\\left(\\frac1{100}-\\frac1{300}\\right)\\mathrm{mm}^{-1}</span><span class=\"fl-display\">=\\frac1{150}\\,\\mathrm{mm}^{-1}.</span><p>Thus <span class=\"fl-inline\">s'=150\\,\\mathrm{mm}</span>. Since <span class=\"fl-inline\">s&gt;2f</span>, the real image should fall between <span class=\"fl-inline\">f</span> and <span class=\"fl-inline\">2f</span>, as this answer does.</p>",
  "other": {
   "A": "<p>This lies inside the focal distance and cannot be the real image for an object beyond the focus.</p>",
   "C": "<p>This can result from subtracting distances rather than reciprocal vergences.</p>",
   "D": "<p>At this distance the reciprocal sum would be <span class=\"fl-inline\">1/300+1/400=7/1200</span> in inverse millimeters, below the required <span class=\"fl-inline\">1/100</span>.</p>"
  }
 },
 "MCQ-16": {
  "answer": "D",
  "page": 9,
  "why": "<p>Substitution gives <i>1/s'=1/f-1/(2f)=1/(2f)</i>, so <i>s'=2f</i>. Magnification <i>m=-s'/s=-1</i>, indicating equal size and inversion.</p><p>This symmetric conjugate pair is useful experimentally because equal-size object and image simplify the identification of the <i>2f</i> positions.</p>",
  "other": {
   "A": "<p>A real image of an object at <i>2f</i> does not form inside the focal distance.</p>",
   "B": "<p>Parallel output occurs for an object at <i>f</i>, not <i>2f</i>.</p>",
   "C": "<p>The focal plane receives parallel input from infinity.</p>"
  }
 },
 "MCQ-17": {
  "answer": "A",
  "page": 9,
  "why": "<p>A paraxial ray through the center of a thin lens in air continues straight. The object and image triangles lie on opposite sides of the optical axis, giving the signed ratio</p><span class=\"fl-display\">m=\\frac{h'}h=-\\frac{s'}s=-\\frac{240}{120}=-2.00.</span><p>A <span class=\"fl-inline\">5\\,\\mathrm{mm}</span> upward object therefore has an image extending <span class=\"fl-inline\">10\\,\\mathrm{mm}</span> below the axis. The sign records the inversion.</p>",
  "other": {
   "B": "<p>Dividing the object distance by the image distance gives the inverse scale. Here the image triangle is twice as long as the object triangle.</p>",
   "C": "<p>It reverses the ratio and loses inversion.</p>",
   "D": "<p>It has the correct magnitude but wrong sign; a positive value would describe an upright image.</p>"
  }
 },
 "MCQ-18": {
  "answer": "C",
  "page": 10,
  "why": "<p>In the Newtonian convention, distances are measured from the focal points and <span class=\"fl-inline\">xx'=f^2</span>. Thus</p><span class=\"fl-display\">x'=\\frac{(50\\ \\mathrm{mm})^2}{25\\ \\mathrm{mm}}=100\\ \\mathrm{mm}.</span><p>The corresponding distances from the lens are <span class=\"fl-inline\">s=75\\ \\mathrm{mm}</span> and <span class=\"fl-inline\">s'=150\\ \\mathrm{mm}</span>. Substitution gives <span class=\"fl-inline\">1/75+1/150=1/50</span> in inverse millimetres.</p>",
  "other": {
   "A": "<p>Equal offsets occur only when both equal <i>f</i>, corresponding to the <i>2f</i>-to-<i>2f</i> case.</p>",
   "B": "<p>This product would be <i>1250 mm<sup>2</sup></i>, only half <i>f<sup>2</sup></i>.</p>",
   "D": "<p>It may come from adding <i>f</i> before applying the product relation.</p>"
  }
 },
 "MCQ-19": {
  "answer": "C",
  "page": 10,
  "why": "<p>A ray aimed through the front focal point emerges parallel to the optical axis in the ideal thin-lens construction.</p><p>Together with the parallel-to-rear-focus rule and approximate undeviated central ray, this rule locates the paraxial image. These are construction shortcuts, not claims that only three physical rays exist.</p>",
  "other": {
   "A": "<p>A parallel incident ray through a positive lens exits through the rear focus, not parallel.</p>",
   "B": "<p>The wording reverses incident and outgoing geometry.</p>",
   "D": "<p>The lens refracts rather than reflects the construction ray.</p>"
  }
 },
 "MCQ-20": {
  "answer": "B",
  "page": 10,
  "why": "<p>With <i>f&lt;0</i> and <i>s&gt;0</i>, the lens equation gives <i>s'&lt;0</i>. Magnification <i>m=-s'/s</i> is positive and smaller than one, so the image is virtual, upright, and reduced.</p><p>The limiting image for a very distant object lies at the front focal point, <i>s'→ f&lt;0</i>.</p>",
  "other": {
   "A": "<p>A single negative lens receiving a real object does not make a real enlarged image.</p>",
   "C": "<p>The reduced size is plausible, but a positive-distance real image is not.</p>",
   "D": "<p>The image is upright, and its magnitude is normally below unity.</p>"
  }
 },
 "MCQ-21": {
  "answer": "D",
  "page": 11,
  "why": "<p>If <i>s<sub>1</sub>'&gt;d</i>, the convergence point lies to the right of lens 2. Rays arrive there converging, and <i>s<sub>2</sub>=d-s<sub>1</sub>'&lt;0</i>, the definition of a virtual object.</p><p>Drawing the intermediate point before applying the second lens prevents the common mistake of forcing every stage's object distance to be positive.</p>",
  "other": {
   "A": "<p>Reality relative to lens 1 does not determine object sign relative to lens 2; location and ray direction do.</p>",
   "B": "<p><i>s<sub>2</sub></i> is zero only if the first image lies exactly at lens 2.</p>",
   "C": "<p>The coordinate origins differ by the lens separation.</p>"
  }
 },
 "MCQ-22": {
  "answer": "A",
  "page": 11,
  "why": "<p>A point <i>40 mm</i> left of lens 2 is on its incident side. Rays diverge from or have passed through that point, so <i>s<sub>2</sub>=+40 mm</i>.</p><p>The phrase \"intermediate image\" refers to lens 1. Its classification must be reconsidered geometrically for lens 2.</p>",
  "other": {
   "B": "<p>Negative object distance would place the convergence point to the right of lens 2.</p>",
   "C": "<p>The question specifies an object for lens 2, not its output image.</p>",
   "D": "<p>Any paraxial ray bundle has an object vergence, real or virtual, that can be propagated.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 11,
  "why": "<p>The individual powers are <span class=\"fl-inline\">P_1=5.0\\ \\mathrm D</span> and <span class=\"fl-inline\">P_2=10.0\\ \\mathrm D</span>. Because propagation between the lenses changes the ray height at lens 2, include the separation term.</p><span class=\"fl-display\">P_{\\rm eq}=P_1+P_2-dP_1P_2</span><span class=\"fl-display\">=[15.0-0.05(5.0)(10.0)]\\,\\mathrm D=12.5\\ \\mathrm D.</span><p>The effective focal length is <span class=\"fl-inline\">0.080\\ \\mathrm m</span>. Locating a focal point relative to the lens hardware also requires the corresponding principal plane.</p>",
  "other": {
   "A": "<p>The two lenses in contact would supply <span class=\"fl-inline\">15.0\\,\\mathrm D</span>. The actual separation removes only <span class=\"fl-inline\">2.5\\,\\mathrm D</span>, so the power stays above <span class=\"fl-inline\">7.5\\,\\mathrm D</span>.</p>",
   "C": "<p><i>15.0 D</i> is the contact value and omits separation.</p>",
   "D": "<p>The separation term is subtracted for two positive powers, not added.</p>"
  }
 },
 "MCQ-24": {
  "answer": "C",
  "page": 11,
  "why": "<p>Contact powers add: <i>P=6.0-2.0=4.0 D</i>, so <i>F=1/4.0=0.250 m</i>.</p><p>The result lies between the positive lens's <i>0.167 m</i> focal length and infinity because the negative lens weakens it.</p>",
  "other": {
   "A": "<p>The positive component dominates, so the combination is not diverging.</p>",
   "B": "<p>This is the reciprocal of the <i>+6.0 D</i> element alone.</p>",
   "D": "<p>This corresponds to <i>2.0 D</i>, as if the powers had been subtracted in the wrong order or magnitude.</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 12,
  "why": "<p>Object and image distances for the equivalent Gaussian system are measured from the front and rear principal planes. The planes account for distributed refraction within a thick system.</p><p>Effective focal length alone gives scale, not the position of the equivalent reference planes, so it cannot by itself locate a focal screen from an arbitrary housing surface.</p>",
  "other": {
   "A": "<p>Principal planes summarize first-order mapping but do not remove the physical diffraction of a finite pupil.</p>",
   "B": "<p>Systems can contain multiple media and glasses.</p>",
   "C": "<p>The aperture stop has a separate location and role; it is not generally a principal plane.</p>"
  }
 },
 "MCQ-26": {
  "answer": "B",
  "page": 12,
  "why": "<p>First-order matrices are linear in height and angle. Spherical aberration, coma, and other higher-order finite-aperture effects require exact or higher-order tracing.</p><p>Matrix optics efficiently yields effective focal length and principal planes, but its elegance should not be mistaken for finite-field perfection.</p>",
  "other": {
   "A": "<p>Translation is one of the simplest ray matrices.</p>",
   "C": "<p>Matrices represent lenses, spaces, refracting surfaces, mirrors, and compound centered systems.</p>",
   "D": "<p>Proper matrices are consistent with paraxial reciprocity and optical invariants.</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 12,
  "why": "<p>Spherical aberration makes paraxial and marginal rays from the same on-axis object intersect the axis at different longitudinal positions.</p><p>An aperture stop can reduce spherical aberration by rejecting large-height rays, though diffraction grows as the stop becomes very small.</p>",
  "other": {
   "B": "<p>Color-dependent focus is chromatic aberration, not spherical aberration.</p>",
   "C": "<p>Detector sampling is a separate image-recording limitation.</p>",
   "D": "<p>Coincident or separated principal planes are first-order system properties, not this aberration.</p>"
  }
 },
 "MCQ-28": {
  "answer": "D",
  "page": 13,
  "why": "<p>Reducing the diameter <span class=\"fl-inline\">D</span> blocks marginal rays, which often have the largest focusing errors. For a uniformly illuminated circular opening the first diffraction minimum lies at a small angle of approximately</p><span class=\"fl-display\">\\theta_1\\simeq1.22\\,\\frac{\\lambda}{D}.</span><p>Halving the aperture doubles this diffraction angle. At the same time only a quarter of the original area admits light. The best setting depends on how much aberration, diffraction and light loss the image can tolerate.</p>",
  "other": {
   "A": "<p>Removing marginal rays can reduce spherical aberration. A smaller pupil spreads the diffraction pattern over a larger angle.</p>",
   "B": "<p>Aperture directly controls admitted ray height and diffraction width.</p>",
   "C": "<p>Stopping down does not remove the wavelength dependence of refractive index.</p>"
  }
 },
 "MCQ-29": {
  "answer": "C",
  "page": 13,
  "why": "<p>Lens power scales roughly with <i>n(λ)-1</i>. The larger blue index gives larger positive power and shorter focal length.</p><p>This statement is typical rather than universal for every material and spectral region; a responsible calculation uses measured dispersion data.</p>",
  "other": {
   "A": "<p>Under ordinary normal dispersion, blue usually has the larger, not smaller, refractive index.</p>",
   "B": "<p>Equal color focus would require special correction or negligible dispersion.</p>",
   "D": "<p>Blue light normally transmits, although absorption and coating response may differ.</p>"
  }
 },
 "MCQ-30": {
  "answer": "A",
  "page": 13,
  "why": "<p>Positive and negative elements made from glasses with different dispersion can cancel net power variation at selected wavelengths while retaining desired total power.</p><p>An achromat does not make focal length independent of wavelength everywhere; secondary spectrum and higher-order chromatic errors remain.</p>",
  "other": {
   "B": "<p>Zero radius would imply unphysical infinite curvature.</p>",
   "C": "<p>Vanishing numerical aperture would prevent useful imaging rather than selectively correct color.</p>",
   "D": "<p>Resampling cannot change the wavelength-dependent physical focus before detection.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 13,
  "why": "<p>Coma is an off-axis aberration in which different pupil zones form displaced, differently scaled patches, producing an asymmetric tail.</p><p>Coma can be reduced through lens shape, stop placement, symmetry, and multi-element correction, always over a specified field.</p>",
  "other": {
   "A": "<p>Field curvature places best focus on a curved surface but does not specifically create a comet-shaped point.</p>",
   "C": "<p>Spherical aberration is rotationally symmetric for an on-axis object and usually produces a symmetric blur.</p>",
   "D": "<p>Longitudinal color separates wavelength foci and produces color defocus, not the characteristic monochromatic comet form.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 14,
  "why": "<p>Distortion changes the mapping of image height with field. Straight lines can bow into barrel or pincushion shapes even if local point images are sharp.</p><p>This distinction matters because refocusing cannot repair distortion, whereas calibration and geometric remapping sometimes can.</p>",
  "other": {
   "A": "<p>Astigmatism separates sagittal and tangential focus and produces directional blur.</p>",
   "B": "<p>Spherical aberration changes focus with aperture height.</p>",
   "D": "<p>Diffraction broadens point responses and limits fine detail but does not by itself create the usual field-dependent barrel mapping.</p>"
  }
 },
 "MCQ-33": {
  "answer": "A",
  "page": 14,
  "why": "<p><i>Δφ=2π W/λ=2π(1/4)=π/2</i>.</p><p>The conversion is independent of absolute wavelength once the error is expressed as a fraction of that wavelength. Whether a quarter-wave error is acceptable depends on how it is measured and the system criterion.</p>",
  "other": {
   "B": "<p>It omits the factor of two connecting cycles to radians.</p>",
   "C": "<p><i>π</i> corresponds to a half-wave optical-path difference.</p>",
   "D": "<p><i>2π</i> corresponds to one full wavelength.</p>"
  }
 },
 "MCQ-34": {
  "answer": "D",
  "page": 14,
  "why": "<p>Count the number of vacuum wavelengths in the optical path difference <span class=\"fl-inline\">W</span>, then multiply by <span class=\"fl-inline\">2\\pi</span> to convert cycles to radians.</p><span class=\"fl-display\">\\frac W{\\lambda_0}=\\frac{120\\,\\mathrm{nm}}{600\\,\\mathrm{nm}}=0.20,</span><span class=\"fl-display\">|\\Delta\\phi|=2\\pi(0.20)=0.40\\pi\\,\\mathrm{rad}.</span><p>The given distance already measures optical path. For a mirror moved normally under normal incidence the optical path changes by twice the displacement, so <span class=\"fl-inline\">60\\,\\mathrm{nm}</span> of mirror motion in air would suffice.</p>",
  "other": {
   "A": "<p>This fraction of a cycle corresponds to only <span class=\"fl-inline\">0.02(600\\,\\mathrm{nm})=12\\,\\mathrm{nm}</span>.</p>",
   "B": "<p>One tenth of a cycle requires <span class=\"fl-inline\">60\\,\\mathrm{nm}</span> of optical path difference. That is half the stated difference.</p>",
   "C": "<p>Half a cycle would require <span class=\"fl-inline\">300\\,\\mathrm{nm}</span> of optical path difference and give a phase offset of <span class=\"fl-inline\">\\pi</span>.</p>"
  }
 },
 "MCQ-35": {
  "answer": "B",
  "page": 15,
  "why": "<p>Even if geometrical optical paths are perfectly equal, a finite pupil produces a diffraction pattern rather than a delta-function point.</p><p>The boundary is conceptual: once path differences are fractions of a wavelength, phase and interference-not increasingly precise independent rays-control image structure.</p>",
  "other": {
   "A": "<p>Snell's law remains relevant at microscopic scales within its material and wave assumptions; one metre has no special status.</p>",
   "C": "<p>Ordinary refractive index does not become zero merely because correction is fine.</p>",
   "D": "<p>Principal planes remain a valid first-order description.</p>"
  }
 },
 "MCQ-36": {
  "answer": "D",
  "page": 15,
  "why": "<p>Numerical aperture measures the cone of accepted rays weighted by the refractive index of the object medium. Multiply the index by the sine of the cone half-angle.</p><span class=\"fl-display\">\\mathrm{NA}=n\\sin\\theta=(1.50)(0.80)=1.20.</span><p>The sine is bounded by one, so the numerical aperture is bounded by <span class=\"fl-inline\">n</span>. Immersion in oil allows values above one.</p>",
  "other": {
   "A": "<p>Dividing by <span class=\"fl-inline\">n</span> would make the numerical aperture smaller in oil at a fixed angle. The index multiplies the sine in this definition.</p>",
   "B": "<p>It is smaller than <i>sinθ</i> despite the medium index exceeding one.</p>",
   "C": "<p>The sine alone would give the numerical aperture for the same cone in an index-one medium.</p>"
  }
 },
 "MCQ-37": {
  "answer": "C",
  "page": 15,
  "why": "<p>Substitute the vacuum wavelength and numerical aperture into the specified Abbe estimate.</p><span class=\"fl-display\">d\\approx\\frac{\\lambda_0}{2\\,\\mathrm{NA}}=\\frac{500\\ \\mathrm{nm}}{2(1.00)}=250\\ \\mathrm{nm}.</span><p>This is a spatial scale under the chosen criterion. The contrast observed in an image also depends on illumination coherence, aberrations and detector sampling.</p>",
  "other": {
   "A": "<p>For <span class=\"fl-inline\">\\mathrm{NA}=1</span> the given criterion divides the vacuum wavelength by two. Doubling it would predict a resolution scale four times too large.</p>",
   "B": "<p>It omits the factor <i>2</i> in the stated criterion.</p>",
   "D": "<p>It divides by four instead of two.</p>"
  }
 },
 "MCQ-38": {
  "answer": "A",
  "page": 16,
  "why": "<p>A clear circular aperture has its first Airy minimum at approximately <i>1.22λ/D</i>, which Rayleigh uses as a two-source angular criterion.</p><p>The coefficient <i>1.22</i> is pupil-specific. A slit, annulus, apodized pupil, or different decision criterion produces another response.</p>",
  "other": {
   "B": "<p>It is the reciprocal and is not a small angle.</p>",
   "C": "<p>It resembles a microscope length scale and omits aperture diameter.</p>",
   "D": "<p>It has inverse angular scaling and grows with diameter.</p>"
  }
 },
 "MCQ-39": {
  "answer": "D",
  "page": 16,
  "why": "<p>Replacing <i>D</i> by <i>2D</i> changes <i>1.22λ/D</i> to half its original value.</p><p>A smaller angular number represents finer ideal resolution. Atmospheric seeing may prevent a ground telescope from realizing the full diffraction improvement without adaptive methods.</p>",
  "other": {
   "A": "<p>Resolution angle varies inversely, not directly, with diameter.</p>",
   "B": "<p>Quadratic scaling applies to area and light collection, not the Rayleigh angle.</p>",
   "C": "<p>Diameter is explicitly in the denominator.</p>"
  }
 },
 "MCQ-40": {
  "answer": "B",
  "page": 16,
  "why": "<p>It enlarges the already blurred or sampled image without transmitting additional independent object detail.</p><p>Distinguishing size from information is central: a display can make pixels larger, but only optics and measurements that capture additional spatial frequencies can improve acquired resolution.</p>",
  "other": {
   "A": "<p>Empty magnification can still produce a bright visible image.</p>",
   "C": "<p>Infinite focal length is zero optical power, a different idea.</p>",
   "D": "<p>Real and virtual images can both be magnified meaningfully or emptily.</p>"
  }
 },
 "MCQ-41": {
  "answer": "C",
  "page": 16,
  "why": "<p>Detector sampling must be fine enough to represent the optical image, but it does not supersede diffraction, aberration, contrast, or noise.</p><p>System design matches optical scale to pixel pitch and signal-to-noise. Oversampling may help localization or processing, yet it is not the same as increasing optical passband.</p>",
  "other": {
   "A": "<p>Extra detector samples cannot reconstruct an optical spatial frequency that the pupil transfer function removed.</p>",
   "B": "<p>Numerical aperture is an optical angular and index property, not a pixel dimension.</p>",
   "D": "<p>One sample per period aliases a band-limited sinusoid and cannot generally preserve phase or contrast.</p>"
  }
 },
 "MCQ-42": {
  "answer": "D",
  "page": 17,
  "why": "<p>Coherent fields superpose as complex amplitudes before intensity is calculated, while mutually incoherent point-source intensities add after separate propagation.</p><p>These different addition rules lead to different optical transfer functions and image artifacts. A resolution coefficient derived for one illumination condition should not be transferred blindly to the other.</p>",
  "other": {
   "A": "<p>Coherent light has a well-defined wavelength and phase relation.</p>",
   "B": "<p>Incoherent light also diffracts; its mutual phase relationships differ.</p>",
   "C": "<p>Reciprocity is not restricted to incoherent illumination.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 17,
  "why": "<p>Rearranging <i>1/s+1/s'=1/f</i> gives <i>1/s'=-1/s+1/f</i>, a straight line with slope <i>-1</i> and intercept <i>1/f</i>.</p><p>Deviations from linearity or systematic slope/intercept errors can reveal thick-lens reference problems, aberration, or measurement bias.</p>",
  "other": {
   "B": "<p>It has the wrong slope and would imply no focusing power.</p>",
   "C": "<p>The axes have reciprocal-length units, so slope is dimensionless and cannot equal <i>f</i>.</p>",
   "D": "<p>The reciprocal variables linearize the thin-lens relation.</p>"
  }
 },
 "MCQ-44": {
  "answer": "C",
  "page": 17,
  "why": "<p>A common shift in reciprocal distance suggests checking the assumed focal power or calibration before attributing the discrepancy to random scatter. In a plot of <span class=\"fl-inline\">1/s'</span> against <span class=\"fl-inline\">1/s</span>, an incorrect <span class=\"fl-inline\">1/f</span> moves the intercept. A fixed distance offset <span class=\"fl-inline\">\\epsilon</span> instead changes <span class=\"fl-inline\">1/s</span> by approximately <span class=\"fl-inline\">-\\epsilon/s^2</span>, so its effect generally varies across the data. Repeat the measurements from the principal planes and compare the two residual patterns.</p>",
  "other": {
   "A": "<p>Tunneling is irrelevant to the centimetre-scale bench geometry.</p>",
   "B": "<p>An imaging residual is not evidence against energy conservation.</p>",
   "D": "<p>Random focus noise should fluctuate rather than maintain a stable signed offset.</p>"
  }
 },
 "MCQ-45": {
  "answer": "B",
  "page": 18,
  "why": "<p>Mechanical backlash and a human tendency to choose focus differently depending on approach can create directional bias. Approaching from both sides reveals it.</p><p>Repeated bidirectional scans also provide a focus-width estimate rather than a falsely exact single coordinate.</p>",
  "other": {
   "A": "<p>Translating a screen does not change material index.</p>",
   "C": "<p>Wavelength is set by the source and filters.</p>",
   "D": "<p>A screen scan cannot turn a fundamentally diverging bundle into a real image.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 18,
  "why": "<p>Higher-order terms decrease with aperture height, so the exact finite-ray result should approach the first-order paraxial prediction as rays approach the axis.</p><p>This limiting test is a powerful software audit because two independently formulated models must agree in their shared domain.</p>",
  "other": {
   "B": "<p>Divergence in that limit suggests a sign, intersection, or refraction error.</p>",
   "C": "<p>Radius signs describe geometry and should not change during an aperture convergence test.</p>",
   "D": "<p>At a single wavelength, shrinking aperture does not create color dependence.</p>"
  }
 },
 "MCQ-47": {
  "answer": "D",
  "page": 18,
  "why": "<p>The curvature factor is unchanged, so compare the index factor <span class=\"fl-inline\">n_\\ell/n_m-1</span> in the thin-lens maker relation. In air it is <span class=\"fl-inline\">+0.50</span>. In the new medium it is</p><span class=\"fl-display\">\\frac{1.50}{1.60}-1=-0.0625.</span><p>A lens of nonzero power therefore reverses sign. For instance, a biconvex lens can become diverging when surrounded by a higher-index material.</p>",
  "other": {
   "A": "<p>Power depends on relative index and cannot remain unchanged.</p>",
   "B": "<p>Finite index contrast and curvature do not produce infinite power here.</p>",
   "C": "<p>Power vanishes when indices match even with finite radii.</p>"
  }
 },
 "MCQ-48": {
  "answer": "B",
  "page": 18,
  "why": "<p>The lens equation gives <i>1/s'=1/f-1/f=0</i>, so <i>s'→∞</i> and outgoing rays are parallel.</p><p>This reciprocal rule underlies collimators: placing a small source at the focal plane produces a paraxial parallel beam.</p>",
  "other": {
   "A": "<p>An object at <i>2f</i>, not <i>f</i>, images at <i>2f</i>.</p>",
   "C": "<p>A finite powered lens does not focus the bundle at its own plane in this arrangement.</p>",
   "D": "<p>The output is collimated rather than diverging.</p>"
  }
 },
 "MCQ-49": {
  "answer": "C",
  "page": 19,
  "why": "<p><i>m<sub>total</sub>=(-3.0)(-0.50)=+1.50</i>, so the final image is upright relative to the original and enlarged by <i>1.5</i>.</p><p>The intermediate image may be inverted, but the second negative magnification inverts it again.</p>",
  "other": {
   "A": "<p>Sequential magnifications multiply; they do not add.</p>",
   "B": "<p>It has the correct magnitude but misses that two inversions restore upright orientation.</p>",
   "D": "<p>It divides magnitudes rather than multiplying them.</p>"
  }
 },
 "MCQ-50": {
  "answer": "A",
  "page": 19,
  "why": "<p>Resolution depends on wavelength, pupil or numerical aperture, illumination, criterion, contrast, detector, and noise. A defensible number states the relevant assumptions.</p>",
  "other": {
   "B": "<p>Even the wavelength changes in a medium, and coefficients differ among criteria and pupils.</p>",
   "C": "<p>Added magnification cannot restore rejected spatial information.</p>",
   "D": "<p>Focal length sets image scale but does not alone determine pupil diffraction or numerical aperture.</p><p>\"Limit\" is therefore shorthand for a model-specific threshold, not one context-free length attached to every optical instrument.</p>"
  }
 },
 "FRQ-01": {
  "page": 22,
  "why": "<p><b>(a)</b> Write <span class=\"fl-inline\">s=\\sqrt{d^2+h^2}</span>. Direct subtraction can lose precision when <span class=\"fl-inline\">s</span> nearly equals <span class=\"fl-inline\">d</span>. Multiply the difference by <span class=\"fl-inline\">(s+d)/(s+d)</span> and use <span class=\"fl-inline\">s^2-d^2=h^2</span>.</p><span class=\"fl-display\">\\Delta=s-d=\\frac{(s-d)(s+d)}{s+d}=\\frac{h^2}{\\sqrt{d^2+h^2}+d}</span><p><b>(b)</b> Substitute the stated distances into the diagonal length. Keep extra digits until the small excess has been calculated.</p><span class=\"fl-display\">s=\\sqrt{1.20^2+0.0600^2}\\,\\mathrm{m}\\approx1.201499\\,\\mathrm{m}</span><p>Evaluate <span class=\"fl-inline\">h^2/(s+d)</span> to obtain <span class=\"fl-inline\">\\Delta_{\\rm exact}\\simeq1.49906\\times10^{-3}\\,\\mathrm m</span>. In the paraxial limit <span class=\"fl-inline\">h/d\\ll1</span>, replace <span class=\"fl-inline\">s+d</span> by <span class=\"fl-inline\">2d</span>. This smaller denominator gives a slightly larger answer.</p><span class=\"fl-display\">\\Delta_\\mathrm{par}=\\frac{0.0600^2}{2(1.20)}\\,\\mathrm{m}=1.50000\\times10^{-3}\\,\\mathrm{m}</span><p><b>(c)</b> The overestimate is about <span class=\"fl-inline\">9.36\\times10^{-7}\\,\\mathrm m</span>. Divide by the exact excess to make the error dimensionless.</p><span class=\"fl-display\">\\frac{\\Delta_\\mathrm{par}-\\Delta_\\mathrm{exact}}{\\Delta_\\mathrm{exact}}\\approx6.25\\times10^{-4}=0.0625\\%</span><p><b>(d)</b> Dividing the two formulas cancels the common <span class=\"fl-inline\">h^2</span>. With <span class=\"fl-inline\">u=h/d</span> the relative error becomes</p><span class=\"fl-display\">\\frac{\\Delta_{\\rm par}}{\\Delta_{\\rm exact}}-1</span><span class=\"fl-display\">=\\frac{s-d}{2d}=\\frac{\\sqrt{1+u^2}-1}{2}</span><span class=\"fl-display\">=\\frac{u^2}{2(\\sqrt{1+u^2}+1)}\\simeq\\frac{u^2}{4}.</span><p>Thus halving <span class=\"fl-inline\">h/d</span> reduces the leading relative error by a factor of four. The quadratic path excess lets us compare near-axis optical paths using height squared and surface curvature. For interference the absolute path error must also be small on the wavelength scale.</p>",
  "review": "<ul><li><b>3 points:</b> Correct rationalization and exact expression.</li><li><b>3 points:</b> Both numerical path excesses with units.</li><li><b>3 points:</b> Correct relative error and percent.</li><li><b>3 points:</b> Correct scaling plus optical relevance.</li></ul><h4>Acceptable alternatives</h4><p>Expanding the square root gives the same relative error. The absolute difference <span class=\"fl-inline\">9.36\\times10^{-7}\\,\\mathrm m</span> is a useful intermediate result. Divide it by the exact excess to answer part (c).</p><h4>Common errors</h4><p>Check the units. The ratio <span class=\"fl-inline\">h/(2d)</span> has no length dimension. Also avoid rounding <span class=\"fl-inline\">s</span> to <span class=\"fl-inline\">1.20\\,\\mathrm m</span> before subtraction, which would erase the excess.</p>"
 },
 "FRQ-02": {
  "page": 24,
  "why": "<p><b>(a)</b> Multiply each geometric segment by its local refractive index before adding lengths. Route A spends less distance in air but incurs an index factor of <span class=\"fl-inline\">1.60</span> in glass.</p><span class=\"fl-display\">\\mathrm{OPL}_A=(1.00)(0.300)+(1.60)(0.150)=0.540\\,\\mathrm{m}</span><span class=\"fl-display\">\\mathrm{OPL}_B=(1.00)(0.550)\\,\\mathrm{m}=0.550\\,\\mathrm{m}</span><p><b>(b)</b> Route B has <i>0.0100 m</i> greater optical path, so</p><span class=\"fl-display\">t_B-t_A=\\frac{0.0100}{2.99792458\\times10^8}\\,\\mathrm{s}\\approx3.34\\times10^{-11}\\,\\mathrm{s}=33.4\\,\\mathrm{ps}</span><p><b>(c)</b> The physical ray makes the first variation of optical travel time vanish under nearby allowed path changes. \"Stationary\" is safer than \"globally shortest\": a physical path need not be the absolute shortest geometric distance, and index weights distance.</p><p><b>(d)</b> A ray-only model is inadequate when aperture or structure is comparable with wavelength, when diffraction or interference determines the observable, when polarization coupling matters, or when near fields are important.</p>",
  "review": "<ul><li><b>3 points:</b> Both optical path lengths.</li><li><b>3 points:</b> Signed time comparison and correct conversion.</li><li><b>3 points:</b> Accurate stationary-path explanation.</li><li><b>3 points:</b> Two valid ray-model limitations.</li></ul><h4>Acceptable alternatives</h4><p>The time difference may be stated as route A arriving <i>33.4 ps</i> earlier. Fermat's principle may be phrased in phase rather than time.</p><h4>Common errors</h4><p>Adding geometric lengths without index weighting gives <i>0.450 m</i> for route A. Calling the path universally shortest misses stationary maxima or saddle behavior.</p>"
 },
 "FRQ-03": {
  "page": 25,
  "why": "<p><b>(a)</b> With incident light left to right, <i>s&gt;0</i> for an object left, <i>s'&gt;0</i> for an image right, and <i>R&gt;0</i> for a center right. Use</p><span class=\"fl-display\">\\frac{n_1}s+\\frac{n_2}{s'}=\\frac{n_2-n_1}R</span><p><b>(b)</b> Use <span class=\"fl-inline\">n_1/s+n_2/s'=(n_2-n_1)/R</span> with <span class=\"fl-inline\">n_1=1</span>. Keep both distances and the signed radius in millimetres.</p><span class=\"fl-display\">\\frac1{240}+\\frac{1.50}{s'}=\\frac{0.50}{80.0}</span><p>Thus <i>1.50/s'=0.0020833 mm<sup>−1</sup></i>, so</p><span class=\"fl-display\">s'=720\\,\\mathrm{mm}</span><p>It is a real image inside the glass.</p><p><b>(c)</b> The front focal point sends a parallel bundle out, so set <span class=\"fl-inline\">1/s'=0</span>. For the rear focal point, send in parallel rays and set <span class=\"fl-inline\">1/s=0</span> instead.</p><span class=\"fl-display\">f=\\frac{n_1R}{n_2-n_1}=160\\,\\mathrm{mm},\\quad  f'=\\frac{n_2R}{n_2-n_1}=240\\,\\mathrm{mm}</span><p><b>(d)</b> The derivation keeps only second-order sag and small-angle terms. Marginal rays sample higher-order spherical geometry and can cross the axis at different positions.</p>",
  "review": "<ul><li><b>3 points:</b> Complete convention and correct equation.</li><li><b>3 points:</b> <i>s'=720 mm</i> with real classification.</li><li><b>3 points:</b> Both focal distances.</li><li><b>3 points:</b> Paraxial limitation explained.</li></ul><h4>Acceptable alternatives</h4><p>A Snell-law small-angle derivation earns full credit. Distances expressed in metres are equivalent.</p><h4>Common errors</h4><p>Omitting the factor <i>n<sub>2</sub></i> from <i>n<sub>2</sub>/s'</i> gives a wrong focus. Assuming <i>f=f'</i> ignores unequal surrounding indices.</p>"
 },
 "FRQ-04": {
  "page": 26,
  "why": "<p><b>(a)</b> The front focal distance is</p><span class=\"fl-display\">f=\\frac{(1.00)(120)}{1.60-1.00}\\,\\mathrm{mm}=200\\,\\mathrm{mm}</span><p>Since <i>s=30.0 mm&lt;f</i>, the positive surface cannot overcome the incident divergence; a virtual image is expected.</p><p><b>(b)</b> Compare the positive surface power with the incoming term <span class=\"fl-inline\">n_1/s</span>. The latter is larger, so subtracting it leaves a negative image term.</p><span class=\"fl-display\">\\frac1{30.0}+\\frac{1.60}{s'}=\\frac{0.60}{120}=0.00500</span><p>Hence</p><span class=\"fl-display\">\\frac{1.60}{s'}\\approx-0.028333,\\quad  s'\\approx-56.5\\,\\mathrm{mm}</span><p><b>(c)</b> Actual rays refract toward the normal but remain divergent. Extending them backward through the surface makes them meet <i>56.5 mm</i> left of the vertex.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-1-27-04.svg\" width=\"720\" height=\"485\" alt=\"Rays fan out from a point in air and bend toward the normal in glass. Their backward extensions meet on the object side of the surface, farther from the vertex than the source.\"></button><figcaption>Solid rays travel to the right. The dashed lines extend the refracted rays backward to the virtual image. Heights are exaggerated to show the change of slope.</figcaption></figure><p><b>(d)</b> Solving for <span class=\"fl-inline\">s'</span> requires subtracting the positive object term <span class=\"fl-inline\">n_1/s</span> from the surface power. Taking the absolute value of this negative difference would put the image on the wrong side.</p><span class=\"fl-display\">s'=\\frac{n_2}{(n_2-n_1)/R-n_1/s}.</span><p>As <span class=\"fl-inline\">s</span> increases toward <span class=\"fl-inline\">f</span> from below, the denominator tends to zero through negative values. Thus <span class=\"fl-inline\">s'\\to-\\infty</span>, consistent with a diverging bundle that becomes parallel in the limit.</p>",
  "review": "<ul><li><b>3 points:</b> Focal comparison and correct prediction.</li><li><b>3 points:</b> Signed numerical image distance.</li><li><b>3 points:</b> Actual/backward-ray description.</li><li><b>3 points:</b> Plausible sign error and limiting check.</li></ul><h4>Acceptable alternatives</h4><p>A labeled ray sketch can replace prose in part (c).</p><h4>Common errors</h4><p>Declaring any convex surface real-imaging ignores object vergence. A negative image coordinate is not a negative physical length.</p>"
 },
 "FRQ-05": {
  "page": 27,
  "why": "<p><b>(a)</b> For refraction at a spherical surface the paraxial imaging equation has curvature term <span class=\"fl-inline\">(n_2-n_1)/R</span> on the right. As <span class=\"fl-inline\">R\\to\\infty</span> this term vanishes, giving</p><span class=\"fl-display\">\\frac{n_1}s+\\frac{n_2}{s'}=0\\implies s'=-\\frac{n_2}{n_1}s</span><p><b>(b)</b> In air the viewing medium has <span class=\"fl-inline\">n_2=1.00</span>. The emerging rays diverge as though they came from a virtual image in the liquid.</p><span class=\"fl-display\">s'=-\\frac{1.00}{1.40}(2.40)\\,\\mathrm{m}\\approx-1.714\\,\\mathrm{m}</span><p>The apparent depth is the magnitude <span class=\"fl-inline\">|s'|\\simeq1.71\\,\\mathrm m</span>, shallower than the real coin.</p><p><b>(c)</b> Replace air by glass in direct contact with the liquid. Now <span class=\"fl-inline\">n_2/n_1&gt;1</span> and the signed image distance is</p><span class=\"fl-display\">s'=-\\frac{1.60}{1.40}(2.40)\\,\\mathrm{m}\\approx-2.743\\,\\mathrm{m}</span><p>The image remains virtual but its apparent depth increases to <span class=\"fl-inline\">2.74\\,\\mathrm m</span>, deeper than the coin.</p><p><b>(d)</b> A ray reaching the interface at lateral offset <span class=\"fl-inline\">y</span> obeys <span class=\"fl-inline\">y=s\\tan\\theta_1=|s'|\\tan\\theta_2</span>. Snell's law fixes the ratio of sines, giving the exact back-projected depth for that ray,</p><span class=\"fl-display\">|s'|=s\\frac{\\tan\\theta_1}{\\tan\\theta_2}</span><span class=\"fl-display\">=s\\frac{n_2}{n_1}\\frac{\\cos\\theta_2}{\\cos\\theta_1}.</span><p>Close to the normal the cosine ratio approaches one. At a wide aperture different rays extrapolate to different depths, so a single image distance no longer describes them all.</p>",
  "review": "<ul><li><b>3 points:</b> Correct plane-limit derivation.</li><li><b>3 points:</b> Air-view signed result and magnitude.</li><li><b>3 points:</b> Glass-view signed result and interpretation.</li><li><b>3 points:</b> Wide-angle limitation.</li></ul><h4>Acceptable alternatives</h4><p>Using direct small-angle Snell geometry is acceptable.</p><h4>Common errors</h4><p>Multiplying by <i>1.40</i> for the air observer reverses the index ratio. Reporting only <i>1.71 m</i> without virtual-image sign loses location information.</p>"
 },
 "FRQ-06": {
  "page": 28,
  "why": "<p><b>(a)</b> For an immersed thin lens, use the lens maker relation with the relative index. Let <span class=\"fl-inline\">n_m</span> be the index of the surrounding medium.</p><span class=\"fl-display\">\\frac1f=\\left(\\frac{n_\\ell}{n_m}-1\\right)</span><span class=\"fl-display\">\\quad{}\\times\\left(\\frac1{R_1}-\\frac1{R_2}\\right).</span><p>The second radius is negative, so its reciprocal adds to the curvature magnitude.</p><span class=\"fl-display\">\\frac1{0.180}-\\frac1{-0.120}\\approx13.8889\\,\\mathrm m^{-1}</span><p>In air, the dimensionless index factor is <span class=\"fl-inline\">1.54/1.00-1=0.54</span>. This gives</p><span class=\"fl-display\">\\frac1f\\approx(1.54-1)(13.8889)\\,\\mathrm m^{-1}\\approx7.500\\,\\mathrm m^{-1}</span><p>Taking the reciprocal yields <span class=\"fl-inline\">f\\simeq+0.1333\\,\\mathrm m</span>.</p><p><b>(b)</b> One diopter in air corresponds to <span class=\"fl-inline\">1\\,\\mathrm{m^{-1}}</span>. The air power is therefore <span class=\"fl-inline\">P=+7.50\\,\\mathrm D</span>, with a positive sign for convergence.</p><p><b>(c)</b> In water the curvatures stay fixed, but the index ratio is closer to one. Substitute <span class=\"fl-inline\">n_m=1.33</span>.</p><span class=\"fl-display\">\\frac1{f_w}\\approx\\left(\\frac{1.54}{1.33}-1\\right)(13.8889)\\,\\mathrm m^{-1}\\approx2.193\\,\\mathrm m^{-1}</span><p>The new focal length is <span class=\"fl-inline\">f_w\\simeq+0.456\\,\\mathrm m</span>. This is longer than in air, consistent with less bending at each interface.</p><p><b>(d)</b> As <span class=\"fl-inline\">n_m</span> approaches <span class=\"fl-inline\">n_\\ell</span> from below, <span class=\"fl-inline\">1/f</span> tends to zero from above. The focus recedes to infinity. At exact matching there is no refraction at either interface. For <span class=\"fl-inline\">n_m&gt;n_\\ell</span>, the factor <span class=\"fl-inline\">n_\\ell/n_m-1</span> changes sign, so this same shape now gives <span class=\"fl-inline\">f&lt;0</span> and diverges parallel input rays.</p>",
  "review": "<ul><li><b>3 points:</b> Air focal length with signed curvatures.</li><li><b>3 points:</b> Correct <i>+7.50 D</i>.</li><li><b>3 points:</b> Water focal length.</li><li><b>3 points:</b> Both limiting behaviors.</li></ul><h4>Acceptable alternatives</h4><p>One may first calculate the signed change in the index-weighted ray angle per unit height. Its focusing coefficient is <span class=\"fl-inline\">(n_\\ell-n_m)(1/R_1-1/R_2)=n_m/f</span>. Divide by <span class=\"fl-inline\">n_m</span> to obtain <span class=\"fl-inline\">1/f_w\\simeq2.19\\,\\mathrm{m^{-1}}</span> and hence <span class=\"fl-inline\">f_w\\simeq0.456\\,\\mathrm m</span>.</p><h4>Common errors</h4><p>Both <span class=\"fl-inline\">n_\\ell-n_m</span> and <span class=\"fl-inline\">n_\\ell/n_m-1</span> are dimensionless, so a unit check alone cannot detect a missing factor of <span class=\"fl-inline\">1/n_m</span>. Check the surrounding index explicitly. Keeping the negative sign on <span class=\"fl-inline\">R_2</span> is equally important.</p>"
 },
 "FRQ-07": {
  "page": 29,
  "why": "<p><b>(a)</b> The object is beyond the focal point. Subtract <span class=\"fl-inline\">1/s</span> from the lens power <span class=\"fl-inline\">1/f</span> to obtain the signed reciprocal image distance in inverse millimetres.</p><span class=\"fl-display\">\\frac1{s'}=\\frac1{90.0}-\\frac1{150}=\\frac1{225}</span><p>so <i>s'=225 mm</i>.</p><p><b>(b)</b> A ray through the thin lens center relates image and object heights by similar triangles. Keep the minus sign in <span class=\"fl-inline\">m=-s'/s</span> to record inversion.</p><span class=\"fl-display\">m=-\\frac{225}{150}=-1.50,\\quad  y'=(-1.50)(12.0)\\,\\mathrm{mm}=-18.0\\,\\mathrm{mm}</span><p><b>(c)</b> Positive <i>s'</i> makes the image real. Negative <i>m</i> makes it inverted, and <i>|m|=1.50</i> makes it enlarged.</p><p><b>(d)</b> <i>x=s-f=60.0 mm</i> and <i>x'=s'-f=135 mm</i>. Their product is</p><span class=\"fl-display\">xx'=(60.0)(135)\\,\\mathrm{mm^2}=8100\\,\\mathrm{mm^2}=f^2</span>",
  "review": "<ul><li><b>3 points:</b> Correct image distance.</li><li><b>3 points:</b> Magnification and signed height.</li><li><b>3 points:</b> All three classifications.</li><li><b>3 points:</b> Newtonian verification.</li></ul><h4>Acceptable alternatives</h4><p>A ray construction with scale can verify parts (a)-(c), but numerical values are still required.</p><h4>Common errors</h4><p>Dropping the minus sign makes the real image upright. Setting <i>x=s</i> rather than <i>s-f</i> breaks Newton's relation.</p>"
 },
 "FRQ-08": {
  "page": 30,
  "why": "<p><b>(a)</b> The object is closer than the front focal point. Its reciprocal distance exceeds the lens power, so the outgoing rays diverge and the image distance must be negative.</p><span class=\"fl-display\">\\frac1{s'}=\\frac1{60.0}-\\frac1{45.0}=-\\frac1{180}</span><p>so <i>s'=-180 mm</i>.</p><p><b>(b)</b> Use the signed image distance in <span class=\"fl-inline\">m=-s'/s</span>. The negative sign of the virtual image distance cancels the minus sign in the formula.</p><span class=\"fl-display\">m=-\\frac{-180}{45.0}=+4.00</span><p><b>(c)</b> Outgoing rays diverge. The location <i>180 mm</i> left of the lens is where their backward extensions meet, not where actual transmitted energy converges. A screen there cannot intercept a focused transmitted image.</p><p><b>(d)</b> As <i>s→ f<sup>−</sup></i>, <i>1/s'→0<sup>−</sup></i>, so <i>s'→-∞</i>. The upright magnification <i>m=-s'/s→+∞</i> in the ideal paraxial model. Finite aperture and aberration limit a real instrument.</p>",
  "review": "<ul><li><b>3 points:</b> Signed virtual distance.</li><li><b>3 points:</b> <i>m=+4.00</i>.</li><li><b>3 points:</b> Screen explanation using actual rays.</li><li><b>3 points:</b> Both focal-limit trends plus model awareness.</li></ul><h4>Acceptable alternatives</h4><p>\"Image at negative infinity\" is acceptable language for the approach from inside.</p><h4>Common errors</h4><p>Interpreting <i>-180 mm</i> as an inverted image confuses distance sign with height sign. Infinite paraxial magnification does not imply infinite resolved detail.</p>"
 },
 "FRQ-09": {
  "page": 30,
  "why": "<p><b>(a)</b> The focal length is negative for a diverging lens. Subtracting a positive object term makes the reciprocal image distance even more negative.</p><span class=\"fl-display\">\\frac1{s'}=\\frac1{-120}-\\frac1{360}=-\\frac1{90.0}</span><p>thus <i>s'=-90.0 mm</i>.</p><p><b>(b)</b> Use <span class=\"fl-inline\">m=-s'/s</span> for the height ratio, then multiply the actual object height by this signed factor.</p><span class=\"fl-display\">m=-\\frac{-90.0}{360}=+0.250,\\quad  y'=(0.250)(24.0)\\,\\mathrm{mm}=+6.00\\,\\mathrm{mm}</span><p><b>(c)</b> A ray parallel to the axis exits diverging as though from the front focus. A central thin-lens ray continues approximately straight. Their backward extensions meet at the virtual image.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-1-27-09.svg\" width=\"720\" height=\"479\" alt=\"The central ray passes through the lens center. The horizontal ray bends away from the axis. Extended backward, the emergent ray meets the central ray between the near focus and the lens. The image is upright and one quarter of the object height.\"></button><figcaption>The virtual image lies <span class=\"fl-inline\">90\\,\\mathrm{mm}</span> from the lens on the object side. Its <span class=\"fl-inline\">6.00\\,\\mathrm{mm}</span> height is one quarter of the object height. The vertical scale is enlarged.</figcaption></figure><p><b>(d)</b> The thin-lens equation gives <span class=\"fl-inline\">s'=fs/(s-f)</span>. As <span class=\"fl-inline\">s</span> increases without bound, the lens receives nearly parallel rays and <span class=\"fl-inline\">s'</span> tends to <span class=\"fl-inline\">f=-120\\,\\mathrm{mm}</span>. For every finite <span class=\"fl-inline\">s&gt;0</span>, the factor <span class=\"fl-inline\">s/(s+120\\,\\mathrm{mm})</span> lies between zero and one. Thus the virtual image at <span class=\"fl-inline\">-90.0\\,\\mathrm{mm}</span> lies between the front focus and the lens, as the ray construction shows.</p>",
  "review": "<ul><li><b>3 points:</b> Correct <i>s'</i>.</li><li><b>3 points:</b> Correct <i>m</i> and <i>y'</i>.</li><li><b>3 points:</b> Two valid construction rays.</li><li><b>3 points:</b> Distant-object limit and check.</li></ul><h4>Acceptable alternatives</h4><p>A front-focal ray emerging parallel may replace the central ray.</p><h4>Common errors</h4><p>Using <i>f=+120 mm</i> changes the lens type. A positive <i>m</i> means upright, not real.</p>"
 },
 "FRQ-10": {
  "page": 31,
  "why": "<p><b>(a)</b> For lens 1,</p><span class=\"fl-display\">\\frac1{s'_1}=\\frac1{100}-\\frac1{150}=\\frac1{300}</span><p>so <i>s<sub>1</sub>'=300 mm</i>.</p><p><b>(b)</b> Lens 2 is <i>400 mm</i> right of lens 1. The intermediate image is <i>100 mm</i> left of lens 2:</p><span class=\"fl-display\">s_2=d-s'_1=100\\,\\mathrm{mm}</span><p><b>(c)</b> Treat the intermediate image as a real object <span class=\"fl-inline\">100\\ \\mathrm{mm}</span> in front of lens 2. Use that distance in the second lens equation.</p><span class=\"fl-display\">\\frac1{s'_2}=\\frac1{75.0}-\\frac1{100}=\\frac1{300}</span><p>so <i>s<sub>2</sub>'=300 mm</i>, a real final image.</p><p><b>(d)</b> Each stage scales the height produced by the preceding one. Compute <span class=\"fl-inline\">-s'/s</span> at each lens and multiply the two signed ratios.</p><span class=\"fl-display\">m_1=-2.00,\\quad  m_2=-3.00,\\quad  m_\\mathrm{total}=+6.00</span><p>Two inversions make the final image upright relative to the original and six times taller.</p>",
  "review": "<ul><li><b>3 points:</b> First image.</li><li><b>3 points:</b> Correct second-lens object geometry.</li><li><b>3 points:</b> Final image position and reality.</li><li><b>3 points:</b> Total magnification and orientation.</li></ul><h4>Acceptable alternatives</h4><p>Global coordinates may place the final image <i>700 mm</i> right of lens 1.</p><h4>Common errors</h4><p>Using <i>s<sub>2</sub>=400+300</i> ignores the origins. Adding magnifications instead of multiplying them gives a false result.</p>"
 },
 "FRQ-11": {
  "page": 32,
  "why": "<p><b>(a)</b> Temporarily remove lens 2 and find where the rays from lens 1 alone would converge. Use the positive focal length of the first lens.</p><span class=\"fl-display\">\\frac1{s'_1}=\\frac1{80.0}-\\frac1{120}=\\frac1{240}</span><p>so <i>s<sub>1</sub>'=240 mm</i>.</p><p><b>(b)</b> Locate the predicted meeting point relative to lens 2. A point beyond that lens gives a negative object distance under the real-object-positive convention.</p><span class=\"fl-display\">s_2=d-s'_1=(150-240)\\,\\mathrm{mm}=-90.0\\,\\mathrm{mm}</span><p>The first-lens convergence point lies <i>90.0 mm</i> right of lens 2, so rays arrive converging and lens 2 has a virtual object.</p><p><b>(c)</b> Both the focal length and object distance are negative at lens 2. Subtract the <b>signed</b> reciprocal object distance from the lens power.</p><span class=\"fl-display\">\\frac1{s'_2}=\\frac1{-120}-\\frac1{-90.0}=\\frac1{360}</span><p>so <i>s<sub>2</sub>'=+360 mm</i>, a real final image.</p><p><b>(d)</b> Evaluate each magnification with the corresponding signed pair of distances. The second stage has a positive height ratio because its object is virtual.</p><span class=\"fl-display\">m_1=-\\frac{240}{120}=-2.00,\\quad  m_2=-\\frac{360}{-90.0}=+4.00</span><span class=\"fl-display\">m_\\mathrm{total}=-8.00</span><p>The first stage inverts; the second has positive magnification relative to its virtual object, so the final remains inverted relative to the original.</p>",
  "review": "<ul><li><b>3 points:</b> <i>s<sub>1</sub>'=240 mm</i>.</li><li><b>3 points:</b> <i>s<sub>2</sub>=-90.0 mm</i> with meaning.</li><li><b>3 points:</b> <i>s<sub>2</sub>'=360 mm</i> and real.</li><li><b>3 points:</b> <i>m<sub>total</sub>=-8.00</i> and orientation.</li></ul><h4>Acceptable alternatives</h4><p>A global final coordinate of <i>510 mm</i> right of lens 1 is equivalent.</p><h4>Common errors</h4><p>Forcing <i>s<sub>2</sub>=+90 mm</i> treats converging incident rays as divergent. Applying magnitude-only magnification loses orientation.</p>"
 },
 "FRQ-12": {
  "page": 34,
  "why": "<p><b>(a)</b> <i>P<sub>1</sub>=4.00 D</i>, <i>P<sub>2</sub>=10.0 D</i>. Thus</p><span class=\"fl-display\">P_\\mathrm{eq}=4.00+10.0-(0.0600)(4.00)(10.0)=11.6\\,\\mathrm D</span><span class=\"fl-display\">F=\\frac1{11.6}\\,\\mathrm{m}\\approx0.0862\\,\\mathrm{m}</span><p><b>(b)</b> In contact, <i>P=14.0 D</i> and <i>F=0.0714 m</i>. Separation reduces the power of these two positive lenses.</p><p><b>(c)</b> Effective focal length is measured from the rear principal plane for parallel input. The rear principal plane is generally displaced from lens 2, so <i>F</i> alone does not give a distance from that physical surface.</p><p><b>(d)</b> Send a collimated beam through the system and locate its rear focus. Independently determine equivalent focal length, for example by angular ray data or conjugate measurements. The rear principal plane is one focal length upstream of the measured rear focal point. Repeat and report uncertainty.</p>",
  "review": "<ul><li><b>3 points:</b> Correct separated power and <i>F</i>.</li><li><b>3 points:</b> Correct contact comparison.</li><li><b>3 points:</b> Principal-plane explanation.</li><li><b>3 points:</b> Viable experiment with measurement logic.</li></ul><h4>Acceptable alternatives</h4><p>A nodal-slide or ray-transfer-matrix method is acceptable for locating the principal plane.</p><h4>Common errors</h4><p>Using millimetres in the diopter separation term without conversion creates a huge false power. Assuming the rear principal plane equals lens 2 is the conceptual trap.</p>"
 },
 "FRQ-13": {
  "page": 34,
  "why": "<p><b>(a)</b> The curvature factor is</p><span class=\"fl-display\">\\frac1{0.120}-\\frac1{-0.120}\\approx16.6667\\,\\mathrm m^{-1}</span><p>For blue,</p><span class=\"fl-display\">P_B\\approx(0.525)(16.6667)\\,\\mathrm D\\approx8.750\\,\\mathrm D,\\quad  f_B\\approx0.11429\\,\\mathrm{m}</span><p>For red,</p><span class=\"fl-display\">P_R\\approx(0.510)(16.6667)\\,\\mathrm D\\approx8.500\\,\\mathrm D,\\quad  f_R\\approx0.11765\\,\\mathrm{m}</span><p><b>(b)</b> The smaller red index gives weaker power and a farther focus. Subtract the unrounded focal lengths in metres and multiply by <span class=\"fl-inline\">1000</span> to obtain the separation in millimetres.</p><span class=\"fl-display\">\\Delta f=f_R-f_B\\approx3.36\\,\\mathrm{mm}</span><p><b>(c)</b> At the blue focus, blue forms its smallest spot while red has not yet reached its farther focus. An ideal white point therefore shows a blue-centered sharp contribution with a broader red defocus halo, modified by other wavelengths.</p><p><b>(d)</b> An achromatic doublet combines powers and dispersions of two glasses so two selected wavelengths share a focus while net power remains desired. Secondary spectrum, higher-order color, field effects, and manufacturing errors remain.</p>",
  "review": "<ul><li><b>3 points:</b> Both focal lengths.</li><li><b>3 points:</b> <i>3.36 mm</i> shift with direction.</li><li><b>3 points:</b> Correct screen-color interpretation.</li><li><b>3 points:</b> Achromat mechanism and limitation.</li></ul><h4>Acceptable alternatives</h4><p>Values <i>114.3 mm</i> and <i>117.6 mm</i> are acceptable.</p><h4>Common errors</h4><p>Assuming larger blue index means longer focal length reverses power. Subtracting powers and calling the result a length is dimensionally wrong.</p>"
 },
 "FRQ-14": {
  "page": 35,
  "why": "<p><b>(a)</b> Define longitudinal spherical aberration as <i>z<sub>m</sub>-z<sub>p</sub></i>, marginal focus minus paraxial focus:</p><span class=\"fl-display\">\\mathrm{LSA}=(96.0-100.0)\\,\\mathrm{mm}=-4.0\\,\\mathrm{mm}</span><p>Marginal rays focus <i>4.0 mm</i> closer to the lens.</p><p><b>(b)</b> An annular pupil admitting mainly marginal rays should show best axial concentration near <i>96.0 mm</i>. A small central pupil should concentrate near <i>100.0 mm</i>.</p><p><b>(c)</b> Stopping down removes high-height rays with larger focus error, narrowing geometrical blur and increasing depth of focus.</p><p><b>(d)</b> A sufficiently small aperture produces a wider diffraction pattern and fewer photons. Measure point-spread width versus iris diameter or f-number; a U-shaped or minimum-bearing curve demonstrates the optimum between aberration and diffraction.</p>",
  "review": "<ul><li><b>3 points:</b> Defined signed LSA and <i>-4.0 mm</i>.</li><li><b>3 points:</b> Correct annular and central predictions.</li><li><b>3 points:</b> Geometrical benefit of stopping down.</li><li><b>3 points:</b> Diffraction cost and valid experimental plot.</li></ul><h4>Acceptable alternatives</h4><p>If LSA is explicitly defined as <i>z<sub>p</sub>-z<sub>m</sub></i>, <i>+4.0 mm</i> earns full credit.</p><h4>Common errors</h4><p>Calling the <i>4 mm</i> separation chromatic ignores the monochromatic aperture dependence. Claiming zero aperture gives a perfect point omits diffraction.</p>"
 },
 "FRQ-15": {
  "page": 36,
  "why": "<p><b>(a)</b> Divide by <i>500 nm</i>: the errors are <i>0</i>, <i>0.080</i>, <i>0.160</i>, and <i>0.240</i> cycle.</p><p><b>(b)</b> The largest phase error is</p><span class=\"fl-display\">\\Delta\\phi=2\\pi(0.240)=0.480\\pi\\approx1.51\\,\\mathrm{rad}</span><p><b>(c)</b> Ray intercepts test where geometrical directions cross. Equal optical paths test phase agreement across the pupil. Rays could cross near one location while carrying substantial phase error, and diffraction depends on the complex pupil phase.</p><p><b>(d)</b> \"Below one wave\" is only an order-of-magnitude statement. Diffraction-limited performance depends on the spatial distribution and metric of wavefront error, pupil, wavelength, and criterion; one-wave peak-to-valley error can seriously degrade the point-spread function.</p>",
  "review": "<ul><li><b>3 points:</b> All four cycle values.</li><li><b>3 points:</b> <i>1.51 rad</i>.</li><li><b>3 points:</b> Clear intercept-versus-phase distinction.</li><li><b>3 points:</b> Sound critique naming relevant metrics.</li></ul><h4>Acceptable alternatives</h4><p>The largest phase may be reported as <i>86.4°</i>.</p><h4>Common errors</h4><p>Using <i>W/λ</i> directly as radians omits <i>2π</i>. A peak-to-valley number should not be confused with RMS error.</p>"
 },
 "FRQ-16": {
  "page": 37,
  "why": "<p><b>(a)</b> Multiply the refractive index of the immersion oil by the sine of the accepted half-angle. The index factor allows a numerical aperture above one.</p><span class=\"fl-display\">\\mathrm{NA}_\\mathrm{oil}=(1.515)\\sin67.0^\\circ\\approx(1.515)(0.9205)\\approx1.395</span><p><b>(b)</b> For the dry objective,</p><span class=\"fl-display\">d_\\mathrm{dry}=\\frac{520\\,\\mathrm{nm}}{2(0.75)}\\approx347\\,\\mathrm{nm}</span><p>For oil,</p><span class=\"fl-display\">d_\\mathrm{oil}\\approx\\frac{520\\,\\mathrm{nm}}{2(1.395)}\\approx186\\,\\mathrm{nm}</span><p><b>(c)</b> The improvement in resolving spatial separation is</p><span class=\"fl-display\">\\frac{d_\\mathrm{dry}}{d_\\mathrm{oil}}\\approx1.86</span><p><b>(d)</b> The estimates assume the stated Abbe criterion, effective filling of the pupil, suitable immersion and coverslip, negligible aberration, specified wavelength and illumination coherence, adequate contrast, detector sampling, and sufficient signal-to-noise. Any three with explanation suffice.</p>",
  "review": "<ul><li><b>3 points:</b> Oil NA <i>1.395</i>.</li><li><b>3 points:</b> Both resolution values.</li><li><b>3 points:</b> Improvement factor <i>1.86</i>.</li><li><b>3 points:</b> Three valid assumptions or practical limitations.</li></ul><h4>Acceptable alternatives</h4><p>Rounding to <i>NA=1.39</i>, <i>187 nm</i>, and <i>1.85</i> is acceptable.</p><h4>Common errors</h4><p>Assuming NA cannot exceed one ignores immersion. Using wavelength in oil and also multiplying by <i>n</i> in NA double-counts the medium.</p>"
 },
 "FRQ-17": {
  "page": 38,
  "why": "<p><b>(a)</b> For an unobstructed circular aperture, Rayleigh's criterion puts one peak at the first dark ring of the other. Use the wavelength and aperture diameter in the same units.</p><span class=\"fl-display\">\\theta_R=1.22\\frac{650\\times10^{-9}}{0.150}\\,\\mathrm{rad}\\approx5.29\\times10^{-6}\\,\\mathrm{rad}</span><p><b>(b)</b> One radian spans <span class=\"fl-inline\">180/\\pi</span> degrees and each degree spans <span class=\"fl-inline\">3600</span> arcseconds. Multiply the radian result by this conversion factor.</p><span class=\"fl-display\">\\theta_R\\approx(5.29\\times10^{-6})(206265)''\\approx1.09''</span><p><b>(c)</b> At <i>L=10.0 km=1.00×10<sup>4</sup> m</i>,</p><span class=\"fl-display\">\\Delta x=L\\theta_R\\approx0.0529\\,\\mathrm{m}=5.29\\,\\mathrm{cm}</span><p><b>(d)</b> Atmospheric turbulence produces a time-varying wavefront and often a seeing disk wider than the diffraction limit. A central obstruction redistributes energy from the Airy core into rings and changes contrast and criterion behavior even if the nominal outer diameter is unchanged.</p>",
  "review": "<ul><li><b>3 points:</b> Radian angle.</li><li><b>3 points:</b> Arcsecond conversion.</li><li><b>3 points:</b> Linear separation.</li><li><b>3 points:</b> Both real-performance effects.</li></ul><h4>Acceptable alternatives</h4><p>Using <i>206000 arcsec/rad</i> gives an acceptable <i>1.09</i> arcsecond result.</p><h4>Common errors</h4><p>Using radius instead of diameter doubles the angle. Multiplying rather than dividing by <i>D</i> reverses aperture scaling.</p>"
 },
 "FRQ-18": {
  "page": 39,
  "why": "<p><b>(a)</b> Image-space feature size is</p><span class=\"fl-display\">(2.0\\,\\mu\\mathrm m)(20)=40\\,\\mu\\mathrm m</span><p><b>(b)</b> Use the image-space width just found, since detector pitch is specified in the same plane. Divide that width by one pixel pitch.</p><span class=\"fl-display\">N_{\\mathrm{pixels}}=\\frac{40\\,\\mu\\mathrm m}{5.0\\,\\mu\\mathrm m}=8.0.</span><p><b>(c)</b> Digital display enlargement does not change the acquired object-space optical resolution or the number of detector pixels that originally sampled the feature. It merely displays those samples over more screen pixels.</p><p><b>(d)</b> Eight detector pixels already sample the quoted resolution distance generously, so more optical magnification may give no new information and may reduce field or light per area. A decision needs optical MTF or point-spread data, wavelength/NA, detector MTF and noise, desired field, localization task, and whether the <i>2.0 μm</i> value uses a relevant criterion.</p>",
  "review": "<ul><li><b>3 points:</b> <i>40 μm</i>.</li><li><b>3 points:</b> Eight pixels.</li><li><b>3 points:</b> Correct digital-enlargement interpretation.</li><li><b>3 points:</b> Defensible recommendation with needed data.</li></ul><h4>Acceptable alternatives</h4><p>More magnification may be recommended if another task, such as centroid localization or display visibility, is explicitly justified with signal data.</p><h4>Common errors</h4><p>Dividing object size by magnification reverses image scaling. Counting screen pixels as new detector measurements confuses display with acquisition.</p>"
 },
 "FRQ-19": {
  "page": 40,
  "why": "<p><b>(a)</b> Convert each pair into a measured inverse focal length <span class=\"fl-inline\">q=1/s+1/s'</span>. Keep all distances in millimetres and retain guard digits when comparing the three small differences.</p><span class=\"fl-display\">\\begin{aligned}q_1&amp;=\\frac1{240}+\\frac1{241}\\\\&amp;=0.0083160\\,\\mathrm{mm}^{-1},\\\\q_2&amp;=\\frac1{300}+\\frac1{201}\\\\&amp;=0.0083085\\,\\mathrm{mm}^{-1},\\\\q_3&amp;=\\frac1{480}+\\frac1{161}\\\\&amp;=0.0082945\\,\\mathrm{mm}^{-1}.\\end{aligned}</span><p><b>(b)</b> The label predicts <span class=\"fl-inline\">1/f=0.0083333\\ \\mathrm{mm^{-1}}</span>. Subtract this from each measured value. In units of <span class=\"fl-inline\">10^{-5}\\ \\mathrm{mm^{-1}}</span> the residuals are <span class=\"fl-inline\">-1.73,-2.49,-3.88</span>. All are negative and grow in magnitude.</p><p>If each <span class=\"fl-inline\">1\\ \\mathrm{mm}</span> is an independent standard uncertainty, first-order propagation through the two reciprocals gives</p><span class=\"fl-display\">\\sigma_q=\\sqrt{\\frac{\\sigma_s^2}{s^4}+\\frac{\\sigma_{s'}^2}{s'^4}}.</span><p>In the same units the uncertainties are <span class=\"fl-inline\">2.45,2.71,3.88</span>. The discrepancies are only about <span class=\"fl-inline\">0.71,0.92,1.00</span> standard uncertainties. The pattern merits a follow-up, but these data alone cannot establish a systematic shift.</p><p><b>(c)</b> A principal plane displaced from the holder mark or a scale zero error would bias measured distances. The true focal length could also differ from the label. Subjective choice of best focus or vibration can produce random scatter.</p><p><b>(d)</b> Repeat each conjugate setting several times, approaching focus from both directions. Fit the lens equation first with the holder reference and then with a common image-side offset. An offset that repeats across settings and improves predictions for a separate set of distances supports a principal-plane bias. Zero-mean scatter that shrinks on averaging supports focus noise. Keep any direction-dependent shift separate as a possible backlash error.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Evaluate the first inverse-distance sum in inverse millimetres. Evaluate the second sum. Evaluate the third sum.</li><li><b>Part (b), 3 points.</b> State the predicted inverse focal length. Give the signed differences or equivalent comparison. Interpret the pattern cautiously in view of the distance uncertainties.</li><li><b>Part (c), 3 points.</b> Identify a plausible systematic cause. Give a distinct second systematic cause. Give a source of random variation.</li><li><b>Part (d), 3 points.</b> Specify repeat measurements. Test an offset model using more than one conjugate. State how the results distinguish a persistent bias from scatter.</li></ul><h4>Alternative approach</h4><p>Fit reciprocal image distance versus reciprocal object distance with a reference-plane correction, then check residuals on additional measurements.</p><h4>Common errors</h4><p>Raw distance differences alone do not test the lens equation. A common calibration error would also violate the independence assumption used in the numerical uncertainty estimate.</p>"
 },
 "FRQ-20": {
  "page": 40,
  "why": "<p><b>(a)</b> Solve the specified Abbe estimate <span class=\"fl-inline\">d\\approx\\lambda_0/(2\\mathrm{NA})</span> for numerical aperture. Express the wavelength and target spacing in micrometres before taking their ratio.</p><span class=\"fl-display\">\\mathrm{NA}_{\\min}\\approx\\frac{\\lambda _0}{2d}=\\frac{0.500\\,\\mu\\mathrm m}{2(0.40\\,\\mu\\mathrm m)}=0.625.</span><p><b>(b)</b> This estimate gives a spatial scale under one convention. Two isolated points require a specified contrast test. For example, the ideal circular-pupil Rayleigh scale is <span class=\"fl-inline\">0.61\\lambda_0/\\mathrm{NA}</span>. At <span class=\"fl-inline\">500\\ \\mathrm{nm}</span> and <span class=\"fl-inline\">\\mathrm{NA}=0.625</span> it is about <span class=\"fl-inline\">0.488\\ \\mu\\mathrm m</span>, larger than the target. Coma, astigmatism, field curvature, chromatic defocus, sampling and noise can further degrade a real image.</p><p><b>(c)</b> Set conjugates, magnification and pupil size in the paraxial model. Trace finite rays at the center and edges over wavelength and alignment tolerances. Then propagate the complex pupil to obtain a point-spread function. Add the intensities of two mutually incoherent points, integrate over detector pixels and test the contrast in noise.</p><p><b>(d)</b> One possible acceptance test uses <span class=\"fl-inline\">\\mathrm{NA}=0.85</span> and <span class=\"fl-inline\">50\\times</span> magnification. A <span class=\"fl-inline\">5.0\\ \\mu\\mathrm m</span> pixel spans <span class=\"fl-inline\">0.10\\ \\mu\\mathrm m</span> at the object, giving four pitches per target separation. Test equal incoherent points <span class=\"fl-inline\">0.40\\ \\mu\\mathrm m</span> apart at <span class=\"fl-inline\">500\\pm10\\ \\mathrm{nm}</span> across a <span class=\"fl-inline\">1.0\\ \\mathrm{mm}</span> object field, including the edge, without refocusing away from the central best-focus plane.</p><p>Require two peaks and a valley at least <span class=\"fl-inline\">20\\%</span> below the weaker peak for both radial and tangential pairs. Include worst-case alignment and pixel registration. For example, specify peak signal-to-noise ratio at least <span class=\"fl-inline\">50</span> and require the measured dip minus its expanded uncertainty to exceed <span class=\"fl-inline\">20\\%</span>. These are proposed targets to verify in the test.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use the requested Abbe relation. Convert wavelength and spacing to common units. Obtain a dimensionless estimate of <span class=\"fl-inline\">0.625</span>.</li><li><b>Part (b), 3 points.</b> Recognize the criterion dependence. Explain a limitation away from the axis. Explain a detector, illumination or contrast limitation.</li><li><b>Part (c), 3 points.</b> Establish first-order geometry. Check aberrations with finite rays across the field. Evaluate wave images with sampling and noise.</li><li><b>Part (d), 3 points.</b> Specify wavelength, field and fixed focus. Give a measurable criterion and detector scale. State a tolerance or an uncertainty rule for passing.</li></ul><h4>Alternative approach</h4><p>A different stated resolution criterion with a consistent coefficient, imaging model and measurable detector test is acceptable.</p><h4>Common errors</h4><p>A numerical aperture alone leaves the field and detector unspecified. The phrase “diffraction limited” also needs a wavelength, field and performance criterion.</p>"
 }
});
