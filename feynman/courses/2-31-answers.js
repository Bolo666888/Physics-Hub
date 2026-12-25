Feynman.add('2-31', 'answers', {
 "MCQ-01": {
  "answer": "D",
  "page": 3,
  "why": "<p>Fix the output row <span class=\"fl-inline\">i=y</span> and expand the sum over input directions. The term multiplying <span class=\"fl-inline\">E_x</span> is <span class=\"fl-inline\">\\alpha_{yx}</span>. Experimentally, change only the <span class=\"fl-inline\">x</span> field and measure the slope <span class=\"fl-inline\">\\partial P_y/\\partial E_x</span>. Interchanging the indices exchanges drive and response.</p>"
 },
 "MCQ-02": {
  "answer": "B",
  "page": 3,
  "why": "<p>If every direction is an eigenvector, try two coordinate axes and then their sum. The sum can retain its direction only when the two eigenvalues are equal. Repeating for each pair gives <span class=\"fl-inline\">\\boldsymbol\\alpha=\\alpha I</span>. Symmetry alone permits three different eigenvalues.</p>"
 },
 "MCQ-03": {
  "answer": "C",
  "page": 4,
  "why": "<p>Substitute <span class=\"fl-inline\">\\mathbf P=\\boldsymbol\\alpha\\mathbf E</span> into <span class=\"fl-inline\">\\mathbf P'=R\\mathbf P</span> and use <span class=\"fl-inline\">\\mathbf E=R^T\\mathbf E'</span>. Reading off the coefficient of <span class=\"fl-inline\">\\mathbf E'</span> gives <span class=\"fl-inline\">\\boldsymbol\\alpha'=R\\boldsymbol\\alpha R^T</span>. Both the output and the input must be expressed in the new axes.</p>"
 },
 "MCQ-04": {
  "answer": "B",
  "page": 4,
  "why": "<p>The sum over both indices is <span class=\"fl-inline\">\\mathbf E^T\\boldsymbol\\alpha\\mathbf E=\\mathbf E\\cdot\\mathbf P</span>. Inserting the rotated components cancels adjacent factors <span class=\"fl-inline\">R^TR</span>. A single component such as <span class=\"fl-inline\">\\alpha_{xy}</span> can change while this scalar stays fixed.</p>"
 },
 "MCQ-05": {
  "answer": "A",
  "page": 5,
  "why": "<p>For reversible quasistatic work <span class=\"fl-inline\">du=\\mathbf E\\cdot d\\mathbf P</span>, going around a small rectangle in the <span class=\"fl-inline\">E_x,E_y</span> plane must return the stored energy to its initial value. The work is proportional to <span class=\"fl-inline\">\\alpha_{xy}-\\alpha_{yx}</span>. Zero work for every rectangle requires equality.</p>"
 },
 "MCQ-06": {
  "answer": "A",
  "page": 5,
  "why": "<p>In principal coordinates the constant-energy surface obeys <span class=\"fl-inline\">\\sum_i\\alpha_i E_i^2=2u_0</span>. On axis <span class=\"fl-inline\">i</span> the intercept has magnitude <span class=\"fl-inline\">\\sqrt{2u_0/\\alpha_i}</span>. A weak response stores less energy at a given field, so it takes more field to reach <span class=\"fl-inline\">u_0</span>.</p>"
 },
 "MCQ-07": {
  "answer": "D",
  "page": 6,
  "why": "<p>The spectral theorem gives real eigenvalues and mutually orthogonal eigenvectors for a real symmetric matrix. Within any repeated-eigenvalue subspace choose orthonormal vectors. In this basis each column has only its own diagonal entry.</p>"
 },
 "MCQ-08": {
  "answer": "D",
  "page": 6,
  "why": "<p>Cubic half-turns force cross terms to vanish in the cubic axes. Symmetries that permute the axes make all three diagonal entries equal. The resulting multiple of the identity gives isotropic second-rank response even though the atomic lattice has discrete symmetry.</p>"
 },
 "MCQ-09": {
  "answer": "B",
  "page": 7,
  "why": "<p>Rigid rotation gives each mass velocity <span class=\"fl-inline\">\\boldsymbol\\omega\\times\\mathbf r_a</span>. Expand the angular momentum of one mass using a triple product.</p><span class=\"fl-display\">\\mathbf r\\times(\\boldsymbol\\omega\\times\\mathbf r)=r^2\\boldsymbol\\omega-\\mathbf r(\\mathbf r\\cdot\\boldsymbol\\omega)</span><p>Multiply by <span class=\"fl-inline\">m_a</span> and sum over the masses. The coefficient of <span class=\"fl-inline\">\\omega_j</span> in <span class=\"fl-inline\">L_i</span> is <span class=\"fl-inline\">\\sum_a m_a(r_a^2\\delta_{ij}-r_{a,i}r_{a,j})</span>. For <span class=\"fl-inline\">i=j=z</span> this reduces to <span class=\"fl-inline\">\\sum_a m_a(x_a^2+y_a^2)</span>, the familiar axial moment.</p>"
 },
 "MCQ-10": {
  "answer": "A",
  "page": 7,
  "why": "<p>In principal coordinates <span class=\"fl-inline\">L_i=I_i\\omega_i</span>. For alignment there must be one factor relating all nonzero pairs of components. If two occupied axes have different moments, their component ratios differ, so the vectors cannot be parallel.</p>"
 },
 "MCQ-11": {
  "answer": "C",
  "page": 8,
  "why": "<p>Antisymmetry gives <span class=\"fl-inline\">A_{ii}=0</span> and <span class=\"fl-inline\">A_{ji}=-A_{ij}</span>. Only one number from each of the pairs <span class=\"fl-inline\">xy</span>, <span class=\"fl-inline\">yz</span> and <span class=\"fl-inline\">zx</span> is free. Equivalently there are <span class=\"fl-inline\">3(3-1)/2=3</span> independent components.</p>"
 },
 "MCQ-12": {
  "answer": "A",
  "page": 8,
  "why": "<p>A cross product carries an orientation. For an orthogonal <span class=\"fl-inline\">R</span>, <span class=\"fl-inline\">(R\\mathbf a)\\times(R\\mathbf b)=\\det(R)R(\\mathbf a\\times\\mathbf b)</span>. A reflection has determinant <span class=\"fl-inline\">-1</span>, so the axial-vector rule contains one extra sign.</p>"
 },
 "MCQ-13": {
  "answer": "B",
  "page": 9,
  "why": "<p>In <span class=\"fl-inline\">t_i=\\sum_j\\sigma_{ij}n_j</span>, take the outward unit normal to be <span class=\"fl-inline\">\\hat{\\mathbf y}</span>. Then <span class=\"fl-inline\">n_y=1</span> and only column <span class=\"fl-inline\">y</span> survives. That column lists all three traction components on the face normal to <span class=\"fl-inline\">y</span>.</p>"
 },
 "MCQ-14": {
  "answer": "C",
  "page": 9,
  "why": "<p>If the tetrahedron has size <span class=\"fl-inline\">h</span>, a bounded body force per volume contributes order <span class=\"fl-inline\">h^3</span>. Face tractions contribute order <span class=\"fl-inline\">h^2</span>. Dividing the momentum balance by face area and letting <span class=\"fl-inline\">h</span> tend to zero removes both the bounded body force and the inertia term.</p>"
 },
 "MCQ-15": {
  "answer": "B",
  "page": 10,
  "why": "<p>The shear tractions on opposite faces produce a torque proportional to <span class=\"fl-inline\">(\\sigma_{yx}-\\sigma_{xy})</span> times the element volume. With no independent couples or intrinsic angular momentum, the leading torque must vanish. The same argument about each axis gives <span class=\"fl-inline\">\\sigma_{ij}=\\sigma_{ji}</span>.</p>"
 },
 "MCQ-16": {
  "answer": "D",
  "page": 10,
  "why": "<p>On every oriented face pressure supplies an inward traction of magnitude <span class=\"fl-inline\">p</span> per unit area. A linear map sending each unit normal <span class=\"fl-inline\">\\mathbf n</span> to <span class=\"fl-inline\">-p\\mathbf n</span> is <span class=\"fl-inline\">-pI</span>. Its diagonal entries are negative for positive pressure in the tension-positive convention.</p>"
 },
 "MCQ-17": {
  "answer": "A",
  "page": 11,
  "why": "<p>Opposite faces have opposite normals. For a stress varying with position, their unequal tractions leave a net force. Dividing by the element volume yields the contribution <span class=\"fl-inline\">\\sum_j\\partial_j\\sigma_{ij}</span> to force per volume. Under pure pressure it reduces to <span class=\"fl-inline\">-\\nabla p</span>.</p>"
 },
 "MCQ-18": {
  "answer": "D",
  "page": 11,
  "why": "<p>A Cartesian tensor must transform once for each free index. For a four-index tensor in orthonormal axes with <span class=\"fl-inline\">v'_i=R_{ij}v_j</span>, summing repeated indices gives</p><span class=\"fl-display\">C'_{ijkl}=R_{ia}R_{jb}R_{kc}R_{ld}C_{abcd}.</span>"
 },
 "MCQ-19": {
  "answer": "C",
  "page": 12,
  "why": "<p>A symmetric strain and symmetric stress each have six independent components. The response acts between two six-dimensional spaces. For a quadratic elastic energy its matrix of second derivatives is symmetric. Counting the diagonal and one triangle gives <span class=\"fl-inline\">6+6(5)/2=21</span>.</p>"
 },
 "MCQ-20": {
  "answer": "A",
  "page": 12,
  "why": "<p>Under inversion a polar electric field reverses while stress, with two spatial indices, is unchanged. In an inversion-symmetric crystal the same stress would then have to be both proportional to <span class=\"fl-inline\">\\mathbf E</span> and to <span class=\"fl-inline\">-\\mathbf E</span>. The linear coupling must vanish.</p>"
 },
 "MCQ-21": {
  "answer": "C",
  "page": 13,
  "why": "<p>In vacuum <span class=\"fl-inline\">\\mathbf S=\\mathbf E\\times\\mathbf B/\\mu_0</span> and <span class=\"fl-inline\">\\mathbf g=\\epsilon_0\\mathbf E\\times\\mathbf B</span>. Using <span class=\"fl-inline\">\\epsilon_0\\mu_0=1/c^2</span> gives <span class=\"fl-inline\">\\mathbf g=\\mathbf S/c^2</span>. The momentum follows the direction of energy transport.</p>"
 },
 "MCQ-22": {
  "answer": "D",
  "page": 13,
  "why": "<p>In a local balance law, a spatial divergence measures the flux out through nearby faces. For fixed spatial momentum component <span class=\"fl-inline\">j</span>, <span class=\"fl-inline\">T^{ij}</span> describes its flow through a face normal to <span class=\"fl-inline\">i</span>. A beam along <span class=\"fl-inline\">x</span> carries <span class=\"fl-inline\">x</span> momentum through an <span class=\"fl-inline\">x</span> face.</p>"
 },
 "MCQ-23": {
  "answer": "A",
  "page": 14,
  "why": "<p>The spatial stress has terms <span class=\"fl-inline\">E_iE_j</span>, <span class=\"fl-inline\">B_iB_j</span> and <span class=\"fl-inline\">\\delta_{ij}</span>, all unchanged on interchanging the indices. For the time-space components the identity <span class=\"fl-inline\">\\mathbf S=c^2\\mathbf g</span> gives <span class=\"fl-inline\">S_i/c=cg_i</span>. These facts establish symmetry of the vacuum field tensor of energy and momentum.</p>"
 },
 "MCQ-24": {
  "answer": "B",
  "page": 14,
  "why": "<p>With <span class=\"fl-inline\">f_i</span> the force on matter per volume, Maxwell traction gives <span class=\"fl-inline\">f_i=\\partial_j\\sigma^M_{ij}-\\partial_t g_i</span>. The field momentum law is <span class=\"fl-inline\">\\partial_tg_i+\\partial_j T^{ji}=-f_i</span>. Moving the stress divergence to the flux side gives <span class=\"fl-inline\">T^{ij}=-\\sigma^M_{ij}</span> by stress symmetry. In changing fields the time derivative is essential.</p>"
 },
 "MCQ-25": {
  "answer": "A",
  "page": 15,
  "why": "<p>Without exchange with matter each energy or momentum component obeys a local continuity law. In the sum <span class=\"fl-inline\">\\partial_\\mu T^{\\mu\\nu}</span> the time term tracks density change and the spatial terms track flux. Their sum vanishes even for a wave carrying nonzero energy and momentum.</p>"
 },
 "MCQ-26": {
  "answer": "D",
  "page": 15,
  "why": "<p>An <span class=\"fl-inline\">x</span>-directed field selects the entire <span class=\"fl-inline\">x</span> column of the matrix. Taking its second row gives <span class=\"fl-inline\">P_y=\\alpha_{yx}E_x</span>. Equality of <span class=\"fl-inline\">\\alpha_{yx}</span> and <span class=\"fl-inline\">\\alpha_{xy}</span> needs an additional reciprocity condition.</p>"
 },
 "MCQ-27": {
  "answer": "A",
  "page": 16,
  "why": "<p>Isotropy gives <span class=\"fl-inline\">2u=\\alpha(E_x^2+E_y^2+E_z^2)</span>. All field vectors of the same magnitude store the same energy. At fixed <span class=\"fl-inline\">u</span> the radius is <span class=\"fl-inline\">\\sqrt{2u/\\alpha}</span> independently of direction.</p>"
 },
 "MCQ-28": {
  "answer": "C",
  "page": 17,
  "why": "<p>If <span class=\"fl-inline\">\\boldsymbol\\alpha\\mathbf u=\\lambda\\mathbf u</span>, then <span class=\"fl-inline\">(R\\boldsymbol\\alpha R^T)(R\\mathbf u)=\\lambda R\\mathbf u</span>. The vector components change while the physical response along that direction retains the same factor <span class=\"fl-inline\">\\lambda</span>.</p>"
 },
 "MCQ-29": {
  "answer": "C",
  "page": 17,
  "why": "<p>Increase the field along a straight path <span class=\"fl-inline\">\\mathbf E(t)=t\\mathbf E</span> with <span class=\"fl-inline\">0\\le t\\le1</span>. The work density is <span class=\"fl-inline\">\\int\\mathbf E(t)\\cdot d\\mathbf P(t)</span>. The factor <span class=\"fl-inline\">\\int_0^1t\\,dt=1/2</span> gives <span class=\"fl-inline\">u_P=\\mathbf E^T\\boldsymbol\\alpha\\mathbf E/2</span>.</p>"
 },
 "MCQ-30": {
  "answer": "D",
  "page": 18,
  "why": "<p>Turning on <span class=\"fl-inline\">E_x</span> and then <span class=\"fl-inline\">E_y</span> gives cross work <span class=\"fl-inline\">\\alpha_{xy}E_xE_y</span>. In the opposite order it is <span class=\"fl-inline\">\\alpha_{yx}E_xE_y</span>. The final state is the same, so the cross coefficients must agree even when both are nonzero.</p>"
 },
 "MCQ-31": {
  "answer": "B",
  "page": 18,
  "why": "<p>The squared intercept is <span class=\"fl-inline\">2u_0/\\alpha_i</span>. Increasing <span class=\"fl-inline\">\\alpha_i</span> fourfold divides the squared intercept by four. The length itself therefore scales by <span class=\"fl-inline\">1/\\sqrt4=1/2</span>.</p>"
 },
 "MCQ-32": {
  "answer": "D",
  "page": 19,
  "why": "<p>A unit principal vector <span class=\"fl-inline\">\\mathbf e_i</span> obeys <span class=\"fl-inline\">\\boldsymbol\\alpha\\mathbf e_i=\\alpha_i\\mathbf e_i</span>. For <span class=\"fl-inline\">\\mathbf E=E_i\\mathbf e_i</span>, the response is <span class=\"fl-inline\">\\mathbf P=\\alpha_i\\mathbf E</span>. The positive eigenvalue keeps the vectors pointing the same way.</p>"
 },
 "MCQ-33": {
  "answer": "A",
  "page": 20,
  "why": "<p>Equal positive eigenvalues give three equal intercepts <span class=\"fl-inline\">\\sqrt{2u_0/\\alpha}</span>. Thus the energy surface is spherical. A higher-rank response such as elasticity can still distinguish some directions.</p>"
 },
 "MCQ-34": {
  "answer": "B",
  "page": 20,
  "why": "<p>A diagonal component sums masses times squared perpendicular distances. Off-diagonal components contain products of two distances instead. Both have units <span class=\"fl-inline\">\\mathrm{kg\\,m^2}</span>, which also follow from dividing angular momentum by angular speed.</p>"
 },
 "MCQ-35": {
  "answer": "C",
  "page": 21,
  "why": "<p>Alignment requires <span class=\"fl-inline\">\\mathbf I\\boldsymbol\\omega=\\lambda\\boldsymbol\\omega</span>. A combination of axes with identical moments still has this property because all its components acquire the same multiplier. A spherical body satisfies it for every direction.</p>"
 },
 "MCQ-36": {
  "answer": "B",
  "page": 21,
  "why": "<p>The dual is <span class=\"fl-inline\">c_i=\\tfrac12\\sum_{jk}\\epsilon_{ijk}A_{jk}</span>. In right-handed axes this gives <span class=\"fl-inline\">(A_{yz},A_{zx},A_{xy})</span>. The orientation factor in the Levi-Civita symbol makes this an axial vector.</p>"
 },
 "MCQ-37": {
  "answer": "B",
  "page": 22,
  "why": "<p>Both position and momentum are polar vectors, so each changes sign. The signs cancel in <span class=\"fl-inline\">(-\\mathbf r)\\times(-\\mathbf p)</span>. Equivalently, <span class=\"fl-inline\">R=-I</span> has determinant <span class=\"fl-inline\">-1</span> in three dimensions and <span class=\"fl-inline\">\\det(R)R=I</span>.</p>"
 },
 "MCQ-38": {
  "answer": "C",
  "page": 23,
  "why": "<p>Holding <span class=\"fl-inline\">j</span> fixed selects a plane with normal <span class=\"fl-inline\">\\mathbf e_j</span>. Reading down its column changes the direction of the force component. For example, <span class=\"fl-inline\">\\sigma_{xy}</span> is the <span class=\"fl-inline\">x</span> force per area on the <span class=\"fl-inline\">+y</span> face.</p>"
 },
 "MCQ-39": {
  "answer": "C",
  "page": 23,
  "why": "<p>The projected coordinate-face areas are the inclined area times the corresponding direction cosines, with signs set by the normals. Balance of the leading face forces gives <span class=\"fl-inline\">\\mathbf t(\\mathbf n)=\\sum_j n_j\\mathbf t(\\mathbf e_j)=\\boldsymbol\\sigma\\mathbf n</span>.</p>"
 },
 "MCQ-40": {
  "answer": "D",
  "page": 24,
  "why": "<p>The three diagonal normal stresses are independent. The six off-diagonal shear entries occur in equal pairs, adding three more degrees of freedom. The result is <span class=\"fl-inline\">3+3=6</span>.</p>"
 },
 "MCQ-41": {
  "answer": "A",
  "page": 24,
  "why": "<p>Contract <span class=\"fl-inline\">\\sigma_{ij}=-p\\delta_{ij}</span> with <span class=\"fl-inline\">n_j</span>. The Kronecker delta selects <span class=\"fl-inline\">n_i</span>, giving <span class=\"fl-inline\">t_i=-pn_i</span>. The minus sign means inward compression and the tangential component is zero.</p>"
 },
 "MCQ-42": {
  "answer": "B",
  "page": 25,
  "why": "<p>Stress is force divided by area, <span class=\"fl-inline\">\\mathrm{N/m^2}</span>. A spatial derivative introduces another inverse length. The result <span class=\"fl-inline\">\\mathrm{N/m^3}</span> can be added to a body force density such as <span class=\"fl-inline\">\\rho\\mathbf g</span>.</p>"
 },
 "MCQ-43": {
  "answer": "C",
  "page": 26,
  "why": "<p>Each contraction pairs two indices and sums them away. Starting with six indices across the two tensors, the two pairings remove four. Only <span class=\"fl-inline\">i</span> and <span class=\"fl-inline\">j</span> remain, so the result transforms as a second-rank tensor.</p>"
 },
 "MCQ-44": {
  "answer": "D",
  "page": 26,
  "why": "<p>Separate strain into a volume change and a traceless shape change. Isotropy allows a bulk modulus for the first and a shear modulus for the second. Equivalently the two Lamé parameters specify the whole law.</p>"
 },
 "MCQ-45": {
  "answer": "C",
  "page": 27,
  "why": "<p>At one face, a reversal of the normal would exchange the material with its surroundings. The face usually lacks that symmetry. A surface-specific coupling can then be allowed, though its magnitude depends on the remaining symmetry and microscopic structure.</p>"
 },
 "MCQ-46": {
  "answer": "A",
  "page": 27,
  "why": "<p>The wave translates its energy at speed <span class=\"fl-inline\">c</span>, so <span class=\"fl-inline\">|\\mathbf S|=uc</span>. Divide by <span class=\"fl-inline\">c^2</span> to obtain <span class=\"fl-inline\">|\\mathbf g|=u/c</span>. A standing-wave superposition can have nonzero energy where the net energy flux vanishes.</p>"
 },
 "MCQ-47": {
  "answer": "D",
  "page": 28,
  "why": "<p>With both indices raised and <span class=\"fl-inline\">x^0=ct</span>, <span class=\"fl-inline\">T^{i0}=S_i/c</span> describes energy flow and <span class=\"fl-inline\">T^{0i}=cg_i</span> describes momentum density. The factors of <span class=\"fl-inline\">c</span> put both in the units of energy density.</p>"
 },
 "MCQ-48": {
  "answer": "B",
  "page": 29,
  "why": "<p>In the indicated convention, <span class=\"fl-inline\">T^{i0}=S_i/c</span> and <span class=\"fl-inline\">T^{0i}=cg_i</span>. Since the two numbers are equal, interchanging the raised indices preserves the entry. Lowering just one index with metric signature <span class=\"fl-inline\">(+---)</span> can change the relative sign.</p>"
 },
 "MCQ-49": {
  "answer": "A",
  "page": 29,
  "why": "<p>First identify which quantity multiplies a surface normal and which one appears as an outward flux in a conservation law. Then check coordinate units, metric signature and index positions. Only after translating these definitions can the same physical force be compared.</p>"
 },
 "MCQ-50": {
  "answer": "B",
  "page": 30,
  "why": "<p>Local exchange is equal and opposite. Matter gains four-momentum at the rate <span class=\"fl-inline\">f^\\nu</span>, so the field has divergence <span class=\"fl-inline\">-f^\\nu</span>. Adding the field and matter tensors gives zero total divergence for a closed system.</p>"
 },
 "FRQ-01": {
  "page": 31,
  "why": "<p><b>(a)</b> Treat the three measured output vectors as columns of one bulk polarizability tensor and declare SI units.</p><p><b>(b)</b> Write <i>P<sub>i</sub>=Σ<sub>j</sub>α<sub>ij</sub>E<sub>j</sub></i> and solve the three column systems from the calibration fields.</p><p><b>(c)</b> The resulting tensor predicts both magnitude and direction for every superposed field in the linear regime.</p><p><b>(d)</b> Rotate the sample while holding laboratory axes fixed and distinguish that active experiment from merely relabeling axes.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-02": {
  "page": 32,
  "why": "<p><b>(a)</b> Resolve the input along tensor eigenvectors rather than using a direction-dependent scalar.</p><p><b>(b)</b> Apply <i>P<sub>1</sub>=α<sub>1</sub>E/√(2)</i> and <i>P<sub>2</sub>=α<sub>2</sub>E/√(2)</i>, then obtain the output angle from their ratio.</p><p><b>(c)</b> Unless the eigenvalues are equal, polarization is not parallel to the field; its direction tilts toward the more polarizable axis.</p><p><b>(d)</b> Let the two eigenvalues approach equality and recover the isotropic limit.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-03": {
  "page": 32,
  "why": "<p><b>(a)</b> Use <i>v'=Rv</i> and preserve the constitutive relation in both coordinate descriptions.</p><p><b>(b)</b> Substitute <i>P'=RP</i>, <i>P=α E</i>, and <i>E=R<sup>T</sup>E'</i> to derive <i>α'=Rα R<sup>T</sup></i>.</p><p><b>(c)</b> Scalar contractions, eigenvalues, trace, and determinant remain unchanged although components do not.</p><p><b>(d)</b> Compare with actively rotating the crystal and explain why an inverse-looking rule appears.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-04": {
  "page": 33,
  "why": "<p><b>(a)</b> Rotate the diagonal tensor with two factors of the orthogonal matrix.</p><p><b>(b)</b> Obtain diagonal terms weighted by squared sine and cosine and an off-diagonal term proportional to <i>(a-b)sinθcosθ</i>.</p><p><b>(c)</b> The cross component is maximal near forty-five degrees and vanishes for isotropy or aligned axes.</p><p><b>(d)</b> Use trace and determinant as independent algebra checks.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-05": {
  "page": 34,
  "why": "<p><b>(a)</b> The final state is the same, so the closed-cycle polarization work must vanish.</p><p><b>(b)</b> Evaluate the cross work in each order using <i>du=E<sub>i</sub> dP<sub>i</sub></i>; their difference is proportional to <i>α<sub>xy</sub>-α<sub>yx</sub></i>.</p><p><b>(c)</b> Path independence requires <i>α<sub>xy</sub>=α<sub>yx</sub></i>, and analogous cycles give a symmetric tensor.</p><p><b>(d)</b> Introduce loss or hysteresis and explain why the reversible energy argument can fail.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-06": {
  "page": 35,
  "why": "<p><b>(a)</b> Use the quadratic energy and the spectral theorem.</p><p><b>(b)</b> Diagonalize the tensor, write <i>Σ<sub>i</sub>α<sub>i</sub>E<sub>i</sub><sup>2</sup>=2u<sub>0</sub></i>, and identify semi-axes <i>√(2u<sub>0</sub>/α<sub>i</sub>)</i>.</p><p><b>(c)</b> Eigenvectors give principal material directions and a longer ellipsoid axis corresponds to a smaller response coefficient.</p><p><b>(d)</b> Let two eigenvalues coincide and connect the rotational degeneracy with crystal symmetry.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-07": {
  "page": 36,
  "why": "<p><b>(a)</b> Require invariance <i>Rα R<sup>T</sup>=α</i> for the crystal's independent symmetry rotations.</p><p><b>(b)</b> Use quarter-turn or axis-permutation rotations to eliminate off-diagonal terms and equate diagonal terms.</p><p><b>(c)</b> The tensor becomes <i>α I</i>, so its energy ellipsoid is spherical even though the lattice has only discrete symmetry.</p><p><b>(d)</b> Lower the symmetry to tetragonal and identify the two allowed principal values.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-08": {
  "page": 37,
  "why": "<p><b>(a)</b> Start from <b><i>v</i></b><i><sub>a</sub>=</i> <b><i>ω</i></b> <i>×</i> <b><i>r</i></b><i><sub>a</sub></i> and <b><i>L</i></b> <i>=Σ</i> <b><i>r</i></b><i><sub>a</sub>× m<sub>a</sub></i> <b><i>v</i></b><i><sub>a</sub></i>.</p><p><b>(b)</b> Use the triple product to obtain <i>I<sub>ij</sub>=Σ<sub>a</sub> m<sub>a</sub>(r<sub>a</sub><sup>2</sup>δ<sub>ij</sub>-r<sub>a,i</sub>r<sub>a,j</sub>)</i> and <i>L<sub>i</sub>=I<sub>ij</sub>ω<sub>j</sub></i>.</p><p><b>(c)</b> The tensor is symmetric, has mass-length-squared units, and its eigenvectors are principal axes.</p><p><b>(d)</b> Shift the origin and explain qualitatively how the parallel-axis contribution changes the tensor.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-09": {
  "page": 38,
  "why": "<p><b>(a)</b> Work in the principal basis and apply the diagonal inertia tensor.</p><p><b>(b)</b> Write <b><i>L</i></b> <i>=I<sub>1</sub>ω<sub>1</sub></i> <b><i>e</i></b><i><sub>1</sub>+I<sub>2</sub>ω<sub>2</sub></i> <b><i>e</i></b><i><sub>2</sub></i> and compare component ratios with <b><i>ω</i></b>.</p><p><b>(c)</b> The vectors are generally not parallel, while <i>K=</i> <b><i>L</i></b> <i>·</i> <b><i>ω</i></b> <i>/2</i> remains a scalar.</p><p><b>(d)</b> Choose a principal-axis spin and show alignment is recovered.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-10": {
  "page": 39,
  "why": "<p><b>(a)</b> Use antisymmetry and Levi-Civita duality in oriented three-dimensional space.</p><p><b>(b)</b> Count three independent components and define <i>c<sub>i</sub>=ε<sub>ijk</sub>a<sub>j</sub>b<sub>k</sub></i>. Track the determinant under an orthogonal transformation.</p><p><b>(c)</b> The dual object is the axial vector <b><i>a</i></b> <i>×</i> <b><i>b</i></b>, which gains a determinant factor under improper transformations.</p><p><b>(d)</b> Apply full inversion and a single mirror reflection as separate checks.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-11": {
  "page": 39,
  "why": "<p><b>(a)</b> Compare area-scaled surface tractions with volume-scaled body and inertial forces.</p><p><b>(b)</b> Take the shrinking-size limit, balance the remaining surface forces, and derive <i>t<sub>i</sub>(n)=σ<sub>ij</sub>n<sub>j</sub></i>.</p><p><b>(c)</b> Nine local components determine traction across every oriented plane at that point.</p><p><b>(d)</b> Reverse the normal and verify the traction changes sign on the opposite side of the same cut.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-12": {
  "page": 40,
  "why": "<p><b>(a)</b> Apply integral linear-momentum balance and convert boundary traction with the divergence theorem.</p><p><b>(b)</b> Localize the volume integral to obtain <i>ρ a<sub>i</sub>=∂<sub>j</sub>σ<sub>ij</sub>+f<sub>i</sub></i>.</p><p><b>(c)</b> Stress divergence is a force density produced by unequal momentum flux through opposite faces.</p><p><b>(d)</b> Set acceleration to zero for static equilibrium and test the hydrostatic-fluid case.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-13": {
  "page": 41,
  "why": "<p><b>(a)</b> Apply angular-momentum balance about the cube center.</p><p><b>(b)</b> Pair the moments from opposite shear tractions and require the leading torque to vanish, giving <i>σ<sub>ij</sub>=σ<sub>ji</sub></i>.</p><p><b>(c)</b> Only six independent Cauchy-stress components remain, and principal directions can be chosen orthogonally.</p><p><b>(d)</b> Describe a micropolar medium where couple stress invalidates this conclusion.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-14": {
  "page": 42,
  "why": "<p><b>(a)</b> First find traction <i>t=σ n</i>, then decompose it into normal and tangential parts.</p><p><b>(b)</b> Compute <i>t<sub>n</sub>=n·σ n</i> and <b><i>t</i></b><i><sub>s</sub>=σ n-t<sub>n</sub> n</i>.</p><p><b>(c)</b> A principal-plane normal is an eigenvector and makes <b><i>t</i></b><i><sub>s</sub>=0</i>; a general plane carries shear even for diagonal stress.</p><p><b>(d)</b> Add isotropic pressure and show that it shifts all principal stresses without changing eigenvectors.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-15": {
  "page": 43,
  "why": "<p><b>(a)</b> Separate minor index symmetries from the major symmetry supplied by an elastic energy.</p><p><b>(b)</b> Map each symmetric index pair to six labels, obtain a six-by-six matrix, then make it symmetric by pair exchange.</p><p><b>(c)</b> The lowest-symmetry conservative material needs at most twenty-one independent constants before point-group reductions.</p><p><b>(d)</b> Impose isotropy and build the two allowed Kronecker-delta combinations.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-16": {
  "page": 44,
  "why": "<p><b>(a)</b> Track polar-vector and stress parity under inversion while leaving the material invariant.</p><p><b>(b)</b> The left side changes sign, the right-side stress does not, and the unchanged coefficient cannot satisfy the law for arbitrary stress unless <i>d<sub>ijk</sub>=0</i>.</p><p><b>(c)</b> Ordinary bulk piezoelectric response is forbidden by inversion symmetry.</p><p><b>(d)</b> Explain why a surface, interface, or inversion-breaking phase can permit a response.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-17": {
  "page": 45,
  "why": "<p><b>(a)</b> Use <i>x<sup>0</sup>=ct</i>, metric <i>+---</i>, and the declared Maxwell-stress convention.</p><p><b>(b)</b> Place <i>u</i> in <i>T<sup>00</sup></i>, <i>S<sub>i</sub>/c=cg<sub>i</sub></i> in the mixed components, and <i>-</i><span class=\"fl-inline\">\\sigma^M_{ij}</span> in the spatial block.</p><p><b>(c)</b> All entries have energy-density units and Lorentz boosts mix energy, momentum, and stress.</p><p><b>(d)</b> Switch to an opposite mechanical-stress convention and explain which displayed signs change but which predictions do not.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-18": {
  "page": 46,
  "why": "<p><b>(a)</b> Use <i>S=uc</i>, <i>g=S/c<sup>2</sup></i>, and the stress-energy interpretation of momentum flux.</p><p><b>(b)</b> Find <i>S<sub>z</sub>=uc</i>, <i>g<sub>z</sub>=u/c</i>, and the corresponding scaled mixed entries <i>T<sup>0z</sup>=T<sup>z0</sup>=u</i>.</p><p><b>(c)</b> An absorbing surface receives momentum flux and pressure <i>u</i> for the incident wave; reflection doubles the normal momentum change in the ideal case.</p><p><b>(d)</b> Reverse propagation direction and track which tensor components change sign.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-19": {
  "page": 47,
  "why": "<p><b>(a)</b> Interpret the divergence of field stress-energy as the negative four-force density on matter.</p><p><b>(b)</b> Write <i>∂<sub>μ</sub> T<sup>μν</sup>=-f<sup>ν</sup></i>; separate the time component into Poynting's theorem and the spatial components into momentum balance.</p><p><b>(c)</b> Adding the matter stress-energy gives a divergence-free total tensor for an isolated system.</p><p><b>(d)</b> Remove sources and show nonzero traveling flux can coexist with zero local divergence.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-20": {
  "page": 48,
  "why": "<p><b>(a)</b> Begin with operational definitions of traction, momentum flux, coordinate metric, and which index labels flux direction.</p><p><b>(b)</b> Translate each reference to force on an oriented surface and to the same conservation equation before comparing components.</p><p><b>(c)</b> The numerical component tables can differ by transpose or sign while identical operational forces demonstrate physical agreement.</p><p><b>(d)</b> Design a plane-wave or capacitor-pressure check that reveals an actual inconsistency rather than a notation change.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent active-rotation conventions, passive basis rotations, index placements, or stress sign conventions receive full credit when declared and used consistently. A geometric ellipsoid, eigenvector, or conservation-law derivation is acceptable when it yields the same invariant statement. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include rotating the physical object while claiming only to relabel axes, using one rotation factor for a rank-two tensor, confusing rows with columns, treating a pseudovector as a polar vector under reflection, reversing the traction indices, or mixing Maxwell-stress and stress-energy sign conventions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 }
});
