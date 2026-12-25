Feynman.add('2-04', 'lessons', [
 {
  "id": "1",
  "title": "Statics",
  "page": 5,
  "groups": [
   {
    "body": "<p>Recognize the electrostatic limit and the restrictions that time independence places on electric fields. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Static does not mean that every charge must be isolated from non-electrical forces. It means the macroscopic source and field pattern does not vary with time. A charge can remain at rest because constraints, material stresses, gravity, or other forces balance the electric force. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-04T-05-11.webp\" alt=\"Electrostatic Superposition · + - · direction is tangent; density represents magnitude\"></button><figcaption>Vector contributions from two charges add component by component at an observation point.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>In electrostatics, charge density is time independent and the electric field has zero circulation:</p><span class=\"fl-display\">\\frac{\\partial \\rho }{\\partial  t}=0,\\quad \\nabla \\times\\mathbf E=\\mathbf 0,\\quad \\oint_C\\mathbf E\\cdot  d\\boldsymbol\\ell=0</span><p>These conditions allow a single-valued scalar potential in an ordinary simply connected region.</p><p>Faraday's law is ∇ <i>×</i> <b><i>E</i></b> <i>=-∂</i> <b><i>B</i></b> <i>/∂ t</i>. Setting the magnetic time derivative to zero gives curl-free <b><i>E</i></b>. Stokes' theorem then converts zero curl into zero circulation for every contractible closed path, so the work per unit charge depends only on endpoints. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Electrostatic modeling is appropriate for a charged capacitor after transients die away, for slowly read potential maps when induction is negligible, and for many molecular force estimates. It is not exact during rapid switching, radiation, or changing magnetic flux. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Equating 'time independent' with 'field-free,' or using a potential around a loop threaded by changing magnetic flux. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A voltmeter compares two points in a region whose sources have settled. Explain why two different paths between the probes give the same reading and identify the Maxwell equation that guarantees it.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. Because <i>∂</i> <b><i>B</i></b> <i>/∂ t=0</i>, the circulation of <b><i>E</i></b> around the loop made from one path out and the other path back is zero. Therefore both line integrals give the same potential difference. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 1 - Statics",
    "kind": "example"
   }
  ]
 },
 {
  "id": "2",
  "title": "Coulomb's law; superposition",
  "page": 7,
  "groups": [
   {
    "body": "<p>Construct the field of discrete or continuous charges from Coulomb's inverse-square law and linear superposition. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>The inverse-square decrease is geometrically matched to the increasing area of spheres. Superposition means each source contribution is evaluated as if the others did not alter Coulomb's rule; interactions change forces on charges, not the algebraic rule for adding their fields. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-04T-08-12.webp\" alt=\"Potential Gradient · steepest increase · position\"></button><figcaption>Equipotential spacing and the negative gradient determine field magnitude and direction.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>For point charges <i>q<sub>i</sub></i> at <b><i>r</i></b><i><sub>i</sub></i>,</p><span class=\"fl-display\">\\mathbf E(\\mathbf r)=\\frac1{4\\pi\\epsilon_0}\\sum_i q_i\\frac{\\mathbf r-\\mathbf r_i}{|\\mathbf r-\\mathbf r_i|^3}</span><p>A continuous distribution replaces the sum by <i>∫ ρ(</i> <b><i>r</i></b> <i>') d<sup>3</sup>r'</i>, and a test charge experiences <b><i>F</i></b> <i>=q<sub>test</sub></i> <b><i>E</i></b>.</p><p>The displacement vector must run from source to observation point: <b><i>R</i></b> <i>=</i> <b><i>r</i></b> <i>-</i> <b><i>r</i></b> <i>'</i>. Its unit vector is <b><i>R</i></b> <i>-hat=</i> <b><i>R</i></b> <i>/R</i>, so <b><i>R</i></b> <i>-hat/R<sup>2</sup>=</i> <b><i>R</i></b> <i>/R<sup>3</sup></i>. Linearity permits componentwise addition before taking a magnitude. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Symmetric pairs provide fast checks. On the perpendicular bisector of an equal-charge pair, transverse components add and axial components cancel; for opposite charges the pattern reverses. Continuous rings and rods use the same cancellation logic before integration. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Adding magnitudes instead of vectors, or using the test charge inside the definition of the source field. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> Two equal positive charges <i>q</i> sit at <i>x=± a</i>. Find the electric field at <i>(0,y)</i> and give its far-distance behavior for <i>y&gt;&gt; a</i>.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. Horizontal components cancel and vertical components add, giving <b><i>E</i></b> <i>=(1)/(4πε<sub>0</sub>)(2qy)/((a<sup>2</sup>+y<sup>2</sup>)<sup>3/2</sup>)</i> <b><i>y</i></b> <i>-hat</i>. For <i>y&gt;&gt; a</i>, this approaches the field of total charge <i>2q</i>: <b><i>E</i></b> <i>~ (1/4πε<sub>0</sub>)(2q/y<sup>2</sup>)</i> <b><i>y</i></b> <i>-hat</i>. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 2 - Coulomb's law; superposition",
    "kind": "example"
   }
  ]
 },
 {
  "id": "3",
  "title": "Electric potential",
  "page": 10,
  "groups": [
   {
    "body": "<p>Use electrostatic potential as a scalar representation of work, energy, and superposed sources. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Potential is scalar, so source contributions add without resolving vector components. Its sign records whether positive or negative source influence dominates relative to the chosen reference; its absolute zero is conventional. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-04T-11-12.webp\" alt=\"Electric Flux Surface · closed surface + · outward normal fixes the sign of flux\"></button><figcaption>An oriented open surface weights the field by its normal component.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>Potential difference and source potential are</p><span class=\"fl-display\">\\phi (B)-\\phi (A)=-\\int_A^B\\mathbf E\\cdot  d\\boldsymbol\\ell,\\quad \\phi (\\mathbf r)=\\frac1{4\\pi\\epsilon_0}\\int\\frac{\\rho (\\mathbf r')}{|\\mathbf r-\\mathbf r'|}\\,d^3r'</span><p>For a charge <i>q</i>, <i>U=qφ</i> and <i>Δ U=-W<sub>field</sub></i>.</p><p>Move a positive unit test charge quasistatically. The external work per unit charge is <i>-∫</i> <b><i>E</i></b> <i>· d</i> <b><i>ℓ</i></b>, which defines the potential rise. Setting <i>φ→0</i> at infinity is convenient for localized sources, but only differences are physical and another additive constant is allowed. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Potential is especially effective for rings, dipoles, and conductors. Once the scalar integral is known, differentiating yields all field components. Energy conservation can then predict speeds without integrating the force along a trajectory. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Treating potential as a vector, confusing volts with joules, or believing a chosen zero has physical force consequences. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A charge <i>q</i> moves from a point at potential <i>20 V</i> to one at <i>-5 V</i>. Express the changes in electric potential energy and field work for arbitrary <i>q</i>.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. The potential change is <i>-25 V</i>, so <i>Δ U=qΔφ=-25q J</i> when <i>q</i> is in coulombs. The field does <i>W<sub>field</sub>=-Δ U=25q J</i>. A negative <i>q</i> reverses both signed energy statements. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 3 - Electric potential",
    "kind": "example"
   }
  ]
 },
 {
  "id": "4",
  "title": "E =- ∇ φ",
  "page": 13,
  "groups": [
   {
    "body": "<p>Translate a potential landscape into the local electric field using the negative gradient; in words, E = negative gradient of potential. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>A contour map contains both magnitude and direction information. Closely spaced equipotentials signal a large gradient. The field is perpendicular to a smooth equipotential because a tangential step produces no first-order potential change. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>In Cartesian coordinates,</p><span class=\"fl-display\">\\mathbf E=-\\nabla \\phi =-\\frac{\\partial \\phi }{\\partial  x}\\hat{\\mathbf x}-\\frac{\\partial \\phi }{\\partial  y}\\hat{\\mathbf y}-\\frac{\\partial \\phi }{\\partial  z}\\hat{\\mathbf z}</span><p>The directional change satisfies <i>dφ=-</i> <b><i>E</i></b> <i>· d</i> <b><i>ℓ</i></b>.</p><p>Expand the potential change for an infinitesimal displacement: <i>dφ=(∂<sub>x</sub>φ)dx+(∂<sub>y</sub>φ)dy+(∂<sub>z</sub>φ)dz</i>. Comparing with <i>dφ=-</i> <b><i>E</i></b> <i>· d</i> <b><i>ℓ</i></b> identifies each field component. The minus sign says the field points toward the steepest decrease of potential. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Measured voltage data can be interpolated and differentiated to estimate the field. Conversely, integrating a measured static field reconstructs potential up to one constant. Noise makes numerical differentiation delicate, so smoothing and uncertainty estimates matter. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Dropping the minus sign, differentiating with respect to a source coordinate, or inferring zero field merely because the potential value happens to be zero. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> Given <i>φ(x,y)=V<sub>0</sub>(x<sup>2</sup>-y<sup>2</sup>)/L<sup>2</sup></i>, find <b><i>E</i></b>, evaluate its divergence in the charge-free plane, and identify the zero-potential lines.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. The gradient gives <b><i>E</i></b> <i>=(-2V<sub>0</sub>x/L<sup>2</sup>)</i> <b><i>x</i></b> <i>-hat+(2V<sub>0</sub>y/L<sup>2</sup>)</i> <b><i>y</i></b> <i>-hat</i>. Its divergence is zero. The potential vanishes on <i>y=± x</i>, yet the field is generally nonzero there. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 4 - E =- ∇ φ",
    "kind": "example"
   }
  ]
 },
 {
  "id": "5",
  "title": "The flux of E",
  "page": 15,
  "groups": [
   {
    "body": "<p>Interpret electric flux as an oriented surface integral and relate point-charge flux to solid angle. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Flux counts normal field crossing, not field magnitude on the surface and not a literal flow of substance. A tangential field contributes zero locally; inward crossing is negative relative to an outward normal. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-04T-16-11.webp\" alt=\"Gauss Law Surface · closed surface + · outward normal fixes the sign of flux\"></button><figcaption>A closed Gaussian surface relates net outward flux to enclosed charge.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>The flux through an oriented surface is</p><span class=\"fl-display\">\\Phi_E=\\int_S\\mathbf E\\cdot  d\\mathbf a</span><p>For a point charge, a small area subtending solid angle <i>dΩ</i> carries <i>dΦ<sub>E</sub>=(q/4πε<sub>0</sub>)dΩ</i>, so a closed surface enclosing the charge receives <i>q/ε<sub>0</sub></i>.</p><p>For a radial point field, <b><i>E</i></b> <i>· d</i> <b><i>a</i></b> <i>=(q/4πε<sub>0</sub>R<sup>2</sup>)cosθ dA</i>. The combination <i>cosθ dA/R<sup>2</sup></i> is the signed solid angle. A closed surface seen from an interior point spans <i>4π</i> steradians regardless of shape. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Flux offers a source diagnostic even on irregular surfaces. It is also the bridge between field pictures and Gauss' law. Open-surface flux depends on shape and orientation; closed-surface flux depends only on net enclosed charge. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Replacing the dot product by <i>EA</i> when field magnitude or angle varies, or counting external charges as enclosed merely because their field crosses the surface. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A uniform field <i>E<sub>0</sub></i> <b><i>z</i></b> <i>-hat</i> passes through a cube. Compute the net flux and explain the separate contributions of the six faces.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. The top face contributes <i>+E<sub>0</sub>A</i>, the bottom contributes <i>-E<sub>0</sub>A</i>, and four side faces contribute zero because the field is tangent. The net flux is zero even though the field is nonzero everywhere. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 5 - The flux of E",
    "kind": "example"
   }
  ]
 },
 {
  "id": "6",
  "title": "Gauss' law; the divergence of E",
  "page": 18,
  "groups": [
   {
    "body": "<p>Connect enclosed charge to closed-surface flux and to the local divergence of the electric field. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Positive charge is a source of outward electric flux and negative charge a sink. Divergence measures local net outward flux per unit volume, not whether the vector field itself is large. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-04T-19-10.webp\" alt=\"Charged Sphere Field · + · direction is tangent; density represents magnitude\"></button><figcaption>The field of a uniform charged sphere is linear inside and inverse-square outside.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>Gauss' law has integral and differential forms:</p><span class=\"fl-display\">\\oint_S\\mathbf E\\cdot  d\\mathbf a=\\frac{Q_{\\mathrm{enc}}}{\\epsilon_0 },\\quad \\nabla \\cdot \\mathbf E=\\frac{\\rho }{\\epsilon_0 }</span><p>They are related by <i>∮ <sub>S</sub></i> <b><i>E</i></b> <i>· d</i> <b><i>a</i></b> <i>=∫<sub>V</sub></i> ∇ <i>·</i> <b><i>E</i></b> <i>dV</i>.</p><p>Apply the divergence theorem to every sufficiently regular volume. Equality of the two volume integrals for arbitrary volumes implies equality of their integrands where the fields are smooth. At a point charge, the familiar <i>1/r<sup>2</sup></i> field has zero ordinary divergence away from the source but a distributional divergence that integrates to <i>q/ε<sub>0</sub></i>. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>With spherical, cylindrical, or planar symmetry, choose a closed surface on which the normal component is constant or zero. Then the integral law becomes an algebraic relation. In weak symmetry, Gauss' law remains true but does not directly determine the pointwise field. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Assuming zero enclosed charge forces zero field, or invoking a symmetric Gaussian surface when the actual source lacks that symmetry. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A spherically symmetric distribution encloses charge <i>Q(r)</i> within radius <i>r</i>. Obtain the radial field without assuming a particular density function.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. Rotational symmetry gives <b><i>E</i></b> <i>=E(r)</i> <b><i>r</i></b> <i>-hat</i>. Gauss' law gives <i>E(r)4π r<sup>2</sup>=Q(r)/ε<sub>0</sub></i>, hence <b><i>E</i></b> <i>=Q(r)</i> <b><i>r</i></b> <i>-hat/(4πε<sub>0</sub>r<sup>2</sup>)</i>. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 6 - Gauss' law; the divergence of E",
    "kind": "example"
   }
  ]
 },
 {
  "id": "7",
  "title": "Field of a sphere of charge",
  "page": 21,
  "groups": [
   {
    "body": "<p>Find piecewise fields and potentials of spherically symmetric charge distributions and check their boundary behavior. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>The center field vanishes by rotational symmetry, not because nearby charge is absent. Outside, the entire spherically symmetric distribution behaves exactly like a point charge at its center. Inside, outer shells make zero net field but contribute a constant to potential. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-04T-22-12.webp\" alt=\"Field Lines Equipotentials · steepest increase · position\"></button><figcaption>Field lines cross equipotential curves orthogonally and never intersect at regular points.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>For spherical density <i>ρ(r)</i>,</p><span class=\"fl-display\">Q(r)=4\\pi\\int_0^r\\rho (s)s^2\\,ds,\\quad  E(r)=\\frac{Q(r)}{4\\pi\\epsilon_0r^2}</span><p>A uniform solid sphere of radius <i>R</i> has <i>E=ρ r/(3ε<sub>0</sub>)</i> inside and <i>E=Q/(4πε<sub>0</sub>r<sup>2</sup>)</i> outside.</p><p>Inside a Gaussian sphere, only charge at smaller radius enters <i>Q(r)</i>. For uniform density, <i>Q(r)=4πρ r<sup>3</sup>/3</i>, so the field grows linearly. At <i>r=R</i>, the inside and outside values agree when there is no singular surface layer. Potential follows by integrating the field and remains continuous. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>The sphere is a laboratory for piecewise reasoning. It models approximate nuclei, charged droplets, and idealized volume charge. Graphs of <i>E(r)</i> and <i>φ(r)</i> reveal continuity, slopes, and where charge density changes. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Using total charge in the inside Gaussian law, or setting the potential to zero throughout an interior merely because the field vanishes in a shell. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A solid sphere of radius <i>R</i> contains total charge <i>Q</i> uniformly. Find the field at <i>r=R/2</i> and compare it with the surface field.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. Inside, <i>E(r)=Qr/(4πε<sub>0</sub>R<sup>3</sup>)</i>. Thus <i>E(R/2)=Q/(8πε<sub>0</sub>R<sup>2</sup>)</i>, exactly half the surface magnitude <i>Q/(4πε<sub>0</sub>R<sup>2</sup>)</i>, both outward for <i>Q&gt;0</i>. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 7 - Field of a sphere of charge",
    "kind": "example"
   }
  ]
 },
 {
  "id": "8",
  "title": "Field lines; equipotential surfaces",
  "page": 24,
  "groups": [
   {
    "body": "<p>Read and construct field-line and equipotential maps without confusing drawings with physical objects. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Line density is drawn proportional to field magnitude by convention, but the number of lines is arbitrary. Lines begin on positive charge or at infinity and end on negative charge or at infinity. They cannot cross at a regular point because the field has only one direction there. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>A field line <b><i>r</i></b> <i>(s)</i> has tangent parallel to <b><i>E</i></b>:</p><span class=\"fl-display\">\\frac{d\\mathbf r}{ds}\\parallel\\mathbf E</span><p>On an equipotential surface <i>φ=constant</i>, every tangent displacement obeys <i>dφ=0</i>, so <b><i>E</i></b> <i>· d</i> <b><i>ℓ</i></b> <i>=0</i>. Field lines therefore cross smooth equipotentials orthogonally.</p><p>In two dimensions, line curves satisfy <i>dy/dx=E<sub>y</sub>/E<sub>x</sub></i> wherever <i>E<sub>x</sub>≠0</i>. Equipotential curves satisfy <i>(∂<sub>x</sub>φ)dx+(∂<sub>y</sub>φ)dy=0</i>. Combining <b><i>E</i></b> <i>=-</i> ∇ <i>φ</i> proves the slopes are negative reciprocals when both are finite. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Maps help predict force direction, work, shielding, and high-field regions near sharp conductors. Equipotential spacing supplies a rough magnitude estimate, while topology locates zeros and separatrices. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Treating field lines as particle paths, assigning physical significance to their chosen count, or drawing them tangent rather than normal to conductor surfaces. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A potential map has adjacent contours differing by <i>5 V</i>. Near one point their perpendicular separation is <i>2.0 mm</i>. Estimate the local field magnitude and direction.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. The magnitude is approximately <i>|Δφ|/Δ n=2.5×10<sup>3</sup> V m<sup>−1</sup></i>. The field is perpendicular to the contours and points from the higher labeled potential toward the lower one. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 8 - Field lines; equipotential surfaces",
    "kind": "example"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 26,
  "groups": [
   {
    "heading": "Synthesis worked examples",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p><b>Problem.</b> A configuration requires both the principle from statics and the representation from electric potential. Construct a solution plan, identify the boundary or symmetry data, and state two checks that would distinguish a physically valid answer from a merely algebraic one.</p><p><b>Solution.</b> Start with recognize the electrostatic limit and the restrictions that time independence places on electric fields. Then translate the resulting source or boundary statement using Potential difference and source potential are</p><span class=\"fl-display\">\\phi (B)-\\phi (A)=-\\int_A^B\\mathbf E\\cdot  d\\boldsymbol\\ell,\\quad \\phi (\\mathbf r)=\\frac1{4\\pi\\epsilon_0}\\int\\frac{\\rho (\\mathbf r')}{|\\mathbf r-\\mathbf r'|}\\,d^3r'</span><p>For a charge <i>q</i>, <i>U=qφ</i> and <i>Δ U=-W<sub>field</sub></i>. The order matters: geometry and physical constraints decide the mathematical tool. The solution must satisfy the governing equation in every source-free region, reproduce the correct discontinuity or enclosed charge at a source, and approach the prescribed boundary value. A dimensional check catches missing powers or constants; a limiting case reveals whether the geometry has been represented correctly. If two candidate formulas pass local differentiation but only one matches the boundary condition, uniqueness selects the latter.</p><p><b>Interpretation.</b> The example shows why electrostatics is a boundary-value subject rather than a catalog of isolated formulas. Multiple representations describe one field, and agreement among them is the strongest check.</p>",
    "heading": "Worked Example 9 - Linking Statics and Electric potential",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A configuration requires both the principle from coulomb's law; superposition and the representation from <b><i>e</i></b> <i>=-</i> ∇ <i>φ</i>. Construct a solution plan, identify the boundary or symmetry data, and state two checks that would distinguish a physically valid answer from a merely algebraic one.</p><p><b>Solution.</b> Start with construct the field of discrete or continuous charges from coulomb's inverse-square law and linear superposition. Then translate the resulting source or boundary statement using In Cartesian coordinates,</p><span class=\"fl-display\">\\mathbf E=-\\nabla \\phi =-\\frac{\\partial \\phi }{\\partial  x}\\hat{\\mathbf x}-\\frac{\\partial \\phi }{\\partial  y}\\hat{\\mathbf y}-\\frac{\\partial \\phi }{\\partial  z}\\hat{\\mathbf z}</span><p>The directional change satisfies <i>dφ=-</i> <b><i>E</i></b> <i>· d</i> <b><i>ℓ</i></b>. The order matters: geometry and physical constraints decide the mathematical tool. The solution must satisfy the governing equation in every source-free region, reproduce the correct discontinuity or enclosed charge at a source, and approach the prescribed boundary value. A dimensional check catches missing powers or constants; a limiting case reveals whether the geometry has been represented correctly. If two candidate formulas pass local differentiation but only one matches the boundary condition, uniqueness selects the latter.</p><p><b>Interpretation.</b> The example shows why electrostatics is a boundary-value subject rather than a catalog of isolated formulas. Multiple representations describe one field, and agreement among them is the strongest check.</p>",
    "heading": "Worked Example 10 - Linking Coulomb's law; superposition and E =- ∇ φ",
    "kind": "example"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 27,
  "groups": [
   {
    "body": "<p>The chapter's official sequence is: Statics; Coulomb's law; superposition; Electric potential; <b><i>E</i></b> <i>=-</i> ∇ <i>φ</i>; The flux of <b><i>E</i></b>; Gauss' law; the divergence of <b><i>E</i></b>; Field of a sphere of charge; Field lines; equipotential surfaces. Together these sections connect sources, fields, potentials, integral laws, local equations, and boundary behavior. The most reliable problem-solving hierarchy is: identify the electrostatic region; exploit symmetry; choose field, potential, flux, or energy as the representation; impose all source and boundary data; then check dimensions, direction, continuity, and limiting behavior.</p>",
    "heading": "Chapter summary"
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf E(\\mathbf r)=\\frac1{4\\pi\\epsilon_0}\\int\\rho (\\mathbf r')\\frac{\\mathbf r-\\mathbf r'}{|\\mathbf r-\\mathbf r'|^3}\\,d^3r',\\quad \\phi (\\mathbf r)=\\frac1{4\\pi\\epsilon_0}\\int\\frac{\\rho (\\mathbf r')}{|\\mathbf r-\\mathbf r'|}\\,d^3r'</span><span class=\"fl-display\">\\mathbf E=-\\nabla \\phi ,\\quad \\nabla \\cdot \\mathbf E=\\frac{\\rho }{\\epsilon_0 },\\quad \\nabla \\times\\mathbf E=\\mathbf 0,\\quad \\oint\\mathbf E\\cdot  d\\mathbf a=\\frac{Q_{\\mathrm{enc}}}{\\epsilon_0 }</span><p>Use only the formulas whose assumptions match the problem. A formula sheet is a retrieval aid, not a substitute for a model.</p>",
    "heading": "Formula sheet",
    "major": true
   },
   {
    "body": "<p><b>Boundary condition:</b> information prescribed on the edge of a solution region. <b>Electric field:</b> force per unit positive test charge. <b>Electric flux:</b> oriented surface integral of the normal field. <b>Electrostatics:</b> the regime of time-independent charge and field configurations. <b>Equipotential:</b> a surface on which potential is constant. <b>Gaussian surface:</b> an imaginary closed surface used with Gauss' law. <b>Potential:</b> electrostatic potential energy per unit charge. <b>Source point:</b> a location at which charge density is integrated. <b>Superposition:</b> linear addition of fields or potentials from separate sources. <b>Uniqueness:</b> the property that suitable field equations plus boundary data allow at most one solution.</p>",
    "heading": "Glossary",
    "major": true
   },
   {
    "body": "<ul><li>Zero potential does not imply zero field; only zero spatial gradient does.</li><li>Zero net flux does not imply zero field at every point of a surface.</li><li>Gauss' law is always true, but it is algebraically useful only when symmetry controls the integral.</li><li>Field lines are visualization tools, not material threads or particle trajectories.</li><li>A conductor in electrostatic equilibrium can carry surface charge even though its interior field is zero.</li><li>An image charge is a mathematical construction outside the physical solution region, not a hidden real charge.</li></ul>",
    "heading": "Misconceptions to retire",
    "major": true
   }
  ]
 }
]);
