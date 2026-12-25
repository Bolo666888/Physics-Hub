Feynman.add('2-38', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 3,
  "why": "<p>A cut perpendicular to the bar carries the axial force <span class=\"fl-inline\">F</span>. In uniform loading each unit of area carries an equal share, so the normal stress is <span class=\"fl-inline\">\\sigma=F/A</span> in newtons per square meter. Tension is positive here.</p>"
 },
 "MCQ-02": {
  "answer": "C",
  "page": 3,
  "why": "<p>To compare deformation in bars of different lengths, divide the extension by the original gauge length. The ratio <span class=\"fl-inline\">\\varepsilon=\\Delta L/L</span> is dimensionless. A 1 mm extension in a 1 m length gives strain 0.001.</p>"
 },
 "MCQ-03": {
  "answer": "A",
  "page": 4,
  "why": "<p>In uniaxial linear elasticity <span class=\"fl-inline\">Y=\\sigma/\\varepsilon</span>. Strain is a ratio of lengths with no units, so dividing by it leaves the unit of stress, <span class=\"fl-inline\">\\mathrm{N/m^2}</span> or pascals.</p>"
 },
 "MCQ-04": {
  "answer": "D",
  "page": 4,
  "why": "<p>Substitute the uniform stress and strain in Hooke's law, <span class=\"fl-inline\">F/A=Y\\Delta L/L</span>. Solving for the force per extension gives <span class=\"fl-inline\">k=F/\\Delta L=YA/L</span>. A wider bar has more material carrying the load in parallel.</p>"
 },
 "MCQ-05": {
  "answer": "C",
  "page": 5,
  "why": "<p>Poisson's ratio is <span class=\"fl-inline\">\\nu=-\\varepsilon_\\perp/\\varepsilon_\\parallel</span>. Tension gives positive axial strain, so a positive <span class=\"fl-inline\">\\nu</span> requires negative transverse strain. Both free lateral dimensions become smaller.</p>"
 },
 "MCQ-06": {
  "answer": "B",
  "page": 5,
  "why": "<p>A small volume change at fixed shape stores energy density <span class=\"fl-inline\">\\tfrac12K(\\Delta V/V)^2</span>. A simple shear stores <span class=\"fl-inline\">\\tfrac12G\\gamma^2</span>. Either deformation can occur independently, so stability requires positive stiffness in both, <span class=\"fl-inline\">K&gt;0</span> and <span class=\"fl-inline\">G&gt;0</span>.</p>"
 },
 "MCQ-07": {
  "answer": "A",
  "page": 6,
  "why": "<p>Under pressure <span class=\"fl-inline\">p</span>, each normal stress is <span class=\"fl-inline\">-p</span>. Adding the direct strain and two Poisson contributions gives <span class=\"fl-inline\">-(1-2\\nu)p/Y</span> along each axis. The fractional volume change is three times that, so <span class=\"fl-inline\">K=-p/(\\Delta V/V)=Y/[3(1-2\\nu)]</span>.</p>"
 },
 "MCQ-08": {
  "answer": "C",
  "page": 6,
  "why": "<p>A pure shear stress <span class=\"fl-inline\">\\tau</span> becomes principal stresses <span class=\"fl-inline\">+\\tau</span> and <span class=\"fl-inline\">-\\tau</span> on axes turned through <span class=\"fl-inline\">45^\\circ</span>. Each principal strain has magnitude <span class=\"fl-inline\">(1+\\nu)\\tau/Y</span>. Their difference gives engineering shear strain <span class=\"fl-inline\">\\gamma=2(1+\\nu)\\tau/Y</span>. Therefore <span class=\"fl-inline\">G=\\tau/\\gamma=Y/[2(1+\\nu)]</span>.</p>"
 },
 "MCQ-09": {
  "answer": "D",
  "page": 7,
  "why": "<p>Hydrostatic pressure pushes inward perpendicular to every plane. Its stress tensor is <span class=\"fl-inline\">-pI</span>, unchanged by rotating the axes. No tangential traction or preferred direction arises.</p>"
 },
 "MCQ-10": {
  "answer": "D",
  "page": 7,
  "why": "<p>Free sides would expand during axial compression. Holding the width fixed requires inward lateral stresses. Their Poisson response opposes axial shortening, so the same axial stress produces less shortening. The constrained modulus <span class=\"fl-inline\">K+4G/3</span> exceeds <span class=\"fl-inline\">Y</span> for nonzero Poisson ratio in a stable isotropic solid.</p>"
 },
 "MCQ-11": {
  "answer": "B",
  "page": 8,
  "why": "<p>A twist angle <span class=\"fl-inline\">\\phi</span> over length <span class=\"fl-inline\">L</span> produces shear strain <span class=\"fl-inline\">r\\phi/L</span>. Multiply the corresponding stress by radius and integrate over the cross section. This gives <span class=\"fl-inline\">T=GJ_p\\phi/L</span>, so the torque per unit angle is <span class=\"fl-inline\">GJ_p/L</span>. The product <span class=\"fl-inline\">GJ_p</span> is the torsional rigidity per unit twist gradient.</p>"
 },
 "MCQ-12": {
  "answer": "C",
  "page": 8,
  "why": "<p>A ring of radius <span class=\"fl-inline\">r</span> and thickness <span class=\"fl-inline\">dr</span> has area <span class=\"fl-inline\">2\\pi r\\,dr</span>. Weight each ring by <span class=\"fl-inline\">r^2</span> and integrate from zero to <span class=\"fl-inline\">a</span>. This gives <span class=\"fl-inline\">J_p=2\\pi a^4/4=\\pi a^4/2</span>, twice the bending moment of area about either diameter.</p>"
 },
 "MCQ-13": {
  "answer": "D",
  "page": 9,
  "why": "<p>At radius <span class=\"fl-inline\">r</span>, rotating the end through <span class=\"fl-inline\">\\phi</span> moves a material point through the arc <span class=\"fl-inline\">r\\phi</span>. Divide by length for the shear strain, then multiply by <span class=\"fl-inline\">G</span>. Thus <span class=\"fl-inline\">\\tau=Gr\\phi/L</span> increases linearly from zero at the center of a solid shaft.</p>"
 },
 "MCQ-14": {
  "answer": "B",
  "page": 9,
  "why": "<p>For transverse displacement <span class=\"fl-inline\">u(x,t)</span> the shear stress is <span class=\"fl-inline\">G\\partial_x u</span>. Its gradient supplies force per volume, giving <span class=\"fl-inline\">\\rho\\,\\partial_t^2u=G\\partial_x^2u</span>. Comparing with the wave equation yields <span class=\"fl-inline\">c_s=\\sqrt{G/\\rho}</span>.</p>"
 },
 "MCQ-15": {
  "answer": "D",
  "page": 10,
  "why": "<p>The shear-wave speed squared is <span class=\"fl-inline\">G/\\rho</span>. A bulk longitudinal plane wave also compresses the medium, giving <span class=\"fl-inline\">(K+4G/3)/\\rho</span>. Their difference is <span class=\"fl-inline\">(K+G/3)/\\rho&gt;0</span> for positive elastic moduli.</p>"
 },
 "MCQ-16": {
  "answer": "A",
  "page": 10,
  "why": "<p>Under small pure bending the axial stress grows as <span class=\"fl-inline\">Y\\kappa y</span> in magnitude. Multiplying by moment arm <span class=\"fl-inline\">y</span> and integrating gives <span class=\"fl-inline\">M_b=Y\\kappa\\int y^2dA</span>. The ratio of moment to curvature is therefore <span class=\"fl-inline\">YI</span>.</p>"
 },
 "MCQ-17": {
  "answer": "A",
  "page": 11,
  "why": "<p>Each fiber has a strain proportional to its distance <span class=\"fl-inline\">y</span> from the neutral axis. Its force contributes a moment with another factor of <span class=\"fl-inline\">y</span>. The two factors produce <span class=\"fl-inline\">I=\\int y^2\\,dA</span>, so contributions on opposite sides add.</p>"
 },
 "MCQ-18": {
  "answer": "D",
  "page": 11,
  "why": "<p>A fiber on the neutral axis has its original length even when fibers on opposite sides shorten and lengthen. Its strain is zero, so Hooke's law gives zero axial bending stress there in pure bending.</p>"
 },
 "MCQ-19": {
  "answer": "B",
  "page": 12,
  "why": "<p>With <span class=\"fl-inline\">x</span> measured from the clamp and deflection positive toward the load, <span class=\"fl-inline\">YI w''=P(L-x)</span>. Integrate twice with <span class=\"fl-inline\">w(0)=w'(0)=0</span>. This gives <span class=\"fl-inline\">YI w=P(Lx^2/2-x^3/6)</span>. Evaluating at <span class=\"fl-inline\">x=L</span> gives <span class=\"fl-inline\">PL^3/(3YI)</span>.</p>"
 },
 "MCQ-20": {
  "answer": "D",
  "page": 12,
  "why": "<p>A slender beam mainly deforms by bending. In Euler–Bernoulli theory each cross section stays plane and perpendicular to the deflected centerline. There is no independent shear angle, so axial strain varies linearly through the thickness.</p>"
 },
 "MCQ-21": {
  "answer": "A",
  "page": 13,
  "why": "<p>A pinned column can deflect as <span class=\"fl-inline\">w=C\\sin(\\pi x/L)</span> with zero deflection and end moment at both pins. Substituting <span class=\"fl-inline\">w''=-(\\pi/L)^2w</span> into <span class=\"fl-inline\">YIw''+Pw=0</span> gives <span class=\"fl-inline\">P_{\\rm cr}=\\pi^2YI/L^2</span>. Additional half-waves require higher loads.</p>"
 },
 "MCQ-22": {
  "answer": "D",
  "page": 13,
  "why": "<p>In the first fixed-free buckling mode the distance from the rotation restraint to the free end corresponds to half the equivalent pinned span. The effective length is <span class=\"fl-inline\">2L</span>, so the factor <span class=\"fl-inline\">K_e</span> in the Euler formula is 2.</p>"
 },
 "MCQ-23": {
  "answer": "A",
  "page": 14,
  "why": "<p>For the first mode of an ideal fixed-fixed column the two internal inflection points lie a quarter of the length from either end. They are separated by <span class=\"fl-inline\">L/2</span>, giving that effective pinned span and <span class=\"fl-inline\">K_e=1/2</span>.</p>"
 },
 "MCQ-24": {
  "answer": "D",
  "page": 14,
  "why": "<p>Compare the potential buckling modes about the two principal axes. For the same material and end conditions, <span class=\"fl-inline\">P_{\\rm cr}</span> is proportional to the bending second moment <span class=\"fl-inline\">I</span>. The mode with smaller <span class=\"fl-inline\">I</span> becomes unstable first.</p>"
 },
 "MCQ-25": {
  "answer": "A",
  "page": 15,
  "why": "<p>Real loads can be slightly eccentric, and a real column may already be crooked. An offset <span class=\"fl-inline\">e</span> gives a bending moment <span class=\"fl-inline\">Pe</span> even before the ideal critical load. Deflection then increases the moment arm, amplifying the initial bend.</p>"
 },
 "MCQ-26": {
  "answer": "C",
  "page": 15,
  "why": "<p>The same force is distributed over twice the area. Substitution gives <span class=\"fl-inline\">\\sigma'=F/(2A)=\\sigma/2</span>. This comparison holds away from the grips, where the stress is approximately uniform.</p>"
 },
 "MCQ-27": {
  "answer": "B",
  "page": 16,
  "why": "<p>The new ratio is <span class=\"fl-inline\">2\\Delta L/(2L)=\\Delta L/L</span>, so the strain is unchanged. The absolute extension doubles, and that is exactly what the same strain produces over twice the distance.</p>"
 },
 "MCQ-28": {
  "answer": "B",
  "page": 16,
  "why": "<p>The relation <span class=\"fl-inline\">\\sigma=Y\\varepsilon</span> converts a dimensionless strain to a stress. For example, <span class=\"fl-inline\">Y=200</span> GPa and <span class=\"fl-inline\">\\varepsilon=10^{-3}</span> give <span class=\"fl-inline\">\\sigma=200</span> MPa. A force alone still needs to be divided by area.</p>"
 },
 "MCQ-29": {
  "answer": "D",
  "page": 17,
  "why": "<p>The two equal halves behave like springs in series. Each carries the same force and contributes the original extension. Doubling the extension per unit force halves the stiffness, as <span class=\"fl-inline\">k'=YA/(2L)=k/2</span> predicts.</p>"
 },
 "MCQ-30": {
  "answer": "C",
  "page": 17,
  "why": "<p>With <span class=\"fl-inline\">\\varepsilon_\\parallel&gt;0</span> and <span class=\"fl-inline\">\\nu&lt;0</span>, the product <span class=\"fl-inline\">-\\nu\\varepsilon_\\parallel</span> is positive. The cross section expands while the length grows. This behavior is possible in materials with a structure that opens out under tension.</p>"
 },
 "MCQ-31": {
  "answer": "B",
  "page": 18,
  "why": "<p>For positive <span class=\"fl-inline\">Y</span>, the denominators of <span class=\"fl-inline\">G=Y/[2(1+\\nu)]</span> and <span class=\"fl-inline\">K=Y/[3(1-2\\nu)]</span> must both be positive. The first requires <span class=\"fl-inline\">\\nu&gt;-1</span> and the second <span class=\"fl-inline\">\\nu&lt;1/2</span>. Together they give <span class=\"fl-inline\">-1&lt;\\nu&lt;1/2</span>.</p>"
 },
 "MCQ-32": {
  "answer": "C",
  "page": 19,
  "why": "<p>The denominator <span class=\"fl-inline\">3(1-2\\nu)</span> tends to zero from the positive side, so <span class=\"fl-inline\">K</span> becomes very large. A finite hydrostatic pressure then produces very little volume change. Shear deformation can still occur.</p>"
 },
 "MCQ-33": {
  "answer": "C",
  "page": 19,
  "why": "<p>At fixed <span class=\"fl-inline\">Y</span>, increasing <span class=\"fl-inline\">\\nu</span> increases the denominator in <span class=\"fl-inline\">G=Y/[2(1+\\nu)]</span>. The same shear stress now produces a larger angular distortion, so the shear modulus is smaller.</p>"
 },
 "MCQ-34": {
  "answer": "D",
  "page": 20,
  "why": "<p>By definition <span class=\"fl-inline\">K=-p/(\\Delta V/V)</span> for a small uniform pressure increase from zero. The minus sign makes <span class=\"fl-inline\">K</span> positive because positive pressure reduces volume. Shear modulus governs a change of shape at fixed volume.</p>"
 },
 "MCQ-35": {
  "answer": "A",
  "page": 20,
  "why": "<p>A longitudinal plane wave changes the separation of planes normal to its travel direction while leaving the in-plane distances unchanged. Its speed is <span class=\"fl-inline\">\\sqrt{(K+4G/3)/\\rho}</span>. A thin rod with free lateral surfaces can instead contract or expand sideways.</p>"
 },
 "MCQ-36": {
  "answer": "B",
  "page": 21,
  "why": "<p>Rearranging the torque relation gives <span class=\"fl-inline\">\\phi=TL/(GJ_p)</span>. Twice the shear modulus means half the strain at a given shear stress, so the twist angle halves.</p>"
 },
 "MCQ-37": {
  "answer": "A",
  "page": 21,
  "why": "<p>Its area grows by four and the squared lever arm of each corresponding area element also grows by four. The product gives a factor of sixteen, in agreement with <span class=\"fl-inline\">J_p(2a)/J_p(a)=2^4</span>.</p>"
 },
 "MCQ-38": {
  "answer": "B",
  "page": 22,
  "why": "<p>For a given applied torque <span class=\"fl-inline\">T</span>, <span class=\"fl-inline\">\\tau=Tr/J_p</span>. The denominator is fixed by the whole section and the lever arm is greatest at the outer surface, so that is where <span class=\"fl-inline\">|\\tau|</span> is largest.</p>"
 },
 "MCQ-39": {
  "answer": "C",
  "page": 23,
  "why": "<p>More mass must accelerate for the same shear restoring force. Since speed varies as <span class=\"fl-inline\">\\rho^{-1/2}</span>, increasing the density to <span class=\"fl-inline\">4\\rho</span> multiplies the speed by <span class=\"fl-inline\">1/\\sqrt4=1/2</span>.</p>"
 },
 "MCQ-40": {
  "answer": "A",
  "page": 23,
  "why": "<p>Compressional P waves use the larger longitudinal modulus. With a comparable propagation distance, their higher speed gives the shorter travel time. S waves involve transverse shear and arrive later.</p>"
 },
 "MCQ-41": {
  "answer": "D",
  "page": 24,
  "why": "<p>For fixed <span class=\"fl-inline\">Y</span> and total area, increase <span class=\"fl-inline\">I=\\int y^2dA</span> by placing more area far from the neutral axis. Doubling the distance of one area element quadruples its contribution. This is the role of an I-beam's flanges.</p>"
 },
 "MCQ-42": {
  "answer": "C",
  "page": 24,
  "why": "<p>In <span class=\"fl-inline\">I=\\int y^2\\,dA</span>, the squared distance and area element each have dimensions of length squared. The result has dimensions of length to the fourth power, such as <span class=\"fl-inline\">\\mathrm{m^4}</span>. A mass moment of inertia has different units.</p>"
 },
 "MCQ-43": {
  "answer": "A",
  "page": 25,
  "why": "<p>For a given moment the magnitude is <span class=\"fl-inline\">|M_b y|/I</span>. The farthest fibers have the largest <span class=\"fl-inline\">|y|</span>, hence the greatest stress magnitude. The two sides differ in sign because one is stretched and the other compressed.</p>"
 },
 "MCQ-44": {
  "answer": "B",
  "page": 26,
  "why": "<p>The bending moment grows with the lever arm, and integrating curvature twice adds two further powers of length. Thus <span class=\"fl-inline\">w_{\\rm tip}\\propto L^3</span>. Doubling <span class=\"fl-inline\">L</span> multiplies the small deflection by <span class=\"fl-inline\">2^3=8</span>.</p>"
 },
 "MCQ-45": {
  "answer": "A",
  "page": 26,
  "why": "<p>Timoshenko theory lets the section rotate independently of the centerline slope. Their difference represents shear strain. This supplies the additional compliance omitted in the slender Euler–Bernoulli approximation.</p>"
 },
 "MCQ-46": {
  "answer": "B",
  "page": 27,
  "why": "<p>The squared length appears in the denominator. With the same supports, <span class=\"fl-inline\">P'_{\\rm cr}/P_{\\rm cr}=L^2/(2L)^2=1/4</span>. A long column can therefore buckle at a much lower stress than a short one.</p>"
 },
 "MCQ-47": {
  "answer": "B",
  "page": 27,
  "why": "<p>Replace <span class=\"fl-inline\">L</span> by <span class=\"fl-inline\">2L</span> in the pinned formula. The critical load is <span class=\"fl-inline\">\\pi^2YI/(2L)^2</span>, one quarter of the pinned value. The unsupported end can move laterally and rotate, reducing stability.</p>"
 },
 "MCQ-48": {
  "answer": "C",
  "page": 28,
  "why": "<p>Rotation is restrained at both ends. The effective span is halved, so the critical load is multiplied by <span class=\"fl-inline\">(L/(L/2))^2=4</span>. Partial restraint would give a smaller increase.</p>"
 },
 "MCQ-49": {
  "answer": "B",
  "page": 29,
  "why": "<p>A brace can force a node in a would-be long buckling mode. With an ideal midpoint brace in a pinned column, the effective length in that direction halves and the load for that mode quadruples. Check the unbraced direction separately.</p>"
 },
 "MCQ-50": {
  "answer": "A",
  "page": 29,
  "why": "<p>Reducing <span class=\"fl-inline\">L</span> raises the Euler prediction as <span class=\"fl-inline\">1/L^2</span>. For a short column the stress <span class=\"fl-inline\">P/A</span> can reach the material's yield or crushing strength before elastic buckling occurs. The elastic stability formula then ceases to set the first limit.</p>"
 },
 "FRQ-01": {
  "page": 30,
  "why": "<p><b>(a)</b> Use stress <i>F/A</i>, strain <i>Δ L/L</i>, and uniaxial Hooke law.</p><p><b>(b)</b> Derive <i>Δ L=FL/(YA)</i> and <i>k=YA/L</i>.</p><p><b>(c)</b> Units give length and newtons per meter; doubling length doubles extension.</p><p><b>(d)</b> A stepped bar requires summing <i>F L<sub>i</sub>/(Y<sub>i</sub>A<sub>i</sub>)</i> over segments.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-02": {
  "page": 31,
  "why": "<p><b>(a)</b> Separate material modulus, specimen stiffness, stress, and failure strength.</p><p><b>(b)</b> Use <i>k=YA/L</i> for elastic compliance and <i>σ=F/A</i> for local loading.</p><p><b>(c)</b> The shorter thicker specimen is stiffer and has lower stress at the same force, while <i>Y</i> is unchanged.</p><p><b>(d)</b> A notch creates stress concentration not captured by uniform <i>F/A</i>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-03": {
  "page": 32,
  "why": "<p><b>(a)</b> Add one axial and two transverse normal strains.</p><p><b>(b)</b> Using <i>ε<sub>y</sub>=ε<sub>z</sub>=-νε</i>, obtain <i>Δ V/V≈(1-2ν)ε</i>.</p><p><b>(c)</b> The first-order volume change vanishes as <i>ν→1/2</i>.</p><p><b>(d)</b> For negative <i>ν</i>, lateral expansion increases volume change.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-04": {
  "page": 33,
  "why": "<p><b>(a)</b> Superpose three uniaxial compression problems.</p><p><b>(b)</b> Each linear strain is <i>-p(1-2ν)/Y</i>, so <i>Δ V/V=-3p(1-2ν)/Y=-p/K</i>.</p><p><b>(c)</b> Signs show compression; <i>K=Y/[3(1-2ν)]</i>.</p><p><b>(d)</b> An anisotropic crystal can have different directional strains under the same pressure.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-05": {
  "page": 34,
  "why": "<p><b>(a)</b> Relate engineering shear strain to rotated principal tension and compression.</p><p><b>(b)</b> Derive <i>G=Y/[2(1+ν)]</i> and <i>τ=Gγ</i>.</p><p><b>(c)</b> Positive energy requires <i>G&gt;0</i>, contributing to <i>ν&gt;-1</i>.</p><p><b>(d)</b> Do not confuse engineering <i>γ</i> with tensor component <i>ε<sub>xy</sub>=γ/2</i>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-06": {
  "page": 35,
  "why": "<p><b>(a)</b> Use the three-dimensional isotropic normal-strain relations.</p><p><b>(b)</b> Solve transverse stresses and obtain <i>M<sub>L</sub>=Y(1-ν)/[(1+ν)(1-2ν)]</i>.</p><p><b>(c)</b> The constrained modulus exceeds <i>Y</i> for ordinary positive <i>ν</i>.</p><p><b>(d)</b> As <i>ν→1/2</i>, ideal complete confinement becomes extremely stiff.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-07": {
  "page": 36,
  "why": "<p><b>(a)</b> Use compatible shear strain <i>rφ/L</i> and <i>τ=Gγ</i>.</p><p><b>(b)</b> Integrate <i>T=∫ rτ dA</i> to obtain <i>T=G(π a<sup>4</sup>/2)φ/L</i>.</p><p><b>(c)</b> Stress is linear in radius and maximum at the surface.</p><p><b>(d)</b> A hollow shaft uses <i>J<sub>p</sub>=π(a<sub>o</sub><sup>4</sup>-a<sub>i</sub><sup>4</sup>)/2</i>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-08": {
  "page": 37,
  "why": "<p><b>(a)</b> Work is the integral of torque over angle.</p><p><b>(b)</b> With <i>T=k<sub>φ</sub>φ</i>, obtain <i>U=Tφ/2=T<sup>2</sup>L/(2GJ<sub>p</sub>)</i>.</p><p><b>(c)</b> Energy is positive and quadratic in twist.</p><p><b>(d)</b> After yielding, unloading and energy dissipation require a nonlinear path.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-09": {
  "page": 38,
  "why": "<p><b>(a)</b> Torque gradient accelerates the polar mass moment of each slice.</p><p><b>(b)</b> Use <i>T=GJ<sub>p</sub>∂φ/∂ z</i> and slice inertia <i>ρ J<sub>p</sub> dz</i> to derive <i>φ<sub>zz</sub>=(ρ/G)φ<sub>tt</sub></i>.</p><p><b>(c)</b> The speed is <i>√(G/ρ)</i>, and <i>J<sub>p</sub></i> cancels.</p><p><b>(d)</b> A nonuniform shaft has spatially varying impedance and causes reflection.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-10": {
  "page": 39,
  "why": "<p><b>(a)</b> Use <i>c<sub>s</sub><sup>2</sup>=G/ρ</i> and <i>c<sub>p</sub><sup>2</sup>=(K+4G/3)/ρ</i>.</p><p><b>(b)</b> Recover <i>G=ρ c<sub>s</sub><sup>2</sup></i> and <i>K=ρ(c<sub>p</sub><sup>2</sup>-4c<sub>s</sub><sup>2</sup>/3)</i>, then convert to <i>Y,ν</i>.</p><p><b>(c)</b> Positive recovered moduli provide a consistency check.</p><p><b>(d)</b> Layering and anisotropy make speed direction-dependent.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-11": {
  "page": 40,
  "why": "<p><b>(a)</b> Plane sections remain plane; axial strain is <i>-yκ</i>.</p><p><b>(b)</b> Integrate <i>M<sub>b</sub>=∫ yσ dA=-Yκ∫ y<sup>2</sup>dA</i> to obtain magnitude <i>YIκ</i>.</p><p><b>(c)</b> The neutral axis passes through the centroid when net axial force is zero.</p><p><b>(d)</b> A composite beam uses transformed sections or integrates spatially varying modulus.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-12": {
  "page": 41,
  "why": "<p><b>(a)</b> Internal moment is <i>P(L-x)</i> and curvature is moment over <i>YI</i>.</p><p><b>(b)</b> Integrate twice with <i>w(0)=w'(0)=0</i> to obtain tip <i>w(L)=PL<sup>3</sup>/(3YI)</i>.</p><p><b>(c)</b> The clamped-end moment is <i>PL</i> and tip moment is zero.</p><p><b>(d)</b> Adding a uniform distributed load changes the moment function and coefficient.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-13": {
  "page": 42,
  "why": "<p><b>(a)</b> Flexural rigidity weights area by squared distance from the axis.</p><p><b>(b)</b> Compare <i>I=∫ y<sup>2</sup>dA</i>; the section placing flanges far away has much larger <i>I</i>.</p><p><b>(c)</b> Greater <i>I</i> lowers stress and deflection for the same moment.</p><p><b>(d)</b> Thin webs can suffer local shear or plate buckling, limiting the ideal advantage.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-14": {
  "page": 43,
  "why": "<p><b>(a)</b> Identify neglected transverse shear deformation.</p><p><b>(b)</b> Add a shear-deflection contribution or use Timoshenko theory with shear correction.</p><p><b>(c)</b> The discrepancy grows when span-to-depth ratio is small or shear modulus is low.</p><p><b>(d)</b> At high frequency rotary inertia also changes vibration dispersion.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-15": {
  "page": 44,
  "why": "<p><b>(a)</b> Linear moment equilibrium gives a second-order eigenvalue problem.</p><p><b>(b)</b> Solve <i>YIw''+Pw=0</i> with <i>w(0)=w(L)=0</i> to obtain <i>P<sub>n</sub>=n<sup>2</sup>π<sup>2</sup>YI/L<sup>2</sup></i>.</p><p><b>(c)</b> The first mode sets <i>P<sub>cr</sub></i> and has one half-sine.</p><p><b>(d)</b> Higher modes require larger loads and are normally not the first instability.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-16": {
  "page": 45,
  "why": "<p><b>(a)</b> Represent each lowest admissible mode by an effective length.</p><p><b>(b)</b> Use <i>K<sub>e</sub>=1,2,1/2,0.699</i> respectively in <i>P<sub>cr</sub>=π<sup>2</sup>YI/(K<sub>e</sub>L)<sup>2</sup></i>.</p><p><b>(c)</b> More restraint generally raises the ideal load by shortening effective length.</p><p><b>(d)</b> Connection flexibility gives an intermediate factor that should be measured or modeled.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-17": {
  "page": 46,
  "why": "<p><b>(a)</b> Compute both second moments and use the smaller in Euler load.</p><p><b>(b)</b> For dimensions <i>b,h</i>, compare <i>bh<sup>3</sup>/12</i> with <i>hb<sup>3</sup>/12</i>.</p><p><b>(c)</b> The smaller value defines the lower critical load and likely mode.</p><p><b>(d)</b> Lateral bracing can suppress one mode and force buckling about the other.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-18": {
  "page": 47,
  "why": "<p><b>(a)</b> Compression amplifies bending through second-order <i>P</i>-delta moment.</p><p><b>(b)</b> In a simple linear imperfection model the amplitude scales roughly as <i>1/[1-P/P<sub>cr</sub>]</i>.</p><p><b>(c)</b> Deflection grows before the ideal critical load and becomes extremely sensitive near it.</p><p><b>(d)</b> Material yielding caps the elastic amplification in real columns.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-19": {
  "page": 48,
  "why": "<p><b>(a)</b> Compare Euler average stress with yield stress using slenderness.</p><p><b>(b)</b> Set <i>π<sup>2</sup>YI/(K<sub>e</sub>L)<sup>2</sup>A</i> equal to <i>σ<sub>y</sub></i> to estimate crossover.</p><p><b>(c)</b> Long columns buckle elastically; short columns yield or crush; intermediate columns need inelastic design curves.</p><p><b>(d)</b> Residual stress and local buckling reduce the transition capacity.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-20": {
  "page": 49,
  "why": "<p><b>(a)</b> Use exact curvature <i>dθ/ds</i> rather than <i>w''</i>.</p><p><b>(b)</b> Moment equilibrium leads to <i>θ<sub>ss</sub>=-(P/YI)sinθ</i>, analogous to a nonlinear pendulum.</p><p><b>(c)</b> The postbuckled shape and load-amplitude relation require nonlinear boundary conditions.</p><p><b>(d)</b> Numerical continuation can trace stable and unstable branches and include imperfections.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent tensor, energy, force-equilibrium, moment-curvature, eigenvalue, or dimensional derivations earn full credit when engineering shear strain and tensor shear strain are not mixed. Young's modulus may be denoted <i>E</i> instead of <i>Y</i>, and shear modulus may be denoted <i>G</i> instead of <i>μ</i>, provided notation stays consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing force with stress, displacement with strain, Young's modulus with spring constant, radius with diameter, polar moment with bending area moment, shear-wave speed with longitudinal speed, bending moment with second moment of area, or using Euler buckling without the correct effective length and slender-column assumptions. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 }
});
