Feynman.add('2-05', 'lessons', [
 {
  "id": "1",
  "title": "Electrostatics is Gauss' law plus ...",
  "page": 6,
  "groups": [
   {
    "body": "<p>Understand why Gauss' source equation must be combined with zero curl and boundary data to determine an electrostatic field. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Gauss' law identifies where field lines begin and end. The curl equation prevents static field lines from circulating with nonzero work. Boundaries encode electrodes, conductors, and behavior at infinity. All three are parts of one problem statement. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-05T-06-17.webp\" alt=\"Conductor Equilibrium · Conductor · input · Equilibrium · relation · Equilibrium · prediction · define the system, apply the field law, then test a limit\"></button><figcaption>Mobile charge rearranges until the conductor interior is field-free and the surface is equipotential.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>The compact field equations are</p><span class=\"fl-display\">\\nabla \\cdot \\mathbf E=\\frac{\\rho }{\\epsilon_0 },\\quad \\nabla \\times\\mathbf E=\\mathbf 0</span><p>Equivalently, <b><i>E</i></b> <i>=-</i> ∇ <i>φ</i> and ∇ <i><sup>2</sup>φ=-ρ/ε<sub>0</sub></i>, supplemented by physical boundary conditions.</p><p>Divergence alone cannot distinguish fields that share the same sources but differ by a divergence-free addition. The zero-curl condition eliminates circulating electrostatic additions, while specified potentials or normal fields on boundaries select the physical solution. A uniqueness theorem formalizes this logic. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>This viewpoint explains why a Gaussian surface is powerful in high symmetry but insufficient for a lopsided charge distribution. The integral flux may be known while the field varies around the surface in an undetermined way. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Saying 'Gauss' law gives the field' without demonstrating symmetry, zero curl, and the needed boundary behavior. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> Compare a point charge alone with the same point charge plus an externally imposed uniform field. Explain why the two configurations have identical divergence away from boundaries but different physical fields.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. Both fields have the same local source divergence because the uniform addition has zero divergence. The uniform field also has zero curl, so a boundary condition-such as the field approaching zero at infinity-is needed to exclude it for the isolated-charge problem. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 1 - Electrostatics is Gauss' law plus ...",
    "kind": "example"
   }
  ]
 },
 {
  "id": "2",
  "title": "Equilibrium in an electrostatic field",
  "page": 9,
  "groups": [
   {
    "body": "<p>Distinguish mechanical equilibrium of a charge from electrostatic field conditions and analyze stability using potential energy. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>A zero field is analogous to a level tangent on an energy landscape. It can be a minimum, maximum, or saddle. Forces from gravity, springs, constraints, or material stresses may shift the equilibrium without changing the electric field law. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>For a particle of charge <i>q</i>, equilibrium requires</p><span class=\"fl-display\">\\mathbf F=q\\mathbf E+\\mathbf F_{\\mathrm{other}}=\\mathbf 0</span><p>If only electrostatic force acts and <i>q≠0</i>, then <b><i>E</i></b> <i>=</i> <b><i>0</i></b> at equilibrium. Stability requires a local minimum of total potential energy, not merely zero first derivative.</p><p>Expand a one-dimensional potential energy near an equilibrium point: <i>U(x)=U<sub>0</sub>+½ U''(x<sub>0</sub>)(x-x<sub>0</sub>)<sup>2</sup>+..</i> Positive curvature gives restoring force; negative curvature gives instability. In three dimensions, all independent curvatures must support a minimum for stable confinement. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Equilibrium analysis underlies levitation, traps, and charge motion near electrodes. Pure static electric fields cannot generally create a stable three-dimensional trap for a free point charge in a charge-free region; time dependence, magnetic fields, or other forces can change that conclusion. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Calling every point with <b><i>E</i></b> <i>=0</i> stable, or ignoring non-electrical forces in the force ledger. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> Near <i>x=0</i>, a charged bead has total potential energy <i>U(x)=U<sub>0</sub>+ax<sup>2</sup>+bx<sup>4</sup></i>. Classify the equilibrium for <i>a&gt;0</i>, <i>a&lt;0</i>, and <i>a=0,b&gt;0</i>.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. At the origin the first derivative vanishes. For <i>a&gt;0</i>, positive quadratic curvature gives stable equilibrium. For <i>a&lt;0</i>, the origin is unstable. When <i>a=0,b&gt;0</i>, the quartic term still produces a flat but stable minimum. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 2 - Equilibrium in an electrostatic field",
    "kind": "example"
   }
  ]
 },
 {
  "id": "3",
  "title": "Equilibrium with conductors",
  "page": 11,
  "groups": [
   {
    "body": "<p>Derive the central properties of ideal conductors in electrostatic equilibrium. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Excess charge resides on surfaces because mobile charge rearranges until the interior force vanishes. This is an equilibrium conclusion for an ideal conductor, not a statement that conductors never contain microscopic charges or currents during transients. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-05T-12-10.webp\" alt=\"Line Charge Gaussian · closed surface + · outward normal fixes the sign of flux\"></button><figcaption>A coaxial cylinder converts line-charge symmetry into the inverse-distance field.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>Inside the conducting material,</p><span class=\"fl-display\">\\mathbf E=\\mathbf 0,\\quad \\phi =\\text{constant},\\quad \\rho _{\\mathrm{bulk}}=0</span><p>At a smooth surface in vacuum, <i>E <sub>⊥,out</sub>-E <sub>⊥,in</sub>=σ/ε<sub>0</sub></i> and the tangential electrostatic field is continuous, so <b><i>E</i></b><i><sub>out</sub>=(σ/ε<sub>0</sub>)</i> <b><i>n</i></b> <i>-hat</i>.</p><p>If an interior field persisted, mobile charges would accelerate and the state would not be static. Zero field makes every path inside have zero potential difference. A thin Gaussian pillbox then converts the normal jump into surface charge density. A tiny rectangular loop gives tangential continuity; with zero inside tangential field, the outside field must be normal. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>These rules predict equipotential electrodes, electrostatic shielding, and large fields where surface charge concentrates. They are also boundary conditions for solving Laplace's equation in the surrounding vacuum. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Using <i>E=0</i> everywhere including just outside, or claiming that constant potential must equal zero. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A smooth conductor surface carries local density <i>σ&gt;0</i>. Use a pillbox and a small loop to determine the immediately exterior normal and tangential field components.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. The pillbox gives <i>E <sub>⊥,out</sub>=σ/ε<sub>0</sub></i> because the interior field is zero. Tangential continuity gives <i>E <sub>∥,out</sub>=0</i>. Thus the field is outward and normal. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 3 - Equilibrium with conductors",
    "kind": "example"
   }
  ]
 },
 {
  "id": "4",
  "title": "Stability of atoms",
  "page": 14,
  "groups": [
   {
    "body": "<p>Explain why classical electrostatic equilibrium cannot by itself account for stable atoms and identify the role of quantum physics. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>The failure is informative: electrostatic attraction is real, but a complete atomic model requires quantum states, wave behavior, and uncertainty. Stability arises from the spectrum and structure of quantum mechanics, not a hidden classical static balance. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-05T-15-11.webp\" alt=\"Sheet Charge Field · + · direction is tangent; density represents magnitude\"></button><figcaption>One sheet produces equal fields on both sides; opposite sheets add between and cancel outside.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>In a charge-free region, ∇ <i><sup>2</sup>φ=0</i>. At a hypothetical three-dimensional local minimum of <i>φ</i>, all principal second derivatives would be nonnegative and at least one positive, contradicting their zero sum. This is one form of the electrostatic no-stable-trap argument.</p><p>For a positive test charge, stable equilibrium would require a local minimum of <i>qφ</i>; for a negative charge it would require a local maximum of <i>φ</i>. Harmonic functions have no strict interior extrema. Moreover, a classical orbiting electron radiates when accelerated, so a classical planetary atom is not stable dynamically either. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Earnshaw-type reasoning helps identify when feedback, time-varying fields, diamagnetism, or quantum constraints are essential in traps and matter. It also teaches the danger of forcing a classical model beyond its scale of validity. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Concluding that Coulomb's law is false because classical atoms are unstable, or invoking centrifugal force as a permanent classical cure despite radiation. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> Use Laplace's equation to explain why a charge-free electrostatic potential cannot have a strict isolated minimum, then state why that result does not rule out quantum bound states.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. At an interior minimum the curvature sum would be positive, but ∇ <i><sup>2</sup>φ=0</i>. Quantum bound states are not classical point charges at rest in a potential minimum; their stability follows from wave-state energy eigenvalues and uncertainty. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 4 - Stability of atoms",
    "kind": "example"
   }
  ]
 },
 {
  "id": "5",
  "title": "The field of a line charge",
  "page": 17,
  "groups": [
   {
    "body": "<p>Use cylindrical symmetry and a coaxial Gaussian surface to obtain the field of an ideal infinite line charge. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>The field spreads across cylindrical area proportional to distance, so it falls as <i>1/s</i>, more slowly than a point field. An infinite line has no finite potential reference at infinity, so potential differences are the natural quantities. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>For uniform line density <i>λ</i>,</p><span class=\"fl-display\">\\mathbf E(s)=\\frac{\\lambda }{2\\pi\\epsilon_0 s}\\hat{\\mathbf s},\\quad \\phi (s_2)-\\phi (s_1)=-\\frac{\\lambda }{2\\pi\\epsilon_0 }\\ln\\frac{s_2}{s_1}</span><p>The symbol <i>s</i> is perpendicular distance from the line.</p><p>A coaxial cylinder of radius <i>s</i> and length <i>L</i> has zero flux through its end caps because the radial field is tangent there. The curved-surface flux is <i>E(2π sL)</i>, and the enclosed charge is <i>λ L</i>. Canceling <i>L</i> gives the inverse-first-power field. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Long wires, coaxial cables away from their ends, and charged filaments can be approximated by the ideal line. End effects break translational symmetry and require a finite-line integral or numerical solution. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Using spherical area and obtaining <i>1/s<sup>2</sup></i>, or setting the infinite-line potential to zero at infinity without noticing the logarithmic divergence. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> An infinite line has <i>λ=2.0 nC m<sup>−1</sup></i>. Find the field magnitude at <i>s=5.0 cm</i> symbolically and state how it changes if distance doubles.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. The magnitude is <i>E=λ/(2πε<sub>0</sub>s)</i>. Doubling <i>s</i> halves the field. The direction is radially outward for positive <i>λ</i> and inward for negative <i>λ</i>. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 5 - The field of a line charge",
    "kind": "example"
   }
  ]
 },
 {
  "id": "6",
  "title": "A sheet of charge; two sheets",
  "page": 19,
  "groups": [
   {
    "body": "<p>Use planar symmetry to find fields of one infinite sheet and of parallel sheet pairs. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>The ideal single-sheet field is independent of distance because the available planar area does not spread. The infinite energy and nonvanishing far field warn that an infinite sheet is an approximation to a finite plate near its center. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-05T-20-10.webp\" alt=\"Spherical Shell Field · + · direction is tangent; density represents magnitude\"></button><figcaption>A charged spherical shell has zero interior field but a nonzero constant interior potential.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>An isolated infinite sheet gives</p><span class=\"fl-display\">|\\mathbf E|=\\frac{|\\sigma |}{2\\epsilon_0 }</span><p>on each side, normal to the plane. Two sheets superpose: opposite densities <i>+σ</i> and <i>-σ</i> give <i>|</i> <b><i>E</i></b> <i>|=σ/ε<sub>0</sub></i> between them and zero outside; equal signs cancel between and add outside.</p><p>A pillbox crossing one sheet has flux through two faces, <i>2EA</i>, and encloses <i>σ A</i>. This gives the factor one-half. For two sheets, draw the direction of each sheet's field in each spatial region before adding vectors. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Parallel-plate capacitors exploit cancellation outside and addition inside. Fringing near edges becomes important when separation is not small compared with plate dimensions. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Forgetting that a nonconducting sheet has fields on both sides, or multiplying by two twice when combining opposite plates. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> Two infinite sheets at <i>z=± d/2</i> carry <i>+σ</i> and <i>-σ</i>. Determine the field in all three regions and the potential difference from the negative to positive plate.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. Outside, the two sheet fields cancel. Between them, the field has magnitude <i>σ/ε<sub>0</sub></i> from positive to negative. Therefore <i>φ<sub>+</sub>-φ<sub>-</sub>=σ d/ε<sub>0</sub></i>. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 6 - A sheet of charge; two sheets",
    "kind": "example"
   }
  ]
 },
 {
  "id": "7",
  "title": "A sphere of charge; a spherical shell",
  "page": 22,
  "groups": [
   {
    "body": "<p>Apply Gauss' law to conducting and nonconducting spheres and distinguish field from potential inside a shell. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>A conductor and a prescribed uniform surface shell share this spherical result, although their charge behavior under perturbation differs. Zero interior field does not mean zero potential; it means spatially constant potential. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-05T-23-17.webp\" alt=\"Inverse Square Test · Inverse · input · Square · relation · Test · prediction · define the system, apply the field law, then test a limit\"></button><figcaption>Concentric-sphere flux tests convert a small exponent deviation into a measurable radial trend.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>A thin spherical shell of total charge <i>Q</i> has</p><span class=\"fl-display\">\\mathbf E=\\mathbf 0\\ (r&lt;R),\\quad \\mathbf E=\\frac Q{4\\pi\\epsilon_0r^2}\\hat{\\mathbf r}\\ (r&gt;R)</span><p>With zero potential at infinity, <i>φ=Q/(4πε<sub>0</sub>R)</i> throughout the interior.</p><p>A centered Gaussian sphere inside encloses zero charge; rotational symmetry makes the field uniform on that surface, so it vanishes. Outside, the Gaussian surface encloses all <i>Q</i>. Integrating the exterior field and enforcing potential continuity gives the constant interior potential. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Spherical shells model shielding and isolate the distinction between local field and energy reference. Nested shells can be solved region by region using superposition. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Setting the interior potential to zero automatically, or applying the outside point-charge formula at radii inside the shell. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A thin shell of radius <i>R</i> carries <i>Q</i>. Find the work required to move a test charge <i>q</i> from the center to just inside the surface.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. The potential is constant everywhere inside, so <i>Δφ=0</i> and the quasistatic electric work is zero. This remains true even though the common interior potential relative to infinity is nonzero. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 7 - A sphere of charge; a spherical shell",
    "kind": "example"
   }
  ]
 },
 {
  "id": "8",
  "title": "Is the field of a point charge exactly 1/r2?",
  "page": 25,
  "groups": [
   {
    "body": "<p>Connect the inverse-square law to flux conservation and explain how experiments constrain possible deviations. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Experimental confirmation always has a scale range and uncertainty. 'Exactly' is a claim about the physical law; measurements bound deviation parameters rather than proving a real-number exponent with infinite precision. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>A common deviation model writes <i>E(r) ∝ r<sup>−(2+δ)</sup></i> or a screened form <i>φ(r) ∝ e<sup>−r/ℓ</sup>/r</i>. For a pure power, spherical flux scales as <i>r<sup>2</sup>E(r) ∝ r<sup>−δ</sup></i>, so nonzero <i>δ</i> would make flux depend on sphere radius in empty space.</p><p>Gauss' law in three spatial dimensions predicts constant flux through concentric empty spheres. Because area grows as <i>r<sup>2</sup></i>, an isolated point source then has <i>E ∝ 1/r<sup>2</sup></i>. A measured residual field inside a carefully shielded conductor can constrain departures from the inverse-square law or a finite photon range. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Null experiments are powerful because the standard theory predicts zero. Geometry, leakage, patch potentials, and detector calibration must be controlled so a systematic offset is not mistaken for new physics. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Claiming one finite-precision experiment proves the exponent exactly, or assuming inverse-square behavior is independent of spatial dimension. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> Suppose <i>E(r)=Cr<sup>−(2+δ)</sup></i>. Derive the ratio of fluxes through spheres of radii <i>2R</i> and <i>R</i>, and expand for small <i>δ</i>.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. The ratio is <i>2<sup>−δ</sup></i>. For <i>|δ|&lt;&lt;1</i>, <i>2<sup>−δ</sup>=e<sup>−δln2</sup>≈1-δln2</i>. A measured radial flux change therefore directly constrains <i>δ</i>. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 8 - Is the field of a point charge exactly 1/r2?",
    "kind": "example"
   }
  ]
 },
 {
  "id": "9",
  "title": "The fields of a conductor",
  "page": 27,
  "groups": [
   {
    "body": "<p>Relate conductor surface geometry, surface charge density, exterior field, and electrostatic pressure. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Surface charge generally becomes larger where curvature is sharp because the equipotential boundary must turn the surrounding potential rapidly. The normal field is correspondingly large, encouraging corona and breakdown. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-05T-28-17.webp\" alt=\"Conductor Cavity · Conductor · input · Cavity · relation · Cavity · prediction · define the system, apply the field law, then test a limit\"></button><figcaption>Gaussian and uniqueness arguments fix shielding and induced-charge totals in a conductor cavity.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>Immediately outside a smooth conductor,</p><span class=\"fl-display\">\\mathbf E=\\frac{\\sigma }{\\epsilon_0 }\\hat{\\mathbf n},\\quad  u_E=\\frac{\\epsilon_0 E^2}2,\\quad  p_{\\mathrm{elec}}=\\frac{\\sigma ^2}{2\\epsilon_0 }=\\frac{\\epsilon_0 E^2}2</span><p>The factor one-half in the force uses the field of all other charge, excluding a surface element's singular self-field.</p><p>A pillbox gives the field jump. To find force on a small surface patch, average the fields immediately outside and inside after removing the patch's self-field; the effective external field is <i>σ/(2ε<sub>0</sub>)</i>. Multiplying by patch charge <i>σ dA</i> yields outward pressure <i>σ<sup>2</sup>/(2ε<sub>0</sub>)</i>. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Electrostatic pressure estimates stresses on charged droplets and capacitor plates. High curvature explains lightning rods and field emission, while the constant-potential condition helps map unknown surface charge distributions. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Using the full exterior field as the force-producing field on the same surface patch and thereby missing the one-half factor. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A conductor surface has local density <i>σ</i>. Derive the outward force per area by separating the patch's own field from the field produced by the rest of the conductor.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. The discontinuity shows the patch contributes <i>σ/(2ε<sub>0</sub>)</i> on either side. Because the total inside field is zero, the rest of the conductor supplies <i>σ/(2ε<sub>0</sub>)</i> outward at the patch. Thus <i>F/dA=σ[σ/(2ε<sub>0</sub>)]</i>. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 9 - The fields of a conductor",
    "kind": "example"
   }
  ]
 },
 {
  "id": "10",
  "title": "The field in a cavity of a conductor",
  "page": 30,
  "groups": [
   {
    "body": "<p>Analyze empty and charged cavities inside conductors using equilibrium, Gauss' law, and uniqueness. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>A closed conductor shields an empty cavity from external static fields. With an internal charge the cavity field need not be zero and depends on geometry, but the surrounding conducting material remains field-free in equilibrium. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>For an empty closed cavity in a conductor at electrostatic equilibrium,</p><span class=\"fl-display\">\\mathbf E_{\\mathrm{cavity}}=\\mathbf 0</span><p>when no charges are placed inside and no separate potentials are imposed on internal conductors. If a charge <i>q</i> is placed in a cavity, the net induced charge on the inner surface is <i>-q</i>.</p><p>The cavity wall is one equipotential. The constant potential is a solution of Laplace's equation inside an empty cavity, and uniqueness makes it the only solution. With an internal charge, a Gaussian surface lying in the conductor encloses zero net charge because its field is zero, so the enclosed inner-surface charge must cancel <i>q</i>. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Faraday cages, shielded cables, and sensitive instruments exploit this boundary property. Apertures, finite conductivity, changing fields, and seams limit real shielding and introduce frequency dependence. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Using Gauss' law alone to claim the field in a charged or asymmetric cavity is zero, or forgetting that induced inner-surface charge has net <i>-q</i>. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A neutral isolated conductor contains a cavity. A point charge <i>q</i> is placed inside without touching. Find the net induced charges on the inner and outer surfaces.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. A Gaussian surface in the metal requires inner-surface charge <i>-q</i>. The conductor itself remains neutral, so its outer surface carries net <i>+q</i>. Their detailed distributions depend on geometry, but these totals do not. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 10 - The field in a cavity of a conductor",
    "kind": "example"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 32,
  "groups": [
   {
    "body": "<p>The chapter's official sequence is: Electrostatics is Gauss' law plus ...; Equilibrium in an electrostatic field; Equilibrium with conductors; Stability of atoms; The field of a line charge; A sheet of charge; two sheets; A sphere of charge; a spherical shell; Is the field of a point charge exactly <i>1/r<sup>2</sup></i>?; The fields of a conductor; The field in a cavity of a conductor. Together these sections connect sources, fields, potentials, integral laws, local equations, and boundary behavior. The most reliable problem-solving hierarchy is: identify the electrostatic region; exploit symmetry; choose field, potential, flux, or energy as the representation; impose all source and boundary data; then check dimensions, direction, continuity, and limiting behavior.</p>",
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
