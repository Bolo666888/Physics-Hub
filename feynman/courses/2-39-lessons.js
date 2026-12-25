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
    "body": "<p>Begin with the squared length after deformation, <i>d</i> <b><i>x</i></b> <i>'=d</i> <b><i>x</i></b> <i>+d</i> <b><i>u</i></b>. Expanding <i>d</i> <b><i>x</i></b> <i>'· d</i> <b><i>x</i></b> <i>'</i> to first order gives <i>dℓ'<sup>2</sup>-dℓ<sup>2</sup>=2e<sub>ij</sub>dx<sub>i</sub> dx<sub>j</sub></i>. Only the symmetric combination survives because <i>dx<sub>i</sub> dx<sub>j</sub></i> is symmetric. The diagonal entries are fractional normal stretches. For a right angle in the <i>x</i>-<i>y</i> plane, the engineering shear-angle change is <i>γ<sub>xy</sub>=2e<sub>xy</sub></i>. A displacement <b><i>u</i></b> <i>=</i> <b><i>Ω</i></b> <i>×</i> <b><i>x</i></b> has an antisymmetric gradient and therefore zero linear strain, exactly as a rigid rotation should.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A symmetric three-dimensional strain tensor has six independent components. Its trace <i>e<sub>kk</sub>=</i> ∇ <i>·</i> <b><i>u</i></b> is the first-order fractional volume change, while its traceless part describes shape change at fixed volume. Principal strains are its eigenvalues, and their eigenvectors identify orthogonal directions with no shear component. Compatibility matters: six arbitrarily assigned functions need not arise from one continuous displacement field.</p>",
    "heading": "Physical interpretation"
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
    "body": "<p>The two minor symmetries follow because only symmetric stress and strain do work. The major symmetry follows from equality of mixed second derivatives of <i>W(e<sub>ij</sub>)</i>. Thus a general elastic solid has at most twenty-one independent constants, not eighty-one. Crystal symmetries reduce the count further: cubic symmetry leaves three. Complete rotational invariance leaves only two Lamé constants, giving <i>σ<sub>ij</sub>=2μ e<sub>ij</sub>+λ e<sub>kk</sub>δ<sub>ij</sub></i>. Positive energy requires <i>μ&gt;0</i> and <i>3λ+2μ&gt;0</i> for an isotropic material.</p>",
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
    "body": "<p>Momentum balance is <i>ρ(d²(u)/dt²)<sub>i</sub>=∂<sub>j</sub>σ<sub>ij</sub>+b<sub>i</sub></i>. Substituting <i>σ<sub>ij</sub>=2μ e<sub>ij</sub>+λ e<sub>kk</sub>δ<sub>ij</sub></i> and commuting derivatives gives the Navier-Cauchy equation. Decompose displacement into a curl-free longitudinal part and a divergence-free transverse part. Taking the divergence isolates a compressional wave with modulus <i>λ+2μ=K+4μ/3</i>; taking the curl isolates a shear wave with modulus <i>μ</i>. Boundary conditions specify displacement or traction and are part of the problem, not optional decoration.</p>",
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
    "body": "<p>A loading test traces stress against strain and time. The initial slope may be elastic, but real materials can yield, harden, soften, relax, creep, fracture, or remember deformation. A minimal viscoelastic picture combines springs that store energy with dashpots that dissipate it. Failure can be governed by tensile stress, shear stress, defects, loading rate, temperature, and stress concentration.</p><span class=\"fl-display\">\\sigma +\\tau _R\\frac{d\\sigma }{dt}=\\eta \\frac{de}{dt},\\quad E_\\mathrm{diss}=\\oint\\sigma \\,de\\ge0</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>A Maxwell spring-dashpot series model has common stress and additive strain rate, yielding the displayed stress-relaxation equation with <i>τ<sub>R</sub>=η/Y</i>. Holding total strain fixed makes stress decay exponentially. A Kelvin-Voigt parallel model instead has additive stresses and predicts delayed creep toward a finite strain. A closed loading-unloading loop has area equal to energy dissipated per unit volume. Plastic strain remains after unloading because the material state has changed, whereas ideal elasticity retraces its path.</p>",
    "heading": "Derivation"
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
    "body": "<p>Nonlinear stress-strain response is not synonymous with permanent deformation: a nonlinear elastic material may recover fully. Likewise, a delayed response is not necessarily plastic; viscoelastic deformation can be partly or wholly recoverable.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Creep-resistant turbines, polymer seals, earthquake damping, metal forming, bone mechanics, packaging films, and safe brittle structures all require a model beyond ideal Hooke law.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-39T-11-14.webp\" alt=\"Nonelastic Curve · stress · strain · slope measures stiffness; unloading reveals whether deformation is elastic\"></button><figcaption>Loading, unloading, yield, hysteresis, creep, relaxation, and fracture occupy distinct response regimes.</figcaption></figure>",
    "heading": "Applications"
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
    "body": "<p>For an axial nearest-neighbor bond, only the normal strain along the bond changes length to first order. Diagonal bonds mix normal and shear components. Expanding all quadratic bond energies and collecting coefficients of <i>e<sub>ij</sub>e<sub>kl</sub></i> identifies <i>C<sub>ijkl</sub></i>. Cubic symmetry groups equivalent bonds and leaves three independent stiffnesses. A restricted central-force model can impose an additional Cauchy relation such as <i>C<sub>12</sub>=C<sub>44</sub></i> under its precise assumptions; real crystals need not obey it because angular, electronic, many-body, and longer-range forces contribute.</p>",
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
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 13,
  "groups": [
   {
    "body": "<p><b>Problem.</b> A displacement field is <i>u<sub>x</sub>=α x, u<sub>y</sub>=-να y, u<sub>z</sub>=-να z</i>. Find strain and volume change.</p><p><b>Plan.</b> Differentiate each component and take the trace.</p><p><b>Solution.</b> The only nonzero strains are <i>e<sub>xx</sub>=α</i>, <i>e<sub>yy</sub>=e<sub>zz</sub>=-να</i>, and <i>e<sub>kk</sub>=α(1-2ν)</i>.</p><p><b>Interpretation.</b> The trace is the first-order fractional volume change.</p><p><b>Verification.</b> All shear components vanish by symmetry.</p><p><b>Extension.</b> Identify the incompressible value of <i>ν</i>.</p>",
    "heading": "Worked Example 1 - Uniaxial strain",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Compare <i>u<sub>x</sub>=γ y</i> with <i>u<sub>x</sub>=Ω y, u<sub>y</sub>=-Ω x</i>.</p><p><b>Plan.</b> Compute symmetric and antisymmetric gradient parts.</p><p><b>Solution.</b> Simple shear has <i>e<sub>xy</sub>=γ/2</i>. The second field has <i>e<sub>ij</sub>=0</i> and <i>ω<sub>xy</sub>=Ω</i>, up to the declared sign convention.</p><p><b>Interpretation.</b> Similar-looking gradients can represent deformation or rigid rotation.</p><p><b>Verification.</b> Distances are unchanged to first order in the rotation field.</p><p><b>Extension.</b> Explain why finite rotations require nonlinear strain.</p>",
    "heading": "Worked Example 2 - Simple shear versus rotation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A planar strain matrix has <i>e<sub>xx</sub>=a, e<sub>yy</sub>=-a, e<sub>xy</sub>=b</i>. Find principal values.</p><p><b>Plan.</b> Diagonalize the symmetric matrix.</p><p><b>Solution.</b> The eigenvalues are <i>e<sub>±</sub>=±√(a<sup>2</sup>+b<sup>2</sup>)</i>, with orthogonal eigenvectors.</p><p><b>Interpretation.</b> Principal axes remove shear components locally.</p><p><b>Verification.</b> Their sum equals the zero trace.</p><p><b>Extension.</b> Relate the eigenvector angle to <i>a</i> and <i>b</i>.</p>",
    "heading": "Worked Example 3 - Principal strains",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An isotropic solid has strain <i>e<sub>ij</sub>=εδ<sub>ij</sub></i>. Find stress.</p><p><b>Plan.</b> Insert the strain into the Lamé law.</p><p><b>Solution.</b> <i>σ<sub>ij</sub>=(3λ+2μ)εδ<sub>ij</sub>=3Kεδ<sub>ij</sub></i>.</p><p><b>Interpretation.</b> Bulk modulus connects pressure-like stress to volume strain.</p><p><b>Verification.</b> The volume strain is <i>3ε</i>.</p><p><b>Extension.</b> Reverse the sign for compression under a tensile-positive convention.</p>",
    "heading": "Worked Example 4 - Hydrostatic response",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A block has engineering shear <i>γ</i>. Find elastic energy density.</p><p><b>Plan.</b> Use <i>e<sub>xy</sub>=e<sub>yx</sub>=γ/2</i> in <i>W=μ e<sub>ij</sub>e<sub>ij</sub></i> for zero trace.</p><p><b>Solution.</b> Both off-diagonal entries contribute, so <i>W=μγ<sup>2</sup>/2</i>.</p><p><b>Interpretation.</b> The doubled index contribution cancels the tensor-shear factor.</p><p><b>Verification.</b> Differentiating with respect to <i>γ</i> gives shear stress <i>τ=μγ</i>.</p><p><b>Extension.</b> Compare with a torsion experiment.</p>",
    "heading": "Worked Example 5 - Pure shear energy",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Given <i>Y</i> and <i>ν</i>, find <i>μ</i> and <i>K</i>.</p><p><b>Plan.</b> Use the isotropic conversion identities.</p><p><b>Solution.</b> <i>μ=Y/[2(1+ν)]</i> and <i>K=Y/[3(1-2ν)]</i>.</p><p><b>Interpretation.</b> Two independent numbers determine all isotropic linear constants.</p><p><b>Verification.</b> Both have pressure units and remain positive in the stable range.</p><p><b>Extension.</b> Discuss the nearly incompressible limit <i>ν→1/2</i>.</p>",
    "heading": "Worked Example 6 - Convert elastic moduli",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A material has <i>λ=40 GPa</i>, <i>μ=30 GPa</i>, and <i>ρ=5000 kg m<sup>−3</sup></i>. Find both speeds.</p><p><b>Plan.</b> Use the longitudinal and transverse moduli.</p><p><b>Solution.</b> <i>c<sub>L</sub>=√(100×10<sup>9</sup>/5000)≈4470 m s<sup>−1</sup></i> and <i>c<sub>T</sub>=√(30×10<sup>9</sup>/5000)≈2450 m s<sup>−1</sup></i>.</p><p><b>Interpretation.</b> Compression is faster because it mobilizes both bulk and shear stiffness.</p><p><b>Verification.</b> Both are real and <i>c<sub>L</sub>&gt;c<sub>T</sub></i>.</p><p><b>Extension.</b> Predict the fluid limit.</p>",
    "heading": "Worked Example 7 - Elastic wave speeds",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A plane wave has <b><i>k</i></b> <i>=k</i> <b><i>x</i></b> <i>̂</i> and displacement along <b><i>y</i></b> <i>̂</i>. Classify it.</p><p><b>Plan.</b> Compare displacement with propagation and take divergence.</p><p><b>Solution.</b> <b><i>k</i></b> <i>·</i> <b><i>U</i></b> <i>=0</i>, so it is transverse and travels at <i>c<sub>T</sub>=√(μ/ρ)</i>.</p><p><b>Interpretation.</b> It changes shape without first-order density change.</p><p><b>Verification.</b> Its curl is nonzero while its divergence is zero.</p><p><b>Extension.</b> Rotate displacement parallel to <b><i>k</i></b>.</p>",
    "heading": "Worked Example 8 - Plane-wave polarization",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A Maxwell element is suddenly held at strain <i>e<sub>0</sub></i>. Find stress history.</p><p><b>Plan.</b> Set <i>de/dt=0</i> after the step in the relaxation equation.</p><p><b>Solution.</b> <i>σ(t)=σ(0)e<sup>−t/τ</sup><sub>R</sub></i>.</p><p><b>Interpretation.</b> Internal viscous rearrangement removes stress at fixed deformation.</p><p><b>Verification.</b> At long time the stress tends to zero.</p><p><b>Extension.</b> Contrast a Kelvin-Voigt solid at fixed strain.</p>",
    "heading": "Worked Example 9 - Stress relaxation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A loading-unloading curve encloses a finite loop. What does its area mean?</p><p><b>Plan.</b> Integrate incremental work per volume over the cycle.</p><p><b>Solution.</b> The dissipated energy density is <i>E<sub>diss</sub>=∮ σ de</i>, positive for a passive material with the physical traversal direction.</p><p><b>Interpretation.</b> Mechanical work becomes heat or internal structural change.</p><p><b>Verification.</b> Stress times strain is energy per volume.</p><p><b>Extension.</b> Predict the effect of cycle frequency in a viscoelastic solid.</p>",
    "heading": "Worked Example 10 - Hysteresis loss",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Why can a brittle cylindrical rod fracture on a slanted or helical surface under torsion?</p><p><b>Plan.</b> Transform pure shear into principal normal stresses.</p><p><b>Solution.</b> Pure shear has equal tensile and compressive principal stresses on directions rotated about forty-five degrees. A tension-sensitive brittle material cracks normal to the tensile direction.</p><p><b>Interpretation.</b> Failure orientation follows local principal stress, not merely the applied torque direction.</p><p><b>Verification.</b> Reversing torque swaps diagonal orientations.</p><p><b>Extension.</b> Contrast a ductile shear-controlled failure.</p>",
    "heading": "Worked Example 11 - Brittle torsional fracture",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A bond of length <i>a</i> lies along <i>x</i> with spring constant <i>k</i>. Find its energy under <i>e<sub>xx</sub></i>.</p><p><b>Plan.</b> Project affine relative displacement along the bond.</p><p><b>Solution.</b> <i>Δℓ=ae<sub>xx</sub></i> and <i>U<sub>b</sub>=ka<sup>2</sup>e<sub>xx</sub><sup>2</sup>/2</i>.</p><p><b>Interpretation.</b> Stiffness is the curvature of bond energy with strain.</p><p><b>Verification.</b> A transverse first-order displacement does not change this bond length.</p><p><b>Extension.</b> Repeat for a diagonal bond.</p>",
    "heading": "Worked Example 12 - Microscopic axial bond",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A cubic crystal violates a Cauchy relation predicted by a nearest-neighbor central-spring model. What follows?</p><p><b>Plan.</b> Separate symmetry requirements from model-specific restrictions.</p><p><b>Solution.</b> Cubic symmetry still permits three constants, but the extra equality is not mandatory. Its failure indicates angular, many-body, longer-range, or internal-relaxation effects.</p><p><b>Interpretation.</b> Disagreement diagnoses the approximation rather than tensor theory.</p><p><b>Verification.</b> Verify that measured constants still satisfy stability inequalities.</p><p><b>Extension.</b> Name another measurement that could constrain the missing interactions.</p>",
    "heading": "Worked Example 13 - Central-force test",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A transparent model between crossed polarizers shows colored fringes near a notch. Interpret them cautiously.</p><p><b>Plan.</b> Connect stress-induced birefringence with principal-stress difference.</p><p><b>Solution.</b> Fringe order maps a calibrated combination of principal stresses and reveals concentration near the notch; it is not a direct map of one Cartesian stress component without geometry and calibration.</p><p><b>Interpretation.</b> Optical response can visualize internal stress fields.</p><p><b>Verification.</b> An unloaded isotropic model should lose the stress pattern.</p><p><b>Extension.</b> Compare with digital image correlation, which measures surface displacement.</p>",
    "heading": "Worked Example 14 - Photoelastic stress map",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why does a rigid translation create no strain?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Its displacement gradient vanishes, so both symmetric and antisymmetric local-gradient parts vanish.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why are there six independent small-strain components?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The three-dimensional strain tensor is symmetric: three diagonal and three distinct off-diagonal components.</p>"
   },
   {
    "body": "<p><b>Question.</b> What does the trace of strain measure?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> To first order it is the fractional volume change.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why can a cubic crystal remain elastically anisotropic?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Cubic symmetry leaves three stiffness constants, whereas full isotropy imposes an additional relation and leaves two.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why do ordinary solids support two acoustic polarizations?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> They resist both volume change and shear; longitudinal and transverse displacements engage different moduli.</p>"
   },
   {
    "body": "<p><b>Question.</b> What is the difference between creep and stress relaxation?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Creep is strain growth at fixed stress; relaxation is stress decay at fixed strain.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why can microscopic spring models be tested by elastic constants?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> They predict energy-curvature relations, including extra equalities that need not follow from symmetry alone.</p>"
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
