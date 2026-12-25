Feynman.add('2-06', 'lessons', [
 {
  "id": "1",
  "title": "Equations of the electrostatic potential",
  "page": 6,
  "groups": [
   {
    "body": "<p>Formulate electrostatics as Poisson or Laplace boundary-value problems and use uniqueness and extremum properties. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>A harmonic potential is constrained by its neighborhood and cannot possess a strict interior maximum or minimum. Charges and boundaries create the electrostatic structure; the source-free solution smoothly communicates their influence through the region. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>In electrostatics, <b><i>E</i></b> <i>=-</i> ∇ <i>φ</i>, so Gauss' law becomes</p><span class=\"fl-display\">\\nabla ^2\\phi =-\\frac{\\rho }{\\epsilon_0 }</span><p>In charge-free space, ∇ <i><sup>2</sup>φ=0</i>. Dirichlet data prescribe <i>φ</i> on a boundary; Neumann data prescribe its normal derivative, with an additive constant left free.</p><p>Taking the divergence of <i>-</i> ∇ <i>φ</i> supplies both the Laplacian and the minus sign. To prove uniqueness for fixed boundary potential, subtract two candidate solutions. Their difference is harmonic and zero on the boundary. The maximum principle or an energy integral forces that difference to vanish everywhere. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Boundary-value thinking unifies electrode design, shielding, capacitance, and image methods. A guessed potential satisfying the field equation, every boundary value, and the infinity condition is exact when uniqueness applies. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Checking only the differential equation while ignoring boundary values, or claiming a pure Neumann problem fixes the additive potential constant. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> Show that <i>φ(x,y)=V<sub>0</sub>xy/L<sup>2</sup></i> is harmonic, find its field, and explain why an added constant changes no Neumann data.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. Both second derivatives vanish, so ∇ <i><sup>2</sup>φ=0</i>. The field is <b><i>E</i></b> <i>=-(V<sub>0</sub>/L<sup>2</sup>)(y</i> <b><i>x</i></b> <i>-hat+x</i> <b><i>y</i></b> <i>-hat)</i>. A constant has zero gradient and leaves all normal derivatives unchanged. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 1 - Equations of the electrostatic potential",
    "kind": "example"
   }
  ]
 },
 {
  "id": "2",
  "title": "The electric dipole",
  "page": 8,
  "groups": [
   {
    "body": "<p>Describe an electric dipole, derive its far potential and field, and interpret the angular dependence. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Dipole potential falls as <i>1/r<sup>2</sup></i> and its field as <i>1/r<sup>3</sup></i>, faster than a net-charge field. On the axis the field is <i>2p/(4πε<sub>0</sub>r<sup>3</sup>)</i> with <b><i>p</i></b>; on the equatorial plane it is <i>p/(4πε<sub>0</sub>r<sup>3</sup>)</i> opposite <b><i>p</i></b>. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-06T-09-14.webp\" alt=\"Laplace Poisson Boundary + + + - - - · - + · - + · - + · boundary conditions determine field and stored energy\"></button><figcaption>Poisson's equation combines sources with boundary data; Laplace's equation controls the source-free region.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>For charges <i>+q</i> and <i>-q</i> separated by <b><i>d</i></b> from negative to positive, <b><i>p</i></b> <i>=q</i> <b><i>d</i></b>. Far away,</p><span class=\"fl-display\">\\phi =\\frac{\\mathbf p\\cdot \\hat{\\mathbf r}}{4\\pi\\epsilon_0r^2},\\quad \\mathbf E=\\frac{3(\\mathbf p\\cdot \\hat{\\mathbf r})\\hat{\\mathbf r}-\\mathbf p}{4\\pi\\epsilon_0r^3}</span><p>Start from the exact two-charge potentials and expand <i>1/|</i> <b><i>r</i></b> <i>-/+</i> <b><i>d</i></b> <i>/2|</i> to first order in <i>d/r</i>. The monopole pieces cancel because total charge is zero. The surviving projection is <b><i>p</i></b> <i>·</i> <b><i>r</i></b> <i>-hat</i>. Differentiating the approximate potential gives the field. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Dipoles approximate polar molecules and separated charge clouds. In an external field, <i>U=-</i> <b><i>p</i></b> <i>·</i> <b><i>E</i></b> and <b><i>τ</i></b> <i>=</i> <b><i>p</i></b> <i>×</i> <b><i>E</i></b>. A nonuniform field can also exert a net force. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Defining <b><i>p</i></b> from positive to negative, or applying the far formula when <i>r</i> is comparable with <i>d</i>. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A dipole <b><i>p</i></b> <i>=p</i> <b><i>z</i></b> <i>-hat</i> is observed at equal radius on its axis and equatorial plane. Compare field magnitudes and directions.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. The axial field is <i>2p</i> <b><i>z</i></b> <i>-hat/(4πε<sub>0</sub>r<sup>3</sup>)</i>. The equatorial field is <i>-p</i> <b><i>z</i></b> <i>-hat/(4πε<sub>0</sub>r<sup>3</sup>)</i>. Thus the axial magnitude is twice the equatorial one. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 2 - The electric dipole",
    "kind": "example"
   }
  ]
 },
 {
  "id": "3",
  "title": "Remarks on vector equations",
  "page": 11,
  "groups": [
   {
    "body": "<p>Read coordinate-free vector expressions geometrically and use symmetry before expanding components. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>A vector equation is not three unrelated scalar formulas. It preserves rotational meaning and keeps source orientation distinct from observation direction. Coordinates are introduced after axes have been chosen to fit the geometry. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-06T-12-12.webp\" alt=\"Electric Dipole Geometry · + - · direction is tangent; density represents magnitude\"></button><figcaption>Dipole moment points from negative to positive and produces distinct axial and equatorial fields.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>A central example is</p><span class=\"fl-display\">\\mathbf E(\\mathbf r)=\\frac1{4\\pi\\epsilon_0r^3}[3(\\mathbf p\\cdot \\hat{\\mathbf r})\\hat{\\mathbf r}-\\mathbf p]</span><p>A dot product selects a scalar projection, while vectors outside it retain direction.</p><p>Audit the expression in special orientations. With <b><i>r</i></b> <i>-hat parallel to</i> <b><i>p</i></b>, the bracket is <i>2</i> <b><i>p</i></b>. With <b><i>r</i></b> <i>-hat perpendicular to</i> <b><i>p</i></b>, the projection vanishes and the bracket is <i>-</i> <b><i>p</i></b>. These checks are faster than a full component expansion. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Vector notation simplifies multipole fields, forces, torques, and gradients. It also exposes dimensions: the projection has dipole-moment units, while the inverse-cube factor supplies spatial scaling. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Treating a dot product as a vector, dropping unit vectors, or comparing two vector formulas only by magnitudes. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> Evaluate <i>3(</i> <b><i>p</i></b> <i>·</i> <b><i>r</i></b> <i>-hat)</i> <b><i>r</i></b> <i>-hat-</i> <b><i>p</i></b> when the angle is <i>0</i>, <i>90<sup>°</sup></i>, and <i>180<sup>°</sup></i>.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. At <i>0</i> the result is <i>2</i> <b><i>p</i></b>; at <i>90<sup>°</sup></i> it is <i>-</i> <b><i>p</i></b>. At <i>180<sup>°</sup></i>, both the projection and <b><i>r</i></b> <i>-hat</i> reverse, again giving <i>2</i> <b><i>p</i></b>. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 3 - Remarks on vector equations",
    "kind": "example"
   }
  ]
 },
 {
  "id": "4",
  "title": "The dipole potential as a gradient",
  "page": 14,
  "groups": [
   {
    "body": "<p>Express a point-dipole potential as a directional derivative of the monopole Green function. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>A dipole is the first spatial derivative of a monopole pattern. This anticipates the multipole hierarchy: quadrupoles involve second derivatives, and each additional derivative brings faster radial decay and finer angular structure. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>Since ∇ <i>(1/r)=-</i> <b><i>r</i></b> <i>/r<sup>3</sup></i>,</p><span class=\"fl-display\">\\phi _{\\mathrm{dip}}=-\\mathbf p\\cdot \\nabla \\left(\\frac1{4\\pi\\epsilon_0r}\\right)=\\frac{\\mathbf p\\cdot \\mathbf r}{4\\pi\\epsilon_0r^3}</span><p>The dipole field is then <i>-</i> ∇ <i>φ<sub>dip</sub></i>.</p><p>Regard two shifted monopole potentials as a finite difference. In the small-separation limit it becomes a directional derivative along <b><i>d</i></b>. Differentiating with respect to source location is the negative of differentiating with respect to observation coordinate, accounting for the sign. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Gradient representations reuse known Green functions and boundary solutions. Differentiating a point-source image solution with respect to source position can construct an appropriately oriented dipole solution. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Losing the sign between source and observation derivatives, or differentiating <i>1/r</i> as if <i>r</i> were a single Cartesian coordinate. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> Starting with <i>G=1/(4πε<sub>0</sub>r)</i>, calculate <i>-p ∂ G/∂ z</i> and identify the angular form.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. Because <i>∂(1/r)/∂ z=-z/r<sup>3</sup></i>, the result is <i>pz/(4πε<sub>0</sub>r<sup>3</sup>)=pcosθ/(4πε<sub>0</sub>r<sup>2</sup>)</i>, the dipole potential. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 4 - The dipole potential as a gradient",
    "kind": "example"
   }
  ]
 },
 {
  "id": "5",
  "title": "The dipole approximation for an arbitrary distribution",
  "page": 16,
  "groups": [
   {
    "body": "<p>Develop a localized source's far-field expansion and identify its leading nonzero moment. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>At large distance the observer loses detailed source information. Net charge dominates when nonzero; otherwise a nonzero dipole dominates. If symmetry cancels both, a quadrupole or higher moment becomes the leading signature. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-06T-17-10.webp\" alt=\"Multipole Far Field · + · direction is tangent; density represents magnitude\"></button><figcaption>Monopole, dipole, and higher moments retain progressively finer source information and decay faster.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>For source size small compared with <i>r</i>,</p><span class=\"fl-display\">\\phi (\\mathbf r)=\\frac1{4\\pi\\epsilon_0}\\left[\\frac Qr+\\frac{\\mathbf p\\cdot \\hat{\\mathbf r}}{r^2}+O(r^{-3})\\right],\\quad  Q=\\int\\rho \\,d^3r',\\quad \\mathbf p=\\int\\mathbf r'\\rho \\,d^3r'</span><p>Expand <i>1/|</i> <b><i>r</i></b> <i>-</i> <b><i>r</i></b> <i>'|</i> in powers of <i>r'/r</i>. The zeroth term integrates to total charge and the first to dipole moment. Shifting the origin by <b><i>a</i></b> changes the dipole by <i>-Q</i> <b><i>a</i></b>, so a neutral distribution's dipole is origin independent. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Multipole reasoning explains why neutral molecules still interact and why distant measurements recover only a few source moments. Approximation error is organized by the small ratio of source size to observation distance. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Calling the dipole contribution leading when total charge is nonzero, or ignoring origin dependence for a charged distribution. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A compact distribution has <i>Q=0</i> but <b><i>p</i></b> <i>≠0</i>. Show why an origin shift leaves its leading far term unchanged.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. The moment change is <i>-Q</i> <b><i>a</i></b>, which vanishes. The leading potential is therefore the origin-independent dipole term proportional to <i>1/r<sup>2</sup></i>, and its field scales as <i>1/r<sup>3</sup></i>. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 5 - The dipole approximation for an arbitrary distribution",
    "kind": "example"
   }
  ]
 },
 {
  "id": "6",
  "title": "The fields of charged conductors",
  "page": 19,
  "groups": [
   {
    "body": "<p>Pose conductor problems using equipotential boundaries, normal derivatives, surface charge, and uniqueness. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Constant conductor potential does not imply uniform surface charge. Charge redistributes to enforce the boundary value, with large normal gradients and charge concentrations often appearing at tightly curved regions. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>On a conductor surface <i>S</i>,</p><span class=\"fl-display\">\\phi |_S=V_0,\\quad \\mathbf E_\\parallel=0,\\quad \\sigma =\\epsilon_0 E_{\\perp,\\mathrm{out}}=-\\epsilon_0 \\left.\\frac{\\partial \\phi }{\\partial  n}\\right|_{\\mathrm{out}}</span><p>In adjacent charge-free space, ∇ <i><sup>2</sup>φ=0</i>.</p><p>Solve Laplace's equation with each connected conductor at its prescribed constant potential and with the correct infinity condition. Then take the outward normal derivative to recover <i>σ</i>. If total conductor charges are specified, unknown potentials follow through capacitance coefficients. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>The framework underlies capacitance matrices, electrostatic sensors, shielding, and boundary-element computation. A numerical solution should be checked for boundary residual, charge conservation, and mesh convergence. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Assuming surface charge is uniform simply because a conductor is one equipotential. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A numerical solution gives <i>φ</i> outside a smooth conductor. Explain how to obtain <i>σ</i> and audit its sign.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. Use <i>σ=-ε<sub>0</sub>∂φ/∂ n</i>. For positive <i>σ</i>, potential decreases moving outward, so the outward derivative is negative and the formula returns a positive density. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 6 - The fields of charged conductors",
    "kind": "example"
   }
  ]
 },
 {
  "id": "7",
  "title": "The method of images",
  "page": 21,
  "groups": [
   {
    "body": "<p>Use fictitious charges outside a physical region to satisfy conductor boundary values, then justify the construction by uniqueness. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>An image is not a hidden charge in a conductor. It is a compact representation of the induced surface charge's field in a selected region. The mathematical field inside the excluded conductor is not part of the physical claim. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-06T-22-16.webp\" alt=\"Image Charge Plane · Image · input · Charge · relation · Plane · prediction · define the system, apply the field law, then test a limit\"></button><figcaption>An opposite mirror charge enforces zero potential on a grounded plane and reproduces induced force.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>An image candidate has the form</p><span class=\"fl-display\">\\phi (\\mathbf r)=\\frac1{4\\pi\\epsilon_0}\\Bigg(\\sum_{\\mathrm{real}}\\frac{q_i}{|\\mathbf r-\\mathbf r_i|}+\\sum_{\\mathrm{image}}\\frac{q'_j}{|\\mathbf r-\\mathbf r'_j|}\\Bigg)</span><p>with every image singularity outside the region in which the answer is claimed.</p><p>Choose images so the candidate has the correct real-source singularities, satisfies the potential equation in the physical region, matches every conductor boundary value, and has correct behavior at infinity. Uniqueness then makes the candidate equal to the physical solution there. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Images solve certain plane, sphere, and intersecting-boundary geometries and yield forces or induced density. Energy requires care because the induced charge pattern changes as the real charge is assembled or moved. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Treating image charges as physical sources, or using the candidate potential in a region containing an image singularity. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> List the source, equation, boundary, and infinity checks needed to accept an image construction.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. The real singularities must be correct, all images must lie outside the physical region, the differential equation must hold inside it, every boundary value must match, and the infinity condition must be correct. Uniqueness then supplies the proof. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 7 - The method of images",
    "kind": "example"
   }
  ]
 },
 {
  "id": "8",
  "title": "A point charge near a conducting plane",
  "page": 24,
  "groups": [
   {
    "body": "<p>Solve a grounded-plane problem with one opposite image and derive force, induced density, and assembly energy correctly. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>For a positive real charge, negative induced charge is densest directly below it and spreads laterally. A grounded reservoir can supply the net induced charge. The image force on the real particle is exact despite the image being fictional. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>For <i>q</i> at height <i>a</i> over a grounded plane, mirror <i>-q</i> to <i>-a</i>:</p><span class=\"fl-display\">\\phi (\\rho ,z)=\\frac q{4\\pi\\epsilon_0}\\Bigg[\\frac1{\\sqrt{\\rho ^2+(z-a)^2}}-\\frac1{\\sqrt{\\rho ^2+(z+a)^2}}\\Bigg],\\quad  z&gt;0</span><p>The force magnitude is <i>q<sup>2</sup>/(16πε<sub>0</sub>a<sup>2</sup>)</i>.</p><p>At <i>z=0</i>, the two distances are equal, so potential vanishes everywhere on the plane. The real charge feels the image field across separation <i>2a</i>. The normal derivative gives <i>σ(ρ)=-qa/[2π(ρ<sup>2</sup>+a<sup>2</sup>)<sup>3/2</sup>]</i>, whose integral is <i>-q</i>. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>The construction models charges near large electrodes and surface probes. Physical electrostatic energy equals one-half the naive real-image pair interaction because induced charge is built progressively as the source is brought in. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Using separation <i>a</i> instead of <i>2a</i> in the force, or assigning the full real-image interaction energy to the physical assembly. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A positive charge <i>q</i> is held at height <i>a</i>. Find its force and the plane's total induced charge.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. The image <i>-q</i> is <i>2a</i> away, so <b><i>F</i></b> <i>=-q<sup>2</sup></i> <b><i>z</i></b> <i>-hat/(16πε<sub>0</sub>a<sup>2</sup>)</i>. Integrating the induced density gives <i>-q</i>. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 8 - A point charge near a conducting plane",
    "kind": "example"
   }
  ]
 },
 {
  "id": "9",
  "title": "A point charge near a conducting sphere",
  "page": 26,
  "groups": [
   {
    "body": "<p>Construct the grounded-sphere image and distinguish grounded from isolated-neutral sphere constraints. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Grounding fixes the potential and permits net induced charge. An isolated neutral sphere instead constrains net charge to zero; an additional central image cancels the inversion image's total charge while shifting the sphere to another constant potential. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-06T-27-12.webp\" alt=\"Image Charge Sphere · + · direction is tangent; density represents magnitude\"></button><figcaption>A grounded sphere is represented by an interior inversion image with linked magnitude and position.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>For grounded sphere radius <i>R</i> and external charge <i>q</i> at center distance <i>a&gt;R</i>,</p><span class=\"fl-display\">q'=-q\\frac Ra,\\quad  b=\\frac{R^2}a</span><p>with the image placed inside on the center-to-charge line at radius <i>b</i>.</p><p>For points on the sphere, the ratio of distances to the real and inversion-point image is constant. The chosen charge ratio cancels potential everywhere on the spherical boundary. Correct exterior singularities and infinity behavior then allow uniqueness to prove the solution. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>The result describes attraction to spherical electrodes and approaches the plane behavior when source-surface separation is much smaller than the sphere radius. Curvature matters when that scale separation fails. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Using the grounded image system for a neutral isolated sphere without adding the charge required by neutrality. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> Verify that <i>b</i> lies inside and determine the large-<i>a</i> behavior of <i>q'</i> and <i>b</i>.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. Since <i>a&gt;R</i>, <i>b=R<sup>2</sup>/a&lt;R</i>. As <i>a→∞</i>, both <i>|q'|=|q|R/a</i> and <i>b</i> approach zero, so the induced response weakens. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 9 - A point charge near a conducting sphere",
    "kind": "example"
   }
  ]
 },
 {
  "id": "10",
  "title": "Condensers; parallel plates",
  "page": 29,
  "groups": [
   {
    "body": "<p>Define capacitance, derive the parallel-plate approximation, and connect charge, voltage, field, energy, and mechanical constraints. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Capacitance is a geometry-and-medium proportionality, not an amount of charge. Increasing area raises capacitance, while increasing separation lowers it. The response to motion differs according to whether charge or voltage is controlled. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-06T-30-11.webp\" alt=\"Parallel Plate Capacitor + + + - - - · boundary conditions determine field and stored energy\"></button><figcaption>Charge, nearly uniform field, voltage, capacitance, and energy form one consistent plate model.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>For conductors carrying <i>± Q</i>,</p><span class=\"fl-display\">C=\\frac Q{\\Delta V},\\quad  C_{\\mathrm{pp}}\\approx \\frac{\\epsilon_0 A}d,\\quad  U=\\frac{Q^2}{2C}=\\frac12 C(\\Delta V)^2=\\frac12 Q\\Delta V</span><p>Between ideal plates, <i>E≈Δ V/d</i>.</p><p>Opposite large sheets give <i>E=σ/ε<sub>0</sub>=Q/(ε<sub>0</sub>A)</i>. Multiplying by <i>d</i> gives <i>Δ V=Qd/(ε<sub>0</sub>A)</i>, hence <i>C=ε<sub>0</sub>A/d</i>. Energy gains a factor one-half because assembly voltage rises linearly from zero to its final value. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Capacitors store field energy, shape signals, and exert useful forces. Fringing makes the simple formula approximate when plate dimensions are not much larger than separation; exact capacitance is still defined by <i>Q/Δ V</i>. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Using <i>U=QΔ V</i> without the assembly factor one-half, or forgetting the voltage source in a fixed-voltage mechanical energy ledger. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A parallel-plate capacitor remains connected to a fixed-voltage source while its separation increases. Predict changes in capacitance, charge, and capacitor field energy.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. Because <i>C=ε<sub>0</sub>A/d</i>, <i>C</i> falls. At fixed voltage, <i>Q=CV</i> and <i>U=½CV<sup>2</sup></i> also fall; charge and energy exchange with the source. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 10 - Condensers; parallel plates",
    "kind": "example"
   }
  ]
 },
 {
  "id": "11",
  "title": "High-voltage breakdown",
  "page": 32,
  "groups": [
   {
    "body": "<p>Explain how strong local fields make an insulating medium conductive and why geometry and environment determine thresholds. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Breakdown is a change in the material-plus-field response, not a failure of electrostatics. The ideal insulating solution often predicts where its own assumptions first become inconsistent as the local maximum field rises. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>A carrier's energy gain between collisions is estimated by</p><span class=\"fl-display\">\\Delta K\\sim eE\\ell</span><p>where <i>ℓ</i> is its mean distance between collisions. When gained energy supports ionization, carrier multiplication can become an avalanche. In vacuum, high surface field can produce quantum field emission.</p><p>An accelerated electron can ionize a molecule and create additional carriers. Pressure changes both collision distance and target density, so breakdown voltage is not a universal constant times gap. Surface curvature enhances local field and can initiate discharge below an average <i>V/d</i> estimate. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Practical insulation uses rounded electrodes, clean surfaces, suitable pressure, adequate spacing, and chosen dielectrics. Corona, sparks, arcs, and lightning share ionization ingredients but differ in geometry and time development. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Quoting one breakdown field for every pressure, waveform, gap, and surface, or continuing to apply an insulating solution after a conducting channel forms. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> Two equal-gap devices have the same applied voltage, but one has a sharp tip. Predict which breaks down first and why average field is inadequate.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. The sharp device generally fails first because curvature concentrates surface charge and raises local <i>E</i>. Breakdown begins at the local maximum, not at the average <i>V/d</i>. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 11 - High-voltage breakdown",
    "kind": "example"
   }
  ]
 },
 {
  "id": "12",
  "title": "The field-emission microscope",
  "page": 34,
  "groups": [
   {
    "body": "<p>Connect sharp-tip electrostatics and quantum field emission to a magnified projection of surface structure. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Brightness is not a direct photograph of surface height. It depends on local work function, adsorbates, field, trajectory mapping, and detector response. The electrostatic field is classical, while emission through the barrier is quantum mechanical. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>For a sharp conducting tip of radius <i>R</i>, the apex field scales roughly as</p><span class=\"fl-display\">E_{\\mathrm{tip}}\\sim\\beta \\frac VR</span><p>where <i>β</i> encodes the full electrode geometry. Electrons tunnel from high-field regions and follow diverging trajectories toward a distant screen.</p><p>One conductor potential requires a steep normal gradient near a small-radius apex. The field thins the surface barrier enough for quantum tunneling. A narrow bundle of neighboring emission sites expands to a much larger separation at the fluorescent screen, creating projection magnification. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>The instrument displays atomic-scale surface changes and shows how boundary-value electrostatics designs a measurement. Calibration must separate geometric magnification from changes in emission probability. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Explaining tunneling as ordinary classical over-the-barrier motion, or interpreting every bright region as a taller surface atom. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A tip radius decreases at roughly fixed voltage and surrounding geometry. Predict the apex field, emission sensitivity, and projection magnification.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. The local field increases approximately as <i>1/R</i>, strongly enhancing tunneling. The smaller emitting region and diverging trajectories generally increase magnification, though exact values require the complete boundary and emission model. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 12 - The field-emission microscope",
    "kind": "example"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 37,
  "groups": [
   {
    "body": "<p>The chapter's official sequence is: Equations of the electrostatic potential; The electric dipole; Remarks on vector equations; The dipole potential as a gradient; The dipole approximation for an arbitrary distribution; The fields of charged conductors; The method of images; A point charge near a conducting plane; A point charge near a conducting sphere; Condensers; parallel plates; High-voltage breakdown; The field-emission microscope. Together these sections connect sources, fields, potentials, integral laws, local equations, and boundary behavior. The most reliable problem-solving hierarchy is: identify the electrostatic region; exploit symmetry; choose field, potential, flux, or energy as the representation; impose all source and boundary data; then check dimensions, direction, continuity, and limiting behavior.</p>",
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
