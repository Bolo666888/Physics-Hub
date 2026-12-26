Feynman.add('2-39', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 3,
  "why": "<p>A small material segment changes length through the projection of the displacement difference along its original direction. The antisymmetric part of the gradient turns that segment without changing its length at first order. The linear strain is</p><span class=\"fl-display\">e_{ij}=\\tfrac12(\\partial_j u_i+\\partial_i u_j).</span>",
  "other": {
   "A": "<p>An antisymmetric matrix gives <span class=\"fl-inline\">\\mathbf n^T\\omega\\mathbf n=0</span> along every direction. It represents a local rotation to first order.</p>",
   "B": "<p>A constant nonzero displacement translates the entire specimen without changing distances. Relative displacements are needed.</p>",
   "D": "<p>A single scalar cannot record the changes of shape. A pure shear can have zero stress trace and a nonzero strain.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 3,
  "why": "<p>With <span class=\"fl-inline\">u_x=\\gamma y</span> and all other components zero, <span class=\"fl-inline\">\\partial_y u_x=\\gamma</span> and <span class=\"fl-inline\">\\partial_x u_y=0</span>. The symmetric part takes the average of these two entries. Thus <span class=\"fl-inline\">e_{xy}=e_{yx}=\\gamma/2</span>.</p>",
  "other": {
   "A": "<p>The engineering shear is the sum of the two displacement derivatives. The tensor component is half that sum.</p>",
   "B": "<p>Symmetrizing requires taking the average of the two derivatives. Only one of them is nonzero here.</p>",
   "C": "<p>A zero transverse displacement does not remove the dependence of <span class=\"fl-inline\">u_x</span> on <span class=\"fl-inline\">y</span>. Adjacent layers slide relative to one another.</p>"
  }
 },
 "MCQ-03": {
  "answer": "C",
  "page": 4,
  "why": "<p>The local volume ratio is the determinant of <span class=\"fl-inline\">I+\\nabla\\mathbf u</span>. To first order the determinant adds the three diagonal increments to one. The antisymmetric part has zero diagonal, so the fractional change is <span class=\"fl-inline\">\\operatorname{tr}e=\\nabla\\cdot\\mathbf u</span>.</p>",
  "other": {
   "A": "<p>The off-diagonal component measures angular distortion in the chosen axes. A pure shear can change it while preserving volume.</p>",
   "B": "<p>The determinant of the strain alone is cubic in its entries. The first-order volume change comes from expanding the determinant about the identity.</p>",
   "D": "<p>The diagonal of the antisymmetric rotation tensor vanishes identically. It cannot describe a change of volume.</p>"
  }
 },
 "MCQ-04": {
  "answer": "A",
  "page": 4,
  "why": "<p>For a unit direction <span class=\"fl-inline\">\\mathbf n</span>, the fractional extension is <span class=\"fl-inline\">\\mathbf n^T e\\mathbf n</span>. In an eigenbasis of the real symmetric <span class=\"fl-inline\">e</span>, extensions on the axes are its eigenvalues. These coordinate-independent values are the principal strains.</p>",
  "other": {
   "B": "<p>A displacement has units of length and depends on the chosen reference. Principal strains are dimensionless changes of length per original length.</p>",
   "C": "<p>The diagonal entries give extensions along the chosen axes. They become the principal strains when those axes diagonalize the strain tensor.</p>",
   "D": "<p>A rigid rotation contributes to the antisymmetric gradient and keeps lengths fixed to first order. Principal strains describe changes of length.</p>"
  }
 },
 "MCQ-05": {
  "answer": "A",
  "page": 5,
  "why": "<p>In a conservative elastic material, stress is the derivative of energy density with respect to strain. Differentiating again gives stiffness. Equality of mixed derivatives allows the two index pairs to exchange places. This major symmetry adds to the symmetries within each pair.</p>",
  "other": {
   "B": "<p>Interchanging the two derivatives of a smooth energy does not introduce a minus sign. Antisymmetry would force every corresponding diagonal stiffness to vanish.</p>",
   "C": "<p>For an energy quadratic in strain the second derivative can be a nonzero constant. Symmetry constrains its entries without requiring zero response.</p>",
   "D": "<p>Differentiate once in each of two independent strain directions and reverse the order. A smooth elastic energy gives the same result both ways.</p>"
  }
 },
 "MCQ-06": {
  "answer": "B",
  "page": 5,
  "why": "<p>Isotropy leaves only two kinds of linear response. Uniform dilation measures the bulk modulus <span class=\"fl-inline\">K</span>, and volume-preserving shape change measures the shear modulus <span class=\"fl-inline\">\\mu</span>. All other elastic constants of the stable isotropic model follow from those two.</p>",
  "other": {
   "A": "<p>A hydrostatic test alone leaves the response to a volume-preserving shear undetermined. These two measurements can vary independently.</p>",
   "C": "<p>Three familiar moduli can be quoted, but isotropy relates them. For example, <span class=\"fl-inline\">Y</span> is determined once <span class=\"fl-inline\">K</span> and <span class=\"fl-inline\">\\mu</span> are known.</p>",
   "D": "<p>This is the general count for an anisotropic solid with the usual elastic energy symmetries. Invariance under all rotations constrains many of those entries.</p>"
  }
 },
 "MCQ-07": {
  "answer": "D",
  "page": 6,
  "why": "<p>An isotropic law can use the strain tensor itself and a scalar volume change times the identity. With the engineering shear convention <span class=\"fl-inline\">\\gamma_{xy}=2e_{xy}</span>, the coefficient of <span class=\"fl-inline\">e_{ij}</span> is <span class=\"fl-inline\">2\\mu</span>. The trace contribution is <span class=\"fl-inline\">\\lambda e_{kk}\\delta_{ij}</span>.</p>",
  "other": {
   "A": "<p>Coupling to the antisymmetric rotation would generate stress even for an infinitesimal rigid turn of an unstressed body.</p>",
   "B": "<p>This form would give the same pressure in the reference state and a dilated state. It contains no strain to set the stress.</p>",
   "C": "<p>The strain trace is dimensionless and scalar. A stress needs a stiffness scale and tensor components to describe shear as well.</p>"
  }
 },
 "MCQ-08": {
  "answer": "A",
  "page": 6,
  "why": "<p>Let <span class=\"fl-inline\">e_{ij}=a\\delta_{ij}</span>. The volume strain is <span class=\"fl-inline\">3a</span> and the stress in each direction is <span class=\"fl-inline\">(2\\mu+3\\lambda)a</span>. Dividing mean normal stress by the volume strain gives <span class=\"fl-inline\">K=\\lambda+2\\mu/3</span>.</p>",
  "other": {
   "B": "<p>Under a positive uniform extension, the two terms in the stress add with a shear-modulus coefficient of <span class=\"fl-inline\">2/3</span> per unit volume strain.</p>",
   "C": "<p>The trace term proportional to <span class=\"fl-inline\">\\lambda</span> contributes to all three normal stresses. A uniform dilation cannot remove it.</p>",
   "D": "<p>Inverse mass density has volume per mass units. Bulk stiffness is the ratio of a pressure to a dimensionless compression.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 7,
  "why": "<p>A small engineering shear <span class=\"fl-inline\">\\gamma</span> stores energy density <span class=\"fl-inline\">\\mu\\gamma^2/2</span>. Stability against spontaneous shape change requires this to be positive for every nonzero small shear. A zero value would give no linear shear stiffness.</p>",
  "other": {
   "B": "<p>A negative modulus would make a nonzero pure shear lower the elastic energy below that of the reference state.</p>",
   "C": "<p>Zero shear modulus gives a zero-energy distortion. That is incompatible with the strict energy condition.</p>",
   "D": "<p>Pure shear has zero trace. Its energy therefore tests the sign of the shear modulus independently of the other Lamé coefficient.</p>"
  }
 },
 "MCQ-10": {
  "answer": "D",
  "page": 7,
  "why": "<p>Opposite faces of a small volume feel slightly different tractions. Their sum per volume is <span class=\"fl-inline\">\\partial_j\\sigma_{ij}</span>. Add the body force density <span class=\"fl-inline\">b_i</span> and apply Newton's law per unit volume to get <span class=\"fl-inline\">\\rho\\partial_t^2u_i=\\partial_j\\sigma_{ij}+b_i</span>.</p>",
  "other": {
   "A": "<p>A spatially constant stress has zero net force on a closed element. Its trace alone cannot supply a directed acceleration.</p>",
   "B": "<p>The stress divergence is a force per volume. The given body force is already per volume, so another density factor would give incompatible units.</p>",
   "C": "<p>Setting total force density to zero gives the static or zero-acceleration limit. Here each material element may accelerate.</p>"
  }
 },
 "MCQ-11": {
  "answer": "C",
  "page": 8,
  "why": "<p>For motion <span class=\"fl-inline\">u_y(x,t)</span> the divergence is zero. The nonzero shear stress is <span class=\"fl-inline\">\\sigma_{yx}=\\mu\\partial_xu_y</span>. Differentiating with respect to <span class=\"fl-inline\">x</span> gives a restoring force determined by <span class=\"fl-inline\">\\mu</span>. No bulk compression term appears.</p>",
  "other": {
   "A": "<p>A longitudinal wave with zero lateral strain uses this modulus. The transverse wave has zero dilation.</p>",
   "B": "<p>Bulk stiffness controls a volume change. The transverse displacement gradient here produces a shear stress.</p>",
   "D": "<p>Density multiplies acceleration in the wave equation. Its product with Young’s modulus does not even have stiffness units.</p>"
  }
 },
 "MCQ-12": {
  "answer": "B",
  "page": 8,
  "why": "<p>For longitudinal displacement <span class=\"fl-inline\">u_x(x,t)</span> the only direct normal strain is <span class=\"fl-inline\">e_{xx}=\\partial_xu_x</span>. The trace equals that strain as well, giving <span class=\"fl-inline\">\\sigma_{xx}=(\\lambda+2\\mu)e_{xx}</span>. The lateral strains vanish, distinguishing the bulk wave from a thin free-sided rod.</p>",
  "other": {
   "A": "<p>This accounts for a transverse shear mode. A longitudinal displacement also produces a nonzero strain trace.</p>",
   "C": "<p>The trace and direct axial terms in the stress give <span class=\"fl-inline\">\\lambda e_{xx}</span> and <span class=\"fl-inline\">2\\mu e_{xx}</span>, respectively. Their sum has a positive coefficient of <span class=\"fl-inline\">\\mu</span>.</p>",
   "D": "<p>This ratio is an inverse speed squared. The stiffness is the density times the squared longitudinal speed.</p>"
  }
 },
 "MCQ-13": {
  "answer": "C",
  "page": 9,
  "why": "<p>The squared speeds differ by <span class=\"fl-inline\">(K+\\mu/3)/\\rho</span>. Stability gives <span class=\"fl-inline\">K&gt;0</span> and <span class=\"fl-inline\">\\mu&gt;0</span>. The longitudinal displacement changes both volume and shape. The transverse displacement preserves volume to first order.</p>",
  "other": {
   "A": "<p>Without a stress gradient there would be no elastic force to propagate the longitudinal disturbance.</p>",
   "B": "<p>Both modes move material of the same positive mass density. The restoring force differs with polarization.</p>",
   "D": "<p>A transverse displacement has zero divergence, so the volume-change contribution actually vanishes for that wave.</p>"
  }
 },
 "MCQ-14": {
  "answer": "C",
  "page": 9,
  "why": "<p>The force on a surface element is <span class=\"fl-inline\">\\mathbf t\\,dA</span>. Its work for a small boundary displacement is <span class=\"fl-inline\">\\mathbf t\\cdot d\\mathbf u\\,dA</span>. This identifies traction as the force per area conjugate to the boundary displacement.</p>",
  "other": {
   "A": "<p>A local rotation rate cannot supply the force on a surface patch. It has inverse-time units.</p>",
   "B": "<p>Temperature can affect a constitutive law, but the mechanical work still depends on the force acting across the boundary.</p>",
   "D": "<p>In small-strain theory the antisymmetric displacement gradient describes a rotation. It has no units of force per area.</p>"
  }
 },
 "MCQ-15": {
  "answer": "A",
  "page": 10,
  "why": "<p>During a strain increment <span class=\"fl-inline\">d\\epsilon</span> the applied work per volume is <span class=\"fl-inline\">\\sigma\\,d\\epsilon</span>. The area between loading and unloading paths is the cycle integral. Once the internal state repeats, that net work is the energy lost per unit volume.</p>",
  "other": {
   "B": "<p>An elastic segment can store and return energy. Only the difference between the two work integrals contributes to the closed area.</p>",
   "C": "<p>A stress times a dimensionless strain has energy per volume units. Mass per volume lacks the factor of speed squared.</p>",
   "D": "<p>Residual strain is a horizontal offset at zero stress. A loop can return to its starting strain and still enclose a positive area.</p>"
  }
 },
 "MCQ-16": {
  "answer": "B",
  "page": 10,
  "why": "<p>In creep the experimenter controls the load so that stress stays fixed. A changing length then records the effect of time on the strain. The deformation may include an immediate elastic part and a slower part.</p>",
  "other": {
   "A": "<p>Holding strain fixed and watching the stress relax defines a stress-relaxation test. In creep the stress is controlled instead.</p>",
   "C": "<p>A rigid translation leaves the distance between material markers unchanged. A creep measurement follows their changing separation.</p>",
   "D": "<p>A discontinuous strain at loading can arise from an elastic spring. Creep concerns the subsequent time dependence at constant stress.</p>"
  }
 },
 "MCQ-17": {
  "answer": "A",
  "page": 11,
  "why": "<p>After removing stress, the ideal elastic part recovers. Any persistent change in shape once delayed recovery has ended is permanent strain. Measuring too soon can confuse slow reversible deformation with plasticity.</p>",
  "other": {
   "B": "<p>The size of the strain does not decide reversibility. A small residual strain can be plastic even in a small-deformation analysis.</p>",
   "C": "<p>A wholly reversible deformation could be undone along the reverse path and leave the original unloaded shape. Plastic flow can dissipate work.</p>",
   "D": "<p>Rigid rotation preserves all distances between points. A plastic strain changes the unloaded material geometry.</p>"
  }
 },
 "MCQ-18": {
  "answer": "A",
  "page": 11,
  "why": "<p>In the local axial and circumferential directions the two shear entries are equal and the normal entries vanish. The principal stresses are <span class=\"fl-inline\">+\\lvert\\tau\\rvert</span> and <span class=\"fl-inline\">-\\lvert\\tau\\rvert</span>. Their axes lie at <span class=\"fl-inline\">45^\\circ</span> to the original axes. Tension can therefore open an inclined crack.</p>",
  "other": {
   "B": "<p>Normal stress is zero on the initial axial and tangential coordinate planes. A rotated normal can have a positive traction projection.</p>",
   "C": "<p>Reversing the shear reverses which diagonal is in tension even with gravity unchanged. The local stress directions explain the inclination.</p>",
   "D": "<p>Brittle fracture can follow a tensile opening criterion. A ductile specimen may instead deform strongly on planes of large shear.</p>"
  }
 },
 "MCQ-19": {
  "answer": "C",
  "page": 12,
  "why": "<p>With constant strain and a fixed elastic modulus, an ideal spring would hold the same stress. A time-dependent decrease means some internal degree of freedom can rearrange and relieve elastic loading even when the ends remain fixed.</p>",
  "other": {
   "A": "<p>With the ends held, internal elastic energy can be converted to heat. The absence of further boundary work is consistent with relaxation.</p>",
   "B": "<p>In a spring and dashpot connected in series, a finite viscosity sets the relaxation time. The stress can fall gradually.</p>",
   "D": "<p>A rigid-body description lacks the internal strains needed to store and redistribute the initial deformation.</p>"
  }
 },
 "MCQ-20": {
  "answer": "B",
  "page": 12,
  "why": "<p>For each initially relaxed spring, a small extension <span class=\"fl-inline\">\\Delta\\ell</span> costs <span class=\"fl-inline\">k(\\Delta\\ell)^2/2</span>. Express each extension in terms of strain, count each bond once and divide the sum by volume. Matching the quadratic coefficients gives the stiffnesses.</p>",
  "other": {
   "A": "<p>Equilibrium length fixes the location of an energy minimum. Its curvature can vary at the same minimum position.</p>",
   "C": "<p>Counting atoms alone misses how many bonds stretch in a given direction and the force needed for each extension.</p>",
   "D": "<p>Different strains sample different projections along the bonds. Even isotropic symmetry generally leaves two independent stiffnesses.</p>"
  }
 },
 "MCQ-21": {
  "answer": "B",
  "page": 13,
  "why": "<p>The endpoints differ in displacement by <span class=\"fl-inline\">(\\nabla\\mathbf u)\\mathbf R</span>. Project this difference onto the unit vector <span class=\"fl-inline\">\\mathbf R/R</span>. Only the symmetric part survives the projection. The result has dimensions of length, as an extension must.</p>",
  "other": {
   "A": "<p>The trace has no units. Dividing it by length squared gives the wrong dimensions and ignores the bond orientation.</p>",
   "C": "<p>Products <span class=\"fl-inline\">R_iR_j</span> are symmetric under index interchange. Contracting them with an antisymmetric rotation always gives zero.</p>",
   "D": "<p>A uniform dilation <span class=\"fl-inline\">e=aI</span> stretches every bond by <span class=\"fl-inline\">aR</span> to first order. Zero extension cannot hold for all strains.</p>"
  }
 },
 "MCQ-22": {
  "answer": "D",
  "page": 13,
  "why": "<p>In a simple unstressed Bravais lattice with central pair forces, the bond energy involves four factors of the same direction vector. Extra index permutations then equate stiffnesses. In a cubic example the prediction is <span class=\"fl-inline\">C_{12}=C_{44}</span>.</p>",
  "other": {
   "A": "<p>Cubic symmetry leaves three independent elastic constants. Equating two of those constants demands an additional microscopic assumption.</p>",
   "B": "<p>Directional bonding, internal rearrangements and other interactions can violate a central-pair prediction. A polymer has no general obligation to obey it.</p>",
   "C": "<p>Conservation of mass applies broadly. A Cauchy relation instead connects specific entries of a solid’s elastic stiffness tensor.</p>"
  }
 },
 "MCQ-23": {
  "answer": "D",
  "page": 14,
  "why": "<p>Track a small part of the material over a cycle and compare the direction of its motion with the direction of phase advance. A particle may move along the wave vector or across it. Its oscillation direction identifies the linear polarization.</p>",
  "other": {
   "A": "<p>Two differently polarized modes can have the same frequency. Their directions of vibration would still differ.</p>",
   "B": "<p>A density measurement gives no directional information about how a material point moves during a cycle.</p>",
   "C": "<p>An amplitude gives the size of the oscillation. A longitudinal and a transverse wave can have the same displacement amplitude.</p>"
  }
 },
 "MCQ-24": {
  "answer": "A",
  "page": 14,
  "why": "<p>Equilibrium requires the first variation of total potential to vanish for every displacement respecting the constraints. A positive second variation gives a strict local minimum. The external forces and prescribed displacements are part of the specification.</p>",
  "other": {
   "B": "<p>A bar held at a fixed extension can be in equilibrium with a nonzero tensile stress. The constraint supplies balancing forces.</p>",
   "C": "<p>In static equilibrium the material may be entirely at rest. The relevant test compares potential energies of nearby admissible shapes.</p>",
   "D": "<p>Changing a fixed end to a free end changes the allowed variations. A minimum under one set of constraints need not persist under another.</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 15,
  "why": "<p>The exact change of squared length includes a term quadratic in the displacement gradient. Dropping it is safe only when the deformation permits that approximation. A large rigid rotation is a useful counterexample even though it causes no actual strain.</p>",
  "other": {
   "A": "<p>A long body can translate through a large distance without any relative displacement between neighboring points. The gradient governs the approximation.</p>",
   "B": "<p>A stress-free rotation can be arbitrarily small, and a small strain can carry finite stress. A stress value alone cannot set the kinematic error.</p>",
   "C": "<p>A uniform gradient can be small. For a uniform extension of one part in a thousand the omitted quadratic term is much smaller than the linear one.</p>"
  }
 },
 "MCQ-26": {
  "answer": "C",
  "page": 15,
  "why": "<p>If <span class=\"fl-inline\">A=\\nabla\\mathbf u</span> and <span class=\"fl-inline\">A^T=-A</span>, then <span class=\"fl-inline\">(A+A^T)/2=0</span>. The local first-order change is a rigid rotation, possibly together with a translation. At large rotation angles the full deformation geometry must be used.</p>",
  "other": {
   "A": "<p>Two equal off-diagonal entries contribute to a shear strain. Opposite entries cancel in the symmetric average.</p>",
   "B": "<p>A skew matrix has zero diagonal and zero trace. Its small rotation preserves volume to first order.</p>",
   "D": "<p>The full gradient contains both strain and rotation. A purely antisymmetric gradient has only the latter at first order.</p>"
  }
 },
 "MCQ-27": {
  "answer": "B",
  "page": 16,
  "why": "<p>Engineering shear is the total change in a right angle and equals <span class=\"fl-inline\">2e_{xy}</span> in this convention. Half of <span class=\"fl-inline\">0.020</span> is <span class=\"fl-inline\">0.010</span>. Both are dimensionless.</p>",
  "other": {
   "A": "<p>This is the engineering angle. It includes the two equal off-diagonal tensor entries added together.</p>",
   "C": "<p>This doubles the measured angle instead of inverting the relation <span class=\"fl-inline\">\\gamma=2e_{xy}</span>.</p>",
   "D": "<p>This is the square of the angle. The tensor component depends linearly on the small shear in this problem.</p>"
  }
 },
 "MCQ-28": {
  "answer": "D",
  "page": 16,
  "why": "<p>Add the three normal strains. A small cube with only those stretches changes volume by a factor <span class=\"fl-inline\">(1+a)(1+b)(1+c)</span>, which to first order is <span class=\"fl-inline\">1+a+b+c</span>. Off-diagonal entries contribute only at higher orders in the determinant.</p>",
  "other": {
   "A": "<p>This product is third order and would vanish in a uniaxial extension with two fixed lateral lengths, even though the volume changes.</p>",
   "B": "<p>This is the mean normal strain. Three equal stretches each contribute to the total fractional volume change.</p>",
   "C": "<p>These squares have no sign information. They would predict the same volume response for extension and compression.</p>"
  }
 },
 "MCQ-29": {
  "answer": "C",
  "page": 17,
  "why": "<p>In this basis <span class=\"fl-inline\">e\\mathbf e_i=e_i\\mathbf e_i</span>. Each input axis maps onto itself, so the strain matrix is diagonal. Shear entries vanish even though the diagonal extensions can all differ.</p>",
  "other": {
   "A": "<p>Diagonalization does not force degeneracy. A uniaxial extension with fixed lateral lengths has one nonzero principal strain and two zeros.</p>",
   "B": "<p>The trace is invariant under an orthogonal basis change. A positive dilation retains its positive trace in principal axes.</p>",
   "D": "<p>The principal directions diagonalize only the symmetric part of the gradient. A local rotation can still accompany those stretches.</p>"
  }
 },
 "MCQ-30": {
  "answer": "C",
  "page": 18,
  "why": "<p>The symmetric input and output index pairs each have six choices. Pair interchange makes the six-by-six matrix symmetric. It has six independent diagonal entries and fifteen independent off-diagonal entries, giving twenty-one.</p>",
  "other": {
   "A": "<p>This is the unrestricted count <span class=\"fl-inline\">3^4</span>. It treats both stresses and strains as if all nine ordered components were independent.</p>",
   "B": "<p>A general map between the six-dimensional strain and stress spaces has this count. A smooth energy identifies entries reflected across the matrix diagonal.</p>",
   "D": "<p>Six is the number of independent entries in one symmetric second-rank tensor. The stiffness relates two such tensors.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 18,
  "why": "<p>Knowing <span class=\"fl-inline\">K</span> and <span class=\"fl-inline\">\\mu</span> fixes the two Lamé constants through <span class=\"fl-inline\">\\lambda=K-2\\mu/3</span>. Alternatively measured <span class=\"fl-inline\">Y</span> and <span class=\"fl-inline\">\\nu</span> give <span class=\"fl-inline\">K=Y/[3(1-2\\nu)]</span> and <span class=\"fl-inline\">\\mu=Y/[2(1+\\nu)]</span>. Stability requires physically admissible values.</p>",
  "other": {
   "A": "<p>Density governs inertia. A single static tensile modulus leaves lateral contraction and therefore the shear and bulk response undetermined.</p>",
   "C": "<p>Knowing a quantity fixes its reciprocal, so these two numbers provide only one independent measurement.</p>",
   "D": "<p>With known geometry the axial stiffness is <span class=\"fl-inline\">YA/L</span>. Both measurements determine the same combination of elastic properties.</p>"
  }
 },
 "MCQ-32": {
  "answer": "D",
  "page": 19,
  "why": "<p>Traceless means <span class=\"fl-inline\">e_{kk}=0</span>. Its product with <span class=\"fl-inline\">\\lambda\\delta_{ij}</span> is zero. The remaining stress is <span class=\"fl-inline\">2\\mu e_{ij}</span>, which can include nonzero opposing normal stresses as well as shear.</p>",
  "other": {
   "A": "<p>Opposite normal strains can sum to zero while each is finite. The stress difference from these strains survives.</p>",
   "B": "<p>A simple shear has zero trace and nonzero shear entries. The isotropic law returns a nonzero shear stress for positive <span class=\"fl-inline\">\\mu</span>.</p>",
   "C": "<p>A zero sum of diagonal entries does not force the tensor to vanish. A traceless extension can still store shape-change energy.</p>"
  }
 },
 "MCQ-33": {
  "answer": "B",
  "page": 19,
  "why": "<p>Equal strain along three orthogonal axes changes volume while leaving the shape geometrically similar. The ratio of mean normal stress to fractional volume change is <span class=\"fl-inline\">K</span>. A uniaxial experiment with constrained sides has an additional deviatoric response.</p>",
  "other": {
   "A": "<p>A volume-preserving shear directly measures the response to shape change. It leaves the hydrostatic term inactive.</p>",
   "C": "<p>A rigid turn has zero symmetric gradient at first order. It cannot probe a stiffness without straining the material.</p>",
   "D": "<p>Twisting a circular shaft in the small-strain limit produces shear proportional to radius. The torque probes the shear rigidity.</p>"
  }
 },
 "MCQ-34": {
  "answer": "B",
  "page": 20,
  "why": "<p>A shear wave has <span class=\"fl-inline\">c_T^2=\\mu/\\rho</span>. As <span class=\"fl-inline\">\\mu\\to0^+</span> there is less restoring stress per unit shear. The speed tends to zero, consistent with the loss of a propagating elastic shear mode in the ideal fluid limit.</p>",
  "other": {
   "A": "<p>Pressure can restore volume changes when the shear stiffness vanishes. A transverse mode has no such volume change.</p>",
   "C": "<p>This scaling applies to the travel time over a fixed distance. The speed decreases as the restoring force weakens.</p>",
   "D": "<p>Density fixes the mass to be accelerated per volume. A changing shear modulus alters the force on that mass.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 21,
  "why": "<p>Static equilibrium sets the acceleration to zero. Each volume element must have cancelling surface and body forces, so <span class=\"fl-inline\">\\partial_j\\sigma_{ij}=-b_i</span>. An equilibrium stress can be both nonzero and nonuniform.</p>",
  "other": {
   "B": "<p>A uniformly stressed bar can be at rest between its supports. Equal and opposite forces can balance even with nonzero stress.</p>",
   "C": "<p>An element with nonzero body force needs an opposite contact force per volume. That requires a nonzero stress divergence.</p>",
   "D": "<p>A weight suspended from an elastic member can remain at rest while the member has a steady extension. Acceleration measures change of velocity.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 21,
  "why": "<p>With zero body force the transverse equation is <span class=\"fl-inline\">\\rho\\partial_t^2u_y=\\mu\\partial_x^2u_y</span>. Dividing by density reveals <span class=\"fl-inline\">c_T^2=\\mu/\\rho</span>. Taking the positive square root gives the speed.</p>",
  "other": {
   "A": "<p>This is a slowness in seconds per metre. Multiplying it by a distance gives the shear travel time.</p>",
   "C": "<p>Modulus divided by density has dimensions of speed squared. The wave equation needs the square root for the speed itself.</p>",
   "D": "<p>This expression includes the response to compression. The transverse mode has zero dilation in the bulk isotropic model.</p>"
  }
 },
 "MCQ-37": {
  "answer": "A",
  "page": 22,
  "why": "<p>The longitudinal force density is <span class=\"fl-inline\">(\\lambda+2\\mu)\\partial_x^2u_x</span>. Equating it to <span class=\"fl-inline\">\\rho\\partial_t^2u_x</span> identifies the wave speed. The relevant modulus can also be written <span class=\"fl-inline\">K+4\\mu/3</span>.</p>",
  "other": {
   "B": "<p>This is the speed for transverse displacements, which leave the linear volume strain zero.</p>",
   "C": "<p>The isotropic equation contains a term <span class=\"fl-inline\">\\mu\\nabla^2\\mathbf u</span> in addition to the term proportional to <span class=\"fl-inline\">\\lambda+\\mu</span>. Both contribute to a longitudinal plane wave.</p>",
   "D": "<p>This pressure-wave formula is recovered for zero shear stiffness. At finite <span class=\"fl-inline\">\\mu</span> the constrained axial deformation also changes shape.</p>"
  }
 },
 "MCQ-38": {
  "answer": "A",
  "page": 22,
  "why": "<p>Setting <span class=\"fl-inline\">\\mu=0</span> gives <span class=\"fl-inline\">c_T=0</span> and <span class=\"fl-inline\">c_L=\\sqrt{K/\\rho}</span>. Pressure still supplies a restoring force when the material is compressed. A static fluid cannot hold a shear stress in this model.</p>",
  "other": {
   "B": "<p>Shear motion is transverse to propagation and creates no density perturbation to first order. Bulk pressure cannot provide its restoring force.</p>",
   "C": "<p>The longitudinal speed retains a positive term from <span class=\"fl-inline\">K</span> while the shear speed loses its only stiffness contribution.</p>",
   "D": "<p>Compression stores energy controlled by the given finite bulk modulus. This energy can still sustain a pressure disturbance.</p>"
  }
 },
 "MCQ-39": {
  "answer": "B",
  "page": 23,
  "why": "<p>The exterior exerts no contact force. Thus <span class=\"fl-inline\">\\sigma_{ij}n_j=0</span> at that surface. In-plane stresses can still be present, and the surface is free to move.</p>",
  "other": {
   "A": "<p>With surface normal along <span class=\"fl-inline\">z</span>, the condition sets the three entries <span class=\"fl-inline\">\\sigma_{iz}</span> to zero. An in-plane stress such as <span class=\"fl-inline\">\\sigma_{xx}</span> can survive.</p>",
   "C": "<p>Fixing all components would impose a displacement constraint and allow support reactions. The free surface can move.</p>",
   "D": "<p>Zero normal displacement describes an impenetrable support. At a free surface even the normal motion is allowed.</p>"
  }
 },
 "MCQ-40": {
  "answer": "C",
  "page": 24,
  "why": "<p>Each work increment is undone by the equal and opposite increment on the return path. The signed integral is zero, even if substantial elastic energy was stored at maximum strain.</p>",
  "other": {
   "A": "<p>The work done on loading is returned on unloading as the strain retraces the path in reverse.</p>",
   "B": "<p>Reversing the integration direction changes the sign of the work. The magnitudes match but their signed sum is zero.</p>",
   "D": "<p>Peak stress does not determine enclosed area. A reversible spring can reach a high peak and give all of its stored energy back.</p>"
  }
 },
 "MCQ-41": {
  "answer": "C",
  "page": 24,
  "why": "<p>Clamp the specimen at a fixed extension and record the force required to hold it. Internal changes can reduce that force with time. This decline in stress is the relaxation signal.</p>",
  "other": {
   "A": "<p>The controlled quantity is reversed here. Time-dependent strain at constant stress is a creep measurement.</p>",
   "B": "<p>Holding the strain fixed in this linear elastic law also holds the stress fixed. There is no relaxation signal.</p>",
   "D": "<p>A recovery measurement follows the strain after release. A relaxation test keeps the imposed extension in place.</p>"
  }
 },
 "MCQ-42": {
  "answer": "D",
  "page": 25,
  "why": "<p>The horizontal intercept measures the residual fractional extension relative to the initial length. After all recoverable strain is gone, this remaining strain is the permanent set.</p>",
  "other": {
   "A": "<p>The initial modulus is the slope of the first loading curve near the origin. An intercept gives a strain value.</p>",
   "B": "<p>Recoverable energy is an area under an unloading curve. The residual extension alone gives no such work integral.</p>",
   "C": "<p>The final stress has already been specified as zero. No applied tensile stress is required to maintain the remaining extension.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 25,
  "why": "<p>The planes of greatest shear in this state are rotated by <span class=\"fl-inline\">45^\\circ</span> from the principal planes. Slip can begin on those shear planes before a tensile crack opens. The failure geometry then depends on the material's yield mechanism.</p>",
  "other": {
   "B": "<p>Equal geometry fixes how applied torque produces elastic stresses. It does not force two materials to have the same tensile strength or yield criterion.</p>",
   "C": "<p>Shear stress is how the shaft transmits torque. Ductility affects what happens when that stress is large enough for plastic flow.</p>",
   "D": "<p>Pure shear has tensile and compressive principal stresses of equal magnitude even at small nonzero torque.</p>"
  }
 },
 "MCQ-44": {
  "answer": "C",
  "page": 26,
  "why": "<p>The two strains add. At fixed total strain, <span class=\"fl-inline\">0=\\dot\\sigma/Y+\\sigma/\\eta</span>. The stress therefore decays exponentially at rate <span class=\"fl-inline\">Y/\\eta</span>. Its time constant is the reciprocal, with units of seconds.</p>",
  "other": {
   "A": "<p>This is the decay rate in inverse seconds. A time constant is the interval over which the stress decreases by a factor of <span class=\"fl-inline\">e</span>.</p>",
   "B": "<p>Multiplication leaves two powers of pressure as well as time. Increasing the spring stiffness at fixed viscosity also speeds up relaxation.</p>",
   "D": "<p>The viscosity-to-modulus ratio already has units of time. The first-order relaxation equation supplies no square root.</p>"
  }
 },
 "MCQ-45": {
  "answer": "D",
  "page": 27,
  "why": "<p>A spring constant has units <span class=\"fl-inline\">\\mathrm{N/m}</span>. One more division by length gives <span class=\"fl-inline\">\\mathrm{N/m^2}</span>, equal to a pascal. Geometric factors from the bond directions decide which modulus this scale describes.</p>",
  "other": {
   "A": "<p>A force would result from multiplying the spring constant by a length. Here the length is a divisor.</p>",
   "B": "<p>Spring energy is proportional to the force constant times an extension squared. No such squared extension appears here.</p>",
   "C": "<p>This is the unit of the initial force constant. Dividing by the lattice spacing supplies a further inverse metre.</p>"
  }
 },
 "MCQ-46": {
  "answer": "D",
  "page": 27,
  "why": "<p>Interchange <span class=\"fl-inline\">i</span> and <span class=\"fl-inline\">j</span> in <span class=\"fl-inline\">R_i\\omega_{ij}R_j</span>. The two vector factors commute but <span class=\"fl-inline\">\\omega_{ji}=-\\omega_{ij}</span>. The scalar equals its own negative, so it vanishes. The displacement difference is transverse to the bond.</p>",
  "other": {
   "A": "<p>All diagonal entries of an antisymmetric matrix vanish, but off-diagonal entries generally remain. The cancellation uses those pairs as well.</p>",
   "B": "<p>Points away from the rotation axis can move appreciably relative to the origin. Their relative displacement has zero first-order projection along the bond.</p>",
   "C": "<p>A rigid rotation preserves bond lengths for every orientation. A bond perpendicular to the axis can turn through an angle without stretching.</p>"
  }
 },
 "MCQ-47": {
  "answer": "A",
  "page": 28,
  "why": "<p>Cubic symmetry itself allows three independent stiffnesses. The extra equality came from assumptions about interatomic forces and the unit cell. Angular interactions or internal motion within a cell can change that prediction while leaving a valid elastic tensor.</p>",
  "other": {
   "B": "<p>The cubic bulk modulus depends on <span class=\"fl-inline\">C_{11}+2C_{12}</span>. Unequal <span class=\"fl-inline\">C_{12}</span> and <span class=\"fl-inline\">C_{44}</span> alone tell us nothing about a negative bulk response.</p>",
   "C": "<p>Cubic symmetry leaves an independent shear stiffness. The extra equality requires assumptions about the microscopic interactions.</p>",
   "D": "<p>A model can require both central forces and additional terms. Failure of a prediction from central forces alone cannot exclude their contribution.</p>"
  }
 },
 "MCQ-48": {
  "answer": "B",
  "page": 28,
  "why": "<p>The first-order volume strain is proportional to <span class=\"fl-inline\">\\mathbf k\\cdot\\mathbf u</span>. With perpendicular displacement the dot product is zero. The oscillation is transverse, and a shear stiffness can supply the restoring force.</p>",
  "other": {
   "A": "<p>Longitudinal motion has displacement parallel to the wave vector and hence a nonzero projection whenever that displacement is nonzero.</p>",
   "C": "<p>A nonzero longitudinal component gives a nonzero dot product somewhere in the wave. A transverse component cannot cancel that projection.</p>",
   "D": "<p>Uniform compression changes the volume. The divergence of the specified plane-wave displacement is zero.</p>"
  }
 },
 "MCQ-49": {
  "answer": "B",
  "page": 29,
  "why": "<p>The load does positive work <span class=\"fl-inline\">Fx</span> as the end moves. Its potential decreases by this amount. Differentiating <span class=\"fl-inline\">U(x)-Fx</span> gives <span class=\"fl-inline\">U'(x)-F</span>, which vanishes at force balance.</p>",
  "other": {
   "A": "<p>With this sign, minimization gives <span class=\"fl-inline\">U'(x)=-F</span>. A positive tensile load would then compress an initially relaxed linear spring.</p>",
   "C": "<p>Force alone has units of energy per length and is independent of extension. It supplies no derivative in an energy minimization.</p>",
   "D": "<p>A constant force can do work when its point of application moves. Omitting it would predict the unloaded equilibrium for all loads.</p>"
  }
 },
 "MCQ-50": {
  "answer": "D",
  "page": 30,
  "why": "<p>For a rotation matrix <span class=\"fl-inline\">Q</span> the deformed line element is <span class=\"fl-inline\">Q\\,d\\mathbf R</span>. Its length is preserved because <span class=\"fl-inline\">Q^TQ=I</span>. Accordingly the strain tensor <span class=\"fl-inline\">(Q^TQ-I)/2</span> vanishes for every rotation angle.</p>",
  "other": {
   "A": "<p>The lengths of all material segments stay fixed. An apparent contraction from the linearized strain is a finite-rotation error.</p>",
   "B": "<p>A rotation turns both sides of an initially right angle by the same amount. Their relative angle stays fixed.</p>",
   "C": "<p>A proper rotation has determinant one. It preserves volume exactly even when the rotation angle is large.</p>"
  }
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
  "why": "<p><b>(a)</b> Write <span class=\"fl-inline\">e=e'+\\theta I/3</span> with <span class=\"fl-inline\">\\theta=\\operatorname{tr}e</span>. Then <span class=\"fl-inline\">e'</span> has zero trace so the cross term vanishes. The spherical part contributes <span class=\"fl-inline\">\\theta^2/3</span> to the sum of squared entries.</p><span class=\"fl-display\">W=\\mu e'_{ij}e'_{ij}+\\tfrac12 K\\theta^2,</span><p>where <span class=\"fl-inline\">K=\\lambda+2\\mu/3</span>.</p><p><b>(b)</b> Pure shear requires <span class=\"fl-inline\">\\mu&gt;0</span>. Pure dilation requires <span class=\"fl-inline\">K&gt;0</span>, or <span class=\"fl-inline\">3\\lambda+2\\mu&gt;0</span>. These tests are sufficient because any nonzero symmetric strain has a nonzero part in at least one of the two positive terms. The sign of <span class=\"fl-inline\">\\lambda</span> alone is inconclusive.</p><p><b>(c)</b> For positive density, <span class=\"fl-inline\">c_T^2=\\mu/\\rho</span> and <span class=\"fl-inline\">c_L^2=(K+4\\mu/3)/\\rho</span> are then positive. Both polarizations have real nonzero speeds in the bulk linear model.</p><p><b>(d)</b> Negative <span class=\"fl-inline\">\\mu</span> lowers the energy for an arbitrarily small allowed shear. Negative <span class=\"fl-inline\">K</span> does the same for a dilation. The reference state cannot be a free local energy minimum. Constraints or a different material state must be considered.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-08": {
  "page": 36,
  "why": "<p><b>(a)</b> The mass of an element is <span class=\"fl-inline\">\\rho\\,dV</span>. Its acceleration to this order is <span class=\"fl-inline\">\\ddot u_i</span>. Summing the external surface force and the distributed body force gives</p><span class=\"fl-display\">\\int_V\\rho\\ddot u_i\\,dV=\\int_{\\partial V}t_i\\,dA+\\int_V b_i\\,dV.</span><p><b>(b)</b> For each fixed <span class=\"fl-inline\">i</span> the traction uses the outward flux of row <span class=\"fl-inline\">i</span> of the stress tensor. Its surface integral becomes <span class=\"fl-inline\">\\int_V\\partial_j\\sigma_{ij}\\,dV</span>. The volume is arbitrary, so the integrands obey</p><span class=\"fl-display\">\\rho\\ddot u_i=\\partial_j\\sigma_{ij}+b_i.</span><p><b>(c)</b> Stress has units <span class=\"fl-inline\">\\mathrm{N/m^2}</span>. A spatial derivative makes these <span class=\"fl-inline\">\\mathrm{N/m^3}</span>, the units of both other terms. A surface load supplies the specified value of <span class=\"fl-inline\">\\sigma\\mathbf n</span> on the loaded boundary.</p><p><b>(d)</b> Set <span class=\"fl-inline\">\\ddot{\\mathbf u}=0</span> and solve <span class=\"fl-inline\">\\partial_j\\sigma_{ij}=-b_i</span> using the strain–displacement relation and material law. Prescribe <span class=\"fl-inline\">\\mathbf u=0</span> on the clamped part and <span class=\"fl-inline\">\\sigma\\mathbf n=\\bar{\\mathbf t}</span> on the rest. These conditions also remove rigid motion when the clamp is adequate.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-09": {
  "page": 37,
  "why": "<p><b>(a)</b> The strain trace is <span class=\"fl-inline\">\\partial_x u_x</span>. The axial stress is <span class=\"fl-inline\">(\\lambda+2\\mu)\\partial_x u_x</span>, so momentum balance reduces to <span class=\"fl-inline\">\\rho\\partial_t^2u_x=(\\lambda+2\\mu)\\partial_x^2u_x</span>. The sides of a bulk element cannot undergo the free contraction of a thin rod in this plane wave.</p><p><b>(b)</b> The time derivative twice gives <span class=\"fl-inline\">-\\omega^2 u_x</span>, and the spatial derivative twice gives <span class=\"fl-inline\">-k^2u_x</span>. Cancel the common amplitude and signs to obtain</p><span class=\"fl-display\">\\rho\\omega^2=(\\lambda+2\\mu)k^2.</span><p><b>(c)</b> For propagation in the positive direction the speed is <span class=\"fl-inline\">c_L=\\sqrt{(\\lambda+2\\mu)/\\rho}</span>. Conservation of mass makes the fractional density change the negative of the local volume strain, giving <span class=\"fl-inline\">\\delta\\rho/\\rho=-ik u_x</span>. Compression raises the density.</p><p><b>(d)</b> Use <span class=\"fl-inline\">\\lambda+2\\mu=K+4\\mu/3</span>. As <span class=\"fl-inline\">\\mu\\to0</span>, the fluid retains a pressure force and has <span class=\"fl-inline\">c=\\sqrt{K/\\rho}</span>. For rapid sound propagation the appropriate <span class=\"fl-inline\">K</span> is normally the adiabatic modulus.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-10": {
  "page": 38,
  "why": "<p><b>(a)</b> The only spatial dependence is on <span class=\"fl-inline\">x</span>, while motion is along <span class=\"fl-inline\">y</span>. Hence <span class=\"fl-inline\">\\nabla\\cdot\\mathbf u=0</span> and <span class=\"fl-inline\">e_{xy}=e_{yx}=ik u_y/2</span>. To first order there is no density perturbation.</p><p><b>(b)</b> The shear stress is <span class=\"fl-inline\">\\sigma_{yx}=2\\mu e_{yx}=\\mu ik u_y</span>. Its derivative in <span class=\"fl-inline\">x</span> supplies force density <span class=\"fl-inline\">-\\mu k^2 u_y</span>. Equating that to the inertial term <span class=\"fl-inline\">-\\rho\\omega^2u_y</span> gives <span class=\"fl-inline\">\\rho\\omega^2=\\mu k^2</span>.</p><p><b>(c)</b> The speed is <span class=\"fl-inline\">c_T=\\sqrt{\\mu/\\rho}</span>. Replacing <span class=\"fl-inline\">y</span> with <span class=\"fl-inline\">z</span> gives the same result by isotropy. Any superposition of these two independent polarizations remains transverse to the <span class=\"fl-inline\">x</span> axis.</p><p><b>(d)</b> Setting <span class=\"fl-inline\">\\mu=0</span> eliminates the restoring stress. A nonzero wave number then has <span class=\"fl-inline\">\\omega=0</span> in this model. An ideal fluid supports pressure waves, while transverse disturbances in a viscous fluid can diffuse.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-11": {
  "page": 39,
  "why": "<p><b>(a)</b> Perfect bonding requires the same displacement on both sides. A thin pillbox has negligible inertia, so the traction must also agree when computed with the same choice of normal. Different wave speeds alone cannot determine the amplitudes.</p><p><b>(b)</b> For incident displacement amplitude one, let <span class=\"fl-inline\">r</span> and <span class=\"fl-inline\">t</span> denote reflected and transmitted amplitudes along the same fixed axis. At the interface <span class=\"fl-inline\">1+r=t</span>. The reflected wave has the opposite spatial derivative, so traction gives <span class=\"fl-inline\">Z_1(1-r)=Z_2t</span>. Solving gives</p><span class=\"fl-display\">r=\\frac{Z_1-Z_2}{Z_1+Z_2},\\qquad t=\\frac{2Z_1}{Z_1+Z_2}.</span><p><b>(c)</b> At fixed frequency the average normal power flux is proportional to <span class=\"fl-inline\">Z</span> times the displacement amplitude squared. Thus <span class=\"fl-inline\">R=r^2</span> and <span class=\"fl-inline\">T=(Z_2/Z_1)t^2</span> for real positive impedances. The identity <span class=\"fl-inline\">(Z_1-Z_2)^2+4Z_1Z_2=(Z_1+Z_2)^2</span> gives <span class=\"fl-inline\">R+T=1</span>.</p><p><b>(d)</b> At normal incidence a longitudinal wave gives normal traction and either shear polarization gives tangential traction. Each matches independently. At oblique incidence the longitudinal and in-plane transverse modes can both supply normal and tangential components. They generally mix. The perpendicular shear polarization remains separate by reflection symmetry.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-12": {
  "page": 39,
  "why": "<p><b>(a)</b> Stress can make light polarized along the principal axes see different refractive indices. The two components then accumulate relative phase through the plate. The analyzer converts that retardation into intensity changes from which fringe order can be inferred.</p><p><b>(b)</b> With fringe order <span class=\"fl-inline\">N</span>, thickness <span class=\"fl-inline\">h</span> and material fringe value <span class=\"fl-inline\">f_\\sigma</span>, calibration gives</p><span class=\"fl-display\">|\\sigma_1-\\sigma_2|=\\frac{N f_\\sigma}{h}.</span><p>Substitution gives <span class=\"fl-inline\">3(10)/5=6.0\\,\\mathrm{N/mm^2}</span>, or <span class=\"fl-inline\">6.0\\,\\mathrm{MPa}</span>. Adding the same stress to both principal values leaves this measurement unchanged.</p><p><b>(c)</b> A full fringe step corresponds to a fixed change of stress difference. Narrow spacing means a steep spatial gradient. High orders clustered at the notch indicate a concentration, but the image alone cannot establish a divergent peak.</p><p><b>(d)</b> Differentiate the computed displacement field to obtain strain and apply the plane-stress material law. Find the two principal stresses, form their difference and predict fringe order using the same calibration. Compare contours at the optical resolution and refine the mesh near the notch to assess convergence.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-13": {
  "page": 40,
  "why": "<p><b>(a)</b> The small total strain is the sum of a recoverable strain and a residual plastic strain. The recoverable part equals peak stress divided by unloading modulus. Using consistent units gives <span class=\"fl-inline\">\\epsilon_e=300/200000=0.0015</span>.</p><p><b>(b)</b> The unloading line is <span class=\"fl-inline\">\\sigma=Y(\\epsilon-\\epsilon_p)</span>. At zero stress the strain is <span class=\"fl-inline\">\\epsilon_p=0.010-0.0015=0.0085</span>. The permanent extension is therefore <span class=\"fl-inline\">0.85\\%</span> of the initial gauge length.</p><p><b>(c)</b> The returned energy density is the triangle under the unloading line, <span class=\"fl-inline\">\\sigma_{\\max}\\epsilon_e/2</span>. It equals <span class=\"fl-inline\">0.225\\,\\mathrm{MPa}</span> or <span class=\"fl-inline\">225\\,\\mathrm{kJ/m^3}</span>. The loading curve is needed to determine total input work. Unrecovered work can heat the material or remain stored in defects.</p><p><b>(d)</b> If loading caused strain hardening, reloading is initially near the elastic line with slope <span class=\"fl-inline\">Y</span>. Further plastic flow can require a higher stress than the initial yield point. A perfectly plastic model would have no such increase.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-14": {
  "page": 41,
  "why": "<p><b>(a)</b> The series elements carry the same stress <span class=\"fl-inline\">\\sigma</span> and their strains add. The spring has strain <span class=\"fl-inline\">\\sigma/Y</span>. The dashpot has strain rate <span class=\"fl-inline\">\\sigma/\\eta</span>. Differentiating the sum gives <span class=\"fl-inline\">\\dot\\epsilon=\\dot\\sigma/Y+\\sigma/\\eta</span>.</p><p><b>(b)</b> After the step, <span class=\"fl-inline\">\\dot\\epsilon=0</span>. Multiplying by <span class=\"fl-inline\">Y</span> gives <span class=\"fl-inline\">\\dot\\sigma+(Y/\\eta)\\sigma=0</span>. The dashpot continues to extend while the spring contracts by the same amount.</p><p><b>(c)</b> An initially relaxed dashpot cannot jump in strain under a finite stress step. The initial extension is in the spring, so <span class=\"fl-inline\">\\sigma(0^+)=Y\\epsilon_0</span>. Integration yields</p><span class=\"fl-display\">\\sigma(t)=Y\\epsilon_0 e^{-t/\\tau},\\qquad \\tau=\\eta/Y.</span><p>Viscosity divided by modulus has units of time. At <span class=\"fl-inline\">t=\\tau</span> only <span class=\"fl-inline\">1/e</span> of the initial stress remains.</p><p><b>(d)</b> For a step to <span class=\"fl-inline\">\\sigma_0</span>, the spring instantly takes strain <span class=\"fl-inline\">\\sigma_0/Y</span> while the dashpot acquires constant rate <span class=\"fl-inline\">\\sigma_0/\\eta</span>. For <span class=\"fl-inline\">t&gt;0</span> the total strain is <span class=\"fl-inline\">\\sigma_0/Y+\\sigma_0 t/\\eta</span>. It grows without bound within this ideal model.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-15": {
  "page": 42,
  "why": "<p><b>(a)</b> Both elements share the same extension. Their stresses add, so the applied stress equals <span class=\"fl-inline\">Y\\epsilon+\\eta\\dot\\epsilon</span>. An instantaneous strain jump would require an impulsive dashpot stress. A finite stress step therefore leaves the initial strain continuous.</p><p><b>(b)</b> The equilibrium strain is <span class=\"fl-inline\">\\epsilon_\\infty=\\sigma_0/Y</span>. Subtracting it reduces the equation to exponential decay of <span class=\"fl-inline\">\\epsilon-\\epsilon_\\infty</span>. Applying the initial condition gives</p><span class=\"fl-display\">\\epsilon(t)=\\frac{\\sigma_0}{Y}(1-e^{-t/\\tau}),\\qquad\\tau=\\frac{\\eta}{Y}.</span><p><b>(c)</b> At the start the dashpot carries all the stress and the slope is <span class=\"fl-inline\">\\sigma_0/\\eta</span>. At long times the rate vanishes and the spring carries the whole load at strain <span class=\"fl-inline\">\\sigma_0/Y</span>. This agrees with the limiting values of the solution.</p><p><b>(d)</b> When the stress is removed, the equation becomes <span class=\"fl-inline\">\\eta\\dot\\epsilon=-Y\\epsilon</span>. Continuity at <span class=\"fl-inline\">T</span> fixes the solution to <span class=\"fl-inline\">\\epsilon(t)=\\epsilon(T)e^{-(t-T)/\\tau}</span>. All the strain eventually recovers, with the same characteristic time as loading.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-16": {
  "page": 43,
  "why": "<p><b>(a)</b> Using the ordered directions <span class=\"fl-inline\">(z,\\theta)</span> the traction on an axial cut is circumferential and that on a circumferential cut is axial. The matrix is</p><span class=\"fl-display\">\\sigma=\\begin{pmatrix}0&amp;\\tau\\\\\\tau&amp;0\\end{pmatrix}.</span><p><b>(b)</b> The characteristic equation is <span class=\"fl-inline\">s^2-\\tau^2=0</span>. The tensile direction is <span class=\"fl-inline\">(1,1)/\\sqrt2</span> with value <span class=\"fl-inline\">\\tau</span>, and the perpendicular direction <span class=\"fl-inline\">(1,-1)/\\sqrt2</span> has value <span class=\"fl-inline\">-\\tau</span>. The radial principal value is zero.</p><p><b>(c)</b> A brittle crack can open on a plane normal to the tensile direction. That normal lies at <span class=\"fl-inline\">45^\\circ</span> to the axis. On the cylindrical surface the crack can therefore trace an inclined helix. Reversing the torque reverses the preferred handedness.</p><p><b>(d)</b> The maximum shear is half the difference between the extreme principal stresses, hence <span class=\"fl-inline\">\\tau</span>. A von Mises calculation gives equivalent stress <span class=\"fl-inline\">\\sqrt3\\,\\tau</span>. Either rule predicts onset of ductile yielding using its own threshold. Neither requires the tensile cleavage surface of a brittle rod.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-17": {
  "page": 43,
  "why": "<p><b>(a)</b> Uniform translation cancels between the endpoints. An affine displacement leaves relative motion <span class=\"fl-inline\">\\Delta\\mathbf R=A\\mathbf R</span>. To first order only its component along the unit bond vector <span class=\"fl-inline\">\\mathbf n=\\mathbf R/R</span> changes length, so <span class=\"fl-inline\">\\Delta\\ell=\\mathbf n\\cdot A\\mathbf R</span>.</p><p><b>(b)</b> The coefficients <span class=\"fl-inline\">R_iR_j</span> are symmetric under interchanging indices. Consequently the projection uses the symmetric part <span class=\"fl-inline\">e=(A+A^T)/2</span> alone.</p><span class=\"fl-display\">\\Delta\\ell=\\frac{R_i e_{ij}R_j}{R}=R\\,n_i e_{ij}n_j.</span><p><b>(c)</b> The spring energy is <span class=\"fl-inline\">k(\\Delta\\ell)^2/2</span>. Substituting the extension gives <span class=\"fl-inline\">kR^2(n_i e_{ij}n_j)^2/2</span>. It is quadratic in the strain and depends on the bond orientation. To obtain an energy density, sum each bond once and divide by the sample volume.</p><p><b>(d)</b> An infinitesimal rotation adds an antisymmetric matrix to <span class=\"fl-inline\">A</span>. Its projection is zero because <span class=\"fl-inline\">R_i\\omega_{ij}R_j</span> changes sign on swapping the two dummy indices. Neither the linear extension nor its quadratic energy changes.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-18": {
  "page": 44,
  "why": "<p><b>(a)</b> Each site has six axial neighbors and twelve face-diagonal neighbors. Sharing each bond between endpoints leaves three axial and six diagonal bonds per cell. An axial extension is <span class=\"fl-inline\">ae_{ii}</span> with no sum. For each pair <span class=\"fl-inline\">i&lt;j</span> the two diagonal extensions are</p><span class=\"fl-display\">\\Delta\\ell_\\pm=\\frac a{\\sqrt2}(e_{ii}+e_{jj}\\pm2e_{ij}).</span><p><b>(b)</b> Square each extension, multiply by half its spring constant and divide the result by <span class=\"fl-inline\">a^3</span>. The two signs cancel the terms linear in <span class=\"fl-inline\">e_{ij}</span> in their sum. Define <span class=\"fl-inline\">D_{ij}=e_{ii}+e_{jj}</span> for each plane. Then</p><span class=\"fl-display\">\\begin{aligned}W={}&amp;\\frac{k_a}{2a}\\sum_i e_{ii}^2\\\\&amp;+\\frac{k_d}{2a}\\sum_{i&lt;j}(D_{ij}^2+4e_{ij}^2).\\end{aligned}</span><p><b>(c)</b> In cubic elasticity the coefficients of each <span class=\"fl-inline\">e_{ii}^2</span>, <span class=\"fl-inline\">e_{ii}e_{jj}</span> and <span class=\"fl-inline\">e_{ij}^2</span> for distinct axes are <span class=\"fl-inline\">C_{11}/2</span>, <span class=\"fl-inline\">C_{12}</span> and <span class=\"fl-inline\">2C_{44}</span> respectively. Each diagonal square occurs in two planes. Comparing coefficients gives</p><span class=\"fl-display\">C_{11}=\\frac{k_a+2k_d}{a},\\qquad C_{12}=C_{44}=\\frac{k_d}{a}.</span><p><b>(d)</b> Bond-angle energies can penalize shear without the same change to coupling between normal strains. Cubic symmetry still permits three constants. The extra equality <span class=\"fl-inline\">C_{12}=C_{44}</span> was a consequence of this central-spring model.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-19": {
  "page": 45,
  "why": "<p><b>(a)</b> Cubic symmetry relates equivalent axis directions. A simple unstressed Bravais lattice with central pair interactions and affine motion also gives a stiffness built from symmetric products of bond directions. The second assumption yields an additional index interchange.</p><p><b>(b)</b> In the cubic energy, <span class=\"fl-inline\">C_{12}</span> multiplies a product of two distinct normal strains. For simple engineering shear <span class=\"fl-inline\">\\gamma</span>, the energy density is <span class=\"fl-inline\">C_{44}\\gamma^2/2</span>. Symmetry operations that permute cubic axes do not turn a product of normal strains into that shear square. The coefficients can therefore differ.</p><p><b>(c)</b> The measured difference is <span class=\"fl-inline\">25\\,\\mathrm{GPa}</span>. The independent uncertainties add in quadrature, giving <span class=\"fl-inline\">\\sqrt{2^2+2^2}\\simeq2.83\\,\\mathrm{GPa}</span>. This is about <span class=\"fl-inline\">8.8</span> standard uncertainties. Barring systematic errors, the simple model misses a contribution such as noncentral forces or internal relaxation within the cell.</p><p><b>(d)</b> At fixed low pressure, measure both constants over the same temperature range using matched frequencies. Compare the observed difference and its slope with each model's predictions, including thermal effects and error bars. Check that the crystal remains in the same phase throughout.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-20": {
  "page": 46,
  "why": "<p><b>(a)</b> A continuum element represents many cells, yet its displacement should vary little across the element. This requires an averaging length much larger than <span class=\"fl-inline\">a</span> and much smaller than the wavelength. Those inequalities fail together at atomic wavelengths.</p><p><b>(b)</b> Check <span class=\"fl-inline\">|k|a\\ll1</span> for smoothness and <span class=\"fl-inline\">|k|A\\ll1</span> for small strain at amplitude <span class=\"fl-inline\">A</span>. If internal rearrangements have time scale <span class=\"fl-inline\">\\tau</span>, also compare <span class=\"fl-inline\">\\omega\\tau</span> with one. A static relaxed modulus can fail for rapid driving even at small amplitude.</p><p><b>(c)</b> For a monatomic chain, <span class=\"fl-inline\">m\\ddot u_n=\\kappa(u_{n+1}-2u_n+u_{n-1})</span>. Substitution of <span class=\"fl-inline\">u_n=A e^{i(kna-\\omega t)}</span> turns the difference into a factor <span class=\"fl-inline\">2\\cos(ka)-2</span>. Thus</p><span class=\"fl-display\">\\omega^2=\\frac{4\\kappa}{m}\\sin^2(ka/2).</span><p>At the zone edge the group velocity vanishes. A constant-speed continuum law cannot reproduce that behavior.</p><p><b>(d)</b> For small positive <span class=\"fl-inline\">k</span>, <span class=\"fl-inline\">\\sin(ka/2)\\simeq ka/2</span>. Both the phase speed and the slope of the acoustic branch tend to <span class=\"fl-inline\">a\\sqrt{\\kappa/m}</span>. Measure the low-frequency time of flight and compare it with that prediction using independently measured masses, spacing and spring stiffness.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent index notation, matrix notation, principal-axis analysis, or an energy derivation is acceptable when the stress convention and engineering-shear convention are stated consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using the full displacement gradient as strain, forgetting the factor <i>1/2</i> in tensor shear, treating a pure rotation as deformation, losing a factor of two in shear energy, or interchanging longitudinal and transverse wave moduli. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 }
});
