Feynman.add('2-33', 'lessons', [
 {
  "id": "1",
  "title": "Reflection and refraction of light",
  "page": 3,
  "groups": [
   {
    "body": "<p>What universal geometric and polarization-dependent facts describe a monochromatic wave meeting a sharp planar interface?</p>"
   },
   {
    "body": "<p>Take two homogeneous, isotropic, nonmagnetic media with a stationary planar interface, refractive indexes <i>n<sub>1</sub></i> and <i>n<sub>2</sub></i>, and no deliberately added surface sheet. Angles are measured from the surface normal. The plane of incidence contains the incident wave vector and the normal. <i>s</i> polarization has electric field perpendicular to that plane; <i>p</i> polarization lies within it. The interface transition is much thinner than a wavelength.</p><span class=\"fl-display\">\\theta _r=\\theta _i,\\quad n_1\\sin \\theta _i=n_2\\sin \\theta _t,\\quad R_s=|r_s|^2,\\quad R_p=|r_p|^2</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>At a flat, stationary interface each wave contributes a phase <span class=\"fl-inline\">k_x x-\\omega t</span> on <span class=\"fl-inline\">z=0</span> in the plane of incidence. Equality of the boundary fields for every <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">t</span> requires a common <span class=\"fl-inline\">\\omega</span> and <span class=\"fl-inline\">k_x</span>.</p><span class=\"fl-display\">n_1\\frac{\\omega}{c}\\sin\\theta_i=n_1\\frac{\\omega}{c}\\sin\\theta_r=n_2\\frac{\\omega}{c}\\sin\\theta_t</span><p>In lossless media with propagating rays, cancellation of the common factor gives equal incidence and reflection angles and Snell’s law. The reflected wave travels back into medium one, so its normal wave number has the opposite sign.</p><p>The two polarizations satisfy separate amplitude equations. For linear input at angle <span class=\"fl-inline\">\\psi</span> to the <span class=\"fl-inline\">s</span> direction, the incident components are <span class=\"fl-inline\">E_0\\cos\\psi</span> and <span class=\"fl-inline\">E_0\\sin\\psi</span>. A detector collecting both reflected polarizations measures the sum of their powers.</p><span class=\"fl-display\">R(\\psi)=R_s\\cos^2\\psi+R_p\\sin^2\\psi</span><p>There is no cross term because the two electric vectors are perpendicular.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Reflection amplitude is an interface property, not a bulk property of either material alone. It depends on both wave impedances, incidence angle, polarization, and the microscopic or layered transition profile. A coating can change reflection without changing either distant bulk index, while a sufficiently gradual index variation can suppress reflection.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>At normal incidence the two polarizations become physically equivalent and <i>R=[(n<sub>1</sub>-n<sub>2</sub>)/(n<sub>1</sub>+n<sub>2</sub>)]<sup>2</sup></i> for real nonmagnetic media. If the media are identical, reflection vanishes. Reversing the interface direction changes amplitude phases but reciprocal lossless power relations remain consistent.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The simple Fresnel interface assumes planarity, homogeneity, linearity, and an abrupt transition. Roughness, thin films, gratings, anisotropy, nonlinearity, motion, or spatially graded index require additional waves or phase matching.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Refractive index belongs to a bulk propagation law, whereas reflection depends on how two bulk media are joined and can be engineered with an intermediate layer.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>These laws organize lenses, windows, coatings, remote sensing, fiber optics, microscopy, polarization optics, and radar returns.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-33T-05-14.webp\" alt=\"Reflection Refraction · phase matching fixes directions; boundary conditions fix amplitudes\"></button><figcaption>Incident, reflected, and transmitted wave vectors define angles and polarization bases.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A narrow beam in air strikes a parallel-sided glass slab at <span class=\"fl-inline\">45^\\circ</span> to its normal. The glass has index 1.50 and thickness 12 mm. Determine the displacement of the emerging beam relative to the straight continuation of the incident one.</p><p>At the first face, <span class=\"fl-inline\">\\sin\\theta_t=\\sin45^\\circ/1.50</span>, so <span class=\"fl-inline\">\\theta_t\\simeq28.1^\\circ</span>. At the parallel second face Snell’s law reverses this change and the ray emerges at <span class=\"fl-inline\">45^\\circ</span>. Inside the glass the ray traveled less far parallel to the faces.</p><span class=\"fl-display\">\\Delta x=d(\\tan\\theta_i-\\tan\\theta_t)\\simeq5.59\\,\\mathrm{mm}.</span><p>This is the separation measured along the exit face. The shortest distance between the parallel rays is its projection perpendicular to their direction.</p><span class=\"fl-display\">s=\\Delta x\\cos\\theta_i\\simeq3.95\\,\\mathrm{mm}.</span><p>An angle measurement alone would miss the lateral displacement.</p>",
    "heading": "Worked example - A glass window shifts a beam without changing its final angle",
    "kind": "example"
   },
   {
    "body": "<p>The slab is replaced with one twice as thick, made from the same glass with parallel faces. Which measured quantities change?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The interface angles depend on the two refractive indices and the incident angle, so neither refraction angle changes. Both displacements scale linearly with thickness. The perpendicular offset doubles to about 7.9 mm. At normal incidence both offsets would vanish for either thickness.</p>"
   },
   {
    "heading": "Self-check · Rotate the input at Brewster incidence",
    "kind": "check",
    "body": "<p>At Brewster incidence a lossless surface has <span class=\"fl-inline\">R_s=0.16</span> and <span class=\"fl-inline\">R_p=0</span>. For linear input at <span class=\"fl-inline\">60^\\circ</span> to <span class=\"fl-inline\">s</span>, what fraction returns? What fraction would return for unpolarized input?</p>",
    "answer": "<p>The incoming <span class=\"fl-inline\">s</span> amplitude is half the total amplitude, so it carries a quarter of the power.</p><span class=\"fl-display\">R(60^\\circ)=0.16(1/2)^2=0.04</span><p>Unpolarized light has half its mean power in each polarization. Averaging the two reflectances gives <span class=\"fl-inline\">0.08</span>. In each case the reflected light is entirely <span class=\"fl-inline\">s</span> polarized.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Waves in dense materials",
  "page": 5,
  "groups": [
   {
    "body": "<p>How does the plane-wave phasor turn Maxwell's differential equations into algebra and reveal what phase must match along an interface?</p>"
   },
   {
    "body": "<p>Represent fields by phasors proportional to <span class=\"fl-inline\">e^{i(\\mathbf{k}\\cdot\\mathbf{r}-\\omega t)}</span>. Then <i>∂/∂ t</i> becomes <i>-iω</i> and ∇ becomes <i>i</i> <b><i>k</i></b>. In an isotropic nonmagnetic medium, <i>k=ñω/c</i>, possibly complex. Maxwell-Faraday gives <b><i>B</i></b> <i>=</i> <b><i>k</i></b> <i>×</i> <b><i>E</i></b> <i>/ω</i>, and a source-free transverse wave has <b><i>k</i></b> <i>·</i> <b><i>D</i></b> <i>=0</i>.</p><span class=\"fl-display\">\\nabla \\longrightarrow i\\mathbf k,\\quad\\frac{\\partial }{\\partial t}\\longrightarrow-i\\omega ,\\quad\\mathbf B=\\frac{\\mathbf k\\times\\mathbf E}{\\omega },\\quad\\mathbf k_{\\parallel i}=\\mathbf k_{\\parallel r}=\\mathbf k_{\\parallel t}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For <span class=\"fl-inline\">\\mathbf E=\\mathbf E_0e^{i(\\mathbf k\\cdot\\mathbf r-\\omega t)}</span>, each derivative brings down a factor from the exponent. Faraday’s law fixes the magnetic phasor including its sign.</p><span class=\"fl-display\">i\\mathbf k\\times\\mathbf E=i\\omega\\mathbf B</span><p>For incidence in the <span class=\"fl-inline\">xz</span> plane with <span class=\"fl-inline\">\\mathbf E=E_y\\hat{\\mathbf y}</span>, evaluate the cross product.</p><span class=\"fl-display\">(B_x,B_y,B_z)=\\frac{E_y}{\\omega}(-k_z,0,k_x)</span><p>Reflection reverses <span class=\"fl-inline\">k_z</span> and keeps <span class=\"fl-inline\">k_x</span>. Thus the tangential magnetic component changes its sign relative to its own electric field, while the normal component retains its ratio.</p><p>The common temporal frequency and surface phase at a stationary uniform boundary leave one remaining wave number to determine in each medium.</p><span class=\"fl-display\">k_z^2=\\widetilde n^2\\frac{\\omega^2}{c^2}-|\\mathbf k_\\parallel|^2</span><p>Here the tangential wave vector is real. For the scattered fields choose roots corresponding to outward propagation or decay away from the boundary.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Phase matching is the deeper statement behind equal reflection angle and Snell's law. It survives complex refractive indexes, where a complex normal wave number is more useful than a geometrical transmitted angle. The wave vector controls phase; in lossy or anisotropic media it need not point in the same direction as energy flow.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>The cross product makes <b><i>E</i></b>, <b><i>B</i></b>, and <b><i>k</i></b> mutually oriented for an isotropic transverse wave. Reflected normal wave number changes sign; its tangential component does not. In a passive half-space, the selected transmitted normal component gives decay rather than exponential growth.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Anisotropic media require the dielectric tensor, may have <b><i>D</i></b> rather than <b><i>E</i></b> transverse, and can support multiple transmitted modes. A periodically patterned surface conserves tangential wave number only modulo a reciprocal-lattice vector.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Snell's law is not an independent ray rule imposed on Maxwell theory; it follows from phase continuity along a translationally invariant interface.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The phasor method handles reflection, diffraction, waveguides, multilayers, evanescent fields, and anisotropic optics.</p>",
    "heading": "Applications"
   },
   {
    "body": "<p>A plane wave in air makes <span class=\"fl-inline\">30^\\circ</span> with the normal to a plane interface. Its vacuum wavelength is 600 nm. What is the spacing of equal-phase crests along the interface, and how quickly does their intersection move?</p><p>At the interface the normal coordinate is fixed. Only the tangential wave number <span class=\"fl-inline\">k_x=k\\sin\\theta_i</span> enters the spatial phase. One full phase change along the surface requires</p><span class=\"fl-display\">\\Lambda_x=\\frac{2\\pi}{k_x}=\\frac{600\\,\\mathrm{nm}}{\\sin30^\\circ}=1200\\,\\mathrm{nm}.</span><p>The intersection advances at <span class=\"fl-inline\">\\omega/k_x=2c</span>. This is the motion of a geometric intersection. Different parts of a broad wavefront arrive at different positions. No signal needs to propagate from one intersection point to the next along the boundary.</p>",
    "heading": "Worked example - Following a crest along a boundary",
    "kind": "example"
   },
   {
    "body": "<p>The transmitted wavelength is 400 nm. What angle must it make with the normal to keep the same surface phase spacing?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The transmitted phase spacing along the surface is <span class=\"fl-inline\">400\\,\\mathrm{nm}/\\sin\\theta_t</span>. Set it equal to 1200 nm. This gives <span class=\"fl-inline\">\\sin\\theta_t=1/3</span> and <span class=\"fl-inline\">\\theta_t\\simeq19.5^\\circ</span>. The common tangential wave number is the origin of Snell’s law at a uniform stationary boundary.</p>"
   },
   {
    "heading": "Self-check · Why do the reflected terms subtract?",
    "kind": "check",
    "body": "<p>For the geometry above, take <span class=\"fl-inline\">k_{iz}&gt;0</span> and a reflected electric amplitude <span class=\"fl-inline\">E_{ry}=-0.20E_{iy}</span>. Find the total <span class=\"fl-inline\">E_y</span> and <span class=\"fl-inline\">B_x</span> just on the incident side in units of their incident values.</p>",
    "answer": "<p>The electric fields add with the amplitude coefficient <span class=\"fl-inline\">r_s=-0.20</span>. Reversing <span class=\"fl-inline\">k_z</span> in the cross product gives an additional minus sign for <span class=\"fl-inline\">B_x</span>.</p><span class=\"fl-display\">E_y/E_{iy}=1+r_s=0.80,\\qquad B_x/B_{ix}=1-r_s=1.20</span><p>Using <span class=\"fl-inline\">1+r_s</span> for both fields loses the change of propagation direction in the reflected wave.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "The boundary conditions",
  "page": 7,
  "groups": [
   {
    "body": "<p>Which field components can jump at an interface, and how do Maxwell's integral or differential equations determine the jumps?</p>"
   },
   {
    "body": "<p>Let <b><i>n</i></b> point from medium one into medium two. The most general macroscopic boundary can carry free surface charge <i>σ<sub>f</sub></i> and free surface current <b><i>K</i></b><i><sub>f</sub></i>. Apply shrinking loops and pillboxes, or integrate the differential equations through a thin transition layer. For the ordinary dielectric interface used later, set both free surface sources to zero.</p><span class=\"fl-display\">\\mathbf n\\times(\\mathbf E_2-\\mathbf E_1)=\\mathbf 0,\\quad\\mathbf n\\times(\\mathbf H_2-\\mathbf H_1)=\\mathbf K_f,\\quad\\mathbf n\\cdot (\\mathbf D_2-\\mathbf D_1)=\\sigma _f,\\quad\\mathbf n\\cdot (\\mathbf B_2-\\mathbf B_1)=0</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Take a rectangular loop of long side <span class=\"fl-inline\">\\ell</span> parallel to the boundary and height <span class=\"fl-inline\">h</span> across it. For bounded fields the enclosed magnetic flux and displacement current scale as <span class=\"fl-inline\">\\ell h</span>. Shrink <span class=\"fl-inline\">h</span> to zero. After division by <span class=\"fl-inline\">\\ell</span>, only the long sides and any free sheet current survive. With the normal directed from region 1 to 2,</p><span class=\"fl-display\">\\mathbf n\\times(\\mathbf E_2-\\mathbf E_1)=0,\\qquad \\mathbf n\\times(\\mathbf H_2-\\mathbf H_1)=\\mathbf K_f.</span><p>In a thin pillbox of area <span class=\"fl-inline\">A</span>, the side flux vanishes in the same limit. The enclosed free sheet charge is <span class=\"fl-inline\">\\sigma_f A</span>. Divide the two Gauss laws by <span class=\"fl-inline\">A</span>.</p><span class=\"fl-display\">D_{2n}-D_{1n}=\\sigma_f,\\qquad B_{2n}-B_{1n}=0</span><p>If both permeabilities are equal and there is no free sheet current, the tangential magnetic induction is continuous too. Integrating the large normal derivatives across a narrow transition layer yields these same jumps.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Boundary conditions do not say every component is continuous. Normal <i>E</i> can jump because polarization bound charge changes, while tangential <i>E</i> remains continuous. Similarly, it is <i>H</i> whose tangential jump is controlled by free sheet current and <i>B</i> whose normal component is always continuous.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Units of <i>σ<sub>f</sub></i> match a jump in <i>D<sub>n</sub></i>; units of <b><i>K</i></b><i><sub>f</sub></i> match a jump in tangential <i>H</i>. If the two media and all fields are identical, every jump vanishes. Reversing <b><i>n</i></b> reverses both sides of each oriented jump law.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Surface polarization, magnetization sheets, conducting films, metasurfaces, or spatial dispersion can add effective sheet sources and generalized boundary conditions. Singular microscopic fields require a stated macroscopic averaging convention.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Tangential <i>B</i> is not universally continuous; that special conclusion assumes no free surface current and equal magnetic permeability.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>These conditions determine reflection, transmission, capacitor fields, magnetic interfaces, antenna sheets, and numerical domain matching.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-33T-08-16.webp\" alt=\"Boundary Conditions · medium 1 medium 2 tangential E and H and normal D and B obey interface jump laws\"></button><figcaption>Shrinking loops and pillboxes determine which electromagnetic components can jump.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>An interface lies at <span class=\"fl-inline\">z=0</span>, with the normal from region 1 to region 2 along <span class=\"fl-inline\">+z</span>. Immediately below it <span class=\"fl-inline\">\\mathbf H_1=5\\hat{\\mathbf y}\\,\\mathrm{A/m}</span>. Immediately above it <span class=\"fl-inline\">\\mathbf H_2=2\\hat{\\mathbf y}\\,\\mathrm{A/m}</span>. What free surface current is required?</p><p>Shrink an Amperian rectangle across the sheet. For finite bulk fields the flux of displacement current through the shrinking loop tends to zero, but the sheet current survives. Take the difference in the order set by the normal.</p><span class=\"fl-display\">\\mathbf K_f=\\hat{\\mathbf z}\\times(\\mathbf H_2-\\mathbf H_1)=3\\hat{\\mathbf x}\\,\\mathrm{A/m}.</span><p>The minus sign in the field difference cancels the minus sign in <span class=\"fl-inline\">\\hat{\\mathbf z}\\times\\hat{\\mathbf y}</span>. Across a 20 cm width perpendicular to the current this corresponds to 0.60 A.</p>",
    "heading": "Worked example - Inferring a sheet current from a magnetic jump",
    "kind": "example"
   },
   {
    "body": "<p>Relabel the two regions and choose the new normal from the new region 1 to region 2. Does your inferred current reverse?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Both the normal and the field difference reverse. Their cross product is unchanged. Reversing only one of them would change the computed sign and would mix two different boundary conventions.</p>"
   },
   {
    "heading": "Worked Example · Infer bound charge from a jump in electric field",
    "kind": "example",
    "body": "<p>A flat interface separates two linear dielectrics with relative permittivities 2 and 5. There is no free sheet charge. Just inside medium 1 the normal electric field is <span class=\"fl-inline\">100\\,\\mathrm{V/m}</span> toward medium 2. Find <span class=\"fl-inline\">E_{2n}</span> and the net bound charge per area at the join.</p><p><b>Solution.</b> Continuity of <span class=\"fl-inline\">D_n</span> gives <span class=\"fl-inline\">2E_{1n}=5E_{2n}</span>, hence <span class=\"fl-inline\">E_{2n}=40\\,\\mathrm{V/m}</span>. Apply Gauss’s law for the total charge.</p><span class=\"fl-display\">\\sigma_b=\\epsilon_0(E_{2n}-E_{1n})\\simeq-5.31\\times10^{-10}\\,\\mathrm{C/m^2}</span><p>Check the sign by adding the two facing polarization charges. The first face contributes <span class=\"fl-inline\">P_{1n}=\\epsilon_0(2-1)E_{1n}</span> and the second contributes <span class=\"fl-inline\">-P_{2n}=-\\epsilon_0(5-1)E_{2n}</span>. Their sum is <span class=\"fl-inline\">-60\\epsilon_0\\,\\mathrm{V/m}</span>.</p>"
   },
   {
    "heading": "Self-check · Cancel the normal electric jump",
    "kind": "check",
    "body": "<p>Hold <span class=\"fl-inline\">E_{1n}=100\\,\\mathrm{V/m}</span> fixed. What free charge per area is needed to make <span class=\"fl-inline\">E_{2n}</span> equal to it? Is the net surface charge then zero?</p>",
    "answer": "<p>Set the fields equal in the jump of <span class=\"fl-inline\">D_n</span>.</p><span class=\"fl-display\">\\sigma_f=\\epsilon_0(5-2)(100\\,\\mathrm{V/m})\\simeq2.66\\times10^{-9}\\,\\mathrm{C/m^2}</span><p>The polarization charge adjusts to the negative of this value. Their sum vanishes, as it must for a continuous normal electric field.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "The reflected and transmitted waves",
  "page": 8,
  "groups": [
   {
    "body": "<p>How do phase matching and field continuity determine Fresnel amplitudes and the corresponding power fractions?</p>"
   },
   {
    "body": "<p>Let a stationary plane interface at <span class=\"fl-inline\">z=0</span> separate two lossless, nonmagnetic dielectrics with real positive indices <span class=\"fl-inline\">n_1,n_2</span>. Assume no free surface current. The incident wave travels toward <span class=\"fl-inline\">+z</span> in the <span class=\"fl-inline\">xz</span> plane. The angles <span class=\"fl-inline\">\\theta_i,\\theta_t</span> are measured from the normal. Phase matching gives the same frequency on both sides and <span class=\"fl-inline\">n_1\\sin\\theta_i=n_2\\sin\\theta_t</span>.</p><p>Choose <span class=\"fl-inline\">\\mathbf e_s=\\hat{\\mathbf y}</span> for all three rays and <span class=\"fl-inline\">\\mathbf e_p=\\mathbf e_s\\times\\hat{\\mathbf k}</span> separately for each ray. For <span class=\"fl-inline\">p</span> polarization the incident and reflected basis vectors have tangential components <span class=\"fl-inline\">+\\cos\\theta_i</span> and <span class=\"fl-inline\">-\\cos\\theta_i</span> along <span class=\"fl-inline\">x</span>. Omitting that reversal changes the sign assigned to <span class=\"fl-inline\">r_p</span>.</p><p>Define <span class=\"fl-inline\">r_q,t_q</span> as signed electric amplitude ratios in these bases, for <span class=\"fl-inline\">q=s,p</span>. For propagating waves the reflection amplitudes and transmitted <b>power</b> fraction are</p><span class=\"fl-display\">r_s=\\frac{n_1\\cos \\theta _i-n_2\\cos \\theta _t}{n_1\\cos \\theta _i+n_2\\cos \\theta _t},\\quad r_p=\\frac{n_2\\cos \\theta _i-n_1\\cos \\theta _t}{n_2\\cos \\theta _i+n_1\\cos \\theta _t},\\quad T_q=\\frac{n_2\\cos \\theta _t}{n_1\\cos \\theta _i}|t_q|^2</span>",
    "heading": "Choose field directions before assigning reflection signs"
   },
   {
    "body": "<p>Set the incoming electric amplitude equal to one. For a traveling plane wave in either medium use <span class=\"fl-inline\">\\mathbf H=(n/Z_0)\\hat{\\mathbf k}\\times\\mathbf E</span>, where <span class=\"fl-inline\">Z_0</span> is the vacuum impedance. Write <span class=\"fl-inline\">a=\\cos\\theta_i</span> and <span class=\"fl-inline\">b=\\cos\\theta_t</span>.</p><p><b>Electric field perpendicular to the incidence plane.</b> Tangential <span class=\"fl-inline\">E_y</span> adds on reflection. The <span class=\"fl-inline\">x</span> component of <span class=\"fl-inline\">\\mathbf H</span> changes sign with the normal component of the wave vector. Continuity gives</p><span class=\"fl-display\">1+r_s=t_s,\\qquad n_1a(1-r_s)=n_2b\\,t_s.</span><p>Insert <span class=\"fl-inline\">1+r_s</span> for <span class=\"fl-inline\">t_s</span> in the second equation. Collecting <span class=\"fl-inline\">r_s</span> terms gives <span class=\"fl-inline\">(n_1a+n_2b)r_s=n_1a-n_2b</span>. Then</p><span class=\"fl-display\">t_s=\\frac{2n_1a}{n_1a+n_2b}.</span><p><b>Electric field in the incidence plane.</b> The reflected <span class=\"fl-inline\">p</span> basis now supplies the minus sign in the electric equation. The magnetic fields are all along the common <span class=\"fl-inline\">s</span> axis for positive amplitudes.</p><span class=\"fl-display\">a(1-r_p)=b\\,t_p,\\qquad n_1(1+r_p)=n_2t_p.</span><p>Eliminate <span class=\"fl-inline\">t_p</span> to get <span class=\"fl-inline\">(n_2a+n_1b)r_p=n_2a-n_1b</span>. Substitution back into the magnetic equation yields</p><span class=\"fl-display\">t_p=\\frac{2n_1a}{n_2a+n_1b}.</span><p>For peak amplitude <span class=\"fl-inline\">E_0</span>, the mean power per unit interface area is <span class=\"fl-inline\">n\\cos\\theta\\,|E_0|^2/(2Z_0)</span> in the direction through the interface. Taking ratios gives <span class=\"fl-inline\">R_q=|r_q|^2</span> and the extra normal-flux factor <span class=\"fl-inline\">n_2b/(n_1a)</span> in <span class=\"fl-inline\">T_q</span>.</p>",
    "heading": "Solve the two boundary equations for each polarization"
   },
   {
    "body": "<p>A negative amplitude represents a phase change of <span class=\"fl-inline\">\\pi</span> in the declared basis. The reflected power is always nonnegative. At normal incidence the reflected <span class=\"fl-inline\">p</span> basis reverses in the lab, so <span class=\"fl-inline\">r_p=-r_s</span> describes the same physical field reflection for the two transverse directions.</p><p>For unequal indices, <span class=\"fl-inline\">r_p=0</span> requires <span class=\"fl-inline\">n_2\\cos\\theta_i=n_1\\cos\\theta_t</span>. Combining this with Snell's law gives <span class=\"fl-inline\">\\sin(2\\theta_i)=\\sin(2\\theta_t)</span>. Since the angles are distinct in this case, they are complementary.</p><span class=\"fl-display\">\\theta_i+\\theta_t=\\frac{\\pi}{2},\\qquad \\tan\\theta_B=\\frac{n_2}{n_1}</span><p>There is no corresponding zero of <span class=\"fl-inline\">r_s</span> for these media. Its zero would require both <span class=\"fl-inline\">n_1\\cos\\theta_i=n_2\\cos\\theta_t</span> and Snell's law. Squaring and adding forces <span class=\"fl-inline\">n_1=n_2</span>.</p>",
    "heading": "The Brewster zero and the reflected phase"
   },
   {
    "body": "<p>At normal incidence <span class=\"fl-inline\">a=b=1</span>. Both polarizations have the same reflected and transmitted powers.</p><span class=\"fl-display\">R=\\left(\\frac{n_1-n_2}{n_1+n_2}\\right)^2,\\qquad T=\\frac{4n_1n_2}{(n_1+n_2)^2}</span><p>Their sum is one. With <span class=\"fl-inline\">n_1=n_2</span> the interface disappears optically and reflection vanishes at every angle. For any lossless single interface, the normal flux balance gives <span class=\"fl-inline\">R_q+T_q=1</span>, including unit reflection when only an evanescent field is transmitted.</p>",
    "heading": "Normal incidence and transmitted power"
   },
   {
    "body": "<p>The displayed <span class=\"fl-inline\">T_q</span> assumes a propagating transmitted wave with real positive index and real angle. For complex indices or evanescent transmission, compute the real normal Poynting flux directly from the phasors. A second interface can return an additional field to the first one, requiring a coherent sum of amplitudes if the phases remain fixed.</p>",
    "heading": "Where the real-index power factor stops working"
   },
   {
    "body": "<p>A normally incident wave traveling from glass of index <span class=\"fl-inline\">1.50</span> into air has <span class=\"fl-inline\">t=2(1.50)/(1.50+1)=1.20</span>. The normal power ratio is <span class=\"fl-inline\">(1/1.50)(1.20)^2=0.96</span>. The field amplitude has increased while four percent of the power is reflected.</p>",
    "heading": "Can the transmitted amplitude exceed one?",
    "kind": "alert"
   },
   {
    "body": "<p>Fresnel coefficients predict glare, polarization by reflection, Brewster windows, antireflection strategies, and interface energy budgets.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-33T-10-12.webp\" alt=\"Fresnel Amplitudes · phase matching fixes directions; boundary conditions fix amplitudes\"></button><figcaption>Separate s and p boundary systems produce distinct Fresnel amplitude coefficients.</figcaption></figure><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-33T-10-13.webp\" alt=\"Energy Flux · phase matching fixes directions; boundary conditions fix amplitudes\"></button><figcaption>Electric amplitude ratios require admittance and angle factors to become power fractions.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>An s-polarized wave enters glass of index 1.5 from air at <span class=\"fl-inline\">60^\\circ</span>. Use the incident electric field amplitude as one unit. Snell’s law gives <span class=\"fl-inline\">\\sin\\theta_t=1/\\sqrt3</span>, hence <span class=\"fl-inline\">\\cos\\theta_t\\simeq0.8165</span>.</p><p>Write the two factors in the s coefficient as <span class=\"fl-inline\">A=n_1\\cos\\theta_i=0.5</span> and <span class=\"fl-inline\">B=n_2\\cos\\theta_t\\simeq1.2247</span>. Tangential electric continuity gives <span class=\"fl-inline\">t_s=1+r_s</span>.</p><span class=\"fl-display\">r_s=\\frac{A-B}{A+B}\\simeq-0.4202,\\qquad t_s\\simeq0.5798.</span><p>The time-averaged normal energy flux scales as <span class=\"fl-inline\">n\\cos\\theta</span> times the squared electric amplitude in these nonmagnetic media.</p><span class=\"fl-display\">R=|r_s|^2\\simeq0.1766,\\qquad T=\\frac BA|t_s|^2\\simeq0.8234.</span><p>The sum is one to rounding. The reflected electric field reverses phase, while its reflected power remains positive.</p>",
    "heading": "Worked example - Checking the power balance at oblique incidence",
    "kind": "example"
   },
   {
    "body": "<p>Show directly that these s-polarized formulas give <span class=\"fl-inline\">R+T=1</span> for any positive real <span class=\"fl-inline\">A</span> and <span class=\"fl-inline\">B</span>.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Since <span class=\"fl-inline\">t_s=2A/(A+B)</span>, both power fractions can be put over one denominator.</p><span class=\"fl-display\">R+T=\\frac{(A-B)^2+4AB}{(A+B)^2}=1.</span><p>This cancellation relies on the flux factor <span class=\"fl-inline\">B/A</span> and on using a propagating transmitted wave in a lossless medium.</p>"
   },
   {
    "heading": "Worked example - Why a glass pane can reflect anywhere from zero to fifteen percent",
    "kind": "example",
    "body": "<p>A monochromatic beam of vacuum wavelength <span class=\"fl-inline\">600\\,\\mathrm{nm}</span> strikes a plane-parallel glass pane of index <span class=\"fl-inline\">n=1.50</span> normally. Air surrounds the glass. Assume the returning beams overlap, retain a stable relative phase and suffer no absorption. Find the smallest and largest reflected powers as the thickness <span class=\"fl-inline\">d</span> varies. How far apart in thickness are a minimum and its neighboring maximum?</p><p><b>Solution.</b> Keep one transverse field direction throughout. The first return has amplitude <span class=\"fl-inline\">r=(1-n)/(1+n)=-0.20</span> for unit incident amplitude. A reflection from inside the glass has amplitude coefficient <span class=\"fl-inline\">-r</span>. Write <span class=\"fl-inline\">R=r^2=0.04</span> for a single face and <span class=\"fl-inline\">\\phi=4\\pi nd/\\lambda_0</span> for the phase of one round trip.</p><p>Entering and leaving the glass multiplies the field by <span class=\"fl-inline\">(1+r)(1-r)=1-R</span>. The first return from the far face therefore contributes <span class=\"fl-inline\">-(1-R)r e^{i\\phi}</span>. Each additional round trip supplies two internal reflections and another propagation phase. Add the resulting geometric series before taking the squared magnitude.</p><span class=\"fl-display\">\\begin{aligned}r_{\\rm pane}&amp;=r-\\frac{(1-R)r e^{i\\phi}}{1-R e^{i\\phi}}\\\\&amp;=\\frac{r(1-e^{i\\phi})}{1-R e^{i\\phi}}.\\end{aligned}</span><p>For a whole number of cycles the two terms cancel exactly. For an odd half cycle the returning fields reinforce the front reflection. To see why these are the extrema, write the reflected fraction as a function of <span class=\"fl-inline\">s=\\sin^2(\\phi/2)</span>.</p><span class=\"fl-display\">R_{\\rm pane}=\\frac{4Rs}{(1-R)^2+4Rs}.</span><p>This fraction increases with <span class=\"fl-inline\">s</span> from zero to <span class=\"fl-inline\">4R/(1+R)^2\\simeq0.148</span>. In a lossless pane the missing power at a reflection minimum all emerges on the other side. A phase change of <span class=\"fl-inline\">\\pi</span> takes the pane from a minimum to a maximum.</p><span class=\"fl-display\">\\Delta d=\\frac{\\lambda_0}{4n}=100\\,\\mathrm{nm}.</span>"
   },
   {
    "heading": "Self-check · What survives when the phase wanders?",
    "kind": "check",
    "body": "<p>The light source now samples the round-trip phase uniformly over a full cycle. Is the average reflectance the midpoint between zero and the coherent maximum? Calculate it by tracking the power of each delayed return.</p>",
    "answer": "<p>For two different return times, the interference term contains <span class=\"fl-inline\">e^{im\\phi}</span> with a nonzero integer <span class=\"fl-inline\">m</span>. Its uniform average vanishes. Each separate intensity survives, so add the first-face power <span class=\"fl-inline\">R</span> and the series beginning with <span class=\"fl-inline\">(1-R)^2R</span>. Its ratio is <span class=\"fl-inline\">R^2</span>.</p><span class=\"fl-display\">\\langle R_{\\rm pane}\\rangle=R+\\frac{(1-R)^2R}{1-R^2}=\\frac{2R}{1+R}.</span><p>At <span class=\"fl-inline\">R=0.04</span> the result is <span class=\"fl-inline\">7.69\\%</span>. The midpoint of the extremes would give <span class=\"fl-inline\">7.40\\%</span>. Uniform phase sampling weights all phases equally, and the reflectance is a nonlinear function of the phase.</p>"
   },
   {
    "heading": "Self-check · Brewster incidence from glass",
    "kind": "check",
    "body": "<p>For incidence from glass of index <span class=\"fl-inline\">1.50</span> into air, which occurs first as the angle increases from the normal, the Brewster zero or total internal reflection? What is the transmitted <span class=\"fl-inline\">p</span> amplitude at the zero for a unit incident wave?</p>",
    "answer": "<p>The Brewster angle is <span class=\"fl-inline\">\\arctan(1/1.50)\\simeq33.7^\\circ</span>, below the critical angle <span class=\"fl-inline\">\\arcsin(1/1.50)\\simeq41.8^\\circ</span>. At <span class=\"fl-inline\">r_p=0</span> the magnetic boundary condition gives <span class=\"fl-inline\">t_p=n_1/n_2=1.50</span>. The normal flux factor is <span class=\"fl-inline\">n_2\\cos\\theta_t/(n_1\\cos\\theta_i)=(n_2/n_1)^2</span> at this angle. Multiplication by <span class=\"fl-inline\">|t_p|^2</span> gives <span class=\"fl-inline\">T_p=1</span>, as expected for a lossless interface without reflection.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Reflection from metals",
  "page": 10,
  "groups": [
   {
    "body": "<p>Why do strongly absorbing conductors often reflect most incident light before much of it can enter?</p>"
   },
   {
    "body": "<p>At normal incidence from a transparent medium of real index <i>n<sub>1</sub></i> into a passive metal with <i>ñ<sub>2</sub>=n+iκ</i>, use the same boundary solution but take the modulus squared. The transmitted field decays within the metal. A large extinction coefficient usually creates a large optical-impedance mismatch.</p><span class=\"fl-display\">r=\\frac{n_1-\\widetilde n_2}{n_1+\\widetilde n_2},\\quad R=|r|^2=\\frac{(n_1-n)^2+\\kappa^2}{(n_1+n)^2+\\kappa^2},\\quad A=1-R</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For a nonmagnetic metal put <span class=\"fl-inline\">\\widetilde n_2=n+i\\kappa</span> in the normal-incidence field equations. Tangential continuity gives <span class=\"fl-inline\">1+r=t</span> and <span class=\"fl-inline\">n_1(1-r)=\\widetilde n_2t</span>. Solving,</p><span class=\"fl-display\">t=\\frac{2n_1}{n_1+n+i\\kappa},\\qquad r=t-1.</span><p>Taking the ratio of squared moduli gives <span class=\"fl-inline\">R</span>. For an absorbing half-space there is no outgoing beam on the far side. Subtract the squared numerators for incident and reflected power over a common denominator.</p><span class=\"fl-display\">1-R=\\frac{(n_1+n)^2-(n_1-n)^2}{(n_1+n)^2+\\kappa^2}</span><span class=\"fl-display\">=\\frac{4n_1n}{(n_1+n)^2+\\kappa^2}=\\frac{n}{n_1}|t|^2</span><p>The last expression is the power fraction crossing the surface. In a thick absorbing sample it is eventually dissipated. Increasing <span class=\"fl-inline\">\\kappa</span> at fixed positive <span class=\"fl-inline\">n</span> shortens the decay length but reduces the power admitted. At large <span class=\"fl-inline\">\\kappa</span> the reflected amplitude tends to <span class=\"fl-inline\">-1</span>.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Shininess is a boundary-and-bulk combination: free carriers produce a complex bulk response, and the mismatch produces surface reflection. Strong absorption does not logically require high reflection in every engineered structure; matching layers, thin films, or resonant critical coupling can deliver energy into a lossy region.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Reflectance lies between zero and one for a passive semi-infinite interface. Setting <i>κ=0</i> returns the dielectric normal-incidence result. For <i>κ</i> much larger than both real indexes, <i>R</i> tends to one. The complex amplitude phase still affects interference even when only <i>R</i> is measured.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Real metals have interband response, roughness, oxide layers, finite thickness, and frequency-dependent permeability. For a thin film, transmitted power is nonzero and <i>A</i> is not simply <i>1-R</i>.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A material can be intrinsically lossy yet absorb little incident power when impedance mismatch reflects the wave before it penetrates.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Complex Fresnel reflection explains metallic color, mirrors, absorbing dyes, optical coatings, plasmonic interfaces, and emissivity trends.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-33T-12-15.webp\" alt=\"Metal Reflection · phase + attenuation · a complex index advances phase while its imaginary part attenuates amplitude\"></button><figcaption>A complex metal index combines surface mismatch with rapid bulk attenuation.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>At normal incidence from air a thick metal has complex index <span class=\"fl-inline\">0.5+3i</span> at one wavelength. A detector behind the sample sees negligible transmitted power. How much incident power actually heats the sample?</p><p>Calculate reflection at the front surface first. For this semi-infinite approximation,</p><span class=\"fl-display\">R=\\frac{(1-0.5)^2+3^2}{(1+0.5)^2+3^2}=\\frac{9.25}{11.25}\\simeq0.822.</span><p>With 10 W incident, 8.22 W returns to the incident side. If no significant energy escapes through the back or by scattering, only 1.78 W is absorbed. The large extinction coefficient quickly attenuates what gets inside, while the interface turns away most of the incident power.</p>",
    "heading": "Worked example - Two reasons a metal film can look dark in transmission",
    "kind": "example"
   },
   {
    "body": "<p>A thinner film has the same measured reflectance but transmits 8 percent of the incident power. What fraction is absorbed if there is no other loss channel?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Use both measured outgoing fractions. The absorbed fraction is <span class=\"fl-inline\">1-0.822-0.080=0.098</span>, about 9.8 percent. The thick-sample shortcut <span class=\"fl-inline\">1-R</span> included the assumption of negligible transmission. Thin films generally require a separate calculation of interference between the two surfaces.</p>"
   },
   {
    "heading": "Self-check · Match power at the front face",
    "kind": "check",
    "body": "<p>From air, a wave enters an absorbing half-space with <span class=\"fl-inline\">\\widetilde n_2=2+3i</span>. Someone identifies <span class=\"fl-inline\">|t|^2</span> as the absorbed fraction. Calculate it and compare with <span class=\"fl-inline\">1-R</span>.</p>",
    "answer": "<p>The field coefficient gives <span class=\"fl-inline\">|t|^2=4/|3+3i|^2=2/9</span>. The reflected fraction is <span class=\"fl-inline\">R=|-1-3i|^2/|3+3i|^2=5/9</span>.</p><span class=\"fl-display\">A=1-R=\\frac49=\\frac{n}{n_1}|t|^2</span><p>At equal electric amplitude the real part of the magnetic response entering the forward Poynting flux gives twice the incident flux here. That supplies the missing factor of two.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Total internal reflection",
  "page": 12,
  "groups": [
   {
    "body": "<p>What replaces the propagating transmitted wave above the critical angle, and how can energy cross a sufficiently thin gap?</p>"
   },
   {
    "body": "<p>Let real <i>n<sub>1</sub>&gt;n<sub>2</sub></i> and incidence from medium one. The tangential wave number remains <i>k<sub>∥</sub> =n<sub>1</sub>(ω/c)sinθ<sub>i</sub></i>. When <i>sinθ<sub>i</sub>&gt;n<sub>2</sub>/n<sub>1</sub></i>, the transmitted normal wave number is imaginary. Choose the sign that decays into medium two. Assume lossless media for ideal total internal reflection.</p><span class=\"fl-display\">\\sin \\theta _c=\\frac{n_2}{n_1},\\quad k_{2\\perp}=i\\kappa_e,\\quad\\kappa_e=\\frac\\omega  c\\sqrt{n_1^2\\sin ^2\\theta _i-n_2^2},\\quad E_t\\sim e^{-\\kappa_e z}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Write <span class=\"fl-inline\">k_0=\\omega/c</span> and take the interface at <span class=\"fl-inline\">z=0</span>. The common tangential wave number is <span class=\"fl-inline\">k_x=n_1 k_0\\sin\\theta_i</span>. In medium 2,</p><span class=\"fl-display\">k_{2z}^2=n_2^2k_0^2-k_x^2=k_0^2(n_2^2-n_1^2\\sin^2\\theta_i).</span><p>The root passes through zero at <span class=\"fl-inline\">\\sin\\theta_c=n_2/n_1</span>. Above this angle choose <span class=\"fl-inline\">k_{2z}=i\\kappa_e</span> with <span class=\"fl-inline\">\\kappa_e&gt;0</span> for decay into <span class=\"fl-inline\">z&gt;0</span>. For <span class=\"fl-inline\">s</span> polarization,</p><span class=\"fl-display\">H_x=-\\frac{i\\kappa_e}{\\mu_0\\omega}E_y,\\qquad H_z=\\frac{k_x}{\\mu_0\\omega}E_y.</span><p>The normal flux averages to <span class=\"fl-inline\">-\\operatorname{Re}(E_yH_x^*)/2=0</span> because the two fields are a quarter cycle apart. The parallel flux <span class=\"fl-inline\">\\operatorname{Re}(E_yH_z^*)/2</span> can be nonzero. The same zero normal flux follows for <span class=\"fl-inline\">p</span> polarization, with the magnetic field along <span class=\"fl-inline\">y</span>.</p><p>A single lossless boundary therefore has <span class=\"fl-inline\">|r_s|=|r_p|=1</span>, with phases that can differ. A second prism within the tail changes the boundary conditions. Both exponentials are then allowed in the finite gap, and their interference can carry power across it.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Total refers to far-field power reflection, not to absence of field outside. The evanescent field stores and transports energy parallel to the interface and can interact with nearby matter. Its penetration grows near the critical angle and shrinks for larger incidence angle.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>At the critical angle <i>κ<sub>e</sub></i> tends to zero and the penetration length grows. Above critical angle the reflection magnitude is one in the ideal lossless case. Bringing a second prism far away restores total reflection; reducing the gap to a few decay lengths permits tunneling-like transfer.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Absorption, roughness, curvature, finite beams, and nearby bodies make reflection less than unity. Beam shifts and phase effects require more than a single plane-wave ray picture.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Total internal reflection does not set the external field to zero; it replaces a propagating transmitted wave with an evanescent one.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Evanescent coupling powers prisms, fiber confinement, near-field microscopy, attenuated-total-reflection spectroscopy, and optical tunneling devices.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-33T-13-15.webp\" alt=\"Total Internal Reflection · evanescent field · phase matching fixes directions; boundary conditions fix amplitudes\"></button><figcaption>Above critical angle the second-medium wave is evanescent and can couple across a narrow gap.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Light of vacuum wavelength 600 nm approaches an air gap from glass of index 1.5 at <span class=\"fl-inline\">60^\\circ</span>. In the gap, how far from the first interface does the electric amplitude fall to one tenth of its surface value? Assume a second surface is far enough away to neglect its effect.</p><p>The tangential wave number exceeds the wave number in air, so the normal component is imaginary. Choose its sign to make the field decay into the gap.</p><span class=\"fl-display\">\\kappa_e=\\frac{2\\pi}{600\\,\\mathrm{nm}}\\sqrt{1.5^2\\sin^260^\\circ-1}\\simeq0.00868\\,\\mathrm{nm^{-1}}.</span><p>Set <span class=\"fl-inline\">e^{-\\kappa_e z}=0.10</span>. Taking logarithms gives <span class=\"fl-inline\">z=\\ln(10)/\\kappa_e\\simeq265\\,\\mathrm{nm}</span>. The local squared amplitude has fallen to one percent at that distance.</p>",
    "heading": "Worked example - Estimating a gap with an evanescent probe",
    "kind": "example"
   },
   {
    "body": "<p>As the incidence angle approaches the critical angle from above, does a nearby second glass surface become more or less able to disturb total reflection? Why?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The square root in <span class=\"fl-inline\">\\kappa_e</span> approaches zero, so the decay length grows. For a fixed thin gap more amplitude reaches the neighborhood of the second interface, strengthening the possibility of coupling to a propagating wave there. Once that boundary matters, both evanescent solutions in the gap must be matched.</p>"
   },
   {
    "heading": "Worked Example · Find a phase shift with no power loss",
    "kind": "example",
    "body": "<p>For <span class=\"fl-inline\">s</span> polarization at a glass–air surface, let <span class=\"fl-inline\">n_1=\\sqrt3</span>, <span class=\"fl-inline\">n_2=1</span> and <span class=\"fl-inline\">\\sin^2\\theta_i=2/3</span>. Find the phase change of the reflected electric field using <span class=\"fl-inline\">e^{-i\\omega t}</span>.</p><p><b>Solution.</b> Substitute the angle to obtain <span class=\"fl-inline\">k_x=\\sqrt2 k_0</span>, <span class=\"fl-inline\">k_{1z}=k_0</span> and <span class=\"fl-inline\">k_{2z}=ik_0</span>. Match <span class=\"fl-inline\">E_y</span> and <span class=\"fl-inline\">H_x</span>.</p><span class=\"fl-display\">1+r_s=t_s,\\qquad k_{1z}(1-r_s)=i\\kappa_e t_s</span><span class=\"fl-display\">r_s=\\frac{k_{1z}-i\\kappa_e}{k_{1z}+i\\kappa_e}=\\frac{1-i}{1+i}=-i</span><p>The reflected phase relative to the incident field at the surface is <span class=\"fl-inline\">-\\pi/2</span>. The entire incident power is reflected.</p>"
   },
   {
    "heading": "Self-check · Can the transmitted field be larger?",
    "kind": "check",
    "body": "<p>For the same glass–air case, compute <span class=\"fl-inline\">|t_s|</span> at the surface. Why can this value exceed one without violating conservation of energy?</p>",
    "answer": "<p>Tangential continuity gives <span class=\"fl-inline\">t_s=1-i</span>, so <span class=\"fl-inline\">|t_s|=\\sqrt2</span>. The electric amplitude reflects the superposition at the interface. The normal power depends on the product of electric and magnetic fields.</p><span class=\"fl-display\">\\langle S_z\\rangle=-\\tfrac12\\operatorname{Re}(E_yH_x^*)=0</span><p>The evanescent magnetic component <span class=\"fl-inline\">H_x</span> is in quadrature with <span class=\"fl-inline\">E_y</span>. Squaring the electric coefficient alone gives no measure of through power here.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 14,
  "groups": [
   {
    "body": "<p><b>Problem.</b> Derive refraction at a stationary, uniform plane interface. What quantity can become complex if the transmitted medium absorbs?</p><p><b>Solution.</b> Put the boundary at <span class=\"fl-inline\">z=0</span>. At every point on it the phase has the form <span class=\"fl-inline\">\\mathbf k_\\parallel\\cdot\\mathbf r_\\parallel-\\omega t</span>. The boundary conditions must hold for all times and positions along the plane, so both <span class=\"fl-inline\">\\omega</span> and <span class=\"fl-inline\">\\mathbf k_\\parallel</span> match.</p><span class=\"fl-display\">k_1\\sin\\theta_i=k_2\\sin\\theta_t\\quad\\Longrightarrow\\quad n_1\\sin\\theta_i=n_2\\sin\\theta_t,</span><p>using <span class=\"fl-inline\">k_j=n_j\\omega/c</span> and angles from the normal.</p><p><b>Extension.</b> For an absorbing second medium solve <span class=\"fl-inline\">k_{2z}^2=(\\widetilde n_2\\omega/c)^2-k_\\parallel^2</span>. With <span class=\"fl-inline\">e^{i(k_{2z}z-\\omega t)}</span> in <span class=\"fl-inline\">z&gt;0</span>, choose the root with positive imaginary part for decay.</p>",
    "heading": "Worked Example 1 - Snell from phase matching",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Find the reflected normal wave number for a lossless isotropic incident medium.</p><p><b>Solution.</b> Tangential phase matching fixes <span class=\"fl-inline\">\\mathbf k_{\\parallel r}=\\mathbf k_{\\parallel i}</span>. The incident and reflected waves have the same frequency in the same medium, so</p><span class=\"fl-display\">k_{rz}^2=k_1^2-k_\\parallel^2=k_{iz}^2.</span><p>The wave traveling back into the incident medium has <span class=\"fl-inline\">k_{rz}=-k_{iz}</span>. With unchanged tangential component, the two angles to the normal line are equal.</p><p><b>Check.</b> Reversing the chosen normal reverses both signed normal components. The relation <span class=\"fl-inline\">k_{rz}=-k_{iz}</span> survives that change of coordinates.</p>",
    "heading": "Worked Example 2 - Reflection angle",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Given a plane wave’s electric phasor <span class=\"fl-inline\">\\mathbf E</span>, wave vector <span class=\"fl-inline\">\\mathbf k</span> and nonzero frequency <span class=\"fl-inline\">\\omega</span>, determine its magnetic phasor.</p><p><b>Solution.</b> For <span class=\"fl-inline\">e^{i(\\mathbf k\\cdot\\mathbf r-\\omega t)}</span>, substitute <span class=\"fl-inline\">i\\mathbf k</span> for the spatial derivative and <span class=\"fl-inline\">-i\\omega</span> for the time derivative in Faraday’s law.</p><span class=\"fl-display\">i\\mathbf k\\times\\mathbf E=i\\omega\\mathbf B,\\qquad \\mathbf B=\\frac{\\mathbf k\\times\\mathbf E}{\\omega}.</span><p>For <span class=\"fl-inline\">\\mathbf k=k\\hat{\\mathbf z}</span> and <span class=\"fl-inline\">\\mathbf E=E\\hat{\\mathbf x}</span> this gives <span class=\"fl-inline\">\\mathbf B=(kE/\\omega)\\hat{\\mathbf y}</span>.</p><p><b>Extension.</b> The same equation holds in an anisotropic medium. In a source-free bulk mode it is <span class=\"fl-inline\">\\mathbf D</span> that must be transverse. Any component of <span class=\"fl-inline\">\\mathbf E</span> along <span class=\"fl-inline\">\\mathbf k</span> drops out of the cross product.</p>",
    "heading": "Worked Example 3 - Magnetic field of a plane wave",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Find the normal-incidence reflectance of a bare air–glass interface with <span class=\"fl-inline\">n_1=1</span> and <span class=\"fl-inline\">n_2=1.5</span>. Estimate transmission through a lossless parallel plate with no coherent interference.</p><p><b>Solution.</b> In a common tangential electric basis the single-interface amplitude and reflectance are</p><span class=\"fl-display\">r=\\frac{1-1.5}{1+1.5}=-0.2,\\qquad R=|r|^2=0.04.</span><p>Each surface transmits 96% of the incident power. The direct beam through two surfaces carries <span class=\"fl-inline\">0.96^2=0.9216</span> of the input, a loss of <span class=\"fl-inline\">7.84\\%</span> from that beam.</p><p><b>Check.</b> If the detector also collects the incoherent internal reflections, each round trip contributes a factor <span class=\"fl-inline\">R^2</span>. Total transmission is <span class=\"fl-inline\">(1-R)^2/(1-R^2)=12/13\\simeq92.31\\%</span>.</p>",
    "heading": "Worked Example 4 - Normal-incidence reflectance",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Given the transmitted electric amplitude ratio <span class=\"fl-inline\">t_s</span>, find the transmitted power fraction at a lossless nonmagnetic interface.</p><p><b>Solution.</b> A propagating plane wave has normal mean flux <span class=\"fl-inline\">n\\cos\\theta\\,|E|^2/(2Z_0)</span>, where <span class=\"fl-inline\">Z_0</span> is the vacuum impedance. Divide the transmitted flux by the incident flux.</p><span class=\"fl-display\">T_s=\\frac{n_2\\cos\\theta_t}{n_1\\cos\\theta_i}|t_s|^2.</span><p>At normal incidence from air into glass of index 1.5, <span class=\"fl-inline\">t_s=0.8</span> gives <span class=\"fl-inline\">T_s=1.5(0.8)^2=0.96</span>. Adding <span class=\"fl-inline\">R_s=0.04</span> returns one.</p><p><b>Extension.</b> For complex wave admittance use <span class=\"fl-inline\">T_s=(\\operatorname{Re}Y_{2s}/\\operatorname{Re}Y_{1s})|t_s|^2</span> at the boundary, where <span class=\"fl-inline\">Y_s=k_z/(\\mu\\omega)</span> for the forward wave. Only the real part carries time-averaged normal power.</p>",
    "heading": "Worked Example 5 - Power transmission factor",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> When does reflection of <span class=\"fl-inline\">p</span> polarization vanish between distinct lossless, nonmagnetic dielectrics?</p><p><b>Solution.</b> The zero of the <span class=\"fl-inline\">p</span> numerator requires <span class=\"fl-inline\">n_2\\cos\\theta_i=n_1\\cos\\theta_t</span>. Combine this with <span class=\"fl-inline\">n_1\\sin\\theta_i=n_2\\sin\\theta_t</span> to get <span class=\"fl-inline\">\\sin2\\theta_i=\\sin2\\theta_t</span>. At the nontrivial solution the angles are complementary.</p><span class=\"fl-display\">\\theta_t=\\frac{\\pi}{2}-\\theta_B,\\qquad \\tan\\theta_B=\\frac{n_2}{n_1}.</span><p>Air to glass with <span class=\"fl-inline\">n_2=1.5</span> gives <span class=\"fl-inline\">56.3^\\circ</span>. The reflected beam then contains only <span class=\"fl-inline\">s</span> polarization if both polarizations were incident.</p><p><b>Check.</b> There is no corresponding <span class=\"fl-inline\">s</span> zero for different positive indices at unit relative permeability. With absorption, matching the complex <span class=\"fl-inline\">p</span> admittances generally imposes two real conditions on one angle, leaving only a minimum.</p>",
    "heading": "Worked Example 6 - Brewster angle",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A change of polarization across an interface has a normal component. What jump in <span class=\"fl-inline\">E_n</span> follows, first without and then with a free charge sheet?</p><p><b>Solution.</b> Let the normal point from 1 to 2. With no free sheet <span class=\"fl-inline\">D_{2n}=D_{1n}</span>. Substituting <span class=\"fl-inline\">\\mathbf D=\\epsilon_0\\mathbf E+\\mathbf P</span> gives</p><span class=\"fl-display\">E_{2n}-E_{1n}=\\frac{P_{1n}-P_{2n}}{\\epsilon_0}.</span><p>The numerator is the bound surface charge. Equal normal polarizations leave <span class=\"fl-inline\">E_n</span> continuous.</p><p><b>Extension.</b> A free sheet gives <span class=\"fl-inline\">D_{2n}-D_{1n}=\\sigma_f</span>, so <span class=\"fl-inline\">\\epsilon_0(E_{2n}-E_{1n})=\\sigma_f+P_{1n}-P_{2n}</span>. A free sheet exactly compensating the bound charge removes the electric-field jump.</p>",
    "heading": "Worked Example 7 - Surface-charge field jump",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Light from air is normally incident on a thick metal with <span class=\"fl-inline\">\\widetilde n_2=0.5+4i</span>. Find the reflected and absorbed fractions.</p><p><b>Solution.</b> Take the squared modulus of <span class=\"fl-inline\">(1-\\widetilde n_2)/(1+\\widetilde n_2)</span>. The imaginary part contributes <span class=\"fl-inline\">4^2</span> to both squared moduli.</p><span class=\"fl-display\">R=\\frac{(1-0.5)^2+16}{(1+0.5)^2+16}=\\frac{16.25}{18.25}\\simeq0.8904.</span><p>The effectively opaque sample absorbs <span class=\"fl-inline\">1-R\\simeq0.1096</span> of the incident power.</p><p><b>Check.</b> At fixed <span class=\"fl-inline\">n</span> the absorbed fraction <span class=\"fl-inline\">4n/[(1+n)^2+\\kappa^2]</span> tends to zero as <span class=\"fl-inline\">\\kappa</span> increases without bound. A short penetration length can coexist with very little incident power entering the metal.</p>",
    "heading": "Worked Example 8 - Metal reflectance",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Find the critical angle from glass of index 1.50 to air of index 1.00. Repeat for water with index 1.33.</p><p><b>Solution.</b> At the threshold the transmitted ray runs along the surface, so <span class=\"fl-inline\">\\sin\\theta_t=1</span> in Snell’s law.</p><span class=\"fl-display\">\\theta_c=\\sin^{-1}\\!\\left(\\frac{n_2}{n_1}\\right),\\qquad \\theta_{c,\\rm glass}=\\sin^{-1}(2/3)\\simeq41.8^\\circ.</span><p>For water the result is <span class=\"fl-inline\">\\sin^{-1}(1/1.33)\\simeq48.8^\\circ</span>. Both angles are measured from the normal.</p><p><b>Check.</b> The threshold below grazing incidence requires <span class=\"fl-inline\">n_1&gt;n_2</span> for lossless positive indices. Above it the transmitted normal wave number is imaginary.</p>",
    "heading": "Worked Example 9 - Critical angle",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Find the penetration length in a lossless second medium above the critical angle. Do <span class=\"fl-inline\">s</span> and <span class=\"fl-inline\">p</span> polarizations have the same decay?</p><p><b>Solution.</b> Fix <span class=\"fl-inline\">k_\\parallel=n_1(\\omega/c)\\sin\\theta_i</span>. Then <span class=\"fl-inline\">k_{2z}^2=(n_2\\omega/c)^2-k_\\parallel^2&lt;0</span>. Choose <span class=\"fl-inline\">k_{2z}=i\\kappa_e</span> for decay into <span class=\"fl-inline\">z&gt;0</span>.</p><span class=\"fl-display\">\\ell=\\frac1{\\kappa_e}=\\frac{c}{\\omega\\sqrt{n_1^2\\sin^2\\theta_i-n_2^2}}.</span><p>The field amplitude falls by <span class=\"fl-inline\">1/e</span> in <span class=\"fl-inline\">\\ell</span> even though a lone evanescent wave carries no mean normal power in this lossless medium.</p><p><b>Check.</b> Both polarizations have the same <span class=\"fl-inline\">\\ell</span>, which diverges as <span class=\"fl-inline\">\\theta_i</span> approaches <span class=\"fl-inline\">\\theta_c</span> from above. Their boundary amplitudes generally differ. In the <span class=\"fl-inline\">xz</span> incidence plane <span class=\"fl-inline\">s</span> has only <span class=\"fl-inline\">E_y</span>, whereas <span class=\"fl-inline\">p</span> has <span class=\"fl-inline\">E_z=i(k_\\parallel/\\kappa_e)E_x</span> from transversality.</p>",
    "heading": "Worked Example 10 - Evanescent penetration",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A second high-index prism is placed across a gap of width <span class=\"fl-inline\">d</span> from a totally reflecting face. How does increasing the gap suppress transmission?</p><p><b>Solution.</b> An isolated evanescent tail falls as <span class=\"fl-inline\">e^{-\\kappa_e z}</span>. At a distant second face its amplitude has fallen by <span class=\"fl-inline\">e^{-\\kappa_e d}</span>. For a thick gap the leading transmitted power scales as</p><span class=\"fl-display\">T\\propto e^{-2\\kappa_e d}.</span><p>Adding one decay length then reduces power by a factor <span class=\"fl-inline\">e^{-2}\\simeq0.135</span>. For small gaps one must match both faces because the second prism changes the field throughout the gap.</p><p><b>Extension.</b> A quantum barrier with <span class=\"fl-inline\">V&gt;E</span> gives <span class=\"fl-inline\">\\psi''=[2m(V-E)/\\hbar^2]\\psi</span>. Its two exponential solutions obey the same matching logic as the two evanescent solutions in the optical gap.</p>",
    "heading": "Worked Example 11 - Frustrated total reflection",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Compare reflection coefficients <span class=\"fl-inline\">r=-0.2</span> and <span class=\"fl-inline\">r=0.2i</span> using one fixed polarization convention.</p><p><b>Solution.</b> Write each coefficient as <span class=\"fl-inline\">|r|e^{i\\phi}</span>. Their magnitudes agree, while their phases are <span class=\"fl-inline\">\\pi</span> and <span class=\"fl-inline\">\\pi/2</span> respectively.</p><span class=\"fl-display\">R=|-0.2|^2=|0.2i|^2=0.04.</span><p><b>Check.</b> A power meter sees the same 4% reflection. A coherent reference of unit amplitude distinguishes them. In units of the reference intensity, <span class=\"fl-inline\">|1-0.2|^2=0.64</span> while <span class=\"fl-inline\">|1+0.2i|^2=1.04</span>.</p>",
    "heading": "Worked Example 12 - Amplitude phase versus intensity",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> What phase information is conserved at a stationary, uniform plane interface?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The same <span class=\"fl-inline\">\\omega</span> and tangential <span class=\"fl-inline\">\\mathbf k_\\parallel</span> occur in every wave. Otherwise their phases would drift apart in time or along the boundary, preventing matching at every point.</p>"
   },
   {
    "body": "<p><b>Question.</b> Are all field components continuous?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Without free sheets, tangential <span class=\"fl-inline\">\\mathbf E,\\mathbf H</span> and normal <span class=\"fl-inline\">\\mathbf D,\\mathbf B</span> are continuous. A change of permittivity can still change normal <span class=\"fl-inline\">\\mathbf E</span> even when normal <span class=\"fl-inline\">\\mathbf D</span> agrees.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does <span class=\"fl-inline\">T</span> generally differ from <span class=\"fl-inline\">|t|^2</span>?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Transmission compares normal energy fluxes. Even at normal incidence a different wave admittance changes the power carried at fixed electric amplitude. At oblique incidence the projection onto the normal also enters.</p>"
   },
   {
    "body": "<p><b>Question.</b> What does a negative Fresnel amplitude mean?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A negative real coefficient adds a phase <span class=\"fl-inline\">\\pi</span> to the reflected component in the declared basis. Power uses <span class=\"fl-inline\">|r|^2</span>. Reversing a polarization basis vector also flips the component sign, so the basis matters when interpreting phase.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why can a highly absorbing metal reflect strongly?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Large extinction can produce a strong mismatch between the metal and incident medium. Most energy then reflects at the boundary. What enters is absorbed over a short distance.</p>"
   },
   {
    "body": "<p><b>Question.</b> Is the field zero outside a totally reflecting interface?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. The second medium can support <span class=\"fl-inline\">E(z)=E(0)e^{-\\kappa_e z}</span>. Its normal power flow averages to zero at a single lossless interface, but nearby material can couple to the field.</p>"
   },
   {
    "body": "<p><b>Question.</b> What makes reflection a surface property?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Reflection follows from matching fields through the interface. A thin layer introduces another reflected amplitude and a propagation phase. Roughness or a gradual transition also changes the result even with the same bulk indices.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 24,
  "groups": [
   {
    "body": "<p>Reflection is not determined by one bulk index alone; the entire interface profile matters. A stationary flat surface conserves frequency and tangential, not normal, wave vector. Maxwell conditions do not make every field component continuous. Tangential <i>B</i> continuity is a special nonmagnetic result, while the general law concerns <i>H</i>. Fresnel amplitudes are signed or complex field ratios, and their phases must not be mistaken for negative power. Transmittance needs a normal-flux factor. Strong intrinsic loss can produce high reflection and low delivered absorption. Total internal reflection leaves a nonzero evanescent field, and a nearby body can frustrate the reflection.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>A stationary uniform interface enforces common frequency and tangential wave vector, yielding equal reflection angle and Snell's law for real indexes. Plane-wave Maxwell equations give <b><i>B</i></b> <i>=</i> <b><i>k</i></b> <i>×</i> <b><i>E</i></b> <i>/ω</i>. Boundary loops and pillboxes make tangential <i>E</i> and <i>H</i>, normal <i>D</i>, and normal <i>B</i> continuous when their associated free sheets vanish. Solving these conditions separately for <i>s</i> and <i>p</i> waves yields Fresnel amplitudes; power transmission also includes admittance and angle. Brewster incidence eliminates ideal p reflection. A metal's complex index produces both mismatch reflection and attenuation after entry. Above the critical angle, the transmitted normal wave number is imaginary: the external field is evanescent, reflection magnitude is one in the ideal lossless case, and a nearby second body can receive energy by frustrated total internal reflection.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\theta _r=\\theta _i,\\quad n_1\\sin \\theta _i=n_2\\sin \\theta _t,\\quad R_s=|r_s|^2,\\quad R_p=|r_p|^2</span>",
    "heading": "33-1 Reflection and refraction of light"
   },
   {
    "body": "<span class=\"fl-display\">\\nabla \\longrightarrow i\\mathbf k,\\quad\\frac{\\partial }{\\partial t}\\longrightarrow-i\\omega ,\\quad\\mathbf B=\\frac{\\mathbf k\\times\\mathbf E}{\\omega },\\quad\\mathbf k_{\\parallel i}=\\mathbf k_{\\parallel r}=\\mathbf k_{\\parallel t}</span>",
    "heading": "33-2 Waves in dense materials"
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf n\\times(\\mathbf E_2-\\mathbf E_1)=\\mathbf 0,\\quad\\mathbf n\\times(\\mathbf H_2-\\mathbf H_1)=\\mathbf K_f,\\quad\\mathbf n\\cdot (\\mathbf D_2-\\mathbf D_1)=\\sigma _f,\\quad\\mathbf n\\cdot (\\mathbf B_2-\\mathbf B_1)=0</span>",
    "heading": "33-3 The boundary conditions"
   },
   {
    "body": "<span class=\"fl-display\">r_s=\\frac{n_1\\cos \\theta _i-n_2\\cos \\theta _t}{n_1\\cos \\theta _i+n_2\\cos \\theta _t},\\quad r_p=\\frac{n_2\\cos \\theta _i-n_1\\cos \\theta _t}{n_2\\cos \\theta _i+n_1\\cos \\theta _t},\\quad T_q=\\frac{n_2\\cos \\theta _t}{n_1\\cos \\theta _i}|t_q|^2</span>",
    "heading": "33-4 The reflected and transmitted waves"
   },
   {
    "body": "<span class=\"fl-display\">r=\\frac{n_1-\\widetilde n_2}{n_1+\\widetilde n_2},\\quad R=|r|^2=\\frac{(n_1-n)^2+\\kappa^2}{(n_1+n)^2+\\kappa^2},\\quad A=1-R</span>",
    "heading": "33-5 Reflection from metals"
   },
   {
    "body": "<span class=\"fl-display\">\\sin \\theta _c=\\frac{n_2}{n_1},\\quad k_{2\\perp}=i\\kappa_e,\\quad\\kappa_e=\\frac\\omega  c\\sqrt{n_1^2\\sin ^2\\theta _i-n_2^2},\\quad E_t\\sim e^{-\\kappa_e z}</span>",
    "heading": "33-6 Total internal reflection"
   },
   {
    "body": "<ul><li><b>Plane of incidence.</b> Plane containing incident wave vector and surface normal.</li><li><b>s polarization.</b> Electric field perpendicular to the plane of incidence.</li><li><b>p polarization.</b> Electric field parallel to the plane of incidence.</li><li><b>Phase matching.</b> Equality of frequency and tangential wave vector at a stationary uniform interface.</li><li><b>Boundary condition.</b> Jump relation obtained by integrating field equations across an interface.</li><li><b>Fresnel amplitude.</b> Complex reflected or transmitted field ratio for a specified polarization basis.</li><li><b>Reflectance.</b> Reflected normal power divided by incident normal power.</li><li><b>Transmittance.</b> Transmitted normal power divided by incident normal power.</li><li><b>Optical admittance.</b> Field ratio that connects electric amplitude to normal power flow.</li><li><b>Brewster angle.</b> Lossless incidence angle at which p reflection vanishes.</li><li><b>Complex index.</b> Bulk propagation constant encoding phase and attenuation.</li><li><b>Critical angle.</b> Incidence angle at which the lower-index transmitted ray becomes grazing.</li><li><b>Evanescent field.</b> Nonpropagating normal dependence that decays exponentially away from an interface.</li><li><b>Penetration depth.</b> Inverse evanescent decay constant.</li><li><b>Frustrated total internal reflection.</b> Transfer across a narrow gap by coupling through an evanescent field.</li><li><b>Surface impedance mismatch.</b> Difference in field ratios that produces reflected amplitude.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
