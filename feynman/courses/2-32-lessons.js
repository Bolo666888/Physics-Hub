Feynman.add('2-32', 'lessons', [
 {
  "id": "1",
  "title": "Polarization of matter",
  "page": 3,
  "groups": [
   {
    "body": "<p>How does a driven microscopic charge produce a frequency-dependent and lossy macroscopic polarization in dense matter?</p>"
   },
   {
    "body": "<p>Represent one bound electronic mode by a damped harmonic oscillator driven by its local electric field. Physical fields are real parts of phasors proportional to <i>e<sup>−iω t</sup></i>. Define atomic polarizability by <b><i>p</i></b> <i>=ε<sub>0</sub>α(ω)</i> <b><i>E</i></b><i><sub>loc</sub></i>, so <i>α</i> has volume units in SI. For number density <i>N</i>, <b><i>P</i></b> <i>=N</i> <b><i>p</i></b>. Several quantum transitions can be represented phenomenologically by oscillator strengths <i>f<sub>s</sub></i>, resonance frequencies <i>ω<sub>0s</sub></i>, and damping rates <i>γ<sub>s</sub></i>.</p><span class=\"fl-display\">\\alpha (\\omega )=\\frac{q^2}{\\epsilon_0 m}\\sum_s\\frac{f_s}{\\omega _{0s}^2-\\omega ^2-i\\gamma _s\\omega },\\quad\\mathbf P=\\epsilon_0  N\\alpha (\\omega )\\mathbf E_\\mathrm{loc}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Let <span class=\"fl-inline\">E_{\\rm loc}</span> denote the complex drive amplitude and use <span class=\"fl-inline\">x(t)=\\operatorname{Re}(x_0e^{-i\\omega t})</span>. Each time derivative multiplies the amplitude by <span class=\"fl-inline\">-i\\omega</span>. The equation <span class=\"fl-inline\">m(\\ddot x+\\gamma\\dot x+\\omega_0^2x)=qE_{\\rm loc}(t)</span> becomes</p><span class=\"fl-display\">m(\\omega_0^2-\\omega^2-i\\gamma\\omega)x_0=qE_{\\rm loc}.</span><p>The induced dipole amplitude is <span class=\"fl-inline\">q x_0=\\epsilon_0\\alpha E_{\\rm loc}</span>. Therefore</p><span class=\"fl-display\">\\alpha=\\frac{q^2}{\\epsilon_0m}\\frac{\\Delta+i\\gamma\\omega}{\\Delta^2+\\gamma^2\\omega^2},\\qquad \\Delta=\\omega_0^2-\\omega^2.</span><p>The two factors of charge come from the force and the conversion from displacement to dipole. The dipole amplitude is independent of the sign of the mobile charge. Far below resonance the real response is positive and dominates. At resonance the dipole lags by a quarter cycle for positive damping. Above resonance the real part turns negative. A weighted sum of resonances can describe transitions without requiring literal classical orbits.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The complex coefficient records amplitude and phase, not a complex physical displacement. Its real part controls dispersive storage; its imaginary part controls average energy absorption, with sign tied to the declared time convention. The oscillator is a response model, not a classically stable atom.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>At very high frequency, <i>α</i> approaches a negative quantity proportional to <i>1/ω<sup>2</sup></i>. With zero damping away from resonance, the response is real. The combination <i>Nα</i> is dimensionless. A passive medium must absorb nonnegative average power.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Strong-field saturation, nonlinear optics, correlated excitations, spatial dispersion, and detailed quantum line shapes require refinement. An anisotropic crystal needs a polarizability tensor rather than one scalar.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A complex polarizability is compact phase notation; it does not imply that charge, position, or the measured electric field is literally complex.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Frequency-dependent polarizability explains dispersion, absorption bands, color, dielectric spectroscopy, and the microscopic origin of refractive index.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-32T-05-15.webp\" alt=\"Polarization Local Field · local polarization and inclusion geometry determine the effective response\"></button><figcaption>Damped microscopic dipoles respond to a local field that differs from the macroscopic average.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A bound charge obeys <span class=\"fl-inline\">m(\\ddot x+\\gamma\\dot x+\\omega_0^2x)=qE_0\\cos\\omega t</span>. At <span class=\"fl-inline\">\\omega=\\omega_0</span>, which part of its motion takes energy from the field? Use real <span class=\"fl-inline\">E_0</span> and time factor <span class=\"fl-inline\">e^{-i\\omega t}</span>.</p><p>At resonance the restoring and inertial terms cancel in the amplitude equation. The remaining term fixes both magnitude and phase.</p><span class=\"fl-display\">-im\\gamma\\omega_0\\widetilde x=qE_0,\\qquad \\widetilde x=\\frac{iqE_0}{m\\gamma\\omega_0}.</span><p>The displacement is a quarter cycle out of phase with the drive. Differentiation multiplies its phasor by <span class=\"fl-inline\">-i\\omega_0</span>, so <span class=\"fl-inline\">q\\widetilde v=q^2E_0/(m\\gamma)</span> is in phase with the field. Averaging the product of two cosines gives</p><span class=\"fl-display\">\\langle qvE\\rangle=\\frac{q^2E_0^2}{2m\\gamma}.</span><p>It is the in-phase current that accepts power. The result is positive for either sign of charge.</p>",
    "heading": "Worked example - Locating the energy loss in a driven oscillator",
    "kind": "example"
   },
   {
    "body": "<p>At exact resonance, what happens to the steady displacement amplitude and mean absorbed power if the damping rate doubles at fixed applied field?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Both halve. The amplitude is proportional to <span class=\"fl-inline\">1/\\gamma</span>. The dissipated power <span class=\"fl-inline\">m\\gamma\\langle v^2\\rangle</span> acquires a factor of two from the damping coefficient and a factor of one quarter from the reduced squared velocity. The net factor is one half.</p>"
   },
   {
    "heading": "Self-check · Reverse only the real part",
    "kind": "check",
    "body": "<p>At a fixed positive <span class=\"fl-inline\">\\omega</span> two oscillators have the same <span class=\"fl-inline\">q^2/m</span> and <span class=\"fl-inline\">\\gamma&gt;0</span>, with <span class=\"fl-inline\">\\Delta=+\\gamma\\omega</span> and <span class=\"fl-inline\">\\Delta=-\\gamma\\omega</span>. For equal local fields, which oscillator dissipates more power?</p>",
    "answer": "<p>Substitution gives <span class=\"fl-inline\">\\alpha_\\pm=q^2(\\pm1+i)/(2\\epsilon_0 m\\gamma\\omega)</span>. Their real parts have opposite signs. Their imaginary parts are equal and positive. For a peak drive phasor, the cycle average is</p><span class=\"fl-display\">\\langle E_{\\rm loc}\\dot p\\rangle=\\tfrac12\\epsilon_0\\omega\\,\\operatorname{Im}\\alpha\\,|E_{\\rm loc}|^2.</span><p>Both dissipate the same power, <span class=\"fl-inline\">q^2|E_{\\rm loc}|^2/(4m\\gamma)</span>. The part of the dipole in phase with the field does zero net work over a cycle.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Maxwell's equations in a dielectric",
  "page": 5,
  "groups": [
   {
    "body": "<p>How do polarization charge and current enter Maxwell's equations while remaining distinct from independently supplied free sources?</p>"
   },
   {
    "body": "<p>Coarse-grain over many molecules but on a scale small compared with the wavelength. Polarization produces bound charge <i>ρ<sub>b</sub>=-</i> ∇ <i>·</i> <b><i>P</i></b> and current <b><i>J</i></b><i><sub>b</sub>=∂</i> <b><i>P</i></b> <i>/∂ t</i>. Define <b><i>D</i></b> <i>=ε<sub>0</sub></i> <b><i>E</i></b> <i>+</i> <b><i>P</i></b>. For the chapter's nonmagnetic optical media, <b><i>H</i></b> <i>=</i> <b><i>B</i></b> <i>/μ<sub>0</sub></i>.</p><span class=\"fl-display\">\\rho _b=-\\nabla \\cdot \\mathbf P,\\quad\\mathbf J_b=\\frac{\\partial \\mathbf P}{\\partial t},\\quad\\nabla \\cdot \\mathbf D=\\rho _f,\\quad\\nabla \\times\\mathbf H=\\mathbf J_f+\\frac{\\partial \\mathbf D}{\\partial t}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Neighboring dipoles cancel in the bulk only to the extent that their strengths and orientations match. At a boundary, the uncanceled ends give surface charge <span class=\"fl-inline\">\\sigma_b=\\mathbf P\\cdot\\mathbf n</span> for a slab bordering vacuum. In the interior use <span class=\"fl-inline\">\\rho_b=-\\nabla\\cdot\\mathbf P</span> and move that divergence to the left in Gauss’s law.</p><span class=\"fl-display\">\\epsilon_0\\nabla\\cdot\\mathbf E=\\rho_f-\\nabla\\cdot\\mathbf P</span><span class=\"fl-display\">\\nabla\\cdot(\\epsilon_0\\mathbf E+\\mathbf P)=\\rho_f</span><p>Changing the dipole separation carries current. With magnetization neglected the Ampère–Maxwell law becomes</p><span class=\"fl-display\">\\nabla\\times\\mathbf H=\\mathbf J_f+\\partial_t\\mathbf P+\\epsilon_0\\partial_t\\mathbf E</span><span class=\"fl-display\">=\\mathbf J_f+\\partial_t\\mathbf D.</span><p>Faraday’s law and <span class=\"fl-inline\">\\nabla\\cdot\\mathbf B=0</span> retain their forms. For a smooth polarization, the two bound sources satisfy continuity directly.</p><span class=\"fl-display\">\\partial_t\\rho_b+\\nabla\\cdot\\mathbf J_b=-\\partial_t\\nabla\\cdot\\mathbf P+\\nabla\\cdot\\partial_t\\mathbf P=0</span>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The field <b><i>D</i></b> is an accounting device for separating free and bound sources; it is not the microscopic electric field acting on one charge. One may instead keep <b><i>E</i></b>, <b><i>B</i></b>, and every charge and current explicitly. In dispersive matter, <b><i>D</i></b> <i>(t)</i> generally depends on the past history of <b><i>E</i></b> <i>(t)</i>.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Direct calculation gives <i>∂<sub>t</sub>ρ<sub>b</sub>+</i> ∇ <i>·</i> <b><i>J</i></b><i><sub>b</sub>=0</i>. In vacuum <b><i>P</i></b> <i>=0</i>. Integrating the divergence law across an interface gives the jump of normal <i>D</i> from free surface charge; bound surface charge remains encoded in <i>P</i>.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Magnetized media require <b><i>M</i></b> and <b><i>H</i></b> more carefully. Atomic-scale variation invalidates continuum averaging, and spatially nonlocal response is not a pointwise relation between <b><i>D</i></b> and <b><i>E</i></b>.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Writing ∇ <i>·</i> <b><i>D</i></b> <i>=ρ<sub>f</sub></i> does not make bound charge vanish; it moves that charge into the definition of <b><i>D</i></b>.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>This bookkeeping underlies dielectric wave equations, interface conditions, polarization currents, capacitors, and macroscopic field simulations.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-32T-07-14.webp\" alt=\"Dielectric Maxwell · medium 1 medium 2 tangential E and H and normal D and B obey interface jump laws\"></button><figcaption>Polarization divergence and time variation become bound charge and current.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A dielectric slab of face area <span class=\"fl-inline\">20\\,\\mathrm{cm^2}</span> has uniform polarization along its normal. It rises from zero to <span class=\"fl-inline\">6.0\\,\\mu\\mathrm{C/m^2}</span> in <span class=\"fl-inline\">3.0\\,\\mathrm{ms}</span>. What current density and surface charge accompany the ramp?</p><p>A spatially uniform polarization has zero divergence in the bulk, but it can still change with time. For a linear ramp,</p><span class=\"fl-display\">J_b=\\frac{\\Delta P}{\\Delta t}=2.0\\times10^{-3}\\,\\mathrm{A/m^2}.</span><p>Multiply by <span class=\"fl-inline\">A=2.0\\times10^{-3}\\,\\mathrm{m^2}</span> to obtain <span class=\"fl-inline\">I_b=4.0\\,\\mu\\mathrm A</span>. In 3.0 ms this moves 12 nC in the macroscopic description. The positive face acquires <span class=\"fl-inline\">PA=12\\,\\mathrm{nC}</span>, with the opposite charge on the other face. Small internal displacements throughout the slab can account for the current without carriers crossing the full thickness.</p>",
    "heading": "Worked example - Charging a surface with no free current",
    "kind": "example"
   },
   {
    "body": "<p>Hold the polarization constant after the ramp. Which of the bulk bound current, bulk bound charge and surface bound charge remain nonzero?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The time derivative now vanishes, so the polarization current stops. The polarization is still uniform in the bulk, leaving its divergence zero. The discontinuity at each face remains, giving equal and opposite surface densities <span class=\"fl-inline\">\\pm6.0\\,\\mu\\mathrm{C/m^2}</span>.</p>"
   },
   {
    "heading": "Worked Example · Account for charge inside a graded slab",
    "kind": "example",
    "body": "<p>In <span class=\"fl-inline\">0&lt;z&lt;L</span> a wide slab has <span class=\"fl-inline\">\\mathbf P=P_0(z/L)\\hat{\\mathbf z}</span> and vacuum on both sides. Let <span class=\"fl-inline\">P_0=8\\,\\mu\\mathrm{C/m^2}</span> and <span class=\"fl-inline\">L=2\\,\\mathrm{mm}</span>. Find the volume density and the total bound charge per unit face area.</p><p><b>Solution.</b> Differentiate the polarization inside, then evaluate its outward component separately at each face.</p><span class=\"fl-display\">\\rho_b=-P_0/L=-4.0\\times10^{-3}\\,\\mathrm{C/m^3}</span><span class=\"fl-display\">\\sigma_b(0)=0,\\qquad \\sigma_b(L)=P_0</span><p>The total per area is <span class=\"fl-inline\">-P_0+0+P_0=0</span>. A negative bound charge spread across the slab balances the concentrated positive charge at its upper surface.</p>"
   },
   {
    "heading": "Self-check · Follow the current to the face",
    "kind": "check",
    "body": "<p>For this graded slab let <span class=\"fl-inline\">P_0</span> grow at <span class=\"fl-inline\">2\\,\\mathrm{mA/m^2}</span>. How much bound current crosses a unit area at <span class=\"fl-inline\">L/2</span> and just inside <span class=\"fl-inline\">L</span>? Where does the difference come from?</p>",
    "answer": "<p>The current density is <span class=\"fl-inline\">J_{b,z}=\\dot P_0 z/L</span>, giving <span class=\"fl-inline\">1</span> and <span class=\"fl-inline\">2\\,\\mathrm{mA/m^2}</span> respectively. The net outward current from the upper half leaves its bulk charge more negative.</p><span class=\"fl-display\">\\frac{d}{dt}\\int_{L/2}^{L}\\rho_b\\,dz=-\\frac{\\dot P_0}{2}=-1\\,\\mathrm{mA/m^2}</span><p>The current stops at the upper face and increases its positive surface charge at <span class=\"fl-inline\">2\\,\\mathrm{mA/m^2}</span>.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Waves in a dielectric",
  "page": 7,
  "groups": [
   {
    "body": "<p>How do Maxwell's equations and a self-consistent local field determine the refractive index of a dense isotropic dielectric?</p>"
   },
   {
    "body": "<p>Consider a homogeneous, isotropic, source-free, nonmagnetic material and a transverse wave with wavelength much larger than atomic spacing. Write phasors as <i>e<sup>i(kz-ω t)</sup></i> and define <i>k=ñω/c</i>. The macroscopic law is <b><i>P</i></b> <i>=ε<sub>0</sub>χ</i> <b><i>E</i></b>, but a fixed molecule is driven by the Lorentz-cavity estimate <b><i>E</i></b><i><sub>loc</sub>=</i> <b><i>E</i></b> <i>+</i> <b><i>P</i></b> <i>/(3ε<sub>0</sub>)</i>, most directly valid for isotropic or cubic surroundings.</p><span class=\"fl-display\">k^2=\\frac{\\omega ^2}{c^2}(1+\\chi ),\\quad\\widetilde n^2=\\varepsilon_r=1+\\chi ,\\quad\\frac{\\widetilde n^2-1}{\\widetilde n^2+2}=\\frac{N\\alpha }3</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>In a homogeneous isotropic medium with nonzero permittivity and no free charge, <span class=\"fl-inline\">\\nabla\\cdot\\mathbf E=0</span> for the transverse wave. Take the curl of Faraday’s law and use <span class=\"fl-inline\">\\nabla\\times\\mathbf B=\\mu_0\\partial_t\\mathbf D</span>.</p><span class=\"fl-display\">\\nabla(\\nabla\\cdot\\mathbf E)-\\nabla^2\\mathbf E=-\\mu_0\\partial_t^2\\mathbf D</span><p>For one frequency, <span class=\"fl-inline\">\\mathbf D=\\epsilon_0(1+\\chi)\\mathbf E</span> in phasor notation. The two second derivatives give <span class=\"fl-inline\">-k^2</span> and <span class=\"fl-inline\">-\\omega^2</span>, respectively. Hence <span class=\"fl-inline\">k^2=(1+\\chi)\\omega^2/c^2</span>.</p><p>To determine <span class=\"fl-inline\">\\chi</span>, each molecule must respond to the field of the other dipoles as well as the macroscopic drive. In the spherical-cavity model,</p><span class=\"fl-display\">\\mathbf P=\\epsilon_0N\\alpha\\left(\\mathbf E+\\frac{\\mathbf P}{3\\epsilon_0}\\right).</span><span class=\"fl-display\">(1-N\\alpha/3)\\chi=N\\alpha</span><p>Insert <span class=\"fl-inline\">\\chi=\\widetilde n^2-1</span> and collect the factors of <span class=\"fl-inline\">N\\alpha</span>.</p><span class=\"fl-display\">\\widetilde n^2-1=\\tfrac13N\\alpha(\\widetilde n^2+2)</span><p>When <span class=\"fl-inline\">|N\\alpha|\\ll1</span>, the leading correction is <span class=\"fl-inline\">\\widetilde n\\simeq1+N\\alpha/2</span>. Both fields then agree to leading order in the calculation of <span class=\"fl-inline\">\\mathbf P</span>.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The index arises because driven dipoles reradiate; interference of their field with the original changes phase and amplitude. The differential-equation method packages that mechanism into a constitutive response. The local correction matters because a molecule in dense matter does not feel only the spatially averaged field.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Let <i>Nα</i> tend to zero and recover vacuum. Expand for small density and recover the rarefied-gas formula. The index is dimensionless. The relation <i>ñ<sup>2</sup>=ε<sub>r</sub></i> requires relative permeability near one, and passivity chooses the decaying square-root branch.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The spherical-cavity correction is approximate for ordered low-symmetry crystals and strong correlations. Near resonance, loss and spatial dispersion complicate a scalar local index. Atomic-scale wavelength invalidates the continuum description.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Using <i>P=ε<sub>0</sub>Nα E</i> in dense fixed-dipole matter silently reuses the dilute-gas approximation and misses the local field.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The relation connects microscopic polarizability and number density with dielectric constant, optical index, dispersion, and absorption.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-32T-08-14.webp\" alt=\"Dielectric Wave · electric and magnetic fields propagate with speed and impedance set by matter\"></button><figcaption>Self-consistent polarization changes the dielectric wave number and refractive index.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>In a transparent nonmagnetic medium, suppose <span class=\"fl-inline\">N\\alpha/3=0.10</span>. A change in density doubles the number of molecules per unit volume without changing their polarizability. Estimate the two indices in the isotropic local-field model.</p><p>Define <span class=\"fl-inline\">L=(n^2-1)/(n^2+2)</span>. Solve the equation for the quantity a phase measurement reports.</p><span class=\"fl-display\">n^2-1=L(n^2+2),\\qquad n=\\sqrt{\\frac{1+2L}{1-L}}.</span><p>Initially <span class=\"fl-inline\">n=\\sqrt{1.20/0.90}\\simeq1.155</span>. Doubling the density makes <span class=\"fl-inline\">L=0.20</span> and <span class=\"fl-inline\">n=\\sqrt{1.40/0.80}\\simeq1.323</span>. The index increment above one grows by slightly more than a factor of two. The denominator records the feedback of surrounding dipoles on the local field.</p>",
    "heading": "Worked example - Predicting how compression changes an optical index",
    "kind": "example"
   },
   {
    "body": "<p>At very low density, why does doubling density almost double <span class=\"fl-inline\">n-1</span>? Derive the leading coefficient.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>For <span class=\"fl-inline\">L\\ll1</span>, use <span class=\"fl-inline\">1/(1-L)\\simeq1+L</span>. Then <span class=\"fl-inline\">n^2\\simeq1+3L</span>. Taking the square root gives <span class=\"fl-inline\">n-1\\simeq3L/2=N\\alpha/2</span>. Higher powers of density account for the difference in the worked case.</p>"
   },
   {
    "heading": "Self-check · Recover the microscopic drive",
    "kind": "check",
    "body": "<p>A transparent material has <span class=\"fl-inline\">n=1.50</span> and negligible magnetic response. What fraction of the macroscopic field does the spherical cavity add? Find <span class=\"fl-inline\">N\\alpha</span> and use it to recover <span class=\"fl-inline\">\\chi</span>.</p>",
    "answer": "<p>Since <span class=\"fl-inline\">\\chi=n^2-1=1.25</span>, the cavity adds <span class=\"fl-inline\">\\chi/3=5/12</span> of the macroscopic field. Each molecule sees <span class=\"fl-inline\">17/12</span> times that field.</p><span class=\"fl-display\">N\\alpha=3\\frac{2.25-1}{2.25+2}=\\frac{15}{17}</span><p>Multiplying by <span class=\"fl-inline\">17/12</span> gives <span class=\"fl-inline\">15/12=1.25</span>. Setting the two fields equal would instead assign the full susceptibility to <span class=\"fl-inline\">N\\alpha</span>.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "The complex index of refraction",
  "page": 9,
  "groups": [
   {
    "body": "<p>What does a complex index mean physically, and how are phase advance, field decay, intensity absorption, and permittivity related?</p>"
   },
   {
    "body": "<p>Continue with <i>e<sup>i(kz-ω t)</sup></i> and write <i>ñ=n+iκ</i>, where <i>κ≥0</i> for a passive half-space entered in the positive <i>z</i>-direction. The physical field is the real part of the phasor. For negligible magnetic response, <i>ε<sub>r</sub>=ñ<sup>2</sup></i>.</p><span class=\"fl-display\">E(z)\\sim e^{-\\kappa\\omega  z/c}e^{in\\omega  z/c},\\quad I(z)=I_0e^{-\\beta  z},\\quad\\beta =\\frac{2\\kappa\\omega }c,\\quad\\varepsilon_r=(n+i\\kappa)^2</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Use <span class=\"fl-inline\">k=(n+i\\kappa)\\omega/c</span> for a forward wave in a passive half-space. At a fixed time, the complex field ratio between two planes is</p><span class=\"fl-display\">\\frac{E(z)}{E(0)}=e^{in\\omega z/c}e^{-\\kappa\\omega z/c}.</span><p>The first factor advances phase, giving phase velocity <span class=\"fl-inline\">c/n</span> for <span class=\"fl-inline\">n&gt;0</span>. The second sets the magnitude. At fixed frequency in the same material, the forward intensity for a wave carrying power is proportional to <span class=\"fl-inline\">|E|^2</span>. Its attenuation coefficient is <span class=\"fl-inline\">\\beta=2\\kappa\\omega/c</span>.</p><p>To invert the optical measurement, separate the real and imaginary parts and also take the modulus.</p><span class=\"fl-display\">\\varepsilon_r'=n^2-\\kappa^2,\\qquad \\varepsilon_r''=2n\\kappa</span><span class=\"fl-display\">|\\varepsilon_r|=n^2+\\kappa^2</span><p>For the ordinary passive branch with <span class=\"fl-inline\">e^{-i\\omega t}</span>, these give</p><span class=\"fl-display\">n=\\sqrt{\\frac{|\\varepsilon_r|+\\varepsilon_r'}{2}},\\qquad \\kappa=\\sqrt{\\frac{|\\varepsilon_r|-\\varepsilon_r'}{2}}.</span><p>The other square root grows into the absorbing half-space. Boundary conditions select the physical wave.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>In an absorbing dielectric, the out-of-phase response dissipates power. With <span class=\"fl-inline\">e^{-i\\omega t}</span>, the cycle-averaged electric loss per unit volume for peak phasors is <span class=\"fl-inline\">\\omega\\epsilon_0\\varepsilon_r''|E|^2/2</span>. Dispersion and absorption across frequency are linked by causality.</p><p>Spatial decay alone does not prove dissipation. If <span class=\"fl-inline\">\\varepsilon_r</span> is strictly real and negative with <span class=\"fl-inline\">\\mu_r=1</span>, the transmitted field in a half-space is evanescent. It can decay while carrying no mean power in the normal direction at normal incidence.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Field amplitude falls by <i>e<sup>−1</sup></i> over <i>c/(κω)</i>, while intensity falls by <i>e<sup>−1</sup></i> over <i>c/(2κω)</i>. For <i>κ=0</i>, the ideal medium is transparent. The lecture's opposite time-phase convention uses the opposite imaginary-index sign but predicts the same decay.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Near strong resonances, group, signal, and energy velocities must not be identified naively with <i>c/n</i>. Gain media reverse the passivity condition and require separate stability and boundary analysis.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The field and intensity attenuation lengths differ by a factor of two because intensity contains the square of amplitude.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Complex-index measurements determine optical constants, absorption spectra, penetration depths, and ellipsometric material response.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-32T-10-17.webp\" alt=\"Complex Index · phase + attenuation · a complex index advances phase while its imaginary part attenuates amplitude\"></button><figcaption>Real index advances phase while extinction attenuates field and intensity.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Two samples of the same material have identical surfaces and thicknesses of 1.0 and 3.0 mm. The thicker sample transmits one quarter as much intensity at vacuum wavelength 600 nm. Estimate the extinction coefficient <span class=\"fl-inline\">\\kappa</span>, ignoring internal reflections.</p><p>Write each measured intensity as <span class=\"fl-inline\">I(d)=C e^{-\\beta d}</span>, where <span class=\"fl-inline\">C</span> includes the incident intensity and surface transmission factors. Dividing the measurements eliminates <span class=\"fl-inline\">C</span>.</p><span class=\"fl-display\">\\frac14=e^{-\\beta(0.0020\\,\\mathrm m)},\\qquad \\beta=\\frac{\\ln4}{0.0020\\,\\mathrm m}=693\\,\\mathrm{m^{-1}}.</span><p>Intensity is proportional to squared field amplitude, so <span class=\"fl-inline\">\\beta=2\\kappa\\omega/c=4\\pi\\kappa/\\lambda_0</span>. It follows that</p><span class=\"fl-display\">\\kappa=\\frac{\\beta\\lambda_0}{4\\pi}\\simeq3.31\\times10^{-5}.</span><p>The two-thickness method separates bulk loss from a common surface loss. Uncontrolled changes in polishing or coherent multiple reflections would disturb the ratio.</p>",
    "heading": "Worked example - Measuring absorption without knowing the entrance loss",
    "kind": "example"
   },
   {
    "body": "<p>What field-amplitude ratio would the same two samples give? If that amplitude ratio were mistaken for an intensity ratio, how would the inferred absorption coefficient change?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The amplitude magnitude ratio is <span class=\"fl-inline\">\\sqrt{1/4}=1/2</span>. Taking <span class=\"fl-inline\">-\\ln(1/2)</span> in place of <span class=\"fl-inline\">-\\ln(1/4)</span> gives half the correct <span class=\"fl-inline\">\\beta</span>. The logarithm turns the square relating intensity and amplitude into a factor of two.</p>"
   },
   {
    "heading": "Self-check · Which sample heats?",
    "kind": "check",
    "body": "<p>At normal incidence compare two nonmagnetic half-spaces with <span class=\"fl-inline\">\\varepsilon_r=-4</span> and <span class=\"fl-inline\">\\varepsilon_r=-3+4i</span>. For the same nonzero electric amplitude just inside each surface, which has the shorter amplitude decay length? Which absorbs power?</p>",
    "answer": "<p>The passive roots are <span class=\"fl-inline\">2i</span> and <span class=\"fl-inline\">1+2i</span>. They have the same <span class=\"fl-inline\">\\kappa</span>, so both amplitudes decay over <span class=\"fl-inline\">c/(2\\omega)</span>. Their dielectric loss densities are different.</p><span class=\"fl-display\">\\langle p_1\\rangle=0,\\qquad \\langle p_2\\rangle=2\\omega\\epsilon_0|E|^2</span><p>The first sample has a purely reactive field. The second carries energy into the medium and converts it into heat. The intensity ratio formula assumes a nonzero forward flux at the reference plane.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The index of a mixture",
  "page": 10,
  "groups": [
   {
    "body": "<p>Why is a mixture's refractive index generally not the arithmetic average of its component indexes?</p>"
   },
   {
    "body": "<p>Assume molecular components retain identifiable polarizabilities, do not react, and mix homogeneously on scales small compared with a wavelength. In the same isotropic local-field approximation, microscopic polarizability densities add as <i>Σ<sub>s</sub>N<sub>s</sub>α<sub>s</sub></i>. The Lorentz-Lorenz function of index, not index itself, is additive.</p><span class=\"fl-display\">\\frac{\\widetilde n^2-1}{\\widetilde n^2+2}=\\frac13\\sum_s N_s\\alpha _s,\\quad3\\frac{\\widetilde n^2-1}{\\widetilde n^2+2}=\\sum_s N_s\\alpha _s</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>If the species share one local field, sum their dipole densities first. Write <span class=\"fl-inline\">S=\\sum_s N_s\\alpha_s</span>.</p><span class=\"fl-display\">\\mathbf P=\\epsilon_0S\\left(\\mathbf E+\\frac{\\mathbf P}{3\\epsilon_0}\\right),\\qquad \\chi=\\frac{S}{1-S/3}</span><span class=\"fl-display\">\\frac{\\widetilde n^2-1}{\\widetilde n^2+2}=\\frac{\\chi}{3+\\chi}=\\frac{S}{3}</span><p>This explains why it is useful to plot the transformed index against number density. The slope for varying one species at fixed densities of the others is <span class=\"fl-inline\">\\alpha_s/3</span>, provided the molecular responses stay fixed.</p><p>If the data are mass fractions <span class=\"fl-inline\">w_s</span>, take a volume <span class=\"fl-inline\">V</span> of the final mixture. Its mass of species <span class=\"fl-inline\">s</span> is <span class=\"fl-inline\">w_s\\rho V</span>. Divide by molar mass <span class=\"fl-inline\">M_s</span>, multiply by Avogadro’s constant <span class=\"fl-inline\">N_A</span> and divide by <span class=\"fl-inline\">V</span>.</p><span class=\"fl-display\">N_s=\\frac{\\rho w_s N_A}{M_s}</span>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Additivity belongs to microscopic dipole response per volume. The conversion to macroscopic phase velocity is nonlinear because the polarized surroundings modify the local drive.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Pure-component limits must be recovered. The right side is dimensionless. Direct index averaging may emerge only as a small-contrast approximation, not as the exact rule.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Chemical association, ionization, volume contraction, local structure, anisotropic inclusions, multiple scattering, or high contrast can invalidate the simple molecular law.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Equal volume fractions do not generally imply <i>n=(n<sub>1</sub>+n<sub>2</sub>)/2</i>; one must add the appropriate polarizability densities first.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Mixture refractometry measures concentration, composition, molecular polarizability, and purity.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-32T-12-15.webp\" alt=\"Mixture Index · local polarization and inclusion geometry determine the effective response\"></button><figcaption>Mixture polarizability densities add before nonlinear conversion to index.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Consider two transparent liquids whose pure values of <span class=\"fl-inline\">L=(n^2-1)/(n^2+2)</span> are 0.20 and 0.40. A mixture has measured <span class=\"fl-inline\">n=\\sqrt2</span>. Estimate its volume fraction of the second liquid if mixing preserves volumes and molecular responses.</p><p>An amount occupying fraction <span class=\"fl-inline\">x</span> of the final volume contributes <span class=\"fl-inline\">x</span> times its pure number density to the mixture. Since <span class=\"fl-inline\">L</span> is proportional to the sum of polarizability densities, those fractions weight <span class=\"fl-inline\">L</span> directly.</p><span class=\"fl-display\">L_{\\rm mix}=\\frac{2-1}{2+2}=0.25,</span><span class=\"fl-display\">0.25=(1-x)(0.20)+x(0.40).</span><p>Solving gives <span class=\"fl-inline\">x=0.25</span>. For a 100 mL final volume, the model assigns 25 mL to the second liquid and 75 mL to the first. The nonlinear conversion from measured index to <span class=\"fl-inline\">L</span> must occur before this interpolation.</p>",
    "heading": "Worked example - Inferring composition from a refractometer reading",
    "kind": "example"
   },
   {
    "body": "<p>Suppose the same pure liquids give a measured mixture value <span class=\"fl-inline\">L=0.43</span>. Is it sensible to report a second-liquid fraction of 115 percent?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>No. A weighted average with nonnegative fractions summing to one must lie between 0.20 and 0.40. A value outside that interval points to an incompatible measurement or model. Check the wavelength and temperature of the readings, volume changes on mixing, and whether the molecular responses remain those of the pure liquids.</p>"
   },
   {
    "heading": "Worked Example · Start from a mass recipe",
    "kind": "example",
    "body": "<p>A transparent mixture has density <span class=\"fl-inline\">1.20\\,\\mathrm{g/cm^3}</span> and contains 60% A and 40% B by mass. Their molar masses are <span class=\"fl-inline\">60</span> and <span class=\"fl-inline\">120\\,\\mathrm{g/mol}</span>, and their values of <span class=\"fl-inline\">N_A\\alpha_s</span> are <span class=\"fl-inline\">12</span> and <span class=\"fl-inline\">18\\,\\mathrm{cm^3/mol}</span>. Estimate the index at the measurement wavelength.</p><p><b>Solution.</b> One cubic centimeter contains <span class=\"fl-inline\">0.72</span> g of A and <span class=\"fl-inline\">0.48</span> g of B. The corresponding amounts are <span class=\"fl-inline\">0.012</span> and <span class=\"fl-inline\">0.004</span> mol. Multiply the two molar concentrations by the molar responses.</p><span class=\"fl-display\">S=0.012(12)+0.004(18)=0.216,\\qquad L=S/3=0.072</span><span class=\"fl-display\">n=\\sqrt{\\frac{1+2L}{1-L}}=\\sqrt{\\frac{1.144}{0.928}}\\simeq1.110</span><p>A provides two thirds of <span class=\"fl-inline\">S</span> even though an individual molecule of B is more polarizable.</p>"
   },
   {
    "heading": "Self-check · Equal contributions by mass",
    "kind": "check",
    "body": "<p>With those molar masses and molecular responses, which mass fractions make A and B contribute equally to <span class=\"fl-inline\">S</span>? Is the final mixture density needed?</p>",
    "answer": "<p>Divide the molar responses by the molar masses to compare contributions per gram. Equating the two terms cancels the common density.</p><span class=\"fl-display\">w_{\\rm A}\\frac{12}{60}=(1-w_{\\rm A})\\frac{18}{120}</span><span class=\"fl-display\">w_{\\rm A}=\\frac37,\\qquad w_{\\rm B}=\\frac47</span><p>Density is needed for the index itself. It cancels from the ratio of contributions.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Waves in metals",
  "page": 12,
  "groups": [
   {
    "body": "<p>How does the response of mobile conduction electrons turn conductivity into a complex optical index?</p>"
   },
   {
    "body": "<p>Use the Drude model with collision time <i>τ</i>, damping rate <i>γ=1/τ</i>, and no binding restoring force. Mobile carriers sample the macroscopic field on average, so the fixed-dipole Lorentz-cavity correction is not copied onto them. Bound-electron contributions may be added as a background but are omitted first. The time convention remains <i>e<sup>−iω t</sup></i>.</p><span class=\"fl-display\">\\sigma (\\omega )=\\frac{Ne^2\\tau }{m(1-i\\omega \\tau )},\\quad\\varepsilon_r(\\omega )=1+\\frac{i\\sigma (\\omega )}{\\epsilon_0 \\omega }=1-\\frac{\\omega _p^2}{\\omega (\\omega +i\\gamma )},\\quad\\omega _p^2=\\frac{Ne^2}{m\\epsilon_0 }</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>The force on a carrier is <span class=\"fl-inline\">-eE</span>. At one frequency the equation <span class=\"fl-inline\">m(\\dot v+v/\\tau)=-eE</span> gives</p><span class=\"fl-display\">v=\\frac{-eE}{m(\\gamma-i\\omega)},\\qquad J=-Nev=\\frac{Ne^2}{m(\\gamma-i\\omega)}E.</span><p>Group the conduction and vacuum displacement currents together in the Ampère–Maxwell law.</p><span class=\"fl-display\">\\sigma E-i\\omega\\epsilon_0 E=-i\\omega\\epsilon_0\\varepsilon_r E</span><span class=\"fl-display\">\\varepsilon_r=1+\\frac{i\\sigma}{\\epsilon_0\\omega}=1-\\frac{\\omega_p^2}{\\omega(\\omega+i\\gamma)}</span><p>Taking <span class=\"fl-inline\">\\omega\\to0</span> in the conductivity gives <span class=\"fl-inline\">\\sigma_0=Ne^2\\tau/m</span>. At finite frequency,</p><span class=\"fl-display\">\\sigma=\\sigma_0\\frac{1+i\\omega\\tau}{1+(\\omega\\tau)^2}.</span><p>The positive imaginary part corresponds to current lag with the <span class=\"fl-inline\">e^{-i\\omega t}</span> convention. The real part gives the mean heat produced per unit volume, <span class=\"fl-inline\">\\operatorname{Re}\\sigma\\,|E|^2/2</span> for peak fields. The index follows from the passive square root of <span class=\"fl-inline\">\\varepsilon_r</span>.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A metal is not a dielectric with a huge static index. Mobile charges screen slow fields and create a complex propagation constant. Conductivity, optical loss, reflection, and plasma behavior are frequency regimes of one carrier response.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>The dc conductivity has siemens-per-meter units. For <i>ωτ&lt;&lt;1</i>, conductivity is nearly real. For <i>ωτ&gt;&gt;1</i>, carrier inertia dominates its phase. Passive damping gives nonnegative average <b><i>J</i></b> <i>·</i> <b><i>E</i></b>.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Real metals have bands, interband transitions, multiple carriers, frequency-dependent scattering, surfaces, and nonlocal effects. Drude theory captures a broad free-carrier trend, not every spectral feature.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The Lorentz local-field correction for fixed bound dipoles should not be attached unchanged to freely moving conduction electrons.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Drude response connects dc transport with metallic reflectivity, terahertz loss, screening, and plasma optics.</p>",
    "heading": "Applications"
   },
   {
    "body": "<p>Let the Drude dc conductivity be <span class=\"fl-inline\">\\sigma_0</span>. Drive a metal at <span class=\"fl-inline\">\\omega\\tau=1</span> and compare its current with the low-frequency current at the same field amplitude. Use <span class=\"fl-inline\">e^{-i\\omega t}</span>.</p><p>The response is <span class=\"fl-inline\">\\sigma_0/(1-i\\omega\\tau)</span>. Multiply numerator and denominator by the complex conjugate of the denominator.</p><span class=\"fl-display\">\\sigma=\\frac{\\sigma_0}{1-i}=\\frac{\\sigma_0}{2}(1+i).</span><p>The current amplitude is <span class=\"fl-inline\">1/\\sqrt2</span> of its low-frequency value. In this time convention the real current is proportional to <span class=\"fl-inline\">\\cos\\omega t+\\sin\\omega t</span>, so it reaches its maximum one eighth of a cycle after the field. Only the cosine part contributes to average heating.</p><span class=\"fl-display\">\\langle\\mathbf J\\cdot\\mathbf E\\rangle=\\tfrac12\\operatorname{Re}\\sigma\\,E_0^2=\\frac{\\sigma_0 E_0^2}{4}.</span><p>This is half the low-frequency average for a sinusoid of the same peak amplitude.</p>",
    "heading": "Worked example - When the collision time matches the drive",
    "kind": "example"
   },
   {
    "body": "<p>At <span class=\"fl-inline\">\\omega\\tau=3</span>, what fraction of the low-frequency heating remains for the same internal field amplitude?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Rationalizing gives <span class=\"fl-inline\">\\operatorname{Re}\\sigma=\\sigma_0/[1+(\\omega\\tau)^2]</span>. At three this is <span class=\"fl-inline\">\\sigma_0/10</span>, so one tenth of the heating remains. The current amplitude fraction is <span class=\"fl-inline\">1/\\sqrt{10}</span>, and part of that current is in quadrature with the field.</p>"
   },
   {
    "heading": "Self-check · Make collisions less frequent",
    "kind": "check",
    "body": "<p>At a fixed frequency and internal field, double the collision time from <span class=\"fl-inline\">\\omega\\tau=1</span> to <span class=\"fl-inline\">\\omega\\tau=2</span>, keeping <span class=\"fl-inline\">N</span> and <span class=\"fl-inline\">m</span> fixed. What happens to the dc conductivity and to the mean heating at the drive frequency?</p>",
    "answer": "<p>The dc conductivity doubles because it is proportional to <span class=\"fl-inline\">\\tau</span>. At the drive frequency divide each dc value by <span class=\"fl-inline\">1+(\\omega\\tau)^2</span> to compare real parts.</p><span class=\"fl-display\">\\frac{\\langle p'\\rangle}{\\langle p\\rangle}=\\frac{2\\sigma_0/5}{\\sigma_0/2}=\\frac45</span><p>The extra current lag more than offsets the increase in current amplitude. The mean heating falls by 20 percent.</p>"
   }
  ]
 },
 {
  "id": "7",
  "title": "Low-frequency and high-frequency approximations; the skin depth and the plasma frequency",
  "page": 13,
  "groups": [
   {
    "body": "<p>What simple propagation regimes emerge from Drude response, and what scales determine penetration or transparency?</p>"
   },
   {
    "body": "<p>For a good conductor at low frequency, require <i>ωτ&lt;&lt;1</i> and <i>σ&gt;&gt;ε<sub>0</sub>ω</i>, with permeability near <i>μ<sub>0</sub></i>. Choose the root that decays into positive <i>z</i>. For a collisionless high-frequency approximation, require <i>ωτ&gt;&gt;1</i> and neglect damping to obtain <i>ε<sub>r</sub></i> approximately <i>1-ω<sub>p</sub><sup>2</sup>/ω<sup>2</sup></i>.</p><span class=\"fl-display\">\\delta =\\sqrt{\\frac2{\\mu_0  \\sigma \\omega }},\\quad k\\simeq\\frac{1+i}\\delta ,\\quad\\varepsilon_r\\simeq1-\\frac{\\omega _p^2}{\\omega ^2},\\quad\\omega _p=\\sqrt{\\frac{Ne^2}{m\\epsilon_0 }}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>When <span class=\"fl-inline\">\\omega\\tau\\ll1</span> and <span class=\"fl-inline\">\\sigma\\gg\\epsilon_0\\omega</span>, conduction dominates displacement current. Drop the vacuum term in the dispersion relation.</p><span class=\"fl-display\">k^2=\\mu_0\\epsilon_0\\omega^2+i\\mu_0\\sigma\\omega\\simeq i\\mu_0\\sigma\\omega</span><p>Because <span class=\"fl-inline\">(1+i)^2=2i</span>, the root decaying into <span class=\"fl-inline\">z&gt;0</span> is <span class=\"fl-inline\">k=(1+i)\\sqrt{\\mu_0\\sigma\\omega/2}</span>. In one skin depth the amplitude falls by a factor of <span class=\"fl-inline\">e</span> and the phase advances by one radian. Here <span class=\"fl-inline\">\\delta</span> scales as <span class=\"fl-inline\">(\\sigma\\omega)^{-1/2}</span>.</p><p>At the other extreme, neglect collisions when <span class=\"fl-inline\">\\omega\\tau\\gg1</span> and the damping correction is small compared with the terms retained. The Drude law gives</p><span class=\"fl-display\">c^2 k^2=\\omega^2-\\omega_p^2.</span><p>Below <span class=\"fl-inline\">\\omega_p</span> the transverse wave is evanescent. Above it, <span class=\"fl-inline\">k</span> is real and the index tends to one at high frequency. Near the zero of the right side, even weak damping can significantly change the root.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Skin effect is diffusion-like penetration from induction competing with ohmic current. Plasma frequency is the collective electron-inertia and electric-restoring scale. The two formulas describe distinct collisional and collisionless limits.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Skin depth has length units and falls by <i>1/√(2)</i> when frequency doubles. Intensity decays as <i>e<sup>−2z/δ</sup></i>. For <i>ω&gt;&gt;ω<sub>p</sub></i>, <i>ε<sub>r</sub></i> tends to one. Near <i>ω<sub>p</sub></i>, even weak damping matters.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Magnetic permeability, anomalous skin effect, nonlocal transport, finite thickness, roughness, and interband polarization change quantitative results. Real transparency need not begin exactly at the bare Drude threshold.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The low-frequency skin formula and high-frequency collisionless plasma formula cannot be used simultaneously without checking their different inequalities.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>These limits guide shielding, waveguides, cavity plating, induction heating, plasma diagnosis, ultraviolet transparency, and plasmonic design.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-32T-15-23.webp\" alt=\"Metal Skin Plasma · phase + attenuation · a complex index advances phase while its imaginary part attenuates amplitude\"></button><figcaption>Collisional skin behavior and collisionless plasma behavior occupy distinct regimes.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Inside a thick good conductor let the electric field amplitude fall as <span class=\"fl-inline\">E_0e^{-z/\\delta}</span>. Assume a real, nearly constant conductivity in this frequency range. Find the fraction of Joule heating in the layer <span class=\"fl-inline\">0&lt;z&lt;\\delta</span>.</p><p>The mean heating per volume is <span class=\"fl-inline\">\\sigma|E|^2/2</span> for peak phasors. Squaring the amplitude doubles the decay exponent. Integrate per unit surface area and take a ratio so that the unknown surface amplitude cancels.</p><span class=\"fl-display\">F(d)=\\frac{\\int_0^d e^{-2z/\\delta}\\,dz}{\\int_0^\\infty e^{-2z/\\delta}\\,dz}=1-e^{-2d/\\delta}.</span><p>One skin depth contains <span class=\"fl-inline\">1-e^{-2}\\simeq86.5\\%</span> of the total heating. The remaining power is spread over the tail. This result assumes thickness large enough that a reflected field from the back surface is negligible.</p>",
    "heading": "Worked example - How much heating occurs in the first skin depth?",
    "kind": "example"
   },
   {
    "body": "<p>At the same frequency, how many skin depths contain 99 percent of the heating? Can the same exponential be used far above the plasma frequency?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Set <span class=\"fl-inline\">e^{-2d/\\delta}=0.01</span> to obtain <span class=\"fl-inline\">d/\\delta=\\ln(100)/2\\simeq2.30</span>. The good-conductor expression assumes conduction dominates the displacement term with a nearly real conductivity. Far above the plasma frequency, the Drude response is chiefly inertial and the full dispersion relation is needed.</p>"
   },
   {
    "heading": "Self-check · Compare opposite sides of the cutoff",
    "kind": "check",
    "body": "<p>In the collisionless model compare <span class=\"fl-inline\">\\omega=0.8\\omega_p</span> with <span class=\"fl-inline\">\\omega=1.25\\omega_p</span>. Find <span class=\"fl-inline\">ck/\\omega_p</span> for each and the energy transport speed of the propagating packet in the narrow-band limit.</p>",
    "answer": "<p>The positive imaginary root below cutoff and the positive real root above it give</p><span class=\"fl-display\">\\frac{ck}{\\omega_p}=\\begin{cases}0.60i &amp; \\omega=0.8\\omega_p,\\\\0.75 &amp; \\omega=1.25\\omega_p.\\end{cases}</span><p>Differentiate <span class=\"fl-inline\">\\omega^2=\\omega_p^2+c^2k^2</span>. For the propagating packet <span class=\"fl-inline\">v_g=c^2k/\\omega=0.60c</span>. Its phase speed is <span class=\"fl-inline\">c/0.60</span>. The lower-frequency solution has a decay length <span class=\"fl-inline\">c/(0.60\\omega_p)</span> and no traveling bulk packet in this idealization.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 15,
  "groups": [
   {
    "body": "<p><b>Problem.</b> Derive the polarizability of one damped bound charge with natural frequency <span class=\"fl-inline\">\\omega_0</span>. Use <span class=\"fl-inline\">p=\\epsilon_0\\alpha E_{\\rm loc}</span> and time factor <span class=\"fl-inline\">e^{-i\\omega t}</span>.</p><p><b>Solution.</b> Insert the harmonic displacement into <span class=\"fl-inline\">m(\\ddot x+\\gamma\\dot x+\\omega_0^2x)=qE_{\\rm loc}</span>. The velocity contributes <span class=\"fl-inline\">-i\\omega x</span> and the acceleration <span class=\"fl-inline\">-\\omega^2x</span>. Since <span class=\"fl-inline\">p=qx</span>,</p><span class=\"fl-display\">\\alpha(\\omega)=\\frac{q^2}{\\epsilon_0m(\\omega_0^2-\\omega^2-i\\gamma\\omega)}.</span><p><b>Check.</b> For <span class=\"fl-inline\">\\omega</span> far above <span class=\"fl-inline\">\\omega_0</span> and <span class=\"fl-inline\">\\gamma</span>, the response approaches <span class=\"fl-inline\">-q^2/(\\epsilon_0m\\omega^2)</span>. Switching to <span class=\"fl-inline\">e^{+i\\omega t}</span> conjugates the response and changes the damping term to <span class=\"fl-inline\">+i\\gamma\\omega</span>.</p>",
    "heading": "Worked Example 1 - Single damped resonance",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Find <span class=\"fl-inline\">\\chi=P/(\\epsilon_0E)</span> for number density <span class=\"fl-inline\">N</span> of identical polarizable molecules in the Lorentz cavity approximation.</p><p><b>Solution.</b> Substitute the estimated local field into <span class=\"fl-inline\">P=\\epsilon_0N\\alpha E_{\\rm loc}</span>. The polarization then occurs on both sides.</p><span class=\"fl-display\">P=\\epsilon_0N\\alpha E+\\frac{N\\alpha}{3}P,\\qquad \\chi=\\frac{N\\alpha}{1-N\\alpha/3}.</span><p><b>Check.</b> In a dilute gas <span class=\"fl-inline\">|N\\alpha|\\ll1</span>, the result approaches <span class=\"fl-inline\">N\\alpha</span>. Near a zero of the denominator, small changes in the assumed local field have large effects. The independent linear dipole approximation needs reassessment there.</p>",
    "heading": "Worked Example 2 - Local-field self-consistency",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Expand the Lorentz cavity index for small <span class=\"fl-inline\">x=N\\alpha</span>. For a transparent dilute medium, estimate when the quadratic correction reaches 1% of the leading change in index.</p><p><b>Solution.</b> Use the branch tending to one in vacuum. First expand the susceptibility, then match powers after squaring the proposed index.</p><span class=\"fl-display\">\\widetilde n^2=1+\\frac{x}{1-x/3}=1+x+\\frac{x^2}{3}+O(x^3).</span><span class=\"fl-display\">\\widetilde n=1+\\frac{x}{2}+\\frac{x^2}{24}+O(x^3).</span><p>The square of the linear term supplies <span class=\"fl-inline\">x^2/4</span>, leaving <span class=\"fl-inline\">x^2/12</span> for twice the quadratic term.</p><p><b>Extension.</b> For real positive <span class=\"fl-inline\">\\alpha</span> the ratio <span class=\"fl-inline\">(x^2/24)/(x/2)=x/12</span> reaches <span class=\"fl-inline\">0.01</span> at <span class=\"fl-inline\">x=0.12</span>, or <span class=\"fl-inline\">N\\simeq0.12/\\alpha</span>. This estimates the correction relative to <span class=\"fl-inline\">n-1</span> using only the first two powers.</p>",
    "heading": "Worked Example 3 - Rarefied-gas limit",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Verify charge conservation for polarization sources and find the bound surface charge where <span class=\"fl-inline\">\\mathbf P</span> jumps across an interface.</p><p><b>Solution.</b> Use <span class=\"fl-inline\">\\rho_b=-\\nabla\\cdot\\mathbf P</span> and <span class=\"fl-inline\">\\mathbf J_b=\\partial_t\\mathbf P</span>. In a smooth region the derivatives commute, so</p><span class=\"fl-display\">\\partial_t\\rho_b+\\nabla\\cdot\\mathbf J_b=-\\partial_t(\\nabla\\cdot\\mathbf P)+\\nabla\\cdot\\partial_t\\mathbf P=0.</span><p><b>Interface check.</b> Integrate <span class=\"fl-inline\">-\\nabla\\cdot\\mathbf P</span> over a thin pillbox. With normal <span class=\"fl-inline\">\\mathbf n</span> from medium 1 into medium 2, the two caps give <span class=\"fl-inline\">\\sigma_b=(\\mathbf P_1-\\mathbf P_2)\\cdot\\mathbf n</span>. For vacuum outside medium 1 this reduces to its outward normal polarization.</p>",
    "heading": "Worked Example 4 - Bound-source continuity",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For extinction coefficient <span class=\"fl-inline\">\\kappa&gt;0</span>, find the distances over which the electric amplitude and intensity fall by <span class=\"fl-inline\">1/e</span>.</p><p><b>Solution.</b> Substitute <span class=\"fl-inline\">\\widetilde n=n+i\\kappa</span> into the spatial phasor <span class=\"fl-inline\">e^{i\\widetilde n\\omega z/c}</span>. Its magnitude is <span class=\"fl-inline\">e^{-\\kappa\\omega z/c}</span>. Squaring the magnitude doubles the exponent.</p><span class=\"fl-display\">L_E=\\frac{c}{\\kappa\\omega},\\qquad L_I=\\frac{c}{2\\kappa\\omega}=\\frac{L_E}{2}.</span><p><b>Check.</b> With vacuum wavelength <span class=\"fl-inline\">\\lambda_0=2\\pi c/\\omega</span>, the intensity coefficient is <span class=\"fl-inline\">\\beta=1/L_I=4\\pi\\kappa/\\lambda_0</span>. Both lengths diverge as <span class=\"fl-inline\">\\kappa\\to0^+</span>.</p>",
    "heading": "Worked Example 5 - Amplitude and intensity lengths",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Express the complex relative permittivity in terms of <span class=\"fl-inline\">n</span> and <span class=\"fl-inline\">\\kappa</span> for a nonmagnetic medium. How do we recover the index in a passive absorbing medium?</p><p><b>Solution.</b> Square the complex index and separate real and imaginary parts.</p><span class=\"fl-display\">\\epsilon_r=(n+i\\kappa)^2=n^2-\\kappa^2+2in\\kappa.</span><p>Since <span class=\"fl-inline\">|\\epsilon_r|=n^2+\\kappa^2</span>, taking the sum and difference with <span class=\"fl-inline\">\\epsilon_r'</span> gives</p><span class=\"fl-display\">n=\\sqrt{\\frac{|\\epsilon_r|+\\epsilon_r'}{2}},\\qquad \\kappa=\\sqrt{\\frac{|\\epsilon_r|-\\epsilon_r'}{2}}.</span><p>For positive loss with <span class=\"fl-inline\">e^{-i\\omega t}</span>, <span class=\"fl-inline\">\\epsilon_r''=2n\\kappa&gt;0</span>. A wave decaying into <span class=\"fl-inline\">+z</span> has <span class=\"fl-inline\">\\kappa&gt;0</span>, selecting the positive <span class=\"fl-inline\">n</span> here.</p><p><b>Check.</b> Setting <span class=\"fl-inline\">\\kappa=0</span> recovers real <span class=\"fl-inline\">\\epsilon_r=n^2</span>.</p>",
    "heading": "Worked Example 6 - Permittivity from optical constants",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Combine two molecular species of number densities <span class=\"fl-inline\">N_1,N_2</span> and polarizabilities <span class=\"fl-inline\">\\alpha_1,\\alpha_2</span> in the same Lorentz cavity model. Which quantity adds?</p><p><b>Solution.</b> Both species see the same local field, so <span class=\"fl-inline\">P=\\epsilon_0(N_1\\alpha_1+N_2\\alpha_2)E_{\\rm loc}</span>. Eliminate <span class=\"fl-inline\">E_{\\rm loc}</span> and put <span class=\"fl-inline\">S=N_1\\alpha_1+N_2\\alpha_2</span>.</p><span class=\"fl-display\">\\frac{\\widetilde n^2-1}{\\widetilde n^2+2}=\\frac S3,\\qquad \\widetilde n^2=\\frac{3+2S}{3-S}.</span><p>Setting either density to zero gives the pure-component result. The nonlinear conversion from <span class=\"fl-inline\">S</span> to index explains why ordinary index averaging can fail.</p><p><b>Extension.</b> Forming <span class=\"fl-inline\">N_d</span> pairs per unit volume from one molecule of each species changes <span class=\"fl-inline\">S</span> by <span class=\"fl-inline\">N_d(\\alpha_d-\\alpha_1-\\alpha_2)</span>. A measured departure from additivity can therefore signal a changed molecular response.</p>",
    "heading": "Worked Example 7 - Two-component mixture",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Find the dc conductivity from carrier density <span class=\"fl-inline\">N</span>, mass <span class=\"fl-inline\">m</span>, charge <span class=\"fl-inline\">q</span> and mean relaxation time <span class=\"fl-inline\">\\tau</span>. What happens when the collision rate doubles?</p><p><b>Solution.</b> In steady drift the electric force balances the momentum loss rate <span class=\"fl-inline\">m\\mathbf v_d/\\tau</span>. Thus</p><span class=\"fl-display\">\\mathbf J=Nq\\mathbf v_d=\\frac{Nq^2\\tau}{m}\\mathbf E,\\qquad \\sigma_0=\\frac{Nq^2\\tau}{m}.</span><p>For electrons <span class=\"fl-inline\">q=-e</span>, so the drift opposes <span class=\"fl-inline\">\\mathbf E</span> while the conventional current follows it.</p><p><b>Check.</b> Doubling <span class=\"fl-inline\">1/\\tau</span> halves <span class=\"fl-inline\">\\tau</span> and <span class=\"fl-inline\">\\sigma_0</span> at fixed density and mass. The resistivity doubles.</p>",
    "heading": "Worked Example 8 - Drude dc conductivity",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Increase the frequency ninefold in the good-conductor regime. What happens to skin depth? Separately, what conductivity change halves it?</p><p><b>Solution.</b> For fixed permeability and real, nearly frequency-independent conductivity, take ratios in <span class=\"fl-inline\">\\delta=\\sqrt{2/(\\mu\\sigma\\omega)}</span>.</p><span class=\"fl-display\">\\frac{\\delta'}{\\delta}=\\sqrt{\\frac{\\sigma\\omega}{\\sigma'\\omega'}}.</span><p>When <span class=\"fl-inline\">\\omega'=9\\omega</span> and <span class=\"fl-inline\">\\sigma'=\\sigma</span>, the field penetrates one third as far. At fixed frequency, <span class=\"fl-inline\">\\delta'/\\delta=1/2</span> requires <span class=\"fl-inline\">\\sigma'=4\\sigma</span>.</p><p><b>Check.</b> If both changes occur, the penetration length falls by a factor of six. This scaling assumes both frequencies remain in the same conduction regime.</p>",
    "heading": "Worked Example 9 - Skin-depth scaling",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Check the dimensions of <span class=\"fl-inline\">2/(\\mu_0\\sigma\\omega)</span>. How does a magnetic material change the result?</p><p><b>Solution.</b> Permeability has units <span class=\"fl-inline\">\\mathrm{H/m}=\\mathrm{\\Omega\\,s/m}</span> and conductivity has units <span class=\"fl-inline\">1/(\\mathrm{\\Omega\\,m})</span>. Therefore</p><span class=\"fl-display\">[\\mu_0\\sigma]=\\mathrm{s/m^2},\\qquad \\left[\\frac{2}{\\mu_0\\sigma\\omega}\\right]=\\mathrm{m^2}.</span><p>Thus <span class=\"fl-inline\">1/(\\mu_0\\sigma)</span> is a diffusion coefficient and the square root of the stated expression is a length.</p><p><b>Extension.</b> For a linear material with real, constant <span class=\"fl-inline\">\\mu=\\mu_r\\mu_0</span>, use <span class=\"fl-inline\">\\delta=\\sqrt{2/(\\mu\\sigma\\omega)}</span>. At unchanged <span class=\"fl-inline\">\\sigma,\\omega</span>, quadrupling <span class=\"fl-inline\">\\mu</span> halves <span class=\"fl-inline\">\\delta</span>.</p>",
    "heading": "Worked Example 10 - Skin-depth units",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Test propagation at <span class=\"fl-inline\">\\omega=\\omega_p/2</span> and <span class=\"fl-inline\">2\\omega_p</span> in the lossless free-electron model.</p><p><b>Solution.</b> Substitute each frequency in <span class=\"fl-inline\">\\epsilon_r=1-\\omega_p^2/\\omega^2</span> and <span class=\"fl-inline\">k^2=\\epsilon_r\\omega^2/c^2</span>. At the lower frequency,</p><span class=\"fl-display\">\\epsilon_r=-3,\\qquad k=i\\sqrt3\\,\\omega/c</span><p>for decay into <span class=\"fl-inline\">+z</span>. The field is evanescent. At <span class=\"fl-inline\">2\\omega_p</span> one gets <span class=\"fl-inline\">\\epsilon_r=3/4</span> and a real forward wave number <span class=\"fl-inline\">k=\\sqrt3\\,\\omega/(2c)</span>.</p><p><b>Extension.</b> With collisions the denominator becomes <span class=\"fl-inline\">\\omega(\\omega+i\\gamma)</span>. The wave number generally has both real and imaginary parts, smoothing the sharp lossless onset of propagation.</p>",
    "heading": "Worked Example 11 - Plasma threshold",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A complex permittivity gives two square roots for the refractive index. Which root describes a passive medium extending into <span class=\"fl-inline\">+z</span>?</p><p><b>Solution.</b> With time dependence <span class=\"fl-inline\">e^{-i\\omega t}</span>, write <span class=\"fl-inline\">\\widetilde n=n+i\\kappa</span>. The forward spatial factor separates into</p><span class=\"fl-display\">e^{i\\widetilde n\\omega z/c}=e^{in\\omega z/c}e^{-\\kappa\\omega z/c}.</span><p>Choose the decaying root <span class=\"fl-inline\">\\kappa&gt;0</span> for an absorbing half-space. If both roots are real, the direction of energy flow selects the outgoing wave.</p><p><b>Convention check.</b> With <span class=\"fl-inline\">e^{+i\\omega t}</span> and spatial factor <span class=\"fl-inline\">e^{-i\\widetilde n\\omega z/c}</span> use <span class=\"fl-inline\">n-i\\kappa</span>. The real field and the attenuation factor remain the same.</p>",
    "heading": "Worked Example 12 - Passive square root",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why is oscillator polarizability complex?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Damping contributes <span class=\"fl-inline\">-i\\gamma\\omega</span> to the oscillator denominator for the chosen time convention. The resulting phase lag lets the drive transfer net energy each cycle. The real and imaginary parts encode the in-phase and quadrature responses.</p>"
   },
   {
    "body": "<p><b>Question.</b> Which field drives a fixed molecule in dense isotropic matter?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> In the Lorentz spherical cavity approximation the local field is <span class=\"fl-inline\">E_{\\rm loc}=E+P/(3\\epsilon_0)</span>. The extra term represents the surrounding polarized material. It becomes small compared with the macroscopic field in the dilute limit.</p>"
   },
   {
    "body": "<p><b>Question.</b> Where is the bound charge in <span class=\"fl-inline\">\\nabla\\cdot\\mathbf D=\\rho_f</span>?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Expand <span class=\"fl-inline\">\\mathbf D=\\epsilon_0\\mathbf E+\\mathbf P</span> and rearrange. The result <span class=\"fl-inline\">\\epsilon_0\\nabla\\cdot\\mathbf E=\\rho_f-\\nabla\\cdot\\mathbf P</span> includes <span class=\"fl-inline\">\\rho_b=-\\nabla\\cdot\\mathbf P</span> alongside the free charge.</p>"
   },
   {
    "body": "<p><b>Question.</b> Does complex index imply a complex measured field?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Taking the real part gives a damped sinusoid, for example <span class=\"fl-inline\">E_0e^{-\\kappa\\omega z/c}\\cos(n\\omega z/c-\\omega t)</span> for real <span class=\"fl-inline\">E_0</span>. The complex index encodes attenuation and phase in one expression.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why can averaging the refractive indices of two components give a wrong mixture index?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> In the common local-field model the terms <span class=\"fl-inline\">N_j\\alpha_j</span> add. The ratio <span class=\"fl-inline\">(\\widetilde n^2-1)/(\\widetilde n^2+2)</span> is linear in that sum. Solving for <span class=\"fl-inline\">\\widetilde n</span> involves a ratio and a square root, so averaging indexes generally changes the result.</p>"
   },
   {
    "body": "<p><b>Question.</b> What distinguishes skin effect from the plasma limit?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> In the ordinary skin regime frequent collisions give a nearly real conductivity and <span class=\"fl-inline\">\\delta\\propto\\omega^{-1/2}</span>. In the nearly collisionless plasma regime carrier inertia dominates and the sign of <span class=\"fl-inline\">1-\\omega_p^2/\\omega^2</span> controls bulk propagation.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why can a metal become transparent far above its plasma frequency?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> In the free-electron model <span class=\"fl-inline\">\\epsilon_r</span> approaches one as <span class=\"fl-inline\">\\omega_p^2/\\omega^2</span> shrinks. Electrons respond too weakly to screen the wave. Actual transmission still depends on absorption from bound electrons and other loss channels.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 27,
  "groups": [
   {
    "body": "<p>Complex response is phasor notation for real amplitude and phase, not complex physical charge. In dense fixed-dipole matter, a molecule responds to a local field rather than only the macroscopic average. Bound charge is included, not erased, when <i>D</i> is introduced. The relation <i>ñ<sup>2</sup>=ε<sub>r</sub></i> assumes negligible magnetic response. Passivity and boundary conditions fix the complex square-root branch, while the imaginary sign depends on time convention. Intensity decays with twice the amplitude exponent. Molecular polarizability density, not index, is additive in the mixture model. Low-frequency skin and high-frequency plasma approximations obey different inequalities. Drude theory is a controlled free-carrier model, not the full optical theory of every metal.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>A damped microscopic mode produces complex frequency-dependent polarizability. Polarization creates bound charge <i>-</i> ∇ <i>· P</i> and current <i>∂<sub>t</sub>P</i>, or can be grouped into <i>D=ε<sub>0</sub>E+P</i>. Maxwell's equations yield <i>ñ<sup>2</sup>=1+χ</i> for a nonmagnetic isotropic wave. The Lorentz local field makes <i>χ=Nα/(1-Nα/3)</i> and produces Clausius-Mossotti. Complex index separates phase advance from exponential attenuation, with intensity carrying twice the amplitude exponent. In a mixture, polarizability densities add before nonlinear conversion to index. Drude carriers give complex conductivity and permittivity; the collisional limit produces <i>δ=√(2/(μ<sub>0</sub>σω))</i>, while the collisionless limit produces <i>ε<sub>r</sub>=1-ω<sub>p</sub><sup>2</sup>/ω<sup>2</sup></i> and a plasma threshold.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\alpha (\\omega )=\\frac{q^2}{\\epsilon_0 m}\\sum_s\\frac{f_s}{\\omega _{0s}^2-\\omega ^2-i\\gamma _s\\omega },\\quad\\mathbf P=\\epsilon_0  N\\alpha (\\omega )\\mathbf E_\\mathrm{loc}</span>",
    "heading": "32-1 Polarization of matter"
   },
   {
    "body": "<span class=\"fl-display\">\\rho _b=-\\nabla \\cdot \\mathbf P,\\quad\\mathbf J_b=\\frac{\\partial \\mathbf P}{\\partial t},\\quad\\nabla \\cdot \\mathbf D=\\rho _f,\\quad\\nabla \\times\\mathbf H=\\mathbf J_f+\\frac{\\partial \\mathbf D}{\\partial t}</span>",
    "heading": "32-2 Maxwell's equations in a dielectric"
   },
   {
    "body": "<span class=\"fl-display\">k^2=\\frac{\\omega ^2}{c^2}(1+\\chi ),\\quad\\widetilde n^2=\\varepsilon_r=1+\\chi ,\\quad\\frac{\\widetilde n^2-1}{\\widetilde n^2+2}=\\frac{N\\alpha }3</span>",
    "heading": "32-3 Waves in a dielectric"
   },
   {
    "body": "<span class=\"fl-display\">E(z)\\sim e^{-\\kappa\\omega  z/c}e^{in\\omega  z/c},\\quad I(z)=I_0e^{-\\beta  z},\\quad\\beta =\\frac{2\\kappa\\omega }c,\\quad\\varepsilon_r=(n+i\\kappa)^2</span>",
    "heading": "32-4 The complex index of refraction"
   },
   {
    "body": "<span class=\"fl-display\">\\frac{\\widetilde n^2-1}{\\widetilde n^2+2}=\\frac13\\sum_s N_s\\alpha _s,\\quad3\\frac{\\widetilde n^2-1}{\\widetilde n^2+2}=\\sum_s N_s\\alpha _s</span>",
    "heading": "32-5 The index of a mixture"
   },
   {
    "body": "<span class=\"fl-display\">\\sigma (\\omega )=\\frac{Ne^2\\tau }{m(1-i\\omega \\tau )},\\quad\\varepsilon_r(\\omega )=1+\\frac{i\\sigma (\\omega )}{\\epsilon_0 \\omega }=1-\\frac{\\omega _p^2}{\\omega (\\omega +i\\gamma )},\\quad\\omega _p^2=\\frac{Ne^2}{m\\epsilon_0 }</span>",
    "heading": "32-6 Waves in metals"
   },
   {
    "body": "<span class=\"fl-display\">\\delta =\\sqrt{\\frac2{\\mu_0  \\sigma \\omega }},\\quad k\\simeq\\frac{1+i}\\delta ,\\quad\\varepsilon_r\\simeq1-\\frac{\\omega _p^2}{\\omega ^2},\\quad\\omega _p=\\sqrt{\\frac{Ne^2}{m\\epsilon_0 }}</span>",
    "heading": "32-7 Low-frequency and high-frequency approximations; the skin depth and the plasma frequency"
   },
   {
    "body": "<ul><li><b>Atomic polarizability.</b> Frequency-dependent coefficient defined here by <i>p=ε<sub>0</sub>α E<sub>loc</sub></i>.</li><li><b>Oscillator strength.</b> Weight of a microscopic transition in a multi-resonance response.</li><li><b>Polarization.</b> Electric dipole moment per unit volume.</li><li><b>Bound charge.</b> Charge represented by <i>-</i> ∇ <i>· P</i>.</li><li><b>Polarization current.</b> Bound current density <i>∂ P/∂ t</i>.</li><li><b>Displacement field.</b> Macroscopic field <i>D=ε<sub>0</sub>E+P</i> used to track free charge.</li><li><b>Local field.</b> Microscopic field at a molecule, approximated by the Lorentz cavity in isotropic matter.</li><li><b>Clausius-Mossotti relation.</b> Self-consistent link between polarizability density and permittivity or index.</li><li><b>Complex index.</b> Index <i>n+iκ</i> encoding phase and attenuation in the declared convention.</li><li><b>Extinction coefficient.</b> Nonnegative <i>κ</i> controlling passive field decay.</li><li><b>Absorption coefficient.</b> Intensity decay rate <i>2κω/c</i>.</li><li><b>Lorentz-Lorenz function.</b> Nonlinear index combination <i>(n<sup>2</sup>-1)/(n<sup>2</sup>+2)</i>.</li><li><b>Drude model.</b> Relaxation-time model for mobile conduction carriers.</li><li><b>Complex conductivity.</b> Frequency-dependent current-to-field phasor ratio.</li><li><b>Skin depth.</b> Distance over which good-conductor field amplitude falls by <i>e<sup>−1</sup></i>.</li><li><b>Plasma frequency.</b> Collective carrier scale <i>√(Ne<sup>2</sup>/(mε<sub>0</sub>))</i>.</li><li><b>Passive branch.</b> Square-root choice producing decay into an absorbing half-space.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
