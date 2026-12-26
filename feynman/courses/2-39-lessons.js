Feynman.add('2-39', 'lessons', [
 {
  "id": "1",
  "title": "The tensor of strain",
  "page": 3,
  "groups": [
   {
    "body": "<p>How can the local change of lengths and angles inside a generally distorted solid be separated from translation and rigid rotation?</p>"
   },
   {
    "body": "<p>Label material points by reference coordinates <b><i>x</i></b> and describe their small displacement by <b><i>u</i></b> <i>(</i> <b><i>x</i></b> <i>,t)</i>. Over a short separation <i>d</i> <b><i>x</i></b>, the relative displacement is <i>(</i> ∇ <b><i>u</i></b> <i>)d</i> <b><i>x</i></b>. The symmetric part changes the metric to first order; the antisymmetric part is a local rigid rotation. The linear theory assumes every displacement gradient is much smaller than one.</p><span class=\"fl-display\">e_{ij}=\\frac12\\left(\\frac{\\partial u_i}{\\partial x_j}+\\frac{\\partial u_j}{\\partial x_i}\\right),\\quad\\omega _{ij}=\\frac12\\left(\\frac{\\partial u_i}{\\partial x_j}-\\frac{\\partial u_j}{\\partial x_i}\\right)</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Choose neighboring material points initially separated by <span class=\"fl-inline\">d\\mathbf x</span>. After deformation their separation is <span class=\"fl-inline\">d\\mathbf x'=d\\mathbf x+d\\mathbf u</span>, where <span class=\"fl-inline\">du_i=(\\partial_j u_i)\\,dx_j</span>. Subtract the original squared length before dropping any terms.</p><span class=\"fl-display\">d\\ell'^2-d\\ell^2=2\\,d\\mathbf x\\cdot d\\mathbf u+|d\\mathbf u|^2.</span><p>The last term is second order in the displacement gradient. In the first term, interchanging <span class=\"fl-inline\">i</span> and <span class=\"fl-inline\">j</span> leaves <span class=\"fl-inline\">dx_i\\,dx_j</span> unchanged. Averaging the two forms selects the symmetric part of the gradient.</p><span class=\"fl-display\">d\\ell'^2-d\\ell^2\\simeq2e_{ij}\\,dx_i\\,dx_j.</span><p>Write <span class=\"fl-inline\">d\\mathbf x=\\mathbf n\\,d\\ell</span> with <span class=\"fl-inline\">\\mathbf n</span> a unit vector. Divide by <span class=\"fl-inline\">(d\\ell'+d\\ell)d\\ell\\simeq2d\\ell^2</span> to find what a short gauge actually measures.</p><span class=\"fl-display\">\\varepsilon_{\\mathbf n}=\\frac{d\\ell'-d\\ell}{d\\ell}\\simeq n_i e_{ij} n_j.</span><p>The diagonal entries are therefore fractional stretches along the coordinate axes. Under an infinitesimal rigid rotation <span class=\"fl-inline\">d\\mathbf u=\\boldsymbol\\Omega\\times d\\mathbf x</span>, the dot product in the first equation vanishes for every direction.</p><p><b>Angle change.</b> Two initially perpendicular unit edges along <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">y</span> acquire a dot product <span class=\"fl-inline\">\\partial_x u_y+\\partial_y u_x</span> to first order. Dividing by their new lengths makes only a second-order correction to that small number. With positive engineering shear defined as a decrease of the right angle,</p><span class=\"fl-display\">\\cos(\\pi/2-\\gamma_{xy})\\simeq\\gamma_{xy}=2e_{xy}.</span>",
    "heading": "How line elements measure strain"
   },
   {
    "body": "<p>Three axial stretches and three independent shears specify a symmetric strain tensor in three dimensions. In its principal directions, the off-diagonal components vanish. A small rectangular element aligned with these directions has edge factors <span class=\"fl-inline\">1+e_1</span>, <span class=\"fl-inline\">1+e_2</span>, <span class=\"fl-inline\">1+e_3</span>. Multiplication and retention of only first-order terms give</p><span class=\"fl-display\">\\frac{\\Delta V}{V}\\simeq e_1+e_2+e_3=\\mathrm{tr}\\,e=\\nabla\\cdot\\mathbf u.</span><p>Subtracting <span class=\"fl-inline\">(\\mathrm{tr}\\,e)I/3</span> leaves the traceless part that changes shape at fixed volume to this order. Compatibility imposes a further condition on a spatially varying strain field. Its components must fit together as derivatives of a single continuous displacement field.</p>",
    "heading": "What the six components tell us"
   },
   {
    "body": "<p>Uniform translation gives zero gradient and zero strain. Uniform infinitesimal rotation gives zero symmetric part. A uniaxial displacement <i>u<sub>x</sub>=α x</i> gives <i>e<sub>xx</sub>=α</i>. A simple shear <i>u<sub>x</sub>=γ y</i> gives <i>e<sub>xy</sub>=e<sub>yx</sub>=γ/2</i>, not <i>γ</i>. The trace predicts the direct fractional volume change of a small rectangular element.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Finite rotations make the neglected quadratic term important; then a rotation can appear falsely strained in the linear measure. Large-deformation mechanics uses a nonlinear strain such as the Green-Lagrange tensor. Cracks, dislocations, and discontinuities can also obstruct a single-valued smooth displacement description.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The nine derivatives <i>∂ u<sub>i</sub>/∂ x<sub>j</sub></i> are not nine strain components. They contain both deformation and rotation. Nor is tensor shear <i>e<sub>xy</sub></i> numerically identical to the engineering shear angle; the latter is twice as large in the small-angle convention.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Strain gauges, digital image correlation, photoelastic models, seismology, and finite-element calculations all reconstruct or approximate this local symmetric field before a material law is applied.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-39T-05-12.webp\" alt=\"Strain Tensor · the symmetric strain tensor separates stretch, compression, and shear\"></button><figcaption>A displacement gradient separates into symmetric strain and antisymmetric rigid rotation.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Near one point a measured displacement in Cartesian coordinates is <span class=\"fl-inline\">u_x=0.002x+0.004y</span>, <span class=\"fl-inline\">u_y=-0.002x-0.001y</span> and <span class=\"fl-inline\">u_z=-0.001z</span>. Does a small marked cube keep its shape or volume?</p><p>The three diagonal derivatives give edge strains of <span class=\"fl-inline\">0.002,-0.001,-0.001</span>. Their sum is zero, so to first order the volume is unchanged. The mixed derivatives must be averaged to isolate the shear strain.</p><span class=\"fl-display\">e_{xy}=\\tfrac12(0.004-0.002)=0.001.</span><p>The angle between the original <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">y</span> edges decreases by approximately <span class=\"fl-inline\">2e_{xy}=0.002</span> radians. Both the unequal edge changes and the altered angle distort the cube. The other half of the displacement gradient, its antisymmetric part, describes a local rotation.</p>",
    "heading": "Worked example - Distinguishing distortion from a volume change",
    "kind": "example"
   },
   {
    "body": "<p>Add the displacement <span class=\"fl-inline\">(-0.003y,0.003x,0)</span> to the measured field. What changes in the strain and in the local rotation?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The added cross derivatives are equal and opposite, so they cancel in the strain. All three added diagonal derivatives also vanish. The added motion is a small positive rotation through 0.003 radians about <span class=\"fl-inline\">z</span>, canceling the original local rotation to first order.</p>"
   },
   {
    "heading": "Worked example - Reconstructing strain from three gauges",
    "kind": "example",
    "body": "<p>Three short strain gauges lie at <span class=\"fl-inline\">0^\\circ</span>, <span class=\"fl-inline\">45^\\circ</span> and <span class=\"fl-inline\">90^\\circ</span> to the <span class=\"fl-inline\">x</span> axis. Their fractional length changes in units of <span class=\"fl-inline\">10^{-6}</span> are <span class=\"fl-inline\">400</span>, <span class=\"fl-inline\">250</span> and <span class=\"fl-inline\">-100</span>. Find the in-plane shear and the reading of a gauge at <span class=\"fl-inline\">-45^\\circ</span>.</p><p><b>Solution.</b> The first and third readings are <span class=\"fl-inline\">e_{xx}</span> and <span class=\"fl-inline\">e_{yy}</span>. For a gauge at angle <span class=\"fl-inline\">\\theta</span>, substitute <span class=\"fl-inline\">\\mathbf n=(\\cos\\theta,\\sin\\theta)</span> into the directional strain.</p><span class=\"fl-display\">\\varepsilon_\\theta=e_{xx}\\cos^2\\theta+e_{yy}\\sin^2\\theta+e_{xy}\\sin2\\theta.</span><p>At <span class=\"fl-inline\">45^\\circ</span> the first two terms average to <span class=\"fl-inline\">150</span> in the stated units. The excess of <span class=\"fl-inline\">250</span> over <span class=\"fl-inline\">150</span> measures the tensor shear.</p><span class=\"fl-display\">e_{xy}=100\\times10^{-6},\\qquad \\gamma_{xy}=200\\times10^{-6}\\ \\mathrm{rad}.</span><p>Turning to <span class=\"fl-inline\">-45^\\circ</span> keeps the two squared projections and reverses the mixed term. The fourth gauge reads <span class=\"fl-inline\">(150-100)\\times10^{-6}=50\\times10^{-6}</span>, a small extension.</p>"
   },
   {
    "heading": "Self-check · A missing reading",
    "kind": "check",
    "body": "<p>Suppose the two diagonal gauges at <span class=\"fl-inline\">45^\\circ</span> and <span class=\"fl-inline\">-45^\\circ</span> read <span class=\"fl-inline\">250</span> and <span class=\"fl-inline\">50</span> in the same units, and the gauge at <span class=\"fl-inline\">0^\\circ</span> reads <span class=\"fl-inline\">400</span>. Can you recover the <span class=\"fl-inline\">90^\\circ</span> reading without first calculating the shear?</p>",
    "answer": "<p>Yes. The mixed terms cancel when the two diagonal readings are added. Their sum is the in-plane trace, which is also the sum along the two original axes.</p><span class=\"fl-display\">\\varepsilon_{90^\\circ}=(250+50-400)\\times10^{-6}=-100\\times10^{-6}.</span><p>A negative result indicates shortening along <span class=\"fl-inline\">y</span>, even though both diagonals stretch.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The tensor of elasticity",
  "page": 5,
  "groups": [
   {
    "body": "<p>How does a linearly elastic solid convert the six local strain components into six stress components, and how do energy and symmetry reduce the apparent number of material constants?</p>"
   },
   {
    "body": "<p>For a homogeneous linear elastic material, write <i>σ<sub>ij</sub>=C<sub>ijkl</sub>e<sub>kl</sub></i>. Balance of angular momentum makes the ordinary Cauchy stress symmetric. The symmetric strain removes antisymmetric input components. If stress derives reversibly from a quadratic strain-energy density, interchange of the two strain pairs also leaves the stiffness unchanged. These assumptions describe small, isothermal, rate-independent elasticity about a stable reference state.</p><span class=\"fl-display\">\\sigma _{ij}=C_{ijkl}e_{kl},\\quad W=\\frac12 C_{ijkl}e_{ij}e_{kl},\\quad C_{ijkl}=C_{jikl}=C_{ijlk}=C_{klij}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>There are nine possible ordered index pairs in three dimensions. Stress symmetry and the use of symmetric strain leave six independent components for each. In the map between them, <span class=\"fl-inline\">C_{ijkl}=C_{jikl}=C_{ijlk}</span> reduces the count from <span class=\"fl-inline\">81</span> to <span class=\"fl-inline\">36</span>.</p><p>When the stresses derive from one energy density, equality of its mixed second derivatives gives <span class=\"fl-inline\">C_{ijkl}=C_{klij}</span>. A symmetric six-by-six array has <span class=\"fl-inline\">6+15=21</span> independent entries. Cubic symmetry leaves three. Complete rotational invariance leaves just two Lamé constants.</p><span class=\"fl-display\">\\sigma_{ij}=2\\mu e_{ij}+\\lambda e_{kk}\\delta_{ij}</span><p>To test energy positivity, put <span class=\"fl-inline\">\\theta=e_{kk}</span> and subtract the isotropic expansion from the strain. Write <span class=\"fl-inline\">e'_{ij}=e_{ij}-\\theta\\delta_{ij}/3</span>. Its trace is zero, so the cross term vanishes when the energy is expanded.</p><span class=\"fl-display\">W=\\mu e_{ij}e_{ij}+\\frac{\\lambda}{2}\\theta^2</span><span class=\"fl-display\">=\\mu e'_{ij}e'_{ij}+\\frac12\\left(\\lambda+\\frac{2\\mu}{3}\\right)\\theta^2</span><p>A pure distortion tests <span class=\"fl-inline\">\\mu&gt;0</span> and a pure dilation tests <span class=\"fl-inline\">K=\\lambda+2\\mu/3&gt;0</span>. Both conditions are necessary for strictly positive energy at every nonzero strain.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The shear modulus <i>μ</i> penalizes traceless distortion, while the bulk modulus <i>K=λ+2μ/3</i> penalizes volume change. Young's modulus and Poisson's ratio are alternative combinations measured in a uniaxial test. Cubic crystals can still be directionally elastic because three constants do not generally satisfy the extra isotropic relation. A fourth-rank tensor is the natural linear map between two symmetric second-rank tensors.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>A hydrostatic strain <i>e<sub>ij</sub>=εδ<sub>ij</sub></i> produces hydrostatic stress <i>3Kεδ<sub>ij</sub></i>. A pure shear with zero trace produces <i>σ<sub>xy</sub>=2μ e<sub>xy</sub>=μγ<sub>xy</sub></i>. The energy is unchanged under swapping the two strain factors. Units of every <i>C<sub>ijkl</sub></i>, <i>λ</i>, <i>μ</i>, <i>K</i>, and <i>Y</i> are pascals.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Plasticity, damage, viscoelasticity, temperature change, residual stress, and finite deformation require additional variables or nonlinear laws. Major symmetry can fail in active, nonconservative, or specially coupled media. Even in ordinary crystals the components depend on the chosen axes while the tensor relation remains coordinate independent.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Isotropy does not mean a solid has one elastic constant. It needs two because volume change and shape change are independent modes. Conversely, a symmetric <i>6</i> by <i>6</i> stiffness table does not automatically describe every real material response; it presumes a recoverable quadratic energy.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Once measured, the stiffness tensor predicts multiaxial stress, acoustic speeds, energy storage, anisotropic deformation, and which specimen orientations are stiffest or most compliant.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-39T-07-14.webp\" alt=\"Elasticity Tensor · the symmetric strain tensor separates stretch, compression, and shear\"></button><figcaption>The fourth-rank stiffness maps six strains to six stresses, with energy and symmetry reducing its components.</figcaption></figure><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-39T-07-15.webp\" alt=\"Isotropic Moduli · stress · strain · slope measures stiffness; unloading reveals whether deformation is elastic\"></button><figcaption>Two independent isotropic moduli connect Lamé, bulk, shear, Young, and Poisson descriptions.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Suppose a report gives <span class=\"fl-inline\">\\sigma_x=Ae_x+Be_y</span> and <span class=\"fl-inline\">\\sigma_y=Ce_x+De_y</span> for two independently controlled normal strains. How can two different loading paths test whether a reversible strain energy exists?</p><p>First raise <span class=\"fl-inline\">e_x</span> from zero to <span class=\"fl-inline\">a</span> at <span class=\"fl-inline\">e_y=0</span>, then raise <span class=\"fl-inline\">e_y</span> to <span class=\"fl-inline\">b</span> at fixed <span class=\"fl-inline\">e_x=a</span>. The work per volume is the integral of each stress against its own strain increment.</p><span class=\"fl-display\">W_{xy}=\\tfrac12Aa^2+Cab+\\tfrac12Db^2.</span><p>Starting with the <span class=\"fl-inline\">y</span> strain instead gives</p><span class=\"fl-display\">W_{yx}=\\tfrac12Db^2+Bab+\\tfrac12Aa^2.</span><p>A single energy at the final strain requires <span class=\"fl-inline\">B=C</span>. This is a concrete instance of the symmetry that exchanges the two index pairs of the elastic tensor. It still allows <span class=\"fl-inline\">A</span> and <span class=\"fl-inline\">D</span> to differ in an anisotropic solid.</p>",
    "heading": "Worked example - Testing whether measured stiffnesses can store elastic energy",
    "kind": "example"
   },
   {
    "body": "<p>If <span class=\"fl-inline\">C-B=2.0</span> GPa and <span class=\"fl-inline\">a=b=0.001</span>, what work density would the two paths disagree by? What should be checked?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The difference is <span class=\"fl-inline\">(C-B)ab=2000\\,\\mathrm{J/m^3}</span>. Check the calibration and definitions of the measured components. If the difference persists, the assumed model of a passive reversible solid with stresses determined by this strain alone needs reconsideration.</p>"
   },
   {
    "heading": "Self-check · Is a negative Lamé constant fatal?",
    "kind": "check",
    "body": "<p>Two isotropic elastic models have <span class=\"fl-inline\">\\mu=30\\,\\mathrm{GPa}</span>. One has <span class=\"fl-inline\">\\lambda=-10\\,\\mathrm{GPa}</span> and the other <span class=\"fl-inline\">\\lambda=-24\\,\\mathrm{GPa}</span>. Test stability. Which deformation best exposes the problem?</p>",
    "answer": "<p>The bulk moduli are <span class=\"fl-inline\">10\\,\\mathrm{GPa}</span> and <span class=\"fl-inline\">-4\\,\\mathrm{GPa}</span>. Both models resist pure shear. A uniform dilation with <span class=\"fl-inline\">\\theta=0.003</span> gives</p><span class=\"fl-display\">W=\\tfrac12K\\theta^2=\\begin{cases}45\\,000\\,\\mathrm{J/m^3}&amp;\\text{first model},\\\\-18\\,000\\,\\mathrm{J/m^3}&amp;\\text{second model}.\\end{cases}</span><p>Only the first has a stable reference state. A negative <span class=\"fl-inline\">\\lambda</span> alone does not decide the sign of the dilation energy.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "The motions in an elastic body",
  "page": 7,
  "groups": [
   {
    "body": "<p>How do displacement, strain, stress, and momentum balance combine into equations for static deformation and two distinct kinds of elastic waves?</p>"
   },
   {
    "body": "<p>Consider a small material volume of density <i>ρ</i>. Surface traction on a plane with unit normal <i>n<sub>j</sub></i> is <i>t<sub>i</sub>=σ<sub>ij</sub>n<sub>j</sub></i>, and a body-force density is <i>b<sub>i</sub></i>. Applying the divergence theorem to surface forces gives local momentum balance. For a uniform isotropic solid with small motion, insert the Lamé law and the symmetric strain definition.</p><span class=\"fl-display\">\\rho \\frac{\\partial ^2\\mathbf u}{\\partial t^2}=(\\lambda +\\mu )\\nabla (\\nabla \\cdot \\mathbf u)+\\mu \\nabla ^2\\mathbf u+\\mathbf b,\\quad c_L=\\sqrt{\\frac{\\lambda +2\\mu }{\\rho }},\\quad c_T=\\sqrt{\\frac\\mu \\rho }</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Start with <span class=\"fl-inline\">\\rho\\ddot u_i=\\partial_j\\sigma_{ij}+b_i</span>. Write <span class=\"fl-inline\">2e_{ij}=\\partial_i u_j+\\partial_j u_i</span> and use constant Lamé coefficients. The divergence of the stress has two contributions.</p><span class=\"fl-display\">\\partial_j\\sigma_{ij}=\\mu(\\partial_i\\partial_j u_j+\\nabla^2u_i)+\\lambda\\partial_i\\partial_j u_j</span><p>Collecting the terms gives the Navier–Cauchy equation. In a uniform bulk region with no body force, take the divergence and curl separately. Put <span class=\"fl-inline\">\\theta=\\nabla\\cdot\\mathbf u</span> and <span class=\"fl-inline\">\\boldsymbol\\omega=\\nabla\\times\\mathbf u</span>.</p><span class=\"fl-display\">\\rho\\ddot\\theta=(\\lambda+2\\mu)\\nabla^2\\theta,\\qquad \\rho\\ddot{\\boldsymbol\\omega}=\\mu\\nabla^2\\boldsymbol\\omega</span><p>The first equation gives <span class=\"fl-inline\">c_L^2=(K+4\\mu/3)/\\rho</span> for longitudinal plane waves. The gradient term drops out of the curl, giving <span class=\"fl-inline\">c_T^2=\\mu/\\rho</span> for transverse waves. At a boundary the specified displacement or traction can couple the polarizations.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Longitudinal waves move material parallel to propagation and change density. Transverse waves move it perpendicular to propagation and require shear rigidity, so an ordinary fluid has no static transverse sound speed. Since stability requires positive moduli, both speeds are real, and normally <i>c<sub>L</sub>&gt;c<sub>T</sub></i>. Static equilibrium is the zero-acceleration limit ∇ <i>·</i> <b><i>σ</i></b> <i>+</i> <b><i>b</i></b> <i>=0</i>. Energy minimization and local force balance are complementary formulations.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>A plane wave <b><i>u</i></b> <i>=</i> <b><i>U</i></b> <i>cos(</i> <b><i>k</i></b> <i>·</i> <b><i>x</i></b> <i>-ω t)</i> separates into <b><i>U</i></b> <i>parallel to</i> <b><i>k</i></b> and <b><i>U</i></b> <i>perpendicular to</i> <b><i>k</i></b>. Dimensions of modulus over density are speed squared. In the fluid limit <i>μ→0</i>, <i>c<sub>T</sub>→0</i> and <i>c<sub>L</sub>→√(K/ρ)</i>. Traction must be continuous across a perfectly bonded internal interface.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The simple speeds assume an infinite homogeneous isotropic medium. Crystals have direction-dependent modes; boundaries mix polarizations; attenuation requires viscosity or internal relaxation; large amplitudes introduce nonlinearity; and wavelengths near atomic spacing invalidate continuum elasticity.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The coefficient controlling longitudinal waves is not Young's modulus in a laterally constrained infinite medium, and it is not merely the bulk modulus. Shear resistance also contributes because a plane compressional wave includes deviatoric strain.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Earthquake <i>P</i>- and <i>S</i>-waves, ultrasonic testing, acoustic microscopy, resonators, and numerical structural dynamics infer material properties from propagation and reflection of these modes.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-39T-09-13.webp\" alt=\"Elastic Waves · elastic disturbances propagate as longitudinal or transverse waves\"></button><figcaption>Divergence-free and curl-free displacement parts propagate as transverse and longitudinal elastic waves.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A disturbance in a homogeneous solid launches a longitudinal pulse at 6.0 km/s and a transverse pulse at 3.5 km/s. Both travel directly to a receiver. The slower pulse arrives 5.0 s later. Can the distance be obtained without knowing the launch time?</p><p>Write each arrival as the common launch time plus distance divided by speed. Subtract the earlier arrival from the later one to eliminate the unknown time.</p><span class=\"fl-display\">\\begin{aligned}\\Delta t&amp;=d\\left(\\frac1{c_T}-\\frac1{c_L}\\right),\\\\d&amp;=\\frac{5.0}{1/3.5-1/6.0}\\,\\mathrm{km}=42\\,\\mathrm{km}.\\end{aligned}</span><p>The transit times are 7.0 s and 12 s. Their difference checks the observation. Real layered media can bend the paths differently, in which case each transit time has to be integrated along its own ray.</p>",
    "heading": "Worked example - Using two pulse arrivals to find a distance",
    "kind": "example"
   },
   {
    "body": "<p>Would one reliable distance locate the source uniquely in three dimensions? What additional information could help?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>One distance constrains the source to a sphere centered on the receiver. Independent distances from other receivers reduce that set. Three spheres can still intersect in two points, so another receiver or knowledge of which side of a plane contains the source can resolve the ambiguity.</p>"
   },
   {
    "heading": "Worked Example · Recover elastic moduli from pulse speeds",
    "kind": "example",
    "body": "<p>Use <span class=\"fl-inline\">c_L=6.0\\,\\mathrm{km/s}</span> and <span class=\"fl-inline\">c_T=3.5\\,\\mathrm{km/s}</span> from the arrival-time example. If the uniform isotropic medium has density <span class=\"fl-inline\">2700\\,\\mathrm{kg/m^3}</span>, estimate <span class=\"fl-inline\">\\mu</span>, <span class=\"fl-inline\">\\lambda</span> and <span class=\"fl-inline\">K</span>.</p><p><b>Solution.</b> Convert the speeds to meters per second. The shear pulse isolates <span class=\"fl-inline\">\\mu</span>, while the longitudinal pulse determines a combination of moduli.</p><span class=\"fl-display\">\\mu=\\rho c_T^2=33.075\\,\\mathrm{GPa},\\qquad \\lambda+2\\mu=\\rho c_L^2=97.2\\,\\mathrm{GPa}</span><span class=\"fl-display\">\\lambda=31.05\\,\\mathrm{GPa},\\qquad K=\\rho(c_L^2-\\tfrac43c_T^2)=53.1\\,\\mathrm{GPa}</span><p>The extra digits keep the subtraction visible. At the precision of the measured speeds these are about <span class=\"fl-inline\">33</span>, <span class=\"fl-inline\">31</span> and <span class=\"fl-inline\">53\\,\\mathrm{GPa}</span>. Replacing the bulk modulus by <span class=\"fl-inline\">\\rho c_L^2</span> would include the shear stiffness as well.</p>"
   },
   {
    "heading": "Self-check · Test a pair of arrival speeds before fitting",
    "kind": "check",
    "body": "<p>A different report gives <span class=\"fl-inline\">c_L=4.0\\,\\mathrm{km/s}</span> and <span class=\"fl-inline\">c_T=3.8\\,\\mathrm{km/s}</span>. Could a stable homogeneous isotropic elastic medium have these two bulk speeds? Is the fact that the longitudinal pulse arrives first sufficient?</p>",
    "answer": "<p>Positive <span class=\"fl-inline\">K</span> with positive density requires</p><span class=\"fl-display\">\\frac{c_L}{c_T}&gt;\\sqrt{\\frac43}\\simeq1.155.</span><p>Here the ratio is only <span class=\"fl-inline\">4.0/3.8\\simeq1.053</span>. The inferred bulk modulus would be negative. Check whether the arrivals followed the same path and whether bulk isotropic wave speeds describe both modes.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Nonelastic behavior",
  "page": 9,
  "groups": [
   {
    "body": "<p>What observable departures from reversible proportional stress-strain behavior reveal yielding, fracture, hysteresis, creep, and delayed recovery?</p>"
   },
   {
    "body": "<p>A loading test traces stress against strain and time. The initial slope may be elastic, but real materials can yield, harden, soften, relax, creep, fracture, or remember deformation. A minimal viscoelastic picture combines springs that store energy with dashpots that dissipate it. Failure can be governed by tensile stress, shear stress, defects, loading rate, temperature, and stress concentration.</p><p>Let <span class=\"fl-inline\">e</span> be the axial strain, <span class=\"fl-inline\">Y</span> the spring modulus and <span class=\"fl-inline\">\\eta</span> the dashpot viscosity. The first equation below describes the Maxwell model. The second gives the mechanical energy dissipated per volume for a passive specimen in a cycle that returns all internal variables to their initial values.</p><span class=\"fl-display\">\\sigma +\\tau _R\\frac{d\\sigma }{dt}=\\eta \\frac{de}{dt},\\quad E_\\mathrm{diss}=\\oint\\sigma \\,de\\ge0</span><p>If some energy remains stored in a changed internal state, the net mechanical work also includes that change.</p>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>In series</b>, the Maxwell spring and dashpot carry the same stress. Their extensions add. The spring strain is <span class=\"fl-inline\">\\sigma/Y</span> and the rate of viscous strain is <span class=\"fl-inline\">\\sigma/\\eta</span>, so</p><span class=\"fl-display\">\\dot e=\\frac{\\dot\\sigma}{Y}+\\frac{\\sigma}{\\eta},\\qquad \\tau_R=\\frac{\\eta}{Y}.</span><p>During a hold at fixed total strain, the dashpot can keep extending while the spring shortens. Setting <span class=\"fl-inline\">\\dot e=0</span> gives stress relaxation, <span class=\"fl-inline\">\\sigma(t)=\\sigma(0^+)e^{-t/\\tau_R}</span>.</p><p><b>In parallel</b>, both parts of a Kelvin–Voigt element have the same strain and their stresses add.</p><span class=\"fl-display\">\\sigma=Y e+\\eta\\dot e.</span><p>After a constant stress is applied, subtract the equilibrium strain <span class=\"fl-inline\">\\sigma/Y</span>. The difference decays with time constant <span class=\"fl-inline\">\\eta/Y</span>, so creep approaches a finite extension. On unloading the same mechanism returns the strain to zero. Plastic strain, by contrast, remains after all recoverable deformation has ended.</p>",
    "heading": "How the connections set the time response"
   },
   {
    "body": "<p>Brittle materials can fail with little plastic strain; ductile materials can absorb energy through substantial irreversible deformation. A twisted brittle rod experiences principal tensile directions near forty-five degrees to the axis, helping explain a helical fracture surface. Time dependence is not inertia by default: molecular rearrangement and internal viscous flow can delay recovery for seconds or hours. Heating often changes these rates dramatically.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>The initial elastic unloading slope need not point back to zero strain after plastic deformation. A hysteresis-loop area has units of energy density. Stress relaxation means declining stress at fixed strain; creep means increasing strain at fixed stress. A stress concentration can make local failure occur while nominal average stress remains modest.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The displayed one-dimensional models illustrate mechanisms but do not capture multiaxial plasticity, damage evolution, fatigue, fracture mechanics, or complex polymer spectra. Failure criteria must be calibrated for material, environment, flaw population, and loading history.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A curved stress–strain relation can describe a fully recoverable nonlinear spring. A delay can also be reversible in the sense of eventual shape recovery, even though the dashpot dissipates energy. To test for a permanent set, follow the unloaded strain long enough to distinguish a persistent offset from slow recovery.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Creep-resistant turbines, polymer seals, earthquake damping, metal forming, bone mechanics, packaging films, and safe brittle structures all require a model beyond ideal Hooke law.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-39T-11-14.webp\" alt=\"Nonelastic Curve · stress · strain · slope measures stiffness; unloading reveals whether deformation is elastic\"></button><figcaption>Loading, unloading, yield, hysteresis, creep, relaxation, and fracture occupy distinct response regimes.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A wire 1.5 m long reaches an engineering strain of 0.0060 under a tensile stress of 240 MPa. On unloading, the curve follows a straight line with slope 200 GPa until the stress is zero. How much extension disappears and how much remains?</p><p>The recoverable strain equals the stress drop divided by the unloading slope. It need not equal the full strain attained during loading.</p><span class=\"fl-display\">\\begin{aligned}e_{\\rm rec}&amp;=\\frac{240\\times10^6}{200\\times10^9}=0.0012,\\\\e_{\\rm rem}&amp;=0.0060-0.0012=0.0048.\\end{aligned}</span><p>Of the original 9.0 mm extension, 1.8 mm disappears and 7.2 mm remains. If that extension persists after waiting, the wire has a permanent set. Time-dependent recovery would call for a more detailed description.</p>",
    "heading": "Worked example - Reading a permanent set from an unloading curve",
    "kind": "example"
   },
   {
    "body": "<p>Can the energy returned on unloading be calculated from the data? Can the total dissipated energy be found as well?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The triangular unloading area is <span class=\"fl-inline\">\\tfrac12(240\\,\\mathrm{MPa})(0.0012)=144\\,\\mathrm{kJ/m^3}</span>. The loading curve is needed to determine the work supplied. Separating dissipation from changes of internal stored energy may require additional measurements after plastic deformation.</p>"
   },
   {
    "heading": "Worked example · Releasing a finite stress pulse",
    "kind": "example",
    "body": "<p>Two initially relaxed elements have <span class=\"fl-inline\">Y=1.00\\,\\mathrm{GPa}</span> and <span class=\"fl-inline\">\\eta=2.00\\,\\mathrm{GPa\\,s}</span>. One has a spring and dashpot in series and the other has them in parallel. Apply <span class=\"fl-inline\">\\sigma_0=2.00\\,\\mathrm{MPa}</span> for <span class=\"fl-inline\">T=(\\eta/Y)\\ln2</span> and release it. Which element has the larger strain just after release, and which eventually recovers? Ignore inertia.</p><p><b>Solution.</b> The elastic strain scale is <span class=\"fl-inline\">e_0=\\sigma_0/Y=0.00200</span>. The duration is about <span class=\"fl-inline\">1.39\\,\\mathrm s</span>, chosen so the decay factor over the pulse is exactly one half.</p><p><b>Series connection.</b> The spring takes an immediate strain <span class=\"fl-inline\">e_0</span>. While the stress is held the dashpot adds strain at <span class=\"fl-inline\">0.00100\\,\\mathrm{s^{-1}}</span>. Removing the stress releases only the spring strain.</p><span class=\"fl-display\">\\begin{aligned}e_M(T^-)&amp;=e_0(1+\\ln2),\\\\e_M(T^+)&amp;=e_0\\ln2\\simeq0.00139.\\end{aligned}</span><p>The unloaded dashpot now has zero strain rate. Its accumulated extension remains.</p><p><b>Parallel connection.</b> The dashpot prevents a jump in strain under either finite stress step. The strain at release is half the static value. Afterward the spring drives the return through the dashpot.</p><span class=\"fl-display\">\\begin{aligned}e_V(T^\\pm)&amp;=e_0(1-e^{-TY/\\eta})=0.00100,\\\\e_V(2T)&amp;=\\tfrac12e_V(T)=0.00050.\\end{aligned}</span><p>The series element has the larger residual strain just after release. The parallel element eventually recovers its whole length. Both have dissipated energy.</p>"
   },
   {
    "heading": "Self-check · Can a fully recovered specimen have dissipated work?",
    "kind": "check",
    "body": "<p>For the parallel element in the pulse example, how much work per volume has the source supplied by the release time? How much is still stored in the spring then, and where does it go during recovery?</p>",
    "answer": "<p>The parallel element reaches strain <span class=\"fl-inline\">e_V(T)=0.00100</span> at release. During loading the constant external stress multiplies the entire strain change. In the spring the stress grows linearly with strain. The two areas per unit volume are</p><span class=\"fl-display\">w_{\\rm in}=\\sigma_0 e_V(T)=2.00\\,\\mathrm{kJ/m^3},</span><span class=\"fl-display\">u_{\\rm spring}=\\tfrac12Y e_V(T)^2=0.50\\,\\mathrm{kJ/m^3}.</span><p>The dashpot has already dissipated <span class=\"fl-inline\">1.50\\,\\mathrm{kJ/m^3}</span>. After release the external stress is zero, so no work returns to the source. The remaining <span class=\"fl-inline\">0.50\\,\\mathrm{kJ/m^3}</span> is dissipated as the spring drives the dashpot back toward zero strain.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Calculating the elastic constants",
  "page": 11,
  "groups": [
   {
    "body": "<p>How can a microscopic interatomic-force model predict macroscopic stiffness, and what does disagreement reveal about the assumed forces?</p>"
   },
   {
    "body": "<p>Represent a cubic lattice near equilibrium by bonds with central harmonic spring constants. Apply a homogeneous small strain so a bond vector <b><i>R</i></b> changes by <i>e<sub>ij</sub>R<sub>j</sub></i>. To first order, the bond extension is the projection along its original direction. Sum one-half the spring constant times extension squared over bonds, avoid double counting, divide by cell volume, and compare with continuum strain energy.</p><span class=\"fl-display\">\\Delta\\ell=\\frac{R_i e_{ij}R_j}R,\\quad W=\\frac1{2V_c}\\sum_b k_b(\\Delta\\ell_b)^2=\\frac12 C_{ijkl}e_{ij}e_{kl}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>In a uniform affine strain the change of a bond vector is <span class=\"fl-inline\">e_{ij}R_j</span>. Taking its component along the unstrained bond direction gives <span class=\"fl-inline\">\\Delta\\ell=R_i e_{ij}R_j/R</span>. A bond on a coordinate axis samples only one normal strain. Diagonal bonds also sample shear.</p><p>For unstressed central springs, square the extension of each bond and divide the total energy by cell volume. Count each shared bond once.</p><span class=\"fl-display\">W=\\frac1{2V_c}\\sum_b\\frac{k_b}{R_b^2}R_{bi}R_{bj}R_{bk}R_{bl}\\,e_{ij}e_{kl}</span><p>The coefficient of <span class=\"fl-inline\">e_{ij}e_{kl}/2</span> is the stiffness tensor. Cubic symmetry leaves three independent constants in general. Here the four bond coordinates in each product can also be permuted freely. Interchanging <span class=\"fl-inline\">j</span> and <span class=\"fl-inline\">k</span> gives the additional Cauchy relation</p><span class=\"fl-display\">C_{1122}=C_{1212},\\qquad C_{12}=C_{44}.</span><p>Adding longer-range springs of the same type preserves the relation. Angular or many-body forces and internal relaxation can break it. The argument assumes the springs are unstressed in the reference state.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The calculation links atomic curvature of potential energy to macroscopic elastic constants. It also shows why symmetry predicts the form of a stiffness tensor more reliably than a crude force law predicts its numerical values. Elastic constants are second derivatives of energy about equilibrium; equilibrium bond length alone does not determine them. Measured violations of a model relation diagnose missing microscopic physics.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Every bond is counted once, energy density scales as strain squared, and the result has units <i>k/ℓ</i>, hence pascals. A rigid rotation changes no bond length. Cubic-axis permutations leave the energy unchanged. The continuum must be stable, so the resulting quadratic form must be positive for every nonzero strain.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Harmonic springs describe only small motion and ignore thermal expansion, anharmonicity, defects, internal basis relaxation, electron redistribution, and quantum effects. A lattice with a multi-atom basis can have internal displacements not captured by a homogeneous affine strain.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A successful fit of two moduli does not prove that real bonds are literal central springs. Different microscopic models can reproduce the same long-wavelength constants, while additional observables are required to distinguish them.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Atomistic calculations, density-functional perturbations, molecular dynamics, and lattice models all extract elastic tensors by the same energy-curvature principle, with increasingly realistic interatomic physics.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-39T-13-24.webp\" alt=\"Elastic Constants · stress · strain · slope measures stiffness; unloading reveals whether deformation is elastic\"></button><figcaption>Projected extensions of axial and diagonal lattice bonds generate quadratic continuum stiffness.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A square network consists of unstressed springs of length <span class=\"fl-inline\">a</span> along its horizontal and vertical edges, with freely rotating joints. Shear the top of each cell sideways by <span class=\"fl-inline\">\\gamma a</span> relative to its bottom. Does the network have a nonzero linear shear modulus?</p><p>Horizontal edges retain their length. Each vertical edge becomes a sloping segment of length <span class=\"fl-inline\">a\\sqrt{1+\\gamma^2}</span>. Its extension starts at second order in the shear.</p><span class=\"fl-display\">\\Delta\\ell\\simeq\\frac{a\\gamma^2}{2},\\qquad U_b\\simeq\\frac{ka^2\\gamma^4}{8}.</span><p>The elastic energy lacks a term proportional to <span class=\"fl-inline\">\\gamma^2</span>, so the linear shear modulus is zero. The network can resist axial extension while remaining very soft in shear. This prediction exposes what is missing from an edge-only spring model.</p>",
    "heading": "Worked example - A square lattice with no resistance to small shear",
    "kind": "example"
   },
   {
    "body": "<p>How would an unstressed spring along a rising diagonal change the leading power of the energy in <span class=\"fl-inline\">\\gamma</span>?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The diagonal has length <span class=\"fl-inline\">a\\sqrt{(1+\\gamma)^2+1}</span>. To first order its extension is <span class=\"fl-inline\">a\\gamma/\\sqrt2</span>, so its energy starts at <span class=\"fl-inline\">ka^2\\gamma^2/4</span>. A quadratic energy restores a finite linear shear stiffness for the imposed deformation.</p>"
   },
   {
    "heading": "Self-check · Add both diagonals without double counting",
    "kind": "check",
    "body": "<p>In the square network, place two identical unstressed diagonal springs of stiffness <span class=\"fl-inline\">k_d</span> inside every cell, crossing without a joint. Under the imposed shear <span class=\"fl-inline\">\\gamma</span>, one elongates and one shortens. Do their energies cancel? Find the linear shear modulus per unit area, defined by <span class=\"fl-inline\">U_{\\rm cell}/a^2=\\tfrac12G_{\\rm 2D}\\gamma^2</span> to leading order.</p>",
    "answer": "<p>The length changes are <span class=\"fl-inline\">\\pm a\\gamma/\\sqrt2</span> to first order. The signs disappear in the energy.</p><span class=\"fl-display\">U_{\\rm diag}=2\\left[\\tfrac12 k_d(a\\gamma/\\sqrt2)^2\\right]=\\tfrac12 k_d a^2\\gamma^2</span><p>The edge springs have no quadratic contribution for this shear. Both diagonals lie inside one cell, giving <span class=\"fl-inline\">G_{\\rm 2D}=k_d</span> in <span class=\"fl-inline\">\\mathrm{N/m}</span>. To quote an effective three-dimensional modulus in pascals would require a thickness.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 13,
  "groups": [
   {
    "body": "<p><b>Problem.</b> The displacement is <span class=\"fl-inline\">\\mathbf u=(\\alpha x,-\\nu\\alpha y,-\\nu\\alpha z)</span>. Find the infinitesimal strain and fractional volume change.</p><p><b>Solution.</b> Each component depends only on its own coordinate. The gradient is diagonal and already symmetric, so</p><span class=\"fl-display\">e=\\operatorname{diag}(\\alpha,-\\nu\\alpha,-\\nu\\alpha),\\qquad \\frac{\\Delta V}{V}\\simeq\\operatorname{tr}e=\\alpha(1-2\\nu).</span><p>There is no shear.</p><p><b>Check.</b> Directly multiplying the three length factors gives <span class=\"fl-inline\">(1+\\alpha)(1-\\nu\\alpha)^2=1+\\alpha(1-2\\nu)+O(\\alpha^2)</span>. The first-order volume change vanishes at <span class=\"fl-inline\">\\nu=1/2</span>.</p>",
    "heading": "Worked Example 1 - Uniaxial strain",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Compare simple shear <span class=\"fl-inline\">\\mathbf u=(\\gamma y,0)</span> with <span class=\"fl-inline\">\\mathbf u=(\\Omega y,-\\Omega x)</span>. Separate strain from rotation.</p><p><b>Solution.</b> Write <span class=\"fl-inline\">A_{ij}=\\partial_j u_i</span>, <span class=\"fl-inline\">e=(A+A^{\\mathsf T})/2</span> and <span class=\"fl-inline\">\\omega=(A-A^{\\mathsf T})/2</span>. In the two cases the gradients are</p><span class=\"fl-display\">A_{\\rm shear}=\\begin{pmatrix}0&amp;\\gamma\\\\0&amp;0\\end{pmatrix},\\qquad A_{\\rm rot}=\\begin{pmatrix}0&amp;\\Omega\\\\-\\Omega&amp;0\\end{pmatrix}.</span><p>The shear has <span class=\"fl-inline\">e_{xy}=\\omega_{xy}=\\gamma/2</span>. The second has <span class=\"fl-inline\">\\omega_{xy}=\\Omega</span> and zero infinitesimal strain.</p><p><b>Check.</b> For a separation <span class=\"fl-inline\">\\mathbf r</span>, its first-order squared-length change is <span class=\"fl-inline\">2\\mathbf r^{\\mathsf T}e\\mathbf r</span>. For finite rotations use the full strain <span class=\"fl-inline\">(F^{\\mathsf T}F-I)/2</span> with <span class=\"fl-inline\">F=I+A</span>. It vanishes exactly when <span class=\"fl-inline\">F</span> is a rotation.</p>",
    "heading": "Worked Example 2 - Simple shear versus rotation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A planar strain has <span class=\"fl-inline\">e_{xx}=a</span>, <span class=\"fl-inline\">e_{yy}=-a</span> and <span class=\"fl-inline\">e_{xy}=e_{yx}=b</span>. Find the principal strains and axes.</p><p><b>Solution.</b> Setting the determinant of <span class=\"fl-inline\">e-\\lambda I</span> to zero gives</p><span class=\"fl-display\">(a-\\lambda)(-a-\\lambda)-b^2=0,\\qquad \\lambda_\\pm=\\pm\\sqrt{a^2+b^2}.</span><p>For a unit direction at angle <span class=\"fl-inline\">\\theta</span> the normal strain is <span class=\"fl-inline\">a\\cos2\\theta+b\\sin2\\theta</span>. It is largest when <span class=\"fl-inline\">(\\cos2\\theta,\\sin2\\theta)</span> points along <span class=\"fl-inline\">(a,b)</span>.</p><p><b>Check.</b> Thus <span class=\"fl-inline\">2\\theta=\\operatorname{atan2}(b,a)</span> for the positive principal strain when <span class=\"fl-inline\">(a,b)\\ne(0,0)</span>. The perpendicular axis has the opposite strain, giving zero trace. If both vanish every direction is principal.</p>",
    "heading": "Worked Example 3 - Principal strains",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An isotropic solid undergoes strain <span class=\"fl-inline\">e_{ij}=\\varepsilon\\delta_{ij}</span>. Find the stress using a tension-positive convention.</p><p><b>Solution.</b> The three equal diagonal entries give <span class=\"fl-inline\">\\operatorname{tr}e=3\\varepsilon</span>. Insert this into the isotropic strain law.</p><span class=\"fl-display\">\\sigma_{ij}=\\lambda(\\operatorname{tr}e)\\delta_{ij}+2\\mu e_{ij}=(3\\lambda+2\\mu)\\varepsilon\\delta_{ij}.</span><p>Since <span class=\"fl-inline\">K=\\lambda+2\\mu/3</span>, every normal stress equals <span class=\"fl-inline\">3K\\varepsilon</span> and every shear stress vanishes.</p><p><b>Check.</b> In compression <span class=\"fl-inline\">\\varepsilon&lt;0</span>. The positive pressure is <span class=\"fl-inline\">p=-3K\\varepsilon=-K\\Delta V/V</span> to first order.</p>",
    "heading": "Worked Example 4 - Hydrostatic response",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An isotropic block undergoes a small engineering shear <span class=\"fl-inline\">\\gamma</span>. Find the elastic energy density and relate it to torsion.</p><p><b>Solution.</b> The only nonzero strain entries are <span class=\"fl-inline\">e_{xy}=e_{yx}=\\gamma/2</span>. The trace is zero, and the sum in the energy counts both entries.</p><span class=\"fl-display\">W=\\mu\\sum_{ij}e_{ij}^2=\\mu\\left[\\left(\\frac\\gamma2\\right)^2+\\left(\\frac\\gamma2\\right)^2\\right]=\\frac12\\mu\\gamma^2.</span><p>Differentiation gives the shear stress <span class=\"fl-inline\">\\tau=\\mu\\gamma</span>.</p><p><b>Extension.</b> A circular shaft twisted by <span class=\"fl-inline\">\\phi</span> over length <span class=\"fl-inline\">L</span> has <span class=\"fl-inline\">\\gamma=r\\phi/L</span>. Integrating <span class=\"fl-inline\">W</span> gives <span class=\"fl-inline\">U=\\mu J_p\\phi^2/(2L)</span> and torque <span class=\"fl-inline\">dU/d\\phi=\\mu J_p\\phi/L</span>.</p>",
    "heading": "Worked Example 5 - Pure shear energy",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Use a uniaxial test with Young’s modulus <span class=\"fl-inline\">Y</span> and Poisson ratio <span class=\"fl-inline\">\\nu</span> to determine <span class=\"fl-inline\">\\mu</span> and <span class=\"fl-inline\">K</span> for an isotropic solid.</p><p><b>Solution.</b> If the axial strain is <span class=\"fl-inline\">e</span>, the transverse strains are <span class=\"fl-inline\">-\\nu e</span>. The axial and transverse stresses are <span class=\"fl-inline\">Ye</span> and zero. Taking their difference removes the Lamé trace term, and summing all three normal stresses isolates the bulk response.</p><span class=\"fl-display\">Ye=2\\mu(1+\\nu)e,\\qquad Ye=3K(1-2\\nu)e.</span><span class=\"fl-display\">\\mu=\\frac{Y}{2(1+\\nu)},\\qquad K=\\frac{Y}{3(1-2\\nu)}.</span><p><b>Check.</b> For <span class=\"fl-inline\">Y&gt;0</span> both moduli are positive when <span class=\"fl-inline\">-1&lt;\\nu&lt;1/2</span>. As <span class=\"fl-inline\">\\nu\\to1/2</span> at fixed <span class=\"fl-inline\">Y</span>, <span class=\"fl-inline\">\\mu</span> tends to <span class=\"fl-inline\">Y/3</span> and <span class=\"fl-inline\">K</span> grows without bound.</p>",
    "heading": "Worked Example 6 - Convert elastic moduli",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A solid has <span class=\"fl-inline\">\\lambda=40\\,\\mathrm{GPa}</span>, <span class=\"fl-inline\">\\mu=30\\,\\mathrm{GPa}</span> and <span class=\"fl-inline\">\\rho=5000\\,\\mathrm{kg/m^3}</span>. Find its two bulk elastic wave speeds.</p><p><b>Solution.</b> The longitudinal mode uses <span class=\"fl-inline\">\\lambda+2\\mu=100\\,\\mathrm{GPa}</span>, while each transverse mode uses <span class=\"fl-inline\">\\mu</span>. Converting to pascals gives</p><span class=\"fl-display\">c_L=\\sqrt{\\frac{100\\times10^9}{5000}}\\,\\mathrm{m/s}\\simeq4470\\,\\mathrm{m/s}.</span><span class=\"fl-display\">c_T=\\sqrt{\\frac{30\\times10^9}{5000}}\\,\\mathrm{m/s}\\simeq2450\\,\\mathrm{m/s}.</span><p><b>Check.</b> Both are real and <span class=\"fl-inline\">c_L&gt;c_T</span>. In the ideal fluid limit <span class=\"fl-inline\">\\mu\\to0</span> at fixed bulk modulus, <span class=\"fl-inline\">c_T</span> vanishes and <span class=\"fl-inline\">c_L\\to\\sqrt{K/\\rho}</span>.</p>",
    "heading": "Worked Example 7 - Elastic wave speeds",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A plane wave propagates along <span class=\"fl-inline\">x</span> with displacement along <span class=\"fl-inline\">y</span>. Determine the mode and its speed.</p><p><b>Solution.</b> Put <span class=\"fl-inline\">\\mathbf u=U\\hat{\\mathbf y}e^{i(kx-\\omega t)}</span>. The divergence vanishes because <span class=\"fl-inline\">u_y</span> has no <span class=\"fl-inline\">y</span> dependence. The elastic wave equation reduces to</p><span class=\"fl-display\">-\\rho\\omega^2\\mathbf u=-\\mu k^2\\mathbf u,\\qquad c_T=\\frac{\\omega}{k}=\\sqrt{\\frac\\mu\\rho}.</span><p>The nonzero curl describes rotation of local material elements. There is no first-order density change.</p><p><b>Extension.</b> Rotate the displacement along <span class=\"fl-inline\">x</span>. The field now has nonzero divergence and zero curl, so the longitudinal term returns and <span class=\"fl-inline\">c_L=\\sqrt{(\\lambda+2\\mu)/\\rho}</span>.</p>",
    "heading": "Worked Example 8 - Plane-wave polarization",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A relaxed Maxwell element is suddenly extended to strain <span class=\"fl-inline\">e_0</span> and held there. Find the subsequent stress.</p><p><b>Solution.</b> The series dashpot cannot change its strain instantaneously under a finite stress, so the spring takes the initial extension and <span class=\"fl-inline\">\\sigma(0^+)=Ye_0</span>. After the step <span class=\"fl-inline\">\\dot e=0</span>.</p><span class=\"fl-display\">\\sigma+\\tau_R\\dot\\sigma=0,\\qquad \\sigma(t)=Ye_0e^{-t/\\tau_R},\\qquad \\tau_R=\\eta/Y.</span><p>After one relaxation time only <span class=\"fl-inline\">1/e</span> of the initial stress remains. The dashpot takes over the extension as the spring relaxes.</p><p><b>Check.</b> For a parallel Kelvin–Voigt element <span class=\"fl-inline\">\\sigma=Ye+\\eta\\dot e</span>. Once the strain is held fixed, the dashpot contributes zero and the spring maintains <span class=\"fl-inline\">Ye_0</span>. An ideal instantaneous step would also give an impulse during loading.</p>",
    "heading": "Worked Example 9 - Stress relaxation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> What does the area enclosed by a stress–strain cycle measure? Show one example of how the loss depends on frequency.</p><p><b>Solution.</b> Work per volume increments by <span class=\"fl-inline\">\\sigma\\,de</span>. In a steady closed cycle the stored energy returns to its initial value, so the net area <span class=\"fl-inline\">\\oint\\sigma\\,de</span> is the dissipated energy density. Its units are <span class=\"fl-inline\">\\mathrm{Pa}=\\mathrm{J/m^3}</span>.</p><p><b>Example.</b> For a Kelvin–Voigt solid driven with <span class=\"fl-inline\">e=e_0\\sin\\omega t</span>, the elastic term integrates to zero. The viscous work is</p><span class=\"fl-display\">\\frac{W_{\\rm loss}}{V}=\\eta\\int_0^{2\\pi/\\omega}\\dot e^{\\,2}\\,dt=\\pi\\eta\\omega e_0^2.</span><p>Here doubling the frequency doubles the loss per cycle at fixed strain amplitude. Other relaxation laws can give a different frequency dependence.</p>",
    "heading": "Worked Example 10 - Hysteresis loss",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Why can a brittle circular rod under torsion fracture on an inclined or helical surface?</p><p><b>Solution.</b> In local axial and circumferential coordinates the surface stress is pure shear. Its principal directions follow from</p><span class=\"fl-display\">\\begin{pmatrix}0&amp;\\tau\\\\\\tau&amp;0\\end{pmatrix}\\binom{1}{\\pm1}=\\pm\\tau\\binom{1}{\\pm1}.</span><p>For positive <span class=\"fl-inline\">\\tau</span> the tensile direction is the <span class=\"fl-inline\">+45^\\circ</span> diagonal, with an equal compression on the other diagonal. A tension-sensitive crack tends to open perpendicular to the tensile direction. Following this geometry around the rod can give a helical trace.</p><p><b>Check.</b> Reversing torque interchanges the diagonals. Ductile failure can follow planes of large shear, producing a more nearly transverse break.</p>",
    "heading": "Worked Example 11 - Brittle torsional fracture",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An unstressed bond of length <span class=\"fl-inline\">a</span> and spring constant <span class=\"fl-inline\">k</span> lies along <span class=\"fl-inline\">x</span>. Find its small-strain energy and compare with a bond along a face diagonal.</p><p><b>Solution.</b> For a unit bond direction <span class=\"fl-inline\">\\mathbf n</span>, the first-order length change is <span class=\"fl-inline\">a\\mathbf n^{\\mathsf T}e\\mathbf n</span>. Along <span class=\"fl-inline\">x</span> this gives</p><span class=\"fl-display\">\\Delta\\ell=ae_{xx},\\qquad U_b=\\tfrac12 k a^2e_{xx}^2.</span><p>A first-order displacement perpendicular to this bond does not change its length to first order.</p><p><b>Extension.</b> For a bond of the same length along <span class=\"fl-inline\">(\\hat{\\mathbf x}+\\hat{\\mathbf y})/\\sqrt2</span>, <span class=\"fl-inline\">\\Delta\\ell=a(e_{xx}+2e_{xy}+e_{yy})/2</span>. Under pure engineering shear <span class=\"fl-inline\">\\gamma=2e_{xy}</span>, the diagonal bond therefore stores <span class=\"fl-inline\">ka^2\\gamma^2/8</span> to leading order.</p>",
    "heading": "Worked Example 12 - Microscopic axial bond",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A cubic crystal violates the Cauchy relation predicted by an unstressed affine central-spring model. Does that rule out cubic symmetry?</p><p><b>Solution.</b> A bond’s energy is proportional to <span class=\"fl-inline\">(\\sum_{ij}n_i e_{ij}n_j)^2</span>. Each stiffness contribution therefore contains a product <span class=\"fl-inline\">n_i n_j n_k n_l</span>. Permuting these four factors leaves the product unchanged, so this model predicts</p><span class=\"fl-display\">C_{1122}=C_{1212},\\qquad C_{12}=C_{44}</span><p>in tensor and contracted notation respectively. Cubic symmetry alone allows three constants, <span class=\"fl-inline\">C_{11},C_{12},C_{44}</span>. A failed equality challenges the additional bond assumptions.</p><p><b>Check.</b> At zero external stress, test positive energy for shear, a volume-preserving stretch and uniform dilation using <span class=\"fl-inline\">C_{44}&gt;0</span>, <span class=\"fl-inline\">C_{11}-C_{12}&gt;0</span> and <span class=\"fl-inline\">C_{11}+2C_{12}&gt;0</span>. Measuring phonon dispersion can help discriminate angular, many-body or internal-relaxation effects. Adding more unstressed affine central springs alone retains the product symmetry.</p>",
    "heading": "Worked Example 13 - Central-force test",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A transparent model between crossed polarizers shows colored fringes near a notch. What stress information can calibrated fringes supply?</p><p><b>Solution.</b> Stress-induced birefringence causes two polarizations to accumulate different phases. For a thin plate under uniform plane stress through its thickness, a calibrated isochromatic fringe order <span class=\"fl-inline\">N</span> gives</p><span class=\"fl-display\">|\\sigma_1-\\sigma_2|=\\frac{N f_\\sigma}{h}.</span><p>Here <span class=\"fl-inline\">h</span> is thickness and <span class=\"fl-inline\">f_\\sigma</span> the material fringe value. Closely spaced orders indicate a rapid spatial change. Adding the same stress to both principal values leaves the difference unchanged, so the fringes alone cannot determine a single Cartesian component.</p><p><b>Check.</b> An unloaded isotropic model without residual stress should lose these fringes. Digital image correlation instead measures surface displacement, whose spatial derivatives can be compared with predicted strains.</p>",
    "heading": "Worked Example 14 - Photoelastic stress map",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why does a rigid translation create no strain?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Each point moves by the same constant vector. Neighboring points keep their separation, so every derivative <span class=\"fl-inline\">\\partial_j u_i</span> vanishes. Both strain and the local rotation tensor are zero.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why are there six independent small-strain components?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Symmetrizing the displacement gradient gives <span class=\"fl-inline\">e_{ij}=e_{ji}</span>. There are three normal strains and one independent shear component for each plane <span class=\"fl-inline\">xy,yz,zx</span>, making six in total.</p>"
   },
   {
    "body": "<p><b>Question.</b> What does the trace of strain measure?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The trace <span class=\"fl-inline\">e_{xx}+e_{yy}+e_{zz}</span> is the first-order fractional volume change. A pure shear can distort a small cube while leaving this trace zero.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why can a cubic crystal remain elastically anisotropic?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Cubic symmetry leaves <span class=\"fl-inline\">C_{11},C_{12},C_{44}</span> independent. Isotropy also requires <span class=\"fl-inline\">2C_{44}=C_{11}-C_{12}</span>. Without this relation, shear responses can differ between crystal orientations.</p>"
   },
   {
    "body": "<p><b>Question.</b> Which independent acoustic polarizations can propagate along a given direction in an isotropic three-dimensional solid?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> One displacement lies along the wave vector and two independent polarizations lie in the plane perpendicular to it. Isotropy makes the two transverse speeds identical at <span class=\"fl-inline\">\\sqrt{\\mu/\\rho}</span>. The longitudinal speed also involves compression.</p>"
   },
   {
    "body": "<p><b>Question.</b> What is the difference between creep and stress relaxation?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> For creep, hold stress fixed and observe strain over time. For stress relaxation, hold strain fixed and observe stress. A Maxwell element creeps linearly after its initial jump in the first test and relaxes exponentially in the second.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why can microscopic spring models be tested by elastic constants?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Stiffness coefficients are second derivatives of elastic energy density with respect to strain. A microscopic spring model predicts those derivatives and may link two otherwise independent coefficients. Measuring both can test the assumed bond forces.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 24,
  "groups": [
   {
    "body": "<p>Displacement is not strain; only spatial variation of displacement can deform a neighborhood. The full gradient is not strain because its antisymmetric part is rotation. Engineering shear is twice tensor shear. Isotropic elasticity has two constants, while cubic elasticity generally has three. The longitudinal modulus is <i>λ+2μ</i>, not simply <i>Y</i> or <i>K</i>. A fluid limit loses the transverse bulk mode. Nonlinearity, time dependence, and permanent deformation are different ideas. A central-spring equality is a testable consequence of a microscopic model, not a universal consequence of cubic symmetry. Boundary conditions and dissipative mechanisms belong to the physical system and cannot be discarded after writing the differential equation.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>A smooth displacement field produces local deformation through the symmetric gradient <i>e<sub>ij</sub></i>; its antisymmetric partner is rotation, and the trace gives volume strain. Linear stiffness is a fourth-rank tensor whose stress and strain symmetries reduce the general conservative case to twenty-one constants. Cubic symmetry leaves three, while isotropy leaves the two Lamé constants. Local momentum balance plus isotropic Hooke law yields the Navier-Cauchy equation, whose longitudinal and transverse parts travel at <i>√((λ+2μ)/ρ)</i> and <i>√(μ/ρ)</i>. Real materials depart from ideal elasticity through yielding, hysteresis, creep, relaxation, damage, and fracture. Microscopic spring calculations obtain stiffness from quadratic bond-energy changes; their additional relations reveal assumptions and can be falsified by measured constants.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">e_{ij}=\\frac12\\left(\\frac{\\partial u_i}{\\partial x_j}+\\frac{\\partial u_j}{\\partial x_i}\\right),\\quad\\omega _{ij}=\\frac12\\left(\\frac{\\partial u_i}{\\partial x_j}-\\frac{\\partial u_j}{\\partial x_i}\\right)</span>",
    "heading": "39-1 The tensor of strain"
   },
   {
    "body": "<span class=\"fl-display\">\\sigma _{ij}=C_{ijkl}e_{kl},\\quad W=\\frac12 C_{ijkl}e_{ij}e_{kl},\\quad C_{ijkl}=C_{jikl}=C_{ijlk}=C_{klij}</span>",
    "heading": "39-2 The tensor of elasticity"
   },
   {
    "body": "<span class=\"fl-display\">\\rho \\frac{\\partial ^2\\mathbf u}{\\partial t^2}=(\\lambda +\\mu )\\nabla (\\nabla \\cdot \\mathbf u)+\\mu \\nabla ^2\\mathbf u+\\mathbf b,\\quad c_L=\\sqrt{\\frac{\\lambda +2\\mu }{\\rho }},\\quad c_T=\\sqrt{\\frac\\mu \\rho }</span>",
    "heading": "39-3 The motions in an elastic body"
   },
   {
    "body": "<span class=\"fl-display\">\\sigma +\\tau _R\\frac{d\\sigma }{dt}=\\eta \\frac{de}{dt},\\quad E_\\mathrm{diss}=\\oint\\sigma \\,de\\ge0</span>",
    "heading": "39-4 Nonelastic behavior"
   },
   {
    "body": "<span class=\"fl-display\">\\Delta\\ell=\\frac{R_i e_{ij}R_j}R,\\quad W=\\frac1{2V_c}\\sum_b k_b(\\Delta\\ell_b)^2=\\frac12 C_{ijkl}e_{ij}e_{kl}</span>",
    "heading": "39-5 Calculating the elastic constants"
   },
   {
    "body": "<ul><li><b>Displacement field.</b> Vector from a material point's reference position to its deformed position.</li><li><b>Small strain.</b> Symmetric part of the displacement gradient.</li><li><b>Local rotation.</b> Antisymmetric part of the displacement gradient in linear kinematics.</li><li><b>Engineering shear.</b> Small change of a right angle, equal to twice tensor shear.</li><li><b>Principal strain.</b> Eigenvalue of the symmetric strain tensor.</li><li><b>Compatibility.</b> Conditions required for a strain field to arise from a continuous displacement.</li><li><b>Stiffness tensor.</b> Fourth-rank linear map from strain to stress.</li><li><b>Lamé constants.</b> The two constants <i>λ</i> and <i>μ</i> of isotropic linear elasticity.</li><li><b>Bulk modulus.</b> Resistance to fractional volume change.</li><li><b>Shear modulus.</b> Resistance to shape change at fixed volume.</li><li><b>Traction.</b> Force per area acting across a surface of specified normal.</li><li><b>Longitudinal wave.</b> Elastic wave polarized parallel to propagation.</li><li><b>Transverse wave.</b> Elastic wave polarized perpendicular to propagation.</li><li><b>Yield.</b> Onset of substantial irreversible deformation.</li><li><b>Creep.</b> Time-dependent strain under sustained stress.</li><li><b>Stress relaxation.</b> Time-dependent stress decay under maintained strain.</li><li><b>Hysteresis.</b> Path-dependent loading and unloading with cycle energy loss.</li><li><b>Cauchy relation.</b> Extra stiffness equality arising in restricted central-force lattice models.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
