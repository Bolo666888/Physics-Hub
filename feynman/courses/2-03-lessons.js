Feynman.add('2-03', 'lessons', [
 {
  "id": "1",
  "title": "Vector integrals; the line integral of ∇ψ",
  "page": 4,
  "groups": [
   {
    "body": "<p>Imagine sliding a bead along a curved wire. The same path enters two different measurements. To find the wire’s mass, multiply the mass per length at each point by the small length there and add. Turning the wire around leaves the mass unchanged. To find work done on the bead, multiply the force along the wire by the signed displacement. Pulling against the motion counts as negative work.</p><p>The two integrals use the unsigned length <span class=\"fl-inline\">ds</span> and the directed displacement <span class=\"fl-inline\">d\\mathbf r</span>, respectively. This distinction determines whether reversing the trip matters.</p>"
   },
   {
    "heading": "From a sum over segments to a line integral",
    "kind": "part",
    "body": "<p>Break the path into short directed chords <span class=\"fl-inline\">\\Delta\\mathbf r_i</span>. A field nearly constant along one chord contributes <span class=\"fl-inline\">\\mathbf A_i\\cdot\\Delta\\mathbf r_i</span>. As the chords become shorter, the sum approaches the line integral. Components perpendicular to the local tangent drop out at every step.</p>"
   },
   {
    "body": "<p>Choose <span class=\"fl-inline\">\\mathbf r(u)</span> with <span class=\"fl-inline\">\\mathbf r(a)=P</span> and <span class=\"fl-inline\">\\mathbf r(b)=Q</span>. The tangent is <span class=\"fl-inline\">\\mathbf r'(u)</span>, whose magnitude accounts for the length covered per unit parameter. The two measurements become</p><span class=\"fl-display\">\\int_C f\\,ds=\\int_a^b f(\\mathbf r(u))\\,|\\mathbf r'(u)|\\,du,</span><span class=\"fl-display\">\\int_C\\mathbf A\\cdot d\\mathbf r=\\int_a^b\\mathbf A(\\mathbf r(u))\\cdot\\mathbf r'(u)\\,du.</span><p>A faster parameterization gives a larger tangent over a shorter parameter interval, leaving the integral unchanged. Traversing the path backward reverses the tangent, so only the directed integral changes sign.</p>",
    "heading": "Following a path with one parameter"
   },
   {
    "body": "<p>When <span class=\"fl-inline\">\\mathbf A=\\nabla\\psi</span> for a smooth, single-valued scalar on the path, the chain rule converts the dot product into an ordinary derivative.</p><span class=\"fl-display\">\\nabla\\psi(\\mathbf r(u))\\cdot\\mathbf r'(u)=\\frac{d}{du}\\psi(\\mathbf r(u)).</span><p>Integrate from <span class=\"fl-inline\">a</span> to <span class=\"fl-inline\">b</span>. The gain on one segment ends where the next begins, so all the intermediate values cancel in the sum of differences.</p><span class=\"fl-display\">\\int_P^Q\\nabla\\psi\\cdot d\\mathbf r=\\psi(Q)-\\psi(P).</span><p>A closed trip has identical endpoints and gives zero. For an electrostatic field <span class=\"fl-inline\">\\mathbf E=-\\nabla\\phi</span>, the <b>minus</b> sign makes the integral the starting potential minus the ending potential.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"477\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii03-paths.svg\" alt=\"A straight segment and a right-angle path both run from (0,0) to (1,2). Integrating the gradient of x squared plus y squared gives 5 along either path.\"></button><figcaption>The straight and two-leg routes start and end at the same points. For a gradient, their line integrals agree.</figcaption></figure>",
    "heading": "Why a gradient needs only the endpoints"
   },
   {
    "body": "<p>Mark the start, finish and direction before substituting. If you recognize a scalar potential, check all its partial derivatives against the field. Otherwise insert both the path and its tangent, take the dot product and integrate in one variable. A work integral must have units of force times length. A reversed trip provides a sign check.</p>",
    "heading": "Choosing a route through the calculation",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Evaluate the line integral of <span class=\"fl-inline\">\\mathbf A=y\\hat{\\mathbf x}+x\\hat{\\mathbf y}</span> along <span class=\"fl-inline\">\\mathbf r(t)=(t,t^2)</span> from <span class=\"fl-inline\">t=0</span> to <span class=\"fl-inline\">t=1</span>.</p><p><b>Solution.</b> The field on the curve is <span class=\"fl-inline\">(t^2,t)</span>. The tangent is <span class=\"fl-inline\">(1,2t)</span>, so the displacement has a vertical component <span class=\"fl-inline\">2t\\,dt</span> as well as the horizontal component <span class=\"fl-inline\">dt</span>. Both contribute.</p><span class=\"fl-display\">\\int_C\\mathbf A\\cdot d\\mathbf r=\\int_0^1(t^2+2t^2)\\,dt=[t^3]_0^1=1.</span><p>For an independent check, <span class=\"fl-inline\">\\partial_x(xy)=y</span> and <span class=\"fl-inline\">\\partial_y(xy)=x</span>, so <span class=\"fl-inline\">\\mathbf A=\\nabla(xy)</span>. The product <span class=\"fl-inline\">xy</span> increases from zero at <span class=\"fl-inline\">(0,0)</span> to one at <span class=\"fl-inline\">(1,1)</span>, giving the same integral.</p>",
    "heading": "Worked Example 1 - A parametrized line integral",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For <span class=\"fl-inline\">\\psi=x^2+y^2</span> compare <span class=\"fl-inline\">\\int_C\\nabla\\psi\\cdot d\\mathbf r</span> from <span class=\"fl-inline\">(0,0)</span> to <span class=\"fl-inline\">(1,2)</span> on a straight line and on a route along two coordinate directions.</p><p><b>Solution.</b> On the straight path <span class=\"fl-inline\">(t,2t)</span> the gradient is <span class=\"fl-inline\">(2t,4t)</span> and the tangent is <span class=\"fl-inline\">(1,2)</span>. The dot product is <span class=\"fl-inline\">10t</span>, giving <span class=\"fl-inline\">\\int_0^1 10t\\,dt=5</span>.</p><p>On the broken path, first move to <span class=\"fl-inline\">(1,0)</span> along <span class=\"fl-inline\">x</span>, then increase <span class=\"fl-inline\">y</span> to two. Only one component contributes on each leg.</p><span class=\"fl-display\">\\int_0^1 2x\\,dx+\\int_0^2 2y\\,dy=1+4=5.</span><p>Both integrals give <span class=\"fl-inline\">\\psi(1,2)-\\psi(0,0)=5</span>. Any piecewise smooth route has this value. Returning by either path gives <span class=\"fl-inline\">-5</span>, so the full loop has integral zero.</p>",
    "heading": "Worked Example 2 - Two paths, one potential",
    "kind": "example"
   },
   {
    "body": "<p>If a vector field has zero line integral along one closed loop, must it be a gradient?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. One loop supplies one constraint. Path independence requires zero circulation for all relevant closed loops in a suitable domain, or equivalent local and topological conditions.</p>"
   },
   {
    "body": "<p>The gradient theorem does not say every vector line integral depends only on endpoints. It applies when the integrand is the gradient of a well-defined scalar on the relevant domain. A potential guessed locally may fail globally if the domain contains holes or singularities.</p>",
    "heading": "Misconception clinic",
    "kind": "alert"
   },
   {
    "heading": "Worked Example 2A · Change one coefficient and compare paths",
    "kind": "example",
    "body": "<p>Replace the field in Example 1 by <span class=\"fl-inline\">\\mathbf A=(y,2x)</span>. Compare the line integral from <span class=\"fl-inline\">(0,0)</span> to <span class=\"fl-inline\">(1,1)</span> on the parabola <span class=\"fl-inline\">y=x^2</span> and the chord <span class=\"fl-inline\">y=x</span>. Could this field be the gradient of a single-valued scalar on the whole plane?</p><p><b>Solution.</b> The differential to integrate is <span class=\"fl-inline\">y\\,dx+2x\\,dy</span>. On the parabola <span class=\"fl-inline\">dy=2x\\,dx</span>, so</p><span class=\"fl-display\">I_{\\rm parabola}=\\int_0^1(x^2+4x^2)\\,dx=\\frac53.</span><p>On the chord <span class=\"fl-inline\">dy=dx</span> and both coordinates equal <span class=\"fl-inline\">x</span>, giving</p><span class=\"fl-display\">I_{\\rm chord}=\\int_0^1(x+2x)\\,dx=\\frac32.</span><p>Returning by the chord reverses its contribution. The closed integral is <span class=\"fl-inline\">5/3-3/2=1/6</span>, so the field fails the path-independence test. In the original field the coefficient of <span class=\"fl-inline\">x\\,dy</span> was one and the differential was exactly <span class=\"fl-inline\">d(xy)</span>.</p>"
   },
   {
    "heading": "Self-check · Does walking faster change the integral?",
    "kind": "check",
    "body": "<p>For the modified field <span class=\"fl-inline\">\\mathbf A=(y,2x)</span>, replace the chord parameterization by <span class=\"fl-inline\">\\mathbf r(t)=(t^3,t^3)</span> on <span class=\"fl-inline\">0\\le t\\le1</span>. Does the integral change? Explain why omitting the tangent factor would lead you astray.</p>",
    "answer": "<p>The path and direction are unchanged. Its tangent is <span class=\"fl-inline\">\\mathbf r'(t)=(3t^2,3t^2)</span>, so</p><span class=\"fl-display\">\\int_0^1(t^3,2t^3)\\cdot(3t^2,3t^2)\\,dt</span><span class=\"fl-display\">=\\int_0^1 9t^5\\,dt=\\frac32.</span><p>Integrating <span class=\"fl-inline\">3t^3</span> alone would assign equal weight to equal time intervals. The line integral weights the displacement actually covered in each interval.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The flux of a vector field",
  "page": 7,
  "groups": [
   {
    "body": "<p>Hold a hoop in a stream and imagine a thin film spanning it. To measure the volume passing through the film, count only fluid motion across it. A patch of area <span class=\"fl-inline\">da</span> with normal speed <span class=\"fl-inline\">v_n</span> sweeps out a signed volume <span class=\"fl-inline\">v_n\\,dt\\,da</span> in time <span class=\"fl-inline\">dt</span>. A fast stream sliding along the film contributes zero.</p><p>Adding the contributions gives the flux. For a velocity field its units are volume per time. For an electric field the geometry is identical, even though no material needs to cross the surface.</p>"
   },
   {
    "heading": "Giving each patch a direction",
    "kind": "part",
    "body": "<p>Choose a positive side and attach a unit normal <span class=\"fl-inline\">\\hat{\\mathbf n}</span> to each patch. Its vector area is <span class=\"fl-inline\">d\\mathbf a=\\hat{\\mathbf n}\\,da</span>. If <span class=\"fl-inline\">\\mathbf A</span> makes angle <span class=\"fl-inline\">\\theta</span> with this normal, its signed crossing component is <span class=\"fl-inline\">|\\mathbf A|\\cos\\theta</span>.</p><span class=\"fl-display\">\\Phi=\\int_S\\mathbf A\\cdot d\\mathbf a=\\int_S(\\mathbf A\\cdot\\hat{\\mathbf n})\\,da.</span><p>The normal varies on a curved surface, so the field must be projected locally before the pieces are added.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"446\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii03-normal.svg\" alt=\"The field points upward in both panels. Tilt the disk until its normal is sixty degrees from the field. The projected area and the flux both fall to one half.\"></button><figcaption>The disk is shown edge-on. The green normal makes a 60° angle with the upward field in the second view. The blue line shows the projected width.</figcaption></figure>"
   },
   {
    "body": "<p>Describe the surface by <span class=\"fl-inline\">\\mathbf r(u,v)</span>. A small rectangle in the parameter plane maps to a parallelogram with edges <span class=\"fl-inline\">\\partial_u\\mathbf r\\,du</span> and <span class=\"fl-inline\">\\partial_v\\mathbf r\\,dv</span>. The magnitude of their cross product is its area and the direction is normal to both edges.</p><span class=\"fl-display\">d\\mathbf a=(\\partial_u\\mathbf r\\times\\partial_v\\mathbf r)\\,du\\,dv.</span><p>Check the direction at a convenient point. If it is opposite the requested orientation, reverse the order of the cross product. This formula already contains the area factor, so multiplying by a second surface-area factor would double count it.</p>",
    "heading": "Constructing vector area"
   },
   {
    "body": "<p>For a disk either side can be declared positive. For the boundary of a volume the conventional normal points outward from the volume. Then outflow adds and inflow subtracts. A spatially uniform field crosses a closed surface with zero net flux. Looking along the field, each little projected area where the field enters is balanced by one where it leaves.</p>",
    "heading": "Open and closed surfaces"
   },
   {
    "body": "<p>Sketch a few normals. Choose a parameterization or divide the boundary into simpler faces. Compute the oriented vector area, dot it with the field evaluated <b>on</b> the surface, and only then integrate. Replacing this integral by area times a single normal component is exact when that component is constant.</p>",
    "heading": "Setting up a flux calculation",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A uniform field <span class=\"fl-inline\">\\mathbf A=5\\hat{\\mathbf z}</span> crosses a disk of radius <span class=\"fl-inline\">R</span>. Its chosen normal makes an angle of <span class=\"fl-inline\">60^\\circ</span> with <span class=\"fl-inline\">+z</span>. Find the signed flux.</p><p><b>Solution.</b> The component along the normal is <span class=\"fl-inline\">5\\cos60^\\circ=5/2</span> everywhere on the disk. Factor that constant out of the integral.</p><span class=\"fl-display\">\\Phi=\\int_S\\mathbf A\\cdot\\hat{\\mathbf n}\\,da=\\frac52\\pi R^2.</span><p>Equivalently, the disk viewed along the field presents half its full area. The flux is half the aligned maximum <span class=\"fl-inline\">5\\pi R^2</span>. Reversing the normal reverses the sign while keeping the magnitude fixed.</p>",
    "heading": "Worked Example 3 - Flux through a disk",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Find the upward flux of <span class=\"fl-inline\">\\mathbf A=\\hat{\\mathbf z}</span> through the patch <span class=\"fl-inline\">z=x+y</span> above <span class=\"fl-inline\">0\\le x,y\\le1</span>.</p><p><b>Solution.</b> Parameterize by <span class=\"fl-inline\">\\mathbf r(x,y)=(x,y,x+y)</span>. The tangent vectors <span class=\"fl-inline\">(1,0,1)</span> and <span class=\"fl-inline\">(0,1,1)</span> have cross product <span class=\"fl-inline\">(-1,-1,1)</span>. Its positive last component confirms the upward orientation.</p><span class=\"fl-display\">\\Phi=\\int_0^1\\int_0^1(0,0,1)\\cdot(-1,-1,1)\\,dx\\,dy=1.</span><p>The patch has area <span class=\"fl-inline\">\\sqrt3</span> but the vertical component of its unit normal is <span class=\"fl-inline\">1/\\sqrt3</span>. Their product gives the area of its horizontal projection. Choosing the downward side would give <span class=\"fl-inline\">-1</span>.</p>",
    "heading": "Worked Example 4 - Flux through a graph surface",
    "kind": "example"
   },
   {
    "body": "<p>Can a large field give zero flux through an open surface?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. If the field is tangent everywhere, its normal component vanishes. Positive and negative contributions may also cancel over a nonuniform surface.</p>"
   },
   {
    "body": "<p>The scalar integral <span class=\"fl-inline\">\\int_S|\\mathbf A|\\,da</span> adds the full magnitude at every point. The flux <span class=\"fl-inline\">\\int_S\\mathbf A\\cdot d\\mathbf a</span> keeps track of the angle and direction at each patch. A surface with as much entering as leaving can have a large first integral and zero net flux.</p>",
    "heading": "Why absolute values give a different measurement",
    "kind": "alert"
   },
   {
    "heading": "Self-check · Flux through a translated slope",
    "kind": "check",
    "body": "<p>Keep the unit square underneath Example 4 but raise the surface to <span class=\"fl-inline\">z=x+y+b</span>. For the field <span class=\"fl-inline\">\\mathbf A=(x,y,z)</span> find its upward flux as a function of <span class=\"fl-inline\">b</span>. What is special about <span class=\"fl-inline\">b=0</span>?</p>",
    "answer": "<p>Translating the surface changes the values of the field while preserving the upward area vector <span class=\"fl-inline\">(-1,-1,1)\\,dx\\,dy</span>. Their dot product on the surface is</p><span class=\"fl-display\">[-x-y+(x+y+b)]\\,dx\\,dy=b\\,dx\\,dy.</span><p>The projected square has unit area, so the flux is <span class=\"fl-inline\">b</span>. At <span class=\"fl-inline\">b=0</span> the plane passes through the origin and the position vector is tangent everywhere. The field can be large on the patch while contributing zero normal flux.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "The flux from a cube; Gauss' theorem",
  "page": 9,
  "groups": [
   {
    "body": "<p>If a tiny box in a flowing liquid has more leaving one face than entering the opposite face, it may enclose a source. It may also be receiving the missing liquid through its sides. To decide, measure the net outward flux over <b>all</b> faces. Dividing by the volume and shrinking the box gives the divergence at a point.</p>"
   },
   {
    "heading": "Opposite faces of one box",
    "kind": "part",
    "body": "<p>Take a rectangular cell of sides <span class=\"fl-inline\">\\Delta x,\\Delta y,\\Delta z</span>. Its right face points along <span class=\"fl-inline\">+x</span> and its left face along <span class=\"fl-inline\">-x</span>. To leading order, the contribution from these two faces is</p><span class=\"fl-display\">\\Delta\\Phi_x\\simeq[A_x(x+\\Delta x)-A_x(x)]\\,\\Delta y\\,\\Delta z.</span><p>Over a small enough distance the difference in brackets is approximately <span class=\"fl-inline\">(\\partial_x A_x)\\Delta x</span>. Thus this pair contributes the <span class=\"fl-inline\">x</span> derivative times the cell volume. A constant field can be large on both faces and still give a zero difference.</p>"
   },
   {
    "body": "<p>Repeat the subtraction in the other two directions. Divide the total by <span class=\"fl-inline\">\\Delta V=\\Delta x\\,\\Delta y\\,\\Delta z</span> and shrink all sides for a smooth field.</p><span class=\"fl-display\">\\lim_{\\Delta V\\to0}\\frac{\\Delta\\Phi}{\\Delta V}=\\partial_x A_x+\\partial_y A_y+\\partial_z A_z.</span><p>This is <span class=\"fl-inline\">\\nabla\\cdot\\mathbf A</span>. Its units are the field units divided by length. A positive value means the local outward flux exceeds the inward flux.</p>",
    "heading": "From six faces to one local number"
   },
   {
    "body": "<p>Now place two cells side by side. Their common face has one physical field but opposite outward normals, so the two surface terms cancel exactly. The cancellation continues at every interior face as more cells are added. In the limit the cell contributions become a volume integral, while the remaining face terms lie on the boundary.</p><span class=\"fl-display\">\\oint_{\\partial V}\\mathbf A\\cdot d\\mathbf a=\\int_V\\nabla\\cdot\\mathbf A\\,dV.</span><p>This is Gauss’s divergence theorem. A cavity wall is part of <span class=\"fl-inline\">\\partial V</span>. The normal there points out of the material and into the hole. An overlooked cavity can change the result even if the divergence is zero everywhere in the material.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"393\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii03-cells.svg\" alt=\"The right face of cell one and the left face of cell two are the same surface. Their outward normals are opposite, so the two integrals of the field through that face cancel.\"></button><figcaption>Each cell counts the shared face once. Reversing its normal reverses the sign at every point, leaving only the outer boundary.</figcaption></figure>",
    "heading": "Tiling a finite region"
   },
   {
    "body": "<p>Identify the volume and every boundary component. A simple divergence and a complicated surface favor the volume integral. A complicated divergence can be easier to handle by evaluating flux on flat faces. If the field is singular, enclose the singularity in a small excluded region and include its inner boundary before taking a limit. A separate symmetry argument is needed to infer the field at an individual point from the total flux.</p>",
    "heading": "Choosing which side to evaluate",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> For <span class=\"fl-inline\">\\mathbf A=(x,y,z)</span> find the total outward flux through the cube <span class=\"fl-inline\">0\\le x,y,z\\le a</span> by two methods.</p><p><b>Solution.</b> Each coordinate derivative of its matching field component is one, so <span class=\"fl-inline\">\\nabla\\cdot\\mathbf A=3</span>. The divergence theorem immediately gives</p><span class=\"fl-display\">\\Phi=\\int_V3\\,dV=3a^3.</span><p>On the face <span class=\"fl-inline\">x=0</span> the normal component <span class=\"fl-inline\">-x</span> vanishes. At <span class=\"fl-inline\">x=a</span> it is <span class=\"fl-inline\">a</span>, and multiplication by the area <span class=\"fl-inline\">a^2</span> gives <span class=\"fl-inline\">a^3</span>. The <span class=\"fl-inline\">y</span> and <span class=\"fl-inline\">z</span> pairs give the same contribution. Adding all six faces confirms the result. The third power of length comes from a field growing linearly with distance acting across an area.</p>",
    "heading": "Worked Example 5 - Divergence theorem on a cube",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A smooth divergence-free field fills the shell between two nested closed surfaces. Relate their fluxes when each normal points outward from its own enclosed interior.</p><p><b>Solution.</b> Call those fluxes <span class=\"fl-inline\">\\Phi_{\\rm outer}</span> and <span class=\"fl-inline\">\\Phi_{\\rm inner}</span>. The large surface has the same normal for the shell and its own interior. At the smaller surface, leaving the shell means entering the cavity. This reverses the smaller surface’s normal.</p><span class=\"fl-display\">\\Phi_{\\rm outer}-\\Phi_{\\rm inner}=\\int_{\\rm shell}\\nabla\\cdot\\mathbf A\\,dV=0.</span><p>Thus the two fluxes are equal with the stated convention. They can both be nonzero if a source is hidden inside the cavity. Only the shell was specified to contain no sources.</p>",
    "heading": "Worked Example 6 - Shell with an inner boundary",
    "kind": "example"
   },
   {
    "body": "<p>Why does Gauss's theorem not require the closed surface to be a cube?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The cube is a derivation device. Arbitrarily fine cells approximate a general volume, internal faces cancel, and the surviving patches approach any sufficiently regular outer boundary.</p>"
   },
   {
    "body": "<p>Gauss's theorem is always true under its mathematical hypotheses, but it is not always computationally useful. A known divergence may yield flux without yielding pointwise boundary field. Factoring a field magnitude outside the surface integral requires symmetry beyond the theorem.</p>",
    "heading": "Misconception clinic",
    "kind": "alert"
   },
   {
    "heading": "Self-check · A missing face on a cube",
    "kind": "check",
    "body": "<p>The vector field <span class=\"fl-inline\">\\mathbf A=(x^2,y,z)</span> fills the unit cube <span class=\"fl-inline\">0\\le x,y,z\\le1</span>. The top face <span class=\"fl-inline\">z=1</span> is removed. Find the outward flux through the five remaining faces. Why would applying the divergence theorem directly to those five faces fail?</p>",
    "answer": "<p>Close the cube temporarily. Its divergence is <span class=\"fl-inline\">2x+2</span>, so the total outward flux is</p><span class=\"fl-display\">\\Phi_{\\rm closed}=\\int_0^1(2x+2)\\,dx=3.</span><p>The missing top has outward normal <span class=\"fl-inline\">+\\hat{\\mathbf z}</span> and <span class=\"fl-inline\">A_z=1</span>, giving flux <span class=\"fl-inline\">1</span>. Subtract it to obtain <span class=\"fl-inline\">\\Phi_{\\rm five}=2</span>. Only the <span class=\"fl-inline\">x=1</span> and <span class=\"fl-inline\">y=1</span> faces contribute to this remainder. The five open faces by themselves do not bound a volume.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Heat conduction; the diffusion equation",
  "page": 11,
  "groups": [
   {
    "body": "<p>Draw a fixed region inside a solid warming unevenly. There are three contributions to track. The region stores energy, heat flows through the boundary, and sources inside may supply energy. Heat leaving the region must reduce what remains, which fixes the sign in the balance.</p>"
   },
   {
    "heading": "Accounting for stored energy",
    "kind": "part",
    "body": "<p>Let <span class=\"fl-inline\">c_V</span> be heat capacity per unit volume, independent of time and temperature here. Relative to a fixed reference, the thermal energy density is <span class=\"fl-inline\">c_V T</span>. Let <span class=\"fl-inline\">\\mathbf h</span> be the heat flux vector in watts per square metre, and <span class=\"fl-inline\">s</span> the source power per volume. Then</p><span class=\"fl-display\">\\frac{d}{dt}\\int_V c_V T\\,dV=-\\oint_{\\partial V}\\mathbf h\\cdot d\\mathbf a+\\int_V s\\,dV.</span><p>Every term has units of watts. The balance can be applied even when a material interface makes the pointwise temperature gradient discontinuous.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"442\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii03-heat.svg\" alt=\"Five watts of heat enter and four watts leave. A two-watt heater inside the region raises the total rate of energy storage to three joules per second.\"></button><figcaption>Incoming heat and internal generation add to storage. Outgoing heat subtracts from it. Here the stored energy rises by three joules per second.</figcaption></figure>"
   },
   {
    "body": "<p>For a fixed volume and smooth fields, take the time derivative inside and convert the boundary flux using Gauss’s theorem. Bringing the terms to one side gives</p><span class=\"fl-display\">\\int_V\\left(c_V\\partial_tT+\\nabla\\cdot\\mathbf h-s\\right)dV=0.</span><p>If the integrand were positive at a point, continuity would make it positive in some small neighborhood. Choosing that neighborhood as <span class=\"fl-inline\">V</span> would contradict the balance. The same reasoning excludes a negative value. Thus <span class=\"fl-inline\">c_V\\partial_tT=-\\nabla\\cdot\\mathbf h+s</span> point by point.</p>",
    "heading": "Why a local law follows"
   },
   {
    "body": "<p>Fourier’s law <span class=\"fl-inline\">\\mathbf h=-\\kappa\\nabla T</span> directs heat down a temperature gradient. Substitution changes the minus sign on the outward flux to a plus sign on the spatial derivative.</p><span class=\"fl-display\">c_V\\partial_tT=\\nabla\\cdot(\\kappa\\nabla T)+s.</span><p>For uniform conductivity and no source, this reduces to <span class=\"fl-inline\">\\partial_t T=D\\nabla^2T</span> with <span class=\"fl-inline\">D=\\kappa/c_V</span>. A local temperature maximum has nonpositive Laplacian, so diffusion alone cannot increase it. The units of <span class=\"fl-inline\">D</span> are area per time.</p>",
    "heading": "How the material law gives diffusion"
   },
   {
    "body": "<p>Draw the outward normal before evaluating the heat flux. Across an ideal contact with no surface source or storage, a thin pillbox enclosing the interface gives equal normal heat flow on the two sides. A jump in conductivity can therefore require different temperature slopes. Keeping <span class=\"fl-inline\">\\kappa</span> inside the divergence preserves this distinction.</p>",
    "heading": "Boundary and interface checks",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A fixed body obeys source-free diffusion with constant volumetric heat capacity <span class=\"fl-inline\">c_V</span> and zero normal temperature gradient everywhere on its boundary. Show that its volume-integrated temperature stays constant.</p><p><b>Solution.</b> Integrate the local energy balance. With no source, any change in stored energy must come through the surface. Fourier’s law gives <span class=\"fl-inline\">\\mathbf h\\cdot\\hat{\\mathbf n}=-\\kappa\\,\\partial_n T</span>, which is zero by the boundary condition.</p><span class=\"fl-display\">c_V\\frac{d}{dt}\\int_V T\\,dV=-\\oint_{\\partial V}\\mathbf h\\cdot d\\mathbf a=0.</span><p>Divide by the constant <span class=\"fl-inline\">c_V</span> to obtain the claim. Dividing again by the fixed volume shows that the mean temperature stays constant. Hot regions can still cool as cooler regions warm.</p>",
    "heading": "Worked Example 7 - Insulated-body energy",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An insulated body of constant volumetric heat capacity <span class=\"fl-inline\">c_V</span> starts at uniform temperature. A uniform source supplies power <span class=\"fl-inline\">s</span> per volume. Find the initial heating rate.</p><p><b>Solution.</b> Initially every temperature gradient vanishes throughout the body. There is no conductive heat redistribution at that instant, so a small volume <span class=\"fl-inline\">\\Delta V</span> receives source power <span class=\"fl-inline\">s\\Delta V</span> and has heat capacity <span class=\"fl-inline\">c_V\\Delta V</span>.</p><span class=\"fl-display\">\\frac{\\partial T}{\\partial t}=\\frac{s\\Delta V}{c_V\\Delta V}=\\frac{s}{c_V}.</span><p>The units are kelvins per second. With the same uniform heating maintained and no heat escaping, the uniform profile persists and the mean temperature rises linearly. Switching the source off returns the insulated mean to a constant.</p>",
    "heading": "Worked Example 8 - A volumetric heater",
    "kind": "example"
   },
   {
    "body": "<p>Why is the integral conservation law often safer than the differential law at a sharp material interface?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> It directly balances finite storage and boundary transfer without requiring ordinary derivatives at the discontinuity. Interface jump conditions emerge from applying the integral law to a thin pillbox.</p>"
   },
   {
    "body": "<p>Gauss's theorem does not create conservation; it translates a boundary flux into a volume divergence. Conservation is the physical postulate, while Fourier's law is a material response relation. Keeping these roles separate makes signs and assumptions easier to audit.</p>",
    "heading": "Misconception clinic",
    "kind": "alert"
   },
   {
    "heading": "Worked Example 8A · Two slabs carrying one heat current",
    "kind": "example",
    "body": "<p>Two slabs of equal area are in perfect thermal contact. Each is <span class=\"fl-inline\">0.020\\,\\mathrm m</span> thick. Their conductivities from left to right are <span class=\"fl-inline\">2.0</span> and <span class=\"fl-inline\">6.0\\,\\mathrm{W/(m\\,K)}</span>. The outer faces stay at <span class=\"fl-inline\">360</span> and <span class=\"fl-inline\">300\\,\\mathrm K</span>, respectively. In steady one-dimensional conduction with no internal heating, find the interface temperature and both slopes.</p><p><b>Solution.</b> Balance a thin pillbox around the junction. No energy is stored or created, so the rightward heat flux <span class=\"fl-inline\">H</span> must be the same on both sides. Perfect contact also gives one interface temperature <span class=\"fl-inline\">T_i</span>.</p><span class=\"fl-display\">H=\\kappa_1\\frac{360-T_i}{0.020}=\\kappa_2\\frac{T_i-300}{0.020}</span><p>Here the temperatures and thicknesses are inserted in SI units. Rearranging gives</p><span class=\"fl-display\">T_i=\\frac{2(360)+6(300)}{2+6}\\,\\mathrm K=315\\,\\mathrm K.</span><p>The two temperature drops are <span class=\"fl-inline\">45</span> and <span class=\"fl-inline\">15\\,\\mathrm K</span>. Dividing the signed changes by the thickness gives slopes <span class=\"fl-inline\">-2250</span> and <span class=\"fl-inline\">-750\\,\\mathrm{K/m}</span>. Either side gives <span class=\"fl-inline\">H=-\\kappa T_x=4500\\,\\mathrm{W/m^2}</span>. The slope jumps but the flux is continuous.</p>"
   },
   {
    "heading": "Self-check · A heater at the interface",
    "kind": "check",
    "body": "<p>Insert a very thin heater at that same junction. It supplies <span class=\"fl-inline\">1200\\,\\mathrm{W/m^2}</span> in steady state. Keeping rightward positive, is <span class=\"fl-inline\">H_2-H_1</span> positive or negative? What is the new junction temperature if the end temperatures remain fixed?</p>",
    "answer": "<p>The outgoing power on the right minus the incoming power on the left must equal the heater output. Thus <span class=\"fl-inline\">H_2-H_1=+1200\\,\\mathrm{W/m^2}</span>. Insert the two conductivity laws in SI units.</p><span class=\"fl-display\">6(T_i-300)-2(360-T_i)=1200(0.020)</span><p>The new interface temperature is <span class=\"fl-inline\">318\\,\\mathrm K</span>. The fluxes are <span class=\"fl-inline\">H_1=4200</span> and <span class=\"fl-inline\">H_2=5400\\,\\mathrm{W/m^2}</span>. The heater reduces the power drawn from the hot side and raises the power delivered to the cold side.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The circulation of a vector field",
  "page": 13,
  "groups": [
   {
    "body": "<p>Walk once around a closed track in a wind. On each short stretch, ask how much wind is blowing along the direction of travel. A tailwind adds a positive contribution, a headwind adds a negative one, and a crosswind adds zero. Weight each by the distance traveled, then add the contributions around the loop. This signed sum is the <b>circulation</b> of the velocity field.</p>"
   },
   {
    "heading": "Closing the path",
    "kind": "part",
    "body": "<p>For a directed loop <span class=\"fl-inline\">C</span> with unit tangent <span class=\"fl-inline\">\\hat{\\mathbf t}</span>, the displacement is <span class=\"fl-inline\">d\\boldsymbol\\ell=\\hat{\\mathbf t}\\,ds</span>. The small circle on the integral reminds us that the final point is the starting point.</p><span class=\"fl-display\">\\Gamma_C=\\oint_C\\mathbf A\\cdot d\\boldsymbol\\ell=\\oint_C A_t\\,ds.</span><p>Returning to the starting point makes the sum of the vector displacements vanish. It need not cancel the integral, because each displacement may be weighted by a different field. A circulating flow can push in the direction of travel all the way around a circle.</p>"
   },
   {
    "body": "<p>On a horizontal edge, only <span class=\"fl-inline\">A_x\\,dx</span> contributes in the plane. If the path runs toward smaller <span class=\"fl-inline\">x</span>, the limits go from larger to smaller. On a vertical edge use <span class=\"fl-inline\">A_y\\,dy</span> with its own limits. A corner changes the tangent but has zero length and contributes no extra term for a bounded field.</p>",
    "heading": "Following a polygon one edge at a time"
   },
   {
    "body": "<p>For a flat circular disk, a field along its axis can cross the whole disk while having zero component along the rim. A field tangent to the rim can circulate while threading no flux through the disk. Circulation has units of field times length. Flux has units of field times area.</p>",
    "heading": "Circulation and flux measure different components"
   },
   {
    "body": "<p>Draw a traversal arrow first. Write each contribution in that direction and add them with their signs. Reversing every arrow must negate the answer. If the field is tangent everywhere with constant signed magnitude, perimeter times that component is enough. For a varying field, a simpler calculation may come from integrating its curl through a spanning surface.</p>",
    "heading": "Choosing and checking the orientation",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Find the counterclockwise circulation of <span class=\"fl-inline\">\\mathbf A=(-y,x,0)</span> around the rectangle <span class=\"fl-inline\">0\\le x\\le a</span>, <span class=\"fl-inline\">0\\le y\\le b</span> viewed from <span class=\"fl-inline\">+z</span>.</p><p><b>Solution.</b> Start at the origin. Along the bottom <span class=\"fl-inline\">y=0</span>, so <span class=\"fl-inline\">-y\\,dx=0</span>. On the right, <span class=\"fl-inline\">x=a</span> and the path rises from zero to <span class=\"fl-inline\">b</span>, contributing <span class=\"fl-inline\">\\int_0^b a\\,dy=ab</span>. Along the top <span class=\"fl-inline\">y=b</span> but <span class=\"fl-inline\">x</span> decreases.</p><span class=\"fl-display\">\\int_a^0(-b)\\,dx=ab.</span><p>The left side has <span class=\"fl-inline\">x=0</span> and contributes zero. The total is <span class=\"fl-inline\">2ab</span>. This agrees with curl <span class=\"fl-inline\">2\\hat{\\mathbf z}</span> integrated over area <span class=\"fl-inline\">ab</span>. Clockwise traversal would give <span class=\"fl-inline\">-2ab</span>.</p>",
    "heading": "Worked Example 9 - Rectangle circulation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Show that a constant vector field <span class=\"fl-inline\">\\mathbf A_0</span> has zero circulation around any closed piecewise smooth path.</p><p><b>Solution.</b> Every small displacement is dotted with exactly the same vector. Add the displacements first, then take a single dot product.</p><span class=\"fl-display\">\\oint_C\\mathbf A_0\\cdot d\\mathbf r=\\mathbf A_0\\cdot(\\mathbf r_f-\\mathbf r_i)=0.</span><p>The cancellation follows from the equality of the endpoints, regardless of loop shape or the size of the field. On a path that stops short, the same calculation gives the projection of the net displacement onto the field times its magnitude.</p>",
    "heading": "Worked Example 10 - Constant field around a loop",
    "kind": "example"
   },
   {
    "body": "<p>Does zero circulation around one rectangle prove curl is zero everywhere inside?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Positive and negative curl contributions may cancel over that area. Shrinking loops around every point or additional information is needed for a local conclusion.</p>"
   },
   {
    "body": "<p>Circulation is not vector-field magnitude times perimeter unless the field is everywhere tangent with constant signed magnitude. On many loops the field changes and different sections cancel. Orientation must be retained through every segment.</p>",
    "heading": "Misconception clinic",
    "kind": "alert"
   },
   {
    "heading": "Self-check · Opposite circulations in two half-rectangles",
    "kind": "check",
    "body": "<p>Let <span class=\"fl-inline\">\\mathbf A=(0,x^2,0)</span> on <span class=\"fl-inline\">-a\\le x\\le a</span> and <span class=\"fl-inline\">0\\le y\\le b</span>, with <span class=\"fl-inline\">a,b&gt;0</span>. Compute the counterclockwise circulation around the whole rectangle and around its right half, viewed from <span class=\"fl-inline\">+z</span>. How can the two results differ?</p>",
    "answer": "<p>The horizontal edges give zero since <span class=\"fl-inline\">A_x=0</span>. On the full rectangle the right edge contributes <span class=\"fl-inline\">a^2b</span> upward and the left edge <span class=\"fl-inline\">-a^2b</span> downward. The total is zero.</p><p>The right half has a return edge at <span class=\"fl-inline\">x=0</span>, where the field vanishes. Its circulation is therefore <span class=\"fl-inline\">a^2b</span>. The left half contributes <span class=\"fl-inline\">-a^2b</span>. The same cancellation follows from the curl,</p><span class=\"fl-display\">(\\nabla\\times\\mathbf A)_z=2x,\\qquad\\int_0^a 2xb\\,dx=a^2b.</span><p>One large loop has hidden the two opposite contributions.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "The circulation around a square; Stokes' theorem",
  "page": 16,
  "groups": [
   {
    "body": "<p>Circulation around a small square measures the imbalance of the tangential field on opposite edges. Dividing by the area makes the result local. A large loop can then be assembled from many small ones because the two traversals of a shared edge cancel.</p>"
   },
   {
    "heading": "Following four edges",
    "kind": "part",
    "body": "<p>Consider a small rectangle in the <span class=\"fl-inline\">xy</span> plane. Choose the normal <span class=\"fl-inline\">+\\hat{\\mathbf z}</span> and go counterclockwise as viewed from above. The bottom edge runs to the right, the top to the left. Their sum is the lower value of <span class=\"fl-inline\">A_x</span> minus the upper one, times the width.</p><span class=\"fl-display\">\\Gamma_{\\rm bottom+top}\\simeq-\\partial_y A_x\\,\\Delta y\\,\\Delta x.</span><p>The right edge runs upward and the left downward. Their sum is <span class=\"fl-inline\">+\\partial_x A_y\\,\\Delta x\\,\\Delta y</span>. The opposite signs of the cross derivatives come directly from the traversal arrows.</p>"
   },
   {
    "body": "<p>Add the two pairs and divide by the area. Shrink the rectangle around the point. The ratio approaches</p><span class=\"fl-display\">\\lim_{\\Delta S\\to0}\\frac{\\Gamma}{\\Delta S}=\\partial_x A_y-\\partial_y A_x=(\\nabla\\times\\mathbf A)_z.</span><p>Repeating the experiment in other planes gives the other components. A patch with an arbitrary unit normal measures the projection of the curl along that normal.</p>",
    "heading": "Curl as circulation per area"
   },
   {
    "body": "<p>Tile a smooth surface with consistently oriented patches. On a common edge the field is the same but the two line elements point in opposite directions. Adding all the local circulations leaves only the integral along the boundary. The patch areas times the local normal curls become a surface integral.</p><span class=\"fl-display\">\\oint_{\\partial S}\\mathbf A\\cdot d\\boldsymbol\\ell=\\int_S(\\nabla\\times\\mathbf A)\\cdot d\\mathbf a.</span><p>Two spanning surfaces produce the same curl flux if the field is smooth on a neighborhood of each and both induce the same boundary direction. Both integrals equal the same circulation.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"398\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii03-patches.svg\" alt=\"Two neighboring patches have normals pointing out of the page. Both boundaries run counterclockwise, so their shared edge is traversed upward once and downward once.\"></button><figcaption>Arrows beside the dashed seam show the two opposite traversals of that same edge. After they cancel, the outer rim carries the total circulation.</figcaption></figure>",
    "heading": "From the small rectangle to Stokes’ theorem"
   },
   {
    "body": "<p>Point the right thumb along the chosen normal. The curled fingers give the positive traversal of a small patch. Continue this orientation across the surface. For a region with a hole, the inner rim runs in the opposite sense to the outer rim when viewed from the same side. Check any replacement surface for singularities before using it.</p>",
    "heading": "Putting the right hand to work",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> For <span class=\"fl-inline\">\\mathbf A=(-y/2,x/2,0)</span> compute the circulation around a circle of radius <span class=\"fl-inline\">R</span> centered at the origin in the <span class=\"fl-inline\">xy</span> plane. Traverse counterclockwise as seen from <span class=\"fl-inline\">+z</span>.</p><p><b>Solution.</b> Choose the upward disk. The normal curl is <span class=\"fl-inline\">\\partial_x(x/2)-\\partial_y(-y/2)=1</span>. Stokes’ theorem gives</p><span class=\"fl-display\">\\Gamma=\\int_{\\rm disk}1\\,da=\\pi R^2.</span><p>As a direct check, the field on the rim is tangent in the chosen direction with constant magnitude <span class=\"fl-inline\">R/2</span>. The product <span class=\"fl-inline\">(R/2)(2\\pi R)</span> gives the same result. One power of <span class=\"fl-inline\">R</span> comes from the field and one from the perimeter.</p>",
    "heading": "Worked Example 11 - Stokes on a disk",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A loop bounds a flat surface and a bulging surface. The field is smooth on and between them. Compare the flux of the curl through the two surfaces.</p><p><b>Solution.</b> Orient both surfaces to induce the same direction around the loop. Each flux equals the circulation around that loop, so the fluxes are equal even though the local normals and surface areas differ.</p><p>For a second proof, reverse the flat surface to close the bulging one. The net outward flux is the difference of the original two fluxes, and Gauss’s theorem gives</p><span class=\"fl-display\">\\Phi_{\\rm bulge}-\\Phi_{\\rm flat}=\\int_V\\nabla\\cdot(\\nabla\\times\\mathbf A)\\,dV=0.</span><p>The volume proof requires regularity throughout the enclosed volume. If it contains a singularity, check the hypotheses on each surface individually before relying on the boundary argument.</p>",
    "heading": "Worked Example 12 - Tilted spanning surface",
    "kind": "example"
   },
   {
    "body": "<p>Suppose the upward curl flux through a disk is <span class=\"fl-inline\">+6</span> and the counterclockwise circulation viewed from above is <span class=\"fl-inline\">+6</span>. If we reverse only the surface normal, can we still equate the two integrals? Which boundary direction is positive for the downward normal?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p>Reversing the normal changes the signed flux. With the boundary arrow still fixed the two sides would now read <span class=\"fl-inline\">-6</span> and <span class=\"fl-inline\">+6</span>. The positive traversal must reverse as well,</p><span class=\"fl-display\">\\oint_{-C}\\mathbf A\\cdot d\\mathbf r=-\\oint_C\\mathbf A\\cdot d\\mathbf r=-6.</span><p>Clockwise as viewed from above is the traversal compatible with the downward normal.</p>"
   },
   {
    "kind": "check",
    "heading": "Which proof survives?",
    "body": "<p>A disk and a dome share a circular rim. A field is smooth near both surfaces but undefined at one point strictly between them. For a common rim direction, must the fluxes of its curl agree?</p>",
    "answer": "<p>Yes. Orient the two surfaces <span class=\"fl-inline\">D</span> and <span class=\"fl-inline\">S</span> so each induces the same rim traversal <span class=\"fl-inline\">C</span>. Apply Stokes' theorem on each surface separately.</p><span class=\"fl-display\">\\iint_D(\\nabla\\times\\mathbf A)\\cdot d\\mathbf S=\\oint_C\\mathbf A\\cdot d\\mathbf r,</span><span class=\"fl-display\">\\iint_S(\\nabla\\times\\mathbf A)\\cdot d\\mathbf S=\\oint_C\\mathbf A\\cdot d\\mathbf r.</span><p>The missing point lies on neither surface. It prevents a direct divergence-theorem argument throughout the intervening volume. If the point lay on the disk, excising it would introduce an additional boundary circle whose circulation would have to be included.</p>"
   },
   {
    "body": "<p>Stokes's theorem does not say curl flux through every open surface is zero. It says that flux equals circulation on that surface's boundary. A surface with no boundary, under smooth conditions, has zero total curl flux.</p>",
    "heading": "Misconception clinic",
    "kind": "alert"
   }
  ]
 },
 {
  "id": "7",
  "title": "Curl-free and divergence-free fields",
  "page": 18,
  "groups": [
   {
    "body": "<p>Suppose you measure zero curl around every sufficiently small loop. Can you conclude that any two paths joining the same points give the same line integral? The answer depends on whether a loop formed from those paths can be spanned inside the region where the field is known. A missing point or line can make the difference.</p>"
   },
   {
    "heading": "Testing two different sorts of source",
    "kind": "part",
    "body": "<p>Curl measures oriented circulation per small area. Divergence measures net outward flux per small volume. A uniform field has both derivatives zero. The field <span class=\"fl-inline\">(x,y,z)</span> has zero curl and positive divergence. The field <span class=\"fl-inline\">(-y,x,0)</span> has zero divergence and nonzero curl. Computing one derivative alone gives no general information about the other.</p>"
   },
   {
    "body": "<p>Fix a reference point <span class=\"fl-inline\">P</span> and try to assign a number to any point <span class=\"fl-inline\">Q</span> by integrating the field.</p><span class=\"fl-display\">\\psi(Q)=\\psi(P)+\\int_P^Q\\mathbf A\\cdot d\\mathbf r.</span><p>Two choices of path give numbers differing by the circulation around one path followed by the reverse of the other. For a smooth curl-free field in a simply connected region this circulation vanishes by Stokes’ theorem. The number is therefore single-valued.</p><p>Extending the path by a short <span class=\"fl-inline\">x</span> step adds <span class=\"fl-inline\">A_x\\,dx</span> to first order, giving <span class=\"fl-inline\">\\partial_x\\psi=A_x</span>. The same argument along <span class=\"fl-inline\">y</span> and <span class=\"fl-inline\">z</span> establishes <span class=\"fl-inline\">\\mathbf A=\\nabla\\psi</span>. The construction always works in a sufficiently small ball avoiding any singularities.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"435\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii03-winding.svg\" alt=\"For a counterclockwise field of speed 1/r, a counterclockwise circle enclosing the excluded origin has circulation 2π. A circle that misses it has zero circulation even though the field is present.\"></button><figcaption>The cross marks an excluded point. For the inverse-radius azimuthal field, the integral around a loop depends on its winding around this point.</figcaption></figure>",
    "heading": "Building a scalar potential from paths"
   },
   {
    "body": "<p>For a smooth field with <span class=\"fl-inline\">\\nabla\\cdot\\mathbf B=0</span>, the flux through a closed surface vanishes whenever the enclosed volume lies in the domain. Locally one can write <span class=\"fl-inline\">\\mathbf B=\\nabla\\times\\mathbf C</span>. A curl automatically has zero divergence because mixed second derivatives cancel in pairs.</p><span class=\"fl-display\">\\nabla\\times(\\mathbf C+\\nabla\\chi)=\\nabla\\times\\mathbf C.</span><p>This identity explains why the vector potential is not unique. For a <b>global</b> potential, also check closed surfaces around excluded regions. A radial inverse-square field has zero divergence away from the origin but nonzero flux through a sphere around that missing point. A smooth single vector potential covering that whole sphere would give zero flux by Stokes’ theorem.</p>",
    "heading": "Vector potentials and closed flux"
   },
   {
    "body": "<p>Write down the domain and mark missing points, axes or surfaces. Test the derivatives where the field is smooth. For a scalar potential integrate one component and retain an arbitrary function of the other coordinates until they too have been matched. A nonzero circulation around an allowed closed path rules out a global single-valued scalar. For a vector potential take the curl and compare all components, then check whether the expression covers the entire required domain.</p>",
    "heading": "Checking a proposed potential",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Find a scalar <span class=\"fl-inline\">\\psi</span> whose gradient is <span class=\"fl-inline\">\\mathbf A=(2xy,x^2+3y^2)</span> in the plane.</p><p><b>Solution.</b> Integrating <span class=\"fl-inline\">\\partial_x\\psi=2xy</span> while holding <span class=\"fl-inline\">y</span> fixed gives <span class=\"fl-inline\">\\psi=x^2y+g(y)</span>. A function of <span class=\"fl-inline\">y</span> is allowed because its <span class=\"fl-inline\">x</span> derivative vanishes. Now match the other component.</p><span class=\"fl-display\">\\partial_y\\psi=x^2+g'(y)=x^2+3y^2.</span><p>Thus <span class=\"fl-inline\">g'(y)=3y^2</span> and <span class=\"fl-inline\">\\psi=x^2y+y^3+C</span>. Differentiating either field component with respect to the other coordinate gives <span class=\"fl-inline\">2x</span>, as required for zero curl. This polynomial potential is single-valued everywhere, so line integrals depend only on endpoints.</p>",
    "heading": "Worked Example 13 - Finding a scalar potential",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> On the plane with the origin removed, consider <span class=\"fl-inline\">\\mathbf A=(-y,x)/(x^2+y^2)</span>. Find its curl and circulation around a counterclockwise circle centered at the origin.</p><p><b>Solution.</b> Write <span class=\"fl-inline\">r^2=x^2+y^2</span>. The two cross derivatives coincide at every allowed point.</p><span class=\"fl-display\">\\partial_x A_y=\\frac{y^2-x^2}{r^4}=\\partial_y A_x.</span><p>The local curl vanishes. But along a circle of radius <span class=\"fl-inline\">R</span>, the field is <span class=\"fl-inline\">\\hat{\\boldsymbol\\phi}/R</span> and the displacement is <span class=\"fl-inline\">R\\hat{\\boldsymbol\\phi}\\,d\\phi</span>. Hence</p><span class=\"fl-display\">\\oint\\mathbf A\\cdot d\\mathbf r=\\int_0^{2\\pi}d\\phi=2\\pi.</span><p>A flat disk spanning this loop contains the excluded origin. Stokes’ theorem on that disk would require the missing field value and regularity there. The polar angle is a local potential, but it changes by <span class=\"fl-inline\">2\\pi</span> after a turn. A loop with zero net winding has zero circulation.</p>",
    "heading": "Worked Example 14 - Curl-free around a hole",
    "kind": "example"
   },
   {
    "kind": "example",
    "heading": "Worked Example 14A - A missing point in space",
    "body": "<p><b>Problem.</b> In three-dimensional space with the origin removed, let <span class=\"fl-inline\">\\mathbf A=\\hat{\\mathbf r}/r^2</span>. Can the field be the gradient of a single-valued scalar? Can it be the curl of one smooth vector potential everywhere in this region?</p><p><b>Solution.</b> Start with the radial derivative of <span class=\"fl-inline\">-1/r</span>. For every allowed radius,</p><span class=\"fl-display\">\\nabla\\!\\left(-\\frac1r\\right)=\\frac{\\hat{\\mathbf r}}{r^2}=\\mathbf A.</span><p>So a global scalar potential exists. A loop in space can slide around a missing point, unlike a loop confined to a plane around a puncture.</p><p>Now surround the origin with a sphere of radius <span class=\"fl-inline\">R</span>. The flux is</p><span class=\"fl-display\">\\oint_{S_R}\\mathbf A\\cdot d\\mathbf a=\\frac{4\\pi R^2}{R^2}=4\\pi.</span><p>Suppose <span class=\"fl-inline\">\\mathbf A=\\nabla\\times\\mathbf C</span> with <span class=\"fl-inline\">\\mathbf C</span> smooth everywhere on that sphere. Split the sphere into hemispheres. Stokes’ theorem gives opposite circulations around the shared equator, so their fluxes would sum to zero. The measured <span class=\"fl-inline\">4\\pi</span> rules out that global vector potential.</p><p>The divergence theorem agrees. The field has zero divergence throughout any shell with positive inner radius, where the inward-facing boundary contributes <span class=\"fl-inline\">-4\\pi</span>.</p>"
   },
   {
    "body": "<p>If the divergence of a smooth field vanishes in a whole ball, must the flux through a flat disk in that ball vanish? How does the answer change for the boundary of the ball?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p>A uniform field normal to the disk gives nonzero flux through it. On the closed sphere the incoming and outgoing fluxes cancel. The divergence theorem applies because the field is defined throughout the enclosed ball.</p>"
   },
   {
    "kind": "check",
    "heading": "Moving the sphere",
    "body": "<p>Move the sphere in the preceding example so that the origin lies strictly outside it. What happens to the flux, and which step of the calculation changes?</p>",
    "answer": "<p>With the origin outside the ball <span class=\"fl-inline\">V</span>, the inverse-square field is smooth throughout <span class=\"fl-inline\">V</span>. Its divergence vanishes at every point there, so the divergence theorem now gives</p><span class=\"fl-display\">\\oint_{\\partial V}\\mathbf A\\cdot d\\mathbf a=\\int_V\\nabla\\cdot\\mathbf A\\,dV=0.</span><p>The flux entering on one part balances the flux leaving on another. Multiplying <span class=\"fl-inline\">4\\pi R^2</span> by <span class=\"fl-inline\">1/R^2</span> would require a field of constant magnitude normal to the sphere. Translating the sphere away from the field center removes both properties.</p>"
   },
   {
    "body": "<p>The words 'curl-free' and 'divergence-free' are not synonyms. One concerns loop circulation and scalar potentials; the other concerns closed flux and vector potentials. A field can satisfy either, both, or neither.</p>",
    "heading": "Misconception clinic",
    "kind": "alert"
   }
  ]
 },
 {
  "id": "8",
  "title": "Summary",
  "page": 20,
  "groups": [
   {
    "body": "<p>A path ends in points, a surface ends in curves, and a volume is enclosed by surfaces. Each integral theorem replaces a sum of local changes by a measurement on the corresponding boundary. Neighboring pieces contribute opposite signs on what they share.</p>"
   },
   {
    "heading": "Matching the derivative to the geometry",
    "kind": "part",
    "body": "<p><b>Along a path</b>, the projection of a gradient gives the change of a scalar. The two ends carry opposite signs.</p><span class=\"fl-display\">\\int_P^Q\\nabla\\psi\\cdot d\\mathbf r=\\psi(Q)-\\psi(P).</span><p><b>Across a surface</b>, the normal component of curl sums the circulation of little loops. Shared edges cancel, leaving the oriented rim.</p><span class=\"fl-display\">\\int_S(\\nabla\\times\\mathbf A)\\cdot d\\mathbf a=\\oint_{\\partial S}\\mathbf A\\cdot d\\boldsymbol\\ell.</span><p><b>Inside a volume</b>, divergence adds the net outward flux of little cells. Shared faces cancel, leaving the outward surface.</p><span class=\"fl-display\">\\int_V\\nabla\\cdot\\mathbf A\\,dV=\\oint_{\\partial V}\\mathbf A\\cdot d\\mathbf a.</span>"
   },
   {
    "body": "<p>The rim of a disk is a loop with no loose endpoints. The surface of a ball has no rim. In each case taking the boundary of a boundary leaves nothing. This geometric cancellation is reflected in the two differential identities</p><span class=\"fl-display\">\\nabla\\times\\nabla\\psi=0,\\qquad \\nabla\\cdot(\\nabla\\times\\mathbf A)=0.</span><p>To see the second, integrate the left side over a small volume. Gauss turns it into flux of a curl through a closed surface. Stokes turns that flux into a circulation around its boundary, which is empty. Smoothness lets the argument apply to arbitrarily small volumes.</p>",
    "heading": "Taking a boundary twice"
   },
   {
    "body": "<p>For an endpoint change, try a scalar potential. For a prescribed circulation, compare a direct line integral with the flux of the curl. For a total outward flow, compare boundary data with the divergence throughout the volume. The local equations are especially useful when a field evolves or when numerical methods resolve many small cells.</p>",
    "heading": "Which calculation is easier?"
   },
   {
    "body": "<p>Name the orientation, mark singularities and confirm that the field is defined on the integration region. Check dimensions. The extra length factor in an area or volume integral cancels the inverse length introduced by the derivative. Report whether the number represents a scalar difference, a circulation or a net outflow.</p>",
    "heading": "Before interpreting the answer",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> The divergence of a smooth field <span class=\"fl-inline\">\\mathbf A</span> is 6 throughout a ball of radius <span class=\"fl-inline\">R</span>. Find the total outward flux through the sphere. Must the normal field be the same everywhere?</p><p><b>Solution.</b> The specified quantity is a volume density of outward flux. Integrate it over the ball and use the divergence theorem.</p><span class=\"fl-display\">\\Phi=\\int_V6\\,dV=6\\frac{4\\pi R^3}{3}=8\\pi R^3.</span><p>Dividing by the area gives the mean normal component <span class=\"fl-inline\">2R</span>. The pointwise value can vary. Adding a constant vector to the field changes its projection at many points on the sphere while leaving its divergence and total flux unchanged.</p>",
    "heading": "Worked Example 15 - Choosing the theorem",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For a smooth, single-valued scalar <span class=\"fl-inline\">\\psi</span>, show in two ways that <span class=\"fl-inline\">\\mathbf A=\\nabla\\psi</span> has zero circulation around a contractible loop in its domain.</p><p><b>Solution.</b> First choose an oriented spanning surface <span class=\"fl-inline\">S</span> in the domain. Each component of the curl contains the difference of equal mixed derivatives. Stokes’ theorem gives</p><span class=\"fl-display\">\\oint_{\\partial S}\\nabla\\psi\\cdot d\\boldsymbol\\ell=\\int_S(\\nabla\\times\\nabla\\psi)\\cdot d\\mathbf a=0.</span><p>Alternatively, the gradient theorem gives <span class=\"fl-inline\">\\psi(P)-\\psi(P)=0</span> at the common start and finish. This second argument works for any closed loop on which the same single-valued potential is defined, even if a hole prevents filling the loop with a surface. A multivalued angle requires extra care.</p>",
    "heading": "Worked Example 16 - A nested consistency check",
    "kind": "example"
   },
   {
    "body": "<p>Which theorem turns a known curl on a surface into a boundary measurement? If the upward curl component is <span class=\"fl-inline\">3\\,\\mathrm{s^{-1}}</span> on a horizontal disk of radius <span class=\"fl-inline\">2\\,\\mathrm m</span>, what is the clockwise circulation as seen from above?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p>Stokes’ theorem pairs clockwise travel as seen from above with the downward normal. The curl component along that normal is <span class=\"fl-inline\">-3\\,\\mathrm{s^{-1}}</span>. The disk area is <span class=\"fl-inline\">4\\pi\\,\\mathrm{m^2}</span>, giving</p><span class=\"fl-display\">\\Gamma=-12\\pi\\,\\mathrm{m^2/s}.</span><p>Traversing the rim in the opposite direction would reverse this sign.</p>"
   },
   {
    "body": "<p>Integral theorems are not merely tricks for special symmetric problems. They express the equivalence between local and global field laws. Symmetry determines whether they also provide an easy numerical solution.</p>",
    "heading": "Misconception clinic",
    "kind": "alert"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 30,
  "groups": [
   {
    "body": "<p>A vector line integral sums tangential components along an oriented curve. The gradient theorem makes a gradient-field integral equal to a scalar endpoint difference. Flux sums normal components over an oriented surface. Gauss's theorem equates closed flux with volume-integrated divergence. Heat conservation uses this theorem to connect boundary transfer with local diffusion. Circulation is a closed vector line integral, and Stokes's theorem equates it with surface-integrated curl. Internal faces or edges cancel in the proofs. Curl-free fields are locally gradients; divergence-free fields are locally curls. Global path independence and potential existence also require appropriate domain topology and treatment of singularities.</p>",
    "heading": "Chapter summary"
   },
   {
    "body": "<span class=\"fl-display\">\\int_C f\\,ds=\\int_a^bf(\\mathbf r(u))|\\mathbf r'(u)|\\,du</span><p>Scalar line integral weighted by arc length.</p><span class=\"fl-display\">\\int_C\\mathbf A\\cdot  d\\mathbf r=\\int_a^b\\mathbf A(\\mathbf r(u))\\cdot \\mathbf r'(u)\\,du</span><p>Oriented vector line integral.</p><span class=\"fl-display\">\\int_1^2\\nabla \\psi\\cdot  d\\mathbf r=\\psi(2)-\\psi(1)</span><p>Gradient theorem.</p><span class=\"fl-display\">\\Phi_S=\\int_S\\mathbf A\\cdot  d\\mathbf a</span><p>Oriented surface flux.</p><span class=\"fl-display\">\\oint_{\\partial  V}\\mathbf A\\cdot  d\\mathbf a=\\int_V\\nabla \\cdot \\mathbf A\\,dV</span><p>Divergence or Gauss theorem.</p><span class=\"fl-display\">\\frac d{dt}\\int_V c_VT\\,dV=-\\oint_{\\partial  V}\\mathbf h\\cdot  d\\mathbf a+\\int_V s\\,dV</span><p>Integral heat balance with source density.</p><span class=\"fl-display\">\\Gamma_C=\\oint_C\\mathbf A\\cdot  d\\boldsymbol\\ell</span><p>Circulation.</p><span class=\"fl-display\">\\oint_{\\partial  S}\\mathbf A\\cdot  d\\boldsymbol\\ell=\\int_S(\\nabla \\times\\mathbf A)\\cdot  d\\mathbf a</span><p>Stokes's theorem.</p><span class=\"fl-display\">\\nabla \\times\\nabla \\psi=\\mathbf 0,\\quad \\nabla \\cdot (\\nabla \\times\\mathbf C)=0</span><p>Local identities supporting potential representations.</p>",
    "heading": "Formula sheet"
   },
   {
    "body": "<ul><li><b>line integral:</b> Limit of values accumulated along a parametrized curve.</li><li><b>path orientation:</b> Declared direction that fixes the sign of a vector line integral.</li><li><b>path independence:</b> Property that an integral depends only on endpoints.</li><li><b>vector area:</b> Oriented normal times area element.</li><li><b>surface flux:</b> Integral of signed normal field component over a surface.</li><li><b>closed surface:</b> Boundary of a volume, conventionally oriented outward.</li><li><b>divergence theorem:</b> Equality of volume-integrated divergence and closed-boundary flux.</li><li><b>control volume:</b> Chosen region for balancing stored quantity, sources, and boundary transfer.</li><li><b>circulation:</b> Closed line integral of tangential field component.</li><li><b>Stokes's theorem:</b> Equality of surface-integrated curl and boundary circulation.</li><li><b>simply connected:</b> Domain in which relevant closed loops can contract without crossing an excluded point or hole.</li><li><b>scalar potential:</b> Scalar whose gradient gives a curl-free field.</li><li><b>vector potential:</b> Vector whose curl gives a divergence-free field.</li></ul>",
    "heading": "Glossary"
   }
  ]
 }
]);
