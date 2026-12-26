Feynman.add('2-36', 'lessons', [
 {
  "id": "1",
  "title": "Magnetization currents",
  "page": 3,
  "groups": [
   {
    "body": "<p>How can a continuous magnetization field represent the net magnetic effect of microscopic atomic current loops without claiming that matter contains a smooth literal current at every point?</p>"
   },
   {
    "body": "<p>Magnetization <span class=\"fl-inline\">\\mathbf M</span> is magnetic dipole moment per unit volume. Picture a block with uniform <span class=\"fl-inline\">M_z</span>, cross-sectional area <span class=\"fl-inline\">ab</span> and height <span class=\"fl-inline\">d</span>. Its moment is <span class=\"fl-inline\">M_zabd</span>. A current loop around the cross section has moment <span class=\"fl-inline\">Iab</span>, so the equivalent current is <span class=\"fl-inline\">I=M_zd</span>. The current per unit height is <span class=\"fl-inline\">M_z</span>, measured in amperes per meter.</p><p>Currents on the shared faces of neighboring blocks cancel when their magnetizations agree. At an outer surface with unit outward normal <span class=\"fl-inline\">\\mathbf n</span>, the remaining sheet current runs along <span class=\"fl-inline\">\\mathbf M\\times\\mathbf n</span>. In the interior, unequal neighboring currents produce a volume current. In SI the two contributions and the total matter current are</p><span class=\"fl-display\">\\mathbf J_b=\\nabla \\times\\mathbf M,\\quad\\mathbf K_b=\\mathbf M\\times\\mathbf n,\\quad\\mathbf J_\\mathrm{matter}=\\mathbf J_\\mathrm{free}+\\mathbf J_b+\\frac{\\partial \\mathbf P}{\\partial t}</span><p>Here <span class=\"fl-inline\">\\mathbf J_b</span> denotes the magnetization current in the bulk. Polarization contributes its own current <span class=\"fl-inline\">\\partial_t\\mathbf P</span>, and <span class=\"fl-inline\">\\epsilon_0\\partial_t\\mathbf E</span> enters Maxwell–Ampère separately.</p>",
    "heading": "From a magnetic dipole density to a current"
   },
   {
    "body": "<p>Take two blocks separated along <span class=\"fl-inline\">x</span>. The right face of the first has current per unit height <span class=\"fl-inline\">+M_z(x)</span> along <span class=\"fl-inline\">y</span>, since <span class=\"fl-inline\">\\hat{\\mathbf z}\\times\\hat{\\mathbf x}=\\hat{\\mathbf y}</span>. The left face of its neighbor carries <span class=\"fl-inline\">-M_z(x+\\Delta x)</span> along <span class=\"fl-inline\">y</span>. Dividing the sum by the spacing gives a volume current density,</p><span class=\"fl-display\">\\frac{M_z(x)-M_z(x+\\Delta x)}{\\Delta x}\\longrightarrow-\\partial_x M_z.</span><p>An <span class=\"fl-inline\">x</span> magnetization varying along <span class=\"fl-inline\">z</span> contributes <span class=\"fl-inline\">+\\partial_z M_x</span> to the same component. Adding the terms yields</p><span class=\"fl-display\">J_{b,y}=\\partial_z M_x-\\partial_x M_z.</span><p>Cycling <span class=\"fl-inline\">x,y,z</span> supplies the other two components of <span class=\"fl-inline\">\\nabla\\times\\mathbf M</span>. At a sharp jump, keep the finite difference in the form of a sheet current. Counting both a singular curl there and an extra sheet would count the same current twice.</p>",
    "heading": "How neighboring faces give a curl"
   },
   {
    "body": "<p>The equivalent currents reproduce the field of the averaged magnetic moments. Their streamlines describe a macroscopic source and need not be literal paths of electrons between atoms. In a uniformly magnetized body the interior curl vanishes. The sheet current on any face where <span class=\"fl-inline\">\\mathbf M</span> has a tangential component still contributes to the external field.</p>",
    "heading": "What the current represents"
   },
   {
    "body": "<p>The bulk current has units <span class=\"fl-inline\">\\mathrm{A/m^2}</span>, while a surface current has units <span class=\"fl-inline\">\\mathrm{A/m}</span>. In a smooth region</p><span class=\"fl-display\">\\nabla\\cdot\\mathbf J_b=\\nabla\\cdot(\\nabla\\times\\mathbf M)=0.</span><p>A cylinder magnetized uniformly along <span class=\"fl-inline\">+\\hat{\\mathbf z}</span> carries a sheet current around its curved side in <span class=\"fl-inline\">+\\hat{\\boldsymbol\\phi}</span>, like the windings of a solenoid. Its flat ends have zero sheet current because their normals lie along the magnetization axis.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The representation averages over distances large compared with atomic structure. It does not resolve spin density, orbital currents, surfaces only a few atoms thick, nonlocal response, or quantum exchange. Discontinuous <b><i>M</i></b> must be handled with the explicit sheet current rather than an ordinary derivative alone.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Zero ∇ <i>×</i> <b><i>M</i></b> inside a uniformly magnetized bar does not imply zero magnetic effect. The outer surface current remains and produces the bar-magnet field.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Equivalent magnetization currents let Maxwell's equations calculate fields of permanent magnets, magnetic media, domain boundaries, and magnetized components using familiar current-source methods.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-36T-05-16.webp\" alt=\"Magnetization Currents · free current sets H; magnetization and core geometry shape B and the air-gap field\"></button><figcaption>Neighboring microscopic loops cancel internally, leaving curl-related volume current and boundary sheet current.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Two thick magnetic layers meet at the plane <span class=\"fl-inline\">x=0</span>. The material on the left has <span class=\"fl-inline\">\\mathbf M_1=900\\hat{\\mathbf z}\\,\\mathrm{A/m}</span> and the one on the right has <span class=\"fl-inline\">\\mathbf M_2=350\\hat{\\mathbf z}\\,\\mathrm{A/m}</span>. Each is uniform. Is any current left where the atomic loops touch across the boundary?</p><p>Use each layer's own outward normal. The left layer ends with normal <span class=\"fl-inline\">+\\hat{\\mathbf x}</span>, so its boundary current runs in <span class=\"fl-inline\">+\\hat{\\mathbf y}</span>. The right layer starts with the opposite normal. Its edge currents partially cancel those of its neighbor.</p><span class=\"fl-display\">\\begin{aligned}\\mathbf K_b&amp;=(\\mathbf M_1-\\mathbf M_2)\\times\\hat{\\mathbf x}\\\\&amp;=550\\hat{\\mathbf y}\\,\\mathrm{A/m}.\\end{aligned}</span><p>A cut 2 cm long parallel to <span class=\"fl-inline\">z</span> therefore intercepts <span class=\"fl-inline\">550(0.020)=11</span> A of equivalent current. The curl vanishes inside either bulk region. It is the abrupt change across the join that matters here.</p>",
    "heading": "Worked example - Current at a buried interface",
    "kind": "example"
   },
   {
    "body": "<p>Keep the two magnitudes but turn both magnetizations into the positive <span class=\"fl-inline\">x</span> direction. How much bound current now runs along the join?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Both magnetizations are parallel to the interface normal, so both cross products vanish. A jump in the component of magnetization normal to the interface can affect the normal component of <span class=\"fl-inline\">\\mathbf H</span> without supplying any boundary current.</p>"
   },
   {
    "heading": "Worked example - A bulk current with a return path on the surface",
    "kind": "example",
    "body": "<p><b>Problem.</b> In a long cylinder of radius <span class=\"fl-inline\">a</span> the magnetization is <span class=\"fl-inline\">\\mathbf M=\\beta r\\hat{\\boldsymbol\\phi}</span>, with <span class=\"fl-inline\">\\beta&gt;0</span> and <span class=\"fl-inline\">r</span> measured from the axis. The exterior is unmagnetized. Find the net axial magnetization current through a cross section, including the wall.</p><p><b>Solution.</b> Take a circle of radius <span class=\"fl-inline\">s&lt;a</span>. Stokes’ theorem turns the flux of <span class=\"fl-inline\">\\nabla\\times\\mathbf M</span> through the disk into a circulation,</p><span class=\"fl-display\">I_b(s)=2\\pi s M_\\phi(s)=2\\pi\\beta s^2.</span><p>Dividing by the disk area gives <span class=\"fl-inline\">2\\beta</span> for every radius, consistent with a uniform axial bulk density <span class=\"fl-inline\">J_{b,z}=2\\beta</span>. On the cylindrical wall, <span class=\"fl-inline\">\\hat{\\boldsymbol\\phi}\\times\\hat{\\mathbf r}=-\\hat{\\mathbf z}</span>, so</p><span class=\"fl-display\">K_{b,z}=-\\beta a,\\qquad I_{\\rm wall}=2\\pi aK_{b,z}=-2\\pi\\beta a^2.</span><p>The surface current returns exactly the current in the bulk. A loop outside the cylinder sees zero net enclosed magnetization current.</p>"
   },
   {
    "heading": "Self-check · Moving the counting loop",
    "kind": "check",
    "body": "<p>For this cylinder, what fraction of the positive bulk current crosses a disk of radius <span class=\"fl-inline\">a/2</span>? Does that fraction change when <span class=\"fl-inline\">\\beta</span> doubles?</p>",
    "answer": "<p>Inside the cylinder the axial bulk current density is uniform, <span class=\"fl-inline\">J_{b,z}=2\\beta</span>. Multiply by the area of the smaller disk and divide by the bulk current just inside the wall,</p><span class=\"fl-display\">\\frac{I_b(a/2)}{I_b(a^-)}=\\frac{2\\beta\\pi(a/2)^2}{2\\beta\\pi a^2}=\\frac14.</span><p>Doubling <span class=\"fl-inline\">\\beta</span> doubles both currents and leaves this fraction fixed. If we included the return sheet in the denominator, the net current would be zero and the ratio would be undefined.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The field H",
  "page": 5,
  "groups": [
   {
    "body": "<p>Why introduce <b><i>H</i></b>, what sources does it organize, and how can one avoid the historical confusion produced by competing magnetic unit conventions?</p>"
   },
   {
    "body": "<p>Separate the current of magnetization from the free current, and include polarization in <span class=\"fl-inline\">\\mathbf D=\\epsilon_0\\mathbf E+\\mathbf P</span>. Maxwell–Ampère then gives</p><span class=\"fl-display\">\\frac{\\nabla\\times\\mathbf B}{\\mu_0}=\\mathbf J_{\\rm free}+\\nabla\\times\\mathbf M+\\partial_t\\mathbf D.</span><p>Move <span class=\"fl-inline\">\\nabla\\times\\mathbf M</span> to the left. The combination inside the curl defines the auxiliary field <span class=\"fl-inline\">\\mathbf H=\\mathbf B/\\mu_0-\\mathbf M</span>, giving</p><span class=\"fl-display\">\\mathbf B=\\mu_0 (\\mathbf H+\\mathbf M),\\quad\\nabla \\times\\mathbf H=\\mathbf J_\\mathrm{free}+\\frac{\\partial \\mathbf D}{\\partial t},\\quad\\nabla \\cdot \\mathbf B=0</span><p>In SI, <span class=\"fl-inline\">\\mathbf H</span> and <span class=\"fl-inline\">\\mathbf M</span> have units of amperes per meter, and <span class=\"fl-inline\">\\mathbf B</span> is measured in tesla. The lecture also considers an older rescaled convention in which <span class=\"fl-inline\">H</span> has the same units as <span class=\"fl-inline\">B</span>. Compare the definitions before comparing numerical values.</p>",
    "heading": "Organizing the sources in SI"
   },
   {
    "body": "<p>For a fixed loop with oriented spanning surface <span class=\"fl-inline\">S</span>, Stokes’ theorem gives</p><span class=\"fl-display\">\\oint_{\\partial S}\\mathbf H\\cdot d\\boldsymbol\\ell=I_{\\rm free}+\\frac{d}{dt}\\int_S\\mathbf D\\cdot d\\mathbf a.</span><p>In magnetostatics the last term vanishes, so the circulation counts the free current through <span class=\"fl-inline\">S</span>. During charging, a surface crossing a capacitor gap can give a nonzero circulation even though no free charge crosses the gap.</p><p>Shrink a rectangular loop across an interface. If <span class=\"fl-inline\">\\partial_t\\mathbf D</span> stays finite, the displacement contribution goes to zero with the loop area. A free sheet current can survive this limit. With <span class=\"fl-inline\">\\hat{\\mathbf n}</span> pointing from medium 1 to medium 2,</p><span class=\"fl-display\">\\hat{\\mathbf n}\\times(\\mathbf H_2-\\mathbf H_1)=\\mathbf K_{\\rm free}.</span><p>A thin pillbox applied to <span class=\"fl-inline\">\\nabla\\cdot\\mathbf B=0</span> gives the independent normal condition</p><span class=\"fl-display\">\\hat{\\mathbf n}\\cdot(\\mathbf B_2-\\mathbf B_1)=0.</span><p>Even at zero free sheet current the tangential component of <span class=\"fl-inline\">\\mathbf B</span> can change when the magnetization changes.</p>",
    "heading": "What a loop and a pillbox measure"
   },
   {
    "body": "<p>A flux measurement uses <span class=\"fl-inline\">\\int\\mathbf B\\cdot d\\mathbf a</span>, and the magnetic force on a moving point charge is <span class=\"fl-inline\">q\\mathbf v\\times\\mathbf B</span>. The separation of free and bound currents depends on the macroscopic description of the material. Once that separation is specified, <span class=\"fl-inline\">\\mathbf H</span> helps find the field produced by a winding in the presence of a magnetic core.</p>",
    "heading": "Which field enters a measurement?"
   },
   {
    "body": "<p>In vacuum <span class=\"fl-inline\">\\mathbf M=0</span>, giving <span class=\"fl-inline\">\\mathbf B=\\mu_0\\mathbf H</span>. In a magnetized medium the two terms <span class=\"fl-inline\">\\mu_0\\mathbf H</span> and <span class=\"fl-inline\">\\mu_0\\mathbf M</span> both have units of tesla. Taking the divergence of their sum yields</p><span class=\"fl-display\">\\nabla\\cdot\\mathbf H=-\\nabla\\cdot\\mathbf M.</span><p>Thus a vanishing curl of <span class=\"fl-inline\">\\mathbf H</span> in a static region without free currents still permits a nonzero field set by magnetization and boundary data.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>To solve for <span class=\"fl-inline\">\\mathbf H</span>, supply the geometry, the boundary data and a material relation. A linear isotropic medium with no permanent magnetization allows <span class=\"fl-inline\">\\mathbf M=\\chi_m\\mathbf H</span> and hence</p><span class=\"fl-display\">\\mathbf B=\\mu_0(1+\\chi_m)\\mathbf H.</span><p>A nonlinear material can have a field-dependent slope. An anisotropic response can turn the magnetization away from the applied field, and hysteresis can make the response depend on the past. The definition of <span class=\"fl-inline\">\\mathbf H</span> survives all three effects.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A loop with zero circulation need not have zero field at every point. For example, a constant nonzero <span class=\"fl-inline\">\\mathbf H</span> gives equal and opposite contributions on the two parallel sides of a rectangular loop. Boundary conditions are needed to distinguish that solution from the zero field.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The <i>H</i> field makes toroids, magnetic circuits, transformer cores, and electromagnets tractable because line integrals directly count ampere-turns of free winding current.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-36T-07-14.webp\" alt=\"H Field Sources · free current sets H; magnetization and core geometry shape B and the air-gap field\"></button><figcaption>The modern SI H field packages bound current so its circulation counts free ampere-turns.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A field in air makes an angle of <span class=\"fl-inline\">30^\\circ</span> to the normal of a flat magnetic slab of relative permeability 4. There is no free surface current. Find the direction just inside the slab, taking the material to be linear and isotropic.</p><p>The thin pillbox for <span class=\"fl-inline\">\\nabla\\cdot\\mathbf B=0</span> gives equal normal components of <span class=\"fl-inline\">\\mathbf B</span>. The thin rectangular loop for <span class=\"fl-inline\">\\mathbf H</span> gives equal tangential components of <span class=\"fl-inline\">\\mathbf H</span>. Write both results in terms of the components of <span class=\"fl-inline\">\\mathbf B</span>.</p><span class=\"fl-display\">B_{2n}=B_{1n},\\qquad B_{2t}=4 B_{1t}.</span><p>The angle from the normal is fixed by the ratio of these components.</p><span class=\"fl-display\">\\tan\\theta_2=4\\tan30^\\circ=\\frac{4}{\\sqrt3}.</span><p>Thus the field turns to about <span class=\"fl-inline\">66.6^\\circ</span> from the normal. The change of tangential <span class=\"fl-inline\">\\mathbf B</span> is consistent with a bound sheet current even though the free sheet current is zero.</p>",
    "heading": "Worked example - How a field turns at a material boundary",
    "kind": "example"
   },
   {
    "body": "<p>Does the same slab turn a field that is exactly normal to the interface? Which field magnitude changes in that case?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>No. The tangential component starts at zero and remains zero. The continuous normal component accounts for all of <span class=\"fl-inline\">\\mathbf B</span>, so its magnitude stays fixed. Inside the slab <span class=\"fl-inline\">H=B/(4\\mu_0)</span> is one quarter of its value in air.</p>"
   },
   {
    "heading": "Worked example - Comparing two surfaces of a charging capacitor",
    "kind": "example",
    "body": "<p><b>Problem.</b> A circular parallel-plate capacitor of radius <span class=\"fl-inline\">a=4.0\\,\\mathrm{cm}</span> charges at <span class=\"fl-inline\">I=0.80\\,\\mathrm A</span>. Assume axial symmetry, uniform displacement in the narrow gap and negligible fringing. Find <span class=\"fl-inline\">H_\\phi</span> halfway from the axis to the edge, and compare the circulation at the rim with that around the supply wire.</p><p><b>Solution.</b> The free charge on a plate is <span class=\"fl-inline\">Q=\\pi a^2D</span>. Hence <span class=\"fl-inline\">\\partial_t D=I/(\\pi a^2)</span>. A disk of radius <span class=\"fl-inline\">r\\le a</span> in the gap intercepts just a fraction of that displacement current,</p><span class=\"fl-display\">2\\pi rH_\\phi=I\\frac{r^2}{a^2},\\qquad H_\\phi=\\frac{Ir}{2\\pi a^2}.</span><p>At <span class=\"fl-inline\">r=a/2</span> the enclosed current is <span class=\"fl-inline\">0.20\\,\\mathrm A</span> and <span class=\"fl-inline\">H_\\phi=I/(4\\pi a)\\simeq1.59\\,\\mathrm{A/m}</span>. The circulation at <span class=\"fl-inline\">r=a</span> is the full <span class=\"fl-inline\">0.80\\,\\mathrm A</span>. A surface bowed around the plate to cut the supply wire gives the same result, now from free current in the ideal lead. Omitting the displacement term would give contradictory results for the two surfaces.</p>"
   },
   {
    "heading": "Self-check · Half the displacement current",
    "kind": "check",
    "body": "<p>At what radius inside the ideal capacitor gap does the loop enclose half the total displacement current? What fraction of the rim field is present there?</p>",
    "answer": "<p>The enclosed displacement current is proportional to disk area. To intercept half the current, set <span class=\"fl-inline\">r^2/a^2=1/2</span>. This gives <span class=\"fl-inline\">r=a/\\sqrt2\\simeq2.83\\,\\mathrm{cm}</span>. The field is the circulation divided by the circumference, so</p><span class=\"fl-display\">\\frac{H_\\phi(r)}{H_\\phi(a)}=\\frac{I_{\\rm enc}}I\\frac ar=\\frac12\\sqrt2\\approx0.707.</span><p>The shorter circumference partly offsets the smaller circulation. Enclosing half the current leaves more than half the rim field.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "The magnetization curve",
  "page": 7,
  "groups": [
   {
    "body": "<p>How does a toroidal specimen reveal nonlinear, saturating, and history-dependent relations among applied ampere-turns, <i>H</i>, <i>M</i>, and <i>B</i>?</p>"
   },
   {
    "body": "<p>For a tightly wound toroid of mean path length <i>l</i> carrying <i>N<sub>t</sub></i> turns and current <i>I</i>, symmetry gives <i>H≈ N<sub>t</sub>I/l</i>. A sensing winding obtains <i>B</i> from flux linkage and Faraday's law. Beginning from a demagnetized state and increasing <i>H</i> traces an initial magnetization curve. Cycling through positive and negative saturation traces a hysteresis loop with remanent flux density <i>B<sub>r</sub></i> at <i>H=0</i> and coercive field magnitude <i>H<sub>c</sub></i> needed to reach <i>B=0</i>.</p><span class=\"fl-display\">H\\approx\\frac{N_t I}l,\\quad B=\\mu_0 (H+M),\\quad\\mu _\\mathrm{ch}=\\frac BH,\\quad\\mu _\\mathrm{diff}=\\frac{dB}{dH}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>A drive winding supplies the free current. A separate sensing winding of <span class=\"fl-inline\">N_s</span> turns measures the changing flux through area <span class=\"fl-inline\">A</span>. For nearly uniform fields in a thin toroid,</p><span class=\"fl-display\">H(t)\\simeq\\frac{N_t I(t)}{l},\\qquad \\mathcal E_s=-N_s A\\,\\frac{dB}{dt}.</span><p>Integrate the pickup signal starting from a calibrated value and pair it with the drive current at the same instant.</p><span class=\"fl-display\">B(t)=B(t_0)-\\frac{1}{N_sA}\\int_{t_0}^t\\mathcal E_s(t')\\,dt'</span><p>Repeating on the return path tests whether the same <span class=\"fl-inline\">H</span> produces the same <span class=\"fl-inline\">B</span>. Pinning and metastability can make the paths differ. On a chosen branch, domain wall motion and rotation can make the tangent steep. As <span class=\"fl-inline\">M</span> approaches saturation, <span class=\"fl-inline\">dM/dH</span> becomes small.</p><span class=\"fl-display\">\\frac{dB}{dH}=\\mu_0\\left(1+\\frac{dM}{dH}\\right)\\longrightarrow\\mu_0</span><p>The chord <span class=\"fl-inline\">B/H</span> can remain large even while this local slope approaches the vacuum value.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The loop is a record of memory. Remanence describes what remains after the magnetizing drive returns to zero; coercivity describes the reverse drive needed for a specified zero crossing. Saturation means <i>M</i> changes little with further field, not that <i>B</i> becomes absolutely constant because the <i>μ<sub>0</sub>H</i> term remains.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>A reversible linear material gives one straight line and zero loop area. The slope <i>dB/dH</i> has units henries per meter, whereas relative permeability divides by <i>μ<sub>0</sub></i>. The initial curve, a major loop, and a minor loop must not be mixed when quoting material parameters.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Curves depend on temperature, frequency, maximum excursion, stress, specimen shape, prior demagnetization, and processing. A toroid reduces demagnetizing fields but does not remove eddy currents or dynamic lag. Scalar plots suppress tensor anisotropy.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A ferromagnet does not have one universal function <i>B=f(H)</i>. Even at the same <i>H</i>, different histories can produce different <i>B</i>, and a catalog permeability may be chord, differential, maximum, initial, or effective permeability.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Magnetization curves select transformer steels, permanent magnets, recording materials, actuators, inductors, and operating points while predicting saturation, memory, and cyclic loss.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-36T-09-14.webp\" alt=\"Bh Curve · temperature and field control alignment, susceptibility, entropy, and hysteresis\"></button><figcaption>Initial, major, and minor B-H paths distinguish saturation, remanence, coercivity, and tangent slope.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A 50-turn sensing winding surrounds a toroid of cross-sectional area <span class=\"fl-inline\">2.0\\,\\mathrm{cm^2}</span>. A ramp of the drive current induces a constant <span class=\"fl-inline\">-30</span> mV in the winding for 40 ms. The initial flux density along the marked positive normal is 0.12 T. Find the final flux density.</p><p>Each turn links approximately the same flux. Faraday's sign for the measured emf gives <span class=\"fl-inline\">\\mathcal E=-N_s A\\,dB/dt</span>. Integrating avoids having to know how the material responds at each instant.</p><span class=\"fl-display\">\\begin{aligned}\\Delta B&amp;=-\\frac{\\int\\mathcal E\\,dt}{N_s A}\\\\&amp;=\\frac{0.030(0.040)}{50(2.0\\times10^{-4})}\\\\&amp;=0.12\\,\\mathrm T.\\end{aligned}</span><p>The endpoint is 0.24 T. Record it against the final drive current converted to <span class=\"fl-inline\">H</span>. Repeating on a downward ramp traces the return branch. Remember that the pickup coil only recorded a change of flux.</p>",
    "heading": "Worked example - Reconstructing one point on a magnetization curve",
    "kind": "example"
   },
   {
    "body": "<p>The drive is held fixed and the pickup voltage settles to zero. Can you infer that the core has returned to zero flux density?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>No. A vanishing emf indicates a stationary flux. After the stated ramp the coil can read zero while the flux density stays at 0.24 T. Determining the absolute value by integration requires an initial value or an independent calibration.</p>"
   },
   {
    "heading": "Self-check · Detect a voltage offset",
    "kind": "check",
    "body": "<p>After a repeatable full cycle of duration <span class=\"fl-inline\">0.10\\,\\mathrm s</span>, a 50-turn pickup of area <span class=\"fl-inline\">2.0\\,\\mathrm{cm^2}</span> implies that <span class=\"fl-inline\">B</span> drifted upward by <span class=\"fl-inline\">0.010\\,\\mathrm T</span>. If the entire error is a constant voltage offset in the measured emf, find its sign and magnitude.</p>",
    "answer": "<p>A closed cycle has zero net change of <span class=\"fl-inline\">B</span>. Apply the integration formula to the spurious change alone.</p><span class=\"fl-display\">\\mathcal E_{\\rm off}=-\\frac{N_s A\\Delta B_{\\rm app}}{\\Delta t}=-1.0\\,\\mathrm{mV}</span><p>Adding <span class=\"fl-inline\">1.0\\,\\mathrm{mV}</span> to the measured signal before integration removes that drift. This correction relies on independent evidence that the material actually returns to its initial state.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Iron-core inductances",
  "page": 9,
  "groups": [
   {
    "body": "<p>How does a magnetic core increase flux linkage and inductance, and why do nonlinearity and hysteresis prevent one constant inductance from describing every operating condition?</p>"
   },
   {
    "body": "<p>A winding of <i>N<sub>t</sub></i> turns around a core links flux <i>Φ=BA</i> and has linkage <i>λ=N<sub>t</sub>Φ</i>. Terminal voltage satisfies <i>v=dλ/dt</i> apart from winding resistance and sign convention. In a linear toroid, <i>B=μ H</i> gives <i>L=μ N<sub>t</sub><sup>2</sup>A/l</i>. In a nonlinear core, secant inductance <i>λ/I</i> and incremental inductance <i>dλ/dI</i> differ; the latter follows differential permeability around a biased operating point.</p><span class=\"fl-display\">\\lambda =N_t BA,\\quad v=\\frac{d\\lambda }{dt},\\quad L_\\mathrm{lin}=\\frac{\\mu  N_t^2 A}l,\\quad L_\\mathrm{inc}=\\frac{d\\lambda }{dI}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For a uniform toroid on a specified magnetization branch, write the flux linkage as a function of current. Differentiate with the geometry fixed.</p><span class=\"fl-display\">\\lambda=N_t A B\\!\\left(\\frac{N_t I}{l}\\right),\\qquad L_{\\rm inc}=\\frac{N_t^2 A}{l}\\frac{dB}{dH}</span><p>If <span class=\"fl-inline\">B=\\mu H</span> with constant permeability, the derivative equals <span class=\"fl-inline\">B/H</span> and the linkage is proportional to current. In a biased nonlinear core the derivative controls the small change in linkage.</p><p>With the resistive drop removed, the electrical work delivered to the magnetic system is <span class=\"fl-inline\">dW=Iv\\,dt=I\\,d\\lambda</span>. Substitute <span class=\"fl-inline\">I=Hl/N_t</span> and <span class=\"fl-inline\">d\\lambda=N_t A\\,dB</span>.</p><span class=\"fl-display\">\\frac{dW}{Al}=H\\,dB</span><p>For reversible magnetization the integral gives stored energy per volume. Over a quasistatic hysteresis cycle the net input per volume <span class=\"fl-inline\">\\oint H\\,dB</span> is the loop area dissipated as heat.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The core does not create energy. Its magnetization lets a given free current establish larger linkage, but energy storage, loss, and waveform distortion depend on the path. A narrow loop and high differential permeability are valuable for low-loss small-signal components; a large swing near saturation reduces incremental inductance and creates harmonics.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>For constant <i>μ</i>, both <i>w=∫ H dB</i> and magnetic coenergy <i>w'=∫ B dH</i> equal <i>BH/2</i>. Inductance scales as turns squared and cross-sectional area, and inversely with path length. The loop area <i>∮ H dB</i> has joules per cubic meter.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The ideal formula neglects leakage flux, fringing, winding resistance, parasitic capacitance, eddy currents, skin effect, temperature, and frequency dependence. In hysteretic media, stored recoverable energy and total supplied energy must be distinguished.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Using <i>L=λ/I</i> and <i>L=dλ/dI</i> as if they were identical can badly mispredict ripple, transients, and saturation. Likewise, the area of a <i>B</i>-<i>H</i> loop is energy per volume per cycle, not power until multiplied by frequency and volume.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The analysis explains compact inductors, transformer action, magnetizing current, core loss, waveform distortion, bias-dependent incremental inductance, and why laminations or ferrites are chosen at different frequencies.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-36T-10-14.webp\" alt=\"Iron Core Inductor · free current sets H; magnetization and core geometry shape B and the air-gap field\"></button><figcaption>Core flux linkage produces large inductance while differential response and loop area govern ripple and loss.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>After accounting for winding resistance, a steady 6 V is applied to the magnetic part of a coil. Along the increasing-current branch its incremental inductance is approximately 30 mH up to 0.40 A, then 3.0 mH. How long does a ramp from zero to 0.70 A take?</p><p>On a given branch the terminal voltage equals <span class=\"fl-inline\">d\\lambda/dt=(d\\lambda/dI)(dI/dt)</span>. Each interval with nearly constant incremental inductance therefore takes <span class=\"fl-inline\">L_{\\rm inc}\\Delta I/v</span>.</p><span class=\"fl-display\">\\begin{aligned}t_1&amp;=0.030(0.40)/6=2.0\\,\\mathrm{ms},\\\\ t_2&amp;=0.0030(0.30)/6=0.15\\,\\mathrm{ms}.\\end{aligned}</span><p>After 2.15 ms the current has reached its target. The falling slope of the flux-linkage curve at saturation means the same voltage now drives the current upward ten times faster.</p>",
    "heading": "Worked example - The sudden steepening of a current ramp",
    "kind": "example"
   },
   {
    "body": "<p>What change of flux linkage should a voltmeter and timer imply for the whole pulse? Check by adding the two pieces of the magnetic curve.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The integral of voltage is <span class=\"fl-inline\">6(0.00215)=0.0129</span> Wb-turn. The changes of linkage are <span class=\"fl-inline\">0.030(0.40)=0.012</span> and <span class=\"fl-inline\">0.0030(0.30)=0.00090</span> Wb-turn. Adding them gives the same answer even though the current slope changed sharply.</p>"
   },
   {
    "heading": "Worked Example · Integrate energy through the bend in the curve",
    "kind": "example",
    "body": "<p>For the previous 6 V ramp take the two incremental inductances to be exact and the response reversible. The slope is <span class=\"fl-inline\">30\\,\\mathrm{mH}</span> from zero to <span class=\"fl-inline\">0.40\\,\\mathrm A</span> and <span class=\"fl-inline\">3.0\\,\\mathrm{mH}</span> from there to <span class=\"fl-inline\">0.70\\,\\mathrm A</span>. How much energy enters the field?</p><p><b>Solution.</b> Integrate <span class=\"fl-inline\">I\\,d\\lambda=I L_{\\rm inc}\\,dI</span> separately on each straight segment. The current at the start of the second segment matters.</p><span class=\"fl-display\">W_1=\\tfrac12(0.030)(0.40)^2=2.40\\,\\mathrm{mJ}</span><span class=\"fl-display\">W_2=\\tfrac12(0.0030)(0.70^2-0.40^2)=0.495\\,\\mathrm{mJ}</span><p>The total is <span class=\"fl-inline\">2.895\\,\\mathrm{mJ}</span>. Each current ramp is linear in time. Its mean current times 6 V times its duration gives the same work.</p>"
   },
   {
    "heading": "Self-check · Try the chord inductance",
    "kind": "check",
    "body": "<p>The ramp starts with zero linkage and ends at <span class=\"fl-inline\">0.0129\\,\\mathrm{Wb\\,turn}</span>. Does using the endpoint chord inductance in <span class=\"fl-inline\">\\tfrac12 L I^2</span> recover the work?</p>",
    "answer": "<p>The endpoint ratio is <span class=\"fl-inline\">L_{\\rm chord}=\\lambda_f/I_f</span>. A straight line from the origin would give</p><span class=\"fl-display\">W_{\\rm chord}=\\frac{\\lambda_f I_f}{2}=\\frac{(0.0129)(0.70)}2\\,\\mathrm J=4.515\\,\\mathrm{mJ}.</span><p>This exceeds the integrated work of <span class=\"fl-inline\">2.895\\,\\mathrm{mJ}</span> by <span class=\"fl-inline\">1.620\\,\\mathrm{mJ}</span>. In the actual ramp most of the linkage is gained while the current in <span class=\"fl-inline\">I\\,d\\lambda</span> is still small. The endpoint alone does not give the area under the <span class=\"fl-inline\">I</span> versus <span class=\"fl-inline\">\\lambda</span> curve.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Electromagnets",
  "page": 11,
  "groups": [
   {
    "body": "<p>How do an iron yoke and an air gap share magnetomotive force, and how do saturation, history, fringing, and reluctance determine the field and force?</p>"
   },
   {
    "body": "<p>A high-permeability yoke of length <i>l<sub>c</sub></i> and an air gap of length <i>g</i> form an approximate series magnetic circuit with common flux when leakage is small. Ampere's law gives <i>N<sub>t</sub>I=H<sub>c</sub>l<sub>c</sub>+H<sub>g</sub>g</i>. In the gap <i>H<sub>g</sub>=B/μ<sub>0</sub></i>; in the core <i>H<sub>c</sub></i> must be read from the appropriate material branch. For a linear approximation the reluctances add and <i>Φ=N<sub>t</sub>I/R</i>.</p><span class=\"fl-display\">N_t I=H_c l_c+\\frac{Bg}{\\mu_0 },\\quad\\mathcal R=\\frac{l_c}{\\mu _c A}+\\frac g{\\mu_0  A},\\quad\\Phi=\\frac{N_t I}{\\mathcal R},\\quad F\\approx\\frac{B^2 A}{2\\mu_0 }</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>With negligible leakage and fringing, equal core and gap areas have a common normal flux density <span class=\"fl-inline\">B=\\Phi/A</span>. The gap costs <span class=\"fl-inline\">Bg/\\mu_0</span> ampere-turns. The rest of the winding drive is available for the core.</p><span class=\"fl-display\">H_c=\\frac{N_t I}{l_c}-\\frac{g}{\\mu_0l_c}B</span><p>Intersect this straight line with the appropriate measured core branch. For a linear core <span class=\"fl-inline\">H_c=B/\\mu_c</span>, so the total drive is the sum of two reluctance drops.</p><span class=\"fl-display\">N_tI=\\Phi\\left(\\frac{l_c}{\\mu_c A}+\\frac{g}{\\mu_0 A}\\right)</span><p>A short gap can dominate because <span class=\"fl-inline\">\\mu_c/\\mu_0</span> is large. To obtain the force, imagine increasing the gap at fixed flux, with the core path unchanged. The field density in the added gap volume is <span class=\"fl-inline\">B^2/(2\\mu_0)</span>. For a reversible virtual displacement with negligible fringing,</p><span class=\"fl-display\">F_g=-\\left(\\frac{\\partial U}{\\partial g}\\right)_\\Phi=-\\frac{B^2A}{2\\mu_0}.</span><p>The negative sign means attraction toward smaller gap. At fixed current the source can do work, so the corresponding derivative uses magnetic coenergy.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Iron provides a low-reluctance return path, while the gap stores much of the usable magnetic energy and stabilizes the response against core permeability variation. At high current the core approaches saturation, so additional ampere-turns fall increasingly across the core and gap field grows less efficiently. Remanence can leave force or flux at zero current.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>If <i>g</i> dominates and the core drop is negligible, <i>B≈μ<sub>0</sub>N<sub>t</sub>I/g</i>. Doubling gap length halves this ideal field for fixed ampere-turns. Force scales with area and <i>B<sup>2</sup></i>, is attractive for either field polarity, and has newtons because magnetic pressure is <i>B<sup>2</sup>/(2μ<sub>0</sub>)</i>.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Real gaps fringe, flux leaks, corners crowd field, cross sections vary, armatures move, coils heat, and hysteresis chooses the operating branch. The simple force formula assumes a nearly uniform gap and neglects mechanical compliance and dynamic eddy-current effects.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The same flux does not imply the same <i>H</i> in core and gap. <i>B</i> may be nearly continuous while the lower-permeability gap requires a much larger <i>H</i> and consumes most of the ampere-turns.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Magnetic-circuit and load-line methods design relays, lifting magnets, solenoids, loudspeakers, motors, sensors, magnetic bearings, and permanent-magnet operating points.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-36T-12-15.webp\" alt=\"Electromagnet Gap · free current sets H; magnetization and core geometry shape B and the air-gap field\"></button><figcaption>A core and gap share flux but divide ampere-turns according to reluctance and the nonlinear core branch.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A 400-turn electromagnet has a 0.50 m iron path and one 0.80 mm air gap of the same cross section. At the desired 1.2 T the measured core curve gives <span class=\"fl-inline\">H_c=600\\,\\mathrm{A/m}</span>. What current should be supplied, ignoring leakage and fringing?</p><p>The flux density is approximately the same in both materials. Integrate <span class=\"fl-inline\">H</span> over each length separately because the field strengths needed to produce that flux density differ.</p><span class=\"fl-display\">\\begin{aligned}H_c l_c&amp;=600(0.50)=300\\,\\mathrm A,\\\\H_g g&amp;=\\frac{1.2(0.00080)}{\\mu_0}\\approx764\\,\\mathrm A.\\end{aligned}</span><p>The current is <span class=\"fl-inline\">(300+764)/400=2.66</span> A. A gap shorter than two thousandths of the iron path consumes about 72 percent of the available ampere-turns. Using the measured core point avoids assuming constant permeability over the entire ramp.</p>",
    "heading": "Worked example - Spending the available ampere-turns",
    "kind": "example"
   },
   {
    "body": "<p>A second gap of identical width is introduced. How much extra current is needed to keep the same flux density on the same branch of the core curve?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The iron still contributes 300 ampere-turns if its length is unchanged. The new gap requires a further 764 ampere-turns, or <span class=\"fl-inline\">764/400=1.91</span> A. The total is about 4.57 A. Doubling only the gap length leaves the iron contribution unchanged.</p>"
   },
   {
    "heading": "Self-check · Test the gap-only estimate",
    "kind": "check",
    "body": "<p>Suppose the linear core has relative permeability 1000 and length <span class=\"fl-inline\">0.50\\,\\mathrm m</span>. For one <span class=\"fl-inline\">0.50\\,\\mathrm{mm}</span> gap compare the field and force with the predictions obtained by dropping the core reluctance at the same current.</p>",
    "answer": "<p>Write the drive as <span class=\"fl-inline\">N_t I=B(g+l_c/\\mu_r)/\\mu_0</span>. The core contributes an equivalent air length <span class=\"fl-inline\">l_c/\\mu_r=0.50\\,\\mathrm{mm}</span>, exactly equal to the actual gap.</p><span class=\"fl-display\">\\frac{B}{B_{\\rm gap\\ only}}=\\frac12,\\qquad \\frac{F}{F_{\\rm gap\\ only}}=\\frac14</span><p>Even a large relative permeability leaves a substantial drop if the core is long enough.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Spontaneous magnetization",
  "page": 12,
  "groups": [
   {
    "body": "<p>Can a self-consistent internal interaction produce magnetization without applied field, and why does an ordinary classical local-field estimate fail by orders of magnitude?</p>"
   },
   {
    "body": "<p>A Weiss-style mean-field model replaces interactions by an effective field <i>H<sub>eff</sub>=H+λ M</i> in SI-compatible notation, with <i>λ</i> chosen to carry the needed units or treated as dimensionless when fields are consistently rescaled. For spin-half moments, <i>M=M<sub>s</sub>tanh[μ<sub>0</sub>μ(H+λ M)/(k<sub>B</sub>T)]</i>. Below a critical temperature the self-consistency curve can admit stable nonzero solutions at <i>H=0</i>. Above it, linearization yields Curie-Weiss susceptibility proportional to <i>1/(T-T<sub>C</sub>)</i>.</p><span class=\"fl-display\">M=M_s\\tanh\\left(\\frac{\\mu_0 \\mu (H+\\lambda  M)}{k_BT}\\right),\\quad k_BT_C=\\mu_0 \\mu \\lambda  M_s,\\quad\\chi \\approx\\frac C{T-T_C}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>At <span class=\"fl-inline\">H=0</span>, write <span class=\"fl-inline\">m=M/M_s</span>. The line <span class=\"fl-inline\">m</span> meets the response curve <span class=\"fl-inline\">\\tanh(T_Cm/T)</span> at the origin. The response slope there is <span class=\"fl-inline\">T_C/T</span>. It is less than one at high temperature and exceeds one below <span class=\"fl-inline\">T_C</span>, where stable solutions of opposite sign appear.</p><p>To calculate the initial susceptibility above the transition, keep a small applied field and use <span class=\"fl-inline\">\\tanh x\\simeq x</span>.</p><span class=\"fl-display\">M\\simeq\\frac{C}{T}(H+\\lambda M),\\qquad C=\\frac{\\mu_0\\mu M_s}{k_B}</span><p>Collect the terms proportional to <span class=\"fl-inline\">M</span> before dividing by <span class=\"fl-inline\">H</span>.</p><span class=\"fl-display\">(T-C\\lambda)M\\simeq CH,\\qquad \\chi^{-1}\\simeq\\frac{T-T_C}{C},\\qquad T_C=C\\lambda</span><p>A plot of inverse susceptibility against temperature has slope <span class=\"fl-inline\">1/C</span> and a temperature-axis intercept <span class=\"fl-inline\">T_C</span> in this approximation. Ordinary dipolar cavity fields are much too weak to account for typical iron or nickel ordering temperatures. The molecular field represents the effect of exchange on a spin’s energy.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Spontaneous magnetization describes local equilibrium order, not necessarily a large external field from the whole specimen. A macroscopic sample can divide into oppositely oriented domains to reduce stray-field energy while each domain remains strongly magnetized. The mean-field model captures symmetry breaking and a rough susceptibility trend but not the microscopic origin or accurate critical behavior.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Setting the coupling to zero returns ordinary paramagnetism and <i>T<sub>C</sub>=0</i>. Above <i>T<sub>C</sub></i>, susceptibility grows as the temperature approaches the critical point from above. At zero field below <i>T<sub>C</sub></i>, the equations are symmetric under <span class=\"fl-inline\">M\\to -M</span>, so nonzero solutions occur in opposite pairs.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Weiss mean field neglects spatial correlations, fluctuations, domain walls, anisotropy, and the quantum band structure responsible for exchange. It gives inaccurate critical exponents and should not be interpreted as a literal local magnetic field of hundreds or thousands of tesla.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Ordinary magnetic dipole-dipole attraction is much too weak to explain common Curie temperatures. The mean-field parameter summarizes exchange physics; fitting it does not rescue a classical microscopic mechanism.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The self-consistency model explains qualitatively why ferromagnetism turns on below a Curie temperature, why a small field can select a branch, and why Curie-Weiss response differs from independent-spin Curie behavior.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-36T-14-21.webp\" alt=\"Spontaneous Domains · exchange favors local order while domains and walls control macroscopic response\"></button><figcaption>Mean-field feedback creates symmetry-related spontaneous magnetization, while domains can reduce the external moment.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>In zero applied field write <span class=\"fl-inline\">m=M/M_s</span> and <span class=\"fl-inline\">a=T_C/T</span>. A two-state mean-field model gives <span class=\"fl-inline\">m=\\tanh(am)</span>. Estimate the spontaneous magnetization at <span class=\"fl-inline\">T=0.99T_C</span> without solving the full transcendental equation.</p><p>Near the continuous transition the nonzero solution is small. Retaining the first term that bends the response away from a straight line gives</p><span class=\"fl-display\">m\\simeq am-\\frac{a^3m^3}{3}.</span><p>Set aside the solution <span class=\"fl-inline\">m=0</span> before dividing by <span class=\"fl-inline\">m</span>. The two remaining branches have</p><span class=\"fl-display\">m^2\\simeq\\frac{3(a-1)}{a^3}=3(0.01)(0.99)^2.</span><p>This gives <span class=\"fl-inline\">m\\simeq\\pm0.171</span>. The signs are equally possible in zero field. The estimate is internally consistent since <span class=\"fl-inline\">|am|\\simeq0.173</span> is small. Very close to a real critical point, fluctuations can change the temperature dependence predicted by this simple model.</p>",
    "heading": "Worked example - Estimating the order just below the transition",
    "kind": "example"
   },
   {
    "body": "<p>At <span class=\"fl-inline\">1.01 T_C</span> the approximate formula for <span class=\"fl-inline\">m^2</span> becomes negative. Could a real, large nonzero solution have been missed by the expansion?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The full equation rules this out. Now <span class=\"fl-inline\">0&lt;a&lt;1</span>. For every positive <span class=\"fl-inline\">m</span>, <span class=\"fl-inline\">\\tanh(am)&lt;am&lt;m</span>, so the response cannot intersect the line of slope one away from the origin. Odd symmetry gives the same conclusion for negative <span class=\"fl-inline\">m</span>. Only the disordered solution remains.</p>"
   },
   {
    "heading": "Self-check · Infer an interaction scale from the disordered side",
    "kind": "check",
    "body": "<p>A material follows the ideal Curie–Weiss law with dimensionless susceptibilities <span class=\"fl-inline\">0.030</span> at <span class=\"fl-inline\">650\\,\\mathrm K</span> and <span class=\"fl-inline\">0.010</span> at <span class=\"fl-inline\">750\\,\\mathrm K</span>. Estimate <span class=\"fl-inline\">C</span>, <span class=\"fl-inline\">T_C</span> and <span class=\"fl-inline\">\\lambda</span> using the field convention above.</p>",
    "answer": "<p>The rise of inverse susceptibility is <span class=\"fl-inline\">100-100/3=200/3</span> over <span class=\"fl-inline\">100\\,\\mathrm K</span>.</p><span class=\"fl-display\">C=\\frac{100\\,\\mathrm K}{200/3}=1.50\\,\\mathrm K</span><span class=\"fl-display\">T_C=650\\,\\mathrm K-\\frac{1.50\\,\\mathrm K}{0.030}=600\\,\\mathrm K</span><p>Thus <span class=\"fl-inline\">\\lambda=T_C/C=400</span> with <span class=\"fl-inline\">H</span> and <span class=\"fl-inline\">M</span> in the same units. The second reading checks the intercept because <span class=\"fl-inline\">1.50/(750-600)=0.010</span>. This extrapolation presumes the linear inverse-susceptibility law holds in the measured range.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 14,
  "groups": [
   {
    "body": "<p><b>Problem.</b> A long cylinder has uniform <span class=\"fl-inline\">\\mathbf M=M\\hat{\\mathbf z}</span>. Determine the equivalent volume and surface currents.</p><p><b>Solution.</b> All spatial derivatives vanish inside, so <span class=\"fl-inline\">\\mathbf J_b=\\nabla\\times\\mathbf M=\\mathbf0</span>. On the curved side the outward normal is radial.</p><span class=\"fl-display\">\\mathbf K_b=\\mathbf M\\times\\hat{\\mathbf r}=M\\hat{\\boldsymbol\\phi}.</span><p>The sheet current has units of amperes per meter and closes around the axis like a solenoid winding.</p><p><b>Check.</b> On either end face the normal is <span class=\"fl-inline\">\\pm\\hat{\\mathbf z}</span>. The cross product vanishes there. Reversing <span class=\"fl-inline\">M</span> reverses the circulation on the side.</p>",
    "heading": "Worked Example 1 - Uniformly magnetized cylinder",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A slab extending from <span class=\"fl-inline\">x=-d</span> to <span class=\"fl-inline\">x=d</span> has <span class=\"fl-inline\">\\mathbf M=\\alpha x\\hat{\\mathbf z}</span>. Find the bulk bound current and the currents on its two large faces.</p><p><b>Solution.</b> Only <span class=\"fl-inline\">M_z</span> varies, so the curl has one nonzero component.</p><span class=\"fl-display\">J_{b,y}=-\\partial_xM_z=-\\alpha.</span><p>At <span class=\"fl-inline\">x=d</span>, <span class=\"fl-inline\">\\mathbf M\\times\\mathbf n=\\alpha d\\hat{\\mathbf y}</span>. At <span class=\"fl-inline\">x=-d</span> both <span class=\"fl-inline\">\\mathbf M</span> and the normal reverse, so that sheet also carries <span class=\"fl-inline\">+\\alpha d\\hat{\\mathbf y}</span>.</p><p><b>Check.</b> Per unit width along <span class=\"fl-inline\">z</span>, the integrated bulk current is <span class=\"fl-inline\">-2\\alpha d</span>. The two sheets contribute <span class=\"fl-inline\">+2\\alpha d</span>. In a finite slab the end currents on the <span class=\"fl-inline\">y</span> faces connect the streams into closed loops.</p>",
    "heading": "Worked Example 2 - Linearly varying magnetization",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A toroid has 400 turns, current <span class=\"fl-inline\">0.50\\,\\mathrm A</span> and mean path length <span class=\"fl-inline\">0.25\\,\\mathrm m</span>. Find the mean magnetizing field.</p><p><b>Solution.</b> In steady conditions <span class=\"fl-inline\">\\oint\\mathbf H\\cdot d\\boldsymbol\\ell=N_tI</span> counts the linked winding current. Divide by the mean path length.</p><span class=\"fl-display\">H\\simeq\\frac{N_tI}{l}=\\frac{400(0.50\\,\\mathrm A)}{0.25\\,\\mathrm m}=800\\,\\mathrm{A/m}.</span><p><b>Check.</b> The turns are dimensionless. To find <span class=\"fl-inline\">B</span> one still needs the core response. For a linear material <span class=\"fl-inline\">B=\\mu H</span>, while a hysteretic core requires the appropriate branch of its magnetization curve.</p>",
    "heading": "Worked Example 3 - Recovering Ampere's law for H",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> At one operating point, <span class=\"fl-inline\">H=1000\\,\\mathrm{A/m}</span> and <span class=\"fl-inline\">M=8.0\\times10^5\\,\\mathrm{A/m}</span> point in the same direction. Find <span class=\"fl-inline\">B</span>.</p><p><b>Solution.</b> Add the two fields in amperes per meter before multiplying by <span class=\"fl-inline\">\\mu_0</span>.</p><span class=\"fl-display\">B=\\mu_0(H+M)\\simeq(4\\pi\\times10^{-7})(801000)\\,\\mathrm T\\simeq1.007\\,\\mathrm T.</span><p>Only about <span class=\"fl-inline\">1.26\\,\\mathrm{mT}</span> comes from <span class=\"fl-inline\">\\mu_0H</span> at this point.</p><p><b>Extension.</b> Near saturation, <span class=\"fl-inline\">dM/dH</span> becomes small. Then an extra <span class=\"fl-inline\">1000\\,\\mathrm{A/m}</span> changes <span class=\"fl-inline\">B</span> by about <span class=\"fl-inline\">1.26\\,\\mathrm{mT}</span> if <span class=\"fl-inline\">M</span> stays nearly fixed.</p>",
    "heading": "Worked Example 4 - Converting B, H, and M",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> At <span class=\"fl-inline\">H=200\\,\\mathrm{A/m}</span> a core has <span class=\"fl-inline\">B=0.80\\,\\mathrm T</span> and <span class=\"fl-inline\">dB/dH=1.0\\times10^{-3}\\,\\mathrm{H/m}</span>. Compare its chord and differential permeabilities.</p><p><b>Solution.</b> The chord joins the origin to the operating point. The tangent gives the response to a small change on the same branch.</p><span class=\"fl-display\">\\mu_{\\rm ch}=\\frac{0.80}{200}\\,\\mathrm{H/m}=4.0\\times10^{-3}\\,\\mathrm{H/m}=4\\mu_{\\rm diff}.</span><p>For a small <span class=\"fl-inline\">1\\,\\mathrm{A/m}</span> increase in <span class=\"fl-inline\">H</span>, the tangent predicts <span class=\"fl-inline\">\\Delta B\\simeq1\\,\\mathrm{mT}</span>.</p><p><b>Check.</b> Dividing each value by <span class=\"fl-inline\">\\mu_0</span> gives dimensionless relative permeabilities of about 3180 and 796. Their ratio remains four.</p>",
    "heading": "Worked Example 5 - Chord versus differential permeability",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A quasistatic hysteresis loop encloses <span class=\"fl-inline\">180\\,\\mathrm{J/m^3}</span> per cycle. The core volume is <span class=\"fl-inline\">2.0\\times10^{-4}\\,\\mathrm{m^3}</span> and the frequency <span class=\"fl-inline\">60\\,\\mathrm{Hz}</span>. Find the hysteresis power.</p><p><b>Solution.</b> The loop area <span class=\"fl-inline\">|\\oint H\\,dB|</span> is energy lost per unit volume. Multiply first by volume and then by cycle rate.</p><span class=\"fl-display\">W_{\\rm cycle}=180(2.0\\times10^{-4})\\,\\mathrm J=0.036\\,\\mathrm J,\\qquad P_h=60W_{\\rm cycle}/\\mathrm s=2.16\\,\\mathrm W.</span><p><b>Check.</b> If the loop shape remains fixed, doubling the frequency doubles this power. Eddy-current losses require a separate estimate when starting from a quasistatic loop. A loop measured dynamically may already include them.</p>",
    "heading": "Worked Example 6 - Hysteresis energy",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A linear toroid has <span class=\"fl-inline\">N_t=500</span>, <span class=\"fl-inline\">A=1.0\\times10^{-4}\\,\\mathrm{m^2}</span>, <span class=\"fl-inline\">l=0.20\\,\\mathrm m</span> and <span class=\"fl-inline\">\\mu=2.0\\times10^{-3}\\,\\mathrm{H/m}</span>. Find its inductance.</p><p><b>Solution.</b> The winding produces <span class=\"fl-inline\">H=N_tI/l</span>. Each turn links flux <span class=\"fl-inline\">\\Phi=\\mu HA</span>, so the total linkage is <span class=\"fl-inline\">\\lambda=N_t\\Phi</span>.</p><span class=\"fl-display\">L=\\frac{\\lambda}{I}=\\frac{\\mu N_t^2 A}{l}=\\frac{(2.0\\times10^{-3})500^2(10^{-4})}{0.20}\\,\\mathrm H=0.25\\,\\mathrm H.</span><p><b>Check.</b> One factor of <span class=\"fl-inline\">N_t</span> creates the field and one counts linked turns. If bias reduces the differential permeability by a factor of five, the incremental inductance in this geometry falls to <span class=\"fl-inline\">0.050\\,\\mathrm H</span>.</p>",
    "heading": "Worked Example 7 - Linear toroidal inductance",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An electromagnet supplies <span class=\"fl-inline\">N_tI=800\\,\\mathrm A</span> across a <span class=\"fl-inline\">2.0\\,\\mathrm{mm}</span> gap and a high-permeability core. Estimate the gap field and include a finite core drop.</p><p><b>Solution.</b> With uniform cross section and negligible leakage, <span class=\"fl-inline\">N_tI=H_cl_c+Bg/\\mu_0</span>. Dropping the core term initially gives</p><span class=\"fl-display\">B\\simeq\\frac{\\mu_0N_tI}{g}\\simeq\\frac{(4\\pi\\times10^{-7})(800)}{0.0020}\\,\\mathrm T\\simeq0.503\\,\\mathrm T.</span><p>Doubling the gap then halves the field.</p><p><b>Extension.</b> Read <span class=\"fl-inline\">H_c(B)</span> on the measured core curve and solve <span class=\"fl-inline\">H_c(B)l_c+Bg/\\mu_0=800\\,\\mathrm A</span>. If the self-consistent core drop is <span class=\"fl-inline\">100\\,\\mathrm A</span>, the remaining <span class=\"fl-inline\">700\\,\\mathrm A</span> gives <span class=\"fl-inline\">B\\simeq0.440\\,\\mathrm T</span>.</p>",
    "heading": "Worked Example 8 - Gap-dominated field",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A magnetic circuit has total reluctance <span class=\"fl-inline\">4.0\\times10^6\\,\\mathrm{A/Wb}</span> and winding drive <span class=\"fl-inline\">N_tI=1200\\,\\mathrm A</span>. Find its flux and the field for a specified gap area.</p><p><b>Solution.</b> Assume a linear single path with negligible leakage. The sum of the core and gap drops is <span class=\"fl-inline\">\\mathcal R\\Phi</span>, so</p><span class=\"fl-display\">\\Phi=\\frac{N_tI}{\\mathcal R}=\\frac{1200}{4.0\\times10^6}\\,\\mathrm{Wb}=3.0\\times10^{-4}\\,\\mathrm{Wb}.</span><p><b>Check.</b> The mean gap field is <span class=\"fl-inline\">B=\\Phi/A</span>. For example, if the effective area is <span class=\"fl-inline\">5.0\\times10^{-4}\\,\\mathrm{m^2}</span>, the result is <span class=\"fl-inline\">0.60\\,\\mathrm T</span>.</p>",
    "heading": "Worked Example 9 - Magnetic-circuit flux",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A uniform gap field <span class=\"fl-inline\">B=0.80\\,\\mathrm T</span> is normal to a pole face of area <span class=\"fl-inline\">3.0\\times10^{-4}\\,\\mathrm{m^2}</span>. Estimate the attraction.</p><p><b>Solution.</b> For this normal field the Maxwell pressure equals the gap energy density. Multiply by the face area.</p><span class=\"fl-display\">p=\\frac{B^2}{2\\mu_0}\\simeq2.55\\times10^5\\,\\mathrm{Pa},\\qquad F=pA\\simeq76\\,\\mathrm N.</span><p>The force tends to close the gap. Reversing the field leaves <span class=\"fl-inline\">B^2</span> unchanged.</p><p><b>Check.</b> Doubling the field at fixed geometry quadruples the ideal force. With significant fringing, the field varies over the face and the stress must be integrated using the local field.</p>",
    "heading": "Worked Example 10 - Gap force",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A material above <span class=\"fl-inline\">T_C=600\\,\\mathrm K</span> obeys <span class=\"fl-inline\">\\chi=C/(T-T_C)</span>. Compare the susceptibilities at 700 and 800 kelvin.</p><p><b>Solution.</b> The two temperatures lie 100 and 200 kelvin above the transition. The same Curie constant appears in both measurements.</p><span class=\"fl-display\">\\frac{\\chi(700\\,\\mathrm K)}{\\chi(800\\,\\mathrm K)}=\\frac{800-600}{700-600}=2.</span><p><b>Check.</b> The value closer to <span class=\"fl-inline\">T_C</span> is larger. A simple <span class=\"fl-inline\">C/T</span> law would give only <span class=\"fl-inline\">8/7</span>. Very close to the transition, fluctuations can limit the accuracy of the mean-field prediction.</p>",
    "heading": "Worked Example 11 - Curie-Weiss ratio",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> At zero applied field, when can <span class=\"fl-inline\">m=\\tanh(am)</span> have nonzero solutions for positive <span class=\"fl-inline\">a</span>?</p><p><b>Solution.</b> The right side has slope <span class=\"fl-inline\">a</span> at zero. For <span class=\"fl-inline\">0&lt;a\\le1</span> and <span class=\"fl-inline\">m&gt;0</span>, <span class=\"fl-inline\">\\tanh(am)&lt;am\\le m</span>, so the only fixed point is zero. For <span class=\"fl-inline\">a&gt;1</span> the curve starts above the line and lies below it at <span class=\"fl-inline\">m=1</span>. It crosses once at positive <span class=\"fl-inline\">m</span> and, by odd symmetry, once at negative <span class=\"fl-inline\">m</span>.</p><p><b>Near onset.</b> Expand <span class=\"fl-inline\">\\tanh(am)</span> through the cubic term and divide by a nonzero <span class=\"fl-inline\">m</span>.</p><span class=\"fl-display\">1\\simeq a-\\frac{a^3m^2}{3},\\qquad m\\simeq\\pm\\sqrt{\\frac{3(a-1)}{a^3}}.</span><p>The zero solution loses stability as the two ordered solutions emerge. An applied field adds a bias inside the hyperbolic tangent and favors one sign.</p>",
    "heading": "Worked Example 12 - Mean-field stability threshold",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why can uniform magnetization produce a surface current even when its bulk bound current is zero?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Neighboring microscopic current loops cancel in the interior, giving <span class=\"fl-inline\">\\nabla\\times\\mathbf M=0</span>. At an outer boundary there are no loops outside to cancel the last ones. The resulting <span class=\"fl-inline\">\\mathbf M\\times\\mathbf n</span> vanishes only where the magnetization has no tangential component.</p>"
   },
   {
    "body": "<p><b>Question.</b> What does the circulation of <span class=\"fl-inline\">\\mathbf H</span> count in modern SI?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> In steady conditions the circulation gives the enclosed free current. A time-varying electric displacement adds its flux derivative for a fixed loop.</p><span class=\"fl-display\">\\oint_{\\partial S}\\mathbf H\\cdot d\\boldsymbol\\ell=I_{\\rm free}+\\frac{d}{dt}\\int_S\\mathbf D\\cdot d\\mathbf A.</span><p>Magnetization current is incorporated in the definition of <span class=\"fl-inline\">\\mathbf H</span>.</p>"
   },
   {
    "body": "<p><b>Question.</b> Can one number called permeability characterize a full ferromagnetic cycle?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. A hysteretic core can have different <span class=\"fl-inline\">B</span> values at the same <span class=\"fl-inline\">H</span> depending on its history. Even on one branch <span class=\"fl-inline\">B/H</span> and <span class=\"fl-inline\">dB/dH</span> can differ, so the measurement operation matters.</p>"
   },
   {
    "body": "<p><b>Question.</b> What physical quantity is represented by the area of a quasistatic <span class=\"fl-inline\">B</span>–<span class=\"fl-inline\">H</span> loop?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Its magnitude <span class=\"fl-inline\">|\\oint H\\,dB|</span> gives energy dissipated per unit volume per cycle. Multiplying by core volume gives joules per cycle, and multiplying again by frequency gives average power.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why can a short air gap dominate an electromagnet?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> At a common flux density, the gap needs <span class=\"fl-inline\">H_g=B/\\mu_0</span>, whereas a high-permeability core needs much less <span class=\"fl-inline\">H</span>. The gap dominates when <span class=\"fl-inline\">g/\\mu_0</span> exceeds <span class=\"fl-inline\">l_c/\\mu_c</span>, even if <span class=\"fl-inline\">g\\ll l_c</span>.</p>"
   },
   {
    "body": "<p><b>Question.</b> Does saturation make <span class=\"fl-inline\">B</span> stop increasing?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Near saturation <span class=\"fl-inline\">M</span> changes little, but <span class=\"fl-inline\">B=\\mu_0(H+M)</span> still grows. If <span class=\"fl-inline\">dM/dH</span> is negligible, the slope <span class=\"fl-inline\">dB/dH</span> approaches <span class=\"fl-inline\">\\mu_0</span>.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is the ordinary dipole field not the origin of common ferromagnetism?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The magnetic dipole energy scale between neighboring atomic moments is generally too small to explain the ordering temperature of common ferromagnets. Quantum exchange supplies a much larger energy difference between spin arrangements.</p>"
   },
   {
    "body": "<p><b>Question.</b> Can a ferromagnet be locally ordered but have almost zero external moment?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. Equal volumes of two domains with magnetizations <span class=\"fl-inline\">+M_s</span> and <span class=\"fl-inline\">-M_s</span> have zero volume average. Each region still has spontaneous order, and changing their volume fractions can produce a net moment.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 25,
  "groups": [
   {
    "body": "<p>Magnetization currents are equivalent coarse-grained sources, not literal smooth electron streams. Uniform <i>M</i> can have zero bulk curl and still have a decisive surface current. <i>B</i>, <i>H</i>, and <i>M</i> are related but not interchangeable; a convention and units must be declared before formulas or data are compared. Ferromagnetic <i>B</i> is not a single-valued function of instantaneous <i>H</i>, so no universal constant permeability applies. Chord permeability predicts an origin-to-point ratio, whereas differential permeability predicts a local incremental response. Hysteresis-loop area is energy density per cycle, not power by itself. A gap may be physically short yet dominate reluctance and stored energy. Saturation limits changes in <i>M</i>, not all change in <i>B</i>. Spontaneous magnetization can be hidden by domains, and the Weiss molecular field is an effective exchange model rather than a literal giant classical dipole field.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>A magnetization distribution can be replaced macroscopically by bound volume current ∇ <i>×</i> <b><i>M</i></b> and surface current <b><i>M</i></b> <i>×</i> <b><i>n</i></b>. Defining modern SI <b><i>H</i></b> <i>=</i> <b><i>B</i></b> <i>/μ<sub>0</sub>-</i> <b><i>M</i></b> makes its circulation count free current, while <i>B</i> retains the flux and induction roles. Toroidal measurements reveal nonlinear, saturating, history-dependent material curves with distinct remanence, coercivity, chord slope, tangent slope, and hysteresis energy. A linear core gives <i>L=μ N<sub>t</sub><sup>2</sup>A/l</i>, but biased and cyclic devices require incremental linkage and full loop information. Electromagnets divide ampere-turns between core and gap; the gap often dominates reluctance, energy, and force. A self-consistent mean field captures a Curie transition and Curie-Weiss response, but a classical cavity field misses observed ordering scales by orders of magnitude. Quantum exchange and domain organization supply the deeper physics developed in the next chapter.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf J_b=\\nabla \\times\\mathbf M,\\quad\\mathbf K_b=\\mathbf M\\times\\mathbf n,\\quad\\mathbf J_\\mathrm{matter}=\\mathbf J_\\mathrm{free}+\\mathbf J_b+\\frac{\\partial \\mathbf P}{\\partial t}</span>",
    "heading": "36-1 Magnetization currents"
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf B=\\mu_0 (\\mathbf H+\\mathbf M),\\quad\\nabla \\times\\mathbf H=\\mathbf J_\\mathrm{free}+\\frac{\\partial \\mathbf D}{\\partial t},\\quad\\nabla \\cdot \\mathbf B=0</span>",
    "heading": "36-2 The field H"
   },
   {
    "body": "<span class=\"fl-display\">H\\approx\\frac{N_t I}l,\\quad B=\\mu_0 (H+M),\\quad\\mu _\\mathrm{ch}=\\frac BH,\\quad\\mu _\\mathrm{diff}=\\frac{dB}{dH}</span>",
    "heading": "36-3 The magnetization curve"
   },
   {
    "body": "<span class=\"fl-display\">\\lambda =N_t BA,\\quad v=\\frac{d\\lambda }{dt},\\quad L_\\mathrm{lin}=\\frac{\\mu  N_t^2 A}l,\\quad L_\\mathrm{inc}=\\frac{d\\lambda }{dI}</span>",
    "heading": "36-4 Iron-core inductances"
   },
   {
    "body": "<span class=\"fl-display\">N_t I=H_c l_c+\\frac{Bg}{\\mu_0 },\\quad\\mathcal R=\\frac{l_c}{\\mu _c A}+\\frac g{\\mu_0  A},\\quad\\Phi=\\frac{N_t I}{\\mathcal R},\\quad F\\approx\\frac{B^2 A}{2\\mu_0 }</span>",
    "heading": "36-5 Electromagnets"
   },
   {
    "body": "<span class=\"fl-display\">M=M_s\\tanh\\left(\\frac{\\mu_0 \\mu (H+\\lambda  M)}{k_BT}\\right),\\quad k_BT_C=\\mu_0 \\mu \\lambda  M_s,\\quad\\chi \\approx\\frac C{T-T_C}</span>",
    "heading": "36-6 Spontaneous magnetization"
   },
   {
    "body": "<ul><li><b>Magnetization.</b> Magnetic dipole moment per unit volume.</li><li><b>Bound current.</b> Equivalent macroscopic current associated with spatial magnetization.</li><li><b>Surface current density.</b> Current per transverse length on a surface, in amperes per meter.</li><li><b>H field.</b> Auxiliary field defined in modern SI by <b><i>H</i></b> <i>=</i> <b><i>B</i></b> <i>/μ<sub>0</sub>-</i> <b><i>M</i></b>.</li><li><b>Free current.</b> Current kept explicitly on the source side of the <i>H</i>-field circulation law.</li><li><b>Constitutive relation.</b> Material relation connecting response variables such as <i>M</i>, <i>H</i>, and <i>B</i>.</li><li><b>Initial magnetization curve.</b> Path followed from a controlled demagnetized state as field first increases.</li><li><b>Hysteresis.</b> Dependence of present state on prior field history.</li><li><b>Remanence.</b> Residual magnetic response at zero applied magnetizing field.</li><li><b>Coercivity.</b> Reverse field scale needed to bring a chosen response through zero.</li><li><b>Saturation.</b> Regime where magnetization changes little with further field.</li><li><b>Chord permeability.</b> Ratio <i>B/H</i> from the origin to an operating point.</li><li><b>Differential permeability.</b> Local derivative <i>dB/dH</i> along an active branch.</li><li><b>Flux linkage.</b> Sum of magnetic flux linked by all winding turns.</li><li><b>Incremental inductance.</b> Derivative <i>dλ/dI</i> about an operating point.</li><li><b>Magnetic reluctance.</b> Linear magnetic-circuit ratio of magnetomotive drop to flux.</li><li><b>Fringing.</b> Spreading of flux lines near a gap edge.</li><li><b>Curie temperature.</b> Temperature at which ferromagnetic order disappears in zero field.</li><li><b>Molecular field.</b> Effective mean field representing microscopic aligning interactions.</li><li><b>Exchange interaction.</b> Quantum-mechanical interaction responsible for strong spin alignment in ferromagnets.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
