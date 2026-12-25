Feynman.add('2-39', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 3,
  "why": "<p>A small material segment changes length through the projection of the displacement difference along its original direction. The antisymmetric part of the gradient turns that segment without changing its length at first order. The linear strain is</p><span class=\"fl-display\">e_{ij}=\\tfrac12(\\partial_j u_i+\\partial_i u_j).</span>"
 },
 "MCQ-02": {
  "answer": "D",
  "page": 3,
  "why": "<p>With <span class=\"fl-inline\">u_x=\\gamma y</span> and all other components zero, <span class=\"fl-inline\">\\partial_y u_x=\\gamma</span> and <span class=\"fl-inline\">\\partial_x u_y=0</span>. The symmetric part takes the average of these two entries. Thus <span class=\"fl-inline\">e_{xy}=e_{yx}=\\gamma/2</span>.</p>"
 },
 "MCQ-03": {
  "answer": "C",
  "page": 4,
  "why": "<p>The local volume ratio is the determinant of <span class=\"fl-inline\">I+\\nabla\\mathbf u</span>. To first order the determinant adds the three diagonal increments to one. The antisymmetric part has zero diagonal, so the fractional change is <span class=\"fl-inline\">\\operatorname{tr}e=\\nabla\\cdot\\mathbf u</span>.</p>"
 },
 "MCQ-04": {
  "answer": "A",
  "page": 4,
  "why": "<p>For a unit direction <span class=\"fl-inline\">\\mathbf n</span>, the fractional extension is <span class=\"fl-inline\">\\mathbf n^T e\\mathbf n</span>. In an eigenbasis of the real symmetric <span class=\"fl-inline\">e</span>, extensions on the axes are its eigenvalues. These coordinate-independent values are the principal strains.</p>"
 },
 "MCQ-05": {
  "answer": "A",
  "page": 5,
  "why": "<p>In a conservative elastic material, stress is the derivative of energy density with respect to strain. Differentiating again gives stiffness. Equality of mixed derivatives allows the two index pairs to exchange places. This major symmetry adds to the symmetries within each pair.</p>"
 },
 "MCQ-06": {
  "answer": "B",
  "page": 5,
  "why": "<p>Isotropy leaves only two kinds of linear response. Uniform dilation measures the bulk modulus <span class=\"fl-inline\">K</span>, and volume-preserving shape change measures the shear modulus <span class=\"fl-inline\">\\mu</span>. All other elastic constants of the stable isotropic model follow from those two.</p>"
 },
 "MCQ-07": {
  "answer": "D",
  "page": 6,
  "why": "<p>An isotropic law can use the strain tensor itself and a scalar volume change times the identity. With the engineering shear convention <span class=\"fl-inline\">\\gamma_{xy}=2e_{xy}</span>, the coefficient of <span class=\"fl-inline\">e_{ij}</span> is <span class=\"fl-inline\">2\\mu</span>. The trace contribution is <span class=\"fl-inline\">\\lambda e_{kk}\\delta_{ij}</span>.</p>"
 },
 "MCQ-08": {
  "answer": "A",
  "page": 6,
  "why": "<p>Let <span class=\"fl-inline\">e_{ij}=a\\delta_{ij}</span>. The volume strain is <span class=\"fl-inline\">3a</span> and the stress in each direction is <span class=\"fl-inline\">(2\\mu+3\\lambda)a</span>. Dividing mean normal stress by the volume strain gives <span class=\"fl-inline\">K=\\lambda+2\\mu/3</span>.</p>"
 },
 "MCQ-09": {
  "answer": "A",
  "page": 7,
  "why": "<p>A small engineering shear <span class=\"fl-inline\">\\gamma</span> stores energy density <span class=\"fl-inline\">\\mu\\gamma^2/2</span>. Stability against spontaneous shape change requires this to be positive for every nonzero small shear. A zero value would give no linear shear stiffness.</p>"
 },
 "MCQ-10": {
  "answer": "D",
  "page": 7,
  "why": "<p>Opposite faces of a small volume feel slightly different tractions. Their sum per volume is <span class=\"fl-inline\">\\partial_j\\sigma_{ij}</span>. Add the body force density <span class=\"fl-inline\">b_i</span> and apply Newton's law per unit volume to get <span class=\"fl-inline\">\\rho\\partial_t^2u_i=\\partial_j\\sigma_{ij}+b_i</span>.</p>"
 },
 "MCQ-11": {
  "answer": "C",
  "page": 8,
  "why": "<p>For motion <span class=\"fl-inline\">u_y(x,t)</span> the divergence is zero. The nonzero shear stress is <span class=\"fl-inline\">\\sigma_{yx}=\\mu\\partial_xu_y</span>. Differentiating with respect to <span class=\"fl-inline\">x</span> gives a restoring force determined by <span class=\"fl-inline\">\\mu</span>. No bulk compression term appears.</p>"
 },
 "MCQ-12": {
  "answer": "B",
  "page": 8,
  "why": "<p>For longitudinal displacement <span class=\"fl-inline\">u_x(x,t)</span> the only direct normal strain is <span class=\"fl-inline\">e_{xx}=\\partial_xu_x</span>. The trace equals that strain as well, giving <span class=\"fl-inline\">\\sigma_{xx}=(\\lambda+2\\mu)e_{xx}</span>. The lateral strains vanish, distinguishing the bulk wave from a thin free-sided rod.</p>"
 },
 "MCQ-13": {
  "answer": "C",
  "page": 9,
  "why": "<p>The squared speeds differ by <span class=\"fl-inline\">(K+\\mu/3)/\\rho</span>. Stability gives <span class=\"fl-inline\">K&gt;0</span> and <span class=\"fl-inline\">\\mu&gt;0</span>. The longitudinal displacement changes both volume and shape. The transverse displacement preserves volume to first order.</p>"
 },
 "MCQ-14": {
  "answer": "C",
  "page": 9,
  "why": "<p>The force on a surface element is <span class=\"fl-inline\">\\mathbf t\\,dA</span>. Its work for a small boundary displacement is <span class=\"fl-inline\">\\mathbf t\\cdot d\\mathbf u\\,dA</span>. This identifies traction as the force per area conjugate to the boundary displacement.</p>"
 },
 "MCQ-15": {
  "answer": "A",
  "page": 10,
  "why": "<p>During a strain increment <span class=\"fl-inline\">d\\epsilon</span> the applied work per volume is <span class=\"fl-inline\">\\sigma\\,d\\epsilon</span>. The area between loading and unloading paths is the cycle integral. Once the internal state repeats, that net work is the energy lost per unit volume.</p>"
 },
 "MCQ-16": {
  "answer": "B",
  "page": 10,
  "why": "<p>In creep the experimenter controls the load so that stress stays fixed. A changing length then records the effect of time on the strain. The deformation may include an immediate elastic part and a slower part.</p>"
 },
 "MCQ-17": {
  "answer": "A",
  "page": 11,
  "why": "<p>After removing stress, the ideal elastic part recovers. Any persistent change in shape once delayed recovery has ended is permanent strain. Measuring too soon can confuse slow reversible deformation with plasticity.</p>"
 },
 "MCQ-18": {
  "answer": "A",
  "page": 11,
  "why": "<p>In the local axial and circumferential directions the two shear entries are equal and the normal entries vanish. The principal stresses are <span class=\"fl-inline\">+\\lvert\\tau\\rvert</span> and <span class=\"fl-inline\">-\\lvert\\tau\\rvert</span>. Their axes lie at <span class=\"fl-inline\">45^\\circ</span> to the original axes. Tension can therefore open an inclined crack.</p>"
 },
 "MCQ-19": {
  "answer": "C",
  "page": 12,
  "why": "<p>With constant strain and a fixed elastic modulus, an ideal spring would hold the same stress. A time-dependent decrease means some internal degree of freedom can rearrange and relieve elastic loading even when the ends remain fixed.</p>"
 },
 "MCQ-20": {
  "answer": "B",
  "page": 12,
  "why": "<p>For each initially relaxed spring, a small extension <span class=\"fl-inline\">\\Delta\\ell</span> costs <span class=\"fl-inline\">k(\\Delta\\ell)^2/2</span>. Express each extension in terms of strain, count each bond once and divide the sum by volume. Matching the quadratic coefficients gives the stiffnesses.</p>"
 },
 "MCQ-21": {
  "answer": "B",
  "page": 13,
  "why": "<p>The endpoints differ in displacement by <span class=\"fl-inline\">(\\nabla\\mathbf u)\\mathbf R</span>. Project this difference onto the unit vector <span class=\"fl-inline\">\\mathbf R/R</span>. Only the symmetric part survives the projection. The result has dimensions of length, as an extension must.</p>"
 },
 "MCQ-22": {
  "answer": "D",
  "page": 13,
  "why": "<p>In a simple unstressed Bravais lattice with central pair forces, the bond energy involves four factors of the same direction vector. Extra index permutations then equate stiffnesses. In a cubic example the prediction is <span class=\"fl-inline\">C_{12}=C_{44}</span>.</p>"
 },
 "MCQ-23": {
  "answer": "D",
  "page": 14,
  "why": "<p>Track a small part of the material over a cycle and compare the direction of its motion with the direction of phase advance. A particle may move along the wave vector or across it. Its oscillation direction identifies the linear polarization.</p>"
 },
 "MCQ-24": {
  "answer": "A",
  "page": 14,
  "why": "<p>Equilibrium requires the first variation of total potential to vanish for every displacement respecting the constraints. A positive second variation gives a strict local minimum. The external forces and prescribed displacements are part of the specification.</p>"
 },
 "MCQ-25": {
  "answer": "D",
  "page": 15,
  "why": "<p>The exact change of squared length includes a term quadratic in the displacement gradient. Dropping it is safe only when the deformation permits that approximation. A large rigid rotation is a useful counterexample even though it causes no actual strain.</p>"
 },
 "MCQ-26": {
  "answer": "C",
  "page": 15,
  "why": "<p>If <span class=\"fl-inline\">A=\\nabla\\mathbf u</span> and <span class=\"fl-inline\">A^T=-A</span>, then <span class=\"fl-inline\">(A+A^T)/2=0</span>. The local first-order change is a rigid rotation, possibly together with a translation. At large rotation angles the full deformation geometry must be used.</p>"
 },
 "MCQ-27": {
  "answer": "B",
  "page": 16,
  "why": "<p>Engineering shear is the total change in a right angle and equals <span class=\"fl-inline\">2e_{xy}</span> in this convention. Half of <span class=\"fl-inline\">0.020</span> is <span class=\"fl-inline\">0.010</span>. Both are dimensionless.</p>"
 },
 "MCQ-28": {
  "answer": "D",
  "page": 16,
  "why": "<p>Add the three normal strains. A small cube with only those stretches changes volume by a factor <span class=\"fl-inline\">(1+a)(1+b)(1+c)</span>, which to first order is <span class=\"fl-inline\">1+a+b+c</span>. Off-diagonal entries contribute only at higher orders in the determinant.</p>"
 },
 "MCQ-29": {
  "answer": "C",
  "page": 17,
  "why": "<p>In this basis <span class=\"fl-inline\">e\\mathbf e_i=e_i\\mathbf e_i</span>. Each input axis maps onto itself, so the strain matrix is diagonal. Shear entries vanish even though the diagonal extensions can all differ.</p>"
 },
 "MCQ-30": {
  "answer": "C",
  "page": 18,
  "why": "<p>The symmetric input and output index pairs each have six choices. Pair interchange makes the six-by-six matrix symmetric. It has six independent diagonal entries and fifteen independent off-diagonal entries, giving twenty-one.</p>"
 },
 "MCQ-31": {
  "answer": "B",
  "page": 18,
  "why": "<p>Knowing <span class=\"fl-inline\">K</span> and <span class=\"fl-inline\">\\mu</span> fixes the two Lamé constants through <span class=\"fl-inline\">\\lambda=K-2\\mu/3</span>. Alternatively measured <span class=\"fl-inline\">Y</span> and <span class=\"fl-inline\">\\nu</span> give <span class=\"fl-inline\">K=Y/[3(1-2\\nu)]</span> and <span class=\"fl-inline\">\\mu=Y/[2(1+\\nu)]</span>. Stability requires physically admissible values.</p>"
 },
 "MCQ-32": {
  "answer": "D",
  "page": 19,
  "why": "<p>Traceless means <span class=\"fl-inline\">e_{kk}=0</span>. Its product with <span class=\"fl-inline\">\\lambda\\delta_{ij}</span> is zero. The remaining stress is <span class=\"fl-inline\">2\\mu e_{ij}</span>, which can include nonzero opposing normal stresses as well as shear.</p>"
 },
 "MCQ-33": {
  "answer": "B",
  "page": 19,
  "why": "<p>Equal strain along three orthogonal axes changes volume while leaving the shape geometrically similar. The ratio of mean normal stress to fractional volume change is <span class=\"fl-inline\">K</span>. A uniaxial experiment with constrained sides has an additional deviatoric response.</p>"
 },
 "MCQ-34": {
  "answer": "B",
  "page": 20,
  "why": "<p>A shear wave has <span class=\"fl-inline\">c_T^2=\\mu/\\rho</span>. As <span class=\"fl-inline\">\\mu\\to0^+</span> there is less restoring stress per unit shear. The speed tends to zero, consistent with the loss of a propagating elastic shear mode in the ideal fluid limit.</p>"
 },
 "MCQ-35": {
  "answer": "A",
  "page": 21,
  "why": "<p>Static equilibrium sets the acceleration to zero. Each volume element must have cancelling surface and body forces, so <span class=\"fl-inline\">\\partial_j\\sigma_{ij}=-b_i</span>. An equilibrium stress can be both nonzero and nonuniform.</p>"
 },
 "MCQ-36": {
  "answer": "B",
  "page": 21,
  "why": "<p>With zero body force the transverse equation is <span class=\"fl-inline\">\\rho\\partial_t^2u_y=\\mu\\partial_x^2u_y</span>. Dividing by density reveals <span class=\"fl-inline\">c_T^2=\\mu/\\rho</span>. Taking the positive square root gives the speed.</p>"
 },
 "MCQ-37": {
  "answer": "A",
  "page": 22,
  "why": "<p>The longitudinal force density is <span class=\"fl-inline\">(\\lambda+2\\mu)\\partial_x^2u_x</span>. Equating it to <span class=\"fl-inline\">\\rho\\partial_t^2u_x</span> identifies the wave speed. The relevant modulus can also be written <span class=\"fl-inline\">K+4\\mu/3</span>.</p>"
 },
 "MCQ-38": {
  "answer": "A",
  "page": 22,
  "why": "<p>Setting <span class=\"fl-inline\">\\mu=0</span> gives <span class=\"fl-inline\">c_T=0</span> and <span class=\"fl-inline\">c_L=\\sqrt{K/\\rho}</span>. Pressure still supplies a restoring force when the material is compressed. A static fluid cannot hold a shear stress in this model.</p>"
 },
 "MCQ-39": {
  "answer": "B",
  "page": 23,
  "why": "<p>The exterior exerts no contact force. Thus <span class=\"fl-inline\">\\sigma_{ij}n_j=0</span> at that surface. In-plane stresses can still be present, and the surface is free to move.</p>"
 },
 "MCQ-40": {
  "answer": "C",
  "page": 24,
  "why": "<p>Each work increment is undone by the equal and opposite increment on the return path. The signed integral is zero, even if substantial elastic energy was stored at maximum strain.</p>"
 },
 "MCQ-41": {
  "answer": "C",
  "page": 24,
  "why": "<p>Clamp the specimen at a fixed extension and record the force required to hold it. Internal changes can reduce that force with time. This decline in stress is the relaxation signal.</p>"
 },
 "MCQ-42": {
  "answer": "D",
  "page": 25,
  "why": "<p>The horizontal intercept measures the residual fractional extension relative to the initial length. After all recoverable strain is gone, this remaining strain is the permanent set.</p>"
 },
 "MCQ-43": {
  "answer": "A",
  "page": 25,
  "why": "<p>The planes of greatest shear in this state are rotated by <span class=\"fl-inline\">45^\\circ</span> from the principal planes. Slip can begin on those shear planes before a tensile crack opens. The failure geometry then depends on the material's yield mechanism.</p>"
 },
 "MCQ-44": {
  "answer": "C",
  "page": 26,
  "why": "<p>The two strains add. At fixed total strain, <span class=\"fl-inline\">0=\\dot\\sigma/Y+\\sigma/\\eta</span>. The stress therefore decays exponentially at rate <span class=\"fl-inline\">Y/\\eta</span>. Its time constant is the reciprocal, with units of seconds.</p>"
 },
 "MCQ-45": {
  "answer": "D",
  "page": 27,
  "why": "<p>A spring constant has units <span class=\"fl-inline\">\\mathrm{N/m}</span>. One more division by length gives <span class=\"fl-inline\">\\mathrm{N/m^2}</span>, equal to a pascal. Geometric factors from the bond directions decide which modulus this scale describes.</p>"
 },
 "MCQ-46": {
  "answer": "D",
  "page": 27,
  "why": "<p>Interchange <span class=\"fl-inline\">i</span> and <span class=\"fl-inline\">j</span> in <span class=\"fl-inline\">R_i\\omega_{ij}R_j</span>. The two vector factors commute but <span class=\"fl-inline\">\\omega_{ji}=-\\omega_{ij}</span>. The scalar equals its own negative, so it vanishes. The displacement difference is transverse to the bond.</p>"
 },
 "MCQ-47": {
  "answer": "A",
  "page": 28,
  "why": "<p>Cubic symmetry itself allows three independent stiffnesses. The extra equality came from assumptions about interatomic forces and the unit cell. Angular interactions or internal motion within a cell can change that prediction while leaving a valid elastic tensor.</p>"
 },
 "MCQ-48": {
  "answer": "B",
  "page": 28,
  "why": "<p>The first-order volume strain is proportional to <span class=\"fl-inline\">\\mathbf k\\cdot\\mathbf u</span>. With perpendicular displacement the dot product is zero. The oscillation is transverse, and a shear stiffness can supply the restoring force.</p>"
 },
 "MCQ-49": {
  "answer": "B",
  "page": 29,
  "why": "<p>The load does positive work <span class=\"fl-inline\">Fx</span> as the end moves. Its potential decreases by this amount. Differentiating <span class=\"fl-inline\">U(x)-Fx</span> gives <span class=\"fl-inline\">U'(x)-F</span>, which vanishes at force balance.</p>"
 },
 "MCQ-50": {
  "answer": "D",
  "page": 30,
  "why": "<p>For a rotation matrix <span class=\"fl-inline\">Q</span> the deformed line element is <span class=\"fl-inline\">Q\\,d\\mathbf R</span>. Its length is preserved because <span class=\"fl-inline\">Q^TQ=I</span>. Accordingly the strain tensor <span class=\"fl-inline\">(Q^TQ-I)/2</span> vanishes for every rotation angle.</p>"
 },
 "FRQ-01": {
  "page": 30,
  "why": "<p><b>(a)</b> The relative displacement of neighboring points is <span class=\"fl-inline\">A\\,d\\mathbf x</span>. The symmetric part <span class=\"fl-inline\">e=(A+A^T)/2</span> measures changes in lengths and angles, and the antisymmetric part <span class=\"fl-inline\">\\omega=(A-A^T)/2</span> measures infinitesimal rotation.</p><p><b>(b)</b> Differentiation gives the first two rows of <span class=\"fl-inline\">A</span> in the plane as <span class=\"fl-inline\">(a,b)</span> and <span class=\"fl-inline\">(c,-a)</span>. Hence <span class=\"fl-inline\">e_{xx}=a</span>, <span class=\"fl-inline\">e_{yy}=-a</span>, <span class=\"fl-inline\">e_{xy}=e_{yx}=(b+c)/2</span> and <span class=\"fl-inline\">\\omega_{xy}=-\\omega_{yx}=(b-c)/2</span>. All components involving <span class=\"fl-inline\">z</span> vanish.</p><p><b>(c)</b> The relative volume change is <span class=\"fl-inline\">\\operatorname{tr}e=0</span>. Put <span class=\"fl-inline\">s=(b+c)/2</span>. A principal strain <span class=\"fl-inline\">p</span> in the plane satisfies <span class=\"fl-inline\">(a-p)(-a-p)-s^2=0</span>. Thus the principal strains are <span class=\"fl-inline\">+\\sqrt{a^2+s^2}</span>, <span class=\"fl-inline\">-\\sqrt{a^2+s^2}</span> and zero.</p><p><b>(d)</b> Now <span class=\"fl-inline\">s=0</span> and <span class=\"fl-inline\">\\omega_{xy}=b</span>. The normal strains <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">-a</span> survive unless <span class=\"fl-inline\">a=0</span>. Vanishing shear in these axes alone does not establish rigid motion.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-02": {
  "page": 31,
  "why": "<p><b>(a)</b> The final separation is <span class=\"fl-inline\">d\\mathbf x+d\\mathbf u</span>. Subtract the original squared length from the dot product of this vector with itself.</p><span class=\"fl-display\">\\Delta(\\ell^2)=2d\\mathbf x\\cdot d\\mathbf u+\\lvert d\\mathbf u\\rvert^2.</span><p><b>(b)</b> Write <span class=\"fl-inline\">A_{ij}=\\partial_j u_i</span> and <span class=\"fl-inline\">du_i=A_{ij}dx_j</span>. Since <span class=\"fl-inline\">dx_i dx_j</span> is symmetric, both <span class=\"fl-inline\">A_{ij}</span> and <span class=\"fl-inline\">A_{ji}</span> give the same contraction. Their average <span class=\"fl-inline\">e_{ij}</span> therefore gives the linear change <span class=\"fl-inline\">2e_{ij}dx_i dx_j</span>.</p><p><b>(c)</b> An infinitesimal rotation has <span class=\"fl-inline\">A^T=-A</span>. Then <span class=\"fl-inline\">e=0</span>. Geometrically, its relative displacement is perpendicular to the original line, so the first-order extension vanishes.</p><p><b>(d)</b> Including the square gives <span class=\"fl-inline\">\\Delta(\\ell^2)=2\\,d\\mathbf x^T E\\,d\\mathbf x</span>, where</p><span class=\"fl-display\">E=\\tfrac12(A+A^T+A^TA).</span><p>For a finite rotation <span class=\"fl-inline\">I+A=Q</span>, the matrix <span class=\"fl-inline\">2E=Q^TQ-I</span> is zero. Omitting <span class=\"fl-inline\">A^TA</span> would generally predict a spurious change of length.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-03": {
  "page": 32,
  "why": "<p><b>(a)</b> Symmetry makes <span class=\"fl-inline\">e_{yx}=200</span> in the same units. With the factor <span class=\"fl-inline\">10^{-6}</span> suppressed, the matrix is</p><span class=\"fl-display\">e=\\begin{pmatrix}400&amp;200\\\\200&amp;100\\end{pmatrix}.</span><p><b>(b)</b> The trace is <span class=\"fl-inline\">500</span> and the determinant is <span class=\"fl-inline\">400(100)-200^2=0</span>. Thus the eigenvalues are <span class=\"fl-inline\">500</span> and <span class=\"fl-inline\">0</span> microstrain. Solving for each direction gives <span class=\"fl-inline\">\\mathbf n_1=(2,1)/\\sqrt5</span> and <span class=\"fl-inline\">\\mathbf n_2=(-1,2)/\\sqrt5</span>, respectively.</p><p><b>(c)</b> The vectors are perpendicular and <span class=\"fl-inline\">e\\mathbf n_2=0</span>. The transformed shear <span class=\"fl-inline\">\\mathbf n_1^T e\\mathbf n_2</span> therefore vanishes. The first direction is stretched by <span class=\"fl-inline\">0.0005</span> and the perpendicular one has no first-order extension.</p><p><b>(d)</b> Adding <span class=\"fl-inline\">50I</span> gives each vector an additional image parallel to itself. Both directions stay fixed. The new principal strains are <span class=\"fl-inline\">550</span> and <span class=\"fl-inline\">50</span> microstrain, with unchanged difference.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-04": {
  "page": 33,
  "why": "<p><b>(a)</b> Symmetry of stress gives <span class=\"fl-inline\">C_{ijkl}=C_{jikl}</span>. Since the input is symmetric, only the part with <span class=\"fl-inline\">C_{ijkl}=C_{ijlk}</span> contributes. Each index pair can then be represented by three normal and three shear labels.</p><p><b>(b)</b> For a smooth elastic energy per volume, stress is conjugate to strain and the stiffness is a second derivative. Exchanging the order of the derivatives gives <span class=\"fl-inline\">C_{ijkl}=C_{klij}</span>. In six-component notation one must pair the shear stresses with the matching engineering shear strains.</p><p><b>(c)</b> The two pair labels first give <span class=\"fl-inline\">6^2=36</span> entries. Pair interchange makes the array symmetric. There are six diagonal entries and <span class=\"fl-inline\">6(5)/2=15</span> distinct off-diagonal entries, hence <span class=\"fl-inline\">21</span> in all.</p><p><b>(d)</b> An active, nonconservative response may do net work on a closed strain cycle. The mixed-derivative argument then fails. Keeping both minor symmetries allows up to <span class=\"fl-inline\">36</span> independent linear coefficients if major symmetry is absent.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-05": {
  "page": 34,
  "why": "<p><b>(a)</b> Isotropy supplies no preferred direction. A linear isotropic fourth-rank tensor is built from the three pairings of two Kronecker deltas. Acting on symmetric strain, two pairings return <span class=\"fl-inline\">e_{ij}</span> and the third returns <span class=\"fl-inline\">\\delta_{ij}e_{kk}</span>.</p><p><b>(b)</b> Set <span class=\"fl-inline\">\\theta=e_{kk}</span> and <span class=\"fl-inline\">e'=e-\\theta I/3</span>. With coefficients <span class=\"fl-inline\">2\\mu</span> and <span class=\"fl-inline\">\\lambda</span> the law becomes</p><span class=\"fl-display\">\\begin{aligned}\\sigma&amp;=2\\mu e+\\lambda\\theta I\\\\&amp;=2\\mu e'+(\\lambda+2\\mu/3)\\theta I.\\end{aligned}</span><p><b>(c)</b> The first term changes shape at fixed volume and has zero trace. In simple shear it gives <span class=\"fl-inline\">\\sigma_{xy}=\\mu\\gamma_{xy}</span>. The second term supplies mean normal stress for a given volume strain. Independent measurements of those two responses determine the law.</p><p><b>(d)</b> For <span class=\"fl-inline\">e=aI</span> the volume strain is <span class=\"fl-inline\">3a</span> and each normal stress is <span class=\"fl-inline\">(2\\mu+3\\lambda)a</span>. The ratio of mean normal stress to volume strain is <span class=\"fl-inline\">K=\\lambda+2\\mu/3</span>. With compressive pressure positive, <span class=\"fl-inline\">p=-K\\theta</span>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-06": {
  "page": 35,
  "why": "<p><b>(a)</b> Put <span class=\"fl-inline\">\\epsilon=\\sigma/Y</span>. The strains are <span class=\"fl-inline\">\\epsilon,-\\nu\\epsilon,-\\nu\\epsilon</span> so <span class=\"fl-inline\">\\theta=(1-2\\nu)\\epsilon</span>. The axial and lateral equations are</p><span class=\"fl-display\">\\begin{aligned}\\sigma&amp;=2\\mu\\epsilon+\\lambda\\theta,\\\\0&amp;=-2\\mu\\nu\\epsilon+\\lambda\\theta.\\end{aligned}</span><p><b>(b)</b> Subtracting cancels the common volume term, giving <span class=\"fl-inline\">Y=2\\mu(1+\\nu)</span>. Substitution into the lateral equation gives</p><span class=\"fl-display\">\\mu=\\frac{Y}{2(1+\\nu)},\\qquad \\lambda=\\frac{2\\mu\\nu}{1-2\\nu}.</span><p><b>(c)</b> The mean stress is <span class=\"fl-inline\">\\sigma/3</span>. Dividing it by <span class=\"fl-inline\">\\theta</span> gives <span class=\"fl-inline\">K=Y/[3(1-2\\nu)]</span>. For <span class=\"fl-inline\">Y&gt;0</span>, positive finite <span class=\"fl-inline\">\\mu</span> and <span class=\"fl-inline\">K</span> require <span class=\"fl-inline\">-1&lt;\\nu&lt;1/2</span>.</p><p><b>(d)</b> The volume strain goes to zero while the stress stays fixed. The bulk modulus tends to infinity and <span class=\"fl-inline\">\\mu</span> tends to <span class=\"fl-inline\">Y/3</span>. This is the incompressible limit, in which the bar can still change shape.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-07": {
  "page": 35,
  "why": "<p><b>(a)</b> Test independent hydrostatic and traceless shear strains.</p><p><b>(b)</b> For shear require <i>μ&gt;0</i>; for hydrostatic strain require <i>3λ+2μ&gt;0</i>, equivalently <i>K&gt;0</i>.</p><p><b>(c)</b> These conditions make acoustic speeds real and the reference state locally stable.</p><p><b>(d)</b> Explain what a negative modulus would imply for the reference configuration.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-08": {
  "page": 36,
  "why": "<p><b>(a)</b> Apply Newton's law and convert the traction surface integral with the divergence theorem.</p><p><b>(b)</b> From <i>t<sub>i</sub>=σ<sub>ij</sub>n<sub>j</sub></i>, derive <i>ρ(d²(u)/dt²)<sub>i</sub>=∂<sub>j</sub>σ<sub>ij</sub>+b<sub>i</sub></i>.</p><p><b>(c)</b> The stress divergence is internal force per unit volume; boundary traction remains essential.</p><p><b>(d)</b> Set acceleration to zero and formulate a static boundary-value problem.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-09": {
  "page": 37,
  "why": "<p><b>(a)</b> Insert a plane-wave trial field into the Navier-Cauchy equation.</p><p><b>(b)</b> Use ∇ <i>·</i> <b><i>u</i></b> <i>≠0</i> and obtain <i>ρω<sup>2</sup>=(λ+2μ)k<sup>2</sup></i>.</p><p><b>(c)</b> The speed is <i>c<sub>L</sub>=√((λ+2μ)/ρ)</i> and the mode changes density.</p><p><b>(d)</b> Replace the solid by an ideal fluid and recover <i>c=√(K/ρ)</i>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-10": {
  "page": 38,
  "why": "<p><b>(a)</b> Use the divergence-free displacement part.</p><p><b>(b)</b> The gradient-divergence term vanishes, leaving <i>ρω<sup>2</sup>=μ k<sup>2</sup></i>.</p><p><b>(c)</b> The speed is <i>c<sub>T</sub>=√(μ/ρ)</i>; the mode is shear polarized.</p><p><b>(d)</b> Set <i>μ=0</i> and explain why a static fluid cannot carry this bulk mode.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-11": {
  "page": 39,
  "why": "<p><b>(a)</b> Require displacement and traction continuity, with possible mode conversion.</p><p><b>(b)</b> Resolve incident polarization and enforce boundary conditions on both sides rather than matching speed alone.</p><p><b>(c)</b> Reflected and transmitted amplitudes carry energy; oblique incidence can mix longitudinal and transverse modes.</p><p><b>(d)</b> At normal incidence, identify which polarizations remain uncoupled.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-12": {
  "page": 39,
  "why": "<p><b>(a)</b> Stress changes refractive indices, so optical retardation reflects principal-stress difference.</p><p><b>(b)</b> Relate fringe order to a calibrated stress-optic coefficient and specimen thickness.</p><p><b>(c)</b> Dense fringes near the notch reveal strong stress concentration, not an infinite stress in a finite-resolution model.</p><p><b>(d)</b> Compare the optical inference with a finite-element displacement solution.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-13": {
  "page": 40,
  "why": "<p><b>(a)</b> Separate recoverable elastic strain from internal-state-dependent plastic strain.</p><p><b>(b)</b> Use the unloading elastic slope to extrapolate to zero stress and find residual strain.</p><p><b>(c)</b> The area under the path partitions recovered and dissipated work; the nonzero intercept is permanent set.</p><p><b>(d)</b> Reload in the same direction and discuss hardening or an altered yield point.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-14": {
  "page": 41,
  "why": "<p><b>(a)</b> Common stress and additive strain rates define a Maxwell element.</p><p><b>(b)</b> Derive <i>(d(σ)/dt)+(Y/η)σ=0</i> after the strain step.</p><p><b>(c)</b> Stress decays as <i>e<sup>−tY/η</sup></i> with relaxation time <i>η/Y</i>.</p><p><b>(d)</b> Apply constant stress instead and derive linear long-time creep.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-15": {
  "page": 42,
  "why": "<p><b>(a)</b> Common strain and additive stresses define a Kelvin-Voigt solid.</p><p><b>(b)</b> Solve <i>σ<sub>0</sub>=Ye+η(d(e)/dt)</i> for <i>e(0)=0</i>.</p><p><b>(c)</b> The strain approaches <i>σ<sub>0</sub>/Y</i> as <i>1-e<sup>−tY/η</sup></i>.</p><p><b>(d)</b> Remove the load and describe delayed recovery.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-16": {
  "page": 43,
  "why": "<p><b>(a)</b> Transform the planar shear stress to principal axes.</p><p><b>(b)</b> Diagonalize the stress state to obtain equal tensile and compressive principal stresses on rotated planes.</p><p><b>(c)</b> A tension-weak material can crack on a surface tied to the maximum tensile direction.</p><p><b>(d)</b> Contrast with a ductile criterion based on shear or distortional energy.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-17": {
  "page": 43,
  "why": "<p><b>(a)</b> Use affine displacement and project relative motion along the bond.</p><p><b>(b)</b> From <i>Δ R<sub>i</sub>=e<sub>ij</sub>R<sub>j</sub></i>, derive <i>Δℓ=R<sub>i</sub> e<sub>ij</sub>R<sub>j</sub>/R</i>.</p><p><b>(c)</b> Substitution into <i>k(Δℓ)<sup>2</sup>/2</i> gives its quadratic stiffness contribution.</p><p><b>(d)</b> Add a local rigid rotation and show bond extension is unchanged to first order.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-18": {
  "page": 44,
  "why": "<p><b>(a)</b> Group symmetry-equivalent bonds, count each once, and sum energy per cell.</p><p><b>(b)</b> Expand each projected extension and compare coefficients with continuum cubic energy.</p><p><b>(c)</b> The calculation yields three cubic stiffness combinations and may yield an extra central-force relation.</p><p><b>(d)</b> Allow angular forces and explain which model-specific equality can be released.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-19": {
  "page": 45,
  "why": "<p><b>(a)</b> Separate exact crystal symmetry from pairwise central-force and internal-relaxation assumptions.</p><p><b>(b)</b> Show that cubic symmetry alone does not require their equality.</p><p><b>(c)</b> The discrepancy indicates omitted microscopic interactions while tensor elasticity remains valid.</p><p><b>(d)</b> Use pressure or temperature dependence as an additional discriminating test.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-20": {
  "page": 46,
  "why": "<p><b>(a)</b> Continuum fields assume averaging over many atoms and a smooth displacement.</p><p><b>(b)</b> Compare wavelength, microstructure scale, strain amplitude, and relaxation time with model assumptions.</p><p><b>(c)</b> Near atomic scale, dispersion and internal modes require lattice dynamics rather than constant continuum moduli.</p><p><b>(d)</b> State a measurable long-wavelength limit in which continuum speeds must be recovered.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 }
});
