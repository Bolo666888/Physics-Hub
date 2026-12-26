Feynman.add('1-19', 'lessons', [
 {
  "id": "1",
  "title": "Properties of the center of mass",
  "page": 5,
  "groups": [
   {
    "body": "<p>For discrete particles,</p><span class=\"fl-display\">\\mathbf R_{\\mathrm{CM}}=\\frac1M\\sum_i m_i\\mathbf r_i,\\quad M=\\sum_i m_i</span><p>For a continuous body,</p><span class=\"fl-display\">\\mathbf R_{\\mathrm{CM}}=\\frac1M\\int\\mathbf r\\,dm</span><p>In components,</p><span class=\"fl-display\">X=\\frac1M\\int x\\,dm,\\quad Y=\\frac1M\\int y\\,dm,\\quad Z=\\frac1M\\int z\\,dm</span><p>Positive masses make each coordinate a weighted average. Consequently <i>X</i> must lie between the minimum and maximum <i>x</i>-coordinates occupied by mass, and similarly for <i>Y</i> and <i>Z</i>. The point need not lie within the material: the center of a ring is empty.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-19T-06-13.webp\" alt=\"2m 4m · Balance requires equal and opposite moments about the support\"></button><figcaption>An irregular lamina balances only when its center of mass lies vertically above the support.</figcaption></figure>",
    "heading": "The definition as a mass first moment",
    "major": true
   },
   {
    "body": "<p>Masses <i>2.0</i>, <i>3.0</i>, and <i>5.0 kg</i> are at <i>(0,0)</i>, <i>(4.0,0)</i>, and <i>(0,3.0) m</i>. Total mass is <i>10.0 kg</i>, so</p><span class=\"fl-display\">X=\\frac{3(4.0)}{10}=1.20\\ \\mathrm m,\\quad Y=\\frac{5(3.0)}{10}=1.50\\ \\mathrm m</span><p>The answer lies inside the triangle and is pulled toward the heaviest mass. An unweighted coordinate average would give <i>(1.33,1.00) m</i>, which ignores mass and is wrong.</p>",
    "heading": "Worked example 1 - Three point masses",
    "kind": "example"
   },
   {
    "body": "<p>Partition a body into subsystems labeled <i>A,B,..</i> Let subsystem <i>A</i> have mass <i>M<sub>A</sub></i> and center <b><i>R</i></b><i><sub>A</sub></i>. Since</p><span class=\"fl-display\">\\sum_{i\\in A}m_i\\mathbf r_i=M_A\\mathbf R_A</span><p>the full center is</p><span class=\"fl-display\">\\mathbf R_{\\mathrm{CM}}=\\frac{\\sum_A M_A\\mathbf R_A}{\\sum_A M_A}</span><p>Each subsystem may therefore be replaced, for center-of-mass calculation only, by a point mass at its own center. This hierarchical property is powerful: find centers of simple components, then average those centers using component masses.</p>",
    "heading": "The grouping theorem",
    "major": true
   },
   {
    "body": "<p>A uniform <i>4.0 kg</i>, <i>2.0 m</i> rod extends from <i>x=0</i> to <i>2.0 m</i>. A <i>2.0 kg</i> point mass is attached at <i>x=2.0 m</i>. The rod center is <i>x=1.0 m</i>. Grouping gives</p><span class=\"fl-display\">X=\\frac{(4.0)(1.0)+(2.0)(2.0)}{6.0}\\approx1.33\\ \\mathrm m</span><p>Replacing the rod by a point at <i>1.0 m</i> is valid for finding the combined center, but not for finding the rod's moment of inertia about an arbitrary axis. Grouping preserves first moments, not every higher moment.</p>",
    "heading": "Worked example 2 - Composite rod with an attached mass",
    "kind": "example"
   },
   {
    "body": "<p>If a mass distribution is unchanged by reflection across a plane, its center of mass lies in that plane. Contributions at <i>+x</i> and <i>-x</i> have equal mass and cancel in the <i>x</i>-first moment. Two independent mirror planes locate the center on their intersection; three locate a point. Rotational symmetry places the center on the symmetry axis.</p><p>Symmetry applies to the mass distribution, not merely the outline. A circular disk with nonuniform density need not have its center of mass at the geometric center. A missing piece breaks symmetry. Before invoking symmetry, ask whether reflecting both shape and density leaves the body unchanged.</p><p>For a uniform straight rod, center is the midpoint. For a uniform rectangular plate, it is the geometric center. For a uniform ring, sphere, or disk, it is at the geometric center. For a hemisphere, symmetry fixes the center somewhere on the symmetry axis but does not determine the axial coordinate.</p>",
    "heading": "Symmetry as a theorem, not a guess",
    "major": true
   },
   {
    "body": "<p>A circular lamina has density increasing from left to right. Does circular shape force the center of mass to the geometric center?</p>",
    "heading": "Concept check 1",
    "kind": "check",
    "answer": "<p>No. Pair each small patch on the left with its mirror image on the right. The two patches are equally far from the center, but the right patch contributes more mass at that distance. Their mass-weighted positions therefore shift the center of mass to the right.</p>"
   },
   {
    "body": "<p>The center of mass depends only on mass distribution. The center of gravity is the effective point through which total gravitational force acts for torque calculations. In a uniform gravitational field,</p><span class=\"fl-display\">\\mathbf F_i=m_i\\mathbf g</span><p>has the same <b><i>g</i></b> for every particle. Total gravitational torque about the origin is</p><span class=\"fl-display\">\\sum_i \\mathbf r_i\\times m_i\\mathbf g=M\\mathbf R_{\\mathrm{CM}}\\times\\mathbf g</span><p>so center of gravity coincides with center of mass.</p><p>In a noticeably nonuniform field, different portions feel different <b><i>g</i></b>. Then the effective gravitational line of action can differ from the center of mass and can change with orientation. Ordinary laboratory objects near Earth's surface are small compared with Earth's radius, so uniform-field coincidence is an excellent approximation.</p>",
    "heading": "Center of mass versus center of gravity",
    "major": true
   },
   {
    "body": "<p>An object resting on a horizontal base is statically stable only while the vertical line through its center of mass falls within the support polygon. If the line reaches an edge, the normal force can act at that edge. Beyond it, gravity produces an overturning torque and the object tips. A lower center of mass does not by itself guarantee stability; base width and the direction of applied acceleration also matter.</p><p>In an accelerating vehicle frame, one can introduce a fictitious force <i>-M</i><b><i>a</i></b><i><sub>frame</sub></i> acting at the center of mass. The effective gravity direction combines <b><i>g</i></b> and <i>-</i><b><i>a</i></b><i><sub>frame</sub></i>. This is why a tall load may tip during horizontal acceleration even on a level floor.</p>",
    "heading": "Worked example 3 - Stability on a support",
    "kind": "example"
   },
   {
    "body": "<p>The mass-weighted position is defined in every Cartesian frame. The familiar equation <span class=\"fl-inline\">M\\mathbf a_{\\rm CM}=\\mathbf F_{\\rm ext}</span> uses inertial acceleration. A frame translating with acceleration <span class=\"fl-inline\">\\mathbf A</span> adds a fictitious force <span class=\"fl-inline\">-m_i\\mathbf A</span> to each particle. The sum is <span class=\"fl-inline\">-M\\mathbf A</span> and its torque about the center of mass vanishes, just as for uniform gravity.</p><p>Consider instead axes rotating at constant <span class=\"fl-inline\">\\boldsymbol\\Omega</span> about a fixed origin. Let <span class=\"fl-inline\">\\mathbf v'_i</span> be the velocity relative to those axes. The Coriolis force is linear in velocity, so we can sum it using <span class=\"fl-inline\">\\sum_i m_i\\mathbf v'_i=M\\mathbf V'_{\\rm CM}</span>.</p><span class=\"fl-display\">\\sum_i\\mathbf F_{{\\rm Cor},i}=-2M\\boldsymbol\\Omega\\times\\mathbf V'_{\\rm CM}.</span><p>The centrifugal force is linear in position. Its sum is</p><span class=\"fl-display\">\\sum_i\\mathbf F_{{\\rm cf},i}=-M\\boldsymbol\\Omega\\times(\\boldsymbol\\Omega\\times\\mathbf R_{\\rm CM}).</span><p>These sums suffice for translational motion. Calculating <b>torque</b> still requires the separate lever arms. Forces can cancel in the sum and produce a couple.</p><p>Now choose a translating, nonrotating frame whose origin follows the center of mass. The origin may accelerate, but the axes remain parallel to inertial directions. Define relative positions and velocities by</p><span class=\"fl-display\">\\boldsymbol\\rho_i=\\mathbf r_i-\\mathbf R_{\\mathrm{CM}},\\quad \\mathbf u_i=\\mathbf v_i-\\mathbf V_{\\mathrm{CM}}</span><p>The angular momentum about that moving origin is</p><span class=\"fl-display\">\\mathbf L_{\\mathrm{CM}}=\\sum_i\\boldsymbol\\rho_i\\times m_i\\mathbf u_i</span><p>Differentiate along the fixed directions. Every term <span class=\"fl-inline\">\\mathbf u_i\\times m_i\\mathbf u_i</span> vanishes, leaving</p><span class=\"fl-display\">\\frac{d\\mathbf L_{\\mathrm{CM}}}{dt}=\\sum_i\\boldsymbol\\rho_i\\times m_i(\\mathbf a_i-\\mathbf a_{\\mathrm{CM}})</span><p>The part containing the origin acceleration is</p><span class=\"fl-display\">-\\left(\\sum_i m_i\\boldsymbol\\rho_i\\right)\\times\\mathbf a_{\\mathrm{CM}}=0</span><p>The sum in parentheses vanishes by definition of the center of mass. If internal forces occur in equal, opposite and collinear pairs, the torques within each pair cancel. With no unresolved internal couple, we obtain</p><span class=\"fl-display\">\\boldsymbol\\tau_{\\mathrm{ext,CM}}=\\frac{d\\mathbf L_{\\mathrm{CM}}}{dt}</span><p>Thus the torque law is valid about a fixed inertial origin and also about the accelerating center of mass. The qualification about fixed axis directions matters. If the coordinate axes rotate as well as translate, the rotating basis introduces an additional transport term. Translation of the origin to the center and rotation of the axes are different operations.</p>",
    "heading": "Center of mass in an accelerating coordinate system",
    "major": true
   },
   {
    "body": "<p>A projectile's center of mass accelerates under gravity while fragments rotate about that center. May torque about the moving center still be equated with the inertial derivative of center-relative angular momentum?</p>",
    "heading": "Concept check 1A",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Yes, provided the axes retain inertial directions and all fragments are included in the system. The mass-weighted acceleration correction vanishes about the center of mass. External gravitational torque about the center is also zero in a uniform field, although gravity accelerates the center itself.</p>"
   },
   {
    "heading": "Worked example - Two sliding masses and a couple",
    "kind": "example",
    "body": "<p>Two equal masses <span class=\"fl-inline\">m</span> slide outward at speed <span class=\"fl-inline\">u</span> along opposite spokes on a platform rotating at constant <span class=\"fl-inline\">\\Omega</span> about <span class=\"fl-inline\">+z</span>. At one instant they are at <span class=\"fl-inline\">x=\\pm r</span>. Find the net Coriolis force and its torque about the center in the rotating frame.</p><p><b>Solution.</b> At <span class=\"fl-inline\">+r</span> the velocity relative to the platform is <span class=\"fl-inline\">u\\hat{\\mathbf x}</span>, so the Coriolis force points along <span class=\"fl-inline\">-y</span>. The other mass has the opposite velocity and opposite force. Their sum vanishes. Both torques point along <span class=\"fl-inline\">-z</span> because both the lever arm and force change sign.</p><span class=\"fl-display\">\\tau_{{\\rm Cor},z}=2r(-2m\\Omega u)=-4m\\Omega ru.</span><p>The guide forces must supply the opposite torque to hold the masses on the spokes. In the inertial frame this agrees with <span class=\"fl-inline\">d(2mr^2\\Omega)/dt=4m\\Omega ru</span>.</p>"
   },
   {
    "heading": "Self-check - Reversing the radial motion",
    "kind": "check",
    "body": "<p>At the same radius, both masses now slide inward with speed <span class=\"fl-inline\">u</span>. What changes in the net Coriolis force, the torque from the guides and the inertial angular momentum?</p>",
    "answer": "<p>Reversing both velocities still gives zero total Coriolis force. The guides now apply torque <span class=\"fl-inline\">-4m\\Omega ru</span> about <span class=\"fl-inline\">z</span>. At this instant <span class=\"fl-inline\">L_z=2mr^2\\Omega</span> is unchanged from the outward case at the same radius, but <span class=\"fl-inline\">dL_z/dt</span> has changed sign.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Locating the center of mass",
  "page": 9,
  "groups": [
   {
    "body": "<p>The integral</p><span class=\"fl-display\">\\mathbf R_{\\mathrm{CM}}=\\frac1M\\int\\mathbf r\\,dm</span><p>becomes useful only after expressing <i>dm</i> in geometric variables:</p><span class=\"fl-display\">dm=\\lambda\\,ds,\\quad dm=\\sigma\\,dA,\\quad dm=\\rho\\,dV</span><p>For uniform density, the constant cancels between numerator and denominator. The center of mass then equals the geometric centroid of the line, area, or volume. With nonuniform density, retain the density function inside both integrals.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-19T-10-16.webp\" alt=\"density varies along the object · Integrals replace sums for a continuous mass distribution\"></button><figcaption>A lamina is divided into strips labeled by position, area, density, and differential mass.</figcaption></figure><p>A good element choice makes one coordinate constant over the element. Vertical strips simplify <i>X</i>; horizontal strips simplify <i>Y</i>. Polar sectors or rings suit circular geometry. Symmetry should eliminate coordinates before integration.</p>",
    "heading": "Choosing the correct mass element",
    "major": true
   },
   {
    "body": "<p>A rod occupies <span class=\"fl-inline\">0\\le x\\le L</span> and has line density <span class=\"fl-inline\">\\lambda(x)=\\lambda_0(1+x/L)</span>. Where is its mass center?</p><p><b>Solution.</b> A segment <span class=\"fl-inline\">dx</span> carries mass <span class=\"fl-inline\">\\lambda(x)\\,dx</span>. The mass and the first moment use the same element, with an extra factor <span class=\"fl-inline\">x</span> in the moment.</p><span class=\"fl-display\">M=\\int_0^L\\lambda_0\\left(1+\\frac xL\\right)dx=\\frac32\\lambda_0L</span><span class=\"fl-display\">\\int_0^Lx\\,dm=\\lambda_0\\int_0^Lx\\left(1+\\frac xL\\right)dx=\\lambda_0L^2\\left(\\frac12+\\frac13\\right)=\\frac56\\lambda_0L^2</span><p>Divide by the actual mass, which exceeds the mass <span class=\"fl-inline\">\\lambda_0L</span> of a rod at the density of its left end.</p><span class=\"fl-display\">X=\\frac{(5/6)\\lambda_0L^2}{(3/2)\\lambda_0L}=\\frac59L</span><p>A separate check splits the profile into a uniform part of mass <span class=\"fl-inline\">\\lambda_0L</span> at <span class=\"fl-inline\">L/2</span> and a linearly increasing part of half that mass at <span class=\"fl-inline\">2L/3</span>. Their weighted average also gives <span class=\"fl-inline\">5L/9</span>, to the right of the midpoint.</p>",
    "heading": "Worked example 4 - Rod with linearly increasing density",
    "kind": "example"
   },
   {
    "body": "<p>For a uniform lamina made of simple regions,</p><span class=\"fl-display\">\\mathbf R=\\frac{\\sum_j A_j\\mathbf R_j}{\\sum_j A_j}</span><p>If all pieces share thickness and density, area weights replace mass weights. A hole can be represented by negative area or negative mass. \"Negative mass\" is only algebraic bookkeeping: subtract the first moment and mass of material that would have occupied the hole.</p>",
    "heading": "Composite shapes and negative mass bookkeeping",
    "major": true
   },
   {
    "body": "<p>A uniform <span class=\"fl-inline\">6a</span> by <span class=\"fl-inline\">4a</span> rectangle is centered at the origin. A circular hole of radius <span class=\"fl-inline\">a</span> is centered at <span class=\"fl-inline\">(2a,0)</span>. Find both center coordinates of the cut plate.</p><p><b>Solution.</b> Reflection across the <span class=\"fl-inline\">x</span> axis still pairs equal masses above and below it, so <span class=\"fl-inline\">Y=0</span>. Uniform density cancels in the ratio for <span class=\"fl-inline\">X</span>. Subtract the area of the hole from the total area, and subtract its moment from the original zero moment.</p><span class=\"fl-display\">X=\\frac{(24a^2)(0)-(\\pi a^2)(2a)}{24a^2-\\pi a^2}=-\\frac{2\\pi}{24-\\pi}a</span><p>The shift is about <span class=\"fl-inline\">-0.301a</span>. Check by restoring the missing piece. The moment of the remaining plate, <span class=\"fl-inline\">(24-\\pi)a^2X</span>, must cancel the positive moment <span class=\"fl-inline\">2\\pi a^3</span> of the inserted circle.</p>",
    "heading": "Worked example 5 - Rectangle with an off-center circular hole",
    "kind": "example"
   },
   {
    "body": "<p>Take a triangle with vertices <span class=\"fl-inline\">(0,0)</span>, <span class=\"fl-inline\">(B,0)</span> and <span class=\"fl-inline\">(u,H)</span>. A horizontal strip at height <span class=\"fl-inline\">y</span> runs between the two sloping sides. Its ends are</p><span class=\"fl-display\">x_L=u\\frac yH,\\qquad x_R=B+(u-B)\\frac yH.</span><p>Their difference is independent of the apex offset <span class=\"fl-inline\">u</span>. Multiplying that width by <span class=\"fl-inline\">dy</span> gives</p><span class=\"fl-display\">dA=B\\left(1-\\frac yH\\right)dy</span><p>The area is <span class=\"fl-inline\">BH/2</span>. To find the height of the centroid, weight every strip by <span class=\"fl-inline\">y</span>. The integral contains <span class=\"fl-inline\">H^2/2-H^2/3=H^2/6</span> after factoring out <span class=\"fl-inline\">B</span>.</p><span class=\"fl-display\">\\bar y=\\frac1A\\int_0^H y\\,dA=\\frac1{BH/2}\\int_0^H yB\\left(1-\\frac yH\\right)dy=\\frac H3</span><p>This gives the perpendicular distance above the base. To locate the point horizontally too, follow the midpoints of the strips.</p><span class=\"fl-display\">x_{\\rm mid}(y)=\\frac B2+\\left(u-\\frac B2\\right)\\frac yH</span><p>This linear function traces the median from the base midpoint to the apex. Its area-weighted average is its value at the average height <span class=\"fl-inline\">H/3</span>.</p><span class=\"fl-display\">(\\bar x,\\bar y)=\\left(\\frac{B+u}{3},\\frac H3\\right)</span><p>The centroid lies two-thirds of the way from the vertex down the median. It falls on the altitude from that vertex only if <span class=\"fl-inline\">u=B/2</span>. Relabeling the vertices gives the same point on all three medians.</p>",
    "heading": "A triangle's centroid",
    "major": true
   },
   {
    "body": "<p>Two triangular panels share a vertical base of length <span class=\"fl-inline\">B</span> at <span class=\"fl-inline\">x=0</span>. Their opposite vertices lie at <span class=\"fl-inline\">x=-d</span> and <span class=\"fl-inline\">x=2d</span>. The left panel has uniform surface density <span class=\"fl-inline\">6\\sigma</span> and the right has uniform surface density <span class=\"fl-inline\">\\sigma</span>. Find the horizontal center of the assembled sign.</p><p><b>Solution.</b> The base is vertical, so the perpendicular heights are <span class=\"fl-inline\">d</span> and <span class=\"fl-inline\">2d</span>. Let <span class=\"fl-inline\">A=Bd</span> be the area of the right panel. The left has half that area. The masses are</p><span class=\"fl-display\">M_L=6\\sigma(A/2)=3\\sigma A,\\qquad M_R=\\sigma A.</span><p>Each horizontal centroid coordinate is one-third of the signed perpendicular distance from the common base to the opposite vertex. Thus <span class=\"fl-inline\">X_L=-d/3</span> and <span class=\"fl-inline\">X_R=2d/3</span>. Cancel the common density factor <span class=\"fl-inline\">\\sigma</span> from the mass-weighted average.</p><span class=\"fl-display\">X=\\frac{3A(-d/3)+A(2d/3)}{4A}=-\\frac d{12}</span><p>The left panel has half the area but three times the mass. Its moment outweighs the positive moment of the right panel, placing the center slightly to the left of the seam.</p>",
    "heading": "Worked example 6 - Composite triangular sign",
    "kind": "example"
   },
   {
    "body": "<p>Pappus's two centroid theorems answer different questions about a full revolution. Take a simple plane curve and a coplanar axis. Let the curve stay to one side of that axis, allowing endpoints on it. A short length <span class=\"fl-inline\">ds</span> at distance <span class=\"fl-inline\">r</span> sweeps a band of area <span class=\"fl-inline\">2\\pi r\\,ds</span>. If <span class=\"fl-inline\">s</span> is the total length, the mean radius of the uniform wire is</p><span class=\"fl-display\">d=\\frac{1}{s}\\int r\\,ds.</span><p>Multiplying by <span class=\"fl-inline\">2\\pi s</span> gives the first theorem, for the surface swept by the wire.</p><span class=\"fl-display\">S=(2\\pi d)s</span><p>For the second theorem replace the wire by a filled plane region of area <span class=\"fl-inline\">A</span> on one side of the axis. A boundary may touch the axis. A small area <span class=\"fl-inline\">dA</span> sweeps volume <span class=\"fl-inline\">2\\pi r\\,dA</span>. The distance of the area centroid from the axis is now</p><span class=\"fl-display\">d=\\frac{1}{A}\\int r\\,dA.</span><p>The volume is the generating area times the distance traveled by its centroid.</p><span class=\"fl-display\">V=(2\\pi d)A</span><p>A full disk turned about a diameter shows the risk of crossing the axis. The signed first moment vanishes, while using absolute radii counts the same sphere twice. Either semicircle by itself sweeps the volume once.</p>",
    "heading": "Pappus's centroid theorems",
    "major": true
   },
   {
    "body": "<p>A circle of radius <span class=\"fl-inline\">a</span> has its center a distance <span class=\"fl-inline\">R&gt;a</span> from a coplanar axis. Find the volume and exterior area of the torus swept out by its filled interior and boundary.</p><p><b>Solution.</b> Symmetry puts both the area centroid and the wire centroid at the circle's center. Each travels <span class=\"fl-inline\">2\\pi R</span>. For the volume use the disk area <span class=\"fl-inline\">\\pi a^2</span>.</p><span class=\"fl-display\">V=(2\\pi R)(\\pi a^2)=2\\pi^2Ra^2</span><p>For the surface use the circumference <span class=\"fl-inline\">2\\pi a</span>.</p><span class=\"fl-display\">S=(2\\pi R)(2\\pi a)=4\\pi^2Ra</span><p>The ratio <span class=\"fl-inline\">S/V=2/a</span> agrees with the lateral area per volume of a long straight cylinder of radius <span class=\"fl-inline\">a</span>. The restriction <span class=\"fl-inline\">R&gt;a</span> keeps the rotation axis outside the generating disk.</p>",
    "heading": "Worked example 7 - Torus volume and surface area",
    "kind": "example"
   },
   {
    "body": "<p>A semicircular area of radius <i>a</i> has centroid on its symmetry axis. Let its distance from the diameter be <i>ȳ</i>. Revolve the semicircle about its diameter. It generates a sphere of volume <i>4π a<sup>3</sup>/3</i>. The semicircle area is <i>π a<sup>2</sup>/2</i>, so Pappus's volume theorem gives</p><span class=\"fl-display\">\\frac43\\pi a^3=(2\\pi\\bar y)\\left(\\frac12\\pi a^2\\right)</span><p>Therefore</p><span class=\"fl-display\">\\bar y=\\frac{4a}{3\\pi}</span><p>This is less than <i>a/2</i>, which is plausible because much of the area lies near the diameter.</p>",
    "heading": "Using Pappus in reverse: the semicircular lamina",
    "major": true
   },
   {
    "body": "<p>Where does the center of a semicircular wire of radius <span class=\"fl-inline\">a</span> lie compared with that of the filled semicircle?</p><p><b>Solution.</b> Reflecting the wire about its middle radius leaves it unchanged, so the center is somewhere on that radius. Revolving the arc about its diameter sweeps the sphere's surface. Use arc length <span class=\"fl-inline\">\\pi a</span> in the surface theorem.</p><span class=\"fl-display\">4\\pi a^2=(2\\pi\\bar y)(\\pi a),\\quad \\bar y=\\frac{2a}\\pi</span><p>A direct calculation uses <span class=\"fl-inline\">y=a\\sin\\phi</span> and <span class=\"fl-inline\">ds=a\\,d\\phi</span>.</p><span class=\"fl-display\">\\bar y_{\\rm wire}=\\frac{1}{\\pi a}\\int_0^\\pi a^2\\sin\\phi\\,d\\phi=\\frac{2a}{\\pi}.</span><p>The corresponding area centroid is at <span class=\"fl-inline\">4a/(3\\pi)</span>. The wire center is <span class=\"fl-inline\">3/2</span> times as far from the diameter because the plate also includes material at smaller radii.</p>",
    "heading": "Worked example 8 - Semicircular wire versus semicircular lamina",
    "kind": "example"
   },
   {
    "body": "<p>Why can the torus formulas use Pappus directly while revolving a full disk about one of its diameters cannot use the volume theorem in the same naive way?</p>",
    "heading": "Concept check 2",
    "kind": "check",
    "answer": "<p><b>Answer:</b> The torus axis is external and does not intersect the generating circle or area. A diameter crosses the disk and the swept differential volumes overlap; the simple centroid-path product condition is violated.</p>"
   },
   {
    "body": "<p>Hang a thin irregular plate from a low-friction pin and allow it to settle. The torque of the weight about the pin must vanish. In stable equilibrium the center of mass lies vertically below the pin. Trace the plumb line on the plate, then repeat with a second pin location that gives a different line in the plate's own coordinates.</p><p>Two nonparallel traces identify a candidate center. A third trace tests that result independently. Lines meeting near a right angle constrain the position much more tightly than nearly parallel lines. Finite pin diameter, sticking, air currents and line thickness all limit precision. A nonuniform but fixed density changes the true location, while the suspension method still works.</p><p>Balancing a solid on a point, a knife edge or a plane can locate a projection of its center. For a beam on two vertical supports at <span class=\"fl-inline\">x=0</span> and <span class=\"fl-inline\">x=L</span>, call the measured reactions <span class=\"fl-inline\">R_1,R_2</span>. With gravity the only other load, force and moment balance give</p><span class=\"fl-display\">R_1+R_2=Mg,\\qquad LR_2=MgX.</span><p>Eliminate the weight to get <span class=\"fl-inline\">X=LR_2/(R_1+R_2)</span>. A heavier reading on the right support places the center closer to that end. Measuring in another orientation can supply another coordinate.</p>",
    "heading": "Experimental methods for locating a center of mass",
    "major": true
   },
   {
    "body": "<p>Three plumb lines from different suspension points form a small triangle instead of passing through one exact point. Does this disprove the center-of-mass model? Why was the third line useful?</p>",
    "heading": "Concept check 3",
    "kind": "check",
    "answer": "<p>Two nonparallel straight lines always intersect, even if one was traced inaccurately. The third line checks whether that crossing is consistent with another suspension. If the three uncertainty bands overlap, report the common region. If they miss by much more than the line widths, check for a sticking pin, a flexible plate or a shifting load.</p>"
   },
   {
    "heading": "Self-check · Remaking the triangular sign",
    "kind": "check",
    "body": "<p>Suppose both panels in Example 6 are cut from the same uniform sheet. The common base and both vertex positions are unchanged. On which side of the seam is the new center? What density ratio would put it right on the seam?</p>",
    "answer": "<p>With equal densities the smaller left area carries half the mass of the right. In units of the left panel's mass,</p><span class=\"fl-display\">X=\\frac{(-d/3)+2(2d/3)}{1+2}=\\frac d3.</span><p>The center is now on the right. For zero total moment the left mass must be twice the right mass because its lever arm is half as long.</p><span class=\"fl-display\">\\frac{M_L}{M_R}=\\frac{\\sigma_L}{2\\sigma_R}=2</span><p>That requires <span class=\"fl-inline\">\\sigma_L/\\sigma_R=4</span>. The original ratio of six explains why Example 6 gave a negative coordinate.</p>"
   },
   {
    "heading": "Worked example · Choosing the suspension points",
    "kind": "example",
    "body": "<p>One plumb line is drawn correctly. A second trace is parallel to its intended line but shifted sideways by <span class=\"fl-inline\">1.0\\,\\mathrm{mm}</span>, measured perpendicular to the trace. How far does the apparent center move if the lines were meant to intersect at <span class=\"fl-inline\">10^\\circ</span>? What if the angle were <span class=\"fl-inline\">90^\\circ</span>?</p><p><b>Solution.</b> Put the first trace along the <span class=\"fl-inline\">x</span> axis with the true center at zero. A unit normal to the intended second line is <span class=\"fl-inline\">(-\\sin\\phi,\\cos\\phi)</span>. Shifting it by a signed normal distance <span class=\"fl-inline\">\\delta</span> gives</p><span class=\"fl-display\">-x\\sin\\phi+y\\cos\\phi=\\delta.</span><p>The apparent intersection still has <span class=\"fl-inline\">y=0</span>, so</p><span class=\"fl-display\">|\\Delta x|=\\frac{|\\delta|}{|\\sin\\phi|}.</span><p>The error is about <span class=\"fl-inline\">5.76\\,\\mathrm{mm}</span> at <span class=\"fl-inline\">10^\\circ</span> and <span class=\"fl-inline\">1.0\\,\\mathrm{mm}</span> at <span class=\"fl-inline\">90^\\circ</span>. Almost parallel lines give a visually precise crossing that is sensitive to a very small tracing error.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Finding the moment of inertia",
  "page": 14,
  "groups": [
   {
    "body": "<p>For particles, moment of inertia about a specified axis is</p><span class=\"fl-display\">I=\\sum_i m_ir_{\\perp i}^2</span><p>For a continuous body,</p><span class=\"fl-display\">I=\\int r_\\perp^2\\,dm</span><p>The distance is the shortest perpendicular distance to the axis, not necessarily the distance to the origin. About the <i>z</i>-axis,</p><span class=\"fl-display\">r_\\perp^2=x^2+y^2,\\quad I_z=\\int(x^2+y^2)\\,dm</span><p>About the <i>x</i>-axis, <i>I<sub>x</sub>=∫(y<sup>2</sup>+z<sup>2</sup>) dm</i>. The same body has different moments about different axes. Translating or rotating an axis can change every perpendicular distance.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-19T-15-15.webp\" alt=\"ring disk rod sphere · Moment of inertia depends on how mass lies relative to the chosen axis\"></button><figcaption>Mass elements emphasize squared perpendicular distance to a named rotation axis.</figcaption></figure><p>The quadratic weight has immediate consequences. If equal masses are moved from radius <i>r</i> to <i>2r</i>, their inertia contribution quadruples. A light rim can matter more than a dense hub. Total mass and center of mass do not determine <i>I</i>: two bodies may share both yet distribute mass differently.</p>",
    "heading": "Definition and axis dependence",
    "major": true
   },
   {
    "body": "<p>Four point masses <span class=\"fl-inline\">m</span> occupy the corners <span class=\"fl-inline\">(\\pm a,\\pm b)</span> of a rectangle in the plane <span class=\"fl-inline\">z=0</span>. Find the moments about the three coordinate axes through the center.</p><p><b>Solution.</b> For the normal axis every mass lies a distance <span class=\"fl-inline\">\\sqrt{a^2+b^2}</span> from the line. Square that distance before summing.</p><span class=\"fl-display\">I_z=4m(a^2+b^2)</span><p>For the <span class=\"fl-inline\">x</span> axis the <span class=\"fl-inline\">x</span> coordinate places the foot of the perpendicular along the axis. Only <span class=\"fl-inline\">|y|=b</span> sets the distance.</p><span class=\"fl-display\">I_x=4mb^2</span><p>Exchanging the roles of the two coordinates gives the remaining moment and a check.</p><span class=\"fl-display\">I_y=4ma^2,\\qquad I_x+I_y=4m(a^2+b^2)=I_z.</span><p>If <span class=\"fl-inline\">b</span> tends to zero the points collapse onto the <span class=\"fl-inline\">x</span> axis. Its moment tends to zero as expected, while <span class=\"fl-inline\">I_z</span> and <span class=\"fl-inline\">I_y</span> become equal.</p>",
    "heading": "Worked example 9 - Four point masses on a rectangle",
    "kind": "example"
   },
   {
    "body": "<p>A rod of length <i>L</i> and mass <i>M</i> lies along <i>x∈[0,L]</i>, with axis perpendicular to the rod through <i>x=0</i>. Uniform linear density is <i>λ=M/L</i>, so</p><span class=\"fl-display\">I_{\\mathrm{end}}=\\int_0^L x^2\\lambda\\,dx=\\frac ML\\frac{L^3}3=\\frac13ML^2</span><p>The result is less than <i>ML<sup>2</sup></i>, the value if all mass sat at the far end, and greater than zero. Its units and limiting behavior are sensible.</p><p>About a perpendicular axis through the rod's center, integrate from <i>-L/2</i> to <i>L/2</i>:</p><span class=\"fl-display\">I_{\\mathrm{CM}}=\\frac ML\\int_{-L/2}^{L/2}x^2\\,dx=\\frac1{12}ML^2</span><p>The end-axis value is four times the center-axis value. The parallel-axis theorem will reproduce this relation without a second integral.</p>",
    "heading": "A uniform thin rod about an end",
    "major": true
   },
   {
    "body": "<p>A uniform thin rod extends from <span class=\"fl-inline\">x=0</span> to <span class=\"fl-inline\">L</span>. Find its inertia about a perpendicular axis through <span class=\"fl-inline\">x=L/4</span> by direct integration and by shifting the central axis.</p><p><b>Solution.</b> Each mass element has distance <span class=\"fl-inline\">|x-L/4|</span> from the new line. Multiply the square by <span class=\"fl-inline\">dm=(M/L)\\,dx</span>.</p><span class=\"fl-display\">I=\\frac ML\\int_0^L(x-L/4)^2\\,dx</span><p>Let <span class=\"fl-inline\">u=x-L/4</span>. The endpoints now have coordinates <span class=\"fl-inline\">-L/4</span> and <span class=\"fl-inline\">3L/4</span>. Evaluating the antiderivative gives</p><span class=\"fl-display\">I=\\frac{M}{3L}\\left[\\left(\\frac{3L}{4}\\right)^3-\\left(-\\frac L4\\right)^3\\right]</span><span class=\"fl-display\">=\\frac{27+1}{3\\cdot64}ML^2=\\frac7{48}ML^2.</span><p>For a second calculation the rod's center is at <span class=\"fl-inline\">L/2</span>, so the axis displacement from the center is <span class=\"fl-inline\">L/4</span>. The parallel-axis theorem gives</p><span class=\"fl-display\">I=I_{\\mathrm{CM}}+Md^2=\\frac1{12}ML^2+\\frac1{16}ML^2=\\frac7{48}ML^2</span><p>The result is between <span class=\"fl-inline\">ML^2/12</span> for the center and <span class=\"fl-inline\">ML^2/3</span> for the end. The longer segment contributes <span class=\"fl-inline\">27</span> times the moment of the short segment because its mass grows with length and its squared distances grow with length squared.</p>",
    "heading": "Worked example 10 - Rod about a point one quarter from an end",
    "kind": "example"
   },
   {
    "body": "<p>Every element of a thin ring about its central normal axis has distance <span class=\"fl-inline\">R</span>, so <span class=\"fl-inline\">R^2</span> factors out of the mass integral.</p><span class=\"fl-display\">I_{\\mathrm{ring}}=MR^2</span><p>Build a uniform filled disk from concentric rings. With <span class=\"fl-inline\">\\sigma=M/(\\pi R^2)</span> each annulus contributes <span class=\"fl-inline\">dm=2\\pi\\sigma r\\,dr</span>.</p><span class=\"fl-display\">I_{\\mathrm{disk}}=\\int_0^R r^2(2\\pi\\sigma r\\,dr)=2\\pi\\sigma\\frac{R^4}4=\\frac12MR^2</span><p>For a uniform annulus with inner radius <span class=\"fl-inline\">a</span> and outer radius <span class=\"fl-inline\">b</span> keep the same integrand, now over <span class=\"fl-inline\">a\\le r\\le b</span>. Its mass and inertia are</p><span class=\"fl-display\">M=\\pi\\sigma(b^2-a^2),\\qquad I=\\frac{\\pi\\sigma}{2}(b^4-a^4).</span><p>Factor <span class=\"fl-inline\">b^4-a^4=(b^2-a^2)(b^2+a^2)</span> and eliminate <span class=\"fl-inline\">\\sigma</span>.</p><span class=\"fl-display\">I_{\\mathrm{annulus}}=\\frac12M(a^2+b^2)</span><p>At <span class=\"fl-inline\">a=0</span> we recover the filled disk. The ratio <span class=\"fl-inline\">I/M</span> tends to <span class=\"fl-inline\">b^2</span> as the annulus narrows toward a ring. Stacking identical slices along the axis gives the same formulas for a uniform cylinder or cylindrical shell using its total mass, since axial position does not alter radius.</p>",
    "heading": "Ring, disk, and cylindrical shells",
    "major": true
   },
   {
    "body": "<p>A thin ring and a solid disk each have mass <span class=\"fl-inline\">4.0\\,\\mathrm{kg}</span> and radius <span class=\"fl-inline\">0.50\\,\\mathrm m</span>. What happens if the same net torque acts on each from rest about its central symmetry axis?</p><p><b>Solution.</b> The rim has a single radius, while the disk has mean squared radius <span class=\"fl-inline\">R^2/2</span>.</p><span class=\"fl-display\">I_{\\mathrm{ring}}=(4.0)(0.50)^2=1.00\\ \\mathrm{kg\\,m^2}</span><span class=\"fl-display\">I_{\\mathrm{disk}}=\\frac12(4.0)(0.50)^2=0.500\\ \\mathrm{kg\\,m^2}</span><p>At a net torque of <span class=\"fl-inline\">2.0\\,\\mathrm{N\\,m}</span>, <span class=\"fl-inline\">\\alpha=\\tau/I</span> gives <span class=\"fl-inline\">2.0\\,\\mathrm{rad\\,s^{-2}}</span> for the ring and <span class=\"fl-inline\">4.0\\,\\mathrm{rad\\,s^{-2}}</span> for the disk. After one second both have received <span class=\"fl-inline\">2.0\\,\\mathrm{kg\\,m^2\\,s^{-1}}</span> of angular momentum, but the disk is spinning twice as fast.</p><p>At the same angular speed instead, <span class=\"fl-inline\">L=I\\omega</span> and <span class=\"fl-inline\">K=I\\omega^2/2</span> would both be twice as large for the ring. These comparisons hold different quantities fixed.</p>",
    "heading": "Worked example 11 - Same mass and radius, different response",
    "kind": "example"
   },
   {
    "body": "<p>Let a body have center of mass at the origin of coordinates <i>(x',y',z')</i>. Consider an axis parallel to the <i>z'</i>-axis, displaced by vector <i>(a,b)</i> in the perpendicular plane. Squared distance from the displaced axis is</p><span class=\"fl-display\">(x'-a)^2+(y'-b)^2=(x')^2+(y')^2+a^2+b^2-2ax'-2by'</span><p>Integrating,</p><span class=\"fl-display\">I=I_{\\mathrm{CM}}+M(a^2+b^2)-2a\\int x'\\,dm-2b\\int y'\\,dm</span><p>The first moments about the center of mass vanish, leaving</p><span class=\"fl-display\">I=I_{\\mathrm{CM}}+Md^2</span><p>The reference axis must pass through the center of mass and be parallel to the desired axis. Using any known axis or axes that intersect but are not parallel invalidates the theorem.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-19T-18-18.webp\" alt=\"CM axis parallel axis · d · Shifting a parallel axis adds Md^2 to the center-of-mass inertia\"></button><figcaption>Axes through and away from the center of mass illustrate the parallel-axis shift.</figcaption></figure><p>The theorem proves that among all axes of a given direction, the center-of-mass axis has the smallest moment of inertia. Since <i>Md<sup>2</sup>≥0</i>, any parallel displacement increases <i>I</i>.</p>",
    "heading": "The parallel-axis theorem",
    "major": true
   },
   {
    "body": "<p>Find the inertia of a uniform thin disk of mass <span class=\"fl-inline\">M</span> and radius <span class=\"fl-inline\">R</span> about a line through the rim perpendicular to the disk's face.</p><p><b>Solution.</b> Choose the central normal as reference because it is parallel to the requested line. Its inertia is <span class=\"fl-inline\">MR^2/2</span>, and the separation is one radius.</p><span class=\"fl-display\">I_{\\mathrm{tangent},\\perp}=\\frac12MR^2+MR^2=\\frac32MR^2</span><p>As a check, the root-mean-square distance is <span class=\"fl-inline\">\\sqrt{3/2}\\,R</span>, larger than the distance to the center and less than the distance <span class=\"fl-inline\">2R</span> to the far rim. A tangent line lying in the disk plane needs a different central moment, worked out in Example 13.</p>",
    "heading": "Worked example 12 - Disk about a tangent axis",
    "kind": "example"
   },
   {
    "body": "<p>Can the parallel-axis theorem find inertia about an axis perpendicular to a known center-of-mass axis?</p>",
    "heading": "Concept check 4",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. The axes must be parallel. A perpendicular relation for a planar lamina is provided by a different theorem.</p>"
   },
   {
    "body": "<p>For a thin lamina in the <span class=\"fl-inline\">xy</span> plane choose any common origin in that plane. Every mass element has <span class=\"fl-inline\">z=0</span>. The distances to the <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">y</span> axes are respectively <span class=\"fl-inline\">|y|</span> and <span class=\"fl-inline\">|x|</span>.</p><span class=\"fl-display\">I_x=\\int y^2\\,dm,\\quad I_y=\\int x^2\\,dm</span><p>The squared distance to the normal axis is the sum of the other two squared distances.</p><span class=\"fl-display\">I_z=\\int(x^2+y^2)\\,dm</span><p>Thus a single integration gives the perpendicular-axis theorem.</p><span class=\"fl-display\">I_z=I_x+I_y</span><p>The axes must meet at the same point and be mutually perpendicular, with <span class=\"fl-inline\">z</span> normal to the sheet. No uniform-density assumption entered. For a thick body the <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">y</span> moments each gain a term from the height <span class=\"fl-inline\">z</span>, whereas the normal-axis moment keeps the same integrand.</p><span class=\"fl-display\">I_x+I_y=I_z+2\\int z^2\\,dm</span><p>The correction is positive even for a symmetric slab with <span class=\"fl-inline\">\\int z\\,dm=0</span>.</p><p>For a thin uniform disk at its center we also have symmetry between diameters, <span class=\"fl-inline\">I_x=I_y</span>. Divide the normal moment <span class=\"fl-inline\">MR^2/2</span> by two.</p><span class=\"fl-display\">I_{\\mathrm{diameter}}=\\frac14MR^2</span><p>For a thin ring the normal moment is <span class=\"fl-inline\">MR^2</span>, so its moment about a diameter is <span class=\"fl-inline\">MR^2/2</span>.</p>",
    "heading": "The perpendicular-axis theorem",
    "major": true
   },
   {
    "body": "<p>A tangent line now lies in the plane of the thin disk. How does its moment compare with the normal axis through the same rim point in Example 12?</p><p><b>Solution.</b> Use the diameter parallel to the tangent. The perpendicular-axis theorem and disk symmetry give</p><span class=\"fl-display\">I_{\\mathrm{diameter}}=\\frac14MR^2</span><p>Shift that diameter by one radius in the plane.</p><span class=\"fl-display\">I_{\\text{tangent, in plane}}=\\frac14MR^2+MR^2=\\frac54MR^2</span><p>In Example 12 the normal line through the rim gave <span class=\"fl-inline\">3MR^2/2</span>. The two shifted axes have equal offsets and different directions. Their difference <span class=\"fl-inline\">MR^2/4</span> already appeared between the two central moments.</p>",
    "heading": "Worked example 13 - Disk about a tangent line in its plane",
    "kind": "example"
   },
   {
    "body": "<p>For a uniform rectangular plate of sides <span class=\"fl-inline\">a</span> along <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">b</span> along <span class=\"fl-inline\">y</span>, slice parallel to <span class=\"fl-inline\">x</span>. A strip of width <span class=\"fl-inline\">dy</span> has mass <span class=\"fl-inline\">(M/b)\\,dy</span> and distance <span class=\"fl-inline\">|y|</span> from the central <span class=\"fl-inline\">x</span> axis. Integrate <span class=\"fl-inline\">y^2</span> from <span class=\"fl-inline\">-b/2</span> to <span class=\"fl-inline\">b/2</span>, then exchange <span class=\"fl-inline\">a,b</span> for the second moment.</p><span class=\"fl-display\">I_x=\\frac1{12}Mb^2,\\quad I_y=\\frac1{12}Ma^2</span><p>Adding gives the central normal moment.</p><span class=\"fl-display\">I_z=\\frac1{12}M(a^2+b^2)</span><p>For a uniform solid cylinder of radius <span class=\"fl-inline\">R</span> and length <span class=\"fl-inline\">L</span> along <span class=\"fl-inline\">z</span>, the axial moment is <span class=\"fl-inline\">MR^2/2</span>. Imagine a stack of thin disks. Each slice contributes its own diameter moment plus a term for the parallel shift <span class=\"fl-inline\">z</span> to the transverse center axis.</p><span class=\"fl-display\">I_\\perp=\\int_{-L/2}^{L/2}\\left(\\frac{R^2}{4}+z^2\\right)\\frac{M}{L}\\,dz</span><span class=\"fl-display\">I_\\perp=\\frac1{12}M(3R^2+L^2)</span><p>Setting <span class=\"fl-inline\">L</span> close to zero recovers the disk diameter moment. With <span class=\"fl-inline\">R</span> close to zero the rod's central moment remains.</p><p>For a uniform thin spherical shell, symmetry shares <span class=\"fl-inline\">\\int(x^2+y^2+z^2)\\,dm=MR^2</span> equally among three coordinates. The squared distance to a diameter uses two coordinates, giving <span class=\"fl-inline\">I_{\\rm shell}=2MR^2/3</span>. Build a solid sphere of uniform volume density <span class=\"fl-inline\">\\rho</span> from such shells.</p><span class=\"fl-display\">I_{\\rm sphere}=\\int_0^R \\frac23r^2(4\\pi\\rho r^2)\\,dr</span><span class=\"fl-display\">=\\frac{8\\pi\\rho R^5}{15}=\\frac25MR^2</span><p>The solid sphere places some of the same total mass on smaller shells. The smaller coefficient reflects this change of distribution.</p>",
    "heading": "Rectangular lamina and three-dimensional examples",
    "major": true
   },
   {
    "body": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th scope=\"col\">Body and axis</th><th scope=\"col\">Moment of inertia</th></tr><tr><th scope=\"row\">Point mass at perpendicular distance <span class=\"fl-inline\">R</span></th><td><span class=\"fl-inline\">MR^2</span></td></tr><tr><th scope=\"row\">Uniform thin rod, perpendicular through center</th><td><span class=\"fl-inline\">ML^2/12</span></td></tr><tr><th scope=\"row\">Uniform thin rod, perpendicular through end</th><td><span class=\"fl-inline\">ML^2/3</span></td></tr><tr><th scope=\"row\">Thin ring, symmetry axis</th><td><span class=\"fl-inline\">MR^2</span></td></tr><tr><th scope=\"row\">Uniform disk or solid cylinder, symmetry axis</th><td><span class=\"fl-inline\">MR^2/2</span></td></tr><tr><th scope=\"row\">Thin ring, diameter</th><td><span class=\"fl-inline\">MR^2/2</span></td></tr><tr><th scope=\"row\">Uniform disk, diameter</th><td><span class=\"fl-inline\">MR^2/4</span></td></tr><tr><th scope=\"row\">Uniform rectangular lamina <span class=\"fl-inline\">a\\times b</span>, normal through center</th><td><span class=\"fl-inline\">M(a^2+b^2)/12</span></td></tr><tr><th scope=\"row\">Uniform solid sphere, diameter</th><td><span class=\"fl-inline\">2MR^2/5</span></td></tr><tr><th scope=\"row\">Uniform thin spherical shell, diameter</th><td><span class=\"fl-inline\">2MR^2/3</span></td></tr></table></div>",
    "heading": "Moment-of-inertia reference table"
   },
   {
    "body": "<p>Moments of inertia add because the defining integral is linear in <i>dm</i>. For rigidly joined components about one common axis,</p><span class=\"fl-display\">I_{\\mathrm{total}}=\\sum_j I_j</span><p>Move each component's known center-of-mass inertia to the common axis with the parallel-axis theorem when needed. Holes are again negative mass: subtract the inertia the removed material would have possessed about the same final axis.</p>",
    "heading": "Composite inertia and holes",
    "major": true
   },
   {
    "body": "<p>A uniform disk of radius <span class=\"fl-inline\">2a</span> and original mass <span class=\"fl-inline\">M_0</span> loses a circular piece of radius <span class=\"fl-inline\">a</span> centered at <span class=\"fl-inline\">x=a</span>. Find the remaining moment about the original central normal axis.</p><p><b>Solution.</b> The removed area is one quarter of the original area. Write <span class=\"fl-inline\">M_h=M_0/4</span> for the removed mass and <span class=\"fl-inline\">M=3M_0/4</span> for the remaining mass. About the original axis the intact disk has</p><span class=\"fl-display\">I_{\\mathrm{full}}=\\frac12M_0(2a)^2=2M_0a^2</span><p>The missing disk would rotate about a parallel line one radius from its own center, so its inertia includes both a diameter-independent central normal moment and a shift.</p><span class=\"fl-display\">I_h=\\frac12\\left(\\frac{M_0}4\\right)a^2+\\left(\\frac{M_0}4\\right)a^2=\\frac38M_0a^2</span><p>Subtract the whole shifted moment. Express the answer once in terms of the original mass and again in terms of the remaining mass.</p><span class=\"fl-display\">I_{\\mathrm{remaining}}=\\frac{13}8M_0a^2=\\frac{13}6Ma^2</span><p>The new center is at <span class=\"fl-inline\">X=-M_h a/M=-a/3</span>. This shift matters if the plate is remounted about its new center. It leaves the result about the original axis valid.</p>",
    "heading": "Worked example 14 - Disk with a circular hole",
    "kind": "example"
   },
   {
    "body": "<p>Define radius of gyration <i>k</i> about an axis by</p><span class=\"fl-display\">I=Mk^2,\\quad k=\\sqrt{I/M}</span><p>It is the radius at which the entire mass could be concentrated to reproduce the same moment of inertia about that axis. It is not usually the physical radius or center-of-mass distance.</p><p>If all mass lies within maximum perpendicular radius <i>R<sub>max</sub></i>, then</p><span class=\"fl-display\">0\\le I\\le MR_{\\max}^2</span><p>If every mass element lies between radii <i>R<sub>min</sub></i> and <i>R<sub>max</sub></i>, then</p><span class=\"fl-display\">MR_{\\min}^2\\le I\\le MR_{\\max}^2</span><p>These bounds catch table misuse and arithmetic errors.</p>",
    "heading": "Radius of gyration and bounds",
    "major": true
   },
   {
    "body": "<p>Two bodies have equal mass and equal outer radius. Must they have equal moment of inertia?</p>",
    "heading": "Concept check 5",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. A ring has more mass at large radius than a disk, so about the symmetry axis it has twice the disk's inertia.</p>"
   },
   {
    "heading": "Worked example - Measuring inertia with an unknown friction torque",
    "kind": "example",
    "body": "<p>A rotor spins in the same direction throughout two trials. Applied torques of <span class=\"fl-inline\">0.34</span> and <span class=\"fl-inline\">0.58\\ \\mathrm{N\\,m}</span> produce angular accelerations of <span class=\"fl-inline\">2.0</span> and <span class=\"fl-inline\">4.0\\ \\mathrm{rad/s^2}</span>. Estimate the inertia and the magnitude of a constant opposing friction torque. How could a torsion wire check the result?</p><p><b>Solution.</b> Write <span class=\"fl-inline\">\\tau_{\\rm app}=I\\alpha+\\tau_f</span> in each trial. Subtracting eliminates the unknown intercept.</p><span class=\"fl-display\">I=\\frac{0.58-0.34}{4.0-2.0}\\,\\mathrm{kg\\,m^2}</span><span class=\"fl-display\">=0.12\\ \\mathrm{kg\\,m^2}.</span><p>The first trial gives <span class=\"fl-inline\">\\tau_f=(0.34-0.12\\times2.0)\\,\\mathrm{N\\,m}=0.10\\ \\mathrm{N\\,m}</span>. The second gives the same result. Additional trials would test whether the points fall on a line.</p><p>Suspend the same rotor about the same axis with a calibrated wire and negligible damping. Restoring torque <span class=\"fl-inline\">-\\kappa\\theta</span> gives <span class=\"fl-inline\">I\\ddot\\theta=-\\kappa\\theta</span>, so</p><span class=\"fl-display\">T=2\\pi\\sqrt{\\frac I\\kappa},\\qquad I=\\frac{\\kappa T^2}{4\\pi^2}.</span><p>For <span class=\"fl-inline\">\\kappa=0.48\\ \\mathrm{N\\,m/rad}</span> the prediction is <span class=\"fl-inline\">T=\\pi\\ \\mathrm{s}</span>. A measured period would provide a separate estimate without using the original bearing friction.</p>"
   },
   {
    "heading": "Self-check - Testing the calibration with a ring",
    "kind": "check",
    "body": "<p>Keep the torsion wire fixed and add a concentric thin ring of mass <span class=\"fl-inline\">1.0\\ \\mathrm{kg}</span> and radius <span class=\"fl-inline\">0.20\\ \\mathrm m</span> to the rotor of inertia <span class=\"fl-inline\">0.12\\ \\mathrm{kg\\,m^2}</span>. By what factor should the period change? Can the ratio be predicted without knowing <span class=\"fl-inline\">\\kappa</span>?</p>",
    "answer": "<p>The ring contributes <span class=\"fl-inline\">MR^2=0.040\\ \\mathrm{kg\\,m^2}</span>. Since <span class=\"fl-inline\">T^2</span> is proportional to inertia for the same wire, <span class=\"fl-inline\">T'/T=\\sqrt{0.16/0.12}=2/\\sqrt3\\approx1.155</span>. The unknown torsion constant cancels in this ratio.</p>"
   },
   {
    "heading": "Self-check · Remount the cut disk",
    "kind": "check",
    "body": "<p>In Example 14 the remaining mass is <span class=\"fl-inline\">M</span> and the original axis gives <span class=\"fl-inline\">I_O=13Ma^2/6</span>. What is the inertia if the bearing is moved to the remaining center of mass, still normal to the disk? Can you check it by doing the subtraction about that new axis?</p>",
    "answer": "<p>The new center is a distance <span class=\"fl-inline\">a/3</span> from the original axis. Solve the parallel-axis theorem for the smaller central moment.</p><span class=\"fl-display\">I_{\\rm CM}=I_O-M(a/3)^2=\\frac{37}{18}Ma^2.</span><p>For a direct check the original disk has mass <span class=\"fl-inline\">4M/3</span> and its center is <span class=\"fl-inline\">a/3</span> from the new axis. The removed disk has mass <span class=\"fl-inline\">M/3</span> and its center is <span class=\"fl-inline\">4a/3</span> away.</p><span class=\"fl-display\">\\frac{I_{\\rm full,new}}{Ma^2}=\\frac43\\left(2+\\frac19\\right)=\\frac{76}{27}</span><span class=\"fl-display\">\\frac{I_{\\rm hole,new}}{Ma^2}=\\frac13\\left(\\frac12+\\frac{16}{9}\\right)=\\frac{41}{54}</span><p>The difference is <span class=\"fl-inline\">(152-41)/54=37/18</span>. Using the same shift for both component disks would have missed the larger offset of the hole.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Rotational kinetic energy",
  "page": 23,
  "groups": [
   {
    "body": "<p>In fixed-axis rigid rotation, particle <i>i</i> has speed <i>v<sub>i</sub>=ω r<sub>⊥ i</sub></i>. Summing particle energies gives</p><span class=\"fl-display\">K_{\\mathrm{rot}}=\\sum_i\\frac12m_iv_i^2=\\frac12\\omega^2\\sum_i m_ir_{\\perp i}^2</span><p>Therefore</p><span class=\"fl-display\">K_{\\mathrm{rot}}=\\frac12I\\omega^2</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-19T-23-17.webp\" alt=\"Krot = 1/2 I omega^2 · sum of particle energies · Every mass element contributes through its tangential speed\"></button><figcaption>Mass elements moving at speed proportional to radius sum to rotational kinetic energy.</figcaption></figure><p>The formula is a sum, not a new kind of energy. It applies when all parts share one angular velocity about the stated fixed axis. A deforming body may require summing particle velocities directly or separating additional internal motion.</p>",
    "heading": "Derivation from particle kinetic energy",
    "major": true
   },
   {
    "body": "<p>The <i>4.0 kg</i>, <i>0.50 m</i> ring and disk from Worked example 11 rotate at <i>6.0 rad s<sup>−1</sup></i>.</p><span class=\"fl-display\">K_{\\mathrm{ring}}=\\frac12(1.00)(6.0)^2=18.0\\ \\mathrm J</span><span class=\"fl-display\">K_{\\mathrm{disk}}=\\frac12(0.500)(6.0)^2=9.0\\ \\mathrm J</span><p>At equal <i>ω</i>, energy is proportional to <i>I</i>. At equal angular momentum instead, energy is inversely proportional to <i>I</i>.</p>",
    "heading": "Worked example 15 - Energy comparison of ring and disk",
    "kind": "example"
   },
   {
    "body": "<p>An applied torque doing small work through angle <i>dθ</i> transfers</p><span class=\"fl-display\">dW=\\tau\\,d\\theta</span><p>Thus</p><span class=\"fl-display\">W=\\int_{\\theta_i}^{\\theta_f}\\tau\\,d\\theta,\\quad P=\\frac{dW}{dt}=\\tau\\omega</span><p>For constant <i>I</i>, <i>τ=Iα=Iω dω/dθ</i>, and integrating gives</p><span class=\"fl-display\">W_{\\mathrm{net}}=\\frac12I\\omega_f^2-\\frac12I\\omega_i^2</span><p>This is the rotational work-energy theorem. Torque integrated over time changes angular momentum; torque integrated over angular displacement changes energy.</p>",
    "heading": "Torque work and power",
    "major": true
   },
   {
    "body": "<p>A flywheel with <i>I=2.0 kg m<sup>2</sup></i> starts from rest. A constant motor torque <i>6.0 N m</i> and opposing friction torque <i>1.0 N m</i> act through <i>20 rad</i>. Net work is</p><span class=\"fl-display\">W_{\\mathrm{net}}=(6.0-1.0)(20)=100\\ \\mathrm J</span><p>Hence</p><span class=\"fl-display\">\\frac12(2.0)\\omega_f^2=100,\\quad \\omega_f=10.0\\ \\mathrm{rad\\,s^{-1}}</span><p>Motor work is <i>120 J</i>, while friction converts <i>20 J</i> to internal energy.</p>",
    "heading": "Worked example 16 - Flywheel accelerated through a known angle",
    "kind": "example"
   },
   {
    "body": "<p>For a rigid body in planar motion,</p><span class=\"fl-display\">K=\\frac12MV_{\\mathrm{CM}}^2+\\frac12I_{\\mathrm{CM}}\\omega^2</span><p>The cross term vanishes because mass-weighted velocity relative to the center of mass sums to zero. This decomposition is valid even though no material point at the center of mass need exist.</p><p>If instead one uses an instantaneous fixed point <i>P</i> with zero velocity, the kinetic energy may be written <span class=\"fl-inline\">\\tfrac12 I_P\\omega^2</span>. The parallel-axis theorem ensures agreement:</p><span class=\"fl-display\">I_P=I_{\\mathrm{CM}}+Md^2,\\quad V_{\\mathrm{CM}}=\\omega d</span><p>Then</p><span class=\"fl-display\">\\frac12I_P\\omega^2=\\frac12I_{\\mathrm{CM}}\\omega^2+\\frac12MV_{\\mathrm{CM}}^2</span>",
    "heading": "Translation plus rotation about the center of mass",
    "major": true
   },
   {
    "body": "<p>For a body rolling on a stationary surface without slipping,</p><span class=\"fl-display\">V_{\\mathrm{CM}}=\\omega R</span><p>Its kinetic energy is</p><span class=\"fl-display\">K=\\frac12MV_{\\mathrm{CM}}^2+\\frac12I_{\\mathrm{CM}}\\omega^2=\\frac12MV_{\\mathrm{CM}}^2\\left(1+\\frac{I_{\\mathrm{CM}}}{MR^2}\\right)</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-19T-26-17.webp\" alt=\"translation · rotation · K = 1/2 Mv^2 + 1/2 Iomega^2 · rolling energy · Rolling combines center-of-mass translation with rotation about the center\"></button><figcaption>A rolling wheel separates center-of-mass translation from rotation about its center.</figcaption></figure><p>The contact point is instantaneously at rest, but other points move and the body has kinetic energy. In ideal rolling on a fixed surface, static friction can supply torque while doing no work at the instantaneous contact point. Whether friction is needed and which direction it points depends on the applied forces and geometry.</p>",
    "heading": "Rolling without slipping",
    "major": true
   },
   {
    "body": "<p>A body begins from rest and rolls without slipping down vertical drop <i>h</i>. Let <i>I<sub>CM</sub>=β MR<sup>2</sup></i>. Energy conservation gives</p><span class=\"fl-display\">Mgh=\\frac12MV^2+\\frac12\\beta MR^2\\frac{V^2}{R^2}=\\frac12M(1+\\beta)V^2</span><p>Thus</p><span class=\"fl-display\">V=\\sqrt{\\frac{2gh}{1+\\beta}}</span><p>For a hoop, <i>β=1</i>, so <i>V=√(gh)</i>. For a solid disk, <i>β=1/2</i>, so <i>V=√(4gh/3)</i>. The disk reaches greater speed because less of the released potential energy goes into rotation at a given center-of-mass speed.</p>",
    "heading": "Worked example 17 - Bodies rolling down the same height",
    "kind": "example"
   },
   {
    "body": "<p>When external torque is negligible,</p><span class=\"fl-display\">L=I\\omega=\\text{constant}</span><p>Substituting <i>ω=L/I</i> into energy gives</p><span class=\"fl-display\">K_{\\mathrm{rot}}=\\frac{L^2}{2I}</span><p>Reducing <i>I</i> increases energy at fixed <i>L</i>. Internal forces do positive work as mass is pulled inward. Increasing <i>I</i> decreases rotational kinetic energy; the difference may become internal energy or be extracted by a mechanism.</p>",
    "heading": "Changing inertia at fixed angular momentum",
    "major": true
   },
   {
    "body": "<p>Two <i>3.0 kg</i> masses rotate about their midpoint. Initially each is <i>0.80 m</i> from the axis at <i>ω<sub>i</sub>=2.0 rad s<sup>−1</sup></i>. They are pulled to <i>0.40 m</i>.</p><span class=\"fl-display\">I_i=2(3.0)(0.80)^2=3.84\\ \\mathrm{kg\\,m^2},\\quad I_f=0.960\\ \\mathrm{kg\\,m^2}</span><p>Angular momentum conservation gives <i>ω<sub>f</sub>=(I<sub>i</sub>/I<sub>f</sub>)ω<sub>i</sub>=8.0 rad s<sup>−1</sup></i>. Energies are</p><span class=\"fl-display\">K_i=\\frac12(3.84)(2.0)^2=7.68\\ \\mathrm J</span><span class=\"fl-display\">K_f=\\frac12(0.960)(8.0)^2=30.72\\ \\mathrm J</span><p>Internal work is <i>+23.04 J</i>.</p>",
    "heading": "Worked example 18 - Contracting dumbbell",
    "kind": "example"
   },
   {
    "body": "<p>A skater draws in both arms while spinning about a fixed axis with negligible external torque. Which quantity stays constant among <span class=\"fl-inline\">I</span>, <span class=\"fl-inline\">\\omega</span>, <span class=\"fl-inline\">K_{\\rm rot}</span> and <span class=\"fl-inline\">L</span>?</p>",
    "heading": "Concept check 6",
    "kind": "check",
    "answer": "<p>Angular momentum <span class=\"fl-inline\">L=I\\omega</span> is conserved. Halving <span class=\"fl-inline\">I</span> doubles <span class=\"fl-inline\">\\omega</span>. At fixed <span class=\"fl-inline\">L</span> the energy is</p><span class=\"fl-display\">K_{\\rm rot}=\\frac12 I\\omega^2=\\frac{L^2}{2I}.</span><p>It also doubles in that example. The skater does internal work to pull the arms in.</p>"
   },
   {
    "body": "<p>Changing inertia also exposes a force that is easy to miss when reasoning only in the rotating frame. Consider a platform maintained at constant angular velocity <b><i>Ω</i></b><i>=Ω</i><span class=\"fl-inline\">\\hat{\\mathbf{z}}</span>. A small mass is constrained to remain on a painted radial line while it moves outward at relative speed <i>v<sub>r</sub>=dr/dt</i>. An inertial observer assigns the mass tangential speed <i>Ω r</i>, so its angular momentum about the platform axis is</p><span class=\"fl-display\">L_z=m(\\Omega r)r=m\\Omega r^2</span><p>As the mass moves outward, this angular momentum must increase. The required inertial torque is</p><span class=\"fl-display\">\\tau_z=\\frac{dL_z}{dt}=2m\\Omega r\\frac{dr}{dt}</span><p>If the radial guide supplies tangential force <i>F<sub>t</sub></i>, then <i>τ<sub>z</sub>=rF<sub>t</sub></i>, and therefore</p><span class=\"fl-display\">F_t=2m\\Omega v_r</span><p>For counterclockwise rotation viewed from above, an outward-moving mass requires a real guide force in the counterclockwise tangential direction. The mass exerts an equal opposite force on the guide. A rider who analyzes motion in the rotating frame represents the apparent sideways tendency with the Coriolis pseudo-force</p><span class=\"fl-display\">\\mathbf F_{\\mathrm{Cor}}=-2m\\boldsymbol\\Omega\\times\\mathbf v_{\\mathrm{rel}}</span><p>For outward radial <b><i>v</i></b><i><sub>rel</sub></i>, this pseudo-force points opposite the direction of rotation; the real guide force needed to keep the path radial points the other way. The magnitude is independent of radius. That is not paradoxical: near the axis the lever arm becomes small, but the angular-momentum change per unit time also contains that same small factor, which cancels when torque is divided by radius.</p><p>The same cross term appears for tangential relative motion. Suppose the rider moves around a circle of radius <i>r</i> with signed speed <i>u</i> relative to the platform. The inertial tangential speed is <i>u+Ω r</i>, so the required signed radial force is</p><span class=\"fl-display\">F_r=-\\frac{m(u+\\Omega r)^2}r=-\\frac{mu^2}r-2m\\Omega u-m\\Omega^2r</span><p>The first term is the inward centripetal force the rider would expect without platform rotation. The last is the additional inward real force that balances the outward centrifugal pseudo-force in the rotating description. For <i>u&gt;0</i>, the middle term, <i>-2mΩ u</i>, is likewise an inward <b>real-force correction</b>; it balances the outward Coriolis pseudo-force <i>+2mΩ u</i> <span class=\"fl-inline\">\\hat{\\mathbf{r}}</span>. Both reverse their relevant signed contribution when the rider reverses relative direction. Thus the cross term has the Coriolis magnitude, but its sign here belongs to the required real force, opposite to the rotating-frame pseudo-force. The vector Coriolis force remains perpendicular to the relative velocity.</p>",
    "heading": "Radial motion on a rotating platform: the Coriolis side force",
    "major": true
   },
   {
    "body": "<p>A <i>0.50 kg</i> slider moves outward at <i>0.80 m s<sup>−1</sup></i> along a radial guide on a platform rotating at <i>3.0 rad s<sup>−1</sup></i>. The guide must exert tangential force of magnitude</p><span class=\"fl-display\">F_t=2(0.50)(3.0)(0.80)=2.4\\ \\mathrm N</span><p>At radius <i>0.40 m</i>, its torque is <i>0.96 N m</i>. Direct differentiation gives the same result:</p><span class=\"fl-display\">\\frac d{dt}(m\\Omega r^2)=2(0.50)(3.0)(0.40)(0.80)=0.96\\ \\mathrm{N\\,m}</span><p>The agreement checks both the factor of two and the force direction. The Coriolis pseudo-force does no work relative to the rotating frame because it is perpendicular to <b><i>v</i></b><i><sub>rel</sub></i>, although the moving guide and its drive can exchange energy with the mass in the inertial frame.</p>",
    "heading": "Worked example 18A - A mass sliding outward",
    "kind": "example"
   },
   {
    "body": "<p>For <b><i>Ω</i></b> upward and relative velocity radially outward, which way does the Coriolis pseudo-force point?</p>",
    "heading": "Concept check 6A",
    "kind": "check",
    "answer": "<p><b>Answer:</b> It points opposite <b><i>Ω</i></b><i>×</i><b><i>v</i></b><i><sub>rel</sub></i>, tangentially backward relative to the rotation. A guide that prevents this sideways deflection exerts an equal-sized real force forward on the mass.</p>"
   },
   {
    "body": "<p>A rigid body pivoted about a horizontal axis has gravitational potential determined by its center-of-mass height. If the center is distance <i>d</i> from the pivot and angle <i>θ</i> is measured from the downward vertical,</p><span class=\"fl-display\">U(\\theta)=Mgd(1-\\cos\\theta)</span><p>relative to the lowest position. Its kinetic energy is <span class=\"fl-inline\">\\tfrac12 I_P\\dot\\theta^2</span>. Energy conservation connects speed and height. For small oscillations, torque is approximately <i>-Mgd θ</i>, giving</p><span class=\"fl-display\">I_P\\ddot\\theta=-Mgd\\theta,\\quad T=2\\pi\\sqrt{\\frac{I_P}{Mgd}}</span><p>This result shows why both center of mass and moment of inertia matter: <i>d</i> controls gravitational torque, while <i>I<sub>P</sub></i> controls rotational response.</p>",
    "heading": "Gravitational potential and physical pendulums",
    "major": true
   },
   {
    "body": "<p>A uniform rod of length <i>L</i> pivots about one end. Here <i>d=L/2</i> and <i>I<sub>P</sub>=ML<sup>2</sup>/3</i>. The small-angle period is</p><span class=\"fl-display\">T=2\\pi\\sqrt{\\frac{ML^2/3}{Mg(L/2)}}=2\\pi\\sqrt{\\frac{2L}{3g}}</span><p>If one incorrectly treated all mass at the center, using <i>I=M(L/2)<sup>2</sup></i>, the predicted period would be too small because the actual distributed rod has larger inertia about the pivot.</p>",
    "heading": "Worked example 19 - Uniform rod physical pendulum",
    "kind": "example"
   },
   {
    "body": "<p>For a conservative rotational coordinate,</p><span class=\"fl-display\">E=\\frac12I(\\theta)\\omega^2+U(\\theta)</span><p>If <i>I</i> is constant, turning points occur where <i>E=U(θ)</i>. Regions with <i>U&gt;E</i> are inaccessible because they would require negative kinetic energy. If <i>I</i> varies with configuration, energy and angular momentum constraints may interact, and internal actuators can exchange energy with the motion.</p><p>Energy methods determine speeds without finding time explicitly. Torque methods determine acceleration and time evolution. Neither universally replaces the other. If nonconservative work acts, include it:</p><span class=\"fl-display\">K_f+U_f=K_i+U_i+W_{\\mathrm{nonconservative}}</span>",
    "heading": "Energy diagrams and accessible motion",
    "major": true
   },
   {
    "body": "<p>A rolling body descends a ramp with static friction but no slipping. Must friction reduce its mechanical energy?</p>",
    "heading": "Concept check 7",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. Ideal static friction at an instantaneously stationary contact point does no work on the rigid body, although it can redistribute energy between translation and rotation.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 30,
  "groups": [
   {
    "heading": "Deepening studies and problem-solving architecture",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>The center-of-mass coordinate is a ratio of first moment to mass. In one dimension,</p><span class=\"fl-display\">MX=\\int x\\,dm</span><p>If the origin shifts right by <i>a</i>, then <i>x'=x-a</i>, and</p><span class=\"fl-display\">\\int x'\\,dm=\\int(x-a)\\,dm=MX-aM=M(X-a)</span><p>Thus <i>X'=X-a</i>, exactly as a coordinate should transform. This provides a structural test of any proposed centroid formula. It also explains balance: relative to an axis through <i>X</i>,</p><span class=\"fl-display\">\\int(x-X)\\,dm=0</span><p>The signed first moments on opposite sides cancel. This does not mean equal masses lie on both sides; a smaller mass farther away can balance a larger mass closer to the axis.</p>",
    "heading": "First moments, balance, and coordinate invariance",
    "major": true
   },
   {
    "body": "<p>A <i>40 kg</i> child sits <i>2.0 m</i> left of a pivot. Where should a <i>50 kg</i> child sit for balance? Setting the combined center at the pivot,</p><span class=\"fl-display\">(40)(-2.0)+(50)x=0</span><p>so <i>x=1.6 m</i> to the right. Equal torque magnitudes and zero first moment are the same condition in uniform gravity. If the support is moved away from the combined center, the support force can balance vertical force but an uncompensated gravitational torque remains.</p><p>The grouping theorem can be applied recursively. A vehicle can be grouped into chassis, passengers, cargo, and fuel; each group can itself be replaced by its center for the overall first moment. When fuel moves or is consumed, recompute both mass and first moment. Treating old component centers as permanent is a model error.</p>",
    "heading": "Worked example 20 - Two children on a seesaw",
    "kind": "example"
   },
   {
    "body": "<p>Centroid integration should start with a sketch and a dimensional expectation. For a uniform region under <i>y=f(x)</i> above the <i>x</i>-axis from <i>a</i> to <i>b</i>, vertical strips give</p><span class=\"fl-display\">A=\\int_a^b f(x)\\,dx,\\quad \\bar x=\\frac1A\\int_a^b xf(x)\\,dx</span><p>Each strip's own centroid is halfway up, so</p><span class=\"fl-display\">\\bar y=\\frac1A\\int_a^b\\frac{f(x)}2f(x)\\,dx=\\frac1{2A}\\int_a^b f(x)^2\\,dx</span><p>For a region between upper <i>u(x)</i> and lower <i>l(x)</i>,</p><span class=\"fl-display\">dA=[u-l]\\,dx,\\quad y_{\\mathrm{strip}}=\\frac{u+l}2</span><p>which gives</p><span class=\"fl-display\">\\bar y=\\frac1{2A}\\int_a^b[u(x)^2-l(x)^2]\\,dx</span><p>These formulas are consequences of first moments, not separate facts to memorize.</p><p>Pappus offers a powerful independent check when revolution geometry is available. For a right triangle of base <i>R</i> along a rotation axis and height <i>H</i> perpendicular to it, the area centroid is at distance <i>H/3</i> from the base axis. Revolving the triangle around the base generates a cone of radius <i>H</i> and height <i>R</i>. Pappus gives</p><span class=\"fl-display\">V=(2\\pi H/3)(RH/2)=\\frac13\\pi H^2R</span><p>the standard cone volume. Conversely, knowing cone volume and triangle area recovers the <i>H/3</i> centroid location.</p>",
    "heading": "Direct centroid integrals and Pappus cross-checks",
    "major": true
   },
   {
    "body": "<p>For the upper semicircle <i>x<sup>2</sup>+y<sup>2</sup>≤ a<sup>2</sup></i>, symmetry gives <i>x̄=0</i>. Use horizontal or vertical strips. With vertical strips, <i>0≤ y≤√(a<sup>2</sup>-x<sup>2</sup>)</i>, and</p><span class=\"fl-display\">\\int y\\,dA=\\int_{-a}^a\\int_0^{\\sqrt{a^2-x^2}}y\\,dy\\,dx=\\frac12\\int_{-a}^a(a^2-x^2)\\,dx=\\frac23a^3</span><p>Dividing by area <i>π a<sup>2</sup>/2</i> gives</p><span class=\"fl-display\">\\bar y=\\frac{4a}{3\\pi}</span><p>matching the reverse-Pappus result. Agreement between independent methods is stronger evidence than repeating one computation.</p><p>Pappus must be used with care. If an axis intersects the generating region, different elements can sweep overlapping volume. The centroid path may even have zero radius while the solid volume is nonzero, immediately exposing invalid use. The theorem concerns geometric centroid for uniform area or line density. For a nonuniform physical lamina, its mass center generally cannot be inserted into a purely geometric volume formula unless the generated \"volume\" is weighted by the same density in an appropriate generalization.</p>",
    "heading": "Worked example 21 - A semicircular centroid checked directly",
    "kind": "example"
   },
   {
    "body": "<p>An inertia integral often becomes simple when a body is assembled from shells that already have known inertia. A solid sphere can be built from thin spherical shells. A shell of radius <i>r</i> has <i>dI=(2/3)r<sup>2</sup>dm</i>. With uniform volume density <i>ρ</i>, <i>dm=4πρ r<sup>2</sup>dr</i>, so</p><span class=\"fl-display\">I=\\int_0^R\\frac23r^2(4\\pi\\rho r^2\\,dr)=\\frac{8\\pi\\rho}3\\frac{R^5}5</span><p>Since <i>M=4πρ R<sup>3</sup>/3</i>,</p><span class=\"fl-display\">I=\\frac25MR^2</span><p>The method succeeds because every thin shell's symmetry axis matches the final sphere's axis.</p><p>A solid disk can be assembled from rings, while a cylinder about a transverse axis is often easier with thin disks plus the parallel-axis theorem. Choosing an element is an optimization problem: make its known inertia or constant distance align with the target axis.</p>",
    "heading": "Constructing inertia formulas by assembly",
    "major": true
   },
   {
    "body": "<p>A uniform annular cylinder has inner radius <i>a</i>, outer radius <i>b</i>, length <i>L</i>, and mass <i>M</i>. About its long axis, a cylindrical shell of radius <i>r</i> has <i>dm=ρ(2π rL dr)</i> and contributes <i>r<sup>2</sup>dm</i>:</p><span class=\"fl-display\">I=2\\pi\\rho L\\int_a^b r^3\\,dr=\\frac{\\pi\\rho L}2(b^4-a^4)</span><p>Mass is <i>M=πρ L(b<sup>2</sup>-a<sup>2</sup>)</i>. Factoring <i>b<sup>4</sup>-a<sup>4</sup>=(b<sup>2</sup>-a<sup>2</sup>)(b<sup>2</sup>+a<sup>2</sup>)</i> gives</p><span class=\"fl-display\">I=\\frac12M(a^2+b^2)</span><p>Taking <i>a→0</i> recovers the solid cylinder; taking <i>a→ b</i> approaches <i>Mb<sup>2</sup></i>, the thin-ring limit.</p><p>Scaling provides another check. For geometrically similar uniform bodies, <i>M∝ R<sup>3</sup></i> and <i>I∝ MR<sup>2</sup>∝ R<sup>5</sup></i>. A model twice as large at the same density has <i>32</i> times the moment of inertia. Torque capacities and material strength need not scale the same way, which matters in machine and animal locomotion design.</p>",
    "heading": "Worked example 22 - Thick-walled cylinder",
    "kind": "example"
   },
   {
    "body": "<p>Use this sequence:</p><ul><li>Name and draw the final axis.</li><li>Split the body into pieces whose center-of-mass inertias are known or easy to integrate.</li><li>Rotate the reference formula mentally to confirm axis direction.</li><li>Use the perpendicular-axis theorem only for a thin planar piece and concurrent axes.</li><li>Use the parallel-axis theorem only after the direction matches.</li><li>Shift each component to the one common final axis.</li><li>Add material and subtract holes.</li><li>Check <i>I≥ I<sub>CM</sub></i> for parallel axes and compare with <i>MR<sub>max</sub><sup>2</sup></i>.</li></ul><p>The order matters. For a disk tangent line in its plane, first use perpendicular-axis plus symmetry to find a center diameter, then use parallel-axis to shift it. Starting with the central perpendicular-axis value and applying <i>Md<sup>2</sup></i> to an in-plane tangent mixes nonparallel axes and produces a plausible but wrong coefficient.</p>",
    "heading": "Choosing between direct integration and axis theorems",
    "major": true
   },
   {
    "body": "<p>Two identical thin rods, each mass <i>m</i> and length <i>L</i>, meet at right angles at one end. Find inertia about an axis perpendicular to their plane through the joint. Each rod rotates about an end, so</p><span class=\"fl-display\">I=2\\left(\\frac13mL^2\\right)=\\frac23mL^2</span><p>If total mass is denoted <i>M=2m</i>, the result is <i>I=ML<sup>2</sup>/3</i>. No parallel-axis shift is needed because both tabulated end axes already coincide with the requested joint axis.</p><p>Now consider a parallel axis through the assembly's center of mass. The component centers are at <i>(L/2,0)</i> and <i>(0,L/2)</i>, so the assembly center is <i>(L/4,L/4)</i>. Its distance from the joint is <i>d=L/√(8)</i>. Reversing the parallel-axis theorem,</p><span class=\"fl-display\">I_{\\mathrm{CM}}=I_{\\mathrm{joint}}-Md^2=\\frac13ML^2-\\frac18ML^2=\\frac5{24}ML^2</span><p>The smaller value is consistent with the center-of-mass minimum for parallel axes.</p>",
    "heading": "Worked example 23 - L-shaped assembly of two rods",
    "kind": "example"
   },
   {
    "body": "<p>Moment of inertia can be measured dynamically. Apply known net torque and measure angular acceleration:</p><span class=\"fl-display\">I=\\frac{\\tau_{\\mathrm{net}}}\\alpha</span><p>for a fixed rigid body and axis. Friction must be estimated, often from coast-down data or from positive and negative torque trials. Plotting applied torque against <i>α</i> gives slope <i>I</i> and an intercept associated with friction when the friction model is approximately constant.</p><p>A torsion pendulum offers another route. If a wire exerts restoring torque <i>τ=-κθ</i>, then</p><span class=\"fl-display\">I\\ddot\\theta=-\\kappa\\theta,\\quad T=2\\pi\\sqrt{\\frac I\\kappa}</span><p>With calibrated torsion constant <i>κ</i>, measured period gives <i>I=κ T<sup>2</sup>/(4π<sup>2</sup>)</i>. Adding a known test mass at known radius checks the expected increment <i>mr<sup>2</sup></i>.</p><p>Energy can provide an independent estimate. A falling mass attached to a string around a hub loses gravitational potential energy, which becomes falling-mass translation, rotor rotation, and losses. Simultaneous speed and height data allow <i>I</i> to be fitted. Agreement among torque, period, and energy methods strengthens confidence; systematic disagreement points to axle friction, string slip, rotor deformation, or a poor rigid-body model.</p>",
    "heading": "Moment of inertia as a measurable property",
    "major": true
   },
   {
    "body": "<p>A platform oscillates with period <i>1.50 s</i>. Adding two <i>0.200 kg</i> masses at radius <i>0.300 m</i> changes the period to <i>2.10 s</i>. Let original inertia be <i>I<sub>0</sub></i> and added inertia be</p><span class=\"fl-display\">\\Delta I=2(0.200)(0.300)^2=0.0360\\ \\mathrm{kg\\,m^2}</span><p>Since <i>T<sup>2</sup>∝ I</i>,</p><span class=\"fl-display\">\\frac{2.10^2}{1.50^2}=\\frac{I_0+0.0360}{I_0}=1.96</span><p>Thus <i>0.96I<sub>0</sub>=0.0360</i>, or</p><span class=\"fl-display\">I_0=0.0375\\ \\mathrm{kg\\,m^2}</span><p>This ratio method eliminates the unknown <i>κ</i>, assuming the wire remains linear and unchanged.</p>",
    "heading": "Worked example 24 - Torsion-pendulum measurement",
    "kind": "example"
   },
   {
    "body": "<p>At fixed angular speed, larger <i>I</i> means larger angular momentum and energy:</p><span class=\"fl-display\">L=I\\omega,\\quad K=\\frac12I\\omega^2</span><p>At fixed angular momentum, the trend for energy reverses:</p><span class=\"fl-display\">K=\\frac{L^2}{2I}</span><p>At fixed kinetic energy,</p><span class=\"fl-display\">L=\\sqrt{2IK}</span><p>so larger <i>I</i> allows more angular momentum for the same energy. Flywheels often place mass near the rim to store energy at a permitted angular speed, but material stress grows as rim speed increases. Pure mechanics formulas do not capture structural limits.</p>",
    "heading": "Energy, angular momentum, and optimization",
    "major": true
   },
   {
    "body": "<p>Rotor A has <i>I<sub>A</sub>=0.50 kg m<sup>2</sup></i>; rotor B has <i>I<sub>B</sub>=2.0 kg m<sup>2</sup></i>. Each stores <i>100 J</i>. Their speeds are</p><span class=\"fl-display\">\\omega_A=\\sqrt{\\frac{2K}{I_A}}=20\\ \\mathrm{rad\\,s^{-1}},\\quad \\omega_B=10\\ \\mathrm{rad\\,s^{-1}}</span><p>Their angular momenta are <i>L<sub>A</sub>=10</i> and <i>L<sub>B</sub>=20 kg m<sup>2</sup> s<sup>−1</sup></i>. The higher-inertia rotor turns more slowly but carries more angular momentum at equal energy.</p><p>In gravitational rolling, lower <i>β=I/(MR<sup>2</sup>)</i> gives greater translational acceleration and final center speed for the same height. But all ideal rolling bodies have the same total energy <i>Mgh</i> at the bottom. The difference is partition, not missing energy.</p>",
    "heading": "Worked example 25 - Same energy, two rotors",
    "kind": "example"
   },
   {
    "body": "<p>For pure rolling, the center moves at <i>V=ω R</i>. The bottom point has ground-frame velocity zero, the top point has speed <i>2V</i>, and the side points have intermediate vector velocities. The contact point is an instantaneous center of zero velocity, not a permanently fixed material pivot; a different material point becomes the contact point moments later.</p><p>Writing <span class=\"fl-inline\">K=\\tfrac12 I_P\\omega^2</span> about the instantaneous contact point works because that point's instantaneous velocity is zero and <i>I<sub>P</sub>=I<sub>CM</sub>+MR<sup>2</sup></i>. It does not mean the contact point has zero acceleration or that forces at it can be ignored in dynamics.</p><p>Rolling without slipping is a constraint, not a conservation law. Static friction may be necessary to enforce it. If the required friction exceeds <i>μ<sub>s</sub>N</i>, slipping begins and <i>V=ω R</i> no longer holds. During slipping, kinetic friction generally converts mechanical energy to thermal energy and translation-rotation coupling must be solved dynamically.</p>",
    "heading": "Rolling subtleties and the instantaneous axis",
    "major": true
   },
   {
    "body": "<p>The bottom point of a rolling wheel is instantaneously at rest. Is its acceleration necessarily zero?</p>",
    "heading": "Concept check 8",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. Zero instantaneous velocity does not imply zero acceleration. The point has centripetal and possibly tangential acceleration as it turns around the center.</p>"
   },
   {
    "body": "<p>Finding center of mass or inertia from a known density is a forward problem. Experiments often ask the inverse: what can measured balance, reaction, period, or acceleration reveal about an unknown distribution? The answer is constrained. A center-of-mass measurement supplies only first moments. Infinitely many distributions share the same total mass and center. Measuring one moment of inertia adds one second moment about one axis, but still does not uniquely reconstruct the full density.</p><p>For a beam of known total mass supported at <i>x=0</i> and <i>x=L</i>, measured reactions determine its center coordinate. Static balance gives</p><span class=\"fl-display\">R_RL=MgX,\\quad X=\\frac{R_R L}{Mg}</span><p>This reveals where the resultant weight acts, not the detailed density <i>λ(x)</i>. To infer more, one needs additional measurements, assumptions, or axes. Tomographic reconstruction is possible only with sufficiently rich data.</p><p>Uncertainty propagation should reflect the measurement equation. If a parallel-axis experiment determines</p><span class=\"fl-display\">I(d)=I_{\\mathrm{CM}}+Md^2</span><p>plotting measured <i>I</i> versus <i>d<sup>2</sup></i> gives intercept <i>I<sub>CM</sub></i> and slope <i>M</i>. A nonzero linear-in-<i>d</i> residual suggests the presumed center axis is misplaced, because expanding about an offset center introduces a cross term. Curvature or direction dependence can reveal deformation or an axis that is not truly parallel.</p>",
    "heading": "Inverse problems, uncertainty, and identifiability",
    "major": true
   },
   {
    "body": "<p>A body of known mass <i>M=2.00 kg</i> has measured inertia <i>0.180 kg m<sup>2</sup></i> about a presumed center axis. At parallel displacement <i>d=0.300 m</i>, the predicted inertia is</p><span class=\"fl-display\">I=0.180+(2.00)(0.300)^2=0.360\\ \\mathrm{kg\\,m^2}</span><p>Suppose the measured value is <i>0.375±0.004 kg m<sup>2</sup></i>, while the first is <i>0.180±0.003 kg m<sup>2</sup></i>. The <i>0.015</i> discrepancy is several times the combined random uncertainty, so repeating arithmetic is not enough. Possible systematic causes include an incorrectly measured <i>d</i>, a reference axis missing the center of mass, attached fixtures omitted from <i>M</i>, or speed-dependent deformation in the dynamic measurement.</p><p>No theorem is validated by one agreement. Use several positive and negative displacements along a known direction. Because the physical prediction depends on <i>d<sup>2</sup></i>, the values should be symmetric under <i>d→-d</i>. Asymmetry is a particularly sensitive diagnostic of center-location error. This turns the axis theorem into an experimental model rather than merely a table shortcut.</p>",
    "heading": "Worked example 26 - Testing the parallel-axis theorem",
    "kind": "example"
   },
   {
    "body": "<p>Reconstruct four derivations without looking: subsystem grouping, a triangle or semicircle centroid, the parallel-axis theorem, and rotational energy from particle speeds. Then take one unfamiliar composite body and write two independent solution routes, such as direct integration versus component theorems or Pappus versus a volume integral. Before computing, predict the center's direction of shift and bound <i>I</i> between plausible limits. Mastery means the sketch, assumptions, and checks determine the algebra-not the other way around.</p><p>For a final oral test, explain why first moments can cancel while second moments cannot: coordinates carry signs in center-of-mass sums, whereas squared perpendicular distances are nonnegative in inertia. Explain why a hole moves the center away from itself but always subtracts positive inertia about any fixed axis. Then compare three axes through or near one body and rank their inertias without calculation. State which theorem justifies each comparison and where it cannot apply. If any answer depends only on a memorized coefficient, rotate or translate the axis and try again.</p><p>Finally, connect geometry to motion. Given the same torque, predict which body accelerates more; given the same angular speed, rank energy; given the same angular momentum, reverse that energy ranking. For a rolling descent, identify how <i>β=I/(MR<sup>2</sup>)</i> partitions energy and changes center speed. These translations among mass distribution, inertia, torque response, angular momentum, and energy are the chapter's central synthesis. Always finish by naming the body, density model, axis, coordinate origin, and motion constraint; those five labels make every formula physically interpretable.</p>",
    "heading": "Retrieval practice protocol"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 38,
  "groups": [
   {
    "body": "<p><b>1. The center of mass must lie inside the material.</b> A ring, horseshoe, or hollow shell can have its center in empty space.</p><p><b>2. Symmetric outline guarantees geometric center.</b> Density must share the symmetry. Paint, attachments, voids, or thickness changes can shift the mass center.</p><p><b>3. Center of mass is where every force acts.</b> It is a mass first moment. Uniform body forces have a resultant through it, while arbitrary contact forces need not.</p><p><b>4. Center of gravity always equals center of mass.</b> They coincide in a uniform gravitational field; tidal variation can separate them.</p><p><b>5. Composite-body grouping preserves all mechanical properties.</b> Replacing a component by a point at its center preserves total mass and first moment, not its intrinsic inertia.</p><p><b>6. Pappus works for any rotation axis.</b> The simple centroid theorems require the coplanar axis not to intersect the generating curve or region in the ordinary formulation.</p><p><b>7. A hole has physical negative mass.</b> Negative mass is only linear bookkeeping for subtracting material and its moments.</p><p><b>8. Moment of inertia belongs to a body alone.</b> It belongs to a body about a specified axis. Direction and location both matter.</p><p><b>9. Distance to the origin is always used in</b> <i>I</i><b>.</b> Use perpendicular distance to the axis.</p><p><b>10. Equal mass and radius imply equal inertia.</b> Distribution matters; a ring and disk differ.</p><p><b>11. Parallel-axis theorem relates any two axes.</b> They must be parallel, and the reference axis must pass through the center of mass.</p><p><b>12. Perpendicular-axis theorem applies to every object.</b> It requires a planar lamina and concurrent axes.</p><p><b>13. Moving an axis away can reduce inertia.</b> Among parallel axes, the center-of-mass axis is minimal because <i>I=I<sub>CM</sub>+Md<sup>2</sup></i>.</p><p><b>14. Zero velocity of the rolling contact point means zero wheel energy.</b> Other points move; total energy includes translation and rotation.</p><p><b>15. Static friction always removes energy.</b> Ideal static friction at a stationary contact can do no work while providing torque.</p><p><b>16. Angular momentum conservation implies rotational energy conservation.</b> At fixed <i>L</i>, changing <i>I</i> changes <i>K=L<sup>2</sup>/(2I)</i>; internal work or dissipation supplies the difference.</p><p><b>17. An accelerating origin always invalidates the torque law.</b> An origin at the center of mass is special: with nonrotating axis directions, the mass-weighted acceleration correction vanishes, so external torque about that center still equals the inertial rate of change of center-relative angular momentum.</p><p><b>18. Centrifugal force is the only rotating-frame correction.</b> Relative motion on a rotating platform also produces a Coriolis term perpendicular to relative velocity, with magnitude <i>2mΩ v<sub>rel</sub></i>.</p>",
    "heading": "Misconception clinic",
    "kind": "alert"
   },
   {
    "body": "<ul><li>Center of mass is the mass-weighted position:</li></ul><span class=\"fl-display\">\\mathbf R_{\\mathrm{CM}}=\\frac1M\\int\\mathbf r\\,dm</span><ul><li>Subsystems may be replaced by point masses at their own centers for first-moment calculations.</li><li>Reflection and rotational symmetry locate a center only when the mass density shares that symmetry.</li><li>Center of gravity coincides with center of mass in a uniform gravitational field.</li><li>Use <i>dm=λ ds</i>, <i>σ dA</i>, or <i>ρ dV</i> to convert geometry into mass.</li><li>Composite areas add by area weights; holes subtract.</li><li>A triangle centroid lies <i>H/3</i> from its base. A semicircular lamina centroid lies <i>4R/(3π)</i> from its diameter.</li><li>Pappus gives <i>S=(2π d)s</i> for a curve and <i>V=(2π d)A</i> for an area revolved about a permitted external axis.</li><li>Moment of inertia is the second mass moment <i>I=∫ r<sub>⊥</sub><sup>2</sup>dm</i>.</li><li>The parallel-axis theorem is <i>I=I<sub>CM</sub>+Md<sup>2</sup></i>.</li><li>For a planar lamina, <i>I<sub>z</sub>=I<sub>x</sub>+I<sub>y</sub></i> for concurrent perpendicular axes.</li><li>Composite inertias add about one common axis; holes subtract.</li><li>Rotational kinetic energy is <i>K<sub>rot</sub>=Iω<sup>2</sup>/2</i>.</li><li>General planar rigid-body energy is <i>MV<sub>CM</sub><sup>2</sup>/2+I<sub>CM</sub>ω<sup>2</sup>/2</i>.</li><li>Pure rolling adds the constraint <i>V<sub>CM</sub>=ω R</i>.</li><li>At fixed angular momentum, <i>K=L<sup>2</sup>/(2I)</i>, so changing inertia requires an energy transfer.</li><li>External torque about a translating, accelerating center of mass equals <i>d</i><b><i>L</i></b><i><sub>CM</sub>/dt</i> when the axis directions remain inertial.</li><li>In a rotating frame, the Coriolis pseudo-force is <i>-2m</i><b><i>Ω</i></b><i>×</i><b><i>v</i></b><i><sub>rel</sub></i>; the radial-carousel derivation gives the corresponding guide-force magnitude <i>2mΩ v<sub>r</sub></i>.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf R_{\\mathrm{CM}}=\\frac{\\sum_i m_i\\mathbf r_i}M,\\quad \\mathbf R_{\\mathrm{CM}}=\\frac1M\\int\\mathbf r\\,dm</span><span class=\"fl-display\">dm=\\lambda\\,ds,\\quad dm=\\sigma\\,dA,\\quad dm=\\rho\\,dV</span><span class=\"fl-display\">\\mathbf R=\\frac{\\sum_j M_j\\mathbf R_j}{\\sum_j M_j}</span><span class=\"fl-display\">\\bar y_{\\mathrm{triangle}}=\\frac H3,\\quad \\bar y_{\\mathrm{semicircle}}=\\frac{4R}{3\\pi}</span><span class=\"fl-display\">S_{\\mathrm{Pappus}}=2\\pi d s,\\quad V_{\\mathrm{Pappus}}=2\\pi d A</span><p>In the last line <i>d</i> is centroid distance, while <i>s</i> and <i>A</i> are generating curve length and area.</p>",
    "heading": "Centers and densities",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">I=\\sum_i m_ir_{\\perp i}^2,\\quad I=\\int r_\\perp^2\\,dm</span><span class=\"fl-display\">I_\\parallel=I_{\\mathrm{CM}}+Md^2</span><span class=\"fl-display\">I_z=I_x+I_y\\quad\\text{for a planar lamina}</span><span class=\"fl-display\">k=\\sqrt{I/M}</span>",
    "heading": "Inertia",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">K_{\\mathrm{rot}}=\\frac12I\\omega^2,\\quad W=\\int\\tau\\,d\\theta,\\quad P=\\tau\\omega</span><span class=\"fl-display\">K=\\frac12MV_{\\mathrm{CM}}^2+\\frac12I_{\\mathrm{CM}}\\omega^2</span><span class=\"fl-display\">V_{\\mathrm{CM}}=\\omega R\\quad\\text{for pure rolling}</span><span class=\"fl-display\">K_{\\mathrm{rot}}=\\frac{L^2}{2I}\\quad\\text{at a stated }L</span>",
    "heading": "Energy",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">\\boldsymbol\\tau_{\\mathrm{ext,CM}}=\\frac{d\\mathbf L_{\\mathrm{CM}}}{dt}\\quad\\text{for a translating CM origin and nonrotating axes}</span><span class=\"fl-display\">\\mathbf F_{\\mathrm{Cor}}=-2m\\boldsymbol\\Omega\\times\\mathbf v_{\\mathrm{rel}}</span><span class=\"fl-display\">F_t=2m\\Omega v_r\\quad\\text{for a radial guide on a constant-speed platform}</span>",
    "heading": "Center-relative torque and rotating-frame motion",
    "major": true
   },
   {
    "body": "<p><b>Area density</b> <i>σ</i><b>:</b> Mass per area of a lamina.</p><p><b>Center of gravity:</b> Effective point of total gravitational force; coincides with center of mass in uniform gravity.</p><p><b>Center of mass:</b> Mass-weighted average position of a system.</p><p><b>Centroid:</b> Geometric center defined by uniform line, area, or volume weighting.</p><p><b>Composite-body method:</b> Combining component masses and moments, with holes represented by subtraction.</p><p><b>Coriolis pseudo-force:</b> Rotating-frame term <i>-2m</i><b><i>Ω</i></b><i>×</i><b><i>v</i></b><i><sub>rel</sub></i>, perpendicular to relative velocity.</p><p><b>First mass moment:</b> Integral <i>∫</i><b><i>r</i></b> <i>dm=M</i><b><i>R</i></b><i><sub>CM</sub></i>.</p><p><b>Instantaneous center:</b> Point of a planar rigid body having zero velocity at one instant; for pure rolling it is the contact point.</p><p><b>Linear density</b> <i>λ</i><b>:</b> Mass per length.</p><p><b>Moment of inertia:</b> Second mass moment about an axis, <i>∫ r<sub>⊥</sub><sup>2</sup>dm</i>.</p><p><b>Parallel-axis theorem:</b> Relation between a center-of-mass axis and a parallel displaced axis.</p><p><b>Pappus centroid theorems:</b> Relations connecting centroid path to a surface area or volume of revolution.</p><p><b>Perpendicular-axis theorem:</b> For a planar lamina, normal-axis inertia equals the sum about two in-plane concurrent axes.</p><p><b>Radius of gyration:</b> Effective radius <i>k=√(I/M)</i>.</p><p><b>Rolling without slipping:</b> Motion constrained by <i>V<sub>CM</sub>=ω R</i> on a stationary surface.</p><p><b>Rotational kinetic energy:</b> Sum of particle kinetic energies associated with common fixed-axis rotation.</p><p><b>Volume density</b> <i>ρ</i><b>:</b> Mass per volume.</p>",
    "heading": "Glossary"
   },
   {
    "body": "<p>Before accepting any center-of-mass or inertia calculation, write one sentence that names the body, density model, origin, and axis. Then inspect the integration element. Its density factor and geometric measure must produce mass, while every distance in an inertia integral must be perpendicular to the chosen axis. Test the result against symmetry and against a bound set by the nearest and farthest possible mass radii.</p><p>When combining pieces, keep a short ledger containing each signed mass, its centroid, its centroidal inertia, and the distance used in the parallel-axis shift. A removed region carries negative mass and a negative shifted inertia contribution. The final mass must remain positive for an ordinary remaining body. Finally decide which quantity is actually held fixed in a comparison: angular speed, angular momentum, energy, or rolling speed. Those choices lead to different conclusions even when the same moment of inertia appears. This audit catches omitted shifts, wrong axes, inconsistent density, and physically mismatched energy arguments before arithmetic disguises them.</p>",
    "heading": "Final axis audit",
    "major": true
   }
  ]
 }
]);
