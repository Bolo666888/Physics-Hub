Feynman.add('2-38', 'lessons', [
 {
  "id": "1",
  "title": "Hooke's law",
  "page": 3,
  "groups": [
   {
    "body": "<p>How do stress and strain describe local elastic response independently of specimen size, and what assumptions turn a complicated solid into a linear constitutive law?</p>"
   },
   {
    "body": "<p>Stress is force transmitted per oriented area; strain is dimensionless local deformation. For a uniform bar under small axial load, <i>σ=F/A</i> and <i>ε=Δ L/L</i>, with <i>σ=Yε</i>. Young's modulus <i>Y</i> is a material stiffness, while the specimen spring constant is <i>k=YA/L</i>. Axial strain also produces transverse strain <i>-νε</i>, where <i>ν</i> is Poisson's ratio. In three dimensions, stress and infinitesimal strain are symmetric tensors.</p><span class=\"fl-display\">\\sigma _{ij}=C_{ijkl}\\varepsilon_{kl},\\quad\\varepsilon_{ij}=\\frac12\\left(\\frac{\\partial u_i}{\\partial x_j}+\\frac{\\partial u_j}{\\partial x_i}\\right),\\quad\\sigma =Y\\varepsilon,\\quad\\varepsilon_\\perp=-\\nu\\varepsilon</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Use the original length <span class=\"fl-inline\">L</span> and area <span class=\"fl-inline\">A</span> in the small-strain approximation. About an unstressed stable reference state the first nonzero term of the axial stress is linear.</p><span class=\"fl-display\">\\sigma(0)=0,\\qquad \\sigma(\\varepsilon)=Y\\varepsilon+O(\\varepsilon^2)</span><span class=\"fl-display\">\\frac{F}{A}\\simeq Y\\frac{\\Delta L}{L},\\qquad \\frac{F}{\\Delta L}\\simeq\\frac{YA}{L}</span><p>The stress–strain relation belongs to the material, while the force–extension slope also includes geometry. Superposition is valid to the accuracy of the linear term.</p><p>For a short line element <span class=\"fl-inline\">d\\mathbf r</span>, the displacement difference is <span class=\"fl-inline\">(\\nabla\\mathbf u)d\\mathbf r</span>. To first order the change in squared length is</p><span class=\"fl-display\">d\\ell_{\\rm new}^2-d\\ell^2\\simeq2\\,d\\mathbf r\\cdot(\\nabla\\mathbf u)d\\mathbf r.</span><p>An antisymmetric matrix gives zero in this quadratic form. Only the symmetric strain changes distances at first order. Torque balance likewise makes ordinary Cauchy stress symmetric in the absence of couple stresses. Isotropy reduces the linear constitutive relation to two constants, often <span class=\"fl-inline\">Y</span> and <span class=\"fl-inline\">\\nu</span>.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Large modulus means small strain for a given stress; it does not mean a specimen has large load capacity, because strength and geometry are separate. Strain is a field derived from displacement gradients, so rigid translation and infinitesimal rigid rotation produce no elastic strain. Elasticity concerns recoverable response, not every deformation a solid can undergo.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Stress and modulus both have pascals; strain and Poisson ratio are dimensionless. Doubling bar length halves its spring constant but leaves <i>Y</i> unchanged. Unloading retraces the same path only in an ideal reversible elastic regime.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Hooke's law fails after yielding, damage, fracture, large strain, viscoelastic rate dependence, creep, or nonlinear material response. Anisotropic crystals require more independent elastic constants. Near cracks or atomic scales, continuum averaging can fail.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Force is not stress, extension is not strain, and Young's modulus is not the breaking stress. A thin stiff-material wire can have a smaller specimen spring constant than a short thick bar of a softer material.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Stress-strain laws underlie structural design, vibration, acoustics, geophysics, material testing, finite-element models, and the torsion, bending, and buckling analyses that follow.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-38T-05-16.webp\" alt=\"Hooke Law · stress · strain · slope measures stiffness; unloading reveals whether deformation is elastic\"></button><figcaption>Force and extension become geometry-independent stress and strain linked by material modulus.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A small square patch stretches by 0.10 percent in <span class=\"fl-inline\">x</span> and contracts by 0.030 percent in <span class=\"fl-inline\">y</span>, with no shear in these axes. What fractional change would a strain gauge running along a diagonal measure?</p><p>Let each side initially be <span class=\"fl-inline\">a</span>. The diagonal grows from <span class=\"fl-inline\">a\\sqrt2</span> to a length <span class=\"fl-inline\">d</span> given by the two new side lengths. Divide the squares first, keeping only first-order changes.</p><span class=\"fl-display\">\\begin{aligned}\\frac{d^2}{2a^2}&amp;=\\frac{(1+\\varepsilon_x)^2+(1+\\varepsilon_y)^2}{2}\\\\&amp;\\simeq1+\\varepsilon_x+\\varepsilon_y.\\end{aligned}</span><p>Taking the square root halves the small correction. The diagonal strain is <span class=\"fl-inline\">(0.0010-0.00030)/2=0.00035</span>, or 350 microstrain. Contraction of the transverse side partly offsets extension of the longitudinal side.</p>",
    "heading": "Worked example - Measuring strain with a diagonal gauge",
    "kind": "example"
   },
   {
    "body": "<p>Would a gauge on the other diagonal give the same reading? What deformation would make the two readings differ to first order?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>With sides remaining perpendicular, both diagonals have the same length. A small shear changes the corner angle, lengthening one diagonal and shortening the other. In tensor notation the two readings then differ by <span class=\"fl-inline\">2\\varepsilon_{xy}</span> in magnitude if <span class=\"fl-inline\">\\varepsilon_{xy}</span> is taken positive.</p>"
   },
   {
    "heading": "Self-check · Distinguish shear from rotation",
    "kind": "check",
    "body": "<p>In a plane compare the fields <span class=\"fl-inline\">(u_x,u_y)=(\\eta y,0)</span> and <span class=\"fl-inline\">(\\eta y,-\\eta x)</span> for small <span class=\"fl-inline\">\\eta</span>. Which one changes the length of a line originally along <span class=\"fl-inline\">(1,1)/\\sqrt2</span> at first order?</p>",
    "answer": "<p>Both have <span class=\"fl-inline\">\\partial_y u_x=\\eta</span>. The second has <span class=\"fl-inline\">\\partial_x u_y=-\\eta</span> as well. Their symmetric shear strains are therefore <span class=\"fl-inline\">\\eta/2</span> and zero. The diagonal gauge reads</p><span class=\"fl-display\">\\varepsilon_{\\rm diag}=\\tfrac12(\\varepsilon_{xx}+\\varepsilon_{yy})+\\varepsilon_{xy}.</span><p>Only the first gives <span class=\"fl-inline\">\\eta/2</span>. The second is an infinitesimal rigid rotation. Its displacement grows with distance from the origin even though the first-order length change vanishes.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Uniform strains",
  "page": 5,
  "groups": [
   {
    "body": "<p>How can superposition of simple uniform loads connect Young's modulus and Poisson ratio to bulk, shear, and constrained longitudinal response?</p>"
   },
   {
    "body": "<p>An isotropic linear solid is characterized by two independent elastic constants. Hydrostatic pressure produces equal normal stresses and a volumetric strain governed by bulk modulus <i>K</i>. Pure shear produces angle change <i>γ</i> governed by shear modulus <i>G</i>. Lateral constraints prevent the usual transverse strain. For a stable isotropic solid the resulting longitudinal modulus exceeds <span class=\"fl-inline\">Y</span> unless <span class=\"fl-inline\">\\nu=0</span>, when the two moduli agree.</p><span class=\"fl-display\">K=\\frac Y{3(1-2\\nu)},\\quad G=\\frac Y{2(1+\\nu)},\\quad M_L=\\frac{Y(1-\\nu)}{(1+\\nu)(1-2\\nu)}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Superpose three uniaxial stresses. For an isotropic solid the strain along <span class=\"fl-inline\">x</span> is</p><span class=\"fl-display\">Y\\varepsilon_x=\\sigma_x-\\nu(\\sigma_y+\\sigma_z).</span><p>Set each stress to <span class=\"fl-inline\">-p</span>. Every normal strain is <span class=\"fl-inline\">-(1-2\\nu)p/Y</span>. Their sum gives the volume change and hence the bulk modulus.</p><span class=\"fl-display\">\\frac{\\Delta V}{V}\\simeq-\\frac{3(1-2\\nu)p}{Y}=-\\frac{p}{K}</span><p>A shear stress <span class=\"fl-inline\">\\tau</span> in the <span class=\"fl-inline\">xy</span> plane has principal stresses <span class=\"fl-inline\">\\tau,-\\tau</span> along diagonals. Their strains are <span class=\"fl-inline\">\\pm(1+\\nu)\\tau/Y</span>. The difference equals the engineering shear strain <span class=\"fl-inline\">\\gamma</span>, yielding <span class=\"fl-inline\">G=\\tau/\\gamma=Y/[2(1+\\nu)]</span>.</p><p>For constrained loading along <span class=\"fl-inline\">z</span>, set <span class=\"fl-inline\">\\sigma_x=\\sigma_y=s</span> and both lateral strains to zero. Solve for the reaction before calculating the axial strain.</p><span class=\"fl-display\">0=(1-\\nu)s-\\nu\\sigma_z,\\qquad Y\\varepsilon_z=\\sigma_z-2\\nu s</span><span class=\"fl-display\">M_L=\\frac{\\sigma_z}{\\varepsilon_z}=\\frac{Y(1-\\nu)}{(1+\\nu)(1-2\\nu)}=K+\\frac43G</span>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Bulk modulus resists volume change; shear modulus resists shape change. Nearly incompressible rubber has <i>ν</i> close to one-half and very large <i>K</i> relative to <i>G</i>, but it can still shear readily. Modern stable isotropic elasticity permits <i>-1&lt;ν&lt;1/2</i>; negative-<i>ν</i> auxetic materials expand laterally when stretched, correcting the older claim that Poisson ratio must always be positive.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>All moduli have pascals. Positive elastic energy requires <i>K&gt;0</i> and <i>G&gt;0</i>, yielding the Poisson-ratio bounds. As <i>ν</i> approaches one-half, hydrostatic compression and constrained longitudinal strain become very stiff.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The relations assume isotropy, homogeneity, small strain, and linearity. Porous, composite, biological, anisotropic, or frequency-dependent materials can have direction- and rate-dependent effective constants.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Hydrostatic pressure is not the same as uniaxial compression: pressure acts on all faces and transverse Poisson contributions change the result. Pure shear changes shape with negligible first-order volume change.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Modulus conversions interpret compression tests, confined soils, acoustic-wave measurements, rubber response, pressure vessels, seismic data, and multidirectional loading.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-38T-07-14.webp\" alt=\"A rectangular grid has tilted into a parallelogram, with equal changes of angle in its cells.\"></button><figcaption>The slanted grid shows a change of angle. In an isotropic solid, the measured Young modulus <span class=\"fl-inline\">Y</span> and Poisson ratio <span class=\"fl-inline\">\\nu</span> determine both the shear modulus <span class=\"fl-inline\">G</span> and the bulk modulus <span class=\"fl-inline\">K</span>.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>An isotropic layer is pressed between rigid plates while a close-fitting sleeve prevents strain along either lateral direction. Take Poisson's ratio <span class=\"fl-inline\">\\nu=0.30</span> and axial stress <span class=\"fl-inline\">\\sigma_z=-70</span> MPa. Find the stress from the sleeve well away from edges, assuming uniform deformation.</p><p>Symmetry makes the two lateral stresses equal to <span class=\"fl-inline\">s</span>. Superpose the direct strain in the <span class=\"fl-inline\">x</span> direction with the two transverse Poisson contributions. The sleeve forces their sum to vanish.</p><span class=\"fl-display\">0=Y\\varepsilon_x=s-\\nu(s+\\sigma_z).</span><p>It follows that <span class=\"fl-inline\">s=\\nu\\sigma_z/(1-\\nu)=-30</span> MPa. For <span class=\"fl-inline\">Y=200</span> GPa, the axial strain is</p><span class=\"fl-display\">\\varepsilon_z=\\frac{\\sigma_z-2\\nu s}{Y}=\\frac{-52}{200000}=-0.00026.</span><p>The sleeve provides an inward stress and reduces the axial compression that would have occurred with free sides.</p>",
    "heading": "Worked example - A plate that cannot spread sideways",
    "kind": "example"
   },
   {
    "body": "<p>Remove the sleeve while holding the same axial stress and allowing free lateral expansion. What strains would replace these values?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>With <span class=\"fl-inline\">s=0</span>, the axial strain is <span class=\"fl-inline\">-70/200000=-0.00035</span>. Both transverse strains become <span class=\"fl-inline\">-\\nu\\varepsilon_z=+0.000105</span>. The outward motion is the Poisson response that the sleeve had suppressed.</p>"
   },
   {
    "heading": "Worked Example · Recover two constants from two tests",
    "kind": "example",
    "body": "<p>An isotropic specimen has measured bulk modulus <span class=\"fl-inline\">K=100\\,\\mathrm{GPa}</span> and shear modulus <span class=\"fl-inline\">G=60\\,\\mathrm{GPa}</span>. Predict the axial moduli with free sides and with both lateral strains suppressed.</p><p><b>Solution.</b> Equate the two expressions for Young’s modulus, <span class=\"fl-inline\">3K(1-2\\nu)=2G(1+\\nu)</span>, and solve for <span class=\"fl-inline\">\\nu</span>.</p><span class=\"fl-display\">\\nu=\\frac{3K-2G}{2(3K+G)}=\\frac14</span><span class=\"fl-display\">Y=2G(1+\\nu)=150\\,\\mathrm{GPa},\\qquad M_L=K+\\tfrac43G=180\\,\\mathrm{GPa}</span><p>At the same axial strain the sleeve therefore increases the required axial stress by 20 percent. It supplies lateral reactions that keep the specimen from contracting under tension.</p>"
   },
   {
    "heading": "Self-check · When is the sleeve irrelevant?",
    "kind": "check",
    "body": "<p>For an isotropic solid with <span class=\"fl-inline\">Y&gt;0</span> and <span class=\"fl-inline\">-1&lt;\\nu&lt;1/2</span>, can constraining the sides ever lower the axial modulus? What if the solid expands laterally when pulled?</p>",
    "answer": "<p>Subtract one from the modulus ratio and collect terms.</p><span class=\"fl-display\">\\frac{M_L}{Y}-1=\\frac{2\\nu^2}{(1+\\nu)(1-2\\nu)}</span><p>The denominator is positive and the numerator is a square times two. Only <span class=\"fl-inline\">\\nu=0</span> makes the sleeve irrelevant. For negative <span class=\"fl-inline\">\\nu</span> the required lateral reaction changes sign but the constrained modulus still increases.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "The torsion bar; shear waves",
  "page": 7,
  "groups": [
   {
    "body": "<p>How does shear stress vary across a twisted circular shaft, and why does the same shear modulus determine the speed of transverse elastic waves?</p>"
   },
   {
    "body": "<p>A circular shaft of length <i>L</i>, radius <i>a</i>, and end twist <i>φ</i> has engineering shear strain <i>γ(r)=rφ/L</i>. Linear shear stress is <i>τ(r)=Gγ(r)</i>. Integrating the torque of concentric rings gives <i>T=GJ<sub>p</sub>φ/L</i>, where <i>J<sub>p</sub>=π a<sup>4</sup>/2</i> is the polar second moment. If twist angle varies with position and time, torque imbalance accelerates each slice and produces a wave equation.</p><span class=\"fl-display\">T=\\frac{GJ_p}L\\phi ,\\quad J_p=\\frac{\\pi a^4}2,\\quad\\frac{\\partial ^2\\phi }{\\partial z^2}=\\frac\\rho G\\frac{\\partial ^2\\phi }{\\partial t^2},\\quad c_s=\\sqrt{\\frac G\\rho }</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For an end twist <span class=\"fl-inline\">\\phi</span> over length <span class=\"fl-inline\">L</span>, a line at radius <span class=\"fl-inline\">r</span> moves a tangential distance <span class=\"fl-inline\">r\\phi</span>. The shear stress is <span class=\"fl-inline\">Gr\\phi/L</span>. An annulus contributes tangential force <span class=\"fl-inline\">\\tau\\,2\\pi r\\,dr</span> at lever arm <span class=\"fl-inline\">r</span>.</p><span class=\"fl-display\">T=\\frac{G\\phi}{L}\\int_0^a 2\\pi r^3\\,dr=\\frac{G\\phi}{L}\\frac{\\pi a^4}{2}</span><p>For a traveling twist use the local torque <span class=\"fl-inline\">T=GJ_p\\partial_z\\phi</span>. The difference of the end torques on a slice of length <span class=\"fl-inline\">dz</span> accelerates its polar mass moment <span class=\"fl-inline\">\\rho J_p\\,dz</span>.</p><span class=\"fl-display\">\\partial_z(GJ_p\\partial_z\\phi)\\,dz=\\rho J_p\\,dz\\,\\partial_t^2\\phi</span><p>In a uniform section the geometric factor cancels and <span class=\"fl-inline\">c_s=\\sqrt{G/\\rho}</span>. At a change of section the torque must still be matched across the join. Equal speeds alone do not guarantee zero reflection.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Torsional rigidity depends strongly on radius through the fourth power, while the shear-wave speed depends only on material ratio <i>G/ρ</i> in the ideal continuum. General transverse waves share this speed in an unbounded isotropic solid. Longitudinal waves in a bulk solid travel at <i>c<sub>p</sub>=√(M<sub>L</sub>/ρ)</i>, usually faster; a thin rod with free lateral strain instead approaches <i>√(Y/ρ)</i>.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Maximum shear occurs at the outer radius and vanishes at the axis. Torque has newton-meters. <i>G/ρ</i> has square meters per square second. Doubling radius multiplies torsional stiffness by sixteen without changing ideal wave speed.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The circular-shaft formula does not apply unchanged to noncircular warping sections. Large twist, plasticity, damping, dispersion, finite wavelength, anisotropy, and boundaries modify results. Surface waves are neither pure bulk shear nor pure bulk compression.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The polar second moment <i>J<sub>p</sub></i> belongs to torsion and is not generally the same as the bending second moment <i>I</i>. Diameter affects shaft stiffness greatly but cancels from the ideal long-wavelength torsional wave speed.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>These results size drive shafts and torsion fibers, determine torsional resonances, interpret seismological S waves, and extract elastic constants from wave speeds.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-38T-08-14.webp\" alt=\"Torsion Bar · torque produces a twist gradient and shear stress that grows with radius\"></button><figcaption>Circular-shaft strain grows with radius and integrates to torque through the polar second moment.</figcaption></figure><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-38T-09-12.webp\" alt=\"A sinusoidal profile runs horizontally, with vertical arrows indicating the transverse direction.\"></button><figcaption>In a transverse wave, the displacement is perpendicular to the travel direction. The shear modulus <span class=\"fl-inline\">G</span> and mass density <span class=\"fl-inline\">\\rho</span> give its speed <span class=\"fl-inline\">c_s=\\sqrt{G/\\rho}</span>.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A long solid circular shaft of radius <span class=\"fl-inline\">a</span> is bored along its axis to an inner radius <span class=\"fl-inline\">a/2</span>. How much mass is saved and what happens to the twist under a fixed torque, within linear elasticity?</p><p>The cross-sectional area loses a quarter of its original value, so a uniform shaft loses 25 percent of its mass. The contribution of a ring to the polar second moment carries an additional factor <span class=\"fl-inline\">r^2</span> because shear strain and torque arm each increase with radius.</p><span class=\"fl-display\">\\begin{aligned}J_{\\rm tube}&amp;=\\int_{a/2}^{a}r^2(2\\pi r)\\,dr\\\\&amp;=\\frac{\\pi a^4}{2}\\left(1-\\frac1{16}\\right).\\end{aligned}</span><p>At fixed length, torque and shear modulus, the twist is proportional to <span class=\"fl-inline\">1/J</span>. It grows by a factor <span class=\"fl-inline\">16/15</span>, or only about 6.7 percent.</p>",
    "heading": "Worked example - Removing material from the center of a shaft",
    "kind": "example"
   },
   {
    "body": "<p>Does the long-wavelength torsional pulse travel more slowly through the uniform tube because its torsional stiffness has fallen?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>For a circular tube the restoring torque and the rotational inertia per unit length both contain the same polar second moment. It cancels from the wave speed <span class=\"fl-inline\">\\sqrt{G/\\rho}</span>. In the uniform, small-amplitude model the transit time is unchanged.</p>"
   },
   {
    "heading": "Worked Example · A torsional echo with unchanged wave speed",
    "kind": "example",
    "body": "<p>A long uniform shaft joins a thinner shaft of the same material and radius <span class=\"fl-inline\">a/\\sqrt2</span> instead of <span class=\"fl-inline\">a</span>. A small torsional wave arrives from the thick side. In the one-dimensional model, find the reflected and transmitted twist amplitudes relative to the incident twist.</p><p><b>Solution.</b> Both waves have the same wave-number magnitude. The polar moments obey <span class=\"fl-inline\">J_2/J_1=(1/\\sqrt2)^4=1/4</span>. Match twist and torque, remembering that the reflected spatial derivative reverses sign.</p><span class=\"fl-display\">1+r=t,\\qquad J_1(1-r)=J_2 t</span><span class=\"fl-display\">r=\\frac{J_1-J_2}{J_1+J_2}=\\frac35,\\qquad t=\\frac85</span><p>The transmitted twist is larger than the incident twist. At the same frequency the thin shaft needs less torque for a given wave amplitude.</p>"
   },
   {
    "heading": "Self-check · Balance the transmitted power",
    "kind": "check",
    "body": "<p>For the same junction the traveling-wave power at fixed frequency and material is proportional to <span class=\"fl-inline\">J_p|\\phi|^2</span>. Check the balance. What changes if the wave approaches from the thin side?</p>",
    "answer": "<p>Reflected and incident waves share the same shaft, so the reflected power fraction is <span class=\"fl-inline\">r^2=9/25</span>. Across the joint, include the ratio of polar moments in the power carried by a given twist amplitude,</p><span class=\"fl-display\">\\frac{P_t}{P_i}=\\frac{J_2}{J_1}|t|^2=\\frac14\\left(\\frac85\\right)^2=\\frac{16}{25}.</span><p>The two fractions sum to one. Incidence from the thin side gives <span class=\"fl-inline\">r=-3/5</span> and <span class=\"fl-inline\">t=1+r=2/5</span>. The reflected twist changes sign and the moment ratio becomes four. Thus <span class=\"fl-inline\">4(2/5)^2=16/25</span> of the power still gets through.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "The bent beam",
  "page": 9,
  "groups": [
   {
    "body": "<p>How do axial tension and compression across a beam section produce a bending moment, and how do geometry and boundary conditions determine deflection?</p>"
   },
   {
    "body": "<p>Euler-Bernoulli beam theory assumes a slender beam, small strains and rotations, linear elasticity, and plane cross sections that remain plane and normal to the neutral axis. Fibers a distance <i>y</i> from the neutral axis have axial strain <i>ε<sub>x</sub>=-yκ</i>. The stress is <i>-Yyκ</i>, and its moment over the section gives <i>M<sub>b</sub>=YIκ</i>, where <i>I=∫ y<sup>2</sup>dA</i> is the second moment of area about the neutral axis.</p><span class=\"fl-display\">M_b=YI\\kappa,\\quad I=\\int_A y^2\\,dA,\\quad\\kappa\\approx\\frac{d^2w}{dx^2},\\quad YI\\frac{d^4w}{dx^4}=q(x)</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>A fiber at signed distance <span class=\"fl-inline\">y</span> from the neutral surface has axial strain <span class=\"fl-inline\">-y\\kappa</span> when plane sections remain plane. With uniform <span class=\"fl-inline\">Y</span> and no net axial force,</p><span class=\"fl-display\">0=\\int_A \\sigma_x\\,dA=-Y\\kappa\\int_A y\\,dA.</span><p>The neutral axis passes through the centroid. Taking the moment with the stated curvature sign gives</p><span class=\"fl-display\">M_b=-\\int_A y\\sigma_x\\,dA=Y\\kappa\\int_A y^2\\,dA=YI\\kappa.</span><p>Choose positive <span class=\"fl-inline\">w</span> in the direction of the load. Equilibrium of a slice gives <span class=\"fl-inline\">M_b''=q(x)</span>, so a uniform beam satisfies <span class=\"fl-inline\">YI w''''=q</span>. Four conditions specify deflection, slope, moment or shear at the boundaries.</p><p>For a cantilever clamped at <span class=\"fl-inline\">x=0</span> with a tip force <span class=\"fl-inline\">P</span> at <span class=\"fl-inline\">x=L</span>, a cut at <span class=\"fl-inline\">x</span> carries <span class=\"fl-inline\">M_b=P(L-x)</span>. Integrate twice using <span class=\"fl-inline\">w(0)=w'(0)=0</span>.</p><span class=\"fl-display\">YI w'=P(Lx-x^2/2),\\qquad YI w=P(Lx^2/2-x^3/6)</span><p>This gives <span class=\"fl-inline\">w(L)=PL^3/(3YI)</span> and zero tip moment, consistent with a tip force and no end couple.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Material stiffness <i>Y</i> and geometric stiffness <i>I</i> enter as a product. Moving material far from the neutral axis increases <i>I</i> strongly, explaining I-beams. The neutral axis has zero axial bending stress but can still carry shear stress. Sign conventions may reverse displayed signs without changing the physical curvature relation.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Moment-curvature dimensions are newton-meters on both sides. Cantilever tip deflection scales with length cubed and inversely with <i>YI</i>. Boundary conditions for a clamped end are zero deflection and slope; for a free end with no applied end moment or shear, the corresponding internal quantities vanish.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Euler-Bernoulli theory neglects transverse shear deformation, rotary inertia, cross-section warping, local buckling, large rotations, residual stress, and material nonlinearity. Deep beams or sandwich structures often require Timoshenko theory.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Second moment of area is a geometric integral with units length to the fourth, not the mass moment of inertia. A larger area near the neutral axis adds less bending stiffness than the same area placed farther away.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Beam theory predicts bridge, floor, cantilever, instrument, aircraft, and machine deflections and provides the flexural rigidity used in vibration and stability analysis.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-38T-11-12.webp\" alt=\"Bent Beam · bending couples curvature to a tension-compression stress gradient\"></button><figcaption>Linear fiber strain about a neutral axis produces moment-curvature and load-deflection relations.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Two identical rectangular strips, each of width <span class=\"fl-inline\">b</span> and thickness <span class=\"fl-inline\">h</span>, are stacked and bent about an axis parallel to their width. Compare the moment needed for a given small curvature when the strips slide freely and when they are bonded along their entire length.</p><p>With free slip each strip bends about its own middle surface. Their moments add. Perfect bonding instead forces both to follow one continuous longitudinal strain profile, with the neutral surface at the join.</p><span class=\"fl-display\">\\begin{aligned}I_{\\rm slip}&amp;=2\\frac{bh^3}{12},\\\\I_{\\rm bonded}&amp;=\\frac{b(2h)^3}{12}=4I_{\\rm slip}.\\end{aligned}</span><p>Because <span class=\"fl-inline\">M_b=YI\\kappa</span>, the bonded pair requires four times the moment for the same curvature. Shear transmitted by the bond allows material farther from the shared neutral surface to carry larger longitudinal stresses.</p>",
    "heading": "Worked example - Why two loose strips bend so easily",
    "kind": "example"
   },
   {
    "body": "<p>Using the same strips and the same applied bending moment, how does the maximum axial stress in the bonded pair compare with that in the freely sliding pair?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The curvature falls by a factor of four. The farthest fiber is twice as far from its neutral surface, at <span class=\"fl-inline\">h</span> instead of <span class=\"fl-inline\">h/2</span>. Since <span class=\"fl-inline\">|\\sigma|=Y|\\kappa y|</span>, the largest stress is half as great in the bonded pair.</p>"
   },
   {
    "heading": "Self-check · Spread the same weight along the beam",
    "kind": "check",
    "body": "<p>Replace the tip load by a uniform load <span class=\"fl-inline\">q=P/L</span> with the same total force. What fraction of the former tip deflection remains? Use the resultant of the load beyond each cut.</p>",
    "answer": "<p>The length past the cut is <span class=\"fl-inline\">L-x</span>. Its total load acts halfway along that interval, so <span class=\"fl-inline\">M_b=q(L-x)^2/2</span>. With the same clamp conditions, integrating the curvature twice gives</p><span class=\"fl-display\">w(L)=\\int_0^L (L-x)\\frac{M_b(x)}{YI}\\,dx=\\frac{qL^4}{8YI}.</span><p>The ratio is <span class=\"fl-inline\">(PL^3/8)/(PL^3/3)=3/8</span>. The distributed load has a smaller moment arm at every cut.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Buckling",
  "page": 11,
  "groups": [
   {
    "body": "<p>Why can a slender column lose stability below its material crushing strength, and how do end constraints set the Euler critical load?</p>"
   },
   {
    "body": "<p>A perfectly straight slender column under centered compression has a trivial straight equilibrium. A small lateral deflection creates a bending moment proportional to load times deflection. With pinned ends, the linearized equation admits a nonzero sinusoidal shape only at eigenvalues <i>P<sub>n</sub>=n<sup>2</sup>π<sup>2</sup>YI/L<sup>2</sup></i>. The lowest is the Euler load. Other supports are represented by effective length <i>K<sub>e</sub>L</i>.</p><span class=\"fl-display\">P_\\mathrm{cr}=\\frac{\\pi^2YI}{(K_eL)^2},\\quad K_e=1\\ \\text{pinned},\\quad K_e=2\\ \\text{cantilever},\\quad K_e=\\frac12\\ \\text{fixed–fixed}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>With pinned ends, the compressive force acts along the line joining the pins. If <span class=\"fl-inline\">w</span> is the lateral departure from that line, the bending moment is <span class=\"fl-inline\">-Pw</span>. A straight, uniform column in the small-slope model satisfies</p><span class=\"fl-display\">YI w''+P w=0,\\qquad w=A\\sin(kx)+B\\cos(kx),\\qquad k^2=\\frac{P}{YI}.</span><p>The pin at zero sets <span class=\"fl-inline\">B=0</span>. The other pin requires <span class=\"fl-inline\">A\\sin(kL)=0</span>. Besides the straight solution <span class=\"fl-inline\">A=0</span>, nonzero shapes are possible for <span class=\"fl-inline\">kL=n\\pi</span> with positive integer <span class=\"fl-inline\">n</span>.</p><span class=\"fl-display\">P_n=\\frac{n^2\\pi^2YI}{L^2},\\qquad w_n=A\\sin(n\\pi x/L)</span><p>The first mode has the smallest load. Other supports can apply end moments or transverse reactions, so the same two-constant solution does not describe all restraints. Solving the corresponding boundary problem gives an effective length <span class=\"fl-inline\">K_eL</span>, with <span class=\"fl-inline\">K_e\\simeq0.699</span> for a fixed–pinned column. Check both directions because the second moment and the restraints can differ.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Buckling is a loss of stability, not necessarily material failure. An ideal column below <i>P<sub>cr</sub></i> restores toward straightness; at the critical value the linear problem admits a lateral mode. Real initial crookedness and eccentricity create deflection before the ideal load, so design codes use reduction factors and imperfections. Above onset, nonlinear elastica and material yielding determine postbuckling.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Critical load has newtons. Doubling length quarters the pinned load; fixed-fixed restraint raises it fourfold relative to pinned-pinned; a cantilever has one quarter the pinned load. Use the smaller cross-sectional <i>I</i> for the likely buckling plane.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Euler theory requires a slender, initially straight, homogeneous, elastic column with centered load and ideal supports. Short columns crush or yield; intermediate columns require inelastic formulas. Local plate buckling, shear deformation, residual stress, and connection flexibility reduce capacity.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The factor <i>K<sub>e</sub></i> multiplies length before squaring; it is not a universal safety factor. A column can buckle even when average compressive stress is far below yield, and increasing material strength alone may not prevent slenderness-controlled failure.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Euler stability guides columns, struts, frames, launch vehicles, aircraft panels, microstructures, and any design trading mass against compressive stiffness.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-38T-13-22.webp\" alt=\"Buckling · above a boundary-dependent critical load, the straight state buckles\"></button><figcaption>Boundary-dependent sinusoidal modes set Euler effective length and the first critical load.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A slender, pinned column can buckle about two axes. Its larger second moment is three times its smaller one. It would buckle at 12 kN in the weaker direction. An ideal lateral brace at midheight prevents displacement in that direction only. What is the new first buckling load?</p><p>The lowest weak-direction mode now needs a node at the midpoint. Two half-waves fit in the original length. Halving the effective length multiplies the Euler load by four.</p><span class=\"fl-display\">P_{\\rm weak,braced}=4(12)=48\\,\\mathrm{kN}.</span><p>The other mode can still bow over the full length. Its larger value of <span class=\"fl-inline\">I</span> gives <span class=\"fl-inline\">P_{\\rm other}=3(12)=36</span> kN. The smaller of the two candidates wins. The column first loses stability at 36 kN by bending in the unbraced direction, assuming an ideal elastic column and a rigid brace.</p>",
    "heading": "Worked example - Bracing a column in only one direction",
    "kind": "example"
   },
   {
    "body": "<p>If the second moment for the unbraced mode were six times the smaller one, what mode would appear first? What shape would you see?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The unbraced direction would require 72 kN. The braced direction still admits a mode at 48 kN. The two halves bow in opposite senses, giving a smooth shape that passes through the original axis at the midpoint.</p>"
   },
   {
    "heading": "Worked Example · Follow a slight bow below the Euler load",
    "kind": "example",
    "body": "<p>A pin-ended column is initially stress free with a slight bow <span class=\"fl-inline\">w_0=a\\sin(\\pi x/L)</span>, <span class=\"fl-inline\">a=0.40\\,\\mathrm{mm}</span>. Let <span class=\"fl-inline\">P_{\\rm cr}=20\\,\\mathrm{kN}</span> for the corresponding straight member. Estimate the total midpoint offset when <span class=\"fl-inline\">P=15\\,\\mathrm{kN}</span> in the linear bending model.</p><p><b>Solution.</b> The curvature change from the stress-free shape produces the moment, but the moment arm is the total offset <span class=\"fl-inline\">w</span>. Put <span class=\"fl-inline\">w=A\\sin(\\pi x/L)</span> in the moment balance.</p><span class=\"fl-display\">YI(w''-w_0'')=-Pw</span><span class=\"fl-display\">P_{\\rm cr}(A-a)=PA,\\qquad A=\\frac{a}{1-P/P_{\\rm cr}}</span><p>Here the denominator is <span class=\"fl-inline\">0.25</span>. The total offset is <span class=\"fl-inline\">1.60\\,\\mathrm{mm}</span>, of which <span class=\"fl-inline\">1.20\\,\\mathrm{mm}</span> is added by the load. The model requires the amplified slope to remain small.</p>"
   },
   {
    "heading": "Self-check · Which offset sets the bending moment?",
    "kind": "check",
    "body": "<p>For the bowed column at <span class=\"fl-inline\">15\\,\\mathrm{kN}</span>, calculate the magnitude of the midpoint bending moment. Does the formula for <span class=\"fl-inline\">A</span> imply an infinite physical offset at <span class=\"fl-inline\">20\\,\\mathrm{kN}</span>?</p>",
    "answer": "<p>The load acts along the line of the pins, so its lever arm is the full <span class=\"fl-inline\">1.60\\,\\mathrm{mm}</span>.</p><span class=\"fl-display\">|M|=(15000\\,\\mathrm N)(0.0016\\,\\mathrm m)=24\\,\\mathrm{N\\,m}</span><p>The curvature change gives the same magnitude, <span class=\"fl-inline\">P_{\\rm cr}(A-a)=24\\,\\mathrm{N\\,m}</span>. The divergence of the prediction signals that small-deflection theory loses validity as the load approaches the ideal critical value.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 13,
  "groups": [
   {
    "body": "<p><b>Problem.</b> A <span class=\"fl-inline\">12\\,\\mathrm{kN}</span> tensile force acts uniformly over <span class=\"fl-inline\">60\\,\\mathrm{mm^2}</span> in a bar with <span class=\"fl-inline\">Y=200\\,\\mathrm{GPa}</span>. Find the stress, elastic strain and extension of a two-meter length.</p><p><b>Solution.</b> Each square millimeter is <span class=\"fl-inline\">10^{-6}\\,\\mathrm{m^2}</span>. Under uniaxial loading within the linear regime,</p><span class=\"fl-display\">\\sigma=\\frac{12000}{60\\times10^{-6}}\\,\\mathrm{Pa}=200\\,\\mathrm{MPa},\\qquad \\varepsilon=\\frac{\\sigma}{Y}=\\frac{200}{200000}=0.001.</span><p><b>Check.</b> Stress and modulus have the same units, so strain is dimensionless. A strain of one part per thousand gives <span class=\"fl-inline\">\\Delta L=\\varepsilon L=0.002\\,\\mathrm m=2\\,\\mathrm{mm}</span>.</p>",
    "heading": "Worked Example 1 - Bar stress and strain",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A bar has <span class=\"fl-inline\">Y=70\\,\\mathrm{GPa}</span>, <span class=\"fl-inline\">A=100\\,\\mathrm{mm^2}</span> and <span class=\"fl-inline\">L=0.50\\,\\mathrm m</span>. Find its axial spring constant.</p><p><b>Solution.</b> Substitute stress <span class=\"fl-inline\">F/A</span> and strain <span class=\"fl-inline\">\\Delta L/L</span> into Hooke’s law. Rearranging gives <span class=\"fl-inline\">F=(YA/L)\\Delta L</span>.</p><span class=\"fl-display\">k=\\frac{YA}{L}=\\frac{(70\\times10^9)(10^{-4})}{0.50}\\,\\mathrm{N/m}=1.4\\times10^7\\,\\mathrm{N/m}.</span><p><b>Check.</b> Doubling the length halves <span class=\"fl-inline\">k</span>. Two identical bars in parallel extend by the same amount and share the load, so their combined stiffness is <span class=\"fl-inline\">2.8\\times10^7\\,\\mathrm{N/m}</span>.</p>",
    "heading": "Worked Example 2 - Specimen spring constant",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A freely contracting bar has axial strain <span class=\"fl-inline\">0.0020</span> and Poisson ratio <span class=\"fl-inline\">\\nu=0.30</span>. Find the transverse strain.</p><p><b>Solution.</b> The definition under uniaxial stress is <span class=\"fl-inline\">\\nu=-\\varepsilon_\\perp/\\varepsilon_\\parallel</span>. Hence</p><span class=\"fl-display\">\\varepsilon_\\perp=-0.30(0.0020)=-6.0\\times10^{-4}.</span><p>The negative sign means that a width of <span class=\"fl-inline\">10\\,\\mathrm{mm}</span> decreases by <span class=\"fl-inline\">0.006\\,\\mathrm{mm}</span>.</p><p><b>Check.</b> An auxetic sample with <span class=\"fl-inline\">\\nu=-0.30</span> at the same axial strain would increase its width by the same amount.</p>",
    "heading": "Worked Example 3 - Poisson contraction",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For an isotropic linear solid with <span class=\"fl-inline\">Y=210\\,\\mathrm{GPa}</span> and <span class=\"fl-inline\">\\nu=0.30</span>, find the bulk and shear moduli.</p><p><b>Solution.</b> Convert the uniaxial constants to the responses to volume change and shear.</p><span class=\"fl-display\">K=\\frac{Y}{3(1-2\\nu)}=\\frac{210}{1.2}\\,\\mathrm{GPa}=175\\,\\mathrm{GPa}.</span><span class=\"fl-display\">G=\\frac{Y}{2(1+\\nu)}=\\frac{210}{2.6}\\,\\mathrm{GPa}\\simeq80.8\\,\\mathrm{GPa}.</span><p><b>Check.</b> Both are positive pressures. Holding <span class=\"fl-inline\">Y</span> fixed as <span class=\"fl-inline\">\\nu\\to1/2</span> from below sends <span class=\"fl-inline\">K</span> to infinity while <span class=\"fl-inline\">G\\to Y/3=70\\,\\mathrm{GPa}</span>. Shear can remain finite in the incompressible limit.</p>",
    "heading": "Worked Example 4 - Bulk and shear moduli",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A solid of bulk modulus <span class=\"fl-inline\">100\\,\\mathrm{GPa}</span> experiences an increase in hydrostatic pressure of <span class=\"fl-inline\">50\\,\\mathrm{MPa}</span>. Find the volumetric strain and, for an isotropic solid, each linear strain.</p><p><b>Solution.</b> Positive pressure compresses the solid. For a small change,</p><span class=\"fl-display\">\\frac{\\Delta V}{V}=-\\frac{\\Delta p}{K}=-\\frac{50\\times10^6}{100\\times10^9}=-5.0\\times10^{-4}.</span><p>In an isotropic hydrostatic state all three normal strains are equal. Their sum is the fractional volume change to first order, giving <span class=\"fl-inline\">\\varepsilon_x=\\varepsilon_y=\\varepsilon_z\\simeq-1.67\\times10^{-4}</span>.</p><p><b>Check.</b> The small strain justifies <span class=\"fl-inline\">(1+\\varepsilon_x)^3\\simeq1+3\\varepsilon_x</span>.</p>",
    "heading": "Worked Example 5 - Hydrostatic volume strain",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A solid circular shaft has <span class=\"fl-inline\">G=80\\,\\mathrm{GPa}</span>, radius <span class=\"fl-inline\">a=10\\,\\mathrm{mm}</span> and length <span class=\"fl-inline\">L=1.0\\,\\mathrm m</span>. Find the elastic twist under <span class=\"fl-inline\">T=50\\,\\mathrm{N\\,m}</span>.</p><p><b>Solution.</b> Use the polar second moment, with <span class=\"fl-inline\">a=0.010\\,\\mathrm m</span>.</p><span class=\"fl-display\">J_p=\\frac{\\pi a^4}{2}\\simeq1.57\\times10^{-8}\\,\\mathrm{m^4}.</span><span class=\"fl-display\">\\phi=\\frac{TL}{GJ_p}=\\frac{50(1.0)}{(80\\times10^9)(1.57\\times10^{-8})}\\simeq0.0398\\,\\mathrm{rad}.</span><p><b>Check.</b> This is about <span class=\"fl-inline\">2.28^\\circ</span>. Doubling the radius multiplies <span class=\"fl-inline\">J_p</span> by sixteen, reducing the same-load twist to about <span class=\"fl-inline\">0.142^\\circ</span>.</p>",
    "heading": "Worked Example 6 - Circular-shaft twist",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A circular shaft transmits <span class=\"fl-inline\">50\\,\\mathrm{N\\,m}</span>. Its radius is <span class=\"fl-inline\">10\\,\\mathrm{mm}</span> and <span class=\"fl-inline\">J_p=1.57\\times10^{-8}\\,\\mathrm{m^4}</span>. Find the greatest torsional shear stress.</p><p><b>Solution.</b> Elastic torsion gives <span class=\"fl-inline\">\\tau(r)=Tr/J_p</span>. It rises linearly from zero on the axis to its maximum at <span class=\"fl-inline\">r=a</span>.</p><span class=\"fl-display\">\\tau_{\\max}=\\frac{50(0.010)}{1.57\\times10^{-8}}\\,\\mathrm{Pa}\\simeq31.8\\,\\mathrm{MPa}.</span><p><b>Extension.</b> Boring out the inner half-radius at fixed outer radius removes one quarter of the section area but just <span class=\"fl-inline\">1/16</span> of <span class=\"fl-inline\">J_p</span>. The same torque then increases the surface stress by the factor <span class=\"fl-inline\">16/15</span>.</p>",
    "heading": "Worked Example 7 - Maximum shaft shear",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A homogeneous solid has <span class=\"fl-inline\">G=30\\,\\mathrm{GPa}</span> and <span class=\"fl-inline\">\\rho=2700\\,\\mathrm{kg/m^3}</span>. Find its shear-wave speed.</p><p><b>Solution.</b> Comparing the shear equation <span class=\"fl-inline\">\\rho\\,\\partial_t^2u=G\\,\\partial_z^2u</span> with the wave equation gives</p><span class=\"fl-display\">c_s=\\sqrt{\\frac{G}{\\rho}}=\\sqrt{\\frac{30\\times10^9}{2700}}\\,\\mathrm{m/s}\\simeq3.33\\times10^3\\,\\mathrm{m/s}.</span><p><b>Check.</b> Pascals divided by mass density give <span class=\"fl-inline\">\\mathrm{m^2/s^2}</span>. Quadrupling the density at fixed <span class=\"fl-inline\">G</span> halves the speed to about <span class=\"fl-inline\">1.67\\,\\mathrm{km/s}</span>.</p>",
    "heading": "Worked Example 8 - Shear-wave speed",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A cantilever has tip load <span class=\"fl-inline\">P=100\\,\\mathrm N</span>, length <span class=\"fl-inline\">L=1.0\\,\\mathrm m</span>, <span class=\"fl-inline\">Y=200\\,\\mathrm{GPa}</span> and <span class=\"fl-inline\">I=8.0\\times10^{-7}\\,\\mathrm{m^4}</span>. Find the small tip deflection.</p><p><b>Solution.</b> Measure <span class=\"fl-inline\">x</span> from the clamp and take displacement positive along the load. Integrate <span class=\"fl-inline\">YIw''=P(L-x)</span> twice with <span class=\"fl-inline\">w(0)=w'(0)=0</span>.</p><span class=\"fl-display\">w(x)=\\frac{P}{YI}\\left(\\frac{Lx^2}{2}-\\frac{x^3}{6}\\right).</span><span class=\"fl-display\">w(L)=\\frac{PL^3}{3YI}=\\frac{100(1.0)^3}{3(200\\times10^9)(8.0\\times10^{-7})}\\,\\mathrm m\\simeq0.208\\,\\mathrm{mm}.</span><p><b>Check.</b> Doubling <span class=\"fl-inline\">L</span> multiplies this deflection by eight. For a rectangular section, doubling the depth at fixed width multiplies <span class=\"fl-inline\">I</span> by eight and cancels that increase.</p>",
    "heading": "Worked Example 9 - Cantilever tip deflection",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A rectangle is <span class=\"fl-inline\">40\\,\\mathrm{mm}</span> wide and <span class=\"fl-inline\">80\\,\\mathrm{mm}</span> deep. Find its second moment about the centroidal axis parallel to the width, then turn the section through <span class=\"fl-inline\">90^\\circ</span>.</p><p><b>Solution.</b> A strip at height <span class=\"fl-inline\">y</span> has area <span class=\"fl-inline\">b\\,dy</span>. Weight by the squared distance from the neutral axis.</p><span class=\"fl-display\">I=b\\int_{-h/2}^{h/2}y^2\\,dy=\\frac{bh^3}{12}=\\frac{0.040(0.080)^3}{12}\\,\\mathrm{m^4}\\simeq1.71\\times10^{-6}\\,\\mathrm{m^4}.</span><p><b>Extension.</b> After rotation <span class=\"fl-inline\">I'=hb^3/12</span>, so <span class=\"fl-inline\">I'/I=(b/h)^2=1/4</span>. The same material and area now give only one quarter the flexural rigidity about the fixed bending axis.</p>",
    "heading": "Worked Example 10 - Rectangular bending inertia",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A straight, ideal column is pinned at both ends. Given <span class=\"fl-inline\">Y=200\\,\\mathrm{GPa}</span>, <span class=\"fl-inline\">I=5.0\\times10^{-6}\\,\\mathrm{m^4}</span> and <span class=\"fl-inline\">L=3.0\\,\\mathrm m</span>, find the first elastic buckling load.</p><p><b>Solution.</b> A pinned column has zero deflection at both ends. The first mode is proportional to <span class=\"fl-inline\">\\sin(\\pi x/L)</span>. Substitution in <span class=\"fl-inline\">YIw''+Pw=0</span> gives</p><span class=\"fl-display\">P_{\\rm cr}=\\frac{\\pi^2YI}{L^2}=\\frac{\\pi^2(200\\times10^9)(5.0\\times10^{-6})}{3.0^2}\\,\\mathrm N\\simeq1.10\\,\\mathrm{MN}.</span><p><b>Check.</b> Doubling the length reduces the predicted load to one quarter. Ideal fixed ends halve the effective length and raise the original value to about <span class=\"fl-inline\">4.39\\,\\mathrm{MN}</span>. Both comparisons assume the material remains elastic.</p>",
    "heading": "Worked Example 11 - Pinned Euler load",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Compare pinned–pinned, fixed–fixed and fixed–free Euler loads for otherwise identical ideal columns. Where does a fixed–pinned column fit?</p><p><b>Solution.</b> Put the effective length <span class=\"fl-inline\">K_eL</span> into Euler’s expression and divide by the pinned–pinned load.</p><span class=\"fl-display\">\\frac{P_{\\rm cr}}{P_{\\rm pinned}}=\\frac{1}{K_e^2}.</span><p>For pinned ends <span class=\"fl-inline\">K_e=1</span>, giving one. For fixed ends <span class=\"fl-inline\">K_e=1/2</span>, giving four. For a cantilever <span class=\"fl-inline\">K_e=2</span>, giving one quarter.</p><p><b>Extension.</b> The fixed–pinned value <span class=\"fl-inline\">K_e\\simeq0.699</span> gives <span class=\"fl-inline\">1/(0.699)^2\\simeq2.05</span>, intermediate between the pinned and fully fixed results.</p>",
    "heading": "Worked Example 12 - Boundary-factor comparison",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For <span class=\"fl-inline\">Y=70\\,\\mathrm{GPa}</span>, <span class=\"fl-inline\">\\nu=0.33</span> and <span class=\"fl-inline\">\\rho=2700\\,\\mathrm{kg/m^3}</span>, compare the long-wave speed in a thin rod with the bulk longitudinal speed.</p><p><b>Solution.</b> In the slender rod the sides can contract, so <span class=\"fl-inline\">c_{\\rm rod}=\\sqrt{Y/\\rho}\\simeq5.09\\,\\mathrm{km/s}</span>. For a bulk longitudinal plane wave the transverse strains vanish. Use the constrained modulus</p><span class=\"fl-display\">M_L=\\frac{Y(1-\\nu)}{(1+\\nu)(1-2\\nu)}=\\frac{70(0.67)}{1.33(0.34)}\\,\\mathrm{GPa}\\simeq103.72\\,\\mathrm{GPa}.</span><span class=\"fl-display\">c_L=\\sqrt{\\frac{M_L}{\\rho}}\\simeq6.20\\,\\mathrm{km/s}.</span><p><b>Check.</b> The speed ratio <span class=\"fl-inline\">\\sqrt{M_L/Y}\\simeq1.22</span> exceeds one. When wavelengths approach the rod diameter, guided modes become dispersive and the simple slender-rod expression loses accuracy.</p>",
    "heading": "Worked Example 13 - Thin-rod versus bulk longitudinal speed",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An ideal pinned column has radius of gyration <span class=\"fl-inline\">r_g=\\sqrt{I/A}=20\\,\\mathrm{mm}</span>, modulus <span class=\"fl-inline\">Y=200\\,\\mathrm{GPa}</span> and yield stress <span class=\"fl-inline\">250\\,\\mathrm{MPa}</span>. Estimate the slenderness at which the Euler average stress equals the yield stress.</p><p><b>Solution.</b> Divide <span class=\"fl-inline\">P_{\\rm cr}</span> by area and substitute <span class=\"fl-inline\">I/A=r_g^2</span>. Equating the two stresses gives</p><span class=\"fl-display\">\\sigma_y=\\frac{\\pi^2Y}{(L/r_g)^2},\\qquad \\frac L{r_g}=\\pi\\sqrt{\\frac{200000}{250}}\\simeq88.9.</span><p>Thus <span class=\"fl-inline\">L\\simeq88.9(0.020\\,\\mathrm m)=1.78\\,\\mathrm m</span>.</p><p><b>Check.</b> Increasing <span class=\"fl-inline\">L</span> lowers the elastic instability stress. For shorter columns the elastic formula may predict a stress above yield, outside its assumptions. Imperfections and inelastic response make the actual crossover gradual.</p>",
    "heading": "Worked Example 14 - Buckling slenderness crossover",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> How can two bars of the same material have different stiffness?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The material fixes <span class=\"fl-inline\">Y</span> in the linear regime. The force for a given extension also depends on geometry through <span class=\"fl-inline\">k=YA/L</span>. Doubling the area doubles <span class=\"fl-inline\">k</span>, while doubling the length halves it.</p>"
   },
   {
    "body": "<p><b>Question.</b> Does a rigid-body rotation create infinitesimal elastic strain?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. For a small rotation <span class=\"fl-inline\">\\theta</span> about <span class=\"fl-inline\">z</span>, <span class=\"fl-inline\">u_x=-\\theta y</span> and <span class=\"fl-inline\">u_y=\\theta x</span>. The two shear derivatives cancel in <span class=\"fl-inline\">\\varepsilon_{xy}=(\\partial_y u_x+\\partial_x u_y)/2</span>, and the diagonal derivatives vanish.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does nearly incompressible rubber still deform easily?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A large bulk modulus suppresses volume change. A much smaller shear modulus still permits an easy shape change. A stretched strip can become longer and thinner with almost the same volume.</p>"
   },
   {
    "body": "<p><b>Question.</b> Where is torsional shear largest in a solid circular shaft?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> At radius <span class=\"fl-inline\">r</span> the tangential displacement from a twist <span class=\"fl-inline\">\\phi</span> is <span class=\"fl-inline\">r\\phi</span>. Dividing by length gives the shear strain, so the stress <span class=\"fl-inline\">Gr\\phi/L</span> is largest at the outer surface.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is a shear wave slower than a bulk longitudinal wave in a stable ordinary isotropic solid?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The squared shear speed is <span class=\"fl-inline\">G/\\rho</span>. The bulk longitudinal wave has squared speed <span class=\"fl-inline\">(K+4G/3)/\\rho</span>, larger by <span class=\"fl-inline\">(K+G/3)/\\rho</span> when both elastic moduli are positive.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is an I-beam efficient?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> In <span class=\"fl-inline\">I=\\int y^2\\,dA</span>, material far from the neutral axis contributes most. The flanges put area at large <span class=\"fl-inline\">|y|</span>, while the web holds them apart and carries much of the shear.</p>"
   },
   {
    "body": "<p><b>Question.</b> Which second moment <span class=\"fl-inline\">I</span> belongs in an Euler buckling calculation?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Compare <span class=\"fl-inline\">YI/(K_eL)^2</span> for each possible bending mode. When effective lengths match, the smaller principal second moment controls. Bracing can change the effective lengths and switch the governing mode.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why do real columns deflect before the ideal Euler load?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A crooked column or an off-center load already has a bending moment before the ideal bifurcation. The axial load amplifies the existing deflection. Residual stresses and imperfect restraints can shift the response further.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 24,
  "groups": [
   {
    "body": "<p>Stress is force per area, not force; strain is a relative displacement gradient, not extension alone. Young's modulus is a material constant, while <i>YA/L</i> is specimen stiffness and yield stress is a different property. Poisson ratio can be negative in stable auxetic materials; stability requires <i>-1&lt;ν&lt;1/2</i> for isotropic linear elasticity. Hydrostatic, uniaxial, and laterally constrained loading are not interchangeable. The torsional polar moment <i>J<sub>p</sub></i> differs from a bending second moment <i>I</i>. Shaft diameter changes torsional stiffness but cancels from ideal shear-wave speed. Euler-Bernoulli beam theory needs slenderness and small deflection. Euler buckling uses the weak-axis <i>I</i> and effective length <i>K<sub>e</sub>L</i>; real imperfections and yielding lower practical capacity.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Linear elasticity converts geometry-dependent force and displacement into local stress and strain. Isotropic response needs two constants, from which bulk, shear, and constrained longitudinal moduli follow. A circular shaft has shear strain proportional to radius, torque <i>GJ<sub>p</sub>φ/L</i>, and torsional waves traveling at <i>√(G/ρ)</i>. In a slender beam, axial strain varies linearly about the neutral axis, giving moment-curvature <i>M<sub>b</sub>=YIκ</i> and the fourth-order beam equation. Section geometry matters through distance-squared area weighting, explaining I-beams. A compressed slender column becomes an eigenvalue problem: pinned ends yield <i>π<sup>2</sup>YI/L<sup>2</sup></i>, and other supports enter through effective length. These elegant formulas remain trustworthy only when small strain, linearity, geometry, boundary conditions, and stability assumptions are explicitly checked.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\sigma _{ij}=C_{ijkl}\\varepsilon_{kl},\\quad\\varepsilon_{ij}=\\frac12\\left(\\frac{\\partial u_i}{\\partial x_j}+\\frac{\\partial u_j}{\\partial x_i}\\right),\\quad\\sigma =Y\\varepsilon,\\quad\\varepsilon_\\perp=-\\nu\\varepsilon</span>",
    "heading": "38-1 Hooke's law"
   },
   {
    "body": "<span class=\"fl-display\">K=\\frac Y{3(1-2\\nu)},\\quad G=\\frac Y{2(1+\\nu)},\\quad M_L=\\frac{Y(1-\\nu)}{(1+\\nu)(1-2\\nu)}</span>",
    "heading": "38-2 Uniform strains"
   },
   {
    "body": "<span class=\"fl-display\">T=\\frac{GJ_p}L\\phi ,\\quad J_p=\\frac{\\pi a^4}2,\\quad\\frac{\\partial ^2\\phi }{\\partial z^2}=\\frac\\rho G\\frac{\\partial ^2\\phi }{\\partial t^2},\\quad c_s=\\sqrt{\\frac G\\rho }</span>",
    "heading": "38-3 The torsion bar; shear waves"
   },
   {
    "body": "<span class=\"fl-display\">M_b=YI\\kappa,\\quad I=\\int_A y^2\\,dA,\\quad\\kappa\\approx\\frac{d^2w}{dx^2},\\quad YI\\frac{d^4w}{dx^4}=q(x)</span>",
    "heading": "38-4 The bent beam"
   },
   {
    "body": "<span class=\"fl-display\">P_\\mathrm{cr}=\\frac{\\pi^2YI}{(K_eL)^2},\\quad K_e=1\\ \\text{pinned},\\quad K_e=2\\ \\text{cantilever},\\quad K_e=\\frac12\\ \\text{fixed–fixed}</span>",
    "heading": "38-5 Buckling"
   },
   {
    "body": "<ul><li><b>Stress.</b> Internal force transmitted per oriented area.</li><li><b>Strain.</b> Dimensionless local deformation derived from displacement gradients.</li><li><b>Young's modulus.</b> Uniaxial stress-to-strain ratio in linear elasticity.</li><li><b>Poisson ratio.</b> Negative transverse-to-axial strain ratio in uniaxial loading.</li><li><b>Bulk modulus.</b> Pressure divided by negative volumetric strain.</li><li><b>Shear modulus.</b> Shear stress divided by engineering shear strain.</li><li><b>Auxetic.</b> Material with negative Poisson ratio over a stated regime.</li><li><b>Superposition.</b> Addition of responses valid for linear governing equations and boundary conditions.</li><li><b>Torsional rigidity.</b> Torque per twist angle, <i>GJ<sub>p</sub>/L</i>, for a uniform shaft.</li><li><b>Polar second moment.</b> Area integral of squared radial distance used in circular torsion.</li><li><b>Shear wave.</b> Transverse elastic wave governed by shear stiffness.</li><li><b>Neutral axis.</b> Beam line with zero axial bending strain.</li><li><b>Second moment of area.</b> Area integral <i>I=∫ y<sup>2</sup>dA</i> controlling bending stiffness.</li><li><b>Flexural rigidity.</b> Product <i>YI</i> in beam bending.</li><li><b>Euler-Bernoulli beam.</b> Slender-beam model neglecting transverse shear deformation.</li><li><b>Buckling.</b> Loss of stability to a lateral deformation mode under compression.</li><li><b>Euler load.</b> Ideal elastic critical load for a slender perfect column.</li><li><b>Effective length.</b> Boundary-dependent equivalent pinned-column length.</li><li><b>Slenderness.</b> Length-to-gyration measure governing column instability regime.</li><li><b>Elastica.</b> Nonlinear large-deflection equilibrium curve of a slender elastic rod.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
