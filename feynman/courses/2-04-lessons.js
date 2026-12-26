Feynman.add('2-04', 'lessons', [
 {
  "id": "1",
  "title": "Statics",
  "page": 5,
  "groups": [
   {
    "body": "<p>Recognize the electrostatic limit and the restrictions that time independence places on electric fields.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Static does not mean that every charge must be isolated from non-electrical forces. It means the macroscopic source and field pattern does not vary with time. A charge can remain at rest because constraints, material stresses, gravity, or other forces balance the electric force.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>Two statements enter the electrostatic approximation. The source charge density is stationary, and the magnetic flux through each fixed loop is time independent. Faraday's law connects the second statement to the electric field.</p><span class=\"fl-display\">\\nabla\\times\\mathbf E=-\\partial_t\\mathbf B,\\qquad \\oint_C\\mathbf E\\cdot d\\boldsymbol\\ell=-\\frac{d\\Phi_B}{dt}</span><p>For electrostatics this gives</p><span class=\"fl-display\">\\frac{\\partial \\rho }{\\partial  t}=0,\\quad \\nabla \\times\\mathbf E=\\mathbf 0,\\quad \\oint_C\\mathbf E\\cdot  d\\boldsymbol\\ell=0</span><p>A smooth curl-free field in a simply connected domain has zero circulation by Stokes' theorem. More generally one must check loops around any excluded regions as well. A time-independent charge density alone cannot rule out a changing flux in such a region.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Electrostatic modeling is appropriate for a charged capacitor after transients die away, for slowly read potential maps when induction is negligible, and for many molecular force estimates. It is not exact during rapid switching, radiation, or changing magnetic flux.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Equating 'time independent' with 'field-free,' or using a potential around a loop threaded by changing magnetic flux.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A voltmeter compares two points in a region whose sources have settled. Explain why two different paths between the probes give the same reading and identify the Maxwell equation that guarantees it.</p><p><b>Solution.</b> Trace path 1 from A to B, then return along path 2. The return integral is the negative of the forward integral on path 2. Faraday’s law gives</p><span class=\"fl-display\">\\int_1\\mathbf E\\cdot d\\boldsymbol\\ell-\\int_2\\mathbf E\\cdot d\\boldsymbol\\ell=-\\frac{d\\Phi_B}{dt}=0.</span><p>The two forward integrals agree. Negating either gives the same voltage <span class=\"fl-inline\">\\phi(B)-\\phi(A)</span>. The magnetic flux through the loop can be large. Only its time derivative enters this comparison.</p>",
    "heading": "Worked Example 1 - Statics",
    "kind": "example"
   },
   {
    "body": "<p>A stationary wire loop encloses a region in which magnetic flux increases steadily. A voltmeter’s leads can run along either side of that region. Must both routes give the same reading even if the charge density on the apparatus is steady?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The routes can disagree. Assign each path a reading <span class=\"fl-inline\">V_i=-\\int_{A\\to B,i}\\mathbf E\\cdot d\\boldsymbol\\ell</span>. Orient the comparison loop along path 1 and back along path 2. Its positive normal is set by the right-hand rule. Faraday's law gives</p><span class=\"fl-display\">V_1-V_2=-\\oint_C\\mathbf E\\cdot d\\boldsymbol\\ell=\\frac{d\\Phi_B}{dt}.</span><p>A flux growing by <span class=\"fl-inline\">2.0\\,\\mathrm{mWb}</span> in <span class=\"fl-inline\">4.0\\,\\mathrm{ms}</span> at a constant rate produces <span class=\"fl-inline\">V_1-V_2=+0.50\\,\\mathrm V</span> with that orientation. Reversing the comparison reverses the sign. A steady charge distribution does not remove induction.</p>"
   },
   {
    "heading": "Self-check · Can a steady field circulate?",
    "kind": "check",
    "body": "<p>A long ideal solenoid has changing flux <span class=\"fl-inline\">\\Phi_B(t)=\\Phi_0+bt</span> during an interval. Outside it, the magnetic field is negligible. At fixed radius <span class=\"fl-inline\">r</span> outside, what is the average tangential electric field around a circle linking the solenoid? Could a single-valued scalar potential describe this electric field all the way around the circle?</p>",
    "answer": "<p>Choose a positive traversal consistent with the signed flux. Divide Faraday's law by the circumference.</p><span class=\"fl-display\">2\\pi r\\,\\overline E_\\phi=-b,\\qquad \\overline E_\\phi=-\\frac{b}{2\\pi r}</span><p>For constant <span class=\"fl-inline\">b</span> this mean field is steady. For <span class=\"fl-inline\">b\\ne0</span> its circulation prevents a single-valued scalar potential around the entire loop. A small loop that does not link the changing flux can still have zero circulation.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Coulomb's law; superposition",
  "page": 7,
  "groups": [
   {
    "body": "<p>Construct the field of discrete or continuous charges from Coulomb's inverse-square law and linear superposition.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>The inverse-square decrease is geometrically matched to the increasing area of spheres. Superposition means each source contribution is evaluated as if the others did not alter Coulomb's rule; interactions change forces on charges, not the algebraic rule for adding their fields.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"398\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii04-superposition.svg\" alt=\"The point P is equally far from positive charges at minus a and plus a. Their field arrows at P have opposite horizontal components and equal upward components. The sum is vertical.\"></button><figcaption>At P the horizontal contributions cancel by symmetry. Both vertical contributions point up, so they add.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>At the observation point <span class=\"fl-inline\">\\mathbf r</span>, first draw a displacement from each source <span class=\"fl-inline\">\\mathbf r_i</span> to the observation point. Denote it by <span class=\"fl-inline\">\\mathbf R_i=\\mathbf r-\\mathbf r_i</span> and write <span class=\"fl-inline\">R_i=|\\mathbf R_i|</span>. Coulomb's law has a direction factor and a distance factor.</p><span class=\"fl-display\">\\frac{\\hat{\\mathbf R}_i}{R_i^2}=\\frac{\\mathbf R_i}{R_i^3}.</span><p>The numerator has units of length, so the vector on the right still falls as the inverse <b>square</b> of distance. The sign of each charge sets whether its field points along or opposite to that displacement. Add the components to obtain</p><span class=\"fl-display\">\\mathbf E(\\mathbf r)=\\frac1{4\\pi\\epsilon_0}\\sum_i q_i\\frac{\\mathbf r-\\mathbf r_i}{|\\mathbf r-\\mathbf r_i|^3}</span><p>For a continuous distribution, hold <span class=\"fl-inline\">\\mathbf r</span> fixed and allow the source coordinate <span class=\"fl-inline\">\\mathbf r'</span> to run through the charged material. A small source volume contributes <span class=\"fl-inline\">dq=\\rho(\\mathbf r')\\,d^3r'</span>. Keeping the vector kernel in every term gives</p><span class=\"fl-display\">\\mathbf E(\\mathbf r)=\\frac1{4\\pi\\epsilon_0}\\int \\rho(\\mathbf r')\\frac{\\mathbf r-\\mathbf r'}{|\\mathbf r-\\mathbf r'|^3}\\,d^3r'.</span><p>For charge confined to a curve use <span class=\"fl-inline\">dq=\\lambda\\,d\\ell'</span> along it. For a surface use <span class=\"fl-inline\">dq=\\sigma\\,dA'</span>. The force on a test charge placed in the resulting field is <span class=\"fl-inline\">\\mathbf F=q_{\\rm test}\\mathbf E</span>. Reversing the test charge reverses the force while leaving the source field unchanged.</p>",
    "heading": "From discrete charges to a continuous distribution",
    "major": true
   },
   {
    "body": "<p>Symmetric pairs provide fast checks. On the perpendicular bisector of an equal-charge pair, transverse components add and axial components cancel; for opposite charges the pattern reverses. Continuous rings and rods use the same cancellation logic before integration.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Adding magnitudes instead of vectors, or using the test charge inside the definition of the source field.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> Two equal positive charges <i>q</i> sit at <i>x=± a</i>. Find the electric field at <i>(0,y)</i> and give its far-distance behavior for <i>y&gt;&gt; a</i>.</p><p><b>Solution.</b> Both source-to-probe distances equal <span class=\"fl-inline\">s=\\sqrt{a^2+y^2}</span>. Each field has magnitude <span class=\"fl-inline\">kq/s^2</span> with <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span>. Reflection across the <span class=\"fl-inline\">y</span> axis reverses the horizontal components. The vertical projection of either unit vector is <span class=\"fl-inline\">y/s</span>, so the two contributions give</p><span class=\"fl-display\">\\mathbf E(0,y)=\\frac{2kqy}{(a^2+y^2)^{3/2}}\\,\\hat{\\mathbf y}.</span><p>At the midpoint the numerator vanishes. For <span class=\"fl-inline\">y\\gg a</span> the denominator tends to <span class=\"fl-inline\">y^3</span> and the field tends to <span class=\"fl-inline\">2kq\\,\\hat{\\mathbf y}/y^2</span>, as expected for total charge <span class=\"fl-inline\">2q</span> viewed from far away.</p>",
    "heading": "Worked Example 2 - Coulomb's law; superposition",
    "kind": "example"
   },
   {
    "body": "<p>Keep the charge <span class=\"fl-inline\">+q</span> at <span class=\"fl-inline\">x=-a</span> and replace the one at <span class=\"fl-inline\">x=+a</span> by <span class=\"fl-inline\">-q</span>. Which way does the field point at <span class=\"fl-inline\">(0,y)</span>, and how rapidly does it fall for large positive <span class=\"fl-inline\">y</span>?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The positive charge pushes a positive probe away and the negative one pulls it toward <span class=\"fl-inline\">+a</span>. Their vertical components now cancel and both horizontal components point right.</p><span class=\"fl-display\">E_x=\\frac{2kqa}{(a^2+y^2)^{3/2}}\\simeq\\frac{2kqa}{y^3}\\quad(y\\gg a).</span><p>The leading inverse-square fields cancel because the total charge is zero. The surviving term retains the information about their separation.</p>"
   },
   {
    "heading": "Worked example 2A - From a finite segment to a long line",
    "kind": "example",
    "body": "<p>A thin straight segment carries uniform positive line charge <span class=\"fl-inline\">\\lambda</span> along <span class=\"fl-inline\">-a\\le x'\\le a</span>. Find the field a distance <span class=\"fl-inline\">y&gt;0</span> above its midpoint. At what distances does it look like a point charge?</p><p><b>Solution.</b> The displacement from <span class=\"fl-inline\">x'</span> to the observation point is <span class=\"fl-inline\">(-x',y,0)</span>. Contributions at <span class=\"fl-inline\">x'</span> and <span class=\"fl-inline\">-x'</span> cancel horizontally. With <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span> the remaining component is</p><span class=\"fl-display\">E_y=k\\lambda\\int_{-a}^{a}\\frac{y\\,dx'}{(x'^2+y^2)^{3/2}}.</span><p>Hold <span class=\"fl-inline\">y</span> fixed. Differentiating <span class=\"fl-inline\">x'/\\sqrt{x'^2+y^2}</span> gives <span class=\"fl-inline\">y^2/(x'^2+y^2)^{3/2}</span>, so one factor of <span class=\"fl-inline\">y</span> must be divided out.</p><span class=\"fl-display\">E_y=\\frac{k\\lambda}{y}\\left[\\frac{x'}{\\sqrt{x'^2+y^2}}\\right]_{-a}^{a}</span><span class=\"fl-display\">=\\frac{2k\\lambda a}{y\\sqrt{a^2+y^2}}.</span><p>At <span class=\"fl-inline\">y\\gg a</span> this is <span class=\"fl-inline\">k(2a\\lambda)/y^2</span>, the point-charge field of the entire segment. At <span class=\"fl-inline\">y\\ll a</span> it is <span class=\"fl-inline\">2k\\lambda/y</span>, the slower decrease near a very long line.</p>"
   },
   {
    "heading": "Self-check · What stays fixed when the segment grows?",
    "kind": "check",
    "body": "<p>At fixed <span class=\"fl-inline\">y</span>, stretch the segment symmetrically from half-length <span class=\"fl-inline\">a=y</span> to <span class=\"fl-inline\">a=2y</span>, keeping its total charge fixed and uniformly distributed. Does the field at the observation point increase or decrease? Find the ratio.</p>",
    "answer": "<p>Replace <span class=\"fl-inline\">2a\\lambda</span> by the fixed total charge <span class=\"fl-inline\">Q</span>. The field is <span class=\"fl-inline\">kQ/[y\\sqrt{a^2+y^2}]</span>, so moving more charge away from the center decreases it.</p><span class=\"fl-display\">\\frac{E_y(2y)}{E_y(y)}=\\frac{\\sqrt2}{\\sqrt5}\\simeq0.632.</span><p>Keeping <span class=\"fl-inline\">\\lambda</span> fixed instead would double the charge. That different experiment gives twice the ratio, about <span class=\"fl-inline\">1.265</span>, and the field increases.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Electric potential",
  "page": 10,
  "groups": [
   {
    "body": "<p>Use electrostatic potential as a scalar representation of work, energy, and superposed sources.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Potential is scalar, so source contributions add without resolving vector components. Its sign records whether positive or negative source influence dominates relative to the chosen reference; its absolute zero is conventional.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>The potential rise from <span class=\"fl-inline\">A</span> to <span class=\"fl-inline\">B</span> is the work per unit charge supplied by an external agent in a quasistatic transfer, when the only other force is electric. The field does the opposite work. For a localized charge distribution in vacuum with the zero at infinity, the second expression below adds the potentials of source elements <span class=\"fl-inline\">dq=\\rho(\\mathbf r')\\,d^3r'</span>.</p><span class=\"fl-display\">\\phi (B)-\\phi (A)=-\\int_A^B\\mathbf E\\cdot  d\\boldsymbol\\ell,\\quad \\phi (\\mathbf r)=\\frac1{4\\pi\\epsilon_0}\\int\\frac{\\rho (\\mathbf r')}{|\\mathbf r-\\mathbf r'|}\\,d^3r'</span><p>Here <span class=\"fl-inline\">\\mathbf r'</span> runs over the sources and <span class=\"fl-inline\">\\mathbf r</span> denotes the observation point. The source potential is independent of the small probe charge <span class=\"fl-inline\">q</span>. The energy change of the probe does depend on its sign.</p><span class=\"fl-display\">\\Delta U=q[\\phi(B)-\\phi(A)]=-W_{\\rm field}</span><p>Changing both readings by a common constant leaves <span class=\"fl-inline\">\\Delta U</span> unchanged. For a source extending to infinity, check convergence before choosing an infinite reference point.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Potential is especially effective for rings, dipoles, and conductors. Once the scalar integral is known, differentiating yields all field components. Energy conservation can then predict speeds without integrating the force along a trajectory.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Treating potential as a vector, confusing volts with joules, or believing a chosen zero has physical force consequences.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A charge <i>q</i> moves from a point at potential <i>20 V</i> to one at <i>-5 V</i>. Express the changes in electric potential energy and field work for arbitrary <i>q</i>.</p><p><b>Solution.</b> Subtract the initial reading from the final one to get <span class=\"fl-inline\">\\Delta\\phi=-5\\,\\mathrm V-20\\,\\mathrm V=-25\\,\\mathrm V</span>. Multiply by the signed charge to obtain the potential energy change. Field work is its negative.</p><span class=\"fl-display\">\\Delta U=q(-25\\,\\mathrm V),\\qquad W_{\\rm field}=q(25\\,\\mathrm V).</span><p>For a positive microcoulomb the field supplies <span class=\"fl-inline\">25\\,\\mu\\mathrm J</span>. For a negative microcoulomb the field takes the same amount of energy from the moving charge. The potential difference belongs to the source configuration and is the same in both trials.</p>",
    "heading": "Worked Example 3 - Electric potential",
    "kind": "example"
   },
   {
    "body": "<p>A meter reads zero potential at the midpoint between two opposite point charges of equal magnitude, with zero chosen at infinity. If a positive test charge is released at that point, will it remain there?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Place <span class=\"fl-inline\">+Q</span> at <span class=\"fl-inline\">x=-a</span> and <span class=\"fl-inline\">-Q</span> at <span class=\"fl-inline\">x=a</span>. At <span class=\"fl-inline\">x=0</span> their potentials cancel, but both electric fields point to the right.</p><span class=\"fl-display\">\\phi(0)=\\frac{kQ}a-\\frac{kQ}a=0,\\qquad E_x(0)=\\frac{2kQ}{a^2}.</span><p>A positive probe <span class=\"fl-inline\">q</span> of mass <span class=\"fl-inline\">m</span> starts with acceleration <span class=\"fl-inline\">2kqQ/(ma^2)</span> toward the negative source. For a small displacement in that direction its potential energy decreases. Zero potential is a reference value. Equilibrium requires the gradient to vanish.</p>"
   },
   {
    "heading": "Worked Example 3A · Where the field cancels while the potential remains",
    "kind": "example",
    "body": "<p>Place charges <span class=\"fl-inline\">+Q</span> at <span class=\"fl-inline\">x=0</span> and <span class=\"fl-inline\">+4Q</span> at <span class=\"fl-inline\">x=3a</span>. Between them, where can a test charge have zero electric force? Find the potential there relative to infinity, with <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span>.</p><p><b>Solution.</b> On the segment <span class=\"fl-inline\">0&lt;x&lt;3a</span>, the fields point in opposite directions. Equate magnitudes using the two positive distances.</p><span class=\"fl-display\">\\frac{kQ}{x^2}=\\frac{4kQ}{(3a-x)^2}</span><span class=\"fl-display\">3a-x=2x,\\qquad x=a</span><p>The zero lies closer to the weaker charge. The two contributions to the potential have the same sign, giving</p><span class=\"fl-display\">\\phi(a)=\\frac{kQ}{a}+\\frac{4kQ}{2a}=\\frac{3kQ}{a}.</span><p>One can choose this point as a new potential zero. Subtracting <span class=\"fl-inline\">3kQ/a</span> everywhere does not move the force balance.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "E =- ∇ φ",
  "page": 13,
  "groups": [
   {
    "body": "<p>Use local voltage differences to find the components and sign of the electric field. Check which directions leave the voltage unchanged to first order.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>A contour map contains both magnitude and direction information. Closely spaced equipotentials signal a large gradient. The field is perpendicular to a smooth equipotential because a tangential step produces no first-order potential change.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"420\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii04-saddle.svg\" alt=\"For a positive multiple of x squared minus y squared, the diagonals have zero potential. The field points toward the origin on the x axis and away on the y axis.\"></button><figcaption>For a positive coefficient the field arrows point toward lower potential. The two diagonals are at zero potential, and the field vanishes where they cross.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>Moving a small distance <span class=\"fl-inline\">d\\boldsymbol\\ell</span> changes the potential by <span class=\"fl-inline\">d\\phi=-\\mathbf E\\cdot d\\boldsymbol\\ell</span>. Expand the two descriptions of this change in Cartesian components.</p><span class=\"fl-display\">d\\phi=\\partial_x\\phi\\,dx+\\partial_y\\phi\\,dy+\\partial_z\\phi\\,dz</span><span class=\"fl-display\">d\\phi=-E_x\\,dx-E_y\\,dy-E_z\\,dz</span><p>The displacement can point along any coordinate axis. Equating its three coefficients gives</p><span class=\"fl-display\">\\mathbf E=-\\nabla \\phi =-\\frac{\\partial \\phi }{\\partial  x}\\hat{\\mathbf x}-\\frac{\\partial \\phi }{\\partial  y}\\hat{\\mathbf y}-\\frac{\\partial \\phi }{\\partial  z}\\hat{\\mathbf z}</span><p>A small step <span class=\"fl-inline\">ds</span> along a unit vector <span class=\"fl-inline\">\\hat{\\mathbf n}</span> measures only the projection <span class=\"fl-inline\">-\\mathbf E\\cdot\\hat{\\mathbf n}</span>. The most negative slope occurs for a step along the field. A tangent step along a regular equipotential gives zero slope.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Measured voltage data can be interpolated and differentiated to estimate the field. Conversely, integrating a measured static field reconstructs potential up to one constant. Noise makes numerical differentiation delicate, so smoothing and uncertainty estimates matter.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Dropping the minus sign, differentiating with respect to a source coordinate, or inferring zero field merely because the potential value happens to be zero.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> Given <span class=\"fl-inline\">\\phi(x,y)=V_0(x^2-y^2)/L^2</span> with no dependence on <span class=\"fl-inline\">z</span>, find <span class=\"fl-inline\">\\mathbf E</span>, evaluate its divergence and locate its zero-potential lines in a plane of constant <span class=\"fl-inline\">z</span>. Assume <span class=\"fl-inline\">V_0\\ne0</span>.</p><p><b>Solution.</b> Hold <span class=\"fl-inline\">y</span> fixed to differentiate with respect to <span class=\"fl-inline\">x</span>, then reverse the roles. Taking the negative of each slope gives</p><span class=\"fl-display\">\\mathbf E=\\frac{2V_0}{L^2}(-x\\hat{\\mathbf x}+y\\hat{\\mathbf y}).</span><p>For the divergence we need the <span class=\"fl-inline\">x</span> slope of the first component and the <span class=\"fl-inline\">y</span> slope of the second.</p><span class=\"fl-display\">\\nabla\\cdot\\mathbf E=\\frac{2V_0}{L^2}(-1+1)=0.</span><p>Setting the potential to zero gives <span class=\"fl-inline\">x^2=y^2</span>, the two lines <span class=\"fl-inline\">y=\\pm x</span> for nonzero <span class=\"fl-inline\">V_0</span>. The field on these lines is nonzero everywhere except the origin. At the origin a single contour normal would be ambiguous, just where the gradient vanishes.</p>",
    "heading": "Worked Example 4 - A saddle with two zero-potential lines",
    "kind": "example"
   },
   {
    "body": "<p>The potential rises by 6 V per meter toward the east and falls by 8 V per meter toward the north. Find the electric field and give one direction in which a small step causes no first-order voltage change.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Take east as <span class=\"fl-inline\">x</span> and north as <span class=\"fl-inline\">y</span>. Negating the measured slopes gives <span class=\"fl-inline\">\\mathbf E=(-6,8)\\,\\mathrm{V/m}</span> in the plane, with magnitude <span class=\"fl-inline\">10\\,\\mathrm{V/m}</span>. A step with east and north components in the ratio <span class=\"fl-inline\">4:3</span> gives <span class=\"fl-inline\">6(4)-8(3)=0</span>. This direction is perpendicular to the field and tangent to the local equipotential.</p>"
   },
   {
    "heading": "Worked Example 4A · Recovering the field from three readings",
    "kind": "example",
    "body": "<p>At <span class=\"fl-inline\">x=-2.0,0,+2.0\\,\\mathrm{mm}</span> a meter reads <span class=\"fl-inline\">5.18</span>, <span class=\"fl-inline\">5.00</span> and <span class=\"fl-inline\">4.86\\,\\mathrm V</span> along the same line. Estimate <span class=\"fl-inline\">E_x(0)</span> from both sides together. How does this compare with estimates based on just one side?</p><p><b>Solution.</b> Let <span class=\"fl-inline\">h=2.0\\,\\mathrm{mm}</span>. The central slope uses the two outer readings separated by <span class=\"fl-inline\">2h</span>.</p><span class=\"fl-display\">E_x(0)\\simeq-\\frac{\\phi(h)-\\phi(-h)}{2h}</span><span class=\"fl-display\">=-\\frac{4.86-5.18}{0.0040}\\,\\mathrm{V/m}=80\\,\\mathrm{V/m}.</span><p>The left and right intervals separately give <span class=\"fl-inline\">90</span> and <span class=\"fl-inline\">70\\,\\mathrm{V/m}</span>. The field points toward the lower readings in the <span class=\"fl-inline\">+x</span> direction. The centered estimate averages the two intervals. For a smooth potential it cancels the leading curvature error of each one-sided slope.</p>"
   },
   {
    "heading": "Self-check · Which meter errors cancel?",
    "kind": "check",
    "body": "<p>Suppose all three readings above share a <span class=\"fl-inline\">+0.20\\,\\mathrm V</span> calibration offset. What happens to the central estimate? If the two outer readings can instead each be wrong by up to <span class=\"fl-inline\">0.010\\,\\mathrm V</span> in either direction, what is the largest field error from those readings alone?</p>",
    "answer": "<p>A common additive offset cancels in the subtraction. The worst case for separate errors occurs when one reading is high and the other equally low. Then the potential difference is off by <span class=\"fl-inline\">0.020\\,\\mathrm V</span>.</p><span class=\"fl-display\">|\\delta E_x|\\le\\frac{0.020\\,\\mathrm V}{0.0040\\,\\mathrm m}=5.0\\,\\mathrm{V/m}</span><p>This bounds the reading error only. Decreasing the spacing can reduce the error from averaging a curved profile while amplifying the effect of a given voltage uncertainty.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The flux of E",
  "page": 15,
  "groups": [
   {
    "body": "<p>Interpret electric flux as an oriented surface integral and relate point-charge flux to solid angle.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Flux counts normal field crossing, not field magnitude on the surface and not a literal flow of substance. A tangential field contributes zero locally; inward crossing is negative relative to an outward normal.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"480\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii04-box.svg\" alt=\"Three upward field arrows pass unaltered through a cube. The lower face has negative outward flux, the upper face has equal positive flux and all four side faces have zero flux.\"></button><figcaption>The outward normal points down on the lower face and up on the upper one. This reverses the sign of their fluxes despite an unchanged field.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>For an oriented surface <span class=\"fl-inline\">S</span> each area element contributes the component of the electric field along its chosen normal, multiplied by the area.</p><span class=\"fl-display\">\\Phi_E=\\int_S\\mathbf E\\cdot  d\\mathbf a</span><p>Put a point charge <span class=\"fl-inline\">q</span> at the origin. At a patch a distance <span class=\"fl-inline\">r</span> away, let <span class=\"fl-inline\">\\theta</span> be the angle between the outward radial direction and the patch normal. Coulomb's law gives</p><span class=\"fl-display\">d\\Phi_E=\\frac{q}{4\\pi\\epsilon_0}\\frac{\\cos\\theta\\,dA}{r^2}.</span><p>The last factor is the signed solid angle <span class=\"fl-inline\">d\\Omega</span> subtended by the patch. A closed surface enclosing the charge, oriented outward, has total signed solid angle <span class=\"fl-inline\">4\\pi</span>. Extra entries and exits through folds cancel in pairs. For a charge entirely outside the surface the signed sum is zero.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Flux offers a source diagnostic even on irregular surfaces. It is also the bridge between field pictures and Gauss' law. Open-surface flux depends on shape and orientation; closed-surface flux depends only on net enclosed charge.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Replacing the dot product by <i>EA</i> when field magnitude or angle varies, or counting external charges as enclosed merely because their field crosses the surface.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A uniform field <span class=\"fl-inline\">E_0\\hat{\\mathbf z}</span> passes through a cube of side <span class=\"fl-inline\">a</span> with edges along the coordinate axes. Compute the net flux and explain the separate contributions of the six faces.</p><p><b>Solution.</b> Give each face its outward normal. On the top the field points outward, on the bottom it points inward, and on each side it is tangent to the face.</p><span class=\"fl-display\">\\Phi_{\\rm top}=E_0a^2,\\quad\\Phi_{\\rm bottom}=-E_0a^2,\\quad\\Phi_{\\rm sides}=0.</span><p>The sum is zero. A uniform field can enter one side of a region and leave the other without starting or ending on any charge inside it.</p>",
    "heading": "Worked Example 5 - The flux of E",
    "kind": "example"
   },
   {
    "body": "<p>A small flat detector in a uniform field reads flux <span class=\"fl-inline\">\\Phi_0</span> with its chosen normal parallel to the field. What does it read after the normal turns through <span class=\"fl-inline\">120^\\circ</span>? Has the field weakened?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The projected area carries a sign. With area <span class=\"fl-inline\">A</span> and fixed field magnitude <span class=\"fl-inline\">E</span>,</p><span class=\"fl-display\">\\Phi=EA\\cos120^\\circ=-\\tfrac12\\Phi_0.</span><p>The field strength is unchanged. The field now crosses the detector in the direction opposite to the chosen positive normal, and the projected area is half as large.</p>"
   },
   {
    "heading": "Worked Example 5A · What fraction of the flux reaches a disk?",
    "kind": "example",
    "body": "<p>A point charge <span class=\"fl-inline\">q&gt;0</span> sits on the axis of a disk of radius <span class=\"fl-inline\">a</span>, a distance <span class=\"fl-inline\">h&gt;0</span> from its center. Choose the disk normal pointing away from the charge. Find the flux through the disk, then check the limits of a tiny disk and a very large one.</p><p><b>Solution.</b> The disk fills a cone of half-angle <span class=\"fl-inline\">\\theta_0</span> with <span class=\"fl-inline\">\\cos\\theta_0=h/\\sqrt{h^2+a^2}</span>. A ring of directions at angle <span class=\"fl-inline\">\\theta</span> has solid angle <span class=\"fl-inline\">2\\pi\\sin\\theta\\,d\\theta</span>. Integrate from the axis to the rim.</p><span class=\"fl-display\">\\Omega=2\\pi\\int_0^{\\theta_0}\\sin\\theta\\,d\\theta</span><span class=\"fl-display\">=2\\pi(1-\\cos\\theta_0)</span><p>Each unit of solid angle carries <span class=\"fl-inline\">q/(4\\pi\\epsilon_0)</span> of flux, so</p><span class=\"fl-display\">\\Phi_E=\\frac{q}{2\\epsilon_0}\\left(1-\\frac{h}{\\sqrt{h^2+a^2}}\\right).</span><p>For <span class=\"fl-inline\">a\\ll h</span> the parentheses are approximately <span class=\"fl-inline\">a^2/(2h^2)</span>, giving the axial field times area <span class=\"fl-inline\">\\pi a^2</span>. For <span class=\"fl-inline\">a\\gg h</span> the disk covers nearly a hemisphere and receives half the total flux.</p>"
   },
   {
    "heading": "Self-check · A quarter of the total flux",
    "kind": "check",
    "body": "<p>With the same normal and distance <span class=\"fl-inline\">h</span>, how large must the disk be to receive one quarter of the flux from the charge? What happens if its normal is reversed?</p>",
    "answer": "<p>Divide the disk result by <span class=\"fl-inline\">q/\\epsilon_0</span> to find the fraction. Setting it to one quarter gives</p><span class=\"fl-display\">\\frac{h}{\\sqrt{h^2+a^2}}=\\frac12,\\qquad a=\\sqrt3\\,h.</span><p>The cone half-angle is <span class=\"fl-inline\">60^\\circ</span>. Reversing the normal gives the same intercepted field and area but a signed flux of <span class=\"fl-inline\">-q/(4\\epsilon_0)</span>.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Gauss' law; the divergence of E",
  "page": 18,
  "groups": [
   {
    "body": "<p>Connect enclosed charge to closed-surface flux and to the local divergence of the electric field.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Positive charge is a source of outward electric flux and negative charge a sink. Divergence measures local net outward flux per unit volume, not whether the vector field itself is large.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"438\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii04-gauss.svg\" alt=\"A cross section shows a spherical Gaussian surface at radius r. Only the enclosed charge determines its net flux. The small dots represent samples of a smooth radial density.\"></button><figcaption>The green circle is a cross section of the Gaussian sphere. Only the orange charge contributes to the net flux. The dots sample a continuous spherical distribution.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>For a fixed volume <span class=\"fl-inline\">V</span> bounded by a closed surface <span class=\"fl-inline\">S</span> with outward normals, the integral and differential forms of Gauss's law are</p><span class=\"fl-display\">\\oint_S\\mathbf E\\cdot  d\\mathbf a=\\frac{Q_{\\mathrm{enc}}}{\\epsilon_0 },\\quad \\nabla \\cdot \\mathbf E=\\frac{\\rho }{\\epsilon_0 }</span><p>Use the divergence theorem on the left and the volume integral of the charge density on the right. Move the two contributions into one integral.</p><span class=\"fl-display\">\\int_V\\left(\\nabla\\cdot\\mathbf E-\\frac{\\rho}{\\epsilon_0}\\right)dV=0.</span><p>At a regular point a continuous nonzero difference would keep one sign throughout some small neighborhood. The integral over that neighborhood could not vanish. Since the law holds for every such volume, the difference vanishes pointwise wherever the fields are smooth.</p><p>For a point charge, the ordinary divergence of the inverse-square field vanishes at <span class=\"fl-inline\">r&gt;0</span>. At the source use the integral law or the distributional form <span class=\"fl-inline\">\\nabla\\cdot\\mathbf E=q\\delta^{(3)}(\\mathbf r)/\\epsilon_0</span>. Its integral over any ball enclosing the origin gives <span class=\"fl-inline\">q/\\epsilon_0</span>.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>With spherical, cylindrical, or planar symmetry, choose a closed surface on which the normal component is constant or zero. Then the integral law becomes an algebraic relation. In weak symmetry, Gauss' law remains true but does not directly determine the pointwise field.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Assuming zero enclosed charge forces zero field, or invoking a symmetric Gaussian surface when the actual source lacks that symmetry.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A spherically symmetric distribution encloses charge <i>Q(r)</i> within radius <i>r</i>. Obtain the radial field without assuming a particular density function.</p><p><b>Solution.</b> A rotation about the radius to an observation point leaves that point and the charge distribution fixed. A transverse field there would rotate, so only a radial component can survive. Rotations also relate all points on the sphere. Its flux is therefore the common radial component times its area.</p><span class=\"fl-display\">4\\pi r^2 E_r=\\frac{Q(r)}{\\epsilon_0},\\qquad \\mathbf E=\\frac{Q(r)}{4\\pi\\epsilon_0r^2}\\hat{\\mathbf r}.</span><p>A negative enclosed charge makes the signed radial component negative. If <span class=\"fl-inline\">Q(r)</span> stays constant as the radius grows, the field falls as the inverse square.</p>",
    "heading": "Worked Example 6 - Gauss' law; the divergence of E",
    "kind": "example"
   },
   {
    "body": "<p>A point charge lies just outside a closed sphere. The field is much stronger on the near side than on the far side. Why is the total flux still zero?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Consider a narrow cone of rays from the charge that enters and then leaves the sphere. The field magnitude falls as <span class=\"fl-inline\">1/r^2</span>, while the projected area cut out by that solid angle grows as <span class=\"fl-inline\">r^2</span>. Each crossing therefore has the same flux magnitude. The outward normal makes the first crossing negative and the second positive. Each cone cancels separately.</p>"
   },
   {
    "heading": "Self-check · A displaced charge in a sphere",
    "kind": "check",
    "body": "<p>A single point charge <span class=\"fl-inline\">q&gt;0</span> moves from the center of a Gaussian sphere of radius <span class=\"fl-inline\">R</span> to a point <span class=\"fl-inline\">R/2</span> from the center, then settles. Compare the final normal fields at the nearest and farthest points. Does their ratio give the ratio of the final total flux to the initial total flux?</p>",
    "answer": "<p>At both ends of the diameter through the charge the electric field points along the outward normal. The source distances are <span class=\"fl-inline\">R/2</span> and <span class=\"fl-inline\">3R/2</span>. Thus</p><span class=\"fl-display\">\\frac{E_{\\rm near}}{E_{\\rm far}}=\\left(\\frac{3R/2}{R/2}\\right)^2=9.</span><p>Both closed-surface fluxes equal <span class=\"fl-inline\">q/\\epsilon_0</span>, so their ratio is one. The mean normal field stays <span class=\"fl-inline\">q/(4\\pi\\epsilon_0R^2)</span> even though the normal field now varies from patch to patch.</p>"
   }
  ]
 },
 {
  "id": "7",
  "title": "Field of a sphere of charge",
  "page": 21,
  "groups": [
   {
    "body": "<p>Find piecewise fields and potentials of spherically symmetric charge distributions and check their boundary behavior.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Rotational symmetry leaves no preferred direction at the center of a regular spherical charge distribution. Its field there vanishes even when the density is nonzero. For a sphere with a sharp outer radius, the exterior field equals that of a point charge carrying the total charge at the center.</p><p>Each concentric shell outside an observation point contributes zero field there but can contribute a constant potential. The graph below uses <b>uniform volume density</b>. A different radial density can move the field maximum into the interior.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"476\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii04-sphere.svg\" alt=\"The field is zero at the center, half its surface value at half the radius, and one quarter of its surface value at twice the radius. It is continuous at the surface.\"></button><figcaption>Inside the sphere, enclosed charge grows as the cube of radius, making the field grow linearly. Outside, enclosed charge is fixed and the field falls as the inverse square.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>For a spherically symmetric volume density <span class=\"fl-inline\">\\rho(r)</span>, the charge inside a thin layer of radius <span class=\"fl-inline\">s</span> and thickness <span class=\"fl-inline\">ds</span> is <span class=\"fl-inline\">4\\pi s^2\\rho(s)\\,ds</span>. Adding the layers inside radius <span class=\"fl-inline\">r</span> gives the enclosed charge. Gauss's law gives the signed radial field.</p><span class=\"fl-display\">Q(r)=4\\pi\\int_0^r\\rho (s)s^2\\,ds,\\quad  E(r)=\\frac{Q(r)}{4\\pi\\epsilon_0r^2}</span><p>For constant density inside <span class=\"fl-inline\">R</span> and zero outside, <span class=\"fl-inline\">Q(r)=Q(r/R)^3</span> in the interior. Write <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span>. Then</p><span class=\"fl-display\">E_r(r)=\\begin{cases} kQr/R^3 &amp; r\\le R,\\\\ kQ/r^2 &amp; r\\ge R.\\end{cases}</span><p>Both branches reach <span class=\"fl-inline\">kQ/R^2</span> at the edge because there is no singular sheet of charge there. Choose <span class=\"fl-inline\">\\phi(\\infty)=0</span> and integrate inward. The exterior potential gives <span class=\"fl-inline\">\\phi(R)=kQ/R</span>. Inside, add the further rise from the surface.</p><span class=\"fl-display\">\\phi(r)=\\frac{kQ}{R}+\\int_r^R\\frac{kQs}{R^3}\\,ds</span><span class=\"fl-display\">=\\frac{kQ}{2R}\\left(3-\\frac{r^2}{R^2}\\right),\\qquad r\\le R</span><p>The slope vanishes at the center, although <span class=\"fl-inline\">\\phi(0)=3kQ/(2R)</span> need not vanish. Differentiating the interior expression with a minus sign reproduces the linear field.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>The sphere is a laboratory for piecewise reasoning. It models approximate nuclei, charged droplets, and idealized volume charge. Graphs of <i>E(r)</i> and <i>φ(r)</i> reveal continuity, slopes, and where charge density changes.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Using total charge in the inside Gaussian law, or setting the potential to zero throughout an interior merely because the field vanishes in a shell.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A solid sphere of radius <i>R</i> contains total charge <i>Q</i> uniformly. Find the field at <i>r=R/2</i> and compare it with the surface field.</p><p><b>Solution.</b> Uniform density makes the charge fraction equal to the volume fraction. At half the radius this is <span class=\"fl-inline\">(1/2)^3=1/8</span>, whereas the area of the Gaussian sphere is <span class=\"fl-inline\">1/4</span> of the surface area. Their ratio is <span class=\"fl-inline\">1/2</span>.</p><span class=\"fl-display\">E_r(R/2)=\\frac{Q/8}{4\\pi\\epsilon_0(R/2)^2}=\\frac{Q}{8\\pi\\epsilon_0R^2}.</span><p>More generally <span class=\"fl-inline\">E_r(r)=Qr/(4\\pi\\epsilon_0R^3)</span> inside. The field reaches its largest magnitude at the surface, then falls with distance in the exterior.</p>",
    "heading": "Worked Example 7 - Field of a sphere of charge",
    "kind": "example"
   },
   {
    "body": "<p>A solid sphere has volume charge density <span class=\"fl-inline\">\\rho(r)=Ar</span> from the center to its edge, with <span class=\"fl-inline\">A&gt;0</span>. How does its interior field at <span class=\"fl-inline\">R/2</span> compare with the field at <span class=\"fl-inline\">R</span>?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>A thin shell at radius <span class=\"fl-inline\">s</span> contributes charge <span class=\"fl-inline\">4\\pi s^2(As)\\,ds</span>. Integrating to radius <span class=\"fl-inline\">r</span> gives</p><span class=\"fl-display\">Q(r)=\\pi Ar^4,\\qquad E(r)=\\frac{Ar^2}{4\\epsilon_0}.</span><p>The field at half radius is a quarter of the surface field. The extra power of radius comes from the smaller charge density near the center.</p>"
   },
   {
    "heading": "Worked Example 7A · A field maximum inside the distribution",
    "kind": "example",
    "body": "<p>Let a positive charge cloud have density <span class=\"fl-inline\">\\rho(r)=\\rho_0(1-r/R)</span> for <span class=\"fl-inline\">0\\le r\\le R</span> and zero outside. Where is the field strongest? Compare the maximum with the field at the edge.</p><p><b>Solution.</b> Weight the density by the area of each shell before integrating.</p><span class=\"fl-display\">Q(r)=4\\pi\\rho_0\\left(\\frac{r^3}{3}-\\frac{r^4}{4R}\\right)</span><span class=\"fl-display\">E_r(r)=\\frac{\\rho_0}{\\epsilon_0}\\left(\\frac r3-\\frac{r^2}{4R}\\right).</span><p>For <span class=\"fl-inline\">r&gt;0</span> the inner field is positive. Its derivative is proportional to <span class=\"fl-inline\">1/3-r/(2R)</span>, changing from positive to negative at <span class=\"fl-inline\">r=2R/3</span>. Outside the cloud the field decreases as <span class=\"fl-inline\">1/r^2</span>. The interior peak is therefore the global maximum.</p><span class=\"fl-display\">E_{\\rm max}=\\frac{\\rho_0 R}{9\\epsilon_0},\\qquad E_r(R)=\\frac{\\rho_0 R}{12\\epsilon_0}.</span><p>The maximum is <span class=\"fl-inline\">4/3</span> of the edge value. Near the edge the enclosed charge still increases, but too slowly to keep pace with the area of the Gaussian sphere.</p>"
   },
   {
    "heading": "Self-check · Can a decreasing field reveal positive charge?",
    "kind": "check",
    "body": "<p>A spherical Gaussian surface expands through a region where the radial field is <span class=\"fl-inline\">E_r=C/r</span> with <span class=\"fl-inline\">C&gt;0</span> and <span class=\"fl-inline\">r&gt;0</span>. Does the falling field mean that the local charge density is negative?</p>",
    "answer": "<p>The flux depends on both the field and the area. Gauss's law gives</p><span class=\"fl-display\">Q(r)=4\\pi\\epsilon_0 r^2 E_r=4\\pi\\epsilon_0 C r.</span><p>The enclosed charge increases with radius. Divide the increase per radial distance by the shell area to get</p><span class=\"fl-display\">\\rho(r)=\\frac{1}{4\\pi r^2}\\frac{dQ}{dr}=\\frac{\\epsilon_0 C}{r^2}&gt;0.</span><p>The inverse-square field is the dividing case for zero local volume density on a charge-free spherical shell. A field falling only as <span class=\"fl-inline\">1/r</span> still has increasing outward flux.</p>"
   }
  ]
 },
 {
  "id": "8",
  "title": "Field lines; equipotential surfaces",
  "page": 24,
  "groups": [
   {
    "body": "<p>Read and construct field-line and equipotential maps without confusing drawings with physical objects.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Line density is drawn proportional to field magnitude by convention, but the number of lines is arbitrary. Lines begin on positive charge or at infinity and end on negative charge or at infinity. They cannot cross at a regular point because the field has only one direction there.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"430\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii04-spacing.svg\" alt=\"Parallel lines labeled 25, 20, 15 and 10 volts are two millimetres apart. The electric field crosses them at right angles from higher to lower potential.\"></button><figcaption>A drop of five volts over two millimetres gives a field of 2,500 volts per metre toward the right.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>At a point where the field is nonzero, a field line <span class=\"fl-inline\">\\mathbf r(s)</span> has tangent parallel to the field.</p><span class=\"fl-display\">\\frac{d\\mathbf r}{ds}\\parallel\\mathbf E</span><p>An equipotential has constant <span class=\"fl-inline\">\\phi</span>. Its tangent displacement must satisfy</p><span class=\"fl-display\">0=d\\phi=-\\mathbf E\\cdot d\\boldsymbol\\ell.</span><p>The two families of curves therefore meet at right angles. In a two-dimensional field, divide the components of the field-line tangent and then solve <span class=\"fl-inline\">E_x\\,dx+E_y\\,dy=0</span> for the equipotential slope.</p><span class=\"fl-display\">\\left(\\frac{dy}{dx}\\right)_{\\rm field}=\\frac{E_y}{E_x},\\qquad</span><span class=\"fl-display\">\\left(\\frac{dy}{dx}\\right)_{\\phi}=-\\frac{E_x}{E_y}</span><p>Their product is <span class=\"fl-inline\">-1</span> when both ratios exist. For a vertical tangent, use the dot product directly. At a field zero the field direction itself is undefined.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Maps help predict force direction, work, shielding, and high-field regions near sharp conductors. Equipotential spacing supplies a rough magnitude estimate, while topology locates zeros and separatrices.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Treating field lines as particle paths, assigning physical significance to their chosen count, or drawing them tangent rather than normal to conductor surfaces.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A potential map has adjacent contours differing by <i>5 V</i>. Near one point their perpendicular separation is <i>2.0 mm</i>. Estimate the local field magnitude and direction.</p><p><b>Solution.</b> Use a short displacement normal to the contours, since this measures the steepest change in potential. The field magnitude is the potential step per unit perpendicular distance when the spacing is small on the scale of variation.</p><span class=\"fl-display\">|\\mathbf E|\\simeq\\frac{|\\Delta\\phi|}{\\Delta n}=\\frac{5\\,\\mathrm V}{2.0\\times10^{-3}\\,\\mathrm m}=2.5\\times10^3\\,\\mathrm{V/m}.</span><p>Draw the arrow from the higher labeled contour toward the lower one. Measuring along an oblique path would give a smaller slope because the same potential change would be spread over a longer path.</p>",
    "heading": "Worked Example 8 - Field lines; equipotential surfaces",
    "kind": "example"
   },
   {
    "body": "<p>Two neighboring equipotentials labeled 12 V and 9 V are 3 mm apart near A and 6 mm apart near B. Where is the force on an electron larger, and which contour does the force point toward?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The potential step is the same at both places. Dividing by the local perpendicular spacing gives approximately <span class=\"fl-inline\">1000\\,\\mathrm{V/m}</span> at A and <span class=\"fl-inline\">500\\,\\mathrm{V/m}</span> at B. The force magnitude <span class=\"fl-inline\">e|\\mathbf E|</span> is twice as large at A. An electron’s charge is negative, so its force points toward the higher potential, 12 V.</p>"
   },
   {
    "heading": "Worked Example 8A · Tracing both curves through a point",
    "kind": "example",
    "body": "<p>Return to the saddle <span class=\"fl-inline\">\\phi=V_0(x^2-y^2)/L^2</span> with <span class=\"fl-inline\">V_0&gt;0</span>. Trace the field line and equipotential through <span class=\"fl-inline\">(2L,L)</span>. Which way does the electric field point there?</p><p><b>Solution.</b> The field is proportional to <span class=\"fl-inline\">(-x,y)</span>. Its slope along a field line is <span class=\"fl-inline\">-y/x</span>. Separating variables or differentiating the product <span class=\"fl-inline\">xy</span> gives</p><span class=\"fl-display\">x\\,dy+y\\,dx=0,\\qquad xy=2L^2.</span><p>The field points left and up on the branch through <span class=\"fl-inline\">(2L,L)</span>. The equipotential through the same point has <span class=\"fl-inline\">\\phi=3V_0</span>, so</p><span class=\"fl-display\">x^2-y^2=3L^2.</span><p>Its slope is <span class=\"fl-inline\">x/y=2</span> at the point. The field-line slope there is <span class=\"fl-inline\">-1/2</span>. Their product is <span class=\"fl-inline\">-1</span>, as the perpendicularity test requires.</p>"
   },
   {
    "heading": "Self-check · Does a field line stay on zero potential?",
    "kind": "check",
    "body": "<p>Start on the zero-potential diagonal at <span class=\"fl-inline\">(L,L)</span> in the same saddle. Does the field point along the diagonal? Will a small step along the field increase, decrease or preserve the potential?</p>",
    "answer": "<p>The diagonal has tangent <span class=\"fl-inline\">(1,1)</span> and the field is proportional to <span class=\"fl-inline\">(-1,1)</span>. Their dot product vanishes. Take a short step to <span class=\"fl-inline\">(L-h,L+h)</span> with <span class=\"fl-inline\">0&lt;h\\ll L</span>.</p><span class=\"fl-display\">\\Delta\\phi=\\frac{V_0}{L^2}\\left[(L-h)^2-(L+h)^2\\right]</span><span class=\"fl-display\">=-\\frac{4V_0h}{L}.</span><p>The potential decreases. At the origin of this saddle the gradient vanishes, so a field direction cannot be read from either crossing contour.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 26,
  "groups": [
   {
    "heading": "Synthesis worked examples",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Two wide conducting plates at <span class=\"fl-inline\">z=0</span> and <span class=\"fl-inline\">z=d</span> are held at <span class=\"fl-inline\">0</span> and <span class=\"fl-inline\">V</span>. Far from the edges, compare the work on a charge <span class=\"fl-inline\">q</span> going straight from the bottom to the top with a route that first moves sideways and then crosses the gap.</p><p><b>Solution.</b> Translational symmetry parallel to the plates permits only a <span class=\"fl-inline\">z</span> dependence. There is no charge between the plates, so <span class=\"fl-inline\">\\phi''(z)=0</span>. The endpoint voltages fix the two integration constants.</p><span class=\"fl-display\">\\phi(z)=Vz/d,\\qquad \\mathbf E=-(V/d)\\hat{\\mathbf z}.</span><p>The sideways segment contributes zero work. Either crossing gives</p><span class=\"fl-display\">W=q\\int_0^d(-V/d)\\,dz=-qV.</span><p>Check the units by multiplying coulombs by volts to get joules. Check the sign with a positive charge and <span class=\"fl-inline\">V&gt;0</span>. The electric force opposes the upward trip, so an external agent must supply energy for a slow transfer.</p>",
    "heading": "Worked example 9 - Comparing two paths in a static field",
    "kind": "example"
   },
   {
    "body": "<p>A ring of radius <span class=\"fl-inline\">a</span> carries total charge <span class=\"fl-inline\">Q</span> spread uniformly. Find the axial field at height <span class=\"fl-inline\">z</span> by differentiating the potential, then check it by summing force components.</p><p>Every element <span class=\"fl-inline\">dq</span> lies at distance <span class=\"fl-inline\">s=\\sqrt{a^2+z^2}</span> from the point. With zero potential at infinity, superposition gives</p><span class=\"fl-display\">\\phi(z)=\\int\\frac{k\\,dq}{s}=\\frac{kQ}{\\sqrt{a^2+z^2}}.</span><p>The chain rule gives <span class=\"fl-inline\">E_z=-d\\phi/dz=kQz/s^3</span>. To check directly, opposite elements cancel sideways and each contributes an axial fraction <span class=\"fl-inline\">z/s</span> of its signed radial field.</p><span class=\"fl-display\">E_z=\\int\\frac{k\\,dq}{s^2}\\frac{z}{s}=\\frac{kQz}{(a^2+z^2)^{3/2}}.</span><p>The field vanishes at the center and approaches that of a point charge far above the ring. The center still has potential <span class=\"fl-inline\">kQ/a</span>.</p>",
    "heading": "Worked example 10 - Checking a ring field by two routes",
    "kind": "example"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 27,
  "groups": [
   {
    "body": "<p>The chapter's official sequence is: Statics; Coulomb's law; superposition; Electric potential; <b><i>E</i></b> <i>=-</i> ∇ <i>φ</i>; The flux of <b><i>E</i></b>; Gauss' law; the divergence of <b><i>E</i></b>; Field of a sphere of charge; Field lines; equipotential surfaces. Together these sections connect sources, fields, potentials, integral laws, local equations, and boundary behavior. The most reliable problem-solving hierarchy is: identify the electrostatic region; exploit symmetry; choose field, potential, flux, or energy as the representation; impose all source and boundary data; then check dimensions, direction, continuity, and limiting behavior.</p>",
    "heading": "Chapter summary"
   },
   {
    "heading": "Planning an electrostatics calculation",
    "body": "<p>An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p><p>A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p><p>Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>"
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
