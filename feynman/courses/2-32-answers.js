Feynman.add('2-32', 'answers', {
 "MCQ-01": {
  "answer": "B",
  "page": 3,
  "why": "<p>In <span class=\"fl-inline\">\\ddot x+\\gamma\\dot x+\\omega_0^2x=qE_{\\rm loc}/m</span>, a time derivative of <span class=\"fl-inline\">e^{-i\\omega t}</span> brings down <span class=\"fl-inline\">-i\\omega</span>. Damping therefore contributes <span class=\"fl-inline\">-i\\gamma\\omega</span> alongside the real part <span class=\"fl-inline\">\\omega_0^2-\\omega^2</span>.</p>"
 },
 "MCQ-02": {
  "answer": "D",
  "page": 3,
  "why": "<p>The field exerts force <span class=\"fl-inline\">q\\mathbf E_{\\rm loc}</span>, so the displacement is proportional to the charge <span class=\"fl-inline\">q</span>. The dipole is <span class=\"fl-inline\">\\mathbf p=q\\mathbf x</span>. Multiplying by charge a second time gives the <span class=\"fl-inline\">q^2</span> numerator in the polarizability.</p>"
 },
 "MCQ-03": {
  "answer": "A",
  "page": 4,
  "why": "<p>A complex response separates the dipole component in phase with the field from the component in quadrature. With <span class=\"fl-inline\">e^{-i\\omega t}</span> the cycle-averaged work rate on one dipole is <span class=\"fl-inline\">\\omega\\epsilon_0\\,\\operatorname{Im}\\alpha\\,|E_{\\rm loc}|^2/2</span>. This is positive for passive absorption.</p>"
 },
 "MCQ-04": {
  "answer": "C",
  "page": 4,
  "why": "<p>A dipole distribution that points outward through a closed surface exposes more positive ends outside the enclosed region. The bound charge inside is <span class=\"fl-inline\">-\\oint\\mathbf P\\cdot d\\mathbf A</span>. The divergence theorem yields <span class=\"fl-inline\">\\rho_b=-\\nabla\\cdot\\mathbf P</span> in the bulk.</p>"
 },
 "MCQ-05": {
  "answer": "B",
  "page": 5,
  "why": "<p>A change of bound charge in any small volume must match the net outgoing polarization current. Their local sum is</p><span class=\"fl-display\">\\partial_t\\rho_b+\\nabla\\cdot\\mathbf J_b=-\\partial_t\\nabla\\cdot\\mathbf P+\\nabla\\cdot\\partial_t\\mathbf P=0 .</span>"
 },
 "MCQ-06": {
  "answer": "C",
  "page": 5,
  "why": "<p>In SI, Gauss's law for the electric field reads <span class=\"fl-inline\">\\epsilon_0\\nabla\\cdot\\mathbf E=\\rho_f-\\nabla\\cdot\\mathbf P</span>. Moving the polarization term to the left combines the two fields under one divergence. The vector is <span class=\"fl-inline\">\\mathbf D=\\epsilon_0\\mathbf E+\\mathbf P</span>.</p>"
 },
 "MCQ-07": {
  "answer": "D",
  "page": 6,
  "why": "<p>A uniformly polarized sphere contributes an internal field <span class=\"fl-inline\">-\\mathbf P/(3\\epsilon_0)</span>. Carving out a spherical cavity removes this contribution. With the near-neighbor sum cancelling by symmetry, the field at the center is <span class=\"fl-inline\">\\mathbf E+\\mathbf P/(3\\epsilon_0)</span>.</p>"
 },
 "MCQ-08": {
  "answer": "D",
  "page": 6,
  "why": "<p>Let <span class=\"fl-inline\">\\mathbf p=\\epsilon_0\\alpha\\mathbf E_{\\rm loc}</span>, so <span class=\"fl-inline\">\\alpha</span> is a volume. Substitution into <span class=\"fl-inline\">\\mathbf P=N\\mathbf p</span> puts a term <span class=\"fl-inline\">N\\alpha\\mathbf P/3</span> on the right. Move it to the left and divide by the macroscopic field.</p><span class=\"fl-display\">\\chi=\\frac{N\\alpha}{1-N\\alpha/3}</span>"
 },
 "MCQ-09": {
  "answer": "B",
  "page": 7,
  "why": "<p>The transverse wave equation gives <span class=\"fl-inline\">k^2=\\omega^2\\mu_0\\epsilon_0\\epsilon_r</span> in a uniform nonmagnetic material. With <span class=\"fl-inline\">k=\\widetilde n\\omega/c</span> and <span class=\"fl-inline\">c^{-2}=\\mu_0\\epsilon_0</span>, this becomes <span class=\"fl-inline\">\\widetilde n^2=\\epsilon_r</span>. Loss can make both sides complex.</p>"
 },
 "MCQ-10": {
  "answer": "B",
  "page": 7,
  "why": "<p>Put <span class=\"fl-inline\">x=N\\alpha/3</span>. Lorentz self-consistency gives <span class=\"fl-inline\">\\chi=3x/(1-x)</span> and <span class=\"fl-inline\">\\widetilde n^2=1+\\chi</span>. Solving for <span class=\"fl-inline\">x</span> gives</p><span class=\"fl-display\">\\frac{\\widetilde n^2-1}{\\widetilde n^2+2}=\\frac{N\\alpha}{3}.</span>"
 },
 "MCQ-11": {
  "answer": "A",
  "page": 8,
  "why": "<p>Substitute <span class=\"fl-inline\">k=(n+i\\kappa)\\omega/c</span> into the spatial factor. Multiplication of <span class=\"fl-inline\">i</span> by <span class=\"fl-inline\">i\\kappa</span> gives <span class=\"fl-inline\">-\\kappa</span>. Thus a nonnegative imaginary part gives a non-growing field into <span class=\"fl-inline\">+z</span>, with strictly positive <span class=\"fl-inline\">\\kappa</span> required for decay.</p>"
 },
 "MCQ-12": {
  "answer": "C",
  "page": 8,
  "why": "<p>At fixed frequency in a uniform medium the mean flux carried by one traveling wave scales as the squared field amplitude. The amplitude decays as <span class=\"fl-inline\">e^{-\\kappa\\omega z/c}</span>, so intensity has twice that exponent. The coefficient has units of inverse length.</p>"
 },
 "MCQ-13": {
  "answer": "D",
  "page": 9,
  "why": "<p>Expanding the complex square gives <span class=\"fl-inline\">(n+i\\kappa)^2=n^2-\\kappa^2+2in\\kappa</span>. The imaginary part is the real coefficient of <span class=\"fl-inline\">i</span>, namely <span class=\"fl-inline\">2n\\kappa</span>. The two equal cross terms account for the factor of two.</p>"
 },
 "MCQ-14": {
  "answer": "C",
  "page": 9,
  "why": "<p>In the simple model the species see a common local field and retain their individual molecular responses. Adding their dipoles per volume gives <span class=\"fl-inline\">\\mathbf P=\\epsilon_0(\\sum_sN_s\\alpha_s)\\mathbf E_{\\rm loc}</span>. Self-consistency with the macroscopic field is applied after this sum.</p>"
 },
 "MCQ-15": {
  "answer": "A",
  "page": 10,
  "why": "<p>The mixture law assumes that each component retains a definite molecular polarizability and shares the same local-field prescription. Reactions can form different species. Solvation or alignment can also change the response of molecules that retain their chemical identities.</p>"
 },
 "MCQ-16": {
  "answer": "A",
  "page": 10,
  "why": "<p>In steady field the Drude drag <span class=\"fl-inline\">m\\mathbf v_d/\\tau</span> balances <span class=\"fl-inline\">q\\mathbf E</span>. Then <span class=\"fl-inline\">\\mathbf J=Nq\\mathbf v_d=(Nq^2\\tau/m)\\mathbf E</span>. For electrons <span class=\"fl-inline\">q^2=e^2</span>. Longer momentum relaxation times permit larger drift.</p>"
 },
 "MCQ-17": {
  "answer": "C",
  "page": 11,
  "why": "<p>In a harmonic field the velocity equation becomes <span class=\"fl-inline\">m(1/\\tau-i\\omega)\\mathbf v=q\\mathbf E</span>. Multiply by <span class=\"fl-inline\">Nq</span> and divide by the coefficient of velocity. Factoring out <span class=\"fl-inline\">1/\\tau</span> gives <span class=\"fl-inline\">\\sigma(\\omega)=\\sigma_0/(1-i\\omega\\tau)</span>.</p>"
 },
 "MCQ-18": {
  "answer": "D",
  "page": 11,
  "why": "<p>The current in Ampère's law includes <span class=\"fl-inline\">\\sigma\\mathbf E-i\\omega\\epsilon_0\\mathbf E</span>. To represent this by <span class=\"fl-inline\">-i\\omega\\epsilon_0\\epsilon_r\\mathbf E</span>, divide the coefficient by <span class=\"fl-inline\">-i\\omega\\epsilon_0</span>. The result is <span class=\"fl-inline\">\\epsilon_r=1+i\\sigma/(\\epsilon_0\\omega)</span>.</p>"
 },
 "MCQ-19": {
  "answer": "B",
  "page": 12,
  "why": "<p>Displacing an electron cloud relative to a fixed positive background creates a restoring electric field proportional to <span class=\"fl-inline\">Ne x/\\epsilon_0</span>. The force per electron is <span class=\"fl-inline\">-Ne^2x/\\epsilon_0</span>. Comparing its acceleration with <span class=\"fl-inline\">-\\omega_p^2x</span> gives <span class=\"fl-inline\">\\omega_p^2=Ne^2/(m\\epsilon_0)</span>.</p>"
 },
 "MCQ-20": {
  "answer": "A",
  "page": 12,
  "why": "<p>For a nonmagnetic good conductor with nearly real conductivity, neglect displacement current. With <span class=\"fl-inline\">e^{i(kz-\\omega t)}</span> this gives <span class=\"fl-inline\">k^2\\simeq i\\mu_0\\sigma\\omega</span>. The decaying root is <span class=\"fl-inline\">(1+i)\\sqrt{\\mu_0\\sigma\\omega/2}</span>. Its imaginary part is <span class=\"fl-inline\">1/\\delta</span>.</p>"
 },
 "MCQ-21": {
  "answer": "A",
  "page": 13,
  "why": "<p>A wave with <span class=\"fl-inline\">k=(1+i)/\\delta</span> has spatial factor <span class=\"fl-inline\">e^{iz/\\delta}e^{-z/\\delta}</span>. The first factor has magnitude one. At one skin depth the field magnitude falls to <span class=\"fl-inline\">1/e</span> of its value just inside the conductor.</p>"
 },
 "MCQ-22": {
  "answer": "B",
  "page": 13,
  "why": "<p>For <span class=\"fl-inline\">\\omega\\tau\\ll1</span> the Drude current is nearly in phase with the field and <span class=\"fl-inline\">\\sigma\\simeq\\sigma_0</span>. For <span class=\"fl-inline\">\\sigma\\gg\\epsilon_0\\omega</span> this current greatly exceeds vacuum displacement current. Both assumptions enter the simple nonmagnetic skin-depth formula.</p>"
 },
 "MCQ-23": {
  "answer": "A",
  "page": 14,
  "why": "<p>For <span class=\"fl-inline\">\\omega\\tau\\gg1</span> the Drude conductivity approaches <span class=\"fl-inline\">iNe^2/(m\\omega)</span>. Substitution into <span class=\"fl-inline\">\\epsilon_r=1+i\\sigma/(\\epsilon_0\\omega)</span> gives two factors of <span class=\"fl-inline\">i</span>. The free carriers contribute <span class=\"fl-inline\">-\\omega_p^2/\\omega^2</span> to the relative permittivity.</p>"
 },
 "MCQ-24": {
  "answer": "D",
  "page": 14,
  "why": "<p>Below the plasma frequency, <span class=\"fl-inline\">1-\\omega_p^2/\\omega^2&lt;0</span>. The transverse dispersion <span class=\"fl-inline\">k^2=(\\omega^2-\\omega_p^2)/c^2</span> then gives imaginary <span class=\"fl-inline\">k</span>. The physical solution in the half-space decays away from the surface despite the absence of dissipative heating.</p>"
 },
 "MCQ-25": {
  "answer": "D",
  "page": 15,
  "why": "<p>In the ideal collisionless model the permittivity switches sign at a well-defined frequency. Collisions introduce an imaginary part, and bound-electron transitions contribute additional dispersion and loss. The measured reflectance then need not change abruptly at the bare plasma frequency.</p>"
 },
 "MCQ-26": {
  "answer": "B",
  "page": 15,
  "why": "<p>Complex conjugating every phasor leaves its physical real part unchanged. Differentiation now contributes <span class=\"fl-inline\">+i\\omega</span>. The sign of the imaginary response and the spatial phase convention must change together, so the measured decay and dissipated power are unchanged.</p>"
 },
 "MCQ-27": {
  "answer": "C",
  "page": 16,
  "why": "<p>A negative charge moves oppositely to a positive charge under the same field. The definition of the dipole then multiplies that reversed displacement by the reversed charge. The two sign changes cancel in <span class=\"fl-inline\">\\mathbf p</span>.</p>"
 },
 "MCQ-28": {
  "answer": "B",
  "page": 17,
  "why": "<p>The imaginary term in <span class=\"fl-inline\">\\omega_0^2-\\omega^2-i\\gamma\\omega</span> tends to zero. The remaining real denominator is finite by the off-resonance assumption. Exactly at the pole this limiting argument fails.</p>"
 },
 "MCQ-29": {
  "answer": "C",
  "page": 17,
  "why": "<p>Shifting the charges changes the dipole moment per volume. Its rate of change is charge transported per area per time, so <span class=\"fl-inline\">\\mathbf J_P=\\partial_t\\mathbf P</span>. A magnetized medium may also contribute a curl of magnetization.</p>"
 },
 "MCQ-30": {
  "answer": "B",
  "page": 18,
  "why": "<p>Differentiate the charge density in time and take the divergence of the current. Smoothness lets the time and spatial derivatives commute. The same mixed derivatives occur once with each sign.</p>"
 },
 "MCQ-31": {
  "answer": "C",
  "page": 18,
  "why": "<p>The divergence of <span class=\"fl-inline\">\\mathbf P</span> cancels the bound volume charge in the electric-field equation. The same bookkeeping works for surface charges in integral form. Thus <span class=\"fl-inline\">\\nabla\\cdot\\mathbf D=\\rho_f</span>.</p>"
 },
 "MCQ-32": {
  "answer": "A",
  "page": 19,
  "why": "<p>A wavelength much larger than the molecular spacing lets the distant material be treated as smoothly polarized. Cubic symmetry or an isotropic average can cancel the remaining discrete near-neighbor contribution. A strongly anisotropic environment needs a separate calculation.</p>"
 },
 "MCQ-33": {
  "answer": "C",
  "page": 20,
  "why": "<p>Expand <span class=\"fl-inline\">(1-N\\alpha/3)^{-1}=1+N\\alpha/3+\\cdots</span>. The local-field correction first appears at order <span class=\"fl-inline\">(N\\alpha)^2</span> in <span class=\"fl-inline\">\\chi</span>. The leading term is dimensionless and vanishes as the density goes to zero.</p>"
 },
 "MCQ-34": {
  "answer": "B",
  "page": 20,
  "why": "<p>In the wave equation the product <span class=\"fl-inline\">\\mu\\epsilon</span> replaces <span class=\"fl-inline\">\\mu_0\\epsilon_0</span>. Dividing by the vacuum product gives <span class=\"fl-inline\">\\widetilde n^2=\\mu_r\\epsilon_r</span>. The quotient of these responses enters the wave impedance.</p>"
 },
 "MCQ-35": {
  "answer": "A",
  "page": 21,
  "why": "<p>To first order <span class=\"fl-inline\">\\chi\\simeq N\\alpha</span>. The index is the positive square root of <span class=\"fl-inline\">1+\\chi</span>. Expanding the square root gives <span class=\"fl-inline\">n\\simeq1+N\\alpha/2</span>, which approaches the vacuum value at zero density.</p>"
 },
 "MCQ-36": {
  "answer": "B",
  "page": 21,
  "why": "<p>Factor the wave into <span class=\"fl-inline\">e^{-\\kappa\\omega z/c}</span> times an oscillatory term of unit modulus. The real part <span class=\"fl-inline\">n</span> determines phase accumulation. Squaring this amplitude factor would give an intensity ratio.</p>"
 },
 "MCQ-37": {
  "answer": "A",
  "page": 22,
  "why": "<p>Set <span class=\"fl-inline\">2\\kappa\\omega z/c=1</span> in the intensity exponent. This distance is half the field-amplitude decay length. It diverges as absorption goes to zero.</p>"
 },
 "MCQ-38": {
  "answer": "D",
  "page": 23,
  "why": "<p>The pure imaginary term contributes a real negative square because <span class=\"fl-inline\">i^2=-1</span>. Hence <span class=\"fl-inline\">\\operatorname{Re}\\epsilon_r=n^2-\\kappa^2</span>. The sum <span class=\"fl-inline\">n^2+\\kappa^2</span> would result from multiplying by the complex conjugate.</p>"
 },
 "MCQ-39": {
  "answer": "C",
  "page": 23,
  "why": "<p>Write <span class=\"fl-inline\">A=\\sum_sN_s\\alpha_s</span>. The local-field equation gives <span class=\"fl-inline\">\\chi=A/(1-A/3)</span>. Insert <span class=\"fl-inline\">\\chi=\\widetilde n^2-1</span> and solve for <span class=\"fl-inline\">A/3</span>. The additive index function follows even when the individual indices do not add.</p>"
 },
 "MCQ-40": {
  "answer": "A",
  "page": 24,
  "why": "<p>Use the measured index to infer <span class=\"fl-inline\">3(\\widetilde n^2-1)/(\\widetilde n^2+2)</span> at several compositions. After subtracting the known component's contribution and dividing by the other density, a significant systematic trend in the inferred polarizability contradicts the model.</p>"
 },
 "MCQ-41": {
  "answer": "D",
  "page": 24,
  "why": "<p>The field accelerates carriers for a longer average time before their directed momentum relaxes. Since <span class=\"fl-inline\">\\sigma_0=Ne^2\\tau/m</span>, doubling <span class=\"fl-inline\">\\tau</span> doubles the dc conductivity and halves the resistivity.</p>"
 },
 "MCQ-42": {
  "answer": "C",
  "page": 25,
  "why": "<p>The expansion is <span class=\"fl-inline\">\\sigma_0(1+i\\omega\\tau+\\cdots)</span>. Collisions relax momentum on a time short compared with the field cycle. The current therefore follows the field closely and the leading conductivity is real.</p>"
 },
 "MCQ-43": {
  "answer": "A",
  "page": 26,
  "why": "<p>The phasors are conjugated. Both <span class=\"fl-inline\">\\sigma</span> and <span class=\"fl-inline\">\\epsilon_r</span> change the sign of their imaginary parts, and the explicit factor <span class=\"fl-inline\">+i</span> in the conversion formula becomes <span class=\"fl-inline\">-i</span>. The cycle-averaged heat production is unchanged.</p>"
 },
 "MCQ-44": {
  "answer": "D",
  "page": 26,
  "why": "<p>The restoring force per electron at a given displacement scales with <span class=\"fl-inline\">N</span>, hence the square of the frequency scales with <span class=\"fl-inline\">N</span>. Taking the square root of four gives a factor of two.</p>"
 },
 "MCQ-45": {
  "answer": "B",
  "page": 27,
  "why": "<p>Skin depth varies as <span class=\"fl-inline\">\\omega^{-1/2}</span>. Multiplying ordinary frequency by four also multiplies angular frequency by four, so the field falls to <span class=\"fl-inline\">1/e</span> in half the original distance.</p>"
 },
 "MCQ-46": {
  "answer": "B",
  "page": 27,
  "why": "<p>Electric and magnetic field amplitudes both acquire the same decay factor. Their product in the time-averaged Poynting flux falls as <span class=\"fl-inline\">e^{-2z/\\delta}</span>. At <span class=\"fl-inline\">z=\\delta</span> the intensity fraction is about <span class=\"fl-inline\">0.135</span>.</p>"
 },
 "MCQ-47": {
  "answer": "D",
  "page": 28,
  "why": "<p>The conduction amplitude is <span class=\"fl-inline\">\\sigma|E|</span> and the displacement amplitude is <span class=\"fl-inline\">\\omega\\epsilon_0|E|</span>. Their ratio is <span class=\"fl-inline\">\\sigma/(\\epsilon_0\\omega)\\gg1</span>. This is a relative estimate, so displacement current need not vanish exactly.</p>"
 },
 "MCQ-48": {
  "answer": "D",
  "page": 29,
  "why": "<p>The field changes so rapidly that the displacement of a free carrier at fixed field shrinks as <span class=\"fl-inline\">\\omega^{-2}</span>. The correction <span class=\"fl-inline\">-\\omega_p^2/\\omega^2</span> becomes small. Thus <span class=\"fl-inline\">\\epsilon_r</span> approaches one from below.</p>"
 },
 "MCQ-49": {
  "answer": "C",
  "page": 29,
  "why": "<p>For <span class=\"fl-inline\">\\omega&gt;\\omega_p</span>, <span class=\"fl-inline\">k^2</span> is positive, so the bulk supports traveling waves. Far above the edge the index approaches one, which also reduces reflection at a vacuum interface. Real materials can have additional absorption bands.</p>"
 },
 "MCQ-50": {
  "answer": "A",
  "page": 30,
  "why": "<p>Use the complex <span class=\"fl-inline\">\\epsilon_r(\\omega)</span> including damping and relevant bound transitions. Choose the passive root for <span class=\"fl-inline\">\\widetilde n</span> and apply the boundary conditions. At normal incidence from vacuum for a nonmagnetic half-space this gives</p><span class=\"fl-display\">\\mathcal R=\\left|\\frac{1-\\widetilde n}{1+\\widetilde n}\\right|^2.</span>"
 },
 "FRQ-01": {
  "page": 31,
  "why": "<p><b>(a)</b> Use the local field in the damped oscillator and keep complex phase.</p><p><b>(b)</b> Substitution gives <i>α=q<sup>2</sup>/[ε<sub>0</sub>m(ω<sub>0</sub><sup>2</sup>-ω<sup>2</sup>-iγω)]</i>.</p><p><b>(c)</b> The real response disperses and the out-of-phase response absorbs; the low-loss real part reverses above resonance.</p><p><b>(d)</b> Change to <i>e<sup>+iω t</sup></i> and reverse every imaginary sign consistently.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-02": {
  "page": 32,
  "why": "<p><b>(a)</b> Linear microscopic dipole responses superpose.</p><p><b>(b)</b> Write <i>α=q<sup>2</sup>/(ε<sub>0</sub>m)Σ<sub>s</sub>f<sub>s</sub>/(ω<sub>0s</sub><sup>2</sup>-ω<sup>2</sup>-iγ<sub>s</sub>ω)</i>.</p><p><b>(c)</b> Each transition adds a dispersive feature and absorption band while the high-frequency response falls.</p><p><b>(d)</b> Explain why this is a response representation rather than a literal classical atom.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-03": {
  "page": 32,
  "why": "<p><b>(a)</b> Use the bound charge and current definitions.</p><p><b>(b)</b> Set <i>ρ<sub>b</sub>=-</i> ∇ <i>· P</i>, <b><i>J</i></b><i><sub>b</sub>=∂<sub>t</sub>P</i>, and verify their continuity equation.</p><p><b>(c)</b> The two formulas form one charge-conserving bound-source description.</p><p><b>(d)</b> Integrate through an interface to derive bound surface charge with a declared normal.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-04": {
  "page": 33,
  "why": "<p><b>(a)</b> Group bound sources into <i>D=ε<sub>0</sub>E+P</i> while retaining Faraday and magnetic divergence laws.</p><p><b>(b)</b> Derive ∇ <i>· D=ρ<sub>f</sub></i> and ∇ <i>× H=J<sub>f</sub>+∂<sub>t</sub>D</i> for a nonmagnetic medium.</p><p><b>(c)</b> The equations separate supplied sources from material response without erasing bound charge.</p><p><b>(d)</b> Eliminate <i>D</i> and recover the equivalent total-source equations.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-05": {
  "page": 34,
  "why": "<p><b>(a)</b> Take the curl of Faraday's law and substitute the polarization form of Ampere-Maxwell law.</p><p><b>(b)</b> Derive <i>k<sup>2</sup>=(ω<sup>2</sup>/c<sup>2</sup>)(1+χ)</i> and <i>ñ<sup>2</sup>=1+χ</i>.</p><p><b>(c)</b> Complex constitutive response changes both phase and attenuation.</p><p><b>(d)</b> Allow magnetic response and replace the result by <i>ñ<sup>2</sup>=ε<sub>r</sub>μ<sub>r</sub></i>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-06": {
  "page": 35,
  "why": "<p><b>(a)</b> Distinguish the macroscopic field from the spherical-cavity field.</p><p><b>(b)</b> Insert <i>E<sub>loc</sub>=E+P/(3ε<sub>0</sub>)</i> into <i>P=ε<sub>0</sub>Nα E<sub>loc</sub></i>.</p><p><b>(c)</b> The result is <i>χ=Nα/(1-Nα/3)</i>, not the dilute value.</p><p><b>(d)</b> Explain why a low-symmetry ordered crystal can need another local-field calculation.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-07": {
  "page": 36,
  "why": "<p><b>(a)</b> Combine local-field susceptibility with the plane-wave index relation.</p><p><b>(b)</b> Algebra yields <i>(ñ<sup>2</sup>-1)/(ñ<sup>2</sup>+2)=Nα/3</i>.</p><p><b>(c)</b> The dilute expansion is <i>n ≈ 1+Nα/2</i>.</p><p><b>(d)</b> Expand one order further and estimate when the gas approximation fails.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-08": {
  "page": 37,
  "why": "<p><b>(a)</b> Choose the passive root and separate phase from magnitude in <i>e<sup>ikz</sup></i>.</p><p><b>(b)</b> Derive field decay <i>e<sup>−κω z/c</sup></i>, intensity decay <i>e<sup>−2κω z/c</sup></i>, and <i>β=2κω/c</i>.</p><p><b>(c)</b> The real part advances phase; the imaginary part attenuates amplitude.</p><p><b>(d)</b> Translate the same wave to the lecture's opposite imaginary-index sign.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-09": {
  "page": 38,
  "why": "<p><b>(a)</b> Use <i>ε<sub>r</sub>=ñ<sup>2</sup></i> for negligible magnetic response.</p><p><b>(b)</b> Square the index to obtain <i>ε'<sub>r</sub>=n<sup>2</sup>-κ<sup>2</sup></i> and <i>ε''<sub>r</sub>=2nκ</i>.</p><p><b>(c)</b> Both phase and attenuation data are needed for complete dielectric response.</p><p><b>(d)</b> Invert a complex permittivity and choose the root using passivity.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-10": {
  "page": 39,
  "why": "<p><b>(a)</b> Add their dipole densities at a common local field.</p><p><b>(b)</b> Replace <i>Nα</i> by <i>N<sub>1</sub>α<sub>1</sub>+N<sub>2</sub>α<sub>2</sub></i> in the Lorentz-Lorenz formula.</p><p><b>(c)</b> The index follows from the nonlinear equation rather than arithmetic averaging.</p><p><b>(d)</b> Convert mass fractions and density to number densities before applying the law.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-11": {
  "page": 40,
  "why": "<p><b>(a)</b> Transform index to its Lorentz-Lorenz function and subtract the solvent contribution.</p><p><b>(b)</b> Divide the residual by solute number density to infer molecular polarizability.</p><p><b>(c)</b> Approximate constancy supports the simple model; a trend signals chemistry or structural change.</p><p><b>(d)</b> Propose an uncertainty plot that separates noise from systematic concentration dependence.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-12": {
  "page": 41,
  "why": "<p><b>(a)</b> Solve the relaxation equation and multiply carrier velocity by charge density.</p><p><b>(b)</b> Derive <i>σ(ω)=Ne<sup>2</sup>τ/[m(1-iωτ)]</i> and <i>σ<sub>0</sub>=Ne<sup>2</sup>τ/m</i>.</p><p><b>(c)</b> Low-frequency current is nearly in phase; high-frequency inertia produces lag.</p><p><b>(d)</b> Double the collision rate and predict dc conductivity and crossover rate.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-13": {
  "page": 42,
  "why": "<p><b>(a)</b> Group conduction and displacement currents using the stated time convention.</p><p><b>(b)</b> Derive <i>ε<sub>r</sub>=1+iσ/(ε<sub>0</sub>ω)=1-ω<sub>p</sub><sup>2</sup>/[ω(ω+iγ)]</i>.</p><p><b>(c)</b> The same carriers control dc conduction, optical loss, and screening.</p><p><b>(d)</b> Add a bound-electron background and identify changed limits.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-14": {
  "page": 43,
  "why": "<p><b>(a)</b> Neglect displacement current only after stating the inequalities.</p><p><b>(b)</b> Obtain <i>k<sup>2</sup> ≈ iμ<sub>0</sub>σω</i>, choose <i>k=(1+i)/δ</i>, and find <i>δ</i>.</p><p><b>(c)</b> Phase advance and attenuation occur on the skin-depth scale.</p><p><b>(d)</b> Reverse propagation direction and choose the corresponding decaying branch.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-15": {
  "page": 44,
  "why": "<p><b>(a)</b> Use <i>E(d)/E(0)=e<sup>−d/δ</sup></i> with good-conductor skin depth.</p><p><b>(b)</b> Solve <i>d=δln[E(0)/E(d)]</i> and insert <i>δ=√(2/(μ<sub>0</sub>σω))</i>.</p><p><b>(c)</b> Thickness scales logarithmically with attenuation and inversely with square roots of conductivity and frequency.</p><p><b>(d)</b> Explain why seams, apertures, and finite-thickness reflections can dominate a real shield.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-16": {
  "page": 45,
  "why": "<p><b>(a)</b> Distinguish field amplitude from squared-field intensity.</p><p><b>(b)</b> Amplitude becomes <i>e<sup>−3</sup></i> of its surface value while intensity becomes <i>e<sup>−6</sup></i>.</p><p><b>(c)</b> The factor-of-two exponent separates amplitude and power attenuation.</p><p><b>(d)</b> Describe the approximate depth profile of ohmic heating.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-17": {
  "page": 46,
  "why": "<p><b>(a)</b> Neglect damping only after requiring <i>ωτ&gt;&gt;1</i>.</p><p><b>(b)</b> Reduce the response to <i>ε<sub>r</sub>=1-ω<sub>p</sub><sup>2</sup>/ω<sup>2</sup></i>, with <i>ω<sub>p</sub><sup>2</sup>=Ne<sup>2</sup>/(mε<sub>0</sub>)</i>.</p><p><b>(c)</b> Below plasma frequency the ideal bulk wave is evanescent; far above it free-electron response approaches vacuum.</p><p><b>(d)</b> Increase density fourfold and determine the new threshold.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-18": {
  "page": 47,
  "why": "<p><b>(a)</b> Compare frequency separately with <i>1/τ</i>, <i>σ/ε<sub>0</sub></i>, and <i>ω<sub>p</sub></i>.</p><p><b>(b)</b> The first two ratios test skin-effect assumptions; collision and plasma ratios test the high-frequency limit.</p><p><b>(c)</b> A frequency can exceed the collision rate yet remain below plasma frequency, so high frequency does not guarantee transparency.</p><p><b>(d)</b> Draw a regime map and mark where neither asymptotic formula is reliable.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-19": {
  "page": 48,
  "why": "<p><b>(a)</b> Use boundary conditions and passivity rather than algebra alone.</p><p><b>(b)</b> For entry into positive <i>z</i>, choose <i>Im k≥0</i> under <i>e<sup>i(kz-ω t)</sup></i>.</p><p><b>(c)</b> The selected root decays; the other represents opposite direction or unphysical growth for this boundary problem.</p><p><b>(d)</b> Repeat with the opposite time convention and show that measured attenuation is unchanged.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-20": {
  "page": 49,
  "why": "<p><b>(a)</b> Separate Maxwell equations from the assumed free-carrier constitutive law.</p><p><b>(b)</b> Identify constant <i>τ</i>, local response, one carrier type, and omitted bound resonances as model inputs.</p><p><b>(c)</b> The discrepancy shows incomplete material response, not failed electromagnetism.</p><p><b>(d)</b> Add a Lorentz oscillator background and propose measurements separating carrier and interband contributions.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 }
});
