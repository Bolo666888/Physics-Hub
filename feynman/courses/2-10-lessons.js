Feynman.add('2-10', 'lessons', [
 {
  "id": "1",
  "title": "The dielectric constant",
  "page": 5,
  "groups": [
   {
    "body": "<p>Interpret capacitor experiments that define relative permittivity and distinguish fixed-charge from fixed-voltage controls. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>The dimensionless <i>κ</i> summarizes a material's linear static response under specified temperature, frequency, field strength, and direction. It is not a universal number detached from experimental conditions. Vacuum has <i>κ=1</i>; ordinary passive linear materials generally have <i>κ&gt;1</i>. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-10T-05-14.webp\" alt=\"Polarization Dipoles + + + - - - · - + · - + · - + · boundary conditions determine field and stored energy\"></button><figcaption>Microscopic dipoles average to the polarization vector, dipole moment per unit volume.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>For a linear homogeneous dielectric completely filling an ideal capacitor,</p><span class=\"fl-display\">C=\\kappa C_0,\\quad\\varepsilon=\\kappa\\epsilon_0 ,\\quad\\kappa=1+\\chi _e</span><p>At fixed free charge, <i>E=E<sub>0</sub>/κ</i> and <i>V=V<sub>0</sub>/κ</i>. At fixed voltage, free plate charge increases to <i>κ Q<sub>0</sub></i>.</p><p>Begin with a vacuum capacitor, isolate it so <i>Q<sub>free</sub></i> cannot change, and insert a dielectric. The measured voltage falls, so <i>C=Q/V</i> rises. Reconnect a voltage source instead and the source supplies extra free charge until the old voltage is restored. These are two ensembles, not contradictory reports about one process. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Capacitance measurements infer dielectric response, and the same response affects energy storage, cable impedance, forces, and signal delay. Partial filling and fringing require solving the actual field rather than replacing every vacuum expression by one global factor. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Mixing fixed-<i>Q</i> and fixed-<i>V</i> conclusions, or calling dielectric constant an immutable scalar for anisotropic, nonlinear, dispersive, or lossy matter. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> An isolated parallel-plate capacitor is fully filled by a dielectric with <i>κ=4</i>. Find the new <i>C</i>, <i>V</i>, <i>E</i>, and stored energy in terms of their vacuum values.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. Free <i>Q</i> is fixed, so <i>C=4C<sub>0</sub></i>, <i>V=V<sub>0</sub>/4</i>, <i>E=E<sub>0</sub>/4</i>, and <i>U=Q<sup>2</sup>/(2C)=U<sub>0</sub>/4</i>. If a source held <i>V</i> fixed instead, <i>Q</i> and capacitor energy would rise by four. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 1 - The dielectric constant",
    "kind": "example"
   }
  ]
 },
 {
  "id": "2",
  "title": "The polarization vector P",
  "page": 7,
  "groups": [
   {
    "body": "<p>Define polarization as electric dipole moment per volume and connect microscopic displacement to macroscopic response. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Polarization points from the effective negative bound charge toward positive bound charge. A uniform <b><i>P</i></b> contains aligned microscopic dipoles whose neighboring internal charges cancel, leaving a charge effect mainly at the material boundary. Spatial variation prevents complete cancellation in the bulk. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-10T-08-14.webp\" alt=\"Bound Charge Surface + + + - - - · - + · - + · - + · boundary conditions determine field and stored energy\"></button><figcaption>Divergence of polarization creates bulk bound charge while its outward normal component creates surface bound charge.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>For a small representative volume <i>Δ V</i>,</p><span class=\"fl-display\">\\mathbf P=\\lim_{\\Delta V\\to\\text{macro small}}\\frac{\\sum_i\\mathbf p_i}{\\Delta V}</span><p>In a linear isotropic local dielectric, <b><i>P</i></b> <i>=ε<sub>0</sub>χ<sub>e</sub></i> <b><i>E</i></b>, so <b><i>D</i></b> <i>=ε<sub>0</sub></i> <b><i>E</i></b> <i>+</i> <b><i>P</i></b> <i>=ε</i> <b><i>E</i></b>.</p><p>A field can slightly separate positive and negative charge clouds, align permanent molecular dipoles against thermal disorder, or move ions in a lattice. Average over a volume large relative to molecules but small relative to field variation. The resulting dipole moment per volume is a smooth macroscopic vector. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>The relation between <b><i>P</i></b> and <b><i>E</i></b> is a constitutive law, not a Maxwell identity. Crystals may require a tensor susceptibility, strong fields may produce nonlinear response, and time-varying response may lag and dissipate energy. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Confusing <b><i>P</i></b> with electric field or with free charge density, or assuming <b><i>P</i></b> <i>=ε<sub>0</sub>χ<sub>e</sub></i> <b><i>E</i></b> for every material and field history. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A material contains number density <i>n</i> of identical induced dipoles <b><i>p</i></b><i><sub>mol</sub>=α</i> <b><i>E</i></b><i><sub>loc</sub></i>. Write its macroscopic polarization and identify why <b><i>E</i></b><i><sub>loc</sub></i> need not equal the averaged <b><i>E</i></b>.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. The coarse-grained polarization is <b><i>P</i></b> <i>=n</i> <b><i>p</i></b><i><sub>mol</sub>=nα</i> <b><i>E</i></b><i><sub>loc</sub></i>. Nearby molecular fields can differ from the spatially averaged macroscopic field, so deriving <i>χ<sub>e</sub></i> from <i>α</i> may require a local-field correction. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 2 - The polarization vector P",
    "kind": "example"
   }
  ]
 },
 {
  "id": "3",
  "title": "Polarization charges",
  "page": 10,
  "groups": [
   {
    "body": "<p>Derive bound surface and volume charge from a polarization field and connect them to the ordinary electric field. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>For a uniformly polarized cylinder, <i>ρ<sub>b</sub>=0</i> in the bulk, while end faces carry <i>± P</i> and side walls carry zero when <b><i>P</i></b> is axial. These are real electromagnetic source charges constrained within matter, even though they are labeled bound to distinguish them from externally supplied free charge. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-10T-11-12.webp\" alt=\"Displacement Field Gauss · closed surface + · outward normal fixes the sign of flux\"></button><figcaption>Displacement-field flux counts enclosed free charge while electric-field divergence counts all charge.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>Polarization is equivalent, for macroscopic electrostatics, to bound charge densities</p><span class=\"fl-display\">\\rho _\\mathrm b=-\\nabla \\cdot \\mathbf P,\\quad\\sigma _\\mathrm b=\\mathbf P\\cdot \\hat{\\mathbf n}</span><p>where <b><i>n</i></b> <i>-hat</i> points outward from the dielectric. Total source charge is <i>ρ<sub>tot</sub>=ρ<sub>free</sub>+ρ<sub>b</sub></i>.</p><p>Represent each tiny volume as a dipole. Charges on adjacent faces cancel when their dipole densities match. At an outer surface the uncanceled normal component gives <i>σ<sub>b</sub></i>. If polarization changes with position, unequal internal cancellation leaves <i>-</i> ∇ <i>·</i> <b><i>P</i></b>. Applying the divergence theorem confirms that total bound volume plus surface charge of a finite polarized body is zero when polarization simply terminates at its boundary. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Computing bound charge turns a material problem into an ordinary Coulomb or Poisson problem for <b><i>E</i></b>. At interfaces, use the correct outward normal for each body and keep separate any deliberately deposited free surface charge. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Reversing the sign of <i>ρ<sub>b</sub></i>, using the tangential component in <i>σ<sub>b</sub></i>, or claiming uniform polarization creates a nonzero bulk bound density. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A dielectric sphere has uniform polarization <b><i>P</i></b> <i>=P<sub>0</sub></i> <b><i>z</i></b> <i>-hat</i>. Find its bulk and surface bound charge and verify the net bound charge is zero.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. The bulk divergence is zero, so <i>ρ<sub>b</sub>=0</i>. On the spherical surface, <i>σ<sub>b</sub>=P<sub>0</sub>cosθ</i>. Its integral vanishes because positive northern and negative southern contributions cancel. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 3 - Polarization charges",
    "kind": "example"
   }
  ]
 },
 {
  "id": "4",
  "title": "The electrostatic equations with dielectrics",
  "page": 13,
  "groups": [
   {
    "body": "<p>Use <b><i>D</i></b> to organize free-charge boundary data while retaining <b><i>E</i></b> and all charge as the fundamental electrostatic description. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>The displacement field is a powerful accounting field: its flux tracks free charge. It is not generally the force per unit charge, and its lines need not follow electric field lines in anisotropic matter. The fundamental static curl equation belongs to <b><i>E</i></b>, while <b><i>D</i></b> has no universal independent curl law. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-10T-14-14.webp\" alt=\"Dielectric Force Energy + + + - - - · - + · - + · - + · boundary conditions determine field and stored energy\"></button><figcaption>A partially inserted dielectric moves toward larger capacitance under both fixed-charge and fixed-voltage controls.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>Define</p><span class=\"fl-display\">\\mathbf D=\\epsilon_0 \\mathbf E+\\mathbf P</span><p>Then</p><span class=\"fl-display\">\\nabla \\cdot \\mathbf D=\\rho _\\mathrm{free},\\quad\\nabla \\times\\mathbf E=\\mathbf 0,\\quad\\nabla \\cdot \\mathbf E=\\frac{\\rho _\\mathrm{free}+\\rho _\\mathrm b}{\\epsilon_0 }</span><p>Across an interface, <i>(</i> <b><i>D</i></b><i><sub>2</sub>-</i> <b><i>D</i></b><i><sub>1</sub>)·</i> <b><i>n</i></b> <i>-hat=σ<sub>free</sub></i> and <i>(</i> <b><i>E</i></b><i><sub>2</sub>-</i> <b><i>E</i></b><i><sub>1</sub>)×</i> <b><i>n</i></b> <i>-hat=</i> <b><i>0</i></b>.</p><p>Insert <i>ρ<sub>b</sub>=-</i> ∇ <i>·</i> <b><i>P</i></b> into Gauss' law for <b><i>E</i></b>, then collect <i>ε<sub>0</sub></i> <b><i>E</i></b> <i>+</i> <b><i>P</i></b> under one divergence. This algebra removes bound charge from the right side but does not remove it physically. A constitutive relation is still required before <b><i>D</i></b> determines <b><i>E</i></b>. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>For a linear isotropic homogeneous region, <b><i>D</i></b> <i>=ε</i> <b><i>E</i></b> closes the equations. At an interface without free surface charge, normal <i>D</i> is continuous while normal <i>E</i> can jump as permittivity changes; tangential <i>E</i> remains continuous. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Treating ∇ <i>·</i> <b><i>D</i></b> <i>=ρ<sub>free</sub></i> as sufficient without a constitutive law and boundary conditions, or using <b><i>D</i></b> in the Lorentz force <i>q</i> <b><i>E</i></b>. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A planar interface separates linear dielectrics <i>ε<sub>1</sub></i> and <i>ε<sub>2</sub></i> with no free surface charge. Derive the normal and tangential field relations.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. Normal <i>D</i> continuity gives <i>ε<sub>1</sub>E<sub>1n</sub>=ε<sub>2</sub>E<sub>2n</sub></i>. Electrostatic tangential continuity gives <i>E<sub>1t</sub>=E<sub>2t</sub></i>. Thus field direction generally refracts at the interface unless the incidence is purely normal or tangential. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 4 - The electrostatic equations with dielectrics",
    "kind": "example"
   }
  ]
 },
 {
  "id": "5",
  "title": "Fields and forces with dielectrics",
  "page": 16,
  "groups": [
   {
    "body": "<p>Analyze dielectric fields and forces using the correct control variables, energy ledger, and mechanical model. This section is best learned as a chain of claims: identify the physical system, state the electrostatic assumptions, translate those assumptions into a field or potential equation, and then test the result against symmetry, dimensions, and boundary behavior. That chain prevents a familiar mistake in electromagnetism: manipulating a correct formula in a geometry for which its hidden assumptions are false.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>A liquid dielectric rises between plates because replacing vacuum field volume with polarizable material increases capacitance and lowers the appropriate source-plus-field energy. In solids, internal elastic stress, electrostriction, boundary traction, and constraints matter. One cannot infer every local force density by simply replacing <i>ε<sub>0</sub></i> with <i>ε</i>. An electric field is operationally the force per unit positive test charge in the limit that the test charge does not disturb the sources. A potential is an energy-per-charge comparison between states. Neither description is merely a drawing convention. The field tells how a local probe accelerates; the potential organizes the same information through spatial change. In electrostatics the two descriptions are mutually consistent, and a correct explanation should be able to move between them.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>In an infinite homogeneous linear dielectric, Coulomb interactions are reduced by <i>κ</i>:</p><span class=\"fl-display\">E=\\frac{q}{4\\pi\\varepsilon r^2}</span><p>For an induced dipole with scalar polarizability <i>α</i>,</p><span class=\"fl-display\">U=-\\frac12\\alpha  E^2,\\quad \\mathbf F=\\frac12\\alpha \\nabla (E^2)</span><p>so a neutral polarizable particle is attracted toward stronger field under the stated quasistatic assumptions.</p><p>Force follows from how the appropriate total energy changes under a mechanical displacement. At fixed free charge, capacitor field energy is <i>Q<sup>2</sup>/(2C)</i>. At fixed voltage, the capacitor term <i>½CV<sup>2</sup></i> is not the whole ledger because the voltage source exchanges charge and energy; using the source-inclusive potential yields attraction toward larger capacitance in both cases. Each symbol carries a physical instruction. Vector arrows or bold symbols specify direction; a differential volume, area, or length says how sources or paths are accumulated; and a subscript states what is being held fixed. Before integrating, one should predict the allowed direction of the answer from symmetry. Before differentiating, one should identify which coordinate dependence is genuine and which is absent by symmetry. Afterward, dimensions and a limiting case provide independent checks.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Nonuniform fields attract neutral dielectric objects because the induced dipole's near side samples a stronger field than the far side. Uniform fields can exert torque on anisotropic or permanent dipoles but give no net translational force to an ideal point dipole. A good solution begins with a sketch that marks source coordinates, observation coordinates, outward normals, and any distances that can vary. Then it states the law before substituting numbers. If symmetry makes a component vanish, give the symmetry operation that reverses that component while leaving the source unchanged. If a Gaussian surface is used, explain why the magnitude is constant on the relevant pieces and why the remaining pieces contribute zero flux. Merely drawing a cylinder or sphere does not make Gauss' law algebraically useful.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>The main trap here is: Differentiating capacitor energy while silently switching the controlled variable, omitting the voltage source, or applying a uniform-fluid force result to a constrained solid without its mechanics. To avoid it, use a three-column audit. In the first column write the physical claim, such as symmetry, equilibrium, or path independence. In the second write the mathematical consequence, such as a vanishing component, constant potential, or zero circulation. In the third write the observable implication. If the three columns do not agree, the error is conceptual rather than algebraic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A dielectric slab is partly inserted into a parallel-plate capacitor whose voltage source remains connected. Use <i>C(x)</i> to predict the force direction without losing the source contribution.</p><p><b>Solution.</b> Begin by naming the symmetry and the region of space. Use the defining relation from this section, retain symbols until the final step, and compare both sides dimensionally. The source-inclusive mechanical potential decreases as <i>C</i> rises, giving <i>F<sub>x</sub>=½V<sup>2</sup> dC/dx</i>. Since insertion raises capacitance, the slab is pulled farther in. A fixed-<i>Q</i> derivation from <i>Q<sup>2</sup>/(2C)</i> predicts the same direction. The sign refers to the chosen outward normal or coordinate direction, so reversing that convention reverses the signed component but not the underlying physical prediction.</p>",
    "heading": "Worked Example 5 - Fields and forces with dielectrics",
    "kind": "example"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 21,
  "groups": [
   {
    "heading": "Synthesis worked examples",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p><b>Problem.</b> A configuration requires both the principle from the dielectric constant and the representation from polarization charges. Construct a solution plan, identify the boundary or symmetry data, and state two checks that would distinguish a physically valid answer from a merely algebraic one.</p><p><b>Solution.</b> Start with interpret capacitor experiments that define relative permittivity and distinguish fixed-charge from fixed-voltage controls. Then translate the resulting source or boundary statement using Polarization is equivalent, for macroscopic electrostatics, to bound charge densities</p><span class=\"fl-display\">\\rho _\\mathrm b=-\\nabla \\cdot \\mathbf P,\\quad\\sigma _\\mathrm b=\\mathbf P\\cdot \\hat{\\mathbf n}</span><p>where <b><i>n</i></b> <i>-hat</i> points outward from the dielectric. Total source charge is <i>ρ<sub>tot</sub>=ρ<sub>free</sub>+ρ<sub>b</sub></i>. The order matters: geometry and physical constraints decide the mathematical tool. The solution must satisfy the governing equation in every source-free region, reproduce the correct discontinuity or enclosed charge at a source, and approach the prescribed boundary value. A dimensional check catches missing powers or constants; a limiting case reveals whether the geometry has been represented correctly. If two candidate formulas pass local differentiation but only one matches the boundary condition, uniqueness selects the latter.</p><p><b>Interpretation.</b> The example shows why electrostatics is a boundary-value subject rather than a catalog of isolated formulas. Multiple representations describe one field, and agreement among them is the strongest check.</p>",
    "heading": "Worked Example 6 - Linking The dielectric constant and Polarization charges",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A configuration requires both the principle from the polarization vector <b><i>p</i></b> and the representation from the electrostatic equations with dielectrics. Construct a solution plan, identify the boundary or symmetry data, and state two checks that would distinguish a physically valid answer from a merely algebraic one.</p><p><b>Solution.</b> Start with define polarization as electric dipole moment per volume and connect microscopic displacement to macroscopic response. Then translate the resulting source or boundary statement using Define</p><span class=\"fl-display\">\\mathbf D=\\epsilon_0 \\mathbf E+\\mathbf P</span><p>Then</p><span class=\"fl-display\">\\nabla \\cdot \\mathbf D=\\rho _\\mathrm{free},\\quad\\nabla \\times\\mathbf E=\\mathbf 0,\\quad\\nabla \\cdot \\mathbf E=\\frac{\\rho _\\mathrm{free}+\\rho _\\mathrm b}{\\epsilon_0 }</span><p>Across an interface, <i>(</i> <b><i>D</i></b><i><sub>2</sub>-</i> <b><i>D</i></b><i><sub>1</sub>)·</i> <b><i>n</i></b> <i>-hat=σ<sub>free</sub></i> and <i>(</i> <b><i>E</i></b><i><sub>2</sub>-</i> <b><i>E</i></b><i><sub>1</sub>)×</i> <b><i>n</i></b> <i>-hat=</i> <b><i>0</i></b>. The order matters: geometry and physical constraints decide the mathematical tool. The solution must satisfy the governing equation in every source-free region, reproduce the correct discontinuity or enclosed charge at a source, and approach the prescribed boundary value. A dimensional check catches missing powers or constants; a limiting case reveals whether the geometry has been represented correctly. If two candidate formulas pass local differentiation but only one matches the boundary condition, uniqueness selects the latter.</p><p><b>Interpretation.</b> The example shows why electrostatics is a boundary-value subject rather than a catalog of isolated formulas. Multiple representations describe one field, and agreement among them is the strongest check.</p>",
    "heading": "Worked Example 7 - Linking The polarization vector P and The electrostatic equations with dielectrics",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A configuration requires both the principle from polarization charges and the representation from fields and forces with dielectrics. Construct a solution plan, identify the boundary or symmetry data, and state two checks that would distinguish a physically valid answer from a merely algebraic one.</p><p><b>Solution.</b> Start with derive bound surface and volume charge from a polarization field and connect them to the ordinary electric field. Then translate the resulting source or boundary statement using In an infinite homogeneous linear dielectric, Coulomb interactions are reduced by <i>κ</i>:</p><span class=\"fl-display\">E=\\frac{q}{4\\pi\\varepsilon r^2}</span><p>For an induced dipole with scalar polarizability <i>α</i>,</p><span class=\"fl-display\">U=-\\frac12\\alpha  E^2,\\quad \\mathbf F=\\frac12\\alpha \\nabla (E^2)</span><p>so a neutral polarizable particle is attracted toward stronger field under the stated quasistatic assumptions. The order matters: geometry and physical constraints decide the mathematical tool. The solution must satisfy the governing equation in every source-free region, reproduce the correct discontinuity or enclosed charge at a source, and approach the prescribed boundary value. A dimensional check catches missing powers or constants; a limiting case reveals whether the geometry has been represented correctly. If two candidate formulas pass local differentiation but only one matches the boundary condition, uniqueness selects the latter.</p><p><b>Interpretation.</b> The example shows why electrostatics is a boundary-value subject rather than a catalog of isolated formulas. Multiple representations describe one field, and agreement among them is the strongest check.</p>",
    "heading": "Worked Example 8 - Linking Polarization charges and Fields and forces with dielectrics",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A configuration requires both the principle from the electrostatic equations with dielectrics and the representation from the dielectric constant. Construct a solution plan, identify the boundary or symmetry data, and state two checks that would distinguish a physically valid answer from a merely algebraic one.</p><p><b>Solution.</b> Start with use <b><i>d</i></b> to organize free-charge boundary data while retaining <b><i>e</i></b> and all charge as the fundamental electrostatic description. Then translate the resulting source or boundary statement using For a linear homogeneous dielectric completely filling an ideal capacitor,</p><span class=\"fl-display\">C=\\kappa C_0,\\quad\\varepsilon=\\kappa\\epsilon_0 ,\\quad\\kappa=1+\\chi _e</span><p>At fixed free charge, <i>E=E<sub>0</sub>/κ</i> and <i>V=V<sub>0</sub>/κ</i>. At fixed voltage, free plate charge increases to <i>κ Q<sub>0</sub></i>. The order matters: geometry and physical constraints decide the mathematical tool. The solution must satisfy the governing equation in every source-free region, reproduce the correct discontinuity or enclosed charge at a source, and approach the prescribed boundary value. A dimensional check catches missing powers or constants; a limiting case reveals whether the geometry has been represented correctly. If two candidate formulas pass local differentiation but only one matches the boundary condition, uniqueness selects the latter.</p><p><b>Interpretation.</b> The example shows why electrostatics is a boundary-value subject rather than a catalog of isolated formulas. Multiple representations describe one field, and agreement among them is the strongest check.</p>",
    "heading": "Worked Example 9 - Linking The electrostatic equations with dielectrics and The dielectric constant",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A configuration requires both the principle from fields and forces with dielectrics and the representation from the polarization vector <b><i>p</i></b>. Construct a solution plan, identify the boundary or symmetry data, and state two checks that would distinguish a physically valid answer from a merely algebraic one.</p><p><b>Solution.</b> Start with analyze dielectric fields and forces using the correct control variables, energy ledger, and mechanical model. Then translate the resulting source or boundary statement using For a small representative volume <i>Δ V</i>,</p><span class=\"fl-display\">\\mathbf P=\\lim_{\\Delta V\\to\\text{macro small}}\\frac{\\sum_i\\mathbf p_i}{\\Delta V}</span><p>In a linear isotropic local dielectric, <b><i>P</i></b> <i>=ε<sub>0</sub>χ<sub>e</sub></i> <b><i>E</i></b>, so <b><i>D</i></b> <i>=ε<sub>0</sub></i> <b><i>E</i></b> <i>+</i> <b><i>P</i></b> <i>=ε</i> <b><i>E</i></b>. The order matters: geometry and physical constraints decide the mathematical tool. The solution must satisfy the governing equation in every source-free region, reproduce the correct discontinuity or enclosed charge at a source, and approach the prescribed boundary value. A dimensional check catches missing powers or constants; a limiting case reveals whether the geometry has been represented correctly. If two candidate formulas pass local differentiation but only one matches the boundary condition, uniqueness selects the latter.</p><p><b>Interpretation.</b> The example shows why electrostatics is a boundary-value subject rather than a catalog of isolated formulas. Multiple representations describe one field, and agreement among them is the strongest check.</p>",
    "heading": "Worked Example 10 - Linking Fields and forces with dielectrics and The polarization vector P",
    "kind": "example"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 24,
  "groups": [
   {
    "body": "<p>The chapter's official sequence is: The dielectric constant; The polarization vector <b><i>P</i></b>; Polarization charges; The electrostatic equations with dielectrics; Fields and forces with dielectrics. Together these sections connect sources, fields, potentials, integral laws, local equations, and boundary behavior. The most reliable problem-solving hierarchy is: identify the electrostatic region; exploit symmetry; choose field, potential, flux, or energy as the representation; impose all source and boundary data; then check dimensions, direction, continuity, and limiting behavior.</p>",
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
