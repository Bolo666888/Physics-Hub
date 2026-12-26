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
    "body": "<p>Choose a cell of volume <span class=\"fl-inline\">\\Delta V</span> containing <span class=\"fl-inline\">n</span> molecules. It should be large enough to average over many molecular spacings, yet small enough that the macroscopic field changes little across it. The number density is <span class=\"fl-inline\">N=n/\\Delta V</span>. Add the dipole <b>vectors</b> and divide by the cell volume.</p><span class=\"fl-display\">\\mathbf P=N\\left(\\frac1n\\sum_{i=1}^n\\mathbf p_i\\right)=N\\langle\\mathbf p\\rangle</span><p>An isotropic ensemble can have <span class=\"fl-inline\">\\langle\\mathbf p\\rangle=\\mathbf0</span> even if every molecule carries a permanent dipole. An applied field can bias the orientations or distort the charge clouds themselves. These mechanisms can coexist.</p><p>For a linear, isotropic response with no spontaneous polarization write <span class=\"fl-inline\">\\mathbf P=\\epsilon_0\\chi_e\\mathbf E</span>. Compare <span class=\"fl-inline\">\\mathbf D=\\epsilon_0\\mathbf E+\\mathbf P</span> with <span class=\"fl-inline\">\\mathbf D=\\epsilon_0\\kappa\\mathbf E</span>. The comparison gives <span class=\"fl-inline\">\\kappa=1+\\chi_e</span> and hence</p><span class=\"fl-display\">\\mathbf P=\\frac{1}{\\Delta V}\\sum_i\\mathbf p_i=\\epsilon_0 (\\kappa-1)\\mathbf E</span><p>This last proportionality describes the material. Crystal anisotropy, strong fields, ordering and a response that depends on past fields can all require a more general relation. The definition as moment per unit volume still applies.</p>",
    "heading": "From molecular vectors to a measured polarization",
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
    "body": "<p><b>Problem.</b> A cube of volume <span class=\"fl-inline\">2.0\\times10^{-18}\\,\\mathrm{m^3}</span> contains molecular moments with a vector sum of magnitude <span class=\"fl-inline\">6.0\\times10^{-25}\\,\\mathrm{C\\,m}</span>. Find the polarization.</p><p><b>Solution.</b> The vector sum already accounts for any cancellation between the molecules. Divide that sum by the volume and keep its direction.</p><span class=\"fl-display\">\\mathbf P=\\frac{\\sum_i\\mathbf p_i}{V},\\qquad P=3.0\\times10^{-7}\\,\\mathrm{C/m^2}.</span><p>The units follow from dividing charge times length by volume. Combining two identical cubes with their polarizations aligned would double both the moment and the volume, leaving <span class=\"fl-inline\">P</span> unchanged.</p>",
    "heading": "Worked Example 1 - From molecular moments to polarization",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A linear isotropic dielectric has <span class=\"fl-inline\">\\kappa=1.0042</span> and internal field <span class=\"fl-inline\">E=2.0\\times10^5\\,\\mathrm{V/m}</span>. Find its electric susceptibility and polarization.</p><p><b>Solution.</b> The displacement can be written either as <span class=\"fl-inline\">\\epsilon_0\\kappa\\mathbf E</span> or as <span class=\"fl-inline\">\\epsilon_0\\mathbf E+\\mathbf P</span>. Subtracting the vacuum contribution gives <span class=\"fl-inline\">\\chi_e=\\kappa-1=0.0042</span>. Using <span class=\"fl-inline\">\\epsilon_0\\simeq8.85\\times10^{-12}\\,\\mathrm{F/m}</span> gives</p><span class=\"fl-display\">P=\\epsilon_0\\chi_e E\\simeq7.43\\times10^{-9}\\,\\mathrm{C/m^2}.</span><p>The positive sign means alignment with the field. The polarization is only <span class=\"fl-inline\">0.42\\%</span> of <span class=\"fl-inline\">\\epsilon_0 E</span>. Using <span class=\"fl-inline\">\\kappa</span> in place of <span class=\"fl-inline\">\\chi_e</span> would have included the vacuum contribution as well.</p>",
    "heading": "Worked Example 2 - Susceptibility from a measured dielectric constant",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Can a gas of polar molecules have zero polarization even though every molecule has a permanent dipole?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. Polarization is the vector dipole moment per volume. For an isotropic population every orientation is as likely as its opposite, so their contributions cancel in the average.</p><span class=\"fl-display\">\\mathbf P=n\\langle\\mathbf p\\rangle=\\mathbf 0.</span><p>The individual magnitudes can remain large. A finite sample can fluctuate about zero, and an applied field can bias the orientation distribution.</p>"
   },
   {
    "body": "<p>Measure the excess capacitance of a gas over the empty-cell value at several temperatures while keeping the number density fixed. In a dilute gas, a response that falls approximately as <span class=\"fl-inline\">1/T</span> is evidence for thermal alignment of permanent moments. A nearly constant contribution can come from distortion of the electron cloud.</p><p>Repeat at a frequency too high for the molecules to rotate but well below electronic resonances. The orientation term should diminish. The remaining response estimates the electronic contribution only if no other mechanism responds appreciably in that band. Turning the field off removes the induced moment. Individual permanent moments survive even as the average orientation becomes random.</p>",
    "heading": "Distinguishing induction from orientation",
    "major": true
   },
   {
    "heading": "Worked example 2A - Residual polarization in a small sample",
    "kind": "example",
    "body": "<p>A cell contains <span class=\"fl-inline\">n=10^6</span> independent molecules at random isotropic orientations, each with dipole magnitude <span class=\"fl-inline\">p_0</span>. The number density is <span class=\"fl-inline\">N</span>. What is the root-mean-square magnitude of the instantaneous polarization compared with the value <span class=\"fl-inline\">Np_0</span> for complete alignment?</p><p><b>Solution.</b> The vector mean is zero. To measure typical fluctuations, square the vector sum before averaging. Different molecules are independent and have zero mean, so each cross term <span class=\"fl-inline\">\\langle\\mathbf p_i\\cdot\\mathbf p_j\\rangle</span> with <span class=\"fl-inline\">i\\ne j</span> vanishes.</p><span class=\"fl-display\">\\left\\langle\\left|\\sum_i\\mathbf p_i\\right|^2\\right\\rangle=np_0^2</span><p>Taking the square root and dividing by the volume <span class=\"fl-inline\">n/N</span> gives <span class=\"fl-inline\">P_{\\rm rms}=Np_0/\\sqrt n</span>. The typical magnitude is <span class=\"fl-inline\">10^{-3}</span> of complete alignment. The root-mean-square magnitude can be positive even though the mean vector vanishes.</p>"
   },
   {
    "heading": "Self-check · A probe of one component",
    "kind": "check",
    "body": "<p>An instrument measures only <span class=\"fl-inline\">P_z</span> for the isotropic sample. What rms signal does it see relative to <span class=\"fl-inline\">Np_0</span>? What happens if the cell volume increases eightfold at fixed density?</p>",
    "answer": "<p>Symmetry shares <span class=\"fl-inline\">\\langle|\\mathbf P|^2\\rangle</span> equally among three axes. Divide the vector rms by <span class=\"fl-inline\">\\sqrt3</span> to get <span class=\"fl-inline\">1/\\sqrt{3n}\\simeq5.77\\times10^{-4}</span> of the fully aligned signal. Eight times the volume contains eight times as many molecules, so the normalized rms falls by another factor of <span class=\"fl-inline\">\\sqrt8</span> for independent dipoles.</p>"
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
    "body": "<p>Let the electron have charge <span class=\"fl-inline\">-e</span> with <span class=\"fl-inline\">e&gt;0</span>, and take <span class=\"fl-inline\">E=E_{\\rm loc}</span> along a fixed axis. If the electron's signed displacement from the positive center is <span class=\"fl-inline\">s</span>, its force from the applied field is <span class=\"fl-inline\">-eE</span>. With a linear restoring force,</p><span class=\"fl-display\">m\\ddot s+m\\omega_0^2s=-eE .</span><p>The dipole points from negative to positive charge. Use <span class=\"fl-inline\">x=-s</span> for that signed separation, so <span class=\"fl-inline\">p=ex</span>. This explains the positive driving term in the equation for <span class=\"fl-inline\">x</span> below.</p><p><b>Static field.</b> In equilibrium <span class=\"fl-inline\">x=eE/(m\\omega_0^2)</span>. Multiplying by <span class=\"fl-inline\">e</span> gives <span class=\"fl-inline\">p=e^2E/(m\\omega_0^2)</span>. Define the polarizability volume <span class=\"fl-inline\">\\alpha</span> by <span class=\"fl-inline\">p=\\epsilon_0\\alpha E</span>. For a dilute gas of number density <span class=\"fl-inline\">N</span>, the local and macroscopic fields nearly coincide. Then <span class=\"fl-inline\">P=Np\\simeq\\epsilon_0(\\kappa-1)E</span> gives the last relation.</p><span class=\"fl-display\">m\\ddot x+m\\omega_0 ^2x=eE,\\quad\\alpha =\\frac{e^2}{\\epsilon_0 m\\omega_0 ^2},\\quad\\kappa-1\\approx N\\alpha</span><p><b>Oscillating field.</b> For <span class=\"fl-inline\">E=E_0\\cos\\omega t</span> look for the driven term <span class=\"fl-inline\">x=X\\cos\\omega t</span> away from resonance. The acceleration contributes <span class=\"fl-inline\">-\\omega^2X\\cos\\omega t</span>. Matching the cosine terms gives</p><span class=\"fl-display\">X=\\frac{eE_0}{m(\\omega_0^2-\\omega^2)},\\qquad \\frac{p_\\omega}{\\epsilon_0 E_0}=\\frac{\\alpha}{1-\\omega^2/\\omega_0^2}.</span><p>Here <span class=\"fl-inline\">p_\\omega=eX</span> is the signed coefficient of the drive cosine. The solution of the lossless equation can also include a free oscillation at <span class=\"fl-inline\">\\omega_0</span>, fixed by the initial data. The amplitude ratio above describes the driven part alone.</p>",
    "heading": "Displacement, dipole moment and polarizability",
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
    "body": "<p><b>Problem.</b> Two nonpolar atoms have the same effective charge and mass. Atom B has twice the binding frequency of atom A. Compare their static polarizabilities in the oscillator model.</p><p><b>Solution.</b> At equilibrium the restoring force <span class=\"fl-inline\">m\\omega_0^2 x</span> balances the applied force of magnitude <span class=\"fl-inline\">eE</span>. The induced moment is <span class=\"fl-inline\">ex</span>. Dividing by <span class=\"fl-inline\">\\epsilon_0 E</span> gives the polarizability in the volume convention used here.</p><span class=\"fl-display\">\\alpha=\\frac{e^2}{\\epsilon_0m\\omega_0^2},\\qquad \\frac{\\alpha_B}{\\alpha_A}=\\left(\\frac{\\omega_A}{\\omega_B}\\right)^2=\\frac14.</span><p>Doubling the binding frequency quadruples the stiffness, so the same field displaces the electronic cloud only one quarter as far.</p>",
    "heading": "Worked Example 3 - Binding-frequency scaling",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A dilute nonpolar gas has <span class=\"fl-inline\">\\kappa-1=3.0\\times10^{-4}</span> at number density <span class=\"fl-inline\">N</span>. Predict <span class=\"fl-inline\">\\kappa</span> at <span class=\"fl-inline\">2.5N</span> if the gas remains dilute.</p><p><b>Solution.</b> For independent molecules the local field is close to the applied macroscopic field. Each molecule has approximately the same induced moment, so the excess over the vacuum response grows in proportion to the number per volume.</p><span class=\"fl-display\">\\kappa_{\\rm new}-1\\simeq2.5N\\alpha=7.5\\times10^{-4}.</span><p>Adding back the vacuum contribution gives <span class=\"fl-inline\">\\kappa_{\\rm new}=1.00075</span>. Only the excess scales with density. Once neighboring dipoles appreciably change each molecule’s local field this linear extrapolation loses accuracy.</p>",
    "heading": "Worked Example 4 - Dilute-gas density scaling",
    "kind": "example"
   },
   {
    "body": "<p>Why does doubling the binding frequency <span class=\"fl-inline\">\\omega_0</span> reduce the static polarizability to a quarter of its former value? How does the direction of the electron shift compare with the induced moment?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p>The effective restoring constant is <span class=\"fl-inline\">m\\omega_0^2</span>. Doubling <span class=\"fl-inline\">\\omega_0</span> quadruples the stiffness, so the same electric force gives one quarter of the static displacement. The negative electron moves against <span class=\"fl-inline\">\\mathbf E</span>. Its negative charge multiplies that displacement to give a moment along <span class=\"fl-inline\">\\mathbf E</span>.</p>"
   },
   {
    "body": "<p>Electronic induction distorts a charge cloud without waiting for a whole molecule to turn. Compare the static dielectric response of a nonpolar gas with its refractive index over a range of frequencies below the first strong resonance. Repeat at different densities. In the dilute regime the excess response at fixed frequency should scale with <span class=\"fl-inline\">N</span>.</p><p>Approaching a resonance can make the dynamic polarizability very different from the static one even in a dilute gas. A departure from the one-oscillator prediction may reflect additional resonances or damping. A departure from proportionality to density suggests that interactions or local-field corrections also matter.</p>",
    "heading": "A frequency test of the oscillator model",
    "major": true
   },
   {
    "heading": "Worked example 4A - A negative response above resonance",
    "kind": "example",
    "body": "<p>Measure only the component of a bound charge's dipole oscillating at the drive frequency. At the field amplitude used, a static calculation gives <span class=\"fl-inline\">p_{\\rm st}=3.0\\times10^{-31}\\,\\mathrm{C\\,m}</span>. In the lossless oscillator model, what are the signed coefficients at <span class=\"fl-inline\">\\omega=\\omega_0/2</span> and <span class=\"fl-inline\">\\omega=2\\omega_0</span>?</p><p><b>Solution.</b> Divide the driven expression by the static one. Both contain the same charge, mass and field amplitude.</p><span class=\"fl-display\">\\frac{p_\\omega}{p_{\\rm st}}=\\frac1{1-(\\omega/\\omega_0)^2}</span><p>The two factors are <span class=\"fl-inline\">4/3</span> and <span class=\"fl-inline\">-1/3</span>. Thus the first coefficient is <span class=\"fl-inline\">4.0\\times10^{-31}\\,\\mathrm{C\\,m}</span>, and the second is <span class=\"fl-inline\">-1.0\\times10^{-31}\\,\\mathrm{C\\,m}</span>. A negative coefficient means the driven dipole is opposite to the field at an electric crest. Its oscillation amplitude, a magnitude, is positive.</p><p>At exact resonance the assumed cosine solution has a zero coefficient on the left of the equation of motion. A finite nonzero drive cannot be balanced by that ansatz. In the ideal model a resonant term grows with time, and real systems have damping and other limitations.</p>"
   },
   {
    "heading": "Self-check · A free oscillation mixed into the signal",
    "kind": "check",
    "body": "<p>The half-frequency drive is turned on at an electric crest with the electron initially undisplaced and at rest. What free oscillation must be added to the driven moment <span class=\"fl-inline\">p_\\omega\\cos(\\omega_0t/2)</span> to match that preparation?</p>",
    "answer": "<p>At <span class=\"fl-inline\">t=0</span> the driven term alone gives <span class=\"fl-inline\">p_\\omega</span> and zero first derivative. Add <span class=\"fl-inline\">-p_\\omega\\cos\\omega_0t</span> to cancel the initial displacement without changing the initial velocity. The full lossless solution is</p><span class=\"fl-display\">p(t)=p_\\omega[\\cos(\\omega_0t/2)-\\cos(\\omega_0t)] .</span><p>The second cosine solves the unforced equation and survives indefinitely in this idealization. Measuring only the drive-frequency component isolates the coefficient calculated in the example.</p>"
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
    "body": "<p>A permanent moment <span class=\"fl-inline\">p_0</span> makes an angle <span class=\"fl-inline\">\\theta</span> with the applied field. The electric torque favors alignment. Thermal collisions continually change the orientation. In equilibrium the potential energy and the relative probability per unit solid angle are</p><span class=\"fl-display\">U=-p_0E\\cos\\theta,\\qquad w(\\theta)\\propto e^{p_0E\\cos\\theta/(k_BT)}.</span><p>For equal solid angles about opposite directions, the direction closer to the field is more probable. The number of possible orientations in a ring between <span class=\"fl-inline\">\\theta</span> and <span class=\"fl-inline\">\\theta+d\\theta</span> also matters. It is proportional to <span class=\"fl-inline\">\\sin\\theta\\,d\\theta</span>. The transverse projections cancel in each complete ring by symmetry, leaving only the mean projection along the field.</p>",
    "heading": "Why a weak field gives only partial alignment",
    "major": true
   },
   {
    "body": "<p>Use <span class=\"fl-inline\">a=p_0 E/(k_BT)</span> and <span class=\"fl-inline\">s=\\cos\\theta</span>. The angular measure <span class=\"fl-inline\">2\\pi\\sin\\theta\\,d\\theta</span> becomes <span class=\"fl-inline\">-2\\pi\\,ds</span>. Reversing the limits and canceling the common factor <span class=\"fl-inline\">2\\pi</span> leaves a one-dimensional average.</p><span class=\"fl-display\">\\langle s\\rangle=\\frac{\\int_{-1}^1s\\,e^{as}\\,ds}{\\int_{-1}^1e^{as}\\,ds}</span><p>Call the denominator <span class=\"fl-inline\">Z(a)</span>. Differentiating the exponential under the integral supplies exactly the numerator.</p><span class=\"fl-display\">Z(a)=\\frac{2\\sinh a}{a},\\qquad \\langle s\\rangle=\\frac{d}{da}\\ln Z(a)</span><p>Thus <span class=\"fl-inline\">\\langle s\\rangle=L(a)=\\coth a-1/a</span> for nonzero <span class=\"fl-inline\">a</span>. The apparent singularity cancels. Near zero, expand <span class=\"fl-inline\">Z(a)=2(1+a^2/6+a^4/120+\\cdots)</span> to obtain</p><span class=\"fl-display\">L(a)=\\frac a3-\\frac{a^3}{45}+O(a^5).</span><p>The orientation polarization is the number density times the mean dipole projection. Retaining the linear term for <span class=\"fl-inline\">|a|\\ll1</span> gives</p><span class=\"fl-display\">P_\\mathrm{or}=Np_0L\\left(\\frac{p_0E}{k_BT}\\right)\\approx\\frac{Np_0^2E}{3k_BT}</span><p>Adding the nearly temperature-independent electronic contribution of each molecule yields the dilute-gas susceptibility</p><span class=\"fl-display\">\\chi_e\\simeq N\\alpha+\\frac{Np_0^2}{3\\epsilon_0 k_BT}.</span><p>At fixed density a graph against <span class=\"fl-inline\">1/T</span> has electronic intercept <span class=\"fl-inline\">N\\alpha</span>. At fixed pressure an ideal gas has <span class=\"fl-inline\">N=p/(k_BT)</span>, so even its electronic contribution changes with <span class=\"fl-inline\">T</span> and its orientation term varies as <span class=\"fl-inline\">1/T^2</span>.</p>",
    "heading": "Derive the Langevin function from the angular weights",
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
    "body": "<p><b>Problem.</b> A polar gas has number density <span class=\"fl-inline\">N=1.0\\times10^{25}\\,\\mathrm{m^{-3}}</span>, permanent dipole moment <span class=\"fl-inline\">p_0=2.0\\times10^{-29}\\,\\mathrm{C\\,m}</span> and temperature <span class=\"fl-inline\">T=300\\,\\mathrm K</span>. Estimate its weak-field orientation susceptibility.</p><p><b>Solution.</b> For <span class=\"fl-inline\">p_0E\\ll k_BT</span> the mean projection along the field is <span class=\"fl-inline\">p_0^2E/(3k_BT)</span>. The factor <span class=\"fl-inline\">1/3</span> is the isotropic average of <span class=\"fl-inline\">\\cos^2\\theta</span>. Multiply by the number density and divide by <span class=\"fl-inline\">\\epsilon_0 E</span> to obtain the susceptibility.</p><span class=\"fl-display\">\\chi_{\\rm or}=\\frac{P_{\\rm or}}{\\epsilon_0 E}=\\frac{Np_0^2}{3\\epsilon_0 k_BT}.</span><p>Squaring the molecular moment gives <span class=\"fl-inline\">4.0\\times10^{-58}\\,\\mathrm{C^2\\,m^2}</span>. The numerator is therefore <span class=\"fl-inline\">4.0\\times10^{-33}\\,\\mathrm{C^2/m}</span>. Using <span class=\"fl-inline\">k_BT\\simeq4.14\\times10^{-21}\\,\\mathrm J</span> gives a denominator of about <span class=\"fl-inline\">1.10\\times10^{-31}\\,\\mathrm{C^2/m}</span>.</p><span class=\"fl-display\">\\chi_{\\rm or}\\simeq\\frac{4.0\\times10^{-33}}{1.10\\times10^{-31}}\\simeq3.64\\times10^{-2}.</span><p>The units cancel. Doubling the moment quadruples this contribution if the gas stays dilute and the field stays weak. Increasing temperature at fixed density reduces the alignment.</p>",
    "heading": "Worked Example 5 - Orientation susceptibility",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Temperature doubles in a polar gas. Compare the weak-field orientation susceptibility at fixed number density and at fixed ideal-gas pressure.</p><p><b>Solution.</b> At fixed molecular moment the orientation contribution is proportional to <span class=\"fl-inline\">N/T</span>. If the volume and number of molecules stay fixed, only the thermal alignment changes. The susceptibility falls to one half.</p><p>At fixed pressure the ideal-gas law gives <span class=\"fl-inline\">N=p/(k_BT)</span>. The density then falls as the gas warms, adding a second factor of <span class=\"fl-inline\">1/T</span>.</p><span class=\"fl-display\">\\frac{\\chi_{\\rm or}(2T)}{\\chi_{\\rm or}(T)}=\\frac{N(2T)}{N(T)}\\frac{T}{2T}=\\frac12\\cdot\\frac12=\\frac14.</span><p>These ratios apply to the orientation term. A separate electronic contribution need not share the same temperature dependence.</p>",
    "heading": "Worked Example 6 - Fixed density versus fixed pressure",
    "kind": "example"
   },
   {
    "body": "<p>Why does the permanent moment enter the weak-field orientation susceptibility as <span class=\"fl-inline\">p_0^2</span>? Where does the numerical factor <span class=\"fl-inline\">1/3</span> come from?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p>Each molecule contributes a projected moment <span class=\"fl-inline\">p_0s</span>. The first correction to the weight <span class=\"fl-inline\">e^{as}</span> is <span class=\"fl-inline\">as</span> with <span class=\"fl-inline\">a\\propto p_0</span>. Multiplying gives a term proportional to <span class=\"fl-inline\">p_0^2s^2</span>, while the unbiased term averages to zero. In three dimensions the isotropic mean is</p><span class=\"fl-display\">\\langle s^2\\rangle_0=\\frac12\\int_{-1}^1s^2\\,ds=\\frac13 .</span>"
   },
   {
    "body": "<p>Hold the number density <span class=\"fl-inline\">N</span> fixed and fit <span class=\"fl-inline\">\\kappa-1</span> against <span class=\"fl-inline\">1/T</span> over a range where the weak-field law is valid. If the slope is <span class=\"fl-inline\">b</span> in kelvins, the dipole estimate in this dilute equilibrium model is</p><span class=\"fl-display\">p_0=\\sqrt{\\frac{3\\epsilon_0 k_B b}{N}}.</span><p>A frequency scan can help separate the orientation response from the faster electronic one. When rotation cannot keep up, the fitted low-frequency contribution falls away. At strong fields the straight-line extrapolation also fails. The exact average approaches full alignment, <span class=\"fl-inline\">L(a)\\to1</span> as <span class=\"fl-inline\">a\\to+\\infty</span>, so the orientation contribution cannot exceed <span class=\"fl-inline\">Np_0</span>.</p>",
    "heading": "How to test a permanent-dipole estimate",
    "major": true
   },
   {
    "kind": "check",
    "body": "<p>A weak-field measurement gives <span class=\"fl-inline\">\\chi_{\\rm or}=0.0364</span> at <span class=\"fl-inline\">300\\,\\mathrm K</span>. How could a second reading at <span class=\"fl-inline\">600\\,\\mathrm K</span> help you tell whether the gas was kept at constant density or constant pressure?</p>",
    "answer": "<p>Constant density predicts <span class=\"fl-inline\">0.0182</span>. Constant pressure in an ideal gas predicts <span class=\"fl-inline\">0.0091</span>, since both density and orientational bias halve. Compare the orientation contribution after subtracting any electronic background.</p>",
    "heading": "Self-check"
   },
   {
    "heading": "Worked example 6A - How far can the linear law be trusted?",
    "kind": "example",
    "body": "<p>Compare the exact mean projection with the weak-field prediction when the alignment energy equals the thermal energy, <span class=\"fl-inline\">a=1</span>. Which value would the linear formula give at <span class=\"fl-inline\">a=4</span>?</p><p><b>Solution.</b> Express the hyperbolic cotangent in exponentials. At <span class=\"fl-inline\">a=1</span>,</p><span class=\"fl-display\">L(1)=\\frac{e^2+1}{e^2-1}-1=\\frac{2}{e^2-1}\\simeq0.313 .</span><p>The linear value is <span class=\"fl-inline\">1/3\\simeq0.333</span>, about <span class=\"fl-inline\">6.5\\%</span> above the exact mean. The cubic correction gives <span class=\"fl-inline\">1/3-1/45\\simeq0.311</span>, much closer. At <span class=\"fl-inline\">a=4</span>, linear extrapolation predicts <span class=\"fl-inline\">4/3</span> of the full dipole, which exceeds even perfect alignment. The exact result is <span class=\"fl-inline\">\\coth4-1/4\\simeq0.751</span>.</p><p>All these numbers are fractions of <span class=\"fl-inline\">p_0</span>. They test the angular model under specified dimensionless conditions. In an actual sample, breakdown or interactions may intervene before the highest fields can be reached.</p>"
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
    "body": "<p>In electrostatics, a tiny loop straddling the wall gives continuity of the tangential electric field. A pillbox gives continuity of the normal component of <span class=\"fl-inline\">\\mathbf D=\\epsilon_0\\mathbf E+\\mathbf P</span> if the wall carries no free surface charge. The cavity contains vacuum. For surrounding <span class=\"fl-inline\">\\mathbf P</span> and <span class=\"fl-inline\">\\mathbf E</span> aligned, these tests give two different slot limits.</p><p><b>Faces parallel to the field.</b> The field is tangential, so <span class=\"fl-inline\">E_\\parallel=E</span> far from the edges. The broad faces carry no bound charge because their normals are perpendicular to the polarization.</p><p><b>Faces perpendicular to the field.</b> The displacement is normal. Its value in the vacuum is <span class=\"fl-inline\">\\epsilon_0 E_\\perp</span>, so <span class=\"fl-inline\">\\epsilon_0E_\\perp=\\epsilon_0 E+P</span>. The field increases by <span class=\"fl-inline\">P/\\epsilon_0</span>.</p><p><b>Spherical cut at fixed polarization.</b> Temporarily put back a ball of radius <span class=\"fl-inline\">a</span> with uniform polarization <span class=\"fl-inline\">P\\hat{\\mathbf z}</span>. Its surface charge density is <span class=\"fl-inline\">P\\cos\\theta</span>. At the center a positive patch contributes in the direction opposite to its outward radius. Azimuthal symmetry cancels the transverse components, while the <span class=\"fl-inline\">z</span> projection supplies another <span class=\"fl-inline\">\\cos\\theta</span>.</p><span class=\"fl-display\">E_{{\\rm plug},z}=-\\frac{P}{4\\pi\\epsilon_0}\\int\\cos^2\\theta\\,d\\Omega</span><p>The factors <span class=\"fl-inline\">a^2</span> from area and <span class=\"fl-inline\">1/a^2</span> from the electric field cancel. The angular integral is <span class=\"fl-inline\">2\\pi\\int_{-1}^1s^2\\,ds=4\\pi/3</span>. Removing the plug subtracts its negative field, so the correction in the Lorentz construction is positive.</p><span class=\"fl-display\">\\mathbf E_\\mathrm{sph}=\\mathbf E+\\frac{\\mathbf P}{3\\epsilon_0 },\\quad \\mathbf E_\\perp=\\mathbf E+\\frac{\\mathbf P}{\\epsilon_0 }</span><p>The sphere gives one third of the perpendicular slot's correction. Using this as a molecular local field assumes enough symmetry for the remaining near-neighbor contributions to average away.</p>",
    "heading": "Two thin slots and a spherical cut",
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
    "body": "<p><b>Problem.</b> A uniformly polarized dielectric has <span class=\"fl-inline\">E=1.0\\times10^5\\,\\mathrm{V/m}</span> and <span class=\"fl-inline\">P/\\epsilon_0=6.0\\times10^4\\,\\mathrm{V/m}</span> in the same direction. Compare a thin slot with faces parallel to the field, a spherical cavity and a thin slot with faces perpendicular to it. Treat the surrounding polarization as fixed.</p><p><b>Solution.</b> The broad faces of the parallel slot have <span class=\"fl-inline\">\\mathbf P\\cdot\\hat{\\mathbf n}=0</span>. Far from the edges they add no correction. For the perpendicular slot, the two faces carry opposite bound charges of magnitude <span class=\"fl-inline\">P</span> per area and add <span class=\"fl-inline\">P/\\epsilon_0</span>. A sphere gives one third of that correction.</p><span class=\"fl-display\">E_{\\rm cav}=E+g\\frac{P}{\\epsilon_0},\\qquad g=0,\\ \\frac13,\\ 1.</span><p>In the stated order the fields are <span class=\"fl-inline\">1.0\\times10^5</span>, <span class=\"fl-inline\">1.2\\times10^5</span> and <span class=\"fl-inline\">1.6\\times10^5</span> volts per metre. They coincide when the polarization vanishes. The factor depends on the surface normals exposed by each cut.</p>",
    "heading": "Worked Example 7 - Three cavity fields",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A uniformly polarized spherical plug produces an interior field <span class=\"fl-inline\">-\\mathbf P/(3\\epsilon_0)</span>. What field remains after the plug is removed from material with average field <span class=\"fl-inline\">\\mathbf E</span>? Hold the other dipoles fixed.</p><p><b>Solution.</b> Before removal the total field is the sum of the contribution from the material outside the sphere and the plug’s own field. Call the former <span class=\"fl-inline\">\\mathbf E_{\\rm cav}</span>.</p><span class=\"fl-display\">\\mathbf E=\\mathbf E_{\\rm cav}-\\frac{\\mathbf P}{3\\epsilon_0}.</span><p>Removing the plug subtracts a field pointing opposite to <span class=\"fl-inline\">\\mathbf P</span>, so <span class=\"fl-inline\">\\mathbf E_{\\rm cav}=\\mathbf E+\\mathbf P/(3\\epsilon_0)</span>. Restoring the plug cancels that increment. The fixed-polarization assumption matters because the surroundings of a real hole can readjust.</p>",
    "heading": "Worked Example 8 - Recovering the spherical correction",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Is there one cavity field independent of the cavity's shape?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. The bound surface charge is <span class=\"fl-inline\">\\sigma_b=\\mathbf P\\cdot\\hat{\\mathbf n}</span> with the normal pointing out of the polarized material. For a thin slot whose faces run parallel to <span class=\"fl-inline\">\\mathbf P</span>, the broad faces contribute almost no field. A perpendicular cut exposes the largest charge density. With surrounding polarization fixed, a spherical cavity gives the intermediate correction <span class=\"fl-inline\">\\mathbf P/(3\\epsilon_0)</span>.</p>"
   },
   {
    "body": "<p>The Lorentz construction removes the polarization of a sphere while holding the surrounding dipoles fixed. This makes it useful for relating a bulk field to a molecular response. In a real void, the field can rearrange the surrounding polarization, changing the charge on its surface.</p><p>One indirect test of the molecular model is to infer an individual polarizability from a dilute gas, then use the local-field correction to predict the bulk permittivity of a nonpolar liquid. A probe in a drilled hole instead samples a boundary-value problem. The difference can be calculated explicitly.</p>",
    "heading": "When a physical cavity gives a different answer",
    "major": true
   },
   {
    "heading": "Worked example 8A - A spherical void that allows the material to readjust",
    "kind": "example",
    "body": "<p>A vacuum sphere of radius <span class=\"fl-inline\">a</span> lies in a very large linear isotropic dielectric of relative permittivity <span class=\"fl-inline\">\\kappa</span>. The electric field far away is <span class=\"fl-inline\">E_0\\hat{\\mathbf z}</span>. With no free surface charge, find the field inside the physical void and compare it with the frozen-polarization construction at <span class=\"fl-inline\">\\kappa=4</span>.</p><p><b>Solution.</b> Axial symmetry and the uniform far field suggest potentials proportional to <span class=\"fl-inline\">\\cos\\theta</span>. Use the solution regular at the center inside and add a decaying dipole term outside.</p><span class=\"fl-display\">\\phi_{\\rm in}=-E_c r\\cos\\theta</span><span class=\"fl-display\">\\phi_{\\rm out}=\\left(-E_0r+\\frac{A}{r^2}\\right)\\cos\\theta</span><p>Both satisfy Laplace's equation in their own regions. At <span class=\"fl-inline\">r=a</span> continuity of the potential gives <span class=\"fl-inline\">E_c=E_0-A/a^3</span>. Taking the negative radial derivative on each side and matching normal displacement gives</p><span class=\"fl-display\">\\epsilon_0 E_c=\\kappa\\epsilon_0(E_0+2A/a^3).</span><p>Eliminate <span class=\"fl-inline\">A/a^3=E_0-E_c</span> to find <span class=\"fl-inline\">E_c=\\kappa(3E_0-2E_c)</span>. Thus the uniform field in the void is</p><span class=\"fl-display\">E_c=\\frac{3\\kappa}{1+2\\kappa}E_0 .</span><p>At <span class=\"fl-inline\">\\kappa=4</span> this gives <span class=\"fl-inline\">4E_0/3</span>. Holding the original <span class=\"fl-inline\">P=\\epsilon_0(\\kappa-1)E_0</span> fixed would have given <span class=\"fl-inline\">E_0+P/(3\\epsilon_0)=2E_0</span>. The difference comes from allowing the dielectric around the void to respond to the changed field.</p>"
   },
   {
    "heading": "Self-check · Does the distinction survive dilution?",
    "kind": "check",
    "body": "<p>Write <span class=\"fl-inline\">\\kappa=1+\\delta</span> with <span class=\"fl-inline\">|\\delta|\\ll1</span>. Do the field predictions for a real void and for the Lorentz construction differ at first order? Which is larger for small positive <span class=\"fl-inline\">\\delta</span>?</p>",
    "answer": "<p>The frozen result is <span class=\"fl-inline\">E_{\\rm sph}/E_0=1+\\delta/3</span>. The physical void gives</p><span class=\"fl-display\">\\frac{E_c}{E_0}=\\frac{1+\\delta}{1+2\\delta/3}=1+\\frac{\\delta}{3}-\\frac{2\\delta^2}{9}+O(\\delta^3).</span><p>They agree through first order. The first difference is quadratic, with the physical void giving a slightly smaller field. At <span class=\"fl-inline\">\\kappa=1</span> the interface disappears and both fields reduce to <span class=\"fl-inline\">E_0</span>.</p>"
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
    "body": "<p>For a dilute nonpolar gas the local field can be close to the macroscopic field. In a denser substance, the same molecules whose dipoles we want to find also modify the field that induces them. A spherical Lorentz construction estimates this correction in a nonpolar isotropic liquid.</p><p>Write <span class=\"fl-inline\">N</span> for the molecular number density and define the polarizability volume by <span class=\"fl-inline\">p=\\epsilon_0\\alpha E_{\\rm loc}</span>. In an isotropic linear model the average moment, polarization and field are collinear. The two equations that must hold at the same time are</p><span class=\"fl-display\">P=N\\epsilon_0\\alpha E_{\\rm loc},\\qquad E_{\\rm loc}=E+\\frac{P}{3\\epsilon_0}.</span><p>Here <span class=\"fl-inline\">E</span> is the macroscopic field inside the material. The correction describes a molecular environment approximated by spherical averaging with negligible additional near-neighbor contributions.</p>",
    "heading": "A field produced in part by the molecules themselves",
    "major": true
   },
   {
    "body": "<p>Insert the local field in the expression for <span class=\"fl-inline\">P</span>. The correction contains the unknown <span class=\"fl-inline\">P</span> itself.</p><span class=\"fl-display\">P=N\\epsilon_0\\alpha E+\\frac{N\\alpha}{3}P</span><p>Bring that last term to the left. Use <span class=\"fl-inline\">P/(\\epsilon_0E)=\\kappa-1</span> to convert the result to a measurable bulk response.</p><span class=\"fl-display\">(\\kappa-1)\\left(1-\\frac{N\\alpha}{3}\\right)=N\\alpha</span><p>Collecting all terms proportional to <span class=\"fl-inline\">N\\alpha</span> gives <span class=\"fl-inline\">3(\\kappa-1)=N\\alpha(\\kappa+2)</span>. The two equivalent forms of the Clausius–Mossotti equation are</p><span class=\"fl-display\">\\frac{\\kappa-1}{\\kappa+2}=\\frac{N\\alpha }{3},\\quad\\kappa-1=\\frac{N\\alpha }{1-N\\alpha /3}</span><p>For the same molecule in two phases, if the same polarizability applies, the ratio <span class=\"fl-inline\">(\\kappa-1)/(\\kappa+2)</span> scales with number density. The susceptibility <span class=\"fl-inline\">\\kappa-1</span> itself generally does not.</p>",
    "heading": "Solve for the field and the polarization together",
    "major": true
   },
   {
    "body": "<p>Let <span class=\"fl-inline\">x=N\\alpha/3</span>. Solving the symmetric form for <span class=\"fl-inline\">\\kappa</span> and substituting in the local field gives</p><span class=\"fl-display\">\\kappa=\\frac{1+2x}{1-x},\\qquad \\frac{E_{\\rm loc}}{E}=\\frac1{1-x}.</span><p>At zero density the local and macroscopic fields agree. For small positive <span class=\"fl-inline\">x</span>, the leading change of <span class=\"fl-inline\">\\kappa</span> is <span class=\"fl-inline\">3x=N\\alpha</span>. Each additional contribution of the surrounding polarization reinforces the previous one in this model. The pole at <span class=\"fl-inline\">x=1</span> warns that linear response or the assumptions on neighboring molecules must be reconsidered.</p>",
    "heading": "How strong is the correction?",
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
    "body": "<p><b>Problem.</b> For a liquid with <span class=\"fl-inline\">N\\alpha=0.60</span>, estimate <span class=\"fl-inline\">\\kappa</span> in the Lorentz mean-field model. Use the convention <span class=\"fl-inline\">p=\\epsilon_0\\alpha E_{\\rm loc}</span>.</p><p><b>Solution.</b> Set <span class=\"fl-inline\">x=N\\alpha/3=0.20</span>. The Clausius–Mossotti relation is <span class=\"fl-inline\">(\\kappa-1)/(\\kappa+2)=x</span>. Multiply out and collect the terms containing <span class=\"fl-inline\">\\kappa</span>.</p><span class=\"fl-display\">\\kappa(1-x)=1+2x,\\qquad \\kappa=\\frac{1.40}{0.80}=1.75.</span><p>The independent-molecule estimate is <span class=\"fl-inline\">1+N\\alpha=1.60</span>. Here the local field reinforces the applied field, increasing the response. Substitution of <span class=\"fl-inline\">1.75</span> into the original ratio gives <span class=\"fl-inline\">0.75/3.75=0.20</span>.</p>",
    "heading": "Worked Example 9 - Clausius-Mossotti prediction",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Show that the Clausius–Mossotti expression becomes the dilute-gas result for <span class=\"fl-inline\">N\\alpha\\ll1</span>. What is the first correction?</p><p><b>Solution.</b> Write <span class=\"fl-inline\">y=N\\alpha</span> and subtract one from the expression for <span class=\"fl-inline\">\\kappa</span>. Expand the remaining denominator as a geometric series about zero.</p><span class=\"fl-display\">\\kappa-1=\\frac{y}{1-y/3}=y+\\frac{y^2}{3}+O(y^3).</span><p>The first term is <span class=\"fl-inline\">N\\alpha</span>, the sum of independent molecular responses. The first local-field correction is <span class=\"fl-inline\">(N\\alpha)^2/3</span>. Halving the density halves the leading term while reducing the correction by a factor of four, so the relative importance of the correction vanishes in the dilute limit.</p>",
    "heading": "Worked Example 10 - Dilute expansion",
    "kind": "example"
   },
   {
    "body": "<p>A calculation gives <span class=\"fl-inline\">N\\alpha=3</span> at a proposed density. Which step in the self-consistency equation fails? Does this predict an infinite measurable permittivity?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p>At <span class=\"fl-inline\">N\\alpha=3</span> the induced-field term is exactly <span class=\"fl-inline\">P</span>, so the original equation reduces to <span class=\"fl-inline\">0=3\\epsilon_0 E</span>. For any nonzero driving field it has no finite solution. A pole in this approximation signals an instability or failure of its assumptions. Nonlinear response and correlations can change the behavior before that point.</p>"
   },
   {
    "body": "<p>For samples of one substance, convert mass density <span class=\"fl-inline\">\\rho_m</span> to number density with <span class=\"fl-inline\">N=\\rho_m N_A/M</span>, where <span class=\"fl-inline\">M</span> is the molar mass and <span class=\"fl-inline\">N_A</span> is Avogadro's constant. The combination</p><span class=\"fl-display\">\\frac{M}{\\rho_m}\\frac{\\kappa-1}{\\kappa+2}=\\frac{N_A\\alpha}{3}</span><p>is called the molar polarization. At the same probing frequency the model predicts the same value in the two phases if the single-molecule response is unchanged. A comparison over several densities tests the assumptions more sharply than fitting one liquid measurement.</p>",
    "heading": "From a density measurement to a prediction",
    "major": true
   },
   {
    "heading": "Self-check · From gas to liquid without assuming linear density scaling",
    "kind": "check",
    "body": "<p>A nonpolar gas has <span class=\"fl-inline\">\\kappa_g=1.0030</span>. Its liquid has 200 times the number density. With the same molecular polarizability in both phases, what <span class=\"fl-inline\">\\kappa_\\ell</span> does Clausius–Mossotti predict? How does this compare with scaling the gas susceptibility directly?</p>",
    "answer": "<p>First scale the transformed ratio.</p><span class=\"fl-display\">x_\\ell=200\\frac{1.0030-1}{1.0030+2}=\\frac{0.6000}{3.0030}\\simeq0.1998</span><p>Thus <span class=\"fl-inline\">\\kappa_\\ell=(1+2x_\\ell)/(1-x_\\ell)\\simeq1.749</span>. Scaling <span class=\"fl-inline\">\\kappa_g-1</span> directly would give <span class=\"fl-inline\">1.600</span>. The larger prediction includes the local-field correction. The two procedures approach one another when the final density is also low.</p>"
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
    "body": "<p>Let <span class=\"fl-inline\">u</span> be the relative displacement of two ionic sublattices along one crystal axis. For small displacements take the potential energy of a pair to be</p><span class=\"fl-display\">U(u)=\\tfrac12Ku^2-q^*E_{\\rm loc}u .</span><p>The first term describes a restoring force and the second term is the coupling of the dipole <span class=\"fl-inline\">p=q^*u</span> to its local field. Set <span class=\"fl-inline\">dU/du=0</span> for static equilibrium. If there are <span class=\"fl-inline\">N</span> pairs per unit volume, multiplying the dipole by <span class=\"fl-inline\">N</span> gives</p><span class=\"fl-display\">Ku=q^*E_\\mathrm{loc},\\quad P_\\mathrm{ion}=\\frac{N(q^*)^2}{K}E_\\mathrm{loc}</span><p>The effective charge <span class=\"fl-inline\">q^*</span> occurs twice. It controls both the electric force and the dipole produced by a given shift. Increasing the stiffness <span class=\"fl-inline\">K</span> reduces the shift. In the corresponding oscillator, a reduced mass <span class=\"fl-inline\">m_r</span> gives <span class=\"fl-inline\">\\omega_0^2=K/m_r</span>. Heavy ionic modes can therefore respond much more slowly than the electronic cloud.</p><p>The local field in a crystal depends on the arrangement of neighbors. For a linear, static, reciprocal dielectric, the macroscopic susceptibility is a symmetric tensor. In principal axes,</p><span class=\"fl-display\">P_i=\\epsilon_0\\chi_i E_i,\\qquad D_i=\\epsilon_0(1+\\chi_i)E_i</span><p>with no sum over <span class=\"fl-inline\">i</span>. Cubic symmetry makes the three principal susceptibilities equal in the absence of symmetry-breaking influences. In a lower-symmetry crystal, unequal stiffness or coupling along different directions can tilt <span class=\"fl-inline\">\\mathbf P</span> away from <span class=\"fl-inline\">\\mathbf E</span>.</p>",
    "heading": "From an ionic spring to a tensor response",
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
    "body": "<p><b>Problem.</b> An ionic pair has effective charge <span class=\"fl-inline\">q^*=2.0e</span> and spring constant <span class=\"fl-inline\">K=40\\,\\mathrm{N/m}</span>. Find the relative displacement in a local field of <span class=\"fl-inline\">1.0\\times10^6\\,\\mathrm{V/m}</span>.</p><p><b>Solution.</b> A static displacement <span class=\"fl-inline\">u</span> produces a restoring force of magnitude <span class=\"fl-inline\">Ku</span>. The electric force is <span class=\"fl-inline\">q^*E_{\\rm loc}</span>, with <span class=\"fl-inline\">q^*=3.204\\times10^{-19}\\,\\mathrm C</span>. Equating the magnitudes gives</p><span class=\"fl-display\">u=\\frac{q^* E_{\\rm loc}}{K}=\\frac{3.204\\times10^{-13}\\,\\mathrm N}{40\\,\\mathrm{N/m}}.</span><p>The shift is <span class=\"fl-inline\">8.01\\times10^{-15}\\,\\mathrm m</span>. Multiplying by the spring constant recovers the electric force. Each pair gives a tiny dipole <span class=\"fl-inline\">q^*u</span>, and many cells shifting together can give a measurable polarization.</p>",
    "heading": "Worked Example 11 - Ionic spring displacement",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A crystal has static relative permittivity <span class=\"fl-inline\">40</span> and optical relative permittivity <span class=\"fl-inline\">4</span>. What can be learned about the microscopic polarization?</p><p><b>Solution.</b> Relative permittivity includes a vacuum contribution of one. Subtract that part before comparing the electric susceptibilities.</p><span class=\"fl-display\">\\chi_{\\rm static}=40-1=39,\\qquad \\chi_{\\rm optical}=4-1=3.</span><p>If the electronic background is approximately the same at both frequencies, the additional slow response contributes <span class=\"fl-inline\">39-3=36</span>. Its estimated share of the static susceptibility is <span class=\"fl-inline\">36/39\\simeq92\\%</span>.</p><p><b>Interpretation.</b> Depending on the material, ionic motion, dipole rotation or domain motion can contribute at low frequency. Far from optical resonances the electrons usually dominate the fast response. Two measurements alone cannot identify the slow mechanism. Dispersion and loss measurements across the intervening frequencies could help separate these contributions.</p>",
    "heading": "Worked Example 12 - Mechanisms across frequency",
    "kind": "example"
   },
   {
    "body": "<p>Why can the static and optical dielectric constants of the same crystal differ greatly? Would that difference by itself determine the ionic spring constant?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p>Heavy ions can follow a slowly changing field and contribute little at frequencies well above their resonances. Electronic polarization can still respond in a transparent optical band. Defects, dipoles and domain walls may also contribute at low frequencies. Even if the entire difference were ionic, inferring <span class=\"fl-inline\">K</span> would require the pair density, effective charge and relation between local and macroscopic fields.</p>"
   },
   {
    "body": "<p>Compare the complex permittivity along more than one crystal direction over a range of frequencies. The location of a resonance constrains a ratio of stiffness to inertia. The low-frequency increment also depends on the effective charge. A broad low-frequency loss feature may involve migration or domain motion, so the two observations supply different tests of the model.</p><p>As <span class=\"fl-inline\">K</span> becomes very large, the static ionic contribution tends to zero. As a restoring mode softens, the harmonic model predicts a growing response. When the displacement is large enough, the neglected higher powers of <span class=\"fl-inline\">u</span> are needed to decide whether the original structure stays stable.</p>",
    "heading": "Identifying a slow response",
    "major": true
   },
   {
    "heading": "Worked example 12A - Can polarization point away from the applied field?",
    "kind": "example",
    "body": "<p>In the principal axes of a transparent crystal the static relative permittivities in the <span class=\"fl-inline\">xy</span> plane are <span class=\"fl-inline\">\\kappa_x=3</span> and <span class=\"fl-inline\">\\kappa_y=5</span>. A uniform <b>internal</b> field points at <span class=\"fl-inline\">45^\\circ</span> to <span class=\"fl-inline\">+x</span> with equal positive components <span class=\"fl-inline\">E_0</span>. Find the directions of <span class=\"fl-inline\">\\mathbf P</span> and <span class=\"fl-inline\">\\mathbf D</span>.</p><p><b>Solution.</b> Subtract one from the relative permittivities for the response of the material alone. The vacuum contribution belongs in <span class=\"fl-inline\">\\mathbf D</span>.</p><span class=\"fl-display\">\\begin{aligned}\\mathbf P&amp;=\\epsilon_0 E_0(2\\hat{\\mathbf x}+4\\hat{\\mathbf y}),\\\\\\mathbf D&amp;=\\epsilon_0 E_0(3\\hat{\\mathbf x}+5\\hat{\\mathbf y}).\\end{aligned}</span><p>The angles measured from <span class=\"fl-inline\">+x</span> are <span class=\"fl-inline\">\\arctan(4/2)\\simeq63.4^\\circ</span> and <span class=\"fl-inline\">\\arctan(5/3)\\simeq59.0^\\circ</span>. Both vectors tilt toward the more responsive <span class=\"fl-inline\">y</span> axis. Adding <span class=\"fl-inline\">\\epsilon_0\\mathbf E</span> to <span class=\"fl-inline\">\\mathbf P</span> brings the direction of <span class=\"fl-inline\">\\mathbf D</span> closer to the applied field.</p>"
   },
   {
    "heading": "Self-check · Which directions remain aligned?",
    "kind": "check",
    "body": "<p>In the same plane, for which nonzero field directions is <span class=\"fl-inline\">\\mathbf P</span> exactly parallel to <span class=\"fl-inline\">\\mathbf E</span>? Would that answer change if <span class=\"fl-inline\">\\kappa_x=\\kappa_y&gt;1</span>?</p>",
    "answer": "<p>In the given principal axes the cross product has only a <span class=\"fl-inline\">z</span> component.</p><span class=\"fl-display\">(\\mathbf E\\times\\mathbf P)_z=\\epsilon_0(\\chi_y-\\chi_x)E_xE_y .</span><p>With <span class=\"fl-inline\">\\chi_y\\ne\\chi_x</span> and both susceptibilities positive, alignment occurs along either principal axis, in either sense. When the two susceptibilities coincide, every in-plane field is a principal direction and gives parallel polarization.</p>"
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
    "body": "<p>A one-component Landau model describes a uniform polarization <span class=\"fl-inline\">P</span> at prescribed temperature and field. Take <span class=\"fl-inline\">a,b&gt;0</span>. The term <span class=\"fl-inline\">-EP</span> favors the sign of the applied field. Setting the derivative of the free-energy density with respect to <span class=\"fl-inline\">P</span> to zero gives the equation for a stationary polarization.</p><span class=\"fl-display\">f(P)=\\frac{a(T-T_c)}{2}P^2+\\frac b4P^4-EP,\\quad E=a(T-T_c)P+bP^3</span><p><b>Test the curvature.</b> The slope of <span class=\"fl-inline\">E(P)</span> is also the curvature of the free energy at fixed applied field.</p><span class=\"fl-display\">f''(P)=a(T-T_c)+3bP^2</span><p>At zero field above <span class=\"fl-inline\">T_c</span>, the only minimum is <span class=\"fl-inline\">P=0</span>. Below <span class=\"fl-inline\">T_c</span> this point has negative curvature and two nonzero minima appear. Exactly at <span class=\"fl-inline\">T_c</span> the quartic term still gives a minimum at zero even though the quadratic curvature vanishes.</p><p><b>Measure a small change.</b> Along a stable branch differentiate the stationary equation. The dimensionless susceptibility uses the slope of polarization with respect to field divided by <span class=\"fl-inline\">\\epsilon_0</span>.</p><span class=\"fl-display\">\\chi_e=\\frac1{\\epsilon_0}\\frac{dP}{dE}=\\frac{1}{\\epsilon_0[a(T-T_c)+3bP^2]} .</span><p>For <span class=\"fl-inline\">T&gt;T_c</span> at zero field this reduces to <span class=\"fl-inline\">1/[\\epsilon_0 a(T-T_c)]</span>, the ideal Curie–Weiss form. The corresponding slope <span class=\"fl-inline\">P/E</span> in the weak-field limit has permittivity units. The ideal singularity warns that nonlinear response becomes important near the transition.</p><p><b>Where hysteresis enters.</b> If the system always chooses the global minimum, reversing a slow field sweep retraces the equilibrium relation. A finite loop requires history dependence. The specimen can stay near a metastable minimum or experience delayed domain motion. The loop area measures the energy dissipated per cycle and volume under the conditions of the measurement.</p>",
    "heading": "Equilibrium, stability and the small-field response",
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
    "body": "<p><b>Problem.</b> At zero applied field a material has free energy density <span class=\"fl-inline\">f=a(T-T_c)P^2/2+bP^4/4</span> with <span class=\"fl-inline\">a,b&gt;0</span>. Find the stable polarizations below <span class=\"fl-inline\">T_c</span>.</p><p><b>Solution.</b> Differentiate with respect to <span class=\"fl-inline\">P</span> at fixed temperature. The stationary points satisfy</p><span class=\"fl-display\">\\frac{\\partial f}{\\partial P}=P\\big[a(T-T_c)+bP^2\\big]=0.</span><p>There are three candidates, <span class=\"fl-inline\">P=0</span> and <span class=\"fl-inline\">P_\\pm=\\pm\\sqrt{a(T_c-T)/b}</span>. Classify them with the curvature <span class=\"fl-inline\">a(T-T_c)+3bP^2</span>. At zero this is negative below <span class=\"fl-inline\">T_c</span>. At either nonzero candidate it becomes</p><span class=\"fl-display\">f''(P_\\pm)=2a(T_c-T)&gt;0.</span><p>The two stable states have equal energy and opposite polarization. Their magnitudes shrink continuously to zero as the transition is approached from below in this model.</p>",
    "heading": "Worked Example 13 - Spontaneous polarization in the Landau model",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A ferroelectric has a quasistatic polarization–field loop of area <span class=\"fl-inline\">1200\\,\\mathrm{J/m^3}</span>. How much energy per volume is dissipated per cycle?</p><p><b>Solution.</b> The electrical work per volume over a cycle is <span class=\"fl-inline\">\\oint E\\,dD</span>. Write <span class=\"fl-inline\">D=\\epsilon_0 E+P</span>. The vacuum part integrates to zero because <span class=\"fl-inline\">\\epsilon_0 E\\,dE</span> is the differential of a quantity that returns to its initial value.</p><span class=\"fl-display\">w_{\\rm loss}=\\left|\\oint E\\,dP\\right|=1200\\,\\mathrm{J/m^3}.</span><p>This loop area measures energy converted to heat through irreversible changes such as domain switching. A specimen of volume <span class=\"fl-inline\">1.0\\,\\mathrm{cm^3}</span> would dissipate <span class=\"fl-inline\">1.2\\times10^{-3}\\,\\mathrm J</span> per cycle. Multiplying by cycles per second gives average power if the loop shape remains the same.</p>",
    "heading": "Worked Example 14 - Energy loss from a hysteresis loop",
    "kind": "example"
   },
   {
    "body": "<p>Does a large dielectric constant or a broad electrical loop establish that a specimen is ferroelectric? What evidence would help separate the possible mechanisms?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p>A large response means a small change of field produces a large change of measured charge. Leakage, interfaces and mobile charge can also distort a loop. Look for a polarization that persists within a domain at zero field and reverses under an applied field. Compare a leakage-corrected switching measurement with domain images before and after reversal and with structural measurements as temperature changes.</p>"
   },
   {
    "body": "<p>At <span class=\"fl-inline\">T=T_c+\\Delta T</span> the zero-field curvature is <span class=\"fl-inline\">a\\Delta T</span>. At <span class=\"fl-inline\">T=T_c-\\Delta T</span>, select one of the two domains and use <span class=\"fl-inline\">P_s^2=a\\Delta T/b</span>. Substituting into the curvature yields</p><span class=\"fl-display\">f''(P_s)=-a\\Delta T+3a\\Delta T=2a\\Delta T .</span><p>Thus at equal distances above and below the transition, this ideal model gives a small-signal susceptibility in a single ordered domain half as large as that in the high-temperature phase. This compares local slopes on specified branches. Motion of domain walls, fluctuations and rate effects can change what a macroscopic experiment sees.</p>",
    "heading": "Comparing the two sides of the transition",
    "major": true
   },
   {
    "heading": "Worked example 14A - When a local minimum disappears",
    "kind": "example",
    "body": "<p>Below <span class=\"fl-inline\">T_c</span> let <span class=\"fl-inline\">A=a(T_c-T)&gt;0</span>. Prepare the positive-polarization state. In a uniform model with no switching until the local minimum loses stability, find the reverse field where that happens.</p><p><b>Solution.</b> The stationary relation is <span class=\"fl-inline\">E=-AP+bP^3</span>. On the positive branch, the curvature vanishes when <span class=\"fl-inline\">-A+3bP^2=0</span>. The polarization there is <span class=\"fl-inline\">P_*= \\sqrt{A/(3b)}=P_s/\\sqrt3</span>. Use <span class=\"fl-inline\">bP_*^2=A/3</span> in the field relation.</p><span class=\"fl-display\">E_*=-AP_*+\\frac{A}{3}P_*=-\\frac{2A^{3/2}}{3\\sqrt{3b}} .</span><p>The sign is negative, as required to oppose the prepared state. This field marks the end of a metastable branch in the uniform quartic model. Nucleation and domain motion can allow an actual specimen to switch earlier. The result is not a prediction of a universal measured coercive field.</p>"
   },
   {
    "heading": "Self-check · Is the sample unpolarized at the stability limit?",
    "kind": "check",
    "body": "<p>As the reverse field approaches <span class=\"fl-inline\">E_*</span> on that metastable branch, what fraction of the original spontaneous polarization remains, and what happens to <span class=\"fl-inline\">dP/dE</span>? Would a specimen that always finds the lowest free-energy state have to reach this field to reverse?</p>",
    "answer": "<p>The positive zero-field state obeys <span class=\"fl-inline\">bP_s^2=A</span>. At the end of the metastable branch the slope of the field law vanishes, so <span class=\"fl-inline\">3bP_*^2=A</span>. Dividing gives</p><span class=\"fl-display\">\\frac{P_*}{P_s}=\\frac1{\\sqrt3}\\approx0.577,\\qquad \\frac{dP}{dE}=\\frac1{-A+3bP^2}.</span><p>The denominator approaches zero from above along the local minimum. Its reciprocal grows without bound while <span class=\"fl-inline\">P</span> remains positive. A specimen in global equilibrium favors the negative branch as soon as <span class=\"fl-inline\">E&lt;0</span>. Reaching <span class=\"fl-inline\">E_*</span> assumes persistence in the local minimum.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 24,
  "groups": [
   {
    "body": "<ul><li>Neutral matter responds because positive and negative charge can separate. A permanent dipole exists before the field; an induced dipole is created by distortion.</li><li>Polarization is dipole moment per unit volume. In a weak isotropic material, <b><i>P</i></b> <i>=ε<sub>0</sub>(κ-1)</i> <b><i>E</i></b>.</li><li>A bound electronic oscillator gives <i>α</i> inversely proportional to the electronic stiffness. In a dilute nonpolar gas, <i>κ-1≈ Nα</i>.</li><li>Permanent dipoles have energy <i>-</i> <b><i>p</i></b><i><sub>0</sub>·</i> <b><i>E</i></b>. Thermal statistics gives a weak-field orientation contribution proportional to <i>Np<sub>0</sub><sup>2</sup>/T</i>, with saturation described by the Langevin function.</li><li>The local field in a dense material differs from the macroscopic average. A spherical Lorentz cavity gives <b><i>E</i></b> <i>+</i> <b><i>P</i></b> <i>/(3ε<sub>0</sub>)</i> under isotropic mean-field assumptions.</li><li>Closing the local-field feedback loop yields the Clausius-Mossotti equation. Its dilute limit is consistent, but its apparent divergence signals missing collective or nonlinear physics.</li><li>Solids add directional lattice structure, ionic displacement, defects, and domains. Frequency and symmetry determine which mechanisms and tensor components are measured.</li><li>A ferroelectric has switchable spontaneous polarization. Domains, hysteresis, a soft polar mode, and a nonlinear free energy distinguish it from an ordinary large-permittivity dielectric.</li></ul><p><b>Comparing dielectric mechanisms.</b> Start with a permanent, induced, ionic or collective moment and specify the field acting on it. Explain how the average gives the macroscopic polarization. State the assumptions supporting a linear static susceptibility. A dilute sample should approach the vacuum limit as number density tends to zero. At stronger fields an orientational response can saturate.</p><p>When testing a model with capacitance data, distinguish changes in molecular response from changes in density or electrode geometry. Vary frequency to test whether the dipoles can keep up and vary temperature at a specified density or pressure. A model that predicts the sign, scale and range of these changes is easier to distinguish from a competing mechanism than one fitted at a single setting.</p>",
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
