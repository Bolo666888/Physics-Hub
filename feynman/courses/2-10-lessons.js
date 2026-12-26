Feynman.add('2-10', 'lessons', [
 {
  "id": "1",
  "title": "The dielectric constant",
  "page": 5,
  "groups": [
   {
    "body": "<p>Interpret capacitor experiments that define relative permittivity and distinguish fixed-charge from fixed-voltage controls.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>The dimensionless <i>κ</i> summarizes a material's linear static response under specified temperature, frequency, field strength, and direction. It is not a universal number detached from experimental conditions. Vacuum has <i>κ=1</i>; ordinary passive linear materials generally have <i>κ&gt;1</i>.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>For an ideal parallel-plate capacitor of area <span class=\"fl-inline\">A</span> and gap <span class=\"fl-inline\">d</span>, a homogeneous linear isotropic dielectric gives <span class=\"fl-inline\">D=Q_{\\rm free}/A=\\varepsilon E</span>. Use <span class=\"fl-inline\">V=Ed</span> to eliminate the field.</p><span class=\"fl-display\">C=\\frac{Q_{\\rm free}}{V}=\\frac{\\varepsilon A}{d},\\qquad C_0=\\frac{\\epsilon_0 A}{d}</span><p>The ratio of these capacitances is the relative permittivity. In the linear model <span class=\"fl-inline\">\\mathbf P=\\epsilon_0\\chi_e\\mathbf E</span>, so <span class=\"fl-inline\">\\mathbf D=\\epsilon_0\\mathbf E+\\mathbf P</span> also relates this ratio to the susceptibility.</p><span class=\"fl-display\">C=\\kappa C_0,\\quad\\varepsilon=\\kappa\\epsilon_0 ,\\quad\\kappa=1+\\chi _e</span><p>With the source disconnected, <span class=\"fl-inline\">Q_{\\rm free}</span> stays fixed. The field and voltage fall to <span class=\"fl-inline\">E_0/\\kappa</span> and <span class=\"fl-inline\">V_0/\\kappa</span>. With a voltage source connected, <span class=\"fl-inline\">V</span> and <span class=\"fl-inline\">E</span> keep their original values while the source raises the plate charge to <span class=\"fl-inline\">\\kappa Q_0</span>. These two measurement procedures agree on the capacitance.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Capacitance measurements infer dielectric response, and the same response affects energy storage, cable impedance, forces, and signal delay. Partial filling and fringing require solving the actual field rather than replacing every vacuum expression by one global factor.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Mixing fixed-<i>Q</i> and fixed-<i>V</i> conclusions, or calling dielectric constant an immutable scalar for anisotropic, nonlinear, dispersive, or lossy matter.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> An isolated parallel-plate capacitor is fully filled by a dielectric with <i>κ=4</i>. Find the new <i>C</i>, <i>V</i>, <i>E</i>, and stored energy in terms of their vacuum values.</p><p><b>Solution.</b> The plate dimensions stay fixed. The new capacitance is <span class=\"fl-inline\">4C_0</span>, and there is no conducting path for free charge to leave. Evaluate the voltage and field with that constraint first.</p><span class=\"fl-display\">V=\\frac{Q}{4C_0}=\\frac{V_0}{4},\\qquad E=\\frac{V}{d}=\\frac{E_0}{4}.</span><p>The work needed to assemble the same charge is now smaller.</p><span class=\"fl-display\">U=\\frac{Q^2}{2(4C_0)}=\\frac{U_0}{4}.</span><p>A voltage source would change the experiment. Holding <span class=\"fl-inline\">V</span> fixed makes <span class=\"fl-inline\">Q=CV</span> and <span class=\"fl-inline\">U=CV^2/2</span> grow by four instead. The source supplies the additional charge.</p>",
    "heading": "Worked Example 1 - The dielectric constant",
    "kind": "example"
   },
   {
    "body": "<p>You charge an empty capacitor to 12 V, disconnect it and insert a dielectric. The voltage settles at 3 V. What relative permittivity follows if the gap is completely filled? What if the voltage source had stayed connected?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Isolation holds <span class=\"fl-inline\">Q</span> fixed. A voltage drop by a factor of four requires <span class=\"fl-inline\">C=4C_0</span>, giving <span class=\"fl-inline\">\\kappa=4</span>. With the source connected the voltage stays at 12 V, and the source supplies enough charge to quadruple the initial plate charge. The voltage reading alone could no longer determine the permittivity.</p>"
   },
   {
    "heading": "Worked Example 1A · The same amount of dielectric in two geometries",
    "kind": "example",
    "body": "<p>Half the volume between ideal plates is filled with material of <span class=\"fl-inline\">\\kappa=4</span>. Find <span class=\"fl-inline\">C/C_0</span> when the material fills half the plate area across the whole gap, then when it covers the full area across half the gap. Neglect edge effects.</p><p><b>Solution.</b> Side by side, the two regions have the same voltage. Their free plate charges add, so the capacitances add in parallel.</p><span class=\"fl-display\">\\frac{C_{\\rm side}}{C_0}=\\frac12+\\frac{\\kappa}{2}=2.5</span><p>For stacked layers there is no free charge at the internal interface. The normal displacement has the same value <span class=\"fl-inline\">D=Q_{\\rm free}/A</span> in each layer. Sum the voltage drops instead.</p><span class=\"fl-display\">V=\\frac{Dd}{2\\epsilon_0}+\\frac{Dd}{2\\kappa\\epsilon_0}</span><span class=\"fl-display\">\\frac{C_{\\rm stack}}{C_0}=\\frac{2}{1+1/\\kappa}=1.6</span><p>In the stack the vacuum takes four times the voltage drop of the dielectric. Equal material volumes alone do not set the capacitance.</p>"
   },
   {
    "heading": "Self-check · Detect an air gap",
    "kind": "check",
    "body": "<p>A dielectric with <span class=\"fl-inline\">\\kappa=10</span> covers the full plate area. A vacuum layer takes up <span class=\"fl-inline\">1\\%</span> of the total gap. How large is <span class=\"fl-inline\">C/C_0</span>, and what fraction of the voltage falls in the thin vacuum layer?</p>",
    "answer": "<p>The same normal <span class=\"fl-inline\">D</span> crosses both layers. In units of <span class=\"fl-inline\">Dd/\\epsilon_0</span> the drops are <span class=\"fl-inline\">0.01</span> and <span class=\"fl-inline\">0.99/10</span>. Consequently</p><span class=\"fl-display\">\\frac{C}{C_0}=\\frac1{0.01+0.099}\\approx9.17</span><p>and the vacuum takes <span class=\"fl-inline\">0.01/0.109\\approx9.17\\%</span> of the voltage. Its field is ten times larger than the field in the dielectric, even though its thickness is small.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The polarization vector P",
  "page": 7,
  "groups": [
   {
    "body": "<p>Define polarization as electric dipole moment per volume and connect microscopic displacement to macroscopic response.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Polarization points from the effective negative bound charge toward positive bound charge. A uniform <b><i>P</i></b> contains aligned microscopic dipoles whose neighboring internal charges cancel, leaving a charge effect mainly at the material boundary. Spatial variation prevents complete cancellation in the bulk.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-10T-05-14.webp\" alt=\"Polarization Dipoles + + + - - - · - + · - + · - + · boundary conditions determine field and stored energy\"></button><figcaption>Microscopic dipoles average to the polarization vector, dipole moment per unit volume.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>An averaging cell should contain many molecules but still be small enough that the macroscopic field varies little across it. Denote the mean intermolecular spacing by <span class=\"fl-inline\">a</span> and the length scale of the field variation by <span class=\"fl-inline\">L</span>. Choose a cell of side <span class=\"fl-inline\">\\ell</span> with <span class=\"fl-inline\">a\\ll\\ell\\ll L</span>.</p><span class=\"fl-display\">\\mathbf P=\\frac{1}{\\ell^3}\\sum_{i\\ {\\rm in\\ cell}}\\mathbf p_i.</span><p>Each dipole moment has units of charge times length, so polarization has units of charge per area. This explains why its normal component can represent a surface charge density. In a local, linear, isotropic dielectric, <span class=\"fl-inline\">\\mathbf P=\\epsilon_0\\chi_e\\mathbf E</span> and <span class=\"fl-inline\">\\mathbf D=\\epsilon_0\\mathbf E+\\mathbf P=\\varepsilon\\mathbf E</span>.</p><p>An electric field can displace positive and negative charge clouds, partially align permanent molecular dipoles against thermal disorder, or move oppositely charged ions within a lattice. The same sum describes all three mechanisms.</p>",
    "heading": "A useful size for the averaging volume",
    "major": true
   },
   {
    "body": "<p>The relation between <b><i>P</i></b> and <b><i>E</i></b> is a constitutive law, not a Maxwell identity. Crystals may require a tensor susceptibility, strong fields may produce nonlinear response, and time-varying response may lag and dissipate energy.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Confusing <b><i>P</i></b> with electric field or with free charge density, or assuming <b><i>P</i></b> <i>=ε<sub>0</sub>χ<sub>e</sub></i> <b><i>E</i></b> for every material and field history.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> Identical molecules have number density <span class=\"fl-inline\">n</span> and induced moment <span class=\"fl-inline\">\\mathbf p_{\\rm mol}=\\alpha\\mathbf E_{\\rm loc}</span>. Find the bulk polarization and explain when a local-field correction matters.</p><p><b>Solution.</b> A representative volume <span class=\"fl-inline\">\\Delta V</span> contains <span class=\"fl-inline\">n\\Delta V</span> molecules on average. For equivalent sites, summing their dipoles and dividing by volume gives</p><span class=\"fl-display\">\\mathbf P=\\frac{n\\Delta V\\,\\mathbf p_{\\rm mol}}{\\Delta V}=n\\alpha\\mathbf E_{\\rm loc}.</span><p>Neighboring molecules contribute fields that vary sharply at their own length scale. If these corrections are negligible, setting <span class=\"fl-inline\">\\mathbf E_{\\rm loc}\\simeq\\mathbf E</span> gives <span class=\"fl-inline\">\\chi_e\\simeq n\\alpha/\\epsilon_0</span>. A dense material may require a separate calculation of the field experienced by a molecule.</p>",
    "heading": "Worked Example 2 - The polarization vector P",
    "kind": "example"
   },
   {
    "body": "<p>A volume contains equal numbers of permanent dipoles pointing in opposite directions. Their moments have equal magnitude. Does zero macroscopic polarization imply that none of the molecules is polar? What if 60 percent point along <span class=\"fl-inline\">+z</span> and 40 percent along <span class=\"fl-inline\">-z</span>?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Polarization measures the vector sum per unit volume. Equal opposing contributions cancel even for large molecular moments. For number density <span class=\"fl-inline\">n</span> and moment magnitude <span class=\"fl-inline\">p</span>, the unbalanced population gives <span class=\"fl-inline\">P_z=(0.60-0.40)np=0.20np</span>. Changing the orientation statistics alone can change the macroscopic response.</p>"
   },
   {
    "heading": "Self-check · Average over random molecular orientations",
    "kind": "check",
    "body": "<p>A cell contains <span class=\"fl-inline\">N</span> independent dipoles of fixed magnitude <span class=\"fl-inline\">p</span> with isotropically random orientations. The mean polarization vanishes. How does the root-mean-square polarization magnitude compare with the fully aligned value <span class=\"fl-inline\">np</span>, where <span class=\"fl-inline\">n=N/\\mathcal V</span> is the number density in volume <span class=\"fl-inline\">\\mathcal V</span>?</p>",
    "answer": "<p>Square the vector sum. Each of the <span class=\"fl-inline\">N</span> diagonal terms is <span class=\"fl-inline\">p^2</span>. Every cross term has zero expectation because the two orientations are independent and each has zero vector mean.</p><span class=\"fl-display\">\\left\\langle|\\mathbf P|^2\\right\\rangle=\\frac{Np^2}{\\mathcal V^2}</span><span class=\"fl-display\">P_{\\rm rms}=\\frac{np}{\\sqrt N}</span><p>At fixed density, increasing the cell volume eightfold reduces this fluctuation by a factor <span class=\"fl-inline\">\\sqrt8</span>. A large averaging cell suppresses molecular noise but can also hide spatial variation.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Polarization charges",
  "page": 10,
  "groups": [
   {
    "body": "<p>Derive bound surface and volume charge from a polarization field and connect them to the ordinary electric field.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>For a uniformly polarized cylinder, <i>ρ<sub>b</sub>=0</i> in the bulk, while end faces carry <i>± P</i> and side walls carry zero when <b><i>P</i></b> is axial. These are real electromagnetic source charges constrained within matter, even though they are labeled bound to distinguish them from externally supplied free charge.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-10T-08-14.webp\" alt=\"Bound Charge Surface + + + - - - · - + · - + · - + · boundary conditions determine field and stored energy\"></button><figcaption>Divergence of polarization creates bulk bound charge while its outward normal component creates surface bound charge.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>A small uniformly polarized block has opposite bound charges on its end faces. Putting two blocks together cancels their facing charges when the normal polarizations agree. If <span class=\"fl-inline\">P_x</span> increases across a thin slice of thickness <span class=\"fl-inline\">dx</span>, the internal imbalance contributes <span class=\"fl-inline\">-dP_x</span> per unit area. Adding the contributions in three directions gives the bulk density. At an outer surface the last face is unpaired.</p><span class=\"fl-display\">\\rho _\\mathrm b=-\\nabla \\cdot \\mathbf P,\\quad\\sigma _\\mathrm b=\\mathbf P\\cdot \\hat{\\mathbf n}</span><p>Here <span class=\"fl-inline\">\\hat{\\mathbf n}</span> points out of the dielectric. In the bulk the electric field sees <span class=\"fl-inline\">\\rho_{\\rm tot}=\\rho_{\\rm free}+\\rho_{\\rm b}</span>. For a finite body with smooth polarization in its interior, the divergence theorem checks the sum of the volume and surface contributions.</p><span class=\"fl-display\">Q_{\\rm b}=-\\int_V\\nabla\\cdot\\mathbf P\\,dV+\\oint_{\\partial V}\\mathbf P\\cdot\\hat{\\mathbf n}\\,dA=0</span><p>This accounting uses the interior divergence and adds the terminating surface explicitly. If <span class=\"fl-inline\">\\mathbf P</span> is instead extended by zero outside and its jump is included in the divergence, the surface term is already counted.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Computing bound charge turns a material problem into an ordinary Coulomb or Poisson problem for <b><i>E</i></b>. At interfaces, use the correct outward normal for each body and keep separate any deliberately deposited free surface charge.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Reversing the sign of <i>ρ<sub>b</sub></i>, using the tangential component in <i>σ<sub>b</sub></i>, or claiming uniform polarization creates a nonzero bulk bound density.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A sphere of radius <span class=\"fl-inline\">R</span> has uniform polarization <span class=\"fl-inline\">\\mathbf P=P_0\\hat{\\mathbf z}</span>. Find the volume and surface bound charges and verify neutrality.</p><p><b>Solution.</b> The components of <span class=\"fl-inline\">\\mathbf P</span> are constant, so <span class=\"fl-inline\">\\rho_b=-\\nabla\\cdot\\mathbf P=0</span> throughout the interior. At polar angle <span class=\"fl-inline\">\\theta</span> the outward normal makes angle <span class=\"fl-inline\">\\theta</span> with <span class=\"fl-inline\">\\mathbf P</span>. The surface density is <span class=\"fl-inline\">P_0\\cos\\theta</span>. Integrate in rings of area <span class=\"fl-inline\">2\\pi R^2\\sin\\theta\\,d\\theta</span>.</p><span class=\"fl-display\">Q_b=2\\pi R^2P_0\\int_0^\\pi\\cos\\theta\\sin\\theta\\,d\\theta=0.</span><p>The northern hemisphere carries <span class=\"fl-inline\">+\\pi R^2P_0</span> and the southern one carries the opposite amount. Polarization separates charge within the material while conserving its total.</p>",
    "heading": "Worked Example 3 - Polarization charges",
    "kind": "example"
   },
   {
    "body": "<p>In a slab extending from <span class=\"fl-inline\">z=0</span> to <span class=\"fl-inline\">z=d</span>, the polarization is <span class=\"fl-inline\">\\mathbf P=az\\hat{\\mathbf z}</span>. Find the bulk charge and the charges on the two faces. Does the slab acquire net bound charge?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The divergence is <span class=\"fl-inline\">a</span>, so the volume density is <span class=\"fl-inline\">-a</span>. Its integral per unit area is <span class=\"fl-inline\">-ad</span>. The lower surface has zero polarization and the upper surface has outward normal <span class=\"fl-inline\">+\\hat{\\mathbf z}</span>, giving densities zero and <span class=\"fl-inline\">+ad</span> respectively. The volume and surface charges sum to zero.</p>"
   },
   {
    "heading": "Self-check · A radial polarization with no free charge",
    "kind": "check",
    "body": "<p>Inside a sphere of radius <span class=\"fl-inline\">R</span>, a prescribed polarization is <span class=\"fl-inline\">\\mathbf P=\\gamma\\mathbf r</span>, with constant <span class=\"fl-inline\">\\gamma&gt;0</span>. It vanishes outside. Find the bound charges and the field in the absence of free charges and applied fields.</p>",
    "answer": "<p>Each Cartesian derivative contributes <span class=\"fl-inline\">\\gamma</span>, so <span class=\"fl-inline\">\\rho_{\\rm b}=-3\\gamma</span> in the volume. The surface density is <span class=\"fl-inline\">\\gamma R</span>. Their integrals are <span class=\"fl-inline\">-4\\pi\\gamma R^3</span> and <span class=\"fl-inline\">+4\\pi\\gamma R^3</span>. A centered Gaussian sphere of radius <span class=\"fl-inline\">r&lt;R</span> encloses only the volume charge out to <span class=\"fl-inline\">r</span>.</p><span class=\"fl-display\">E_r(r)=\\begin{cases}-\\gamma r/\\epsilon_0,&amp;r&lt;R,\\\\0,&amp;r&gt;R.\\end{cases}</span><p>The jump is <span class=\"fl-inline\">\\gamma R/\\epsilon_0</span>, as the surface charge requires. Inside, <span class=\"fl-inline\">\\mathbf D=\\epsilon_0\\mathbf E+\\mathbf P=0</span> even though <span class=\"fl-inline\">\\mathbf E</span> is nonzero.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "The electrostatic equations with dielectrics",
  "page": 13,
  "groups": [
   {
    "body": "<p>Use <b><i>D</i></b> to organize free-charge boundary data while retaining <b><i>E</i></b> and all charge as the fundamental electrostatic description.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>An electrostatic force on a specified test charge depends on <span class=\"fl-inline\">\\mathbf E</span>. The flux of <span class=\"fl-inline\">\\mathbf D</span> through a closed surface measures only the enclosed free charge, because the polarization of the material is included in the definition of <span class=\"fl-inline\">\\mathbf D</span>. In an anisotropic medium the polarization may point in a different direction from <span class=\"fl-inline\">\\mathbf E</span>, so the two fields need not be parallel. Electrostatic circulation constrains <span class=\"fl-inline\">\\mathbf E</span>. It places no general zero-curl condition on <span class=\"fl-inline\">\\mathbf D</span>.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-10T-11-12.webp\" alt=\"Displacement Field Gauss · closed surface + · outward normal fixes the sign of flux\"></button><figcaption>Displacement-field flux counts enclosed free charge while electric-field divergence counts all charge.</figcaption></figure>",
    "heading": "Which charge is being counted?",
    "major": true
   },
   {
    "body": "<p>Define the displacement field by</p><span class=\"fl-display\">\\mathbf D=\\epsilon_0 \\mathbf E+\\mathbf P</span><p>Bound volume charge has density <span class=\"fl-inline\">\\rho_{\\rm b}=-\\nabla\\cdot\\mathbf P</span>. Insert it into Gauss's law and move the polarization divergence to the left.</p><span class=\"fl-display\">\\epsilon_0\\nabla\\cdot\\mathbf E=\\rho_{\\rm free}-\\nabla\\cdot\\mathbf P,</span><span class=\"fl-display\">\\nabla\\cdot(\\epsilon_0\\mathbf E+\\mathbf P)=\\rho_{\\rm free}.</span><p>This gives two ways to count the sources of the same electrostatic field.</p><span class=\"fl-display\">\\nabla \\cdot \\mathbf D=\\rho _\\mathrm{free},\\quad\\nabla \\times\\mathbf E=\\mathbf 0,\\quad\\nabla \\cdot \\mathbf E=\\frac{\\rho _\\mathrm{free}+\\rho _\\mathrm b}{\\epsilon_0 }</span><p><b>Normal component.</b> Choose <span class=\"fl-inline\">\\hat{\\mathbf n}</span> from medium 1 into medium 2. A pillbox of cap area <span class=\"fl-inline\">A</span> has outward normals <span class=\"fl-inline\">+\\hat{\\mathbf n}</span> in 2 and <span class=\"fl-inline\">-\\hat{\\mathbf n}</span> in 1. Shrinking its height removes the side flux. The free surface charge on the patch is <span class=\"fl-inline\">\\sigma_{\\rm free} A</span>, so</p><span class=\"fl-display\">(\\mathbf D_2-\\mathbf D_1)\\cdot\\hat{\\mathbf n}=\\sigma_{\\rm free}.</span><p><b>Tangential component.</b> Run a narrow rectangular loop across the interface. The two long sides have opposite orientations. When the short sides vanish, zero electric circulation gives</p><span class=\"fl-display\">(\\mathbf E_2-\\mathbf E_1)\\times\\hat{\\mathbf n}=\\mathbf0.</span><p>These conditions still need a constitutive relation for each medium. In a linear isotropic dielectric <span class=\"fl-inline\">\\mathbf D_i=\\epsilon_i\\mathbf E_i</span>, allowing us to convert the normal displacement jump to a statement about the normal electric fields.</p>",
    "heading": "From polarization charge to interface conditions",
    "major": true
   },
   {
    "body": "<p>For a linear isotropic homogeneous region, <b><i>D</i></b> <i>=ε</i> <b><i>E</i></b> closes the equations. At an interface without free surface charge, normal <i>D</i> is continuous while normal <i>E</i> can jump as permittivity changes; tangential <i>E</i> remains continuous.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Treating ∇ <i>·</i> <b><i>D</i></b> <i>=ρ<sub>free</sub></i> as sufficient without a constitutive law and boundary conditions, or using <b><i>D</i></b> in the Lorentz force <i>q</i> <b><i>E</i></b>.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A planar interface separates linear dielectrics <i>ε<sub>1</sub></i> and <i>ε<sub>2</sub></i> with no free surface charge. Derive the normal and tangential field relations.</p><p><b>Solution.</b> Use a thin pillbox straddling the interface. With no free surface charge the flux of <span class=\"fl-inline\">\\mathbf D</span> through its two caps sums to zero. Taking both components relative to the same normal gives</p><span class=\"fl-display\">D_{1n}=D_{2n},\\qquad\\varepsilon_1 E_{1n}=\\varepsilon_2 E_{2n}.</span><p>For a flat loop across the interface, the short sides vanish in the thin limit. Zero circulation of <span class=\"fl-inline\">\\mathbf E</span> leaves <span class=\"fl-inline\">E_{1t}=E_{2t}</span>. Thus the normal electric field is reduced when the second permittivity is larger. The common tangential component then makes the field lean farther away from the normal, provided both components were initially nonzero.</p>",
    "heading": "Worked Example 4 - The electrostatic equations with dielectrics",
    "kind": "example"
   },
   {
    "body": "<p>A field in medium 1 makes a <span class=\"fl-inline\">45^\\circ</span> angle with the interface normal. It enters medium 2 with twice the permittivity and no free surface charge. What is the new angle to the normal?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Originally the tangential and normal components have equal magnitude. The tangential field is continuous and the normal electric field halves. Their new ratio is two, so <span class=\"fl-inline\">\\tan\\theta_2=2</span> and <span class=\"fl-inline\">\\theta_2\\approx63.4^\\circ</span>. Measure both angles from the same normal.</p>"
   },
   {
    "heading": "Worked example 4A - Separating free and bound surface charge",
    "kind": "example",
    "body": "<p>A plane separates isotropic media with <span class=\"fl-inline\">\\epsilon_1=2\\epsilon_0</span> and <span class=\"fl-inline\">\\epsilon_2=5\\epsilon_0</span>. The signed normal fields along the same normal from 1 to 2 are <span class=\"fl-inline\">E_{1n}=300\\,\\mathrm{V/m}</span> and <span class=\"fl-inline\">E_{2n}=200\\,\\mathrm{V/m}</span>. Find the free and net bound surface charge densities.</p><p><b>Solution.</b> The normal displacement increases, even though the normal electric field decreases. Its jump measures free charge.</p><span class=\"fl-display\">\\sigma_{\\rm free}=\\epsilon_0(5\\cdot200-2\\cdot300)\\,\\mathrm{V/m}</span><span class=\"fl-display\">=400\\epsilon_0\\,\\mathrm{V/m}\\simeq3.54\\,\\mathrm{nC/m^2}.</span><p>The outward normals of the two materials are opposite. Their bound surface charges add to <span class=\"fl-inline\">P_{1n}-P_{2n}</span>, with <span class=\"fl-inline\">P_{in}=(\\epsilon_i-\\epsilon_0)E_{in}</span>.</p><span class=\"fl-display\">\\sigma_{\\rm b}=\\epsilon_0(300-4\\cdot200)\\,\\mathrm{V/m}</span><span class=\"fl-display\">=-500\\epsilon_0\\,\\mathrm{V/m}\\simeq-4.43\\,\\mathrm{nC/m^2}.</span><p>The total is negative. Indeed <span class=\"fl-inline\">\\epsilon_0(E_{2n}-E_{1n})=-100\\epsilon_0\\,\\mathrm{V/m}</span>, about <span class=\"fl-inline\">-0.885\\,\\mathrm{nC/m^2}</span> before rounding the two contributions.</p>"
   },
   {
    "heading": "Self-check · Remove the free surface charge",
    "kind": "check",
    "body": "<p>Remove the free surface charge and hold <span class=\"fl-inline\">E_{1n}=300\\,\\mathrm{V/m}</span> by adjusting distant electrodes. What normal field remains in medium 2? Is the total surface charge zero?</p>",
    "answer": "<p>Continuity of the normal displacement gives <span class=\"fl-inline\">5E_{2n}=2E_{1n}</span>, hence <span class=\"fl-inline\">E_{2n}=120\\,\\mathrm{V/m}</span>. The jump in the electric field still requires surface charge.</p><span class=\"fl-display\">\\sigma_{\\rm total}=\\epsilon_0(120-300)\\,\\mathrm{V/m}\\simeq-1.59\\,\\mathrm{nC/m^2}.</span><p>It is all bound charge. The two polarizations give the same result through <span class=\"fl-inline\">P_{1n}-P_{2n}</span>.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Fields and forces with dielectrics",
  "page": 16,
  "groups": [
   {
    "body": "<p>Analyze dielectric fields and forces using the correct control variables, energy ledger, and mechanical model.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>A liquid dielectric rises between plates because replacing vacuum field volume with polarizable material increases capacitance and lowers the appropriate source-plus-field energy. In solids, internal elastic stress, electrostriction, boundary traction, and constraints matter. One cannot infer every local force density by simply replacing <i>ε<sub>0</sub></i> with <i>ε</i>.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-10T-14-14.webp\" alt=\"Dielectric Force Energy + + + - - - · - + · - + · - + · boundary conditions determine field and stored energy\"></button><figcaption>A partially inserted dielectric moves toward larger capacitance under both fixed-charge and fixed-voltage controls.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>In an infinite homogeneous linear isotropic dielectric, the displacement due to a free point charge obeys <span class=\"fl-inline\">4\\pi r^2D_r=q</span>. Dividing by <span class=\"fl-inline\">\\varepsilon</span> gives the signed radial field, reduced from its vacuum value by <span class=\"fl-inline\">1/\\kappa</span>.</p><span class=\"fl-display\">E=\\frac{q}{4\\pi\\varepsilon r^2}</span><p>A small induced dipole with scalar polarizability <span class=\"fl-inline\">\\alpha&gt;0</span> has moment <span class=\"fl-inline\">p=\\alpha E</span> along the local applied field. Its effective potential energy changes by <span class=\"fl-inline\">dU=-p\\,dE</span>. Integrating from zero gives <span class=\"fl-inline\">U=-\\int_0^E\\alpha E'\\,dE'</span>. A slow displacement through a nonuniform field then gives <span class=\"fl-inline\">\\mathbf F=-\\nabla U</span>.</p><span class=\"fl-display\">U=-\\frac12\\alpha  E^2,\\quad \\mathbf F=\\frac12\\alpha \\nabla (E^2)</span><p>The dipole is drawn toward increasing field strength. Treating it as a permanent dipole of moment <span class=\"fl-inline\">\\alpha E</span> throughout the buildup would double the energy change.</p><p>For a movable dielectric in a capacitor, the energy to differentiate depends on what is held fixed. At constant charge use <span class=\"fl-inline\">Q^2/(2C)</span>. At constant voltage include the source, which supplies work <span class=\"fl-inline\">V\\,dQ</span>. For a change of capacitance at fixed <span class=\"fl-inline\">V</span>, the field energy rises by <span class=\"fl-inline\">\\tfrac12V^2\\,dC</span> while the source supplies <span class=\"fl-inline\">V^2\\,dC</span>.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Nonuniform fields attract neutral dielectric objects because the induced dipole's near side samples a stronger field than the far side. Uniform fields can exert torque on anisotropic or permanent dipoles but give no net translational force to an ideal point dipole.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Differentiating capacitor energy while silently switching the controlled variable, omitting the voltage source, or applying a uniform-fluid force result to a constrained solid without its mechanics.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A dielectric slab is partly inserted into a parallel-plate capacitor whose voltage source remains connected. Use <i>C(x)</i> to predict the force direction without losing the source contribution.</p><p><b>Solution.</b> Let increasing <span class=\"fl-inline\">x</span> mean deeper insertion. For a small displacement at fixed <span class=\"fl-inline\">V</span>, the source delivers charge <span class=\"fl-inline\">dQ=V\\,dC</span> and does work <span class=\"fl-inline\">V\\,dQ=V^2dC</span>. Only half goes into the stored field energy <span class=\"fl-inline\">U=CV^2/2</span>.</p><span class=\"fl-display\">F_x\\,dx=V\\,dQ-dU=\\tfrac12 V^2\\,dC.</span><span class=\"fl-display\">F_x=\\tfrac12 V^2\\frac{dC}{dx}.</span><p>The capacitance rises with insertion, so the force pulls the slab in. For an isolated capacitor the derivative <span class=\"fl-inline\">-\\partial_x[Q^2/(2C)]</span> gives the same force at the same instantaneous voltage. Its voltage then changes as the slab moves.</p>",
    "heading": "Worked Example 5 - Fields and forces with dielectrics",
    "kind": "example"
   },
   {
    "body": "<p>A partially inserted dielectric changes a capacitance at the rate <span class=\"fl-inline\">2.0\\,\\mathrm{pF/mm}</span>. The voltage is fixed at 100 V. Estimate the force and say what happens when the source polarity is reversed.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Convert the slope to <span class=\"fl-inline\">2.0\\times10^{-9}\\,\\mathrm{F/m}</span>. Then</p><span class=\"fl-display\">F_x=\\tfrac12(100)^2(2.0\\times10^{-9})=1.0\\times10^{-5}\\,\\mathrm N.</span><p>Reversing the polarity leaves <span class=\"fl-inline\">V^2</span> unchanged. The slab still moves toward greater capacitance, provided its response is linear and independent of field direction.</p>"
   },
   {
    "heading": "Worked Example 5A · Attraction on both sides of a field zero",
    "kind": "example",
    "body": "<p>In a vacuum quadrupole field <span class=\"fl-inline\">\\mathbf E=G(x\\hat{\\mathbf x}-y\\hat{\\mathbf y})</span>, a small neutral particle acquires an induced dipole with positive polarizability <span class=\"fl-inline\">\\alpha</span>. Find the force and test whether the field zero confines it transversely.</p><p><b>Solution.</b> Squaring the field removes the opposite signs of its two components. The energy and force are</p><span class=\"fl-display\">U=-\\tfrac12\\alpha G^2(x^2+y^2)</span><span class=\"fl-display\">\\mathbf F=\\alpha G^2(x\\hat{\\mathbf x}+y\\hat{\\mathbf y}).</span><p>The force vanishes on the axis but points away from it at every nearby point. At <span class=\"fl-inline\">y&gt;0</span> with <span class=\"fl-inline\">x=0</span> the applied field points down and the force points up. In that direction the induced moment and the spatial derivative of the field are both negative, so their product is positive.</p>"
   },
   {
    "heading": "Self-check · Reverse the electrodes",
    "kind": "check",
    "body": "<p>At a given location off the axis, the field gradient parameter in this example changes from <span class=\"fl-inline\">G</span> to <span class=\"fl-inline\">-2G</span>. What happens to the particle’s dipole moment and force?</p>",
    "answer": "<p>At a fixed position <span class=\"fl-inline\">\\mathbf E</span> reverses and doubles, so <span class=\"fl-inline\">\\mathbf p=\\alpha\\mathbf E</span> reverses and doubles as well. The force is proportional to <span class=\"fl-inline\">G^2</span> and therefore quadruples without reversing. This conclusion assumes the particle stays in the linear response regime.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 21,
  "groups": [
   {
    "heading": "Synthesis worked examples",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>A linear slab with <span class=\"fl-inline\">\\kappa=3</span> fills the gap between plates carrying fixed free surface charges <span class=\"fl-inline\">\\pm6\\,\\mu\\mathrm{C/m^2}</span>. How much bound charge accumulates at the faces of the slab?</p><p>A Gaussian pillbox next to the positive plate gives <span class=\"fl-inline\">D=\\sigma_f</span>. In the slab, <span class=\"fl-inline\">E=D/(3\\epsilon_0)</span>. Subtract the vacuum contribution from <span class=\"fl-inline\">D</span> to obtain</p><span class=\"fl-display\">P=D-\\epsilon_0E=\\tfrac23D=4\\,\\mu\\mathrm{C/m^2}.</span><p>The polarization points from the positive plate to the negative one. The outward normal of the slab face next to the positive plate points the other way. Thus <span class=\"fl-inline\">\\sigma_b=\\mathbf P\\cdot\\hat{\\mathbf n}</span> gives <span class=\"fl-inline\">-4\\,\\mu\\mathrm{C/m^2}</span> there and <span class=\"fl-inline\">+4\\,\\mu\\mathrm{C/m^2}</span> on the opposite face. The remaining effective density at either plate has magnitude 2 in the same units, consistent with the field reduction by three.</p>",
    "heading": "Worked example 6 - Tracking bound charge on a filled capacitor",
    "kind": "example"
   },
   {
    "body": "<p>An effectively infinite slab normal to <span class=\"fl-inline\">z</span> has fixed uniform polarization <span class=\"fl-inline\">P_0\\hat{\\mathbf z}</span> and no external applied field. Find <span class=\"fl-inline\">\\mathbf E</span> and <span class=\"fl-inline\">\\mathbf D</span> inside it.</p><p>The two surfaces carry bound densities <span class=\"fl-inline\">+P_0</span> and <span class=\"fl-inline\">-P_0</span>. The fields of the sheets cancel outside. Inside the slab both point toward the negative face, so</p><span class=\"fl-display\">\\mathbf E=-\\frac{P_0}{\\epsilon_0}\\hat{\\mathbf z}.</span><p>Now form the displacement field.</p><span class=\"fl-display\">\\mathbf D=\\epsilon_0\\mathbf E+\\mathbf P=\\mathbf 0.</span><p>Its normal component matches the exterior value, as required by the lack of free surface charge. This example uses a prescribed permanent polarization. An ordinary linear material with only an induced polarization would respond to the field instead.</p>",
    "heading": "Worked example 7 - A polarized slab with no free charge",
    "kind": "example"
   },
   {
    "body": "<p>A free charge <span class=\"fl-inline\">q</span> sits in an ideal infinite uniform dielectric with <span class=\"fl-inline\">\\kappa=5</span>. A second, weak probe charge <span class=\"fl-inline\">q_t</span> is at distance <span class=\"fl-inline\">r</span>. Predict the macroscopic force and infer the bound charge enclosed by a sphere around the source.</p><p>Spherical symmetry gives <span class=\"fl-inline\">4\\pi r^2D_r=q</span>. Dividing by the permittivity and multiplying by <span class=\"fl-inline\">q_t</span> gives</p><span class=\"fl-display\">F_r=\\frac{q_t q}{4\\pi(5\\epsilon_0)r^2}.</span><p>Using the same sphere for the electric field counts all charge.</p><span class=\"fl-display\">Q_{\\rm total}=4\\pi r^2\\epsilon_0 E_r=\\frac q5,\\qquad Q_b=-\\frac{4q}{5}.</span><p>The induced charge screens four fifths of the source in this continuum model. A microscopic force at a molecular site can require additional local-field information.</p>",
    "heading": "Worked example 8 - Screening a charge and measuring the force",
    "kind": "example"
   },
   {
    "body": "<p>Half of a capacitor gap of width <span class=\"fl-inline\">d</span> is vacuum. The other half contains a dielectric of relative permittivity 4. Both regions cover the full area <span class=\"fl-inline\">A</span>. What is the capacitance?</p><p>There is no free charge on the internal interface. The normal displacement is <span class=\"fl-inline\">D=Q/A</span> in both regions, so the field in the dielectric is a quarter of the vacuum field. The voltages add along the crossing.</p><span class=\"fl-display\">V=\\frac{Q}{A\\epsilon_0}\\frac d2+\\frac{Q}{4A\\epsilon_0}\\frac d2=\\frac{5Qd}{8A\\epsilon_0}.</span><p>Thus <span class=\"fl-inline\">C=Q/V=1.6\\,\\epsilon_0 A/d</span>. This lies between the empty and fully filled values. The vacuum half accounts for four fifths of the voltage, which explains why even the partially filled gap is much less effective than a fully filled one.</p>",
    "heading": "Worked example 9 - Dielectrics stacked along the field",
    "kind": "example"
   },
   {
    "body": "<p>A dilute sample of volume <span class=\"fl-inline\">\\mathcal V</span> contains <span class=\"fl-inline\">n</span> molecules per unit volume, each with induced moment <span class=\"fl-inline\">\\alpha E</span>. The imposed field is nearly uniform across the sample but changes slowly with position. Near the sample let <span class=\"fl-inline\">E(x)=E_0+gx</span>. Find the force at <span class=\"fl-inline\">x=0</span>.</p><p>To build one induced dipole from zero, integrate its increasing moment with field strength. The energy change is <span class=\"fl-inline\">-\\int_0^E\\alpha E'\\,dE'=-\\alpha E^2/2</span>. Multiply by <span class=\"fl-inline\">n\\mathcal V</span> and differentiate.</p><span class=\"fl-display\">F_x=-\\frac{dU}{dx}=n\\mathcal V\\alpha E(x)g.</span><p>At the origin this becomes <span class=\"fl-inline\">\\mathcal V P(0)g</span> because <span class=\"fl-inline\">P(0)=n\\alpha E_0</span>. A uniform field can polarize the sample, yet the net translational force vanishes when <span class=\"fl-inline\">g=0</span>. This estimate neglects interaction between molecules and distortion of the imposed field.</p>",
    "heading": "Worked example 10 - Force on a small polarizable sample",
    "kind": "example"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 24,
  "groups": [
   {
    "body": "<p>The chapter's official sequence is: The dielectric constant; The polarization vector <b><i>P</i></b>; Polarization charges; The electrostatic equations with dielectrics; Fields and forces with dielectrics. Together these sections connect sources, fields, potentials, integral laws, local equations, and boundary behavior. The most reliable problem-solving hierarchy is: identify the electrostatic region; exploit symmetry; choose field, potential, flux, or energy as the representation; impose all source and boundary data; then check dimensions, direction, continuity, and limiting behavior.</p>",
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
