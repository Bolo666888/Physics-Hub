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
    "body": "<p>When <span class=\"fl-inline\">\\mathbf A=\\nabla\\psi</span> for a smooth, single-valued scalar on the path, the chain rule converts the dot product into an ordinary derivative.</p><span class=\"fl-display\">\\nabla\\psi(\\mathbf r(u))\\cdot\\mathbf r'(u)=\\frac{d}{du}\\psi(\\mathbf r(u)).</span><p>Integrate from <span class=\"fl-inline\">a</span> to <span class=\"fl-inline\">b</span>. The gain on one segment ends where the next begins, so all the intermediate values cancel in the sum of differences.</p><span class=\"fl-display\">\\int_P^Q\\nabla\\psi\\cdot d\\mathbf r=\\psi(Q)-\\psi(P).</span><p>A closed trip has identical endpoints and gives zero. For an electrostatic field <span class=\"fl-inline\">\\mathbf E=-\\nabla\\phi</span>, the <b>minus</b> sign makes the integral the starting potential minus the ending potential.</p>",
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
    "body": "<p>The gradient theorem does not say every vector line integral depends only on endpoints. It applies when the integrand is the gradient of a well-defined scalar on the relevant domain. A potential guessed locally may fail globally if the domain contains holes or singularities.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-03T-06-21.webp\" alt=\"Line Integral Path · oriented path · reverse the path and the circulation changes sign\"></button><figcaption>Different paths share one gradient-field integral because intermediate scalar changes telescope.</figcaption></figure>",
    "heading": "Misconception clinic",
    "kind": "alert"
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
    "body": "<p>Choose a positive side and attach a unit normal <span class=\"fl-inline\">\\hat{\\mathbf n}</span> to each patch. Its vector area is <span class=\"fl-inline\">d\\mathbf a=\\hat{\\mathbf n}\\,da</span>. If <span class=\"fl-inline\">\\mathbf A</span> makes angle <span class=\"fl-inline\">\\theta</span> with this normal, its signed crossing component is <span class=\"fl-inline\">|\\mathbf A|\\cos\\theta</span>.</p><span class=\"fl-display\">\\Phi=\\int_S\\mathbf A\\cdot d\\mathbf a=\\int_S(\\mathbf A\\cdot\\hat{\\mathbf n})\\,da.</span><p>The normal varies on a curved surface, so the field must be projected locally before the pieces are added.</p>"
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
    "body": "<p>The scalar integral <span class=\"fl-inline\">\\int_S|\\mathbf A|\\,da</span> adds the full magnitude at every point. The flux <span class=\"fl-inline\">\\int_S\\mathbf A\\cdot d\\mathbf a</span> keeps track of the angle and direction at each patch. A surface with as much entering as leaving can have a large first integral and zero net flux.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-03T-09-12.webp\" alt=\"Flux Surface Orientation · closed surface + · outward normal fixes the sign of flux\"></button><figcaption>Vector area, normal projection, and orientation determine signed flux through a surface.</figcaption></figure>",
    "heading": "Why absolute values give a different measurement",
    "kind": "alert"
   }
  ]
 },
 {
  "id": "3",
  "title": "The flux from a cube; Gauss' theorem",
  "page": 9,
  "groups": [
   {
    "body": "<p>For a tiny rectangular box, the outflow through opposite (x)-faces differs by <i>(∂ A<sub>x</sub>/∂ x)Δ xΔ yΔ z</i>; analogous pairs give the other divergence terms. Tiling a finite volume with tiny boxes makes every shared internal face appear twice with opposite normals, so those fluxes cancel. Only the outer boundary survives. This is the divergence theorem, often called Gauss's theorem.</p><p>The central claim is <b>total outward flux through a closed boundary equals the volume integral of divergence because</b> <b>internal face contributions cancel</b>. This is more than a slogan. It specifies what must be measured, which mathematical object represents that measurement, and what may legitimately be inferred at a neighboring point. The equation to keep in view is <i>∮ <sub>∂ V</sub></i> <b><i>A</i></b> <i>· d</i> <b><i>a</i></b> <i>=∫<sub>V</sub></i> ∇ <i>·</i> <b><i>A</i></b> <i>dV.</i> Read it from left to right as an operation and from right to left as a reconstruction rule. The first reading predicts an observable from a known field; the second asks what field structure is required by an observed pattern.</p>"
   },
   {
    "heading": "Physical meaning before calculation",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Opposite-face field differences convert first derivatives into net flux. Dividing by box volume and shrinking yields divergence.</p>",
    "heading": "Tiny-cube derivation"
   },
   {
    "body": "<p>Adjacent cells share one physical face but assign opposite outward normals. Their contributions cancel exactly when summed, turning a volume of local balances into one outer-surface balance.</p>",
    "heading": "Internal-boundary cancellation"
   },
   {
    "body": "<p>Identify a closed surface and its enclosed volume. Compute divergence throughout the volume or flux on the boundary, choosing the easier side. State smoothness and singularities. If exploiting symmetry, justify it separately. Keep outward normals and include all boundary components, including inner cavity surfaces with normals outward from the material volume.</p>",
    "heading": "How to approach a problem",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> For <b><i>A</i></b> <i>=xx̂+yŷ+zẑ</i>, find outward flux through the cube <i>0≤ x,y,z≤ a</i>.</p><p><b>Plan.</b> Use the volume integral of constant divergence.</p><p><b>Solution.</b> ∇ <i>·</i> <b><i>A</i></b> <i>=3</i>, so the flux is <i>3a<sup>3</sup></i>. Directly, the three zero-coordinate faces contribute zero and the three <i>a</i>-faces contribute <i>a<sup>3</sup></i> each.</p><p><b>Interpretation.</b> The theorem converts six surface integrals into one volume integral.</p><p><b>Check.</b> Flux units are field times area; here coordinates make the value scale as (<i>a<sup>3</sup></i>).</p>",
    "heading": "Worked Example 5 - Divergence theorem on a cube",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A smooth divergence-free field fills the material region between two nested closed surfaces. Relate outward fluxes using normals outward from the shell volume.</p><p><b>Plan.</b> Apply Gauss to the shell and track the inner normal.</p><p><b>Solution.</b> The total boundary flux is zero. The inner boundary normal for the shell points into the cavity, opposite the cavity's own outward normal. Therefore equal physical-direction fluxes through the nested surfaces are equal when each is reported with its own outward-from-enclosed-volume convention.</p><p><b>Interpretation.</b> Orientation explains apparent sign puzzles in multiply bounded volumes.</p><p><b>Check.</b> No local source means flux cannot begin or end in the shell material.</p>",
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
    "body": "<p>Gauss's theorem is always true under its mathematical hypotheses, but it is not always computationally useful. A known divergence may yield flux without yielding pointwise boundary field. Factoring a field magnitude outside the surface integral requires symmetry beyond the theorem.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-03T-11-15.webp\" alt=\"Gauss Cube Balance · control volume + · outward normal fixes the sign of flux\"></button><figcaption>Opposite tiny-cube faces create divergence; shared internal faces cancel in a tiled volume.</figcaption></figure>",
    "heading": "Misconception clinic",
    "kind": "alert"
   }
  ]
 },
 {
  "id": "4",
  "title": "Heat conduction; the diffusion equation",
  "page": 11,
  "groups": [
   {
    "body": "<p>A finite control volume stores thermal energy and exchanges it through its boundary. With outward flux positive, the storage rate is minus the outward heat flow. Gauss's theorem converts boundary flux to the volume integral of heat-flow divergence. If the balance holds for every small volume, the integrands must agree locally. Substituting Fourier's law gives diffusion. This derivation links a global conservation experiment to a differential field equation.</p><p>The central claim is <b>the integral heat balance over every volume is equivalent to a local diffusion equation when</b> <b>fields are smooth</b>. This is more than a slogan. It specifies what must be measured, which mathematical object represents that measurement, and what may legitimately be inferred at a neighboring point. The equation to keep in view is <i>(d)/(dt)∫<sub>V</sub>c<sub>V</sub>T dV=-∮ <sub>∂ V</sub></i> <b><i>h</i></b> <i>· d</i> <b><i>a</i></b> <i>,</i> <b><i>h</i></b> <i>=-κ</i> ∇ <i>T.</i> Read it from left to right as an operation and from right to left as a reconstruction rule. The first reading predicts an observable from a known field; the second asks what field structure is required by an observed pattern.</p>"
   },
   {
    "heading": "Physical meaning before calculation",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>The time rate of thermal energy inside equals negative net outward conductive power plus any volume source. The statement remains meaningful across discontinuities where a pointwise derivative may be awkward.</p>",
    "heading": "Integral conservation"
   },
   {
    "body": "<p>Gauss gives <i>∮</i> <b><i>h</i></b> <i>· d</i> <b><i>a</i></b> <i>=∫</i> ∇ <i>·</i> <b><i>h</i></b> <i>dV</i>. Equality for arbitrary volumes yields <i>c<sub>V</sub>∂<sub>t</sub>T=-</i> ∇ <i>·</i> <b><i>h</i></b>, then <i>∂<sub>t</sub>T=D</i> ∇ <i><sup>2</sup>T</i>.</p>",
    "heading": "Integral-to-local conversion"
   },
   {
    "body": "<p>Draw the control volume and outward normal. Inventory stored energy, boundary flux, and internal sources. Write the integral balance first. Apply Gauss only to a closed boundary. Move the time derivative through the integral only when the volume and regularity permit. Then substitute material laws and check maxima, units, and boundary energy conservation.</p>",
    "heading": "How to approach a problem",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A body obeys source-free diffusion and has ∇ <i>T·n̂=0</i> on its entire boundary. Show its volume-integrated temperature is constant for constant <i>c<sub>V</sub></i>.</p><p><b>Plan.</b> Integrate local conservation and apply the boundary condition.</p><p><b>Solution.</b> <i>d∫ c<sub>V</sub>T dV/dt=-∮</i> <b><i>h</i></b> <i>· d</i> <b><i>a</i></b> <i>=κ∮</i> ∇ <i>T· d</i> <b><i>a</i></b> <i>=0</i>. Thus <i>∫ T dV</i> is constant.</p><p><b>Interpretation.</b> Diffusion redistributes heat internally but cannot change total energy without boundary flux or sources.</p><p><b>Check.</b> The mean temperature stays fixed while nonuniform modes decay.</p>",
    "heading": "Worked Example 7 - Insulated-body energy",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A uniform source <i>s</i> in an insulated body initially at uniform temperature has volumetric heat capacity <i>c<sub>V</sub></i>. Find the initial uniform heating rate.</p><p><b>Plan.</b> Add source power per volume to conservation.</p><p><b>Solution.</b> With no gradients or boundary flux, <i>c<sub>V</sub>∂<sub>t</sub>T=s</i>, so <i>∂<sub>t</sub>T=s/c<sub>V</sub></i>.</p><p><b>Interpretation.</b> The source changes the mean mode that pure diffusion would conserve.</p><p><b>Check.</b> Power per volume divided by energy per volume per kelvin gives kelvins per second.</p>",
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
    "body": "<p>Gauss's theorem does not create conservation; it translates a boundary flux into a volume divergence. Conservation is the physical postulate, while Fourier's law is a material response relation. Keeping these roles separate makes signs and assumptions easier to audit.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-03T-13-16.webp\" alt=\"Diffusion Control Volume · control volume + · outward normal fixes the sign of flux\"></button><figcaption>A control volume balances stored heat, outward conductive flux, and internal generation.</figcaption></figure>",
    "heading": "Misconception clinic",
    "kind": "alert"
   }
  ]
 },
 {
  "id": "5",
  "title": "The circulation of a vector field",
  "page": 13,
  "groups": [
   {
    "body": "<p>Circulation closes the path and asks whether tangent contributions favor one traversal sense. It is built from the same vector line integral as work but returns to the starting point. A constant field has zero closed circulation because endpoint displacement is zero, while a swirling field can have nonzero circulation. Orientation must be declared; clockwise and counterclockwise values are negatives.</p><p>The central claim is <b>circulation is the oriented closed line integral of the tangential field and diagnoses net rotational</b> <b>tendency along a loop</b>. This is more than a slogan. It specifies what must be measured, which mathematical object represents that measurement, and what may legitimately be inferred at a neighboring point. The equation to keep in view is <i>Γ<sub>C</sub>=∮ <sub>C</sub></i> <b><i>A</i></b> <i>· d</i> <b><i>ℓ</i></b> <i>.</i> Read it from left to right as an operation and from right to left as a reconstruction rule. The first reading predicts an observable from a known field; the second asks what field structure is required by an observed pattern.</p>"
   },
   {
    "heading": "Physical meaning before calculation",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>For polygons, integrate each directed side and add. Corners do not create extra terms; they merely change tangent direction.</p>",
    "heading": "Piecewise boundary sums"
   },
   {
    "body": "<p>Circulation uses a line tangent; flux uses a surface normal. The quantities have different dimensional elements and answer different geometric questions even when the same field appears.</p>",
    "heading": "Circulation versus flux"
   },
   {
    "body": "<p>Draw a traversal arrow. Parameterize each smooth segment in that direction. Evaluate the field on the path and compute tangent dot products. Add all segments. Reverse the result as a sign check. If the loop bounds a convenient surface and curl is simpler, prepare to use Stokes's theorem-but only with compatible orientation.</p>",
    "heading": "How to approach a problem",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> For <b><i>A</i></b> <i>=-yx̂+xŷ</i>, find counterclockwise circulation around <i>0≤ x≤ a,0≤ y≤ b</i>.</p><p><b>Plan.</b> Integrate four oriented sides.</p><p><b>Solution.</b> Bottom contributes (0); right contributes (ab); top contributes (ab); left contributes (0). Total is (2ab).</p><p><b>Interpretation.</b> The result equals constant curl <i>2ẑ</i> times area (ab).</p><p><b>Check.</b> Clockwise traversal gives (-2ab).</p>",
    "heading": "Worked Example 9 - Rectangle circulation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Show that a constant vector <b><i>A</i></b><i><sub>0</sub></i> has zero circulation around any closed piecewise smooth path.</p><p><b>Plan.</b> Factor the constant vector out of the integral.</p><p><b>Solution.</b> <i>∮</i> <b><i>A</i></b><i><sub>0</sub>· d</i> <b><i>r</i></b> <i>=</i> <b><i>A</i></b><i><sub>0</sub>·∮ d</i> <b><i>r</i></b> <i>=</i> <b><i>A</i></b><i><sub>0</sub>·(</i> <b><i>r</i></b><i><sub>f</sub>-</i> <b><i>r</i></b><i><sub>i</sub>)=0</i>.</p><p><b>Interpretation.</b> Nonzero local field is compatible with zero circulation.</p><p><b>Check.</b> The result follows solely from path closure, not from the loop's shape.</p>",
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
    "body": "<p>Circulation is not vector-field magnitude times perimeter unless the field is everywhere tangent with constant signed magnitude. On many loops the field changes and different sections cancel. Orientation must be retained through every segment.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-03T-15-17.webp\" alt=\"Circulation Stokes Patch · oriented path · reverse the path and the circulation changes sign\"></button><figcaption>Boundary circulation equals accumulated curl through an oriented spanning surface.</figcaption></figure>",
    "heading": "Misconception clinic",
    "kind": "alert"
   }
  ]
 },
 {
  "id": "6",
  "title": "The circulation around a square; Stokes' theorem",
  "page": 16,
  "groups": [
   {
    "body": "<p>On a tiny square, differences between tangential field values on opposite edges produce one component of curl times area. Tile a finite surface with tiny oriented patches. Every shared interior edge is traversed in opposite directions by its two neighboring patches, so its line integrals cancel. Only the outer boundary survives. The result is Stokes's theorem, valid for any smooth spanning surface with the same consistently oriented boundary.</p><p>The central claim is <b>circulation around a surface boundary equals the flux of curl through that surface because</b> <b>shared interior edge integrals cancel</b>. This is more than a slogan. It specifies what must be measured, which mathematical object represents that measurement, and what may legitimately be inferred at a neighboring point. The equation to keep in view is <i>∮ <sub>∂ S</sub></i> <b><i>A</i></b> <i>· d</i> <b><i>ℓ</i></b> <i>=∫<sub>S</sub>(</i> ∇ <i>×</i> <b><i>A</i></b> <i>)· d</i> <b><i>a</i></b> <i>.</i> Read it from left to right as an operation and from right to left as a reconstruction rule. The first reading predicts an observable from a known field; the second asks what field structure is required by an observed pattern.</p>"
   },
   {
    "heading": "Physical meaning before calculation",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Opposite-edge differences become cross derivatives, and right-hand orientation assigns the curl component normal to the patch.</p>",
    "heading": "Tiny-loop derivation"
   },
   {
    "body": "<p>Different surfaces sharing a boundary give the same curl flux when the field is smooth throughout the region between them, because both equal the one boundary circulation.</p>",
    "heading": "Surface independence and orientation"
   },
   {
    "body": "<p>Mark the surface normal first, then curl the right-hand fingers to obtain positive boundary traversal. Compute either boundary circulation or surface curl flux, whichever is simpler. If changing the spanning surface, inspect the swept region for singularities. For piecewise surfaces, orient adjacent patches consistently so internal edges cancel.</p>",
    "heading": "How to approach a problem",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> For <b><i>A</i></b> <i>=(-y/2)x̂+(x/2)ŷ</i>, find counterclockwise circulation around a radius-(R) circle.</p><p><b>Plan.</b> Compute curl and use the upward disk.</p><p><b>Solution.</b> ∇ <i>×</i> <b><i>A</i></b> <i>=ẑ</i>. Therefore circulation is <i>int<sub>S</sub>1,da=π R<sup>2</sup></i>.</p><p><b>Interpretation.</b> The field is tangent with magnitude (R/2), so direct circumference multiplication also gives (pi <i>R<sup>2</sup></i>).</p><p><b>Check.</b> Both routes confirm orientation and scaling.</p>",
    "heading": "Worked Example 11 - Stokes on a disk",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A loop bounds both a flat surface and a bulging surface. The vector field is smooth between them. Compare the two curl fluxes.</p><p><b>Plan.</b> Apply Stokes to each surface with the same boundary direction.</p><p><b>Solution.</b> Each curl flux equals the identical boundary circulation, so the values are equal despite different local normals and areas.</p><p><b>Interpretation.</b> The equality reflects divergence of curl being zero in the intervening smooth volume.</p><p><b>Check.</b> If a singularity lies between the surfaces, the smoothness argument must be revisited.</p>",
    "heading": "Worked Example 12 - Tilted spanning surface",
    "kind": "example"
   },
   {
    "body": "<p>If the surface normal is reversed but the boundary arrow is kept fixed, may Stokes's theorem be used unchanged?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. The orientation pair is inconsistent. Reversing the normal requires reversing positive boundary traversal; otherwise one side changes sign and the equality is misapplied.</p>"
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
    "body": "<p>Integral theorems translate local zeros into boundary independence. If curl vanishes over every spanning surface in a simply connected region, every closed circulation vanishes and line integrals are path independent, allowing a scalar potential. If divergence vanishes, closed flux is zero and field lines do not begin or end inside; locally a vector potential can represent the field as a curl. Holes and singularities can preserve nonzero loop or flux invariants despite pointwise zeros away from excluded sets.</p><p>The central claim is <b>curl-free fields admit scalar potentials locally, while divergence-free fields admit vector</b> <b>potentials locally, with global conclusions depending on domain topology</b>. This is more than a slogan. It specifies what must be measured, which mathematical object represents that measurement, and what may legitimately be inferred at a neighboring point. The equation to keep in view is ∇ <i>×</i> <b><i>A</i></b> <i>=0 ⇒</i> <b><i>A</i></b> <i>=</i> ∇ <i>ψ locally;</i> ∇ <i>·</i> <b><i>B</i></b> <i>=0 ⇒</i> <b><i>B</i></b> <i>=</i> ∇ <i>×</i> <b><i>C</i></b> <i>locally.</i> Read it from left to right as an operation and from right to left as a reconstruction rule. The first reading predicts an observable from a known field; the second asks what field structure is required by an observed pattern.</p>"
   },
   {
    "heading": "Physical meaning before calculation",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Path independence lets one define <i>ψ(</i> <b><i>r</i></b> <i>)</i> by integrating from a reference point. Smooth simply connected domains prevent inequivalent loops from winding around excluded structure.</p>",
    "heading": "Curl-free potential fields"
   },
   {
    "body": "<p>Zero divergence means no local source or sink. A vector-potential curl representation automatically satisfies the condition, but the potential is not unique.</p>",
    "heading": "Divergence-free solenoidal fields"
   },
   {
    "body": "<p>Compute the relevant local derivative. State the domain and excluded sets. For curl-free fields, compare loop classes and seek a scalar potential by integrating components consistently. For divergence-free fields, check closed flux and, if useful, construct a vector potential. Distinguish local existence from global single-valued existence.</p>",
    "heading": "How to approach a problem",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> For <b><i>A</i></b> <i>=(2xy)x̂+(x<sup>2</sup>+3y<sup>2</sup>)ŷ</i>, find a potential.</p><p><b>Plan.</b> Integrate the <i>x</i>-component with respect to <i>x</i>, then match the <i>y</i>-component.</p><p><b>Solution.</b> From <i>∂<sub>x</sub>ψ=2xy</i>, <i>ψ=x<sup>2</sup>y+g(y)</i>. Matching <i>∂<sub>y</sub>ψ=x<sup>2</sup>+g'(y)=x<sup>2</sup>+3y<sup>2</sup></i> gives <i>g=y<sup>3</sup>+constant</i>.</p><p><b>Interpretation.</b> The field is path independent on the whole plane.</p><p><b>Check.</b> Cross derivatives <i>2x</i> agree, confirming zero curl.</p>",
    "heading": "Worked Example 13 - Finding a scalar potential",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> In the punctured plane, <b><i>A</i></b> <i>=(-yx̂+xŷ)/(x<sup>2</sup>+y<sup>2</sup>)</i>. Discuss curl and circulation around a circle centered at the origin.</p><p><b>Plan.</b> Compute away from the origin and then integrate a winding loop.</p><p><b>Solution.</b> Curl is zero for <i>r&gt;0</i>, yet on a circle <b><i>A</i></b> <i>=φ̂/r</i>, so circulation is <i>2π</i>. The origin is excluded and the loop cannot shrink through it.</p><p><b>Interpretation.</b> Local curl-free behavior does not guarantee a global single-valued potential on a multiply connected domain.</p><p><b>Check.</b> A loop not winding around the origin can have zero circulation.</p>",
    "heading": "Worked Example 14 - Curl-free around a hole",
    "kind": "example"
   },
   {
    "body": "<p>Does a divergence-free field have zero flux through every open surface?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. It has zero net flux through closed surfaces. Flux can enter one part and leave another, and an individual open surface can have nonzero flux.</p>"
   },
   {
    "body": "<p>The words 'curl-free' and 'divergence-free' are not synonyms. One concerns loop circulation and scalar potentials; the other concerns closed flux and vector potentials. A field can satisfy either, both, or neither.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-03T-20-12.webp\" alt=\"Topology Curl Divergence · oriented path · reverse the path and the circulation changes sign\"></button><figcaption>A punctured domain separates local curl-free behavior from global path independence.</figcaption></figure>",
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
    "body": "<p>The chapter's results form a coherent boundary calculus. A gradient integrated along a one-dimensional path becomes values on its zero-dimensional endpoints. Divergence integrated over a three-dimensional volume becomes flux on its two-dimensional boundary. Curl integrated over a two-dimensional surface becomes circulation on its one-dimensional boundary. Orientation and cancellation make the pattern work. These theorems translate between local field equations and finite measurements.</p><p>The central claim is <b>the three central integral theorems pair local derivatives with boundaries of the next dimension</b>. This is more than a slogan. It specifies what must be measured, which mathematical object represents that measurement, and what may legitimately be inferred at a neighboring point. The equation to keep in view is <i>∫</i> ∇ <i>ψ· d</i> <b><i>r</i></b> <i>=Δψ, ∫<sub>V</sub></i> ∇ <i>·</i> <b><i>A</i></b> <i>dV=∮ <sub>∂ V</sub></i> <b><i>A</i></b> <i>· d</i> <b><i>a</i></b> <i>, ∫<sub>S</sub></i> ∇ <i>×</i> <b><i>A</i></b> <i>· d</i> <b><i>a</i></b> <i>=∮ <sub>∂ S</sub></i> <b><i>A</i></b> <i>· d</i> <b><i>ℓ</i></b> <i>.</i> Read it from left to right as an operation and from right to left as a reconstruction rule. The first reading predicts an observable from a known field; the second asks what field structure is required by an observed pattern.</p>"
   },
   {
    "heading": "Physical meaning before calculation",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Each theorem connects an interior derivative with data on the oriented boundary. Applying a boundary twice gives nothing because endpoints cancel, closed surfaces have no boundary, and closed boundary curves close.</p>",
    "heading": "Boundary hierarchy"
   },
   {
    "body": "<p>Integral methods excel when symmetry or boundary data simplify one side; differential methods excel for local evolution and general computation. They are equivalent under the theorem hypotheses.</p>",
    "heading": "Method selection"
   },
   {
    "body": "<p>Classify the domain dimension and boundary: path/endpoints, volume/closed surface, or surface/boundary loop. Match gradient, divergence, or curl. Declare orientation. Choose the side with simpler known data. Check theorem hypotheses and singularities. Finally translate the mathematical result back into change, net outflow, or circulation.</p>",
    "heading": "How to approach a problem",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> You know ∇ <i>·</i> <b><i>A</i></b> <i>=6</i> throughout a sphere of radius (R) and want total outward flux. Which route is shortest?</p><p><b>Plan.</b> Match a volume divergence to a closed boundary flux.</p><p><b>Solution.</b> Gauss's theorem gives <i>Phi=∫<sub>V</sub>6,dV=6(4π R<sup>3</sup>/3)=8π R<sup>3</sup></i>.</p><p><b>Interpretation.</b> No pointwise boundary field is needed.</p><p><b>Check.</b> The result scales as divergence times volume.</p>",
    "heading": "Worked Example 15 - Choosing the theorem",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For smooth (psi), explain why applying Stokes to <b><i>A</i></b> <i>=</i> ∇ <i>ψ</i> gives zero around every contractible loop.</p><p><b>Plan.</b> Combine curl-of-gradient identity with Stokes.</p><p><b>Solution.</b> The surface integrand is ∇ <i>×</i> ∇ <i>ψ=0</i>, so boundary circulation vanishes. This agrees with the gradient theorem because the loop's start and end coincide.</p><p><b>Interpretation.</b> Two independent theorems reveal the same boundary-of-boundary cancellation.</p><p><b>Check.</b> A singular or multivalued (psi) would require renewed domain analysis.</p>",
    "heading": "Worked Example 16 - A nested consistency check",
    "kind": "example"
   },
   {
    "body": "<p>Which theorem converts a known curl over a surface into a boundary measurement?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Stokes's theorem. The surface normal and boundary direction must obey the right-hand convention.</p>"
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
