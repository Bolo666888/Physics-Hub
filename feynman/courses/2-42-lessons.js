Feynman.add('2-42', 'lessons', [
 {
  "id": "1",
  "title": "Curved spaces with two dimensions",
  "page": 3,
  "groups": [
   {
    "body": "<p>How can inhabitants confined to a surface discover curvature using only distances, angles, and paths inside their world?</p>"
   },
   {
    "body": "<p>Geometry is encoded intrinsically by a metric <i>ds<sup>2</sup>=g<sub>ab</sub>dx<sup>a</sup> dx<sup>b</sup></i>. A geodesic is locally straight according to that metric and locally extremizes length. Plane, sphere, and a plane with spatially varying ruler scale can be compared without relying on an observer outside the surface. Intrinsic curvature is detected by failures of Euclidean relations in sufficiently large local experiments.</p><span class=\"fl-display\">C(r)=2\\pi R\\sin \\left(\\frac rR\\right),\\quad\\alpha +\\beta +\\gamma -\\pi=KA\\quad\\text{for constant }K</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Let <span class=\"fl-inline\">r</span> be distance traveled from the pole along a meridian of a sphere of radius <span class=\"fl-inline\">R</span>. At polar angle <span class=\"fl-inline\">\\theta=r/R</span>, the circle of latitude has radius <span class=\"fl-inline\">R\\sin\\theta</span> in the surrounding drawing. Its measured circumference and small-radius expansion are</p><span class=\"fl-display\">C(r)=2\\pi R\\sin(r/R)</span><span class=\"fl-display\">\\frac{C(r)}{2\\pi r}=1-\\frac{r^2}{6R^2}+O\\!\\left((r/R)^4\\right).</span><p>Positive curvature makes this ratio smaller than one. The leading fractional deficit is <span class=\"fl-inline\">Kr^2/6</span> with <span class=\"fl-inline\">K=1/R^2</span>. A second intrinsic measurement uses a geodesic triangle. At constant curvature its angle excess in radians is <span class=\"fl-inline\">KA</span>.</p><p>A position-dependent ruler scale on a plate similarly defines a metric. A path that is locally straight according to those rulers can appear curved in an external drawing. The circle and triangle tests use only distances and angles measured on the surface.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Curvature can be measured from within. Extrinsic bending describes how a surface sits in a higher-dimensional space, while intrinsic curvature describes its metric. A cylinder is extrinsically bent but locally intrinsically flat because it can be unrolled without stretching. A sphere cannot be flattened without changing distances. Parallel transport around a small loop gives another intrinsic curvature test.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Let <i>R→∞</i> or <i>r/R→0</i>; circumference tends to <i>2π r</i> and triangle excess tends to zero. A spherical triangle with three right angles has positive excess. Unrolling a cylinder preserves all local distances. Coordinate changes can alter metric components but not measured curvature.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Simple circumference and angle formulas assume constant curvature and sufficiently simple regions. A saddle has negative curvature and triangle angle deficit. Global topology can produce noncontractible loops even when local curvature vanishes, so curvature and topology are distinct.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A surface need not visibly bend into an external dimension to be intrinsically curved. Conversely, a visibly bent sheet can remain intrinsically flat. Curved coordinate lines on a flat plane do not make the plane curved.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Mapmaking, geodesy, shells, lensing analogs, computer graphics, and general relativity use metrics and intrinsic tests rather than an imagined external viewpoint.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-42T-05-15.webp\" alt=\"Curved Surface · intrinsic measurements reveal curvature without embedding the surface in another space\"></button><figcaption>Plane, sphere, hot-plate metric, and cylinder compare intrinsic measurements with external appearance.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Surveyors on a sphere of radius 6000 km mark out a triangular region bounded by the shorter arcs of three great circles. Their interior angles are <span class=\"fl-inline\">75^\\circ</span>, <span class=\"fl-inline\">58^\\circ</span> and <span class=\"fl-inline\">49^\\circ</span>. Find the area using measurements available on the surface.</p><p>The sum is <span class=\"fl-inline\">182^\\circ</span>. The excess over a plane triangle is <span class=\"fl-inline\">2^\\circ</span>, or <span class=\"fl-inline\">\\pi/90</span> radians. On a surface of constant Gaussian curvature <span class=\"fl-inline\">K=1/R^2</span>, the excess in radians is <span class=\"fl-inline\">KA</span> for a triangle with geodesic sides.</p><span class=\"fl-display\">A=R^2\\frac{\\pi}{90}\\simeq1.26\\times10^6\\,\\mathrm{km^2}.</span><p>The unit of area comes entirely from <span class=\"fl-inline\">R^2</span>. The angle sum is dimensionless. Cutting the region in two by a geodesic would split the excess between the two smaller triangles because the additional straight angle cancels one extra subtraction of <span class=\"fl-inline\">\\pi</span>.</p>",
    "heading": "Worked example - Measuring the area of a country from three angles",
    "kind": "example"
   },
   {
    "body": "<p>Would the same formula work if one edge followed a circle of latitude away from the equator? Which assumption would need checking?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>A non-equatorial parallel on a sphere curves within the surface. It fails the geodesic condition, so its turning contributes to the angle balance. One must include the integrated geodesic curvature along that edge before inferring area from the measured angles.</p>"
   },
   {
    "heading": "Worked Example · Estimate curvature with a measuring wheel",
    "kind": "example",
    "body": "<p>On a nearly flat patch of a sphere the measured circumference of a geodesic circle of radius <span class=\"fl-inline\">100\\,\\mathrm m</span> is <span class=\"fl-inline\">0.040\\%</span> below <span class=\"fl-inline\">2\\pi r</span>. Estimate its Gaussian curvature and the sphere’s radius.</p><p><b>Solution.</b> Convert the fractional deficit to <span class=\"fl-inline\">0.00040</span> before solving the leading small-circle relation.</p><span class=\"fl-display\">K\\simeq\\frac{6(0.00040)}{(100\\,\\mathrm m)^2}=2.4\\times10^{-7}\\,\\mathrm{m^{-2}}</span><span class=\"fl-display\">R=K^{-1/2}\\simeq2.04\\,\\mathrm{km}</span><p>The inferred <span class=\"fl-inline\">r/R\\simeq0.049</span> is small. The next term <span class=\"fl-inline\">(r/R)^4/120</span> in the ratio is about <span class=\"fl-inline\">4.8\\times10^{-8}</span>, much smaller than the measured deficit.</p>"
   },
   {
    "heading": "Self-check · Repeat at half the radius",
    "kind": "check",
    "body": "<p>Repeat the measurement at <span class=\"fl-inline\">r=50\\,\\mathrm m</span> on the same sphere. By what factors do the fractional deficit and the missing length <span class=\"fl-inline\">2\\pi r-C(r)</span> change?</p>",
    "answer": "<p>To leading order the fractional deficit scales as <span class=\"fl-inline\">r^2</span> and becomes a quarter as large, about <span class=\"fl-inline\">0.010\\%</span>. The missing length also includes the factor <span class=\"fl-inline\">2\\pi r</span>.</p><span class=\"fl-display\">2\\pi r-C(r)\\simeq\\frac{\\pi K r^3}{3}</span><p>It falls to one eighth of its former value, from about <span class=\"fl-inline\">0.251\\,\\mathrm m</span> to <span class=\"fl-inline\">0.0314\\,\\mathrm m</span>.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Curvature in three-dimensional space",
  "page": 5,
  "groups": [
   {
    "body": "<p>How can curvature be defined and tested inside three-dimensional space when no observer can step into an extra spatial direction?</p>"
   },
   {
    "body": "<p>Measure small geodesic triangles, spheres, and parallel-transport loops using the three-dimensional metric <i>g<sub>ij</sub></i>. Curvature depends on the two-dimensional plane chosen at a point; the Riemann tensor collects these sectional curvatures. A small geodesic ball's circumference, area, or volume deviates from Euclidean prediction by terms involving curvature.</p><span class=\"fl-display\">\\Delta V^\\mu =-\\frac12 R^\\mu {}_{\\nu\\alpha \\beta }V^\\nu\\Sigma^{\\alpha \\beta },\\quad\\frac{D^2\\xi^i}{Ds^2}=-R^i{}_{jkl}u^j\\xi^ku^l</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Carry a vector around a tiny oriented loop. The antisymmetric area components <span class=\"fl-inline\">\\Sigma^{12}</span> and <span class=\"fl-inline\">\\Sigma^{21}</span> for a loop in the <span class=\"fl-inline\">12</span> plane are <span class=\"fl-inline\">A</span> and <span class=\"fl-inline\">-A</span>. The corresponding curvature components have opposite signs too. This cancels the factor of one half in the transport formula and leaves, to leading order,</p><span class=\"fl-display\">\\Delta V^i=-R^i{}_{j12}V^j A.</span><p>Repeating in another plane probes a different component. A second approach follows neighboring geodesics. With unit tangent <span class=\"fl-inline\">\\mathbf u</span> and an initially perpendicular separation <span class=\"fl-inline\">\\boldsymbol\\xi</span>, project the deviation equation on the initial separation direction. For initially parallel geodesics, the initial separation length <span class=\"fl-inline\">d</span> satisfies</p><span class=\"fl-display\">d''(0)=-K(\\mathbf u,\\boldsymbol\\xi)d(0),\\qquad d'(0)=0.</span><p>Here <span class=\"fl-inline\">K</span> is the sectional curvature of the chosen plane. Its sign tells whether this pair begins to converge or diverge. A direction-averaged volume measurement can hide individual differences between planes. Both tests use measurements within the space.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Curvature is a local relation among internal measurements. In three spatial dimensions the Riemann tensor has more information than a single scalar average, although in three dimensions it is algebraically determined by the Ricci tensor. A coordinate grid can look distorted in flat space, while true curvature remains after all coordinate relabelings.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>For a small loop with both sides halved, the leading transport difference falls by a factor of four. Reversing the loop orientation changes its sign. For geodesic deviation at fixed curvature, halving the initial separation halves the relative acceleration, so acceleration divided by separation can remain finite even in the small-separation limit.</p><p>In Euclidean space both tests give zero. Complete tensor contractions give coordinate-independent scalar quantities, while an individual component refers to a specified basis.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Spatial curvature depends on the chosen spacelike slice of spacetime in relativity; it is not by itself the complete gravitational field. Coordinates can hide or exaggerate spatial metric variation. Large loops mix curvature variations and topology.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Three-dimensional curvature does not require identifying a fourth spatial direction into which space bends. The definition is operational and intrinsic. A single scalar curvature value also does not determine every directional tidal effect in four-dimensional spacetime.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Geodesic surveying, numerical relativity, cosmological spatial geometry, and tidal measurements reconstruct curvature from relations among nearby paths and transported directions.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-42T-07-12.webp\" alt=\"Intrinsic Curvature · intrinsic measurements reveal curvature without embedding the surface in another space\"></button><figcaption>Small loops and neighboring geodesics reveal directional intrinsic curvature without an embedding.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Imagine a three-dimensional space made of a spherical surface and an independent straight direction <span class=\"fl-inline\">z</span>. Moving in <span class=\"fl-inline\">z</span> leaves all distances within the surface unchanged. Two nearby geodesics start on the equator and run north, separated by a small equatorial distance <span class=\"fl-inline\">d</span>. Compare that separation after distance <span class=\"fl-inline\">s</span> with the separation of two copies of a meridian displaced in <span class=\"fl-inline\">z</span>.</p><p>The radius of a latitude circle after travel <span class=\"fl-inline\">s</span> is <span class=\"fl-inline\">R\\cos(s/R)</span>, so the first pair has separation</p><span class=\"fl-display\">d_1(s)\\simeq d\\cos(s/R)\\simeq d\\left(1-\\frac{s^2}{2R^2}\\right).</span><p>The second pair keeps its original <span class=\"fl-inline\">z</span> separation, <span class=\"fl-inline\">d_2(s)=d</span>. The same direction of travel gives different relative accelerations for different directions of separation. One scalar measurement cannot describe all the curvature information in this space.</p>",
    "heading": "Worked example - Detecting different curvatures in different planes",
    "kind": "example"
   },
   {
    "body": "<p>Starting with <span class=\"fl-inline\">d=1</span> m in each case, what approximate difference develops after <span class=\"fl-inline\">s=0.10R</span>? What curvature does the unchanged separation indicate in the mixed plane?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The first pair closes by about <span class=\"fl-inline\">d(0.10)^2/2=0.005</span> m, or 5 mm. The second pair stays 1 m apart. Its zero relative acceleration indicates zero sectional curvature in the plane spanned by the meridian direction and the independent <span class=\"fl-inline\">z</span> direction.</p>"
   },
   {
    "heading": "Self-check · Recover curvature from neighboring paths",
    "kind": "check",
    "body": "<p>Two initially parallel geodesics start <span class=\"fl-inline\">0.80\\,\\mathrm m</span> apart. After each travels <span class=\"fl-inline\">4.0\\,\\mathrm m</span> their separation is <span class=\"fl-inline\">0.79936\\,\\mathrm m</span>. Using a quadratic expansion and nearly constant curvature, estimate the sectional curvature. Which sign would an increasing separation give?</p>",
    "answer": "<p>With no initial relative slope, the leading change is <span class=\"fl-inline\">-Kd(0)s^2/2</span>. Inverting gives</p><span class=\"fl-display\">K\\simeq\\frac{2(0.80000-0.79936)}{0.80(4.0)^2}\\,\\mathrm{m^{-2}}=1.0\\times10^{-4}\\,\\mathrm{m^{-2}}.</span><p>A positive initial increase at quadratic order would imply negative curvature. An unknown initial slope could mimic the change, so the parallel starting condition matters.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Our space is curved",
  "page": 7,
  "groups": [
   {
    "body": "<p>What does matter have to do with curvature, and why can gravitational tidal curvature exist in a region containing no local matter?</p>"
   },
   {
    "body": "<p>The lecture motivates curvature using deviations of small spheres from Euclidean radius-area relations. Modern relativity places the statement in four-dimensional spacetime: stress-energy influences spacetime curvature. A chosen three-dimensional space slice may be curved, but gravity is not completely captured by that slice alone. Outside matter, Ricci curvature can vanish while the full Riemann tensor remains nonzero.</p><span class=\"fl-display\">R_{\\mu \\nu}=0\\quad\\text{in vacuum without }\\Lambda,\\quad R^\\mu {}_{\\nu\\alpha \\beta }\\ne0\\quad\\text{can still hold}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Use neighboring particles initially at rest relative to one another to separate a common fall from the change in gravity across a cloud. In the weak-field limit write <span class=\"fl-inline\">\\mathbf g=-\\nabla\\Phi</span>. For separation <span class=\"fl-inline\">\\boldsymbol\\xi</span> the relative acceleration to first order is</p><span class=\"fl-display\">\\ddot\\xi_i\\simeq\\sum_j T_{ij}\\xi_j,\\qquad T_{ij}=\\partial_j g_i=-\\partial_i\\partial_j\\Phi.</span><p>The trace is <span class=\"fl-inline\">-\\nabla^2\\Phi=-4\\pi G\\rho</span> in Newtonian gravity. Outside a spherical mass, put <span class=\"fl-inline\">\\mathbf g=-GM\\mathbf r/r^3</span> and differentiate both the numerator and denominator.</p><span class=\"fl-display\">T_{ij}=\\frac{GM}{r^3}(3n_i n_j-\\delta_{ij}),\\qquad \\mathbf n=\\frac{\\mathbf r}{r}</span><p>The trace vanishes since <span class=\"fl-inline\">\\sum_i n_i^2=1</span>, yet the matrix can still stretch and compress a cloud in different directions. This is the weak-field example of a relativistic vacuum with zero Ricci tensor and nonzero Weyl curvature. In matter the relativistic source also contains stresses and energy currents.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Matter and energy source curvature, but the relationship is local, tensorial, and includes momentum flux, pressure, and stress. Saying mass curves space is a useful opening slogan, not the full field equation. A vacuum can contain gravitational waves or the exterior field of a star. The curvature scale near Earth is small, which is why direct spatial-geometric deviations are hard to measure while clock and orbit effects are accessible.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Far from an isolated source, curvature approaches zero in an asymptotically flat model. At one event a freely falling frame can remove connection-like gravitational acceleration, but not tidal relative acceleration across a finite laboratory. In vacuum with zero cosmological constant, <span class=\"fl-inline\">R_{\\mu\\nu}=0</span>. Flatness requires all components of <span class=\"fl-inline\">R^\\mu{}_{\\nu\\alpha\\beta}</span> to vanish, a stronger condition.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The chapter's radius-excess picture is pedagogical and does not replace the full Einstein tensor. Strong fields, cosmology, rotation, gravitational radiation, and nonzero cosmological constant require the complete spacetime description.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Curvature is not confined to the interior of matter. Nor does every spatial slice have a unique observer-independent curvature; slicing spacetime into space and time is partly a coordinate and observer choice. Observable spacetime curvature is the safer invariant statement.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Planetary tides, satellite orbits, gravitational-wave detectors, black-hole exteriors, and cosmology measure consequences of spacetime curvature even where local matter density is negligible.</p>",
    "heading": "Applications"
   },
   {
    "body": "<p>Far outside a spherical mass, release a tiny freely falling sphere of test particles with no initial relative velocity. In the weak-field limit, how can it distort while the local mass density is zero?</p><p>Along a radial separation the inward acceleration <span class=\"fl-inline\">-GM/r^2</span> becomes less negative outward. Differentiating gives a stretching rate per unit separation <span class=\"fl-inline\">2GM/r^3</span>. Across a transverse separation the equal inward arrows point slightly toward each other. Their angular difference is the separation divided by <span class=\"fl-inline\">r</span>, giving <span class=\"fl-inline\">-GM/r^3</span> in each transverse direction.</p><span class=\"fl-display\">\\frac{\\ddot\\ell_i}{\\ell_i}=\\frac{GM}{r^3}\\,(2,-1,-1)_i.</span><p>The three fractional accelerations sum to zero. Initially the cloud stretches radially and narrows sideways with no second-order change of volume. This measurable distortion is compatible with the vacuum field equation.</p>",
    "heading": "Worked example - A small cloud falling through empty space",
    "kind": "example"
   },
   {
    "body": "<p>In the same weak-field model, what would the initial trace of these three fractional accelerations be inside matter of uniform density <span class=\"fl-inline\">\\rho</span>?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The trace is the divergence of acceleration. Since <span class=\"fl-inline\">\\mathbf g=-\\nabla\\Phi</span> and <span class=\"fl-inline\">\\nabla^2\\Phi=4\\pi G\\rho</span>, it equals <span class=\"fl-inline\">-4\\pi G\\rho</span>. The negative sign indicates initial volume focusing for a cloud released with no relative velocity.</p>"
   },
   {
    "heading": "Self-check · Can one pair of particles miss a tide?",
    "kind": "check",
    "body": "<p>A pair of test particles outside a spherical mass starts with separation <span class=\"fl-inline\">d</span> at angle <span class=\"fl-inline\">\\theta</span> to the radial direction and no initial relative velocity. At what acute angle is the initial acceleration of their distance zero? Does their relative acceleration vector vanish?</p>",
    "answer": "<p>Project the tidal acceleration back onto the direction of separation. With the initial relative velocity zero,</p><span class=\"fl-display\">\\frac{\\ddot d}{d}=\\frac{GM}{r^3}(3\\cos^2\\theta-1).</span><p>The projection vanishes at <span class=\"fl-inline\">\\theta=\\arccos(1/\\sqrt3)\\simeq54.7^\\circ</span>. The vector still has a perpendicular component. Its radial and transverse parts are multiplied by <span class=\"fl-inline\">2GM/r^3</span> and <span class=\"fl-inline\">-GM/r^3</span>, respectively. A single distance measurement can miss this change of direction.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Geometry in space-time",
  "page": 8,
  "groups": [
   {
    "body": "<p>How do clocks and rulers combine into an invariant spacetime interval, and why is proper time the natural length of a timelike worldline?</p>"
   },
   {
    "body": "<p>An event has coordinates <i>x<sup>μ</sup>=(ct,x,y,z)</i>. In flat spacetime with signature <i>(+,-,-,-)</i>, <i>ds<sup>2</sup>=c<sup>2</sup>dt<sup>2</sup>-d</i> <b><i>x</i></b> <i><sup>2</sup></i>. For a timelike worldline, proper time is <i>dτ=ds/c</i>, the time read by a clock traveling on that path. In curved spacetime, replace the constant Minkowski coefficients by a position-dependent metric <i>g<sub>μν</sub>(x)</i>.</p><span class=\"fl-display\">ds^2=g_{\\mu \\nu}dx^\\mu  dx^\\nu,\\quad d\\tau =\\frac1c\\sqrt{g_{\\mu \\nu}dx^\\mu  dx^\\nu},\\quad ds^2=0\\quad\\text{for light}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For two nearby events on a timelike path in a flat inertial frame put <span class=\"fl-inline\">d\\mathbf x=\\mathbf v\\,dt</span>. Factoring <span class=\"fl-inline\">c^2dt^2</span> out of the interval gives</p><span class=\"fl-display\">d\\tau=\\frac{\\sqrt{c^2dt^2-d\\mathbf x^2}}{c}=dt\\sqrt{1-v^2/c^2}.</span><p>A boost in the <span class=\"fl-inline\">x</span> direction with speed <span class=\"fl-inline\">\\beta c</span> mixes the two coordinate differences. Write <span class=\"fl-inline\">u=c\\,dt</span> and <span class=\"fl-inline\">w=dx</span>. Then</p><span class=\"fl-display\">(u')^2-(w')^2=\\frac{(u-\\beta w)^2-(w-\\beta u)^2}{1-\\beta^2}=u^2-w^2.</span><p>The transverse differences are unchanged. Thus every inertial observer agrees on the sign of <span class=\"fl-inline\">ds^2</span>, which for this signature is positive for timelike, zero for null and negative for spacelike separations.</p><p>In curved spacetime this flat form holds locally in an inertial frame. To accumulate the reading of a clock along an extended path, integrate <span class=\"fl-inline\">d\\tau</span> using the metric and velocity at each event.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Coordinates are labels; a metric turns coordinate differences into measured intervals. Two clocks following different worldlines between reunion events can accumulate different proper times without either clock malfunctioning. A photon follows a null path and has zero proper time along it; one must use an affine parameter rather than a photon's rest frame.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>At rest in Minkowski coordinates, <i>dτ=dt</i>. Motion makes <i>dτ&lt;dt</i>. Light gives <i>ds<sup>2</sup>=0</i>. Changing coordinates may introduce off-diagonal or varying metric components even in flat spacetime, so curvature must be tested separately from component appearance.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>One coordinate chart may not cover an entire curved spacetime. Proper time is defined only along timelike curves. Simultaneity and spatial distance between separated events depend on observer conventions, whereas the interval and a clock's accumulated proper time are invariant.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Time is not a universal scalar flowing identically at every location. Coordinate time is not automatically what a local clock reads. Also, a complicated metric does not by itself prove curvature; accelerated or curvilinear coordinates can complicate flat spacetime.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Particle lifetimes, navigation, GPS, accelerator timing, twin comparisons, causal diagrams, and relativistic simulations all depend on invariant intervals and path-dependent proper time.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-42T-10-14.webp\" alt=\"Spacetime Geometry · light cones organize causal spacetime intervals and the geometry of motion\"></button><figcaption>Timelike, null, and spacelike intervals organize worldlines and proper time.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>In an inertial laboratory two flashes occur 5.0 microseconds apart at points separated by 1200 m along <span class=\"fl-inline\">x</span>. Can one moving clock pass through both events, and what does it read between them? Use <span class=\"fl-inline\">c\\simeq300\\,\\mathrm{m/\\mu s}</span>.</p><p>Traveling between the events requires <span class=\"fl-inline\">v=1200/5=240\\,\\mathrm{m/\\mu s}</span>, or <span class=\"fl-inline\">0.80c</span>. This is possible because <span class=\"fl-inline\">c\\Delta t=1500</span> m exceeds the spatial separation. The spacetime interval determines the time measured by the inertial clock.</p><span class=\"fl-display\">\\begin{aligned}(c\\Delta\\tau)^2&amp;=(1500\\,\\mathrm m)^2-(1200\\,\\mathrm m)^2,\\\\c\\Delta\\tau&amp;=900\\,\\mathrm m.\\end{aligned}</span><p>Its reading advances by 3.0 microseconds. In its rest frame both flashes occur at its position, so this time can be read from the same clock without synchronizing two separated instruments.</p>",
    "heading": "Worked example - Reconstructing the frame in which two events coincide in space",
    "kind": "example"
   },
   {
    "body": "<p>Keep the separation of 1200 m but reduce the time gap to 3.0 microseconds. Can an inertial frame now make the events simultaneous?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Yes. Their separation is spacelike because <span class=\"fl-inline\">c\\Delta t=900</span> m. Setting <span class=\"fl-inline\">\\Delta t'=\\gamma(\\Delta t-v\\Delta x/c^2)</span> to zero gives <span class=\"fl-inline\">v/c=c\\Delta t/\\Delta x=0.75</span>. No physical clock can visit both events because that would require a speed above <span class=\"fl-inline\">c</span>.</p>"
   },
   {
    "heading": "Self-check · Find the frame at the null boundary",
    "kind": "check",
    "body": "<p>Change the time between two flashes <span class=\"fl-inline\">1200\\,\\mathrm m</span> apart to exactly <span class=\"fl-inline\">1200\\,\\mathrm m/c</span>, about <span class=\"fl-inline\">4.0\\,\\mu\\mathrm s</span>. Can a boost make either the time or space separation vanish? What happens in a frame moving at <span class=\"fl-inline\">0.60c</span> along the light pulse?</p>",
    "answer": "<p>The two differences satisfy <span class=\"fl-inline\">c\\Delta t=\\Delta x&gt;0</span>. Both transform with the same positive factor for every physical boost along the pulse.</p><span class=\"fl-display\">\\frac{\\Delta x'}{\\Delta x}=\\frac{c\\Delta t'}{c\\Delta t}=\\sqrt{\\frac{1-\\beta}{1+\\beta}}</span><p>At <span class=\"fl-inline\">\\beta=0.60</span> the factor is <span class=\"fl-inline\">1/2</span>. The events remain distinct, <span class=\"fl-inline\">600\\,\\mathrm m</span> apart and about <span class=\"fl-inline\">2.0\\,\\mu\\mathrm s</span> apart. The interval vanishes in both frames. Making either coordinate difference zero would require a light-speed boost.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Gravity and the principle of equivalence",
  "page": 10,
  "groups": [
   {
    "body": "<p>Which gravitational effects can a freely falling laboratory remove, and why do tidal effects prevent a global identification of gravity with acceleration?</p>"
   },
   {
    "body": "<p>Universality of free fall makes a small freely falling laboratory locally inertial: freely released objects remain at rest or move uniformly relative to it for a short time and small region. Conversely, an accelerating rocket produces weight-like effects. The equivalence is local because a real gravitational field varies in magnitude and direction across space.</p><span class=\"fl-display\">m_\\mathrm i\\mathbf a=m_\\mathrm g\\mathbf g,\\quad m_\\mathrm i=m_\\mathrm g\\Rightarrow\\mathbf a=\\mathbf g</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>From <span class=\"fl-inline\">m_{\\rm i}\\mathbf a=m_{\\rm g}\\mathbf g</span>, all test bodies with the same ratio of gravitational to inertial mass have the same acceleration. Choosing units so this ratio is one gives <span class=\"fl-inline\">\\mathbf a=\\mathbf g</span>. In a small supported laboratory bodies fall toward the floor. In a rocket accelerating upward through empty space the floor rises to meet released bodies.</p><p>For a freely falling laboratory with nonrotating axes, let its center be <span class=\"fl-inline\">\\mathbf r_0(t)</span> and a released object be at <span class=\"fl-inline\">\\mathbf r_0+\\boldsymbol\\xi</span>. Subtract their accelerations in the weak-field limit.</p><span class=\"fl-display\">\\ddot{\\boldsymbol\\xi}=\\mathbf g(\\mathbf r_0+\\boldsymbol\\xi)-\\mathbf g(\\mathbf r_0)</span><span class=\"fl-display\">=(\\boldsymbol\\xi\\cdot\\nabla)\\mathbf g(\\mathbf r_0)+O(|\\boldsymbol\\xi|^2)</span><p>A uniform part cancels. The gradient remains, limiting how large and how long an experiment can be before tidal effects become detectable.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The principle is stronger than a numerical equality of two masses: local nongravitational laws take special-relativistic form in a freely falling frame. It does not say a supported laboratory is inertial, that gravity is fictitious globally, or that curvature vanishes. Tidal effects are precisely the invariant remainder.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>A pointlike freely falling observer feels weightless, while an extended swarm can stretch or squeeze. An accelerating rocket with constant proper acceleration reproduces a uniform field only over a limited region. Reversing rocket acceleration reverses the apparent weight direction.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Rotation introduces Coriolis and centrifugal signatures; finite laboratories detect gradients; extended time intervals accumulate curvature effects. Quantum probes still obey local equivalence tests but can be sensitive to tidal phase differences.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The principle of equivalence does not claim every gravitational field is globally identical to one accelerated coordinate system. It lets connection effects vanish locally, not the curvature tensor over a finite region.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Free-fall experiments, inertial navigation, orbiting laboratories, gravitational redshift arguments, and the geometric formulation of gravity all rest on local equivalence.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-42T-12-15.webp\" alt=\"Equivalence Elevator · a · locally, uniform acceleration and a uniform gravitational field are equivalent\"></button><figcaption>A small elevator compares supported gravity, acceleration, free fall, and tidal limitations.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A small cabin in empty space accelerates upward with acceleration <span class=\"fl-inline\">g</span>. At one instant a light pulse leaves one wall horizontally toward a detector a distance <span class=\"fl-inline\">L</span> across. In the inertial frame momentarily comoving with the cabin, by how much does the pulse miss a detector mounted level with the emitter?</p><p>During the short transit the light travels straight in the inertial frame, while the receiving wall moves up. For <span class=\"fl-inline\">gL/c^2\\ll1</span> the flight time is approximately <span class=\"fl-inline\">L/c</span> and the wall rises by</p><span class=\"fl-display\">\\Delta y\\simeq\\frac{g}{2}\\left(\\frac{L}{c}\\right)^2.</span><p>For <span class=\"fl-inline\">L=30</span> m and <span class=\"fl-inline\">g=9.8\\,\\mathrm{m/s^2}</span> the pulse arrives about <span class=\"fl-inline\">4.9\\times10^{-14}</span> m below the mark. Equivalence predicts the same local result in a supported laboratory in a nearly uniform gravitational field. This argument alone cannot determine the integrated bending along a path past a star.</p>",
    "heading": "Worked example - A light beam crossing an accelerating cabin",
    "kind": "example"
   },
   {
    "body": "<p>Release the entire laboratory into free fall just before emission, with zero relative velocity between emitter and detector. Which part of the predicted displacement disappears?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The common acceleration relative to the supported frame disappears from the local falling description. To leading order the beam strikes the level mark. Residual effects over a finite laboratory can arise from tidal variations, which a single falling frame cannot eliminate everywhere.</p>"
   },
   {
    "heading": "Self-check · Shrink the laboratory or shorten the experiment",
    "kind": "check",
    "body": "<p>In a freely falling lab two test masses are initially <span class=\"fl-inline\">2.0\\,\\mathrm m</span> apart along a direction with stretching rate per separation <span class=\"fl-inline\">3.0\\times10^{-6}\\,\\mathrm{s^{-2}}</span>. They start with zero relative velocity. Estimate the change of separation in one second. Which reduces it more, halving the separation or halving the time?</p>",
    "answer": "<p>The relative acceleration is initially <span class=\"fl-inline\">6.0\\times10^{-6}\\,\\mathrm{m/s^2}</span>. Over a short interval with nearly constant gradient <span class=\"fl-inline\">T</span>,</p><span class=\"fl-display\">\\Delta d\\simeq\\tfrac12 Td\\,t^2=3.0\\,\\mu\\mathrm m.</span><p>Halving <span class=\"fl-inline\">d</span> leaves <span class=\"fl-inline\">1.5\\,\\mu\\mathrm m</span>. Halving the observation time leaves <span class=\"fl-inline\">0.75\\,\\mu\\mathrm m</span>. The leading tidal displacement is linear in the apparatus size and quadratic in the elapsed time.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "The speed of clocks in a gravitational field",
  "page": 12,
  "groups": [
   {
    "body": "<p>How does local equivalence predict that identical clocks at different gravitational potentials accumulate time at different rates?</p>"
   },
   {
    "body": "<p>Consider a weak, static field with Newtonian potential <i>Φ</i>, more negative deeper in a gravitational well. A clock at rest has <i>dτ/dt≈1+Φ/c<sup>2</sup></i> relative to a chosen distant coordinate time. Only potential differences are observable in a comparison. Higher potential clocks run faster than lower potential clocks.</p><span class=\"fl-display\">\\frac{f_\\text{clock high}-f_\\text{clock low}}{f_\\text{clock low}}\\approx\\frac{\\Phi_\\mathrm{high}-\\Phi_\\mathrm{low}}{c^2},\\quad\\frac{f_\\text{rec high}}{f_\\text{emit low}}\\approx1-\\frac{\\Phi_\\mathrm{high}-\\Phi_\\mathrm{low}}{c^2}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>In a rocket accelerating upward at <span class=\"fl-inline\">g</span>, a pulse takes about <span class=\"fl-inline\">H/c</span> to travel from floor to ceiling. In the inertial frame instantaneously at rest with the emitter, the receiver gains upward speed <span class=\"fl-inline\">gH/c</span> during the trip. To first order the received frequency is lower by the fraction <span class=\"fl-inline\">gH/c^2</span>.</p><p>For stationary clocks in a weak static gravitational field write <span class=\"fl-inline\">N=d\\tau/dt\\simeq1+\\Phi/c^2</span>. Two pulses sent along the same fixed path have the same coordinate-time separation at reception as at emission. The proper times between pulses differ.</p><span class=\"fl-display\">\\Delta\\tau_{\\rm low}=N_{\\rm low}\\Delta t,\\qquad \\Delta\\tau_{\\rm high}=N_{\\rm high}\\Delta t</span><span class=\"fl-display\">\\frac{f_{\\rm rec,high}}{f_{\\rm emit,low}}=\\frac{N_{\\rm low}}{N_{\\rm high}}\\simeq1-\\frac{\\Phi_{\\rm high}-\\Phi_{\\rm low}}{c^2}</span><p>The higher clock accumulates more proper time between pulses, so it counts fewer arriving cycles per local second. The same sign follows from the extra work needed to raise an excited atom. Its additional mass <span class=\"fl-inline\">\\Delta E/c^2</span> requires extra lifting work <span class=\"fl-inline\">\\Delta E\\,\\Delta\\Phi/c^2</span>.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A photon sent upward from lower potential is received with lower frequency relative to the upper clock: gravitational redshift. A signal sent downward is blueshifted. One may describe the photon as changing energy in a stationary-coordinate account or describe different clock rates; the invariant prediction is the ratio measured by emitter and receiver.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>The fractional effect is dimensionless and vanishes for zero height or gravity. Higher clocks accumulate more proper time in the weak static field. Reversing signal direction reverses redshift versus blueshift. Special-relativistic motion of a transported clock must be included separately.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The linear formula assumes <i>|ΔΦ|/c<sup>2</sup>&lt;&lt;1</i>, a static field, and clocks held at rest. Strong fields use the full metric. A gravitational potential is coordinate-dependent, but the frequency ratio between specified observers is observable.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Gravitational redshift is not ordinary energy loss in a way independent of observers, and identical clocks do not tick at intrinsically different local rates when each is examined beside itself. The difference appears when separated clocks or exchanged signals are compared.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Optical-clock height measurements, GPS corrections, atomic interferometry, astrophysical spectral shifts, and precision tests of relativity measure gravitational time dilation.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-42T-13-16.webp\" alt=\"Gravitational Clock · lower clock · upper clock · gravitational potential changes proper-time rate and shifts exchanged light\"></button><figcaption>Separated clocks and exchanged light signals show weak-field redshift and blueshift.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Compare a clock on the surface of a nonrotating spherical planet of radius <span class=\"fl-inline\">R</span> with one in a circular orbit of radius <span class=\"fl-inline\">r</span>. Work in a weak field. At what orbital radius do they keep time at the same rate relative to a common distant time coordinate?</p><p>A slowly moving clock has rate <span class=\"fl-inline\">1+\\Phi/c^2-v^2/(2c^2)</span> to this order. The surface clock is stationary and has <span class=\"fl-inline\">\\Phi=-GM/R</span>. For the orbit, Newtonian circular balance gives <span class=\"fl-inline\">v^2=GM/r</span>. Combine the potential and speed terms before comparing.</p><span class=\"fl-display\">\\begin{aligned}\\frac{d\\tau_{\\rm orbit}}{dt}&amp;\\simeq1-\\frac{3GM}{2rc^2},\\\\ \\frac{d\\tau_{\\rm surface}}{dt}&amp;\\simeq1-\\frac{GM}{Rc^2}.\\end{aligned}</span><p>Equality requires <span class=\"fl-inline\">r=3R/2</span>, an altitude of <span class=\"fl-inline\">R/2</span>. Below this radius the speed penalty wins. Farther out the greater gravitational potential wins.</p>",
    "heading": "Worked example - Balancing motion against gravitational clock gain",
    "kind": "example"
   },
   {
    "body": "<p>A clock hovers at that same radius using thrust. How fast does it run relative to the surface clock to first order?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The hovering clock has no orbital speed term. Its fractional gain over the surface rate is <span class=\"fl-inline\">GM(1/R-1/r)/c^2=GM/(3Rc^2)</span>. At equal potential the orbiting clock runs more slowly than the hovering one because of its motion.</p>"
   },
   {
    "heading": "Self-check · Compare a day of ticks and a signal sent upward",
    "kind": "check",
    "body": "<p>Take <span class=\"fl-inline\">g=10\\,\\mathrm{m/s^2}</span>, <span class=\"fl-inline\">c=3.0\\times10^8\\,\\mathrm{m/s}</span> and a height difference of <span class=\"fl-inline\">90\\,\\mathrm m</span>. How far ahead does the upper stationary clock get over one day? A lower transmitter emits at <span class=\"fl-inline\">10^{10}\\,\\mathrm{Hz}</span> by its own clock. What shift does the upper receiver measure?</p>",
    "answer": "<p>The positive fractional rate difference of the clocks is <span class=\"fl-inline\">gH/c^2=10^{-14}</span>. Multiply by <span class=\"fl-inline\">86\\,400\\,\\mathrm s</span> for the gain.</p><span class=\"fl-display\">\\Delta\\tau_{\\rm gain}=8.64\\times10^{-10}\\,\\mathrm s=0.864\\,\\mathrm{ns}</span><p>The upward signal has the opposite fractional shift, giving <span class=\"fl-inline\">f_{\\rm rec}-f_{\\rm emit}\\simeq-10^{-4}\\,\\mathrm{Hz}</span>. The signs are consistent because the upper clock runs faster.</p>"
   }
  ]
 },
 {
  "id": "7",
  "title": "The curvature of space-time",
  "page": 14,
  "groups": [
   {
    "body": "<p>Why do position-dependent clock and ruler relations represent genuine spacetime curvature rather than merely awkward coordinates?</p>"
   },
   {
    "body": "<p>A metric specifies local intervals. At one event, freely falling coordinates can make the metric Minkowskian and its first derivatives zero. Across a region, curvature is detected by relative geodesic acceleration or by a vector changing under parallel transport around a closed path. The following sign convention fixes how the curvature components are assembled.</p><span class=\"fl-display\">R^\\rho {}_{\\sigma \\mu \\nu}=\\partial _\\mu \\Gamma^\\rho {}_{\\nu\\sigma }-\\partial _\\nu\\Gamma^\\rho {}_{\\mu \\sigma }+\\Gamma^\\rho {}_{\\mu \\lambda }\\Gamma^\\lambda {}_{\\nu\\sigma }-\\Gamma^\\rho {}_{\\nu\\lambda }\\Gamma^\\lambda {}_{\\mu \\sigma }</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For the metric-compatible, torsion-free connection used here, the metric and its first derivatives give</p><span class=\"fl-display\">\\Gamma^\\rho{}_{\\mu\\nu}=\\tfrac12g^{\\rho\\sigma}(\\partial_\\mu g_{\\sigma\\nu}+\\partial_\\nu g_{\\sigma\\mu}-\\partial_\\sigma g_{\\mu\\nu}).</span><p>The connection accounts for changes of the coordinate basis. On a vector, a covariant derivative adds <span class=\"fl-inline\">\\Gamma^\\rho{}_{\\mu\\sigma}V^\\sigma</span> to <span class=\"fl-inline\">\\partial_\\mu V^\\rho</span>. Apply two derivatives in opposite orders and subtract. Ordinary mixed derivatives cancel, leaving terms containing a derivative of the connection or a product of two connections.</p><span class=\"fl-display\">[\\nabla_\\mu,\\nabla_\\nu]V^\\rho=R^\\rho{}_{\\sigma\\mu\\nu}V^\\sigma</span><p>Even in coordinates with <span class=\"fl-inline\">\\Gamma=0</span> at the chosen event, its derivatives need not vanish there. A nonzero curvature tensor prevents a single coordinate system from making the metric constant and Minkowskian over a neighborhood containing that event.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The spacetime rectangle thought experiment compares clocks at different positions. A difference in elapsed proper time can occur even in flat spacetime for an accelerated family of clocks. In a transport experiment one closes the path and compares the transported vector with its starting value at the same event. It is the change in that vector around a small contractible loop that probes curvature.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Reversing a small loop reverses its oriented area and the leading change in the transported vector. In a local orthonormal frame a curvature component of magnitude <span class=\"fl-inline\">10^{-12}\\,\\mathrm{m^{-2}}</span> acting on an appropriately oriented unit vector around a small spatial square of side <span class=\"fl-inline\">100\\,\\mathrm m</span> gives a component change of order</p><span class=\"fl-display\">|R|A\\sim(10^{-12}\\,\\mathrm{m^{-2}})(10^4\\,\\mathrm{m^2})=10^{-8}.</span><p>A square of half that side gives about <span class=\"fl-inline\">2.5\\times10^{-9}</span>. Flat spacetime gives zero even in accelerating coordinates. A vanishing Ricci contraction alone cannot establish flatness, since contraction can discard components.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Curvature components depend on sign conventions and basis; invariant observables require fully specified contractions or physical frames. Singular coordinates can make components diverge where curvature invariants stay finite, and genuine singularities require a deeper global analysis.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Christoffel symbols are not themselves a tensor and their nonzero value does not prove gravity is intrinsically present. Curvature is the coordinate-invariant obstruction that cannot be transformed away over a region.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Orbit precession, light deflection, gravitational waves, black-hole geometry, and relativistic numerical evolution are calculated from metric connection and curvature.</p>",
    "heading": "Applications"
   },
   {
    "body": "<p>Consider a static one-space, one-time metric <span class=\"fl-inline\">ds^2=N(x)^2c^2dt^2-dx^2</span> with <span class=\"fl-inline\">N&gt;0</span>. Neighboring stationary clocks have different rates when <span class=\"fl-inline\">N'\\ne0</span>. Does that alone prove there is spacetime curvature?</p><p>Use <span class=\"fl-inline\">x^0=ct</span>. The only nonzero connection coefficients are <span class=\"fl-inline\">\\Gamma^0{}_{01}=\\Gamma^0{}_{10}=N'/N</span> and <span class=\"fl-inline\">\\Gamma^1{}_{00}=NN'</span>. One curvature component combines a derivative and a product.</p><span class=\"fl-display\">\\begin{aligned}R^1{}_{010}&amp;=(NN')'-(NN')(N'/N)\\\\&amp;=NN''.\\end{aligned}</span><p>For <span class=\"fl-inline\">N=1+gx/c^2</span> the two contributions cancel exactly. In this two-dimensional model the independent curvature component vanishes, even though the stationary clocks run at different rates. This describes a region of flat spacetime in accelerated coordinates.</p>",
    "heading": "Worked example - Testing a position-dependent clock rate for curvature",
    "kind": "example"
   },
   {
    "body": "<p>Add <span class=\"fl-inline\">\\alpha x^2</span> to that linear <span class=\"fl-inline\">N</span> and evaluate the same component at the origin. Could a change of coordinates remove all the curvature there?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>At <span class=\"fl-inline\">x=0</span>, <span class=\"fl-inline\">N=1</span> and <span class=\"fl-inline\">N''=2\\alpha</span>, so <span class=\"fl-inline\">R^1{}_{010}=2\\alpha</span> in the convention above. For nonzero <span class=\"fl-inline\">\\alpha</span> the curvature tensor is nonzero. Coordinates can remove the connection at one event while the tidal information survives.</p>"
   },
   {
    "heading": "Self-check · Compare three stationary clocks",
    "kind": "check",
    "body": "<p>In the one-space, one-time metric of the example, let <span class=\"fl-inline\">N(x)=1+bx+\\alpha x^2</span>. Compare equally spaced clock rates at <span class=\"fl-inline\">x=-L,0,+L</span> relative to the center. Which combination isolates the curvature at the center? Assume <span class=\"fl-inline\">N&gt;0</span> and use proper spatial distance <span class=\"fl-inline\">x</span>.</p>",
    "answer": "<p>Add the outer readings and subtract twice the center reading. The constant and linear terms cancel.</p><span class=\"fl-display\">\\frac{N(L)-2N(0)+N(-L)}{L^2}=2\\alpha=N''(0)</span><p>Since <span class=\"fl-inline\">N(0)=1</span>, the component <span class=\"fl-inline\">R^1{}_{010}=NN''</span> equals <span class=\"fl-inline\">2\\alpha</span> at the center. The difference between the two outer rates alone is <span class=\"fl-inline\">2bL</span> and can be nonzero in the flat accelerated case.</p>"
   }
  ]
 },
 {
  "id": "8",
  "title": "Motion in curved space-time",
  "page": 15,
  "groups": [
   {
    "body": "<p>How does free motion become a geodesic problem, and what exactly is extremized for massive particles and light?</p>"
   },
   {
    "body": "<p>A freely falling massive test particle follows a timelike geodesic of the spacetime metric. Between nearby timelike events, its path makes proper time stationary and typically locally maximal until conjugate-point complications arise. Light follows null geodesics and has zero proper time. Nongravitational forces cause departure from geodesic motion.</p><span class=\"fl-display\">\\frac{d^2x^\\mu }{d\\tau ^2}+\\Gamma^\\mu {}_{\\alpha \\beta }\\frac{dx^\\alpha }{d\\tau }\\frac{dx^\\beta }{d\\tau }=0,\\quad\\delta \\int d\\tau =0</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For a massive test body, extremize proper time between fixed endpoint events. In an affine parameter, such as proper time along the geodesic, the same equation follows from the quadratic Lagrangian <span class=\"fl-inline\">\\mathcal L=g_{\\alpha\\beta}\\dot x^\\alpha\\dot x^\\beta/2</span>. The dots denote derivatives with respect to that parameter.</p><p>Integration by parts in the variation drops the endpoint term. The Euler–Lagrange equation becomes</p><span class=\"fl-display\">\\frac{d}{d\\tau}(g_{\\mu\\beta}\\dot x^\\beta)-\\tfrac12\\partial_\\mu g_{\\alpha\\beta}\\dot x^\\alpha\\dot x^\\beta=0.</span><p>Expand the first term and use the symmetry of <span class=\"fl-inline\">\\dot x^\\alpha\\dot x^\\beta</span> to combine the two metric derivatives.</p><span class=\"fl-display\">g_{\\mu\\beta}\\ddot x^\\beta+\\tfrac12(\\partial_\\alpha g_{\\mu\\beta}+\\partial_\\beta g_{\\mu\\alpha}-\\partial_\\mu g_{\\alpha\\beta})\\dot x^\\alpha\\dot x^\\beta=0</span><p>Multiplication by the inverse metric raises the first index and gives the connection in the geodesic equation. In local inertial coordinates at one event <span class=\"fl-inline\">\\Gamma=0</span>, so a free trajectory is instantaneously straight there.</p><p>For slow motion in a weak static field with <span class=\"fl-inline\">x^0=ct</span> and <span class=\"fl-inline\">g_{00}\\simeq1+2\\Phi/c^2</span>, the time–time term dominates the spatial equation. To leading order,</p><span class=\"fl-display\">\\Gamma^i{}_{00}\\simeq\\tfrac12\\partial_i g_{00},\\qquad \\frac{d^2x^i}{dt^2}\\simeq-c^2\\Gamma^i{}_{00}=-\\partial_i\\Phi.</span>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Gravity guides free bodies through geometry rather than a force proportional to test mass. A geodesic is locally straight, not necessarily globally shortest or longest. Timelike free paths locally maximize proper time in ordinary segments; spacelike geodesics have different extremal character, and null geodesics cannot be ranked by proper time.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>With zero connection in inertial Minkowski coordinates, velocity is constant. The Newtonian limit recovers mass-independent free fall. An accelerometer on an ideal geodesic reads zero proper acceleration, while one resting on Earth's surface reads upward support acceleration. Nearby geodesics can still accelerate relative to each other through curvature.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Test-particle motion neglects the body's self-gravity and radiation reaction. Spin couples to curvature, extended bodies feel tidal forces, and global geodesic optimization can fail after conjugate points. Coordinate acceleration alone is not an invariant force measurement.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Objects in orbit are not force-free in the Newtonian vocabulary but have zero proper acceleration in the relativistic idealization. The slogan longest proper time is local and timelike, not a global rule for all endpoints or for photons.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Satellite trajectories, free-fall clocks, gravitational lensing, black-hole accretion, and ray tracing are geodesic initial-value problems.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-42T-17-14.webp\" alt=\"Geodesic Curvature · free motion follows a geodesic: locally straight, globally shaped by curvature\"></button><figcaption>Connection guides local geodesics while curvature controls relative motion and cannot be removed over a region.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>In flat spacetime a clock stays at the origin for 10 years. Another moves away at <span class=\"fl-inline\">0.60c</span> for 5 years of the origin frame, reverses quickly and returns at the same speed. Neglect the brief turnaround. How much proper time does each accumulate?</p><p>The stationary clock follows a single inertial path and reads 10 years. On either moving leg the metric gives <span class=\"fl-inline\">d\\tau=dt\\sqrt{1-v^2/c^2}</span>. The direction change reverses the velocity but leaves its square unchanged.</p><span class=\"fl-display\">\\Delta\\tau_{\\rm trip}=2(5\\,\\mathrm{yr})\\sqrt{1-0.60^2}=8\\,\\mathrm{yr}.</span><p>The difference can be compared locally at the second meeting. In this flat example the unbroken timelike geodesic gives the greatest proper time between the events. The two moving legs cannot both belong to a single inertial frame.</p>",
    "heading": "Worked example - Comparing two paths between the same meetings",
    "kind": "example"
   },
   {
    "body": "<p>Instead of reversing at once, let the traveler move out for 4 years, rest at the distant point for 2 years in the original frame, then return over 4 years. What is the new elapsed time?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The moving portions contribute <span class=\"fl-inline\">8(0.80)=6.4</span> years and the two years at rest contribute two more, totaling 8.4 years. Less time at high speed brings the elapsed time closer to the 10 years of the inertial clock at the origin.</p>"
   },
   {
    "heading": "Self-check · Why use an affine parameter for a light ray?",
    "kind": "check",
    "body": "<p>In flat spacetime a light ray has <span class=\"fl-inline\">x^0=x=\\lambda</span> with <span class=\"fl-inline\">x^0=ct</span>. Reparametrize by <span class=\"fl-inline\">\\lambda=s^2</span> on <span class=\"fl-inline\">s&gt;0</span>. Does the interval become timelike? Why does <span class=\"fl-inline\">d^2x/ds^2=2</span> appear even though the connection vanishes?</p>",
    "answer": "<p>The differentials are both <span class=\"fl-inline\">2s\\,ds</span>, so <span class=\"fl-inline\">ds_{\\rm interval}^2=(dx^0)^2-dx^2=0</span> throughout. The ray has no elapsed proper time to use as a parameter. The chain rule gives</p><span class=\"fl-display\">\\frac{d^2 x^\\mu}{ds^2}=\\frac{d^2\\lambda/ds^2}{d\\lambda/ds}\\frac{dx^\\mu}{ds}=\\frac1s\\frac{dx^\\mu}{ds}.</span><p>This extra term lies along the tangent. It records a change of parametrization. The original <span class=\"fl-inline\">\\lambda</span> is affine and gives zero second derivative in these inertial coordinates.</p>"
   }
  ]
 },
 {
  "id": "9",
  "title": "Einstein's theory of gravitation",
  "page": 17,
  "groups": [
   {
    "body": "<p>How does the Einstein field equation relate spacetime geometry to energy and momentum while preserving local conservation and recovering Newtonian gravity?</p>"
   },
   {
    "body": "<p>Geometry is summarized by the Einstein tensor <i>G<sub>μν</sub>=R<sub>μν</sub>-Rg<sub>μν</sub>/2</i>. Matter is summarized by the stress-energy tensor <i>T<sub>μν</sub></i>, including energy density, momentum density, pressure, and stress. A cosmological constant <i>Λ</i> may be included. The metric determined by the field equation then determines geodesic motion of test bodies.</p><span class=\"fl-display\">G_{\\mu \\nu}+\\Lambda g_{\\mu \\nu}=\\frac{8\\pi G}{c^4}T_{\\mu \\nu},\\quad\\nabla _\\mu  T^{\\mu \\nu}=0,\\quad\\nabla ^2\\Phi=4\\pi G\\rho \\quad\\text{in the Newtonian limit}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>The contracted Bianchi identity gives <span class=\"fl-inline\">\\nabla_\\mu G^{\\mu\\nu}=0</span>. Metric compatibility also gives <span class=\"fl-inline\">\\nabla_\\mu g^{\\mu\\nu}=0</span>, so a constant cosmological term is consistent with <span class=\"fl-inline\">\\nabla_\\mu T^{\\mu\\nu}=0</span>.</p><p>To see the numerical factor in the Newtonian limit, set <span class=\"fl-inline\">\\Lambda=0</span> and write the coupling temporarily as <span class=\"fl-inline\">\\kappa</span>. Contract the field equation in four spacetime dimensions. With <span class=\"fl-inline\">T=g^{\\mu\\nu}T_{\\mu\\nu}</span>,</p><span class=\"fl-display\">R-2R=\\kappa T,\\qquad R_{\\mu\\nu}=\\kappa(T_{\\mu\\nu}-\\tfrac12g_{\\mu\\nu}T).</span><p>In a nearly static weak field dominated by nonrelativistic matter, <span class=\"fl-inline\">T_{00}\\simeq T\\simeq\\rho c^2</span> for the stated signature. Keep the first-order spatial derivatives of <span class=\"fl-inline\">\\Gamma^i{}_{00}</span> and neglect products of small connections.</p><span class=\"fl-display\">R_{00}\\simeq\\partial_i\\Gamma^i{}_{00}\\simeq\\frac{\\nabla^2\\Phi}{c^2}\\simeq\\tfrac12\\kappa\\rho c^2</span><p>Matching <span class=\"fl-inline\">\\nabla^2\\Phi=4\\pi G\\rho</span> fixes <span class=\"fl-inline\">\\kappa=8\\pi G/c^4</span>. In vacuum the Ricci tensor then vanishes, while Weyl curvature can still describe tidal fields or gravitational waves.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Spacetime tells matter how to move through geodesics, while stress-energy tells spacetime how to curve through the field equation. This is shorthand, not two independent substances: matter dynamics and geometry are coupled, and conservation is built into the tensor structure. Pressure gravitates, light carries stress-energy, and gravitational field energy is not generally represented by a unique local tensor.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>The equation is tensorial and coordinate independent. Its divergence is consistent on both sides. The Newtonian limit recovers inverse-square gravity through Poisson's equation. Vacuum does not mean flat. Test-body acceleration is independent of its mass when nongravitational forces and self-effects are neglected.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Classical general relativity does not provide a complete quantum theory of gravity. Exact solutions require boundary and initial data, matter equations, and global conditions. Singularities, quantum stress-energy, and cosmological interpretation need tools beyond this introductory treatment.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The source is not merely rest mass, and the field equation is not simply curvature equals density as scalars. The metric need not be a rubber sheet embedded in another space. Einstein's equation determines geometry; the geodesic equation describes test motion within that geometry.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Cosmological expansion, neutron stars, black holes, gravitational waves, precision timing, lensing, and modern relativistic astrophysics are predictions of this coupled geometric theory.</p>",
    "heading": "Applications"
   },
   {
    "body": "<p>Use the weak-field, slow-motion limit of the field equation for a static, nearly pressureless source of uniform density <span class=\"fl-inline\">\\rho</span>. What radial acceleration is predicted at a radius <span class=\"fl-inline\">r</span> inside a sphere? Neglect the cosmological constant.</p><p>The limit gives <span class=\"fl-inline\">\\nabla^2\\Phi=4\\pi G\\rho</span>. Integrate over a concentric ball of radius <span class=\"fl-inline\">r</span>. Spherical symmetry makes the outward derivative constant over its boundary. The divergence theorem then gives</p><span class=\"fl-display\">4\\pi r^2\\frac{d\\Phi}{dr}=4\\pi G\\rho\\frac{4\\pi r^3}{3}.</span><p>Dividing by the area and taking the negative gradient yields <span class=\"fl-inline\">g_r=-4\\pi G\\rho r/3</span>. The acceleration vanishes at the center by symmetry and grows in magnitude linearly outward. At the surface it matches <span class=\"fl-inline\">-GM/R^2</span> with <span class=\"fl-inline\">M=4\\pi\\rho R^3/3</span>.</p>",
    "heading": "Worked example - Recovering gravity inside a uniform sphere",
    "kind": "example"
   },
   {
    "body": "<p>If gravity vanishes at the center, is a small cloud of test particles there free of tidal acceleration? Consider two particles separated by <span class=\"fl-inline\">\\Delta x</span>.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The slope of the acceleration is finite. The particles have relative acceleration <span class=\"fl-inline\">-4\\pi G\\rho\\,\\Delta x/3</span> toward each other. The same result holds along each axis. A vanishing field at a point is compatible with nonzero matter density and curvature.</p>"
   },
   {
    "heading": "Worked Example · Keep the pressure terms in the source",
    "kind": "example",
    "body": "<p>In a local orthonormal rest frame let a fluid have energy density <span class=\"fl-inline\">u</span> and isotropic pressure <span class=\"fl-inline\">p</span>. Find the combination entering <span class=\"fl-inline\">R_{00}</span> when <span class=\"fl-inline\">\\Lambda=0</span>. Compare a cold fluid with radiation at the same energy density.</p><p><b>Solution.</b> In this frame <span class=\"fl-inline\">T_{\\mu\\nu}</span> has diagonal entries <span class=\"fl-inline\">(u,p,p,p)</span> and the metric has signs <span class=\"fl-inline\">(+,-,-,-)</span>. The trace is <span class=\"fl-inline\">u-3p</span>. Use the trace-reversed equation.</p><span class=\"fl-display\">R_{00}=\\frac{8\\pi G}{c^4}\\left[u-\\frac{u-3p}{2}\\right]=\\frac{4\\pi G}{c^4}(u+3p)</span><p>For negligible pressure the bracket is <span class=\"fl-inline\">u</span>. For isotropic radiation <span class=\"fl-inline\">p=u/3</span>, so it is <span class=\"fl-inline\">2u</span>. This comparison concerns a local curvature component. It does not determine the external mass of a box of radiation without including the walls and their stresses.</p>"
   },
   {
    "heading": "Self-check · A vanishing scalar with a nonzero source",
    "kind": "check",
    "body": "<p>For that radiation fluid, what are <span class=\"fl-inline\">T</span> and the Ricci scalar <span class=\"fl-inline\">R</span>? Does this imply a vacuum region?</p>",
    "answer": "<p>Substituting <span class=\"fl-inline\">p=u/3</span> gives <span class=\"fl-inline\">T=u-3p=0</span>. With <span class=\"fl-inline\">\\Lambda=0</span> the trace equation gives <span class=\"fl-inline\">R=-\\kappa T=0</span>. However,</p><span class=\"fl-display\">T_{00}=u,\\qquad R_{00}=\\frac{8\\pi G}{c^4}u.</span><p>For <span class=\"fl-inline\">u&gt;0</span> both tensors have nonzero components. Tracing has canceled the pressure and energy contributions only in the scalar.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 18,
  "groups": [
   {
    "body": "<p><b>Problem.</b> Find the circumference of a geodesic circle of radius <span class=\"fl-inline\">r</span> on a sphere of radius <span class=\"fl-inline\">R</span>. How does it compare with the flat result?</p><p><b>Solution.</b> Put the center at the north pole. Traveling arc length <span class=\"fl-inline\">r</span> along each meridian reaches polar angle <span class=\"fl-inline\">\\theta=r/R</span>. The parallel there has ordinary radius <span class=\"fl-inline\">R\\sin\\theta</span>, so</p><span class=\"fl-display\">C(r)=2\\pi R\\sin(r/R)\\simeq2\\pi r\\left(1-\\frac{r^2}{6R^2}\\right).</span><p>The approximation uses <span class=\"fl-inline\">r\\ll R</span>. The exact circumference is smaller than <span class=\"fl-inline\">2\\pi r</span> for <span class=\"fl-inline\">0&lt;r&lt;\\pi R</span>.</p><p><b>Extension.</b> On the hyperbolic plane with constant curvature <span class=\"fl-inline\">-1/R^2</span>, the corresponding circumference is <span class=\"fl-inline\">2\\pi R\\sinh(r/R)</span>. Its small-circle correction is <span class=\"fl-inline\">+r^2/(6R^2)</span> in the parentheses, increasing the circumference.</p>",
    "heading": "Worked Example 1 - Spherical circumference",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Join the north pole to two equatorial points a quarter turn apart. Complete the triangle along the equator and find its angular excess and area.</p><p><b>Solution.</b> The meridians are great circles meeting at <span class=\"fl-inline\">\\pi/2</span>. Each meets the equator at a right angle as well. Hence</p><span class=\"fl-display\">\\alpha+\\beta+\\gamma-\\pi=3\\frac\\pi2-\\pi=\\frac\\pi2.</span><p>The triangle occupies an eighth of the sphere, so <span class=\"fl-inline\">A=4\\pi R^2/8=\\pi R^2/2</span>. The constant-curvature relation <span class=\"fl-inline\">A/R^2=\\pi/2</span> agrees.</p><p><b>Check.</b> Halving the longitude separation halves both area and excess. As any small geodesic triangle shrinks at fixed curvature, its excess tends to zero in proportion to its area.</p>",
    "heading": "Worked Example 2 - Three-right-angle triangle",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A flat sheet is rolled into a cylinder without stretching. Does its surface acquire intrinsic curvature?</p><p><b>Solution.</b> Let <span class=\"fl-inline\">R</span> be the cylinder radius, <span class=\"fl-inline\">\\phi</span> its angle and <span class=\"fl-inline\">z</span> its axial coordinate. The unrolled distance around the cylinder is <span class=\"fl-inline\">x=R\\phi</span>.</p><span class=\"fl-display\">d\\ell^2=R^2d\\phi^2+dz^2=dx^2+dz^2.</span><p>This is a Euclidean metric on each unwrapped patch, so the Gaussian curvature is zero. The bending of the sheet in space is extrinsic. A sphere fails this test because its geodesic circumferences differ from their flat values.</p><p><b>Extension.</b> On the complete cylinder, <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">x+2\\pi R</span> label the same point at a given height. A loop winding once around it cannot contract to a point on the cylindrical surface even though the metric is locally flat.</p>",
    "heading": "Worked Example 3 - Cylinder audit",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A clock travels at constant speed <span class=\"fl-inline\">v&lt;c</span> for coordinate time <span class=\"fl-inline\">T</span> in an inertial frame. How much time does it accumulate? Extend the result to two uniform legs.</p><p><b>Solution.</b> Along the clock’s worldline <span class=\"fl-inline\">d\\mathbf x^2=v^2dt^2</span>. Substitute into the flat-spacetime interval with positive time component.</p><span class=\"fl-display\">c^2d\\tau^2=(c^2-v^2)dt^2,\\qquad \\tau=\\int_0^T\\sqrt{1-v^2/c^2}\\,dt=T\\sqrt{1-v^2/c^2}.</span><p><b>Check.</b> A stationary clock records <span class=\"fl-inline\">T</span>. For two legs, add <span class=\"fl-inline\">T_j\\sqrt{1-v_j^2/c^2}</span> separately. Three years at <span class=\"fl-inline\">0.6c</span> followed by two years at rest give <span class=\"fl-inline\">3(0.8)+2=4.4</span> years on the clock, ignoring the brief speed change.</p>",
    "heading": "Worked Example 4 - Proper time in flat spacetime",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A light pulse travels a straight distance <span class=\"fl-inline\">L</span> in vacuum in an inertial frame. Compare elapsed coordinate time with proper time along the ray.</p><p><b>Solution.</b> The coordinate travel time is <span class=\"fl-inline\">L/c</span>. Along the ray <span class=\"fl-inline\">dx=c\\,dt</span>, so</p><span class=\"fl-display\">ds^2=c^2dt^2-dx^2=c^2dt^2-c^2dt^2=0.</span><p>The path is null. No proper time accumulates, and there is no photon rest frame carrying a clock.</p><p><b>Extension.</b> Proper time cannot label different events along the ray because it stays constant. An affine parameter can increase along it. In these flat inertial coordinates one may use <span class=\"fl-inline\">t</span> itself for a straight light ray.</p>",
    "heading": "Worked Example 5 - Null interval",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two freely falling particles start with the same velocity and a small radial separation <span class=\"fl-inline\">\\Delta r</span> near Earth. Find their initial relative acceleration.</p><p><b>Solution.</b> Take outward as positive. The gravitational acceleration is <span class=\"fl-inline\">a_r=-GM/r^2</span>. Subtract the values at the two radii and keep the term linear in separation.</p><span class=\"fl-display\">a_r(r+\\Delta r)-a_r(r)\\simeq\\frac{da_r}{dr}\\Delta r=\\frac{2GM}{r^3}\\Delta r.</span><p>The outer particle accelerates inward less strongly, so their separation grows. A transverse separation instead has relative acceleration <span class=\"fl-inline\">-GM\\Delta x/r^3</span> because the inward directions converge.</p><p><b>Check.</b> The tidal acceleration goes to zero with separation. This is the weak-field form of geodesic deviation. A freely falling frame removes the common acceleration but leaves the measurable gradients.</p>",
    "heading": "Worked Example 6 - Local tidal test",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two stationary clocks near Earth differ in height by <span class=\"fl-inline\">100\\,\\mathrm m</span>. Estimate their fractional rate difference and elapsed-time difference over one day.</p><p><b>Solution.</b> The upper clock is at higher potential by approximately <span class=\"fl-inline\">gH</span>. In the weak field its fractional gain is</p><span class=\"fl-display\">\\frac{\\Delta f}{f}\\simeq\\frac{gH}{c^2}=\\frac{9.81(100)}{(2.998\\times10^8)^2}\\simeq1.09\\times10^{-14}.</span><p>Multiplying by the elapsed time gives</p><span class=\"fl-display\">\\Delta\\tau\\simeq(86400\\,\\mathrm s)\\frac{gH}{c^2}\\simeq9.43\\times10^{-10}\\,\\mathrm s.</span><p><b>Check.</b> The upper clock gains about <span class=\"fl-inline\">0.94\\,\\mathrm{ns}</span> per day. The fractional rate is dimensionless and changes sign if the two clocks exchange roles.</p>",
    "heading": "Worked Example 7 - Weak-field clock shift",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A stationary lower clock sends light to an identical stationary clock above it. Which frequency does the upper clock measure relative to the emitted frequency?</p><p><b>Solution.</b> The same successive crests are counted at both ends. At higher potential the receiver accumulates more proper time between their arrivals. Writing <span class=\"fl-inline\">\\Delta\\Phi=\\Phi_{\\rm high}-\\Phi_{\\rm low}&gt;0</span>,</p><span class=\"fl-display\">\\frac{f_{\\rm rec}}{f_{\\rm emit}}\\simeq\\frac{1}{1+\\Delta\\Phi/c^2}\\simeq1-\\frac{\\Delta\\Phi}{c^2}.</span><p>This is a redshift for upward propagation, consistent with the faster rate of the higher clock.</p><p><b>Check.</b> Interchanging source and receiver gives a blueshift. Relative motion can add a Doppler shift, so the comparison assumes fixed positions in the same static frame.</p>",
    "heading": "Worked Example 8 - Redshift direction",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Compare accelerometers on a table, in a falling capsule and in an orbiting satellite.</p><p><b>Solution.</b> An accelerometer measures proper acceleration from support or propulsion. Near Earth use the local low-speed relation <span class=\"fl-inline\">\\mathbf a_{\\rm read}\\simeq\\mathbf a_{\\rm coord}-\\mathbf g</span>. With upward positive,</p><span class=\"fl-display\">a_{\\rm table}=0-(-g)=g,\\qquad a_{\\rm fall}=(-g)-(-g)=0.</span><p>The table pushes the instrument away from free fall. Inside an ideal falling capsule the instrument and its test mass follow the same free motion locally.</p><p><b>Check.</b> A freely orbiting satellite also reads zero proper acceleration. Its nonzero centripetal acceleration in Earth-centered coordinates is the gravitational acceleration. Drag, thrust or tidal differences across a finite instrument can affect actual readings.</p>",
    "heading": "Worked Example 9 - Supported versus falling accelerometer",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Recover Newton’s acceleration from <span class=\"fl-inline\">g_{00}\\simeq1+2\\Phi/c^2</span> for a slow particle in a weak static field.</p><p><b>Solution.</b> Use <span class=\"fl-inline\">x^0=ct</span>, the positive-time metric convention and negligible mixed time–space components. To leading order <span class=\"fl-inline\">g^{ij}\\simeq-\\delta^{ij}</span>. The dominant spatial connection is</p><span class=\"fl-display\">\\Gamma^i{}_{00}=-\\tfrac12 g^{ij}\\partial_j g_{00}\\simeq\\frac{\\partial_i\\Phi}{c^2}.</span><p>Since <span class=\"fl-inline\">dt/d\\tau\\simeq1</span>, the spatial geodesic equation reduces to</p><span class=\"fl-display\">\\frac{d^2x^i}{dt^2}\\simeq-c^2\\Gamma^i{}_{00}=-\\partial_i\\Phi.</span><p><b>Check.</b> For <span class=\"fl-inline\">\\Phi=-GM/r</span> the acceleration points inward and contains no test mass. At relativistic speeds the velocity-dependent connection terms and the distinction between <span class=\"fl-inline\">t</span> and <span class=\"fl-inline\">\\tau</span> must be retained.</p>",
    "heading": "Worked Example 10 - Newtonian geodesic limit",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A region outside a spherical star is empty. Must its spacetime be flat?</p><p><b>Solution.</b> Set <span class=\"fl-inline\">T_{\\mu\\nu}=0</span> and <span class=\"fl-inline\">\\Lambda=0</span>. Taking the trace of the four-dimensional Einstein equation gives <span class=\"fl-inline\">R-2R=0</span>, so <span class=\"fl-inline\">R=0</span> and then <span class=\"fl-inline\">R_{\\mu\\nu}=0</span>. This contraction leaves the Weyl curvature unconstrained by that algebraic equation.</p><p><b>Tidal check.</b> In the weak exterior field, the relative accelerations per separation along three principal directions are</p><span class=\"fl-display\">\\frac{GM}{r^3}(2,-1,-1).</span><p>The sum vanishes, yet the individual tidal effects remain at finite <span class=\"fl-inline\">r</span> and fall as <span class=\"fl-inline\">r^{-3}</span>. A gravitational wave traveling through vacuum is another example of curvature with vanishing Ricci tensor.</p>",
    "heading": "Worked Example 11 - Vacuum curvature",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Check the units of the gravitational coupling to stress-energy. What fixes its numerical factor?</p><p><b>Solution.</b> With time coordinate <span class=\"fl-inline\">ct</span>, stress-energy components in an orthonormal frame have energy-density units. Multiplying by <span class=\"fl-inline\">G/c^4</span> gives</p><span class=\"fl-display\">\\frac{\\mathrm{m^3/(kg\\,s^2)}}{\\mathrm{m^4/s^4}}\\frac{\\mathrm{kg}}{\\mathrm{m\\,s^2}}=\\mathrm{m^{-2}},</span><p>the dimensions of curvature. Dimensions alone leave the numerical multiplier free.</p><p><b>Newtonian check.</b> For slowly moving matter with negligible pressure and <span class=\"fl-inline\">\\Lambda=0</span>, the leading time component gives <span class=\"fl-inline\">G_{00}\\simeq2\\nabla^2\\Phi/c^2</span> and <span class=\"fl-inline\">T_{00}\\simeq\\rho c^2</span>. Matching <span class=\"fl-inline\">\\nabla^2\\Phi=4\\pi G\\rho</span> fixes the coupling at <span class=\"fl-inline\">8\\pi G/c^4</span>. A term <span class=\"fl-inline\">\\Lambda g_{\\mu\\nu}</span> on the geometric side requires <span class=\"fl-inline\">[\\Lambda]=\\mathrm{m^{-2}}</span>.</p>",
    "heading": "Worked Example 12 - Einstein-equation dimensions",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Can a cylinder be bent yet intrinsically flat?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. The arc-length coordinate <span class=\"fl-inline\">x=R\\phi</span> turns the cylinder’s metric into <span class=\"fl-inline\">dx^2+dz^2</span> on a patch. Unrolling that patch preserves lengths and angles despite the visible bending.</p>"
   },
   {
    "body": "<p><b>Question.</b> Can curvature be detected without looking from outside?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. Measure a geodesic radius <span class=\"fl-inline\">r</span> and circumference <span class=\"fl-inline\">C</span> entirely on the surface. A small-circle deficit from <span class=\"fl-inline\">2\\pi r</span> indicates positive curvature. Geodesic triangle angles and parallel transport around a loop offer independent tests.</p>"
   },
   {
    "body": "<p><b>Question.</b> What remains after choosing a freely falling frame at one event?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A freely falling coordinate system can set the connection to zero at one event. Relative acceleration of nearby free bodies depends on curvature, which can remain nonzero and is measurable across a finite separation.</p>"
   },
   {
    "body": "<p><b>Question.</b> Which clock runs faster in a weak static field?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Of two stationary clocks in a weak static field, the one at higher potential runs faster. For a small upward height change <span class=\"fl-inline\">H</span> near Earth the fractional rate gain is approximately <span class=\"fl-inline\">gH/c^2</span>.</p>"
   },
   {
    "body": "<p><b>Question.</b> Do photons maximize proper time?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A light ray in vacuum follows a null geodesic in geometric optics. Its proper time is zero along the entire path. Use an affine parameter to distinguish events on it.</p>"
   },
   {
    "body": "<p><b>Question.</b> Does the vacuum Einstein equation require flat spacetime?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Without a cosmological constant it sets <span class=\"fl-inline\">R_{\\mu\\nu}=0</span>. Flatness would require every component of the full Riemann tensor to vanish. Vacuum tidal fields can still stretch and compress neighboring free trajectories.</p>"
   },
   {
    "body": "<p><b>Question.</b> What sources Einstein's equation?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The stress-energy tensor <span class=\"fl-inline\">T_{\\mu\\nu}</span> contains energy density, momentum and energy flux, pressure and shear stress. For slowly moving matter with modest pressure, <span class=\"fl-inline\">T_{00}\\simeq\\rho c^2</span> gives the dominant Newtonian source.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 32,
  "groups": [
   {
    "body": "<p>Intrinsic curvature does not require an external embedding, and extrinsic bending does not imply intrinsic curvature. Complicated coordinates do not prove curvature. Spatial curvature of a chosen slice is not the whole gravitational field. The equivalence principle is local: it removes uniform connection effects at an event, not tides over a region. Coordinate time is not proper time, and a photon has no rest-frame clock. Higher clocks run faster in a weak static field; upward light is redshifted. Christoffel symbols can be nonzero in flat coordinates and are not tensors. Timelike geodesics are locally extremal, not universally globally longest, while light follows null geodesics. Vacuum Ricci curvature can vanish while full tidal curvature remains. Einstein's source is stress-energy, not rest-mass density alone.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Curvature is intrinsic when internal measurements reveal non-Euclidean circumference, angle, transport, or geodesic-deviation relations. A cylinder is extrinsically bent yet intrinsically flat; a sphere is intrinsically curved. Spacetime geometry uses <i>ds<sup>2</sup>=g<sub>μν</sub>dx<sup>μ</sup> dx<sup>ν</sup></i>; massive clocks accumulate proper time and light follows null paths. Local equivalence makes a tiny freely falling lab inertial but leaves tidal curvature across finite separation. Weak-field clocks at higher potential run faster, producing gravitational redshift for upward signals. Connection coefficients can be removed at one event, whereas the Riemann tensor is the invariant finite-region obstruction. Free massive bodies follow timelike geodesics that locally extremize proper time; the weak limit recovers <i>-</i> ∇ <i>Φ</i>. Einstein's tensor equation relates geometry to full stress-energy, builds in covariant conservation, permits curved vacuum, and reduces to Poisson gravity in the Newtonian limit.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">C(r)=2\\pi R\\sin \\left(\\frac rR\\right),\\quad\\alpha +\\beta +\\gamma -\\pi=KA\\quad\\text{for constant }K</span>",
    "heading": "42-1 Curved spaces with two dimensions"
   },
   {
    "body": "<span class=\"fl-display\">\\Delta V^\\mu =-\\frac12 R^\\mu {}_{\\nu\\alpha \\beta }V^\\nu\\Sigma^{\\alpha \\beta },\\quad\\frac{D^2\\xi^i}{Ds^2}=-R^i{}_{jkl}u^j\\xi^ku^l</span>",
    "heading": "42-2 Curvature in three-dimensional space"
   },
   {
    "body": "<span class=\"fl-display\">R_{\\mu \\nu}=0\\quad\\text{in vacuum without }\\Lambda,\\quad R^\\mu {}_{\\nu\\alpha \\beta }\\ne0\\quad\\text{can still hold}</span>",
    "heading": "42-3 Our space is curved"
   },
   {
    "body": "<span class=\"fl-display\">ds^2=g_{\\mu \\nu}dx^\\mu  dx^\\nu,\\quad d\\tau =\\frac1c\\sqrt{g_{\\mu \\nu}dx^\\mu  dx^\\nu},\\quad ds^2=0\\quad\\text{for light}</span>",
    "heading": "42-4 Geometry in space-time"
   },
   {
    "body": "<span class=\"fl-display\">m_\\mathrm i\\mathbf a=m_\\mathrm g\\mathbf g,\\quad m_\\mathrm i=m_\\mathrm g\\Rightarrow\\mathbf a=\\mathbf g</span>",
    "heading": "42-5 Gravity and the principle of equivalence"
   },
   {
    "body": "<span class=\"fl-display\">\\frac{f_\\text{clock high}-f_\\text{clock low}}{f_\\text{clock low}}\\approx\\frac{\\Phi_\\mathrm{high}-\\Phi_\\mathrm{low}}{c^2},\\quad\\frac{f_\\text{rec high}}{f_\\text{emit low}}\\approx1-\\frac{\\Phi_\\mathrm{high}-\\Phi_\\mathrm{low}}{c^2}</span>",
    "heading": "42-6 The speed of clocks in a gravitational field"
   },
   {
    "body": "<span class=\"fl-display\">R^\\rho {}_{\\sigma \\mu \\nu}=\\partial _\\mu \\Gamma^\\rho {}_{\\nu\\sigma }-\\partial _\\nu\\Gamma^\\rho {}_{\\mu \\sigma }+\\Gamma^\\rho {}_{\\mu \\lambda }\\Gamma^\\lambda {}_{\\nu\\sigma }-\\Gamma^\\rho {}_{\\nu\\lambda }\\Gamma^\\lambda {}_{\\mu \\sigma }</span>",
    "heading": "42-7 The curvature of space-time"
   },
   {
    "body": "<span class=\"fl-display\">\\frac{d^2x^\\mu }{d\\tau ^2}+\\Gamma^\\mu {}_{\\alpha \\beta }\\frac{dx^\\alpha }{d\\tau }\\frac{dx^\\beta }{d\\tau }=0,\\quad\\delta \\int d\\tau =0</span>",
    "heading": "42-8 Motion in curved space-time"
   },
   {
    "body": "<span class=\"fl-display\">G_{\\mu \\nu}+\\Lambda g_{\\mu \\nu}=\\frac{8\\pi G}{c^4}T_{\\mu \\nu},\\quad\\nabla _\\mu  T^{\\mu \\nu}=0,\\quad\\nabla ^2\\Phi=4\\pi G\\rho \\quad\\text{in the Newtonian limit}</span>",
    "heading": "42-9 Einstein's theory of gravitation"
   },
   {
    "body": "<ul><li><b>Metric.</b> Rule converting coordinate differences into measured intervals.</li><li><b>Intrinsic curvature.</b> Curvature detectable entirely through measurements within the space.</li><li><b>Extrinsic curvature.</b> Bending relative to an embedding space.</li><li><b>Geodesic.</b> Locally straight metric path satisfying the geodesic equation.</li><li><b>Gaussian curvature.</b> Intrinsic scalar curvature of a two-dimensional surface.</li><li><b>Parallel transport.</b> Rule for carrying a vector without locally turning it.</li><li><b>Holonomy.</b> Net transformation after parallel transport around a loop.</li><li><b>Riemann tensor.</b> Tensor encoding intrinsic curvature and geodesic deviation.</li><li><b>Ricci tensor.</b> Contraction of the Riemann tensor entering the Einstein tensor.</li><li><b>Weyl curvature.</b> Trace-free curvature that can remain in vacuum.</li><li><b>Spacetime interval.</b> Invariant metric separation between nearby events.</li><li><b>Proper time.</b> Time accumulated by a clock along a timelike worldline.</li><li><b>Null geodesic.</b> Zero-interval path followed by light in geometric optics.</li><li><b>Equivalence principle.</b> Local identification of free fall with inertial motion and supported gravity with acceleration.</li><li><b>Gravitational redshift.</b> Frequency comparison caused by differing gravitational clock rates.</li><li><b>Connection.</b> Coordinate-dependent coefficients defining covariant differentiation and geodesics.</li><li><b>Proper acceleration.</b> Acceleration read by an onboard accelerometer.</li><li><b>Stress-energy tensor.</b> Source tensor containing energy, momentum, pressure, and stress.</li><li><b>Einstein tensor.</b> Divergence-free curvature combination <i>R<sub>μν</sub>-Rg<sub>μν</sub>/2</i>.</li><li><b>Cosmological constant.</b> Geometric constant term proportional to the metric in the field equation.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
