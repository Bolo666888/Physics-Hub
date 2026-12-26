Feynman.add('2-38', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 3,
  "why": "<p>A cut perpendicular to the bar carries the axial force <span class=\"fl-inline\">F</span>. In uniform loading each unit of area carries an equal share, so the normal stress is <span class=\"fl-inline\">\\sigma=F/A</span> in newtons per square meter. Tension is positive here.</p>",
  "other": {
   "A": "<p>Force times length has the dimensions of energy. At a given load a longer uniform bar still transmits the same axial force through each cut.</p>",
   "B": "<p>Fractional extension measures strain. Materials with different stiffness can carry different stresses at the same strain.</p>",
   "D": "<p>Modulus times area has units of force. It gives the load per unit axial strain in the linear model.</p>"
  }
 },
 "MCQ-02": {
  "answer": "C",
  "page": 3,
  "why": "<p>To compare deformation in bars of different lengths, divide the extension by the original gauge length. The ratio <span class=\"fl-inline\">\\varepsilon=\\Delta L/L</span> is dimensionless. A 1 mm extension in a 1 m length gives strain 0.001.</p>",
  "other": {
   "A": "<p>Dividing the force by area gives a stress. To obtain a strain from it in a linear bar, divide by Young’s modulus.</p>",
   "B": "<p>Multiplying two dimensional quantities here gives units of pressure times force. Strain is dimensionless.</p>",
   "D": "<p>Area divided by length has units of length. It also fails to vanish for an undeformed bar.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 4,
  "why": "<p>In uniaxial linear elasticity <span class=\"fl-inline\">Y=\\sigma/\\varepsilon</span>. Strain is a ratio of lengths with no units, so dividing by it leaves the unit of stress, <span class=\"fl-inline\">\\mathrm{N/m^2}</span> or pascals.</p>",
  "other": {
   "B": "<p>A newton measures a load. The stress entering the definition is the load per unit area.</p>",
   "C": "<p>Extension has units of length, but dividing it by the gauge length cancels those units in the strain.</p>",
   "D": "<p>A ratio is dimensionless only if its units cancel. The numerator here has stress units and the denominator is a pure number.</p>"
  }
 },
 "MCQ-04": {
  "answer": "D",
  "page": 4,
  "why": "<p>Substitute the uniform stress and strain in Hooke's law, <span class=\"fl-inline\">F/A=Y\\Delta L/L</span>. Solving for the force per extension gives <span class=\"fl-inline\">k=F/\\Delta L=YA/L</span>. A wider bar has more material carrying the load in parallel.</p>",
  "other": {
   "A": "<p>At fixed area, doubling the length doubles the extension for a given load. This expression would make the longer bar stiffer.</p>",
   "B": "<p>Multiplying by length produces an energy scale. A spring constant must give force when multiplied by a displacement.</p>",
   "C": "<p>Increasing the area puts more material in parallel. This formula incorrectly decreases the stiffness when the area grows.</p>"
  }
 },
 "MCQ-05": {
  "answer": "C",
  "page": 5,
  "why": "<p>Poisson's ratio is <span class=\"fl-inline\">\\nu=-\\varepsilon_\\perp/\\varepsilon_\\parallel</span>. Tension gives positive axial strain, so a positive <span class=\"fl-inline\">\\nu</span> requires negative transverse strain. Both free lateral dimensions become smaller.</p>",
  "other": {
   "A": "<p>A positive transverse strain accompanying extension would correspond to a negative Poisson ratio.</p>",
   "B": "<p>For finite positive <span class=\"fl-inline\">Y</span>, the axial strain under a nonzero uniaxial tensile stress is positive.</p>",
   "D": "<p>The side faces are free of traction. Their contraction can occur with zero transverse stress.</p>"
  }
 },
 "MCQ-06": {
  "answer": "B",
  "page": 5,
  "why": "<p>A small volume change at fixed shape stores energy density <span class=\"fl-inline\">\\tfrac12K(\\Delta V/V)^2</span>. A simple shear stores <span class=\"fl-inline\">\\tfrac12G\\gamma^2</span>. Either deformation can occur independently, so stability requires positive stiffness in both, <span class=\"fl-inline\">K&gt;0</span> and <span class=\"fl-inline\">G&gt;0</span>.</p>",
  "other": {
   "A": "<p>A negative bulk or shear modulus gives a negative quadratic energy along an allowed deformation. The undeformed state would then fail the stability test.</p>",
   "C": "<p>A zero axial modulus allows extension without a positive quadratic energy cost. That contradicts strict positivity.</p>",
   "D": "<p>A finite positive pair of moduli already makes both quadratic terms positive. Infinite moduli would constrain the allowed deformations.</p>"
  }
 },
 "MCQ-07": {
  "answer": "A",
  "page": 6,
  "why": "<p>Under pressure <span class=\"fl-inline\">p</span>, each normal stress is <span class=\"fl-inline\">-p</span>. Adding the direct strain and two Poisson contributions gives <span class=\"fl-inline\">-(1-2\\nu)p/Y</span> along each axis. The fractional volume change is three times that, so <span class=\"fl-inline\">K=-p/(\\Delta V/V)=Y/[3(1-2\\nu)]</span>.</p>",
  "other": {
   "B": "<p>The factor <span class=\"fl-inline\">1-2\\nu</span> reduces volume strain at fixed pressure. As it tends to zero the bulk modulus must grow.</p>",
   "C": "<p>This relation gives the shear modulus, obtained from a shape change instead of a uniform compression.</p>",
   "D": "<p>Density divided by pressure has dimensions of inverse speed squared. A static bulk modulus has the units of pressure.</p>"
  }
 },
 "MCQ-08": {
  "answer": "C",
  "page": 6,
  "why": "<p>A pure shear stress <span class=\"fl-inline\">\\tau</span> becomes principal stresses <span class=\"fl-inline\">+\\tau</span> and <span class=\"fl-inline\">-\\tau</span> on axes turned through <span class=\"fl-inline\">45^\\circ</span>. Each principal strain has magnitude <span class=\"fl-inline\">(1+\\nu)\\tau/Y</span>. Their difference gives engineering shear strain <span class=\"fl-inline\">\\gamma=2(1+\\nu)\\tau/Y</span>. Therefore <span class=\"fl-inline\">G=\\tau/\\gamma=Y/[2(1+\\nu)]</span>.</p>",
  "other": {
   "A": "<p>This expression measures resistance to volume change. A shear can preserve volume to first order.</p>",
   "B": "<p>The factor <span class=\"fl-inline\">2(1+\\nu)</span> multiplies the shear compliance relative to <span class=\"fl-inline\">1/Y</span>. Solving for stiffness puts it in the denominator.</p>",
   "D": "<p>Multiplication by density gives an extra mass per volume. Shear stress divided by strain has only pressure units.</p>"
  }
 },
 "MCQ-09": {
  "answer": "D",
  "page": 7,
  "why": "<p>Hydrostatic pressure pushes inward perpendicular to every plane. Its stress tensor is <span class=\"fl-inline\">-pI</span>, unchanged by rotating the axes. No tangential traction or preferred direction arises.</p>",
  "other": {
   "A": "<p>Shear requires tangential traction on a plane. Pressure is perpendicular to every plane through the point.</p>",
   "B": "<p>Pressure acts inward on opposing faces with equal magnitude. Loading only one face would single out a direction.</p>",
   "C": "<p>A uniform pressure has zero resultant on a closed body. Opposing forces can still change its volume.</p>"
  }
 },
 "MCQ-10": {
  "answer": "D",
  "page": 7,
  "why": "<p>Free sides would expand during axial compression. Holding the width fixed requires inward lateral stresses. Their Poisson response opposes axial shortening, so the same axial stress produces less shortening. The constrained modulus <span class=\"fl-inline\">K+4G/3</span> exceeds <span class=\"fl-inline\">Y</span> for nonzero Poisson ratio in a stable isotropic solid.</p>",
  "other": {
   "A": "<p>Zero stiffness would allow shortening without axial load. The lateral supports resist the associated change of shape.</p>",
   "B": "<p>The loading stores energy in both volume change and distortion. The constrained modulus exceeds <span class=\"fl-inline\">G</span> even in the limit of a very small positive <span class=\"fl-inline\">K</span>.</p>",
   "C": "<p>With positive bulk and shear moduli the constrained deformation has positive elastic energy. The required compressive stress has the same sign as the axial strain.</p>"
  }
 },
 "MCQ-11": {
  "answer": "B",
  "page": 8,
  "why": "<p>A twist angle <span class=\"fl-inline\">\\phi</span> over length <span class=\"fl-inline\">L</span> produces shear strain <span class=\"fl-inline\">r\\phi/L</span>. Multiply the corresponding stress by radius and integrate over the cross section. This gives <span class=\"fl-inline\">T=GJ_p\\phi/L</span>, so the torque per unit angle is <span class=\"fl-inline\">GJ_p/L</span>. The product <span class=\"fl-inline\">GJ_p</span> is the torsional rigidity per unit twist gradient.</p>",
  "other": {
   "A": "<p>The stiffness of a longer shaft decreases because the same total twist is spread over a longer length. Bending also uses a different area moment.</p>",
   "C": "<p>Material far from the axis provides a larger torque at fixed twist. Increasing the polar moment should raise the stiffness.</p>",
   "D": "<p>Density times polar moment is rotational inertia per unit length. A static torque-to-twist ratio requires an elastic modulus.</p>"
  }
 },
 "MCQ-12": {
  "answer": "C",
  "page": 8,
  "why": "<p>A ring of radius <span class=\"fl-inline\">r</span> and thickness <span class=\"fl-inline\">dr</span> has area <span class=\"fl-inline\">2\\pi r\\,dr</span>. Weight each ring by <span class=\"fl-inline\">r^2</span> and integrate from zero to <span class=\"fl-inline\">a</span>. This gives <span class=\"fl-inline\">J_p=2\\pi a^4/4=\\pi a^4/2</span>, twice the bending moment of area about either diameter.</p>",
  "other": {
   "A": "<p>This is the area. Weighting by squared radius adds two more powers of length.</p>",
   "B": "<p>This is the second moment about one diameter. The polar moment adds the moments about two perpendicular diameters.</p>",
   "D": "<p>A circumference describes the outer boundary. The moment requires a weighted integral over every ring inside it.</p>"
  }
 },
 "MCQ-13": {
  "answer": "D",
  "page": 9,
  "why": "<p>At radius <span class=\"fl-inline\">r</span>, rotating the end through <span class=\"fl-inline\">\\phi</span> moves a material point through the arc <span class=\"fl-inline\">r\\phi</span>. Divide by length for the shear strain, then multiply by <span class=\"fl-inline\">G</span>. Thus <span class=\"fl-inline\">\\tau=Gr\\phi/L</span> increases linearly from zero at the center of a solid shaft.</p>",
  "other": {
   "A": "<p>Cross sections turn through a common angle, but the tangential displacement is larger farther from the axis.</p>",
   "B": "<p>Inverse-radius stress would diverge at the center of a solid shaft. There the tangential displacement is zero.</p>",
   "C": "<p>Under a uniform torque the stress distribution can be unchanged from section to section. Within a section it varies with distance from the axis.</p>"
  }
 },
 "MCQ-14": {
  "answer": "B",
  "page": 9,
  "why": "<p>For transverse displacement <span class=\"fl-inline\">u(x,t)</span> the shear stress is <span class=\"fl-inline\">G\\partial_x u</span>. Its gradient supplies force per volume, giving <span class=\"fl-inline\">\\rho\\,\\partial_t^2u=G\\partial_x^2u</span>. Comparing with the wave equation yields <span class=\"fl-inline\">c_s=\\sqrt{G/\\rho}</span>.</p>",
  "other": {
   "A": "<p>The ratio <span class=\"fl-inline\">G/\\rho</span> has units of square metres per second squared. It equals the square of a speed.</p>",
   "C": "<p>This is the travel time per unit distance. Greater inertia at fixed stiffness slows the wave.</p>",
   "D": "<p>A shear involves the modulus for shape change. Increasing the mass density with that modulus fixed reduces the speed.</p>"
  }
 },
 "MCQ-15": {
  "answer": "D",
  "page": 10,
  "why": "<p>The shear-wave speed squared is <span class=\"fl-inline\">G/\\rho</span>. A bulk longitudinal plane wave also compresses the medium, giving <span class=\"fl-inline\">(K+4G/3)/\\rho</span>. Their difference is <span class=\"fl-inline\">(K+G/3)/\\rho&gt;0</span> for positive elastic moduli.</p>",
  "other": {
   "A": "<p>The longitudinal stiffness contains both <span class=\"fl-inline\">K</span> and <span class=\"fl-inline\">4G/3</span>. Each contributes positively, so the total is greater than <span class=\"fl-inline\">G</span>.</p>",
   "B": "<p>Positive elastic moduli and finite positive density give finite restoring accelerations for both wave types.</p>",
   "C": "<p>A bulk plane wave has no prescribed cross-sectional diameter. Its speed depends on elastic stiffness and density.</p>"
  }
 },
 "MCQ-16": {
  "answer": "A",
  "page": 10,
  "why": "<p>Under small pure bending the axial stress grows as <span class=\"fl-inline\">Y\\kappa y</span> in magnitude. Multiplying by moment arm <span class=\"fl-inline\">y</span> and integrating gives <span class=\"fl-inline\">M_b=Y\\kappa\\int y^2dA</span>. The ratio of moment to curvature is therefore <span class=\"fl-inline\">YI</span>.</p>",
  "other": {
   "B": "<p>Moving material away from the neutral axis increases the bending resistance. Dividing by the second moment reverses that dependence.</p>",
   "C": "<p>The fibers above and below the neutral axis stretch or compress. Their axial stress is governed by <span class=\"fl-inline\">Y</span>, and rigidity relates a moment to curvature, independently of member length.</p>",
   "D": "<p>Density times area is mass per length. It enters the acceleration term in beam dynamics.</p>"
  }
 },
 "MCQ-17": {
  "answer": "A",
  "page": 11,
  "why": "<p>Each fiber has a strain proportional to its distance <span class=\"fl-inline\">y</span> from the neutral axis. Its force contributes a moment with another factor of <span class=\"fl-inline\">y</span>. The two factors produce <span class=\"fl-inline\">I=\\int y^2\\,dA</span>, so contributions on opposite sides add.</p>",
  "other": {
   "B": "<p>The first moment about the centroidal axis is zero. Bending resistance remains finite because opposite stresses act on opposite lever arms.</p>",
   "C": "<p>This weighting would concentrate the contribution at the neutral axis, where the axial strain actually vanishes.</p>",
   "D": "<p>The bending area moment depends only on the distribution of section area relative to the axis. It is independent of the applied moment.</p>"
  }
 },
 "MCQ-18": {
  "answer": "D",
  "page": 11,
  "why": "<p>A fiber on the neutral axis has its original length even when fibers on opposite sides shorten and lengthen. Its strain is zero, so Hooke's law gives zero axial bending stress there in pure bending.</p>",
  "other": {
   "A": "<p>The largest tensile stress occurs at a fiber farthest from the neutral axis on the stretched side.</p>",
   "B": "<p>The most compressed fibers are on the opposite outer surface. Their shortening decreases toward the neutral axis.</p>",
   "C": "<p>The elastic bending stress is proportional to distance from the axis. There is no inverse distance that would diverge at the center.</p>"
  }
 },
 "MCQ-19": {
  "answer": "B",
  "page": 12,
  "why": "<p>With <span class=\"fl-inline\">x</span> measured from the clamp and deflection positive toward the load, <span class=\"fl-inline\">YI w''=P(L-x)</span>. Integrate twice with <span class=\"fl-inline\">w(0)=w'(0)=0</span>. This gives <span class=\"fl-inline\">YI w=P(Lx^2/2-x^3/6)</span>. Evaluating at <span class=\"fl-inline\">x=L</span> gives <span class=\"fl-inline\">PL^3/(3YI)</span>.</p>",
  "other": {
   "A": "<p>This expression has units of inverse length and gives the magnitude of the curvature at the clamp. Two integrations are still required.</p>",
   "C": "<p>The factor <span class=\"fl-inline\">YI/L^3</span> measures stiffness. Multiplying the load by stiffness would make a stiffer beam deflect more.</p>",
   "D": "<p>Small-deflection theory is linear in the applied load and depends on the distribution of material in the cross section. Both conditions fail here.</p>"
  }
 },
 "MCQ-20": {
  "answer": "D",
  "page": 12,
  "why": "<p>A slender beam mainly deforms by bending. In Euler–Bernoulli theory each cross section stays plane and perpendicular to the deflected centerline. There is no independent shear angle, so axial strain varies linearly through the thickness.</p>",
  "other": {
   "A": "<p>In short deep beams transverse shear can add significant deflection. The approximation is usually better for slender beams.</p>",
   "B": "<p>A linear elastic beam can bend well below yield. Permanent strain is unnecessary for the assumed kinematics.</p>",
   "C": "<p>In static equilibrium there is no angular acceleration. Rotary inertia cannot supply the bending moment required to balance a static load.</p>"
  }
 },
 "MCQ-21": {
  "answer": "A",
  "page": 13,
  "why": "<p>A pinned column can deflect as <span class=\"fl-inline\">w=C\\sin(\\pi x/L)</span> with zero deflection and end moment at both pins. Substituting <span class=\"fl-inline\">w''=-(\\pi/L)^2w</span> into <span class=\"fl-inline\">YIw''+Pw=0</span> gives <span class=\"fl-inline\">P_{\\rm cr}=\\pi^2YI/L^2</span>. Additional half-waves require higher loads.</p>",
  "other": {
   "B": "<p>This has units of a moment. Balancing the curvature term against the axial load requires two powers of inverse length.</p>",
   "C": "<p>Stiffening the section against bending raises the load needed for instability. Putting the second moment in the denominator predicts the reverse.</p>",
   "D": "<p>Axial rigidity sets force per axial strain. Columns of identical area but different lengths can have very different buckling loads.</p>"
  }
 },
 "MCQ-22": {
  "answer": "D",
  "page": 13,
  "why": "<p>In the first fixed-free buckling mode the distance from the rotation restraint to the free end corresponds to half the equivalent pinned span. The effective length is <span class=\"fl-inline\">2L</span>, so the factor <span class=\"fl-inline\">K_e</span> in the Euler formula is 2.</p>",
  "other": {
   "A": "<p>This value corresponds to a column pinned at both ends. A free tip lacks the lateral restraint supplied by the second pin.</p>",
   "B": "<p>A half-length effective span would give four times the pinned load. The free end instead reduces the critical load.</p>",
   "C": "<p>Zero effective length would predict an unbounded critical load. A cantilever can deflect laterally at a finite compressive load.</p>"
  }
 },
 "MCQ-23": {
  "answer": "A",
  "page": 14,
  "why": "<p>For the first mode of an ideal fixed-fixed column the two internal inflection points lie a quarter of the length from either end. They are separated by <span class=\"fl-inline\">L/2</span>, giving that effective pinned span and <span class=\"fl-inline\">K_e=1/2</span>.</p>",
  "other": {
   "B": "<p>An effective length twice the actual length describes a fixed-free member. Restraining both end rotations raises the critical load.</p>",
   "C": "<p>A unit factor applies to a pinned span. A clamp can also exert an end moment, changing the allowed mode.</p>",
   "D": "<p>A fourfold span would lower the Euler load to one sixteenth of the pinned value. The factor of four for two clamps applies to the increase in load.</p>"
  }
 },
 "MCQ-24": {
  "answer": "D",
  "page": 14,
  "why": "<p>Compare the potential buckling modes about the two principal axes. For the same material and end conditions, <span class=\"fl-inline\">P_{\\rm cr}</span> is proportional to the bending second moment <span class=\"fl-inline\">I</span>. The mode with smaller <span class=\"fl-inline\">I</span> becomes unstable first.</p>",
  "other": {
   "A": "<p>The same area enters both bending directions. Its distribution about each principal axis distinguishes the two stiffnesses.</p>",
   "B": "<p>The polar moment adds the two bending moments of area. Their sum loses the information about which one is smaller.</p>",
   "C": "<p>The onset in this static model follows from bending stiffness and compression. An inertial mass enters the subsequent dynamics.</p>"
  }
 },
 "MCQ-25": {
  "answer": "A",
  "page": 15,
  "why": "<p>Real loads can be slightly eccentric, and a real column may already be crooked. An offset <span class=\"fl-inline\">e</span> gives a bending moment <span class=\"fl-inline\">Pe</span> even before the ideal critical load. Deflection then increases the moment arm, amplifying the initial bend.</p>",
  "other": {
   "B": "<p>A crooked column is already bent at zero applied force. A small additional load acts through that displaced geometry immediately.</p>",
   "C": "<p>Ideal pins release end moments but cannot remove a moment arm introduced by an off-center load.</p>",
   "D": "<p>The bending moment depends on the instantaneous offset. With an eccentric load the line of action has a nonzero lever arm even before further deflection.</p>"
  }
 },
 "MCQ-26": {
  "answer": "C",
  "page": 15,
  "why": "<p>The same force is distributed over twice the area. Substitution gives <span class=\"fl-inline\">\\sigma'=F/(2A)=\\sigma/2</span>. This comparison holds away from the grips, where the stress is approximately uniform.</p>",
  "other": {
   "A": "<p>The force stays fixed, but the area supporting that force changes. Keeping stress constant would require doubling the load as well.</p>",
   "B": "<p>Stress grows with load at fixed area. Increasing the area at fixed load changes stress in the opposite direction.</p>",
   "D": "<p>A fourfold area would be needed to quarter the stress. That would occur on doubling the diameter of a circular bar.</p>"
  }
 },
 "MCQ-27": {
  "answer": "B",
  "page": 16,
  "why": "<p>The new ratio is <span class=\"fl-inline\">2\\Delta L/(2L)=\\Delta L/L</span>, so the strain is unchanged. The absolute extension doubles, and that is exactly what the same strain produces over twice the distance.</p>",
  "other": {
   "A": "<p>Doubling the numerator alone would double the ratio. The original gauge length has also doubled here.</p>",
   "C": "<p>This would be the result for a doubled gauge length with unchanged extension. Both lengths scale in the question.</p>",
   "D": "<p>Multiplying the two lengths would give a factor of four and units of area. Engineering strain is a ratio.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 16,
  "why": "<p>The relation <span class=\"fl-inline\">\\sigma=Y\\varepsilon</span> converts a dimensionless strain to a stress. For example, <span class=\"fl-inline\">Y=200</span> GPa and <span class=\"fl-inline\">\\varepsilon=10^{-3}</span> give <span class=\"fl-inline\">\\sigma=200</span> MPa. A force alone still needs to be divided by area.</p>",
  "other": {
   "A": "<p>Strain reports extension as a fraction of the original length. It carries no pressure units.</p>",
   "C": "<p>Force is measured in newtons. Stress and Young’s modulus are measured in newtons per square metre.</p>",
   "D": "<p>The spring constant has units of force per length. Multiplying it by <span class=\"fl-inline\">L/A</span> recovers the pressure units of the modulus.</p>"
  }
 },
 "MCQ-29": {
  "answer": "D",
  "page": 17,
  "why": "<p>The two equal halves behave like springs in series. Each carries the same force and contributes the original extension. Doubling the extension per unit force halves the stiffness, as <span class=\"fl-inline\">k'=YA/(2L)=k/2</span> predicts.</p>",
  "other": {
   "A": "<p>Adding an identical bar in parallel would double stiffness. Joining the bars end to end increases their total compliance.</p>",
   "B": "<p>Axial compliance is proportional to the length to the first power. A fourfold decrease in stiffness would require four times the length.</p>",
   "C": "<p>The material modulus stays fixed. The end displacement under the same load increases because the gauge length is greater.</p>"
  }
 },
 "MCQ-30": {
  "answer": "C",
  "page": 17,
  "why": "<p>With <span class=\"fl-inline\">\\varepsilon_\\parallel&gt;0</span> and <span class=\"fl-inline\">\\nu&lt;0</span>, the product <span class=\"fl-inline\">-\\nu\\varepsilon_\\parallel</span> is positive. The cross section expands while the length grows. This behavior is possible in materials with a structure that opens out under tension.</p>",
  "other": {
   "A": "<p>Contraction means a negative transverse strain. With positive axial strain the minus sign in the definition would give a positive Poisson ratio.</p>",
   "B": "<p>No lateral strain under a nonzero longitudinal strain corresponds to exactly zero Poisson ratio.</p>",
   "D": "<p>A negative Poisson ratio changes the sign of the lateral response. A stable bar with positive axial stiffness still lengthens under tensile load.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 18,
  "why": "<p>For positive <span class=\"fl-inline\">Y</span>, the denominators of <span class=\"fl-inline\">G=Y/[2(1+\\nu)]</span> and <span class=\"fl-inline\">K=Y/[3(1-2\\nu)]</span> must both be positive. The first requires <span class=\"fl-inline\">\\nu&gt;-1</span> and the second <span class=\"fl-inline\">\\nu&lt;1/2</span>. Together they give <span class=\"fl-inline\">-1&lt;\\nu&lt;1/2</span>.</p>",
  "other": {
   "A": "<p>Stability permits a material to expand sideways in tension. This interval excludes such negative values and admits values that violate bulk stability.</p>",
   "C": "<p>For example, <span class=\"fl-inline\">\\nu=-0.75</span> gives two positive moduli for positive <span class=\"fl-inline\">Y</span>, while <span class=\"fl-inline\">\\nu=0.75</span> gives a negative bulk modulus.</p>",
   "D": "<p>Above one half a positive <span class=\"fl-inline\">Y</span> would make the hydrostatic response unstable. Small compressions must store positive energy.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 19,
  "why": "<p>The denominator <span class=\"fl-inline\">3(1-2\\nu)</span> tends to zero from the positive side, so <span class=\"fl-inline\">K</span> becomes very large. A finite hydrostatic pressure then produces very little volume change. Shear deformation can still occur.</p>",
  "other": {
   "A": "<p>It is the compressibility <span class=\"fl-inline\">1/K</span> that approaches zero. The material offers increasing resistance to a volume change.</p>",
   "B": "<p>The limiting value <span class=\"fl-inline\">Y/3</span> applies to the shear modulus here. The factor <span class=\"fl-inline\">1-2\\nu</span> in the bulk relation vanishes.</p>",
   "D": "<p>Throughout the approach from below, both <span class=\"fl-inline\">Y</span> and <span class=\"fl-inline\">1-2\\nu</span> remain positive. Their ratio cannot change sign.</p>"
  }
 },
 "MCQ-33": {
  "answer": "C",
  "page": 19,
  "why": "<p>At fixed <span class=\"fl-inline\">Y</span>, increasing <span class=\"fl-inline\">\\nu</span> increases the denominator in <span class=\"fl-inline\">G=Y/[2(1+\\nu)]</span>. The same shear stress now produces a larger angular distortion, so the shear modulus is smaller.</p>",
  "other": {
   "A": "<p>Increasing <span class=\"fl-inline\">\\nu</span> at fixed <span class=\"fl-inline\">Y</span> increases the shear strain per unit shear stress. Higher compliance means lower stiffness.</p>",
   "B": "<p>Keeping <span class=\"fl-inline\">G</span> fixed as the ratio changes would require a corresponding change in <span class=\"fl-inline\">Y=2G(1+\\nu)</span>.</p>",
   "D": "<p>The denominator approaches three at this upper limit. The divergent quantity at fixed <span class=\"fl-inline\">Y</span> is the bulk modulus.</p>"
  }
 },
 "MCQ-34": {
  "answer": "D",
  "page": 20,
  "why": "<p>By definition <span class=\"fl-inline\">K=-p/(\\Delta V/V)</span> for a small uniform pressure increase from zero. The minus sign makes <span class=\"fl-inline\">K</span> positive because positive pressure reduces volume. Shear modulus governs a change of shape at fixed volume.</p>",
  "other": {
   "A": "<p>An axial test with free sides measures <span class=\"fl-inline\">Y</span>. Converting that result to the volume change under three equal normal stresses also requires the lateral response.</p>",
   "B": "<p>Uniform compression preserves the shape of an isotropic material element. Two materials can have the same shear modulus but different compressibilities.</p>",
   "C": "<p>Torsional stiffness depends on the length and polar moment of a member. A local pressure–volume law needs no shaft geometry.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 20,
  "why": "<p>A longitudinal plane wave changes the separation of planes normal to its travel direction while leaving the in-plane distances unchanged. Its speed is <span class=\"fl-inline\">\\sqrt{(K+4G/3)/\\rho}</span>. A thin rod with free lateral surfaces can instead contract or expand sideways.</p>",
  "other": {
   "B": "<p>Particle motion is perpendicular to the propagation direction. The restoring stress is shear and uses <span class=\"fl-inline\">G</span>.</p>",
   "C": "<p>Twisting a circular cross section produces tangential displacements and shear strains. The relevant stiffness contains the polar area moment and <span class=\"fl-inline\">G</span>.</p>",
   "D": "<p>A beam in flexure stretches some fibers and compresses others. Its dispersion involves <span class=\"fl-inline\">YI</span> and the mass per length.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 21,
  "why": "<p>Rearranging the torque relation gives <span class=\"fl-inline\">\\phi=TL/(GJ_p)</span>. Twice the shear modulus means half the strain at a given shear stress, so the twist angle halves.</p>",
  "other": {
   "A": "<p>At fixed twist a stiffer shaft would need twice the torque. The question fixes the torque, so the twist decreases.</p>",
   "C": "<p>A factor of four would require quadrupling <span class=\"fl-inline\">G</span> at the same geometry. The angle depends on its inverse first power.</p>",
   "D": "<p>The same torque gives the same stress distribution in this shaft. The shear strain associated with that stress changes when <span class=\"fl-inline\">G</span> changes.</p>"
  }
 },
 "MCQ-37": {
  "answer": "A",
  "page": 21,
  "why": "<p>Its area grows by four and the squared lever arm of each corresponding area element also grows by four. The product gives a factor of sixteen, in agreement with <span class=\"fl-inline\">J_p(2a)/J_p(a)=2^4</span>.</p>",
  "other": {
   "B": "<p>A factor of two describes linear dimensions such as the circumference. The integral for the polar moment includes both an area and a squared distance.</p>",
   "C": "<p>The area alone grows by four. Each area element also moves twice as far from the axis in the scaled cross section.</p>",
   "D": "<p>A cubic dependence would arise from weighting area by just one power of radius. In torsion one factor comes from the shear strain and one from the moment arm.</p>"
  }
 },
 "MCQ-38": {
  "answer": "B",
  "page": 22,
  "why": "<p>For a given applied torque <span class=\"fl-inline\">T</span>, <span class=\"fl-inline\">\\tau=Tr/J_p</span>. The denominator is fixed by the whole section and the lever arm is greatest at the outer surface, so that is where <span class=\"fl-inline\">|\\tau|</span> is largest.</p>",
  "other": {
   "A": "<p>A point at zero radius has zero tangential displacement under twist. In the circular shaft the torsional stress vanishes there.</p>",
   "C": "<p>At half the radius the shear stress reaches half its outer value. The stress keeps rising beyond that point.</p>",
   "D": "<p>The twist per length is common across the section. Shear strain multiplies that twist rate by the local radius.</p>"
  }
 },
 "MCQ-39": {
  "answer": "C",
  "page": 23,
  "why": "<p>More mass must accelerate for the same shear restoring force. Since speed varies as <span class=\"fl-inline\">\\rho^{-1/2}</span>, increasing the density to <span class=\"fl-inline\">4\\rho</span> multiplies the speed by <span class=\"fl-inline\">1/\\sqrt4=1/2</span>.</p>",
  "other": {
   "A": "<p>A heavier medium needs more time to respond to the same restoring force. Doubling the speed would require a fourfold reduction in density.</p>",
   "B": "<p>The square of the speed falls by four. The speed takes the square root of that ratio.</p>",
   "D": "<p>This treats inertia as a direct multiplier of speed. At fixed stiffness a larger density reduces the acceleration of a given displacement pattern.</p>"
  }
 },
 "MCQ-40": {
  "answer": "A",
  "page": 23,
  "why": "<p>Compressional P waves use the larger longitudinal modulus. With a comparable propagation distance, their higher speed gives the shorter travel time. S waves involve transverse shear and arrive later.</p>",
  "other": {
   "B": "<p>The shear wave uses only the shear stiffness. Its smaller speed gives a longer time to traverse the same distance.</p>",
   "C": "<p>The density is common to both speeds, but compression and shear involve different restoring stresses.</p>",
   "D": "<p>In the linear wave equations amplitude can be scaled without changing the propagation speed. Polarization identifies different elastic modes.</p>"
  }
 },
 "MCQ-41": {
  "answer": "D",
  "page": 24,
  "why": "<p>For fixed <span class=\"fl-inline\">Y</span> and total area, increase <span class=\"fl-inline\">I=\\int y^2dA</span> by placing more area far from the neutral axis. Doubling the distance of one area element quadruples its contribution. This is the role of an I-beam's flanges.</p>",
  "other": {
   "A": "<p>Material close to the neutral axis has both a small axial strain and a short moment arm. It adds little bending stiffness.</p>",
   "B": "<p>Shortening a beam changes its end displacement under load. The local moment needed for unit curvature stays fixed at the same <span class=\"fl-inline\">YI</span>.</p>",
   "C": "<p>Sliding lets each layer bend about its own neutral axis. Losing the separation between the load-carrying fibers of the combined section reduces stiffness.</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 24,
  "why": "<p>In <span class=\"fl-inline\">I=\\int y^2\\,dA</span>, the squared distance and area element each have dimensions of length squared. The result has dimensions of length to the fourth power, such as <span class=\"fl-inline\">\\mathrm{m^4}</span>. A mass moment of inertia has different units.</p>",
  "other": {
   "A": "<p>The area element alone has dimensions of length squared. The distance weighting contributes another factor with the same dimensions.</p>",
   "B": "<p>This is the unit of a first area moment, which includes a single power of distance.</p>",
   "D": "<p>Weighting mass by squared distance produces rotational inertia. Here the measure in the integral is area.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 25,
  "why": "<p>For a given moment the magnitude is <span class=\"fl-inline\">|M_b y|/I</span>. The farthest fibers have the largest <span class=\"fl-inline\">|y|</span>, hence the greatest stress magnitude. The two sides differ in sign because one is stretched and the other compressed.</p>",
  "other": {
   "B": "<p>At the neutral axis the fibers keep their original length. Their axial stress from pure bending vanishes.</p>",
   "C": "<p>In a homogeneous section with pure bending and no axial resultant, the centroid lies on the neutral axis. It marks a zero of the bending stress.</p>",
   "D": "<p>Uniform axial stress would give an axial resultant and no moment about the centroid. Pure bending needs tension on one side and compression on the other.</p>"
  }
 },
 "MCQ-44": {
  "answer": "B",
  "page": 26,
  "why": "<p>The bending moment grows with the lever arm, and integrating curvature twice adds two further powers of length. Thus <span class=\"fl-inline\">w_{\\rm tip}\\propto L^3</span>. Doubling <span class=\"fl-inline\">L</span> multiplies the small deflection by <span class=\"fl-inline\">2^3=8</span>.</p>",
  "other": {
   "A": "<p>The moment at the clamp doubles, but the curvature acts over a longer distance as well. The tip displacement contains both effects.</p>",
   "C": "<p>The tip rotation scales as length squared. One further integration is needed to find displacement.</p>",
   "D": "<p>The inverse cube determines the stiffness. At fixed load the displacement scales with its reciprocal.</p>"
  }
 },
 "MCQ-45": {
  "answer": "A",
  "page": 26,
  "why": "<p>Timoshenko theory lets the section rotate independently of the centerline slope. Their difference represents shear strain. This supplies the additional compliance omitted in the slender Euler–Bernoulli approximation.</p>",
  "other": {
   "B": "<p>This model keeps sections perpendicular to the deflected axis. The shear contribution specified in the question would be omitted.</p>",
   "C": "<p>An axially loaded bar model treats stretching or shortening along the member. It omits the cross-sectional rotation and shear required here.</p>",
   "D": "<p>An Euler load predicts an ideal instability under compression. It does not calculate transverse deflection including shear strain.</p>"
  }
 },
 "MCQ-46": {
  "answer": "B",
  "page": 27,
  "why": "<p>The squared length appears in the denominator. With the same supports, <span class=\"fl-inline\">P'_{\\rm cr}/P_{\\rm cr}=L^2/(2L)^2=1/4</span>. A long column can therefore buckle at a much lower stress than a short one.</p>",
  "other": {
   "A": "<p>Greater length gives a more gradual bending mode with smaller curvature at a fixed lateral amplitude. The threshold falls.</p>",
   "C": "<p>An inverse first power would give this ratio. The curvature of the first mode involves two derivatives along the column.</p>",
   "D": "<p>An inverse cube describes the lateral stiffness of a cantilever under a point load. A critical axial force follows a different length law.</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 27,
  "why": "<p>Replace <span class=\"fl-inline\">L</span> by <span class=\"fl-inline\">2L</span> in the pinned formula. The critical load is <span class=\"fl-inline\">\\pi^2YI/(2L)^2</span>, one quarter of the pinned value. The unsupported end can move laterally and rotate, reducing stability.</p>",
  "other": {
   "A": "<p>The constraints select different mode shapes and wave numbers. Matching the physical length alone does not match the effective length.</p>",
   "C": "<p>Releasing the second end allows lateral displacement there. The lowest mode has smaller curvature and requires less axial load.</p>",
   "D": "<p>Doubling the effective length halves the wave number. Since the load depends on its square, the reduction is greater than a factor of two.</p>"
  }
 },
 "MCQ-48": {
  "answer": "C",
  "page": 28,
  "why": "<p>Rotation is restrained at both ends. The effective span is halved, so the critical load is multiplied by <span class=\"fl-inline\">(L/(L/2))^2=4</span>. Partial restraint would give a smaller increase.</p>",
  "other": {
   "A": "<p>This would be the result of doubling the effective length. Two ideal clamps shorten that length.</p>",
   "B": "<p>The wave number doubles, but the load is proportional to the square of the wave number.</p>",
   "D": "<p>A pin allows an end rotation and a clamp forbids it. This difference remains even when the physical dimensions match.</p>"
  }
 },
 "MCQ-49": {
  "answer": "B",
  "page": 29,
  "why": "<p>A brace can force a node in a would-be long buckling mode. With an ideal midpoint brace in a pinned column, the effective length in that direction halves and the load for that mode quadruples. Check the unbraced direction separately.</p>",
  "other": {
   "A": "<p>A restraint that blocks an existing lateral mode forces the column to bend over a shorter span in that direction.</p>",
   "C": "<p>A brace changes the boundary constraints. The stress–strain law of the original column material remains the same.</p>",
   "D": "<p>A displacement normal to the braced direction may still be free. A mode in that plane can become the first instability.</p>"
  }
 },
 "MCQ-50": {
  "answer": "A",
  "page": 29,
  "why": "<p>Reducing <span class=\"fl-inline\">L</span> raises the Euler prediction as <span class=\"fl-inline\">1/L^2</span>. For a short column the stress <span class=\"fl-inline\">P/A</span> can reach the material's yield or crushing strength before elastic buckling occurs. The elastic stability formula then ceases to set the first limit.</p>",
  "other": {
   "B": "<p>Shortening the effective span at fixed rigidity raises the elastic buckling threshold. A material strength limit can then intervene.</p>",
   "C": "<p>The second moment depends on geometry. Applying a small axial load to a finite section does not collapse its area onto a line.</p>",
   "D": "<p>A static compressive test can reach a material strength limit without a periodic excitation. Resonance would require dynamical information.</p>"
  }
 },
 "FRQ-01": {
  "page": 30,
  "why": "<p><b>(a)</b> Take a straight bar of initial length <span class=\"fl-inline\">L</span>, constant area <span class=\"fl-inline\">A</span>, free sides and a centered tension <span class=\"fl-inline\">F&gt;0</span> at each end. Far from the grips the normal stress is <span class=\"fl-inline\">F/A</span> and the small axial strain is <span class=\"fl-inline\">\\Delta L/L</span>.</p><p><b>(b)</b> Hooke's law equates stress to Young's modulus times strain. Solve once for the displacement and again for the stiffness.</p><span class=\"fl-display\">\\frac F A=Y\\frac{\\Delta L}{L},\\qquad\\Delta L=\\frac{FL}{YA},\\qquad k=\\frac{YA}{L}.</span><p><b>(c)</b> Since <span class=\"fl-inline\">YA</span> has force units, the extension is a length and <span class=\"fl-inline\">k</span> has units N/m. Doubling <span class=\"fl-inline\">L</span> doubles the extension at fixed force. A gradual loading stores <span class=\"fl-inline\">F\\Delta L/2</span>.</p><p><b>(d)</b> For a stepped bar with no intermediate forces, the same force crosses every segment. Sum the extensions <span class=\"fl-inline\">FL_i/(Y_i A_i)</span>. Abrupt changes in section can concentrate stress locally, so check near the steps separately.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-02": {
  "page": 31,
  "why": "<p><b>(a)</b> Use small centered tension with free sides and compare bars of the same alloy in the same material condition. Young's modulus measures elastic response. Strength sets a stress limit for yielding or fracture. Stiffness describes the complete specimen.</p><p><b>(b)</b> For bar <span class=\"fl-inline\">i</span>, <span class=\"fl-inline\">\\sigma_i=F/A_i</span> and <span class=\"fl-inline\">\\Delta L_i=FL_i/(YA_i)</span>. Thus <span class=\"fl-inline\">k_i=YA_i/L_i</span>. Dividing the two results removes the common material property.</p><span class=\"fl-display\">\\frac{k_2}{k_1}=\\frac{A_2L_1}{A_1L_2},\\qquad\\frac{\\sigma_2}{\\sigma_1}=\\frac{A_1}{A_2}.</span><p><b>(c)</b> If bar 2 has twice the area and half the length, it is four times as stiff and carries half the stress at the same load. Both bars still have the same <span class=\"fl-inline\">Y</span> in pascals.</p><p><b>(d)</b> A notch can raise peak stress well above the nominal <span class=\"fl-inline\">F/A</span>. A local strain gauge or the position where yielding first appears can reveal the concentration.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-03": {
  "page": 32,
  "why": "<p><b>(a)</b> Let the axial strain be <span class=\"fl-inline\">\\varepsilon&gt;0</span> in tension with both transverse faces free. Each transverse strain is <span class=\"fl-inline\">-\\nu\\varepsilon</span> for a homogeneous isotropic solid.</p><p><b>(b)</b> The new volume is the product of three changed lengths. Divide by the original volume and drop terms of second and higher order.</p><span class=\"fl-display\">\\frac{V'}V=(1+\\varepsilon)(1-\\nu\\varepsilon)^2\\simeq1+(1-2\\nu)\\varepsilon.</span><p><b>(c)</b> Thus <span class=\"fl-inline\">\\Delta V/V\\simeq(1-2\\nu)\\varepsilon</span> is dimensionless. For <span class=\"fl-inline\">\\nu=0.30</span> and strain 0.001 the predicted fractional increase is 0.0004. In the incompressible limit <span class=\"fl-inline\">\\nu\\to1/2</span> the first-order change vanishes.</p><p><b>(d)</b> Negative <span class=\"fl-inline\">\\nu</span> gives expansion in all three directions under tension. Measure the width along with the extension to distinguish this from ordinary transverse contraction. The linear expansion loses accuracy for large strains.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-04": {
  "page": 33,
  "why": "<p><b>(a)</b> Use a free isotropic cube under a uniform positive external pressure <span class=\"fl-inline\">p</span>. In a tension-positive stress convention all three normal stresses are <span class=\"fl-inline\">-p</span> and shear stresses vanish.</p><p><b>(b)</b> Superpose the direct compression along <span class=\"fl-inline\">x</span> with Poisson expansions induced by the other two stresses. The same calculation holds on the other axes.</p><span class=\"fl-display\">\\begin{aligned}\\varepsilon_x&amp;=\\frac{-p+\\nu p+\\nu p}{Y},\\\\ \\frac{\\Delta V}{V}&amp;\\simeq3\\varepsilon_x=-\\frac{3p(1-2\\nu)}Y.\\end{aligned}</span><p><b>(c)</b> Defining <span class=\"fl-inline\">K=-p/(\\Delta V/V)</span> gives <span class=\"fl-inline\">K=Y/[3(1-2\\nu)]</span>. Both moduli are in pascals. The negative fractional volume change and positive stored energy density <span class=\"fl-inline\">p^2/(2K)</span> check the signs.</p><p><b>(d)</b> In an anisotropic crystal equal pressure may produce unequal axial strains. Measure three edge changes and add them to first order. A single directional modulus and Poisson ratio may no longer suffice.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-05": {
  "page": 34,
  "why": "<p><b>(a)</b> Apply equal complementary shear stresses <span class=\"fl-inline\">\\tau</span> on perpendicular faces so the cube has no resultant torque. Define engineering shear <span class=\"fl-inline\">\\gamma</span> as the small decrease of an initially right angle. Assume linear isotropic elasticity.</p><p><b>(b)</b> Axes turned through <span class=\"fl-inline\">45^\\circ</span> see principal stresses <span class=\"fl-inline\">+\\tau</span> and <span class=\"fl-inline\">-\\tau</span>. Their strains are equal and opposite, with magnitude <span class=\"fl-inline\">(1+\\nu)\\tau/Y</span>. Engineering shear equals the difference of these principal strains.</p><span class=\"fl-display\">\\gamma=\\frac{2(1+\\nu)\\tau}{Y},\\qquad G=\\frac{\\tau}{\\gamma}=\\frac{Y}{2(1+\\nu)}.</span><p><b>(c)</b> The strain is dimensionless. Stored energy per volume is <span class=\"fl-inline\">\\tau\\gamma/2=G\\gamma^2/2</span>, so stability requires <span class=\"fl-inline\">G&gt;0</span> and, for positive <span class=\"fl-inline\">Y</span>, <span class=\"fl-inline\">\\nu&gt;-1</span>.</p><p><b>(d)</b> If a measurement reports the tensor component <span class=\"fl-inline\">\\varepsilon_{xy}</span>, use <span class=\"fl-inline\">\\gamma=2\\varepsilon_{xy}</span>. Dividing stress directly by that component would overestimate the shear modulus by a factor of two.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-06": {
  "page": 35,
  "why": "<p><b>(a)</b> Take the compression axis as <span class=\"fl-inline\">z</span>, choose tension positive and set <span class=\"fl-inline\">\\sigma_z&lt;0</span>. Symmetric confinement requires equal transverse stresses <span class=\"fl-inline\">s</span> and zero transverse strains. Use small isotropic strains away from contact edges.</p><p><b>(b)</b> Substitution in the three-dimensional compliance law gives</p><span class=\"fl-display\">0=Y\\varepsilon_x=(1-\\nu)s-\\nu\\sigma_z,\\qquad Y\\varepsilon_z=\\sigma_z-2\\nu s.</span><p>Eliminate <span class=\"fl-inline\">s=\\nu\\sigma_z/(1-\\nu)</span> to obtain</p><span class=\"fl-display\">M_L=\\frac{\\sigma_z}{\\varepsilon_z}=\\frac{Y(1-\\nu)}{(1+\\nu)(1-2\\nu)}.</span><p><b>(c)</b> The ratio has pressure units. For <span class=\"fl-inline\">\\nu=0.30</span> it gives about <span class=\"fl-inline\">1.35Y</span>. The inward lateral stresses partly oppose the axial compression through the Poisson response. At <span class=\"fl-inline\">\\nu=0</span> the extra stiffness disappears.</p><p><b>(d)</b> As <span class=\"fl-inline\">\\nu</span> approaches one half, perfect confinement prevents the volume-preserving lateral expansion and <span class=\"fl-inline\">M_L</span> grows very large. Any finite flexibility of the sleeve then strongly affects the result.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-07": {
  "page": 36,
  "why": "<p><b>(a)</b> For a long uniform circular shaft, measure the relative angle <span class=\"fl-inline\">\\phi</span> between the ends in radians. Assume small shear and a constant twist per length. An element at radius <span class=\"fl-inline\">r</span> moves through <span class=\"fl-inline\">r\\phi</span>, giving <span class=\"fl-inline\">\\gamma=r\\phi/L</span> and <span class=\"fl-inline\">\\tau=G\\gamma</span>.</p><p><b>(b)</b> A ring supplies torque <span class=\"fl-inline\">r\\tau\\,dA</span> with <span class=\"fl-inline\">dA=2\\pi r\\,dr</span>. Sum the rings.</p><span class=\"fl-display\">T=\\frac{G\\phi}L\\int_0^a 2\\pi r^3\\,dr=\\frac{G\\pi a^4}{2L}\\phi.</span><p><b>(c)</b> The factor <span class=\"fl-inline\">G a^4/L</span> has torque units. The shear stress rises linearly from zero on the axis to <span class=\"fl-inline\">Ga\\phi/L</span> at the outside. Reversing the twist reverses the torque.</p><p><b>(d)</b> A hollow shaft removes the inner rings. The polar moment is <span class=\"fl-inline\">J_p=\\pi(a_o^4-a_i^4)/2</span>, so the same torque gives a greater angle. The surface can reach the shear yield stress first.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-08": {
  "page": 37,
  "why": "<p><b>(a)</b> Twist the bar slowly from zero, with no slipping at the ends. The applied torque just balances the elastic restoring torque. Work in a small angular increment is <span class=\"fl-inline\">dU=T\\,d\\phi</span>.</p><p><b>(b)</b> Write <span class=\"fl-inline\">T=k_\\phi\\phi</span> with <span class=\"fl-inline\">k_\\phi=GJ_p/L</span> and integrate over the loading path.</p><span class=\"fl-display\">U=\\int_0^\\phi k_\\phi\\theta\\,d\\theta=\\frac{T\\phi}{2}=\\frac{T^2L}{2GJ_p}.</span><p><b>(c)</b> The result is in joules because radians are dimensionless. Doubling the final twist quadruples the energy. Reversing the direction of the entire loading leaves the energy positive because torque and angle both reverse.</p><p><b>(d)</b> If the outer layers yield, unloading can leave a residual twist. Measure both loading and unloading curves. The returned work is the unloading area, and the area of a closed hysteresis cycle measures dissipation.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-09": {
  "page": 38,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">\\phi(z,t)</span> measure positive rotation about a uniform circular shaft. A slice of thickness <span class=\"fl-inline\">dz</span> has rotational inertia <span class=\"fl-inline\">\\rho J_p\\,dz</span>. The net torque on it is <span class=\"fl-inline\">\\partial_z T\\,dz</span>.</p><p><b>(b)</b> The local twist per length gives <span class=\"fl-inline\">T=GJ_p\\partial_z\\phi</span>. Angular momentum balance gives</p><span class=\"fl-display\">\\rho J_p\\partial_t^2\\phi=\\partial_z(GJ_p\\partial_z\\phi).</span><p>For constant parameters, cancel <span class=\"fl-inline\">J_p</span> to find <span class=\"fl-inline\">\\partial_t^2\\phi=(G/\\rho)\\partial_z^2\\phi</span>.</p><p><b>(c)</b> The speed is <span class=\"fl-inline\">\\sqrt{G/\\rho}</span> in m/s because <span class=\"fl-inline\">G/\\rho</span> has units of speed squared. For a thicker uniform shaft the restoring torque and inertia increase by the same factor.</p><p><b>(d)</b> Across a change in radius, match angle and torque. The jump in <span class=\"fl-inline\">J_p</span> can reflect a pulse even when the two materials and wave speeds agree.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-10": {
  "page": 39,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">c_s</span> and <span class=\"fl-inline\">c_p</span> be the shear and compressional speeds through the same homogeneous isotropic bulk material of density <span class=\"fl-inline\">\\rho</span>. A longitudinal plane wave uses the laterally constrained modulus <span class=\"fl-inline\">K+4G/3</span>.</p><p><b>(b)</b> The two measurements give the moduli separately.</p><span class=\"fl-display\">G=\\rho c_s^2,\\qquad K=\\rho\\left(c_p^2-\\frac43c_s^2\\right).</span><p>Eliminating the elastic constants in the isotropic relations gives</p><span class=\"fl-display\">Y=\\frac{9KG}{3K+G},\\qquad \\nu=\\frac{3K-2G}{2(3K+G)}.</span><p><b>(c)</b> Density times speed squared gives pascals. Both <span class=\"fl-inline\">G</span> and <span class=\"fl-inline\">K</span> must be positive, requiring <span class=\"fl-inline\">c_p^2&gt;4c_s^2/3</span>. For example <span class=\"fl-inline\">c_p=2c_s</span> gives <span class=\"fl-inline\">K=8G/3</span> and <span class=\"fl-inline\">\\nu=1/3</span>.</p><p><b>(d)</b> Different paths in a layered medium can sample different materials. In an anisotropic crystal speeds also depend on direction. Compare arrivals along more than one axis before interpreting the fitted moduli.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-11": {
  "page": 40,
  "why": "<p><b>(a)</b> Take a slender, homogeneous, initially straight beam in pure bending. Plane sections stay plane and perpendicular to the centerline. Let <span class=\"fl-inline\">y</span> point toward the compressed side for curvature <span class=\"fl-inline\">\\kappa&gt;0</span>.</p><p><b>(b)</b> An arc of angle <span class=\"fl-inline\">d\\theta</span> at radius <span class=\"fl-inline\">R-y</span> is shorter than the neutral arc <span class=\"fl-inline\">R\\,d\\theta</span> by <span class=\"fl-inline\">y\\,d\\theta</span>. Thus <span class=\"fl-inline\">\\varepsilon_x=-y/R=-y\\kappa</span>. With <span class=\"fl-inline\">\\sigma_x=Y\\varepsilon_x</span>, the signed internal moment is</p><span class=\"fl-display\">\\int_A y\\sigma_x\\,dA=-Y\\kappa\\int_A y^2\\,dA=-YI\\kappa.</span><p><b>(c)</b> The applied balancing moment has magnitude <span class=\"fl-inline\">YI|\\kappa|</span> in N m. Zero axial resultant requires <span class=\"fl-inline\">\\int_A y\\,dA=0</span>, placing the neutral axis at the centroid.</p><p><b>(d)</b> For bonded layers with different moduli, solve <span class=\"fl-inline\">\\int_A Y(y)y\\,dA=0</span> for the new neutral axis and use <span class=\"fl-inline\">\\int_A Y(y)y^2\\,dA</span> for the rigidity. Slip between layers invalidates the common strain profile.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-12": {
  "page": 41,
  "why": "<p><b>(a)</b> Measure <span class=\"fl-inline\">x</span> from the clamp and take downward displacement <span class=\"fl-inline\">w</span> positive. A cut at <span class=\"fl-inline\">x</span> must balance the end load acting with lever arm <span class=\"fl-inline\">L-x</span>. For a slender uniform beam of small slope, <span class=\"fl-inline\">YI w''=P(L-x)</span> in this convention.</p><p><b>(b)</b> The clamp fixes both slope and displacement. Integrate twice, using <span class=\"fl-inline\">w'(0)=w(0)=0</span>.</p><span class=\"fl-display\">\\begin{aligned}YI w'&amp;=P(Lx-x^2/2),\\\\YI w&amp;=P(Lx^2/2-x^3/6).\\end{aligned}</span><p><b>(c)</b> The tip displacement is <span class=\"fl-inline\">PL^3/(3YI)</span> in meters. The internal moment magnitude falls from <span class=\"fl-inline\">PL</span> at the clamp to zero at the free end. The tip slope is <span class=\"fl-inline\">PL^2/(2YI)</span>, which must stay small.</p><p><b>(d)</b> A uniform additional load <span class=\"fl-inline\">q</span> per length contributes <span class=\"fl-inline\">q(L-x)^2/2</span> to the moment. Two integrations give an additional tip deflection <span class=\"fl-inline\">qL^4/(8YI)</span>. A deep beam can also require a shear correction.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-13": {
  "page": 42,
  "why": "<p><b>(a)</b> Compare the same homogeneous material and cross-sectional area, with both beams bending about the intended centroidal axis. The elastic moment for a given curvature is proportional to <span class=\"fl-inline\">I=\\int y^2\\,dA</span>.</p><p><b>(b)</b> If most area <span class=\"fl-inline\">A</span> lies in two thin flanges at <span class=\"fl-inline\">y=\\pm d</span>, the flange contribution is approximately <span class=\"fl-inline\">Ad^2</span>. Moving them to <span class=\"fl-inline\">\\pm2d</span> at fixed area raises this contribution to <span class=\"fl-inline\">4Ad^2</span>.</p><p><b>(c)</b> With web effects neglected, curvature <span class=\"fl-inline\">M/(YI)</span> falls by a factor of four for the same moment. Even with the extreme-fiber distance doubled, the extreme stress <span class=\"fl-inline\">|M|d/I</span> is halved. The second moment has units of length to the fourth power.</p><p><b>(d)</b> A very thin web may buckle or fail to carry the transverse shear needed to keep the flanges working together. Check the local plate stability and the unbraced length before relying on the ideal bending advantage.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-14": {
  "page": 43,
  "why": "<p><b>(a)</b> For a short, deep beam, shear deformation can contribute substantially to the measured deflection. As a specific comparison take a cantilever of length <span class=\"fl-inline\">L</span> under a tip force <span class=\"fl-inline\">P</span>, within linear elasticity.</p><p><b>(b)</b> The constant shear force is <span class=\"fl-inline\">P</span>. Write the effective shear area as <span class=\"fl-inline\">\\chi A</span>, with <span class=\"fl-inline\">\\chi</span> a dimensionless shape factor. The shear strain <span class=\"fl-inline\">P/(\\chi GA)</span> contributes an extra deflection over the span.</p><span class=\"fl-display\">w(L)\\simeq\\frac{PL^3}{3YI}+\\frac{PL}{\\chi GA}.</span><p><b>(c)</b> Each term has units of length. Their shear-to-bending ratio is <span class=\"fl-inline\">3YI/(\\chi GA L^2)</span>. It increases at small span-to-depth ratio or low <span class=\"fl-inline\">G</span>. A plot of compliance against length can separate linear and cubic contributions.</p><p><b>(d)</b> At higher vibration frequencies the rotational inertia of a cross section also matters. Timoshenko theory allows independent section rotation and shear, improving the description when slender-beam assumptions fail.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-15": {
  "page": 44,
  "why": "<p><b>(a)</b> A straight elastic column is pinned at <span class=\"fl-inline\">x=0,L</span>. Under centered compression <span class=\"fl-inline\">P&gt;0</span> a small lateral displacement <span class=\"fl-inline\">w</span> gives a bending moment of magnitude <span class=\"fl-inline\">Pw</span>. Balance it against the restoring moment to get <span class=\"fl-inline\">YI w''+Pw=0</span>.</p><p><b>(b)</b> Write <span class=\"fl-inline\">k^2=P/(YI)</span>. The general solution is <span class=\"fl-inline\">w=C\\sin(kx)+D\\cos(kx)</span>. The first pin sets <span class=\"fl-inline\">D=0</span>. The second permits <span class=\"fl-inline\">C\\ne0</span> only if <span class=\"fl-inline\">\\sin(kL)=0</span>.</p><span class=\"fl-display\">kL=n\\pi,\\qquad P_n=\\frac{n^2\\pi^2YI}{L^2},\\quad n=1,2,\\ldots</span><p><b>(c)</b> The first mode has one half-wave and critical force <span class=\"fl-inline\">\\pi^2YI/L^2</span> in newtons. Its curvature vanishes at both ends, consistent with free rotation at a pin.</p><p><b>(d)</b> A lateral brace at the midpoint can exclude this mode in its restrained direction. The next admitted sine has <span class=\"fl-inline\">n=2</span> and four times the load. Check for a competing unbraced direction.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-16": {
  "page": 45,
  "why": "<p><b>(a)</b> Compare ideal straight columns with identical <span class=\"fl-inline\">Y,I,L</span> and centered compression. The end restraints change which deflected shapes are possible. Define <span class=\"fl-inline\">L_{\\rm eff}=K_eL</span> as the pinned length with the same first buckling load.</p><p><b>(b)</b> The Euler relation then gives</p><span class=\"fl-display\">P_{\\rm cr}=\\frac{\\pi^2YI}{(K_eL)^2},\\qquad\\frac{P_{\\rm cr}}{P_{\\rm pinned}}=\\frac1{K_e^2}.</span><p>The pinned-pinned half-wave has <span class=\"fl-inline\">K_e=1</span>. A fixed-free column corresponds to a half of that effective span, so <span class=\"fl-inline\">K_e=2</span>. Two fixed ends place inflection points <span class=\"fl-inline\">L/2</span> apart, giving <span class=\"fl-inline\">K_e=1/2</span>. For a fixed-pinned column the first nonzero root of <span class=\"fl-inline\">\\tan u=u</span> is about 4.493, giving <span class=\"fl-inline\">K_e=\\pi/u\\simeq0.699</span>.</p><p><b>(c)</b> The load ratios in the listed order are <span class=\"fl-inline\">1,0.25,4,2.05</span> approximately. The factors are dimensionless. Rotation and lateral restraints raise the ideal critical load.</p><p><b>(d)</b> A flexible connection may provide partial rotational restraint. Model its moment versus angle or measure that relation. Assuming perfect fixity can overestimate resistance to buckling.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-17": {
  "page": 46,
  "why": "<p><b>(a)</b> Use a rectangular section of width <span class=\"fl-inline\">b</span> and height <span class=\"fl-inline\">h</span> with the same elastic end restraints in both directions. Buckling can bend the column about either centroidal axis.</p><p><b>(b)</b> For bending about the horizontal axis integrate <span class=\"fl-inline\">y^2b\\,dy</span> from <span class=\"fl-inline\">-h/2</span> to <span class=\"fl-inline\">h/2</span>. Interchanging the dimensions gives the other result.</p><span class=\"fl-display\">I_x=\\frac{bh^3}{12},\\qquad I_y=\\frac{hb^3}{12},\\qquad\\frac{I_x}{I_y}=\\left(\\frac hb\\right)^2.</span><p><b>(c)</b> With <span class=\"fl-inline\">h=2b</span>, <span class=\"fl-inline\">I_x=4I_y</span>. The lower load is therefore <span class=\"fl-inline\">\\pi^2YI_y/(K_eL)^2</span>. Bending about the vertical axis displaces the column across the smaller dimension. Both predicted loads have force units.</p><p><b>(d)</b> An ideal midpoint brace in the weak direction halves its effective length for a pinned column. That raises its critical load fourfold. More bracing in that direction can leave the other mode controlling the load.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-18": {
  "page": 47,
  "why": "<p><b>(a)</b> Take a pinned column whose stress-free shape is <span class=\"fl-inline\">w_0=a_0\\sin(\\pi x/L)</span>. Let <span class=\"fl-inline\">w=a\\sin(\\pi x/L)</span> be the total deflected shape under centered compression. The elastic restoring moment depends on the change of curvature.</p><p><b>(b)</b> Linear equilibrium gives <span class=\"fl-inline\">YI(w''-w_0'')+Pw=0</span>. Substitute the two sines and cancel the common spatial dependence.</p><span class=\"fl-display\">P_{\\rm cr}(a-a_0)=Pa,\\qquad a=\\frac{a_0}{1-P/P_{\\rm cr}}.</span><p><b>(c)</b> At zero load <span class=\"fl-inline\">a=a_0</span>. At <span class=\"fl-inline\">0.80P_{\\rm cr}</span> the amplitude is <span class=\"fl-inline\">5a_0</span>. The compression acting through the deflection gives extra bending, so a real column can deflect well before the ideal bifurcation.</p><p><b>(d)</b> The predicted divergence signals loss of the small-slope approximation. Yielding or large rotations can intervene. Recording deflections at several subcritical loads tests whether one initial mode accounts for the response.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-19": {
  "page": 48,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">A</span> be the area, <span class=\"fl-inline\">I</span> the smaller applicable second moment, <span class=\"fl-inline\">K_eL</span> the effective length and <span class=\"fl-inline\">\\sigma_y</span> the compressive yield stress. Compare nominal Euler stress <span class=\"fl-inline\">P_{\\rm cr}/A</span> with <span class=\"fl-inline\">\\sigma_y</span>.</p><p><b>(b)</b> Introduce the radius of gyration <span class=\"fl-inline\">r_g=\\sqrt{I/A}</span>. Dividing the Euler force by area and equating it to yield stress gives</p><span class=\"fl-display\">\\sigma_{\\rm cr}=\\frac{\\pi^2Y}{(K_eL/r_g)^2},\\qquad\\frac{K_eL}{r_g}=\\pi\\sqrt{\\frac{Y}{\\sigma_y}}.</span><p><b>(c)</b> The crossover slenderness is dimensionless. At larger slenderness elastic instability is predicted first. Shorter columns can yield or crush first. Near the intersection partial yielding makes both simple limits unreliable.</p><p><b>(d)</b> Residual stresses may initiate yielding early, and a thin wall can buckle locally. Use an inelastic model or measured load-deflection curve to assess that intermediate range. The ideal comparison is only a scale estimate.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-20": {
  "page": 49,
  "why": "<p><b>(a)</b> Parametrize a planar inextensible column by arc length <span class=\"fl-inline\">s</span> and tangent angle <span class=\"fl-inline\">\\theta(s)</span>. Strain in the fibers can stay small while rotations are large. The exact curvature is <span class=\"fl-inline\">d\\theta/ds</span>.</p><p><b>(b)</b> Write <span class=\"fl-inline\">M=YI\\,d\\theta/ds</span> and measure transverse displacement by <span class=\"fl-inline\">dy/ds=\\sin\\theta</span>. For a fixed-direction compressive force <span class=\"fl-inline\">P</span>, equilibrium gives <span class=\"fl-inline\">dM/ds=-P\\sin\\theta</span>, hence</p><span class=\"fl-display\">\\frac{d^2\\theta}{ds^2}+\\frac P{YI}\\sin\\theta=0.</span><p><b>(c)</b> This has the form of the nonlinear pendulum equation with arc length replacing time. The coefficient has units of inverse length squared. At small angles it recovers the linear sinusoidal equation. End positions follow by integrating <span class=\"fl-inline\">\\cos\\theta</span> and <span class=\"fl-inline\">\\sin\\theta</span>.</p><p><b>(d)</b> A prescribed end shortening and a prescribed load impose different boundary data. Numerical continuation can follow nearby equilibria through a turning point. Stability must then be checked separately, for example from the second variation of energy under the imposed constraints.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 }
});
