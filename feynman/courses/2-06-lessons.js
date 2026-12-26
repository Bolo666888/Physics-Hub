Feynman.add('2-06', 'lessons', [
 {
  "id": "1",
  "title": "Equations of the electrostatic potential",
  "page": 6,
  "groups": [
   {
    "body": "<p>Formulate electrostatics as Poisson or Laplace boundary-value problems and use uniqueness and extremum properties.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>A harmonic potential is constrained by its neighborhood and cannot possess a strict interior maximum or minimum. Charges and boundaries create the electrostatic structure; the source-free solution smoothly communicates their influence through the region.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"413\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii06-boundary.svg\" alt=\"Both one-dimensional potentials have the same endpoint values. Without volume charge the graph is a straight line. Positive uniform volume charge gives a concave-down parabola.\"></button><figcaption>The boundary values are fixed in both one-dimensional problems. A uniform positive volume charge bends the potential downward, while the source-free profile is linear.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>In electrostatics <span class=\"fl-inline\">\\mathbf E=-\\nabla\\phi</span>. Substitute into <span class=\"fl-inline\">\\nabla\\cdot\\mathbf E=\\rho/\\epsilon_0</span> to get Poisson’s equation.</p><span class=\"fl-display\">\\nabla ^2\\phi =-\\frac{\\rho }{\\epsilon_0 }</span><p>Fixed boundary potentials are Dirichlet data. For two solutions with the same sources and boundary values, their difference is harmonic with zero boundary values. On a bounded domain its maximum and minimum occur on the boundary, so the difference vanishes throughout.</p><p>Prescribing <span class=\"fl-inline\">\\partial_n\\phi</span> instead gives Neumann data. Integrating Poisson’s equation over the volume and applying the divergence theorem supplies a consistency condition.</p><span class=\"fl-display\">\\oint_{\\partial V}\\partial_n\\phi\\,dA=-\\frac{Q_{\\rm inside}}{\\epsilon_0}</span><p>For a connected region with compatible data, one additive constant remains free. A reference potential fixes that constant.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Boundary-value thinking unifies electrode design, shielding, capacitance, and image methods. A guessed potential satisfying the field equation, every boundary value, and the infinity condition is exact when uniqueness applies.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Checking only the differential equation while ignoring boundary values, or claiming a pure Neumann problem fixes the additive potential constant.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> Show that <i>φ(x,y)=V<sub>0</sub>xy/L<sup>2</sup></i> is harmonic, find its field, and explain why an added constant changes no Neumann data.</p><p><b>Solution.</b> Differentiate along <span class=\"fl-inline\">x</span> with <span class=\"fl-inline\">y</span> fixed, then along <span class=\"fl-inline\">y</span> with <span class=\"fl-inline\">x</span> fixed.</p><span class=\"fl-display\">\\partial_x\\phi=\\frac{V_0y}{L^2},\\qquad\\partial_y\\phi=\\frac{V_0x}{L^2}.</span><p>The first expression has no <span class=\"fl-inline\">x</span> left and the second has no <span class=\"fl-inline\">y</span> left. Both pure second derivatives vanish. There is no <span class=\"fl-inline\">z</span> dependence, so the Laplacian is zero. The electric field is</p><span class=\"fl-display\">\\mathbf E=-\\frac{V_0}{L^2}(y\\hat{\\mathbf x}+x\\hat{\\mathbf y}).</span><p>Adding a constant changes neither first derivative. The normal derivative is a projection of this same gradient onto the boundary normal, so every prescribed Neumann value is unchanged.</p>",
    "heading": "Worked Example 1 - Equations of the electrostatic potential",
    "kind": "example"
   },
   {
    "body": "<p>A solver returns two potentials that differ by 7 V everywhere. Can both satisfy the same boundary data if you prescribed the outward field at every point? What if you grounded one surface?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Adding 7 V leaves every derivative unchanged, so the two solutions give identical outward fields and can satisfy the same compatible Neumann data. Grounding fixes an actual potential value. At the grounded boundary the two answers would differ by 7 V, so at most one satisfies that condition.</p>"
   },
   {
    "heading": "Self-check · Can all six readings be correct?",
    "kind": "check",
    "body": "<p>A charge-free cube of side <span class=\"fl-inline\">L</span> has a uniform outward normal field <span class=\"fl-inline\">E_0&gt;0</span> on five faces. What must the <b>average</b> outward normal field on the sixth be? Could a different voltage zero make all six readings positive?</p>",
    "answer": "<p>The signed flux over the full boundary must vanish. Since all faces have the same area,</p><span class=\"fl-display\">5E_0L^2+\\overline{E}_{n,6}L^2=0</span><p>so the sixth face must average <span class=\"fl-inline\">-5E_0</span>. An offset in <span class=\"fl-inline\">\\phi</span> leaves each normal derivative unchanged. Positive readings on all six faces would imply positive enclosed charge or an error in the data.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The electric dipole",
  "page": 8,
  "groups": [
   {
    "body": "<p>Describe an electric dipole, derive its far potential and field, and interpret the angular dependence.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Dipole potential falls as <i>1/r<sup>2</sup></i> and its field as <i>1/r<sup>3</sup></i>, faster than a net-charge field. On the axis the field is <i>2p/(4πε<sub>0</sub>r<sup>3</sup>)</i> with <b><i>p</i></b>; on the equatorial plane it is <i>p/(4πε<sub>0</sub>r<sup>3</sup>)</i> opposite <b><i>p</i></b>.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"438\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii06-dipole.svg\" alt=\"The dipole moment points from negative to positive along the upward axis. The far field at the top is upward and twice the magnitude of the downward field at the equator.\"></button><figcaption>At the same large distance from a point dipole, the axial field is twice as strong as the equatorial field and points in the opposite direction.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>Place <span class=\"fl-inline\">+q</span> at <span class=\"fl-inline\">\\mathbf d/2</span> and <span class=\"fl-inline\">-q</span> at <span class=\"fl-inline\">-\\mathbf d/2</span>, so <span class=\"fl-inline\">\\mathbf p=q\\mathbf d</span> points from negative to positive. For <span class=\"fl-inline\">r\\gg|\\mathbf d|</span>, expand both inverse distances.</p><span class=\"fl-display\">\\frac{1}{|\\mathbf r\\mp\\mathbf d/2|}\\simeq\\frac1r\\pm\\frac{\\hat{\\mathbf r}\\cdot\\mathbf d}{2r^2}</span><p>Subtracting cancels the common <span class=\"fl-inline\">1/r</span> term and doubles the projection term. Keeping the leading dipole potential and taking its negative gradient gives</p><span class=\"fl-display\">\\phi =\\frac{\\mathbf p\\cdot \\hat{\\mathbf r}}{4\\pi\\epsilon_0r^2},\\quad \\mathbf E=\\frac{3(\\mathbf p\\cdot \\hat{\\mathbf r})\\hat{\\mathbf r}-\\mathbf p}{4\\pi\\epsilon_0r^3}</span><p>These expressions are exact for an ideal point dipole away from its location. For the centered pair the next potential term is cubic in the separation because even powers cancel in the subtraction.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Dipoles approximate polar molecules and separated charge clouds. In an external field, <i>U=-</i> <b><i>p</i></b> <i>·</i> <b><i>E</i></b> and <b><i>τ</i></b> <i>=</i> <b><i>p</i></b> <i>×</i> <b><i>E</i></b>. A nonuniform field can also exert a net force.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Defining <b><i>p</i></b> from positive to negative, or applying the far formula when <i>r</i> is comparable with <i>d</i>.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A point dipole <span class=\"fl-inline\">\\mathbf p=p\\hat{\\mathbf z}</span> is observed at the same distance <span class=\"fl-inline\">r</span> on its positive axis and on its equatorial plane. Compare the fields.</p><p><b>Solution.</b> On the positive axis <span class=\"fl-inline\">\\hat{\\mathbf r}=\\hat{\\mathbf z}</span>, so the dot product in the field law is <span class=\"fl-inline\">p</span>. The vector in the numerator becomes <span class=\"fl-inline\">(3p-p)\\hat{\\mathbf z}</span>. At the equator the dot product vanishes, leaving only <span class=\"fl-inline\">-\\mathbf p</span>.</p><span class=\"fl-display\">\\mathbf E_{\\rm axis}=\\frac{2\\mathbf p}{4\\pi\\epsilon_0 r^3},\\qquad \\mathbf E_{\\rm eq}=-\\frac{\\mathbf p}{4\\pi\\epsilon_0r^3}.</span><p>The axial field is twice as large and points the other way. An equatorial observer is the same distance from the two source charges. Their potentials cancel there while their field components parallel to the dipole add.</p>",
    "heading": "Worked Example 2 - The electric dipole",
    "kind": "example"
   },
   {
    "body": "<p>You double the distance from an ideal dipole along its positive axis. By what factors do the potential relative to infinity and the field magnitude change?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>With direction fixed, the angular factors are unchanged. The potential falls as <span class=\"fl-inline\">1/r^2</span> and becomes one quarter as large. The field is a spatial derivative and falls as <span class=\"fl-inline\">1/r^3</span>, becoming one eighth as large. For a physical pair of charges this scaling applies far from the pair compared with its separation.</p>"
   },
   {
    "heading": "Worked Example 2A · How far away is far enough?",
    "kind": "example",
    "body": "<p>Two charges <span class=\"fl-inline\">\\pm q</span> lie at <span class=\"fl-inline\">z=\\pm d/2</span>. At <span class=\"fl-inline\">z&gt;d/2</span>, how close is the dipole potential to the exact potential? Measure error as a fraction of the exact value.</p><p><b>Solution.</b> On the axis the distances are <span class=\"fl-inline\">z-d/2</span> and <span class=\"fl-inline\">z+d/2</span>. With <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span>, subtract the exact terms first.</p><span class=\"fl-display\">\\phi_{\\rm exact}=kq\\left(\\frac1{z-d/2}-\\frac1{z+d/2}\\right)</span><span class=\"fl-display\">=\\frac{kqd}{z^2-d^2/4}</span><p>The dipole expression <span class=\"fl-inline\">\\phi_{\\rm dip}=kqd/z^2</span> underestimates this value. The fractional shortfall is particularly simple.</p><span class=\"fl-display\">1-\\frac{\\phi_{\\rm dip}}{\\phi_{\\rm exact}}=\\frac{d^2}{4z^2}</span><p>At <span class=\"fl-inline\">z=5d</span> the error is exactly <span class=\"fl-inline\">1\\%</span>. To keep it strictly below <span class=\"fl-inline\">1\\%</span>, move farther than <span class=\"fl-inline\">5d</span> from the midpoint along this axis.</p>"
   },
   {
    "heading": "Self-check · Does the same tolerance hold for the field?",
    "kind": "check",
    "body": "<p>At <span class=\"fl-inline\">z=5d</span>, the axial potential of this pair is reproduced to <span class=\"fl-inline\">1\\%</span>. Is the axial field also accurate to <span class=\"fl-inline\">1\\%</span>?</p>",
    "answer": "<p>Differentiate the exact expression before comparing. For <span class=\"fl-inline\">z&gt;d/2</span>,</p><span class=\"fl-display\">E_{\\rm exact}=\\frac{2kqdz}{(z^2-d^2/4)^2},\\qquad E_{\\rm dip}=\\frac{2kqd}{z^3}.</span><p>Their ratio <span class=\"fl-inline\">E_{\\rm dip}/E_{\\rm exact}=(1-d^2/4z^2)^2</span> is <span class=\"fl-inline\">0.9801</span> at <span class=\"fl-inline\">5d</span>. The field falls short by <span class=\"fl-inline\">1.99\\%</span>. Taking the derivative changes the relative size of the correction.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Remarks on vector equations",
  "page": 11,
  "groups": [
   {
    "body": "<p>Read coordinate-free vector expressions geometrically and use symmetry before expanding components.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>A vector equation is not three unrelated scalar formulas. It preserves rotational meaning and keeps source orientation distinct from observation direction. Coordinates are introduced after axes have been chosen to fit the geometry.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>For a fixed dipole moment <span class=\"fl-inline\">\\mathbf p</span>, the dependence on the observation direction enters through the radial unit vector in</p><span class=\"fl-display\">\\mathbf E(\\mathbf r)=\\frac1{4\\pi\\epsilon_0r^3}[3(\\mathbf p\\cdot \\hat{\\mathbf r})\\hat{\\mathbf r}-\\mathbf p]</span><p>A simultaneous rotation of the source and observation point leaves their dot product unchanged and rotates the output field by the same amount. To separate the strength from the direction, set <span class=\"fl-inline\">p=|\\mathbf p|</span>, <span class=\"fl-inline\">\\mathbf p\\cdot\\hat{\\mathbf r}=p\\cos\\theta</span> and <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span>. Square the vector expression, including its cross term.</p><span class=\"fl-display\">\\frac{r^6 E^2}{k^2}=9p^2\\cos^2\\theta-6p^2\\cos^2\\theta+p^2</span><span class=\"fl-display\">E=\\frac{kp}{r^3}\\sqrt{1+3\\cos^2\\theta}</span><p>At fixed radius, the minimum is on the equator and the maximum lies on the axis. A single field component can vanish elsewhere without the magnitude vanishing.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Vector notation simplifies multipole fields, forces, torques, and gradients. It also exposes dimensions: the projection has dipole-moment units, while the inverse-cube factor supplies spatial scaling.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Treating a dot product as a vector, dropping unit vectors, or comparing two vector formulas only by magnitudes.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> Evaluate <span class=\"fl-inline\">3(\\mathbf p\\cdot\\hat{\\mathbf r})\\hat{\\mathbf r}-\\mathbf p</span> when the angle between <span class=\"fl-inline\">\\mathbf p</span> and <span class=\"fl-inline\">\\hat{\\mathbf r}</span> is <span class=\"fl-inline\">0^\\circ</span>, <span class=\"fl-inline\">90^\\circ</span> or <span class=\"fl-inline\">180^\\circ</span>.</p><p><b>Solution.</b> Split the moment into its projection <span class=\"fl-inline\">\\mathbf p_\\parallel=(\\mathbf p\\cdot\\hat{\\mathbf r})\\hat{\\mathbf r}</span> and the remainder <span class=\"fl-inline\">\\mathbf p_\\perp</span>. The expression becomes</p><span class=\"fl-display\">3\\mathbf p_\\parallel-\\mathbf p=2\\mathbf p_\\parallel-\\mathbf p_\\perp.</span><p>On either end of the axis the parallel projection equals the entire vector. Reversing the radial unit vector changes the sign twice in the projection. The result is <span class=\"fl-inline\">2\\mathbf p</span> for both <span class=\"fl-inline\">0^\\circ</span> and <span class=\"fl-inline\">180^\\circ</span>. At a right angle the parallel projection is zero, giving <span class=\"fl-inline\">-\\mathbf p</span>.</p>",
    "heading": "Worked Example 3 - Remarks on vector equations",
    "kind": "example"
   },
   {
    "body": "<p>The radial direction at a point is <span class=\"fl-inline\">\\hat{\\mathbf x}</span> and <span class=\"fl-inline\">\\mathbf p=p_0(\\hat{\\mathbf x}+2\\hat{\\mathbf y})</span>. What direction does the dipole field have there?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The radial projection is <span class=\"fl-inline\">p_0\\hat{\\mathbf x}</span> and the perpendicular part is <span class=\"fl-inline\">2p_0\\hat{\\mathbf y}</span>. Double the radial part and reverse the perpendicular part. For <span class=\"fl-inline\">p_0&gt;0</span> the result is along <span class=\"fl-inline\">(\\hat{\\mathbf x}-\\hat{\\mathbf y})/\\sqrt2</span>, at <span class=\"fl-inline\">45^\\circ</span> below the positive <span class=\"fl-inline\">x</span> axis. A dot product alone would have lost the transverse part.</p>"
   },
   {
    "heading": "Self-check · Where is the field perpendicular to the moment?",
    "kind": "check",
    "body": "<p>A point dipole has <span class=\"fl-inline\">\\mathbf p=p\\hat{\\mathbf z}</span>, with <span class=\"fl-inline\">p&gt;0</span>. At what polar angles does <span class=\"fl-inline\">E_z</span> vanish? What is the field magnitude there?</p>",
    "answer": "<p>Project the full vector onto <span class=\"fl-inline\">\\hat{\\mathbf z}</span>. The first term contains two factors of <span class=\"fl-inline\">\\cos\\theta</span>.</p><span class=\"fl-display\">E_z=\\frac{kp}{r^3}(3\\cos^2\\theta-1)</span><p>Thus <span class=\"fl-inline\">\\cos\\theta=\\pm1/\\sqrt3</span>, or <span class=\"fl-inline\">\\theta\\approx54.74^\\circ</span> and <span class=\"fl-inline\">125.26^\\circ</span>. The magnitude formula gives <span class=\"fl-inline\">\\sqrt2\\,kp/r^3</span>. The field lies entirely transverse to the dipole at those angles.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "The dipole potential as a gradient",
  "page": 14,
  "groups": [
   {
    "body": "<p>Express a point-dipole potential as a directional derivative of the monopole Green function.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>A dipole is the first spatial derivative of a monopole pattern. This anticipates the multipole hierarchy: quadrupoles involve second derivatives, and each additional derivative brings faster radial decay and finer angular structure.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>Write <span class=\"fl-inline\">G(\\mathbf r)=1/(4\\pi\\epsilon_0r)</span>. At a fixed observation point, displacing a source by <span class=\"fl-inline\">\\mathbf a</span> replaces <span class=\"fl-inline\">G(\\mathbf r)</span> by <span class=\"fl-inline\">G(\\mathbf r-\\mathbf a)</span>. For a pair of charges with separation vector <span class=\"fl-inline\">\\mathbf d</span>, the first-order difference is</p><span class=\"fl-display\">q[G(\\mathbf r-\\mathbf d/2)-G(\\mathbf r+\\mathbf d/2)]\\simeq-q\\mathbf d\\cdot\\nabla G.</span><p>The minus sign comes from differentiating with respect to observation coordinates. Using <span class=\"fl-inline\">\\nabla(1/r)=-\\mathbf r/r^3</span> gives the ideal dipole potential</p><span class=\"fl-display\">\\phi _{\\mathrm{dip}}=-\\mathbf p\\cdot \\nabla \\left(\\frac1{4\\pi\\epsilon_0r}\\right)=\\frac{\\mathbf p\\cdot \\mathbf r}{4\\pi\\epsilon_0r^3}</span><p>To recover the field, differentiate both factors in <span class=\"fl-inline\">(\\mathbf p\\cdot\\mathbf r)r^{-3}</span>, keeping <span class=\"fl-inline\">\\mathbf p</span> fixed.</p><span class=\"fl-display\">\\nabla\\phi_{\\rm dip}=\\frac{1}{4\\pi\\epsilon_0}\\left[\\frac{\\mathbf p}{r^3}-\\frac{3(\\mathbf p\\cdot\\mathbf r)\\mathbf r}{r^5}\\right]</span><p>Its negative is the dipole field. Omitting the first term would predict zero field everywhere in the equatorial plane.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Gradient representations reuse known Green functions and boundary solutions. Differentiating a point-source image solution with respect to source position can construct an appropriately oriented dipole solution.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Losing the sign between source and observation derivatives, or differentiating <i>1/r</i> as if <i>r</i> were a single Cartesian coordinate.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> Starting with <span class=\"fl-inline\">G=1/(4\\pi\\epsilon_0r)</span>, calculate <span class=\"fl-inline\">-p\\,\\partial G/\\partial z</span> and identify the angular dependence.</p><p><b>Solution.</b> Keep <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">y</span> fixed as <span class=\"fl-inline\">z</span> changes. The distance satisfies <span class=\"fl-inline\">r^2=x^2+y^2+z^2</span>, so <span class=\"fl-inline\">\\partial r/\\partial z=z/r</span>. Use the chain rule twice.</p><span class=\"fl-display\">\\partial_z(1/r)=-\\frac{1}{r^2}\\frac{z}{r}=-\\frac{z}{r^3}.</span><span class=\"fl-display\">-p\\,\\partial_z G=\\frac{pz}{4\\pi\\epsilon_0 r^3}=\\frac{p\\cos\\theta}{4\\pi\\epsilon_0 r^2}.</span><p>The sign changes across the equatorial plane. This is precisely the far potential of a dipole directed along positive <span class=\"fl-inline\">z</span>.</p>",
    "heading": "Worked Example 4 - The dipole potential as a gradient",
    "kind": "example"
   },
   {
    "body": "<p>For a dipole along <span class=\"fl-inline\">z</span>, the potential vanishes everywhere on <span class=\"fl-inline\">z=0</span>. Which components of the gradient must vanish there, and which component can remain? Exclude the origin.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Moving within the plane leaves the potential zero, so both tangential derivatives vanish. Moving in <span class=\"fl-inline\">z</span> changes the numerator of <span class=\"fl-inline\">pz/(4\\pi\\epsilon_0r^3)</span> to first order. At <span class=\"fl-inline\">z=0</span> this leaves <span class=\"fl-inline\">\\partial_z\\phi=p/(4\\pi\\epsilon_0r^3)</span>. The electric field is normal to the plane and directed opposite to the dipole moment.</p>"
   },
   {
    "heading": "Self-check · Differentiate a displaced source",
    "kind": "check",
    "body": "<p>A source coordinate is <span class=\"fl-inline\">z_s</span> and a probe lies at fixed <span class=\"fl-inline\">z&gt;z_s</span> on the same axis. For <span class=\"fl-inline\">G=k/(z-z_s)</span>, compare <span class=\"fl-inline\">\\partial_{z_s}G</span> and <span class=\"fl-inline\">\\partial_zG</span>. Which derivative, multiplied by <span class=\"fl-inline\">p&gt;0</span>, gives the potential of a dipole pointing toward the probe?</p>",
    "answer": "<p>Increasing <span class=\"fl-inline\">z_s</span> shortens the separation, while increasing <span class=\"fl-inline\">z</span> lengthens it. Consequently</p><span class=\"fl-display\">\\partial_{z_s}G=\\frac{k}{(z-z_s)^2}=-\\partial_zG.</span><p>The desired potential is <span class=\"fl-inline\">p\\,\\partial_{z_s}G=-p\\,\\partial_zG&gt;0</span>. The closer end of the dipole is positive, which checks the sign.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The dipole approximation for an arbitrary distribution",
  "page": 16,
  "groups": [
   {
    "body": "<p>Develop a localized source's far-field expansion and identify its leading nonzero moment.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>At large distance the observer loses detailed source information. Net charge dominates when nonzero; otherwise a nonzero dipole dominates. If symmetry cancels both, a quadrupole or higher moment becomes the leading signature.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"431\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii06-multipoles.svg\" alt=\"At twice the original radius and a fixed direction the separate monopole, dipole and quadrupole potential terms have fallen to one half, one quarter and one eighth of their starting magnitudes.\"></button><figcaption>Hold the observation direction fixed and double the distance. The colored portions show how much of each nonzero potential term remains.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>For source size small compared with <i>r</i>,</p><span class=\"fl-display\">\\phi (\\mathbf r)=\\frac1{4\\pi\\epsilon_0}\\left[\\frac Qr+\\frac{\\mathbf p\\cdot \\hat{\\mathbf r}}{r^2}+O(r^{-3})\\right],\\quad  Q=\\int\\rho \\,d^3r',\\quad \\mathbf p=\\int\\mathbf r'\\rho \\,d^3r'</span><p>Expand <i>1/|</i> <b><i>r</i></b> <i>-</i> <b><i>r</i></b> <i>'|</i> in powers of <i>r'/r</i>. The zeroth term integrates to total charge and the first to dipole moment. Shifting the origin by <b><i>a</i></b> changes the dipole by <i>-Q</i> <b><i>a</i></b>, so a neutral distribution's dipole is origin independent.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Multipole reasoning explains why neutral molecules still interact and why distant measurements recover only a few source moments. Approximation error is organized by the small ratio of source size to observation distance.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Calling the dipole contribution leading when total charge is nonzero, or ignoring origin dependence for a charged distribution.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A compact distribution has <i>Q=0</i> but <b><i>p</i></b> <i>≠0</i>. Show why an origin shift leaves its leading far term unchanged.</p><p><b>Solution.</b> Move the coordinate origin by <span class=\"fl-inline\">\\mathbf a</span>, keeping the charges fixed. The position of each charge in the new coordinates is <span class=\"fl-inline\">\\mathbf r_i-\\mathbf a</span>. Its contribution to the moment changes by <span class=\"fl-inline\">-q_i\\mathbf a</span>.</p><span class=\"fl-display\">\\mathbf p'=\\sum_i q_i(\\mathbf r_i-\\mathbf a)=\\mathbf p-Q\\mathbf a.</span><p>For a neutral distribution this gives <span class=\"fl-inline\">\\mathbf p'=\\mathbf p</span>. At a distant physical point the shift of the radial coordinates affects terms of higher order in <span class=\"fl-inline\">1/r</span>. The nonzero dipole still gives the leading potential, proportional to <span class=\"fl-inline\">1/r^2</span>, and field, proportional to <span class=\"fl-inline\">1/r^3</span>.</p>",
    "heading": "Worked Example 5 - The dipole approximation for an arbitrary distribution",
    "kind": "example"
   },
   {
    "body": "<p>Place <span class=\"fl-inline\">+q</span> at <span class=\"fl-inline\">x=\\pm a</span> and <span class=\"fl-inline\">-2q</span> at the origin. Which of the monopole and dipole terms survive? Does their absence imply zero potential everywhere?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The total charge is <span class=\"fl-inline\">q+q-2q=0</span> and the moments <span class=\"fl-inline\">qa</span> and <span class=\"fl-inline\">-qa</span> cancel. Both terms vanish. A probe close to either positive charge still sees a large positive contribution, so the field cannot vanish everywhere. The quadrupole term generally leads at long range, with potential of order <span class=\"fl-inline\">1/r^3</span>.</p>"
   },
   {
    "heading": "Worked Example 5A · Resolve the next term after a cancellation",
    "kind": "example",
    "body": "<p>The charges <span class=\"fl-inline\">+q,+q,-2q</span> sit at <span class=\"fl-inline\">x=a,-a,0</span> respectively. Both <span class=\"fl-inline\">Q</span> and <span class=\"fl-inline\">\\mathbf p</span> vanish. Compare the potential at <span class=\"fl-inline\">x=r&gt;a</span> with the potential at <span class=\"fl-inline\">y=r</span> on the perpendicular axis, taking zero at infinity.</p><p><b>Solution.</b> On the <span class=\"fl-inline\">x</span> axis the two positive charges lie at distances <span class=\"fl-inline\">r-a</span> and <span class=\"fl-inline\">r+a</span>. Adding their terms and subtracting the central contribution gives</p><span class=\"fl-display\">\\phi_x=kq\\left(\\frac1{r-a}+\\frac1{r+a}-\\frac2r\\right)</span><span class=\"fl-display\">=\\frac{2kqa^2}{r(r^2-a^2)}\\simeq\\frac{2kqa^2}{r^3}.</span><p>On the <span class=\"fl-inline\">y</span> axis both positive charges are farther from the probe than the negative charge. Use <span class=\"fl-inline\">(1+u)^{-1/2}\\simeq1-u/2</span> for <span class=\"fl-inline\">u=a^2/r^2\\ll1</span>.</p><span class=\"fl-display\">\\phi_y=2kq\\left(\\frac1{\\sqrt{r^2+a^2}}-\\frac1r\\right)\\simeq-\\frac{kqa^2}{r^3}</span><p>The same inverse-cube dependence has different signs in the two directions. The ratio <span class=\"fl-inline\">\\phi_x/\\phi_y</span> tends to <span class=\"fl-inline\">-2</span>.</p>"
   },
   {
    "heading": "Self-check · A small monopole leak",
    "kind": "check",
    "body": "<p>Suppose the center charge in this example changes to <span class=\"fl-inline\">-1.99q</span>. At about what distance on the positive <span class=\"fl-inline\">x</span> axis does the new monopole contribution match the leading quadrupole contribution?</p>",
    "answer": "<p>This change adds <span class=\"fl-inline\">0.01q</span> at the origin. It contributes <span class=\"fl-inline\">0.01kq/r</span> without changing the dipole moment. Equate it to the leading axial term.</p><span class=\"fl-display\">\\frac{0.01}{r}=\\frac{2a^2}{r^3}\\quad\\Rightarrow\\quad r=\\sqrt{200}\\,a\\approx14.1a</span><p>Using the exact axial expression gives <span class=\"fl-inline\">r=\\sqrt{201}\\,a</span>. Farther away, even this small residual charge dominates the potential.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "The fields of charged conductors",
  "page": 19,
  "groups": [
   {
    "body": "<p>Pose conductor problems using equipotential boundaries, normal derivatives, surface charge, and uniqueness.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Constant conductor potential does not imply uniform surface charge. Charge redistributes to enforce the boundary value, with large normal gradients and charge concentrations often appearing at tightly curved regions.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>On a conductor surface <i>S</i>,</p><span class=\"fl-display\">\\phi |_S=V_0,\\quad \\mathbf E_\\parallel=0,\\quad \\sigma =\\epsilon_0 E_{\\perp,\\mathrm{out}}=-\\epsilon_0 \\left.\\frac{\\partial \\phi }{\\partial  n}\\right|_{\\mathrm{out}}</span><p>In adjacent charge-free space, ∇ <i><sup>2</sup>φ=0</i>.</p><p>Solve Laplace's equation with each connected conductor at its prescribed constant potential and with the correct infinity condition. Then take the outward normal derivative to recover <i>σ</i>. If total conductor charges are specified, unknown potentials follow through capacitance coefficients.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>The framework underlies capacitance matrices, electrostatic sensors, shielding, and boundary-element computation. A numerical solution should be checked for boundary residual, charge conservation, and mesh convergence.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Assuming surface charge is uniform simply because a conductor is one equipotential.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A numerical solution gives <i>φ</i> outside a smooth conductor. Explain how to obtain <i>σ</i> and audit its sign.</p><p><b>Solution.</b> Let <span class=\"fl-inline\">\\hat{\\mathbf n}</span> point from the conductor into the vacuum. Read the surface potential <span class=\"fl-inline\">V_s</span> and the potential a short distance <span class=\"fl-inline\">h</span> outward. A one-sided estimate is</p><span class=\"fl-display\">\\sigma\\simeq-\\epsilon_0\\frac{\\phi(\\mathbf r+h\\hat{\\mathbf n})-V_s}{h}.</span><p>If the potential falls outward, the field points out and the density is positive. Reversing the normal would reverse that inference. Halve <span class=\"fl-inline\">h</span> and refine the mesh to see whether the result settles. As a separate check, integrating the inferred density over the whole surface should recover its total charge.</p>",
    "heading": "Worked Example 6 - The fields of charged conductors",
    "kind": "example"
   },
   {
    "body": "<p>A conductor has potential 10.0 V. A point just outside is at 10.2 V, a distance 1.0 mm along the outward normal. Estimate the surface charge density assuming the slope is nearly constant across that step.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The outward potential slope is <span class=\"fl-inline\">+200\\,\\mathrm{V/m}</span>. The normal field is therefore <span class=\"fl-inline\">-200\\,\\mathrm{V/m}</span> and points toward the metal. In vacuum,</p><span class=\"fl-display\">\\sigma\\simeq\\epsilon_0 E_n=-1.77\\times10^{-9}\\,\\mathrm{C/m^2}.</span><p>A positive potential relative to the chosen reference does not fix the sign of the local charge density.</p>"
   },
   {
    "heading": "Self-check · Detect a bias in the surface slope",
    "kind": "check",
    "body": "<p>An isolated sphere of radius <span class=\"fl-inline\">R</span> is held at <span class=\"fl-inline\">V_s&gt;0</span> relative to infinity. The potential outside is <span class=\"fl-inline\">\\phi(r)=V_sR/r</span>. If you estimate the surface field from the voltage difference over one radial step <span class=\"fl-inline\">h=0.10R</span>, is the result high or low? Does halving <span class=\"fl-inline\">h</span> halve the error exactly?</p>",
    "answer": "<p>Insert the two voltages into the one-sided difference.</p><span class=\"fl-display\">E_h=\\frac{V_s-\\phi(R+h)}h=\\frac{V_s}{R+h}</span><p>The exact field at the surface is <span class=\"fl-inline\">V_s/R</span>. The average slope over the step gives a smaller field because the field strength decreases with radius. Its fractional shortfall is <span class=\"fl-inline\">h/(R+h)</span>, about <span class=\"fl-inline\">9.09\\%</span> for <span class=\"fl-inline\">0.10R</span> and <span class=\"fl-inline\">4.76\\%</span> for <span class=\"fl-inline\">0.05R</span>. The error becomes proportional to <span class=\"fl-inline\">h</span> in the small-step limit.</p>"
   }
  ]
 },
 {
  "id": "7",
  "title": "The method of images",
  "page": 21,
  "groups": [
   {
    "body": "<p>Use fictitious charges outside a physical region to satisfy conductor boundary values, then justify the construction by uniqueness.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>An image is not a hidden charge in a conductor. It is a compact representation of the induced surface charge's field in a selected region. The mathematical field inside the excluded conductor is not part of the physical claim.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>An image candidate has the form</p><span class=\"fl-display\">\\phi (\\mathbf r)=\\frac1{4\\pi\\epsilon_0}\\Bigg(\\sum_{\\mathrm{real}}\\frac{q_i}{|\\mathbf r-\\mathbf r_i|}+\\sum_{\\mathrm{image}}\\frac{q'_j}{|\\mathbf r-\\mathbf r'_j|}\\Bigg)</span><p>with every image singularity outside the region in which the answer is claimed.</p><p>Choose images so the candidate has the correct real-source singularities, satisfies the potential equation in the physical region, matches every conductor boundary value, and has correct behavior at infinity. Uniqueness then makes the candidate equal to the physical solution there.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Images solve certain plane, sphere, and intersecting-boundary geometries and yield forces or induced density. Energy requires care because the induced charge pattern changes as the real charge is assembled or moved.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Treating image charges as physical sources, or using the candidate potential in a region containing an image singularity.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> List the source, equation, boundary, and infinity checks needed to accept an image construction.</p><p><b>Solution.</b> Take the region above a grounded plane. For a real charge at height <span class=\"fl-inline\">a</span> choose an opposite image at depth <span class=\"fl-inline\">a</span> below the plane. In the physical half-space only the real charge is singular, and the potential obeys Laplace’s equation everywhere else.</p><p>At a boundary point a transverse distance <span class=\"fl-inline\">\\rho</span> from the axis, both distances are <span class=\"fl-inline\">s=\\sqrt{\\rho^2+a^2}</span>. Thus</p><span class=\"fl-display\">\\phi(\\rho,0)=\\frac{1}{4\\pi\\epsilon_0}\\left(\\frac{q}{s}-\\frac{q}{s}\\right)=0.</span><p>The potential also tends to zero at infinity. A second solution with the same sources and boundary data would differ by a harmonic function with zero boundary values and zero limit at infinity. Uniqueness makes that difference zero. The continuation below the plane is only a calculational device.</p>",
    "heading": "Worked Example 7 - The method of images",
    "kind": "example"
   },
   {
    "body": "<p>An image construction gets the potential exactly right on the grounded boundary and at infinity, but places an extra image inside the region where the field is required. Why can uniqueness fail to justify it?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The image inserts a new singularity in the solution region. A small Gaussian surface around it encloses fictitious charge and has a nonzero flux absent from the actual problem. The two solutions now obey different source equations. Boundary agreement alone is insufficient for the uniqueness argument.</p>"
   },
   {
    "heading": "Worked Example 7A · A charge in a grounded corner",
    "kind": "example",
    "body": "<p>Two infinite grounded planes meet at right angles along the <span class=\"fl-inline\">z</span> axis. A charge <span class=\"fl-inline\">q</span> is at <span class=\"fl-inline\">(a,b,0)</span> in the region <span class=\"fl-inline\">x&gt;0</span>, <span class=\"fl-inline\">y&gt;0</span>. Construct the potential and explain the sign of every image.</p><p><b>Solution.</b> Reflect once across each plane, placing <span class=\"fl-inline\">-q</span> at <span class=\"fl-inline\">(-a,b,0)</span> and <span class=\"fl-inline\">(a,-b,0)</span>. The second reflection spoils the cancellation on the first plane. Reflect either image across the other plane to get the same fourth source, <span class=\"fl-inline\">+q</span> at <span class=\"fl-inline\">(-a,-b,0)</span>. Define</p><span class=\"fl-display\">s_{uv}=\\sqrt{(x-ua)^2+(y-vb)^2+z^2}</span><p>for <span class=\"fl-inline\">u,v=\\pm1</span>. The candidate potential in the physical quadrant is</p><span class=\"fl-display\">\\phi=kq\\left(\\frac1{s_{++}}-\\frac1{s_{-+}}-\\frac1{s_{+-}}+\\frac1{s_{--}}\\right).</span><p>At <span class=\"fl-inline\">x=0</span> the distances are independent of <span class=\"fl-inline\">u</span>, and at <span class=\"fl-inline\">y=0</span> they are independent of <span class=\"fl-inline\">v</span>. The terms cancel in pairs on both planes. Only the intended charge is singular in the quadrant, and the potential tends to zero at infinity. Uniqueness completes the construction.</p>"
   },
   {
    "heading": "Self-check · Force along the corner bisector",
    "kind": "check",
    "body": "<p>In the grounded corner take <span class=\"fl-inline\">a=b</span>. Each negative image draws the real charge toward one plane. Does the positive image at <span class=\"fl-inline\">(-a,-a,0)</span> cancel the attraction? Find <span class=\"fl-inline\">F_x</span> and <span class=\"fl-inline\">F_y</span>.</p>",
    "answer": "<p>The image at <span class=\"fl-inline\">(-a,a,0)</span> gives <span class=\"fl-inline\">F_x=-kq^2/(4a^2)</span>. The diagonal image is <span class=\"fl-inline\">2\\sqrt2\\,a</span> away, so its repulsive force has magnitude <span class=\"fl-inline\">kq^2/(8a^2)</span>. Project this onto <span class=\"fl-inline\">x</span> and use symmetry for <span class=\"fl-inline\">y</span>.</p><span class=\"fl-display\">F_x=F_y=-\\frac{kq^2}{4a^2}\\left(1-\\frac1{2\\sqrt2}\\right)</span><p>The net force points toward the corner. Using only the two negative images would overestimate it.</p>"
   }
  ]
 },
 {
  "id": "8",
  "title": "A point charge near a conducting plane",
  "page": 24,
  "groups": [
   {
    "body": "<p>Solve a grounded-plane problem with one opposite image and derive force, induced density, and assembly energy correctly.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>For a positive real charge, negative induced charge is densest directly below it and spreads laterally. A grounded reservoir can supply the net induced charge. The image force on the real particle is exact despite the image being fictional.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"454\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii06-plane.svg\" alt=\"A point charge q at height a above a grounded plane has a mathematical image of charge minus q a distance a below. The two potentials cancel at every point of the plane.\"></button><figcaption>The mirror charge is a calculation device. At every point P on the grounded plane, the two equal-distance contributions cancel.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>A charge <span class=\"fl-inline\">q</span> at height <span class=\"fl-inline\">a</span> above an infinite grounded conducting plane has the same potential in the upper half-space as the pair consisting of <span class=\"fl-inline\">q</span> and a mirror charge <span class=\"fl-inline\">-q</span> at <span class=\"fl-inline\">z=-a</span>. Here <span class=\"fl-inline\">\\rho</span> measures distance from the axis through the charge.</p><span class=\"fl-display\">\\phi (\\rho ,z)=\\frac q{4\\pi\\epsilon_0}\\Bigg[\\frac1{\\sqrt{\\rho ^2+(z-a)^2}}-\\frac1{\\sqrt{\\rho ^2+(z+a)^2}}\\Bigg],\\quad  z&gt;0</span><p>At <span class=\"fl-inline\">z=0</span> the two potentials cancel. Their normal derivatives add because both the charge sign and the vertical displacement reverse. Taking the limit on the vacuum side gives</p><span class=\"fl-display\">\\sigma(\\rho)=-\\epsilon_0\\left.\\frac{\\partial\\phi}{\\partial z}\\right|_{0^+}=-\\frac{qa}{2\\pi(\\rho^2+a^2)^{3/2}}.</span><p>The real charge experiences the image field at separation <span class=\"fl-inline\">2a</span>. That separation varies when the real charge moves, because the induced distribution rearranges to keep the plane grounded.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>The construction models charges near large electrodes and surface probes. Physical electrostatic energy equals one-half the naive real-image pair interaction because induced charge is built progressively as the source is brought in.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Using separation <i>a</i> instead of <i>2a</i> in the force, or assigning the full real-image interaction energy to the physical assembly.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A positive charge <i>q</i> is held at height <i>a</i>. Find its force and the plane's total induced charge.</p><p><b>Solution.</b> The force on the real charge comes from the image field, evaluated at the position of the real charge. The separation is <span class=\"fl-inline\">2a</span> and the signs are opposite, giving</p><span class=\"fl-display\">\\mathbf F=-\\frac{q^2}{16\\pi\\epsilon_0 a^2}\\hat{\\mathbf z}.</span><p>For the total induced charge, differentiate the potential on the vacuum side of the plane. Both terms contribute equally there.</p><span class=\"fl-display\">\\sigma(\\rho)=-\\frac{qa}{2\\pi(\\rho^2+a^2)^{3/2}}.</span><p>Integrate over concentric rings using <span class=\"fl-inline\">dA=2\\pi\\rho\\,d\\rho</span>. A ring farther out has more area but a smaller density.</p><span class=\"fl-display\">Q_{\\rm ind}=-qa\\int_0^\\infty\\frac{\\rho\\,d\\rho}{(\\rho^2+a^2)^{3/2}}.</span><p>The antiderivative of the integrand is <span class=\"fl-inline\">-1/\\sqrt{\\rho^2+a^2}</span>. The integral is <span class=\"fl-inline\">1/a</span>, leaving <span class=\"fl-inline\">Q_{\\rm ind}=-q</span> at every height.</p>",
    "heading": "Worked Example 8 - A point charge near a conducting plane",
    "kind": "example"
   },
   {
    "body": "<p>How large a disk centered directly below a charge at height <span class=\"fl-inline\">a</span> contains half the induced charge on a grounded plane? A useful first step is to integrate the ring density out to a finite radius <span class=\"fl-inline\">R</span>.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Stopping the integral at <span class=\"fl-inline\">R</span> gives</p><span class=\"fl-display\">Q(R)=-q\\left(1-\\frac{a}{\\sqrt{R^2+a^2}}\\right).</span><p>Set the factor in parentheses to <span class=\"fl-inline\">1/2</span>. The square root must equal <span class=\"fl-inline\">2a</span>, so <span class=\"fl-inline\">R=\\sqrt3\\,a</span>. Bringing the charge closer concentrates the induced charge near the foot of the perpendicular while leaving its total unchanged.</p>"
   },
   {
    "heading": "Self-check · Why is the image energy off by a factor of two?",
    "kind": "check",
    "body": "<p>Using the interaction energy of two independent charges would give <span class=\"fl-inline\">-kq^2/(2a)</span> for this pair. Bring the real charge slowly from infinity to height <span class=\"fl-inline\">a</span> over the grounded plane. What work does the external agent do?</p>",
    "answer": "<p>At height <span class=\"fl-inline\">z</span>, the required external force points up and has magnitude <span class=\"fl-inline\">kq^2/(4z^2)</span>. The displacement is downward.</p><span class=\"fl-display\">W_{\\rm ext}=\\int_\\infty^a\\frac{kq^2}{4z^2}\\,dz=-\\frac{kq^2}{4a}</span><p>Only one real charge is being lowered. The moving mirror position tracks the response of the conductor. Counting work on two independently moving charges would double the energy change. Differentiating this result gives <span class=\"fl-inline\">-dW_{\\rm ext}/da=-kq^2/(4a^2)</span>, the correct force on the real charge.</p>"
   }
  ]
 },
 {
  "id": "9",
  "title": "A point charge near a conducting sphere",
  "page": 26,
  "groups": [
   {
    "body": "<p>Construct the grounded-sphere image and distinguish grounded from isolated-neutral sphere constraints.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Grounding fixes the potential and permits net induced charge. An isolated neutral sphere instead constrains net charge to zero; an additional central image cancels the inversion image's total charge while shifting the sphere to another constant potential.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"481\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii06-image.svg\" alt=\"The external charge q is at a distance two radii from the center O. Its image minus q over two lies halfway between the center and the surface, on the same radial line.\"></button><figcaption>With the external charge two radii from the center, the mathematical image has half its magnitude, opposite sign and half a radius of displacement from O.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>For grounded sphere radius <i>R</i> and external charge <i>q</i> at center distance <i>a&gt;R</i>,</p><span class=\"fl-display\">q'=-q\\frac Ra,\\quad  b=\\frac{R^2}a</span><p>with the image placed inside on the center-to-charge line at radius <i>b</i>.</p><p>For points on the sphere, the ratio of distances to the real and inversion-point image is constant. The chosen charge ratio cancels potential everywhere on the spherical boundary. Correct exterior singularities and infinity behavior then allow uniqueness to prove the solution.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>The result describes attraction to spherical electrodes and approaches the plane behavior when source-surface separation is much smaller than the sphere radius. Curvature matters when that scale separation fails.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Using the grounded image system for a neutral isolated sphere without adding the charge required by neutrality.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> Verify that <i>b</i> lies inside and determine the large-<i>a</i> behavior of <i>q'</i> and <i>b</i>.</p><p><b>Solution.</b> The charge lies at <span class=\"fl-inline\">a&gt;R</span>, so <span class=\"fl-inline\">b=R^2/a&lt;R</span>. To verify the image, pick an arbitrary point on the sphere at polar angle <span class=\"fl-inline\">\\theta</span>. Write <span class=\"fl-inline\">s</span> for its distance to the real charge and <span class=\"fl-inline\">s'</span> for its distance to the image. The cosine rule gives</p><span class=\"fl-display\">s^2=R^2+a^2-2Ra\\cos\\theta,</span><span class=\"fl-display\">{s'}^2=R^2+b^2-2Rb\\cos\\theta=\\frac{R^2}{a^2}s^2.</span><p>Thus <span class=\"fl-inline\">s'/s=R/a</span> at every surface point. The choice <span class=\"fl-inline\">q'=-qR/a</span> makes <span class=\"fl-inline\">q/s+q'/s'=0</span> on the whole conductor. As <span class=\"fl-inline\">a</span> increases, both the image magnitude and its distance from the center shrink in proportion to <span class=\"fl-inline\">1/a</span>.</p>",
    "heading": "Worked Example 9 - A point charge near a conducting sphere",
    "kind": "example"
   },
   {
    "body": "<p>How can the grounded-sphere image construction be modified for an isolated sphere that must remain electrically neutral?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Keep the inversion image <span class=\"fl-inline\">q'=-qR/a</span>. Add a second image of charge <span class=\"fl-inline\">-q'</span> at the center. It adds the same potential at every surface point, preserving the equipotential condition while allowing the surface voltage to float. The two images have zero net charge, so a surface just outside the sphere measures zero enclosed charge.</p>"
   },
   {
    "heading": "Worked Example 9A · Attraction to an uncharged sphere",
    "kind": "example",
    "body": "<p>An isolated, neutral conducting sphere of radius <span class=\"fl-inline\">R</span> has a point charge <span class=\"fl-inline\">q</span> at distance <span class=\"fl-inline\">a&gt;R</span> from its center. Find the radial force on the charge, taking outward as positive. How fast does it decrease for large <span class=\"fl-inline\">a</span>?</p><p><b>Solution.</b> The inversion image <span class=\"fl-inline\">-qR/a</span> at distance <span class=\"fl-inline\">b=R^2/a</span> cancels the boundary potential of the external charge. To preserve neutrality add <span class=\"fl-inline\">+qR/a</span> at the center. This shifts the sphere to a uniform potential <span class=\"fl-inline\">kq/a</span>, with <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span>. The two image forces have opposite signs but unequal distances.</p><span class=\"fl-display\">F_r=\\frac{kq^2R}{a}\\left[\\frac1{a^2}-\\frac1{(a-R^2/a)^2}\\right]</span><span class=\"fl-display\">=\\frac{kq^2R}{a^3}\\left[1-\\left(1-\\frac{R^2}{a^2}\\right)^{-2}\\right]</span><p>The nearer, opposite charge always wins. For <span class=\"fl-inline\">a\\gg R</span> expand <span class=\"fl-inline\">(1-u)^{-2}=1+2u+\\cdots</span> to obtain <span class=\"fl-inline\">F_r\\simeq-2kq^2R^3/a^5</span>. Neutrality removes the leading attraction that the grounded sphere would exert.</p>"
   },
   {
    "heading": "Self-check · Switch to ground",
    "kind": "check",
    "body": "<p>With the real charge at <span class=\"fl-inline\">a=2R</span>, what fraction of the grounded sphere’s attraction remains if the sphere is instead isolated and neutral?</p>",
    "answer": "<p>The inversion image lies at <span class=\"fl-inline\">R/2</span>, so its distance from the probe is <span class=\"fl-inline\">3R/2</span>. The neutral sphere also needs the repulsive central image at distance <span class=\"fl-inline\">2R</span>. Its charge has the same magnitude.</p><span class=\"fl-display\">\\frac{|F_{\\rm neutral}|}{|F_{\\rm grounded}|}=1-\\left(\\frac{3R/2}{2R}\\right)^2=\\frac7{16}</span><p>The grounded sphere can take on net charge. Isolation cancels some of the attraction while keeping the surface equipotential.</p>"
   }
  ]
 },
 {
  "id": "10",
  "title": "Condensers; parallel plates",
  "page": 29,
  "groups": [
   {
    "body": "<p>Define capacitance, derive the parallel-plate approximation, and connect charge, voltage, field, energy, and mechanical constraints.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Capacitance is a geometry-and-medium proportionality, not an amount of charge. Increasing area raises capacitance, while increasing separation lowers it. The response to motion differs according to whether charge or voltage is controlled.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"454\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii06-plates.svg\" alt=\"Two oppositely charged plate pairs are held at the same voltage. Doubling the separation halves the surface charge density and field strength. The number of field lines per width indicates relative field strength.\"></button><figcaption>The source holds the voltage fixed as the gap doubles. The line density indicates field strength. The charge on each plate and the field magnitude both halve.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>Consider two conductors bearing opposite charges of magnitude <span class=\"fl-inline\">Q</span>. Write <span class=\"fl-inline\">\\Delta V</span> for the positive potential difference. In a linear medium each additional increment of charge raises the voltage in proportion to that increment. For parallel plates in vacuum with negligible fringing, the fields of the two sheets add in the gap.</p><span class=\"fl-display\">E=\\frac{Q}{\\epsilon_0 A},\\qquad \\Delta V\\simeq Ed</span><p>Integrating the voltage <span class=\"fl-inline\">q/C</span> from zero to the final charge <span class=\"fl-inline\">Q</span> gives the stored energy <span class=\"fl-inline\">U</span>. In particular,</p><span class=\"fl-display\">C=\\frac Q{\\Delta V},\\quad  C_{\\mathrm{pp}}\\approx \\frac{\\epsilon_0 A}d,\\quad  U=\\frac{Q^2}{2C}=\\frac12 C(\\Delta V)^2=\\frac12 Q\\Delta V</span><p>The factor of one-half reflects the average voltage during charging. Connecting or disconnecting a source before changing the gap determines whether <span class=\"fl-inline\">\\Delta V</span> or <span class=\"fl-inline\">Q</span> remains fixed.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Capacitors store field energy, shape signals, and exert useful forces. Fringing makes the simple formula approximate when plate dimensions are not much larger than separation; exact capacitance is still defined by <i>Q/Δ V</i>.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Using <i>U=QΔ V</i> without the assembly factor one-half, or forgetting the voltage source in a fixed-voltage mechanical energy ledger.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A parallel-plate capacitor remains connected to a fixed-voltage source while its separation increases. Predict changes in capacitance, charge, and capacitor field energy.</p><p><b>Solution.</b> Suppose the separation doubles while still small compared with the plate dimensions. The source fixes <span class=\"fl-inline\">V</span>, so <span class=\"fl-inline\">E\\simeq V/d</span> halves. From the plate formula,</p><span class=\"fl-display\">C'=\\frac{C}{2},\\qquad Q'=C'V=\\frac{Q}{2},</span><span class=\"fl-display\">U'=\\tfrac12 C'V^2=\\frac{U}{2}.</span><p>The source receives charge <span class=\"fl-inline\">Q/2</span>, gaining energy <span class=\"fl-inline\">VQ/2=U</span>. Half comes from the loss of stored field energy and half from the external work needed to pull the attracting plates apart. This is why the field energy can decrease even though an external agent is doing positive work.</p>",
    "heading": "Worked Example 10 - Condensers; parallel plates",
    "kind": "example"
   },
   {
    "body": "<p>This time the source is disconnected before you double the plate separation. With negligible leakage and fringing, what happens to the field, voltage and energy?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The charge is fixed and the plate area stays the same, so <span class=\"fl-inline\">E=Q/(\\epsilon_0A)</span> remains constant. Doubling the gap doubles <span class=\"fl-inline\">V=Ed</span>. Since <span class=\"fl-inline\">U=QV/2</span>, the energy also doubles. The extra energy is exactly the mechanical work done against attraction when no electrical energy crosses to a source.</p>"
   },
   {
    "heading": "Self-check · Insert a floating metal slab",
    "kind": "check",
    "body": "<p>Place an uncharged conducting slab of thickness <span class=\"fl-inline\">d/3</span> parallel to the plates of a vacuum capacitor of gap <span class=\"fl-inline\">d</span>, leaving a gap on both sides. With fixed plate charge and negligible fringing, how does <span class=\"fl-inline\">C</span> change? Must the slab be centered?</p>",
    "answer": "<p>Equal and opposite induced charges on the slab keep the field inside the metal zero. Both remaining gaps have the same field magnitude <span class=\"fl-inline\">Q/(\\epsilon_0A)</span> and their widths sum to <span class=\"fl-inline\">2d/3</span>. Thus</p><span class=\"fl-display\">\\Delta V'=\\frac{2Qd}{3\\epsilon_0 A},\\qquad C'=\\frac{3\\epsilon_0 A}{2d}=\\tfrac32 C.</span><p>The position of the slab determines how the voltage divides between the gaps. The total voltage is independent of that division as long as both gaps remain open.</p>"
   }
  ]
 },
 {
  "id": "11",
  "title": "High-voltage breakdown",
  "page": 32,
  "groups": [
   {
    "body": "<p>Explain how strong local fields make an insulating medium conductive and why geometry and environment determine thresholds.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Breakdown is a change in the material-plus-field response, not a failure of electrostatics. The ideal insulating solution often predicts where its own assumptions first become inconsistent as the local maximum field rises.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>A carrier of charge magnitude <span class=\"fl-inline\">e</span> gains energy from the potential drop along its path. If the field is nearly uniform over a typical flight and the displacement along the force is of order <span class=\"fl-inline\">\\ell</span>, the gain scales as</p><span class=\"fl-display\">\\Delta K\\sim eE\\ell</span><p>Here <span class=\"fl-inline\">\\ell</span> is a mean free path. If a collision ionizes a molecule, more carriers can accelerate and multiply. Increasing <span class=\"fl-inline\">\\ell</span> raises the estimated gain per flight at fixed <span class=\"fl-inline\">E</span>, while decreasing the number of encounters in a given gap. Both effects matter for a sustained avalanche.</p><p>The field varies strongly near a sharp electrode. A local increase in <span class=\"fl-inline\">E</span> can initiate ionization even when <span class=\"fl-inline\">V/d</span> is small. In a vacuum the gas collision picture no longer applies. A high surface field can instead narrow the barrier for electron emission.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Practical insulation uses rounded electrodes, clean surfaces, suitable pressure, adequate spacing, and chosen dielectrics. Corona, sparks, arcs, and lightning share ionization ingredients but differ in geometry and time development.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Quoting one breakdown field for every pressure, waveform, gap, and surface, or continuing to apply an insulating solution after a conducting channel forms.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> Two equal gaps have the same voltage, but one electrode has a sharp tip. Which device is likely to show local discharge first? Why is the average field insufficient to predict full breakdown?</p><p><b>Solution.</b> Follow a straight line of length <span class=\"fl-inline\">d</span> from high to low potential. The voltage fixes the average of the field component along that line,</p><span class=\"fl-display\">\\frac1d\\int_0^d E_\\parallel(s)\\,ds=\\frac Vd.</span><p>A larger field in part of the gap is compatible with the same integral. At a conducting surface in a gas with permittivity close to <span class=\"fl-inline\">\\epsilon_0</span>, the normal field has magnitude <span class=\"fl-inline\">|\\sigma|/\\epsilon_0</span>. The concentration of charge near a sharp tip can increase the peak substantially.</p><p>Write <span class=\"fl-inline\">E_{\\rm peak}=\\beta V/d</span>. With the same gas and a common local ionization criterion <span class=\"fl-inline\">E_*</span>, the model gives</p><span class=\"fl-display\">V_{\\rm onset}\\simeq\\frac{E_* d}{\\beta}.</span><p>Doubling the enhancement factor halves this estimated onset voltage. The sharper electrode is likely to show local ionization first. A discharge confined to the tip need not bridge the full gap, so the same comparison alone cannot establish the order of complete breakdown.</p>",
    "heading": "Worked Example 11 - High-voltage breakdown",
    "kind": "example"
   },
   {
    "body": "<p>Two idealized gas regions have the same field strength. In region B a carrier typically travels twice as far between collisions as in region A. How does the estimated energy gain per flight change? Does that alone determine the breakdown voltage?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The estimate <span class=\"fl-inline\">eE\\ell</span> doubles with the flight length. Breakdown also requires enough ionizing collisions and carrier production to sustain multiplication over the available gap. A longer free path gives more energy per flight but fewer encounters per unit distance. The single-flight energy estimate cannot settle the full threshold.</p>"
   },
   {
    "heading": "Self-check · Compare local and average fields",
    "kind": "check",
    "body": "<p>In a one-dimensional model the field in the first <span class=\"fl-inline\">5\\%</span> of a gap is <span class=\"fl-inline\">6E_{\\rm avg}</span>, where <span class=\"fl-inline\">E_{\\rm avg}=V/d</span>. It is uniform in the rest of the gap and points the same way throughout. How much of the voltage falls in that first region? What is the field in the remainder?</p>",
    "answer": "<p>Integrate across the first region. The drop is <span class=\"fl-inline\">6E_{\\rm avg}(0.05d)=0.30V</span>. The rest must account for the remaining <span class=\"fl-inline\">0.70V</span>.</p><span class=\"fl-display\">E_{\\rm rest}=\\frac{0.70V}{0.95d}=\\frac{14}{19}E_{\\rm avg}</span><p>A carrier that crosses the entire gap without collisions gains the same energy <span class=\"fl-inline\">eV</span> along the force as in a uniform field. A short flight confined to the first region can gain six times the uniform-field estimate for that distance.</p>"
   }
  ]
 },
 {
  "id": "12",
  "title": "The field-emission microscope",
  "page": 34,
  "groups": [
   {
    "body": "<p>Connect sharp-tip electrostatics and quantum field emission to a magnified projection of surface structure.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Brightness is not a direct photograph of surface height. It depends on local work function, adsorbates, field, trajectory mapping, and detector response. The electrostatic field is classical, while emission through the barrier is quantum mechanical.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>For a conducting tip at potential difference of magnitude <span class=\"fl-inline\">V</span>, let <span class=\"fl-inline\">R</span> be the apex radius. A useful estimate of the field magnitude is</p><span class=\"fl-display\">E_{\\mathrm{tip}}\\sim\\beta \\frac VR</span><p>Here <span class=\"fl-inline\">\\beta</span> is a dimensionless factor for the electrode geometry. Its value depends on the length chosen in the denominator. A factor defined using <span class=\"fl-inline\">V/R</span> differs from a field enhancement quoted relative to the gap average <span class=\"fl-inline\">V/d</span>.</p><p>An intense surface field narrows the barrier through which electrons can tunnel. Trajectories from neighboring sites near a curved tip diverge. In a radial model an apex arc of length <span class=\"fl-inline\">s</span> subtends an angle <span class=\"fl-inline\">s/R</span>, so a screen at distance <span class=\"fl-inline\">D</span> from the center of curvature shows a separation of order <span class=\"fl-inline\">Ds/R</span>. The field controls emission and the trajectories set the magnification.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>The instrument displays atomic-scale surface changes and shows how boundary-value electrostatics designs a measurement. Calibration must separate geometric magnification from changes in emission probability.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Explaining tunneling as ordinary classical over-the-barrier motion, or interpreting every bright region as a taller surface atom.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A tip radius decreases at roughly fixed voltage and surrounding geometry. Predict the apex field, emission sensitivity, and projection magnification.</p><p><b>Solution.</b> Compare two tips with similar shape factor <span class=\"fl-inline\">\\beta</span> and the same voltage magnitude <span class=\"fl-inline\">V</span>. The local field scale is <span class=\"fl-inline\">E_{\\rm tip}\\sim\\beta V/R</span>. For a radius change from <span class=\"fl-inline\">R</span> to <span class=\"fl-inline\">R/2</span>,</p><span class=\"fl-display\">\\frac{E_{\\rm tip}(R/2)}{E_{\\rm tip}(R)}\\simeq\\frac{\\beta V/(R/2)}{\\beta V/R}=2.</span><p>The stronger field narrows the barrier through which surface electrons tunnel. The emission can change much more sharply than the field, so a factor of two in field does not specify a factor of two in brightness.</p><p><b>Projection.</b> In a radial model two points separated by a small arc <span class=\"fl-inline\">s</span> near the apex launch electrons along directions separated by <span class=\"fl-inline\">\\Delta\\theta\\simeq s/R</span>. The projected spacing on a distant screen is then <span class=\"fl-inline\">D\\Delta\\theta</span>.</p><span class=\"fl-display\">M\\simeq\\frac{D\\Delta\\theta}{s}\\simeq\\frac{D}{R}.</span><p>The magnification also doubles if <span class=\"fl-inline\">D</span> stays fixed. The full electrode geometry affects real trajectories, and the surface material affects brightness.</p>",
    "heading": "Worked Example 12 - The field-emission microscope",
    "kind": "example"
   },
   {
    "body": "<p>Two tips have the same shape factor and screen distance. Both the voltage and the tip radius of the second are half those of the first. Compare the estimated apex fields and geometric magnifications.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The ratio <span class=\"fl-inline\">V/R</span> is unchanged, so the estimated apex fields agree. At fixed screen distance <span class=\"fl-inline\">D</span>, the ratio <span class=\"fl-inline\">D/R</span> doubles. Similar local fields can therefore accompany different projected image sizes. This estimate assumes similar trajectories and gives no guarantee that the two surfaces emit equally.</p>"
   },
   {
    "heading": "Worked Example 12A · Calibrate a radial projection",
    "kind": "example",
    "body": "<p>An ideal spherical tip of radius <span class=\"fl-inline\">80\\,\\mathrm{nm}</span> sends electrons along radial paths to a flat screen normal to the axis, <span class=\"fl-inline\">0.12\\,\\mathrm m</span> from the center of curvature. An emission site appears <span class=\"fl-inline\">3.0\\,\\mathrm{mm}</span> from the axis on the screen. Estimate its surface distance from the apex.</p><p><b>Solution.</b> The screen offset <span class=\"fl-inline\">x</span> is the opposite side of a right triangle with axial length <span class=\"fl-inline\">D</span>. Solve for the angle before converting to an arc.</p><span class=\"fl-display\">\\theta=\\arctan(x/D)=\\arctan(0.025)\\approx0.024995\\,\\mathrm{rad}</span><span class=\"fl-display\">s=R\\theta\\approx(80\\,\\mathrm{nm})(0.024995)\\approx2.00\\,\\mathrm{nm}</span><p>Near the axis the estimated magnification <span class=\"fl-inline\">D/R=1.50\\times10^6</span> maps <span class=\"fl-inline\">2.00\\,\\mathrm{nm}</span> back to <span class=\"fl-inline\">3.00\\,\\mathrm{mm}</span>. A real instrument needs a calibrated relation between launch position and trajectory.</p>"
   },
   {
    "heading": "Self-check · Is the magnification constant?",
    "kind": "check",
    "body": "<p>In the same flat-screen model, two sites near <span class=\"fl-inline\">\\theta=30^\\circ</span> are separated by a small meridional arc <span class=\"fl-inline\">ds</span>. What is the ratio of their local magnification to that near the axis?</p>",
    "answer": "<p>Use <span class=\"fl-inline\">x=D\\tan\\theta</span> and <span class=\"fl-inline\">s=R\\theta</span>. Differentiate along the meridian.</p><span class=\"fl-display\">\\frac{dx}{ds}=\\frac DR\\sec^2\\theta</span><p>At <span class=\"fl-inline\">30^\\circ</span> the ratio to <span class=\"fl-inline\">D/R</span> is <span class=\"fl-inline\">1/\\cos^2(30^\\circ)=4/3</span>. Even perfectly radial trajectories produce a larger local scale away from the center of a flat screen.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 37,
  "groups": [
   {
    "body": "<p>The chapter's official sequence is: Equations of the electrostatic potential; The electric dipole; Remarks on vector equations; The dipole potential as a gradient; The dipole approximation for an arbitrary distribution; The fields of charged conductors; The method of images; A point charge near a conducting plane; A point charge near a conducting sphere; Condensers; parallel plates; High-voltage breakdown; The field-emission microscope. Together these sections connect sources, fields, potentials, integral laws, local equations, and boundary behavior. The most reliable problem-solving hierarchy is: identify the electrostatic region; exploit symmetry; choose field, potential, flux, or energy as the representation; impose all source and boundary data; then check dimensions, direction, continuity, and limiting behavior.</p>",
    "heading": "Chapter summary"
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf E(\\mathbf r)=\\frac1{4\\pi\\epsilon_0}\\int\\rho (\\mathbf r')\\frac{\\mathbf r-\\mathbf r'}{|\\mathbf r-\\mathbf r'|^3}\\,d^3r',\\quad \\phi (\\mathbf r)=\\frac1{4\\pi\\epsilon_0}\\int\\frac{\\rho (\\mathbf r')}{|\\mathbf r-\\mathbf r'|}\\,d^3r'</span><span class=\"fl-display\">\\mathbf E=-\\nabla \\phi ,\\quad \\nabla \\cdot \\mathbf E=\\frac{\\rho }{\\epsilon_0 },\\quad \\nabla \\times\\mathbf E=\\mathbf 0,\\quad \\oint\\mathbf E\\cdot  d\\mathbf a=\\frac{Q_{\\mathrm{enc}}}{\\epsilon_0 }</span><p>Use only the formulas whose assumptions match the problem. A formula sheet is a retrieval aid, not a substitute for a model.</p>",
    "heading": "Formula sheet",
    "major": true
   },
   {
    "body": "<p><b>Boundary condition:</b> information prescribed on the edge of a solution region. <b>Electric field:</b> force per unit positive test charge. <b>Electric flux:</b> oriented surface integral of the normal field. <b>Electrostatics:</b> the regime of time-independent charge and field configurations. <b>Equipotential:</b> a surface on which potential is constant. <b>Gaussian surface:</b> an imaginary closed surface used with Gauss' law. <b>Potential:</b> electrostatic potential energy per unit charge. <b>Source point:</b> a location at which charge density is integrated. <b>Superposition:</b> linear addition of fields or potentials from separate sources. <b>Uniqueness:</b> the property that suitable field equations plus boundary data allow at most one solution.</p>",
    "heading": "Glossary",
    "major": true
   },
   {
    "body": "<ul><li>Zero potential does not imply zero field; only zero spatial gradient does.</li><li>Zero net flux does not imply zero field at every point of a surface.</li><li>Gauss' law is always true, but it is algebraically useful only when symmetry controls the integral.</li><li>Field lines are visualization tools, not material threads or particle trajectories.</li><li>A conductor in electrostatic equilibrium can carry surface charge even though its interior field is zero.</li><li>An image charge is a mathematical construction outside the physical solution region, not a hidden real charge.</li></ul>",
    "heading": "Misconceptions to retire",
    "major": true
   }
  ]
 }
]);
