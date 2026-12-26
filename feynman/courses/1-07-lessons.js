Feynman.add('1-07', 'lessons', [
 {
  "id": "1",
  "title": "Planetary motions: let measurement settle the argument",
  "page": 4,
  "groups": [
   {
    "body": "<p>Newtonian gravitation says that any two point masses attract one another. If their masses are <i>m<sub>1</sub></i> and <i>m<sub>2</sub></i>, and their center-to-center separation is <i>r</i>, the magnitude is</p><span class=\"fl-display\">F=G\\frac{m_1m_2}{r^2}</span><p>The force on mass <i>1</i> points toward mass <i>2</i>, while the force on mass <i>2</i> points toward mass <i>1</i>. A compact vector statement is</p><span class=\"fl-display\">\\mathbf F_{1\\leftarrow2}=-G\\frac{m_1m_2}{|\\mathbf r_1-\\mathbf r_2|^3}(\\mathbf r_1-\\mathbf r_2)</span><p>The minus sign means attraction. Newton's second law, <b><i>F</i></b><i>=m</i><b><i>a</i></b>, converts the force law into a prediction of motion. For a small test mass <i>m</i> near a much larger mass <i>M</i>, its acceleration is</p><span class=\"fl-display\">\\mathbf a=-\\frac{GM}{r^2}\\hat{\\mathbf r}</span><p>The test mass cancels. That cancellation is the Newtonian expression of universal free fall: in the same external field and with nongravitational forces neglected, different test masses have the same acceleration.</p>",
    "heading": "The great generalization"
   },
   {
    "body": "<p>Ancient observers tracked planets against the \"fixed\" stars. Copernicus revived a Sun-centered organization of the planets, but a good ordering of the system did not yet specify the exact paths or speeds. Tycho Brahe's decisive methodological contribution was sustained, precise positional measurement. Johannes Kepler then searched those data for quantitative patterns.</p><p>The lesson is larger than astronomy: a theory must answer to observations accurate enough to distinguish it from competitors. Kepler did not begin with Newton's force law. He extracted regularities from motion; Newton later explained why those regularities fit together.</p>",
    "heading": "From debate to data"
   },
   {
    "body": "<p>Astronomers observe directions on the sky as functions of time. Inferring a three-dimensional orbit requires a model of the observer's own motion, geometry, and repeated measurements. \"The planet traces an ellipse\" is therefore a conclusion from a data-analysis chain, not something usually seen as a complete ellipse in one glance.</p><p><b>Misconception - Better mathematics can replace better data.</b> Mathematics can reveal consequences of assumptions, but it cannot decide which description nature follows without observations. Tycho's accuracy made Kepler's discrimination possible.</p>",
    "heading": "What a planetary observation actually records"
   },
   {
    "body": "<p>Two candidate orbits predict the same position tonight. In a month they predict angular displacements of <span class=\"fl-inline\">41'</span> and <span class=\"fl-inline\">47'</span>, where one arcminute is <span class=\"fl-inline\">1/60</span> of a degree. A telescope measures <span class=\"fl-inline\">46'</span> with an estimated uncertainty of <span class=\"fl-inline\">1'</span>. Which orbit deserves another test?</p><p><b>Solution.</b> Subtract each prediction from the measured displacement and divide by the <span class=\"fl-inline\">1'</span> uncertainty. The resulting discrepancies have no units,</p><span class=\"fl-display\">z_1=\\frac{46'-41'}{1'}=5,\\qquad z_2=\\frac{46'-47'}{1'}=-1.</span><p>The second prediction agrees much better. The sign says it overshoots the measurement. Repeating the observation when the predictions diverge further gives the models a harder test.</p><p>If the telescope adds <span class=\"fl-inline\">2'</span> to every absolute angle, that offset appears at both dates. The measured displacement is</p><span class=\"fl-display\">(\\theta_2+2')-(\\theta_1+2')=\\theta_2-\\theta_1.</span><p>A changing offset could still bias the result. A nearby reference star lets us test for drift.</p>",
    "heading": "Worked example - A discrepancy that survives a calibration check",
    "kind": "example"
   },
   {
    "body": "<p>Why could a nearly circular model appear successful for a long time?</p>",
    "heading": "Concept check",
    "kind": "check",
    "answer": "<p>An ellipse of semimajor axis <span class=\"fl-inline\">a</span> and eccentricity <span class=\"fl-inline\">e</span> has extreme distances <span class=\"fl-inline\">a(1-e)</span> and <span class=\"fl-inline\">a(1+e)</span> from a focus. Relative to a circle of radius <span class=\"fl-inline\">a</span>, the largest fractional departure is</p><span class=\"fl-display\">\\frac{\\max|r-a|}{a}=\\frac{ae}{a}=e.</span><p>At <span class=\"fl-inline\">e=0.01</span> the departure is at most one percent in radius. Comparable measurement errors or observations covering only a small part of an orbit can hide a systematic departure for a long time.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Kepler's laws: a precise summary of orbital behavior",
  "page": 5,
  "groups": [
   {
    "body": "<p>An ellipse is the set of points for which the sum of distances to two fixed foci is constant. Its longest diameter is the major axis <i>2a</i>; <i>a</i> is the semimajor axis. The shortest diameter is <i>2b</i>. The eccentricity <i>e</i> satisfies</p><span class=\"fl-display\">b=a\\sqrt{1-e^2},\\quad 0\\le e&lt;1</span><p>For a Kepler orbit with the attracting body at one focus,</p><span class=\"fl-display\">r_{\\mathrm p}=a(1-e),\\quad r_{\\mathrm a}=a(1+e)</span><p>where <i>r<sub>p</sub></i> and <i>r<sub>a</sub></i> are periapsis and apoapsis distances. A circle is the special case <i>e=0</i>.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-07T-05-16.webp\" alt=\"Sun at a focus · An ellipse has two foci; the Sun occupies one\"></button><figcaption>An elliptical orbit with the attracting body at one focus, showing a, periapsis, apoapsis, and the empty focus.</figcaption></figure>",
    "heading": "Ellipse geometry"
   },
   {
    "body": "<p>Each planet follows an ellipse with the Sun at one focus. The Sun is not generally at the geometric center. In an isolated Newtonian two-body system, both bodies actually orbit their common center of mass; the familiar focus statement is an excellent approximation when one body is far more massive.</p>",
    "heading": "Kepler's first law"
   },
   {
    "body": "<p>The line from the attracting focus to the orbiting body sweeps equal areas in equal times:</p><span class=\"fl-display\">\\frac{dA}{dt}=\\text{constant}</span><p>For a short interval, a thin swept triangle has area <span class=\"fl-inline\">dA\\simeq\\tfrac12 rv_\\perp\\,dt</span>, so</p><span class=\"fl-display\">\\frac{dA}{dt}=\\frac12rv_\\perp</span><p>The planet therefore moves faster near periapsis and slower near apoapsis. More deeply, for a test mass <i>m</i>, angular momentum is <i>L=mrv<sub>⊥</sub></i>, so</p><span class=\"fl-display\">\\frac{dA}{dt}=\\frac L{2m}</span><p>A force directed along <b><i>r</i></b> has zero torque about the force center: <b><i>τ</i></b><i>=</i><b><i>r</i></b><i>×</i><b><i>F</i></b><i>=</i><b><i>0</i></b>. Thus <i>L</i> and areal velocity are constant. The area law is the geometric signature of a central force; by itself it does not determine that the force is inverse-square.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-07T-07-13.webp\" alt=\"Equal time intervals sweep equal areas\"></button><figcaption>Two equal swept areas in equal time intervals, with a faster orbital arc near periapsis and a slower arc near apoapsis.</figcaption></figure>",
    "heading": "Kepler's second law"
   },
   {
    "body": "<p>For bodies orbiting the same dominant mass,</p><span class=\"fl-display\">T^2\\propto a^3</span><p>or <i>T∝ a<sup>3/2</sup></i>. Newtonian gravity supplies the constant. For an ideal two-body system of masses <i>M</i> and <i>m</i>,</p><span class=\"fl-display\">T^2=\\frac{4\\pi^2}{G(M+m)}a^3</span><p>When <i>m≪ M</i>, use <i>M+m≈ M</i>. The <i>a</i> here is the semimajor axis of the bodies' relative separation orbit, not necessarily one body's distance from the system barycenter.</p>",
    "heading": "Kepler's third law"
   },
   {
    "body": "<p>A comet has perihelion distance <i>r<sub>p</sub>=0.50 AU</i> and aphelion distance <i>r<sub>a</sub>=5.50 AU</i>. Find <i>a</i> and <i>e</i>.</p><p>Because <i>r<sub>p</sub>+r<sub>a</sub>=2a</i>,</p><span class=\"fl-display\">a=\\frac{0.50+5.50}2\\ \\mathrm{AU}=3.00\\ \\mathrm{AU}</span><p>Also <i>r<sub>a</sub>−r<sub>p</sub>=2ae</i>, so</p><span class=\"fl-display\">e=\\frac{5.50-0.50}{5.50+0.50}=\\frac56\\approx0.833</span><p>The large eccentricity explains why the comet's distance and speed vary dramatically.</p>",
    "heading": "Worked example 1 - Geometry of an ellipse",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A small body orbits the Sun with semimajor axis <span class=\"fl-inline\">4.00\\,\\mathrm{AU}</span>. Find its orbital period using Earth as the reference.</p><p><b>Solution.</b> For negligible orbiting masses, the ratio <span class=\"fl-inline\">T^2/a^3</span> is the same for both objects because they orbit the same central mass. Divide the two versions of Kepler’s law to cancel that constant.</p><span class=\"fl-display\">\\left(\\frac T{1\\ \\mathrm{yr}}\\right)^2=\\left(\\frac a{1\\ \\mathrm{AU}}\\right)^3</span><p>Quadrupling the semimajor axis multiplies the squared period by <span class=\"fl-inline\">4^3=64</span>. The period itself is positive, so</p><span class=\"fl-display\">T=\\sqrt{4.00^3}\\ \\mathrm{yr}=8.00\\ \\mathrm{yr}</span><p>For an elliptical orbit use the semimajor axis. The instantaneous distance to the Sun varies during the orbit.</p>",
    "heading": "Worked example 2 - Kepler's third law in Solar units",
    "kind": "example"
   },
   {
    "body": "<p>At periapsis and apoapsis the velocity is perpendicular to the radius, so constant areal velocity gives</p><span class=\"fl-display\">r_{\\mathrm p}v_{\\mathrm p}=r_{\\mathrm a}v_{\\mathrm a}</span><p>For an orbit with <i>e=0.20</i>,</p><span class=\"fl-display\">\\frac{v_{\\mathrm p}}{v_{\\mathrm a}}=\\frac{r_{\\mathrm a}}{r_{\\mathrm p}}=\\frac{1+e}{1-e}=\\frac{1.20}{0.80}=1.50</span><p>This result uses angular momentum only; an absolute speed would require the gravitational strength and energy.</p><p><b>Misconception - Equal areas mean equal distances along the orbit.</b> The swept area depends on both radius and arc length. Near the focus, a larger arc is required in the same time.</p>",
    "heading": "Worked example 3 - Speed ratio from equal areas",
    "kind": "example"
   },
   {
    "body": "<p>A body moves under a central force. Its distance from the center doubles between observations. What must happen to its angular speed? Does the area law prove the orbit is an ellipse?</p>",
    "heading": "Concept check",
    "kind": "check",
    "answer": "<p>Conservation of angular momentum makes the swept area per unit time constant. For polar angle <span class=\"fl-inline\">\\theta</span>,</p><span class=\"fl-display\">\\frac{dA}{dt}=\\frac12r^2\\dot\\theta,\\qquad \\dot\\theta_2=\\left(\\frac{r_1}{r_2}\\right)^2\\dot\\theta_1=\\frac14\\dot\\theta_1.</span><p>This constrains how the radius vector turns. It does not determine the shape of the path. An attractive inverse-square law gives conic sections, of which the bound nonradial orbits are ellipses.</p>"
   },
   {
    "body": "<p>Kepler's laws contain three different kinds of information, and keeping them separate prevents circular reasoning.</p><ul><li>The first law describes a <b>shape</b> and the location of the attracting focus.</li><li>The second law describes how position changes with <b>time</b> along one orbit.</li><li>The third law compares the <b>scales</b> of different orbits around the same central system.</li></ul><p>In polar coordinates measured from a focus, a Kepler ellipse can be written</p><span class=\"fl-display\">r(\\theta)=\\frac p{1+e\\cos\\theta},\\quad p=a(1-e^2)</span><p>At <i>θ=0</i>, the denominator is <i>1+e</i>, so <i>r=p/(1+e)=a(1-e)=r<sub>p</sub></i>. At <i>θ=π</i>, the denominator is <i>1-e</i>, so <i>r=p/(1-e)=a(1+e)=r<sub>a</sub></i>. This equation makes the focus-not the geometric center-the natural origin for gravitational dynamics.</p><p>The area law has an immediate quantitative consequence at the apsides. Because <i>dr/dt=0</i> there, velocity is entirely transverse:</p><span class=\"fl-display\">\\frac{dA}{dt}=\\frac12r_{\\mathrm p}v_{\\mathrm p}=\\frac12r_{\\mathrm a}v_{\\mathrm a}</span><p>Therefore a single measured speed at one apsis fixes the speed ratio at the other without knowing <i>G</i> or the central mass. That is an example of an invariant doing useful work: angular momentum links separated points of the orbit.</p><p>The third law's exact Newtonian two-body form also clarifies what astronomers \"weigh\":</p><span class=\"fl-display\">G(M+m)=\\frac{4\\pi^2a^3}{T^2}</span><p>Observations determine the combination <i>G(M+m)</i>. If one body is not negligible, replacing <i>M+m</i> with <i>M</i> introduces a systematic error. For a planet around the Sun the approximation is usually excellent; for two comparable stars it is not.</p>",
    "heading": "Deeper derivation: separating geometry from dynamics"
   },
   {
    "body": "<p>Angular momentum explains the area law, but it does not decide whether the orbit is bound. Newtonian gravitational potential energy for two point masses is</p><span class=\"fl-display\">U(r)=-\\frac{GMm}r</span><p>with zero chosen at infinite separation. For a small mass orbiting <i>M</i>, conservation of mechanical energy leads to the vis-viva relation</p><span class=\"fl-display\">v^2=GM\\left(\\frac2r-\\frac1a\\right)</span><p>For an ellipse, <i>a&gt;0</i> and the specific orbital energy is</p><span class=\"fl-display\">\\varepsilon=\\frac{v^2}2-\\frac{GM}r=-\\frac{GM}{2a}&lt;0</span><p>Together, energy and angular momentum determine the size and shape. An attractive inverse-square trajectory is an ellipse for negative energy, a parabola at zero energy, and a hyperbola for positive energy. Thus \"inverse-square\" does not automatically mean \"planet-like ellipse\"; initial conditions matter.</p>",
    "heading": "Energy adds a second invariant"
   },
   {
    "body": "<p>An object orbits the Sun with <i>a=2.00 AU</i> and is momentarily at <i>r=1.00 AU</i>. Since Earth's circular speed is approximately <i>29.8 km s<sup>−1</sup></i>,</p><span class=\"fl-display\">\\frac{v^2}{v_E^2}=\\frac{2/(1\\ \\mathrm{AU})-1/(2\\ \\mathrm{AU})}{1/(1\\ \\mathrm{AU})}=\\frac32</span><p>Hence</p><span class=\"fl-display\">v=\\sqrt{\\frac32}(29.8)\\approx36.5\\ \\mathrm{km\\,s^{-1}}</span><p>The object is moving faster than Earth at the same radius because its orbit carries it outward to a larger semimajor axis and has a different energy.</p><p><b>Reasoning habit - Label the source of each conclusion.</b> \"Central\" gives zero torque; \"inverse-square\" gives conic dynamics; \"negative energy\" selects a bound ellipse. Collapsing these into one statement hides which evidence supports which claim.</p>",
    "heading": "Extension example A - A speed from vis-viva"
   }
  ]
 },
 {
  "id": "3",
  "title": "Development of dynamics: why a planet needs an inward force",
  "page": 10,
  "groups": [
   {
    "body": "<p>Before inertia was understood, one could ask what continuously pushes a planet forward. Galileo's principle of inertia reframes the issue: without a net force, velocity remains constant in both magnitude and direction. A planet already moving does not require a tangential force merely to keep moving. It requires a force because its velocity vector continually turns.</p><p>Newton made the connection quantitative:</p><span class=\"fl-display\">\\mathbf F_{\\mathrm{net}}=m\\mathbf a</span><p>For uniform circular motion of radius <i>r</i> and speed <i>v</i>,</p><span class=\"fl-display\">a_c=\\frac{v^2}r=\\frac{4\\pi^2r}{T^2}</span><p>The acceleration points inward even when the speed is constant. Velocity changes because direction changes.</p>",
    "heading": "Inertia changes the question"
   },
   {
    "body": "<p>Imagine free straight-line motion interrupted by many small inward impulses. Each impulse changes the velocity toward the center, producing a many-sided polygon. Make the impulses smaller and more frequent, and the polygon approaches a smooth orbit. This is a useful conceptual bridge between inertia and continuous central acceleration.</p>",
    "heading": "The polygon picture"
   },
   {
    "body": "<p>Draw the two radius vectors a short time <span class=\"fl-inline\">\\Delta t</span> apart. Then draw the two velocities with their tails together. Each velocity is a right-angle turn from its own radius, so the angle between the velocities is also <span class=\"fl-inline\">\\Delta\\theta</span>. The tip of the velocity vector sweeps a circle of radius <span class=\"fl-inline\">v</span> in velocity space.</p><span class=\"fl-display\">|\\Delta\\mathbf v|=2v\\sin(\\Delta\\theta/2)\\simeq v\\Delta\\theta.</span><p>The planet travels an arc <span class=\"fl-inline\">v\\Delta t=r\\Delta\\theta</span>. Substitute this arc relation, divide by the elapsed time and take the limit.</p><span class=\"fl-display\">a=\\lim_{\\Delta t\\to0}\\frac{|\\Delta\\mathbf v|}{\\Delta t}=v\\frac{v}{r}.</span><p>One factor of <span class=\"fl-inline\">v</span> sets the length of the vector being turned. The other controls how quickly it turns. The change points inward at the midpoint of the arc, and that midpoint approaches the planet’s position as the interval shrinks.</p>",
    "heading": "Where the factor of speed squared comes from"
   },
   {
    "body": "<p>A satellite travels in a circular orbit of radius <i>7.00×10<sup>6</sup> m</i> at <i>7.55×10<sup>3</sup> m s<sup>−1</sup></i>. Its inward acceleration is</p><span class=\"fl-display\">a_c=\\frac{(7.55\\times10^3)^2}{7.00\\times10^6}\\approx8.14\\ \\mathrm{m\\,s^{-2}}</span><p>Its speed can remain <i>7.55 km s<sup>−1</sup></i> while its velocity changes every instant.</p><p><b>Misconception - A force is needed in the direction of motion.</b> A force parallel to velocity changes speed; a force perpendicular to velocity changes direction. Gravity can bend a path without acting as an orbital \"engine.\"</p>",
    "heading": "Worked example 4 - Acceleration without changing speed",
    "kind": "example"
   },
   {
    "body": "<p>A satellite in a circular orbit of radius <span class=\"fl-inline\">7.0\\times10^6\\,\\mathrm m</span> is moving east at <span class=\"fl-inline\">7.5\\,\\mathrm{km/s}</span>. Which way does its acceleration point, and how large is it?</p>",
    "heading": "Concept check",
    "kind": "check",
    "answer": "<p>In a spherical Earth model the acceleration points toward Earth's center, perpendicular to the velocity. The direction of the velocity turns at angular speed <span class=\"fl-inline\">v/r</span>, so its rate of change has magnitude</p><span class=\"fl-display\">a=\\frac{v^2}{r}=\\frac{(7500\\,\\mathrm{m/s})^2}{7.0\\times10^6\\,\\mathrm m}\\approx8.0\\,\\mathrm{m/s^2}.</span><p>An eastward acceleration at this instant would increase the speed. The inward acceleration changes the direction while preserving the speed.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Newton's law of gravitation: synthesis and prediction",
  "page": 11,
  "groups": [
   {
    "body": "<p>For a circular orbit, combine</p><span class=\"fl-display\">a_c=\\frac{4\\pi^2r}{T^2}</span><p>with Kepler's scaling <i>T<sup>2</sup>∝ r<sup>3</sup></i>. Then</p><span class=\"fl-display\">a_c\\propto\\frac r{r^3}=\\frac1{r^2}</span><p>This establishes the distance dependence for circular or nearly circular planetary motions. The area law supplies the inward direction. Newton's universal leap was that the same interaction acts between every pair of masses.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-07T-12-16.webp\" alt=\"distance r · force · F falls as 1/r^2 · r 2r\"></button><figcaption>At twice the distance, the same spherical influence spreads over four times the area, motivating inverse-square scaling.</figcaption></figure><p>The \"spreading over spheres\" image is helpful intuition, not a derivation of Newton's law. The empirical dynamics determine the law; geometry explains why inverse-square fields naturally occur for conserved radial flux in three dimensions.</p>",
    "heading": "From the third law to inverse-square"
   },
   {
    "body": "<p>With several source masses, Newtonian forces add as vectors:</p><span class=\"fl-display\">\\mathbf F_{\\mathrm{net}}=\\sum_i\\mathbf F_i,\\quad \\mathbf g(\\mathbf r)=-G\\sum_i m_i\\frac{\\mathbf r-\\mathbf r_i}{|\\mathbf r-\\mathbf r_i|^3}</span><p>One must add components, not force magnitudes. Symmetry can make a large set of contributions cancel or combine simply.</p>",
    "heading": "Superposition"
   },
   {
    "body": "<p>Newton showed that a spherically symmetric body attracts an external point as though all its mass were concentrated at its center. Therefore, outside a nearly spherical Earth,</p><span class=\"fl-display\">g(r)=\\frac{GM_\\oplus}{r^2}</span><p>Inside a thin uniform spherical shell, the net Newtonian gravitational field is zero. Inside a uniform solid sphere of radius <i>R</i>, only the enclosed mass contributes, giving <i>g(r)∝ r</i>. These results require spherical symmetry; they are not true for an arbitrary lumpy mass.</p>",
    "heading": "The shell result"
   },
   {
    "body": "<p>An unforced Moon would follow the tangent line determined by its instantaneous velocity. Gravity continually bends its path inward. \"Falling\" describes deviation from that tangent, not necessarily decreasing distance from Earth.</p><p>Near Earth's surface, a dropped object falls a distance <span class=\"fl-inline\">s\\simeq\\tfrac12gt^2</span>. At the Moon's distance, about <i>60</i> Earth radii from Earth's center, an inverse-square field predicts</p><span class=\"fl-display\">g_{\\text{Moon distance}}\\approx\\frac g{60^2}</span><p>That is the conceptual comparison Newton made between terrestrial falling and lunar orbital curvature.</p>",
    "heading": "The Moon is falling"
   },
   {
    "body": "<p>Take <i>r=3.844×10<sup>8</sup> m</i> and sidereal period <i>T=27.32 d=2.360×10<sup>6</sup> s</i>. The centripetal acceleration is</p><span class=\"fl-display\">a=\\frac{4\\pi^2r}{T^2}\\approx2.72\\times10^{-3}\\ \\mathrm{m\\,s^{-2}}</span><p>In one second, the departure from the tangent is approximately</p><span class=\"fl-display\">s=\\frac12at^2=1.36\\times10^{-3}\\ \\mathrm m=1.36\\ \\mathrm{mm}</span><p>The surface comparison gives <i>9.81/60.3<sup>2</sup>≈2.70×10<sup>−3</sup> m s<sup>−2</sup></i>, in close agreement. The remaining roughly <i>1%</i> difference is chiefly a two-body effect: the separation orbit responds to <span class=\"fl-inline\">G(M_E+M_M)</span>, with the subscripts E and M denoting Earth and Moon, whereas extrapolating surface <i>g</i> supplies <i>GM<sub>E</sub></i> alone. Rounded values, the Moon's noncircular orbit, and the use of a representative surface <i>g</i> account for the smaller residual details.</p>",
    "heading": "Worked example 5 - The one-second lunar fall",
    "kind": "example"
   },
   {
    "body": "<p>Horizontal and vertical motions combine. Ignoring air resistance, a projectile launched faster travels farther while gravity bends it downward. At a sufficiently high tangential speed, Earth's curved surface drops away at the same rate as the projectile falls. The result is an orbit.</p><p>For a circular orbit,</p><span class=\"fl-display\">\\frac{GMm}{r^2}=m\\frac{v^2}r\\quad\\Rightarrow\\quad v_{\\mathrm{circ}}=\\sqrt{\\frac{GM}r}</span>",
    "heading": "Newton's mountain: falling around Earth"
   },
   {
    "body": "<p><b>Problem.</b> Estimate the speed for a circular orbit at Earth’s mean radius, ignoring the atmosphere. Use <span class=\"fl-inline\">GM_\\oplus=3.9860\\times10^{14}\\,\\mathrm{m^3/s^2}</span> and <span class=\"fl-inline\">R_\\oplus=6.371\\times10^6\\,\\mathrm m</span>.</p><p><b>Solution.</b> Gravity supplies the required inward acceleration. Equating <span class=\"fl-inline\">v^2/R_\\oplus</span> to <span class=\"fl-inline\">GM_\\oplus/R_\\oplus^2</span> cancels one power of radius. Take the positive square root to obtain the speed.</p><span class=\"fl-display\">v=\\sqrt{\\frac{3.9860\\times10^{14}}{6.371\\times10^6}}\\approx7.91\\times10^3\\ \\mathrm{m\\,s^{-1}}</span><p>The result is about <span class=\"fl-inline\">7.9\\,\\mathrm{km/s}</span>. At twice the orbital radius this circular speed would fall by a factor of <span class=\"fl-inline\">\\sqrt2</span>. A real orbit at the surface would encounter enormous drag, and Earth’s rotation and departure from spherical symmetry matter in planning an actual orbit.</p>",
    "heading": "Worked example 6 - Near-Earth orbital speed",
    "kind": "example"
   },
   {
    "body": "<p>The Moon accelerates Earth's center toward itself. The near side experiences a slightly stronger lunar acceleration than the center; the far side experiences a slightly weaker acceleration. Relative to the freely falling Earth-centered frame, both differences point away from Earth's center, producing two idealized tidal bulges.</p><p>For an external mass <i>M</i> at distance <i>R</i>, across a body of size <i>d≪ R</i>, the differential acceleration scales as</p><span class=\"fl-display\">\\Delta g\\approx\\left|\\frac{dg}{dr}\\right|d=\\frac{2GMd}{R^3}</span><p>Thus tidal effects scale approximately as <i>1/R<sup>3</sup></i>, not <i>1/R<sup>2</sup></i>. Real ocean tides also depend on basin geometry, coastlines, ocean depth, Earth's rotation, the Sun, and resonances; the simple equilibrium bulges are a conceptual starting point.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-07T-15-15.webp\" alt=\"falling object · Moon · planet · The same inverse-square law connects terrestrial and celestial motion\"></button><figcaption>Earth and Moon orbit their barycenter while a gradient in lunar gravity produces near-side and far-side tidal stretching.</figcaption></figure>",
    "heading": "Two tidal bulges"
   },
   {
    "body": "<p><b>Problem.</b> The Sun exerts a much stronger total attraction on Earth than the Moon does. Which body produces the larger tidal acceleration across Earth?</p><p><b>Solution.</b> Compare the gravitational acceleration on the near side with that at Earth’s center. Differentiating <span class=\"fl-inline\">GM/R^2</span> gives a magnitude of <span class=\"fl-inline\">2GM/R^3</span> for the radial change per meter. The factor of two and Earth’s radius cancel in the lunar-to-solar ratio. Here each <span class=\"fl-inline\">R</span> denotes the distance from Earth to the attracting body.</p><span class=\"fl-display\">\\frac{M_{\\mathrm{Moon}}/R_{\\mathrm{Moon}}^3}{M_\\odot/R_\\odot^3}</span><p>Using <i>M<sub>Moon</sub>=7.35×10<sup>22</sup> kg</i>, <i>R<sub>Moon</sub>=3.84×10<sup>8</sup> m</i>, <i>M<sub>☉</sub>=1.99×10<sup>30</sup> kg</i>, and <i>R<sub>☉</sub>=1.496×10<sup>11</sup> m</i>,</p><span class=\"fl-display\">\\frac{7.35\\times10^{22}/(3.84\\times10^8)^3}{1.99\\times10^{30}/(1.496\\times10^{11})^3}\\approx2.18</span><p>The lunar tide-generating effect is about twice as large. The extra inverse power of distance makes the nearby Moon particularly effective. Local ocean depths and coastlines also influence the observed tide height.</p>",
    "heading": "Worked example 7 - Why the Moon raises stronger tides than the Sun",
    "kind": "example"
   },
   {
    "body": "<p>If separation is <i>d</i>, Earth's distance <i>r<sub>E</sub></i> from the barycenter satisfies <span class=\"fl-inline\">M_E r_E=M_M(d-r_E)</span>. Therefore</p><span class=\"fl-display\">r_E=d\\frac{M_M}{M_E+M_M}</span><p>With <i>d=3.844×10<sup>8</sup> m</i>, <i>M<sub>E</sub>=5.972×10<sup>24</sup> kg</i>, and <i>M<sub>M</sub>=7.348×10<sup>22</sup> kg</i>,</p><span class=\"fl-display\">r_E\\approx4.67\\times10^6\\ \\mathrm m</span><p>This lies inside Earth but not at its center. Both bodies orbit this common point.</p><p><b>Misconception - Astronauts are weightless because gravity is absent.</b> Low-orbit astronauts still have a large gravitational acceleration. They and their spacecraft share nearly the same free fall, so the support force that normally creates felt weight is absent.</p>",
    "heading": "Worked example 8 - Earth-Moon barycenter",
    "kind": "example"
   },
   {
    "body": "<p>If Earth's mass doubled without changing its radius, what happens to surface <i>g</i>?</p>",
    "heading": "Self-check 1",
    "kind": "check",
    "answer": "<p>The surface value follows by dividing the gravitational force by the test mass. For the same radius and twice the mass,</p><span class=\"fl-display\">\\frac{g'}{g}=\\frac{G(2M)/R^2}{GM/R^2}=2.</span><p>The acceleration doubles. If the radius also doubled, its square in the denominator would instead make the new acceleration half the original.</p>"
   },
   {
    "body": "<p>If a circular orbital radius becomes four times larger around the same mass, what happens to speed?</p>",
    "heading": "Self-check 2",
    "kind": "check",
    "answer": "<p>It becomes <i>1/2</i> as large.</p><p>Equate <span class=\"fl-inline\">v^2/r</span> with <span class=\"fl-inline\">GM/r^2</span> and cancel one power of <span class=\"fl-inline\">r</span>. The speed varies as <span class=\"fl-inline\">r^{-1/2}</span>, so multiplying <span class=\"fl-inline\">r</span> by four divides <span class=\"fl-inline\">v</span> by two. The path is four times longer, so one orbit takes eight times as long.</p>"
   },
   {
    "body": "<p>Why are there approximately two tidal bulges?</p>",
    "heading": "Self-check 3",
    "kind": "check",
    "answer": "<p>Tides concern differences from the acceleration of Earth's center, not merely the direction of the Moon's total pull.</p><p>The near side accelerates toward the Moon faster than the center does. The far side accelerates toward it more slowly. Subtract the center’s acceleration and both residual accelerations point away from the center along the Earth–Moon line. This explains the equilibrium pattern. Coastlines and the dynamics of water alter the tides actually observed.</p>"
   },
   {
    "body": "<p>The same Newtonian situation can be described at three levels:</p><ul><li>The source mass <i>M</i> creates a field</li></ul><span class=\"fl-display\">\\mathbf g(\\mathbf r)=-\\frac{GM}{r^2}\\hat{\\mathbf r}</span><ul><li>A test mass <i>m</i> in that field experiences</li></ul><span class=\"fl-display\">\\mathbf F=m\\mathbf g</span><ul><li>The field can be derived from a gravitational potential per unit mass</li></ul><span class=\"fl-display\">\\Phi(r)=-\\frac{GM}r,\\quad \\mathbf g=-\\nabla\\Phi</span><p>The field belongs to the environment produced by the sources; the force also depends on the chosen test body. This distinction makes the cancellation of test mass transparent. Potential is especially useful because scalar contributions add without first resolving vector directions, after which a gradient recovers the field.</p><p>For a spherically symmetric source, surfaces of constant <i>Φ</i> are spheres. The field is perpendicular to those equipotential surfaces. A fluid at equilibrium tends to arrange its free surface along an equipotential; otherwise material would flow downhill in potential.</p>",
    "heading": "Field, force, and potential: three related descriptions"
   },
   {
    "body": "<p>Gravity has no finite Newtonian cutoff. Escape means having enough energy that the object can reach arbitrarily large <i>r</i> with nonnegative remaining kinetic energy. From</p><span class=\"fl-display\">\\frac12mv_{\\mathrm{esc}}^2-\\frac{GMm}R=0</span><p>the ideal escape speed from radius <i>R</i> is</p><span class=\"fl-display\">v_{\\mathrm{esc}}=\\sqrt{\\frac{2GM}R}=\\sqrt2\\,v_{\\mathrm{circ}}</span><p>An escaping object continues to decelerate; it does not pass a boundary where gravity suddenly disappears.</p>",
    "heading": "Escape is an energy condition, not \"outrunning gravity\""
   },
   {
    "body": "<p>Using <i>GM<sub>⊕</sub>=3.9860×10<sup>14</sup> m<sup>3</sup> s<sup>−2</sup></i> and <i>R<sub>⊕</sub>=6.371×10<sup>6</sup> m</i>,</p><span class=\"fl-display\">v_{\\mathrm{esc}}=\\sqrt{\\frac{2(3.9860\\times10^{14})}{6.371\\times10^6}}\\approx1.119\\times10^4\\ \\mathrm{m\\,s^{-1}}</span><p>Thus the ideal value is <i>11.2 km s<sup>−1</sup></i>, while the circular value at the same radius is <i>7.91 km s<sup>−1</sup></i>. Real launch energy depends on atmosphere, Earth's rotation, staging, and the desired trajectory; a rocket need not instantaneously acquire escape speed at the surface if it continues doing work.</p>",
    "heading": "Extension example B - Escape from Earth"
   },
   {
    "body": "<p>For a spherical shell, nearby pieces pull more strongly but cover less area and have directions that differ from those of more distant pieces. Newton's shell theorem shows that these effects combine exactly: externally, the shell acts like a point mass at the center. Adding concentric shells gives the result for any spherically symmetric density profile.</p><p>The theorem is stronger than a dimensional guess and narrower than the phrase \"all bodies act like points.\" Earth's mountains, equatorial bulge, and layered density produce small departures from a perfect central field. Spacecraft navigation represents these through multipole coefficients rather than pretending the departures do not exist.</p><p>Inside a uniform sphere,</p><span class=\"fl-display\">M_{\\mathrm{enc}}(r)=M\\frac{r^3}{R^3}</span><p>and the outer shells cancel. Therefore</p><span class=\"fl-display\">g(r)=\\frac{GM_{\\mathrm{enc}}}{r^2}=\\frac{GM}{R^3}r</span><p>The field increases linearly from zero at the center to <i>GM/R<sup>2</sup></i> at the surface. The familiar <i>1/r<sup>2</sup></i> expression applies outside the complete sphere, not to the total mass while standing inside it.</p>",
    "heading": "Why a sphere acts like a point outside"
   },
   {
    "body": "<p>An astronaut and spacecraft can remove the nearly uniform part of Earth's field by sharing free fall, but they cannot transform away the field's variation across an extended region. That residual variation is tidal gravity. If two freely falling objects are radially separated, the lower one accelerates slightly more strongly; if separated transversely, their radial acceleration directions converge. In a local freely falling frame this appears as radial stretching and transverse squeezing.</p><p>This distinction anticipates general relativity. At one event, a freely falling observer can eliminate the ordinary feeling of gravity; across a finite region, spacetime curvature reveals itself through relative acceleration. \"Gravity is gone in free fall\" is therefore only a local statement about support force and a nearly uniform field.</p>",
    "heading": "Differential gravity and local frames"
   },
   {
    "body": "<p>Neither member of a finite-mass pair is fixed. Let</p><span class=\"fl-display\">\\mathbf r=\\mathbf r_1-\\mathbf r_2</span><p>Subtracting the two Newtonian acceleration equations gives</p><span class=\"fl-display\">\\ddot{\\mathbf r}=-G(M+m)\\frac{\\mathbf r}{r^3}</span><p>The relative coordinate moves as though one particle orbited a fixed center with gravitational parameter <i>G(M+m)</i>. The center of mass,</p><span class=\"fl-display\">\\mathbf R_{\\mathrm{CM}}=\\frac{M\\mathbf r_M+m\\mathbf r_m}{M+m}</span><p>moves uniformly if no external force acts. This clean separation explains both the mass sum in the exact third law and why each physical body traces its own smaller conic about the barycenter.</p>",
    "heading": "The exact two-body reduction"
   }
  ]
 },
 {
  "id": "5",
  "title": "Universal gravitation: consequences across scales",
  "page": 19,
  "groups": [
   {
    "body": "<p>Self-gravity tends to pull sufficiently large, deformable bodies toward hydrostatic equilibrium. Without rotation, an isolated fluid body tends toward a sphere because a sphere is compatible with an equipotential surface. Rotation produces an equatorial bulge; material strength, impacts, and internal structure produce additional deviations. Small asteroids can remain irregular because their self-gravity is too weak to overcome rigidity.</p>",
    "heading": "Nearly spherical worlds"
   },
   {
    "body": "<p>Rearranging the two-body form of Kepler's third law gives</p><span class=\"fl-display\">M+m=\\frac{4\\pi^2a^3}{GT^2}</span><p>An orbit therefore measures the system's gravitational parameter and, if <i>G</i> is supplied, its mass. In precision celestial mechanics, <i>GM</i> is often known much more accurately than <i>G</i> or <i>M</i> separately.</p>",
    "heading": "Orbits as weighing devices"
   },
   {
    "body": "<p><b>Problem.</b> Find the Sun’s mass from Earth’s semimajor axis <span class=\"fl-inline\">a=1.49598\\times10^{11}\\,\\mathrm m</span> and orbital period <span class=\"fl-inline\">T=3.1558\\times10^7\\,\\mathrm s</span>. Neglect Earth’s mass relative to the Sun.</p><p><b>Solution.</b> The two-body form of Kepler’s law gives <span class=\"fl-inline\">4\\pi^2a^3/T^2=G(M_\\odot+M_\\oplus)</span>. With the small mass omitted, solve for the larger mass.</p><span class=\"fl-display\">M_\\odot=\\frac{4\\pi^2a^3}{GT^2}</span><p>Using <span class=\"fl-inline\">G=6.67430\\times10^{-11}\\,\\mathrm{m^3/(kg\\,s^2)}</span>, the factors of cubic meters and seconds cancel, leaving</p><span class=\"fl-display\">M_\\odot\\approx1.99\\times10^{30}\\ \\mathrm{kg}</span><p>The orbital data directly determine <span class=\"fl-inline\">GM_\\odot</span> to this approximation. An independent value of <span class=\"fl-inline\">G</span> is needed to report the mass in kilograms.</p>",
    "heading": "Worked example 9 - Mass of the Sun",
    "kind": "example"
   },
   {
    "body": "<p>Timing eclipses of Jupiter's moon Io revealed systematic early and late arrivals correlated with Earth-Jupiter distance. The orbital clock was not changing with gravity in the required way; the travel time of light was changing. In 1676, Ole Rømer used this effect to establish that light has a finite speed and to estimate it. This is an important model-selection lesson: an apparent failure of a gravitational schedule can reveal a missing propagation delay.</p>",
    "heading": "Rømer and the finite speed of light"
   },
   {
    "body": "<p>In a many-body system, every mass contributes. A planet's path is not a permanently closed ellipse because other planets perturb it. Adams and Le Verrier independently inferred that residual deviations in Uranus's motion could be caused by an unseen planet, and Neptune was observed near the predicted direction in 1846. The episode illustrates a disciplined response to anomaly: quantify known effects, examine residuals, propose a testable additional cause, and observe where the cause should be.</p><p>The historical story is subtler than \"one perfect prediction proved Newton absolutely.\" Uranus's orbit and observational data were imperfect; the predictions differed; and Neptune's actual orbit was not exactly the assumed one. Yet the successful localization remains a spectacular demonstration of perturbative inference.</p>",
    "heading": "Perturbations and Neptune"
   },
   {
    "body": "<p>Binary-star orbits show gravity beyond the Solar System. A projected orbit can appear as an ellipse whose apparent focus is displaced because projection changes ellipse geometry; the full three-dimensional fit is needed. Star clusters and galaxies plainly require gravitating mass, but an image alone does not establish a precise <i>1/r<sup>2</sup></i> force law.</p><p>Modern context sharpens the chapter's cosmic discussion:</p><ul><li>Stars are observed forming in cold molecular clouds through multiwavelength measurements of collapsing cores, disks, jets, and young stellar objects. Formation is no longer merely a speculative interpretation of two new bright points.</li><li>Galaxy rotation and gravitational lensing indicate much more gravitating matter than luminous matter alone provides under general relativity; the standard cosmological model includes dark matter.</li><li>Spiral arms are understood as structured patterns shaped by self-gravity, differential rotation, gas dynamics, and star formation, although detailed evolution remains an active research subject.</li><li>On cosmological scales, general relativity-not an unmodified static Newtonian inverse-square law-is the governing framework.</li></ul>",
    "heading": "Binary stars, clusters, galaxies, and star formation"
   },
   {
    "body": "<p>A visual binary has a relative-orbit semimajor axis <i>a=10.0 AU</i> and period <i>T=20.0 yr</i>. Relative to the Sun-Earth normalization,</p><span class=\"fl-display\">\\frac{M_1+M_2}{M_\\odot}=\\frac{(a/\\mathrm{AU})^3}{(T/\\mathrm{yr})^2}=\\frac{10.0^3}{20.0^2}=2.50</span><p>Thus <span class=\"fl-inline\">M_1+M_2=2.50M_\\odot</span>. Individual masses require the two stars' distances from the barycenter or another mass-ratio measurement.</p><p><b>Misconception - Every gravitational orbit is a perfect closed ellipse.</b> A pure isolated inverse-square two-body orbit is a conic. Real systems have additional bodies, non-spherical mass distributions, radiation, tides, and relativistic effects, so their orbital elements evolve.</p>",
    "heading": "Worked example 10 - A binary system's total mass",
    "kind": "example"
   },
   {
    "body": "<p>A circular relative orbit of radius <span class=\"fl-inline\">a</span> in a binary system is tilted <span class=\"fl-inline\">60^\\circ</span> from the plane of the sky. How far from the center are the foci of the projected ellipse? Do they locate the projected force center?</p>",
    "heading": "Concept check",
    "kind": "check",
    "answer": "<p>Projection leaves one semiaxis equal to <span class=\"fl-inline\">a</span> and shortens the other to <span class=\"fl-inline\">b=a\\cos60^\\circ=a/2</span>. Each apparent focus is displaced from the center by</p><span class=\"fl-display\">c=\\sqrt{a^2-b^2}=\\frac{\\sqrt3}{2}a.</span><p>The true center of the circular relative orbit projects to the center of the apparent ellipse, far from either apparent focus. Recover the orbital orientation before using the physical focus relation.</p>"
   },
   {
    "body": "<p>The universal law is powerful because it ties phenomena together that could otherwise receive unrelated explanations. The same constant and distance law connect laboratory masses, surface fall, moons, planets, binaries, and large self-gravitating systems. A successful connection is stronger than fitting each case with an adjustable rule.</p><p>But \"universal\" does not mean that every observed path must look like a pristine ellipse. Newtonian prediction for <i>N</i> bodies is a coupled set:</p><span class=\"fl-display\">\\ddot{\\mathbf r}_i=-G\\sum_{j\\ne i}m_j\\frac{\\mathbf r_i-\\mathbf r_j}{|\\mathbf r_i-\\mathbf r_j|^3}</span><p>Except in special cases, these equations do not reduce to independent closed-form ellipses. Astronomers often use an <b>osculating orbit</b>: the Kepler ellipse that matches a body's position and velocity at one instant. Perturbations then make its semimajor axis, eccentricity, orientation, and orbital phase drift. The ellipse is a moving reference description, not a claim that all other forces vanish.</p><p>The Neptune inference illustrates an inverse problem. Forward prediction asks, \"Given masses and initial conditions, what positions follow?\" Inverse inference asks, \"Given imperfect positions, what masses and initial conditions most plausibly produced them?\" The inverse problem can be degenerate: source mass, distance, orbital phase, and observational bias may imitate one another over a short data arc. A scientifically useful solution must therefore predict new observations outside the data used to fit it.</p><p>Rømer's case supplies a complementary warning. A timing discrepancy need not mean the orbit is dynamically wrong; the information itself takes time to arrive. Modern astronomy routinely distinguishes source dynamics, signal propagation, instrument response, and observer motion. Chapter 7's historical episodes are early examples of this layered model.</p>",
    "heading": "How universality becomes a research program"
   },
   {
    "body": "<p>A star cluster's central concentration, a binary's changing orientation, or a galaxy's disk shape provides evidence of gravitational organization. Determining a precise law requires kinematics: positions as functions of time, line-of-sight speeds, proper motions, lensing, and a mass model. The inference is especially subtle in galaxies, where most of the gravitating mass is not luminous in the standard interpretation.</p><p>Thus it is appropriate to say that gravity organizes galaxies and clusters, while avoiding the stronger claim that a single photograph verifies the exact Newtonian inverse-square formula across all cosmic distances. At large scales and high precision, the tested framework is general relativity with cosmological matter and boundary conditions.</p>",
    "heading": "What cosmic images can and cannot establish"
   }
  ]
 },
 {
  "id": "6",
  "title": "Cavendish's experiment: bringing celestial gravity into the laboratory",
  "page": 22,
  "groups": [
   {
    "body": "<p>For ordinary laboratory masses, gravitational attraction is tiny. Two <i>1.00 kg</i> masses separated by <i>0.100 m</i> attract with only</p><span class=\"fl-display\">F=G\\frac{(1.00)(1.00)}{(0.100)^2}\\approx6.67\\times10^{-9}\\ \\mathrm N</span><p>Electrostatic forces, air currents, thermal gradients, vibration, magnetic contamination, fiber anelasticity, and uncertainty in mass geometry can overwhelm this signal.</p>",
    "heading": "Why the experiment is hard"
   },
   {
    "body": "<p>A light horizontal beam carrying small masses is suspended by a thin fiber. Nearby larger masses produce gravitational forces and hence torque. If each small mass experiences tangential force <i>F</i> at lever arm <i>L</i>, an ideal symmetric arrangement gives gravitational torque approximately</p><span class=\"fl-display\">\\tau_g=2FL</span><p>The fiber supplies restoring torque</p><span class=\"fl-display\">\\tau_\\kappa=\\kappa\\theta</span><p>where <i>κ</i> is the torsion constant and <i>θ</i> is the equilibrium twist. At equilibrium, <i>τ<sub>g</sub>=κθ</i>. The apparatus's free oscillation period <i>P</i> can calibrate <i>κ</i>:</p><span class=\"fl-display\">P=2\\pi\\sqrt{\\frac I\\kappa}\\quad\\Rightarrow\\quad\\kappa=\\frac{4\\pi^2 I}{P^2}</span><p>Combining geometry, calibrated torque, known masses, and separations yields <i>G</i>.</p><p>Repeating the measurement with changed separations can also test the distance dependence. Because the masses are extended and the apparatus geometry changes, a precision exponent test must integrate over their shapes; one cannot simply compare two center distances as though every component remained a point mass.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-07T-23-13.webp\" alt=\"Tiny gravitational torque twists a calibrated fiber\"></button><figcaption>A torsion fiber twists under the tiny torque produced when nearby source masses move.</figcaption></figure><p>Historically, the apparatus was conceived by John Michell and used successfully by Henry Cavendish in 1797-1798. Cavendish framed his published goal as determining Earth's mean density. Expressed in modern notation, his measurement determines the laboratory gravitational coupling and therefore permits <i>G</i>, Earth's mass, and Earth's density to be related. Calling it \"weighing Earth\" is apt, but precision requires remembering what was directly measured.</p>",
    "heading": "Torsion-balance logic"
   },
   {
    "body": "<p>The 2022 CODATA recommended value is</p><span class=\"fl-display\">G=6.67430(15)\\times10^{-11}\\ \\mathrm{m^3\\,kg^{-1}\\,s^{-2}}</span><p>The parentheses mean a standard uncertainty of <i>0.00015×10<sup>−11</sup></i> in the last digits, a relative standard uncertainty of about <i>2.2×10<sup>−5</sup></i>. <i>G</i> is much less precisely known than many other fundamental constants because independent high-precision measurements show difficult-to-reconcile scatter.</p>",
    "heading": "Modern value and uncertainty"
   },
   {
    "body": "<p><b>Problem.</b> A torsion balance has two <span class=\"fl-inline\">0.100\\,\\mathrm{kg}</span> test masses, each <span class=\"fl-inline\">0.250\\,\\mathrm m</span> from the suspension. Place a <span class=\"fl-inline\">50.0\\,\\mathrm{kg}</span> source <span class=\"fl-inline\">0.200\\,\\mathrm m</span> from each nearby test mass. Estimate the torque when both nearby attractions act perpendicular to their arms and turn the balance the same way. Neglect the more distant pairs.</p><p><b>Solution.</b> The separation between the source and its test mass enters Newton's inverse-square law. The force from one nearby pair is</p><span class=\"fl-display\">F=6.67430\\times10^{-11}\\frac{(50.0)(0.100)}{(0.200)^2}\\approx8.34\\times10^{-9}\\ \\mathrm N</span><p>The lever arm for the torque is the distance from the suspension to the test mass. The two force vectors can point in opposite directions while their torques add, since their position vectors also point in opposite directions.</p><span class=\"fl-display\">\\tau\\approx2FL\\approx4.17\\times10^{-9}\\ \\mathrm{N\\,m}</span><p>At this scale even a small twist from the suspension can matter. Reversing both source positions and comparing the readings helps separate the gravitational signal from a fixed twist.</p>",
    "heading": "Worked example 11 - A measurable laboratory force",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Estimate Earth's mass and mean density using <span class=\"fl-inline\">g=9.81\\,\\mathrm{m/s^2}</span>, <span class=\"fl-inline\">R_\\oplus=6.371\\times10^6\\,\\mathrm m</span> and <span class=\"fl-inline\">G=6.67430\\times10^{-11}\\,\\mathrm{N\\,m^2/kg^2}</span>. Treat Earth as a nonrotating sphere.</p><p><b>Solution.</b> Equate the weight <span class=\"fl-inline\">mg</span> of a small test body to <span class=\"fl-inline\">GM_\\oplus m/R_\\oplus^2</span>. The test mass cancels.</p><span class=\"fl-display\">g=\\frac{GM_\\oplus}{R_\\oplus^2}\\quad\\Rightarrow\\quad M_\\oplus=\\frac{gR_\\oplus^2}G</span><p>The factor <span class=\"fl-inline\">gR_\\oplus^2</span> fixes the gravitational parameter. To infer the mass in kilograms we also need the independently measured coupling <span class=\"fl-inline\">G</span>.</p><span class=\"fl-display\">M_\\oplus\\approx5.97\\times10^{24}\\ \\mathrm{kg}</span><p>Now divide by the volume of the whole sphere.</p><span class=\"fl-display\">\\bar\\rho=\\frac{3M_\\oplus}{4\\pi R_\\oplus^3}</span><span class=\"fl-display\">=\\frac{3g}{4\\pi G R_\\oplus}\\simeq5.51\\times10^3\\,\\mathrm{kg/m^3}.</span><p>This is <span class=\"fl-inline\">5.51\\,\\mathrm{g/cm^3}</span>. The lower-case <span class=\"fl-inline\">g</span> is a local acceleration affected by altitude, rotation and location. The upper-case <span class=\"fl-inline\">G</span> is the universal coupling in Newton's law.</p>",
    "heading": "Worked example 12 - \"Weighing Earth\"",
    "kind": "example"
   },
   {
    "body": "<p>Why does moving the source masses between two symmetric positions help?</p>",
    "heading": "Concept check",
    "kind": "check",
    "answer": "<p>Write the two readings as <span class=\"fl-inline\">\\theta_+=b+s</span> and <span class=\"fl-inline\">\\theta_-=b-s</span>, with <span class=\"fl-inline\">b</span> the same zero offset. The gravitational signal is</p><span class=\"fl-display\">s=\\frac{\\theta_+-\\theta_-}{2}.</span><p>A fixed offset cancels, while a shift that changes with the source position can survive. For example, readings of <span class=\"fl-inline\">+7</span> and <span class=\"fl-inline\">-3</span> microradians give a signal of <span class=\"fl-inline\">5</span> microradians and an offset of <span class=\"fl-inline\">2</span> microradians.</p>"
   },
   {
    "body": "<p>A torsion balance does not read out <i>G</i> directly. The inference has a sequence, and each link can carry uncertainty:</p><ul><li>Source and test masses create a gravitational torque fixed by their three-dimensional density distributions.</li><li>The suspended beam responds according to its rotational inertia, fiber stiffness, damping, and coupling to the environment.</li><li>An optical lever or other angle sensor converts beam motion to a recorded signal.</li><li>Calibration connects angle or angular acceleration to torque.</li><li>A geometric model and the known masses convert torque to <i>G</i>.</li></ul><p>In a static-deflection method, one waits for the equilibrium shift after moving source masses. In a dynamic method, one observes changes in oscillation period, angular acceleration, or a feedback torque that holds the balance fixed. Different methods respond differently to fiber anelasticity, drift, and damping, so agreement between genuinely independent techniques is more informative than repeated use of one apparatus model.</p><p>The source masses are extended objects. Replacing each by a point at its nominal center is only an approximation; precision work integrates the attraction over the actual shapes and density variations. A millimeter-scale positioning error can matter because the signal depends strongly on separation. Nearby people, groundwater, building motion, and laboratory equipment also gravitate, so \"everything attracts everything\" becomes an experimental nuisance as well as the principle being measured.</p>",
    "heading": "From nanonewtons to a value of G: the measurement chain"
   },
   {
    "body": "<p>Random noise broadens repeated readings and can often be reduced by more data. A systematic effect shifts results in a consistent way and may survive averaging. Temperature-correlated fiber twist, unrecognized electrostatic charge, a biased distance calibration, or an incomplete density map can all imitate part of the gravitational torque.</p><p>Useful safeguards include:</p><ul><li>reversing or rotating source configurations so the gravitational signal changes sign or phase;</li><li>shielding against air flow, electric charge, magnetic coupling, and thermal radiation;</li><li>measuring auxiliary channels such as tilt, temperature, and pressure;</li><li>changing modulation frequency to distinguish signal from drift;</li><li>analyzing simulated injected signals;</li><li>hiding a calibration offset until procedures are fixed, reducing unconscious tuning toward an expected answer.</li></ul><p>The relatively large uncertainty assigned to the CODATA value of <i>G</i> reflects not merely weak instruments but disagreement among high-quality experiments beyond their originally quoted uncertainties. CODATA therefore treats the scatter conservatively. The situation is a useful lesson in metrology: additional decimal places from one analysis do not automatically mean greater knowledge of nature.</p>",
    "heading": "Random uncertainty, systematic uncertainty, and blind analysis"
   },
   {
    "body": "<p>Satellite and planetary motion reveal the gravitational parameter</p><span class=\"fl-display\">\\mu=GM</span><p>through accelerations and periods. For Earth, <i>μ<sub>⊕</sub></i> is known vastly more precisely than <i>G</i>. Earth's mass in kilograms is computed as</p><span class=\"fl-display\">M_\\oplus=\\frac{\\mu_\\oplus}G</span><p>so its relative uncertainty inherits the uncertainty in <i>G</i>. Celestial motion can therefore \"weigh\" the product very accurately while a laboratory experiment is still required to separate the universal coupling from the source mass expressed in SI kilograms.</p>",
    "heading": "Why GM can be precise while G is not"
   }
  ]
 },
 {
  "id": "7",
  "title": "What is gravity? Law, mechanism, analogy, and equivalence",
  "page": 26,
  "groups": [
   {
    "body": "<p>Newtonian gravity states a precise rule for what bodies do. It does not say that hidden particles push planets together. This is not a defect unique to gravity: foundational laws often connect measurable quantities without a deeper everyday mechanism.</p><p>One proposed \"screening\" mechanism imagines an isotropic flux of fast particles pushing on matter. A nearby body blocks some particles, leaving a net push toward it. The idea can mimic an inverse-square attraction geometrically, but it also predicts unwanted consequences. A moving planet would meet more particles from the forward direction and experience drag, causing rapid orbital decay and heating. Since those predictions fail, the mechanism fails. A model must survive all of its consequences, not just reproduce one desired equation.</p>",
    "heading": "Description is not a mechanical picture"
   },
   {
    "body": "<p>Newton's and Coulomb's laws share an inverse-square form:</p><span class=\"fl-display\">F_g=G\\frac{m_1m_2}{r^2},\\quad F_e=\\frac1{4\\pi\\epsilon_0}\\frac{|q_1 q_2|}{r^2}</span><p>Key differences are crucial:</p><ul><li>ordinary mass-energy produces attractive gravity, while electric forces can attract or repel;</li><li>positive and negative electric charges allow strong cancellation and shielding, while no ordinary negative gravitational mass has been observed;</li><li>gravity couples to mass-energy and is extraordinarily weak between elementary particles;</li><li>general relativity replaces the Newtonian force picture with dynamical spacetime geometry.</li></ul><p>For two electrons, the distance cancels in the ratio</p><span class=\"fl-display\">\\frac{F_e}{F_g}=\\frac{e^2}{4\\pi\\epsilon_0 Gm_e^2}\\approx4.17\\times10^{42}</span>",
    "heading": "Gravity and electrostatics"
   },
   {
    "body": "<p><b>Problem.</b> Compare the magnitudes of the electric and gravitational forces on two stationary electrons a distance <span class=\"fl-inline\">r</span> apart. Use the classical force laws with <span class=\"fl-inline\">e=1.602176634\\times10^{-19}\\,\\mathrm C</span> and <span class=\"fl-inline\">m_e=9.10938\\times10^{-31}\\,\\mathrm{kg}</span>. In SI units let <span class=\"fl-inline\">k_e=8.98755\\times10^9\\,\\mathrm{N\\,m^2/C^2}</span> and <span class=\"fl-inline\">G=6.67430\\times10^{-11}\\,\\mathrm{N\\,m^2/kg^2}</span>.</p><p><b>Solution.</b> Multiply each force magnitude by <span class=\"fl-inline\">r^2</span> before dividing. This removes the same geometric factor from both laws.</p><span class=\"fl-display\">F_e r^2=k_e e^2\\simeq2.31\\times10^{-28}\\,\\mathrm{N\\,m^2},</span><span class=\"fl-display\">F_g r^2=Gm_e^2\\simeq5.54\\times10^{-71}\\,\\mathrm{N\\,m^2}.</span><p>The units cancel in the ratio.</p><span class=\"fl-display\">\\frac{F_e}{F_g}=\\frac{k_e e^2}{Gm_e^2}\\approx4.17\\times10^{42}</span><p>The electric interaction repels and the gravitational one attracts. Doubling the separation makes each force one quarter as large while leaving their magnitude ratio fixed.</p>",
    "heading": "Worked example 13 - Why electromagnetism dominates between electrons",
    "kind": "example"
   },
   {
    "body": "<p>Large-number coincidences once motivated proposals that <i>G</i> changes as the universe ages. Such a proposal is a scientific hypothesis only when it predicts observable changes-for example in orbital histories, stellar structure, pulsar timing, or lunar ranging. Modern analyses find no established variation. Because the result is model- and dataset-dependent, it is better to quote a specific bound than say \"proved constant forever.\" Lunar laser ranging constrains fractional change roughly at the level of parts in <i>10<sup>13</sup></i> per year in representative analyses.</p>",
    "heading": "Could G change with time?"
   },
   {
    "body": "<p>Write the response to force as</p><span class=\"fl-display\">m_i\\mathbf a=\\mathbf F</span><p>and gravitational force as</p><span class=\"fl-display\">\\mathbf F_g=m_g\\mathbf g_0</span><p>where <i>m<sub>i</sub></i> is inertial mass and <i>m<sub>g</sub></i> gravitational mass. Then</p><span class=\"fl-display\">\\mathbf a=\\frac{m_g}{m_i}\\mathbf g_0</span><p>Universal free fall means the ratio <i>m<sub>g</sub>/m<sub>i</sub></i> is the same for different test bodies. Its overall common value can be absorbed into the definition of <i>G</i>. Einstein recognized this equivalence as a clue that gravity is not an ordinary force.</p><p>The Eötvös parameter for two materials <i>A</i> and <i>B</i> is commonly written</p><span class=\"fl-display\">\\eta=2\\frac{a_A-a_B}{a_A+a_B}</span><p>The MICROSCOPE satellite's final results found no violation and tested the weak equivalence principle at about the <i>10<sup>−15</sup></i> level-many orders beyond the <i>10<sup>−9</sup></i> precision cited in the 1963 lecture.</p>",
    "heading": "Inertial mass and gravitational mass"
   },
   {
    "body": "<p>\"Weight\" has two useful meanings. Gravitational weight can mean <i>mg</i>, the force in a local field. Apparent weight is the support force measured by a scale. In orbit, gravitational force supplies the centripetal acceleration, but astronaut and craft share free fall, so the apparent weight is nearly zero. Small residual accelerations, gradients, rotation, and atmospheric drag produce microgravity rather than perfect zero gravity.</p><p><b>Misconception - A successful inverse-square particle mechanism would explain gravity.</b> Matching the radial form is necessary but not sufficient. Drag, heating, shielding, aberration, composition dependence, and relativistic consistency also must agree with observation.</p>",
    "heading": "Free fall and apparent weightlessness"
   },
   {
    "body": "<p>Why is equality of fall acceleration more surprising than the statement \"a heavier object feels more gravity\"?</p>",
    "heading": "Concept check",
    "kind": "check",
    "answer": "<p>Distinguish the gravitational mass <span class=\"fl-inline\">m_g</span>, which sets the weight, from the inertial mass <span class=\"fl-inline\">m_i</span>, which sets the resistance to acceleration. In a fixed field of strength <span class=\"fl-inline\">g</span> the acceleration is <span class=\"fl-inline\">a=(m_g/m_i)g</span>. Equal fall accelerations for different materials require the same ratio <span class=\"fl-inline\">m_g/m_i</span> for all of them.</p>"
   },
   {
    "body": "<p>A mechanism earns its place by doing more than restating the observation it was invented to explain. Suppose a model is adjusted to produce <i>F∝1/r<sup>2</sup></i>. We should immediately ask:</p><ul><li>Does it conserve energy and angular momentum in isolated systems?</li><li>Does it predict drag, heating, screening, or aberration?</li><li>Is the acceleration independent of composition?</li><li>How fast do changes propagate?</li><li>Does the theory reproduce light bending, clock shifts, and gravitational radiation?</li><li>Does it contain adjustable choices that can absorb any possible outcome?</li></ul><p>The particle-shadow model is pedagogically valuable because its failure is productive. It demonstrates that a plausible picture can reproduce one spatial pattern and still be ruled out by an unavoidable secondary prediction. The scientific standard is global coherence across phenomena.</p>",
    "heading": "How to test a proposed \"explanation\""
   },
   {
    "body": "<p>The electron comparison</p><span class=\"fl-display\">\\frac{F_e}{F_g}=\\frac{k_e e^2}{Gm_e^2}</span><p>is dimensionless and does not depend on human choices of meters, kilograms, or seconds. That is why its enormous size can be regarded as a fact about nature rather than an artifact like expressing a distance in millimeters. However, noticing that two large dimensionless numbers are numerically similar does not establish a causal relation. A proposed relation between gravity and cosmic age must predict a measurable time dependence and survive observations.</p><p>The lecture uses stellar and terrestrial consequences to illustrate this logic. Modern practice combines many probes, and each constrains a particular model. It is safest to say \"no variation was detected within this model and uncertainty\" rather than \"<i>G</i> has been proved constant for all time.\"</p>",
    "heading": "The large strength ratio is a dimensionless puzzle"
   },
   {
    "body": "<p>Imagine a sealed laboratory. In one case it rests on Earth and the floor pushes upward; in another it accelerates through gravity-free space. Over a sufficiently small region and short time, many mechanical experiments give the same outcome. Conversely, inside a freely falling laboratory, unsupported nearby objects appear nearly weightless.</p><p>The qualification \"sufficiently small\" matters. An extended freely falling laboratory can detect tidal differences: separated objects accelerate relative to one another. Einstein's equivalence idea removes a uniform gravitational field locally but not curvature across a region.</p><p>Experimental tests compare different compositions because new interactions might couple to proton number, neutron number, binding energy, or other internal properties rather than to total inertial mass in exactly the same way. The Eötvös parameter</p><span class=\"fl-display\">\\eta=2\\frac{a_A-a_B}{a_A+a_B}</span><p>normalizes a tiny differential acceleration by the common acceleration. If <i>η</i> is consistent with zero, the experiment places an upper bound; it never measures infinitely many zero digits.</p>",
    "heading": "Equivalence as an operational statement"
   },
   {
    "body": "<p>A bathroom scale measures the force with which it supports and accelerates you, not an abstract gravitational field directly. Standing on Earth, the floor prevents free fall and the scale reads a nonzero normal force. In an orbiting cabin, gravity accelerates cabin, scale, and person together, so the normal force can approach zero. During upward rocket thrust, a scale may read more than the local gravitational weight; during a downward accelerating elevator it reads less.</p><p>This operational definition resolves a common verbal conflict. Gravity can be strong while apparent weight is small. \"Weightless\" in orbit describes the support-force experience, not the disappearance of Earth's field.</p>",
    "heading": "Apparent weight is a contact-force reading"
   },
   {
    "heading": "Self-check · Change the particle mass",
    "kind": "check",
    "body": "<p>Replace each electron by a hypothetical particle with the same charge and ten times the mass. What happens to <span class=\"fl-inline\">F_e/F_g</span> at a fixed separation? Could you restore the old ratio by changing the separation?</p>",
    "answer": "<p>The electrostatic force stays fixed. The gravitational force contains both masses, so it grows by <span class=\"fl-inline\">10^2</span>. Dividing the two inverse-square laws gives</p><span class=\"fl-display\">\\frac{F_e'}{F_g'}=\\frac{k_e e^2}{G(10m_e)^2}=\\frac1{100}\\frac{F_e}{F_g}\\approx4.17\\times10^{40}.</span><p>The common <span class=\"fl-inline\">1/r^2</span> cancels. Changing the separation cannot restore the original ratio.</p>"
   }
  ]
 },
 {
  "id": "8",
  "title": "Gravity and relativity: Newton's limit inside a deeper theory",
  "page": 29,
  "groups": [
   {
    "body": "<p>An instantaneous action-at-a-distance law is incompatible with relativity's finite causal speed. General relativity describes gravity through spacetime geometry. Matter and other energy-momentum influence curvature; freely falling bodies and light follow the straightest available spacetime paths, called geodesics.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-07T-30-13.webp\" alt=\"Modern relativity describes freely falling paths through curved spacetime\"></button><figcaption>General relativity describes gravity as curved spacetime, with matter and light following geodesics.</figcaption></figure><p>The rubber-sheet picture can suggest deflected paths, but it has limits: it uses ordinary gravity to explain a depression, represents space rather than spacetime, and can imply a surrounding higher dimension that the theory does not require. The mathematical object is four-dimensional spacetime curvature.</p>",
    "heading": "Why Newton's law needed modification"
   },
   {
    "body": "<p>For weak fields and speeds much smaller than <i>c</i>, general relativity reduces closely to Newtonian gravity. Engineers routinely use Newtonian orbital mechanics with small corrections. Calling Newton's law \"wrong\" without stating the regime misses how physical theories relate: the older theory is a limiting approximation with a vast domain of accuracy.</p>",
    "heading": "Newtonian gravity remains an excellent approximation"
   },
   {
    "body": "<p>Light has no rest mass, but it carries energy and momentum and follows null geodesics in curved spacetime. For a light ray passing a spherical mass <i>M</i> with impact parameter <i>b</i>, the weak-field general-relativistic deflection is</p><span class=\"fl-display\">\\alpha\\approx\\frac{4GM}{bc^2}</span><p>For a ray grazing the Sun, this is about <i>1.75</i> arcseconds. The full general-relativistic result is twice the value obtained from a simple Newtonian corpuscle argument that accounts only for a time-curvature-like contribution and misses spatial curvature.</p>",
    "heading": "Light deflection"
   },
   {
    "body": "<p><b>Problem.</b> Estimate the deflection of a ray grazing the Sun. Use <span class=\"fl-inline\">GM_\\odot=1.3271\\times10^{20}\\,\\mathrm{m^3/s^2}</span>, solar radius <span class=\"fl-inline\">R_\\odot=6.957\\times10^8\\,\\mathrm m</span> and <span class=\"fl-inline\">c=2.9979\\times10^8\\,\\mathrm{m/s}</span>.</p><p><b>Solution.</b> For a distant source and observer, the leading weak-field result of general relativity is <span class=\"fl-inline\">4GM/(bc^2)</span>, where <span class=\"fl-inline\">b</span> is the impact parameter. For a grazing ray take <span class=\"fl-inline\">b\\approx R_\\odot</span>. The numerator and denominator both have units of cubic meters per second squared, giving an angle in radians.</p><span class=\"fl-display\">\\alpha=\\frac{4GM_\\odot}{R_\\odot c^2}\\approx8.49\\times10^{-6}\\ \\mathrm{rad}</span><p>Convert using <span class=\"fl-inline\">180\\times3600/\\pi\\approx206265</span> arcseconds per radian.</p><span class=\"fl-display\">\\alpha\\approx1.75\\ \\text{arcseconds}</span><p>The small angle is consistent with the weak-field approximation. A ray with twice the impact parameter would bend by about half as much.</p>",
    "heading": "Worked example 14 - Solar light bending",
    "kind": "example"
   },
   {
    "body": "<p>General relativity explains the anomalous part of Mercury's perihelion advance, approximately <i>43</i> arcseconds per century after major Newtonian perturbations are included. It also predicts gravitational time dilation: clocks deeper in a gravitational potential run more slowly relative to clocks higher up. Satellite navigation systems require both special- and general-relativistic timing corrections.</p><p>Changing mass distributions generate gravitational waves: propagating distortions of spacetime. The joint observation of gravitational waves from GW170817 and a gamma-ray burst about <i>1.7</i> seconds later, after travel over roughly <i>40</i> megaparsecs, constrained the fractional difference between the speed of gravity and light to a few parts in <i>10<sup>15</sup></i>, subject to uncertainty in the emission delay. This is a modern precision realization of the lecture's point that gravity cannot transmit controllable signals instantaneously.</p>",
    "heading": "Mercury, clocks, and gravitational waves"
   },
   {
    "body": "<p><b>Problem.</b> Two clocks are held at rest near Earth with the upper clock <span class=\"fl-inline\">1000\\,\\mathrm m</span> above the lower one. Which gains time, and by how much in a day? Ignore rotation and changes of <span class=\"fl-inline\">g</span> with height.</p><p><b>Solution.</b> The upper clock is at higher gravitational potential. Define the rate difference as upper minus lower. In a weak field the fractional increase is the potential increase divided by <span class=\"fl-inline\">c^2</span>. For nearly uniform <span class=\"fl-inline\">g</span> this gives</p><span class=\"fl-display\">\\frac{\\Delta f}f\\approx\\frac{gh}{c^2}</span><p>Insert <span class=\"fl-inline\">g=9.81\\,\\mathrm{m/s^2}</span> and the height difference.</p><span class=\"fl-display\">\\frac{\\Delta f}f\\approx\\frac{(9.81)(1000)}{(2.9979\\times10^8)^2}\\approx1.09\\times10^{-13}</span><p>A fractional rate is dimensionless. Multiply it by the elapsed time in seconds to find the accumulated lead.</p><span class=\"fl-display\">(86400\\ \\mathrm s)(1.09\\times10^{-13})\\approx9.4\\times10^{-9}\\ \\mathrm s</span><p>The upper clock gains about <span class=\"fl-inline\">9.4</span> nanoseconds each day under these assumptions.</p>",
    "heading": "Worked example 15 - Weak-field gravitational clock shift",
    "kind": "example"
   },
   {
    "body": "<p>Quantum field theory describes the nongravitational interactions with extraordinary success; general relativity describes gravity and spacetime on large scales. A complete experimentally established quantum theory of gravity is still unavailable. Candidate frameworks exist, but no one has yet achieved decisive empirical confirmation in the regime where quantum spacetime effects dominate.</p><p><b>Misconception - General relativity says gravity is delayed Newtonian force pointing to an old position.</b> Relativistic gravitational fields include velocity-dependent and radiative structure. Simply replacing instantaneous distance with a retarded position gives incorrect aberration and is not Einstein's theory.</p>",
    "heading": "Quantum gravity remains open"
   },
   {
    "body": "<p>Does light bend because photons have Newtonian rest mass?</p>",
    "heading": "Self-check 1",
    "kind": "check",
    "answer": "<p>No. In general relativity, light follows geodesics in curved spacetime and carries energy-momentum despite zero rest mass.</p><p>A freely falling observer measures light moving in a straight line locally at <span class=\"fl-inline\">c</span>. Comparing those local directions along an extended path requires the spacetime geometry. In a weak solar field the total bend varies as <span class=\"fl-inline\">1/b</span>, so doubling the closest approach <span class=\"fl-inline\">b</span> roughly halves the bend.</p>"
   },
   {
    "body": "<p>Is Newtonian gravity useless after Einstein?</p>",
    "heading": "Self-check 2",
    "kind": "check",
    "answer": "<p>Newtonian gravity gives the leading approximation in weak fields and at low speeds. For a circular orbit the Newtonian relation <span class=\"fl-inline\">v^2=GM/r</span> connects the two small parameters,</p><span class=\"fl-display\">\\frac{GM}{rc^2}=\\left(\\frac vc\\right)^2.</span><p>At <span class=\"fl-inline\">v=7.5\\,\\mathrm{km/s}</span> the speed ratio is about <span class=\"fl-inline\">2.5\\times10^{-5}</span>, giving a field parameter near <span class=\"fl-inline\">6.3\\times10^{-10}</span>. The approximation can be excellent for orbital motion while a precise clock comparison remains sensitive to small corrections.</p>"
   },
   {
    "body": "<p>Has quantum gravity been experimentally completed?</p>",
    "heading": "Self-check 3",
    "kind": "check",
    "answer": "<p>No.</p><p>A candidate theory must reproduce tested gravity at large scales and quantum predictions where those apply. Recovering both limits is an important check. Choosing among candidates would also require a measurement on which their predictions differ.</p>"
   },
   {
    "body": "<p>Far from a slowly moving, weakly gravitating source, spacetime differs only slightly from flat spacetime. One component of the metric can be written schematically in terms of the Newtonian potential:</p><span class=\"fl-display\">g_{00}\\approx-\\left(1+\\frac{2\\Phi}{c^2}\\right),\\quad\\left|\\frac\\Phi{c^2}\\right|\\ll1</span><p>In this limit, the geodesic equation for a slowly moving body reduces to</p><span class=\"fl-display\">\\mathbf a\\approx-\\nabla\\Phi</span><p>which is Newtonian gravitational acceleration. This is why Newton's theory succeeds so widely: it is not an unrelated guess but the leading approximation of the deeper relativistic description in the appropriate regime.</p><p>Two dimensionless quantities help decide whether corrections may matter:</p><span class=\"fl-display\">\\varepsilon_\\Phi=\\frac{GM}{rc^2},\\quad\\varepsilon_v=\\frac{v^2}{c^2}</span><p>If both are tiny and the required accuracy is modest, Newtonian mechanics is usually sufficient. Near a neutron star or black hole, for light propagation over precision baselines, or for nanosecond clocks, small corrections can become essential.</p><p>The Schwarzschild radius</p><span class=\"fl-display\">r_s=\\frac{2GM}{c^2}</span><p>is another strength scale. For the Sun, <i>r<sub>s</sub></i> is about <i>2.95 km</i>, while the solar radius is roughly <i>6.96×10<sup>5</sup> km</i>; the exterior solar field at the surface is weak in relativistic terms. Light-bending and Mercury effects are small but measurable because astronomy supplies long distances, repeated orbits, and precise angles.</p>",
    "heading": "How Newton's limit emerges"
   },
   {
    "body": "<p>One might try to repair instantaneous Newtonian gravity by directing the force toward where the source was one light-travel time ago. That prescription generally creates a large aberration: the force would not point in the direction needed for a stable orbit and would exert an unobserved torque. General relativity avoids this naive result through the full structure of the field equations, including velocity-dependent components and constraints. Static-looking attraction and radiative propagation are different aspects of one causal field, not a delayed copy of the inverse-square formula.</p><p>Gravitational waves carry changes in curvature away from accelerating, nonspherical mass distributions. Their detection does not mean ordinary planetary attraction consists of a stream of wave packets. A nearly stationary field and a propagating disturbance are analogous to, but not identical with, the static and radiative sectors of electromagnetism.</p>",
    "heading": "Why naive retardation is not enough"
   },
   {
    "body": "<p>No single observation carries the whole theory. Different tests probe different features:</p><div class=\"fl-table\" tabindex=\"0\"><table><tr><th scope=\"col\"><b>Observation</b></th><th scope=\"col\"><b>Main feature tested</b></th><th scope=\"col\"><b>Essential caution</b></th></tr><tr><th scope=\"row\">Mercury perihelion</th><td>Relativistic correction to bound-orbit dynamics</td><td>Subtract reference-frame and Newtonian planetary contributions</td></tr><tr><th scope=\"row\">Solar light deflection and lensing</th><td>Null geodesics and spacetime curvature</td><td>Plasma and mass modeling can affect particular measurements</td></tr><tr><th scope=\"row\">Gravitational redshift and precision clocks</th><td>Potential-dependent proper time</td><td>Motion also produces special-relativistic shifts</td></tr><tr><th scope=\"row\">MICROSCOPE free fall</th><td>Weak equivalence principle</td><td>A null result is a finite confidence bound</td></tr><tr><th scope=\"row\">Binary pulsars</th><td>Strong-field orbital decay and wave emission</td><td>Astrophysical and Galactic accelerations must be modeled</td></tr><tr><th scope=\"row\">GW170817 with gamma rays</th><td>Propagation speed and multimessenger consistency</td><td>The intrinsic emission delay is not known exactly</td></tr></table></div><p>Agreement across these different regimes is much harder for an alternative theory to imitate than agreement with one inverse-square curve.</p>",
    "heading": "A portfolio of relativistic tests"
   },
   {
    "body": "<p>The lecture correctly identifies finite causal propagation, light deflection, equivalence, and the unfinished relation between gravity and quantum physics as central issues. Modern evidence has changed the numerical scale and confidence:</p><ul><li>equivalence tests improved from roughly parts in <i>10<sup>9</sup></i> in the lecture's discussion to the <i>10<sup>−15</sup></i> scale in MICROSCOPE;</li><li>gravitational waves are directly detected and have propagation speed constrained near <i>c</i>;</li><li>clock comparisons measure gravitational time shifts with precision far beyond early astronomical tests;</li><li>quantum gravity remains open despite major theoretical development.</li></ul><p>Updating the experimental status preserves the lecture's reasoning while avoiding the implication that a 1963 precision statement is current.</p>",
    "heading": "Historical statement versus modern precision"
   },
   {
    "body": "<p>A successful quantum theory of gravity would need more than a mathematically interesting proposal. It should reproduce general relativity in macroscopic regimes, remain compatible with quantum principles, calculate well-defined observables, and yield distinctive tests. Because characteristic quantum-gravity scales are remote from ordinary laboratory energies, useful evidence might also come from cosmology, black holes, gravitational waves, or precision searches for small violations-but any claimed signal must be distinguishable from conventional astrophysics and instrument systematics.</p>",
    "heading": "What \"quantum gravity\" would have to accomplish"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 34,
  "groups": [
   {
    "heading": "A problem-solving framework",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Identify source masses, test bodies, separations measured center to center, and whether a two-body approximation is justified.</p>",
    "heading": "Define the system"
   },
   {
    "body": "<ul><li>Near a spherical body: <i>g=GM/r<sup>2</sup></i>.</li><li>Circular orbit: set <i>GMm/r<sup>2</sup>=mv<sup>2</sup>/r</i>.</li><li>Elliptical orbit: use <i>a</i>, <i>e</i>, angular momentum, and Kepler's third law.</li><li>Several bodies: add vector forces or accelerations.</li><li>Tides: compute differences in field, not merely the field.</li><li>Strong fields, high precision, light propagation, or relativistic clocks: assess general-relativistic corrections.</li></ul>",
    "heading": "Choose the model"
   },
   {
    "body": "<p>Useful checks include</p><span class=\"fl-display\">[G]=\\mathrm{m^3\\,kg^{-1}\\,s^{-2}},\\quad[GM]=\\mathrm{m^3\\,s^{-2}},\\quad[F]=\\mathrm{kg\\,m\\,s^{-2}}</span>",
    "heading": "Preserve dimensions"
   },
   {
    "body": "<p>Ratios often cancel constants:</p><span class=\"fl-display\">\\frac{g_2}{g_1}=\\left(\\frac{r_1}{r_2}\\right)^2,\\quad\\frac{T_2}{T_1}=\\left(\\frac{a_2}{a_1}\\right)^{3/2}</span>",
    "heading": "Use ratios when possible"
   },
   {
    "body": "<p>State direction, approximation, and physical meaning. A number without its assumptions is not a complete solution.</p>",
    "heading": "Interpret the answer"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 35,
  "groups": [
   {
    "body": "<ul><li>Tycho's precise observations enabled Kepler to discover three empirical orbital laws.</li><li>Kepler's first law specifies elliptical paths; the second is an area law; the third links <i>T<sup>2</sup></i> and <i>a<sup>3</sup></i>.</li><li>Inertia means a planet needs no forward push to continue moving. It needs inward acceleration to turn its velocity.</li><li>The area law signals a central force. Combining circular dynamics with the third law gives an inverse-square acceleration.</li><li>Newton generalized the interaction: every mass attracts every other mass, and forces superpose.</li><li>An orbiting body continuously falls away from its inertial tangent. Circular speed is <i>√(GM/r)</i>.</li><li>Tides result from gradients in gravity and ideally form two bulges. Earth and Moon orbit their barycenter.</li><li>Universal gravitation explains approximate roundness, orbital mass measurements, perturbations, binaries, and gravitational organization across large scales.</li><li>Cavendish's torsion balance detected attraction between laboratory masses and connected local gravity with Earth's mass and density. The modern recommended <i>G</i> is <i>6.67430(15)×10<sup>−11</sup> m<sup>3</sup> kg<sup>−1</sup> s<sup>−2</sup></i>.</li><li>A mathematical law need not provide an underlying mechanical story. Proposed mechanisms are judged by every consequence they predict.</li><li>Equality of inertial and gravitational response underlies universal free fall; modern satellite tests find no violation at about <i>10<sup>−15</sup></i>.</li><li>General relativity replaces instantaneous Newtonian action with curved spacetime and causal propagation. Newtonian gravity survives as its weak-field, slow-motion limit.</li><li>Light bending, Mercury's perihelion, clock shifts, and gravitational waves test relativity. A complete quantum theory of gravity remains open.</li></ul>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">b=a\\sqrt{1-e^2},\\quad r_{\\mathrm p}=a(1-e),\\quad r_{\\mathrm a}=a(1+e)</span><span class=\"fl-display\">\\frac{dA}{dt}=\\frac12rv_\\perp=\\frac L{2m}</span><span class=\"fl-display\">T^2=\\frac{4\\pi^2a^3}{G(M+m)}</span>",
    "heading": "Geometry and Kepler motion"
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf F_{\\mathrm{net}}=m\\mathbf a,\\quad a_c=\\frac{v^2}r=\\frac{4\\pi^2r}{T^2}</span><span class=\"fl-display\">F_g=G\\frac{m_1m_2}{r^2},\\quad \\mathbf g=-\\frac{GM}{r^2}\\hat{\\mathbf r}</span><span class=\"fl-display\">v_{\\mathrm{circ}}=\\sqrt{\\frac{GM}r},\\quad T_{\\mathrm{circ}}=2\\pi\\sqrt{\\frac{r^3}{GM}}</span><span class=\"fl-display\">M=\\frac{gR^2}G,\\quad\\Delta g_{\\mathrm{tide}}\\approx\\frac{2GMd}{R^3}</span><span class=\"fl-display\">r_1=d\\frac{m_2}{m_1+m_2},\\quad r_2=d\\frac{m_1}{m_1+m_2}</span>",
    "heading": "Dynamics and Newtonian gravity"
   },
   {
    "body": "<span class=\"fl-display\">\\tau=\\kappa\\theta,\\quad P=2\\pi\\sqrt{\\frac I\\kappa},\\quad\\kappa=\\frac{4\\pi^2I}{P^2}</span>",
    "heading": "Cavendish balance"
   },
   {
    "body": "<span class=\"fl-display\">\\alpha_{\\mathrm{light}}\\approx\\frac{4GM}{bc^2},\\quad\\frac{\\Delta f}f\\approx\\frac{\\Delta\\Phi}{c^2}\\approx\\frac{gh}{c^2}</span>",
    "heading": "Relativity in weak fields"
   },
   {
    "body": "<span class=\"fl-display\">G=6.67430(15)\\times10^{-11}\\ \\mathrm{m^3\\,kg^{-1}\\,s^{-2}}</span><span class=\"fl-display\">GM_\\oplus=3.9860\\times10^{14}\\ \\mathrm{m^3\\,s^{-2}},\\quad R_\\oplus\\approx6.371\\times10^6\\ \\mathrm m</span><span class=\"fl-display\">GM_\\odot=1.3271\\times10^{20}\\ \\mathrm{m^3\\,s^{-2}},\\quad 1\\ \\mathrm{AU}=1.495978707\\times10^{11}\\ \\mathrm m</span><span class=\"fl-display\">c=299\\,792\\,458\\ \\mathrm{m\\,s^{-1}}</span>",
    "heading": "Useful constants"
   },
   {
    "body": "<p><b>Angular momentum</b> - For a point mass, <b><i>L</i></b><i>=</i><b><i>r</i></b><i>× m</i><b><i>v</i></b>; conserved about a center when net torque about that center is zero.</p><p><b>Apoapsis</b> - Farthest orbital point from the attracting focus; \"aphelion\" for the Sun and \"apogee\" for Earth.</p><p><b>Areal velocity</b> - Area swept per unit time by the radius vector, <i>dA/dt</i>.</p><p><b>Barycenter</b> - Center of mass about which two or more bodies move.</p><p><b>Central force</b> - Force directed along the line from a fixed center to the object, with magnitude depending only on distance in the simplest case.</p><p><b>Eccentricity</b> - Dimensionless measure <i>e</i> of a conic's shape; <i>e=0</i> for a circle and <i>0&lt;e&lt;1</i> for an ellipse.</p><p><b>Equivalence principle</b> - Family of statements connecting gravity, free fall, and inertia; the weak form asserts universality of free fall for test bodies.</p><p><b>Focus</b> - One of two fixed points defining an ellipse; the attracting body lies at a focus in the Kepler approximation.</p><p><b>Free fall</b> - Motion controlled only by gravity, with nongravitational support, drag, and thrust neglected.</p><p><i>G</i> - Newtonian constant of gravitation, the universal coupling in the inverse-square law.</p><p><i>g</i> - Local gravitational acceleration or field strength; context-dependent.</p><p><b>Geodesic</b> - Straightest-possible spacetime path; freely falling test bodies and light follow appropriate geodesics in general relativity.</p><p><b>Gravitational parameter</b> - Product <i>GM</i>, often measured very precisely from orbital dynamics.</p><p><b>Inertial mass</b> - Measure of resistance to acceleration in <b><i>F</i></b><i>=m<sub>i</sub></i><b><i>a</i></b>.</p><p><b>Gravitational mass</b> - Quantity that determines gravitational coupling in the Newtonian description.</p><p><b>Inverse-square law</b> - Dependence proportional to <i>1/r<sup>2</sup></i>.</p><p><b>Microgravity</b> - Environment of very small apparent weight, usually caused by shared free fall; gravity itself may remain substantial.</p><p><b>Orbit</b> - Free-fall trajectory around or past a gravitating body or system.</p><p><b>Periapsis</b> - Nearest orbital point to the attracting focus; \"perihelion\" for the Sun and \"perigee\" for Earth.</p><p><b>Perturbation</b> - Small deviation from an idealized motion caused by additional influences.</p><p><b>Semimajor axis</b> - Half the longest diameter of an ellipse; the orbital size parameter in Kepler's third law.</p><p><b>Superposition</b> - Vector addition of gravitational contributions from different source masses in Newtonian theory.</p><p><b>Tidal field</b> - Spatial variation of gravitational acceleration, causing differential stretching and compression.</p><p><b>Torsion balance</b> - Instrument that measures tiny torque through the twist of a fiber.</p>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
