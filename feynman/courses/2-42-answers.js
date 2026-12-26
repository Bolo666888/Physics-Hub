Feynman.add('2-42', 'answers', {
 "MCQ-01": {
  "answer": "A",
  "page": 3,
  "why": "<p>A surveyor on a surface can measure lengths along it and angles between geodesics. Those measurements determine relations such as the angle sum of a small geodesic triangle. Their departure from Euclidean predictions is independent of how the surface is drawn or embedded.</p>",
  "other": {
   "B": "<p>Viewing a surface from a higher dimension concerns its embedding. A distance or angle test performed entirely on the surface already probes its intrinsic geometry.</p>",
   "C": "<p>A circle drawn on flat paper is a curved coordinate line in polar coordinates. Its shape gives no evidence that the paper itself has intrinsic curvature.</p>",
   "D": "<p>Changing the grid can bend its coordinate lines without changing any measured triangle angles or distances.</p>"
  }
 },
 "MCQ-02": {
  "answer": "A",
  "page": 3,
  "why": "<p>A cylinder of radius <span class=\"fl-inline\">R</span> has line element <span class=\"fl-inline\">ds^2=R^2d\\theta^2+dz^2</span>. In a patch set <span class=\"fl-inline\">x=R\\theta</span> to obtain <span class=\"fl-inline\">ds^2=dx^2+dz^2</span>. Flattening the patch without stretching preserves all intrinsic distances and angles.</p>",
  "other": {
   "B": "<p>The circular cross section is visibly curved from outside. This extrinsic bend leaves the metric of a small unrolled patch Euclidean.</p>",
   "C": "<p>A finite radius changes how much distance corresponds to an angular step. The coordinate <span class=\"fl-inline\">x=R\\theta</span> absorbs that factor for any positive radius.</p>",
   "D": "<p>A loop around the cylinder cannot contract to a point on its lateral surface. That global property coexists with local flatness.</p>"
  }
 },
 "MCQ-03": {
  "answer": "B",
  "page": 4,
  "why": "<p>With central angle <span class=\"fl-inline\">\\theta=r/R</span>, a geodesic circle on a sphere of radius <span class=\"fl-inline\">R</span> lies on a parallel of ordinary radius <span class=\"fl-inline\">R\\sin\\theta</span>. Its circumference is <span class=\"fl-inline\">2\\pi R\\sin(r/R)</span>. For positive small <span class=\"fl-inline\">\\theta</span> the sine is smaller than the angle.</p>",
  "other": {
   "A": "<p>An excess in circumference at fixed small geodesic radius would signal negative curvature. Positive spherical curvature produces a deficit.</p>",
   "C": "<p>The leading term agrees with the Euclidean result, but the next term is <span class=\"fl-inline\">-\\pi r^3/(3R^2)</span>. The equality fails for finite positive <span class=\"fl-inline\">r</span>.</p>",
   "D": "<p>Rotating the sphere can carry the center to a pole without changing the geodesic radius or circumference. No point on a round sphere is distinguished.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 4,
  "why": "<p>For a simple convex triangle of great-circle arcs on a sphere, the excess of its angle sum over <span class=\"fl-inline\">\\pi</span> equals its area divided by <span class=\"fl-inline\">R^2</span>. A nondegenerate triangle has positive area. One octant, for instance, has three right angles.</p>",
  "other": {
   "A": "<p>An angular deficit corresponds to a region of negative curvature. A sphere has positive curvature everywhere.</p>",
   "C": "<p>The flat-space value is approached as the area shrinks to zero. A nondegenerate spherical triangle still has a positive excess.</p>",
   "D": "<p>The two tangent directions at each vertex lie in a common tangent plane. Their angle is a well-defined local measurement.</p>"
  }
 },
 "MCQ-05": {
  "answer": "C",
  "page": 5,
  "why": "<p>Carry a vector parallel to itself around a small closed loop. The leading change comes from the failure of two covariant derivatives to commute. It depends on the vector and on the curvature tensor acting through the loop's oriented area.</p>",
  "other": {
   "A": "<p>Parallel transport around the same oriented curve is unchanged by a smooth reparameterization. Traversal speed alone cannot determine the result.</p>",
   "B": "<p>Tidal curvature can exist in a vacuum. A single transported vector also samples only particular components of the curvature.</p>",
   "D": "<p>Equal perimeters can enclose different oriented areas. Reversing a loop keeps its perimeter but reverses the leading change.</p>"
  }
 },
 "MCQ-06": {
  "answer": "D",
  "page": 5,
  "why": "<p>The metric fixes lengths and angles and gives a rule for parallel transport. Comparing transports around small loops in different planes can reveal curvature within the three-dimensional geometry itself. An extra spatial direction is optional for visualization.</p>",
  "other": {
   "A": "<p>A metric on the three-dimensional region gives distances and a transport law internally. Neither requires an external normal direction.</p>",
   "B": "<p>A spatial geometry can be specified on a slice of a spacetime. The existence of a time coordinate does not prevent intrinsic spatial curvature.</p>",
   "C": "<p>An observer confined to the region can measure geodesic distances and angles in different planes. Such measurements use no drawing of the space.</p>"
  }
 },
 "MCQ-07": {
  "answer": "C",
  "page": 6,
  "why": "<p>A freely falling particle has zero proper acceleration. Yet two nearby free particles can change their separation because their geodesics sample differing gravitational conditions. The geodesic-deviation equation relates the relative acceleration to curvature and their separation.</p>",
  "other": {
   "A": "<p>The coordinate acceleration of a single path can change under a coordinate transformation. Comparing neighboring free paths probes the tidal effect.</p>",
   "B": "<p>Changing coordinate labels cannot by itself alter the locally measured separation history of the particles.</p>",
   "D": "<p>A supported particle feels an applied force and need not follow a geodesic. The comparison here uses two particles in free fall.</p>"
  }
 },
 "MCQ-08": {
  "answer": "C",
  "page": 6,
  "why": "<p>The Ricci tensor is a contraction of the Riemann tensor. In four spacetime dimensions this contraction loses information. With zero Ricci tensor the remaining curvature is the Weyl tensor, which can distort a small falling cloud even when its first-order tidal volume acceleration vanishes.</p>",
  "other": {
   "A": "<p>Contraction discards the trace-free part of the curvature. Vanishing Ricci components do not reconstruct all the components that were contracted away.</p>",
   "B": "<p>Pressure is a property of the source in a matter model. It is not the remaining part of the curvature tensor after a trace is removed.</p>",
   "D": "<p>Flat spacetime itself has vanishing Ricci tensor and finite zero curvature. The equation imposes no divergence of curvature.</p>"
  }
 },
 "MCQ-09": {
  "answer": "D",
  "page": 7,
  "why": "<p>A clock accumulates the interval along its own timelike path. With the convention <span class=\"fl-inline\">ds^2&gt;0</span> for a timelike displacement, the elapsed time is <span class=\"fl-inline\">\\int ds/c</span>. Observers may describe the path using different coordinates but agree on this clock reading.</p>",
  "other": {
   "A": "<p>Clocks on different paths between the same events can accumulate different intervals. No universal time coordinate reproduces all of their readings.</p>",
   "B": "<p>A massive clock follows a timelike path. A spacelike separation has no rest frame in which the two events occur at the same place.</p>",
   "C": "<p>A light ray has a null tangent and no rest frame. The clock definition requires a timelike path.</p>"
  }
 },
 "MCQ-10": {
  "answer": "A",
  "page": 7,
  "why": "<p>In Cartesian inertial coordinates with signature <span class=\"fl-inline\">(+---)</span> the time term is positive and each spatial square enters negatively. Here <span class=\"fl-inline\">d\\mathbf x^2=dx^2+dy^2+dz^2</span>. A light ray with <span class=\"fl-inline\">|d\\mathbf x|=c\\,dt</span> provides a check because the terms then cancel.</p>",
  "other": {
   "B": "<p>With positive squares throughout, a nontrivial light displacement could never have zero interval.</p>",
   "C": "<p>This expression uses the opposite overall metric signature. It gives a negative interval squared for a clock at rest under the stated definition of <span class=\"fl-inline\">ds^2</span>.</p>",
   "D": "<p>A stationary clock with <span class=\"fl-inline\">dt\\ne0</span> has <span class=\"fl-inline\">ds^2=c^2dt^2</span>. Only null displacements have the stated zero interval.</p>"
  }
 },
 "MCQ-11": {
  "answer": "B",
  "page": 8,
  "why": "<p>In a local inertial frame a ray in vacuum has speed <span class=\"fl-inline\">c</span>. Its spatial interval squared is <span class=\"fl-inline\">c^2dt^2</span>, exactly canceling the time term. The invariant interval is zero along the ray, a statement that carries over to curved spacetime locally.</p>",
  "other": {
   "A": "<p>A timelike displacement can describe a massive observer moving below light speed. A vacuum light ray lies on the boundary of that region.</p>",
   "C": "<p>A spacelike separation would have spatial distance greater than <span class=\"fl-inline\">c\\,dt</span> in a local inertial frame. Light gives equality.</p>",
   "D": "<p>The ray follows a well-defined null path. Zero interval between neighboring events along it does not make them the same event.</p>"
  }
 },
 "MCQ-12": {
  "answer": "C",
  "page": 8,
  "why": "<p>Even the flat Euclidean plane has metric <span class=\"fl-inline\">ds^2=dr^2+r^2d\\theta^2</span> in polar coordinates. A fixed angular increment spans more distance at larger radius. Its metric coefficient varies without any intrinsic curvature.</p>",
  "other": {
   "A": "<p>A varying metric coefficient may describe only a changing coordinate scale. Geodesic or curvature measurements are needed to determine intrinsic curvature.</p>",
   "B": "<p>Pressure is unnecessary for this coordinate question. Even empty Minkowski spacetime can be described with a radial coordinate and angular scale factors.</p>",
   "D": "<p>Components depend on the coordinate basis. The scalar interval computed from them and the matching coordinate increments is invariant.</p>"
  }
 },
 "MCQ-13": {
  "answer": "B",
  "page": 9,
  "why": "<p>Choose freely falling coordinates near one event. There the metric has its special-relativistic form and its first derivatives vanish. Nongravitational experiments confined sufficiently close to that event agree with local inertial physics, up to effects from finite extent and duration.</p>",
  "other": {
   "A": "<p>A local choice of coordinates can remove the connection at a point. A finite region can still exhibit tidal acceleration between separated free bodies.</p>",
   "C": "<p>Keeping a laboratory at fixed height above Earth requires a support force. An accelerometer attached to that laboratory can register it.</p>",
   "D": "<p>The equivalence argument concerns sufficiently local experiments. Curvature can produce a measurable relative acceleration over a finite separation.</p>"
  }
 },
 "MCQ-14": {
  "answer": "B",
  "page": 9,
  "why": "<p>An ideal accelerometer measures the support or thrust needed to make its proof mass depart from a geodesic. During free fall the casing and proof mass follow the same local motion. Their relative deflection and the proper acceleration are zero.</p>",
  "other": {
   "A": "<p>Downward acceleration relative to a ground-based coordinate system is compatible with a zero accelerometer reading in the falling laboratory.</p>",
   "C": "<p>Free fall requires no supporting force on the proof mass. A large coordinate acceleration need not produce any change in the spring holding it.</p>",
   "D": "<p>A local accelerometer compares the motion of the case with a free proof mass. It cannot determine a velocity relative to an arbitrarily chosen coordinate grid.</p>"
  }
 },
 "MCQ-15": {
  "answer": "D",
  "page": 10,
  "why": "<p>For a clock at rest in a weak static field, <span class=\"fl-inline\">d\\tau/dt\\simeq1+\\Phi/c^2</span> in the usual weak-field coordinates. A less negative potential gives more proper time per common coordinate interval. Only the potential difference enters the rate comparison.</p>",
  "other": {
   "A": "<p>The lower clock has smaller <span class=\"fl-inline\">\\Phi</span> and hence a smaller value of <span class=\"fl-inline\">1+\\Phi/c^2</span>. It accumulates less proper time in the specified comparison.</p>",
   "B": "<p>Making the clocks identical removes differences from their construction. Their stationary worldlines still have different metric time factors.</p>",
   "C": "<p>For ideal test clocks the rate formula contains no case mass. The potential and state of motion govern this comparison.</p>"
  }
 },
 "MCQ-16": {
  "answer": "C",
  "page": 10,
  "why": "<p>Compare successive wave crests. The upper clock runs faster in a common static time coordinate, so a fixed separation of crests in that coordinate corresponds to a longer local proper period upstairs. The received frequency is lower than the locally measured emission frequency.</p>",
  "other": {
   "A": "<p>A blueshift would mean more cycles per unit local time. With the upper clock accumulating more proper time between crests, the count per second falls.</p>",
   "B": "<p>Time independence conserves the coordinate frequency in a static field. The two stationary observers use different proper-time increments.</p>",
   "D": "<p>A finite weak potential difference produces a small fractional shift. The receiver continues to count successive crests at a positive rate.</p>"
  }
 },
 "MCQ-17": {
  "answer": "D",
  "page": 11,
  "why": "<p>Local inertial coordinates can put the metric into Minkowski form at a chosen event and make its first derivatives vanish there. The Levi-Civita connection is built from those first derivatives, so its coefficients vanish at that event too.</p>",
  "other": {
   "A": "<p>A tensor that is nonzero at an event cannot have all its components made zero by an invertible coordinate change there.</p>",
   "B": "<p>A coordinate choice at one event cannot remove relative accelerations across a finite region. Those sample the curvature over a separation.</p>",
   "C": "<p>The energy and momentum components depend on the observer. A genuine nonzero stress-energy tensor persists in every basis.</p>"
  }
 },
 "MCQ-18": {
  "answer": "D",
  "page": 11,
  "why": "<p>The connection coefficients acquire terms containing second derivatives of the coordinate change. That extra term is necessary to turn derivatives of vector components into covariant derivatives. A tensor that vanished in one frame at a point would vanish there in every frame.</p>",
  "other": {
   "A": "<p>The number of indices says what the array looks like. Tensor status is decided by the transformation law.</p>",
   "B": "<p>In a flat plane the Cartesian connection vanishes, yet polar coordinates give <span class=\"fl-inline\">\\Gamma^r_{\\theta\\theta}=-r</span>. Curvature is zero in both descriptions.</p>",
   "C": "<p>Symmetry of the two lower indices follows from zero torsion in a coordinate basis. It leaves the extra coordinate-derivative term intact.</p>"
  }
 },
 "MCQ-19": {
  "answer": "B",
  "page": 12,
  "why": "<p>A massive test body has a timelike tangent. When no nongravitational force acts, the four-velocity is parallel transported along its own worldline. Its covariant derivative along the path vanishes, which is the geodesic equation.</p>",
  "other": {
   "A": "<p>A massive body carries a clock with positive elapsed time. A null tangent is the limiting case for a vacuum light ray.</p>",
   "C": "<p>A straight coordinate trace can be an artifact of the chosen labels. The connection is needed to test parallel transport along the path.</p>",
   "D": "<p>Initial position and velocity are needed even in flat spacetime. Within the test-particle approximation the mass cancels from the equation of motion.</p>"
  }
 },
 "MCQ-20": {
  "answer": "C",
  "page": 12,
  "why": "<p>The first variation of proper time vanishes on a geodesic between fixed endpoints. This is a local condition. A long geodesic can pass conjugate points or compete with a different path joining the same events. A global maximum needs additional information.</p>",
  "other": {
   "A": "<p>A geodesic can be stationary for nearby endpoint-preserving variations while another route between the same events gives more elapsed time.</p>",
   "B": "<p>The first variation of proper time does vanish for a timelike geodesic. That stationarity is precisely the starting point for a local extremum test.</p>",
   "D": "<p>An ideal clock follows a timelike path and measures its proper time. Along a vacuum light ray the proper interval is zero.</p>"
  }
 },
 "MCQ-21": {
  "answer": "B",
  "page": 13,
  "why": "<p>In vacuum and in the short-wavelength limit, the wave vector is null. As a gradient of the phase it has symmetric covariant derivatives. Its derivative along the ray is then proportional to the gradient of its vanishing squared norm. The ray is a null geodesic.</p>",
  "other": {
   "A": "<p>A timelike path has positive proper duration and can represent a massive observer. Light in vacuum has a null tangent.</p>",
   "C": "<p>In a local inertial frame a spacelike increment would require a speed above <span class=\"fl-inline\">c</span>. A light ray travels at <span class=\"fl-inline\">c</span>.</p>",
   "D": "<p>The null condition and the rule for parallel transport both involve the metric. A ray can be deflected by a curved geometry.</p>"
  }
 },
 "MCQ-22": {
  "answer": "D",
  "page": 13,
  "why": "<p>For a weak static field and <span class=\"fl-inline\">x^0=ct</span>, write <span class=\"fl-inline\">g_{00}\\simeq1+2\\Phi/c^2</span>. The dominant spatial connection term is <span class=\"fl-inline\">\\Gamma^i_{00}\\simeq\\partial_i\\Phi/c^2</span>. Multiplying by <span class=\"fl-inline\">-c^2</span> in the slow-motion geodesic equation gives the Newtonian acceleration.</p>",
  "other": {
   "A": "<p>For <span class=\"fl-inline\">\\Phi=-GM/r</span>, the gradient points outward. The gravitational acceleration of a slowly moving test body points inward.</p>",
   "B": "<p>Even a body released at rest can start acquiring velocity. Free fall constrains its acceleration through the metric and initial data.</p>",
   "C": "<p>The factor two in <span class=\"fl-inline\">g_{00}</span> cancels the half in the connection formula. No extra factor remains in the Newtonian acceleration.</p>"
  }
 },
 "MCQ-23": {
  "answer": "D",
  "page": 14,
  "why": "<p>The source <span class=\"fl-inline\">T_{\\mu\\nu}</span> contains energy density, momentum density, stresses and energy flux. Rest mass is one contribution. The field equation relates this source to a geometric tensor while leaving room for curvature in vacuum as well.</p>",
  "other": {
   "A": "<p>A beam of light can carry energy and momentum even though its quanta have zero rest mass. Mass density alone omits this source.</p>",
   "B": "<p>Connection coefficients describe the coordinate expression for transport. They can vanish in a local inertial frame even where matter is present.</p>",
   "C": "<p>A scalar pressure gives only the isotropic part of the spatial stress in the matter rest frame. Energy flow and momentum remain to be specified.</p>"
  }
 },
 "MCQ-24": {
  "answer": "C",
  "page": 14,
  "why": "<p>The differential Bianchi identity for the Riemann tensor implies, after contraction, <span class=\"fl-inline\">\\nabla_\\mu G^{\\mu\\nu}=0</span>. With constant gravitational coupling, Einstein's equation then requires the same vanishing covariant divergence of the stress-energy tensor.</p>",
  "other": {
   "A": "<p>Symmetry of the metric is an algebraic condition. A statement about derivatives of curvature needs an additional differential identity.</p>",
   "B": "<p>The divergence identity holds locally independent of a pressure condition imposed on a material surface.</p>",
   "D": "<p>Proper time defines the reading of a clock along a path. That path definition alone gives no differential constraint on a contraction of the curvature.</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 15,
  "why": "<p>At low speeds and weak fields with negligible pressure relative to rest-energy density, the time component of the field equation reduces to Poisson's equation. The factor <span class=\"fl-inline\">4\\pi G</span> makes the flux of <span class=\"fl-inline\">-\\nabla\\Phi</span> through a sphere equal to <span class=\"fl-inline\">-4\\pi G</span> times its enclosed mass.</p>",
  "other": {
   "A": "<p>For the convention <span class=\"fl-inline\">\\mathbf g=-\\nabla\\Phi</span>, a positive mass has inward gravitational flux. A negative potential Laplacian would produce outward flux.</p>",
   "B": "<p>The relativistic coupling contains an eight, but the trace adjustment in the slow-matter limit supplies a factor of one half.</p>",
   "C": "<p>The homogeneous equation applies in a source-free region in this limit. A region containing mass requires a nonzero source term.</p>"
  }
 },
 "MCQ-26": {
  "answer": "A",
  "page": 15,
  "why": "<p>They can mark all points a fixed short geodesic distance from a center and measure the perimeter. Comparing the ratio of perimeter to radius at several scales with <span class=\"fl-inline\">2\\pi</span> detects local curvature. All lengths are measured on the surface.</p>",
  "other": {
   "B": "<p>A surface normal describes how a surface sits in its surroundings. A survey using intrinsic distances and angles does not require that normal.</p>",
   "C": "<p>An external chord leaves the surface. Inhabitants can instead measure distance along the shortest surface paths from the center.</p>",
   "D": "<p>At a point one can choose locally orthonormal axes. A nonzero curvature tensor prevents extending a Euclidean metric throughout an open region.</p>"
  }
 },
 "MCQ-27": {
  "answer": "D",
  "page": 16,
  "why": "<p>Its outward normal changes direction as one goes around the cylinder. The principal curvatures have magnitudes <span class=\"fl-inline\">1/R</span> and zero. Their product, the intrinsic Gaussian curvature, vanishes even though the surface bends in one direction.</p>",
  "other": {
   "A": "<p>Zero Gaussian curvature requires a vanishing product of principal curvatures. One principal curvature can remain nonzero as on this cylinder.</p>",
   "B": "<p>Rolling can rotate tangent planes while preserving all lengths along the sheet. Stretching is unnecessary for that extrinsic bend.</p>",
   "C": "<p>A circle is a closed curve whose tangent changes direction all the way around. Closure imposes no zero-bending condition.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 16,
  "why": "<p>Write <span class=\"fl-inline\">x=r/R</span>. The ratio is <span class=\"fl-inline\">\\sin x/x=1-x^2/6+\\cdots</span>. Its limit is one, approached from below. Curvature appears in the first correction to the local Euclidean result.</p>",
  "other": {
   "A": "<p>Circumference and radius both shrink. Their leading terms are proportional, so their ratio has a finite nonzero limit.</p>",
   "C": "<p>Circumference divided by diameter approaches <span class=\"fl-inline\">\\pi</span>. The given denominator already includes the factor <span class=\"fl-inline\">\\pi</span> multiplying the diameter.</p>",
   "D": "<p>Although the radius tends to zero, the circumference vanishes at the same rate. The small-angle sine cancels the denominator.</p>"
  }
 },
 "MCQ-29": {
  "answer": "A",
  "page": 17,
  "why": "<p>In radians the excess is <span class=\"fl-inline\">A/R^2</span>. With fixed <span class=\"fl-inline\">R</span>, shrinking a similar triangle to half its linear dimensions gives approximately a quarter of the excess. The angle sum therefore tends to <span class=\"fl-inline\">\\pi</span>.</p>",
  "other": {
   "B": "<p>Curvature stays fixed, but the excess samples it over the enclosed area. Less area gives a smaller integral.</p>",
   "C": "<p>The formula multiplies curvature by area. There is no division by a small area in the expression for the excess.</p>",
   "D": "<p>The angle sum approaches <span class=\"fl-inline\">\\pi</span>. Subtracting that flat value defines the excess.</p>"
  }
 },
 "MCQ-30": {
  "answer": "B",
  "page": 17,
  "why": "<p>Reversing the path reverses the oriented area. Equivalently, the new transport map is the inverse of the old one. To first order in area the inverse of <span class=\"fl-inline\">I+A</span> is <span class=\"fl-inline\">I-A</span>, so the change reverses sign.</p>",
  "other": {
   "A": "<p>Reversal changes the orientation once. A factor of two would describe the difference between the two leading changes.</p>",
   "C": "<p>Reversing a loop takes the inverse transport map. For a small nonzero rotation the inverse angle has the opposite sign.</p>",
   "D": "<p>Traversal in reverse alone can give a nonzero rotation. Traversing forward and then retracing the route cancels the two rotations.</p>"
  }
 },
 "MCQ-31": {
  "answer": "A",
  "page": 18,
  "why": "<p>Compare neighboring geodesics starting with parallel tangents, or carry a vector around a small loop. Relative bending and the return direction test curvature. Using several starting directions matters because different planes can have different sectional curvatures.</p>",
  "other": {
   "B": "<p>A single coordinate distance can be changed by relabeling the points. A geometric comparison needs a measured length, direction or angle relative to another.</p>",
   "C": "<p>Spherical coordinates on flat three-dimensional space already contain trigonometric functions. Their presence does not diagnose curvature.</p>",
   "D": "<p>Distances and directions of neighboring geodesics can be compared using the three-dimensional metric alone. No external radius need be defined.</p>"
  }
 },
 "MCQ-32": {
  "answer": "A",
  "page": 19,
  "why": "<p>Near a spherical body, the nearer mass falls inward slightly faster than one farther away. Side-by-side trajectories also converge toward the center. A freely falling origin removes the common acceleration but leaves these tidal differences.</p>",
  "other": {
   "B": "<p>A support force would produce proper acceleration. The two test bodies here are freely falling.</p>",
   "C": "<p>Coordinate acceleration can change with the choice of frame. The remaining observation uses the measured separation of distinct paths.</p>",
   "D": "<p>Tidal acceleration involves the difference of free trajectories. It can occur for ideal bodies with fixed rest masses.</p>"
  }
 },
 "MCQ-33": {
  "answer": "B",
  "page": 19,
  "why": "<p>Outside a spherical, isolated, nonrotating star the ideal vacuum has zero stress-energy. Thus <span class=\"fl-inline\">R_{\\mu\\nu}=0</span> there. Nevertheless the radial and transverse tidal accelerations differ and are of order <span class=\"fl-inline\">GM/r^3</span> times separation. This is a vacuum example of Weyl curvature.</p>",
  "other": {
   "A": "<p>Minkowski spacetime has zero Riemann tensor. There is no remaining tidal curvature after taking its Ricci contraction.</p>",
   "C": "<p>Rotating coordinates introduce inertial terms in the equations of motion but leave all curvature tensors of Minkowski spacetime zero.</p>",
   "D": "<p>A positive matter density gives a nonzero stress-energy tensor. With the specified equations it cannot describe a Ricci-flat region.</p>"
  }
 },
 "MCQ-34": {
  "answer": "C",
  "page": 20,
  "why": "<p>Proper time depends on the full worldline between the two meetings. In flat spacetime a traveling clock has <span class=\"fl-inline\">d\\tau=dt\\sqrt{1-v^2/c^2}</span> relative to an inertial laboratory. Integrating along different histories can give different readings. Some distinct histories also give equal readings.</p>",
  "other": {
   "A": "<p>A proper-time integral samples the tangents and metric along the entire path. Fixing only the two events leaves those data unspecified.</p>",
   "B": "<p>Two ideal clocks of identical construction measure their own proper times. A difference can arise purely from their motion and gravitational environment.</p>",
   "D": "<p>Identical motion at the same events gives the same proper-time integrand throughout. Equal initial readings will then remain equal.</p>"
  }
 },
 "MCQ-35": {
  "answer": "D",
  "page": 20,
  "why": "<p>Its spatial displacement in that frame is zero. Thus <span class=\"fl-inline\">c^2d\\tau^2=c^2dt^2</span>. Both increments are future-directed and positive, so <span class=\"fl-inline\">d\\tau=dt</span>.</p>",
  "other": {
   "A": "<p>Zero elapsed proper time is characteristic of a null increment. A clock at rest follows a timelike line.</p>",
   "B": "<p>This product gives a length. It is the proper interval expressed as <span class=\"fl-inline\">c\\,d\\tau</span>, before conversion to time.</p>",
   "C": "<p>Dividing a time by a speed does not give a time. To convert the interval to a duration, divide the length <span class=\"fl-inline\">c\\,dt</span> by <span class=\"fl-inline\">c</span>.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 21,
  "why": "<p>The interval vanishes at every tangent to a null path, so its integrated proper-time length is zero. There is no inertial rest frame of a photon. An observer timing the flight between two stations may record a nonzero coordinate duration.</p>",
  "other": {
   "A": "<p>Flight between distinct emitters and receivers generally takes positive coordinate time. Its value depends on their frame.</p>",
   "C": "<p>A null ray has no inertial rest frame. An observer who uses distance divided by <span class=\"fl-inline\">c</span> in an inertial frame computes a coordinate duration.</p>",
   "D": "<p>Shifting the origin of coordinate time cannot affect an interval. The null condition makes the proper duration exactly zero.</p>"
  }
 },
 "MCQ-37": {
  "answer": "A",
  "page": 22,
  "why": "<p>The Riemann tensor encodes the change of a vector around small loops. Its vanishing throughout a neighborhood permits local inertial coordinates over sufficiently small patches. A vanishing Ricci tensor or scalar curvature alone leaves open the possibility of other curvature components.</p>",
  "other": {
   "B": "<p>Ricci curvature is a contraction of the full curvature. In four dimensions it can vanish despite trace-free tidal curvature.</p>",
   "C": "<p>A vacuum surrounding an isolated gravitating body can have measurable tidal effects at points with no matter present.</p>",
   "D": "<p>A spacetime metric must be nondegenerate. Even the flat Minkowski metric contains nonzero entries needed to measure intervals.</p>"
  }
 },
 "MCQ-38": {
  "answer": "C",
  "page": 22,
  "why": "<p>Separated particles can accelerate relative to one another even when each individual accelerometer reads zero. Their tidal relative acceleration is encoded by curvature. A coordinate choice removing a common local acceleration cannot remove that tensor when it is nonzero.</p>",
  "other": {
   "A": "<p>Changing units rescales the numerical values of components. An observed tidal deformation remains present in either unit system.</p>",
   "B": "<p>A constant shift changes neither the gravitational acceleration nor its spatial variation in the Newtonian limit.</p>",
   "D": "<p>Clocks can reveal a difference in elapsed times. The choice to use identical devices cannot create a curvature obstruction.</p>"
  }
 },
 "MCQ-39": {
  "answer": "C",
  "page": 23,
  "why": "<p>The ground exerts an upward force that prevents the casing from following a free-fall geodesic. The instrument records an upward proper acceleration of about <span class=\"fl-inline\">g</span>, even though its coordinates relative to the ground do not change.</p>",
  "other": {
   "A": "<p>A constant ground coordinate is compatible with a support force on the instrument. It measures the departure of its casing from free fall.</p>",
   "B": "<p>A freely falling accelerometer would read zero. The ground supplies an upward force that prevents the instrument from falling.</p>",
   "D": "<p>A time derivative of acceleration has different units. A steady field can require continuing support even if it never changes with time.</p>"
  }
 },
 "MCQ-40": {
  "answer": "A",
  "page": 23,
  "why": "<p>The change in Newtonian potential is <span class=\"fl-inline\">\\Delta\\Phi\\simeq gH&gt;0</span>. Divide by <span class=\"fl-inline\">c^2</span> to obtain the dimensionless rate increase. This compares stationary clocks and excludes the travel period during the move.</p>",
  "other": {
   "B": "<p>The potential increases upward. In the weak static field the rate of the raised clock changes with that same sign.</p>",
   "C": "<p>The metric component changes by twice the fractional potential change in units of <span class=\"fl-inline\">c^2</span>. The clock rate involves its square root, restoring the factor of one half.</p>",
   "D": "<p>The two clocks need no relative velocity for a gravitational rate difference. Their positions in the static metric differ.</p>"
  }
 },
 "MCQ-41": {
  "answer": "A",
  "page": 24,
  "why": "<p>In a static field the ratio is reversed on exchanging source and receiver. To first order in a height difference <span class=\"fl-inline\">H</span>, the lower receiver measures a frequency higher by the fraction <span class=\"fl-inline\">gH/c^2</span>. The light speed remains locally <span class=\"fl-inline\">c</span> in both experiments.</p>",
  "other": {
   "B": "<p>Exchanging the endpoints inverts the static frequency ratio. The first-order shift changes sign when the light travels downward.</p>",
   "C": "<p>Stationary endpoints rule out a relative-motion Doppler contribution here. Their local clocks still convert a given coordinate period to different proper times.</p>",
   "D": "<p>The detector counts crests per unit of its own proper time. The null interval along the ray does not set the detector frequency to zero.</p>"
  }
 },
 "MCQ-42": {
  "answer": "B",
  "page": 25,
  "why": "<p>Curvature involves second derivatives of the metric in these coordinates. It governs the leading tidal corrections as the laboratory extends away from the origin. Setting the connection to zero at the origin does not force its derivatives to vanish.</p>",
  "other": {
   "A": "<p>Coordinate labels can affect individual coefficients in a series. A tidal measurement compares the physical motion of nearby particles and survives relabeling.</p>",
   "C": "<p>A change of the time origin adds a constant to a label. It cannot create a spatial variation in the measured relative accelerations.</p>",
   "D": "<p>The metric derivatives used to construct the connection vanish at the chosen event. Derivatives of that connection can still contribute to curvature.</p>"
  }
 },
 "MCQ-43": {
  "answer": "C",
  "page": 25,
  "why": "<p>On a flat spatial plane, polar coordinates give <span class=\"fl-inline\">\\Gamma^r_{\\theta\\theta}=-r</span> even away from the coordinate origin. The basis directions vary with position. In Cartesian coordinates the symbol vanishes, while the Riemann tensor is zero in both descriptions.</p>",
  "other": {
   "A": "<p>A nonzero connection coefficient can describe a changing coordinate basis. Tidal curvature depends on combinations of its derivatives and products.</p>",
   "B": "<p>In polar coordinates on the flat plane the Ricci tensor vanishes everywhere in a regular patch, even where the radial connection coefficient is nonzero.</p>",
   "D": "<p>The unit radial and angular directions turn as the polar angle changes. A coordinate basis need not have constant directions.</p>"
  }
 },
 "MCQ-44": {
  "answer": "A",
  "page": 26,
  "why": "<p>Proper acceleration is the magnitude of the covariant rate of change of four-velocity. A geodesic has zero such derivative. Its coordinate velocity can nevertheless change, as for a body falling toward a star.</p>",
  "other": {
   "B": "<p>Coordinate accelerations can differ between charts. The reading of one accelerometer at a fixed event is independent of that choice.</p>",
   "C": "<p>A freely falling point test body follows a geodesic independently of its mass. There is no mass-dependent local support force.</p>",
   "D": "<p>Curvature can alter the separation of two free test bodies. A single freely falling point instrument can still have zero proper acceleration.</p>"
  }
 },
 "MCQ-45": {
  "answer": "C",
  "page": 26,
  "why": "<p>A sufficiently short timelike geodesic in a convex normal neighborhood gives the greatest proper time among nearby timelike curves with the same endpoints. Stationarity persists along longer segments even when that maximizing property fails.</p>",
  "other": {
   "A": "<p>In a small flat laboratory, a clock moving out and back between two events accrues less time than the inertial clock staying at rest. That rules out a general minimum.</p>",
   "B": "<p>A generic forced trajectory has nonzero four-acceleration. Endpoint-preserving variations can then change its proper time to first order.</p>",
   "D": "<p>Stationarity along an entire geodesic does not rule out a longer-proper-time competitor when the endpoints are far apart.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 27,
  "why": "<p>Proper time is constant on a null ray and cannot label its successive events. Choose an affine parameter <span class=\"fl-inline\">\\lambda</span> with tangent <span class=\"fl-inline\">k^\\mu=dx^\\mu/d\\lambda</span> satisfying <span class=\"fl-inline\">k^\\nu\\nabla_\\nu k^\\mu=0</span>. A linear rescaling plus an offset preserves this condition.</p>",
  "other": {
   "B": "<p>Successive events on a null ray have the same accumulated proper time. A constant cannot distinguish their positions along the ray.</p>",
   "C": "<p>A nonlinear relabeling introduces a term along the tangent proportional to the second derivative of the old parameter with respect to the new one.</p>",
   "D": "<p>A vacuum light ray cannot be brought to rest by any inertial frame. Such a rest-frame clock is undefined.</p>"
  }
 },
 "MCQ-47": {
  "answer": "D",
  "page": 28,
  "why": "<p>The geodesic equation contains the geometry and the tangent to the path. The overall factor of mass in the point-particle action cancels during variation. Neglecting backreaction, particles with identical initial conditions have the same gravitational acceleration.</p>",
  "other": {
   "A": "<p>The Newtonian gravitational force scales with the mass, and so does inertia. Dividing the force by the inertial mass cancels that factor.</p>",
   "B": "<p>Inverse dependence would hold for the same applied force on different masses. In a given gravitational field the force itself scales with mass.</p>",
   "C": "<p>Massive test particles have timelike geodesics. They can acquire coordinate speed under gravity while registering zero proper acceleration.</p>"
  }
 },
 "MCQ-48": {
  "answer": "B",
  "page": 28,
  "why": "<p>An electromagnetic wave carries energy, momentum and stress even though its quanta have zero rest mass. Its stress-energy tensor can be nonzero even with zero trace. It therefore contributes to Einstein's equation.</p>",
  "other": {
   "A": "<p>Radiation has energy density and momentum flux even where there is no massive matter. Both belong to the source tensor.</p>",
   "C": "<p>Vanishing of one contraction is much weaker than vanishing of the tensor. A null beam can have a positive energy density and a zero stress-energy trace.</p>",
   "D": "<p>The field already transports energy through the region while propagating. Its contribution exists before any detector absorbs it.</p>"
  }
 },
 "MCQ-49": {
  "answer": "A",
  "page": 29,
  "why": "<p>A geometric left side with identically zero covariant divergence must be paired with a compatible source. This gives <span class=\"fl-inline\">\\nabla_\\mu T^{\\mu\\nu}=0</span>, the local stress-energy balance law. A global conserved energy generally needs additional symmetry or boundary conditions.</p>",
  "other": {
   "B": "<p>Covariant divergence takes a particular combination of derivatives and connection terms. Individual tensor components can vary in both space and time.</p>",
   "C": "<p>The identity constrains derivatives of curvature. Matter can source a nonzero Ricci tensor while that differential identity holds.</p>",
   "D": "<p>A local differential balance does not provide a preferred global time translation. A global energy construction needs further structure.</p>"
  }
 },
 "MCQ-50": {
  "answer": "D",
  "page": 29,
  "why": "<p>Integrate <span class=\"fl-inline\">\\nabla^2\\Phi=4\\pi G\\rho</span> over the ball. Spherical symmetry gives <span class=\"fl-inline\">4\\pi r^2\\,d\\Phi/dr=4\\pi GM</span>. Taking the negative gradient yields an inward acceleration of magnitude <span class=\"fl-inline\">GM/r^2</span>.</p>",
  "other": {
   "A": "<p>The radial unit vector points outward. The field of a positive isolated mass in this limit attracts a test particle inward.</p>",
   "B": "<p>A single inverse power gives a potential scale with units of speed squared. Taking the spatial derivative supplies another inverse length.</p>",
   "C": "<p>Zero density makes the local divergence of the field zero. A sphere surrounding the mass still carries a nonzero total gravitational flux.</p>"
  }
 },
 "FRQ-01": {
  "page": 30,
  "why": "<p><b>(a)</b> Take the center as the north pole. The shortest paths leaving it follow meridians, which are great circles. A meridian arc subtending angle <span class=\"fl-inline\">\\theta</span> in radians has length <span class=\"fl-inline\">R\\theta</span>, so <span class=\"fl-inline\">\\theta=r/R</span>.</p><p><b>(b)</b> All endpoints are on one parallel of latitude. Its radius in the equatorial plane is <span class=\"fl-inline\">R\\sin\\theta</span>, so</p><span class=\"fl-display\">C=2\\pi R\\sin(r/R).</span><p>The geodesic radius measured by walking on the surface differs from that parallel's ordinary radius.</p><p><b>(c)</b> Using <span class=\"fl-inline\">\\sin x=x-x^3/6+\\cdots</span> gives a deficit</p><span class=\"fl-display\">2\\pi r-C=\\frac{\\pi r^3}{3R^2}+O(r^5/R^4).</span><p>The circumference falls short of the Euclidean prediction. Measuring the leading deficit per <span class=\"fl-inline\">r^3</span> reveals positive curvature <span class=\"fl-inline\">1/R^2</span> using only distances on the surface.</p><p><b>(d)</b> For fixed <span class=\"fl-inline\">r</span>, <span class=\"fl-inline\">r/R</span> goes to zero and <span class=\"fl-inline\">\\sin(r/R)/(r/R)</span> tends to one. Therefore <span class=\"fl-inline\">C\\to2\\pi r</span> as the curvature tends to zero.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent metric signatures, curvature-sign conventions, tetrad language, or a variational geodesic derivation is acceptable when every convention is declared and observable predictions agree. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using an external embedding as the definition of intrinsic curvature, treating the equivalence principle as global, confusing coordinate time with proper time, calling every geodesic globally longest, assigning proper time to light, or replacing the stress-energy source by mass density in all regimes. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-02": {
  "page": 31,
  "why": "<p><b>(a)</b> Each side is locally straight according to the surface metric. At every vertex measure the angle between its two outgoing tangent directions with that metric. This uses no projection or external view of the triangle.</p><p><b>(b)</b> For a disk-shaped region the sum of exterior turns plus total curvature is <span class=\"fl-inline\">2\\pi</span>. The geodesic sides contribute no turning between corners. The three exterior angles are <span class=\"fl-inline\">\\pi-\\alpha</span>, <span class=\"fl-inline\">\\pi-\\beta</span> and <span class=\"fl-inline\">\\pi-\\gamma</span>. Rearranging gives</p><span class=\"fl-display\">\\alpha+\\beta+\\gamma-\\pi=\\int_A K\\,dA=KA.</span><p><b>(c)</b> A spherical octant has <span class=\"fl-inline\">A=4\\pi R^2/8</span> and <span class=\"fl-inline\">K=1/R^2</span>. Hence the excess is <span class=\"fl-inline\">\\pi/2</span> and the sum is <span class=\"fl-inline\">3\\pi/2</span>, as for three right angles. At fixed curvature, shrinking the area to zero makes the excess vanish.</p><p><b>(d)</b> If <span class=\"fl-inline\">K&lt;0</span>, the sum falls below <span class=\"fl-inline\">\\pi</span> by <span class=\"fl-inline\">|K|A</span>. The angular deficit and its ratio to area give the sign and magnitude of constant negative curvature.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent metric signatures, curvature-sign conventions, tetrad language, or a variational geodesic derivation is acceptable when every convention is declared and observable predictions agree. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using an external embedding as the definition of intrinsic curvature, treating the equivalence principle as global, confusing coordinate time with proper time, calling every geodesic globally longest, assigning proper time to light, or replacing the stress-energy source by mass density in all regimes. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-03": {
  "page": 32,
  "why": "<p><b>(a)</b> Ask whether there are coordinates on the patch in which all local distances are those of a Euclidean plane. A length-preserving map also preserves angles. Intrinsic curvature is an obstruction to such a map on an open patch.</p><p><b>(b)</b> For cylinder radius <span class=\"fl-inline\">R</span>, introduce <span class=\"fl-inline\">x=R\\theta</span> and retain axial distance <span class=\"fl-inline\">z</span>. The metric becomes <span class=\"fl-inline\">dx^2+dz^2</span>. A sheet whose in-plane lengths are unchanged also has its original flat metric on a smooth patch. Both can have varying normals in the surrounding space.</p><p><b>(c)</b> A small geodesic circle on a sphere has circumference below <span class=\"fl-inline\">2\\pi</span> times its intrinsic radius. Were a patch flattened without changing any lengths, both radius and circumference would be preserved, contradicting the planar circle relation. Wrinkling alone need not produce this discrepancy.</p><p><b>(d)</b> On a complete cylinder <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">x+2\\pi R</span> label the same point at a given <span class=\"fl-inline\">z</span>. A loop winding once around the cylinder cannot be continuously contracted to one point on the cylinder. Unrolling the whole surface into a single planar strip requires a cut or an identification of the strip's edges.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent metric signatures, curvature-sign conventions, tetrad language, or a variational geodesic derivation is acceptable when every convention is declared and observable predictions agree. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using an external embedding as the definition of intrinsic curvature, treating the equivalence principle as global, confusing coordinate time with proper time, calling every geodesic globally longest, assigning proper time to light, or replacing the stress-energy source by mass density in all regimes. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-04": {
  "page": 33,
  "why": "<p><b>(a)</b> For a drawn distance <span class=\"fl-inline\">d\\ell=\\sqrt{dx^2+dy^2}</span> expressed in fixed reference units, the inhabitants count <span class=\"fl-inline\">d\\ell/s</span> local units. A longer local ruler means fewer rulers fit into the same drawn segment.</p><p><b>(b)</b> Set <span class=\"fl-inline\">\\Omega=1/s</span>. The reported squared distance is</p><span class=\"fl-display\">ds^2=\\Omega^2(x,y)(dx^2+dy^2).</span><p>Angles are preserved locally because both directions are rescaled by the same factor. The lengths of different routes can change by different amounts.</p><p><b>(c)</b> For the first factor, the planar Laplacian of <span class=\"fl-inline\">a(x^2+y^2)</span> equals <span class=\"fl-inline\">4a</span>. Thus <span class=\"fl-inline\">K=-4a\\,e^{-2a(x^2+y^2)}</span>. For the second, <span class=\"fl-inline\">\\ln\\Omega=bx</span> has zero Laplacian and <span class=\"fl-inline\">K=0</span>. A varying ruler scale can bend the drawn paths of geodesics even when the intrinsic metric is flat.</p><p><b>(d)</b> A constant <span class=\"fl-inline\">s</span> gives a constant <span class=\"fl-inline\">\\Omega</span>. Rescale both coordinates by that constant to obtain the familiar Euclidean metric. All lengths change by one common factor and curvature remains zero.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent metric signatures, curvature-sign conventions, tetrad language, or a variational geodesic derivation is acceptable when every convention is declared and observable predictions agree. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using an external embedding as the definition of intrinsic curvature, treating the equivalence principle as global, confusing coordinate time with proper time, calling every geodesic globally longest, assigning proper time to light, or replacing the stress-energy source by mass density in all regimes. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-05": {
  "page": 34,
  "why": "<p><b>(a)</b> Start with a vector at one point and carry it around a small loop using the metric connection. Its covariant derivative along the path is zero. Compare the returned vector with the original using the same frame at the starting point.</p><p><b>(b)</b> Write <span class=\"fl-inline\">[\\nabla_\\alpha,\\nabla_\\beta]V^\\mu=R^\\mu{}_{\\nu\\alpha\\beta}V^\\nu</span>. Traverse the small parallelogram along <span class=\"fl-inline\">a</span>, then <span class=\"fl-inline\">b</span>, then back along <span class=\"fl-inline\">-a</span> and <span class=\"fl-inline\">-b</span>. The first-order changes cancel in opposite pairs. The mixed term measures the difference between the two orders of transport. With the returned vector minus the original,</p><span class=\"fl-display\">\\Delta V^\\mu\\simeq-R^\\mu{}_{\\nu\\alpha\\beta}V^\\nu a^\\alpha b^\\beta</span><p>The sign tracks the orientation and the convention for <span class=\"fl-inline\">R</span>. Higher powers of the side lengths are neglected.</p><p><b>(c)</b> On a sphere of radius <span class=\"fl-inline\">R_s</span>, a loop of small area <span class=\"fl-inline\">S</span> rotates a tangent arrow through a magnitude <span class=\"fl-inline\">S/R_s^2</span> radians. The angle per area measures intrinsic curvature. No ruler through the sphere’s interior is needed.</p><p><b>(d)</b> Reverse the loop and the signed rotation reverses. The curvature inferred using the reversed oriented area stays the same. A large loop can sample many different curvatures, so the ratio need not represent the value at the base point.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent metric signatures, curvature-sign conventions, tetrad language, or a variational geodesic derivation is acceptable when every convention is declared and observable predictions agree. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using an external embedding as the definition of intrinsic curvature, treating the equivalence principle as global, confusing coordinate time with proper time, calling every geodesic globally longest, assigning proper time to light, or replacing the stress-energy source by mass density in all regimes. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-06": {
  "page": 34,
  "why": "<p><b>(a)</b> Use an orthonormal frame carried by the first freely falling body. Let <span class=\"fl-inline\">u</span> be its four-velocity, <span class=\"fl-inline\">\\tau</span> its proper time and <span class=\"fl-inline\">\\xi</span> the small separation to the second body. Initially <span class=\"fl-inline\">D\\xi/D\\tau=0</span>. The bodies are test masses with negligible mutual gravity.</p><p><b>(b)</b> Label neighboring geodesics so that <span class=\"fl-inline\">[u,\\xi]=0</span>. The torsion-free connection gives <span class=\"fl-inline\">\\nabla_u\\xi=\\nabla_\\xi u</span>. Differentiate again and commute the derivatives. The term <span class=\"fl-inline\">\\nabla_\\xi\\nabla_u u</span> vanishes by free fall. For <span class=\"fl-inline\">[\\nabla_\\nu,\\nabla_\\beta]v^\\mu=R^\\mu{}_{\\alpha\\nu\\beta}v^\\alpha</span> the remaining term is</p><span class=\"fl-display\">\\frac{D^2\\xi^\\mu}{D\\tau^2}=-R^\\mu{}_{\\alpha\\nu\\beta}u^\\alpha\\xi^\\nu u^\\beta</span><p><b>(c)</b> In the weak field of a spherical mass, the nearer object falls faster toward the mass. Differentiating <span class=\"fl-inline\">-GM/r^2</span> gives radial stretching <span class=\"fl-inline\">2GM\\xi_r/r^3</span>. A transverse separation brings the two inward directions closer together, giving relative acceleration <span class=\"fl-inline\">-GM\\xi_\\perp/r^3</span>.</p><p><b>(d)</b> Halving the separation halves the relative acceleration to first order. A freely falling laboratory can remove common acceleration at a point. The acceleration per unit separation has a finite limit and still measures curvature.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent metric signatures, curvature-sign conventions, tetrad language, or a variational geodesic derivation is acceptable when every convention is declared and observable predictions agree. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using an external embedding as the definition of intrinsic curvature, treating the equivalence principle as global, confusing coordinate time with proper time, calling every geodesic globally longest, assigning proper time to light, or replacing the stress-energy source by mass density in all regimes. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-07": {
  "page": 35,
  "why": "<p><b>(a)</b> In the exterior there is negligible local matter or radiation, so <span class=\"fl-inline\">T_{\\mu\\nu}=0</span>. The central mass still affects the exterior solution through its boundary data. Local absence of matter does not remove the planet.</p><p><b>(b)</b> The vacuum equation is <span class=\"fl-inline\">R_{\\mu\\nu}-g_{\\mu\\nu}R/2=0</span>. Contract with <span class=\"fl-inline\">g^{\\mu\\nu}</span> in four dimensions. Since <span class=\"fl-inline\">g^{\\mu\\nu}g_{\\mu\\nu}=4</span>, this gives <span class=\"fl-inline\">R-2R=0</span>. Thus <span class=\"fl-inline\">R=0</span> and consequently <span class=\"fl-inline\">R_{\\mu\\nu}=0</span>.</p><p><b>(c)</b> The part of the Riemann tensor left after removing its traces is the Weyl tensor. It is nonzero here. Release several nearby particles. In the weak field, unit radial separation stretches with relative acceleration <span class=\"fl-inline\">2GM/r^3</span>, while each transverse direction contracts with coefficient <span class=\"fl-inline\">-GM/r^3</span>. Their sum is zero but the distortion is measurable.</p><p><b>(d)</b> In this isolated exterior the metric approaches the Minkowski metric in suitable asymptotically inertial coordinates. The potential correction decreases like <span class=\"fl-inline\">1/r</span> and the tidal curvature like <span class=\"fl-inline\">1/r^3</span>. The latter makes the local distortion negligible at great distance.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent metric signatures, curvature-sign conventions, tetrad language, or a variational geodesic derivation is acceptable when every convention is declared and observable predictions agree. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using an external embedding as the definition of intrinsic curvature, treating the equivalence principle as global, confusing coordinate time with proper time, calling every geodesic globally longest, assigning proper time to light, or replacing the stress-energy source by mass density in all regimes. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-08": {
  "page": 36,
  "why": "<p><b>(a)</b> For a timelike curve the positive squared interval is <span class=\"fl-inline\">ds^2=c^2dt^2-d\\mathbf x^2</span>. Define proper time by <span class=\"fl-inline\">ds^2=c^2d\\tau^2</span>, so a clock at rest in the chosen inertial frame has <span class=\"fl-inline\">d\\tau=dt</span>.</p><p><b>(b)</b> Insert <span class=\"fl-inline\">d\\mathbf x=\\mathbf v\\,dt</span> and choose the future-directed square root.</p><span class=\"fl-display\">d\\tau=dt\\sqrt{1-v^2/c^2}.</span><p><b>(c)</b> The speed is constant, so <span class=\"fl-inline\">\\tau=T\\sqrt{1-v^2/c^2}</span>. The factor for <span class=\"fl-inline\">0.60c</span> is <span class=\"fl-inline\">\\sqrt{1-0.36}=0.80</span>. Thus the moving clock accumulates <span class=\"fl-inline\">8.0\\,\\mathrm s</span> during <span class=\"fl-inline\">10\\,\\mathrm s</span> of laboratory time.</p><p><b>(d)</b> With <span class=\"fl-inline\">(-+++)</span> the interval is <span class=\"fl-inline\">-c^2dt^2+d\\mathbf x^2</span> and the definition becomes <span class=\"fl-inline\">ds^2=-c^2d\\tau^2</span> on a timelike path. Both sides have changed sign. The positive elapsed time is the same.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent metric signatures, curvature-sign conventions, tetrad language, or a variational geodesic derivation is acceptable when every convention is declared and observable predictions agree. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using an external embedding as the definition of intrinsic curvature, treating the equivalence principle as global, confusing coordinate time with proper time, calling every geodesic globally longest, assigning proper time to light, or replacing the stress-energy source by mass density in all regimes. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-09": {
  "page": 37,
  "why": "<p><b>(a)</b> Compute each elapsed proper time between the common departure and reunion events. In an inertial frame the integral is <span class=\"fl-inline\">\\int\\sqrt{1-v(t)^2/c^2}\\,dt</span>. The speed profile specifies the path. There is no separate term for the acceleration of an ideal point clock.</p><p><b>(b)</b> Clock A has <span class=\"fl-inline\">v=0</span> and reads <span class=\"fl-inline\">10</span> years. Clock B has the time factor <span class=\"fl-inline\">\\sqrt{1-0.80^2}=0.60</span> on each leg. It reads <span class=\"fl-inline\">5(0.60)+5(0.60)=6</span> years. The sign reversal of velocity has no effect on its square.</p><p><b>(c)</b> The two readings can be compared side by side at reunion. Every frame must agree that B has accumulated four fewer years. B changes inertial frames at turnaround, so a single inertial description with B at rest does not cover both legs.</p><p><b>(d)</b> For small <span class=\"fl-inline\">v/c</span> and <span class=\"fl-inline\">|\\Phi|/c^2</span>, neglecting products of these corrections,</p><span class=\"fl-display\">d\\tau\\simeq\\left(1+\\frac{\\Phi}{c^2}-\\frac{v^2}{2c^2}\\right)dt.</span><p>Integrate the potential and speed terms along each worldline and subtract. The low-speed expansion would be inaccurate for the preceding <span class=\"fl-inline\">0.80c</span> trip.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent metric signatures, curvature-sign conventions, tetrad language, or a variational geodesic derivation is acceptable when every convention is declared and observable predictions agree. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using an external embedding as the definition of intrinsic curvature, treating the equivalence principle as global, confusing coordinate time with proper time, calling every geodesic globally longest, assigning proper time to light, or replacing the stress-energy source by mass density in all regimes. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-10": {
  "page": 38,
  "why": "<p><b>(a)</b> The pulse follows a null geodesic in geometric optics. An inertial observer at rest relative to a ray would have to move at <span class=\"fl-inline\">c</span> with respect to another inertial frame. A massive observer has timelike four-velocity and cannot make that transformation.</p><p><b>(b)</b> The null condition <span class=\"fl-inline\">c^2dt^2-d\\mathbf x^2=0</span> gives <span class=\"fl-inline\">|d\\mathbf x|/dt=c</span>. Along the straight segment between the stationary endpoints, the coordinate travel time is <span class=\"fl-inline\">L/c</span>.</p><p><b>(c)</b> The integrated proper-time length of the ray is zero. Synchronized station clocks nevertheless record a positive difference <span class=\"fl-inline\">L/c</span> between emission and reception. A return signal to the first station would take <span class=\"fl-inline\">2L/c</span> on that station's single clock if reflection is immediate.</p><p><b>(d)</b> A constant proper time cannot distinguish successive points of the ray. Use an affine parameter <span class=\"fl-inline\">\\lambda</span> so that <span class=\"fl-inline\">k^\\mu=dx^\\mu/d\\lambda</span> satisfies <span class=\"fl-inline\">k^\\nu\\nabla_\\nu k^\\mu=0</span>. In flat Cartesian coordinates the position components are then linear functions of <span class=\"fl-inline\">\\lambda</span>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent metric signatures, curvature-sign conventions, tetrad language, or a variational geodesic derivation is acceptable when every convention is declared and observable predictions agree. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using an external embedding as the definition of intrinsic curvature, treating the equivalence principle as global, confusing coordinate time with proper time, calling every geodesic globally longest, assigning proper time to light, or replacing the stress-energy source by mass density in all regimes. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-11": {
  "page": 39,
  "why": "<p><b>(a)</b> Match the proper acceleration of the rocket floor to the upward support acceleration of the terrestrial floor. Choose an instant when a local inertial observer sees the floor and the released object momentarily at rest. Use distances and times small enough to neglect changes across the laboratory.</p><p><b>(b)</b> Immediately after release the object has no support force. In the local inertial frame it moves freely while the floor accelerates upward. To leading order its displacement relative to the floor is <span class=\"fl-inline\">-gt^2/2</span>. In a frame moving with the free object the common gravitational acceleration is absent.</p><p><b>(c)</b> Local nongravitational experiments agree at the comparison event when the acceleration and orientation are matched. A finite rocket can have a position-dependent proper acceleration even in flat spacetime. Differences in the readings of supported instruments alone need care.</p><p><b>(d)</b> Release a separated array of test masses initially at rest relative to one another and measure their separations in a freely falling frame. In flat spacetime parallel geodesics remain parallel. Near Earth radial stretching and transverse compression reveal curvature through tidal relative acceleration.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent metric signatures, curvature-sign conventions, tetrad language, or a variational geodesic derivation is acceptable when every convention is declared and observable predictions agree. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using an external embedding as the definition of intrinsic curvature, treating the equivalence principle as global, confusing coordinate time with proper time, calling every geodesic globally longest, assigning proper time to light, or replacing the stress-energy source by mass density in all regimes. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-12": {
  "page": 40,
  "why": "<p><b>(a)</b> An accelerometer measures proper acceleration, the departure from a freely falling geodesic. In a spring-based instrument the measured displacement reflects the force needed to carry the internal mass along with the casing.</p><p><b>(b)</b> The ground pushes the stationary casing upward. Its internal support must push the proof mass upward too. In free fall both casing and proof mass move together on nearby geodesics. For a sufficiently small device tidal differences are negligible.</p><p><b>(c)</b> The supported instrument registers approximately <span class=\"fl-inline\">g</span> upward. The falling one reads zero despite gaining downward speed in Earth-fixed coordinates. A stationary coordinate position and zero proper acceleration are distinct conditions.</p><p><b>(d)</b> In ideal circular orbit there is no thrust or drag. The instrument is in continuous free fall and reads zero. The changing direction of the coordinate velocity supplies a coordinate centripetal acceleration, compatible with geodesic motion.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent metric signatures, curvature-sign conventions, tetrad language, or a variational geodesic derivation is acceptable when every convention is declared and observable predictions agree. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using an external embedding as the definition of intrinsic curvature, treating the equivalence principle as global, confusing coordinate time with proper time, calling every geodesic globally longest, assigning proper time to light, or replacing the stress-energy source by mass density in all regimes. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-13": {
  "page": 40,
  "why": "<p><b>(a)</b> Choose the inertial frame momentarily at rest with the rocket at emission. To leading order the signal takes <span class=\"fl-inline\">H/c</span> to arrive. Corrections to this time would enter the small Doppler shift at higher order. The acceleration is treated as uniform over this small height to the required accuracy.</p><p><b>(b)</b> At reception the upper station recedes from the emission point with speed <span class=\"fl-inline\">v\\simeq gH/c</span>. The first-order Doppler formula gives</p><span class=\"fl-display\">\\frac{f_{\\rm rec}-f_{\\rm em}}{f_{\\rm em}}\\simeq-\\frac vc\\simeq-\\frac{gH}{c^2}.</span><p><b>(c)</b> The upper receiver counts fewer arriving lower-clock ticks per unit of its own proper time. Thus the upper clock runs faster by the fraction <span class=\"fl-inline\">gH/c^2</span> in this stationary comparison. By local equivalence the same leading relation applies between fixed levels in a nearly uniform gravitational field.</p><p><b>(d)</b> For downward propagation the lower station accelerates toward the incoming light. The Doppler sign reverses and the fractional change becomes <span class=\"fl-inline\">+gH/c^2</span>. This blueshift is consistent with the same pair of clock rates.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent metric signatures, curvature-sign conventions, tetrad language, or a variational geodesic derivation is acceptable when every convention is declared and observable predictions agree. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using an external embedding as the definition of intrinsic curvature, treating the equivalence principle as global, confusing coordinate time with proper time, calling every geodesic globally longest, assigning proper time to light, or replacing the stress-energy source by mass density in all regimes. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-14": {
  "page": 41,
  "why": "<p><b>(a)</b> Write <span class=\"fl-inline\">\\Delta E=E_1-E_0=hf_0</span> for the local transition. Mass–energy equivalence gives <span class=\"fl-inline\">\\Delta m=\\Delta E/c^2</span>. The excited atom therefore weighs slightly more than the ground-state atom.</p><p><b>(b)</b> The additional lifting cost is <span class=\"fl-inline\">\\Delta m\\,gH=\\Delta E\\,gH/c^2</span>. Compare carrying the excitation upward in the atom with sending the excitation as a photon while transporting the lighter ground-state atom.</p><p><b>(c)</b> In energy units referenced to the bottom, creating the full transition at the top costs <span class=\"fl-inline\">\\Delta E(1+gH/c^2)</span>. A photon emitted below carries only <span class=\"fl-inline\">\\Delta E</span> in those units. A top observer comparing it with the local line therefore finds</p><span class=\"fl-display\">\\frac{f_{\\rm rec}}{f_0}\\simeq\\frac1{1+gH/c^2}\\simeq1-\\frac{gH}{c^2}.</span><p>Treating both local frequencies as identical would allow the excitation to be lifted without paying the extra work.</p><p><b>(d)</b> For <span class=\"fl-inline\">\\Delta\\Phi=\\Phi_{\\rm rec}-\\Phi_{\\rm em}</span> replace <span class=\"fl-inline\">gH</span> by <span class=\"fl-inline\">\\Delta\\Phi</span>. The leading observed shift is <span class=\"fl-inline\">-\\Delta\\Phi/c^2</span> for stationary endpoints. Increasing potential gives a redshift and decreasing potential gives a blueshift.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent metric signatures, curvature-sign conventions, tetrad language, or a variational geodesic derivation is acceptable when every convention is declared and observable predictions agree. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using an external embedding as the definition of intrinsic curvature, treating the equivalence principle as global, confusing coordinate time with proper time, calling every geodesic globally longest, assigning proper time to light, or replacing the stress-energy source by mass density in all regimes. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-15": {
  "page": 42,
  "why": "<p><b>(a)</b> Define the rate difference as upper minus lower, divided by the lower rate. For stationary clocks the leading result is <span class=\"fl-inline\">y=\\Delta\\Phi/c^2\\simeq gH/c^2</span>. It is positive because the upper potential is higher.</p><p><b>(b)</b> Substituting gives</p><span class=\"fl-display\">y=\\frac{9.81(25.00)}{(2.998\\times10^8)^2}\\simeq2.73\\times10^{-15}.</span><p>The units cancel because both potential per mass and <span class=\"fl-inline\">c^2</span> have units of speed squared.</p><p><b>(c)</b> One day is <span class=\"fl-inline\">86400\\,\\mathrm s</span>. The gain of the upper clock is <span class=\"fl-inline\">yT\\simeq2.36\\times10^{-10}\\,\\mathrm s</span>, about <span class=\"fl-inline\">236</span> picoseconds. The sign refers to clock accumulation, independent of the direction chosen to send a comparison signal.</p><p><b>(d)</b> The height dependence is linear, so <span class=\"fl-inline\">\\sigma_y=g\\sigma_H/c^2\\simeq2.18\\times10^{-18}</span>. Multiplying by a day gives <span class=\"fl-inline\">1.89\\times10^{-13}\\,\\mathrm s</span>, about <span class=\"fl-inline\">0.19</span> picoseconds. This is the contribution from the specified height uncertainty only.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent metric signatures, curvature-sign conventions, tetrad language, or a variational geodesic derivation is acceptable when every convention is declared and observable predictions agree. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using an external embedding as the definition of intrinsic curvature, treating the equivalence principle as global, confusing coordinate time with proper time, calling every geodesic globally longest, assigning proper time to light, or replacing the stress-energy source by mass density in all regimes. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-16": {
  "page": 43,
  "why": "<p><b>(a)</b> At <span class=\"fl-inline\">P</span> choose an orthonormal basis with one timelike axis and set <span class=\"fl-inline\">X^\\mu(P)=0</span>. Assign a nearby point the basis components of the initial tangent to the geodesic that reaches it at unit affine parameter. This works in a sufficiently small normal neighborhood.</p><p><b>(b)</b> The metric at the origin is <span class=\"fl-inline\">\\eta_{\\mu\\nu}</span> and its first derivatives vanish. Use the sign convention <span class=\"fl-inline\">[\\nabla_\\alpha,\\nabla_\\beta]V^\\mu=R^\\mu{}_{\\nu\\alpha\\beta}V^\\nu</span>. The leading correction is</p><span class=\"fl-display\">\\begin{aligned}g_{\\mu\\nu}(X)={}&amp;\\eta_{\\mu\\nu}-\\tfrac13R_{\\mu\\alpha\\nu\\beta}(P)X^\\alpha X^\\beta\\\\&amp;+O(|X|^3).\\end{aligned}</span><p><b>(c)</b> The Levi-Civita connection vanishes at the origin because it uses first derivatives of the metric. Curvature also uses second derivatives. Relative acceleration of neighboring free particles or transport around a small loop tests these terms across a finite region.</p><p><b>(d)</b> An accelerating coordinate system in flat spacetime can have position-dependent metric entries and a nonzero connection. Transforming back to inertial Cartesian coordinates removes them over the flat patch. The Riemann tensor is zero in both systems.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent metric signatures, curvature-sign conventions, tetrad language, or a variational geodesic derivation is acceptable when every convention is declared and observable predictions agree. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using an external embedding as the definition of intrinsic curvature, treating the equivalence principle as global, confusing coordinate time with proper time, calling every geodesic globally longest, assigning proper time to light, or replacing the stress-energy source by mass density in all regimes. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-17": {
  "page": 44,
  "why": "<p><b>(a)</b> Use any increasing parameter <span class=\"fl-inline\">\\lambda</span>, writing a dot for its derivative. Set <span class=\"fl-inline\">L=\\sqrt{g_{\\mu\\nu}\\dot x^\\mu\\dot x^\\nu}</span>. Then <span class=\"fl-inline\">\\tau=c^{-1}\\int L\\,d\\lambda</span>. Vary the path with zero variations at both endpoints. The constant factor <span class=\"fl-inline\">1/c</span> does not affect stationarity.</p><p><b>(b)</b> Integration by parts removes derivatives of the variations and gives the Euler–Lagrange equations. Choose <span class=\"fl-inline\">\\lambda=\\tau</span> after variation, so <span class=\"fl-inline\">L=c</span> and <span class=\"fl-inline\">u^\\mu=dx^\\mu/d\\tau</span>. They reduce to</p><span class=\"fl-display\">\\frac{d}{d\\tau}(g_{\\mu\\nu}u^\\nu)=\\tfrac12\\partial_\\mu g_{\\alpha\\beta}u^\\alpha u^\\beta.</span><p>Expand the derivative, symmetrize the terms multiplying <span class=\"fl-inline\">u^\\alpha u^\\beta</span> and raise the free index. With the Levi-Civita coefficients,</p><span class=\"fl-display\">\\begin{aligned}\\Gamma^\\mu_{\\alpha\\beta}={}&amp;\\tfrac12 g^{\\mu\\nu}(\\partial_\\alpha g_{\\nu\\beta}\\\\&amp;+\\partial_\\beta g_{\\nu\\alpha}-\\partial_\\nu g_{\\alpha\\beta}),\\\\0={}&amp;\\frac{du^\\mu}{d\\tau}+\\Gamma^\\mu_{\\alpha\\beta}u^\\alpha u^\\beta.\\end{aligned}</span><p><b>(c)</b> This is <span class=\"fl-inline\">Du^\\mu/D\\tau=0</span>. The velocity is parallel transported along the path and an ideal accelerometer reads zero. A sufficiently short timelike geodesic locally maximizes proper time. Stationarity of a long trajectory does not by itself ensure a global maximum.</p><p><b>(d)</b> With electromagnetic tensor <span class=\"fl-inline\">F^\\mu{}_\\nu</span> in the convention of the relativistic Lorentz force, the equation is <span class=\"fl-inline\">mDu^\\mu/D\\tau=qF^\\mu{}_\\nu u^\\nu</span>. A nonzero right side produces proper acceleration, so the path then departs from a geodesic.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent metric signatures, curvature-sign conventions, tetrad language, or a variational geodesic derivation is acceptable when every convention is declared and observable predictions agree. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using an external embedding as the definition of intrinsic curvature, treating the equivalence principle as global, confusing coordinate time with proper time, calling every geodesic globally longest, assigning proper time to light, or replacing the stress-energy source by mass density in all regimes. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-18": {
  "page": 45,
  "why": "<p><b>(a)</b> Assume <span class=\"fl-inline\">|\\Phi|/c^2\\ll1</span> and <span class=\"fl-inline\">v/c\\ll1</span>. To the required order <span class=\"fl-inline\">dt/d\\tau\\simeq1</span> and the temporal tangent <span class=\"fl-inline\">u^0\\simeq c</span> dominates the spatial components. Staticity removes metric time derivatives.</p><p><b>(b)</b> The connection formula leaves the derivative of the time-time metric component. Using <span class=\"fl-inline\">g^{ij}\\simeq-\\delta^{ij}</span>,</p><span class=\"fl-display\">\\Gamma^i_{00}=-\\tfrac12g^{ij}\\partial_jg_{00}\\simeq\\frac{\\partial_i\\Phi}{c^2}.</span><p>The two sign changes are essential for inward attraction.</p><p><b>(c)</b> The leading spatial geodesic equation is <span class=\"fl-inline\">d^2x^i/dt^2\\simeq-c^2\\Gamma^i_{00}</span>. Hence</p><span class=\"fl-display\">\\frac{d^2\\mathbf x}{dt^2}\\simeq-\\nabla\\Phi.</span><p>For <span class=\"fl-inline\">\\Phi=-GM/r</span> this points inward. The test mass cancels from the variational equation, so the same initial data give the same trajectory.</p><p><b>(d)</b> At higher speed the spatial products <span class=\"fl-inline\">\\Gamma^i_{jk}u^ju^k</span> may be comparable with the temporal term. The relation between coordinate and proper time must also be kept, including its variation along the path. For light the timelike proper-time parametrization itself is unavailable.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent metric signatures, curvature-sign conventions, tetrad language, or a variational geodesic derivation is acceptable when every convention is declared and observable predictions agree. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using an external embedding as the definition of intrinsic curvature, treating the equivalence principle as global, confusing coordinate time with proper time, calling every geodesic globally longest, assigning proper time to light, or replacing the stress-energy source by mass density in all regimes. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-19": {
  "page": 46,
  "why": "<p><b>(a)</b> A scalar gives only one contraction. The stress-energy tensor also specifies energy and momentum flux, pressure and directional stresses. A rest-mass scalar cannot encode the full tensor source or determine all the metric degrees of freedom of general relativity.</p><p><b>(b)</b> Define <span class=\"fl-inline\">G_{\\mu\\nu}=R_{\\mu\\nu}-g_{\\mu\\nu}R/2</span>. The field equation reads</p><span class=\"fl-display\">G_{\\mu\\nu}+\\Lambda g_{\\mu\\nu}=\\frac{8\\pi G}{c^4}T_{\\mu\\nu}.</span><p>The contracted Bianchi identity gives <span class=\"fl-inline\">\\nabla^\\mu G_{\\mu\\nu}=0</span>. Metric compatibility and constant <span class=\"fl-inline\">\\Lambda</span> make the other geometric term divergence-free. Thus <span class=\"fl-inline\">\\nabla^\\mu T_{\\mu\\nu}=0</span>.</p><p><b>(c)</b> Electromagnetic radiation carries energy and momentum even with zero rest mass. Its stress-energy tensor is traceless but can be nonzero. At <span class=\"fl-inline\">\\Lambda=0</span> the traced equation can give <span class=\"fl-inline\">R=0</span> in such a region while the full tensor equation still predicts curvature.</p><p><b>(d)</b> Trace reversal gives <span class=\"fl-inline\">R_{00}=8\\pi G(T_{00}-g_{00}T/2)/c^4</span>. With <span class=\"fl-inline\">(+---)</span>, <span class=\"fl-inline\">T_{00}\\simeq T\\simeq\\rho c^2</span> and <span class=\"fl-inline\">g_{00}\\simeq1</span>. Hence <span class=\"fl-inline\">R_{00}\\simeq4\\pi G\\rho/c^2</span>. In the same approximation <span class=\"fl-inline\">R_{00}\\simeq\\partial_i\\Gamma^i_{00}\\simeq\\nabla^2\\Phi/c^2</span>. Equating these gives</p><span class=\"fl-display\">\\nabla^2\\Phi=4\\pi G\\rho.</span>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent metric signatures, curvature-sign conventions, tetrad language, or a variational geodesic derivation is acceptable when every convention is declared and observable predictions agree. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using an external embedding as the definition of intrinsic curvature, treating the equivalence principle as global, confusing coordinate time with proper time, calling every geodesic globally longest, assigning proper time to light, or replacing the stress-energy source by mass density in all regimes. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-20": {
  "page": 46,
  "why": "<p><b>(a)</b> Einstein's field equation relates the spacetime metric to stress-energy. The geodesic equation, once a metric is specified, determines a test particle's worldline from an initial event and velocity. The source of the field and the small probe have different roles in this approximation.</p><p><b>(b)</b> Choose initial geometry and matter data satisfying the gravitational constraints, suitable coordinate conditions and appropriate boundary data. Evolve the metric and the matter equations together. From the resulting metric and its first derivatives compute the connection, then integrate the probe equation</p><span class=\"fl-display\">\\frac{du^\\mu}{d\\tau}=-\\Gamma^\\mu_{\\alpha\\beta}u^\\alpha u^\\beta.</span><p><b>(c)</b> The geometry already supplies the gravitational motion of the free probe. In a weak field the equation reduces to <span class=\"fl-inline\">\\ddot{\\mathbf x}=-\\nabla\\Phi</span>. Adding a separate inverse-square attraction for the same source would count its leading effect twice. A real thrust or electromagnetic force is a separate physical interaction.</p><p><b>(d)</b> If the probe significantly perturbs the geometry, its own stress-energy must be included. Radiation reaction can accumulate over many orbits even at small mass ratio. Spin, finite size and tidal deformation can also matter when the required accuracy resolves departures from point-particle motion.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent metric signatures, curvature-sign conventions, tetrad language, or a variational geodesic derivation is acceptable when every convention is declared and observable predictions agree. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using an external embedding as the definition of intrinsic curvature, treating the equivalence principle as global, confusing coordinate time with proper time, calling every geodesic globally longest, assigning proper time to light, or replacing the stress-energy source by mass density in all regimes. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 }
});
