Feynman.add('2-31', 'lessons', [
 {
  "id": "1",
  "title": "The tensor of polarizability",
  "page": 3,
  "groups": [
   {
    "body": "<p>How can one linear law describe a crystal whose induced polarization depends on direction and need not be parallel to the applied electric field?</p>"
   },
   {
    "body": "<p>Work in the weak-field, linear-response regime of an anisotropic material. The macroscopic polarization component <i>P<sub>i</sub></i> is a linear combination of all electric-field components. In SI units the coefficients in <i>P<sub>i</sub>=α<sub>ij</sub>E<sub>j</sub></i> have the units of permittivity when <b><i>P</i></b> is polarization density. This chapter's <i>α<sub>ij</sub></i> is therefore a bulk response tensor, not automatically the single-particle polarizability used in other conventions.</p><span class=\"fl-display\">P_i=\\sum_j\\alpha _{ij}E_j,\\quad\\mathbf P=\\boldsymbol\\alpha \\mathbf E,\\quad\\alpha _{ij}=\\frac{\\partial P_i}{\\partial E_j}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Apply fields along each coordinate direction in turn. A field along the <i>j</i>-axis can produce three measured polarization components; those three proportionality constants form the <i>j</i>-th column. Superposition then gives the response to any field. In a fortunate principal-axis basis the off-diagonal elements vanish, but in a general laboratory basis they are essential. If <i>α<sub>xx</sub>≠α<sub>yy</sub></i>, a field at forty-five degrees gives unequal response components, so <b><i>P</i></b> tilts away from <b><i>E</i></b>. The nine displayed components describe one geometric linear map rather than nine unrelated scalar properties.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A tensor is the coordinate representation of a multilinear geometric object together with its transformation law. The observable relationship survives a change of axes even though every component may change. Off-diagonal entries are not mysterious cross-forces; they say that the response direction chosen by the crystal is not aligned with the current coordinate axes.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>For an isotropic material, rotational symmetry forces <i>α<sub>ij</sub>=αδ<sub>ij</sub></i>, so <b><i>P</i></b> is parallel to <b><i>E</i></b>. Linearity requires doubling the field to double the polarization and permits superposition. Dimensions of every term in <i>P<sub>i</sub>=α<sub>ij</sub>E<sub>j</sub></i> must agree. An off-diagonal response that disappears after a basis rotation may be geometric rather than a new interaction.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The law can fail for strong fields, hysteresis, spatial dispersion, memory, nonlinear optics, or frequency-dependent loss. In dissipative or nonreciprocal media the response may be complex or need not share all equilibrium symmetry properties assumed later.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A direction-dependent coefficient cannot be represented by choosing a different scalar for each field direction independently; the responses must combine linearly and consistently for superposed fields.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Polarizability tensors organize birefringence, dielectric measurements, anisotropic conductivity, susceptibility, diffusion, and any linear map between two vectors.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-31T-05-18.webp\" alt=\"Polarizability Tensor · input · response · a tensor maps a direction to a response; components depend on the basis\"></button><figcaption>A linear anisotropic map can turn polarization away from the applied field.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "2",
  "title": "Transforming the tensor components",
  "page": 5,
  "groups": [
   {
    "body": "<p>How do the components change when the same crystal and physical fields are described with a rotated orthonormal coordinate basis?</p>"
   },
   {
    "body": "<p>Use a passive convention: the new basis vectors satisfy <b><i>e</i></b> <i>'<sub>i</sub>=R<sub>ij</sub></i> <b><i>e</i></b><i><sub>j</sub></i>, where <i>R R<sup>T</sup></i> is the identity tensor and <i>det R=1</i> for a proper rotation. Then vector components transform as <i>v'<sub>i</sub>=R<sub>ij</sub>v<sub>j</sub></i>. Requiring <b><i>P</i></b> <i>=</i> <b><i>α</i></b> <b><i>E</i></b> to describe the same relation in both bases determines the tensor rule.</p><span class=\"fl-display\">v'_i=\\sum_j R_{ij}v_j,\\quad\\alpha '_{ij}=\\sum_{k,l}R_{ik}R_{jl}\\alpha _{kl},\\quad\\boldsymbol\\alpha '=R\\boldsymbol\\alpha  R^T</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Start with <i>P'<sub>i</sub>=R<sub>ik</sub>P<sub>k</sub></i>, substitute <i>P<sub>k</sub>=α<sub>kl</sub>E<sub>l</sub></i>, and use <i>E<sub>l</sub>=R<sub>jl</sub>E'<sub>j</sub></i>, which follows from orthogonality. Collecting the coefficient of <i>E'<sub>j</sub></i> gives two rotation factors, one for each tensor index. An active rotation of the crystal with fixed axes uses the inverse-looking matrix order; the apparent disagreement vanishes once the physical operation is declared. Similarity by an orthogonal matrix preserves trace, determinant, eigenvalues, symmetry, and scalar contractions.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Components are bookkeeping; the transformation rule is what gives them geometric meaning. A table of nine numbers that does not transform this way is merely an array. Rotating axes is not the same experiment as rotating the anisotropic sample relative to fixed apparatus, although the two calculations are related by inverse rotations.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>The identity rotation must leave every component unchanged. For <i>α=α<sub>0</sub> I</i>, <i>Rα R<sup>T</sup>=α<sub>0</sub> I</i> for every <i>R</i>. A symmetric tensor remains symmetric. Contracting <i>E<sub>i</sub>α<sub>ij</sub>E<sub>j</sub></i> produces the same number in all rotated bases.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The displayed rule assumes rectangular orthonormal coordinates and Cartesian components. General curvilinear coordinates distinguish covariant and contravariant indices and require the metric; Lorentz transformations use the spacetime metric rather than ordinary rotations.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A rank-two tensor does not transform like a vector. Applying only one factor of <i>R</i> changes one index and generally destroys the physical input-output law.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The rule converts material data measured in crystal axes into laboratory coordinates and tests whether numerical codes preserve coordinate independence.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-31T-07-14.webp\" alt=\"Component Transform · input · response · a tensor maps a direction to a response; components depend on the basis\"></button><figcaption>Two rotation factors preserve a rank-two physical law while its components change.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "3",
  "title": "The energy ellipsoid",
  "page": 7,
  "groups": [
   {
    "body": "<p>How does the energy required to build polarization reveal symmetry, principal axes, and the diagonal form of a real equilibrium response tensor?</p>"
   },
   {
    "body": "<p>For a reversible linear dielectric response, incrementally building the polarization requires work density <i>du<sub>P</sub>=</i> <b><i>E</i></b> <i>· d</i> <b><i>P</i></b>. Because <b><i>P</i></b> grows linearly from zero, integration gives <i>u<sub>P</sub>=½</i> <b><i>E</i></b> <i>·</i> <b><i>P</i></b>. Path-independent work implies the reciprocal symmetry <i>α<sub>ij</sub>=α<sub>ji</sub></i>. Assume the quadratic form is positive for stable polarization energy.</p><span class=\"fl-display\">u_P=\\frac12\\sum_{i,j}\\alpha _{ij}E_i E_j,\\quad\\alpha _{ij}=\\alpha _{ji},\\quad\\sum_i\\alpha _i E_i^2=2u_0</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>A closed cycle that turns <i>E<sub>x</sub></i> and <i>E<sub>y</sub></i> on and off in different orders would extract net work if <i>α<sub>xy</sub>≠α<sub>yx</sub></i>; equilibrium reversibility therefore makes the tensor symmetric. The spectral theorem supplies three orthogonal eigenvectors and real eigenvalues. In that principal basis, cross terms vanish. Points in field-component space with fixed positive energy lie on an ellipsoid whose semi-axis along principal direction <i>i</i> is <i>√(2u<sub>0</sub>/α<sub>i</sub>)</i>. A larger principal polarizability therefore produces a shorter field-space semi-axis for the same stored energy.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The ellipsoid is a geometric portrait of a quadratic form, not the literal shape of an atom or crystal. The positive <i>u<sub>P</sub></i> used here is the work stored in building the material polarization. An effective interaction potential for an induced dipole while ideal external voltage sources are held fixed is often written with the opposite sign; that is a different energy bookkeeping choice, not a contradiction. The ellipsoid's axes give directions where field and polarization are parallel, and its axis lengths encode eigenvalues. Crystal symmetries must also be symmetries of the ellipsoid: cubic symmetry makes a sphere at second rank, tetragonal symmetry permits two equal axes, and lower symmetries permit more freedom.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Energy is scalar under basis rotation. Positive eigenvalues give a closed ellipsoid; a zero eigenvalue opens the surface, and a negative eigenvalue would signal that the assumed state is not a stable energy minimum. Trace and determinant equal the sum and product of principal values.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>With loss, frequency dependence, hysteresis, or active media, a single real path-independent energy function may not exist. A nonsymmetric tensor cannot generally be diagonalized by one real orthogonal rotation.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The longest axis of the constant-energy ellipsoid corresponds to the smallest eigenvalue, not the largest, because the axis length is inversely proportional to the square root of that coefficient.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Energy ellipsoids provide a visual route to principal dielectric, inertia, stress, diffusion, and covariance directions and connect symmetry measurements to eigenvalue problems.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-31T-09-16.webp\" alt=\"Energy Ellipsoid · principal 1 · principal 2 · principal axes diagonalize the quadratic form and expose its extrema\"></button><figcaption>Constant quadratic energy forms an ellipsoid whose axes are tensor eigenvectors.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "4",
  "title": "Other tensors; the tensor of inertia",
  "page": 9,
  "groups": [
   {
    "body": "<p>Why are conductivity and rotational inertia tensors, and when are angular momentum and angular velocity not parallel?</p>"
   },
   {
    "body": "<p>Any linear relation between two vectors in an anisotropic system can require a rank-two tensor, as in <i>j<sub>i</sub>=σ<sub>ij</sub>E<sub>j</sub></i>. For a rigid body made of masses <i>m<sub>a</sub></i> at positions <b><i>r</i></b><i><sub>a</sub></i> relative to the chosen origin, the angular momentum is <i>L<sub>i</sub>=I<sub>ij</sub>ω<sub>j</sub></i>. The inertia tensor is real, symmetric, and depends on the origin.</p><span class=\"fl-display\">I_{ij}=\\sum_a m_a(r_a^2\\delta _{ij}-r_{a,i}r_{a,j}),\\quad L_i=\\sum_j I_{ij}\\omega _j,\\quad K=\\frac12\\sum_{i,j}I_{ij}\\omega _i\\omega _j</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For particle <i>a</i>, use <b><i>L</i></b><i><sub>a</sub>=</i> <b><i>r</i></b><i><sub>a</sub>× m<sub>a</sub>(</i> <b><i>ω</i></b> <i>×</i> <b><i>r</i></b><i><sub>a</sub>)</i> and the vector triple-product identity. The result separates into <i>m<sub>a</sub> r<sub>a</sub><sup>2</sup></i> <b><i>ω</i></b> <i>-m<sub>a</sub></i> <b><i>r</i></b><i><sub>a</sub>(</i> <b><i>r</i></b><i><sub>a</sub>·</i> <b><i>ω</i></b> <i>)</i>, yielding the indexed expression after summation. Off-diagonal elements are negative products of inertia. Symmetry follows directly and also from the kinetic-energy quadratic form. Along an eigenvector of <i>I</i>, <b><i>L</i></b> <i>=I<sub>i</sub></i> <b><i>ω</i></b>, but a general <b><i>ω</i></b> combines differently weighted eigenvector components and need not align with <b><i>L</i></b>.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The inertia tensor measures how mass lies away from possible rotation directions. Its eigenvectors are principal axes. The parallel-axis theorem changes the tensor when the origin moves, while a mere coordinate rotation changes only its components. The kinetic-energy ellipsoid provides the same principal-axis information as direct diagonalization.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>The diagonal element <i>I<sub>xx</sub>=Σ m(y<sup>2</sup>+z<sup>2</sup>)</i> is nonnegative. The trace equals <i>2Σ m r<sup>2</sup></i> about the chosen origin. A spherically symmetric mass distribution gives equal eigenvalues. Units are mass times length squared.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The rigid-body relation assumes fixed relative particle positions. Deforming bodies, flowing fluids, mass loss, and relativistic rotation require more elaborate descriptions. The inertia tensor about one origin cannot be used unchanged about another.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A single scalar moment of inertia describes rotation only about a specified axis; it is not a complete orientation-independent property of an arbitrary body.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Principal moments govern rotational stability, satellite attitude dynamics, molecular spectra, flywheel design, and data reduction for irregular bodies.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-31T-10-16.webp\" alt=\"Inertia Tensor · principal 1 · principal 2 · principal axes diagonalize the quadratic form and expose its extrema\"></button><figcaption>Principal moments scale angular-velocity components and can tilt angular momentum.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "5",
  "title": "The cross product",
  "page": 11,
  "groups": [
   {
    "body": "<p>How is the familiar axial vector <b><i>a</i></b> <i>×</i> <b><i>b</i></b> related to an antisymmetric rank-two tensor, and why do reflections require special care?</p>"
   },
   {
    "body": "<p>The antisymmetric tensor <i>A<sub>ij</sub>=a<sub>i</sub> b<sub>j</sub>-a<sub>j</sub> b<sub>i</sub></i> has only three independent components in three dimensions. The Levi-Civita symbol maps those components to an axial vector. Under proper rotations this axial vector transforms like an ordinary vector; under an improper orthogonal transformation it acquires an additional determinant factor.</p><span class=\"fl-display\">A_{ij}=a_i b_j-a_j b_i,\\quad c_i=\\sum_{j,k}\\epsilon_{ijk}a_jb_k,\\quad\\mathbf c'=\\det(R)R\\mathbf c</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Antisymmetry makes all diagonal entries zero and pairs <i>A<sub>ij</sub>=-A<sub>ji</sub></i>, leaving three numbers. Contracting with <i>ε<sub>ijk</sub></i> packages them as the cross product. For a proper rotation, the oriented volume element is preserved and <i>ε<sub>ijk</sub></i> behaves consistently with three factors of <i>R</i>. A reflection reverses handedness, so a polar-vector rule alone would give the wrong sign. Torque and angular momentum are axial vectors; their antisymmetric-tensor representations avoid hiding this parity behavior.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The cross product is a three-dimensional convenience created by duality between antisymmetric two-tensors and axial vectors. The antisymmetric tensor is the more general object, while the cross-product arrow depends on an orientation convention. This is why magnetic field, torque, and angular momentum behave differently from displacement under mirror reflection.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Interchanging <b><i>a</i></b> and <b><i>b</i></b> reverses the result. Parallel inputs give zero. The magnitude equals the parallelogram area. Under inversion, two polar inputs reverse, but their cross product does not, consistent with axial parity.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>There is no ordinary binary cross product with all the familiar properties in arbitrary dimension. Exterior algebra represents the antisymmetric area object without relying on the special three-dimensional duality.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>An axial vector is not a different kind of physical arrow under proper rotations, but its transformation under reflections and inversion is different from that of a polar vector.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>This distinction prevents parity errors in mechanics, electromagnetism, crystallography, and symmetry arguments involving inversion.</p>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "6",
  "title": "The tensor of stress",
  "page": 12,
  "groups": [
   {
    "body": "<p>How can nine local components determine the force transmitted across every possible internal surface of a material?</p>"
   },
   {
    "body": "<p>Adopt the Cauchy convention <i>t<sub>i</sub>=σ<sub>ij</sub>n<sub>j</sub></i>: the second index selects the surface-normal direction and the first selects the force component. Positive normal stress denotes tension. On a shrinking tetrahedral element, surface forces scale with area while body force and inertia scale with volume, yielding a linear traction law at a point.</p><span class=\"fl-display\">t_i(\\mathbf n)=\\sum_j\\sigma _{ij}n_j,\\quad\\rho a_i=\\sum_j\\frac{\\partial \\sigma _{ij}}{\\partial x_j}+f_i,\\quad\\sigma _{ij}=\\sigma _{ji}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Resolve forces on three coordinate-aligned faces and an oblique face of a small tetrahedron. Force balance in the vanishing-size limit expresses oblique traction as the area-weighted combination of coordinate tractions, proving <i>t=σ n</i>. Apply momentum balance to a finite volume and the divergence theorem to obtain the local differential equation. Balance of angular momentum makes the Cauchy stress symmetric when there are no independent body couples or couple stresses. Eigenvectors identify planes carrying purely normal traction; eigenvalues are principal stresses.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Stress is force transmission per area and simultaneously flux of momentum. It is a tensor field because its components vary with position. A normal to a plane does not by itself specify the traction direction; shear components can turn traction away from the normal. Sign and index conventions vary across books, so a convention must accompany every component table.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Pressure <i>p</i> in a static fluid gives <i>σ<sub>ij</sub>=-pδ<sub>ij</sub></i> under the tension-positive convention and <i>t=-p n</i>. Units are pascals. Opposite faces have opposite normals and opposite traction vectors for the same local stress. Symmetry leaves six independent components.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Micropolar media, internal torques, active matter, and coarse-graining at small scales can require nonsymmetric stress or additional couple-stress fields. Singular surfaces and interfaces need jump conditions rather than a smooth derivative alone.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The component <i>σ<sub>xy</sub></i> is the <i>x</i>-directed traction on a plane normal to <i>y</i> in this convention; reversing the two verbal roles silently changes the tensor convention.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Stress tensors connect continuum mechanics, elasticity, fluids, electromagnetism, seismology, structural analysis, and momentum conservation.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-31T-14-12.webp\" alt=\"Stress Tensor · each face normal selects a traction vector: normal and shear components\"></button><figcaption>Cauchy stress maps every surface normal to the traction transmitted across that plane.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "7",
  "title": "Tensors of higher rank",
  "page": 14,
  "groups": [
   {
    "body": "<p>Why do elasticity and piezoelectricity require more than two indices, and how do symmetries reduce apparently enormous component counts?</p>"
   },
   {
    "body": "<p>Each free index records one vector-like slot. A rank-<i>r</i> Cartesian tensor receives one factor of <i>R</i> per index under a basis rotation. Linear elasticity maps symmetric stress to symmetric strain with a rank-four compliance tensor. Piezoelectric response maps a symmetric stress to a polar vector with a rank-three tensor.</p><span class=\"fl-display\">\\varepsilon_{ij}=\\sum_{k,l}s_{ijkl}\\sigma _{kl},\\quad s'_{ijkl}=\\sum_{a,b,c,d}R_{ia}R_{jb}R_{kc}R_{ld}s_{abcd},\\quad E_i=\\sum_{j,k}d_{ijk}\\sigma _{jk}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>A general three-dimensional rank-four array starts with <i>3<sup>4</sup>=81</i> entries. Symmetry of stress and strain gives minor symmetries within the first and second index pairs. If an elastic energy exists, exchanging the two pairs leaves the energy unchanged, producing a major symmetry and at most twenty-one independent constants for the lowest-symmetry linear elastic solid. Crystal point-group symmetries reduce the count further; an isotropic elastic tensor can be built from two independent combinations of Kronecker deltas. Under spatial inversion, stress is even while electric field is odd, so an inversion-symmetric bulk crystal must have zero ordinary piezoelectric tensor.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Rank is not a measure of physical importance or numerical size; it counts the number of directional slots. Index symmetries come from distinct sources: definitions, conservation laws, reciprocal energy derivatives, and material point-group symmetry. These should not be conflated because different physics can remove different components.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>One rotation factor must appear per index. Contracting a rank-four tensor with a rank-two tensor over two indices leaves a rank-two object. Inversion parity correctly predicts the absence of ordinary bulk piezoelectricity in centrosymmetric crystals.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Nonlinear, rate-dependent, nonlocal, plastic, or hysteretic response needs higher powers, memory kernels, internal variables, or complex frequency-dependent tensors. Surfaces can break inversion even when the bulk crystal has it.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The raw count <i>3<sup>r</sup></i> is not the number of independent material constants once index and crystal symmetries are enforced.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Higher-rank tensors describe elasticity, piezoelectricity, nonlinear optics, viscosity, multipoles, transport coupling, and correlation functions.</p>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "8",
  "title": "The four-tensor of electromagnetic momentum",
  "page": 15,
  "groups": [
   {
    "body": "<p>How do energy density, energy flux, momentum density, and momentum flux become components of one Lorentz-covariant stress-energy tensor?</p>"
   },
   {
    "body": "<p>Use SI units, coordinates <i>x<sup>0</sup>=ct</i>, metric signature <i>+---</i>, and vacuum fields. Define electromagnetic energy density <i>u=(ε<sub>0</sub>E<sup>2</sup>+B<sup>2</sup>/μ<sub>0</sub>)/2</i>, Poynting vector <b><i>S</i></b> <i>=</i> <b><i>E</i></b> <i>×</i> <b><i>B</i></b> <i>/μ<sub>0</sub></i>, momentum density <b><i>g</i></b> <i>=</i> <b><i>S</i></b> <i>/c<sup>2</sup></i>, and Maxwell stress <i>σ<sup>M</sup><sub>ij</sub>=ε<sub>0</sub>(E<sub>i</sub>E<sub>j</sub>-δ<sub>ij</sub>E<sup>2</sup>/2)+(B<sub>i</sub>B<sub>j</sub>-δ<sub>ij</sub>B<sup>2</sup>/2)/μ<sub>0</sub></i>. With this stress sign convention, spatial stress-energy components are <i>-σ<sup>M</sup><sub>ij</sub></i>.</p><span class=\"fl-display\">T^{00}=u,\\quad T^{0i}=T^{i0}=\\frac{S_i}c=cg_i,\\quad T^{ij}=-\\sigma _{ij}^M,\\quad\\frac{\\partial T^{\\mu \\nu}}{\\partial x^\\mu }=-f^\\nu</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>A current four-vector combines charge density with charge flux. By analogy, the flow of each momentum component requires a direction index, while density is the corresponding time component. Relativity identifies the time component of four-momentum with energy divided by <i>c</i>, so energy and momentum rows join the spatial stress block. Symmetry <i>T<sup>0i</sup>=T<sup>i0</sup></i> expresses the vacuum relation between energy flux and momentum density. The divergence equation packages Poynting's theorem and three momentum-balance equations. In source-free vacuum the divergence vanishes. Lorentz boosts mix the entries, showing that energy density, momentum density, and stress are frame-dependent parts of one object.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Stress is momentum flux, not merely mechanical strain. In the displayed conservation law <i>∂<sub>μ</sub> T<sup>μν</sup>=-f<sup>ν</sup></i>, the first index <i>μ</i> labels the density or flux direction and the second index <i>ν</i> labels the energy-momentum component being transported. Because the vacuum electromagnetic tensor is symmetric, its numerical component table does not by itself reveal this bookkeeping order. Some texts define mechanical stress with the opposite sign or swap index roles; formulas can look different while physical force and conservation remain identical.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Every <i>T<sup>μν</sup></i> component has energy-density units. For a plane vacuum wave, <i>S=uc</i> and <i>g=u/c</i>. The tensor is symmetric and traceless for the vacuum electromagnetic field. Its divergence reproduces energy transfer <b><i>J</i></b> <i>·</i> <b><i>E</i></b> and Lorentz-force density with consistent signs.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Splitting total energy-momentum into field and matter parts inside macroscopic media is convention-dependent and can lead to Abraham-Minkowski subtleties. The displayed entries are for microscopic or vacuum fields in flat spacetime and the declared SI convention.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Energy flux and momentum density are not numerically equal in SI; they differ by <i>c<sup>2</sup></i>, while the scaled stress-energy entries <i>S<sub>i</sub>/c</i> and <i>cg<sub>i</sub></i> are equal.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The stress-energy tensor controls radiation pressure, relativistic field transformations, local conservation, gravitational sourcing, and momentum exchange between fields and matter.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-31T-17-23.webp\" alt=\"Em Momentum Tensor · u Sx Sy Sz · Sx Txx Txy Txz · Sy Tyx Tyy Tyz · Sz Tzx Tzy Tzz · one rank-two object packages energy density, flux, momentum, and stress\"></button><figcaption>Energy density, energy flux, momentum density, and momentum flux occupy one four-tensor.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 17,
  "groups": [
   {
    "body": "<p><b>Problem.</b> A principal-basis response has <i>α<sub>x</sub>=4a</i>, <i>α<sub>y</sub>=a</i>, and <b><i>E</i></b> <i>=E<sub>0</sub>(</i> <b><i>e</i></b><i><sub>x</sub>+</i> <b><i>e</i></b><i><sub>y</sub>)/√(2)</i>. Find the direction of <b><i>P</i></b>.</p><p><b>Plan.</b> Apply each eigenvalue to its field component, then compare component ratio rather than assuming parallel vectors.</p><p><b>Solution.</b> <i>P<sub>x</sub>=4aE<sub>0</sub>/√(2)</i> and <i>P<sub>y</sub>=aE<sub>0</sub>/√(2)</i>, so <i>tanθ<sub>P</sub>=P<sub>y</sub>/P<sub>x</sub>=1/4</i>. The field is at <i>45<sup>°</sup></i>, but the polarization lies at <i>tan<sup>−1</sup>(1/4)</i> from the <i>x</i>-axis.</p><p><b>Interpretation.</b> Anisotropy changes direction as well as magnitude.</p><p><b>Verification.</b> If the eigenvalues were equal, the ratio would return to one and the vectors would align.</p><p><b>Extension.</b> Rotate the input field until <b><i>P</i></b> is parallel; only principal directions satisfy this when eigenvalues differ.</p>",
    "heading": "Worked Example 1 - Polarization away from the field",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Rotate a two-dimensional diagonal tensor with principal values <i>a</i> and <i>b</i> through angle <i>θ</i>.</p><p><b>Plan.</b> Use the declared passive rule <i>α'=Rα R<sup>T</sup></i>.</p><p><b>Solution.</b> <i>α'<sub>xx</sub>=acos<sup>2</sup>θ+bsin<sup>2</sup>θ</i>, <i>α'<sub>yy</sub>=asin<sup>2</sup>θ+bcos<sup>2</sup>θ</i>, and <i>α'<sub>xy</sub>=(a-b)sinθcosθ</i>, up to the sign set by the precise basis-rotation orientation.</p><p><b>Interpretation.</b> Off-diagonal components can arise solely from viewing principal response in a tilted basis.</p><p><b>Verification.</b> The trace remains <i>a+b</i>, and the off-diagonal term vanishes at zero angle or for <i>a=b</i>.</p><p><b>Extension.</b> Set <i>θ=45<sup>°</sup></i> and identify the largest cross-coupling magnitude.</p>",
    "heading": "Worked Example 2 - Rotate a diagonal tensor",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For <i>u=(α<sub>1</sub>E<sub>1</sub><sup>2</sup>+α<sub>2</sub>E<sub>2</sub><sup>2</sup>)/2=u<sub>0</sub></i>, compare its semi-axes.</p><p><b>Plan.</b> Set one component to zero at a time.</p><p><b>Solution.</b> The intercepts are <i>A<sub>1</sub>=√(2u<sub>0</sub>/α<sub>1</sub>)</i> and <i>A<sub>2</sub>=√(2u<sub>0</sub>/α<sub>2</sub>)</i>, so <i>A<sub>1</sub>/A<sub>2</sub>=√(α<sub>2</sub>/α<sub>1</sub>)</i>.</p><p><b>Interpretation.</b> A large response coefficient corresponds to a short constant-energy field axis.</p><p><b>Verification.</b> Substitution of either intercept returns <i>u<sub>0</sub></i>.</p><p><b>Extension.</b> Explain how a repeated eigenvalue produces circular symmetry in that plane.</p>",
    "heading": "Worked Example 3 - Read an energy ellipse",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A two-dimensional tensor has entries <i>α<sub>xx</sub>=3a</i>, <i>α<sub>yy</sub>=a</i>, and <i>α<sub>xy</sub>=α<sub>yx</sub>=a</i>. Find its principal values.</p><p><b>Plan.</b> Solve the characteristic quadratic.</p><p><b>Solution.</b> The dimensionless matrix has trace four and determinant two, giving eigenvalues <i>2+√(2)</i> and <i>2-√(2)</i>, multiplied by <i>a</i>. Orthogonal eigenvectors give the principal directions.</p><p><b>Interpretation.</b> Diagonalization is the algebraic form of rotating to the energy ellipse axes.</p><p><b>Verification.</b> The eigenvalue sum and product reproduce trace and determinant.</p><p><b>Extension.</b> Use <i>tan 2θ=2α<sub>xy</sub>/(α<sub>xx</sub>-α<sub>yy</sub>)</i> to find the axis angle.</p>",
    "heading": "Worked Example 4 - Principal direction of a symmetric map",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two equal masses <i>m</i> lie at <i>x=± a</i>. Find the inertia tensor about the origin.</p><p><b>Plan.</b> Insert both coordinates in <i>I<sub>ij</sub>=Σ m(r<sup>2</sup>δ<sub>ij</sub>-r<sub>i</sub>r<sub>j</sub>)</i>.</p><p><b>Solution.</b> <i>I<sub>xx</sub>=0</i>, <i>I<sub>yy</sub>=I<sub>zz</sub>=2ma<sup>2</sup></i>, and all off-diagonal entries vanish. Rotation about the line of the masses has zero ideal point-mass inertia.</p><p><b>Interpretation.</b> Inertia measures squared perpendicular distance from an axis.</p><p><b>Verification.</b> The trace is <i>4ma<sup>2</sup>=2Σ mr<sup>2</sup></i>.</p><p><b>Extension.</b> Move both masses a small equal distance in <i>y</i> and compute the product of inertia.</p>",
    "heading": "Worked Example 5 - Inertia of two point masses",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A body has principal moments <i>I<sub>1</sub>≠ I<sub>2</sub></i> and angular velocity components <i>(ω,ω,0)</i>. Compare <b><i>L</i></b> and <b><i>ω</i></b>.</p><p><b>Plan.</b> Apply the diagonal inertia tensor component by component.</p><p><b>Solution.</b> <b><i>L</i></b> <i>=(I<sub>1</sub>ω,I<sub>2</sub>ω,0)</i>. Its component ratio is <i>I<sub>2</sub>/I<sub>1</sub></i>, not one, so it is not parallel to <b><i>ω</i></b>.</p><p><b>Interpretation.</b> Only a principal-axis rotation or a degenerate pair guarantees alignment.</p><p><b>Verification.</b> For <i>I<sub>1</sub>=I<sub>2</sub></i>, alignment is restored.</p><p><b>Extension.</b> Compute <i>K</i> and verify <i>K=</i> <b><i>L</i></b> <i>·</i> <b><i>ω</i></b> <i>/2</i>.</p>",
    "heading": "Worked Example 6 - Misalignment of angular momentum",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Reflect polar vectors <b><i>a</i></b> and <b><i>b</i></b> through the origin. Determine the transformed cross product.</p><p><b>Plan.</b> Transform both inputs before forming the product.</p><p><b>Solution.</b> <i>(-</i> <b><i>a</i></b> <i>)×(-</i> <b><i>b</i></b> <i>)=</i> <b><i>a</i></b> <i>×</i> <b><i>b</i></b>. Thus the cross product is unchanged by inversion and is an axial vector.</p><p><b>Interpretation.</b> Handedness distinguishes axial from polar transformation laws.</p><p><b>Verification.</b> The rule <b><i>c</i></b> <i>'=det(R)R</i> <b><i>c</i></b> with <i>R=-I</i> gives <b><i>c</i></b> <i>'=</i> <b><i>c</i></b>.</p><p><b>Extension.</b> Contrast this with reflection in a single mirror plane.</p>",
    "heading": "Worked Example 7 - Parity of a cross product",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Given diagonal stress <i>σ<sub>xx</sub>=p</i>, <i>σ<sub>yy</sub>=2p</i>, <i>σ<sub>zz</sub>=0</i>, find traction on a plane with <b><i>n</i></b> <i>=(</i> <b><i>e</i></b><i><sub>x</sub>+</i> <b><i>e</i></b><i><sub>y</sub>)/√(2)</i>.</p><p><b>Plan.</b> Use <i>t<sub>i</sub>=σ<sub>ij</sub>n<sub>j</sub></i>, then split traction into normal and shear parts.</p><p><b>Solution.</b> <b><i>t</i></b> <i>=(p</i> <b><i>e</i></b><i><sub>x</sub>+2p</i> <b><i>e</i></b><i><sub>y</sub>)/√(2)</i>. The normal component is <b><i>t</i></b> <i>·</i> <b><i>n</i></b> <i>=3p/2</i>; the remaining vector is shear traction.</p><p><b>Interpretation.</b> Even diagonal stress can produce shear traction on a nonprincipal plane.</p><p><b>Verification.</b> On coordinate planes the traction is purely normal.</p><p><b>Extension.</b> Find the shear magnitude and the plane on which it is maximal.</p>",
    "heading": "Worked Example 8 - Traction on an inclined plane",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Show that pressure produces no preferred traction direction relative to a surface normal.</p><p><b>Plan.</b> Insert <i>σ=-pI</i> into Cauchy's formula.</p><p><b>Solution.</b> <b><i>t</i></b> <i>=-p</i> <b><i>n</i></b>, so the traction is compressive and exactly normal for every plane. All three principal stresses are <i>-p</i>.</p><p><b>Interpretation.</b> An isotropic tensor has identical form in every rotated basis.</p><p><b>Verification.</b> The deviatoric part <i>σ+(pI)</i> is zero.</p><p><b>Extension.</b> Add a uniaxial tensile stress and identify the new principal values.</p>",
    "heading": "Worked Example 9 - Hydrostatic stress",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Explain why a conservative three-dimensional linear elastic solid needs at most twenty-one independent compliance constants before crystal symmetry is applied.</p><p><b>Plan.</b> Count symmetric input and output pairs, then impose energy reciprocity.</p><p><b>Solution.</b> Each symmetric rank-two tensor has six components, so the linear map is initially a <i>6×6</i> array with thirty-six entries. Energy reciprocity makes that array symmetric, leaving <i>6(6+1)/2=21</i>.</p><p><b>Interpretation.</b> The reduction comes from physical symmetries, not arbitrary deletion.</p><p><b>Verification.</b> A fully anisotropic nonconservative map would not receive the final pair-exchange reduction.</p><p><b>Extension.</b> Explain why isotropy reduces the elastic description to two constants.</p>",
    "heading": "Worked Example 10 - Count elastic constants",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Use parity to test a constitutive law <i>E<sub>i</sub>=d<sub>ijk</sub>σ<sub>jk</sub></i> in a centrosymmetric crystal.</p><p><b>Plan.</b> Compare how electric field and stress transform under inversion while the material is unchanged.</p><p><b>Solution.</b> Under inversion, <i>E<sub>i</sub></i> changes sign while <i>σ<sub>jk</sub></i> does not. The same invariant <i>d<sub>ijk</sub></i> would require <i>E<sub>i</sub>=-E<sub>i</sub></i> for arbitrary stress unless every relevant <i>d<sub>ijk</sub></i> is zero.</p><p><b>Interpretation.</b> Point-group symmetry can forbid a whole response without microscopic calculation.</p><p><b>Verification.</b> A surface may evade the conclusion because inversion symmetry is broken there.</p><p><b>Extension.</b> Identify another odd-rank polar response constrained by inversion.</p>",
    "heading": "Worked Example 11 - Inversion forbids piezoelectricity",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A vacuum plane wave has energy density <i>u</i> and travels in <i>+z</i>. Identify its energy flux and momentum density.</p><p><b>Plan.</b> Use the vacuum plane-wave relations before filling tensor entries.</p><p><b>Solution.</b> <b><i>S</i></b> <i>=uc</i> <b><i>e</i></b><i><sub>z</sub></i> and <b><i>g</i></b> <i>=u</i> <b><i>e</i></b><i><sub>z</sub>/c</i>. Therefore <i>T<sup>0z</sup>=T<sup>z0</sup>=u</i>, and because <i>σ<sup>M</sup><sub>zz</sub>=-u</i> for this transverse wave, the longitudinal momentum-flux entry is <i>T<sup>zz</sup>=u</i> in the declared convention.</p><p><b>Interpretation.</b> The same wave transports energy and momentum in a fixed relativistic ratio.</p><p><b>Verification.</b> <b><i>S</i></b> <i>=c<sup>2</sup></i> <b><i>g</i></b> and every scaled tensor entry has energy-density units.</p><p><b>Extension.</b> Use radiation pressure to infer the force on a perfectly absorbing surface.</p>",
    "heading": "Worked Example 12 - Plane-wave stress-energy",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Can a nonzero field along <i>x</i> produce polarization along <i>y</i>?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. In a nonprincipal laboratory basis an off-diagonal component <i>α<sub>yx</sub></i> produces <i>P<sub>y</sub>=α<sub>yx</sub>E<sub>x</sub></i>; linearity does not require parallel input and output vectors.</p>"
   },
   {
    "body": "<p><b>Question.</b> What remains invariant when the axes rotate?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The physical map, scalar contractions, eigenvalues, trace, and determinant remain invariant; the displayed components generally change.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does an equilibrium polarizability tensor become symmetric?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Path independence of reversible polarization work makes mixed response derivatives equal; otherwise a closed field cycle could yield net work.</p>"
   },
   {
    "body": "<p><b>Question.</b> Is the longest energy-ellipsoid axis the most polarizable direction?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. At fixed energy its length is proportional to <i>1/√(α<sub>i</sub>)</i>, so it marks the smallest principal coefficient.</p>"
   },
   {
    "body": "<p><b>Question.</b> When are <b><i>L</i></b> and <b><i>ω</i></b> parallel?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> They are parallel when the rotation is along a principal inertia axis or lies in a degenerate eigenspace.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is torque unchanged by spatial inversion?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Both position and force are polar and reverse; their cross product is axial and remains unchanged.</p>"
   },
   {
    "body": "<p><b>Question.</b> Does diagonal stress imply zero shear on every plane?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. It implies zero shear only on principal planes. An oblique plane can have traction with both normal and tangential components.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why are <i>S/c</i> and (cg) equal in a vacuum field?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Because electromagnetic momentum density is <i>g=S/c<sup>2</sup></i>; the equal scaled quantities occupy symmetric stress-energy components.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 30,
  "groups": [
   {
    "body": "<p>Tensor components are not intrinsic numbers independent of axes, yet they are not arbitrary either: their transformation law preserves the physical object. Passive coordinate rotation and active sample rotation must not be conflated. Symmetry of an equilibrium response comes from reciprocal work, not from the mere fact that it has rank two. Principal axes diagonalize a real symmetric tensor, and the longest constant-energy axis corresponds to the smallest positive eigenvalue. Angular momentum need not align with angular velocity. Cross products are axial under reflection. Stress-index order and sign conventions must be declared. Higher rank does not mean all <i>3<sup>r</sup></i> entries are independent. In SI, energy flux and momentum density differ by <i>c<sup>2</sup></i>, even though their scaled stress-energy components are equal.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>An anisotropic linear response is <i>P<sub>i</sub>=α<sub>ij</sub>E<sub>j</sub></i>. Under the stated passive rotation, <i>α'=Rα R<sup>T</sup></i>, leaving scalar contractions and eigenvalues invariant. Reversible polarization work gives a symmetric tensor and a constant-energy ellipsoid whose principal axes diagonalize the response. The same structure describes conductivity and rigid-body inertia. Antisymmetric two-tensors are dual to axial vectors in three dimensions, revealing the parity hidden in the cross product. Cauchy's stress tensor maps plane normals to traction and enters local momentum balance through its divergence; angular-momentum balance usually makes it symmetric. Elasticity and piezoelectricity illustrate rank-four and rank-three response tensors whose independent components are sharply reduced by index and crystal symmetries. In relativity, electromagnetic energy density, Poynting flux, momentum density, and momentum flux form a single stress-energy tensor whose divergence records exchange with matter.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">P_i=\\sum_j\\alpha _{ij}E_j,\\quad\\mathbf P=\\boldsymbol\\alpha \\mathbf E,\\quad\\alpha _{ij}=\\frac{\\partial P_i}{\\partial E_j}</span>",
    "heading": "31-1 The tensor of polarizability"
   },
   {
    "body": "<span class=\"fl-display\">v'_i=\\sum_j R_{ij}v_j,\\quad\\alpha '_{ij}=\\sum_{k,l}R_{ik}R_{jl}\\alpha _{kl},\\quad\\boldsymbol\\alpha '=R\\boldsymbol\\alpha  R^T</span>",
    "heading": "31-2 Transforming the tensor components"
   },
   {
    "body": "<span class=\"fl-display\">u_P=\\frac12\\sum_{i,j}\\alpha _{ij}E_i E_j,\\quad\\alpha _{ij}=\\alpha _{ji},\\quad\\sum_i\\alpha _i E_i^2=2u_0</span>",
    "heading": "31-3 The energy ellipsoid"
   },
   {
    "body": "<span class=\"fl-display\">I_{ij}=\\sum_a m_a(r_a^2\\delta _{ij}-r_{a,i}r_{a,j}),\\quad L_i=\\sum_j I_{ij}\\omega _j,\\quad K=\\frac12\\sum_{i,j}I_{ij}\\omega _i\\omega _j</span>",
    "heading": "31-4 Other tensors; the tensor of inertia"
   },
   {
    "body": "<span class=\"fl-display\">A_{ij}=a_i b_j-a_j b_i,\\quad c_i=\\sum_{j,k}\\epsilon_{ijk}a_jb_k,\\quad\\mathbf c'=\\det(R)R\\mathbf c</span>",
    "heading": "31-5 The cross product"
   },
   {
    "body": "<span class=\"fl-display\">t_i(\\mathbf n)=\\sum_j\\sigma _{ij}n_j,\\quad\\rho a_i=\\sum_j\\frac{\\partial \\sigma _{ij}}{\\partial x_j}+f_i,\\quad\\sigma _{ij}=\\sigma _{ji}</span>",
    "heading": "31-6 The tensor of stress"
   },
   {
    "body": "<span class=\"fl-display\">\\varepsilon_{ij}=\\sum_{k,l}s_{ijkl}\\sigma _{kl},\\quad s'_{ijkl}=\\sum_{a,b,c,d}R_{ia}R_{jb}R_{kc}R_{ld}s_{abcd},\\quad E_i=\\sum_{j,k}d_{ijk}\\sigma _{jk}</span>",
    "heading": "31-7 Tensors of higher rank"
   },
   {
    "body": "<span class=\"fl-display\">T^{00}=u,\\quad T^{0i}=T^{i0}=\\frac{S_i}c=cg_i,\\quad T^{ij}=-\\sigma _{ij}^M,\\quad\\frac{\\partial T^{\\mu \\nu}}{\\partial x^\\mu }=-f^\\nu</span>",
    "heading": "31-8 The four-tensor of electromagnetic momentum"
   },
   {
    "body": "<ul><li><b>Tensor.</b> Geometric multilinear object represented by components that obey a specified transformation law.</li><li><b>Rank.</b> Number of vector-like index slots of a tensor.</li><li><b>Passive rotation.</b> Change of coordinate basis while the physical object stays fixed.</li><li><b>Active rotation.</b> Physical rotation of the object relative to fixed coordinates.</li><li><b>Principal axis.</b> Eigenvector direction of a symmetric rank-two tensor.</li><li><b>Energy ellipsoid.</b> Constant positive quadratic-form surface in component space.</li><li><b>Kronecker delta.</b> Identity tensor <i>δ<sub>ij</sub></i> in Cartesian components.</li><li><b>Inertia tensor.</b> Map from angular velocity to angular momentum about a chosen origin.</li><li><b>Antisymmetric tensor.</b> Rank-two tensor satisfying <i>A<sub>ij</sub>=-A<sub>ji</sub></i>.</li><li><b>Axial vector.</b> Dual of an antisymmetric two-tensor, with an extra determinant factor under reflection.</li><li><b>Traction.</b> Force per area transmitted across an oriented internal surface.</li><li><b>Cauchy stress.</b> Tensor mapping a surface normal to its traction vector.</li><li><b>Principal stress.</b> Eigenvalue of a symmetric stress tensor.</li><li><b>Compliance tensor.</b> Rank-four map from stress to strain in linear elasticity.</li><li><b>Piezoelectric tensor.</b> Rank-three coefficient coupling mechanical stress or strain with electric response.</li><li><b>Stress-energy tensor.</b> Lorentz tensor collecting energy-momentum density and flux.</li><li><b>Maxwell stress.</b> Spatial field tensor whose surface traction and divergence encode electromagnetic momentum transfer.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
