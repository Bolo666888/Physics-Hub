Feynman.add('2-11', 'lessons', [
 {
  "id": "1",
  "title": "Molecular dipoles",
  "page": 5,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-11T-05-13.webp\" alt=\"Dipole Classes · no field · thermal orientations · applied field · biased ensemble\"></button><figcaption>Permanent and induced molecular dipoles must be averaged before they become polarization.</figcaption></figure>"
   },
   {
    "body": "<p>A dielectric is electrically neutral on macroscopic scales, yet its positive and negative charge can respond differently to an applied field. The most economical descriptor of that separation is the electric dipole moment. For discrete charges it is the vector sum of charge times position, provided the total charge is zero so that the answer does not depend on the chosen origin. For a pair of charges of magnitude <i>q</i>, separated by a vector <b><i>d</i></b> directed from negative to positive charge, the moment is <b><i>p</i></b> <i>=q</i> <b><i>d</i></b>. A molecule may carry such a moment before any external field is applied, or it may acquire one because the field slightly distorts its charge distribution.</p><p>The distinction between permanent and induced moments is physical, not merely linguistic. Symmetry can force the permanent moment of a molecule to vanish even though its bonds contain charge. A symmetric linear molecule can have bond dipoles that cancel vectorially. A bent or chemically asymmetric molecule can retain a net moment. A nonpolar molecule is still polarizable: its electron cloud and nuclei move in opposite directions under an external force, so the centers of positive and negative charge no longer coincide. Conversely, a polar molecule generally has both an existing moment and an additional induced contribution.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>A sample contains an enormous number of microscopic moments, so the useful continuum variable is the polarization <b><i>P</i></b>, defined as dipole moment per unit volume. In a small averaging cell that contains many molecules but is still small on laboratory scales, add all molecular dipoles and divide by the cell volume. Random orientations can make the vector sum vanish even when every molecule has a nonzero moment. Alignment or induction produces a nonzero average.</p><p>In a linear, isotropic material the polarization is parallel to the macroscopic electric field and proportional to it. Introducing electric susceptibility <i>χ<sub>e</sub></i> and relative permittivity <i>κ</i> gives <b><i>P</i></b> <i>=ε<sub>0</sub>χ<sub>e</sub></i> <b><i>E</i></b> and <i>κ=1+χ<sub>e</sub></i>. This relation is a constitutive law: it summarizes how a material responds, whereas Maxwell's equations constrain fields and sources. It is not universally valid. Strong fields, crystalline anisotropy, memory, temperature-dependent ordering, and finite response times can all require a more general relation.</p><p>The central relation for this section is</p><span class=\"fl-display\">\\mathbf P=\\frac{1}{\\Delta V}\\sum_i\\mathbf p_i=\\epsilon_0 (\\kappa-1)\\mathbf E</span>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>The dimensions make the hierarchy clear. Dipole moment has units of coulomb metre, polarization has units of coulomb per square metre, and <i>κ</i> is dimensionless. Polarization therefore has the same units as a surface charge density. That is not an accident: terminating aligned dipoles at a surface produces bound charge. Inside a uniformly polarized bulk, neighboring molecular charges mostly cancel, while at a boundary one sign may remain uncompensated.</p><p>A field measurement ordinarily returns a spatially averaged field rather than the violent microscopic variation close to each nucleus. Thus three levels must be kept separate: a single molecular moment, the coarse-grained polarization, and the macroscopic field used in the constitutive equation. Later sections will show that the local field acting on a chosen molecule need not equal that macroscopic field. Confusing these levels is the root of many incorrect dielectric arguments.</p>",
    "heading": "Reading the equation",
    "major": true
   },
   {
    "body": "<p>Gas-phase measurements are especially transparent because molecules are far apart. For a dilute nonpolar gas, the departure of <i>κ</i> from one is small and increases nearly in proportion to number density. For a polar gas, temperature strongly affects orientational alignment. Optical measurements isolate a faster electronic contribution because molecular rotation cannot follow an optical field. Comparing static, microwave, infrared, and optical response therefore reveals which microscopic degree of freedom is active.</p><p>Symmetry is a powerful first diagnostic but not a complete calculation. A molecule with inversion symmetry has no permanent dipole in an unperturbed state, yet it can have substantial polarizability. A molecule without the relevant symmetry may be polar, but its gas can still have zero net polarization in zero field because orientations are random. Molecular symmetry determines what a single molecule may possess; statistical mechanics determines the average of an ensemble.</p>",
    "heading": "Evidence, use, and cross-checks",
    "major": true
   },
   {
    "body": "<p>The linear scalar law assumes an isotropic equilibrium response and fields weak enough that higher powers of <i>E</i> are negligible. In a crystal, <b><i>P</i></b> may not point along <b><i>E</i></b>; a susceptibility tensor is then required. Near interfaces the averaging cell must be chosen with care, and at molecular distances a smooth field loses meaning. Always state whether a quoted dipole is permanent, induced, average, or total, and whether the field is local or macroscopic.</p>",
    "heading": "Where the model stops",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A cube of volume <i>2.0×10<sup>−18</sup> m<sup>3</sup></i> contains aligned molecular moments whose vector sum is <i>6.0×10<sup>−25</sup> C m</i>. Find <i>P</i>.</p><p><b>Plan.</b> Divide net dipole moment by volume.</p><p><b>Solution.</b> The polarization magnitude is <i>P=(6.0×10<sup>−25</sup>)/(2.0×10<sup>−18</sup>)=3.0×10<sup>−7</sup> C m<sup>−2</sup></i>.</p><p><b>Interpretation.</b> Polarization is an intensive dipole density, not the dipole moment of the whole specimen.</p><p><b>Verification.</b> Multiplying the result by the volume recovers the stated net moment.</p>",
    "heading": "Worked Example 1 - From molecular moments to polarization",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A weak, isotropic dielectric has <i>κ=1.0042</i>. Find <i>χ<sub>e</sub></i> and <i>P</i> in a field of <i>2.0×10<sup>5</sup> V m<sup>−1</sup></i>.</p><p><b>Plan.</b> Use <i>χ<sub>e</sub>=κ-1</i> and <i>P=ε<sub>0</sub>χ<sub>e</sub>E</i>.</p><p><b>Solution.</b> The susceptibility is <i>0.0042</i>, and <i>P≈(8.85×10<sup>−12</sup>)(0.0042)(2.0×10<sup>5</sup>)=7.43×10<sup>−9</sup> C m<sup>−2</sup></i>.</p><p><b>Interpretation.</b> A gaslike dielectric has a polarization far smaller than <i>ε<sub>0</sub>E</i>.</p><p><b>Verification.</b> The units reduce to charge per area and the sign follows the field for positive susceptibility.</p>",
    "heading": "Worked Example 2 - Susceptibility from a measured dielectric constant",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Can a gas of polar molecules have zero polarization even though every molecule has a permanent dipole?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. With no aligning influence, isotropically random directions sum to zero in a macroscopic averaging volume.</p>"
   },
   {
    "body": "<p><b>Separate neighboring ideas.</b> A permanent moment is a property of the zero-field charge arrangement, whereas an induced moment is the first response of that arrangement to a field. Both can contribute to the measured polarization, but their temperature and frequency signatures differ. A good comparison names the microscopic object, the field that acts on it, the average that defines the laboratory variable, and the time scale on which the response is observed. This prevents a numerical dielectric constant from being mistaken for a fundamental constant independent of temperature, density, frequency, and preparation.</p><p><b>Audit a limiting case.</b> When the applied field tends to zero, induced moments vanish. Permanent molecular moments remain on individual molecules, but an isotropic ensemble still has zero vector average unless ordering persists spontaneously. A limit is useful only when the controlled variables are explicit. When changing temperature, for example, decide whether density or pressure is held fixed. When changing frequency, decide whether a static constitutive law is still permitted. When taking a material toward vacuum, require both polarization and bound-charge effects to disappear continuously.</p><p><b>Connect theory to data.</b> Measure capacitance at several gas densities and temperatures. Density scaling indicates independent molecular contributions; a strong inverse-temperature part signals orientational polarization, while a nearly temperature-independent part points to electronic distortion. A defensible analysis should identify the directly measured quantity, the conversion to polarization or susceptibility, and at least one competing mechanism. Repeat the measurement over a second control variable whenever possible. Agreement with one number is weak evidence; agreement with a predicted scaling, sign, frequency range, and limiting value is much stronger.</p><p><b>Transfer method.</b> For a new dielectric problem, begin by classifying the microscopic moment as permanent, induced, ionic, interfacial, or collective. Decide whether the relevant field is macroscopic or local. Write the most general constitutive relation justified by symmetry, then simplify only after naming weak-field, equilibrium, isotropy, and frequency assumptions. Finally check units, sign, saturation, and the zero-density or zero-polarization limit. This sequence is reusable even when a more sophisticated quantum or many-body calculation supplies the numerical parameters.</p>",
    "heading": "Reasoning studio",
    "major": true
   }
  ]
 },
 {
  "id": "2",
  "title": "Electronic polarization",
  "page": 8,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-11T-08-09.webp\" alt=\"Electronic Oscillator · field shifts bound charge and creates an induced dipole\"></button><figcaption>A bound electronic cloud responds like a driven oscillator in the simplest model.</figcaption></figure>"
   },
   {
    "body": "<p>Electronic polarization begins with a force imbalance. An electric field pulls negative electronic charge opposite to the field and positive nuclear charge along it. Because the atom is bound, the separation does not grow without limit: internal forces oppose the displacement. For sufficiently small excursions the restoring force is approximately linear, so the center of the electron distribution behaves like a driven harmonic oscillator relative to the nucleus.</p><p>This model is deliberately coarse. A real atom has several electrons, quantum states, selection rules, and many resonance frequencies. Nevertheless it reveals two robust conclusions. First, the static induced moment is proportional to the local field. Second, a tightly bound or high-frequency electronic system is harder to distort and therefore has smaller polarizability. The same mechanism that controls static dielectric response also contributes to optical refraction when the field varies in time.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>Let <i>x</i> denote the displacement of an effective electronic charge of magnitude <i>e</i>. With effective mass <i>m</i>, natural angular frequency <i>ω<sub>0</sub></i>, and a sinusoidal field of angular frequency <i>ω</i>, the lossless oscillator obeys <i>m(d²(x)/dt²)+mω<sub>0</sub><sup>2</sup>x=eE</i>. Away from resonance its steady displacement is proportional to <i>E/[m(ω<sub>0</sub><sup>2</sup>-ω<sup>2</sup>)]</i>. In the static limit the acceleration vanishes and <i>x=eE/(mω<sub>0</sub><sup>2</sup>)</i>. Multiplying by charge gives the induced dipole.</p><p>It is conventional in this chapter to define a molecular polarizability volume <i>α</i> by <b><i>p</i></b> <i>=ε<sub>0</sub>α</i> <b><i>E</i></b><i><sub>loc</sub></i>. In the one-oscillator model, <i>α=e<sup>2</sup>/(ε<sub>0</sub>mω<sub>0</sub><sup>2</sup>)</i>. If a dilute gas has number density <i>N</i>, interactions among atoms are weak and the local field is close to the macroscopic field, so <b><i>P</i></b> <i>=N</i> <b><i>p</i></b>. Combining these relations yields <i>κ-1≈ Nα</i>.</p><p>The central relation for this section is</p><span class=\"fl-display\">m\\ddot x+m\\omega_0 ^2x=eE,\\quad\\alpha =\\frac{e^2}{\\epsilon_0 m\\omega_0 ^2},\\quad\\kappa-1\\approx N\\alpha</span>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Polarizability has dimensions of volume in this convention. The order of magnitude is therefore related to the physical size of the electron cloud, though it is not simply the geometric volume. The density product <i>Nα</i> is dimensionless, as required for <i>κ-1</i>. If number density doubles while molecular structure stays fixed, the dilute-gas susceptibility doubles. If the characteristic binding frequency doubles, the simple static polarizability falls by a factor of four.</p><p>The dynamic formula also predicts dispersion. Well below an electronic resonance, electrons follow the field almost quasistatically. As frequency approaches a resonance, the ideal lossless amplitude grows, signalling that damping and quantum absorption cannot be ignored. Above a resonance the phase and sign of the contribution change. Real dielectric functions are complex: their real part describes in-phase storage and refraction, while their imaginary part describes dissipation and absorption.</p>",
    "heading": "Reading the equation",
    "major": true
   },
   {
    "body": "<p>Comparing gases with different excitation energies tests the stiffness idea. Atoms whose electronic transitions lie at higher frequency tend to be less polarizable in the rough one-oscillator picture. Quantitative atomic polarizability requires quantum mechanics and a sum over transitions, but the classical denominator explains why optical spectra and low-frequency dielectric behavior are linked.</p><p>A useful experimental separation comes from frequency. Rotational orientation of whole molecules becomes ineffective first as frequency rises, ionic displacement in solids drops out at higher vibrational frequencies, and electronic distortion can persist into the optical range. The plateau and decline structure of <i>κ(ω)</i> is therefore a map of active internal motions.</p>",
    "heading": "Evidence, use, and cross-checks",
    "major": true
   },
   {
    "body": "<p>The oscillator is not an orbiting electron picture and should not be interpreted literally. Quantum transitions replace a single mechanical resonance, damping prevents a divergence, and the field driving one atom in a dense medium differs from the spatial average. The relation <i>κ-1=Nα</i> belongs to the dilute limit; using it unchanged for a liquid misses the reaction of neighboring dipoles.</p>",
    "heading": "Where the model stops",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Two nonpolar atoms have the same effective charge and mass, but atom B has twice atom A's binding frequency. Compare their static polarizabilities.</p><p><b>Plan.</b> Use the inverse-square dependence on natural frequency.</p><p><b>Solution.</b> Because <i>α</i> is proportional to <i>1/ω<sub>0</sub><sup>2</sup></i>, <i>α<sub>B</sub>/α<sub>A</sub>=(1/2)<sup>2</sup>=1/4</i>.</p><p><b>Interpretation.</b> The higher-frequency atom is harder to distort.</p><p><b>Verification.</b> Taking equal frequencies returns a ratio of one.</p>",
    "heading": "Worked Example 3 - Binding-frequency scaling",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A dilute nonpolar gas has <i>κ-1=3.0×10<sup>−4</sup></i> at number density <i>N</i>. What is expected at <i>2.5N</i> if the gas remains dilute?</p><p><b>Plan.</b> Hold molecular polarizability fixed and scale <i>Nα</i>.</p><p><b>Solution.</b> The new excess permittivity is <i>7.5×10<sup>−4</sup></i>, so <i>κ=1.00075</i>.</p><p><b>Interpretation.</b> Each additional independent atom contributes the same induced moment.</p><p><b>Verification.</b> The extrapolation must be abandoned when local-field interactions cease to be small.</p>",
    "heading": "Worked Example 4 - Dilute-gas density scaling",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why does doubling <i>ω<sub>0</sub></i> not merely halve the static electronic polarizability?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Because the restoring constant is <i>mω<sub>0</sub><sup>2</sup></i>; the static polarizability is inversely proportional to the square of the natural frequency.</p>"
   },
   {
    "body": "<p><b>Separate neighboring ideas.</b> Electronic polarization changes the shape of a charge cloud without requiring the molecule to rotate. It is fast and comparatively temperature-insensitive, unlike the slow, thermally opposed orientation of permanent dipoles. A good comparison names the microscopic object, the field that acts on it, the average that defines the laboratory variable, and the time scale on which the response is observed. This prevents a numerical dielectric constant from being mistaken for a fundamental constant independent of temperature, density, frequency, and preparation.</p><p><b>Audit a limiting case.</b> As <i>ω</i> tends to zero the dynamic oscillator reduces to the static spring balance. As <i>ω<sub>0</sub></i> becomes very large, the induced displacement and polarizability tend to zero, representing an extremely rigid charge distribution. A limit is useful only when the controlled variables are explicit. When changing temperature, for example, decide whether density or pressure is held fixed. When changing frequency, decide whether a static constitutive law is still permitted. When taking a material toward vacuum, require both polarization and bound-charge effects to disappear continuously.</p><p><b>Connect theory to data.</b> Measure the refractive index and static permittivity of a nonpolar gas while changing density. Both probe electronic response in different frequency regimes; deviations from proportional density scaling reveal interactions or the breakdown of the single-resonance model. A defensible analysis should identify the directly measured quantity, the conversion to polarization or susceptibility, and at least one competing mechanism. Repeat the measurement over a second control variable whenever possible. Agreement with one number is weak evidence; agreement with a predicted scaling, sign, frequency range, and limiting value is much stronger.</p><p><b>Transfer method.</b> For a new dielectric problem, begin by classifying the microscopic moment as permanent, induced, ionic, interfacial, or collective. Decide whether the relevant field is macroscopic or local. Write the most general constitutive relation justified by symmetry, then simplify only after naming weak-field, equilibrium, isotropy, and frequency assumptions. Finally check units, sign, saturation, and the zero-density or zero-polarization limit. This sequence is reusable even when a more sophisticated quantum or many-body calculation supplies the numerical parameters.</p>",
    "heading": "Reasoning studio",
    "major": true
   }
  ]
 },
 {
  "id": "3",
  "title": "Polar molecules; orientation polarization",
  "page": 11,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-11T-11-14.webp\" alt=\"Orientation Distribution · no field · thermal orientations · applied field · biased ensemble\"></button><figcaption>A field biases a thermal distribution without perfectly aligning every permanent dipole.</figcaption></figure>"
   },
   {
    "body": "<p>A permanent dipole in an external field experiences both a torque and an orientation-dependent energy. The torque tries to align the moment with the field, but thermal collisions continually randomize molecular directions. Polarization is therefore a statistical average, not a claim that every dipole points perfectly along the field. At ordinary temperatures and moderate fields, the aligning energy is usually much smaller than the thermal energy, so the distribution is only slightly biased.</p><p>If <i>θ</i> is the angle between <b><i>p</i></b><i><sub>0</sub></i> and <b><i>E</i></b>, the potential energy is <i>U=-</i> <b><i>p</i></b><i><sub>0</sub>·</i> <b><i>E</i></b> <i>=-p<sub>0</sub>Ecosθ</i>. Alignment gives the lowest energy. The equilibrium probability per unit solid angle is proportional to the Boltzmann factor <span class=\"fl-inline\">e^{p_0 E\\cos\\theta/(k_B T)}</span>. Directions with the moment along the field are more numerous than those against it, yet azimuthal symmetry cancels all transverse components.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>Define the dimensionless field strength <i>a=p<sub>0</sub>E/(k<sub>B</sub>T)</i>. The exact orientational average along the field is <i>p<sub>0</sub>L(a)</i>, where <i>L(a)=coth(a)-1/a</i> is the Langevin function. For <i>|a|&lt;&lt;1</i>, expansion gives <i>L(a)≈ a/3</i>. Thus one molecule contributes an average component <i>p<sub>0</sub><sup>2</sup>E/(3k<sub>B</sub>T)</i>, and a gas with number density <i>N</i> has <i>P<sub>or</sub>=Np<sub>0</sub><sup>2</sup>E/(3k<sub>B</sub>T)</i>.</p><p>Adding the nearly temperature-independent electronic term gives a useful dilute-gas susceptibility: <i>χ<sub>e</sub>=Nα+Np<sub>0</sub><sup>2</sup>/(3ε<sub>0</sub>k<sub>B</sub>T)</i>. At fixed number density, plotting susceptibility against <i>1/T</i> should produce a straight line whose intercept is electronic and whose slope determines <i>p<sub>0</sub><sup>2</sup></i>. At fixed pressure, however, an ideal gas has <i>N</i> proportional to <i>1/T</i>, so the orientation part varies approximately as <i>1/T<sup>2</sup></i>. Declaring what is held fixed is essential.</p><p>The central relation for this section is</p><span class=\"fl-display\">P_\\mathrm{or}=Np_0L\\left(\\frac{p_0E}{k_BT}\\right)\\approx\\frac{Np_0^2E}{3k_BT}</span>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>The factor of one third comes from angular averaging in three dimensions. It is not an adjustable material constant. The moment appears squared because it acts twice: a larger moment experiences a stronger orienting bias and contributes a larger projection once biased. Raising temperature broadens the orientational distribution and reduces the weak-field response. Lowering temperature or raising field increases alignment until the linear approximation eventually fails and polarization approaches the saturation value <i>Np<sub>0</sub></i>.</p><p>Frequency supplies another distinction. A molecule has rotational inertia and collisions give it a relaxation time. At low frequency it can reorient during each field cycle. Above the rotational relaxation range, orientation cannot keep pace and its contribution to the measured permittivity falls away. Electronic distortion, with much smaller inertia and different resonances, remains active to much higher frequency.</p>",
    "heading": "Reading the equation",
    "major": true
   },
   {
    "body": "<p>Temperature-dependent measurements on polar gases reveal the Curie-type inverse-temperature contribution at fixed density. The weak-field formula also gives a method for estimating a permanent dipole moment from the slope. A nonlinear approach to saturation at strong field would be direct evidence for a finite population of permanent moments, although dielectric breakdown can limit accessible fields.</p><p>The same statistical logic appears in paramagnetism: fixed microscopic moments are thermally disordered and weakly aligned by an external influence. The physical moments and coupling differ, but the partition-function structure is shared. This analogy is helpful only when the variables and units are mapped explicitly.</p>",
    "heading": "Evidence, use, and cross-checks",
    "major": true
   },
   {
    "body": "<p>The ideal-gas derivation neglects dipole-dipole correlations, local-field differences, quantum rotational levels, and collisions except as a route to equilibrium. Dense polar liquids such as water cannot be predicted by inserting gas-phase moments into the dilute formula. The weak-field result also fails when <i>p<sub>0</sub>E</i> is comparable with <i>k<sub>B</sub>T</i>; use the full Langevin function rather than extrapolating beyond saturation.</p>",
    "heading": "Where the model stops",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A polar gas has number density <i>N=1.0×10<sup>25</sup> m<sup>−3</sup></i>, moment <i>p<sub>0</sub>=2.0×10<sup>−29</sup> C m</i>, and temperature <i>300 K</i>. Estimate its weak-field orientation susceptibility.</p><p><b>Plan.</b> Use <i>χ<sub>or</sub>=Np<sub>0</sub><sup>2</sup>/(3ε<sub>0</sub>k<sub>B</sub>T)</i>.</p><p><b>Solution.</b> Substitution gives <i>χ<sub>or</sub>≈3.64×10<sup>−3</sup></i>.</p><p><b>Interpretation.</b> The result is dimensionless and decreases as temperature rises.</p><p><b>Verification.</b> Doubling the dipole moment would quadruple this susceptibility.</p>",
    "heading": "Worked Example 5 - Orientation susceptibility",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> At fixed number density, temperature doubles. How does the weak-field orientation susceptibility change? What if ideal-gas pressure is fixed instead?</p><p><b>Plan.</b> Track both the explicit <i>1/T</i> and any density change.</p><p><b>Solution.</b> At fixed density the orientation term halves. At fixed pressure, density also halves, so the term falls to one quarter.</p><p><b>Interpretation.</b> A scaling claim is incomplete until controlled variables are named.</p><p><b>Verification.</b> Returning to the original temperature restores both predictions.</p>",
    "heading": "Worked Example 6 - Fixed density versus fixed pressure",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why is the orientation polarization proportional to <i>p<sub>0</sub><sup>2</sup></i> in weak field?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> One factor sets how strongly the field biases orientation; the second is the moment contributed by each biased molecule.</p>"
   },
   {
    "body": "<p><b>Separate neighboring ideas.</b> A permanent dipole produces a Curie-like orientation term proportional to <i>1/T</i> at fixed density, while an induced electronic moment is approximately independent of temperature over the same range. Their frequency cutoffs are also widely separated. A good comparison names the microscopic object, the field that acts on it, the average that defines the laboratory variable, and the time scale on which the response is observed. This prevents a numerical dielectric constant from being mistaken for a fundamental constant independent of temperature, density, frequency, and preparation.</p><p><b>Audit a limiting case.</b> At high temperature or vanishing field, <i>a</i> tends to zero and the average moment vanishes linearly with field. At very large positive <i>a</i>, the Langevin function approaches one and the polarization cannot exceed <i>Np<sub>0</sub></i>. A limit is useful only when the controlled variables are explicit. When changing temperature, for example, decide whether density or pressure is held fixed. When changing frequency, decide whether a static constitutive law is still permitted. When taking a material toward vacuum, require both polarization and bound-charge effects to disappear continuously.</p><p><b>Connect theory to data.</b> Hold gas number density fixed, record <i>κ-1</i> over a range of temperatures, and fit a line against <i>1/T</i>. Repeat at microwave and optical frequencies to determine when rotational alignment can no longer follow the field. A defensible analysis should identify the directly measured quantity, the conversion to polarization or susceptibility, and at least one competing mechanism. Repeat the measurement over a second control variable whenever possible. Agreement with one number is weak evidence; agreement with a predicted scaling, sign, frequency range, and limiting value is much stronger.</p><p><b>Transfer method.</b> For a new dielectric problem, begin by classifying the microscopic moment as permanent, induced, ionic, interfacial, or collective. Decide whether the relevant field is macroscopic or local. Write the most general constitutive relation justified by symmetry, then simplify only after naming weak-field, equilibrium, isotropy, and frequency assumptions. Finally check units, sign, saturation, and the zero-density or zero-polarization limit. This sequence is reusable even when a more sophisticated quantum or many-body calculation supplies the numerical parameters.</p>",
    "heading": "Reasoning studio",
    "major": true
   }
  ]
 },
 {
  "id": "4",
  "title": "Electric fields in cavities of a dielectric",
  "page": 14,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-11T-14-12.webp\" alt=\"Cavity Fields · cavity shape changes the local depolarization field\"></button><figcaption>Parallel, perpendicular, and spherical cavities expose different local-field corrections.</figcaption></figure>"
   },
   {
    "body": "<p>In a dense dielectric the field varies sharply on atomic scales. The macroscopic field <b><i>E</i></b> is a spatial average, but an individual molecule responds to a local field that includes nearby bound charges. A cavity construction separates these contributions without pretending that an actual macroscopic hole surrounds every molecule. Imagine removing material of a chosen shape while holding the surrounding polarization fixed, and ask what field would exist at the cavity centre.</p><p>The answer depends on cavity shape and orientation. That dependence is not a contradiction; electric field in a removed region is a different boundary-value problem for each shape. A long thin slot parallel to the polarization has little bound charge on its long faces, and electrostatic circulation shows that its interior field equals the tangential macroscopic field. A thin slot normal to the polarization carries bound surface charge on its broad faces, increasing the cavity field.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>Across a boundary with no free surface charge, the tangential component of <b><i>E</i></b> is continuous and the normal component of <b><i>D</i></b> <i>=ε<sub>0</sub></i> <b><i>E</i></b> <i>+</i> <b><i>P</i></b> is continuous. Therefore a narrow parallel cavity samples <i>E <sub>∥</sub> =E</i>, while a narrow perpendicular cavity has <i>E <sub>⊥</sub> =E+P/ε<sub>0</sub>=D/ε<sub>0</sub></i> for the simple aligned geometry.</p><p>The especially important Lorentz construction uses a spherical cavity in a uniformly polarized isotropic material. Think of the original dielectric as the superposition of the material outside the sphere and a uniformly polarized spherical plug. The field inside such a plug is <i>-</i> <b><i>P</i></b> <i>/(3ε<sub>0</sub>)</i>. Removing the plug therefore leaves a cavity field <b><i>E</i></b><i><sub>cav</sub>=</i> <b><i>E</i></b> <i>+</i> <b><i>P</i></b> <i>/(3ε<sub>0</sub>)</i>. For a sufficiently symmetric liquid, this is used as the mean local field acting on a molecule, apart from near-neighbour corrections.</p><p>The central relation for this section is</p><span class=\"fl-display\">\\mathbf E_\\mathrm{sph}=\\mathbf E+\\frac{\\mathbf P}{3\\epsilon_0 },\\quad \\mathbf E_\\perp=\\mathbf E+\\frac{\\mathbf P}{\\epsilon_0 }</span>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>The spherical coefficient one third is a geometrical depolarization factor. For an ellipsoidal cavity, three principal-axis factors depend on shape and add to one. A very flat cavity normal to the field approaches factor one; a long needle parallel to the field approaches factor zero. The spherical result lies between these extremes. This geometry dependence explains why an unnamed 'field inside matter' is ambiguous unless its averaging or cavity convention is specified.</p><p>The local field used to polarize a molecule is not automatically the same as the measurable voltage drop divided by sample thickness. The latter is the macroscopic average. A microscopic probe couples to nearby charges and can see a different value. The Lorentz field works best for isotropic materials whose immediate surroundings average to spherical symmetry; a crystal or strongly correlated liquid adds a discrete near-neighbour contribution.</p>",
    "heading": "Reading the equation",
    "major": true
   },
   {
    "body": "<p>Boundary conditions supply independent checks. In the parallel slot, a rectangular loop crossing the boundary must have zero electrostatic circulation, which enforces tangential continuity. In the perpendicular slot, a pillbox and the absence of free charge enforce continuity of normal <i>D</i>. For the spherical cavity, integrating the known surface charge <i>σ<sub>b</sub>=-</i> <b><i>P</i></b> <i>·</i> <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span> yields a uniform interior correction. Three methods converge on the same geometrical picture.</p><p>The construction also connects macroscopic constitutive parameters to microscopic polarizability. Once the local field is specified, each molecule's induced moment can be calculated, summed into <b><i>P</i></b>, and required to reproduce the polarization that created the local-field correction. This self-consistency produces the Clausius-Mossotti relation in the next section.</p>",
    "heading": "Evidence, use, and cross-checks",
    "major": true
   },
   {
    "body": "<p>A cavity field is a theoretical averaging device, not a unique microscopic field at every atomic site. In a molecular crystal, local symmetry, permanent multipoles, and short-range forces can dominate. At an actual empty cavity, surface reconstruction can alter polarization. The simple formula also assumes a uniformly polarized region far from sample boundaries.</p>",
    "heading": "Where the model stops",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A uniformly polarized dielectric has <i>E=1.0×10<sup>5</sup> V m<sup>−1</sup></i> and <i>P/ε<sub>0</sub>=6.0×10<sup>4</sup> V m<sup>−1</sup></i>, with all vectors parallel. Find the parallel-slot, spherical-cavity, and perpendicular-slot fields.</p><p><b>Plan.</b> Apply the three depolarization factors zero, one third, and one.</p><p><b>Solution.</b> The fields are <i>1.0×10<sup>5</sup></i>, <i>1.2×10<sup>5</sup></i>, and <i>1.6×10<sup>5</sup> V m<sup>−1</sup></i>, respectively.</p><p><b>Interpretation.</b> Geometry controls how much bound surface charge is exposed.</p><p><b>Verification.</b> All three reduce to <i>E</i> when <i>P=0</i>.</p>",
    "heading": "Worked Example 7 - Three cavity fields",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A polarized spherical plug has internal field <i>-</i> <b><i>P</i></b> <i>/(3ε<sub>0</sub>)</i>. Use superposition to find the field after that plug is removed from a dielectric whose average field is <b><i>E</i></b>.</p><p><b>Plan.</b> Write the original field as outside-material field plus plug field.</p><p><b>Solution.</b> Since <b><i>E</i></b> <i>=</i> <b><i>E</i></b><i><sub>cav</sub>-</i> <b><i>P</i></b> <i>/(3ε<sub>0</sub>)</i>, the cavity field is <b><i>E</i></b><i><sub>cav</sub>=</i> <b><i>E</i></b> <i>+</i> <b><i>P</i></b> <i>/(3ε<sub>0</sub>)</i>.</p><p><b>Interpretation.</b> Removing the negatively directed plug contribution increases the field.</p><p><b>Verification.</b> Adding the plug field back recovers the original macroscopic field.</p>",
    "heading": "Worked Example 8 - Recovering the spherical correction",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Is there one cavity field independent of the cavity's shape?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Bound charge depends on the surface normal. Parallel, perpendicular, spherical, and ellipsoidal cavities expose different depolarization factors.</p>"
   },
   {
    "body": "<p><b>Separate neighboring ideas.</b> The parallel slot measures the tangential macroscopic field, the perpendicular slot measures a field related to normal displacement, and the spherical cavity gives the Lorentz mean-field correction. Shape decides which bound surface charge is exposed. A good comparison names the microscopic object, the field that acts on it, the average that defines the laboratory variable, and the time scale on which the response is observed. This prevents a numerical dielectric constant from being mistaken for a fundamental constant independent of temperature, density, frequency, and preparation.</p><p><b>Audit a limiting case.</b> When polarization tends to zero, every cavity result reduces to the same vacuum field. When the cavity becomes extremely needle-like or disk-like, the appropriate depolarization factor approaches zero or one along its principal axis. A limit is useful only when the controlled variables are explicit. When changing temperature, for example, decide whether density or pressure is held fixed. When changing frequency, decide whether a static constitutive law is still permitted. When taking a material toward vacuum, require both polarization and bound-charge effects to disappear continuously.</p><p><b>Connect theory to data.</b> The cavity argument is usually tested indirectly: infer molecular polarizability from a dilute gas, predict a dense liquid's permittivity using the local-field correction, and compare the prediction with capacitance measurements. A defensible analysis should identify the directly measured quantity, the conversion to polarization or susceptibility, and at least one competing mechanism. Repeat the measurement over a second control variable whenever possible. Agreement with one number is weak evidence; agreement with a predicted scaling, sign, frequency range, and limiting value is much stronger.</p><p><b>Transfer method.</b> For a new dielectric problem, begin by classifying the microscopic moment as permanent, induced, ionic, interfacial, or collective. Decide whether the relevant field is macroscopic or local. Write the most general constitutive relation justified by symmetry, then simplify only after naming weak-field, equilibrium, isotropy, and frequency assumptions. Finally check units, sign, saturation, and the zero-density or zero-polarization limit. This sequence is reusable even when a more sophisticated quantum or many-body calculation supplies the numerical parameters.</p>",
    "heading": "Reasoning studio",
    "major": true
   }
  ]
 },
 {
  "id": "5",
  "title": "The dielectric constant of liquids; the Clausius-Mossotti equation",
  "page": 17,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-11T-17-13.webp\" alt=\"Clausius Mossotti · macroscopic field + Lorentz cavity field = molecular local field\"></button><figcaption>Self-consistency links molecular polarizability to the dielectric constant of a dense liquid.</figcaption></figure>"
   },
   {
    "body": "<p>In a dilute gas, a molecule is approximately driven by the macroscopic field. In a nonpolar isotropic liquid, neighboring induced dipoles reinforce the field acting on a molecule. The spherical-cavity result provides a mean-field correction that can be solved self-consistently. The logic has a feedback loop: the local field creates molecular moments, the collection of moments creates <b><i>P</i></b>, and <b><i>P</i></b> changes the local field.</p><p>Let <i>N</i> be number density and let <i>α</i> be the molecular electronic polarizability volume defined by <b><i>p</i></b> <i>=ε<sub>0</sub>α</i> <b><i>E</i></b><i><sub>loc</sub></i>. For an isotropic nonpolar liquid, <b><i>P</i></b> <i>=N</i> <b><i>p</i></b> and the Lorentz approximation sets <b><i>E</i></b><i><sub>loc</sub>=</i> <b><i>E</i></b> <i>+</i> <b><i>P</i></b> <i>/(3ε<sub>0</sub>)</i>. Because all vectors are parallel, the algebra can be performed with signed scalar components.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>Substitute the local field into the molecular response: <i>P=Nε<sub>0</sub>α(E+P/(3ε<sub>0</sub>))</i>. Move the term proportional to <i>P</i> to the left and solve. This gives <i>P/(ε<sub>0</sub>E)=Nα/[1-Nα/3]</i>. Since <i>P/(ε<sub>0</sub>E)=κ-1</i>, one form is <i>κ-1=Nα/(1-Nα/3)</i>.</p><p>Rearranging gives the symmetric Clausius-Mossotti form <i>(κ-1)/(κ+2)=Nα/3</i>. This form is convenient because a gas measurement of <i>κ</i> can determine <i>α</i>; multiplying by the liquid number density then predicts the liquid response. When <i>Nα&lt;&lt;1</i>, expanding the denominator returns <i>κ-1≈ Nα</i>, so the dense-medium formula contains the dilute result as a limit.</p><p>The central relation for this section is</p><span class=\"fl-display\">\\frac{\\kappa-1}{\\kappa+2}=\\frac{N\\alpha }{3},\\quad\\kappa-1=\\frac{N\\alpha }{1-N\\alpha /3}</span>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>The denominator represents positive local-field feedback. If one ignored it, a liquid susceptibility would be estimated merely by scaling a gas susceptibility with density. The correction is small when <i>Nα</i> is small, but it matters when molecules occupy a substantial fraction of the volume. The formula can work surprisingly well for simple nonpolar liquids because spherical averaging suppresses detailed directional structure.</p><p>Algebraic checks are powerful here. Solving the symmetric form for <i>κ</i> gives <i>κ=(1+2x)/(1-x)</i>, where <i>x=Nα/3</i>. At <i>x=0</i>, <i>κ=1</i>. For small positive <i>x</i>, <i>κ≈1+3x=1+Nα</i>. As <i>x</i> approaches one, the mean-field expression diverges, announcing an instability or the failure of assumptions rather than permitting an infinite linear dielectric constant.</p>",
    "heading": "Reading the equation",
    "major": true
   },
   {
    "body": "<p>One practical test uses the same molecule in gas and liquid phases. The dilute-gas dielectric constant supplies <i>Nα</i> at the gas density. Scale that product by the measured density ratio, insert it into Clausius-Mossotti, and compare with the liquid permittivity. Good agreement for simple, roughly spherical, nonpolar molecules supports the local-field model; systematic discrepancies reveal molecular shape, correlations, or changes in electronic structure on condensation.</p><p>The relation is also written in terms of molar polarization, which should be approximately independent of density for suitable materials. That reformulation aids comparison across samples, but the microscopic content remains the same: polarizability per molecule, number density, and a Lorentz local field.</p>",
    "heading": "Evidence, use, and cross-checks",
    "major": true
   },
   {
    "body": "<p>The equation is not a universal formula for water, ionic crystals, mixtures, or materials near a phase transition. Permanent dipoles correlate strongly in dense polar liquids. Anisotropic molecules and lattices invalidate spherical averaging, and frequency-dependent polarizability makes <i>κ</i> frequency-dependent. Treat a near-zero denominator as a warning that linear independent-dipole mean-field theory has reached its boundary.</p>",
    "heading": "Where the model stops",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> For a liquid, suppose <i>Nα=0.60</i>. Predict <i>κ</i> in the Lorentz mean-field model.</p><p><b>Plan.</b> Let <i>x=Nα/3=0.20</i> and use <i>κ=(1+2x)/(1-x)</i>.</p><p><b>Solution.</b> The result is <i>κ=1.40/0.80=1.75</i>.</p><p><b>Interpretation.</b> The dilute estimate would give <i>1.60</i>, so local-field feedback increases the response.</p><p><b>Verification.</b> Substitution into <i>(κ-1)/(κ+2)</i> returns <i>0.20</i>.</p>",
    "heading": "Worked Example 9 - Clausius-Mossotti prediction",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Show that Clausius-Mossotti reduces to <i>κ-1≈ Nα</i> when <i>Nα</i> is small.</p><p><b>Plan.</b> Expand the denominator of <i>(κ-1)=Nα/(1-Nα/3)</i>.</p><p><b>Solution.</b> Using <i>1/(1-y)≈1+y</i>, the leading term is <i>κ-1≈ Nα</i>; the first correction is <i>(Nα)<sup>2</sup>/3</i>.</p><p><b>Interpretation.</b> The gas formula is the first term of the dense-medium theory.</p><p><b>Verification.</b> The correction is second order and vanishes faster than the leading term as density tends to zero.</p>",
    "heading": "Worked Example 10 - Dilute expansion",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> What does the divergence of the mean-field formula at <i>Nα=3</i> prove?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> It does not prove an infinite physical permittivity. It flags a collective instability or breakdown of linear, independent, spherical local-field assumptions.</p>"
   },
   {
    "body": "<p><b>Separate neighboring ideas.</b> The dilute relation adds independent molecular moments in the macroscopic field; Clausius-Mossotti closes a self-consistent loop using a spherical local-field correction. The two agree only to first order in density times polarizability. A good comparison names the microscopic object, the field that acts on it, the average that defines the laboratory variable, and the time scale on which the response is observed. This prevents a numerical dielectric constant from being mistaken for a fundamental constant independent of temperature, density, frequency, and preparation.</p><p><b>Audit a limiting case.</b> For <i>Nα</i> much less than one, the denominator is nearly one and gas behavior is recovered. As <i>Nα/3</i> approaches one, the predicted susceptibility grows without bound and neglected nonlinear or collective physics must intervene. A limit is useful only when the controlled variables are explicit. When changing temperature, for example, decide whether density or pressure is held fixed. When changing frequency, decide whether a static constitutive law is still permitted. When taking a material toward vacuum, require both polarization and bound-charge effects to disappear continuously.</p><p><b>Connect theory to data.</b> Infer <i>α</i> from low-density capacitance data, use mass density and molar mass to find the liquid number density, predict <i>κ</i>, and compare with a liquid capacitor measurement at the same frequency. A defensible analysis should identify the directly measured quantity, the conversion to polarization or susceptibility, and at least one competing mechanism. Repeat the measurement over a second control variable whenever possible. Agreement with one number is weak evidence; agreement with a predicted scaling, sign, frequency range, and limiting value is much stronger.</p><p><b>Transfer method.</b> For a new dielectric problem, begin by classifying the microscopic moment as permanent, induced, ionic, interfacial, or collective. Decide whether the relevant field is macroscopic or local. Write the most general constitutive relation justified by symmetry, then simplify only after naming weak-field, equilibrium, isotropy, and frequency assumptions. Finally check units, sign, saturation, and the zero-density or zero-polarization limit. This sequence is reusable even when a more sophisticated quantum or many-body calculation supplies the numerical parameters.</p>",
    "heading": "Reasoning studio",
    "major": true
   }
  ]
 },
 {
  "id": "6",
  "title": "Solid dielectrics",
  "page": 19,
  "groups": [
   {
    "body": "<p>A solid introduces structure that a liquid averages away. Atoms occupy sites with definite neighbors, bonds can be directional, and positive and negative ions may shift relative to one another. The response can therefore depend on crystal direction. In the most general linear relation, polarization and field are connected by a susceptibility tensor: the component of polarization along one axis may depend on field components along several axes.</p><p>Several microscopic mechanisms can coexist. Electronic clouds distort within atoms or ions. In an ionic crystal, positive and negative sublattices move slightly in opposite directions, producing ionic polarization. Defects can trap charge and migrate over longer times. Molecules or structural units may reorient if the lattice permits. Each mechanism has a characteristic stiffness, inertia, relaxation time, and temperature sensitivity.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>A simple ionic mode treats two oppositely charged sublattices with an effective relative displacement <i>u</i>, effective charge <i>q<sup>*</sup></i>, and restoring constant <i>K</i>. Static force balance gives <i>Ku=q<sup>*</sup>E<sub>loc</sub></i>. If there are <i>N</i> such pairs per unit volume, the ionic polarization is <i>P<sub>ion</sub>=Nq<sup>*</sup>u=N(q<sup>*</sup>)<sup>2</sup>E<sub>loc</sub>/K</i>. The structure parallels electronic polarization, but the moving mass is much larger and the natural frequency is usually in the infrared rather than optical or ultraviolet.</p><p>In a crystal the local field is a lattice sum, not automatically the spherical-cavity value. Symmetry can simplify the permittivity tensor. Cubic crystals have an isotropic linear permittivity even though their atomic arrangement is discrete; lower-symmetry crystals can have two or three distinct principal permittivities. In principal axes the tensor relation reduces to separate scalar equations <i>P<sub>i</sub>=ε<sub>0</sub>χ<sub>i</sub>E<sub>i</sub></i>.</p><p>The central relation for this section is</p><span class=\"fl-display\">Ku=q^*E_\\mathrm{loc},\\quad P_\\mathrm{ion}=\\frac{N(q^*)^2}{K}E_\\mathrm{loc}</span>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Frequency separates response mechanisms. At low frequency, all mechanisms fast enough to follow contribute. Above a slow defect or orientational relaxation, that contribution disappears. Above an ionic lattice resonance, only electronic polarization remains. The static dielectric constant can therefore be much larger than the optical dielectric constant in an ionic solid. Absorption peaks mark frequencies where energy is transferred strongly to internal modes.</p><p>Temperature changes both lattice spacing and effective restoring forces. A softening mode produces a large susceptibility because the relevant stiffness <i>K</i> becomes small. This is the bridge to ferroelectricity: if the restoring curvature for a polar displacement changes sign, the symmetric unpolarized structure can become unstable and a displaced structure can have lower free energy.</p>",
    "heading": "Reading the equation",
    "major": true
   },
   {
    "body": "<p>Direction-dependent capacitance on differently cut crystals reveals tensor response. Infrared spectroscopy detects lattice vibrations that carry electric dipole strength. Comparing low-frequency and optical permittivity separates ionic from electronic contributions. Temperature scans can expose a growing dielectric response near a structural transition, while diffraction measures the accompanying displacement of ions.</p><p>Defects complicate low-frequency measurements because mobile charges can accumulate at electrodes or internal interfaces and mimic a very large dielectric constant. Dependence on sample thickness, electrode material, and frequency helps distinguish intrinsic lattice polarization from interfacial or conduction effects.</p>",
    "heading": "Evidence, use, and cross-checks",
    "major": true
   },
   {
    "body": "<p>The one-coordinate spring model ignores multiple phonon branches, long-range Coulomb coupling, damping, anharmonicity, and domain walls. A measured capacitance may include leakage and electrode polarization. Tensor notation is necessary unless symmetry justifies a scalar. Even in a cubic crystal, nonlinear response can reveal the underlying lattice directions.</p>",
    "heading": "Where the model stops",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> An effective ionic pair has <i>q<sup>*</sup>=2.0e</i>, spring constant <i>K=40 N m<sup>−1</sup></i>, and local field <i>1.0×10<sup>6</sup> V m<sup>−1</sup></i>. Estimate <i>u</i>.</p><p><b>Plan.</b> Balance electric and restoring forces.</p><p><b>Solution.</b> The displacement is <i>u=q<sup>*</sup>E/K≈(3.204×10<sup>−19</sup>)(1.0×10<sup>6</sup>)/40=8.01×10<sup>−15</sup> m</i>.</p><p><b>Interpretation.</b> A tiny microscopic shift can yield measurable bulk polarization because many cells contribute.</p><p><b>Verification.</b> Multiplying <i>K u</i> recovers the electric force.</p>",
    "heading": "Worked Example 11 - Ionic spring displacement",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A crystal has static <i>κ=40</i> but optical <i>κ=4</i>. What qualitative conclusion follows?</p><p><b>Plan.</b> Ask which degrees of freedom can follow the slow and fast fields.</p><p><b>Solution.</b> The low-frequency response includes large ionic, domain, or other slow contributions that cannot follow optical oscillations; the optical value is dominated by electronic polarization.</p><p><b>Interpretation.</b> Permittivity is a response function, not one immutable number.</p><p><b>Verification.</b> A frequency sweep should show dispersion or loss where each slow contribution disappears.</p>",
    "heading": "Worked Example 12 - Mechanisms across frequency",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why can static and optical dielectric constants of the same solid differ greatly?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Slow ionic, orientational, defect, and domain responses can follow a static field but not an optical field; electronic distortion remains fast enough.</p>"
   },
   {
    "body": "<p><b>Separate neighboring ideas.</b> Electronic distortion involves light charge clouds and survives to high frequency; ionic polarization moves heavier sublattices and disappears near lattice-vibration frequencies. Slow defects and domain walls can dominate only at much lower frequencies. A good comparison names the microscopic object, the field that acts on it, the average that defines the laboratory variable, and the time scale on which the response is observed. This prevents a numerical dielectric constant from being mistaken for a fundamental constant independent of temperature, density, frequency, and preparation.</p><p><b>Audit a limiting case.</b> When the effective stiffness grows without bound, the ionic displacement and its susceptibility vanish. When the stiffness softens toward zero, the harmonic linear prediction grows and anharmonic stabilization becomes essential. A limit is useful only when the controlled variables are explicit. When changing temperature, for example, decide whether density or pressure is held fixed. When changing frequency, decide whether a static constitutive law is still permitted. When taking a material toward vacuum, require both polarization and bound-charge effects to disappear continuously.</p><p><b>Connect theory to data.</b> Measure complex permittivity over many decades of frequency and several crystal orientations. Plateaus, absorption peaks, and anisotropy identify which microscopic mechanisms and tensor components are active. A defensible analysis should identify the directly measured quantity, the conversion to polarization or susceptibility, and at least one competing mechanism. Repeat the measurement over a second control variable whenever possible. Agreement with one number is weak evidence; agreement with a predicted scaling, sign, frequency range, and limiting value is much stronger.</p><p><b>Transfer method.</b> For a new dielectric problem, begin by classifying the microscopic moment as permanent, induced, ionic, interfacial, or collective. Decide whether the relevant field is macroscopic or local. Write the most general constitutive relation justified by symmetry, then simplify only after naming weak-field, equilibrium, isotropy, and frequency assumptions. Finally check units, sign, saturation, and the zero-density or zero-polarization limit. This sequence is reusable even when a more sophisticated quantum or many-body calculation supplies the numerical parameters.</p>",
    "heading": "Reasoning studio",
    "major": true
   }
  ]
 },
 {
  "id": "7",
  "title": "Ferroelectricity; BaTiO3",
  "page": 22,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-11T-22-14.webp\" alt=\"Ferroelectric Loop · E · P · remanence and switching\"></button><figcaption>A double-well free energy and domain switching produce ferroelectric hysteresis.</figcaption></figure>"
   },
   {
    "body": "<p>A ferroelectric has a spontaneous electric polarization that can be reversed by an applied electric field. The word does not mean that iron is required; it signals an analogy with ferromagnets. Below a transition temperature, the crystal's free energy is minimized at nonzero polarization. In barium titanate, commonly written <i>BaTiO<sub>3</sub></i>, relative displacements of ions in the perovskite structure create a polar unit cell over appropriate temperature ranges.</p><p>A macroscopic specimen usually divides into domains whose spontaneous polarizations point along symmetry-related directions. Domains reduce electrostatic and elastic energy, so an untreated sample can have little net moment even though each domain is strongly polarized. An external field favors domains aligned with it. Domain-wall motion and rotation of polarization create a large, nonlinear response and leave memory after the field is removed.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>A minimal Landau description writes the free-energy density as <i>f(P)=a(T-T<sub>c</sub>)P<sup>2</sup>/2+bP<sup>4</sup>/4-EP</i>, with <i>b&gt;0</i>. Above the transition <i>T<sub>c</sub></i>, the quadratic coefficient is positive and <i>P=0</i> is stable at zero field. Below <i>T<sub>c</sub></i>, it is negative, so two minima appear at opposite nonzero polarization. Differentiating and setting equilibrium slope to zero gives <i>E=a(T-T<sub>c</sub>)P+bP<sup>3</sup></i>.</p><p>In the high-temperature small-field phase, neglecting the cubic term gives <i>P/E=1/[a(T-T<sub>c</sub>)]</i>, a Curie-Weiss divergence in the ideal mean-field model. Below the transition, switching between minima produces hysteresis. The area of a quasistatic <i>E</i>-<i>P</i> loop represents energy dissipated per cycle per unit volume. Real transitions, domains, defects, and frequency prevent an actual infinite susceptibility.</p><p>The central relation for this section is</p><span class=\"fl-display\">f(P)=\\frac{a(T-T_c)}{2}P^2+\\frac b4P^4-EP,\\quad E=a(T-T_c)P+bP^3</span>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Three features must be distinguished. Spontaneous polarization is the equilibrium order inside a domain at zero applied field. Remanent polarization is the net polarization left in a particular specimen after a field history. Coercive field is the reverse field at which switching occurs under a specified measurement protocol. They are related but not identical material numbers.</p><p>The transition can also be viewed through a soft polar lattice mode. As temperature approaches the transition, the effective restoring force for a relative ionic displacement weakens, increasing permittivity. Anharmonic terms stabilize a finite displacement once the symmetric position becomes unstable. This microscopic picture and the free-energy picture describe the same collective instability at different levels.</p>",
    "heading": "Reading the equation",
    "major": true
   },
   {
    "body": "<p>A polarization-field hysteresis loop, switchable domain images, a strong dielectric anomaly near the transition, and structural evidence of ionic displacement form a mutually reinforcing case for ferroelectric order. No single large capacitance measurement is sufficient, because electrode effects or mobile charge can also produce an apparent high permittivity.</p><p>Ferroelectrics are often piezoelectric because changing polarization couples to strain, and changing strain changes polarization. They can also be pyroelectric because temperature changes spontaneous polarization. The logical implications need care: every ferroelectric phase is polar and ordinarily piezoelectric, but many piezoelectric materials are not ferroelectric because their polarization cannot be switched between equivalent stable states.</p>",
    "heading": "Evidence, use, and cross-checks",
    "major": true
   },
   {
    "body": "<p>The one-component fourth-order free energy is a teaching model. Barium titanate has multiple structural phases, vector polarization, elastic coupling, domain patterns, defects, and rate-dependent switching. Leakage current can distort hysteresis loops. The mean-field Curie-Weiss law applies only over a suitable range and its fitted transition temperature need not exactly equal the observed one.</p>",
    "heading": "Where the model stops",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> For <i>E=0</i> and <i>T&lt;T<sub>c</sub></i>, find the nonzero stationary polarizations of <i>f=a(T-T<sub>c</sub>)P<sup>2</sup>/2+bP<sup>4</sup>/4</i>.</p><p><b>Plan.</b> Set the first derivative to zero and identify the minima.</p><p><b>Solution.</b> The equation is <i>P[a(T-T<sub>c</sub>)+bP<sup>2</sup>]=0</i>, giving <i>P=±√(a(T<sub>c</sub>-T)/b)</i>. The zero solution is unstable below <i>T<sub>c</sub></i>.</p><p><b>Interpretation.</b> Two symmetry-related minima permit switchable order.</p><p><b>Verification.</b> The second derivative at either nonzero solution is positive.</p>",
    "heading": "Worked Example 13 - Spontaneous polarization in the Landau model",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A ferroelectric's quasistatic polarization-field loop encloses area <i>1200 J m<sup>−3</sup></i>. What energy density is dissipated per complete cycle?</p><p><b>Plan.</b> Recognize loop area as <i>∮ E dP</i>.</p><p><b>Solution.</b> The dissipated energy per unit volume per cycle is <i>1200 J m<sup>−3</sup></i>.</p><p><b>Interpretation.</b> Domain switching and other irreversible processes convert that energy to heat.</p><p><b>Verification.</b> Multiplying by specimen volume gives energy per cycle, and multiplying by frequency gives average power.</p>",
    "heading": "Worked Example 14 - Energy loss from a hysteresis loop",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Does a large measured dielectric constant by itself establish ferroelectricity?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Ferroelectricity requires switchable spontaneous polarization; leakage, interfaces, or a nonpolar soft mode can also produce a large apparent response.</p>"
   },
   {
    "body": "<p><b>Separate neighboring ideas.</b> An ordinary linear dielectric returns nearly to zero polarization when the field is removed; a ferroelectric can retain a remanent state because its free energy has multiple minima. A large permittivity alone does not prove switchable spontaneous order. A good comparison names the microscopic object, the field that acts on it, the average that defines the laboratory variable, and the time scale on which the response is observed. This prevents a numerical dielectric constant from being mistaken for a fundamental constant independent of temperature, density, frequency, and preparation.</p><p><b>Audit a limiting case.</b> Far above the transition and at weak field, the cubic term is negligible and the response is approximately linear. Near or below the transition, nonlinear terms, fluctuations, domains, and history control the response. A limit is useful only when the controlled variables are explicit. When changing temperature, for example, decide whether density or pressure is held fixed. When changing frequency, decide whether a static constitutive law is still permitted. When taking a material toward vacuum, require both polarization and bound-charge effects to disappear continuously.</p><p><b>Connect theory to data.</b> Combine temperature-dependent permittivity, carefully compensated polarization-current loops, structural diffraction, and domain imaging. Reversal of domain contrast with field is stronger evidence than a single broad hysteresis-like electrical trace. A defensible analysis should identify the directly measured quantity, the conversion to polarization or susceptibility, and at least one competing mechanism. Repeat the measurement over a second control variable whenever possible. Agreement with one number is weak evidence; agreement with a predicted scaling, sign, frequency range, and limiting value is much stronger.</p><p><b>Transfer method.</b> For a new dielectric problem, begin by classifying the microscopic moment as permanent, induced, ionic, interfacial, or collective. Decide whether the relevant field is macroscopic or local. Write the most general constitutive relation justified by symmetry, then simplify only after naming weak-field, equilibrium, isotropy, and frequency assumptions. Finally check units, sign, saturation, and the zero-density or zero-polarization limit. This sequence is reusable even when a more sophisticated quantum or many-body calculation supplies the numerical parameters.</p>",
    "heading": "Reasoning studio",
    "major": true
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 24,
  "groups": [
   {
    "body": "<ul><li>Neutral matter responds because positive and negative charge can separate. A permanent dipole exists before the field; an induced dipole is created by distortion.</li><li>Polarization is dipole moment per unit volume. In a weak isotropic material, <b><i>P</i></b> <i>=ε<sub>0</sub>(κ-1)</i> <b><i>E</i></b>.</li><li>A bound electronic oscillator gives <i>α</i> inversely proportional to the electronic stiffness. In a dilute nonpolar gas, <i>κ-1≈ Nα</i>.</li><li>Permanent dipoles have energy <i>-</i> <b><i>p</i></b><i><sub>0</sub>·</i> <b><i>E</i></b>. Thermal statistics gives a weak-field orientation contribution proportional to <i>Np<sub>0</sub><sup>2</sup>/T</i>, with saturation described by the Langevin function.</li><li>The local field in a dense material differs from the macroscopic average. A spherical Lorentz cavity gives <b><i>E</i></b> <i>+</i> <b><i>P</i></b> <i>/(3ε<sub>0</sub>)</i> under isotropic mean-field assumptions.</li><li>Closing the local-field feedback loop yields the Clausius-Mossotti equation. Its dilute limit is consistent, but its apparent divergence signals missing collective or nonlinear physics.</li><li>Solids add directional lattice structure, ionic displacement, defects, and domains. Frequency and symmetry determine which mechanisms and tensor components are measured.</li><li>A ferroelectric has switchable spontaneous polarization. Domains, hysteresis, a soft polar mode, and a nonlinear free energy distinguish it from an ordinary large-permittivity dielectric.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "body": "<p><b>Dipole and polarization</b></p><span class=\"fl-display\">\\mathbf p=q\\mathbf d,\\quad \\mathbf P=\\frac{1}{\\Delta V}\\sum_i\\mathbf p_i</span><p><b>Linear isotropic constitutive law</b></p><span class=\"fl-display\">\\mathbf P=\\epsilon_0 \\chi _e\\mathbf E=\\epsilon_0 (\\kappa-1)\\mathbf E</span><p><b>Electronic oscillator and polarizability</b></p><span class=\"fl-display\">m\\ddot x+m\\omega_0 ^2x=eE,\\quad\\alpha =\\frac{e^2}{\\epsilon_0 m\\omega_0 ^2}</span><p><b>Dilute nonpolar gas</b></p><span class=\"fl-display\">\\kappa-1\\approx N\\alpha</span><p><b>Permanent-dipole energy and orientation parameter</b></p><span class=\"fl-display\">U=-p_0E\\cos \\theta ,\\quad a=\\frac{p_0E}{k_BT}</span><p><b>Exact and weak-field orientation response</b></p><span class=\"fl-display\">P_\\mathrm{or}=Np_0L(a),\\quad L(a)=\\coth(a)-\\frac1a,\\quad P_\\mathrm{or}\\approx\\frac{Np_0^2E}{3k_BT}</span><p><b>Cavity fields for simple aligned geometries</b></p><span class=\"fl-display\">E_\\parallel=E,\\quad E_\\mathrm{sph}=E+\\frac{P}{3\\epsilon_0 },\\quad E_\\perp=E+\\frac{P}{\\epsilon_0 }</span><p><b>Clausius-Mossotti equation</b></p><span class=\"fl-display\">\\frac{\\kappa-1}{\\kappa+2}=\\frac{N\\alpha }{3},\\quad\\kappa=\\frac{1+2N\\alpha /3}{1-N\\alpha /3}</span><p><b>Ionic displacement model</b></p><span class=\"fl-display\">Ku=q^*E_\\mathrm{loc},\\quad P_\\mathrm{ion}=\\frac{N(q^*)^2}{K}E_\\mathrm{loc}</span><p><b>Minimal ferroelectric free energy</b></p><span class=\"fl-display\">f(P)=\\frac{a(T-T_c)}{2}P^2+\\frac b4P^4-EP</span>",
    "heading": "Formula sheet"
   },
   {
    "body": "<p><b>Bound charge.</b> Charge revealed by spatial variation or termination of polarization; it is not freely supplied by an external circuit.</p><p><b>Clausius-Mossotti equation.</b> A mean-field relation connecting molecular polarizability and number density to the relative permittivity of an isotropic nonpolar dense material.</p><p><b>Coercive field.</b> The reverse field associated with switching through zero net polarization under a specified hysteresis measurement.</p><p><b>Curie law.</b> The weak-field inverse-temperature dependence of orientation susceptibility at fixed number density.</p><p><b>Curie-Weiss behavior.</b> An approximate inverse distance from a transition temperature in the paraelectric susceptibility of a mean-field ferroelectric model.</p><p><b>Depolarization factor.</b> A dimensionless geometrical coefficient that gives a polarized ellipsoid's internal field or a related cavity correction along a principal axis.</p><p><b>Dielectric dispersion.</b> Variation of permittivity with frequency because different internal motions have different response times and resonances.</p><p><b>Domain.</b> A region of a ferroic crystal with a nearly uniform spontaneous order parameter.</p><p><b>Electronic polarization.</b> Dipole response produced by displacement or distortion of electronic charge relative to nuclei.</p><p><b>Ferroelectric.</b> A material with spontaneous polarization that can be reversed between stable states by an electric field.</p><p><b>Hysteresis.</b> Dependence of the present state on prior driving history; a closed polarization-field loop indicates irreversible energy loss.</p><p><b>Induced dipole.</b> A dipole created by an applied field, usually proportional to the local field in the weak-response regime.</p><p><b>Ionic polarization.</b> Polarization caused by relative displacement of positively and negatively charged sublattices or ions.</p><p><b>Local field.</b> The microscopic or cavity-averaged field that drives an individual molecule, distinct from the macroscopic spatial average.</p><p><b>Langevin function.</b> The exact classical orientational average for independent permanent dipoles in a field.</p><p><b>Permanent dipole.</b> A nonzero dipole moment of the unperturbed molecular charge distribution.</p><p><b>Polarizability.</b> A coefficient relating induced dipole moment to local electric field; this chapter uses the volume convention.</p><p><b>Polarization.</b> Electric dipole moment per unit volume.</p><p><b>Remanent polarization.</b> Net specimen polarization remaining after a previously applied field is removed.</p><p><b>Soft mode.</b> A collective vibration whose effective frequency or restoring force becomes small near a structural transition.</p><p><b>Spontaneous polarization.</b> Stable nonzero polarization within a domain even when the applied electric field is zero.</p>",
    "heading": "Glossary"
   },
   {
    "body": "<p><b>Misconception: a polar molecule makes a gas polarized in zero field.</b> Random molecular orientations can give zero ensemble polarization. Permanent moment and macroscopic order are different claims.</p><p><b>Misconception: the field in matter is a single unambiguous microscopic number.</b> The macroscopic average, Lorentz local field, and fields in differently shaped cavities are distinct and answer different operational questions.</p><p><b>Misconception: relative permittivity is constant for a substance.</b> It can depend on frequency, temperature, density, crystal direction, field amplitude, history, and sample preparation.</p><p><b>Misconception: orientation polarization can grow without limit.</b> The linear Curie result is a small-field expansion. The exact distribution saturates at <i>P=Np<sub>0</sub></i>.</p><p><b>Misconception: the factor one third is empirical.</b> It follows from spherical angular geometry in both the weak-field orientation average and the Lorentz cavity, although the two appearances arise from different calculations.</p><p><b>Misconception: Clausius-Mossotti applies to every liquid.</b> It is a spherical local-field mean theory most suitable for simple nonpolar isotropic materials. Dense polar correlations and directional bonding can invalidate it.</p><p><b>Misconception: a mathematical divergence proves an infinite dielectric constant.</b> A vanishing mean-field denominator signals instability or missing physics. Nonlinearity, correlations, structural change, domains, and loss regularize real behavior.</p><p><b>Misconception: every piezoelectric is ferroelectric.</b> Piezoelectric coupling does not guarantee switchable spontaneous polarization. Ferroelectricity is the stronger statement.</p><p><b>Misconception: any loop in electrical data proves ferroelectric switching.</b> Leakage, trapping, and instrument phase lag can imitate a loop. Structural or domain evidence and frequency controls are needed.</p>",
    "heading": "Misconceptions and repairs"
   }
  ]
 }
]);
