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
    "body": "<p>Apply a field <span class=\"fl-inline\">E_0\\hat{\\mathbf e}_j</span> and measure all three polarization components. For that trial the sum over input components has just one nonzero term.</p><span class=\"fl-display\">\\alpha_{ij}=\\frac{P_i(E_0\\hat{\\mathbf e}_j)}{E_0}</span><p>The three readings give column <span class=\"fl-inline\">j</span>. Repeat along independent axes, keeping the field weak enough for linearity. If there is an offset at zero field, subtract it before dividing. Reversing the field lets you separate a constant offset from the part that changes sign.</p><p>A diagonal response in principal axes need not map a field to a parallel polarization. For a field at angle <span class=\"fl-inline\">\\theta</span> in a principal plane, write <span class=\"fl-inline\">\\psi</span> for the resulting polarization angle. Where both ratios are defined,</p><span class=\"fl-display\">\\tan\\psi=\\frac{P_y}{P_x}=\\frac{\\alpha_{yy}}{\\alpha_{xx}}\\tan\\theta.</span><p>With unequal diagonal entries a <span class=\"fl-inline\">45^\\circ</span> field therefore tilts toward the axis of larger positive response. Rotating the coordinate axes can also introduce off-diagonal entries. All these measurements describe one linear map.</p>",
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
   },
   {
    "body": "<p>A field of <span class=\"fl-inline\">100\\,\\mathrm{V/m}</span> along <span class=\"fl-inline\">x</span> produces in-plane polarization components <span class=\"fl-inline\">(4,1)</span> in <span class=\"fl-inline\">\\mathrm{nC/m^2}</span>. The same field along <span class=\"fl-inline\">y</span> produces <span class=\"fl-inline\">(1,2)</span> in those units. Predict the response to <span class=\"fl-inline\">(60,-80)\\,\\mathrm{V/m}</span>.</p><p>Each trial selects one column of the response matrix. Divide each measured polarization by the applied field, keeping the component order fixed. Since polarization divided by field has units of farads per meter,</p><span class=\"fl-display\">\\boldsymbol\\alpha=\\begin{pmatrix}0.04&amp;0.01\\\\0.01&amp;0.02\\end{pmatrix}\\,\\mathrm{nF/m}.</span><p>The new field is 0.6 times the first trial minus 0.8 times the second. Superpose the measured responses directly.</p><span class=\"fl-display\">\\mathbf P=[0.6(4,1)-0.8(1,2)]\\,\\mathrm{nC/m^2}=(1.6,-1.0)\\,\\mathrm{nC/m^2}.</span><p>The measurements determine the in-plane block. A third independent direction would be needed to reconstruct a full three-dimensional response.</p>",
    "heading": "Worked example - Reconstructing a response from two measurements",
    "kind": "example"
   },
   {
    "body": "<p>With the same sample, how should <span class=\"fl-inline\">E_y</span> be chosen relative to nonzero <span class=\"fl-inline\">E_x</span> so that <span class=\"fl-inline\">P_y</span> vanishes? Does this also eliminate <span class=\"fl-inline\">P_x</span>?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The second row requires <span class=\"fl-inline\">0.01E_x+0.02E_y=0</span>, so <span class=\"fl-inline\">E_y=-E_x/2</span>. The first row then gives <span class=\"fl-inline\">P_x=(0.035\\,\\mathrm{nF/m})E_x</span>, which remains nonzero. A zero component can result from cancellation between two drives.</p>"
   },
   {
    "heading": "Self-check · Remove an unknown zero-field offset",
    "kind": "check",
    "body": "<p>Apply <span class=\"fl-inline\">+100\\,\\mathrm{V/m}</span> and <span class=\"fl-inline\">-100\\,\\mathrm{V/m}</span> along <span class=\"fl-inline\">x</span>. The measured polarization vectors in <span class=\"fl-inline\">\\mathrm{nC/m^2}</span> are <span class=\"fl-inline\">(4.5,0.8)</span> and <span class=\"fl-inline\">(-3.5,-1.2)</span>. Assume a constant instrument offset plus a linear material response. Recover the offset and the first response column.</p>",
    "answer": "<p>The half-sum removes the linear part, giving the offset <span class=\"fl-inline\">(0.5,-0.2)\\,\\mathrm{nC/m^2}</span>. The half-difference is <span class=\"fl-inline\">(4,1)\\,\\mathrm{nC/m^2}</span>. Dividing by the positive trial strength gives</p><span class=\"fl-display\">\\binom{\\alpha_{xx}}{\\alpha_{yx}}=\\binom{0.040}{0.010}\\,\\mathrm{nF/m}.</span><p>These agree with the first column in the worked example. A trial along a second independent direction is still needed to find the other column.</p>"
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
    "body": "<p>For a passive change of orthonormal axes, let <span class=\"fl-inline\">\\hat{\\mathbf e}'_i=\\sum_j R_{ij}\\hat{\\mathbf e}_j</span>. Row <span class=\"fl-inline\">i</span> of <span class=\"fl-inline\">R</span> gives the new basis vector in the old coordinates. Taking scalar projections onto these rows gives <span class=\"fl-inline\">\\mathbf v'=R\\mathbf v</span>. Orthogonality means <span class=\"fl-inline\">R^{-1}=R^T</span>.</p><span class=\"fl-display\">v'_i=\\sum_j R_{ij}v_j,\\quad\\alpha '_{ij}=\\sum_{k,l}R_{ik}R_{jl}\\alpha _{kl},\\quad\\boldsymbol\\alpha '=R\\boldsymbol\\alpha  R^T</span><p>The last equality tells us how to express the same physical response in new coordinates. A proper rotation has <span class=\"fl-inline\">\\det R=1</span>.</p>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Apply the component rule to both polarization and electric field. Substitute the old constitutive law, then write the old field in terms of the new components.</p><span class=\"fl-display\">\\mathbf P'=R\\mathbf P=R\\boldsymbol\\alpha\\mathbf E=R\\boldsymbol\\alpha R^T\\mathbf E'</span><p>Since the field can be chosen arbitrarily, its coefficient is <span class=\"fl-inline\">\\boldsymbol\\alpha'</span>. Each of the two indices has received one rotation factor. The scalar energy product is unchanged because <span class=\"fl-inline\">(R\\mathbf E)^T(R\\mathbf P)=\\mathbf E^T\\mathbf P</span>. The eigenvalues, trace, determinant and symmetry of the matrix are preserved.</p><p>For an <b>active</b> rotation of a sample by a physical matrix <span class=\"fl-inline\">Q</span> with the lab axes fixed, first express the applied lab field in the sample frame as <span class=\"fl-inline\">Q^T\\mathbf E</span>. Transform the response back by <span class=\"fl-inline\">Q</span>. This gives <span class=\"fl-inline\">Q\\boldsymbol\\alpha Q^T</span> in the lab. Rotating the axes instead by that same physical angle would give <span class=\"fl-inline\">R=Q^T</span>. Keeping track of what moved fixes the sign of the mixed component.</p>",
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
   },
   {
    "body": "<p>In common units a measured response matrix is <span class=\"fl-inline\">\\alpha=\\begin{pmatrix}5&amp;2\\\\2&amp;5\\end{pmatrix}</span>. Which pair of perpendicular axes eliminates the mixed terms?</p><p>Interchanging <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">y</span> leaves the matrix unchanged. Try one vector with equal components and another with opposite components.</p><span class=\"fl-display\">\\alpha\\binom11=7\\binom11,\\qquad \\alpha\\binom{-1}1=3\\binom{-1}1.</span><p>Normalize these two directions and use them as the rows of the component transformation <span class=\"fl-inline\">R</span>. The primed coordinates of a vector are its projections onto the new axes.</p><span class=\"fl-display\">R=\\frac1{\\sqrt2}\\begin{pmatrix}1&amp;1\\\\-1&amp;1\\end{pmatrix},\\qquad R\\alpha R^T=\\begin{pmatrix}7&amp;0\\\\0&amp;3\\end{pmatrix}.</span><p>A laboratory field along the first diagonal now has only one component. The material has the same response as before. The new coordinates display its two independent response strengths directly.</p>",
    "heading": "Worked example - Finding principal axes from measurements in the lab",
    "kind": "example"
   },
   {
    "body": "<p>A proposed change of axes turns this matrix into <span class=\"fl-inline\">\\operatorname{diag}(8,2)</span>. Both matrices have trace ten. How can you reject the proposal without finding the rotation?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>A rotation preserves the determinant as well as the trace, since <span class=\"fl-inline\">\\det R\\det R^T=1</span>. The original determinant is <span class=\"fl-inline\">25-4=21</span>, whereas the proposed diagonal product is 16. Agreement of the trace alone does not identify the principal values.</p>"
   },
   {
    "heading": "Self-check · Rotate the sample or rotate the axes?",
    "kind": "check",
    "body": "<p>Start with <span class=\"fl-inline\">\\boldsymbol\\alpha=\\operatorname{diag}(6,2)</span> in the lab. Rotate the sample counterclockwise by <span class=\"fl-inline\">45^\\circ</span> about <span class=\"fl-inline\">z</span>. What is the sign of the mixed term? Compare rotating the coordinate axes counterclockwise by the same angle while leaving the sample fixed.</p>",
    "answer": "<p>The strongest axis travels toward <span class=\"fl-inline\">(1,1)/\\sqrt2</span> when the sample turns. With <span class=\"fl-inline\">Q</span> the counterclockwise rotation, the two results are</p><span class=\"fl-display\">Q\\boldsymbol\\alpha Q^T=\\begin{pmatrix}4&amp;2\\\\2&amp;4\\end{pmatrix},\\qquad Q^T\\boldsymbol\\alpha Q=\\begin{pmatrix}4&amp;-2\\\\-2&amp;4\\end{pmatrix}.</span><p>Both matrices have eigenvalues <span class=\"fl-inline\">6,2</span>. The sign differs because the original strong axis has negative <span class=\"fl-inline\">y'</span> projection when only the axes are turned.</p>"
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
    "body": "<p>The incremental work density for reversible polarization is <span class=\"fl-inline\">\\mathbf E\\cdot d\\mathbf P</span>. The worked path test below uses <span class=\"fl-inline\">\\mathbf P\\cdot d\\mathbf E</span>. They are connected by the product rule</p><span class=\"fl-display\">d(\\mathbf E\\cdot\\mathbf P)=\\mathbf E\\cdot d\\mathbf P+\\mathbf P\\cdot d\\mathbf E.</span><p>Around a closed path the left side integrates to zero. If either integral is path independent, so is the other. In the linear case, comparing the two orders of raising field components forces <span class=\"fl-inline\">\\alpha_{ij}=\\alpha_{ji}</span>. For this symmetric tensor both differentials equal <span class=\"fl-inline\">d(\\mathbf E\\cdot\\mathbf P/2)</span>.</p><p>The spectral theorem then supplies orthogonal principal axes. For strictly positive principal values <span class=\"fl-inline\">\\alpha_i</span>, constant energy <span class=\"fl-inline\">u_0&gt;0</span> defines an ellipsoid with semi-axes</p><span class=\"fl-display\">a_i=\\sqrt{\\frac{2u_0}{\\alpha_i}}.</span><p>A larger principal response requires a smaller field for the same energy. A zero principal value would leave one field component unrestricted by this energy and the constant-energy surface would no longer be a bounded ellipsoid.</p>",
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
   },
   {
    "body": "<p>For an equilibrium linear response, consider the differential <span class=\"fl-inline\">\\mathbf P\\cdot d\\mathbf E</span>. If it comes from a single energy function of the field, the integral to <span class=\"fl-inline\">(E_x,E_y)</span> must be independent of the route. Test this by raising the two components in opposite orders.</p><p>Raise <span class=\"fl-inline\">E_x</span> first, keeping <span class=\"fl-inline\">E_y=0</span>. Then raise <span class=\"fl-inline\">E_y</span> while keeping the final <span class=\"fl-inline\">E_x</span> fixed. Integrating gives</p><span class=\"fl-display\">W_{xy}=\\tfrac12\\alpha_{xx}E_x^2+\\alpha_{yx}E_xE_y+\\tfrac12\\alpha_{yy}E_y^2.</span><p>In the reverse order the two square terms are identical, but the mixed coefficient is <span class=\"fl-inline\">\\alpha_{xy}</span>. Subtracting isolates the possible discrepancy.</p><span class=\"fl-display\">W_{xy}-W_{yx}=(\\alpha_{yx}-\\alpha_{xy})E_xE_y.</span><p>Path independence for arbitrary endpoints forces equality of the two mixed coefficients. This is the symmetry that allows orthogonal principal axes for the real equilibrium tensor.</p>",
    "heading": "Worked example - Testing whether a measured response admits an energy",
    "kind": "example"
   },
   {
    "body": "<p>The two paths give the same result when the final <span class=\"fl-inline\">E_y</span> is zero. Does that one observation establish symmetry?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>No. The difference vanishes whenever either field component is zero, regardless of the mixed coefficients. A useful comparison must span a rectangle with nonzero area in field space. At finite frequency one must also distinguish equilibrium response from dissipative or history-dependent behavior.</p>"
   },
   {
    "heading": "Self-check · Read a susceptibility ratio from an ellipse",
    "kind": "check",
    "body": "<p>In principal field coordinates a constant-energy ellipse reaches <span class=\"fl-inline\">E_1=3E_*</span> on the first axis and <span class=\"fl-inline\">E_2=2E_*</span> on the second. Which principal response is larger? What is <span class=\"fl-inline\">P_2/P_1</span> for an applied field with equal nonzero components?</p>",
    "answer": "<p>At the two intercepts the same energy is represented by <span class=\"fl-inline\">\\alpha_1(3E_*)^2/2</span> and <span class=\"fl-inline\">\\alpha_2(2E_*)^2/2</span>. Cancel the common scale to obtain</p><span class=\"fl-display\">\\frac{\\alpha_2}{\\alpha_1}=\\left(\\frac32\\right)^2=\\frac94.</span><p>The shorter axis in field space has the larger response. In principal coordinates <span class=\"fl-inline\">P_i=\\alpha_i E_i</span>, so equal nonzero applied components also give <span class=\"fl-inline\">P_2/P_1=9/4</span>.</p>"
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
    "body": "<p>A linear response such as <span class=\"fl-inline\">j_i=\\sum_j\\sigma_{ij}E_j</span> can turn an electric field into a current in a different direction. A rigid rotor has the same mathematical possibility. Its angular momentum need not point along its angular velocity.</p><p>Take the origin at a fixed pivot, or measure the spin relative to the center of mass. In either description the velocity relative to the origin for particle <span class=\"fl-inline\">a</span> is <span class=\"fl-inline\">\\boldsymbol\\omega\\times\\mathbf r_a</span>. Its distance from the rotation axis depends on the axis we choose. A tensor records all of those possibilities at once.</p><span class=\"fl-display\">I_{ij}=\\sum_a m_a(r_a^2\\delta _{ij}-r_{a,i}r_{a,j}),\\quad L_i=\\sum_j I_{ij}\\omega _j,\\quad K=\\frac12\\sum_{i,j}I_{ij}\\omega _i\\omega _j</span><p>Here <span class=\"fl-inline\">r_a^2=\\mathbf r_a\\cdot\\mathbf r_a</span> and <span class=\"fl-inline\">\\delta_{ij}</span> is one on the diagonal and zero elsewhere. The energy <span class=\"fl-inline\">K</span> refers to the rotation about the chosen origin. For a freely translating rotor add the center-of-mass kinetic energy when computing the total.</p>",
    "heading": "Which axis does the angular momentum follow?"
   },
   {
    "body": "<p>Start with one particle. Insert its rotational velocity into the angular momentum and apply the vector triple-product identity.</p><span class=\"fl-display\">\\begin{aligned}\\mathbf L_a&amp;=m_a\\mathbf r_a\\times(\\boldsymbol\\omega\\times\\mathbf r_a)\\\\&amp;=m_a[r_a^2\\boldsymbol\\omega-\\mathbf r_a(\\mathbf r_a\\cdot\\boldsymbol\\omega)].\\end{aligned}</span><p>In its <span class=\"fl-inline\">x</span> component, the term <span class=\"fl-inline\">m_ax_a^2\\omega_x</span> cancels. Sum over particles and collect the remaining coefficients.</p><span class=\"fl-display\">\\begin{aligned}L_x={}&amp;\\sum_a m_a(y_a^2+z_a^2)\\omega_x\\\\&amp;-\\sum_a m_a x_a y_a\\,\\omega_y-\\sum_a m_a x_a z_a\\,\\omega_z.\\end{aligned}</span><p>Read off <span class=\"fl-inline\">I_{xx}</span> and the two off-diagonal entries. Exchanging <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">y</span> gives the same coefficient <span class=\"fl-inline\">-\\sum_a m_ax_ay_a</span> for <span class=\"fl-inline\">I_{yx}</span>, so the matrix is symmetric. The products give a physical way to see how spin about <span class=\"fl-inline\">x</span> can also produce angular momentum along <span class=\"fl-inline\">y</span>.</p>",
    "heading": "How the off-diagonal entries arise"
   },
   {
    "body": "<p>The real symmetric matrix has orthogonal principal axes. In those axes each component obeys <span class=\"fl-inline\">L_i=I_i\\omega_i</span> with no sum over <span class=\"fl-inline\">i</span>. A spin along a principal axis gives collinear vectors, while a mixture of axes with unequal moments generally tilts <span class=\"fl-inline\">\\mathbf L</span> away from <span class=\"fl-inline\">\\boldsymbol\\omega</span>.</p><p>Changing basis at the same origin rotates the matrix entries and keeps its eigenvalues. Moving the origin a displacement <span class=\"fl-inline\">\\mathbf d</span> from the center of mass changes the tensor itself. In parallel axes the added term is</p><span class=\"fl-display\">I_{ij}^{\\rm new}-I_{ij}^{\\rm cm}=M(d^2\\delta_{ij}-d_i d_j).</span><p>The terms linear in the old particle coordinates cancel since <span class=\"fl-inline\">\\sum_a m_a\\mathbf r_a=0</span> about the center of mass. Rotation around a line through both origins therefore has unchanged axial inertia, while a parallel offset increases it.</p>",
    "heading": "Principal axes and the choice of origin"
   },
   {
    "body": "<p>Every unit direction <span class=\"fl-inline\">\\hat{\\mathbf n}</span> defines an axial moment. Contract the tensor twice with that direction.</p><span class=\"fl-display\">\\hat{\\mathbf n}\\cdot I\\hat{\\mathbf n}=\\sum_a m_a|\\hat{\\mathbf n}\\times\\mathbf r_a|^2\\ge0</span><p>Taking <span class=\"fl-inline\">\\hat{\\mathbf n}=\\hat{\\mathbf x}</span> gives <span class=\"fl-inline\">I_{xx}=\\sum_a m_a(y_a^2+z_a^2)</span>. Adding all three diagonal entries gives <span class=\"fl-inline\">2\\sum_a m_a r_a^2</span> in any orthonormal basis about the same origin. A spherical distribution must have three equal principal moments. All entries have units of mass times length squared.</p>",
    "heading": "Checks on the inertia matrix"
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
   },
   {
    "body": "<p>A rigid body has principal moments <span class=\"fl-inline\">(2,3,5)\\,\\mathrm{kg\\,m^2}</span>. An external drive keeps its body-frame angular velocity fixed at <span class=\"fl-inline\">(1,2,0)\\,\\mathrm{rad/s}</span>. Determine the torque the drive must supply.</p><p>The principal-axis matrix is diagonal, so <span class=\"fl-inline\">\\mathbf L=(2,6,0)\\,\\mathrm{kg\\,m^2/s}</span>. Its components stay fixed relative to the body. In the lab the body axes themselves rotate, so a vector fixed to them has derivative <span class=\"fl-inline\">\\boldsymbol\\omega\\times\\mathbf L</span>.</p><span class=\"fl-display\">\\tau_z=\\omega_xL_y-\\omega_yL_x=1(6)-2(2)=2\\,\\mathrm{N\\,m}.</span><p>The other components vanish. This torque is perpendicular to the angular velocity, so its power is zero. It keeps turning the angular momentum without changing the rotational kinetic energy.</p>",
    "heading": "Worked example - Can a torque-free rotor keep this direction?",
    "kind": "example"
   },
   {
    "body": "<p>If the first two principal moments were both <span class=\"fl-inline\">3\\,\\mathrm{kg\\,m^2}</span> with the same prescribed rotation, what torque would be needed?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The angular momentum would be <span class=\"fl-inline\">(3,6,0)</span>, parallel to <span class=\"fl-inline\">(1,2,0)</span>. Their cross product is zero. Every axis in this degenerate principal plane is itself a principal axis, so a steady rotation about the specified direction requires no torque.</p>"
   },
   {
    "heading": "Worked example - A missing component of angular momentum",
    "kind": "example",
    "body": "<p>Two <span class=\"fl-inline\">2.0\\,\\mathrm{kg}</span> point masses are joined by a light rigid rod. Relative to their midpoint the coordinates in meters are <span class=\"fl-inline\">(0.30,0.40,0)</span> and <span class=\"fl-inline\">(-0.30,-0.40,0)</span>. At this instant the rod rotates with <span class=\"fl-inline\">\\boldsymbol\\omega=5.0\\,\\hat{\\mathbf x}\\,\\mathrm{rad/s}</span>. Find the angular momentum and kinetic energy about the fixed midpoint.</p><p><b>Solution.</b> Only the first column of <span class=\"fl-inline\">I</span> is needed. Both masses have the same product <span class=\"fl-inline\">xy</span>, because both coordinates reverse together.</p><span class=\"fl-display\">I_{xx}=4(0.40)^2=0.64\\,\\mathrm{kg\\,m^2}</span><span class=\"fl-display\">I_{yx}=-4(0.30)(0.40)=-0.48\\,\\mathrm{kg\\,m^2}</span><p>There is no <span class=\"fl-inline\">z</span> component in this column. Multiplying the column by <span class=\"fl-inline\">\\omega_x</span> gives</p><span class=\"fl-display\">\\mathbf L=(3.2,-2.4,0)\\,\\mathrm{kg\\,m^2/s}.</span><p>Both masses have speed <span class=\"fl-inline\">5.0(0.40)=2.0\\,\\mathrm{m/s}</span>. Their kinetic energies add to <span class=\"fl-inline\">8.0\\,\\mathrm J</span>, in agreement with <span class=\"fl-inline\">\\boldsymbol\\omega\\cdot\\mathbf L/2</span>. Using <span class=\"fl-inline\">I_{xx}</span> alone gives the right kinetic energy here but misses the transverse angular momentum.</p>"
   },
   {
    "heading": "Self-check · A reflected rod",
    "kind": "check",
    "body": "<p>Reflect the rod across the <span class=\"fl-inline\">xz</span> plane, keeping the same prescribed angular velocity in the lab. Which component of <span class=\"fl-inline\">\\mathbf L</span> reverses? Does the kinetic energy change?</p>",
    "answer": "<p>Reflecting the rod changes the sign of each <span class=\"fl-inline\">xy</span> product. The axial inertia <span class=\"fl-inline\">I_{xx}=0.64\\,\\mathrm{kg\\,m^2}</span> stays fixed, while <span class=\"fl-inline\">I_{yx}</span> becomes <span class=\"fl-inline\">+0.48\\,\\mathrm{kg\\,m^2}</span>. At the prescribed angular velocity,</p><span class=\"fl-display\">\\mathbf L'=5(0.64,0.48,0)\\,\\mathrm{kg\\,m^2/s}=(3.2,2.4,0)\\,\\mathrm{kg\\,m^2/s}.</span><p>Only <span class=\"fl-inline\">L_y</span> reverses. The energy <span class=\"fl-inline\">K=\\omega_xL_x/2=8.0\\,\\mathrm J</span> stays fixed because the changed transverse component is perpendicular to the rotation axis.</p>"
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
    "body": "<p>The diagonal entries of <span class=\"fl-inline\">A_{ij}=a_i b_j-a_j b_i</span> vanish. Exchanging the indices changes the sign, leaving three independent signed areas. In a right-handed Cartesian frame the axial vector is <span class=\"fl-inline\">\\mathbf c=(A_{yz},A_{zx},A_{xy})</span>. Equivalently,</p><span class=\"fl-display\">c_i=\\frac12\\sum_{j,k}\\epsilon_{ijk}A_{jk}.</span><p>The factor of one half removes double counting. In <span class=\"fl-inline\">c_x</span>, for example, the contributions are <span class=\"fl-inline\">(A_{yz}-A_{zy})/2=A_{yz}</span>.</p><p>To check how the vector transforms, dot it with a third polar vector <span class=\"fl-inline\">\\mathbf d</span>. The result is a signed volume. An orthogonal transformation <span class=\"fl-inline\">R</span> multiplies that volume by its determinant.</p><span class=\"fl-display\">(R\\mathbf d)\\cdot[(R\\mathbf a)\\times(R\\mathbf b)]=\\det(R)\\,\\mathbf d\\cdot\\mathbf c</span><p>This holds for every <span class=\"fl-inline\">\\mathbf d</span>, so the new cross product is <span class=\"fl-inline\">\\det(R)R\\mathbf c</span>. A reflection introduces an extra sign. Torque and angular momentum inherit this transformation rule because both are cross products of polar vectors.</p>",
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
   },
   {
    "body": "<p>Take <span class=\"fl-inline\">\\mathbf a=(2,1,0)</span> and <span class=\"fl-inline\">\\mathbf b=(0,1,3)</span> in meters. Form the independent oriented area components <span class=\"fl-inline\">A_{ij}=a_i b_j-a_j b_i</span>.</p><span class=\"fl-display\">A_{xy}=2,\\qquad A_{yz}=3,\\qquad A_{zx}=-6</span><p>in square meters. These are signed areas projected onto the three coordinate planes. The corresponding axial vector has components <span class=\"fl-inline\">(A_{yz},A_{zx},A_{xy})=(3,-6,2)</span>.</p><p>Its length is <span class=\"fl-inline\">\\sqrt{9+36+4}=7\\,\\mathrm{m^2}</span>. Check the result using only dot products.</p><span class=\"fl-display\">|\\mathbf a|^2|\\mathbf b|^2-(\\mathbf a\\cdot\\mathbf b)^2=5(10)-1^2=49.</span><p>This is the squared area. The antisymmetric array retains the orientation information that the scalar area discards.</p>",
    "heading": "Worked example - Encoding the area of a parallelogram",
    "kind": "example"
   },
   {
    "body": "<p>Reflect the entire parallelogram through the <span class=\"fl-inline\">yz</span> plane. Which signed areas change sign? What happens to the axial vector’s <span class=\"fl-inline\">x</span> component?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Every area with one <span class=\"fl-inline\">x</span> index reverses, so <span class=\"fl-inline\">A_{xy}</span> and <span class=\"fl-inline\">A_{zx}</span> reverse. The <span class=\"fl-inline\">yz</span> projection is unchanged. The axial vector becomes <span class=\"fl-inline\">(3,6,-2)</span>, retaining its <span class=\"fl-inline\">x</span> component. This is the determinant factor in the reflection law for an axial vector.</p>"
   },
   {
    "heading": "Self-check · Invert the whole orbit",
    "kind": "check",
    "body": "<p>At one instant a particle has <span class=\"fl-inline\">\\mathbf r=(2,0,0)\\,\\mathrm m</span> and <span class=\"fl-inline\">\\mathbf p=(0,3,0)\\,\\mathrm{kg\\,m/s}</span>. Invert space through the origin, reversing both vectors. Does the sign of <span class=\"fl-inline\">L_z</span> change? What if you only reverse the momentum?</p>",
    "answer": "<p>Initially <span class=\"fl-inline\">L_z=xp_y-yp_x=6\\,\\mathrm{kg\\,m^2/s}</span>. Full inversion changes both factors in the product. For <span class=\"fl-inline\">R=-I</span> in three dimensions,</p><span class=\"fl-display\">\\mathbf L'=\\det(-I)(-I)\\mathbf L=\\mathbf L.</span><p>Reversing momentum alone gives <span class=\"fl-inline\">\\mathbf r\\times(-\\mathbf p)=-\\mathbf L</span>. Reversing the motion at a fixed position is a different operation from a spatial inversion.</p>"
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
    "body": "<p>Take a small tetrahedron with an oblique face of area <span class=\"fl-inline\">A</span> and unit normal <span class=\"fl-inline\">\\mathbf n</span> in the first octant. Its projections on the coordinate planes have areas <span class=\"fl-inline\">An_j</span>. The other faces point along <span class=\"fl-inline\">-\\hat{\\mathbf e}_j</span>. Surface forces scale as the square of the size, while body forces and inertia scale as the cube. Divide by <span class=\"fl-inline\">A</span> and take the small-size limit.</p><span class=\"fl-display\">\\mathbf t(\\mathbf n)=\\sum_j n_j\\mathbf t(\\hat{\\mathbf e}_j)=\\boldsymbol\\sigma\\mathbf n</span><p>Here <span class=\"fl-inline\">\\mathbf t(-\\mathbf n)=-\\mathbf t(\\mathbf n)</span>, and column <span class=\"fl-inline\">j</span> of <span class=\"fl-inline\">\\boldsymbol\\sigma</span> gives the traction on a face normal to <span class=\"fl-inline\">\\hat{\\mathbf e}_j</span>. The same argument extends to signed components in the other octants.</p><p>For a finite volume, sum the surface force and the body force density <span class=\"fl-inline\">\\mathbf f</span>. Applying the divergence theorem to each row gives</p><span class=\"fl-display\">\\oint_{\\partial V}\\sigma_{ij}n_j\\,dA=\\int_V\\partial_j\\sigma_{ij}\\,dV.</span><p>With repeated <span class=\"fl-inline\">j</span> summed, local momentum balance is <span class=\"fl-inline\">\\rho a_i=\\partial_j\\sigma_{ij}+f_i</span>. In the absence of body couples and couple stresses, angular momentum balance also gives <span class=\"fl-inline\">\\sigma_{ij}=\\sigma_{ji}</span>. Its eigenvectors are normals to planes carrying only normal traction.</p>",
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
   },
   {
    "body": "<p>A plane stress state has <span class=\"fl-inline\">\\sigma_{xx}=\\sigma_{yy}=0</span> and <span class=\"fl-inline\">\\sigma_{xy}=\\sigma_{yx}=30\\,\\mathrm{MPa}</span>. On a cut normal to <span class=\"fl-inline\">x</span> the force is purely tangential. What happens on a diagonal cut?</p><p>Choose the unit normal <span class=\"fl-inline\">\\mathbf n=(1,1)/\\sqrt2</span>. Multiplying the stress matrix by the normal gives</p><span class=\"fl-display\">\\mathbf t=\\frac{1}{\\sqrt2}\\begin{pmatrix}0&amp;30\\\\30&amp;0\\end{pmatrix}\\binom11\\,\\mathrm{MPa}=30\\,\\mathrm{MPa}\\,\\mathbf n.</span><p>The traction is entirely normal and tensile. For the perpendicular diagonal <span class=\"fl-inline\">\\mathbf n'=(1,-1)/\\sqrt2</span>, the same multiplication gives <span class=\"fl-inline\">-30\\,\\mathrm{MPa}\\,\\mathbf n'</span>, a compression. Pure shear in one orientation corresponds to a pair of equal and opposite normal stresses on rotated cuts.</p>",
    "heading": "Worked example - Finding the pull hidden inside pure shear",
    "kind": "example"
   },
   {
    "body": "<p>A diagonal tensile cut has area <span class=\"fl-inline\">2.0\\,\\mathrm{cm^2}</span>. What force crosses it? What force acts on the opposite face of the same cut?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Multiply the traction magnitude by area in square meters. The force is <span class=\"fl-inline\">(30\\times10^6)(2.0\\times10^{-4})=6000\\,\\mathrm N</span>. The other face has normal <span class=\"fl-inline\">-\\mathbf n</span>, so its traction reverses and the two internal forces cancel when the pieces are considered together.</p>"
   },
   {
    "heading": "Worked Example · Split a traction into normal and shear parts",
    "kind": "example",
    "body": "<p>A plane stress tensor has principal values <span class=\"fl-inline\">50</span> and <span class=\"fl-inline\">10\\,\\mathrm{MPa}</span> along <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">y</span>. A cut has unit normal <span class=\"fl-inline\">\\mathbf n=(3,4)/5</span>. Find the traction, the normal stress and the signed shear along <span class=\"fl-inline\">\\mathbf s=(-4,3)/5</span>.</p><p><b>Solution.</b> Multiply the matrix by the normal and project onto the two perpendicular directions.</p><span class=\"fl-display\">\\mathbf t=\\begin{pmatrix}50&amp;0\\\\0&amp;10\\end{pmatrix}\\binom{3/5}{4/5}\\,\\mathrm{MPa}=\\binom{30}{8}\\,\\mathrm{MPa}</span><span class=\"fl-display\">\\sigma_n=\\mathbf n\\cdot\\mathbf t=\\frac{90+32}{5}\\,\\mathrm{MPa}=24.4\\,\\mathrm{MPa}</span><span class=\"fl-display\">\\tau_s=\\mathbf s\\cdot\\mathbf t=\\frac{-120+24}{5}\\,\\mathrm{MPa}=-19.2\\,\\mathrm{MPa}</span><p>Reconstruction gives <span class=\"fl-inline\">\\sigma_n\\mathbf n+\\tau_s\\mathbf s=\\mathbf t</span>. The negative shear means the tangential component points against the specified tangent.</p>"
   },
   {
    "heading": "Self-check · Add a uniform pressure",
    "kind": "check",
    "body": "<p>Add a hydrostatic pressure of <span class=\"fl-inline\">30\\,\\mathrm{MPa}</span> to that stress state. Which of the two traction components changes? Use positive normal stress for tension.</p>",
    "answer": "<p>Pressure adds <span class=\"fl-inline\">-pI</span> to the stress tensor, so the change of traction is <span class=\"fl-inline\">-p\\mathbf n</span>. Its dot product with <span class=\"fl-inline\">\\mathbf s</span> is zero.</p><span class=\"fl-display\">\\sigma_n'=24.4-30=-5.6\\,\\mathrm{MPa},\\qquad \\tau_s'=-19.2\\,\\mathrm{MPa}</span><p>The normal stress becomes compressive. Hydrostatic pressure leaves the signed shear unchanged on every cut.</p>"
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
    "body": "<p>An unrestricted fourth-rank tensor in three dimensions has <span class=\"fl-inline\">3^4=81</span> entries. The output strain is symmetric. The input stress is symmetric too, so any antisymmetric part of its coefficient cancels in the sum. We can choose</p><span class=\"fl-display\">s_{ijkl}=s_{jikl}=s_{ijlk}.</span><p>Each index pair then has three diagonal and three distinct off-diagonal choices. This leaves <span class=\"fl-inline\">6\\times6=36</span> coefficients. For a reversible linear solid, the compliance comes from second derivatives of a complementary elastic energy using work-conjugate stress and strain coordinates. Equality of mixed derivatives gives <span class=\"fl-inline\">s_{ijkl}=s_{klij}</span>. Now the six pairs of labels form a symmetric matrix.</p><span class=\"fl-display\">6+\\binom{6}{2}=6+15=21</span><p>This is the upper limit for a solid with no further restrictions. Crystal rotations and reflections may reduce it. For an isotropic solid, the only two terms needed are</p><span class=\"fl-display\">s_{ijkl}=a\\delta_{ij}\\delta_{kl}+b(\\delta_{ik}\\delta_{jl}+\\delta_{il}\\delta_{jk}).</span><p>Contracting with stress gives an isotropic contribution <span class=\"fl-inline\">a\\,\\mathrm{tr}(\\sigma)I</span> plus <span class=\"fl-inline\">2b\\boldsymbol\\sigma</span>.</p><p>For the piezoelectric law the output has one index. Only the input pair can be symmetrized, leaving up to <span class=\"fl-inline\">3\\times6=18</span> entries. Inverting space leaves the stress unchanged and reverses the polar electric field. If inversion also leaves the material unchanged, the same stress would have to produce opposing fields. Its linear bulk piezoelectric response must vanish.</p>",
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
   },
   {
    "body": "<p>In a piezoelectric response <span class=\"fl-inline\">E_i=\\sum_{jk}d_{ijk}\\sigma_{jk}</span>, suppose the only contributions to <span class=\"fl-inline\">E_3</span> are from <span class=\"fl-inline\">d_{312}=d_{321}=d</span>. Apply symmetric shear with <span class=\"fl-inline\">\\sigma_{12}=\\sigma_{21}=\\tau</span>.</p><p>The full tensor sum visits both index pairs. Collect them explicitly before replacing the pair by a single shear label.</p><span class=\"fl-display\">E_3=d_{312}\\sigma_{12}+d_{321}\\sigma_{21}=2d\\tau.</span><p>If <span class=\"fl-inline\">d=3.0\\times10^{-3}\\,\\mathrm{V\\,m/N}</span> and <span class=\"fl-inline\">\\tau=2.0\\,\\mathrm{MPa}</span>, the field is <span class=\"fl-inline\">1.2\\times10^4\\,\\mathrm{V/m}</span>. A table using one stress entry for this pair must absorb the factor of two into the corresponding coefficient if it uses the same field convention.</p>",
    "heading": "Worked example - Why shear terms can bring in a factor of two",
    "kind": "example"
   },
   {
    "body": "<p>A table already gives a coefficient <span class=\"fl-inline\">6.0\\times10^{-3}\\,\\mathrm{V\\,m/N}</span> multiplying a single entry <span class=\"fl-inline\">\\tau</span>. Should you double the result again? How can you tell?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>No. Expand the table’s definition back into the two ordered index pairs. Its single coefficient already equals <span class=\"fl-inline\">d_{312}+d_{321}</span>. Multiplying directly by <span class=\"fl-inline\">2.0\\times10^6\\,\\mathrm{N/m^2}</span> reproduces <span class=\"fl-inline\">1.2\\times10^4\\,\\mathrm{V/m}</span>. Always check which quantities and shear convention the table uses.</p>"
   },
   {
    "heading": "Self-check · What survives a mirror plane?",
    "kind": "check",
    "body": "<p>A crystal has a mirror plane <span class=\"fl-inline\">z=0</span>. Compare the two possible terms <span class=\"fl-inline\">d_{311}\\sigma_{11}</span> and <span class=\"fl-inline\">2d_{313}\\sigma_{13}</span> in <span class=\"fl-inline\">E_3</span>. Which coefficient must vanish by this symmetry alone? Would the same term survive full inversion?</p>",
    "answer": "<p>Reflection changes the sign of <span class=\"fl-inline\">E_3</span> and of <span class=\"fl-inline\">\\sigma_{13}</span>, while <span class=\"fl-inline\">\\sigma_{11}</span> stays fixed. For the same material law on the reflected state we need</p><span class=\"fl-display\">-E_3=d_{311}\\sigma_{11}-2d_{313}\\sigma_{13}.</span><p>Comparing with the negative of the original equation for arbitrary applied stresses forces <span class=\"fl-inline\">d_{311}=0</span>. The mirror allows <span class=\"fl-inline\">d_{313}</span>, though another symmetry might forbid it. Full inversion reverses both indices of <span class=\"fl-inline\">\\sigma_{13}</span> and leaves it even, so it also forces <span class=\"fl-inline\">d_{313}=0</span>.</p>"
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
    "body": "<p>Use SI units, <span class=\"fl-inline\">x^0=ct</span> and the metric <span class=\"fl-inline\">(+,-,-,-)</span>. Work with vacuum fields and their microscopic sources. The time-time entry measures energy per volume. The mixed entries combine energy flux and momentum density.</p><span class=\"fl-display\">u=\\frac12\\left(\\epsilon_0 E^2+\\frac{B^2}{\\mu_0}\\right),\\qquad \\mathbf S=\\frac{\\mathbf E\\times\\mathbf B}{\\mu_0}</span><span class=\"fl-display\">\\mathbf g=\\frac{\\mathbf S}{c^2}</span><p>For the purely spatial entries, first define the Maxwell stress by its traction on a surface with normal <span class=\"fl-inline\">\\hat{\\mathbf n}</span>, <span class=\"fl-inline\">\\mathbf t=\\sigma^M\\hat{\\mathbf n}</span>. In components,</p><span class=\"fl-display\">\\begin{aligned}\\sigma^M_{ij}={}&amp;\\epsilon_0\\left(E_iE_j-\\tfrac12\\delta_{ij}E^2\\right)\\\\&amp;+\\frac1{\\mu_0}\\left(B_iB_j-\\tfrac12\\delta_{ij}B^2\\right).\\end{aligned}</span><p>In this convention the outward flux of field momentum has the opposite sign from that traction. With <span class=\"fl-inline\">f^\\nu</span> the four-force density on <b>matter</b>, the components and their balance are</p><span class=\"fl-display\">T^{00}=u,\\quad T^{0i}=T^{i0}=\\frac{S_i}c=cg_i,\\quad T^{ij}=-\\sigma _{ij}^M,\\quad\\frac{\\partial T^{\\mu \\nu}}{\\partial x^\\mu }=-f^\\nu</span>",
    "heading": "Four kinds of entry in the electromagnetic stress-energy tensor"
   },
   {
    "body": "<p>The first index <span class=\"fl-inline\">\\mu</span> specifies the derivative in <span class=\"fl-inline\">\\partial_\\mu T^{\\mu\\nu}</span>. The second, <span class=\"fl-inline\">\\nu</span>, specifies which component of four-momentum is being transported. Write</p><span class=\"fl-display\">f^\\nu=\\left(\\frac{\\mathbf J\\cdot\\mathbf E}{c},\\ \\rho\\mathbf E+\\mathbf J\\times\\mathbf B\\right).</span><p><b>Choose <span class=\"fl-inline\">\\nu=0</span>.</b> The time derivative gives <span class=\"fl-inline\">c^{-1}\\partial_t u</span>, the space derivatives sum to <span class=\"fl-inline\">c^{-1}\\nabla\\cdot\\mathbf S</span> and the source is <span class=\"fl-inline\">-\\mathbf J\\cdot\\mathbf E/c</span>. Multiply through by <span class=\"fl-inline\">c</span>.</p><span class=\"fl-display\">\\partial_t u+\\nabla\\cdot\\mathbf S=-\\mathbf J\\cdot\\mathbf E</span><p><b>Choose a spatial component <span class=\"fl-inline\">\\nu=j</span>.</b> The time derivative now acts on <span class=\"fl-inline\">cg_j</span> and the space derivatives act on the negative stress. Thus</p><span class=\"fl-display\">\\partial_t g_j-\\sum_i\\partial_i\\sigma^M_{ij}=-f^j .</span><p>Moving the terms gives the force on matter as stress divergence minus the rate of change of field momentum. Integrating over a fixed region recovers the traction on its boundary and the field momentum stored inside.</p><p>In a source-free region both right sides vanish. This allows a steady nonzero flux or a passing pulse. Under a boost different observers assign different densities and fluxes, related by transforming both tensor indices.</p>",
    "heading": "Read the energy and momentum equations separately"
   },
   {
    "body": "<p>Take a beam along <span class=\"fl-inline\">+x</span> with <span class=\"fl-inline\">\\mathbf E</span> along <span class=\"fl-inline\">y</span> and <span class=\"fl-inline\">\\mathbf B</span> along <span class=\"fl-inline\">z</span>. The <span class=\"fl-inline\">x</span> components of both fields vanish, so the diagonal stress is <span class=\"fl-inline\">\\sigma^M_{xx}=-u</span>. The outward flux of <span class=\"fl-inline\">x</span> momentum through a face normal to <span class=\"fl-inline\">+x</span> is therefore <span class=\"fl-inline\">T^{xx}=+u</span>. This gives a positive impulse to an absorber in the beam's path.</p><p>The symmetry of the electromagnetic tensor makes <span class=\"fl-inline\">T^{i0}=T^{0i}</span>, so the numerical table alone cannot distinguish the roles of the two indices. Some conventions also reverse the sign in the definition of stress. Keep the sign of the balance equation consistent with the chosen traction.</p>",
    "heading": "Why the sign of the stress matters"
   },
   {
    "body": "<p>Every entry has units of energy density. In particular <span class=\"fl-inline\">S_i/c=cg_i</span> in SI. A single traveling plane wave gives <span class=\"fl-inline\">|\\mathbf S|=cu</span> and <span class=\"fl-inline\">|\\mathbf g|=u/c</span>.</p><p>The trace is a metric contraction. Sum the three spatial stresses and use <span class=\"fl-inline\">\\sum_i\\delta_{ii}=3</span> to find <span class=\"fl-inline\">\\sum_i\\sigma^M_{ii}=-u</span>. Hence</p><span class=\"fl-display\">T^\\mu{}_\\mu=T^{00}-\\sum_i T^{ii}=u-u=0 .</span><p>Taking the ordinary sum of the four diagonal entries of the all-upper array would give <span class=\"fl-inline\">2u</span> and miss the metric signs.</p>",
    "heading": "Units, symmetry and trace"
   },
   {
    "body": "<p>Splitting total energy-momentum into field and matter parts inside macroscopic media is convention-dependent and can lead to Abraham-Minkowski subtleties. The displayed entries are for microscopic or vacuum fields in flat spacetime and the declared SI convention.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A flux of <span class=\"fl-inline\">1\\,\\mathrm{W/m^2}</span> gives momentum density <span class=\"fl-inline\">1/c^2</span> in <span class=\"fl-inline\">\\mathrm{kg/(m^2\\,s)}</span> when <span class=\"fl-inline\">c</span> is expressed in meters per second. Only after dividing the flux by <span class=\"fl-inline\">c</span> and multiplying the density by <span class=\"fl-inline\">c</span> do their numerical entries in <span class=\"fl-inline\">T</span> agree.</p>",
    "heading": "A units check for the mixed entries",
    "kind": "alert"
   },
   {
    "body": "<p>The stress-energy tensor controls radiation pressure, relativistic field transformations, local conservation, gravitational sourcing, and momentum exchange between fields and matter.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-31T-17-23.webp\" alt=\"Em Momentum Tensor · u Sx Sy Sz · Sx Txx Txy Txz · Sy Tyx Tyy Tyz · Sz Tzx Tzy Tzz · one rank-two object packages energy density, flux, momentum, and stress\"></button><figcaption>Energy density, energy flux, momentum density, and momentum flux occupy one four-tensor.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Two mutually incoherent vacuum beams of equal intensity <span class=\"fl-inline\">I</span> cross the same region, one along <span class=\"fl-inline\">+x</span> and one along <span class=\"fl-inline\">-x</span>. Find the averaged energy density, momentum density and <span class=\"fl-inline\">xx</span> momentum flux.</p><p>Each beam has energy density <span class=\"fl-inline\">I/c</span>. Their Poynting vectors point in opposite directions, so the vector sum and the mean momentum density vanish.</p><span class=\"fl-display\">T^{00}=\\frac{2I}{c},\\qquad T^{0x}=0.</span><p>For the left-moving beam, both its <span class=\"fl-inline\">x</span> momentum and its crossing velocity have reversed. Their product has the same sign as for the right-moving beam.</p><span class=\"fl-display\">T^{xx}=\\frac{2I}{c}.</span><p>A surface can therefore have zero net energy transport through it and a nonzero normal momentum flux. The incoherence assumption removes the need to track a stationary interference pattern.</p>",
    "heading": "Worked example - Two beams with no net energy flow",
    "kind": "example"
   },
   {
    "body": "<p>An opaque absorbing sheet is illuminated equally on its two faces by these beams. Does <span class=\"fl-inline\">T^{xx}=2I/c</span> mean it accelerates?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Each face receives pressure <span class=\"fl-inline\">I/c</span> into the sheet, in opposite directions. The net external force is zero even though both faces are under compression. A force on a body requires the balance of tractions over its whole boundary.</p>"
   },
   {
    "heading": "Worked example - A static field with momentum flux",
    "kind": "example",
    "body": "<p>A large parallel-plate capacitor has a uniform field <span class=\"fl-inline\">\\mathbf E=E\\hat{\\mathbf x}</span> in its vacuum gap and no magnetic field. Find the diagonal spatial entries of <span class=\"fl-inline\">T</span> and the force per area on the right plate. Take the exterior field to vanish and ignore edge effects.</p><p><b>Solution.</b> The Poynting vector and momentum density both vanish. Yet <span class=\"fl-inline\">u=\\epsilon_0 E^2/2</span> is nonzero. Along <span class=\"fl-inline\">x</span> the electric dyad supplies <span class=\"fl-inline\">\\epsilon_0E^2</span> and the diagonal subtraction removes <span class=\"fl-inline\">u</span>. In each transverse direction only the subtraction remains.</p><span class=\"fl-display\">(\\sigma^M_{xx},\\sigma^M_{yy},\\sigma^M_{zz})=(u,-u,-u)</span><span class=\"fl-display\">(T^{xx},T^{yy},T^{zz})=(-u,u,u)</span><p>Enclose the right plate by a thin surface. The gap face has outward normal <span class=\"fl-inline\">-\\hat{\\mathbf x}</span> and the exterior face has zero field. The Maxwell traction on the gap face is <span class=\"fl-inline\">-u\\hat{\\mathbf x}</span>, so the plates attract with pressure <span class=\"fl-inline\">u</span> despite the absence of energy transport.</p>"
   },
   {
    "heading": "Self-check · The missing factor of two in plate pressure",
    "kind": "check",
    "body": "<p>The surface charge magnitude on either plate is <span class=\"fl-inline\">\\sigma_q=\\epsilon_0E</span>. Why would multiplying it by the full gap field give twice the force per area? Which field should a plate feel?</p>",
    "answer": "<p>Each ideal sheet contributes a field of magnitude <span class=\"fl-inline\">\\sigma_q/(2\\epsilon_0)</span>. The two fields reinforce in the gap. Only the other sheet's field acts on a plate in the force calculation. Equivalently, take the average of the limiting fields just outside and just inside the gap.</p><span class=\"fl-display\">p=\\sigma_q\\frac E2=\\frac{\\epsilon_0 E^2}{2}=u</span><p>This agrees with the surface integral of Maxwell stress. The two forces are equal and opposite.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 17,
  "groups": [
   {
    "body": "<p><b>Problem.</b> In a principal plane let <span class=\"fl-inline\">\\alpha_x=4a</span>, <span class=\"fl-inline\">\\alpha_y=a</span> with <span class=\"fl-inline\">a&gt;0</span> and <span class=\"fl-inline\">\\mathbf E=E_0(\\hat{\\mathbf x}+\\hat{\\mathbf y})/\\sqrt2</span>, <span class=\"fl-inline\">E_0&gt;0</span>. Find the direction of <span class=\"fl-inline\">\\mathbf P</span>.</p><p><b>Solution.</b> The two equal field components are multiplied by different principal values.</p><span class=\"fl-display\">\\mathbf P=\\frac{aE_0}{\\sqrt2}(4\\hat{\\mathbf x}+\\hat{\\mathbf y}),\\qquad \\tan\\theta_P=\\frac{P_y}{P_x}=\\frac14.</span><p>The field is at <span class=\"fl-inline\">45^\\circ</span> and the polarization at <span class=\"fl-inline\">14.0^\\circ</span> from <span class=\"fl-inline\">+x</span>, tilted toward the more responsive axis.</p><p><b>Extension.</b> Parallel vectors require <span class=\"fl-inline\">E_xP_y-E_yP_x=-3aE_xE_y=0</span>. Thus only the two principal axes work here. Equal principal coefficients would allow every direction.</p>",
    "heading": "Worked Example 1 - Polarization away from the field",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Express <span class=\"fl-inline\">\\alpha=\\operatorname{diag}(a,b)</span> after rotating the coordinate axes counterclockwise through <span class=\"fl-inline\">\\theta</span>. When is the cross term largest in magnitude?</p><p><b>Solution.</b> Put <span class=\"fl-inline\">c=\\cos\\theta</span> and <span class=\"fl-inline\">s=\\sin\\theta</span>. Using rows equal to the new unit axes in old components fixes the sign.</p><span class=\"fl-display\">R=\\begin{pmatrix}c&amp;s\\\\-s&amp;c\\end{pmatrix},\\qquad \\alpha'=R\\alpha R^{\\mathsf T}.</span><span class=\"fl-display\">\\alpha'=\\begin{pmatrix}ac^2+bs^2&amp;(b-a)sc\\\\(b-a)sc&amp;as^2+bc^2\\end{pmatrix}.</span><p><b>Check.</b> The trace stays <span class=\"fl-inline\">a+b</span>. Since <span class=\"fl-inline\">sc=\\sin(2\\theta)/2</span>, a <span class=\"fl-inline\">45^\\circ</span> turn makes both diagonal entries <span class=\"fl-inline\">(a+b)/2</span> and maximizes <span class=\"fl-inline\">|\\alpha'_{xy}|</span> at <span class=\"fl-inline\">|a-b|/2</span>. For <span class=\"fl-inline\">a=b</span> it vanishes at every angle.</p>",
    "heading": "Worked Example 2 - Rotate a diagonal tensor",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> At fixed positive energy <span class=\"fl-inline\">u_0</span>, compare the semi-axes of <span class=\"fl-inline\">\\alpha_1E_1^2+\\alpha_2E_2^2=2u_0</span> for positive principal coefficients.</p><p><b>Solution.</b> Set <span class=\"fl-inline\">E_2=0</span> to find the first intercept and <span class=\"fl-inline\">E_1=0</span> for the second. The positive lengths are</p><span class=\"fl-display\">A_i=\\sqrt{\\frac{2u_0}{\\alpha_i}},\\qquad \\frac{A_1}{A_2}=\\sqrt{\\frac{\\alpha_2}{\\alpha_1}}.</span><p>If <span class=\"fl-inline\">\\alpha_1=4\\alpha_2</span>, half the field along axis 1 produces the same energy as a field along axis 2.</p><p><b>Check.</b> For equal coefficients <span class=\"fl-inline\">\\alpha</span>, the equation reduces to <span class=\"fl-inline\">E_1^2+E_2^2=2u_0/\\alpha</span>. Every direction in that plane has the same intercept.</p>",
    "heading": "Worked Example 3 - Read an energy ellipse",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Find the principal values and axes of the symmetric response with <span class=\"fl-inline\">\\alpha_{xx}=3a</span>, <span class=\"fl-inline\">\\alpha_{yy}=a</span>, <span class=\"fl-inline\">\\alpha_{xy}=a</span> for <span class=\"fl-inline\">a&gt;0</span>.</p><p><b>Solution.</b> Divide by <span class=\"fl-inline\">a</span> and write the eigenvalue as <span class=\"fl-inline\">a\\lambda</span>. The characteristic equation is</p><span class=\"fl-display\">(3-\\lambda)(1-\\lambda)-1=\\lambda^2-4\\lambda+2=0.</span><p>The principal values are <span class=\"fl-inline\">a(2\\pm\\sqrt2)</span>. For the larger value, the first row gives <span class=\"fl-inline\">v_y/v_x=\\lambda-3=\\sqrt2-1</span>. The principal direction is <span class=\"fl-inline\">22.5^\\circ</span> from <span class=\"fl-inline\">+x</span>. The other axis is perpendicular.</p><p><b>Check.</b> The sum is <span class=\"fl-inline\">4a</span> and the product is <span class=\"fl-inline\">2a^2</span>, matching the trace and determinant. The double-angle formula gives <span class=\"fl-inline\">\\tan 2\\theta=2a/(3a-a)=1</span>, consistent with the chosen direction.</p>",
    "heading": "Worked Example 4 - Principal direction of a symmetric map",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two point masses <span class=\"fl-inline\">m</span> lie at <span class=\"fl-inline\">(\\pm a,0,0)</span>. Find the inertia tensor about the origin. What happens to the product of inertia if both masses move to <span class=\"fl-inline\">y=b</span>?</p><p><b>Solution.</b> In <span class=\"fl-inline\">I_{ij}=\\sum m(r^2\\delta_{ij}-r_i r_j)</span> the <span class=\"fl-inline\">x</span> entry of each mass is zero. The other two each receive <span class=\"fl-inline\">ma^2</span> per mass.</p><span class=\"fl-display\">I=\\operatorname{diag}(0,2ma^2,2ma^2).</span><p>The trace <span class=\"fl-inline\">4ma^2</span> agrees with <span class=\"fl-inline\">2\\sum mr^2</span>. The zero moment is for rotation about the line of the two point masses.</p><p><b>Extension.</b> At <span class=\"fl-inline\">(\\pm a,b,0)</span> the tensor entry <span class=\"fl-inline\">I_{xy}=-m(ab-ab)=0</span> still cancels. The diagonal entries become <span class=\"fl-inline\">2mb^2</span>, <span class=\"fl-inline\">2ma^2</span> and <span class=\"fl-inline\">2m(a^2+b^2)</span> about the original axes.</p>",
    "heading": "Worked Example 5 - Inertia of two point masses",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A rigid body has principal moments <span class=\"fl-inline\">I_1\\ne I_2</span> and angular velocity <span class=\"fl-inline\">(\\omega,\\omega,0)</span> with <span class=\"fl-inline\">\\omega\\ne0</span>. Find its angular momentum and kinetic energy.</p><p><b>Solution.</b> Multiply by the diagonal inertia tensor to obtain</p><span class=\"fl-display\">\\mathbf L=(I_1\\omega,I_2\\omega,0),\\qquad \\boldsymbol\\omega\\times\\mathbf L=(I_2-I_1)\\omega^2\\hat{\\mathbf z}.</span><p>The nonzero cross product rules out alignment. It vanishes if the two moments are equal.</p><p><b>Check.</b> The kinetic energy from the two rotations is</p><span class=\"fl-display\">K=\\tfrac12 I_1\\omega^2+\\tfrac12 I_2\\omega^2=\\tfrac12\\boldsymbol\\omega\\cdot\\mathbf L.</span>",
    "heading": "Worked Example 6 - Misalignment of angular momentum",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Invert both polar vectors <span class=\"fl-inline\">\\mathbf a</span> and <span class=\"fl-inline\">\\mathbf b</span> through the origin. How does their cross product transform? Compare with a single mirror.</p><p><b>Solution.</b> Each input changes sign. Bilinearity therefore gives</p><span class=\"fl-display\">(-\\mathbf a)\\times(-\\mathbf b)=\\mathbf a\\times\\mathbf b=\\mathbf c.</span><p>The result is axial. Under an orthogonal transformation <span class=\"fl-inline\">R</span> it obeys <span class=\"fl-inline\">\\mathbf c'=\\det(R)R\\mathbf c</span>. For inversion <span class=\"fl-inline\">R=-I</span> the two minus signs cancel.</p><p><b>Mirror check.</b> Reflection through the <span class=\"fl-inline\">xy</span> plane has <span class=\"fl-inline\">R=\\operatorname{diag}(1,1,-1)</span> and determinant <span class=\"fl-inline\">-1</span>. The axial vector becomes <span class=\"fl-inline\">(-c_x,-c_y,c_z)</span>, leaving its normal component unchanged.</p>",
    "heading": "Worked Example 7 - Parity of a cross product",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> With <span class=\"fl-inline\">\\sigma=\\operatorname{diag}(p,2p,0)</span> for <span class=\"fl-inline\">p&gt;0</span>, find the traction on a plane normal to <span class=\"fl-inline\">\\mathbf n=(\\hat{\\mathbf x}+\\hat{\\mathbf y})/\\sqrt2</span>. Is its shear maximal?</p><p><b>Solution.</b> Multiply by the unit normal and subtract the normal projection.</p><span class=\"fl-display\">\\mathbf t=\\frac p{\\sqrt2}(1,2,0),\\qquad t_n=\\mathbf n\\cdot\\mathbf t=\\frac{3p}{2}.</span><span class=\"fl-display\">\\mathbf t_{\\rm shear}=\\mathbf t-t_n\\mathbf n=\\frac{p}{2\\sqrt2}(-1,1,0).</span><p>The shear magnitude is <span class=\"fl-inline\">p/2</span>. For normals in the <span class=\"fl-inline\">xy</span> plane it varies as <span class=\"fl-inline\">p|\\sin\\theta\\cos\\theta|</span>, largest at <span class=\"fl-inline\">45^\\circ</span> to the principal axes.</p><p><b>Extension.</b> In three dimensions the extreme principal stresses are <span class=\"fl-inline\">2p</span> and zero. The maximum shear is half their difference, <span class=\"fl-inline\">p</span>, attained for <span class=\"fl-inline\">\\mathbf n=(\\hat{\\mathbf y}\\pm\\hat{\\mathbf z})/\\sqrt2</span>. Indeed <span class=\"fl-inline\">|\\mathbf t_{\\rm shear}|^2=|\\sigma\\mathbf n|^2-t_n^2\\le 2pt_n-t_n^2\\le p^2</span>.</p>",
    "heading": "Worked Example 8 - Traction on an inclined plane",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Show that an isotropic pressure <span class=\"fl-inline\">p&gt;0</span> gives purely normal traction on every plane. Add uniaxial tension <span class=\"fl-inline\">T</span> along <span class=\"fl-inline\">z</span> and identify the principal stresses.</p><p><b>Solution.</b> Pressure gives <span class=\"fl-inline\">\\sigma=-pI</span>, so <span class=\"fl-inline\">\\mathbf t=\\sigma\\mathbf n=-p\\mathbf n</span>. Its shear vanishes for every unit normal. Subtracting the mean stress leaves zero deviatoric stress.</p><p><b>Extension.</b> Adding <span class=\"fl-inline\">T\\hat{\\mathbf z}\\hat{\\mathbf z}^{\\mathsf T}</span> gives</p><span class=\"fl-display\">\\sigma=\\operatorname{diag}(-p,-p,T-p).</span><p>The first two principal stresses remain equal. At <span class=\"fl-inline\">T=p</span> the axial traction vanishes even though the transverse planes remain under compression.</p>",
    "heading": "Worked Example 9 - Hydrostatic stress",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Why can a conservative linear elastic solid in three dimensions require 21 compliance constants before applying crystal symmetry?</p><p><b>Solution.</b> Both symmetric stress and symmetric strain have three diagonal and three independent shear components. In work-conjugate coordinates this gives a <span class=\"fl-inline\">6\\times6</span> map. Energy reciprocity makes the map symmetric, so the number of free entries is</p><span class=\"fl-display\">6+\\frac{6(6-1)}{2}=21.</span><p>Without reciprocity the map between these six-component spaces could have 36 entries.</p><p><b>Extension.</b> An isotropic solid has only one response to a uniform pressure and one to a traceless shear. For bulk modulus <span class=\"fl-inline\">K</span> and shear modulus <span class=\"fl-inline\">G</span>,</p><span class=\"fl-display\">\\varepsilon=\\frac{\\operatorname{tr}\\sigma}{9K}I+\\frac{1}{2G}\\left(\\sigma-\\frac{\\operatorname{tr}\\sigma}{3}I\\right).</span><p>The first term accounts for all volume change and the second has zero trace.</p>",
    "heading": "Worked Example 10 - Count elastic constants",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Test the law <span class=\"fl-inline\">E_i=\\sum_{jk}d_{ijk}\\sigma_{jk}</span> under inversion in a centrosymmetric bulk crystal.</p><p><b>Solution.</b> Stress has two polar indices and is unchanged under inversion. The electric field has one and reverses. Invariance of the material would therefore require</p><span class=\"fl-display\">-E_i=\\sum_{jk}d_{ijk}\\sigma_{jk}=E_i.</span><p>Only zero induced field works for every applied stress. The piezoelectric coefficients acting on symmetric stress must vanish.</p><p><b>Extension.</b> An electric-dipole polarization quadratic in the electric field faces the same test. Two factors of <span class=\"fl-inline\">\\mathbf E</span> are inversion-even while <span class=\"fl-inline\">\\mathbf P</span> is odd. At a surface the missing inversion symmetry can permit such a response.</p>",
    "heading": "Worked Example 11 - Inversion forbids piezoelectricity",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A vacuum plane wave travels along <span class=\"fl-inline\">+z</span> with mean energy density <span class=\"fl-inline\">u</span>. Find its mean energy flux, momentum density and force on a perfectly absorbing area <span class=\"fl-inline\">A</span> at normal incidence.</p><p><b>Solution.</b> A layer of thickness <span class=\"fl-inline\">c\\,dt</span> crosses the surface in time <span class=\"fl-inline\">dt</span>. Each unit of wave energy carries momentum <span class=\"fl-inline\">1/c</span> along <span class=\"fl-inline\">z</span>, so</p><span class=\"fl-display\">\\mathbf S=uc\\,\\hat{\\mathbf z},\\qquad \\mathbf g=\\frac{\\mathbf S}{c^2}=\\frac{u}{c}\\hat{\\mathbf z}.</span><p>The scaled entries are <span class=\"fl-inline\">T^{0z}=T^{z0}=u</span>. The longitudinal momentum flux is <span class=\"fl-inline\">T^{zz}=-\\sigma^M_{zz}=u</span> in this chapter’s convention.</p><p><b>Check.</b> Absorbing the momentum delivered each second gives <span class=\"fl-inline\">F_z=Au=A|\\mathbf S|/c</span>. The pressure has the same units as energy per volume.</p>",
    "heading": "Worked Example 12 - Plane-wave stress-energy",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Can a field directed entirely along <span class=\"fl-inline\">x</span> produce a <span class=\"fl-inline\">y</span> component of polarization?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. A tilted laboratory basis can give <span class=\"fl-inline\">P_y=\\alpha_{yx}E_x</span> with <span class=\"fl-inline\">\\alpha_{yx}\\ne0</span>. Along a principal axis that transverse component vanishes.</p>"
   },
   {
    "body": "<p><b>Question.</b> What remains invariant when the axes rotate?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The physical map and scalar predictions are unchanged. Orthogonal similarity <span class=\"fl-inline\">\\alpha'=R\\alpha R^{\\mathsf T}</span> preserves eigenvalues and thus trace and determinant, even though individual components can change.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does an equilibrium polarizability tensor become symmetric?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Reversible work around a closed rectangle in field space must vanish. The two orders of changing <span class=\"fl-inline\">E_x,E_y</span> differ in work by <span class=\"fl-inline\">(\\alpha_{yx}-\\alpha_{xy})E_xE_y</span>. Vanishing for all rectangles forces equal cross coefficients.</p>"
   },
   {
    "body": "<p><b>Question.</b> Is the longest energy-ellipsoid axis the most polarizable direction?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. For positive principal coefficients, the fixed-energy intercept is <span class=\"fl-inline\">\\sqrt{2u_0/\\alpha_i}</span>. A long intercept means that a larger field is needed for the same energy, identifying a smaller coefficient.</p>"
   },
   {
    "body": "<p><b>Question.</b> When are angular momentum and angular velocity parallel?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> For nonzero angular momentum, alignment means <span class=\"fl-inline\">I\\boldsymbol\\omega=\\lambda\\boldsymbol\\omega</span>. The rotation must be about a principal direction. Any direction within a degenerate principal subspace qualifies.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is torque unchanged by spatial inversion?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Both polar vectors reverse under inversion. Torque is axial, so <span class=\"fl-inline\">\\boldsymbol\\tau'=(-\\mathbf r)\\times(-\\mathbf F)=\\mathbf r\\times\\mathbf F</span>. Reflection in a single plane instead reverses the two tangential components.</p>"
   },
   {
    "body": "<p><b>Question.</b> Does diagonal stress imply zero shear on every plane?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. A diagonal tensor sends a principal normal into its own direction. On an oblique plane unequal principal stresses can tilt the traction away from the normal. Only a scalar multiple of the identity gives zero shear on every plane.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why are <span class=\"fl-inline\">\\mathbf S/c</span> and <span class=\"fl-inline\">c\\mathbf g</span> equal in a vacuum field?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> In vacuum <span class=\"fl-inline\">\\mathbf S=\\mathbf E\\times\\mathbf B/\\mu_0</span> and <span class=\"fl-inline\">\\mathbf g=\\epsilon_0\\mathbf E\\times\\mathbf B</span>. Since <span class=\"fl-inline\">\\mu_0\\epsilon_0=1/c^2</span>, the two scaled vectors coincide and have energy-density units.</p>"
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
