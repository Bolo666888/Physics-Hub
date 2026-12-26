Feynman.add('1-07', 'answers', {
 "MCQ-01": {
  "answer": "B",
  "page": 3,
  "why": "<p>A proposed orbit predicts where a planet should appear on each observing date. Accurate positions recorded over many years let Kepler check whether the same orbit fit the whole record. Systematic discrepancies could then distinguish competing models.</p>",
  "other": {
   "A": "<p>Tycho did not derive Newton's force law; his contribution in this chain was observational.</p>",
   "C": "<p>A torsion-balance laboratory measurement is associated with Cavendish, much later.</p>",
   "D": "<p>Kepler's analysis displaced exact circular motion with ellipses.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 3,
  "why": "<p>The two ends of an ellipse are different distances from a focus. For semimajor axis <span class=\"fl-inline\">a</span> and eccentricity <span class=\"fl-inline\">e</span>, the distances from the Sun are</p><span class=\"fl-display\">r_p=a(1-e),\\qquad r_a=a(1+e).</span><p>A Sun at the geometric center would give equal distances to the two ends. The focus coincides with the center only for a circle.</p>",
  "other": {
   "A": "<p>The Sun occupies a focus, not generally the ellipse's center.</p>",
   "B": "<p>Distance and speed both vary in an eccentric orbit.</p>",
   "C": "<p>A focus lies inside the ellipse along the major axis, not at an endpoint.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 3,
  "why": "<p>Add the perihelion and aphelion distances to get <span class=\"fl-inline\">2a</span>. Subtract them to get <span class=\"fl-inline\">2ae</span>. Taking the ratio eliminates the length scale.</p><span class=\"fl-display\">a=\\frac{2.0+8.0}{2}\\,\\mathrm{AU}=5.0\\,\\mathrm{AU}</span><span class=\"fl-display\">e=\\frac{8.0-2.0}{8.0+2.0}=0.60.</span><p>The check <span class=\"fl-inline\">a(1-e)=2.0\\,\\mathrm{AU}</span> recovers the near end.</p>",
  "other": {
   "B": "<p>The semimajor axis is half the sum, not the difference or an offset sum.</p>",
   "C": "<p>It has the right <i>a</i> but halves the correct eccentricity.</p>",
   "D": "<p><i>10 AU</i> is the full sum of the apsidal distances, equal to the major-axis length <i>2a</i>, not <i>a</i>.</p>"
  }
 },
 "MCQ-04": {
  "answer": "C",
  "page": 4,
  "why": "<p>Kepler's second law assigns a constant area per unit time to the radius from the Sun. A narrow sector has area <span class=\"fl-inline\">dA=r^2d\\theta/2</span>. Near the Sun a larger angle must be swept in the same time to compensate for the smaller radius.</p>",
  "other": {
   "A": "<p>Near periapsis, the planet traverses a longer arc during the same time.</p>",
   "B": "<p>Equal sector angles would not generally give equal areas when radii differ.</p>",
   "D": "<p>Average speed is greater in the near-Sun interval.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 4,
  "why": "<p>The force has no component perpendicular to the radius, which makes its moment about the center vanish.</p><span class=\"fl-display\">\\frac{d\\mathbf L}{dt}=\\mathbf r\\times\\mathbf F=0.</span><p>The triangle swept in time <span class=\"fl-inline\">dt</span> has base <span class=\"fl-inline\">v_\\perp dt</span> perpendicular to the radius. Its area per unit time is therefore constant.</p><span class=\"fl-display\">\\frac{dA}{dt}=\\frac{rv_\\perp}{2}=\\frac{L}{2m}.</span>",
  "other": {
   "A": "<p>A central force can do work when motion has a radial component.</p>",
   "C": "<p>Speed generally varies in an eccentric central-force orbit.</p>",
   "D": "<p>Central forces permit many trajectories; circular motion is a special case.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 4,
  "why": "<p>For negligible planet masses, <span class=\"fl-inline\">T^2/a^3</span> has the same value for both orbits about the same star. Divide the two laws and take the positive square root.</p><span class=\"fl-display\">\\frac{T_Y}{T_X}=\\left(\\frac{a_Y}{a_X}\\right)^{3/2}</span><span class=\"fl-display\">=\\sqrt{4^3}=8.</span>",
  "other": {
   "B": "<p>This would follow from a linear period-radius relation, not Kepler's law.</p>",
   "C": "<p>This is <i>√(4)</i>, omitting the cubic dependence inside the square root.</p>",
   "D": "<p>This squares the semimajor-axis ratio rather than raising it to <i>3/2</i>.</p>"
  }
 },
 "MCQ-07": {
  "answer": "D",
  "page": 4,
  "why": "<p>In a fixed orbital plane, constant signed area swept per unit time gives constant angular momentum <span class=\"fl-inline\">L=2m\\,dA/dt</span>. Thus</p><span class=\"fl-display\">\\mathbf r\\times\\mathbf F=\\frac{d\\mathbf L}{dt}=0.</span><p>At nonzero radius the net force has no transverse component. Its magnitude and inward or outward sense require further information.</p>",
  "other": {
   "A": "<p>An area law holds for other central-force trajectories, not only ellipses.</p>",
   "B": "<p>The area law determines zero torque and radial direction, not the radial magnitude's functional form.</p>",
   "C": "<p>Hyperbolic escape motion under gravity also obeys the area law and has positive total energy.</p>"
  }
 },
 "MCQ-08": {
  "answer": "C",
  "page": 4,
  "why": "<p>The velocity vector turns through the same small angle as the orbit radius. For a short interval, <span class=\"fl-inline\">|\\Delta\\mathbf v|\\simeq v\\,\\Delta\\theta</span>. Taking the limit gives</p><span class=\"fl-display\">a=v\\frac{d\\theta}{dt}=v\\frac vr=\\frac{v^2}r.</span><p>The direction of the velocity change tends toward the center even though the speed stays constant.</p>",
  "other": {
   "A": "<p>Constant speed does not imply constant velocity; direction matters.</p>",
   "B": "<p>A tangential net force would change the speed. Circular centripetal force is inward.</p>",
   "D": "<p>No real outward force cancels gravity in an inertial frame; gravity is the nonzero net force.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 4,
  "why": "<p>Write the common orbital relation as <span class=\"fl-inline\">T^2=Cr^3</span> for planets orbiting the same dominant mass. The acceleration then becomes</p><span class=\"fl-display\">a_c=\\frac{4\\pi^2r}{Cr^3}=\\frac{4\\pi^2}{Cr^2}.</span><p>One power of radius cancels. Doubling the orbital radius reduces the acceleration by a factor of four.</p>",
  "other": {
   "B": "<p>This reverses the observed weakening with distance.</p>",
   "C": "<p><i>1/r<sup>3</sup></i> is the leading scaling of a tidal gradient, not the central acceleration.</p>",
   "D": "<p>The third law makes acceleration distance-dependent.</p>"
  }
 },
 "MCQ-10": {
  "answer": "B",
  "page": 5,
  "why": "<p>The masses and gravitational constant are unchanged. Divide Newton's force at the new separation by its original value to cancel these common factors.</p><span class=\"fl-display\">\\frac{F'}F=\\frac{Gm_1m_2/(3r)^2}{Gm_1m_2/r^2}</span><span class=\"fl-display\">=\\frac1{3^2}=\\frac19.</span>",
  "other": {
   "A": "<p>Gravity weakens, rather than strengthens, with increased separation.</p>",
   "C": "<p>That would be an inverse-first-power law.</p>",
   "D": "<p>The factor <span class=\"fl-inline\">1/27=1/3^3</span> would follow from an inverse cube. For point masses the force contains two inverse powers of separation.</p>"
  }
 },
 "MCQ-11": {
  "answer": "C",
  "page": 5,
  "why": "<p>Let the equal distances be <span class=\"fl-inline\">r</span> and take the positive direction toward <span class=\"fl-inline\">4M</span>. The two attractions point in opposite directions, so subtract their magnitudes.</p><span class=\"fl-display\">F_{\\rm net}=\\frac{4GMm}{r^2}-\\frac{GMm}{r^2}</span><span class=\"fl-display\">=\\frac{3GMm}{r^2}.</span><p>The positive sign locates the resultant toward the larger source.</p>",
  "other": {
   "A": "<p>The equal center-to-center distances remove any distance advantage for <i>M</i>.</p>",
   "B": "<p>Equal distances do not cancel unequal source masses.</p>",
   "D": "<p>Each attraction lies along the same line; their vector difference is collinear.</p>"
  }
 },
 "MCQ-12": {
  "answer": "D",
  "page": 5,
  "why": "<p>Decompose the spherical body into concentric shells. For a point outside every shell, each mass element <span class=\"fl-inline\">dM</span> grouped into a complete spherical shell contributes an inward field of magnitude <span class=\"fl-inline\">G\\,dM/r^2</span>. Adding the shell masses gives</p><span class=\"fl-display\">g_{\\rm out}(r)=\\frac{GM}{r^2}.</span><p>Inside the body, only shells at smaller radii contribute to the field.</p>",
  "other": {
   "A": "<p>Zero interior field requires a uniform spherical shell, not an arbitrary hollow shape.</p>",
   "B": "<p>The point-mass exterior result requires spherical symmetry.</p>",
   "C": "<p>Inside a uniform solid sphere, <i>g∝ r</i>, reaching zero at the center.</p>"
  }
 },
 "MCQ-13": {
  "answer": "B",
  "page": 5,
  "why": "<p>Without gravity, the Moon would continue along its instantaneous tangent. In a short time <span class=\"fl-inline\">\\Delta t</span> the inward acceleration pulls its path below that tangent by approximately</p><span class=\"fl-display\">\\delta\\simeq\\frac12\\frac{GM_\\oplus}{r^2}(\\Delta t)^2.</span><p>For a circular orbit this matches the curvature of the path. The distance from Earth's center can stay constant during continuous free fall.</p>",
  "other": {
   "A": "<p>In an ideal orbit no periodic mechanism restores altitude after a literal cumulative drop.</p>",
   "C": "<p>Orbital speed never falls to zero in a bound nondegenerate orbit.</p>",
   "D": "<p>Earth's expansion is neither needed nor observed.</p>"
  }
 },
 "MCQ-14": {
  "answer": "C",
  "page": 5,
  "why": "<p>In a grazing circular orbit, <span class=\"fl-inline\">v^2/R=GM/R^2</span>. The mass stays fixed, so the square of the speed falls by a factor of four when the radius quadruples.</p><span class=\"fl-display\">\\frac{v'}{v}=\\sqrt{\\frac{R}{4R}}=\\frac12.</span>",
  "other": {
   "A": "<p>A larger radius at fixed mass gives a lower speed.</p>",
   "B": "<p>Speed scales as <i>R<sup>−1/2</sup></i>, not <i>R<sup>−1</sup></i>.</p>",
   "D": "<p>The orbital radius appears explicitly in the denominator under the square root.</p>"
  }
 },
 "MCQ-15": {
  "answer": "A",
  "page": 5,
  "why": "<p>Gravity supplies the required centripetal force. With the satellite mass on both sides, division by that mass gives</p><span class=\"fl-display\">\\frac{GMm}{r^2}=\\frac{mv^2}{r}</span><span class=\"fl-display\">a=\\frac{GM}{r^2},\\qquad v=\\sqrt{\\frac{GM}{r}}.</span><p>Tripling the satellite mass triples the force and leaves the acceleration and circular speed unchanged in the test-body limit.</p>",
  "other": {
   "B": "<p>Although gravitational force triples, inertia triples too; speed does not.</p>",
   "C": "<p>Acceleration is independent of the test mass.</p>",
   "D": "<p>Neither proposed scaling follows from the cancellation of <i>m</i>.</p>"
  }
 },
 "MCQ-16": {
  "answer": "D",
  "page": 6,
  "why": "<p>Kepler's third law gives <span class=\"fl-inline\">T^2\\propto r^3</span> for circular orbits around one dominant mass. Form the ratio before taking a square root.</p><span class=\"fl-display\">\\frac{T'}{T}=\\sqrt{\\left(\\frac{9r}{r}\\right)^3}=27.</span><p>The circumference increases ninefold while the speed drops to one third, giving the same factor.</p>",
  "other": {
   "A": "<p>The speed falls to one third. A threefold increase in travel time accounts for that change alone and misses the longer circumference.</p>",
   "B": "<p>A ninefold increase accounts for the new distance at unchanged speed. Circular speed also decreases as <span class=\"fl-inline\">1/\\sqrt r</span>.</p>",
   "C": "<p>Combining a ninefold circumference with an eighteenfold period implies half the original speed. Circular force balance gives <span class=\"fl-inline\">v'/v=\\sqrt{1/9}=1/3</span>.</p>"
  }
 },
 "MCQ-17": {
  "answer": "C",
  "page": 6,
  "why": "<p>Tidal acceleration is a difference between accelerations at nearby places. For a radial separation <span class=\"fl-inline\">d\\ll R</span>, approximate that difference by the local slope times <span class=\"fl-inline\">d</span>.</p><span class=\"fl-display\">|\\Delta g|\\simeq\\left|\\frac{d}{dR}\\frac{GM}{R^2}\\right|d</span><span class=\"fl-display\">=\\frac{2GMd}{R^3}.</span><p>The coefficient depends on direction. The extra inverse power of distance comes from the field gradient.</p>",
  "other": {
   "A": "<p>This has the central field's <i>1/R<sup>2</sup></i> denominator but misses the additional spatial derivative.</p>",
   "B": "<p>A larger body samples a larger field difference, not a smaller one.</p>",
   "D": "<p>The leading small-body result is linear in <i>d</i> and inverse-cube in <i>R</i>.</p>"
  }
 },
 "MCQ-18": {
  "answer": "A",
  "page": 6,
  "why": "<p>Subtract the acceleration of Earth's center from the Moon's pull at each point. Water on the near side falls toward the Moon faster than the center does. On the far side it falls more slowly and lags behind the center. These relative accelerations point away from the center at both ends of the line.</p>",
  "other": {
   "B": "<p>The Moon attracts solid Earth and ocean alike; differing mobility affects the response, not whether force exists.</p>",
   "C": "<p>The Sun also produces tides, but the opposite lunar bulge follows from the Moon's gradient.</p>",
   "D": "<p>Rotation influences real tides but does not uniquely create the two bulges in this explanation.</p>"
  }
 },
 "MCQ-19": {
  "answer": "D",
  "page": 6,
  "why": "<p>Let <span class=\"fl-inline\">d</span> be the center-to-center separation and <span class=\"fl-inline\">x</span> the distance of the barycenter from Earth's center. Balance the two mass moments.</p><span class=\"fl-display\">M_\\oplus x=M_{\\rm M}(d-x)</span><span class=\"fl-display\">x=\\frac{M_{\\rm M}d}{M_\\oplus+M_{\\rm M}}.</span><p>With a mass ratio near <span class=\"fl-inline\">81.3</span> and <span class=\"fl-inline\">d\\simeq384\\,400\\,\\mathrm{km}</span>, this gives about <span class=\"fl-inline\">4\\,670\\,\\mathrm{km}</span>, within Earth's radius.</p>",
  "other": {
   "A": "<p>Earth's center accelerates and moves around the barycenter.</p>",
   "B": "<p>The midpoint is the barycenter only for equal masses.</p>",
   "C": "<p>For two point masses, the barycenter lies on their connecting line.</p>"
  }
 },
 "MCQ-20": {
  "answer": "B",
  "page": 6,
  "why": "<p>In the spherical, nonrotating approximation, equate the surface weight of a test body to its gravitational attraction. Cancel the test mass.</p><span class=\"fl-display\">mg=\\frac{GM_\\oplus m}{R_\\oplus^2}</span><span class=\"fl-display\">M_\\oplus=\\frac{gR_\\oplus^2}{G}.</span><p>The surface data first determine <span class=\"fl-inline\">GM_\\oplus</span>. A separate laboratory value of <span class=\"fl-inline\">G</span> converts that product into a mass.</p>",
  "other": {
   "A": "<p>Its dimensions are not mass and the radius dependence is inverted.</p>",
   "C": "<p>This is the reciprocal dependence on <i>G</i> and <i>g</i>.</p>",
   "D": "<p>It omits one factor of radius.</p>"
  }
 },
 "MCQ-21": {
  "answer": "B",
  "page": 6,
  "why": "<p>The two bodies accelerate toward each other, so their relative acceleration has magnitude <span class=\"fl-inline\">G(M+m)/r^2</span>. The period of their separation vector therefore obeys</p><span class=\"fl-display\">T^2=\\frac{4\\pi^2 a^3}{G(M+m)}</span><span class=\"fl-display\">M+m=\\frac{4\\pi^2 a^3}{GT^2}.</span><p>Separating the masses also requires a mass ratio, obtainable from the sizes of their individual barycentric orbits.</p>",
  "other": {
   "A": "<p>The relative orbit depends on the sum, not the difference.</p>",
   "C": "<p>A mass ratio or barycentric orbital sizes is additionally required for individual masses.</p>",
   "D": "<p>Orbital point-mass dynamics do not determine physical radii.</p>"
  }
 },
 "MCQ-22": {
  "answer": "C",
  "page": 7,
  "why": "<p>Compare the arrival time of a flash with its emission time. At distance <span class=\"fl-inline\">D</span> the travel time is <span class=\"fl-inline\">D/c</span>, so a change in distance contributes</p><span class=\"fl-display\">\\Delta t_{\\rm travel}=\\Delta D/c.</span><p>As Earth recedes from Jupiter the eclipses reach the observer later than a fixed-distance prediction, even for a regular eclipse clock.</p>",
  "other": {
   "A": "<p>Jupiter's mass did not need to vary annually.</p>",
   "B": "<p>The apparent timing residual had a propagation explanation, not a gravity failure.</p>",
   "D": "<p>No changing <i>G</i> is needed, and the pattern follows observer geometry.</p>"
  }
 },
 "MCQ-23": {
  "answer": "D",
  "page": 7,
  "why": "<p>Subtract positions predicted using the known planets from the recorded positions of Uranus. A systematic pattern in these residuals constrained the direction and strength of an extra gravitational pull. The predicted sky position then provided an independent observational test.</p>",
  "other": {
   "A": "<p>Residuals can have many causes; a new planet must make discriminating predictions.</p>",
   "B": "<p>The successful perturbation explanation reinforced Newtonian dynamics within the Solar System.</p>",
   "C": "<p>Perturbations are precisely why real paths differ from fixed ellipses.</p>"
  }
 },
 "MCQ-24": {
  "answer": "A",
  "page": 7,
  "why": "<p>Consider the simple case of a circular orbit seen at inclination <span class=\"fl-inline\">i</span> from face-on. Its projection has semiaxes <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">a|\\cos i|</span>. The projected center stays at the center, while the apparent ellipse has two displaced foci for <span class=\"fl-inline\">0&lt;i&lt;90^\\circ</span>. Projection can therefore break the apparent focus relation.</p>",
  "other": {
   "B": "<p>Newtonian two-body motion places the force center at a focus of the relative orbit, not generally the center.</p>",
   "C": "<p>Every finite-mass binary has a center of mass.</p>",
   "D": "<p>Finite light speed affects timing but is not the basic projection effect here.</p>"
  }
 },
 "MCQ-25": {
  "answer": "C",
  "page": 7,
  "why": "<p>A fluid surface in equilibrium cannot sustain a net tangential acceleration. Material flows until the free surface is approximately an equipotential. With weak rotation and little external tidal forcing, self-gravity dominates and produces a nearly spherical shape.</p>",
  "other": {
   "A": "<p>The area law constrains motion, not arbitrary material shape.</p>",
   "B": "<p>Electromagnetism supplies material forces but does not universally impose spherical astronomical shape.</p>",
   "D": "<p>Rotating bodies are allowed and tend to develop equatorial bulges.</p>"
  }
 },
 "MCQ-26": {
  "answer": "B",
  "page": 7,
  "why": "<p>A fixed Kepler ellipse assumes two isolated point masses with inverse-square attraction. A third body's pull changes the relative acceleration and can slowly rotate or distort the orbit. A planet's nonspherical field and relativistic corrections can also shift the periapsis.</p>",
  "other": {
   "A": "<p>Keplerian conics are planar within three-dimensional space because angular momentum fixes an orbital plane.</p>",
   "C": "<p>Gravity is weaker at apoapsis but does not switch off.</p>",
   "D": "<p>Angular momentum ideas continue to apply, although a planet's torque about one chosen body may no longer be exactly zero.</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 8,
  "why": "<p>The attraction acts at a lever arm, producing a torque about the suspension fiber. At static equilibrium the opposing elastic torque has equal magnitude.</p><span class=\"fl-display\">\\kappa\\theta=\\tau_{\\rm grav}.</span><p>Calibrating the torsion constant <span class=\"fl-inline\">\\kappa</span> converts a small measured angular twist into a gravitational torque.</p>",
  "other": {
   "B": "<p>The balance converts an extremely small horizontal force to a measurable twist; no large fall occurs.</p>",
   "C": "<p>Charge is a contaminating systematic, not the signal.</p>",
   "D": "<p>The experiment measures mechanical torque, not light speed.</p>"
  }
 },
 "MCQ-28": {
  "answer": "D",
  "page": 8,
  "why": "<p>Suppose the readout contains a fixed offset <span class=\"fl-inline\">\\theta_0</span> and the gravitational deflection is <span class=\"fl-inline\">\\pm\\theta_g</span>. Subtract the readings for the two source configurations.</p><span class=\"fl-display\">\\theta_+-\\theta_-=(\\theta_0+\\theta_g)</span><span class=\"fl-display\">{}-(\\theta_0-\\theta_g)=2\\theta_g.</span><p>Half the difference isolates the signal if the offset stays constant through the reversal.</p>",
  "other": {
   "A": "<p>Added charge makes the balance respond to stray electric fields. It offers no measurement of the fixed angular offset.</p>",
   "B": "<p>A single configuration cannot reliably distinguish gravitational deflection from a fixed zero offset.</p>",
   "C": "<p>Air currents and vibration would increase noise and bias.</p>"
  }
 },
 "MCQ-29": {
  "answer": "B",
  "page": 8,
  "why": "<p>Solve Newton's force law for <span class=\"fl-inline\">G</span> before inserting units. The squared separation goes in the numerator and both masses enter the denominator.</p><span class=\"fl-display\">[G]=\\frac{[F][r]^2}{[m]^2}</span><span class=\"fl-display\">=\\frac{\\mathrm{kg\\,m\\,s^{-2}}\\cdot\\mathrm{m^2}}{\\mathrm{kg^2}}</span><span class=\"fl-display\">=\\mathrm{m^3\\,kg^{-1}\\,s^{-2}}.</span>",
  "other": {
   "A": "<p>One can see it is missing two powers of length by solving <span class=\"fl-inline\">G=Fr^2/(m_1m_2)</span>.</p>",
   "C": "<p>Both mass and time powers are inconsistent with the force law.</p>",
   "D": "<p>The mass power must be <i>kg<sup>−1</sup></i>, not <i>kg</i>.</p>"
  }
 },
 "MCQ-30": {
  "answer": "D",
  "page": 8,
  "why": "<p>In the quoted 2022 CODATA value, the parentheses give a standard uncertainty of <span class=\"fl-inline\">0.00015</span> in the coefficient. The common power of ten cancels in the relative uncertainty.</p><span class=\"fl-display\">\\frac{u(G)}G=\\frac{0.00015}{6.67430}</span><span class=\"fl-display\">\\simeq2.2\\times10^{-5}.</span><p>A measured uncertainty distinguishes <span class=\"fl-inline\">G</span> from constants fixed by the definition of the SI.</p>",
  "other": {
   "A": "<p>Unlike <i>c</i>, <i>h</i>, and the elementary charge <i>e</i>, <i>G</i> is experimentally determined rather than exact in the SI.</p>",
   "B": "<p>Precision measurements of <i>G</i> show notable scatter and do not agree to twelve digits.</p>",
   "C": "<p><i>9.81 m s<sup>−2</sup></i> is an approximate local <i>g</i>, with different units and meaning.</p>"
  }
 },
 "MCQ-31": {
  "answer": "C",
  "page": 8,
  "why": "<p>Comparing the laboratory attraction with surface gravity provides an estimate of Earth's mean density. In modern notation, combine <span class=\"fl-inline\">g=GM_\\oplus/R_\\oplus^2</span> with the volume of a sphere.</p><span class=\"fl-display\">\\bar\\rho_\\oplus=\\frac{3M_\\oplus}{4\\pi R_\\oplus^3}</span><span class=\"fl-display\">=\\frac{3g}{4\\pi G R_\\oplus}.</span><p>This shows why the density sought in Cavendish's experiment and a measurement of <span class=\"fl-inline\">G</span> are closely related.</p>",
  "other": {
   "A": "<p>The apparatus measured a static attraction, not propagation speed.</p>",
   "B": "<p>Mercury's relativistic anomaly is astronomical and much later.</p>",
   "D": "<p>Electron measurements belong to later atomic physics.</p>"
  }
 },
 "MCQ-32": {
  "answer": "A",
  "page": 9,
  "why": "<p>Substitute both masses and the center-to-center distance in SI units. The squared distance is <span class=\"fl-inline\">0.25\\,\\mathrm{m^2}</span>, so the numerical multiplier of <span class=\"fl-inline\">G</span> is sixteen.</p><span class=\"fl-display\">F=G\\frac{(2.0\\,\\mathrm{kg})^2}{(0.50\\,\\mathrm m)^2}</span><span class=\"fl-display\">\\simeq1.07\\times10^{-9}\\,\\mathrm N.</span><p>Each mass feels this force toward the other.</p>",
  "other": {
   "B": "<p>This is half the correct value, typically from mishandling the two masses.</p>",
   "C": "<p>This is one quarter of the result and effectively omits the <i>1/(0.50)<sup>2</sup>=4</i> factor.</p>",
   "D": "<p>This is ten times too large.</p>"
  }
 },
 "MCQ-33": {
  "answer": "A",
  "page": 9,
  "why": "<p>A shielding model needs incoming particles to transfer momentum to matter. A moving body encounters the flux differently in front and behind, producing drag. Absorption can deposit energy as heat. The model must account for the absence of the large orbital damping and heating its simple version predicts.</p>",
  "other": {
   "B": "<p>Shadowing can be arranged to imitate attraction; the fatal issue is its other predictions.</p>",
   "C": "<p>The solid angle of the blocker can supply an approximate inverse-square dependence.</p>",
   "D": "<p>The mechanism has many additional consequences, which is precisely how it can be tested and rejected.</p>"
  }
 },
 "MCQ-34": {
  "answer": "B",
  "page": 9,
  "why": "<p>Two electrons have like charges and positive masses. Their electric force pushes them apart, while their gravitational attraction pulls them together. Comparing the coefficients of the inverse-square forces gives</p><span class=\"fl-display\">\\frac{|F_e|}{|F_g|}=\\frac{k_e e^2}{Gm_e^2}</span><span class=\"fl-display\">\\simeq4.17\\times10^{42}.</span><p>Changing the sign of one charge would reverse the electric force.</p>",
  "other": {
   "A": "<p>Positive and negative electric charges exist, but ordinary negative mass has not been observed.</p>",
   "C": "<p>Electric influence can be screened through charge rearrangement; gravity cannot be conventionally shielded.</p>",
   "D": "<p>For electrons the ratio of the two force magnitudes is <span class=\"fl-inline\">k_e e^2/(Gm_e^2)</span>, about <span class=\"fl-inline\">4\\times10^{42}</span>. Only the distance dependence is shared.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 9,
  "why": "<p>Write the magnitudes for the same separation <span class=\"fl-inline\">r</span>. Dividing them removes the shared geometric factor.</p><span class=\"fl-display\">\\frac{k_e e^2/r^2}{Gm_e^2/r^2}=\\frac{k_e e^2}{Gm_e^2}.</span><p>For example, doubling <span class=\"fl-inline\">r</span> reduces each force to one quarter, leaving the ratio unchanged.</p>",
  "other": {
   "B": "<p>Rest mass does not scale with separation in this comparison.</p>",
   "C": "<p>Doubling separation reduces the electric force to one quarter. The gravitational force falls by the same factor, leaving their ratio unchanged.</p>",
   "D": "<p>Electron gravity is nonzero in the model, merely extraordinarily small.</p>"
  }
 },
 "MCQ-36": {
  "answer": "C",
  "page": 9,
  "why": "<p>The Eötvös parameter compares a difference in free-fall accelerations with their mean. For accelerations measured along the field one can use</p><span class=\"fl-display\">\\eta=\\frac{2|a_A-a_B|}{a_A+a_B}.</span><p>Equal nonzero accelerations give zero. A result consistent with zero places a limit on composition dependence set by the experimental uncertainty.</p>",
  "other": {
   "A": "<p>The bodies can share the same nonzero acceleration.</p>",
   "B": "<p>Gravity need not be shielded; the test compares responses within a common field.</p>",
   "D": "<p>Inertia is essential to relating force to acceleration.</p>"
  }
 },
 "MCQ-37": {
  "answer": "D",
  "page": 9,
  "why": "<p>A scale reads the support force <span class=\"fl-inline\">N</span>. Choose inward as positive and let <span class=\"fl-inline\">g</span> be the gravitational acceleration at the spacecraft.</p><span class=\"fl-display\">mg-N=ma,\\qquad N=m(g-a).</span><p>In free fall <span class=\"fl-inline\">a\\simeq g</span>, so the reading is close to zero even though gravity supplies a substantial inward acceleration.</p>",
  "other": {
   "A": "<p>Gravity in low orbit remains a large fraction of surface gravity.</p>",
   "B": "<p>In an inertial frame, gravity supplies the inward net force; there is no canceling physical outward force.</p>",
   "C": "<p>The astronaut's mass does not vanish.</p>"
  }
 },
 "MCQ-38": {
  "answer": "A",
  "page": 10,
  "why": "<p>Outside a spherical source the local gravitational acceleration has magnitude</p><span class=\"fl-display\">g(r)=\\frac{GM}{r^2}.</span><p>At twice the distance from the center it is one quarter as large, although <span class=\"fl-inline\">G</span> is unchanged. A local measurement of apparent weight can also include the effects of rotation.</p>",
  "other": {
   "B": "<p>Changing altitude changes <span class=\"fl-inline\">r</span> in <span class=\"fl-inline\">g=GM/r^2</span>. The universal coupling <span class=\"fl-inline\">G</span> in this expression stays fixed.</p>",
   "C": "<p><i>G</i> is about <i>6.67×10<sup>−11</sup></i> in its own SI units, while local <i>g</i> varies.</p>",
   "D": "<p><i>g</i> has acceleration units; <i>G</i> has <i>m<sup>3</sup> kg<sup>−1</sup> s<sup>−2</sup></i>.</p>"
  }
 },
 "MCQ-39": {
  "answer": "B",
  "page": 10,
  "why": "<p>Check the dimensionless ratios <span class=\"fl-inline\">GM/(rc^2)</span> and <span class=\"fl-inline\">v^2/c^2</span>. When both are small and the field changes slowly, the leading acceleration of a test body is Newtonian. Precision measurements can still detect the smaller relativistic corrections.</p>",
  "other": {
   "A": "<p>A limiting theory can remain extremely accurate in its domain.</p>",
   "C": "<p>Light and gravitational-wave propagation require relativistic treatment.</p>",
   "D": "<p>Relativity changes the conceptual and mathematical structure, not merely the value of a constant.</p>"
  }
 },
 "MCQ-40": {
  "answer": "D",
  "page": 10,
  "why": "<p>Imagine changing the arrangement of a source and monitoring a distant detector at separation <span class=\"fl-inline\">R</span>. An instantaneous change at the detector could convey a signal before the light-travel time <span class=\"fl-inline\">R/c</span>. Relativistic causality rules out that signaling mechanism.</p>",
  "other": {
   "A": "<p>Instantaneous Newtonian gravity readily permits circular orbits.</p>",
   "B": "<p>Static Newtonian systems can conserve a defined mechanical energy.</p>",
   "C": "<p>The same inverse-square attraction gives bound stellar orbits. The difficulty concerns how quickly a change in the source can affect a distant star.</p>"
  }
 },
 "MCQ-41": {
  "answer": "A",
  "page": 10,
  "why": "<p>A ray follows a locally straight lightlike path, called a null geodesic. Curvature near the Sun changes the direction inferred by a distant observer. For a weak field and impact parameter <span class=\"fl-inline\">b</span>, the leading angle is</p><span class=\"fl-display\">\\alpha\\simeq\\frac{4GM_\\odot}{bc^2}.</span><p>This predicts more deflection for a closer passage while the photon remains massless.</p>",
  "other": {
   "B": "<p>Photons remain particles with zero rest mass.</p>",
   "C": "<p>Plasma refraction can affect radio observations but is wavelength-dependent and is not the general-relativistic cause.</p>",
   "D": "<p>No charging of photons is involved.</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 10,
  "why": "<p>Subtract the predicted planetary perturbations from Mercury's measured perihelion advance. The remaining advance is about <span class=\"fl-inline\">43</span> arcseconds per century. General relativity predicts an extra angle per orbit</p><span class=\"fl-display\">\\Delta\\varpi\\simeq\\frac{6\\pi GM_\\odot}{a(1-e^2)c^2}.</span><p>Accumulating these small advances over the orbits in a century accounts for the residual.</p>",
  "other": {
   "A": "<p>Rotation is not the relativistic residual at issue.</p>",
   "B": "<p>The Moon's existence is well within Newtonian gravity.</p>",
   "D": "<p>Mars's moons do not constitute this precision relativistic test.</p>"
  }
 },
 "MCQ-43": {
  "answer": "D",
  "page": 11,
  "why": "<p>Raising a stationary clock increases its potential per unit mass by approximately <span class=\"fl-inline\">gh</span>. Divide the potential change by <span class=\"fl-inline\">c^2</span> to obtain the leading fractional rate shift.</p><span class=\"fl-display\">\\frac{\\Delta f}{f}\\simeq\\frac{\\Delta\\Phi}{c^2}\\simeq\\frac{gh}{c^2}.</span><p>The result is dimensionless and positive, so the higher clock gains time.</p>",
  "other": {
   "A": "<p>It is dimensionally the reciprocal of a small dimensionless shift and has the wrong sign logic.</p>",
   "B": "<p>It has units of <i>1/m<sup>2</sup></i>, not a dimensionless fraction.</p>",
   "C": "<p>Division by <i>c</i>, rather than <i>c<sup>2</sup></i>, leaves velocity dimensions.</p>"
  }
 },
 "MCQ-44": {
  "answer": "B",
  "page": 11,
  "why": "<p>The light-travel time over about <span class=\"fl-inline\">40\\,\\mathrm{Mpc}</span> is roughly <span class=\"fl-inline\">4.1\\times10^{15}\\,\\mathrm s</span>. If the signals left together, a <span class=\"fl-inline\">1.7\\,\\mathrm s</span> arrival difference would correspond to</p><span class=\"fl-display\">\\frac{|\\Delta v|}{c}\\simeq\\frac{1.7}{4.1\\times10^{15}}</span><span class=\"fl-display\">\\simeq4.1\\times10^{-16}.</span><p>The two emissions could have started seconds apart. Allowing for this uncertainty gives a constraint at the <span class=\"fl-inline\">10^{-15}</span> scale and leaves equal propagation speeds consistent with the data.</p>",
  "other": {
   "A": "<p>The observation supports causal propagation near <i>c</i>, not instantaneous action.</p>",
   "C": "<p>The intrinsic emission delay can vary from event to event and is not known to be universally <i>1.7</i> seconds.</p>",
   "D": "<p>Strong-field mergers require general relativity; a static Newtonian law cannot describe their waves.</p>"
  }
 },
 "MCQ-45": {
  "answer": "C",
  "page": 11,
  "why": "<p>A ball rolls inward on a sagging sheet because Earth's gravity supplies a downhill acceleration. That demonstration already depends on gravity. It also leaves out the different rates of clocks at different heights, an essential part of spacetime geometry.</p>",
  "other": {
   "A": "<p>A two-dimensional sheet cannot faithfully display four-dimensional spacetime geometry.</p>",
   "B": "<p>General relativity is formulated intrinsically and does not require a literal external embedding dimension.</p>",
   "D": "<p>Rolling trajectories on the sheet are often used to suggest orbits, although imperfectly.</p>"
  }
 },
 "MCQ-46": {
  "answer": "D",
  "page": 11,
  "why": "<p>For a fixed mass, decreasing the radius increases the compactness <span class=\"fl-inline\">GM/(Rc^2)</span>. Near a neutron star this ratio can be appreciable, affecting both clock rates and light paths. Those are precisely the effects a timing measurement would expose.</p>",
  "other": {
   "A": "<p>Slow short-range projectiles are accurately Newtonian at ordinary precision.</p>",
   "B": "<p>Newton's theory gives an excellent first estimate of the Moon's period.</p>",
   "C": "<p>A torsion balance is normally analyzed Newtonianly; experimental systematics dominate relativistic corrections.</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 11,
  "why": "<p>Gravitational fields can be treated classically in many experiments involving quantum matter. A decisive test of a theory of quantum spacetime would need observations that distinguish its predictions from those of competing descriptions. The existence of candidate models alone cannot settle that comparison.</p>",
  "other": {
   "A": "<p>Coulomb's law is classical electromagnetism, not quantum gravity.</p>",
   "C": "<p>Measuring the deflection of a torsion balance probes the classical attraction between masses. That result can be obtained without quantizing gravity.</p>",
   "D": "<p>Reconciling gravity with quantum principles is a major consistency problem even though direct quantum-gravity effects are hard to access.</p>"
  }
 },
 "MCQ-48": {
  "answer": "A",
  "page": 12,
  "why": "<p>The product <span class=\"fl-inline\">GM</span> has dimensions of length cubed per time squared. Dividing once by a length leaves speed squared.</p><span class=\"fl-display\">[GM/r]=\\mathrm{m^2\\,s^{-2}}</span><span class=\"fl-display\">[\\sqrt{GM/r}]=\\mathrm{m\\,s^{-1}}.</span><p>Circular motion confirms the dimensional result through <span class=\"fl-inline\">v^2/r=GM/r^2</span>.</p>",
  "other": {
   "B": "<p>Dividing <span class=\"fl-inline\">GM</span> by two powers of length leaves <span class=\"fl-inline\">\\mathrm{m/s^2}</span>. This gives the local gravitational acceleration.</p>",
   "C": "<p>The quantity under this radical has units of <span class=\"fl-inline\">\\mathrm{s^2/m^2}</span>, so its square root is a reciprocal speed.</p>",
   "D": "<p>Multiplication by <span class=\"fl-inline\">r</span> gives <span class=\"fl-inline\">\\mathrm{m^4/s^2}</span>. The proposed expression has two extra powers of length even for a squared speed.</p>"
  }
 },
 "MCQ-49": {
  "answer": "D",
  "page": 12,
  "why": "<p>A residual measures the difference between a prediction and an observation. Check calibration and known perturbations first. An unseen planet is a useful hypothesis if it also predicts where to find the object, giving an observation independent of the original discrepancy.</p>",
  "other": {
   "A": "<p>Selectively discarding disagreement conceals information and biases the test.</p>",
   "B": "<p>Previous success does not guarantee universal exactness.</p>",
   "C": "<p>A cause that cannot yield a new test is not a useful scientific explanation.</p>"
  }
 },
 "MCQ-50": {
  "answer": "C",
  "page": 12,
  "why": "<p>Circular force balance gives <span class=\"fl-inline\">v^2=GM/r</span>. Increasing the radius fourfold halves the speed, while the circumference becomes four times larger.</p><span class=\"fl-display\">\\frac{v'}{v}=\\sqrt{\\frac{r}{4r}}=\\frac12</span><span class=\"fl-display\">\\frac{T'}{T}=\\frac{r'}r\\frac{v}{v'}=4(2)=8.</span><p>This agrees with the period ratio from Kepler's third law.</p>",
  "other": {
   "A": "<p>Circular speed decreases with radius, and period grows faster than linearly.</p>",
   "B": "<p>Speed scales as <i>r<sup>−1/2</sup></i>, giving <i>v/2</i>, not <i>v/4</i>.</p>",
   "D": "<p>The speed is right, but the period factor should be <i>8</i>, not <i>4</i>.</p>"
  }
 },
 "FRQ-01": {
  "page": 17,
  "why": "<p><b>(a)</b> At the apsides,</p><span class=\"fl-display\">r_\\mathrm p=a(1-e),\\quad  r_\\mathrm a=a(1+e)</span><p>Adding and subtracting gives</p><span class=\"fl-display\">a=\\frac{0.80+7.20}2\\,\\mathrm{AU}=4.00\\,\\mathrm{AU}</span><span class=\"fl-display\">e=\\frac{7.20-0.80}{7.20+0.80}=0.800</span><p><b>(b)</b> Relative to Earth around the same star,</p><span class=\"fl-display\">\\left(\\frac{T}{1\\,\\mathrm{yr}}\\right)^2=\\left(\\frac{4.00\\,\\mathrm{AU}}{1\\,\\mathrm{AU}}\\right)^3=64</span><p>so <i>T=8.00 yr</i>.</p><p><b>(c)</b> At an apsis, <i>r(t)</i> is at an extremum, so radial speed <i>dr/dt=0</i>; the instantaneous velocity is transverse. Constant angular momentum or areal velocity gives</p><span class=\"fl-display\">r_\\mathrm p v_\\mathrm p=r_\\mathrm a v_\\mathrm a,\\quad  \\frac{v_\\mathrm p}{v_\\mathrm a}=\\frac{7.20}{0.80}=9.00</span><p><b>(d)</b> A sky image gives a two-dimensional projection at one or a few times. It does not directly show the three-dimensional relative orbit, its time evolution, or the physical focus. Required analysis includes, for example: time-stamped positions over a substantial orbital arc; correction for the observer's motion and parallax; distance or radial-velocity information; fitting orbital orientation and eccentricity; and verifying that the attracting body occupies the focus of the reconstructed orbit.</p>",
  "review": "<ul><li><b>(a) 3 points:</b> <i>a=4.00 AU</i> (1); correct eccentricity relation (1); <i>e=0.800</i> (1).</li><li><b>(b) 3 points:</b> invokes <i>T<sup>2</sup>∝ a<sup>3</sup></i> with common central mass (1); substitutes <i>a=4</i> (1); <i>T=8.00 yr</i> (1).</li><li><b>(c) 3 points:</b> explains transverse velocity at apsides (1); uses <i>rv=</i> constant there (1); ratio (9.00) (1).</li><li><b>(d) 3 points:</b> recognizes projection/time-sampling issue (1); names two valid needed observations or analysis steps (1 each).</li></ul><p><b>Acceptable alternatives:</b> Derive <i>e=1-r<sub>p</sub>/a</i>; use <i>v<sub>p</sub>/v<sub>a</sub>=(1+e)/(1-e)</i>.</p><p><b>Common errors:</b> Using <i>a=r<sub>p</sub>+r<sub>a</sub>=8 AU</i>; using <i>T∝ a<sup>3</sup></i>; claiming the geometric center is the focus.</p>"
 },
 "FRQ-02": {
  "page": 18,
  "why": "<p><b>(a)</b> Since <b><i>F</i></b> is parallel or antiparallel to <b><i>r</i></b>,</p><span class=\"fl-display\">\\boldsymbol\\tau=\\mathbf r\\times \\mathbf F=\\mathbf0</span><p>Thus <i>d</i><b><i>L</i></b><i>/dt=</i><b><i>0</i></b>: angular momentum about the center is constant in magnitude and direction.</p><p><b>(b)</b> In a short time <i>dt</i>, the radius vector sweeps an approximately triangular area</p><span class=\"fl-display\">dA=\\frac12 |\\mathbf r\\times \\mathbf v|\\,dt=\\frac12 rv_\\perp\\,dt</span><p>Because <i>L=|</i><b><i>r</i></b><i>× m</i><b><i>v</i></b><i>|=mrv<sub>⊥</sub></i>,</p><span class=\"fl-display\">\\frac{dA}{dt}=\\frac12 rv_\\perp=\\frac L{2m}</span><p><b>(c)</b> Both positions are apsides, so the velocities are transverse. Therefore</p><span class=\"fl-display\">r_1v_1=r_2v_2,\\quad  v_1=\\frac{9.0\\times10^{10}}{3.0\\times10^{10}}(12)\\,\\mathrm{km/s}=36\\,\\mathrm{km/s}</span><p><b>(d)</b> Neither claim follows. Equal areas in equal times establish constant angular momentum and hence zero torque about the chosen center. They do not specify the magnitude <i>f(r)</i>; many central-force laws obey the area law. Nor do they guarantee an ellipse; trajectory shape also depends on the force law and energy. An attractive inverse-square law yields conic sections, with an ellipse only for the bound, negative-energy case.</p>",
  "review": "<ul><li><b>(a) 3 points:</b> writes torque cross product (1); identifies parallel vectors/zero torque (1); states vector angular-momentum conservation (1).</li><li><b>(b) 3 points:</b> short-time area expression (1); angular momentum relation (1); obtains <i>L/(2m)</i> (1).</li><li><b>(c) 3 points:</b> invokes transverse apsidal velocities (1); equation <span class=\"fl-inline\">r_1v_1=r_2v_2</span> (1); <i>36 km s<sup>−1</sup></i> (1).</li><li><b>(d) 3 points:</b> rejects inverse-square inference with reason (1); rejects guaranteed ellipse with reason (1); states extra condition such as inverse-square plus bound energy (1).</li></ul><p><b>Acceptable alternatives:</b> A geometric impulse proof of equal areas earns full credit if it explicitly connects zero torque to the result.</p><p><b>Common errors:</b> Saying a central force does no work; treating <i>v<sub>1</sub>=v<sub>2</sub></i>; assuming all central-force paths are circles.</p>"
 },
 "FRQ-03": {
  "page": 19,
  "why": "<p><b>(a)</b> Circular acceleration is</p><span class=\"fl-display\">a_c=\\frac{4\\pi^2 r}{T^2}</span><p>Using <i>T<sup>2</sup>=Cr<sup>3</sup></i>,</p><span class=\"fl-display\">a_c=\\frac{4\\pi^2}C\\frac1{r^2}</span><p><b>(b)</b> Newtonian gravitational acceleration due to the star is <i>GM/r<sup>2</sup></i>. Equating coefficients gives</p><span class=\"fl-display\">\\frac{GM}{r^2}=\\frac{4\\pi^2}{Cr^2},\\quad  M=\\frac{4\\pi^2}{GC}</span><p><b>(c)</b> In a circular orbit, the speed <span class=\"fl-inline\">2\\pi r/T</span> requires centripetal acceleration <span class=\"fl-inline\">4\\pi^2r/T^2</span>. Set this equal to <span class=\"fl-inline\">GM/r^2</span> and isolate the stellar mass. The orbiting planet’s mass cancels.</p><span class=\"fl-display\">M=\\frac{4\\pi^2 r^3}{GT^2}=\\frac{4\\pi^2(2.00\\times10^{11})^3}{(6.6743\\times10^{-11})(5.00\\times10^7)^2}\\,\\mathrm{kg}\\approx1.89\\times10^{30}\\,\\mathrm{kg}</span><p><b>(d)</b> Kepler's second law points to zero torque and a force along the radius. The third law, combined with circular acceleration, gives the <i>1/r<sup>2</sup></i> radial scaling. Circularization suppresses the radial speed and makes the algebra simple, but it does not by itself prove the behavior for eccentric orbits. Newton's more complete analysis establishes conic motion under the inverse-square law.</p>",
  "review": "<ul><li><b>(a) 3 points:</b> correct circular acceleration (1); substitutes third law (1); obtains <i>1/r<sup>2</sup></i> (1).</li><li><b>(b) 3 points:</b> writes <i>GM/r<sup>2</sup></i> (1); equates coefficients (1); correct <i>M</i> expression (1).</li><li><b>(c) 3 points:</b> valid setup (1); powers/units handled correctly (1); <i>1.89×10<sup>30</sup> kg</i> (1).</li><li><b>(d) 3 points:</b> area-law direction (1); third-law scaling (1); valid circular-derivation limitation (1).</li></ul><p><b>Acceptable alternatives:</b> Compute <i>C=3.125×10<sup>−19</sup> s<sup>2</sup> m<sup>−3</sup></i> first, then use part <i>b</i>.</p><p><b>Common errors:</b> Losing the factor <i>4π<sup>2</sup></i>; using force <i>GM/r<sup>2</sup></i> instead of acceleration; claiming the area law fixes the inverse-square magnitude.</p>"
 },
 "FRQ-04": {
  "page": 20,
  "why": "<p><b>(a)</b> Convert the period:</p><span class=\"fl-display\">T=(27.32)(86400)\\,\\mathrm{s}=2.360448\\times10^6\\,\\mathrm{s}</span><p>Then</p><span class=\"fl-display\">a=\\frac{4\\pi^2 r_\\mathrm M}{T^2}\\approx2.724\\times10^{-3}\\,\\mathrm{m/s^2}</span><p><b>(b)</b> Over one second, treating the acceleration as locally constant and normal to the tangent,</p><span class=\"fl-display\">s\\approx\\frac12 at^2\\approx1.362\\times10^{-3}\\,\\mathrm{m}\\approx1.36\\,\\mathrm{mm}</span><p><b>(c)</b> The Moon is <i>r<sub>M</sub>/R<sub>⊕</sub>=60.34</i> Earth radii away. Thus</p><span class=\"fl-display\">a_\\mathrm{pred}=9.81\\left(\\frac{6.371\\times10^6}{3.844\\times10^8}\\right)^2\\,\\mathrm{m/s^2}\\approx2.695\\times10^{-3}\\,\\mathrm{m/s^2}</span><p>This is about <i>1.1%</i> below the part <i>a</i> value. The main reason is physical rather than numerical: part <i>a</i> infers the acceleration of the relative Earth-Moon separation, whose exact two-body parameter is <span class=\"fl-inline\">G(M_E+M_M)</span>, with the subscripts E and M denoting Earth and Moon, while this surface-<i>g</i> extrapolation contains <i>GM<sub>E</sub></i> alone. The Moon-to-Earth mass ratio is about <i>1.23%</i>, consistent with most of the gap; rounded inputs, noncircularity, and a representative surface <i>g</i> account for the remaining difference.</p><p><b>(d)</b> \"Fall\" is defined relative to the straight tangent that inertia would produce. Gravity turns the Moon's velocity inward so its path lies below that tangent. In a nearly circular orbit, Earth's surface and the radial direction curve correspondingly; the Moon can have inward acceleration while its orbital radius is approximately constant.</p>",
  "review": "<ul><li><b>(a) 3 points:</b> converts days (1); uses <i>4π<sup>2</sup>r/T<sup>2</sup></i> (1); <i>2.72×10<sup>−3</sup> m s<sup>−2</sup></i> (1).</li><li><b>(b) 3 points:</b> short-time kinematic relation (1); <i>1.36×10<sup>−3</sup> m</i> (1); interprets as tangent departure (1).</li><li><b>(c) 3 points:</b> inverse-square ratio (1); <i>2.69×10<sup>−3</sup> m s<sup>−2</sup></i> (1); meaningful comparison (1).</li><li><b>(d) 3 points:</b> contrasts tangent with curved path (1); explains inward acceleration (1); explains nearly constant distance (1).</li></ul><p><b>Acceptable alternatives:</b> A small-angle circle geometry <i>s≈ x<sup>2</sup>/(2r)</i> using <i>x=vt</i>.</p><p><b>Common errors:</b> Using <i>s=at<sup>2</sup></i> without <i>1/2</i>; treating <i>27.32</i> days as seconds; saying centrifugal force cancels gravity in an inertial frame.</p>"
 },
 "FRQ-05": {
  "page": 21,
  "why": "<p><b>(a)</b> Gravity supplies centripetal acceleration:</p><span class=\"fl-display\">\\frac{\\mu_\\oplus}{r^2}=\\frac{v^2}r,\\quad  v=\\sqrt{\\frac{\\mu_\\oplus}r}\\approx7.546\\times10^3\\,\\mathrm{m/s}</span><p><b>(b)</b> A complete orbit covers one circumference at the circular speed. Divide by that speed, then divide the time in seconds by sixty.</p><span class=\"fl-display\">T=\\frac{2\\pi r}v=2\\pi\\sqrt{\\frac{r^3}{\\mu_\\oplus}}\\approx5.829\\times10^3\\,\\mathrm{s}\\approx97.14\\,\\mathrm{min}</span><p><b>(c)</b> Since <i>v∝ r<sup>−1/2</sup></i>, <i>v<sub>2</sub>=v<sub>1</sub>/2=3.773 km s<sup>−1</sup></i>. Since <i>T∝ r<sup>3/2</sup></i>, <i>T<sub>2</sub>=8T<sub>1</sub>=777.1 min</i>, or about <i>12.95 h</i>.</p><p><b>(d)</b> Both gravitational force and required inertial response are proportional to satellite mass; <i>m</i> cancels from <i>GMm/r<sup>2</sup>=mv<sup>2</sup>/r</i>. Omitted corrections may include atmospheric drag, Earth's equatorial bulge, Earth rotation, other bodies, radiation pressure, or relativistic clock/orbit effects.</p>",
  "review": "<ul><li><b>(a) 3 points:</b> force/acceleration balance (1); derivation (1); <i>7.55 km s<sup>−1</sup></i> (1).</li><li><b>(b) 3 points:</b> correct period expression (1); <i>5.83×10<sup>3</sup> s</i> (1); <i>97.1 min</i> (1).</li><li><b>(c) 3 points:</b> speed factor and value (1); period factor (1); period value (1).</li><li><b>(d) 3 points:</b> identifies cancellation (1); connects to universal free fall (1); one valid correction (1).</li></ul><p><b>Acceptable alternatives:</b> Use <i>T=2π r/v</i> throughout.</p><p><b>Common errors:</b> Using altitude instead of center-to-center radius; applying the inverse-square factor directly to orbital speed; giving <i>T<sub>2</sub>=4T<sub>1</sub></i>.</p>"
 },
 "FRQ-06": {
  "page": 22,
  "why": "<p><b>(a)</b> For a small radial displacement <i>d</i>,</p><span class=\"fl-display\">g(R-d)-g(R)\\approx-\\frac{dg}{dR}d</span><p>Since <i>dg/dR=-2GM/R<sup>3</sup></i>, the magnitude is</p><span class=\"fl-display\">\\Delta g\\approx\\frac{2GMd}{R^3}</span><p>The far-side difference has the opposite spatial direction relative to the center but comparable leading magnitude.</p><p><b>(b)</b> The common factors <i>2Gd</i> cancel:</p><span class=\"fl-display\">\\frac{\\Delta g_\\mathrm M}{\\Delta g_\\odot}=\\frac{M_\\mathrm M/R_\\mathrm M^3}{M_\\odot/R_\\odot^3}\\approx2.18</span><p>Thus the Moon's tide-generating gradient is about <i>2.2</i> times the Sun's, even though the Sun's total pull is stronger.</p><p><b>(c)</b> Earth's center accelerates toward the Moon. The near side accelerates toward the Moon slightly more than the center, leaving a near-side outward displacement relative to Earth's center. The far side accelerates toward the Moon less than the center, so in the Earth-centered freely falling frame it lags outward on the far side. Hence stretching occurs at both ends of the Earth-Moon line.</p><p><b>(d)</b> Valid effects include ocean-basin geometry, depth, coastlines, resonance, friction, Earth rotation and Coriolis deflection, continents, the solar tide, lunar orbital inclination/eccentricity, and the finite response of solid Earth and ocean.</p>",
  "review": "<ul><li><b>(a) 3 points:</b> derivative/expansion idea (1); correct derivative (1); final scaling with factor (2) (1).</li><li><b>(b) 3 points:</b> correct ratio structure (1); substitution (1); <i>2.18</i> with interpretation (1).</li><li><b>(c) 3 points:</b> center is freely falling (1); near-side differential (1); far-side differential (1).</li><li><b>(d) 3 points:</b> two distinct valid real-tide complications (1 each); explains that static bulges are a model (1).</li></ul><p><b>Acceptable alternatives:</b> Evaluate <i>GM/(R-d)<sup>2</sup>-GM/R<sup>2</sup></i> and expand <i>(1-d/R)<sup>−2</sup></i>.</p><p><b>Common errors:</b> Comparing <i>M/R<sup>2</sup></i> instead of <i>M/R<sup>3</sup></i>; attributing the far bulge solely to rotation; claiming the Moon does not pull solid Earth.</p>"
 },
 "FRQ-07": {
  "page": 23,
  "why": "<p><b>(a)</b> Choose the barycenter as origin. With separation <i>d</i>, <span class=\"fl-inline\">M_E r_E=M_M(d-r_E)</span>, so</p><span class=\"fl-display\">r_E=d\\frac{M_M}{M_E+M_M}\\approx4.672\\times10^6\\,\\mathrm{m}</span><p><b>(b)</b> The two barycentric distances sum to the separation and are inversely proportional to the masses. The heavier Earth therefore sets the numerator of the Moon's distance fraction.</p><span class=\"fl-display\">r_M=d\\frac{M_E}{M_E+M_M}\\approx3.79728\\times10^8\\,\\mathrm{m}</span><p>The sum is <i>3.84400×10<sup>8</sup> m=d</i>, as required.</p><p><b>(c)</b> For the relative orbit,</p><span class=\"fl-display\">T^2=\\frac{4\\pi^2a^3}{G(M_E+M_M)}</span><p>In the reduced two-body equation, each body accelerates; the relative acceleration equals the sum of their contributions, producing <span class=\"fl-inline\">G(M_E+M_M)/r^2</span>.</p><p><b>(d)</b> Earth is not stationary: both bodies continuously fall around the common center of mass. The barycenter lies inside Earth because Earth is much more massive. In an Earth-centered coaccelerating description, subtracting the center's lunar acceleration exposes the tidal gradient: near-side matter accelerates more and far-side matter less, generating two relative bulges.</p>",
  "review": "<ul><li><b>(a) 3 points:</b> center-of-mass relation (1); correct formula (1); <i>4.67×10<sup>6</sup> m</i> (1).</li><li><b>(b) 3 points:</b> correct formula (1); <i>3.797×10<sup>8</sup> m</i> (1); verifies sum (1).</li><li><b>(c) 3 points:</b> exact equation (1); identifies relative <i>a</i> (1); explains mass sum (1).</li><li><b>(d) 3 points:</b> both orbit barycenter (1); barycenter location/mass reason (1); correct tidal connection (1).</li></ul><p><b>Acceptable alternatives:</b> Compute <i>r<sub>M</sub>=d-r<sub>E</sub></i>.</p><p><b>Common errors:</b> Putting the barycenter halfway; using <span class=\"fl-inline\">M_E-M_M</span>; confusing Earth radius with Earth-Moon separation.</p>"
 },
 "FRQ-08": {
  "page": 24,
  "why": "<p><b>(a)</b> Between the masses, the fields oppose. Let <i>x</i> be distance from <i>M</i>:</p><span class=\"fl-display\">\\frac{GM}{x^2}=\\frac{G(4M)}{(3L-x)^2}</span><p>Taking positive square roots gives <i>3L-x=2x</i>, hence</p><span class=\"fl-display\">x=L</span><p><b>(b)</b> The point is unstable along the line. A small displacement to the right makes the <i>4M</i> pull stronger and the <i>M</i> pull weaker, accelerating the particle farther right. A left displacement similarly accelerates farther left.</p><p><b>(c)</b> For a uniform thin spherical shell: <i>1</i> an exterior point feels the same field as if the shell's entire mass were at its center; <i>2</i> every interior point has zero net field.</p><p><b>(d)</b> The enclosed mass at radius <i>r&lt;R</i> is</p><span class=\"fl-display\">M_\\mathrm{enc}=M_s\\frac{r^3}{R^3}</span><p>By spherical symmetry and the shell result, exterior layers give no net field at <i>r</i>, so</p><span class=\"fl-display\">g(r)=\\frac{GM_\\mathrm{enc}}{r^2}=\\frac{GM_s}{R^3}r</span><p>Inside, <i>g∝ r</i> and reaches zero at the center; outside, <i>g=GM<sub>s</sub>/r<sup>2</sup></i>. Both give <i>GM<sub>s</sub>/R<sup>2</sup></i> at the surface.</p>",
  "review": "<ul><li><b>(a) 3 points:</b> opposing-field equation (1); correct distance to <i>4M</i> (1); <i>x=L</i> (1).</li><li><b>(b) 3 points:</b> states unstable (1); analyzes a right displacement (1); or symmetric left displacement/clear feedback explanation (1).</li><li><b>(c) 3 points:</b> correct exterior result (1); correct interior result (1); states spherical uniform-shell condition (1).</li><li><b>(d) 3 points:</b> enclosed mass (1); derives <i>GM<sub>sr</sub>/R<sup>3</sup></i> (1); compares inside/outside and continuity (1).</li></ul><p><b>Acceptable alternatives:</b> A graph of the two opposing field magnitudes can justify parts <i>a</i> and <i>b</i>.</p><p><b>Common errors:</b> Using <i>3L+x</i>; cancelling magnitudes without directions; saying all hollow objects have zero interior field.</p>"
 },
 "FRQ-09": {
  "page": 25,
  "why": "<p><b>(a)</b> Universal gravitation means every planet attracts every other. The dominant star supplies the leading central field, but smaller time-dependent forces change orbital energy and angular momentum relative to the star. The osculating ellipse therefore precesses and changes rather than remaining a fixed two-body ellipse.</p><p><b>(b)</b> A defensible sequence is: <i>1</i> verify observations, time standards, instrument calibration, and orbit fit; <i>2</i> calculate known perturbations and propagation effects; <i>3</i> characterize the residual's pattern and uncertainties; <i>4</i> fit competing causes, with an unseen planet assigned mass/orbit parameters; <i>5</i> generate a new prediction such as sky position and future residuals; and <i>6</i> perform targeted observations. Any four coherent stages earn full credit.</p><p><b>(c)</b> A testable hypothesis has constrained parameters and novel risky predictions: it specifies where and when to observe the source and what subsequent motion should occur. \"Something invisible caused it\" can absorb any outcome and therefore does not discriminate itself from alternatives.</p><p><b>(d)</b> Both cases treated a repeatable residual as information and sought an independently testable missing effect rather than declaring immediate law failure. Uranus's residual was explained by an additional gravitational source-Neptune. Io's timing residual was explained mainly by changing light-travel time as Earth-Jupiter distance changed.</p>",
  "review": "<ul><li><b>(a) 3 points:</b> invokes all masses attracting (1); additional vector forces (1); explains evolving orbital elements (1).</li><li><b>(b) 3 points:</b> four logically ordered stages (0.75 each, rounded holistically).</li><li><b>(c) 3 points:</b> constrained prediction (1); possible falsification/discrimination (1); contrasts ad hoc flexibility (1).</li><li><b>(d) 3 points:</b> common residual-to-hypothesis logic (1); Neptune gravitational perturbation (1); Rømer propagation delay (1).</li></ul><p><b>Acceptable alternatives:</b> Discuss model comparison or Bayesian prediction, provided it includes independent testability.</p><p><b>Common errors:</b> Saying every anomaly proves new matter; calling a perturbed orbit a violation of gravity; mixing Neptune with Mercury's relativistic residual.</p>"
 },
 "FRQ-10": {
  "page": 26,
  "why": "<p><b>(a)</b> Attribute the accumulated delay to the extra one-way path traveled by the eclipse signal. There is no return trip to include.</p><span class=\"fl-display\">c\\approx\\frac{\\Delta D}{\\Delta t}=\\frac{3.00\\times10^{11}\\,\\mathrm{m}}{1000\\,\\mathrm{s}}=3.00\\times10^8\\,\\mathrm{m/s}</span><p><b>(b)</b> With instantaneous light, the observer might infer that Io's period or orbital phase systematically speeds up and slows down, perhaps falsely attributing the variation to changing Jovian gravity or an unmodeled perturbation.</p><p><b>(c)</b> A propagation delay predicts both sign and magnitude: when the path grows, observed eclipses arrive later; when it shrinks, they arrive earlier. Repetition with Earth-Jupiter geometry and accumulation over eclipses supports a common orbital clock plus finite signal speed, rather than an arbitrary change in Io.</p><p><b>(d)</b> Real analyses must handle, among other things, accurate planetary ephemerides and changing geometry; Io's nonuniform/perturbed orbit; eclipse ingress/egress timing; observer clock standards; light-time within the Jovian system; finite observing precision; and the fact that historical distance scales were themselves uncertain.</p>",
  "review": "<ul><li><b>(a) 3 points:</b> distance/time relation (1); substitution (1); <i>3.00×10<sup>8</sup> m s<sup>−1</sup></i> (1).</li><li><b>(b) 3 points:</b> identifies apparent clock/phase change (2); gives a plausible false physical attribution (1).</li><li><b>(c) 3 points:</b> geometry correlation (1); predicts sign (1); connects repeatability to finite propagation (1).</li><li><b>(d) 3 points:</b> two valid complications (1 each); explains need for a full model (1).</li></ul><p><b>Acceptable alternatives:</b> Discuss Earth's own orbit and the use of multiple eclipses explicitly.</p><p><b>Common errors:</b> Dividing <i>1000</i> by the distance; treating the delay as one Io period; claiming Rømer measured an exact modern <i>c</i> with no astronomical-distance uncertainty.</p>"
 },
 "FRQ-11": {
  "page": 27,
  "why": "<p><b>(a)</b> In a large fluid or deformable body, self-gravity pulls material toward lower potential. Hydrostatic equilibrium requires pressure gradients to balance gravity, and an isolated nonrotating equipotential surface is spherical. Rotation adds an effective outward contribution largest at the equator, so the equilibrium figure is oblate. Small rigid bodies can remain irregular because material strength competes successfully with weak self-gravity.</p><p><b>(b)</b> In astronomical units, years, and solar masses for the relative binary orbit,</p><span class=\"fl-display\">\\frac{M_1+M_2}{M_\\odot}=\\frac{(a/\\mathrm{AU})^3}{(T/\\mathrm{yr})^2}=\\frac{12.0^3}{24.0^2}=3.00</span><p>Thus the total mass is <i>3.00M<sub>☉</sub></i>.</p><p><b>(c)</b> The orbit lies in a three-dimensional plane. An oblique projection of that ellipse onto the sky remains an ellipse, but a projection does not generally preserve the physical focus's location relative to the apparent ellipse. One must fit inclination, orientation, distance, and usually radial-velocity information to recover the physical orbit.</p><p><b>(d)</b> Two suitable updates are:</p><ul><li>1 <b>Star formation:</b> Multiwavelength observations now reveal cold collapsing cores, protostars, accretion disks, and jets. Star formation in molecular clouds is established; details such as feedback, magnetic regulation, and the efficiency of converting cloud gas into stars remain active research.</li><li>2 <b>Galaxies:</b> Their organization is unquestionably gravitational, but luminous matter alone does not explain rotation and lensing in the standard general-relativistic framework; dark matter is inferred. Spiral structure involves self-gravity, differential rotation, gas, and feedback. Detailed arm formation and evolution remain active, and a galaxy image alone does not test an exact inverse-square law.</li></ul>",
  "review": "<ul><li><b>(a) 3 points:</b> self-gravity/equipotential idea (1); hydrostatic flow toward sphere (1); rotation/oblateness (1).</li><li><b>(b) 3 points:</b> correct normalized law (1); substitution (1); <i>3.00M<sub>☉</sub></i> (1).</li><li><b>(c) 3 points:</b> identifies projection (1); focus not preserved (1); names needed 3D/orientation information (1).</li><li><b>(d) 3 points:</b> two accurate modern updates (1 each); distinguishes established result from remaining uncertainty in at least one explicit way (1).</li></ul><p><b>Acceptable alternatives:</b> Updates may instead discuss galaxy clusters, gravitational lensing, or cosmological use of general relativity if scientifically precise.</p><p><b>Common errors:</b> Using one star's barycentric semimajor axis as the relative <i>a</i>; asserting all small bodies must be spherical; saying dark matter has been directly identified as a particular particle.</p>"
 },
 "FRQ-12": {
  "page": 28,
  "why": "<p><b>(a)</b> For one idealized mass pair,</p><span class=\"fl-display\">F=G\\frac{Mm}{r^2}=(6.6743\\times10^{-11})\\frac{(50.0)(0.100)}{(0.200)^2}\\,\\mathrm{N}\\approx8.343\\times10^{-9}\\,\\mathrm{N}</span><p>Two tangential forces at lever arm <i>L</i> give</p><span class=\"fl-display\">\\tau_g=2FL\\approx2(8.343\\times10^{-9})(0.250)\\,\\mathrm{N\\,m}\\approx4.171\\times10^{-9}\\,\\mathrm{N\\,m}</span><p><b>(b)</b> At equilibrium, <i>kappaθ=tau<sub>g</sub></i>, so</p><span class=\"fl-display\">\\theta=\\frac{4.171\\times10^{-9}}{1.00\\times10^{-7}}\\,\\mathrm{rad}=4.171\\times10^{-2}\\,\\mathrm{rad}</span><p>Converting,</p><span class=\"fl-display\">\\theta=(0.04171)\\frac{180^\\circ}{\\pi}\\approx2.39^\\circ</span><p><b>(c)</b> Measure the balance's free oscillation period <i>P</i> and calculate its rotational inertia <i>I</i>. From</p><span class=\"fl-display\">P=2\\pi\\sqrt{I/\\kappa},\\quad \\kappa=\\frac{4\\pi^2 I}{P^2}</span><p>Controls include air currents/pressure, temperature gradients, vibration and tilt, electrostatic charge, magnetic contamination, source-mass position and density distribution, fiber creep/anelasticity, and external moving masses. Reversing the source-mass position creates a useful differential signal.</p><p><b>(d)</b> Michell designed the torsion-balance approach, and Cavendish carried it out in 1797-1798. Cavendish's paper explicitly sought Earth's mean density by comparing laboratory attraction with terrestrial gravity. In modern notation the same measurement determines a quantity equivalent to <i>G</i>; once <i>G</i>, <i>g</i>, and <i>R<sub>⊕</sub></i> are known, <i>M<sub>⊕</sub>=gR<sub>⊕</sub><sup>2</sup>/G</i>. Thus \"measuring <i>G</i>\" and \"weighing Earth\" are valid modern translations, but neither is the exact historical wording of his target.</p>",
  "review": "<ul><li><b>(a) 3 points:</b> force expression/value (1); two-force torque model (1); torque value (1).</li><li><b>(b) 3 points:</b> equilibrium relation (1); radians (1); degrees (1).</li><li><b>(c) 3 points:</b> period relation and calibration (1); any three valid controls (1); explains differential/reversal or calibration purpose (1).</li><li><b>(d) 3 points:</b> Cavendish's density goal (1); modern link to <i>G</i> (1); link to Earth mass with historical nuance (1).</li></ul><p><b>Acceptable alternatives:</b> If a student notes that real source geometry changes the tangential component, award full conceptual credit; the prompt explicitly requests the ideal model.</p><p><b>Common errors:</b> Omitting the two arms; using <i>τ=F/L</i>; treating degrees and radians interchangeably; claiming Cavendish placed Earth on a balance.</p>"
 },
 "FRQ-13": {
  "page": 29,
  "why": "<p><b>(a)</b> From <i>g=GM<sub>⊕</sub>/R<sub>⊕</sub><sup>2</sup></i>,</p><span class=\"fl-display\">M_\\oplus=\\frac{gR_\\oplus^2}G=\\frac{(9.810)(6.3710\\times10^6)^2}{6.67430\\times10^{-11}}\\,\\mathrm{kg}\\approx5.966\\times10^{24}\\,\\mathrm{kg}</span><p><b>(b)</b> Divide the mass inferred from surface gravity by the full spherical volume. This gives a volume average even when the density changes with depth.</p><span class=\"fl-display\">\\rho=\\frac M{(4/3)\\pi R^3}\\approx5.508\\times10^3\\,\\mathrm{kg/m^3}</span><p>Since <i>1000 kg m<sup>−3</sup>=1 g cm<sup>−3</sup></i>,</p><span class=\"fl-display\">\\rho=5.508\\,\\mathrm{g/cm^3}</span><p><b>(c)</b> Because <i>M∝ gR<sup>2</sup>G<sup>−1</sup></i>, independent relative uncertainties combine as</p><span class=\"fl-display\">\\left(\\frac{u_M}M\\right)^2=\\left(\\frac{u_g}g\\right)^2+\\left(2\\frac{u_R}R\\right)^2+\\left(\\frac{u_G}G\\right)^2</span><p>Thus</p><span class=\"fl-display\">\\frac{u_M}M=\\sqrt{1.0^2+0.40^2+2.2^2}\\times10^{-5}\\approx2.45\\times10^{-5}</span><p>The corresponding absolute uncertainty is about <i>1.46×10<sup>20</sup> kg</i> within this simplified model.</p><p><b>(d)</b> Orbital acceleration and period depend directly on the product <i>GM<sub>⊕</sub>=μ<sub>⊕</sub></i>. Tracking can therefore fit <i>μ<sub>⊕</sub></i> without separately measuring the tiny laboratory force that determines <i>G</i>. Dividing the precise <i>μ<sub>⊕</sub></i> by comparatively uncertain <i>G</i> transfers <i>G</i>'s uncertainty into <i>M<sub>⊕</sub></i>.</p>",
  "review": "<ul><li><b>(a) 3 points:</b> derivation (1); correct substitution/units (1); <i>5.97×10<sup>24</sup> kg</i> (1).</li><li><b>(b) 3 points:</b> sphere volume relation (1); <i>5.51×10<sup>3</sup> kg m<sup>−3</sup></i> (1); <i>5.51 g cm<sup>−3</sup></i> (1).</li><li><b>(c) 3 points:</b> correct propagated powers (1); quadrature (1); <i>2.45×10<sup>−5</sup></i> (1).</li><li><b>(d) 3 points:</b> orbits measure <i>GM</i> (1); laboratory <i>G</i> is separate (1); explains uncertainty transfer (1).</li></ul><p><b>Acceptable alternatives:</b> A worst-case linear uncertainty sum is not the requested independent-error estimate but may earn one setup point if clearly labeled.</p><p><b>Common errors:</b> Cubing <i>R</i> in the mass formula; converting density by the wrong factor; failing to double the radius relative uncertainty.</p>"
 },
 "FRQ-14": {
  "page": 30,
  "why": "<p><b>(a)</b> For two electrons separated by <i>r</i>,</p><span class=\"fl-display\">F_e=\\frac{k_e e^2}{r^2},\\quad  F_g=\\frac{Gm_e^2}{r^2}</span><p>Therefore</p><span class=\"fl-display\">\\frac{F_e}{F_g}=\\frac{k_e e^2}{Gm_e^2}</span><p>The common <i>r<sup>−2</sup></i> factor cancels.</p><p><b>(b)</b> The common separation has canceled. Square both the charge and the mass because each force involves two identical particles.</p><span class=\"fl-display\">\\frac{F_e}{F_g}=\\frac{(8.9876\\times10^9)(1.6022\\times10^{-19})^2}{(6.6743\\times10^{-11})(9.1094\\times10^{-31})^2}\\approx4.2\\times10^{42}</span><p>The electrical repulsion is about <i>4.2×10<sup>42</sup></i> times the gravitational attraction.</p><p><b>(c)</b> Examples: electric charge has positive and negative signs, allowing attraction, repulsion, and screening; ordinary gravity is attractive and no ordinary negative gravitational mass is established. Gravity couples universally to mass-energy, while electromagnetism couples to charge. Their strengths differ enormously at particle scales. General relativity geometrizes gravity, while electromagnetism is a gauge field on spacetime.</p><p><b>(d)</b> An isotropic flux could create apparent attraction if one body shadows another, and the subtended solid angle can yield an inverse-square-like dependence. But an orbiting body moves through the flux and should receive more forward impacts, generating drag and heating; stable ancient orbits contradict the predicted decay. A mechanism must be judged by all its quantitative consequences, including novel side effects, not only by its ability to reproduce one target formula.</p>",
  "review": "<ul><li><b>(a) 3 points:</b> writes both laws (1); divides correctly (1); explains cancellation (1).</li><li><b>(b) 3 points:</b> correct substitution (1); <i>4.2×10<sup>42</sup></i> (1); interprets direction/relative strength (1).</li><li><b>(c) 3 points:</b> two valid differences (1 each); avoids claiming electric and gravitational signs are identical (1).</li><li><b>(d) 3 points:</b> shadow imitation (1); drag/heating conflict (1); general all-consequences testing rule (1).</li></ul><p><b>Acceptable alternatives:</b> Discuss lack of gravitational shielding or universality of free fall as differences.</p><p><b>Common errors:</b> Inverting the ratio; retaining <i>r</i>; saying gravity between electrons is exactly zero.</p>"
 },
 "FRQ-15": {
  "page": 31,
  "why": "<p><b>(a)</b> Equate the force governing the inertial response to the force from the external field. Keep the two mass definitions separate until the ratio appears.</p><span class=\"fl-display\">m_i a=m_g g_0\\implies a=\\frac{m_g}{m_i}g_0</span><p>Different compositions fall alike if <i>m<sub>g</sub>/m<sub>i</sub></i> has the same value for them. The common proportionality can be absorbed into the definition of the gravitational coupling.</p><p><b>(b)</b> Let <i>a<sub>B</sub>=a<sub>A</sub>(1+δ)</i>, with <i>δ=8.0×10<sup>−16</sup></i>. Then</p><span class=\"fl-display\">\\eta=2\\frac{-a_A\\delta}{a_A(2+\\delta)}=-\\frac{2\\delta}{2+\\delta}\\approx-\\delta</span><p>Therefore</p><span class=\"fl-display\">|\\eta|\\approx8.0\\times10^{-16}</span><p>The symbolic relation should be used because decimal floating-point displays may not faithfully preserve differences at this scale.</p><p><b>(c)</b> A heavier body indeed experiences a larger force, <i>F<sub>g</sub>∝ m<sub>g</sub></i>, but it also has greater inertia, <i>m<sub>i</sub></i>. Universal free fall tests whether these two mass dependences cancel with the same ratio for different internal compositions. A differential null result directly constrains composition-dependent coupling.</p><p><b>(d)</b> MICROSCOPE compared free-falling test masses of different composition in orbit and found no violation, testing the weak equivalence principle at approximately the <i>10<sup>−15</sup></i> level. A null result has finite statistical and systematic uncertainty; it constrains <i>η</i> to a confidence interval. It cannot establish mathematical equality to infinite precision or exclude violations below sensitivity.</p>",
  "review": "<ul><li><b>(a) 3 points:</b> derives acceleration (1); identifies ratio (1); states composition-independent condition (1).</li><li><b>(b) 3 points:</b> substitutes <i>1+δ</i> relation (1); leading-order expansion (1); magnitude <i>8.0×10<sup>−16</sup></i> (1).</li><li><b>(c) 3 points:</b> force increases with gravitational mass (1); inertia increases (1); explains differential composition test (1).</li><li><b>(d) 3 points:</b> names MICROSCOPE/orbital comparison (1); <i>10<sup>−15</sup></i> scale (1); explains finite-precision null result (1).</li></ul><p><b>Acceptable alternatives:</b> A signed answer <i>η≈-8.0×10<sup>−16</sup></i> is fully correct; the question asks for magnitude.</p><p><b>Common errors:</b> Reporting <i>8.0×10<sup>16</sup></i>; saying equal acceleration means zero gravity; claiming exact proof.</p>"
 },
 "FRQ-16": {
  "page": 32,
  "why": "<p><b>(a)</b> Under the explicitly assumed constant fractional rate,</p><span class=\"fl-display\">\\left|\\frac{\\Delta G}G\\right|\\approx\\left|\\frac{\\dot G}G\\right|\\Delta t&lt;(1.0\\times10^{-13})(4.5\\times10^9)=4.5\\times10^{-4}</span><p>That is <i>0.045%</i>.</p><p><b>(b)</b> At fixed <i>a</i> and <i>M</i>,</p><span class=\"fl-display\">T=2\\pi\\sqrt{\\frac{a^3}{GM}}\\propto G^{-1/2}</span><p>For a small change, logarithmic differentiation gives</p><span class=\"fl-display\">\\frac{\\Delta T}T\\approx-\\frac12 \\frac{\\Delta G}G</span><p><b>(c)</b> At fixed semimajor axis and mass, the first-order fractional period change has half the magnitude of the fractional change in <span class=\"fl-inline\">G</span>. Apply this factor to the bound from part (a).</p><span class=\"fl-display\">\\left|\\frac{\\Delta T}T\\right|&lt;2.25\\times10^{-4}</span><p>The sign would oppose the sign of <i>Δ G</i> in this fixed-<i>a</i> model.</p><p><b>(d)</b> If <i>G</i> changes over billions of years, orbital energy and angular-momentum constraints can cause <i>a</i> to evolve; the fractional rate need not be constant; the Sun loses mass; planets perturb each other; tides exchange angular momentum; and the observational bound applies within a model and epoch. Tests include lunar laser ranging, planetary radar/spacecraft ephemerides, binary pulsar timing, stellar evolution, primordial nucleosynthesis, and gravitational-wave observations.</p>",
  "review": "<ul><li><b>(a) 3 points:</b> rate-times-time model (1); <i>4.5×10<sup>−4</sup></i> (1); percent interpretation (1).</li><li><b>(b) 3 points:</b> period dependence (1); logarithmic/small-change method (1); factor <i>-1/2</i> (1).</li><li><b>(c) 3 points:</b> applies bound (1); <i>2.25×10<sup>−4</sup></i> (1); correct sign or magnitude interpretation (1).</li><li><b>(d) 3 points:</b> explains fixed-<i>a</i>/constant-rate limitation (1); two additional evolving effects or datasets (1 each).</li></ul><p><b>Acceptable alternatives:</b> An exponential constant-rate model gives <i>e<sup>4</sup>.5×10<sup>−4</sup>-1</i>, indistinguishable at the quoted precision.</p><p><b>Common errors:</b> Treating the bound as a detected rate; using <i>T∝ G<sup>+1/2</sup></i>; claiming the calculation proves <i>G</i> never varies.</p>"
 },
 "FRQ-17": {
  "page": 33,
  "why": "<p><b>(a)</b> An instantaneous Newtonian field would change everywhere at once when a source moves. If controllable, that change could transmit information faster than light, conflicting with special relativity's causal structure.</p><p><b>(b)</b> A naive force aimed at the source's old, light-delayed position creates aberration and large torque/energy problems, typically destabilizing orbits. A consistent relativistic theory contains velocity-dependent field components, constraints, and radiation; causality cannot be repaired by changing only <i>r</i> to a retarded distance in the static formula.</p><p><b>(c)</b> General relativity treats the gravitational field as spacetime geometry. Stress-energy-mass, momentum, pressure, and other energy-sources curvature through Einstein's field equations. Freely falling test bodies and light follow timelike or null geodesics in that curved spacetime. Dynamical changes can propagate as gravitational waves at the causal speed <i>c</i>.</p><p><b>(d)</b> Newtonian examples: classroom projectiles; ordinary laboratory <i>G</i> experiments; most low-precision satellite and planetary orbit estimates; weak-field stellar binaries at modest precision. Relativistic examples: light bending; precision clock/navigation calculations; Mercury's residual perihelion; compact objects; gravitational waves; black-hole or neutron-star mergers.</p>",
  "review": "<ul><li><b>(a) 3 points:</b> instantaneous change (1); controllable signal (1); conflict with <i>c</i> causality (1).</li><li><b>(b) 3 points:</b> identifies aberration/old-position problem (1); says naive retardation is incomplete (1); names velocity-dependent/radiative structure or consistency requirement (1).</li><li><b>(c) 3 points:</b> stress-energy and curvature (1); geodesics (1); causal dynamical propagation (1).</li><li><b>(d) 3 points:</b> two valid Newtonian regimes (1); two relativistic regimes (1); articulates weak/slow versus strong/precise/propagating distinction (1).</li></ul><p><b>Acceptable alternatives:</b> A field-theory description is acceptable if it accurately conveys general relativity rather than a delayed scalar force.</p><p><b>Common errors:</b> Saying gravity points to the retarded Sun in general relativity; calling Newtonian predictions universally useless; treating curved spacetime as a material sheet.</p>"
 },
 "FRQ-18": {
  "page": 34,
  "why": "<p><b>(a)</b> A grazing ray has impact parameter equal to the solar radius in this approximation. Use the full weak-field deflection and convert the dimensionless angle from radians.</p><span class=\"fl-display\">\\alpha=\\frac{4(1.3271\\times10^{20})}{(6.957\\times10^8)(2.9979\\times10^8)^2}\\,\\mathrm{rad}\\approx8.49\\times10^{-6}\\,\\mathrm{rad}</span><p>Thus</p><span class=\"fl-display\">\\alpha\\approx(8.49\\times10^{-6})(206265)''\\approx1.75\\quad \\text{arcseconds}</span><p><b>(b)</b> Photons have zero rest mass; gravity does not need to give them a permanent Newtonian mass. Light carries energy and momentum and follows null geodesics in curved spacetime. The observed path change is a geometric propagation effect.</p><p><b>(c)</b> The approximately <i>43</i> arcseconds per century is the residual advance of Mercury's perihelion explained by general relativity after modeling the much larger coordinate/reference effects and Newtonian perturbations from other planets, along with smaller influences such as solar shape where relevant. It is not Mercury's total apparent precession.</p><p><b>(d)</b> General relativity changes the dynamical geometry and produces new dependencies on spacetime curvature, motion, and field strength. A single rescaling of <i>G</i> would affect all Newtonian accelerations and periods together; it would not simultaneously reproduce the correct light deflection and orbit-dependent perihelion correction while preserving other successful Newtonian predictions.</p>",
  "review": "<ul><li><b>(a) 3 points:</b> formula/substitution (1); <i>8.49×10<sup>−6</sup> rad</i> (1); <i>1.75</i> arcseconds (1).</li><li><b>(b) 3 points:</b> zero photon rest mass (1); energy-momentum/geodesic concept (1); curved spacetime cause (1).</li><li><b>(c) 3 points:</b> residual perihelion advance (1); correct magnitude/time (1); states other Newtonian/reference contributions must be modeled (1).</li><li><b>(d) 3 points:</b> more than rescaled <i>G</i> (1); distinguishes new geometric/dynamical structure (1); connects both observations (1).</li></ul><p><b>Acceptable alternatives:</b> Mention that the full GR deflection includes spatial as well as time curvature.</p><p><b>Common errors:</b> Reporting <i>43</i> degrees; calling <i>1.75</i> arcseconds a deflection per century; asserting light must have rest mass to feel gravity.</p>"
 },
 "FRQ-19": {
  "page": 35,
  "why": "<p><b>(a)</b> The potential rise per unit mass is approximately <span class=\"fl-inline\">gh</span> over this height. Divide by the squared speed of light to get the fractional change in clock rate.</p><span class=\"fl-display\">\\frac{\\Delta f}f\\approx\\frac{gh}{c^2}=\\frac{(9.81)(2.00\\times10^4)}{(2.9979\\times10^8)^2}\\approx2.18\\times10^{-12}</span><p>The higher clock runs faster in this gravitational contribution.</p><p><b>(b)</b> Over <i>86400 s</i>,</p><span class=\"fl-display\">\\Delta t\\approx(2.18\\times10^{-12})(86400)\\,\\mathrm{s}\\approx1.89\\times10^{-7}\\,\\mathrm{s}=189\\,\\mathrm{ns}</span><p>This deliberately omits special-relativistic motion and the change of <i>g</i> with altitude.</p><p><b>(c)</b> Convert the source distance to meters. To estimate a fractional propagation-speed difference, compare the arrival delay with the time light takes to cover that distance.</p><span class=\"fl-display\">D=(40.0\\times10^6)(3.0857\\times10^{16})\\,\\mathrm{m}\\approx1.2343\\times10^{24}\\,\\mathrm{m}</span><p>The light-travel time is</p><span class=\"fl-display\">\\frac Dc\\approx4.117\\times10^{15}\\,\\mathrm{s}</span><p>Therefore the naive fractional scale is</p><span class=\"fl-display\">\\frac{1.70}{4.117\\times10^{15}}\\approx4.13\\times10^{-16}</span><p><b>(d)</b> The gravitational waves and gamma rays need not be emitted simultaneously; astrophysical source physics creates an intrinsic delay, and distance and association have uncertainties. A rigorous analysis therefore quotes a bounded interval rather than equating <i>1.70 s</i> wholly to propagation. The robust conclusion is that gravitational-wave speed is consistent with <i>c</i>, with the fractional difference constrained to within a few parts in <i>10<sup>15</sup></i> in the tested regime.</p>",
  "review": "<ul><li><b>(a) 3 points:</b> correct weak-field formula (1); substitution (1); <i>2.18×10<sup>−12</sup></i> and sign interpretation (1).</li><li><b>(b) 3 points:</b> multiplies by day (1); <i>1.89×10<sup>−7</sup> s</i> (1); <i>189 ns</i> (1).</li><li><b>(c) 3 points:</b> distance conversion (1); travel time (1); <i>4.1×10<sup>−16</sup></i> scale (1).</li><li><b>(d) 3 points:</b> intrinsic emission delay (1); recognizes scale versus rigorous interval (1); correct few-parts-in-<i>10<sup>15</sup></i> conclusion (1).</li></ul><p><b>Acceptable alternatives:</b> Values within rounding, such as <i>188.6 ns</i> and <i>4.1×10<sup>−16</sup></i>, earn full credit.</p><p><b>Common errors:</b> Treating <i>40 Mpc</i> as <i>40</i> parsecs; forgetting seconds-to-nanoseconds; claiming the observation proves exactly equal speeds or a universal <i>1.7</i>-second emission lag.</p>"
 },
 "FRQ-20": {
  "page": 36,
  "why": "<p><b>(a)</b> The proposed theory fails at least three tests:</p><ul><li>1 Composition-dependent free fall at <i>10<sup>−10</sup></i> is far above the roughly <i>10<sup>−15</sup></i> level constrained by MICROSCOPE.</li><li>2 Instantaneous changes conflict with relativistic causality and with gravitational-wave propagation consistent with <i>c</i> from GW170817.</li><li>3 Rapid orbital drag contradicts long-lived planetary orbits and the successful conservative celestial mechanics that predicts perturbations such as Neptune's influence.</li></ul><p>It could also conflict with torsion-balance, lunar-ranging, or binary-system evidence depending on detailed predictions.</p><p><b>(b)</b> Circular Kepler scaling probes only a restricted static radial behavior. A viable theory must also reproduce eccentric orbits, area conservation or its controlled violations, many-body perturbations, terrestrial free fall, tides, laboratory attraction, equivalence tests, light propagation, clocks, radiation, and energy-momentum accounting. Agreement with one consequence is necessary but not sufficient.</p><p><b>(c)</b> A useful hierarchy is:</p><ul><li><b>Kepler laws:</b> compact empirical description of approximately two-body orbital geometry and scaling; useful for organizing data and quick ratios.</li><li><b>Newtonian gravity plus dynamics:</b> predicts forces, trajectories, perturbations, tides, and masses in weak fields with slow motions; derives Kepler behavior as a limit.</li><li><b>General relativity:</b> required for causal gravitational dynamics, light and clock effects, high precision, strong fields, compact bodies, cosmology, and gravitational waves; reduces to Newtonian gravity in the appropriate limit.</li></ul><p><b>(d)</b> One major open problem is constructing and empirically testing a quantum theory of gravity. Progress could include a mathematically consistent framework that recovers general relativity and quantum field theory in their tested limits, yields distinctive calculable predictions, and gains observational or experimental support. Other acceptable open problems include the nature of dark matter versus modified-gravity alternatives or precision understanding of <i>G</i> measurement scatter, provided the answer separates an open question from an established result.</p>",
  "review": "<ul><li><b>(a) 3 points:</b> one point for each of three observations correctly matched to a failed prediction.</li><li><b>(b) 3 points:</b> identifies restricted nature of circular inverse-square match (1); names at least two additional independent domains (1); articulates necessary-not-sufficient logic (1).</li><li><b>(c) 3 points:</b> correct role for Kepler (1); correct Newtonian domain (1); correct relativistic domain and limiting relation (1).</li><li><b>(d) 3 points:</b> names a genuine open gravity problem (1); gives a concrete criterion for progress (1); avoids claiming present completion and mentions empirical discrimination or recovered limits (1).</li></ul><p><b>Acceptable alternatives:</b> A hierarchy organized by required precision rather than theory names earns full credit if the regimes and nesting are correct.</p><p><b>Common errors:</b> Treating Kepler's laws as a mechanism; saying Newton and Einstein make unrelated predictions in all regimes; presenting a speculative quantum-gravity candidate as experimentally settled.</p>"
 }
});
