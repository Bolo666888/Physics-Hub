Feynman.add('2-31', 'answers', {
 "MCQ-01": {
  "answer": "D",
  "page": 3,
  "why": "<p>Fix the output row <span class=\"fl-inline\">i=y</span> and expand the sum over input directions. The term multiplying <span class=\"fl-inline\">E_x</span> is <span class=\"fl-inline\">\\alpha_{yx}</span>. Experimentally, change only the <span class=\"fl-inline\">x</span> field and measure the slope <span class=\"fl-inline\">\\partial P_y/\\partial E_x</span>. Interchanging the indices exchanges drive and response.</p>",
  "other": {
   "A": "<p>This describes <span class=\"fl-inline\">\\alpha_{xy}</span>. The first subscript selects the measured polarization and the second selects the applied field.</p>",
   "B": "<p>Rotating the coordinate axes can mix this entry with other entries. Its value is a component in a chosen basis.</p>",
   "C": "<p>A response coefficient has units of polarization divided by electric field. Energy density involves a product of field and polarization.</p>"
  }
 },
 "MCQ-02": {
  "answer": "B",
  "page": 3,
  "why": "<p>If every direction is an eigenvector, try two coordinate axes and then their sum. The sum can retain its direction only when the two eigenvalues are equal. Repeating for each pair gives <span class=\"fl-inline\">\\boldsymbol\\alpha=\\alpha I</span>. Symmetry alone permits three different eigenvalues.</p>",
  "other": {
   "A": "<p>With an off-diagonal entry, a field along the corresponding input axis can produce a response along a different axis.</p>",
   "C": "<p>For example, <span class=\"fl-inline\">\\operatorname{diag}(1,2,3)</span> maps <span class=\"fl-inline\">(1,1,0)</span> to <span class=\"fl-inline\">(1,2,0)</span>. The matrix is symmetric but the directions differ.</p>",
   "D": "<p>At zero field there is no direction to compare. The question tests all nonzero fields.</p>"
  }
 },
 "MCQ-03": {
  "answer": "C",
  "page": 4,
  "why": "<p>Substitute <span class=\"fl-inline\">\\mathbf P=\\boldsymbol\\alpha\\mathbf E</span> into <span class=\"fl-inline\">\\mathbf P'=R\\mathbf P</span> and use <span class=\"fl-inline\">\\mathbf E=R^T\\mathbf E'</span>. Reading off the coefficient of <span class=\"fl-inline\">\\mathbf E'</span> gives <span class=\"fl-inline\">\\boldsymbol\\alpha'=R\\boldsymbol\\alpha R^T</span>. Both the output and the input must be expressed in the new axes.</p>",
  "other": {
   "A": "<p>Left multiplication alone transforms the output. The input field also has new components and requires an inverse transformation.</p>",
   "B": "<p>Addition does not express a change of basis. Even taking <span class=\"fl-inline\">R=I</span> would change the tensor by an identity matrix.</p>",
   "D": "<p>With the specified convention the output must transform by <span class=\"fl-inline\">R</span> and the input by <span class=\"fl-inline\">R^T</span>. Two transposes generally fail this test.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 4,
  "why": "<p>The sum over both indices is <span class=\"fl-inline\">\\mathbf E^T\\boldsymbol\\alpha\\mathbf E=\\mathbf E\\cdot\\mathbf P</span>. Inserting the rotated components cancels adjacent factors <span class=\"fl-inline\">R^TR</span>. A single component such as <span class=\"fl-inline\">\\alpha_{xy}</span> can change while this scalar stays fixed.</p>",
  "other": {
   "A": "<p>An off-diagonal entry can be zero in the principal frame and nonzero after an oblique rotation.</p>",
   "C": "<p>The projection onto the first coordinate axis changes as that axis turns relative to the field.</p>",
   "D": "<p>A row gives output along a particular axis. A rotation changes that projection as well as the input coordinates.</p>"
  }
 },
 "MCQ-05": {
  "answer": "A",
  "page": 5,
  "why": "<p>For reversible quasistatic work <span class=\"fl-inline\">du=\\mathbf E\\cdot d\\mathbf P</span>, going around a small rectangle in the <span class=\"fl-inline\">E_x,E_y</span> plane must return the stored energy to its initial value. The work is proportional to <span class=\"fl-inline\">\\alpha_{xy}-\\alpha_{yx}</span>. Zero work for every rectangle requires equality.</p>",
  "other": {
   "B": "<p>An antisymmetric matrix can also transform as a rank-two tensor. Equilibrium work supplies an additional physical restriction.</p>",
   "C": "<p>A coordinate rotation cannot remove a nonzero antisymmetric part. Symmetry of the response must have a physical origin.</p>",
   "D": "<p>A general three-by-three response has nine entries. Counting field components does not equate the two mixed responses.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 5,
  "why": "<p>In principal coordinates the constant-energy surface obeys <span class=\"fl-inline\">\\sum_i\\alpha_i E_i^2=2u_0</span>. On axis <span class=\"fl-inline\">i</span> the intercept has magnitude <span class=\"fl-inline\">\\sqrt{2u_0/\\alpha_i}</span>. A weak response stores less energy at a given field, so it takes more field to reach <span class=\"fl-inline\">u_0</span>.</p>",
  "other": {
   "B": "<p>The largest coefficient makes the prescribed energy attainable with the <b>smallest</b> field along its axis.</p>",
   "C": "<p>Equal intercepts in all directions would describe a sphere and require equal eigenvalues.</p>",
   "D": "<p>Positive definiteness excludes negative eigenvalues. An indefinite quadratic form need not give a closed ellipsoid.</p>"
  }
 },
 "MCQ-07": {
  "answer": "D",
  "page": 6,
  "why": "<p>The spectral theorem gives real eigenvalues and mutually orthogonal eigenvectors for a real symmetric matrix. Within any repeated-eigenvalue subspace choose orthonormal vectors. In this basis each column has only its own diagonal entry.</p>",
  "other": {
   "A": "<p>Choosing principal axes changes the matrix representation while leaving the eigenvalues unchanged. Only the zero tensor has all eigenvalues zero in this symmetric case.</p>",
   "B": "<p>Distinct eigenvalues give orthogonal eigenvectors. A repeated eigenspace also admits an orthonormal basis.</p>",
   "C": "<p>A change in the coordinates used to describe the response moves no atoms and alters no material parameters.</p>"
  }
 },
 "MCQ-08": {
  "answer": "D",
  "page": 6,
  "why": "<p>Cubic half-turns force cross terms to vanish in the cubic axes. Symmetries that permute the axes make all three diagonal entries equal. The resulting multiple of the identity gives isotropic second-rank response even though the atomic lattice has discrete symmetry.</p>",
  "other": {
   "A": "<p>A common nonzero diagonal coefficient is compatible with every cubic rotation. It produces a finite polarization along an applied field.</p>",
   "B": "<p>Mixed entries change sign under suitable half-turns and must vanish. The other cubic rotations equate the remaining entries.</p>",
   "C": "<p>A discrete cubic arrangement can give an isotropic linear response without being invariant under arbitrary rotations at the atomic level.</p>"
  }
 },
 "MCQ-09": {
  "answer": "B",
  "page": 7,
  "why": "<p>Rigid rotation gives each mass velocity <span class=\"fl-inline\">\\boldsymbol\\omega\\times\\mathbf r_a</span>. Expand the angular momentum of one mass using a triple product.</p><span class=\"fl-display\">\\mathbf r\\times(\\boldsymbol\\omega\\times\\mathbf r)=r^2\\boldsymbol\\omega-\\mathbf r(\\mathbf r\\cdot\\boldsymbol\\omega)</span><p>Multiply by <span class=\"fl-inline\">m_a</span> and sum over the masses. The coefficient of <span class=\"fl-inline\">\\omega_j</span> in <span class=\"fl-inline\">L_i</span> is <span class=\"fl-inline\">\\sum_a m_a(r_a^2\\delta_{ij}-r_{a,i}r_{a,j})</span>. For <span class=\"fl-inline\">i=j=z</span> this reduces to <span class=\"fl-inline\">\\sum_a m_a(x_a^2+y_a^2)</span>, the familiar axial moment.</p>",
  "other": {
   "A": "<p>A mass on the rotation axis should contribute zero about that axis. This expression counts its axial coordinate squared instead.</p>",
   "C": "<p>A moment of inertia carries two powers of length. The mass alone leaves the distance to the rotation axis unspecified.</p>",
   "D": "<p>Moving a mass along one axis can increase the moment about a perpendicular axis without changing the moment about the first.</p>"
  }
 },
 "MCQ-10": {
  "answer": "A",
  "page": 7,
  "why": "<p>In principal coordinates <span class=\"fl-inline\">L_i=I_i\\omega_i</span>. For alignment there must be one factor relating all nonzero pairs of components. If two occupied axes have different moments, their component ratios differ, so the vectors cannot be parallel.</p>",
  "other": {
   "B": "<p>A rigid body can rotate about an oblique axis. Multiplication by unequal principal moments then changes the direction.</p>",
   "C": "<p>At rest both vectors vanish and neither specifies a direction. Misalignment can occur during actual rotation.</p>",
   "D": "<p>A spherically symmetric mass distribution has equal principal moments and multiplies every angular velocity by the same scalar.</p>"
  }
 },
 "MCQ-11": {
  "answer": "C",
  "page": 8,
  "why": "<p>Antisymmetry gives <span class=\"fl-inline\">A_{ii}=0</span> and <span class=\"fl-inline\">A_{ji}=-A_{ij}</span>. Only one number from each of the pairs <span class=\"fl-inline\">xy</span>, <span class=\"fl-inline\">yz</span> and <span class=\"fl-inline\">zx</span> is free. Equivalently there are <span class=\"fl-inline\">3(3-1)/2=3</span> independent components.</p>",
  "other": {
   "A": "<p>Nine entries are free only before imposing any symmetry. Each diagonal entry here equals its own negative.</p>",
   "B": "<p>Six is the count for a symmetric tensor, which allows three independent diagonal entries.</p>",
   "D": "<p>One independent pair would exhaust a two-dimensional array. In three dimensions there are three coordinate planes.</p>"
  }
 },
 "MCQ-12": {
  "answer": "A",
  "page": 8,
  "why": "<p>A cross product carries an orientation. For an orthogonal <span class=\"fl-inline\">R</span>, <span class=\"fl-inline\">(R\\mathbf a)\\times(R\\mathbf b)=\\det(R)R(\\mathbf a\\times\\mathbf b)</span>. A reflection has determinant <span class=\"fl-inline\">-1</span>, so the axial-vector rule contains one extra sign.</p>",
  "other": {
   "B": "<p>This rule applies to polar vectors. A reflection reverses handedness and introduces an extra sign in a cross product.</p>",
   "C": "<p>An orthogonal transformation preserves the magnitude of an axial vector. Reflection cannot reduce a nonzero vector to zero.</p>",
   "D": "<p>Under proper rotations the components of an axial vector still mix like those of any ordinary vector.</p>"
  }
 },
 "MCQ-13": {
  "answer": "B",
  "page": 9,
  "why": "<p>In <span class=\"fl-inline\">t_i=\\sum_j\\sigma_{ij}n_j</span>, take the outward unit normal to be <span class=\"fl-inline\">\\hat{\\mathbf y}</span>. Then <span class=\"fl-inline\">n_y=1</span> and only column <span class=\"fl-inline\">y</span> survives. That column lists all three traction components on the face normal to <span class=\"fl-inline\">y</span>.</p>",
  "other": {
   "A": "<p>The free index <span class=\"fl-inline\">i</span> selects the component of the resulting traction. The summed index <span class=\"fl-inline\">j</span> selects which face contributes.</p>",
   "C": "<p>The formula uses three spatial directions for each index. Time can enter through the values of the stress components.</p>",
   "D": "<p>Rank counts the number of indices. The value of <span class=\"fl-inline\">j</span> instead runs through the three normal directions.</p>"
  }
 },
 "MCQ-14": {
  "answer": "C",
  "page": 9,
  "why": "<p>If the tetrahedron has size <span class=\"fl-inline\">h</span>, a bounded body force per volume contributes order <span class=\"fl-inline\">h^3</span>. Face tractions contribute order <span class=\"fl-inline\">h^2</span>. Dividing the momentum balance by face area and letting <span class=\"fl-inline\">h</span> tend to zero removes both the bounded body force and the inertia term.</p>",
  "other": {
   "A": "<p>A finite gravitational force per volume is allowed. Its total force decreases faster with size than the leading surface forces.</p>",
   "B": "<p>Stress has dimensions of force per area. Multiplying by a face area gives the force in the balance.</p>",
   "D": "<p>The four faces are essential. Three coordinate faces determine the traction on the inclined fourth face.</p>"
  }
 },
 "MCQ-15": {
  "answer": "B",
  "page": 10,
  "why": "<p>The shear tractions on opposite faces produce a torque proportional to <span class=\"fl-inline\">(\\sigma_{yx}-\\sigma_{xy})</span> times the element volume. With no independent couples or intrinsic angular momentum, the leading torque must vanish. The same argument about each axis gives <span class=\"fl-inline\">\\sigma_{ij}=\\sigma_{ji}</span>.</p>",
  "other": {
   "A": "<p>Uniform unequal shear components can have zero divergence while exerting a net torque on a small element.</p>",
   "C": "<p>A coordinate change cannot remove an antisymmetric part with nonzero magnitude. Physical torque balance supplies the missing condition.</p>",
   "D": "<p>Pressure fixes only the isotropic part of stress. Symmetry must also hold for the shear components in an ordinary continuum.</p>"
  }
 },
 "MCQ-16": {
  "answer": "D",
  "page": 10,
  "why": "<p>On every oriented face pressure supplies an inward traction of magnitude <span class=\"fl-inline\">p</span> per unit area. A linear map sending each unit normal <span class=\"fl-inline\">\\mathbf n</span> to <span class=\"fl-inline\">-p\\mathbf n</span> is <span class=\"fl-inline\">-pI</span>. Its diagonal entries are negative for positive pressure in the tension-positive convention.</p>",
  "other": {
   "A": "<p>Pressure is a scalar. An outer product of one vector would supply a preferred axis and could not press on every face equally.</p>",
   "B": "<p>A zero tensor gives zero traction on every face, including a face immersed in fluid under positive pressure.</p>",
   "C": "<p>The alternating symbol has a third free index here. Pressure must map each face normal directly to a parallel inward traction.</p>"
  }
 },
 "MCQ-17": {
  "answer": "A",
  "page": 11,
  "why": "<p>Opposite faces have opposite normals. For a stress varying with position, their unequal tractions leave a net force. Dividing by the element volume yields the contribution <span class=\"fl-inline\">\\sum_j\\partial_j\\sigma_{ij}</span> to force per volume. Under pure pressure it reduces to <span class=\"fl-inline\">-\\nabla p</span>.</p>",
  "other": {
   "B": "<p>Opposite faces can feel different tractions in a single fixed frame. The imbalance contributes a real net force.</p>",
   "C": "<p>The divergence has units of force per volume. Integrating it gives the resultant surface force on a body.</p>",
   "D": "<p>Contracting one derivative index with one stress index leaves a free spatial index. The result is a vector.</p>"
  }
 },
 "MCQ-18": {
  "answer": "D",
  "page": 11,
  "why": "<p>A Cartesian tensor must transform once for each free index. For a four-index tensor in orthonormal axes with <span class=\"fl-inline\">v'_i=R_{ij}v_j</span>, summing repeated indices gives</p><span class=\"fl-display\">C'_{ijkl}=R_{ia}R_{jb}R_{kc}R_{ld}C_{abcd}.</span>",
  "other": {
   "A": "<p>One factor transforms a vector. It would leave three tensor indices tied to the old axes.</p>",
   "B": "<p>Even rank removes an overall sign under inversion. An ordinary rotation can still mix components.</p>",
   "C": "<p>An infinitesimal angle multiplies combinations of existing components. Adding an angle would turn even the zero tensor into a nonzero array.</p>"
  }
 },
 "MCQ-19": {
  "answer": "C",
  "page": 12,
  "why": "<p>A symmetric strain and symmetric stress each have six independent components. The response acts between two six-dimensional spaces. For a quadratic elastic energy its matrix of second derivatives is symmetric. Counting the diagonal and one triangle gives <span class=\"fl-inline\">6+6(5)/2=21</span>.</p>",
  "other": {
   "A": "<p>A general fourth-rank array in three dimensions has <span class=\"fl-inline\">3^4=81</span> entries before symmetries are imposed.</p>",
   "B": "<p>There are three independent basis directions. The number 21 counts unordered pairs, with repetition, among six strain coordinates.</p>",
   "D": "<p>Cubic symmetry would reduce the independent elastic constants further to three. The upper bound allows much lower symmetry.</p>"
  }
 },
 "MCQ-20": {
  "answer": "A",
  "page": 12,
  "why": "<p>Under inversion a polar electric field reverses while stress, with two spatial indices, is unchanged. In an inversion-symmetric crystal the same stress would then have to be both proportional to <span class=\"fl-inline\">\\mathbf E</span> and to <span class=\"fl-inline\">-\\mathbf E</span>. The linear coupling must vanish.</p>",
  "other": {
   "B": "<p>Crystals can sustain pressure, tension and shear. Inversion leaves a given stress unchanged even when it is nonzero.</p>",
   "C": "<p>Material symmetry matters. A noncentrosymmetric crystal can support a polar third-rank coupling between stress and electric polarization.</p>",
   "D": "<p>The field is a polar vector. Inverting the spatial axes reverses every component.</p>"
  }
 },
 "MCQ-21": {
  "answer": "C",
  "page": 13,
  "why": "<p>In vacuum <span class=\"fl-inline\">\\mathbf S=\\mathbf E\\times\\mathbf B/\\mu_0</span> and <span class=\"fl-inline\">\\mathbf g=\\epsilon_0\\mathbf E\\times\\mathbf B</span>. Using <span class=\"fl-inline\">\\epsilon_0\\mu_0=1/c^2</span> gives <span class=\"fl-inline\">\\mathbf g=\\mathbf S/c^2</span>. The momentum follows the direction of energy transport.</p>",
  "other": {
   "A": "<p>For radiation the energy flux has magnitude <span class=\"fl-inline\">cu</span> and momentum density has magnitude <span class=\"fl-inline\">u/c</span>. Multiplying by <span class=\"fl-inline\">c^2</span> reverses the conversion.</p>",
   "B": "<p>The Poynting vector measures energy per area per time. Momentum per volume requires the SI conversion involving the speed of light.</p>",
   "D": "<p>A traveling wave transfers momentum to an absorbing surface. Its energy flow gives a nonzero momentum density.</p>"
  }
 },
 "MCQ-22": {
  "answer": "D",
  "page": 13,
  "why": "<p>In a local balance law, a spatial divergence measures the flux out through nearby faces. For fixed spatial momentum component <span class=\"fl-inline\">j</span>, <span class=\"fl-inline\">T^{ij}</span> describes its flow through a face normal to <span class=\"fl-inline\">i</span>. A beam along <span class=\"fl-inline\">x</span> carries <span class=\"fl-inline\">x</span> momentum through an <span class=\"fl-inline\">x</span> face.</p>",
  "other": {
   "A": "<p>Each entry predicts measurable momentum transport across an oriented surface, including the pressure of radiation.</p>",
   "B": "<p>Charge density belongs to the electric four-current. An uncharged radiation field can carry momentum.</p>",
   "C": "<p>Momentum can cross a surface in a uniform plane wave with no temperature gradient or material medium.</p>"
  }
 },
 "MCQ-23": {
  "answer": "A",
  "page": 14,
  "why": "<p>The spatial stress has terms <span class=\"fl-inline\">E_iE_j</span>, <span class=\"fl-inline\">B_iB_j</span> and <span class=\"fl-inline\">\\delta_{ij}</span>, all unchanged on interchanging the indices. For the time-space components the identity <span class=\"fl-inline\">\\mathbf S=c^2\\mathbf g</span> gives <span class=\"fl-inline\">S_i/c=cg_i</span>. These facts establish symmetry of the vacuum field tensor of energy and momentum.</p>",
  "other": {
   "B": "<p>The antisymmetric electromagnetic field tensor itself is a counterexample. Index count alone gives no exchange symmetry.</p>",
   "C": "<p>Three electric components contribute products such as <span class=\"fl-inline\">E_xE_y</span>. Exchanging the factors leaves each product unchanged.</p>",
   "D": "<p>Magnetic contributions have the same symmetric product structure as electric ones. A traveling wave has both fields.</p>"
  }
 },
 "MCQ-24": {
  "answer": "B",
  "page": 14,
  "why": "<p>With <span class=\"fl-inline\">f_i</span> the force on matter per volume, Maxwell traction gives <span class=\"fl-inline\">f_i=\\partial_j\\sigma^M_{ij}-\\partial_t g_i</span>. The field momentum law is <span class=\"fl-inline\">\\partial_tg_i+\\partial_j T^{ji}=-f_i</span>. Moving the stress divergence to the flux side gives <span class=\"fl-inline\">T^{ij}=-\\sigma^M_{ij}</span> by stress symmetry. In changing fields the time derivative is essential.</p>",
  "other": {
   "A": "<p>The first index can select a particular component of the force. The minus sign accounts for which side of the balance carries that transfer.</p>",
   "C": "<p>Along a propagating plane wave the outward longitudinal momentum flux is positive. Component values depend on the field.</p>",
   "D": "<p>The sign follows from the definitions of traction and flux. Changing units rescales values without reversing the surface orientation.</p>"
  }
 },
 "MCQ-25": {
  "answer": "A",
  "page": 15,
  "why": "<p>Without exchange with matter each energy or momentum component obeys a local continuity law. In the sum <span class=\"fl-inline\">\\partial_\\mu T^{\\mu\\nu}</span> the time term tracks density change and the spatial terms track flux. Their sum vanishes even for a wave carrying nonzero energy and momentum.</p>",
  "other": {
   "B": "<p>A radiation pulse crossing empty space carries nonzero energy and momentum while obeying the source-free conservation law.</p>",
   "C": "<p>A nonzero divergence would describe a local source or sink of four-momentum. A bare number also lacks the needed units.</p>",
   "D": "<p>The free index can take any of four values. The three spatial choices each give a momentum balance.</p>"
  }
 },
 "MCQ-26": {
  "answer": "D",
  "page": 15,
  "why": "<p>An <span class=\"fl-inline\">x</span>-directed field selects the entire <span class=\"fl-inline\">x</span> column of the matrix. Taking its second row gives <span class=\"fl-inline\">P_y=\\alpha_{yx}E_x</span>. Equality of <span class=\"fl-inline\">\\alpha_{yx}</span> and <span class=\"fl-inline\">\\alpha_{xy}</span> needs an additional reciprocity condition.</p>",
  "other": {
   "A": "<p>This coefficient measures the <span class=\"fl-inline\">x</span> response to a <span class=\"fl-inline\">y</span> input. Exchanging the indices assumes a reciprocity the question leaves open.</p>",
   "B": "<p>The diagonal entry multiplies <span class=\"fl-inline\">E_y</span>, which vanishes. A field along <span class=\"fl-inline\">x</span> selects column <span class=\"fl-inline\">x</span>.</p>",
   "C": "<p>A nondiagonal response can turn the polarization away from the applied field. Only a vanishing <span class=\"fl-inline\">\\alpha_{yx}</span> would guarantee this result here.</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 16,
  "why": "<p>Isotropy gives <span class=\"fl-inline\">2u=\\alpha(E_x^2+E_y^2+E_z^2)</span>. All field vectors of the same magnitude store the same energy. At fixed <span class=\"fl-inline\">u</span> the radius is <span class=\"fl-inline\">\\sqrt{2u/\\alpha}</span> independently of direction.</p>",
  "other": {
   "B": "<p>A cylinder would permit arbitrary fields along its axis at fixed energy. Every direction has positive stiffness in this material.</p>",
   "C": "<p>Unequal lengths would require direction-dependent response coefficients. Isotropy gives equal coefficients on all three axes.</p>",
   "D": "<p>Two planes would constrain just one component up to sign. Here the energy depends on the squared magnitude of the whole vector.</p>"
  }
 },
 "MCQ-28": {
  "answer": "C",
  "page": 17,
  "why": "<p>If <span class=\"fl-inline\">\\boldsymbol\\alpha\\mathbf u=\\lambda\\mathbf u</span>, then <span class=\"fl-inline\">(R\\boldsymbol\\alpha R^T)(R\\mathbf u)=\\lambda R\\mathbf u</span>. The vector components change while the physical response along that direction retains the same factor <span class=\"fl-inline\">\\lambda</span>.</p>",
  "other": {
   "A": "<p>A scalar eigenvalue is the ratio of output to input along a principal direction. Both vectors rotate together, preserving that ratio.</p>",
   "B": "<p>Only principal axes put the eigenvalues on the diagonal in general. An oblique frame mixes different principal responses.</p>",
   "D": "<p>A similarity transformation preserves the entire characteristic polynomial, so it fixes each root as well as their sum.</p>"
  }
 },
 "MCQ-29": {
  "answer": "C",
  "page": 17,
  "why": "<p>Increase the field along a straight path <span class=\"fl-inline\">\\mathbf E(t)=t\\mathbf E</span> with <span class=\"fl-inline\">0\\le t\\le1</span>. The work density is <span class=\"fl-inline\">\\int\\mathbf E(t)\\cdot d\\mathbf P(t)</span>. The factor <span class=\"fl-inline\">\\int_0^1t\\,dt=1/2</span> gives <span class=\"fl-inline\">u_P=\\mathbf E^T\\boldsymbol\\alpha\\mathbf E/2</span>.</p>",
  "other": {
   "A": "<p>A single contraction produces the polarization vector. Taking its dot product with the field adds another factor of field and changes the units.</p>",
   "B": "<p>No magnetic field appears in this expression. Varying the magnetic field independently would change the total energy.</p>",
   "D": "<p>The factor of one half multiplies the contraction when computing the work. Solving for the contraction reverses the factor.</p>"
  }
 },
 "MCQ-30": {
  "answer": "D",
  "page": 18,
  "why": "<p>Turning on <span class=\"fl-inline\">E_x</span> and then <span class=\"fl-inline\">E_y</span> gives cross work <span class=\"fl-inline\">\\alpha_{xy}E_xE_y</span>. In the opposite order it is <span class=\"fl-inline\">\\alpha_{yx}E_xE_y</span>. The final state is the same, so the cross coefficients must agree even when both are nonzero.</p>",
  "other": {
   "A": "<p>Opposite signs for nonzero mixed entries would make the work depend on the order of the field increments.</p>",
   "B": "<p>An oblique coordinate system can have nonzero cross terms for a material with unequal principal responses. Reversibility equates the terms.</p>",
   "C": "<p>Multiplying two response coefficients gives a dimensionful quantity whose value varies with material. The work argument compares their difference.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 18,
  "why": "<p>The squared intercept is <span class=\"fl-inline\">2u_0/\\alpha_i</span>. Increasing <span class=\"fl-inline\">\\alpha_i</span> fourfold divides the squared intercept by four. The length itself therefore scales by <span class=\"fl-inline\">1/\\sqrt4=1/2</span>.</p>",
  "other": {
   "A": "<p>Doubling the field while quadrupling the response coefficient would raise the energy by a factor of sixteen.</p>",
   "C": "<p>The square of the semiaxis falls by this factor. Extract the square root to get the intercept itself.</p>",
   "D": "<p>The larger coefficient raises the energy at any given field strength. The field must decrease to compensate.</p>"
  }
 },
 "MCQ-32": {
  "answer": "D",
  "page": 19,
  "why": "<p>A unit principal vector <span class=\"fl-inline\">\\mathbf e_i</span> obeys <span class=\"fl-inline\">\\boldsymbol\\alpha\\mathbf e_i=\\alpha_i\\mathbf e_i</span>. For <span class=\"fl-inline\">\\mathbf E=E_i\\mathbf e_i</span>, the response is <span class=\"fl-inline\">\\mathbf P=\\alpha_i\\mathbf E</span>. The positive eigenvalue keeps the vectors pointing the same way.</p>",
  "other": {
   "A": "<p>A principal vector retains its line of action. The trace sums all eigenvalues and cannot select the response on one axis.</p>",
   "B": "<p>The eigenvalue converts between electric field and polarization, which have different dimensions. Its numerical value depends on the material.</p>",
   "C": "<p>A principal direction has no coupling into the perpendicular subspace. All transverse projections of the polarization vanish.</p>"
  }
 },
 "MCQ-33": {
  "answer": "A",
  "page": 20,
  "why": "<p>Equal positive eigenvalues give three equal intercepts <span class=\"fl-inline\">\\sqrt{2u_0/\\alpha}</span>. Thus the energy surface is spherical. A higher-rank response such as elasticity can still distinguish some directions.</p>",
  "other": {
   "B": "<p>A cube shares the crystal symmetries but has flat faces and edges. A positive quadratic energy gives a smooth surface.</p>",
   "C": "<p>A unique long axis could be rotated into a short one by a cubic symmetry operation, contradicting invariance.</p>",
   "D": "<p>The octahedron would constrain a sum of absolute values. The quadratic energy constrains a sum of squares.</p>"
  }
 },
 "MCQ-34": {
  "answer": "B",
  "page": 20,
  "why": "<p>A diagonal component sums masses times squared perpendicular distances. Off-diagonal components contain products of two distances instead. Both have units <span class=\"fl-inline\">\\mathrm{kg\\,m^2}</span>, which also follow from dividing angular momentum by angular speed.</p>",
  "other": {
   "A": "<p>This is a first moment of mass. Inertia involves a second distance factor from the rotational velocity.</p>",
   "C": "<p>Moving each mass twice as far from the origin multiplies the inertia by four. Inverse area would predict a decrease.</p>",
   "D": "<p>These are angular momentum units. Divide angular momentum by angular speed to obtain the inertia units.</p>"
  }
 },
 "MCQ-35": {
  "answer": "C",
  "page": 21,
  "why": "<p>Alignment requires <span class=\"fl-inline\">\\mathbf I\\boldsymbol\\omega=\\lambda\\boldsymbol\\omega</span>. A combination of axes with identical moments still has this property because all its components acquire the same multiplier. A spherical body satisfies it for every direction.</p>",
  "other": {
   "A": "<p>Equal input components become unequal angular momenta if their moments differ. Their ratio changes and the two vectors point in different directions.</p>",
   "B": "<p>Constant speed fixes the magnitude of the angular velocity. An imposed rotation about a nonprincipal axis can still require an external torque.</p>",
   "D": "<p>With three distinct moments, three nonzero components would acquire three different multipliers. Alignment then fails.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 21,
  "why": "<p>The dual is <span class=\"fl-inline\">c_i=\\tfrac12\\sum_{jk}\\epsilon_{ijk}A_{jk}</span>. In right-handed axes this gives <span class=\"fl-inline\">(A_{yz},A_{zx},A_{xy})</span>. The orientation factor in the Levi-Civita symbol makes this an axial vector.</p>",
  "other": {
   "A": "<p>Under inversion both indices of an ordinary rank-two tensor acquire minus signs. A polar vector would reverse sign just once.</p>",
   "C": "<p>Every antisymmetric matrix has zero trace. This scalar discards all three independent off-diagonal entries.</p>",
   "D": "<p>Antisymmetry forces every diagonal entry to equal its own negative. The information resides in the three independent index pairs.</p>"
  }
 },
 "MCQ-37": {
  "answer": "B",
  "page": 22,
  "why": "<p>Both position and momentum are polar vectors, so each changes sign. The signs cancel in <span class=\"fl-inline\">(-\\mathbf r)\\times(-\\mathbf p)</span>. Equivalently, <span class=\"fl-inline\">R=-I</span> has determinant <span class=\"fl-inline\">-1</span> in three dimensions and <span class=\"fl-inline\">\\det(R)R=I</span>.</p>",
  "other": {
   "A": "<p>Momentum reverses too. The extra minus sign in the second factor cancels the one from the position.</p>",
   "C": "<p>Inversion preserves distances and angles and therefore preserves the magnitude of the cross product.</p>",
   "D": "<p>Full inversion changes all three polar coordinates together. It singles out no rotation axis and leaves all axial components unchanged.</p>"
  }
 },
 "MCQ-38": {
  "answer": "C",
  "page": 23,
  "why": "<p>Holding <span class=\"fl-inline\">j</span> fixed selects a plane with normal <span class=\"fl-inline\">\\mathbf e_j</span>. Reading down its column changes the direction of the force component. For example, <span class=\"fl-inline\">\\sigma_{xy}</span> is the <span class=\"fl-inline\">x</span> force per area on the <span class=\"fl-inline\">+y</span> face.</p>",
  "other": {
   "A": "<p>The second index contracts with the surface normal. Fixing the face still leaves three possible traction components.</p>",
   "B": "<p>Traction is obtained by matrix multiplication with the normal. A spatial derivative appears later in the force balance.</p>",
   "D": "<p>A restrained body can have nonzero stress with zero displacement at a support. The index labels a force direction.</p>"
  }
 },
 "MCQ-39": {
  "answer": "C",
  "page": 23,
  "why": "<p>The projected coordinate-face areas are the inclined area times the corresponding direction cosines, with signs set by the normals. Balance of the leading face forces gives <span class=\"fl-inline\">\\mathbf t(\\mathbf n)=\\sum_j n_j\\mathbf t(\\mathbf e_j)=\\boldsymbol\\sigma\\mathbf n</span>.</p>",
  "other": {
   "A": "<p>This would predict identical tractions on faces of opposite orientation and discard all shear components.</p>",
   "B": "<p>A traceless pure shear can exert a nonzero traction. The sum of the diagonal entries loses that information.</p>",
   "D": "<p>Squaring the normal components erases the reversal of traction when the normal changes sign. Projected areas enter with orientation.</p>"
  }
 },
 "MCQ-40": {
  "answer": "D",
  "page": 24,
  "why": "<p>The three diagonal normal stresses are independent. The six off-diagonal shear entries occur in equal pairs, adding three more degrees of freedom. The result is <span class=\"fl-inline\">3+3=6</span>.</p>",
  "other": {
   "A": "<p>Three principal values describe stress only if the principal directions are also known. In fixed axes shear entries matter too.</p>",
   "B": "<p>This counts both members of each off-diagonal pair independently. Symmetry identifies three such pairs.</p>",
   "C": "<p>Five would describe a symmetric tensor with its trace fixed. Ordinary stress still has a free mean normal stress.</p>"
  }
 },
 "MCQ-41": {
  "answer": "A",
  "page": 24,
  "why": "<p>Contract <span class=\"fl-inline\">\\sigma_{ij}=-p\\delta_{ij}</span> with <span class=\"fl-inline\">n_j</span>. The Kronecker delta selects <span class=\"fl-inline\">n_i</span>, giving <span class=\"fl-inline\">t_i=-pn_i</span>. The minus sign means inward compression and the tangential component is zero.</p>",
  "other": {
   "B": "<p>This sign describes an outward pull. Positive pressure compresses a surface along its inward normal.</p>",
   "C": "<p>A tangential force per area is a shear stress. A fluid in hydrostatic equilibrium sustains only normal pressure.</p>",
   "D": "<p>Uniform pressure gives zero resultant over a closed surface. The forces on individual patches remain finite.</p>"
  }
 },
 "MCQ-42": {
  "answer": "B",
  "page": 25,
  "why": "<p>Stress is force divided by area, <span class=\"fl-inline\">\\mathrm{N/m^2}</span>. A spatial derivative introduces another inverse length. The result <span class=\"fl-inline\">\\mathrm{N/m^3}</span> can be added to a body force density such as <span class=\"fl-inline\">\\rho\\mathbf g</span>.</p>",
  "other": {
   "A": "<p>A derivative with respect to distance divides the stress by a length. Force per length would instead result from multiplying stress by a length.</p>",
   "C": "<p>Force per area describes the stress before differentiation. The derivative contributes one additional inverse metre.</p>",
   "D": "<p>A joule is a newton metre. Dividing by volume therefore gives pressure units and leaves out the derivative.</p>"
  }
 },
 "MCQ-43": {
  "answer": "C",
  "page": 26,
  "why": "<p>Each contraction pairs two indices and sums them away. Starting with six indices across the two tensors, the two pairings remove four. Only <span class=\"fl-inline\">i</span> and <span class=\"fl-inline\">j</span> remain, so the result transforms as a second-rank tensor.</p>",
  "other": {
   "A": "<p>Six indices would remain for the tensor product with no sums. Here two index pairs are contracted.</p>",
   "B": "<p>A single contraction would leave four free indices. Both <span class=\"fl-inline\">k</span> and <span class=\"fl-inline\">l</span> are summed over in this law.</p>",
   "D": "<p>The indices <span class=\"fl-inline\">i</span> and <span class=\"fl-inline\">j</span> still label a stress component. A scalar would require another contraction.</p>"
  }
 },
 "MCQ-44": {
  "answer": "D",
  "page": 26,
  "why": "<p>Separate strain into a volume change and a traceless shape change. Isotropy allows a bulk modulus for the first and a shear modulus for the second. Equivalently the two Lamé parameters specify the whole law.</p>",
  "other": {
   "A": "<p>An equal expansion in every direction and a shear deformation measure two independent responses. Isotropy does not tie them together.</p>",
   "B": "<p>A cubic crystal can distinguish shear relative to different sets of axes. Full rotational symmetry imposes another relation on its three moduli.</p>",
   "C": "<p>Twenty-one applies to the most general conservative anisotropic law. Isotropy requires invariance under every rotation.</p>"
  }
 },
 "MCQ-45": {
  "answer": "C",
  "page": 27,
  "why": "<p>At one face, a reversal of the normal would exchange the material with its surroundings. The face usually lacks that symmetry. A surface-specific coupling can then be allowed, though its magnitude depends on the remaining symmetry and microscopic structure.</p>",
  "other": {
   "A": "<p>An operation that maps this face to another part of the crystal need not preserve the local environment at this face.</p>",
   "B": "<p>Both stress indices change sign under inversion, so stress remains even. The boundary instead introduces a distinguished normal.</p>",
   "D": "<p>Loss of inversion can permit a coupling. Even when allowed by symmetry, its coefficient could vanish for a particular surface.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 27,
  "why": "<p>The wave translates its energy at speed <span class=\"fl-inline\">c</span>, so <span class=\"fl-inline\">|\\mathbf S|=uc</span>. Divide by <span class=\"fl-inline\">c^2</span> to obtain <span class=\"fl-inline\">|\\mathbf g|=u/c</span>. A standing-wave superposition can have nonzero energy where the net energy flux vanishes.</p>",
  "other": {
   "B": "<p>This is the magnitude of the Poynting vector. Momentum density is smaller by the factor <span class=\"fl-inline\">1/c^2</span> in SI.</p>",
   "C": "<p>Dividing energy density by <span class=\"fl-inline\">c^2</span> gives an equivalent mass density. Momentum density requires one additional factor of velocity.</p>",
   "D": "<p>Energy and momentum have different units in SI. For light, each unit of energy carries momentum <span class=\"fl-inline\">1/c</span> along the ray.</p>"
  }
 },
 "MCQ-47": {
  "answer": "D",
  "page": 28,
  "why": "<p>With both indices raised and <span class=\"fl-inline\">x^0=ct</span>, <span class=\"fl-inline\">T^{i0}=S_i/c</span> describes energy flow and <span class=\"fl-inline\">T^{0i}=cg_i</span> describes momentum density. The factors of <span class=\"fl-inline\">c</span> put both in the units of energy density.</p>",
  "other": {
   "A": "<p>Electric current and potential enter other four-vectors. The stress-energy tensor tracks energy and momentum, even in a charge-free wave.</p>",
   "B": "<p>Neither scalar density specifies the direction of transport. Each mixed entry has a spatial index that selects a direction.</p>",
   "C": "<p>Diagonal pressures are associated with two spatial indices. The components in the question each include a time index.</p>"
  }
 },
 "MCQ-48": {
  "answer": "B",
  "page": 29,
  "why": "<p>In the indicated convention, <span class=\"fl-inline\">T^{i0}=S_i/c</span> and <span class=\"fl-inline\">T^{0i}=cg_i</span>. Since the two numbers are equal, interchanging the raised indices preserves the entry. Lowering just one index with metric signature <span class=\"fl-inline\">(+---)</span> can change the relative sign.</p>",
  "other": {
   "A": "<p>A sign difference can arise with mixed index positions. The question keeps both indices raised, where the tensor is symmetric.</p>",
   "C": "<p>The conversion by <span class=\"fl-inline\">c^2</span> applies between <span class=\"fl-inline\">\\mathbf S</span> and <span class=\"fl-inline\">\\mathbf g</span>. The entries have already absorbed factors of <span class=\"fl-inline\">c</span>.</p>",
   "D": "<p>A nonzero flux along direction <span class=\"fl-inline\">i</span> gives <span class=\"fl-inline\">T^{i0}=S_i/c</span> and hence a nonzero partner with exchanged indices.</p>"
  }
 },
 "MCQ-49": {
  "answer": "A",
  "page": 29,
  "why": "<p>First identify which quantity multiplies a surface normal and which one appears as an outward flux in a conservation law. Then check coordinate units, metric signature and index positions. Only after translating these definitions can the same physical force be compared.</p>",
  "other": {
   "B": "<p>SI fixes dimensions and conversion factors. It leaves the choice of inward traction versus outward momentum flux to the author.</p>",
   "C": "<p>The electric and magnetic terms in the stress are quadratic, so reversing both fields leaves the tensor unchanged.</p>",
   "D": "<p>Absolute values discard the direction of momentum transfer. The signed quantities are needed to predict forces on a surface.</p>"
  }
 },
 "MCQ-50": {
  "answer": "B",
  "page": 30,
  "why": "<p>Local exchange is equal and opposite. Matter gains four-momentum at the rate <span class=\"fl-inline\">f^\\nu</span>, so the field has divergence <span class=\"fl-inline\">-f^\\nu</span>. Adding the field and matter tensors gives zero total divergence for a closed system.</p>",
  "other": {
   "A": "<p>This sign would assign the same gain to field and matter. Their exchange terms must cancel in the sum.</p>",
   "C": "<p>Absorption removes energy and momentum from the field. Only the combined balance has zero divergence in an isolated system.</p>",
   "D": "<p>Even neutral matter with a current can feel a magnetic force. The source needs all four components of the exchange.</p>"
  }
 },
 "FRQ-01": {
  "page": 31,
  "why": "<p><b>(a)</b> Write <span class=\"fl-inline\">P_i=\\sum_j\\alpha_{ij}E_j</span>. Each applied field probes one input column, and the measured components run down its rows. A polarization density divided by field has units <span class=\"fl-inline\">\\mathrm{C/(V\\,m)}=\\mathrm{F/m}</span>.</p><p><b>(b)</b> Divide each measured column by its driving amplitude. Since the inputs are along ordered coordinate axes, the result is</p><span class=\"fl-display\">\\boldsymbol\\alpha=\\begin{pmatrix}4&amp;1&amp;0\\\\1&amp;3&amp;0\\\\0&amp;0&amp;2\\end{pmatrix}\\,\\mathrm{pF/m}.</span><p>For general field columns in <span class=\"fl-inline\">X</span> and response columns in <span class=\"fl-inline\">Y</span>, linearity gives <span class=\"fl-inline\">Y=\\boldsymbol\\alpha X</span>. Independence makes <span class=\"fl-inline\">X</span> invertible, so <span class=\"fl-inline\">\\boldsymbol\\alpha=YX^{-1}</span>.</p><p><b>(c)</b> Take twice the first column, subtract the second and add the third. The result is <span class=\"fl-inline\">(7,-1,2)\\,\\mathrm{pC/m^2}</span>. Its three component ratios to the applied field differ, so this polarization is tilted relative to the field.</p><p><b>(d)</b> If <span class=\"fl-inline\">Q</span> physically moves the material axes while laboratory axes stay fixed, the new tensor is <span class=\"fl-inline\">Q\\boldsymbol\\alpha Q^T</span>. The response to a fixed laboratory field can change. Relabeling axes instead transforms the components of the tensor, the field and the measured response together and preserves their physical angle.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-02": {
  "page": 32,
  "why": "<p><b>(a)</b> The field is at <span class=\"fl-inline\">45^\\circ</span> to each orthogonal axis. Its projections are <span class=\"fl-inline\">E_1=E\\cos45^\\circ=E/\\sqrt2</span> and <span class=\"fl-inline\">E_2=E\\sin45^\\circ=E/\\sqrt2</span>.</p><p><b>(b)</b> The principal axes diagonalize the response, so each field component is multiplied by its own eigenvalue.</p><span class=\"fl-display\">P_1=\\frac{\\alpha_1 E}{\\sqrt2},\\quad P_2=\\frac{2\\alpha_1 E}{\\sqrt2}</span><p>The norm is <span class=\"fl-inline\">\\sqrt{P_1^2+P_2^2}=\\alpha_1 E\\sqrt{5/2}</span>.</p><p><b>(c)</b> Both components are positive, so the angle from axis 1 is <span class=\"fl-inline\">\\phi=\\tan^{-1}(P_2/P_1)=\\tan^{-1}2\\simeq63.4^\\circ</span>. The polarization tilts about <span class=\"fl-inline\">18.4^\\circ</span> toward the more polarizable second axis.</p><p><b>(d)</b> The general ratio for this field direction is <span class=\"fl-inline\">P_2/P_1=\\alpha_2/\\alpha_1</span>. As it approaches one, the tilt tends to zero. With equal eigenvalues the entire planar tensor is a scalar times the identity and every field is an eigenvector.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-03": {
  "page": 32,
  "why": "<p><b>(a)</b> The new components describe the same vectors. Thus <span class=\"fl-inline\">\\mathbf P'=R\\mathbf P</span> and <span class=\"fl-inline\">\\mathbf E'=R\\mathbf E</span>. Orthogonality gives <span class=\"fl-inline\">\\mathbf E=R^T\\mathbf E'</span>.</p><p><b>(b)</b> Substitute both expressions into the original law and collect the coefficients of the freely chosen <span class=\"fl-inline\">\\mathbf E'</span>.</p><span class=\"fl-display\">\\begin{aligned}\\mathbf P'&amp;=R\\boldsymbol\\alpha R^T\\mathbf E'\\\\\\alpha'_{ij}&amp;=\\sum_{kl}R_{ik}R_{jl}\\alpha_{kl}\\end{aligned}</span><p><b>(c)</b> In <span class=\"fl-inline\">\\mathbf E'^T\\boldsymbol\\alpha'\\mathbf E'</span> the two factors <span class=\"fl-inline\">R^TR</span> cancel to identities. If <span class=\"fl-inline\">\\boldsymbol\\alpha\\mathbf u=\\lambda\\mathbf u</span>, then <span class=\"fl-inline\">R\\mathbf u</span> is an eigenvector of <span class=\"fl-inline\">\\boldsymbol\\alpha'</span> with the same eigenvalue. Its trace and determinant, respectively the sum and product of eigenvalues, stay fixed.</p><p><b>(d)</b> If the new coordinate axes were obtained by a physical rotation <span class=\"fl-inline\">Q</span>, then passive components use <span class=\"fl-inline\">R=Q^T</span>. Rotating the crystal instead in the original laboratory coordinates gives <span class=\"fl-inline\">Q\\boldsymbol\\alpha Q^T=R^T\\boldsymbol\\alpha R</span>. The reversed matrix order records which object moves.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-04": {
  "page": 33,
  "why": "<p><b>(a)</b> The input in the old basis is <span class=\"fl-inline\">R^T\\mathbf E'</span> and the output is transformed by <span class=\"fl-inline\">R</span>. Thus the new matrix is <span class=\"fl-inline\">D'=RDR^T</span>. Put <span class=\"fl-inline\">c=\\cos\\theta</span> and <span class=\"fl-inline\">s=\\sin\\theta</span>.</p><p><b>(b)</b> The columns of <span class=\"fl-inline\">R</span> are the principal directions in the new coordinates. Multiply each column by its eigenvalue and then by the corresponding row of <span class=\"fl-inline\">R^T</span>.</p><span class=\"fl-display\">D'=\\begin{pmatrix}ac^2+bs^2&amp;(a-b)sc\\\\(a-b)sc&amp;as^2+bc^2\\end{pmatrix}</span><p><b>(c)</b> The off-diagonal term is <span class=\"fl-inline\">(a-b)\\sin(2\\theta)/2</span>. For unequal values its magnitude peaks at <span class=\"fl-inline\">|a-b|/2</span> at <span class=\"fl-inline\">45^\\circ</span> plus multiples of <span class=\"fl-inline\">90^\\circ</span>. It vanishes at multiples of <span class=\"fl-inline\">90^\\circ</span> and for every angle if <span class=\"fl-inline\">a=b</span>.</p><p><b>(d)</b> The sum of diagonal entries reduces to <span class=\"fl-inline\">(a+b)(c^2+s^2)=a+b</span>. In the determinant the <span class=\"fl-inline\">a^2s^2c^2</span> and <span class=\"fl-inline\">b^2s^2c^2</span> terms cancel the corresponding terms from the square of the off-diagonal entry. The remainder is <span class=\"fl-inline\">ab(c^2+s^2)^2=ab</span>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-05": {
  "page": 34,
  "why": "<p><b>(a)</b> A reversible equilibrium state has a single stored energy. Following one path forward and the other backward returns to the starting state, so integrating its energy differential around the rectangle must give zero.</p><p><b>(b)</b> The diagonal contributions are <span class=\"fl-inline\">W_0=(\\alpha_{xx}X^2+\\alpha_{yy}Y^2)/2</span> on both paths. In the first path <span class=\"fl-inline\">E_x=X</span> while <span class=\"fl-inline\">P_x</span> gains <span class=\"fl-inline\">\\alpha_{xy}Y</span>, adding <span class=\"fl-inline\">X\\alpha_{xy}Y</span>. Exchanging the order produces the other cross term.</p><span class=\"fl-display\">\\begin{aligned}W_{x\\to y}&amp;=W_0+\\alpha_{xy}XY\\\\W_{y\\to x}&amp;=W_0+\\alpha_{yx}XY\\end{aligned}</span><p><b>(c)</b> The difference is <span class=\"fl-inline\">(\\alpha_{xy}-\\alpha_{yx})XY</span>. It vanishes for arbitrary <span class=\"fl-inline\">X,Y</span> only if <span class=\"fl-inline\">\\alpha_{xy}=\\alpha_{yx}</span>. Repeat the rectangle in the <span class=\"fl-inline\">xz</span> and <span class=\"fl-inline\">yz</span> planes to obtain a symmetric three-dimensional tensor.</p><p><b>(d)</b> With hysteresis the field coordinates alone need not specify the state. A closed field cycle may transfer heat to the material, leaving nonzero loop work. The reversible argument then cannot by itself establish the symmetry of a dynamic response.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-06": {
  "page": 35,
  "why": "<p><b>(a)</b> For a reversible linear response, work density is <span class=\"fl-inline\">\\mathbf E\\cdot\\mathbf P/2</span>. The constant-energy vectors therefore satisfy <span class=\"fl-inline\">\\mathbf E^T\\boldsymbol\\alpha\\mathbf E=2u_0</span>. A real symmetric tensor can be diagonalized by orthonormal axes.</p><p><b>(b)</b> The vectors <span class=\"fl-inline\">(1,1,0)/\\sqrt2</span>, <span class=\"fl-inline\">(1,-1,0)/\\sqrt2</span> and <span class=\"fl-inline\">(0,0,1)</span> have eigenvalues <span class=\"fl-inline\">4\\alpha_0,2\\alpha_0,\\alpha_0</span>. In that order, use the field components <span class=\"fl-inline\">E_1,E_2,E_3</span> and let <span class=\"fl-inline\">s=\\sqrt{2u_0/\\alpha_0}</span>.</p><span class=\"fl-display\">4E_1^2+2E_2^2+E_3^2=s^2</span><p>Set two components to zero in turn. The semiaxes are <span class=\"fl-inline\">s/2</span>, <span class=\"fl-inline\">s/\\sqrt2</span> and <span class=\"fl-inline\">s</span>.</p><p><b>(c)</b> The <span class=\"fl-inline\">z</span> axis has the largest intercept because it has the smallest response coefficient. At a given field strength this direction stores the least energy, so a stronger field is needed to reach <span class=\"fl-inline\">u_0</span>.</p><p><b>(d)</b> The second and third eigenvalues now coincide at <span class=\"fl-inline\">2\\alpha_0</span>. Their intercepts are both <span class=\"fl-inline\">s/\\sqrt2</span>, so any orthonormal pair in their plane is principal. The surface has rotational symmetry about the first axis. Such degeneracy can follow from a crystal symmetry, though a coincidental equality is also possible.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-07": {
  "page": 36,
  "why": "<p><b>(a)</b> A rotation <span class=\"fl-inline\">R</span> that carries the crystal to itself cannot alter the response measured with the same laboratory inputs. The rotated tensor must therefore satisfy <span class=\"fl-inline\">R\\boldsymbol\\alpha R^T=\\boldsymbol\\alpha</span> for each such operation.</p><p><b>(b)</b> A half-turn about <span class=\"fl-inline\">x</span> changes the signs of the <span class=\"fl-inline\">xy</span> and <span class=\"fl-inline\">xz</span> entries, forcing them to vanish. A half-turn about <span class=\"fl-inline\">y</span> removes the <span class=\"fl-inline\">yz</span> entry. Symmetry takes care of their transposes. A quarter-turn about <span class=\"fl-inline\">z</span> equates <span class=\"fl-inline\">xx</span> and <span class=\"fl-inline\">yy</span>, and a quarter-turn about <span class=\"fl-inline\">x</span> equates <span class=\"fl-inline\">yy</span> and <span class=\"fl-inline\">zz</span>.</p><p><b>(c)</b> The surviving matrix is <span class=\"fl-inline\">\\alpha I</span>. At fixed <span class=\"fl-inline\">u_0</span>,</p><span class=\"fl-display\">E_x^2+E_y^2+E_z^2=\\frac{2u_0}{\\alpha}.</span><p>This is a sphere. The second-rank measurement is insensitive to orientation even though the underlying lattice has only a discrete set of rotations.</p><p><b>(d)</b> A fourfold axis along <span class=\"fl-inline\">z</span> equates the in-plane entries and, with the symmetric response, eliminates mixed entries. No required rotation now exchanges <span class=\"fl-inline\">z</span> with <span class=\"fl-inline\">x</span>. The allowed form is <span class=\"fl-inline\">\\operatorname{diag}(\\alpha_\\perp,\\alpha_\\perp,\\alpha_\\parallel)</span>, which can give a spheroid.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-08": {
  "page": 37,
  "why": "<p><b>(a)</b> A rigid rotation gives <span class=\"fl-inline\">\\mathbf v_a=\\boldsymbol\\omega\\times\\mathbf r_a</span>. Each mass contributes the moment of its linear momentum, so</p><span class=\"fl-display\">\\mathbf L=\\sum_a m_a\\mathbf r_a\\times(\\boldsymbol\\omega\\times\\mathbf r_a).</span><p><b>(b)</b> The vector triple product is <span class=\"fl-inline\">r_a^2\\boldsymbol\\omega-\\mathbf r_a(\\mathbf r_a\\cdot\\boldsymbol\\omega)</span>. The coefficient of <span class=\"fl-inline\">\\omega_j</span> in <span class=\"fl-inline\">L_i</span> is</p><span class=\"fl-display\">I_{ij}=\\sum_a m_a(r_a^2\\delta_{ij}-r_{a,i}r_{a,j}).</span><p>The resulting relation <span class=\"fl-inline\">L_i=\\sum_j I_{ij}\\omega_j</span> is linear for this instantaneous mass arrangement.</p><p><b>(c)</b> Both terms are symmetric in <span class=\"fl-inline\">i,j</span> and have units <span class=\"fl-inline\">\\mathrm{kg\\,m^2}</span> after multiplication by mass. The <span class=\"fl-inline\">zz</span> entry is <span class=\"fl-inline\">\\sum_a m_a(x_a^2+y_a^2)</span>, the mass-weighted sum of squared distances to the axis. The orthogonal eigenvectors are principal axes.</p><p><b>(d)</b> Replace every <span class=\"fl-inline\">\\mathbf r_a</span> by <span class=\"fl-inline\">\\mathbf r_a-\\mathbf d</span>. The cross terms vanish since <span class=\"fl-inline\">\\sum_a m_a\\mathbf r_a=0</span> at the center of mass. With <span class=\"fl-inline\">M=\\sum_a m_a</span> one obtains</p><span class=\"fl-display\">I'_{ij}=I^{\\rm CM}_{ij}+M(d^2\\delta_{ij}-d_i d_j).</span><p>For the <span class=\"fl-inline\">z</span> moment, only the transverse shift contributes, as the parallel-axis theorem requires.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-09": {
  "page": 38,
  "why": "<p><b>(a)</b> In principal axes the inertia tensor is diagonal. Multiply each angular velocity component by the corresponding principal moment.</p><span class=\"fl-display\">\\mathbf L=(6,8,0)\\,\\mathrm{kg\\,m^2/s}</span><p><b>(b)</b> The component ratios are <span class=\"fl-inline\">L_2/L_1=4/3</span> and <span class=\"fl-inline\">\\omega_2/\\omega_1=2/3</span>. The momentum tilts farther toward axis 2 because that moment is larger. The two vectors make angles of about <span class=\"fl-inline\">53.1^\\circ</span> and <span class=\"fl-inline\">33.7^\\circ</span> with axis 1.</p><p><b>(c)</b> The scalar product includes the response along both occupied axes.</p><span class=\"fl-display\">K=\\tfrac12\\boldsymbol\\omega\\cdot\\mathbf L=\\tfrac12(3\\cdot6+2\\cdot8)\\,\\mathrm J=17\\,\\mathrm J</span><p>Rotating both component lists by the same orthogonal matrix leaves their dot product unchanged.</p><p><b>(d)</b> The speed is <span class=\"fl-inline\">\\sqrt{13}\\,\\mathrm{rad/s}</span>. With only the second component present, <span class=\"fl-inline\">\\mathbf L=I_2\\boldsymbol\\omega</span> is parallel to the spin and <span class=\"fl-inline\">K'=I_2|\\boldsymbol\\omega|^2/2=26\\,\\mathrm J</span>. Changing the physical spin direction at fixed speed can require work.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-10": {
  "page": 39,
  "why": "<p><b>(a)</b> Exchanging the indices changes the sign, so diagonal entries vanish. The components <span class=\"fl-inline\">A_{yz},A_{zx},A_{xy}</span> specify the other three by reversal. There are three independent components.</p><p><b>(b)</b> Each unordered pair occurs twice in the sum over <span class=\"fl-inline\">j,k</span>. Both <span class=\"fl-inline\">A_{jk}</span> and <span class=\"fl-inline\">\\epsilon_{ijk}</span> reverse sign together, so the contributions add. Dividing by two gives</p><span class=\"fl-display\">c_i=\\tfrac12\\sum_{jk}\\epsilon_{ijk}A_{jk}=\\sum_{jk}\\epsilon_{ijk}a_jb_k .</span><p>This is <span class=\"fl-inline\">\\mathbf c=\\mathbf a\\times\\mathbf b</span> in right-handed coordinates.</p><p><b>(c)</b> For any test vector <span class=\"fl-inline\">\\mathbf d</span>, the scalar triple product of <span class=\"fl-inline\">R\\mathbf d,R\\mathbf a,R\\mathbf b</span> is <span class=\"fl-inline\">\\det(R)</span> times the original triple product. Since <span class=\"fl-inline\">R</span> preserves dot products, the vector satisfying this for every <span class=\"fl-inline\">\\mathbf d</span> is</p><span class=\"fl-display\">\\mathbf c'=\\det(R)R\\mathbf c .</span><p><b>(d)</b> For inversion, <span class=\"fl-inline\">R=-I</span> and <span class=\"fl-inline\">\\det R=-1</span>, so every component of the axial vector stays unchanged. For the mirror <span class=\"fl-inline\">R=\\operatorname{diag}(-1,1,1)</span> one gets <span class=\"fl-inline\">(c_x,-c_y,-c_z)</span>. The normal component stays and the two in-plane components reverse.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-11": {
  "page": 39,
  "why": "<p><b>(a)</b> Traction acts on faces of area proportional to <span class=\"fl-inline\">h^2</span>. Body force and mass times acceleration scale with the volume, proportional to <span class=\"fl-inline\">h^3</span>. Divide the balance by <span class=\"fl-inline\">A</span> and shrink the tetrahedron. Only the leading face terms remain.</p><p><b>(b)</b> Projection onto coordinate plane <span class=\"fl-inline\">j</span> gives area <span class=\"fl-inline\">An_j</span>. Opposite sides of a cut carry opposing tractions, so <span class=\"fl-inline\">\\mathbf t(-\\mathbf e_j)=-\\mathbf t(\\mathbf e_j)</span>. The leading balance becomes</p><span class=\"fl-display\">A\\mathbf t(\\mathbf n)-\\sum_jAn_j\\mathbf t(\\mathbf e_j)=0 .</span><p><b>(c)</b> Let <span class=\"fl-inline\">\\sigma_{ij}=t_i(\\mathbf e_j)</span>. Dividing by area gives <span class=\"fl-inline\">t_i(\\mathbf n)=\\sum_j\\sigma_{ij}n_j</span>. The three traction columns contain nine numbers. Choosing the tetrahedron in the appropriate octant extends the same signed formula to any normal.</p><p><b>(d)</b> Replace <span class=\"fl-inline\">\\mathbf n</span> with <span class=\"fl-inline\">-\\mathbf n</span>. Linearity yields <span class=\"fl-inline\">\\mathbf t(-\\mathbf n)=-\\boldsymbol\\sigma\\mathbf n</span>. Forces transmitted to the two pieces across their common cut cancel when the pieces are joined.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-12": {
  "page": 40,
  "why": "<p><b>(a)</b> Apply Newton's law to the same particles as the volume moves. The surface traction is <span class=\"fl-inline\">\\boldsymbol\\sigma\\mathbf n</span> and the distributed body force acts throughout.</p><span class=\"fl-display\">\\int_V \\rho a_i\\,dV=\\int_{\\partial V}\\sigma_{ij}n_j\\,dA+\\int_V f_i\\,dV</span><p>Here and below a repeated spatial index is summed.</p><p><b>(b)</b> For fixed <span class=\"fl-inline\">i</span>, use the divergence theorem on row <span class=\"fl-inline\">i</span> of the stress matrix. The surface integral becomes <span class=\"fl-inline\">\\int_V\\partial_j\\sigma_{ij}\\,dV</span>. Since the material volume can be arbitrarily small in a smooth region, its integrands must agree.</p><span class=\"fl-display\">\\rho a_i=\\partial_j\\sigma_{ij}+f_i</span><p><b>(c)</b> All terms have units <span class=\"fl-inline\">\\mathrm{N/m^3}</span>. A constant nonzero stress can give large opposing face forces with no net force. A spatial variation leaves a difference between the forces across nearby faces and can accelerate the material.</p><p><b>(d)</b> Set <span class=\"fl-inline\">\\mathbf a=0</span>, <span class=\"fl-inline\">\\boldsymbol\\sigma=-pI</span> and <span class=\"fl-inline\">\\mathbf f=-\\rho g\\hat{\\mathbf z}</span>. Then <span class=\"fl-inline\">-\\nabla p-\\rho g\\hat{\\mathbf z}=0</span>. The result is <span class=\"fl-inline\">dp/dz=-\\rho g</span>, so at depth <span class=\"fl-inline\">h</span> the pressure is <span class=\"fl-inline\">p_{\\rm surface}+\\rho gh</span>, greater than at the surface.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-13": {
  "page": 41,
  "why": "<p><b>(a)</b> The <span class=\"fl-inline\">+x</span> face carries a <span class=\"fl-inline\">y</span> force <span class=\"fl-inline\">\\sigma_{yx}h^2</span> with lever arm <span class=\"fl-inline\">h/2</span>. The <span class=\"fl-inline\">-x</span> face reverses both the force and the arm. Their moments have the same sign, giving <span class=\"fl-inline\">\\sigma_{yx}h^3</span> about <span class=\"fl-inline\">z</span> to leading order.</p><p><b>(b)</b> The two <span class=\"fl-inline\">y</span> faces give <span class=\"fl-inline\">-\\sigma_{xy}h^3</span>. The net torque is <span class=\"fl-inline\">(\\sigma_{yx}-\\sigma_{xy})h^3</span> at leading order. Bounded body and inertial forces scale as <span class=\"fl-inline\">h^3</span> and have arms of order <span class=\"fl-inline\">h</span>, so their moments vanish after division by <span class=\"fl-inline\">h^3</span>. Thus <span class=\"fl-inline\">\\sigma_{yx}=\\sigma_{xy}</span>.</p><p><b>(c)</b> Repeating about the other axes gives <span class=\"fl-inline\">\\boldsymbol\\sigma=\\boldsymbol\\sigma^T</span>. Three normal and three independent shear components remain. A real symmetric matrix admits an orthonormal eigenbasis. Its eigenvectors are normals to planes carrying purely normal traction.</p><p><b>(d)</b> A micropolar material can have independent rotations, body couples or torques transmitted across faces. Their contributions enter angular-momentum balance. An antisymmetric part of the force stress can then be balanced by couple stresses or internal spin dynamics.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-14": {
  "page": 42,
  "why": "<p><b>(a)</b> The squared length of the normal is <span class=\"fl-inline\">(9+16)/25=1</span>. Multiply the components by their corresponding principal stresses.</p><span class=\"fl-display\">\\mathbf t=\\boldsymbol\\sigma\\mathbf n=(4.8,1.6,0)\\,\\mathrm{MPa}</span><p><b>(b)</b> Project the traction onto the unit normal. This gives <span class=\"fl-inline\">t_n=0.6(4.8)+0.8(1.6)</span> in megapascals, or <span class=\"fl-inline\">4.16\\,\\mathrm{MPa}</span>. Subtract the vector <span class=\"fl-inline\">t_n\\mathbf n</span> to find</p><span class=\"fl-display\">\\mathbf t_s=(2.304,-1.728,0)\\,\\mathrm{MPa}.</span><p>Its dot product with <span class=\"fl-inline\">\\mathbf n</span> is zero and its magnitude is <span class=\"fl-inline\">2.88\\,\\mathrm{MPa}</span>.</p><p><b>(c)</b> A principal normal obeys <span class=\"fl-inline\">\\boldsymbol\\sigma\\mathbf n=\\lambda\\mathbf n</span>. The shear component then vanishes. The given oblique normal mixes two distinct eigenvalues and therefore carries shear even though the matrix is diagonal.</p><p><b>(d)</b> The new stress is <span class=\"fl-inline\">\\boldsymbol\\sigma-3I\\,\\mathrm{MPa}</span>. The principal values become <span class=\"fl-inline\">(5,-1,-4)\\,\\mathrm{MPa}</span> with the same axes. The normal stress drops to <span class=\"fl-inline\">1.16\\,\\mathrm{MPa}</span>. The added traction is exactly normal, leaving <span class=\"fl-inline\">\\mathbf t_s</span> unchanged.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-15": {
  "page": 43,
  "why": "<p><b>(a)</b> Symmetric output gives <span class=\"fl-inline\">S_{ijkl}=S_{jikl}</span>. The antisymmetric part in the last pair would contract to zero with symmetric stress, so take <span class=\"fl-inline\">S_{ijkl}=S_{ijlk}</span>. These exchanges occur within a pair.</p><p><b>(b)</b> Use an orthonormal basis of six symmetric tensors and let <span class=\"fl-inline\">s_A</span> denote the stress coordinates in it. The corresponding strain coordinates are derivatives of the complementary energy <span class=\"fl-inline\">W^*(s)</span>. Equality of mixed second derivatives gives</p><span class=\"fl-display\">S_{AB}=\\frac{\\partial^2W^*}{\\partial s_A\\partial s_B}=S_{BA}.</span><p>In tensor notation this exchanges the two whole pairs, <span class=\"fl-inline\">S_{ijkl}=S_{klij}</span>.</p><p><b>(c)</b> Each symmetric pair has six choices. Without the pair exchange there would be <span class=\"fl-inline\">36</span> coefficients. The symmetric <span class=\"fl-inline\">6</span> by <span class=\"fl-inline\">6</span> matrix needs only six diagonal entries plus fifteen above them, giving <span class=\"fl-inline\">21</span>.</p><p><b>(d)</b> Isotropic index pairings use the identity tensors. The minor symmetries require equal coefficients for the two crossed pairings.</p><span class=\"fl-display\">S_{ijkl}=A\\delta_{ij}\\delta_{kl}+B(\\delta_{ik}\\delta_{jl}+\\delta_{il}\\delta_{jk})</span><p>Thus <span class=\"fl-inline\">\\epsilon_{ij}=A\\delta_{ij}\\operatorname{tr}\\sigma+2B\\sigma_{ij}</span>. Only two scalar parameters remain.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-16": {
  "page": 44,
  "why": "<p><b>(a)</b> A polar vector has one spatial factor of <span class=\"fl-inline\">-1</span>, so <span class=\"fl-inline\">\\mathbf E'=-\\mathbf E</span>. A stress has two polar indices. The two signs cancel, giving <span class=\"fl-inline\">\\boldsymbol\\sigma'=\\boldsymbol\\sigma</span>. The inverted bulk crystal is equivalent to the original one.</p><p><b>(b)</b> Use the same constitutive coefficients in both experiments. The original equation and its transformed version require</p><span class=\"fl-display\">E_i=d_{ijk}\\sigma_{jk},\\quad -E_i=d_{ijk}\\sigma_{jk}.</span><p>The same stress must therefore give zero induced field in this proposed linear law.</p><p><b>(c)</b> Choose one independent normal stress at a time to isolate <span class=\"fl-inline\">d_{ijj}</span>. A shear test selects <span class=\"fl-inline\">d_{ijk}+d_{ikj}=2d_{ijk}</span> for <span class=\"fl-inline\">j\\ne k</span>. Every such coefficient must vanish. Inversion forbids this ordinary bulk piezoelectric response.</p><p><b>(d)</b> A free surface has an outward normal that distinguishes the two sides, so inversion generally exchanges physically different environments. A transition can also remove the inversion center from the bulk. Either change removes this particular prohibition. The remaining symmetries still need to be checked.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-17": {
  "page": 45,
  "why": "<p><b>(a)</b> The field energies add. The flux follows the right-handed cross product and fixes the momentum density.</p><span class=\"fl-display\">\\begin{aligned}u&amp;=\\tfrac12(\\epsilon_0 E^2+B^2/\\mu_0)\\\\\\mathbf S&amp;=\\mathbf E\\times\\mathbf B/\\mu_0,\\qquad \\mathbf g=\\mathbf S/c^2\\end{aligned}</span><p>Subtract the energy density from each diagonal component of the dyadic field products to obtain</p><span class=\"fl-display\">\\sigma^M_{ij}=\\epsilon_0E_iE_j+B_iB_j/\\mu_0-u\\delta_{ij}.</span><p><b>(b)</b> Put the density in the time-time entry, the scaled energy flux in the first column below it, and the scaled momentum density in the first row to its right. Outward field momentum flux has the opposite sign to Maxwell stress.</p><span class=\"fl-display\">T^{\\mu\\nu}=\\begin{pmatrix}u&amp;c\\mathbf g^T\\\\\\mathbf S/c&amp;-\\boldsymbol\\sigma^M\\end{pmatrix}</span><p>Since <span class=\"fl-inline\">c\\mathbf g=\\mathbf S/c</span> and the stress is symmetric, the array is symmetric.</p><p><b>(c)</b> Each entry has units of energy per volume. For example <span class=\"fl-inline\">\\mathrm{W/m^2}</span> divided by <span class=\"fl-inline\">\\mathrm{m/s}</span> gives <span class=\"fl-inline\">\\mathrm{J/m^3}</span>, also equal to <span class=\"fl-inline\">\\mathrm{N/m^2}</span>. A boost acts on both indices and mixes measured energy density, energy transport and stresses.</p><p><b>(d)</b> If <span class=\"fl-inline\">\\widetilde{\\boldsymbol\\sigma}=-\\boldsymbol\\sigma^M</span>, the spatial block becomes <span class=\"fl-inline\">+\\widetilde{\\boldsymbol\\sigma}</span> and the original traction is <span class=\"fl-inline\">-\\widetilde{\\boldsymbol\\sigma}\\mathbf n</span>. The physical flux and force are unchanged by this simultaneous translation.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-18": {
  "page": 46,
  "why": "<p><b>(a)</b> In one second the wave transports the energy in a column of length <span class=\"fl-inline\">c</span> times one second through a unit area. Thus <span class=\"fl-inline\">S_z=uc=I</span>. The momentum per volume is <span class=\"fl-inline\">g_z=S_z/c^2=u/c</span>.</p><p><b>(b)</b> The time-space components are <span class=\"fl-inline\">S_z/c=cg_z=u</span>. The wave carries longitudinal momentum through a <span class=\"fl-inline\">z</span> face at speed <span class=\"fl-inline\">c</span>, so <span class=\"fl-inline\">T^{zz}=cg_z=u</span>. With coordinates ordered <span class=\"fl-inline\">(ct,x,y,z)</span> this gives</p><span class=\"fl-display\">T^{\\mu\\nu}=u\\begin{pmatrix}1&amp;0&amp;0&amp;1\\\\0&amp;0&amp;0&amp;0\\\\0&amp;0&amp;0&amp;0\\\\1&amp;0&amp;0&amp;1\\end{pmatrix}.</span><p><b>(c)</b> An absorber removes the incident momentum. A perfect mirror returns it with opposite normal component, doubling the momentum delivered per time and area.</p><span class=\"fl-display\">\\begin{aligned}p_{\\rm abs}&amp;=I/c=2.00\\times10^{-6}\\,\\mathrm{Pa}\\\\p_{\\rm refl}&amp;=2I/c=4.00\\times10^{-6}\\,\\mathrm{Pa}\\end{aligned}</span><p><b>(d)</b> Reversal changes <span class=\"fl-inline\">S_z</span> and <span class=\"fl-inline\">g_z</span>, so <span class=\"fl-inline\">T^{0z}</span> and <span class=\"fl-inline\">T^{z0}</span> change sign. Energy density remains positive. In <span class=\"fl-inline\">T^{zz}</span> both the transported momentum and the propagation velocity reverse, keeping their product positive.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-19": {
  "page": 47,
  "why": "<p><b>(a)</b> A gain in matter energy or momentum is a loss from the field budget. Including transport across the boundary, the local field law with summed <span class=\"fl-inline\">\\mu</span> is</p><span class=\"fl-display\">\\partial_\\mu T_{\\rm field}^{\\mu\\nu}=-f^\\nu .</span><p><b>(b)</b> Use <span class=\"fl-inline\">\\partial_0=c^{-1}\\partial_t</span>, <span class=\"fl-inline\">T^{00}=u</span> and <span class=\"fl-inline\">T^{i0}=S_i/c</span>. Multiply the time equation by <span class=\"fl-inline\">c</span>. In the spatial equations use <span class=\"fl-inline\">T^{0i}=cg_i</span> and symmetry of Maxwell stress.</p><span class=\"fl-display\">\\begin{aligned}\\partial_tu+\\nabla\\cdot\\mathbf S&amp;=-\\mathbf J\\cdot\\mathbf E\\\\\\partial_tg_i-\\partial_j\\sigma^M_{ji}&amp;=-f_i\\end{aligned}</span><p><b>(c)</b> Matter has divergence <span class=\"fl-inline\">+f^\\nu</span>. Adding cancels the internal exchange. For <span class=\"fl-inline\">T=T_{\\rm field}+T_{\\rm matter}</span>, the divergence theorem gives</p><span class=\"fl-display\">\\frac{d}{dt}\\int_V\\frac{T^{0\\nu}}c\\,dV=-\\int_{\\partial V}n_iT^{i\\nu}\\,dA .</span><p>The total four-momentum in the volume stays constant when the net boundary flux vanishes.</p><p><b>(d)</b> Let <span class=\"fl-inline\">u=U(z-ct)</span>, <span class=\"fl-inline\">S_z=cu</span>, <span class=\"fl-inline\">g_z=u/c</span> and <span class=\"fl-inline\">T^{zz}=u</span>. The energy equation has terms <span class=\"fl-inline\">-cU'+cU'=0</span>, while momentum gives <span class=\"fl-inline\">-U'+U'=0</span>. A pulse can carry substantial flux through a source-free region and satisfy both local balances.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-20": {
  "page": 48,
  "why": "<p><b>(a)</b> Choose the same physical control volume and outward unit normal. Text A labels the traction component first and the face normal second. Text B labels flux direction first. If using <span class=\"fl-inline\">T^{\\mu\\nu}</span>, take both indices raised, <span class=\"fl-inline\">x^0=ct</span> and metric <span class=\"fl-inline\">(+---)</span> before comparing spatial entries.</p><p><b>(b)</b> Rearrange A to <span class=\"fl-inline\">\\partial_tg_i-\\partial_j M_{ij}=-f_i</span>. With the same surface balance for every oriented cut, the corresponding flux must satisfy</p><span class=\"fl-display\">\\Pi_{ji}=-M_{ij},\\qquad t_i=-n_j\\Pi_{ji}.</span><p><b>(c)</b> The arrays are related by a transpose and a minus sign. For symmetric Maxwell stress the transpose alone is invisible. In a time-dependent experiment both descriptions must also account for momentum accumulating inside the volume.</p><p><b>(d)</b> A wave traveling in <span class=\"fl-inline\">+z</span> toward an absorber has <span class=\"fl-inline\">\\Pi_{zz}=I/c</span> and <span class=\"fl-inline\">M_{zz}=-I/c</span>. The illuminated face of the absorber has outward normal <span class=\"fl-inline\">-\\hat{\\mathbf z}</span>, so the force per area is <span class=\"fl-inline\">+I/c</span> along <span class=\"fl-inline\">z</span> in either convention. A prediction of a pull after using this same normal and absorption condition signals a sign error.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 }
});
