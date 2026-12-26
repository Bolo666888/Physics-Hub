Feynman.add('2-14', 'lessons', [
 {
  "id": "1",
  "title": "The vector potential",
  "page": 5,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-14T-05-16.webp\" alt=\"Vector Potential Streamlines · + · direction is tangent; density represents magnitude\"></button><figcaption>Different vector-potential patterns can have the same curl and therefore the same magnetic field.</figcaption></figure>"
   },
   {
    "body": "<p>A gradient has zero curl wherever its scalar potential is smooth. That makes a scalar magnetic potential useful locally in some current-free regions, but the representation fails where magnetostatics gives <span class=\"fl-inline\">\\nabla\\times\\mathbf B=\\mu_0\\mathbf j\\ne0</span>. We need a representation that accommodates a nonzero curl while respecting the absence of magnetic charge.</p><p>In a small ordinary region a smooth divergence-free field can be written as a curl. Define the vector potential <span class=\"fl-inline\">\\mathbf A</span> by</p><span class=\"fl-display\">\\mathbf B=\\nabla \\times\\mathbf A</span><p>To verify the flux constraint, take the divergence. Terms such as <span class=\"fl-inline\">\\partial_x\\partial_y A_z</span> and <span class=\"fl-inline\">-\\partial_y\\partial_x A_z</span> cancel in pairs, giving <span class=\"fl-inline\">\\nabla\\cdot\\mathbf B=0</span>. One spatial derivative changes <span class=\"fl-inline\">\\mathbf A</span> to <span class=\"fl-inline\">\\mathbf B</span>, so <span class=\"fl-inline\">\\mathbf A</span> has units <span class=\"fl-inline\">\\mathrm{T\\,m}=\\mathrm{Wb/m}</span>. Extending this local construction to an entire region can require information about its boundary and holes.</p>",
    "heading": "Representing the magnetic field by a curl"
   },
   {
    "body": "<p><b>Problem.</b> Verify that <span class=\"fl-inline\">\\mathbf A_1=xB_0\\hat{\\mathbf y}</span> and <span class=\"fl-inline\">\\mathbf A_2=-yB_0\\hat{\\mathbf x}</span> both produce the uniform field <span class=\"fl-inline\">B_0\\hat{\\mathbf z}</span>. Find a gauge function relating them.</p><p><b>Solution.</b> Both potentials are independent of <span class=\"fl-inline\">z</span> and have no <span class=\"fl-inline\">z</span> component. Only the <span class=\"fl-inline\">z</span> component of the curl can survive. Evaluate <span class=\"fl-inline\">\\partial_x A_y-\\partial_y A_x</span> in turn.</p><span class=\"fl-display\">B_{1z}=B_0-0,\\qquad B_{2z}=0-(-B_0).</span><p>To go from the first potential to the second, the required change has components <span class=\"fl-inline\">(-B_0y,-B_0x,0)</span>. Integrating the first component with respect to <span class=\"fl-inline\">x</span> suggests <span class=\"fl-inline\">\\chi=-B_0xy</span>. Its <span class=\"fl-inline\">y</span> derivative gives the other component, confirming <span class=\"fl-inline\">\\mathbf A_2=\\mathbf A_1+\\nabla\\chi</span>.</p>",
    "heading": "Worked Example 1 - Two gauges for one uniform field",
    "kind": "example"
   },
   {
    "body": "<p>The definition fixes combinations such as <span class=\"fl-inline\">\\partial_x A_y-\\partial_y A_x</span>. Adding <span class=\"fl-inline\">\\partial_y\\psi</span> to <span class=\"fl-inline\">A_y</span> and <span class=\"fl-inline\">\\partial_x\\psi</span> to <span class=\"fl-inline\">A_x</span> changes this difference by <span class=\"fl-inline\">\\partial_x\\partial_y\\psi-\\partial_y\\partial_x\\psi=0</span> for smooth <span class=\"fl-inline\">\\psi</span>. The same cancellation holds in all three components.</p><span class=\"fl-display\">\\mathbf A'=\\mathbf A+\\nabla \\psi\\implies\\nabla \\times\\mathbf A'=\\mathbf B</span><p>This is a gauge transformation. It explains how the preceding example can have one potential pointing along <span class=\"fl-inline\">y</span> and another along <span class=\"fl-inline\">x</span>. At a point the two potentials can have different magnitudes as well. Magnetic measurements determine the curl and appropriate loop integrals, leaving freedom to simplify the calculation.</p>",
    "heading": "Gauge freedom"
   },
   {
    "body": "<p><b>Problem.</b> A circle of radius <span class=\"fl-inline\">0.20\\,\\mathrm m</span> has its positive normal along a uniform <span class=\"fl-inline\">0.50\\,\\mathrm T</span> field. Find <span class=\"fl-inline\">\\oint\\mathbf A\\cdot d\\boldsymbol\\ell</span>.</p><p><b>Solution.</b> Use the flat disk bounded by the circle. Stokes’ theorem replaces the circulation by the surface integral of <span class=\"fl-inline\">\\nabla\\times\\mathbf A</span>, which is the magnetic field. The normal component is constant on the disk.</p><span class=\"fl-display\">\\oint\\mathbf A\\cdot d\\boldsymbol\\ell=B\\pi r^2=6.28\\times10^{-2}\\,\\mathrm{Wb}.</span><p>Reversing the traversal reverses the sign. Adding a smooth, single-valued gauge gradient contributes the difference of its scalar function at the two endpoints, zero for this closed path.</p>",
    "heading": "Worked Example 2 - Flux from vector-potential circulation",
    "kind": "example"
   },
   {
    "body": "<p>The curl of the gauge gradient is zero. Its <b>divergence</b> is a Laplacian, so the divergence of a proposed potential can be adjusted.</p><span class=\"fl-display\">\\nabla\\cdot\\mathbf A'=\\nabla\\cdot\\mathbf A+\\nabla^2\\psi.</span><p>Solve <span class=\"fl-inline\">\\nabla^2\\psi=-\\nabla\\cdot\\mathbf A</span> with suitable boundary data, then use the transformed field as the potential. This imposes the Coulomb gauge</p><span class=\"fl-display\">\\nabla \\cdot \\mathbf A=0\\quad\\text{(magnetostatic gauge choice)}</span><p>The identity <span class=\"fl-inline\">\\nabla\\times(\\nabla\\times\\mathbf A)=\\nabla(\\nabla\\cdot\\mathbf A)-\\nabla^2\\mathbf A</span> now reduces the magnetostatic source equation to <span class=\"fl-inline\">-\\nabla^2\\mathbf A=\\mu_0\\mathbf j</span>. Each Cartesian component can be found by a scalar Poisson calculation. A further gradient with <span class=\"fl-inline\">\\nabla^2\\psi=0</span> preserves the gauge condition, so boundary behavior matters for uniqueness.</p>",
    "heading": "Choosing a divergence-free potential"
   },
   {
    "body": "<p>For a uniform field <span class=\"fl-inline\">\\mathbf B_0=B_0\\hat{\\mathbf z}</span>, take the average of the two potentials in the first example. Their curls are equal, so the curl of the average still gives <span class=\"fl-inline\">\\mathbf B_0</span>.</p><span class=\"fl-display\">\\mathbf A=\\frac{B_0}{2}(-y,x,0).</span><p>Both diagonal derivatives <span class=\"fl-inline\">\\partial_x A_x</span> and <span class=\"fl-inline\">\\partial_y A_y</span> vanish. The two terms in <span class=\"fl-inline\">\\partial_x A_y-\\partial_y A_x</span> each contribute <span class=\"fl-inline\">B_0/2</span>. This choice is the symmetric gauge. In vector form, with <span class=\"fl-inline\">r_\\perp</span> the distance to the axis,</p><span class=\"fl-display\">\\mathbf A=\\frac12\\mathbf B_0\\times\\mathbf r,\\quad|\\mathbf A|=\\frac12 B_0r_\\perp</span><p>A circle centered on the axis has constant tangential <span class=\"fl-inline\">A_\\varphi=B_0r_\\perp/2</span>. A potential that grows indefinitely with radius represents the idealization of an exactly uniform field extending through all space.</p>",
    "heading": "Uniform field and symmetric gauge"
   },
   {
    "body": "<p>Choose a surface <span class=\"fl-inline\">S</span> and orient its edge <span class=\"fl-inline\">\\Gamma</span> according to the right-hand rule. Wherever the potential is regular on that surface, Stokes' theorem gives</p><span class=\"fl-display\">\\oint_\\Gamma\\mathbf A\\cdot  d\\boldsymbol\\ell=\\int_S\\mathbf B\\cdot  d\\mathbf a=\\Phi_B</span><p>On a circular disk in the uniform field the symmetric gauge gives <span class=\"fl-inline\">2\\pi r(B_0r/2)=B_0\\pi r^2</span>. A smooth, single-valued added gradient integrates to zero around the rim. Changing the gauge can change how different parts of the path contribute while preserving their sum.</p><p>A path outside an ideal long solenoid can enclose flux where the particle cannot travel. The field on the path itself can vanish. Keep the two circulations distinct. The integral of <span class=\"fl-inline\">\\mathbf A</span> measures flux in webers, while the integral of <span class=\"fl-inline\">\\mathbf B</span> around a magnetostatic loop measures <span class=\"fl-inline\">\\mu_0</span> times the net linked current.</p>",
    "heading": "Circulation of the vector potential"
   },
   {
    "body": "<p><b>Question.</b> If <span class=\"fl-inline\">\\mathbf A</span> changes under a gauge transformation, must <span class=\"fl-inline\">\\mathbf B</span> change?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Let <span class=\"fl-inline\">\\mathbf A'=\\mathbf A+\\nabla\\psi</span> with <span class=\"fl-inline\">\\psi</span> smooth. Taking the curl gives</p><span class=\"fl-display\">\\mathbf B'=\\nabla\\times\\mathbf A+\\nabla\\times\\nabla\\psi</span><span class=\"fl-display\">=\\mathbf B.</span><p>The added term vanishes because the mixed partial derivatives cancel in pairs. Thus different vector potentials can describe the same magnetic field.</p>"
   },
   {
    "heading": "Worked example - Removing divergence in two steps",
    "kind": "example",
    "body": "<p>A proposed potential is <span class=\"fl-inline\">\\mathbf A=(gx,B_0x,0)</span> with constants <span class=\"fl-inline\">g</span> and <span class=\"fl-inline\">B_0</span>. Put it into the divergence-free gauge. Can a second transformation make it symmetric while keeping that gauge?</p><p><b>Solution.</b> The curl is <span class=\"fl-inline\">B_0\\hat{\\mathbf z}</span> and the divergence is <span class=\"fl-inline\">g</span>. Choose <span class=\"fl-inline\">\\psi_1=-gx^2/2</span>. Its Laplacian is <span class=\"fl-inline\">-g</span>, and its gradient removes the first component.</p><span class=\"fl-display\">\\mathbf A_1=\\mathbf A+\\nabla\\psi_1=(0,B_0x,0).</span><p>Now use <span class=\"fl-inline\">\\psi_2=-B_0xy/2</span>. This scalar has zero Laplacian. The added gradient shares the two components symmetrically.</p><span class=\"fl-display\">\\mathbf A_2=\\mathbf A_1+\\nabla\\psi_2=\\frac{B_0}{2}(-y,x,0).</span><p>Both <span class=\"fl-inline\">\\mathbf A_1</span> and <span class=\"fl-inline\">\\mathbf A_2</span> have zero divergence and the prescribed curl. This construction is local, with no decay condition at infinity.</p>"
   },
   {
    "heading": "Self-check · Which edges supply the flux?",
    "kind": "check",
    "body": "<p>Traverse the rectangle with corners <span class=\"fl-inline\">(0,0),(a,0),(a,b),(0,b)</span> in the order listed, then return to the origin. Which edges contribute to the circulation for each of the last two potentials?</p>",
    "answer": "<p>For <span class=\"fl-inline\">\\mathbf A_1</span> only the upward edge at <span class=\"fl-inline\">x=a</span> contributes, giving <span class=\"fl-inline\">B_0ab</span>. For <span class=\"fl-inline\">\\mathbf A_2</span> that edge gives <span class=\"fl-inline\">B_0ab/2</span>. Along the upper edge <span class=\"fl-inline\">A_x=-B_0b/2</span> and <span class=\"fl-inline\">x</span> decreases from <span class=\"fl-inline\">a</span> to zero, giving another <span class=\"fl-inline\">B_0ab/2</span>. Both totals equal the same positive flux for <span class=\"fl-inline\">B_0&gt;0</span>.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The vector potential of known currents",
  "page": 9,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-14T-09-16.webp\" alt=\"Current Integral · moment · current direction fixes the loop moment and field geometry\"></button><figcaption>Each steady-current volume element contributes to the vector potential at the observation point.</figcaption></figure>"
   },
   {
    "body": "<p><b>Expand the double curl first.</b> A prescribed steady current <span class=\"fl-inline\">\\mathbf j</span> in vacuum obeys <span class=\"fl-inline\">\\nabla\\times\\mathbf B=\\mu_0\\mathbf j</span>. Write <span class=\"fl-inline\">\\mathbf B=\\nabla\\times\\mathbf A</span> and use the vector identity</p><span class=\"fl-display\">\\mu_0\\mathbf j=\\nabla\\times(\\nabla\\times\\mathbf A)</span><span class=\"fl-display\">=\\nabla(\\nabla\\cdot\\mathbf A)-\\nabla^2\\mathbf A.</span><p>The first term explains why a gauge condition matters. If our initial potential has nonzero divergence, add <span class=\"fl-inline\">\\nabla\\psi</span> with <span class=\"fl-inline\">\\nabla^2\\psi=-\\nabla\\cdot\\mathbf A</span>, subject to compatible boundary data. The curl remains the same and the transformed potential has zero divergence.</p><p>In this Coulomb gauge the gradient term vanishes. Moving the minus sign to the source side gives</p><span class=\"fl-display\">\\nabla ^2\\mathbf A=-\\mu_0 \\mathbf j</span><p>This is a magnetostatic equation. With varying electric fields the displacement-current term in the curl law must also be considered.</p>",
    "heading": "From Ampère's law to a Poisson equation"
   },
   {
    "body": "<p><b>Keep the source and observation positions distinct.</b> Write <span class=\"fl-inline\">\\mathbf r'</span> for the integration point and <span class=\"fl-inline\">\\mathbf r</span> for the field point. In the free-space Poisson solution, each component is weighted by <span class=\"fl-inline\">1/(4\\pi R)</span> with <span class=\"fl-inline\">R=|\\mathbf r-\\mathbf r'|</span>. Choosing a potential that decays at infinity gives</p><span class=\"fl-display\">\\mathbf A(\\mathbf r)=\\frac{\\mu_0}{4\\pi}\\int\\frac{\\mathbf j(\\mathbf r')}{|\\mathbf r-\\mathbf r'|}\\,dV'</span><p>Each contribution points along its local current, with a scalar distance weight. Reversing all currents reverses <span class=\"fl-inline\">\\mathbf A</span> and <span class=\"fl-inline\">\\mathbf B</span>. Doubling the currents doubles both.</p><p><b>Differentiate at the observation point.</b> The vector <span class=\"fl-inline\">\\mathbf j(\\mathbf r')</span> stays fixed when <span class=\"fl-inline\">\\mathbf r</span> varies. For <span class=\"fl-inline\">\\mathbf R=\\mathbf r-\\mathbf r'</span>,</p><span class=\"fl-display\">\\nabla_{\\mathbf r}\\frac1R=-\\frac{\\mathbf R}{R^3},</span><span class=\"fl-display\">\\nabla_{\\mathbf r'}\\frac1R=+\\frac{\\mathbf R}{R^3}.</span><p>The first sign enters the curl for the magnetic field. The second is useful when integrating by parts to check the gauge. A source extending to infinity may require a reference value or a different boundary condition.</p>",
    "heading": "Source integral for a localized current"
   },
   {
    "body": "<p><b>Problem.</b> Check the dimensions of the steady-current potential <span class=\"fl-inline\">(\\mu_0/4\\pi)\\int\\mathbf j\\,dV/R</span>. How does its curl recover field units?</p><p><b>Solution.</b> Current density measures amperes per square metre. A volume factor contributes three powers of length and the inverse distance removes one, giving</p><span class=\"fl-display\">[\\mathbf j\\,dV/R]=(\\mathrm{A/m^2})\\,\\mathrm{m^3}/\\mathrm m=\\mathrm A.</span><p>The constant <span class=\"fl-inline\">\\mu_0</span> has units <span class=\"fl-inline\">\\mathrm{T\\,m/A}</span>, so the vector potential has units <span class=\"fl-inline\">\\mathrm{T\\,m}</span>. Taking its curl divides by a length to recover tesla. Integrating along a path instead gives <span class=\"fl-inline\">\\mathrm{T\\,m^2}</span>, a weber of magnetic flux.</p>",
    "heading": "Worked Example 3 - Dimensional check on the source integral",
    "kind": "example"
   },
   {
    "body": "<p>The Cartesian unit vectors are constant. The Laplacian acts separately on their coefficients, so the source equation splits into</p><span class=\"fl-display\">\\nabla ^2A_i=-\\mu_0 j_i\\quad(i=x,y,z)</span><p>Compare this with <span class=\"fl-inline\">\\nabla^2\\phi=-\\rho/\\epsilon_0</span>. A scalar solution for <span class=\"fl-inline\">\\phi</span> can supply <span class=\"fl-inline\">A_i</span> if the geometry and boundary data match and we replace <span class=\"fl-inline\">\\rho/\\epsilon_0</span> by <span class=\"fl-inline\">\\mu_0 j_i</span>. Equivalently, the formal substitution for <span class=\"fl-inline\">\\rho</span> is <span class=\"fl-inline\">j_i/c^2</span>, using <span class=\"fl-inline\">\\mu_0\\epsilon_0=1/c^2</span>. This substitution also changes the units of the unknown from volts to tesla metres.</p><p>For an axial current in a straight wire the only needed component is <span class=\"fl-inline\">A_z</span>. The radial dependence is the same logarithm that occurs for a line of charge. After solving, take the curl of the full vector potential to recover <span class=\"fl-inline\">\\mathbf B</span>.</p><p>The same shortcut can fail if the basis changes with position. For example, <span class=\"fl-inline\">\\partial_\\phi\\hat{\\boldsymbol\\phi}=-\\hat{\\mathbf r}</span> and <span class=\"fl-inline\">\\partial_\\phi^2\\hat{\\boldsymbol\\phi}=-\\hat{\\boldsymbol\\phi}</span>. Those terms survive even for an azimuthal component of constant magnitude.</p>",
    "heading": "Reusing scalar solutions in fixed Cartesian directions"
   },
   {
    "body": "<p>Take the divergence of the free-space integral. Use the observation coordinate on the left and a source derivative on the right.</p><span class=\"fl-display\">\\nabla\\cdot\\mathbf A=-\\frac{\\mu_0}{4\\pi}</span><span class=\"fl-display\">\\quad{}\\times\\int_V \\mathbf j(\\mathbf r')\\cdot\\nabla'\\frac1R\\,dV'.</span><p>Expand the divergence of <span class=\"fl-inline\">\\mathbf j/R</span> and apply the divergence theorem in source coordinates. Two terms remain.</p><span class=\"fl-display\">\\frac{4\\pi}{\\mu_0}\\nabla\\cdot\\mathbf A</span><span class=\"fl-display\">=\\int_V\\frac{\\nabla'\\cdot\\mathbf j}{R}\\,dV'</span><span class=\"fl-display\">\\quad{}-\\oint_{\\partial V}\\frac{\\mathbf j\\cdot d\\mathbf a'}{R}.</span><p>For a steady current <span class=\"fl-inline\">\\nabla'\\cdot\\mathbf j=-\\partial_t\\rho=0</span>. For a localized source we can enclose the full return path inside the boundary. No normal current then crosses the boundary, so the second term vanishes too.</p><span class=\"fl-display\">\\nabla \\cdot \\mathbf A=0\\quad\\text{when}\\quad\\nabla '\\cdot \\mathbf j=0\\text{ and boundary terms vanish}</span><p>An isolated segment carrying a prescribed current up to an endpoint can represent part of a circuit in an integral. Treating it as the whole steady source would leave net inflow at that endpoint and produce charge accumulation.</p>",
    "heading": "Why the source integral satisfies the gauge condition"
   },
   {
    "body": "<p>Two identical current distributions are superposed with every current reversed in the second. What does the magnetostatic source integral predict for the total vector potential? Could a different gauge give a nonzero potential in the same situation?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The integral is linear in current density, so the two contributions cancel in the source-integral gauge with the usual decay condition. Adding a smooth gradient <span class=\"fl-inline\">\\nabla\\chi</span> can give a nonzero potential in another gauge. Its curl is still zero, so both descriptions agree on the vanishing magnetic field.</p>"
   },
   {
    "heading": "Worked example - A current spread through a slab",
    "kind": "example",
    "body": "<p><b>Problem.</b> An infinite slab <span class=\"fl-inline\">|x|&lt;a</span> carries uniform current density <span class=\"fl-inline\">j_0\\hat{\\mathbf z}</span>. Set <span class=\"fl-inline\">\\mathbf A=A_z(x)\\hat{\\mathbf z}</span> with <span class=\"fl-inline\">A_z(0)=0</span>. Find the field inside and outside, taking the symmetric solution with no imposed background field.</p><p><b>Solution.</b> The divergence vanishes. Inside, <span class=\"fl-inline\">A_z''=-\\mu_0j_0</span>. Symmetry sets <span class=\"fl-inline\">A_z'(0)=0</span>. Integrating twice and taking the curl gives</p><span class=\"fl-display\">A_z=-\\tfrac12\\mu_0j_0x^2,\\qquad B_y=-A_z'=\\mu_0j_0x.</span><p>Outside, <span class=\"fl-inline\">A_z''=0</span>, so <span class=\"fl-inline\">B_y</span> is constant on each side. With no singular sheet current at either face, match <span class=\"fl-inline\">B_y</span> continuously at <span class=\"fl-inline\">x=\\pm a</span>.</p><span class=\"fl-display\">B_y(x)=\\mu_0j_0a\\,\\operatorname{sgn}(x),\\qquad |x|&gt;a.</span><p>The sign reverses across the midplane. The infinite slab has a nonzero field arbitrarily far away. That is why we fixed the potential at the center instead of imposing decay at infinity.</p>"
   },
   {
    "heading": "Self-check · Collapse the slab to a sheet",
    "kind": "check",
    "body": "<p>Shrink the slab thickness <span class=\"fl-inline\">2a</span> while keeping the sheet current <span class=\"fl-inline\">K=2aj_0</span> fixed. What is the field just to either side? Check the difference across the sheet.</p>",
    "answer": "<p>At fixed <span class=\"fl-inline\">K</span>, the factor <span class=\"fl-inline\">j_0a</span> stays equal to <span class=\"fl-inline\">K/2</span> even as the slab thins. The exterior solution gives</p><span class=\"fl-display\">B_y(0^+)=\\frac{\\mu_0K}{2},\\qquad B_y(0^-)=-\\frac{\\mu_0K}{2}.</span><p>The difference is <span class=\"fl-inline\">\\mu_0K</span>. A narrow rectangular Ampère loop with its normal along <span class=\"fl-inline\">+z</span> and long sides parallel to <span class=\"fl-inline\">y</span> gives the same jump.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "A straight wire",
  "page": 12,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-14T-12-15.webp\" alt=\"Straight Wire A B · I · right-hand circulation; magnitude falls with radius\"></button><figcaption>A longitudinal logarithmic vector potential curls into the circular magnetic field of a straight wire.</figcaption></figure>"
   },
   {
    "body": "<p>Consider a long, homogeneous wire of radius <span class=\"fl-inline\">a</span> carrying steady current along <span class=\"fl-inline\">+z</span>. Assume a uniform axial current density throughout its circular cross section.</p><span class=\"fl-display\">j_z=\\frac I{\\pi a^2}\\quad(r&lt;a),\\quad j_z=0\\quad(r&gt;a)</span><p>Integration gives <span class=\"fl-inline\">\\int_0^a j_z\\,2\\pi r\\,dr=I</span>, with <span class=\"fl-inline\">r=\\sqrt{x^2+y^2}</span>. A steady bulk current is compatible with a time-independent charge density. The familiar surface distribution of excess electrostatic charge does not require all the axial current to lie on the surface. Inhomogeneous conductivity or an alternating current can produce other profiles.</p><p>Take <span class=\"fl-inline\">\\mathbf A=A_z(r)\\hat{\\mathbf z}</span>. This ansatz already has <span class=\"fl-inline\">\\nabla\\cdot\\mathbf A=\\partial_z A_z=0</span>. The axial component of the Poisson equation is</p><span class=\"fl-display\">\\frac1r\\frac{d}{dr}\\left(r\\frac{dA_z}{dr}\\right)=-\\mu_0j_z(r).</span>",
    "heading": "Current distribution in a cylindrical wire"
   },
   {
    "body": "<p>Multiply the radial equation by <span class=\"fl-inline\">r</span> and integrate outward from the axis. Regularity at <span class=\"fl-inline\">r=0</span> eliminates the integration constant there.</p><span class=\"fl-display\">r A_z'(r)=-\\mu_0\\int_0^r s j_z(s)\\,ds=-\\frac{\\mu_0 I_{\\rm enc}(r)}{2\\pi}.</span><p>Inside the wire <span class=\"fl-inline\">I_{\\rm enc}=I r^2/a^2</span>. Choosing <span class=\"fl-inline\">A_z(a)</span> as the boundary value and integrating once more gives</p><span class=\"fl-display\">A_z(r)=A_z(a)+\\frac{\\mu_0 I}{4\\pi}\\left(1-\\frac{r^2}{a^2}\\right),\\qquad r\\le a.</span><p>Outside the wire <span class=\"fl-inline\">I_{\\rm enc}=I</span> is constant. The derivative is proportional to <span class=\"fl-inline\">1/r</span>, whose integral is logarithmic. With <span class=\"fl-inline\">A_z(r_0)=0</span> at a chosen exterior radius <span class=\"fl-inline\">r_0</span>,</p><span class=\"fl-display\">A_z(r)=-\\frac{\\mu_0 I}{2\\pi}\\ln\\left(\\frac r{r_0}\\right)</span><p>Setting <span class=\"fl-inline\">r=a</span> fixes the value used in the interior solution. Both the potential and its first derivative match there. Changing <span class=\"fl-inline\">r_0</span> adds a constant to both regions. An infinite wire has no finite potential of this form that vanishes at infinity. A finite circuit with a return path has different far-field behavior.</p>",
    "heading": "Deriving the logarithm by matching at the surface"
   },
   {
    "body": "<p><b>Problem.</b> A long straight wire carries current <span class=\"fl-inline\">I</span> along <span class=\"fl-inline\">+z</span>. In a translationally symmetric gauge find <span class=\"fl-inline\">A_z(r_2)-A_z(r_1)</span> at two exterior radii.</p><p><b>Solution.</b> For an axial potential the field satisfies <span class=\"fl-inline\">B_\\phi=-dA_z/dr</span>. Insert the wire field and integrate radially between the two points.</p><span class=\"fl-display\">A_z(r_2)-A_z(r_1)=-\\frac{\\mu_0 I}{2\\pi}\\int_{r_1}^{r_2}\\frac{dr}{r}.</span><p>The result is <span class=\"fl-inline\">-(\\mu_0 I/2\\pi)\\ln(r_2/r_1)</span>. The logarithm has a dimensionless argument and the arbitrary reference radius has canceled. Sending the reference all the way to infinity would give a divergent logarithm for an infinite wire. Two finite radii avoid that problem.</p>",
    "heading": "Worked Example 4 - Straight-wire vector potential difference",
    "kind": "example"
   },
   {
    "body": "<p>Compute the curl using Cartesian components to track the sign. The chain rule gives</p><span class=\"fl-display\">B_x=\\partial_y A_z=A_z'(r)\\frac yr,\\qquad B_y=-\\partial_x A_z=-A_z'(r)\\frac xr.</span><p>Thus <span class=\"fl-inline\">\\mathbf B=-A_z'(r)\\hat{\\boldsymbol\\phi}</span>, since <span class=\"fl-inline\">\\hat{\\boldsymbol\\phi}=(-y/r,x/r,0)</span>. Inserting the exterior derivative gives</p><span class=\"fl-display\">\\mathbf B=\\frac{\\mu_0I}{2\\pi r}\\hat{\\boldsymbol\\phi}</span><p>Inside, the quadratic potential gives <span class=\"fl-inline\">B_\\phi=\\mu_0Ir/(2\\pi a^2)</span>. The field starts at zero on the axis and increases linearly to the same surface value as the exterior field. For a positive current, at <span class=\"fl-inline\">x&gt;0,y=0</span> the field points along <span class=\"fl-inline\">+y</span>, checking the orientation of the curl.</p>",
    "heading": "Recovering the circular field from the curl"
   },
   {
    "body": "<p><b>Problem.</b> Differentiate <span class=\"fl-inline\">A_z=-(\\mu_0 I/2\\pi)\\ln(r/r_0)</span> to recover the field outside a long wire. The reference radius <span class=\"fl-inline\">r_0</span> is fixed.</p><p><b>Solution.</b> Increasing <span class=\"fl-inline\">r</span> reduces <span class=\"fl-inline\">A_z</span> for positive current, so the radial derivative is negative. The cylindrical curl contributes a second minus sign.</p><span class=\"fl-display\">B_\\phi=-\\frac{dA_z}{dr}=\\frac{\\mu_0 I}{2\\pi r}.</span><p>The reference radius drops out. For current along <span class=\"fl-inline\">+z</span> the field circles counterclockwise when viewed from <span class=\"fl-inline\">+z</span>. Integrating it around a circle gives <span class=\"fl-inline\">2\\pi rB_\\phi=\\mu_0 I</span>, consistent with Ampère’s law.</p>",
    "heading": "Worked Example 5 - Recover wire field",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why does an arbitrary reference radius appear in the infinite-wire potential? Does moving that radius affect the magnetic field inside the wire?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p>Replacing <span class=\"fl-inline\">r_0</span> by <span class=\"fl-inline\">r_1</span> shifts the exterior <span class=\"fl-inline\">A_z</span> by <span class=\"fl-inline\">(\\mu_0I/2\\pi)\\ln(r_1/r_0)</span>. Matching at the surface adds the same constant to the interior potential. The curl differentiates that constant to zero in both regions.</p>"
   },
   {
    "heading": "Worked example - Magnetic energy inside a solid wire",
    "kind": "example",
    "body": "<p>A long nonmagnetic wire of radius <span class=\"fl-inline\">a</span> carries a uniform direct current <span class=\"fl-inline\">I</span>. What magnetic energy is stored <b>inside the metal</b> per unit length? Does changing the radius at fixed current change this contribution?</p><p><b>Solution.</b> A shell between <span class=\"fl-inline\">r</span> and <span class=\"fl-inline\">r+dr</span> has volume <span class=\"fl-inline\">2\\pi r\\,dr</span> per unit length. Insert the interior field into the vacuum magnetic energy density, appropriate here for permeability <span class=\"fl-inline\">\\mu_0</span>.</p><span class=\"fl-display\">\\frac{U_{\\rm in}}{\\ell}=\\int_0^a\\frac{1}{2\\mu_0}\\left(\\frac{\\mu_0 I r}{2\\pi a^2}\\right)^2 2\\pi r\\,dr</span><span class=\"fl-display\">=\\frac{\\mu_0 I^2}{4\\pi a^4}\\int_0^a r^3\\,dr=\\frac{\\mu_0 I^2}{16\\pi}.</span><p>At fixed current the surface field scales as <span class=\"fl-inline\">1/a</span>. Squaring the field cancels the <span class=\"fl-inline\">a^2</span> scaling of the cross-sectional area. This independence applies to the internal contribution for the stated profile. The exterior field energy depends on the return geometry.</p>"
   },
   {
    "heading": "Self-check · Where is the energy concentrated?",
    "kind": "check",
    "body": "<p>What fraction of the internal energy lies between <span class=\"fl-inline\">r=a/2</span> and <span class=\"fl-inline\">r=a</span>? Compare the fraction of the current in the same annulus.</p>",
    "answer": "<p>The energy integrand is proportional to <span class=\"fl-inline\">r^3</span>, so the inner half-radius region contains <span class=\"fl-inline\">1/16</span> of the energy. The outer annulus contains <span class=\"fl-inline\">15/16</span>. The uniform current scales only with area and has fraction <span class=\"fl-inline\">1-(1/2)^2=3/4</span> in the outer annulus. The energy is weighted more strongly toward the surface.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "A long solenoid",
  "page": 14,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-14T-14-15.webp\" alt=\"Solenoid A B · linked current establishes axial flux and circulating potential\"></button><figcaption>A long solenoid has axial magnetic field inside and a circulating vector potential both inside and outside.</figcaption></figure>"
   },
   {
    "body": "<p>Let a long solenoid of radius <span class=\"fl-inline\">a</span> have <span class=\"fl-inline\">n</span> turns per metre and current <span class=\"fl-inline\">I</span>. A short axial length <span class=\"fl-inline\">dz</span> intersects <span class=\"fl-inline\">n\\,dz</span> turns, so the current across this cut is <span class=\"fl-inline\">nI\\,dz</span>. Dividing by the length gives a surface current in amperes per metre. For positive circulation around <span class=\"fl-inline\">z</span>,</p><span class=\"fl-display\">\\mathbf K_s=nI\\hat{\\boldsymbol\\phi}=nI(-\\sin \\phi \\hat{\\mathbf x}+\\cos \\phi \\hat{\\mathbf y})</span><p>At <span class=\"fl-inline\">\\phi=0</span> the current points along <span class=\"fl-inline\">+y</span> and at <span class=\"fl-inline\">\\phi=\\pi/2</span> it points along <span class=\"fl-inline\">-x</span>. These fixed Cartesian components can be used separately in the source integral. Replacing the winding by this sheet neglects the small axial component from helical pitch and the fields near the ends.</p>",
    "heading": "Replacing the winding by a surface current"
   },
   {
    "body": "<p>In a cylindrically symmetric gauge let <span class=\"fl-inline\">\\mathbf A=A_\\phi(r)\\hat{\\boldsymbol\\phi}</span>. The axial curl is <span class=\"fl-inline\">B_z=r^{-1}d(rA_\\phi)/dr</span>. Outside an ideal infinite solenoid it vanishes. Integrating gives <span class=\"fl-inline\">rA_\\phi=C</span>, with a constant that the exterior differential equation alone cannot fix.</p><p>A circle of radius <span class=\"fl-inline\">r&gt;a</span> links the internal flux <span class=\"fl-inline\">\\Phi_B</span>. Therefore its circulation <span class=\"fl-inline\">2\\pi C</span> must equal that flux.</p><span class=\"fl-display\">A_\\phi (r)=\\frac{\\Phi_B}{2\\pi r}\\quad(r&gt;a)</span><p>Every exterior circle has the same circulation. No smooth, single-valued gauge gradient can cancel that circulation when <span class=\"fl-inline\">\\Phi_B\\ne0</span>. This is why an exterior solution with zero magnetic field can retain information about the enclosed flux.</p>",
    "heading": "A nonzero circulation where the local field vanishes"
   },
   {
    "body": "<p>Inside the solenoid the enclosed flux increases as <span class=\"fl-inline\">B\\pi r^2</span>. Outside it remains <span class=\"fl-inline\">B\\pi a^2</span>. Divide each by the circumference of the probe circle to find</p><span class=\"fl-display\">A_\\phi (r)=\\begin{cases}Br/2,&amp;r&lt;a\\\\Ba^2/(2r),&amp;r&gt;a\\end{cases}</span><p>The two expressions agree at <span class=\"fl-inline\">r=a</span>, where the limiting value is <span class=\"fl-inline\">Ba/2</span>. A derivative need not agree across an ideal current sheet. Indeed,</p><span class=\"fl-display\">rA_\\phi=\\frac{B}{2}\\begin{cases}r^2,&amp;r&lt;a,\\\\a^2,&amp;r&gt;a,\\end{cases}</span><p>so dividing its derivative by <span class=\"fl-inline\">r</span> gives <span class=\"fl-inline\">B</span> inside and zero outside. The jump has magnitude <span class=\"fl-inline\">\\mu_0 nI</span> for the ideal solenoid. A winding of finite thickness distributes that change over a layer.</p>",
    "heading": "Joining the inside and outside potentials"
   },
   {
    "body": "<p><b>Problem.</b> An ideal, very long solenoid contains a flux of <span class=\"fl-inline\">3.0\\times10^{-4}\\,\\mathrm{Wb}</span>. In a cylindrically symmetric gauge, find <span class=\"fl-inline\">A_\\phi</span> at exterior radius <span class=\"fl-inline\">0.10\\,\\mathrm m</span>.</p><p><b>Solution.</b> The magnetic field outside is zero, but a disk bounded by this circle still cuts the interior field. The line integral around the circumference therefore equals the full flux.</p><span class=\"fl-display\">2\\pi rA_\\phi=\\Phi_B,\\qquad A_\\phi=\\frac{\\Phi_B}{2\\pi r}.</span><p>Divide the flux by <span class=\"fl-inline\">0.628\\,\\mathrm m</span> to obtain <span class=\"fl-inline\">4.77\\times10^{-4}\\,\\mathrm{T\\,m}</span>. At twice the radius the same circulation is spread over twice the length, so <span class=\"fl-inline\">A_\\phi</span> halves. This <span class=\"fl-inline\">1/r</span> variation has zero curl outside.</p>",
    "heading": "Worked Example 6 - Solenoid exterior potential",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Can <span class=\"fl-inline\">\\mathbf A</span> be nonzero throughout a region where <span class=\"fl-inline\">\\mathbf B=0</span>?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. Outside an ideal infinitely long solenoid, take <span class=\"fl-inline\">A_\\phi=\\Phi_B/(2\\pi r)</span> with <span class=\"fl-inline\">r</span> measured from the axis. The exterior curl vanishes because <span class=\"fl-inline\">rA_\\phi</span> is constant. Yet a circle enclosing the solenoid has</p><span class=\"fl-display\">\\oint\\mathbf A\\cdot d\\boldsymbol\\ell=2\\pi rA_\\phi=\\Phi_B.</span><p>Any surface spanning this circle must pass through the excluded flux region. The nonzero circulation is consistent with Stokes' theorem.</p>"
   },
   {
    "body": "<p>A cylindrical shell of radius <span class=\"fl-inline\">a</span> carries a laboratory surface charge density <span class=\"fl-inline\">\\sigma</span>. Let its signed angular velocity about <span class=\"fl-inline\">+z</span> be <span class=\"fl-inline\">\\omega</span>. In time <span class=\"fl-inline\">dt</span>, an axial line of length <span class=\"fl-inline\">\\ell</span> is crossed by the charge on a signed area <span class=\"fl-inline\">a\\omega\\,dt\\,\\ell</span>. Its current per length is therefore</p><span class=\"fl-display\">K_\\phi=\\frac{\\sigma a\\omega\\,dt\\,\\ell}{\\ell\\,dt}=\\sigma a\\omega.</span><p>The magnetic source is the same as the azimuthal sheet of a solenoid. Far from the ends of a long cylinder the signed axial field is</p><span class=\"fl-display\">B_\\mathrm{inside}=\\mu_0 \\sigma  a\\omega</span><p>A thin radial test wire rotating with the shell has local velocity <span class=\"fl-inline\">\\omega r\\hat{\\boldsymbol\\phi}</span>. The magnetic part of the force per unit charge is radial, <span class=\"fl-inline\">\\omega r B_z\\hat{\\mathbf r}</span>. In an ideal open wire, neglecting carrier inertia and contact effects, a radial electric field can develop to balance it. A stationary charged shell alone would have no such surface current. Rotation cannot be removed by one inertial boost because the velocity varies with both radius and azimuth.</p>",
    "heading": "A charged rotating cylinder"
   },
   {
    "body": "<p><b>Problem.</b> A long cylindrical shell has surface charge density <span class=\"fl-inline\">2.0\\times10^{-6}\\,\\mathrm{C/m^2}</span>, radius <span class=\"fl-inline\">0.10\\,\\mathrm m</span> and angular speed <span class=\"fl-inline\">50\\,\\mathrm{rad/s}</span>. Find the interior magnetic field far from the ends.</p><p><b>Solution.</b> Charge on the surface moves at <span class=\"fl-inline\">a\\omega=5.0\\,\\mathrm{m/s}</span>. In one second a strip of this width crosses an axial line. Multiplying the speed by the surface charge density gives the azimuthal current per unit length.</p><span class=\"fl-display\">K=\\sigma a\\omega=1.0\\times10^{-5}\\,\\mathrm{A/m}.</span><p>Treat the current sheet like a long solenoid. A rectangular Amperian loop with one long side inside and one outside gives <span class=\"fl-inline\">B_{\\rm in}=\\mu_0K\\simeq1.26\\times10^{-11}\\,\\mathrm T</span> when the exterior field is negligible. The field points along the angular velocity for positive charge. Its tiny magnitude makes rotation difficult to detect this way.</p>",
    "heading": "Worked Example 7 - Rotating charged cylinder",
    "kind": "example"
   },
   {
    "heading": "Worked example - Reversing the rotation of the charged shell",
    "kind": "example",
    "body": "<p>Let a radial wire extend from the axis to the inner surface at <span class=\"fl-inline\">r=a</span>. In the ideal open-wire approximation, find the potential of the rim relative to the center due to the motional contribution. If both shell and wire reverse rotation, does the sign reverse?</p><p><b>Solution.</b> In steady rotation the balancing field in the wire is <span class=\"fl-inline\">E_r=-\\omega r B_z</span>. Integrate with the voltage sign <span class=\"fl-inline\">\\Delta V=V(a)-V(0)</span>.</p><span class=\"fl-display\">\\Delta V=-\\int_0^a E_r\\,dr=\\frac12\\omega B_za^2.</span><p>Here the shell itself supplies <span class=\"fl-inline\">B_z=\\mu_0\\sigma a\\omega</span>. Substitution gives</p><span class=\"fl-display\">\\Delta V=\\frac12\\mu_0\\sigma a^3\\omega^2.</span><p>Reversing rotation reverses both the wire velocity and the magnetic field. The two signs cancel, so the voltage retains its sign. Reversing the charge density alone changes the voltage sign. This calculation compares steady states and excludes the induced fields during the reversal.</p>"
   },
   {
    "heading": "Self-check · Replace the shell field",
    "kind": "check",
    "body": "<p>Remove the charged shell and apply a fixed axial magnetic field from a stationary external coil. How does the motional voltage of the same rotating wire respond to a reversal now?</p>",
    "answer": "<p>The externally maintained <span class=\"fl-inline\">B_z</span> stays fixed. The formula <span class=\"fl-inline\">\\Delta V=\\omega B_za^2/2</span> now contains only one factor that reverses. The voltage reverses with <span class=\"fl-inline\">\\omega</span>. This is why the source of the magnetic field must be specified in a rotation test.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The field of a small loop; the magnetic dipole",
  "page": 17,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-14T-17-13.webp\" alt=\"Dipole Loop · moment · current direction fixes the loop moment and field geometry\"></button><figcaption>Far from a small loop, current times area defines a magnetic moment and a dipole field.</figcaption></figure>"
   },
   {
    "body": "<p>Take the origin within a planar loop of size <span class=\"fl-inline\">a</span> and put the observation point at <span class=\"fl-inline\">\\mathbf R</span> with <span class=\"fl-inline\">R\\gg a</span>. For a source element at <span class=\"fl-inline\">\\mathbf r'</span> expand the inverse distance to first order in the size of the loop.</p><span class=\"fl-display\">\\frac1{|\\mathbf R-\\mathbf r'|}=\\frac1R+\\frac{\\hat{\\mathbf R}\\cdot\\mathbf r'}{R^2}+O\\!\\left(\\frac{a^2}{R^3}\\right).</span><p>In the potential integral the <span class=\"fl-inline\">1/R</span> term multiplies <span class=\"fl-inline\">\\oint d\\boldsymbol\\ell'=\\mathbf0</span>. Opposite directed displacements cancel over the complete circuit. The next term weights each segment by its position, which leaves information about the area enclosed.</p><span class=\"fl-display\">\\mathbf A_\\mathrm{far}\\propto\\frac{\\boldsymbol\\mu\\times\\hat{\\mathbf R}}{R^2}</span><p>For a loop with nonzero magnetic moment the leading potential falls as <span class=\"fl-inline\">1/R^2</span> in this source-integral gauge. Its curl adds another inverse length. A rectangle and a circle with the same current and oriented area have the same leading field. Differences in shape enter at higher order.</p>",
    "heading": "Expanding the field of a small closed loop"
   },
   {
    "body": "<p>Orient the loop according to its current. The area vector follows by summing the signed triangular areas swept by the radius vector.</p><span class=\"fl-display\">\\mathbf S=\\frac12\\oint\\mathbf r'\\times d\\boldsymbol\\ell'.</span><p>For a planar loop it points along the chosen normal. For a rectangle its magnitude is the product of the sides, while for a circle of radius <span class=\"fl-inline\">a</span> it is <span class=\"fl-inline\">\\pi a^2</span>. The magnetic dipole moment is</p><span class=\"fl-display\">\\boldsymbol\\mu=I\\mathbf S,\\quad|\\boldsymbol\\mu|=I(\\text{loop area})</span><p>Its unit is <span class=\"fl-inline\">\\mathrm{A\\,m^2}</span>. A shift of the origin adds a constant crossed with <span class=\"fl-inline\">\\oint d\\boldsymbol\\ell'</span>, which vanishes. For localized steady volume currents the corresponding expression is <span class=\"fl-inline\">\\boldsymbol\\mu=\\tfrac12\\int\\mathbf r'\\times\\mathbf j(\\mathbf r')\\,dV'</span>.</p>",
    "heading": "Turning the line integral into a magnetic moment"
   },
   {
    "body": "<p><b>Problem.</b> A circular loop of radius <span class=\"fl-inline\">0.050\\,\\mathrm m</span> carries <span class=\"fl-inline\">2.0\\,\\mathrm A</span>. Find its magnetic moment.</p><p><b>Solution.</b> The oriented area has magnitude <span class=\"fl-inline\">\\pi a^2=7.85\\times10^{-3}\\,\\mathrm{m^2}</span>. Curl the fingers of your right hand with the current to identify its normal <span class=\"fl-inline\">\\hat{\\mathbf n}</span>. For one turn,</p><span class=\"fl-display\">\\boldsymbol\\mu=I\\pi a^2\\hat{\\mathbf n}=(1.57\\times10^{-2}\\,\\mathrm{A\\,m^2})\\hat{\\mathbf n}.</span><p>Viewed from the side where the current is counterclockwise, the moment points toward you. Doubling the radius at fixed current would quadruple the moment.</p>",
    "heading": "Worked Example 8 - Loop magnetic moment",
    "kind": "example"
   },
   {
    "body": "<p>Take the cross product of the area integral with the constant direction <span class=\"fl-inline\">\\hat{\\mathbf R}</span>. The vector triple-product identity gives</p><span class=\"fl-display\">2\\mathbf S\\times\\hat{\\mathbf R}=\\oint\\!\\left[(\\mathbf r'\\cdot\\hat{\\mathbf R})\\,d\\boldsymbol\\ell'-\\mathbf r'(\\hat{\\mathbf R}\\cdot d\\boldsymbol\\ell')\\right].</span><p>The integral of <span class=\"fl-inline\">d[\\mathbf r'(\\hat{\\mathbf R}\\cdot\\mathbf r')]</span> around a closed path is zero. By the product rule, the two integrals inside the difference above are negatives of one another. Consequently</p><span class=\"fl-display\">\\oint(\\hat{\\mathbf R}\\cdot\\mathbf r')\\,d\\boldsymbol\\ell'=\\mathbf S\\times\\hat{\\mathbf R}.</span><p>Insert this result in the first surviving term of the distance expansion and multiply by <span class=\"fl-inline\">\\mu_0 I/(4\\pi)</span>. The dipole contribution is</p><span class=\"fl-display\">\\mathbf A(\\mathbf R)=\\frac{\\mu_0}{4\\pi}\\frac{\\boldsymbol\\mu\\times\\mathbf R}{R^3}</span><p>Its magnitude is <span class=\"fl-inline\">\\mu_0|\\boldsymbol\\mu|\\sin\\theta/(4\\pi R^2)</span> for angle <span class=\"fl-inline\">\\theta</span> from the moment. It vanishes on the dipole axis, but its transverse derivatives there need not vanish.</p>",
    "heading": "Recovering the coefficient and orientation of the dipole potential"
   },
   {
    "body": "<p>Let <span class=\"fl-inline\">\\mathbf f=\\mathbf R/R^3</span>. Outside the origin, <span class=\"fl-inline\">\\nabla\\cdot\\mathbf f=0</span>. Since the moment is constant, the curl of <span class=\"fl-inline\">\\boldsymbol\\mu\\times\\mathbf f</span> reduces to <span class=\"fl-inline\">-(\\boldsymbol\\mu\\cdot\\nabla)\\mathbf f</span>. Apply the derivative to the numerator and then the inverse cube.</p><span class=\"fl-display\">(\\boldsymbol\\mu\\cdot\\nabla)\\frac{\\mathbf R}{R^3}=\\frac{\\boldsymbol\\mu}{R^3}-\\frac{3\\mathbf R(\\boldsymbol\\mu\\cdot\\mathbf R)}{R^5}.</span><p>Restoring the prefactor and the minus sign gives the exterior dipole field</p><span class=\"fl-display\">\\mathbf B(\\mathbf R)=\\frac{\\mu_0 }{4\\pi R^3}[3(\\boldsymbol\\mu\\cdot \\hat{\\mathbf R})\\hat{\\mathbf R}-\\boldsymbol\\mu]</span><p>On the axis the first term in the brackets contributes <span class=\"fl-inline\">3\\boldsymbol\\mu</span>. In the equatorial plane it vanishes. This produces the same angular pattern as an electric dipole in a source-free region. The magnetic source here is a current loop. The expansion is unreliable within the region occupied by the actual loop.</p>",
    "heading": "Taking the curl of the dipole potential"
   },
   {
    "body": "<p><b>Problem.</b> A small loop has moment <span class=\"fl-inline\">\\boldsymbol\\mu=\\mu\\hat{\\mathbf z}</span>. Find the far field on the axis at distance <span class=\"fl-inline\">R</span>.</p><p><b>Solution.</b> On the positive axis, <span class=\"fl-inline\">\\boldsymbol\\mu\\cdot\\hat{\\mathbf R}=\\mu</span>. Substitution into the dipole field law leaves <span class=\"fl-inline\">3\\boldsymbol\\mu-\\boldsymbol\\mu</span>.</p><span class=\"fl-display\">\\mathbf B_{\\rm axis}=\\frac{\\mu_0}{4\\pi R^3}(2\\boldsymbol\\mu)=\\frac{\\mu_0\\boldsymbol\\mu}{2\\pi R^3}.</span><p>On the negative axis the scalar projection and unit vector both reverse. The product is unchanged, so the field at both ends points along the moment.</p>",
    "heading": "Worked Example 9 - Dipole axis field",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> At that same large radius, find the field in the plane perpendicular to <span class=\"fl-inline\">\\boldsymbol\\mu</span> through the loop center.</p><p><b>Solution.</b> On this plane the projection <span class=\"fl-inline\">\\boldsymbol\\mu\\cdot\\hat{\\mathbf R}</span> is zero. Only the second vector in the dipole law survives.</p><span class=\"fl-display\">\\mathbf B_{\\rm eq}=-\\frac{\\mu_0\\boldsymbol\\mu}{4\\pi R^3}.</span><p>Relative to the axial field its magnitude is half as large and its direction is reversed. This return field is consistent with magnetic flux lines closing around the current loop.</p>",
    "heading": "Worked Example 10 - Dipole equatorial field",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An observation point moves from <span class=\"fl-inline\">R</span> to <span class=\"fl-inline\">2R</span> along a fixed direction far from a small current loop. How do the dipole potential and magnetic field scale?</p><p><b>Solution.</b> Use the usual localized-current gauge. Each part of the loop has a leading potential proportional to <span class=\"fl-inline\">1/R</span>, but these leading terms sum to zero because the directed wire lengths form a closed polygon. The first surviving term is proportional to <span class=\"fl-inline\">\\boldsymbol\\mu\\times\\hat{\\mathbf R}/R^2</span>.</p><span class=\"fl-display\">\\mathbf A(2R)=\\tfrac14\\mathbf A(R),\\qquad \\mathbf B(2R)=\\tfrac18\\mathbf B(R).</span><p>The curl adds an inverse length, giving a dipole field proportional to <span class=\"fl-inline\">1/R^3</span>. These factors compare the leading far-field terms. Along the dipole axis the azimuthal potential is zero at both points.</p>",
    "heading": "Worked Example 11 - Far-field scaling",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> What makes a small loop a dipole rather than a monopole far away?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The position-independent <span class=\"fl-inline\">1/R</span> term in the potential multiplies the vector sum of the directed wire elements. That sum vanishes on a closed path. The next term contains the oriented area, giving the dipole moment <span class=\"fl-inline\">I\\mathbf S</span> and a field proportional to <span class=\"fl-inline\">1/R^3</span> when that moment is nonzero.</p>"
   },
   {
    "body": "<p><b>Question.</b> If <span class=\"fl-inline\">\\mathbf A</span> vanishes on the axis of a magnetic dipole, must <span class=\"fl-inline\">\\mathbf B</span> also vanish there?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. For a moment <span class=\"fl-inline\">\\mu\\hat{\\mathbf z}</span> in the dipole approximation, fix <span class=\"fl-inline\">z\\ne0</span> and let <span class=\"fl-inline\">s</span> be the cylindrical distance to the axis. At small <span class=\"fl-inline\">s</span>, <span class=\"fl-inline\">A_\\phi\\simeq C s</span> with <span class=\"fl-inline\">C=\\mu_0\\mu/(4\\pi|z|^3)</span>. The cylindrical curl gives</p><span class=\"fl-display\">B_z=\\frac1s\\frac{\\partial(s A_\\phi)}{\\partial s}\\ \\longrightarrow\\ 2C.</span><p>The potential tends to zero while the axial field approaches <span class=\"fl-inline\">\\mu_0\\mu/(2\\pi |z|^3)</span>. It is the slope away from the axis that survives.</p>"
   },
   {
    "heading": "Self-check · A direction where one component vanishes",
    "kind": "check",
    "body": "<p>At what polar angle between <span class=\"fl-inline\">0^\\circ</span> and <span class=\"fl-inline\">90^\\circ</span> does the <b>axial component</b> of the dipole field vanish for <span class=\"fl-inline\">\\boldsymbol\\mu=\\mu\\hat{\\mathbf z}</span>? Is the full field zero there?</p>",
    "answer": "<p>Project the field on <span class=\"fl-inline\">\\hat{\\mathbf z}</span>. The result is proportional to <span class=\"fl-inline\">3\\cos^2\\theta-1</span>, so <span class=\"fl-inline\">\\cos\\theta=1/\\sqrt3</span> and <span class=\"fl-inline\">\\theta\\simeq54.7^\\circ</span>. The transverse component is proportional to <span class=\"fl-inline\">3\\sin\\theta\\cos\\theta=\\sqrt2</span>. Thus the field is transverse to the dipole axis at that location and its magnitude remains nonzero.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "The vector potential of a circuit",
  "page": 20,
  "groups": [
   {
    "body": "<p>How does the volume-current integral reduce for a fine wire? Across a narrow wire, <b><i>j</i></b> <i>dV</i> integrates to current times a directed line element, converting a three-dimensional source integral into a circuit line integral.</p><p><b>Derivation route.</b> Write <i>dV=S dℓ</i>, take <b><i>j</i></b> tangent and approximately uniform across the section, and use <i>I=jS</i>. The central relation is</p><span class=\"fl-display\">\\mathbf A(\\mathbf r)=\\frac{\\mu_0I}{4\\pi}\\oint_C\\frac{d\\boldsymbol\\ell'}{|\\mathbf r-\\mathbf r'|}</span><p><b>Physical meaning.</b> Every element contributes in the current direction, weighted by inverse distance. Closed-circuit geometry automatically enforces a steady return path.</p><p><b>Evidence and verification.</b> For multiple branches, sum line integrals with each branch's signed current; current continuity holds at junctions.</p><p><b>Model boundary.</b> Wire radius must be small compared with geometric length scales and the observation point must not require resolving the cross-section. <b>Reasoning hazard:</b> Replacing <b><i>j</i></b> <i>dV</i> by <i>I dℓ</i> without the directed vector loses cancellation between differently oriented segments.</p>",
    "heading": "Thin-wire circuit reduction"
   },
   {
    "body": "<p>When is the vector-potential circuit integral especially useful? It is often simpler than a direct field integral because it lacks a cross product and reuses known scalar-potential integrals. Symmetry or known electrostatic analogs can reduce work before differentiating.</p><p><b>Derivation route.</b> Inspect source geometry, select components that vanish by symmetry, evaluate <b><i>A</i></b>, and then curl only the nonzero components. The central relation is</p><span class=\"fl-display\">\\text{current geometry}\\longrightarrow\\mathbf A\\longrightarrow\\mathbf B=\\nabla \\times\\mathbf A</span><p><b>Physical meaning.</b> Potential-first and field-first routes are equivalent; the best route is the one with the simplest integrand and cleanest checks.</p><p><b>Evidence and verification.</b> The straight-wire logarithm and small-loop dipole follow naturally from familiar electrostatic potentials.</p><p><b>Model boundary.</b> Near singular thin wires, both representations need a finite-radius interpretation for local self-fields. <b>Reasoning hazard:</b> Assuming potential-first is always shorter can obscure cases where Biot-Savart symmetry gives the field immediately.</p>",
    "heading": "Choosing between direct integration and analogy"
   },
   {
    "body": "<p>A thin circuit contains a straight section from <span class=\"fl-inline\">z=-L</span> to <span class=\"fl-inline\">z=L</span> carrying current <span class=\"fl-inline\">I</span> toward positive <span class=\"fl-inline\">z</span>. Find its contribution to the source-integral vector potential at <span class=\"fl-inline\">(s,0,0)</span>, where <span class=\"fl-inline\">s&gt;0</span>. Leave the return path for a separate sum.</p><p>Every directed element points along <span class=\"fl-inline\">z</span>, and an element at height <span class=\"fl-inline\">z</span> lies a distance <span class=\"fl-inline\">\\sqrt{s^2+z^2}</span> away. Symmetry doubles the upper half of the integral.</p><span class=\"fl-display\">A_z^{\\rm segment}=\\frac{\\mu_0 I}{2\\pi}\\int_0^L\\frac{dz}{\\sqrt{s^2+z^2}}.</span><p>Set <span class=\"fl-inline\">z=s\\sinh u</span>. The factor <span class=\"fl-inline\">s\\cosh u</span> in the differential cancels the square root, so the integral equals its upper limit.</p><span class=\"fl-display\">A_z^{\\rm segment}=\\frac{\\mu_0I}{2\\pi}\\operatorname{arsinh}(L/s).</span><p>For <span class=\"fl-inline\">s\\gg L</span>, this approaches <span class=\"fl-inline\">\\mu_0I(2L)/(4\\pi s)</span>. That leading contribution cancels when all parts of the closed loop are added, because the directed lengths around a loop sum to zero.</p>",
    "heading": "Worked example - A straight part of a closed circuit",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Can a short isolated current element exist as an exact magnetostatic source?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Steady current must form a complete circuit or include a return path; an isolated element is only a contribution within that full source.</p>"
   }
  ]
 },
 {
  "id": "7",
  "title": "The law of Biot and Savart",
  "page": 21,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-14T-21-13.webp\" alt=\"Biot Savart Geometry · moment · current direction fixes the loop moment and field geometry\"></button><figcaption>Biot-Savart geometry uses a directed current element crossed with the source-to-field displacement.</figcaption></figure>"
   },
   {
    "body": "<p>How is magnetic field obtained directly from known steady current? Take the observation-coordinate curl of the vector-potential integral. Only the inverse-distance kernel varies with observation position, producing a cross product with the source-to-observer unit vector.</p><p><b>Derivation route.</b> Move the curl inside the integral, use ∇ <i>(1/R)=-</i> <span class=\"fl-inline\">\\hat{\\mathbf{R}}</span><i>/R<sup>2</sup></i>, and preserve cross-product order. The central relation is</p><span class=\"fl-display\">\\mathbf B(\\mathbf r)=\\frac{\\mu_0}{4\\pi}\\int\\frac{\\mathbf j(\\mathbf r')\\times\\hat{\\mathbf R}}{R^2}\\,dV'</span><p><b>Physical meaning.</b> A current element contributes perpendicular to both current direction and displacement toward the observation point, with inverse-square kernel before integration.</p><p><b>Evidence and verification.</b> For a thin circuit, replace <b><i>j</i></b> <i>dV</i> by <i>I d</i> <b><i>ℓ</i></b> <i>'</i>, recovering standard Biot-Savart form.</p><p><b>Model boundary.</b> This instantaneous-looking form is magnetostatic; time-dependent sources require retardation and additional terms. <b>Reasoning hazard:</b> Using <span class=\"fl-inline\">\\hat{\\mathbf{R}}</span><i>×</i> <b><i>j</i></b> instead of <b><i>j</i></b> <i>×</i> <span class=\"fl-inline\">\\hat{\\mathbf{R}}</span> reverses the field.</p>",
    "heading": "Deriving the Biot-Savart law"
   },
   {
    "body": "<p>What contribution comes from one directed circuit element? For a fine wire, field contribution is proportional to <i>I d</i> <b><i>ℓ</i></b> <i>'×</i> <span class=\"fl-inline\">\\hat{\\mathbf{R}}</span><i>/R<sup>2</sup></i>, so only the element component perpendicular to the source-observer line contributes.</p><p><b>Derivation route.</b> Define <b><i>R</i></b> <i>=</i> <b><i>r</i></b> <i>-</i> <b><i>r</i></b> <i>'</i> from source to observation point and apply the cross product. The central relation is</p><span class=\"fl-display\">d\\mathbf B=\\frac{\\mu_0I}{4\\pi}\\frac{d\\boldsymbol\\ell'\\times\\hat{\\mathbf R}}{R^2}</span><p><b>Physical meaning.</b> The magnitude is <i>μ<sub>0</sub>I dℓ'sinθ/(4π R<sup>2</sup>)</i>. Collinear elements contribute zero at that observation point.</p><p><b>Evidence and verification.</b> At the center of a circular loop, all contributions point along the same axis and add to <i>B=μ<sub>0</sub>I/(2a)</i>.</p><p><b>Model boundary.</b> The differential element is not an isolated physical steady current; the integral must include the complete circuit or an explicitly justified local approximation. <b>Reasoning hazard:</b> Reversing the displacement direction without also tracking the cross-product sign produces an incorrect field orientation.</p>",
    "heading": "Thin-wire Biot-Savart geometry"
   },
   {
    "body": "<p><b>Problem.</b> A current element points along <span class=\"fl-inline\">+x</span>. The observation point lies along <span class=\"fl-inline\">+y</span> from it. Find the direction of its contribution to <span class=\"fl-inline\">\\mathbf B</span>.</p><p><b>Solution.</b> First draw the arrow from the element to the observation point. The law uses the current direction as the first factor and the unit displacement as the second.</p><span class=\"fl-display\">d\\boldsymbol\\ell\\times\\hat{\\mathbf R}=d\\ell\\,\\hat{\\mathbf x}\\times\\hat{\\mathbf y}=d\\ell\\,\\hat{\\mathbf z}.</span><p>The contribution points along <span class=\"fl-inline\">+z</span>. Reversing the current or reflecting the observation point to the opposite side reverses the field. Reversing both restores it.</p>",
    "heading": "Worked Example 12 - Circuit contribution direction",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Derive the field at the center of a circular loop of radius <i>a</i>.</p><p><b>Solution.</b> Every element of the circular wire is the same distance <span class=\"fl-inline\">a</span> from the center. The tangent is perpendicular to the inward radius. Moving around the loop rotates both vectors together, leaving their cross product along one fixed normal.</p><span class=\"fl-display\">B=\\frac{\\mu_0 I}{4\\pi a^2}\\oint d\\ell=\\frac{\\mu_0 I}{4\\pi a^2}(2\\pi a)=\\frac{\\mu_0 I}{2a}.</span><p>Seen from positive <span class=\"fl-inline\">z</span>, counterclockwise current gives a field along positive <span class=\"fl-inline\">z</span>. Doubling the radius doubles the contributing length but quarters the field per unit length, so the net field halves.</p>",
    "heading": "Worked Example 13 - Circular-loop center",
    "kind": "example"
   },
   {
    "body": "<p>Why keep vector potential if Biot-Savart gives magnetic field directly? The vector-potential integral has no cross product, often maps to familiar scalar integrals, and connects naturally to advanced mechanics, relativity, and quantum phase. Biot-Savart can be faster when field-direction symmetry is strong.</p><p><b>Derivation route.</b> Compare the algebraic structure of the two integrals and the derivatives required after integration. The central relation is</p><span class=\"fl-display\">\\mathbf A\\colon\\frac{\\mathbf j}R\\quad\\text{versus}\\quad\\mathbf B\\colon\\frac{\\mathbf j\\times\\hat{\\mathbf R}}{R^2}</span><p><b>Physical meaning.</b> These are complementary representations, not competing physical theories. Agreement of both routes is a valuable verification.</p><p><b>Evidence and verification.</b> For a long wire, <i>A<sub>z</sub></i> is a simple logarithm; for a circular loop center, Biot-Savart adds aligned contributions immediately.</p><p><b>Model boundary.</b> Gauge freedom affects <b><i>A</i></b>, while measurable magnetic field is gauge invariant; later quantum phenomena make potential integrals operationally significant. <b>Reasoning hazard:</b> Dismissing vector potential as merely redundant misses both its computational advantages and its role in broader physical formulations.</p>",
    "heading": "Potential-first versus field-first methods"
   },
   {
    "body": "<p><b>Problem.</b> Which method is quickest for the field outside a long straight wire and for the field at the center of a circular loop? Explain the difference.</p><p><b>Solution.</b> For the wire, symmetry makes the field tangent to a concentric circle with the same magnitude everywhere on it. Ampère’s law then gives <span class=\"fl-inline\">2\\pi rB=\\mu_0 I</span> in one step. Differentiating the logarithmic axial potential gives the same result.</p><p>At the loop center the advantage is in the <b>source</b> integral. Each wire element is perpendicular to its displacement to the center. All distances are <span class=\"fl-inline\">a</span> and all contributions point along one normal, so Biot–Savart gives</p><span class=\"fl-display\">B=\\frac{\\mu_0 I}{4\\pi a^2}(2\\pi a)=\\frac{\\mu_0 I}{2a}.</span><p>Ampère’s law still holds for the loop, but the symmetry does not supply a convenient closed path on which the field through the center stays tangent and constant.</p>",
    "heading": "Worked Example 14 - Method selection",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Which way does the Biot-Savart displacement point?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Use <b><i>R</i></b> <i>=</i> <b><i>r</i></b> <i>-</i> <b><i>r</i></b> <i>'</i>, from source element to observation point, with <i>d</i> <b><i>ℓ</i></b> <i>'×</i> <span class=\"fl-inline\">\\hat{\\mathbf{R}}</span>.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 25,
  "groups": [
   {
    "body": "<ul><li>A divergence-free magnetic field can be written as <b><i>B</i></b> <i>=</i> ∇ <i>×</i> <b><i>A</i></b>.</li><li>Gauge-related potentials <b><i>A</i></b> <i>+</i> ∇ <i>ψ</i> produce the same magnetic field.</li><li>The magnetostatic divergence-free gauge reduces the source equation to ∇ <i><sup>2</sup></i> <b><i>A</i></b> <i>=-μ<sub>0</sub></i> <b><i>j</i></b>.</li><li>Known currents generate <b><i>A</i></b> <i>=(μ<sub>0</sub>/4π)∫</i> <b><i>j</i></b> <i>/R dV'</i>.</li><li>Vector-potential circulation equals enclosed magnetic flux.</li><li>A uniform field admits the symmetric gauge <b><i>A</i></b> <i>=½</i> <b><i>B</i></b> <i>×</i> <b><i>r</i></b>.</li><li>A long straight wire has logarithmic <i>A<sub>z</sub></i> and circular <i>B=μ<sub>0</sub>I/(2π r)</i>.</li><li>An ideal solenoid has <i>A<sub>φ</sub>=Br/2</i> inside and <i>A<sub>φ</sub>=Ba<sup>2</sup>/(2r)</i> outside.</li><li>A rotating charged cylinder is a solenoidal surface current, but its rotating frame is noninertial.</li><li>A small loop has moment <b><i>μ</i></b> <i>=I</i> <b><i>S</i></b>, dipole potential proportional to <i>1/R<sup>2</sup></i>, and dipole field proportional to <i>1/R<sup>3</sup></i>.</li><li>A thin circuit has <b><i>A</i></b> <i>=(μ<sub>0</sub>I/4π)∮ d</i> <b><i>ℓ</i></b> <i>'/R</i>.</li><li>Curling the potential integral yields Biot-Savart with <i>d</i> <b><i>ℓ</i></b> <i>'×</i> <span class=\"fl-inline\">\\hat{\\mathbf{R}}</span>.</li></ul><p><b>Checking a vector potential.</b> Use the source symmetry to choose convenient coordinates and state the gauge. Take the curl, test its units and compare the field direction after current reversal. If the flux is known independently, compare it with the loop integral of <span class=\"fl-inline\">\\mathbf A</span> using the same orientation. A smooth single-valued gauge function changes <span class=\"fl-inline\">\\mathbf A</span> by a gradient whose closed integral vanishes. Altering a field or a measurable circulation requires more than a change of gauge.</p>",
    "heading": "Chapter summary"
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf B=\\nabla \\times\\mathbf A,\\quad\\mathbf A'=\\mathbf A+\\nabla \\psi,\\quad\\nabla \\cdot \\mathbf A=0</span><span class=\"fl-display\">\\oint_\\Gamma\\mathbf A\\cdot  d\\boldsymbol\\ell=\\Phi_B,\\quad\\mathbf A_\\mathrm{uniform}=\\frac12\\mathbf B_0\\times\\mathbf r</span><span class=\"fl-display\">\\nabla ^2\\mathbf A=-\\mu_0 \\mathbf j,\\quad\\mathbf A(\\mathbf r)=\\frac{\\mu_0}{4\\pi}\\int\\frac{\\mathbf j(\\mathbf r')}R\\,dV'</span><span class=\"fl-display\">A_{z,\\mathrm{wire}}=-\\frac{\\mu_0 I}{2\\pi}\\ln\\left(\\frac r{r_0}\\right),\\quad B_\\mathrm{wire}=\\frac{\\mu_0I}{2\\pi r}</span><span class=\"fl-display\">A_{\\phi ,\\mathrm{solenoid}}=\\begin{cases}Br/2,&amp;r&lt;a\\\\Ba^2/(2r),&amp;r&gt;a\\end{cases}</span><span class=\"fl-display\">\\boldsymbol\\mu=I\\mathbf S,\\quad\\mathbf A_\\mathrm{dip}=\\frac{\\mu_0}{4\\pi}\\frac{\\boldsymbol\\mu\\times\\mathbf R}{R^3}</span><span class=\"fl-display\">\\mathbf B_\\mathrm{dip}=\\frac{\\mu_0 }{4\\pi R^3}[3(\\boldsymbol\\mu\\cdot \\hat{\\mathbf R})\\hat{\\mathbf R}-\\boldsymbol\\mu]</span><span class=\"fl-display\">\\mathbf A_\\mathrm{circuit}=\\frac{\\mu_0I}{4\\pi}\\oint\\frac{d\\boldsymbol\\ell'}{R},\\quad\\mathbf B=\\frac{\\mu_0I}{4\\pi}\\oint\\frac{d\\boldsymbol\\ell'\\times\\hat{\\mathbf R}}{R^2}</span>",
    "heading": "Formula sheet"
   },
   {
    "body": "<p><b>Biot-Savart law:</b> Direct magnetostatic integral from current to magnetic field. <b>Circuit integral:</b> A line integral over a complete thin-wire current path. <b>Coulomb Green function:</b> The inverse-distance kernel solving three-dimensional Poisson equations. <b>Dipole approximation:</b> Leading far-field term of a localized source after lower moments cancel. <b>Gauge condition:</b> A convention selecting one vector potential from gauge-equivalent representatives. <b>Gauge</b> <b>transformation:</b> Addition of a scalar gradient to vector potential without changing magnetic field. <b>Magnetic dipole</b> <b>moment:</b> Current times oriented loop area. <b>Magnetic flux:</b> Surface integral of normal magnetic field. <b>Source-observer</b> <b>vector:</b> Displacement from source element to field point. <b>Surface-current density:</b> Current per transverse length flowing on a sheet. <b>Vector potential:</b> Field whose curl is magnetic field. <b>Vector Poisson equation:</b> Componentwise equation ∇ <i><sup>2</sup></i></p><p><b><i>A</i></b> <i>=-μ<sub>0</sub></i> <b><i>j</i></b>.</p>",
    "heading": "Glossary"
   }
  ]
 }
]);
