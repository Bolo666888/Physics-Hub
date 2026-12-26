Feynman.add('1-31', 'lessons', [
 {
  "id": "1",
  "title": "The index of refraction",
  "page": 5,
  "groups": [
   {
    "body": "<p>For a monochromatic plane wave in vacuum, use the real part of</p><span class=\"fl-display\">E_s(z,t)=E_0e^{i\\omega (t-z/c)}</span><p>Here <i>E<sub>0</sub></i> is a complex amplitude, <i>ω</i> is angular frequency, and the vacuum wave number is <i>k<sub>0</sub>=ω/c</i>. In a uniform, transparent, nonmagnetic material with real index <i>n</i>, the corresponding idealized wave is</p><span class=\"fl-display\">E(z,t)=E_0e^{i\\omega (t-nz/c)}</span><p>Surfaces of constant phase obey <i>t-nz/c=constant</i>, so the phase velocity is</p><span class=\"fl-display\">v_{\\mathrm p}=\\frac cn</span><p>This is a statement about motion of a constant phase of a sinusoid. It does not say that every separately identifiable electromagnetic disturbance propagates at that value, and it does not by itself determine how a pulse, signal, or causal front travels.</p><p>At a fixed frequency, the material wave number and wavelength are</p><span class=\"fl-display\">k=nk_0=\\frac{n\\omega }c,\\quad \\lambda =\\frac{2\\pi}k=\\frac{\\lambda _0}n</span><p>The frequency remains the same across a stationary boundary because the total field must satisfy boundary conditions at every instant. A boundary cannot support one time dependence on one side and an unrelated time dependence on the other in a steady state. What changes is spatial phase accumulation, and therefore wavelength.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-31T-06-17.webp\" alt=\"Driven charges reradiate a field whose phase delays the wave · incident field · driven charges · phase-delayed field\"></button><figcaption>A slab adds phase relative to vacuum: equal-frequency wavefronts emerge delayed and with shorter spacing inside.</figcaption></figure>",
    "heading": "What the index describes",
    "major": true
   },
   {
    "body": "<p>Compare a thickness <i>L</i> of material with the same distance in vacuum. The vacuum phase accumulated over the distance is <i>k<sub>0</sub>L</i>; the material phase is <i>nk<sub>0</sub>L</i>. The additional phase lag in the convention above has magnitude</p><span class=\"fl-display\">\\Delta\\phi =(n-1)k_0L=\\frac{\\omega (n-1)L}c</span><p>The equivalent phase-delay time is</p><span class=\"fl-display\">\\Delta t=\\frac{\\Delta\\phi }{\\omega }=\\frac{(n-1)L}c</span><p>This quantity is the extra phase divided by angular frequency. In a nondispersive approximation it also resembles the additional travel time of a narrowband envelope, but in a dispersive material the group delay contains the frequency derivative of <i>n</i>. Calling <i>Δ t</i> a \"phase delay\" keeps the distinction visible.</p><p>For a very thin layer of thickness <i>Δ z</i>, suppose <i>|Δφ|&lt;&lt;1</i>. The field after the layer is</p><span class=\"fl-display\">E=E_se^{-i\\Delta\\phi }\\simeq E_s(1-i\\Delta\\phi )</span><p>The required correction supplied by the matter is therefore</p><span class=\"fl-display\">E_a=E-E_s\\simeq-i\\Delta\\phi  E_s</span><p>The material field is approximately one quarter-cycle behind the source field in this convention. Because it is perpendicular to the source phasor, it mainly changes phase rather than magnitude at first order. The magnitude change appears at second order if there is no damping.</p>",
    "heading": "A slab as an accumulated phase shifter",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A <i>632.8 nm</i> vacuum-wavelength laser crosses a <i>1.50 mm</i> slab with <i>n=1.520</i>. Ignore dispersion over the laser bandwidth. Find the optical phase added relative to vacuum, the number of extra cycles, and the phase-delay time.</p><p><b>Assumptions.</b> The slab is uniform, interfaces are normal to the beam, and reflection is ignored. The quoted index is the real phase index at the laser frequency.</p><p><b>Solution.</b> The slab replaces a vacuum path <span class=\"fl-inline\">L</span> with an optical path <span class=\"fl-inline\">nL</span>. Divide their difference by the vacuum wavelength to count the added cycles.</p><span class=\"fl-display\">\\frac{\\Delta\\phi }{2\\pi}=\\frac{(n-1)L}{\\lambda _0}=\\frac{(0.520)(1.50\\times10^{-3}\\ \\mathrm m)}{632.8\\times10^{-9}\\ \\mathrm m}=1.23\\times10^3</span><p>Use the unrounded cycle count before multiplying by <span class=\"fl-inline\">2\\pi</span>.</p><span class=\"fl-display\">\\Delta\\phi =2\\pi(1.2326\\times10^3)\\simeq7.74\\times10^3\\ \\mathrm{rad}</span><p>One cycle corresponds to time <span class=\"fl-inline\">\\lambda_0/c</span>. Multiplying the extra number of cycles by this period cancels the wavelength and gives the phase delay.</p><span class=\"fl-display\">\\Delta t=\\frac{(0.520)(1.50\\times10^{-3}\\ \\mathrm m)}{2.998\\times10^8\\ \\mathrm{m\\,s^{-1}}}=2.60\\times10^{-12}\\ \\mathrm s</span><p>The vacuum transit time is <span class=\"fl-inline\">L/c\\approx5.00\\ \\mathrm{ps}</span>. An additional <span class=\"fl-inline\">0.520</span> of this time is <span class=\"fl-inline\">2.60\\ \\mathrm{ps}</span>, which already corresponds to more than a thousand optical cycles.</p>",
    "heading": "Worked Example 1 - Phase delay through glass",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> At <span class=\"fl-inline\">\\lambda_0=500\\ \\mathrm{nm}</span>, a dilute gas has <span class=\"fl-inline\">n-1=2.7\\times10^{-4}</span>. Find the greatest thickness for which the additional phase is at most <span class=\"fl-inline\">0.050\\ \\mathrm{rad}</span>.</p><p><b>Solution.</b> Relative to propagation through the same thickness of vacuum, the wave number increases by <span class=\"fl-inline\">2\\pi(n-1)/\\lambda_0</span>. Multiply by the thickness and impose the phase limit at equality.</p><span class=\"fl-display\">\\Delta z_{\\max}=\\frac{\\Delta\\phi \\lambda _0}{2\\pi(n-1)}=\\frac{(0.050)(500\\times10^{-9}\\ \\mathrm m)}{2\\pi(2.7\\times10^{-4})}=1.47\\times10^{-5}\\ \\mathrm m</span><p>This gives <span class=\"fl-inline\">\\Delta z_{\\max}\\approx14.7\\ \\mu\\mathrm m</span>. A full extra cycle would require <span class=\"fl-inline\">\\lambda_0/(n-1)\\approx1.85\\ \\mathrm{mm}</span>. The allowed thickness is only <span class=\"fl-inline\">0.050/(2\\pi)</span> of that value. The relevant measure of thinness here is the <b>extra</b> phase, even though the layer is many vacuum wavelengths thick.</p>",
    "heading": "Worked Example 2 - How thin must a \"thin layer\" be?",
    "kind": "example"
   },
   {
    "body": "<p>The effective transmitted wave is not a replacement for the original field. It is the total:</p><span class=\"fl-display\">E_{\\mathrm{total}}=E_{\\mathrm{source}}+E_{\\mathrm{material}}</span><p>Every driven charge radiates in many directions. In a broad uniform slab, the phases from different transverse positions cancel strongly away from special directions. The coherent forward direction survives and changes the transmitted phase. A backward coherent component produces reflection. The lecture isolates the forward term because it seeks the leading relation between microscopic response and refractive index for a dilute slab.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-31T-09-16.webp\" alt=\"The transmitted field is the incident field plus the material response incident field · material field · transmitted sum · + · =\"></button><figcaption>The source field plus a small quadrature field radiated by matter produces a forward resultant with added phase.</figcaption></figure><p>Neglecting reflection is an approximation about order. For a very thin dilute sheet, the reflected field amplitude is first order in the sheet density, but its intensity is the square of that amplitude and is therefore second order. The interference of the forward material field with the large incident field is first order and must be retained. This order-counting idea will return in the energy argument of Section 31-5.</p><p>The model also neglects a difficult self-consistency problem. An atom is driven not only by the original source but also by fields from all other atoms. In a dilute gas, the source field gives a useful leading approximation. In a dense solid or liquid, the microscopic local field need not equal the macroscopic average field. A simple sum of independent atomic responses can then miss important corrections.</p>",
    "heading": "Superposition and the material field",
    "major": true
   },
   {
    "body": "<p>At a flat stationary interface, the phase variation parallel to the interface must match. Let an incident wave in medium 1 have index <i>n<sub>1</sub></i> and angle <i>θ<sub>1</sub></i> from the normal. Let the transmitted wave in medium 2 have <i>n<sub>2</sub></i> and angle <i>θ<sub>2</sub></i>. The tangential wave-number components are</p><span class=\"fl-display\">k_{1,\\parallel}=\\frac{n_1\\omega }c\\sin \\theta _1,\\quad  k_{2,\\parallel}=\\frac{n_2\\omega }c\\sin \\theta _2</span><p>Equality along the interface gives</p><span class=\"fl-display\">n_1\\sin \\theta _1=n_2\\sin \\theta _2</span><p>This is Snell's law. In the microscopic picture, the phases of the driven charges across the interface determine the direction in which their radiation adds coherently. In the macroscopic picture, tangential phase matching does the same calculation efficiently.</p>",
    "heading": "Refraction from phase continuity",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Light of vacuum wavelength <i>589 nm</i> travels from air, <i>n<sub>1</sub>=1.000</i>, into a transparent liquid with <i>n<sub>2</sub>=1.36</i> at an incident angle <i>40.0°</i>. Find the refracted angle, frequency, and wavelength in the liquid.</p><p><b>Solution.</b> The phase must match along the entire stationary interface. Matching the tangential wave-number components gives <span class=\"fl-inline\">n_1\\sin\\theta_1=n_2\\sin\\theta_2</span>.</p><span class=\"fl-display\">\\sin \\theta _2=\\frac{n_1}{n_2}\\sin 40.0^\\circ =\\frac{1.000}{1.36}(0.6428)=0.4726</span><p>Thus <span class=\"fl-inline\">\\theta_2\\approx28.2^\\circ</span>. Matching the time dependence gives the same frequency on either side.</p><span class=\"fl-display\">f=\\frac c{\\lambda _0}=\\frac{2.998\\times10^8\\ \\mathrm{m\\,s^{-1}}}{589\\times10^{-9}\\ \\mathrm m}=5.09\\times10^{14}\\ \\mathrm{Hz}</span><p>The liquid has phase speed <span class=\"fl-inline\">c/n_2</span>. Dividing by that unchanged frequency gives</p><span class=\"fl-display\">\\lambda _2=\\frac{\\lambda _0}{n_2}=\\frac{589\\ \\mathrm{nm}}{1.36}=433\\ \\mathrm{nm}</span><p>The transmitted wave has a greater wave-number magnitude and the same tangential component. Its direction is therefore closer to the normal and its wavelength is shorter.</p>",
    "heading": "Worked Example 3 - Direction and wavelength at an interface",
    "kind": "example"
   },
   {
    "body": "<p>A student says the frequency of light must drop as it slows in glass because <span class=\"fl-inline\">v_p=f\\lambda</span>. Test that claim for vacuum wavelength <span class=\"fl-inline\">600\\,\\mathrm{nm}</span> and glass index <span class=\"fl-inline\">1.50</span> at a stationary boundary.</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p>The field on either side of a stationary, linear interface oscillates at the driving frequency. With <span class=\"fl-inline\">f=c/\\lambda_0</span> and <span class=\"fl-inline\">v_p=c/n</span>,</p><span class=\"fl-display\">\\lambda=\\frac{v_p}{f}=\\frac{\\lambda_0}{n}=\\frac{600\\,\\mathrm{nm}}{1.50}=400\\,\\mathrm{nm}.</span><p>Both speed and wavelength fall by the same factor. Their ratio stays near <span class=\"fl-inline\">5.00\\times10^{14}\\,\\mathrm{Hz}</span>.</p>"
   },
   {
    "body": "<p>A thin sheet adds a forward-scattered field <span class=\"fl-inline\">i\\epsilon E_0</span> to the incident phasor <span class=\"fl-inline\">E_0</span>, with <span class=\"fl-inline\">\\epsilon</span> real and small. To first order, how do the phase and intensity change?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p>Factor out <span class=\"fl-inline\">E_0</span> and take the argument of the remaining complex number. Its phase is <span class=\"fl-inline\">\\arctan\\epsilon\\simeq\\epsilon</span>. For the intensity, the two first-order terms cancel,</p><span class=\"fl-display\">|1+i\\epsilon|^2=(1+i\\epsilon)(1-i\\epsilon)=1+\\epsilon^2.</span><p>There is no first-order intensity change. The positive quadratic term from this truncated field alone cannot establish a power gain. A second-order calculation also needs the field correction of that order.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The field due to the material",
  "page": 11,
  "groups": [
   {
    "body": "<p>Take an electron of charge <i>q<sub>e</sub></i> and mass <i>m</i>, bound near equilibrium with natural angular frequency <i>ω<sub>0</sub></i>. The sign of <i>q<sub>e</sub></i> may be retained algebraically; the final dilute-index formula contains <i>q<sub>e</sub><sup>2</sup></i>. In the undamped lecture model,</p><span class=\"fl-display\">m(\\ddot x+\\omega_0 ^2x)=q_eE_0e^{i\\omega  t}</span><p>Seek a steady solution <i>x=x<sub>0</sub>e<sup>iω t</sup></i>. Since <span class=\"fl-inline\">\\ddot x=-\\omega^2 x</span>,</p><span class=\"fl-display\">m(\\omega_0 ^2-\\omega ^2)x_0=q_eE_0</span><p>and therefore</p><span class=\"fl-display\">x_0=\\frac{q_eE_0}{m(\\omega_0 ^2-\\omega ^2)}</span><p>Below resonance, <i>ω&lt;ω<sub>0</sub></i>, the displacement relative to the applied force has one sign; above resonance the denominator reverses sign. The electron's negative charge introduces its own sign between displacement and electric field. The induced dipole moment is often the cleaner quantity:</p><span class=\"fl-display\">p=q_ex=\\frac{q_e^2}{m(\\omega_0 ^2-\\omega ^2)}E</span><p>The factor multiplying <i>E</i> is a microscopic polarizability in this idealized one-resonance model.</p><p>At exact resonance the undamped expression diverges. No real material responds with infinite amplitude. Damping, finite observation time, nonlinear response, and quantum structure all prevent that result. A phenomenological damped equation is</p><span class=\"fl-display\">m(\\ddot x+\\gamma \\dot x+\\omega_0 ^2x)=q_eE_0e^{i\\omega  t}</span><p>which gives</p><span class=\"fl-display\">x_0=\\frac{q_eE_0}{m(\\omega_0 ^2-\\omega ^2+i\\gamma \\omega )}</span><p>for the <i>e<sup>iω t</sup></i> convention. The complex denominator contains both phase-shifting and dissipative response.</p>",
    "heading": "The bound electron as a driven oscillator",
    "major": true
   },
   {
    "body": "<p>Let <i>N</i> be the number of responsive electrons per unit volume. In the independent-oscillator approximation, the polarization density is</p><span class=\"fl-display\">P=Np=\\frac{Nq_e^2}{m(\\omega_0 ^2-\\omega ^2)}E</span><p>The electric susceptibility in SI units is defined through <i>P=ε<sub>0</sub>χ<sub>e</sub>E</i>, so</p><span class=\"fl-display\">\\chi_e=\\frac{Nq_e^2}{\\epsilon _0m(\\omega_0 ^2-\\omega ^2)}</span><p>For an isotropic nonmagnetic medium without spatial-dispersion complications,</p><span class=\"fl-display\">n^2=1+\\chi_e</span><p>If <i>|χ<sub>e</sub>|&lt;&lt;1</i>, expand the square root:</p><span class=\"fl-display\">n=\\sqrt{1+\\chi_e}\\simeq1+\\frac{\\chi_e}2</span><p>The dilute result is therefore</p><span class=\"fl-display\">n\\simeq1+\\frac{Nq_e^2}{2\\epsilon _0m(\\omega_0 ^2-\\omega ^2)}</span><p>This is the principal quantitative result of the section. It agrees with matching the coherently forward-radiated field of a thin sheet to the small correction <i>-iΔφ E<sub>s</sub></i>. The sheet derivation gives physical insight: the radiated field is related to the retarded transverse current and hence to the charge velocity. The susceptibility derivation gives a compact modern route to the same dilute limit.</p><p>The factor one half is easy to lose. It comes from translating susceptibility into index: <i>n<sup>2</sup>=1+χ<sub>e</sub></i> and therefore <i>n-1≈χ<sub>e</sub>/2</i>, not <i>χ<sub>e</sub></i>, when the response is weak.</p>",
    "heading": "From one dipole to a polarized sheet",
    "major": true
   },
   {
    "body": "<p>Randomly positioned atoms do not imply random forward phases. In the exact forward direction, extra source-to-atom path and atom-to-detector path changes cancel for a plane incident wave. Their forward fields add coherently. In most other directions, position-dependent phases vary and largely cancel over a wide slab. This directional addition is why a macroscopically smooth transmitted wave emerges from microscopic scattering.</p><p>The charges also radiate backward. At an interface, coherent backward addition creates the reflected wave. The exact field inside a dense medium is determined together with boundary conditions, local fields, and multiple scattering. The simple derivation keeps only what is needed to obtain the leading forward phase for a weak sheet.</p>",
    "heading": "Coherence is doing the macroscopic work",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A gas has responsive-electron density <span class=\"fl-inline\">N=2.50\\times10^{25}\\ \\mathrm{m^{-3}}</span>. Model each electron with resonance <span class=\"fl-inline\">\\omega_0=1.80\\times10^{16}\\ \\mathrm{rad/s}</span>. Estimate <span class=\"fl-inline\">n-1</span> at <span class=\"fl-inline\">\\omega=3.00\\times10^{15}\\ \\mathrm{rad/s}</span>. Use <span class=\"fl-inline\">e=1.602\\times10^{-19}\\ \\mathrm C</span>, <span class=\"fl-inline\">m=9.109\\times10^{-31}\\ \\mathrm{kg}</span> and <span class=\"fl-inline\">\\epsilon_0=8.854\\times10^{-12}\\ \\mathrm{F/m}</span>.</p><p><b>Solution.</b> Neglect damping far from resonance. A displacement phasor <span class=\"fl-inline\">x</span> obeys <span class=\"fl-inline\">m(\\omega_0^2-\\omega^2)x=-eE</span>. Multiplication by the electron charge gives the induced dipole <span class=\"fl-inline\">p=-ex</span>. Both minus signs cancel.</p><span class=\"fl-display\">\\chi_e=\\frac{Np}{\\epsilon_0E}=\\frac{Ne^2}{\\epsilon_0m(\\omega_0^2-\\omega^2)}.</span><p>The frequency difference entering the denominator is</p><span class=\"fl-display\">\\omega_0 ^2-\\omega ^2=(1.80\\times10^{16})^2-(3.00\\times10^{15})^2=3.15\\times10^{32}\\ \\mathrm s^{-2}</span><p>For weak response, <span class=\"fl-inline\">n=\\sqrt{1+\\chi_e}\\approx1+\\chi_e/2</span>. Substitution gives</p><span class=\"fl-display\">n-1=\\frac{(2.50)(1.602)^2}{2(8.854)(9.109)(3.15)}\\times10^{-2}=1.26\\times10^{-4}</span><p>Thus <span class=\"fl-inline\">n\\approx1.000126</span>. The small positive correction is consistent with both the expansion and the choice of a drive below resonance.</p>",
    "heading": "Worked Example 4 - Index from a dilute oscillator gas",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A gas at an optical frequency has <span class=\"fl-inline\">n=1.000280</span> and number density <span class=\"fl-inline\">N=2.70\\times10^{25}\\ \\mathrm{m^{-3}}</span>. Estimate the polarizability <span class=\"fl-inline\">\\alpha_p</span> defined by <span class=\"fl-inline\">p=\\alpha_p E</span>.</p><p><b>Solution.</b> Assume a dilute gas with negligible magnetic response and local-field correction. The dipoles give <span class=\"fl-inline\">P=N\\alpha_pE</span> while the macroscopic response is <span class=\"fl-inline\">P=\\epsilon_0\\chi_e E</span>. Equating them eliminates the applied field. In this limit <span class=\"fl-inline\">\\chi_e=n^2-1=(n-1)(n+1)\\approx2(n-1)</span>, so</p><span class=\"fl-display\">\\alpha _p\\simeq\\frac{2\\epsilon _0(n-1)}N</span><p>Insert the measured excess <span class=\"fl-inline\">n-1=2.80\\times10^{-4}</span> and the number density.</p><span class=\"fl-display\">\\alpha _p=\\frac{2(8.854\\times10^{-12})(2.80\\times10^{-4})}{2.70\\times10^{25}}=1.84\\times10^{-40}\\ \\mathrm{C\\,m^2\\,V^{-1}}</span><p>Multiplying by <span class=\"fl-inline\">N/\\epsilon_0</span> recovers <span class=\"fl-inline\">\\chi_e\\approx5.60\\times10^{-4}</span>. Polarizability is the moment per field <b>per particle</b>, whereas susceptibility describes the material at its specified density.</p>",
    "heading": "Worked Example 5 - Recovering microscopic polarizability",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> In the undamped dilute one-resonance model, compare <span class=\"fl-inline\">n-1</span> at <span class=\"fl-inline\">\\omega=0.80\\omega_0</span> and <span class=\"fl-inline\">\\omega=1.20\\omega_0</span>. Keep <span class=\"fl-inline\">K=Nq_e^2/(2\\epsilon_0m\\omega_0^2)</span> fixed.</p><p><b>Solution.</b> Divide the oscillator denominator by <span class=\"fl-inline\">\\omega_0^2</span>. In the weak-response limit <span class=\"fl-inline\">n-1\\simeq K/[1-(\\omega/\\omega_0)^2]</span>. Below resonance this gives</p><span class=\"fl-display\">(n-1)_{0.80}=\\frac K{1-0.80^2}=\\frac K{0.36}=2.78K</span><p>Above resonance the inertial term is larger than the restoring term.</p><span class=\"fl-display\">(n-1)_{1.20}=\\frac K{1-1.20^2}=\\frac K{-0.44}=-2.27K</span><p>The sign reversal arises from the change in phase of the induced dipole. The magnitudes differ even though the two frequencies are equally far from resonance, because the denominator involves squared frequencies. A phase speed greater than <span class=\"fl-inline\">c</span> above resonance does not determine the speed of a signal.</p>",
    "heading": "Worked Example 6 - Sign change above resonance",
    "kind": "example"
   },
   {
    "body": "<p>It is useful to say \"bound oscillator\" while remembering four limitations.</p><p>First, an atom is quantum mechanical. It has stationary states and transition frequencies, not a tiny classical planet attached to a literal spring. Linear quantum response nevertheless has resonant denominators resembling the oscillator formula. Transition strengths appear as oscillator strengths.</p><p>Second, a real substance has many resonances. A schematic susceptibility is a sum,</p><span class=\"fl-display\">\\chi_e(\\omega )=\\frac{q_e^2}{\\epsilon _0m}\\sum_k\\frac{N_kf_k}{\\omega _k^2-\\omega ^2+i\\gamma _k\\omega }</span><p>where <i>f<sub>k</sub></i> represents a transition's effective strength. The exact constants and sign convention must be defined consistently.</p><p>Third, microscopic constituents in a dense material feel a local field modified by their neighbors. Simply multiplying a free-atom polarizability by number density can be quantitatively wrong.</p><p>Fourth, the linear model assumes the induced response is proportional to field. Very intense fields can produce nonlinear polarization, harmonics, saturation, ionization, or damage.</p>",
    "heading": "What the classical model means, and what it does not",
    "major": true
   },
   {
    "body": "<p>A dilute gas has <span class=\"fl-inline\">n=1.00030</span> far from resonance. If its number density doubles without changing the molecular response, what index does the first-order model predict?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p>At fixed frequency, <span class=\"fl-inline\">n-1</span> is proportional to the number density in this limit. Double the excess above vacuum,</p><span class=\"fl-display\">n'=1+2(1.00030-1)=1.00060.</span><p>Doubling the whole index would double the vacuum contribution as well. Local-field and interaction effects can change the relation at high density.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Dispersion",
  "page": 15,
  "groups": [
   {
    "body": "<p>The oscillator expression contains the driving frequency:</p><span class=\"fl-display\">n(\\omega )-1\\simeq\\frac{Nq_e^2}{2\\epsilon _0m(\\omega_0 ^2-\\omega ^2)}</span><p>Therefore a material cannot generally have one exact index for all colors. Well below a strong ultraviolet resonance, increasing <i>ω</i> decreases the positive denominator. The index then increases as frequency increases. Blue light has a higher frequency than red light, so the model predicts a larger index for blue. This is <b>normal dispersion</b> and is the reason an ordinary prism spreads white light with blue bent more strongly than red.</p><p>Near a resonance, damping cannot be ignored. The real part of the response bends rapidly, while the imaginary part becomes large. On part of the resonance curve the real index can decrease as frequency increases. That interval is called <b>anomalous dispersion</b>. The name does not mean the behavior violates a law; it means the slope is opposite to the common transparent-region trend.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-31T-16-16.webp\" alt=\"Refractive index varies rapidly near a material resonance · angular frequency omega · refractive index n · resonance · normal dispersion\"></button><figcaption>A resonance bends the real index from normal to anomalous dispersion; damping smooths the undamped divergence.</figcaption></figure><p>The divergence of the undamped expression at <i>ω=ω<sub>0</sub></i> is a diagnostic. It tells us that a neglected effect has become leading. Adding damping replaces the real zero denominator with a complex one. In quantum matter, discrete transitions, finite lifetimes, collisions, inhomogeneous broadening, and selection rules shape the actual spectrum.</p>",
    "heading": "Why index depends on frequency",
    "major": true
   },
   {
    "body": "<p>Real materials have many electronic, vibrational, and rotational resonances. A useful schematic response is</p><span class=\"fl-display\">n(\\omega )-1\\simeq\\frac{q_e^2}{2\\epsilon _0m}\\sum_k\\frac{N_kf_k}{\\omega _k^2-\\omega ^2+i\\gamma _k\\omega }</span><p>Between resonances, the imaginary parts may be small and the medium can be transparent. Yet distant resonances still influence the real index. This explains why a visible-transparent material can have visible dispersion even when its strongest absorption lies in the ultraviolet or infrared.</p><p>The real and imaginary parts of a causal response are not independent decorations. Causality connects them through dispersion relations. Qualitatively, a strong absorption feature must be accompanied by a characteristic change in phase response. A complete mathematical treatment belongs later, but the oscillator model already displays the connection.</p>",
    "heading": "Multiple resonances and transparent windows",
    "major": true
   },
   {
    "body": "<p>For a real weakly absorbing index, the phase velocity is</p><span class=\"fl-display\">v_{\\mathrm p}=\\frac{\\omega }k=\\frac c{n(\\omega )}</span><p>A narrow wave packet consists of frequencies clustered around <i>ω<sub>c</sub></i>. Its envelope moves approximately at the group velocity</p><span class=\"fl-display\">v_{\\mathrm g}=\\left(\\frac{dk}{d\\omega }\\right)^{-1}=\\frac c{n+\\omega \\,dn/d\\omega }</span><p>The denominator <i>n<sub>g</sub>=n+ω dn/dω</i> is called the group index. In a normally dispersive transparent region, <i>dn/dω&gt;0</i>, so the group velocity can be smaller than the phase velocity. In a strongly dispersive or absorbing region, an envelope can reshape, and a simple group-velocity interpretation can fail. The arrival of a genuinely new causal disturbance depends on the high-frequency response and does not outrun the vacuum causal limit.</p><p>The one-resonance model above resonance can produce <i>n&lt;1</i>, hence <i>v<sub>p</sub>&gt;c</i>. A phase crest carries no uniquely new message: an infinite sinusoid looks the same from cycle to cycle. Creating a signal requires modulation and therefore a range of frequencies. Their different phase shifts determine pulse motion and reshaping. There is no conflict with relativity.</p>",
    "heading": "Phase velocity, group velocity, and a causal front",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A beam enters one prism face from air at <span class=\"fl-inline\">45.0^\\circ</span>. The indices at two wavelengths are <span class=\"fl-inline\">n_R=1.510</span> and <span class=\"fl-inline\">n_B=1.525</span>. Find the two refracted angles and their angular separation at this face.</p><p><b>Solution.</b> Match the tangential component of the wave vector separately for each color. The common factor <span class=\"fl-inline\">2\\pi/\\lambda_0</span> cancels across the interface for each wavelength. For red,</p><span class=\"fl-display\">\\sin \\theta _R=\\frac{\\sin 45.0^\\circ }{1.510}=0.4683,\\quad \\theta _R=27.92^\\circ</span><p>For blue the larger index divides the same incident sine.</p><span class=\"fl-display\">\\sin \\theta _B=\\frac{\\sin 45.0^\\circ }{1.525}=0.4637,\\quad \\theta _B=27.62^\\circ</span><p>Subtracting before rounding gives <span class=\"fl-inline\">\\theta_R-\\theta_B\\approx0.298^\\circ</span>, about <span class=\"fl-inline\">0.30^\\circ</span>. Both rays bend toward the normal, with blue closer to it. The final separation after both faces of a prism also depends on its apex angle.</p>",
    "heading": "Worked Example 7 - Prism color separation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> At a carrier frequency a transparent material has <span class=\"fl-inline\">n=1.60</span> and <span class=\"fl-inline\">\\omega\\,dn/d\\omega=0.08</span>. Find the phase speed and group speed.</p><p><b>Solution.</b> A fixed phase satisfies <span class=\"fl-inline\">kx-\\omega t=\\text{constant}</span>. The crest speed is <span class=\"fl-inline\">\\omega/k</span> with <span class=\"fl-inline\">k=n(\\omega)\\omega/c</span>, giving</p><span class=\"fl-display\">v_{\\mathrm p}=\\frac c{1.60}=0.625c=1.87\\times10^8\\ \\mathrm{m\\,s^{-1}}</span><p>For a narrow packet, differentiate <span class=\"fl-inline\">k</span> using the product rule. The reciprocal group speed is</p><span class=\"fl-display\">\\frac1{v_{\\rm g}}=\\frac{dk}{d\\omega}=\\frac1c\\left(n+\\omega\\frac{dn}{d\\omega}\\right).</span><p>Thus</p><span class=\"fl-display\">v_{\\mathrm g}=\\frac c{1.60+0.08}=0.595c=1.78\\times10^8\\ \\mathrm{m\\,s^{-1}}</span><p>The positive derivative increases the group index. The narrowband envelope moves more slowly than a phase crest in this case.</p>",
    "heading": "Worked Example 8 - Phase and group speed",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Set <span class=\"fl-inline\">\\omega_0=0</span> in the lossless oscillator model. Express the high-frequency index in terms of <span class=\"fl-inline\">\\omega_p^2=Nq_e^2/(\\epsilon_0m)</span> and evaluate it at <span class=\"fl-inline\">\\omega=5\\omega_p</span>.</p><p><b>Solution.</b> Removing the restoring term leaves <span class=\"fl-inline\">\\chi_e=-\\omega_p^2/\\omega^2</span>. Expanding <span class=\"fl-inline\">\\sqrt{1+\\chi_e}</span> to first order in the small susceptibility gives</p><span class=\"fl-display\">n-1\\simeq-\\frac{\\omega _p^2}{2\\omega ^2}</span><p>At <span class=\"fl-inline\">\\omega=5\\omega_p</span> the expansion parameter has magnitude <span class=\"fl-inline\">1/25</span>.</p><span class=\"fl-display\">n-1\\simeq-\\frac1{2(25)}=-0.020,\\quad  n\\simeq0.980</span><p>The exact positive branch in this ideal plasma gives</p><span class=\"fl-display\">n=\\sqrt{1-\\frac{\\omega _p^2}{\\omega ^2}}=\\sqrt{0.96}=0.980</span><p>Before rounding, <span class=\"fl-inline\">\\sqrt{0.96}\\approx0.979796</span>. The difference from <span class=\"fl-inline\">0.980</span> agrees with the next expansion term <span class=\"fl-inline\">-(0.04)^2/8=-0.0002</span>. The exact dispersion relation <span class=\"fl-inline\">\\omega^2=\\omega_p^2+c^2k^2</span> gives <span class=\"fl-inline\">v_{\\rm g}=c^2k/\\omega=cn&lt;c</span>, even though the phase speed <span class=\"fl-inline\">c/n</span> exceeds <span class=\"fl-inline\">c</span>.</p>",
    "heading": "Worked Example 9 - A free-electron limit",
    "kind": "example"
   },
   {
    "body": "<p>Does a transparent material need an absorption resonance inside the visible band in order to disperse visible light?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> No. Resonances outside the visible band still contribute frequency-dependent real response in the visible window. A nearby ultraviolet resonance commonly makes visible <i>n</i> rise toward blue even if visible absorption is weak.</p>"
   },
   {
    "body": "<p>A calculation gives a real index <span class=\"fl-inline\">n=0.97</span> at one frequency. What phase speed does that imply, and has relativity been disproved?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p>The phase speed is <span class=\"fl-inline\">v_p=c/n\\approx1.031c</span>. This is the speed of a crest in a monochromatic wave. A crest in an established pattern does not mark the arrival of new information.</p><p>Even the group speed in a transparent dispersive window requires the variation of the index with frequency,</p><span class=\"fl-display\">v_g=\\frac{c}{n+\\omega\\,dn/d\\omega}.</span><p>A single index value cannot give this derivative. The speed of a new signal front depends on the causal response over the spectrum and remains subject to the relativistic limit.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Absorption",
  "page": 19,
  "groups": [
   {
    "body": "<p>Loss means that the material response is not exactly in quadrature with the forward source correction. The same radiated field that changes phase can also interfere destructively with the forward wave while energy is transferred to material degrees of freedom.</p><p>Signs for complex index depend on the chosen time and propagation convention. This text follows the convention used above:</p><span class=\"fl-display\">E(z,t)=E_0e^{i\\omega (t-nz/c)},\\quad  n=n'-in'',\\quad  n''&gt;0</span><p>Substitution gives</p><span class=\"fl-display\">E(z,t)=E_0e^{-\\omega  n''z/c}e^{i\\omega (t-n'z/c)}</span><p>Thus the <b>amplitude</b> decreases as</p><span class=\"fl-display\">|E(z)|=|E_0|e^{-\\omega  n''z/c}</span><p>Intensity is proportional to squared amplitude, so</p><span class=\"fl-display\">I(z)=I_0e^{-2\\omega  n''z/c}=I_0e^{-\\alpha _{\\mathrm{abs}}z},\\quad \\alpha _{\\mathrm{abs}}=\\frac{2\\omega  n''}c</span><p>A book using <i>e<sup>−iω t</sup></i> may define the sign of the imaginary index oppositely. The physics is the same if the exponent, complex index, and passivity condition are all handled consistently.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-31T-20-15.webp\" alt=\"Absorption and dispersion are paired signatures of resonant response · absorption · dispersion · frequency\"></button><figcaption>Near resonance the imaginary response peaks while the real index bends rapidly, linking absorption with dispersion.</figcaption></figure>",
    "heading": "The complex index and a declared convention",
    "major": true
   },
   {
    "body": "<p>For the damped oscillator, the velocity is not arranged so that the time-averaged work always vanishes. The field does positive average work on the charge. That ordered oscillatory energy is transferred through the damping mechanism to collisions, lattice vibrations, internal excitations, radiation into other modes, or other reservoirs represented by the model.</p><p>Far from resonance, the response can be mostly reactive: energy moves into and out of the oscillator during each cycle with little net loss. Near resonance, the response amplitude and dissipative component can be large. This is why absorption lines occur near material resonances and why the undamped divergence cannot describe the physical region.</p><p>Spectroscopy turns absorption into information. Atoms and molecules possess characteristic transition frequencies. When light from a hot source passes through cooler matter, frequencies absorbed more strongly appear as dark spectral lines. Such patterns identify elements and conditions in the Sun, stars, gases, plasmas, and laboratory samples. The oscillator picture supplies the qualitative logic even though accurate line strengths and shapes require quantum mechanics.</p>",
    "heading": "Damping converts coherent work into heat or excitation",
    "major": true
   },
   {
    "body": "<p>If amplitude obeys <i>E=E<sub>0</sub>e<sup>−β z</sup></i>, then intensity obeys <i>I=I<sub>0</sub>e<sup>−2β z</sup></i>. Here</p><span class=\"fl-display\">\\beta =\\frac{\\omega  n''}c,\\quad \\alpha _{\\mathrm{abs}}=2\\beta</span><p>The amplitude attenuation length is <i>1/β</i>, while the intensity attenuation length is <i>1/α<sub>abs</sub></i>. The half-intensity thickness is</p><span class=\"fl-display\">z_{1/2}=\\frac{\\ln2}{\\alpha _{\\mathrm{abs}}}</span><p>Confusing amplitude and intensity exponents produces a factor-of-two error. Likewise, decibels use a logarithmic convention and should not be inserted into an exponential formula without conversion.</p>",
    "heading": "Three attenuation quantities that must not be confused",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> At <i>λ<sub>0</sub>=600 nm</i>, a weakly absorbing material has <i>n''=1.20×10<sup>−5</sup></i> in the convention above. Find the intensity absorption coefficient and the intensity transmitted through <i>2.00 mm</i>, neglecting interface reflection.</p><p><b>Calculation.</b> Since <i>ω/c=2π/λ<sub>0</sub></i>,</p><span class=\"fl-display\">\\alpha _{\\mathrm{abs}}=\\frac{4\\pi n''}{\\lambda _0}=\\frac{4\\pi(1.20\\times10^{-5})}{600\\times10^{-9}\\ \\mathrm m}=2.51\\times10^2\\ \\mathrm m^{-1}</span><p>Then</p><span class=\"fl-display\">\\frac I{I_0}=e^{-\\alpha _{\\mathrm{abs}}L}=e^{-(251.33\\ \\mathrm m^{-1})(2.00\\times10^{-3}\\ \\mathrm m)}\\approx  e^{-0.503}\\approx 0.605</span><p><b>Interpretation.</b> About <i>60.5%</i> of the incident intensity remains after bulk absorption alone.</p><p><b>Reasonableness check.</b> The optical thickness is about one half, so transmission should be near <i>e<sup>−1/2</sup>≈0.607</i>.</p>",
    "heading": "Worked Example 10 - From imaginary index to transmission",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A medium has intensity absorption coefficient <i>80.0 m<sup>−1</sup></i>. Find its half-intensity depth and the field-amplitude ratio at that depth.</p><p><b>Solution.</b> Write <span class=\"fl-inline\">I(z)/I_0=e^{-\\alpha z}</span>. At half intensity, taking logarithms gives <span class=\"fl-inline\">-\\alpha z=-\\ln2</span>. Thus</p><span class=\"fl-display\">z_{1/2}=\\frac{\\ln2}{80.0\\ \\mathrm m^{-1}}=8.66\\times10^{-3}\\ \\mathrm m</span><p>In the same medium, irradiance scales as the squared field amplitude. Take the square root of the intensity transmission to get</p><span class=\"fl-display\">\\frac{|E|}{|E_0|}=\\sqrt{\\frac12}=0.707</span><p>Equivalently, the field magnitude has attenuation constant <span class=\"fl-inline\">\\alpha/2=40.0\\ \\mathrm{m^{-1}}</span>. Reaching half the field therefore takes twice this depth.</p>",
    "heading": "Worked Example 11 - Half-intensity depth and amplitude",
    "kind": "example"
   },
   {
    "body": "<p>A passive sample is described with <i>e<sup>iω(t-nz/c)</sup></i>. Which sign of the imaginary part gives decay?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> Write <i>n=n'-in''</i> with <i>n''&gt;0</i>. Then the spatial factor contains <i>e<sup>−ω n''z/c</sup></i>. Memorizing \"positive imaginary part means loss\" without declaring the time convention is unsafe.</p>"
   },
   {
    "heading": "Worked Example 11A · Removing a common surface loss",
    "kind": "example",
    "body": "<p>A <span class=\"fl-inline\">5.00\\ \\mathrm{mm}</span> slab transmits <span class=\"fl-inline\">60.0\\%</span> of the incident intensity. A <span class=\"fl-inline\">15.0\\ \\mathrm{mm}</span> slab of the same material with the same surface finish transmits <span class=\"fl-inline\">30.0\\%</span>. Estimate the bulk absorption coefficient and the transmission factor for the two surfaces together. Neglect multiple reflections and scattering.</p><p><b>Solution.</b> Write <span class=\"fl-inline\">T(L)=A e^{-\\alpha L}</span>, where <span class=\"fl-inline\">A</span> accounts for the common pair of surfaces. Divide the readings to remove <span class=\"fl-inline\">A</span>.</p><span class=\"fl-display\">\\frac{0.300}{0.600}=e^{-\\alpha(0.0100\\ \\mathrm m)},</span><span class=\"fl-display\">\\alpha=\\frac{\\ln 2}{0.0100\\ \\mathrm m}\\approx69.3\\ \\mathrm{m^{-1}}.</span><p>Substitution into the first reading gives <span class=\"fl-inline\">A=0.600\\,e^{\\alpha(0.00500\\ \\mathrm m)}\\approx0.849</span>. With a single reading it would be impossible to separate these two loss mechanisms.</p>"
   },
   {
    "heading": "Self-check · A third thickness",
    "kind": "check",
    "body": "<p>In the same two-surface model, what intensity transmission would you predict for a single <span class=\"fl-inline\">25.0\\ \\mathrm{mm}</span> slab? Why could a stack of five <span class=\"fl-inline\">5.00\\ \\mathrm{mm}</span> plates give a different result?</p>",
    "answer": "<p>The <span class=\"fl-inline\">15.0\\,\\mathrm{mm}</span> slab transmits <span class=\"fl-inline\">30.0\\%</span>. Adding another <span class=\"fl-inline\">10.0\\,\\mathrm{mm}</span> of material with the same two outer surfaces halves this reading. For five separated plates the surface loss recurs at every plate. Neglect reflected return paths and multiply intensities by the appropriate transmission factors,</p><span class=\"fl-display\">T_{\\rm slab}=0.300(0.500)=0.150,\\qquad T_{\\rm stack}=0.600^5\\approx0.0778.</span><p>The same bulk thickness gives <span class=\"fl-inline\">15.0\\%</span> and <span class=\"fl-inline\">7.78\\%</span> transmission. Joining the plates into one homogeneous slab eliminates four pairs of interfaces.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Energy carried by the electric wave",
  "page": 22,
  "groups": [
   {
    "body": "<p>A plane wave strikes a thin, dilute sheet at normal incidence in vacuum. At the sheet let <span class=\"fl-inline\">E_s</span> be the electric field present without the sheet, and <span class=\"fl-inline\">E_a</span> the additional forward field radiated by the induced current. Use one common linear polarization and real, time-dependent fields. In transmission,</p><span class=\"fl-display\">\\mathbf E_t=\\mathbf E_s+\\mathbf E_a</span><p>Suppose the average energy flux has the form</p><span class=\"fl-display\">I=\\alpha _E\\langle E^2\\rangle</span><p>where <span class=\"fl-inline\">\\alpha_E</span> is unknown and the brackets denote a time average. Expand the square <b>after</b> adding the fields.</p><span class=\"fl-display\">I_t=\\alpha _E\\langle(E_s+E_a)^2\\rangle=\\alpha _E\\langle E_s^2\\rangle+2\\alpha _E\\langle E_sE_a\\rangle+\\alpha _E\\langle E_a^2\\rangle</span><p>If <span class=\"fl-inline\">E_a</span> is proportional to the surface number density <span class=\"fl-inline\">N\\Delta z</span>, the cross term is first order in that density. The last term and the reflected intensity are both second order. Thus the first-order forward loss is <span class=\"fl-inline\">-2\\alpha_E\\langle E_s E_a\\rangle</span>.</p><p><b>Work on the charges.</b> Each charge <span class=\"fl-inline\">q_e</span> moving at velocity <span class=\"fl-inline\">v</span> along the polarization receives power <span class=\"fl-inline\">q_e E_s v</span> to leading order. Multiply by the number of charges per area.</p><span class=\"fl-display\">\\frac{P_{\\mathrm{matter}}}A=N\\Delta z\\langle q_eE_sv\\rangle</span><p>This is <span class=\"fl-inline\">\\langle E_s K\\rangle</span> for the signed sheet current <span class=\"fl-inline\">K=Nq_e v\\Delta z</span>. To first order energy conservation requires</p><span class=\"fl-display\">I_s-I_t=\\frac{P_{\\mathrm{matter}}}A</span><p><b>Matching the two descriptions.</b> The same current radiates equal electric fields into the two half-spaces. The magnetic fields of those waves have opposite signs because the propagation directions are opposite. For a sheet normal along <span class=\"fl-inline\">z</span> and a current along <span class=\"fl-inline\">x</span>, the jump in <span class=\"fl-inline\">H_y</span> is <span class=\"fl-inline\">-K</span>. With vacuum impedance <span class=\"fl-inline\">Z_0=1/(\\epsilon_0c)</span>, this gives</p><span class=\"fl-display\">\\frac{2 E_a}{Z_0}=-K,\\qquad E_a=-\\frac{K}{2\\epsilon_0c}.</span><p>The two factors of two cancel when we substitute the radiation field into the interference term.</p><span class=\"fl-display\">I_s-I_t\\simeq\\frac{\\alpha_E}{\\epsilon_0c}\\langle E_s K\\rangle.</span><p>Choose a sheet with nonzero average work so that this comparison determines the coefficient. Equating the loss to <span class=\"fl-inline\">\\langle E_s K\\rangle</span> fixes</p><span class=\"fl-display\">\\alpha _E=\\epsilon _0c</span><p>The coefficient is a property of the plane wave in vacuum, independent of the sheet used to measure the work. Hence</p><span class=\"fl-display\">\\langle S\\rangle=\\epsilon _0c\\langle E^2\\rangle</span><p>For <span class=\"fl-inline\">E(t)=E_0\\cos\\omega t</span> with peak field <span class=\"fl-inline\">E_0</span>, the time average of the cosine squared is one half.</p><span class=\"fl-display\">\\langle S\\rangle=\\frac12\\epsilon _0cE_0^2</span><p>Using <span class=\"fl-inline\">E_{\\rm rms}=E_0/\\sqrt2</span> gives</p><span class=\"fl-display\">\\langle S\\rangle=\\epsilon _0cE_{\\mathrm{rms}}^2</span><p>This agrees with <span class=\"fl-inline\">\\mathbf S=\\mathbf E\\times\\mathbf B/\\mu_0</span> and <span class=\"fl-inline\">B=E/c</span> for a plane wave in vacuum.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-31T-23-18.webp\" alt=\"Field energy crossing an area defines intensity · E · B · area A · energy/time = I A\"></button><figcaption>A thin driven sheet removes forward energy through an interference cross term equal to work done on its charges.</figcaption></figure>",
    "heading": "A thin-sheet energy balance",
    "major": true
   },
   {
    "body": "<p>If a small field <span class=\"fl-inline\">\\delta A</span> with a fixed phase is added to a larger field <span class=\"fl-inline\">A_0</span>, the intensity change contains two terms.</p><span class=\"fl-display\">|A_0+\\delta A|^2-|A_0|^2=2\\operatorname{Re}(A_0^*\\delta A)+|\\delta A|^2.</span><p>A small field opposite in phase to the incident wave can therefore remove much more energy from the forward beam than its own isolated intensity suggests. The same charges receive work from the incident field. When the perturbation is in quadrature instead, the first term vanishes. A lossless sheet can change phase to first order without removing average power to that order. To evaluate the smaller change in transmission one must then include the reflected power and all terms of the same order.</p>",
    "heading": "Why the cross term matters",
    "major": true
   },
   {
    "body": "<p>The units of <i>ε<sub>0</sub>cE<sup>2</sup></i> are</p><span class=\"fl-display\">\\left(\\frac{\\mathrm C}{\\mathrm{V\\,m}}\\right)\\left(\\frac{\\mathrm m}{\\mathrm s}\\right)\\left(\\frac{\\mathrm V}{\\mathrm m}\\right)^2=\\frac{\\mathrm J}{\\mathrm{s\\,m^2}}=\\mathrm{W\\,m^{-2}}</span><p>Using the vacuum impedance <i>Z<sub>0</sub>=√(μ<sub>0</sub>/ε<sub>0</sub>)=μ<sub>0</sub>c</i>,</p><span class=\"fl-display\">\\langle S\\rangle=\\frac{E_{\\mathrm{rms}}^2}{Z_0}=Z_0H_{\\mathrm{rms}}^2</span><p>Inside a simple lossless dielectric, the relation between intensity and field changes with material parameters. The boxed formula above is the vacuum plane-wave expression derived in the chapter's setting. Applying it unchanged to arbitrary anisotropic, magnetic, dispersive, or lossy media can be wrong.</p>",
    "heading": "Units and alternate forms",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A monochromatic plane wave in vacuum has average irradiance <i>I=1000 W m<sup>−2</sup></i>. Find its rms and peak electric fields.</p><p><b>Solution.</b> At each instant the magnetic field of this vacuum plane wave has magnitude <span class=\"fl-inline\">|B|=|E|/c</span>, so averaging the Poynting flux gives <span class=\"fl-inline\">I=\\epsilon_0 c\\langle E^2\\rangle</span>. Since <span class=\"fl-inline\">E_{\\rm rms}^2=\\langle E^2\\rangle</span>, the positive square root yields</p><span class=\"fl-display\">E_{\\mathrm{rms}}=\\sqrt{\\frac I{\\epsilon _0c}}=\\sqrt{\\frac{1000}{(8.854\\times10^{-12})(2.998\\times10^8)}}=614\\ \\mathrm{V\\,m^{-1}}</span><p>For a sinusoid the average squared cosine is <span class=\"fl-inline\">1/2</span>. Converting the rms field to the peak value therefore requires a factor of <span class=\"fl-inline\">\\sqrt2</span>.</p><span class=\"fl-display\">E_0=\\sqrt2E_{\\mathrm{rms}}=868\\ \\mathrm{V\\,m^{-1}}</span><p>Using the vacuum impedance <span class=\"fl-inline\">Z_0\\approx377\\ \\Omega</span> gives the same result, <span class=\"fl-inline\">E_{\\rm rms}=\\sqrt{IZ_0}\\approx614\\ \\mathrm{V/m}</span>. An electric field in volts per meter is a local quantity. A voltage measurement would also require a specified path and measurement geometry.</p>",
    "heading": "Worked Example 12 - Field amplitude from irradiance",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A <i>4.00 cm<sup>2</sup></i> beam of incident intensity <i>600 W m<sup>−2</sup></i> passes through a nonreflecting slab with <i>α<sub>abs</sub>=35.0 m<sup>−1</sup></i> and thickness <i>1.00 cm</i>. Find transmitted and absorbed powers.</p><p><b>Calculation.</b> The area is <i>A=4.00×10<sup>−4</sup> m<sup>2</sup></i>, so</p><span class=\"fl-display\">P_{\\mathrm{in}}=IA=(600)(4.00\\times10^{-4})=0.240\\ \\mathrm W</span><p>Transmission is</p><span class=\"fl-display\">T=e^{-\\alpha _{\\mathrm{abs}}L}=e^{-(35.0)(0.0100)}=e^{-0.350}=0.705</span><p>Thus</p><span class=\"fl-display\">P_{\\mathrm{out}}=(0.705)(0.240\\ \\mathrm W)=0.169\\ \\mathrm W</span><span class=\"fl-display\">P_{\\mathrm{abs}}=(0.240\\ \\mathrm W)(1-e^{-0.350})\\approx 0.0709\\ \\mathrm W</span><p><b>Interpretation.</b> With reflection excluded, the missing forward power becomes material energy.</p><p><b>Reasonableness check.</b> The absorbed fraction <i>1-e<sup>−0.35</sup>≈0.2953</i>, so the material receives <i>0.2953(0.240 W)≈0.0709 W</i>. Keeping an extra digit until after the subtraction avoids a rounding error in the absorbed power.</p>",
    "heading": "Worked Example 13 - Absorbed power in a slab",
    "kind": "example"
   },
   {
    "body": "<p>Why may the energy balance retain <span class=\"fl-inline\">2E_sE_a</span> while dropping <span class=\"fl-inline\">E_a^2</span>? What changes if the fields are in quadrature?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> If the added field amplitude is of order <span class=\"fl-inline\">\\varepsilon</span> relative to the incident amplitude, the interference contribution is generally first order in <span class=\"fl-inline\">\\varepsilon</span> while the added intensity is second order. For two sinusoids a quarter-cycle apart, <span class=\"fl-inline\">\\langle E_sE_a\\rangle=0</span>. The first-order prediction is then zero net loss. It cannot determine what happens at second order.</p>"
   },
   {
    "heading": "Worked example 13A - How much can a resistive sheet absorb?",
    "kind": "example",
    "body": "<p>A free-standing, electrically thin sheet in vacuum is illuminated from one side at normal incidence. Let its real surface conductance be <span class=\"fl-inline\">G</span> and take <span class=\"fl-inline\">K=GE_t</span>. What fractions are reflected, transmitted and absorbed if <span class=\"fl-inline\">Z_0G=2</span>?</p><p><b>Solution.</b> At the sheet the total tangential field is continuous. Include the field of the current itself in the driving field, so <span class=\"fl-inline\">E_t=E_s-Z_0GE_t/2</span>. Write <span class=\"fl-inline\">g=Z_0G/2</span>. The transmitted and reflected <b>amplitude</b> ratios are</p><span class=\"fl-display\">t=\\frac{1}{1+g},\\qquad r=t-1=-\\frac{g}{1+g}.</span><p>Both waves propagate in vacuum, so the corresponding power fractions are their squared magnitudes. Here <span class=\"fl-inline\">g=1</span> and <span class=\"fl-inline\">t=1/2</span>, <span class=\"fl-inline\">r=-1/2</span>. Each traveling wave carries away one quarter of the incoming power, leaving one half in the sheet.</p><span class=\"fl-display\">\\frac{G E_{t,\\rm rms}^2}{E_{s,\\rm rms}^2/Z_0}=Z_0G|t|^2=\\frac12.</span><p>This exact sheet calculation keeps the reflected intensity. The first-order dilute approximation would be unreliable at this conductance.</p>"
   },
   {
    "heading": "Self-check · Can a better conductor absorb more?",
    "kind": "check",
    "body": "<p>For this one-sided experiment the absorbed fraction is <span class=\"fl-inline\">A(g)=2g/(1+g)^2</span> with <span class=\"fl-inline\">g\\ge0</span>. Show that no conductance absorbs more than one half. Where does the incident power go when <span class=\"fl-inline\">g</span> is very large?</p>",
    "answer": "<p>Use the square of the difference rather than differentiating the fraction.</p><span class=\"fl-display\">\\frac12-A(g)=\\frac{(1-g)^2}{2(1+g)^2}\\ge0.</span><p>Equality occurs at <span class=\"fl-inline\">g=1</span>. At very large <span class=\"fl-inline\">g</span> the transmitted field tends to zero and <span class=\"fl-inline\">r</span> tends to <span class=\"fl-inline\">-1</span>. Almost all the energy is reflected, while the tangential field driving the sheet tends to zero.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Diffraction by a screen",
  "page": 26,
  "groups": [
   {
    "body": "<p>Why is the region behind an opaque screen dark? A microscopic answer is not \"the original field disappears.\" Charges in the material respond to the incident wave and radiate. In a sufficiently thick absorbing screen, the total field behind it is nearly zero because the field produced by the screen cancels what the source alone would have produced there, while energy is absorbed or redirected.</p><p>This cancellation picture creates a powerful way to think about apertures. Compare two configurations:</p><ul><li>1 a screen containing holes;</li><li>2 the same screen with each hole filled by a matching plug.</li></ul><p>Let <i>E<sub>s</sub></i> be the source field, <i>E<sub>wall</sub>'</i> the field radiated by the wall in the fully plugged screen, and <i>E<sub>plug</sub>'</i> the field radiated by the plugs. Behind the opaque screen,</p><span class=\"fl-display\">0=E_s+E'_{\\mathrm{wall}}+E'_{\\mathrm{plug}}</span><p>For the perforated screen,</p><span class=\"fl-display\">E_{\\mathrm{holes}}=E_s+E_{\\mathrm{wall}}</span><p>If removing the plugs does not significantly change currents in the remaining wall, take <i>E<sub>wall</sub>≈ E<sub>wall</sub>'</i>. Subtracting gives</p><span class=\"fl-display\">E_{\\mathrm{holes}}\\simeq-E'_{\\mathrm{plug}}</span><p>Thus the field through the holes can be calculated as the negative of the field that would have been radiated by the missing material. For intensity, the overall minus sign does not matter. This is closely related to Babinet's principle and supplies a physical foundation for replacing an aperture by a distribution of effective secondary sources.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-31T-27-14.webp\" alt=\"A screen changes the field by driving charges over its surface · incident field · driven charges · reradiated field\"></button><figcaption>Compare a perforated screen with inserted plugs: opaque cancellation makes the aperture field equal to minus plug radiation.</figcaption></figure>",
    "heading": "An opaque screen as active cancellation",
    "major": true
   },
   {
    "body": "<p>The approximation is strongest when the holes are large compared with microscopic material scales and not so small that removing material radically reorganizes currents at every edge. If an aperture is comparable to or much smaller than a wavelength, near fields, polarization, finite conductivity, screen thickness, and waveguide cutoff can matter. The statement that the wall field is unchanged by removing plugs then becomes poor.</p><p>The screen must also be opaque at the frequency of interest. A material that is thick at visible wavelengths may be transmissive at radio frequencies; a very thin metal film can transmit some light. \"Opaque\" is a property of material, frequency, thickness, and geometry, not a permanent label.</p><p>Babinet-type intensity relations also require care with polarization and the complementary structure. The elementary scalar statement is most reliable in regimes where vector boundary effects are weak. The chapter's construction is valuable because it shows why aperture radiation is linked to cancellation by matter, not because it replaces every full electromagnetic boundary-value solution.</p>",
    "heading": "Conditions behind the plug argument",
    "major": true
   },
   {
    "body": "<p>Once a hole is represented by effective sources across its area, the methods of diffraction apply. Each area element contributes an amplitude with a path-dependent phase. In the far field,</p><span class=\"fl-display\">E(\\theta )\\propto\\int_{\\mathrm{aperture}}A(x,y)e^{-i\\mathbf q\\cdot \\mathbf r}\\,dA</span><p>where <b><i>q</i></b> encodes the difference between incident and outgoing wave vectors. The aperture's shape determines its angular transform. A wide aperture produces a narrow central diffraction feature; a narrow aperture produces broad angular spreading. This reciprocal relation is the spatial counterpart of bandwidth and pulse duration.</p><p>The plug construction also clarifies a sign subtlety. The material that would fill the opening radiates a field that helps cancel the source behind an opaque screen. Removing it removes that cancellation, so the hole field is the negative of the plug field. Detectors measure <i>|E|<sup>2</sup></i>, so a lone complementary pattern is unchanged by a global phase reversal. When the aperture field interferes with a reference field, however, the sign can matter.</p>",
    "heading": "From missing matter to diffraction patterns",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> In a scalar far-field regime, compare the diffraction intensity away from the exact forward beam for a circular hole of diameter <i>d</i> and an opaque circular disk of the same diameter, illuminated identically.</p><p><b>Solution.</b> Babinet's construction says that the fields of complementary aperture and obstacle add to the unobstructed field. Away from the narrow geometrical forward beam, the unobstructed plane-wave contribution is absent at the observation angle, so</p><span class=\"fl-display\">E_{\\mathrm{hole}}+E_{\\mathrm{disk}}\\simeq0</span><p>Therefore</p><span class=\"fl-display\">E_{\\mathrm{disk}}\\simeq-E_{\\mathrm{hole}},\\quad  I_{\\mathrm{disk}}\\simeq I_{\\mathrm{hole}}</span><p><b>Interpretation.</b> A small disk and an equal hole produce approximately the same off-axis diffraction intensity pattern, even though their transmitted powers differ greatly in the forward direction.</p><p><b>Reasonableness check.</b> The result concerns diffracted fields away from the direct beam. It does not claim that an opaque disk passes the same total power as a hole.</p>",
    "heading": "Worked Example 14 - Complementary circular features",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A circular opening has diameter <span class=\"fl-inline\">d=50\\ \\mathrm{nm}</span>. Compare it with visible light of wavelength <span class=\"fl-inline\">500\\ \\mathrm{nm}</span>. Can we treat the surrounding wall currents as unchanged when a plug is removed?</p><p><b>Solution.</b> The approximation assumes that edge disturbances affect little of the transmitted field. Compare the diameter with a wavelength.</p><span class=\"fl-display\">\\frac d{\\lambda }=\\frac{50\\ \\mathrm{nm}}{500\\ \\mathrm{nm}}=0.10</span><p>Even the center, the point farthest from the edge, is only <span class=\"fl-inline\">d/2=0.05\\lambda</span> from the rim. No large interior region is available in which to approximate the field by the incident wave. Thickness, conductivity and polarization can all change the transmission. A thick conducting wall may also act as a short below-cutoff waveguide. The subtraction idea remains useful, but an unchanged-current model cannot predict the power reliably here.</p>",
    "heading": "Worked Example 15 - When a small-hole model becomes doubtful",
    "kind": "example"
   },
   {
    "body": "<p>Does the aperture construction say that material inside an imagined plug literally emits light after it has been removed?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> No. It is a subtraction method between two boundary-value problems. The negative plug field is a mathematically and physically motivated equivalent source for the field difference.</p>"
   },
   {
    "heading": "Self-check · Comparing complementary patterns with a reference",
    "kind": "check",
    "body": "<p>Away from the forward beam, suppose an aperture gives complex field <span class=\"fl-inline\">A</span> and its complementary obstacle gives <span class=\"fl-inline\">-A</span>. Each is measured separately with the same phase-locked reference field <span class=\"fl-inline\">A</span> added at the detector. Are the two measured intensities still equal?</p>",
    "answer": "<p>Without a reference the two diffracted fields give <span class=\"fl-inline\">|A|^2=|-A|^2</span>. Add the reference of amplitude <span class=\"fl-inline\">A</span> and the same polarization to the field before calculating each intensity,</p><span class=\"fl-display\">I_{\\rm aperture}\\propto|A+A|^2=4|A|^2,</span><span class=\"fl-display\">I_{\\rm obstacle}\\propto|-A+A|^2=0.</span><p>The first signal is four times the reference intensity. The other vanishes. The phase-locked reference reveals the relative sign that separate intensity measurements discard.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 29,
  "groups": [
   {
    "heading": "Integrating the chapter",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>The six sections form one argument rather than six isolated topics.</p><ul><li>A thin material layer must contribute a small forward field that changes the source wave's phase.</li><li>Bound charges driven by the source field supply that radiation.</li><li>Their response depends on frequency, so the accumulated phase and refractive index disperse.</li><li>Damping gives an in-phase component of force and velocity, transferring energy to matter and creating absorption.</li><li>Energy conservation between the forward interference term and work on charges reveals the wave's energy flux.</li><li>Strong material response in an opaque screen cancels the source behind it; subtracting a plugged screen leads to an effective-source model for apertures.</li></ul><p>This sequence is a general lesson in theoretical physics. A compact macroscopic parameter such as <i>n</i> is not merely a table entry. It summarizes a collective microscopic response subject to frequency, density, geometry, and approximation.</p>",
    "heading": "A chain from microscopic response to macroscopic optics",
    "major": true
   },
   {
    "body": "<p>When facing a refractive-index or absorption problem, use the following steps.</p><p><b>Step 1: Declare the field convention.</b> Write the time and spatial exponential before interpreting a complex sign.</p><p><b>Step 2: Identify the requested velocity.</b> Phase, group, energy, and front velocities answer different questions.</p><p><b>Step 3: Locate the frequency relative to resonances.</b> Below, near, and above resonance have qualitatively different response.</p><p><b>Step 4: Check the density regime.</b> The independent-oscillator result assumes weak susceptibility and a simple local field.</p><p><b>Step 5: Track amplitude versus intensity.</b> Squaring an exponential doubles its attenuation exponent.</p><p><b>Step 6: Count approximation order.</b> Interference with a large background can be first order even when isolated scattered intensity is second order.</p><p><b>Step 7: Test limiting cases.</b> As <i>N→0</i>, <i>n→1</i>. As damping vanishes away from resonance, absorption should vanish. A stationary interface preserves frequency. A very small aperture calls for a more complete electromagnetic treatment.</p>",
    "heading": "A practical analysis workflow",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A gas has <i>n-1=3.00×10<sup>−4</sup></i> at <i>λ<sub>0</sub>=750 nm</i>. Find the cell length that adds exactly a quarter-cycle of phase relative to vacuum.</p><p><b>Calculation.</b> A quarter-cycle is <i>Δφ=π/2</i>. Thus</p><span class=\"fl-display\">L=\\frac{\\Delta\\phi \\lambda _0}{2\\pi(n-1)}=\\frac{\\lambda _0}{4(n-1)}=\\frac{750\\times10^{-9}\\ \\mathrm m}{4(3.00\\times10^{-4})}=6.25\\times10^{-4}\\ \\mathrm m</span><p>So <i>L=0.625 mm</i>.</p><p><b>Interpretation.</b> A small index difference can create a useful phase shift over a submillimeter gas path because the wavelength is small.</p><p><b>Reasonableness check.</b> A full extra cycle would require <i>λ<sub>0</sub>/(n-1)=2.50 mm</i>; one quarter requires <i>0.625 mm</i>.</p>",
    "heading": "Worked Example 16 - Designing a gas phase shifter",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A <span class=\"fl-inline\">1.00\\ \\mathrm{mm}</span> sample at <span class=\"fl-inline\">\\lambda_0=500\\ \\mathrm{nm}</span> has <span class=\"fl-inline\">n=1.40-i\\,2.00\\times10^{-5}</span>. Neglect reflection. Find the extra phase cycles and the intensity transmission.</p><p><b>Solution.</b> In the convention <span class=\"fl-inline\">e^{i\\omega t-ik_0nz}</span>, write <span class=\"fl-inline\">n=n'-in''</span> with <span class=\"fl-inline\">n''&gt;0</span>. The spatial factor separates into an oscillation and a decaying magnitude.</p><span class=\"fl-display\">e^{-ik_0nL}=e^{-ik_0n'L}e^{-k_0n''L}.</span><p>Subtract the phase accumulated through the same distance in vacuum. The magnitude of the additional lag in cycles is</p><span class=\"fl-display\">N_{\\mathrm{cycles}}=\\frac{(n'-1)L}{\\lambda _0}=\\frac{(0.40)(1.00\\times10^{-3})}{500\\times10^{-9}}=800</span><p>The intensity is proportional to the squared magnitude, doubling the exponent of the attenuation factor.</p><span class=\"fl-display\">\\alpha _{\\mathrm{abs}}=\\frac{4\\pi n''}{\\lambda _0}=\\frac{4\\pi(2.00\\times10^{-5})}{500\\times10^{-9}\\ \\mathrm m}=5.03\\times10^2\\ \\mathrm m^{-1}</span><p>Substituting the physical thickness gives</p><span class=\"fl-display\">T=e^{-\\alpha _{\\mathrm{abs}}L}=e^{-0.503}=0.605</span><p>The optical depth is about one half even though the accumulated phase lag spans hundreds of cycles. The real and imaginary parts of the index enter these two measurements separately.</p>",
    "heading": "Worked Example 17 - Combined phase and absorption",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A <i>5.00 cm</i> slab has <i>n=1.50</i> and <i>ω dn/dω=0.040</i> at a pulse's carrier. Estimate the group delay relative to the same distance in vacuum.</p><p><b>Calculation.</b> The group index is</p><span class=\"fl-display\">n_g=n+\\omega \\frac{dn}{d\\omega }=1.540</span><p>The extra group delay is</p><span class=\"fl-display\">\\Delta t_g=\\frac{(n_g-1)L}c=\\frac{(0.540)(0.0500\\ \\mathrm m)}{2.998\\times10^8\\ \\mathrm{m\\,s^{-1}}}=9.01\\times10^{-11}\\ \\mathrm s</span><p>Thus <i>Δ t<sub>g</sub>=90.1 ps</i>.</p><p><b>Interpretation.</b> Using only <i>n</i> would give a <i>83.4 ps</i> phase-delay estimate and would miss the dispersive contribution.</p><p><b>Reasonableness check.</b> The total group transit time is <i>n<sub>g</sub>L/c≈257 ps</i>; subtracting the <i>167 ps</i> vacuum time leaves about <i>90 ps</i>.</p>",
    "heading": "Worked Example 18 - Group delay of a dispersive slab",
    "kind": "example"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 31,
  "groups": [
   {
    "body": "<p><b>Repair.</b> The steady refracted field is a coherent collective solution: the source field and matter-radiated field superpose. A literal sequence of absorption, waiting, and random reemission would generally destroy phase coherence and blur direction. Some quantum processes do involve absorption and later emission, but that is not the mechanism represented by an ordinary transparent refractive index.</p>",
    "heading": "Misconception 1: \"Light repeatedly stops inside atoms\"",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Retarded electromagnetic influence between charges propagates according to Maxwell's equations. The phase velocity <i>c/n</i> describes the resultant wave pattern in the medium. Confusing constituent fields with their collective sum hides the origin of the phase lag.</p>",
    "heading": "Misconception 2: \"Every microscopic field propagates at c/n\"",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Steady boundary conditions preserve the temporal frequency. Index changes wave number and wavelength. Moving or time-varying media can exchange frequency, but that is a different problem.</p>",
    "heading": "Misconception 3: \"The material changes light's frequency at a stationary boundary\"",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> The divergence signals breakdown of the undamped steady linear model. Damping, finite duration, nonlinearities, and quantum line structure regularize physical response.</p>",
    "heading": "Misconception 4: \"The oscillator denominator really becomes infinite\"",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> The real and imaginary response are connected but not identical. A transparent window may have sizable real index and very small absorption. Near a resonance both vary strongly, but their maxima need not coincide.</p>",
    "heading": "Misconception 5: \"A larger index is always associated with stronger absorption\"",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> <i>c/n</i> is a phase velocity. Information requires modulation and bandwidth. Group velocity may be influenced by reshaping, and the causal front remains limited by relativistic propagation.</p>",
    "heading": "Misconception 6: \"If n<1, information travels faster than light\"",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Intensity is proportional to squared amplitude. If amplitude contains <i>e<sup>−β z</sup></i>, intensity contains <i>e<sup>−2β z</sup></i>.</p>",
    "heading": "Misconception 7: \"Intensity and field amplitude attenuate with the same exponent\"",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> The forward material amplitude interferes with the large source amplitude. That cross term is first order and produces the leading phase change or attenuation.</p>",
    "heading": "Misconception 8: \"Scattered intensity is second order, so material radiation can be ignored\"",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Dense matter requires local-field and interaction corrections, and it has multiple quantum resonances. The formula is a conceptual leading approximation, not a universal materials calculator.</p>",
    "heading": "Misconception 9: \"The dilute formula applies to any glass if N is known\"",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Complementary structures have related diffracted fields under specified conditions, especially away from the direct beam. Their total forward transmission is not generally equal.</p>",
    "heading": "Misconception 10: \"Babinet's principle says a disk and hole transmit equal total power\"",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> It depends on the chosen <i>e<sup>iω t</sup></i> or <i>e<sup>−iω t</sup></i> convention and spatial exponential. Write the full field and require decay in a passive medium.</p>",
    "heading": "Misconception 11: \"The sign of an imaginary index can be memorized independently\"",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Phase delay uses <i>n</i>, while a narrowband group delay uses <i>n<sub>g</sub>=n+ω dn/dω</i>. Near strong loss, pulse reshaping may make even the group-delay description incomplete.</p>",
    "heading": "Misconception 12: \"The phase delay equals pulse delay in every material\"",
    "kind": "alert"
   },
   {
    "body": "<ul><li>Refractive index summarizes the accumulated spatial phase of a collective electromagnetic wave in matter.</li><li>The total transmitted field is the source field plus radiation from driven charges.</li><li>A thin slab of thickness <i>Δ z</i> adds phase <i>Δφ=ω(n-1)Δ z/c</i>.</li><li>For small phase, the material correction is approximately <i>-iΔφ E<sub>s</sub></i>, a quadrature component.</li><li>Frequency remains continuous at a stationary boundary; wavelength becomes <i>λ<sub>0</sub>/n</i>.</li><li>Tangential phase matching yields <i>n<sub>1</sub>sinθ<sub>1</sub>=n<sub>2</sub>sinθ<sub>2</sub></i>.</li><li>An undamped bound electron has response <i>x<sub>0</sub>=q<sub>e</sub>E<sub>0</sub>/[m(ω<sub>0</sub><sup>2</sup>-ω<sup>2</sup>)]</i>.</li><li>In a dilute one-resonance model, <i>n-1=Nq<sub>e</sub><sup>2</sup>/[2ε<sub>0</sub>m(ω<sub>0</sub><sup>2</sup>-ω<sup>2</sup>)]</i>.</li><li>The result assumes linear response, weak susceptibility, independent oscillators, and a simple local field.</li><li>Frequency dependence of the resonant response produces dispersion.</li><li>Below a nearby resonance, index commonly rises with frequency; near resonance, anomalous dispersion and loss can occur.</li><li>Phase velocity above <i>c</i> does not imply superluminal information.</li><li>With <i>E ∝ e<sup>iω(t-nz/c)</sup></i>, a passive index may be written <i>n=n'-in''</i> with <i>n''&gt;0</i>.</li><li>Amplitude decays as <i>e<sup>−ω n''z/c</sup></i>, and intensity as <i>e<sup>−2ω n''z/c</sup></i>.</li><li>Damping permits positive average work on matter and gives absorption.</li><li>Plane-wave vacuum energy flux is <span class=\"fl-inline\">\\langle S\\rangle=\\epsilon_0c\\langle E^2\\rangle</span>.</li><li>First-order energy change is an interference cross term; isolated weak scattered intensity is second order.</li><li>An opaque screen cancels the source field behind it through its material response.</li><li>Comparing perforated and plugged screens gives <i>E<sub>holes</sub>≈-E<sub>plug</sub>'</i>.</li><li>Aperture equivalence is approximate and becomes delicate for subwavelength holes, edges, finite thickness, vector polarization, and imperfect opacity.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">k_0=\\frac{\\omega }c=\\frac{2\\pi}{\\lambda _0},\\quad  k=\\frac{n\\omega }c,\\quad \\lambda =\\frac{\\lambda _0}n</span><span class=\"fl-display\">\\Delta\\phi =\\frac{\\omega (n-1)L}c=\\frac{2\\pi(n-1)L}{\\lambda _0},\\quad \\Delta t_{\\mathrm{phase}}=\\frac{(n-1)L}c</span><span class=\"fl-display\">e^{-i\\Delta\\phi }\\simeq1-i\\Delta\\phi \\quad \\text{when }|\\Delta\\phi |\\ll1</span><span class=\"fl-display\">n_1\\sin \\theta _1=n_2\\sin \\theta _2</span>",
    "heading": "Phase and refraction",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">m(\\ddot x+\\omega_0 ^2x)=q_eE_0e^{i\\omega  t},\\quad  x_0=\\frac{q_eE_0}{m(\\omega_0 ^2-\\omega ^2)}</span><span class=\"fl-display\">\\chi_e=\\frac{Nq_e^2}{\\epsilon _0m(\\omega_0 ^2-\\omega ^2)},\\quad  n^2=1+\\chi_e</span><span class=\"fl-display\">n\\simeq1+\\frac{\\chi_e}2=1+\\frac{Nq_e^2}{2\\epsilon _0m(\\omega_0 ^2-\\omega ^2)}</span><span class=\"fl-display\">x_0=\\frac{q_eE_0}{m(\\omega_0 ^2-\\omega ^2+i\\gamma \\omega )}\\quad \\text{with damping and }e^{i\\omega  t}</span>",
    "heading": "Oscillator and dilute index",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">v_{\\mathrm p}=\\frac cn,\\quad  v_{\\mathrm g}=\\frac c{n+\\omega \\,dn/d\\omega }</span><span class=\"fl-display\">\\omega _p^2=\\frac{Nq_e^2}{\\epsilon _0m},\\quad  n^2=1-\\frac{\\omega _p^2}{\\omega ^2}\\quad \\text{for an ideal lossless free-electron plasma}</span>",
    "heading": "Dispersion and velocities",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">E=E_0e^{i\\omega (t-nz/c)},\\quad  n=n'-in'',\\quad  n''&gt;0</span><span class=\"fl-display\">|E(z)|=|E_0|e^{-\\omega  n''z/c},\\quad  I(z)=I_0e^{-2\\omega  n''z/c}</span><span class=\"fl-display\">\\alpha _{\\mathrm{abs}}=\\frac{2\\omega  n''}c=\\frac{4\\pi n''}{\\lambda _0},\\quad  z_{1/2}=\\frac{\\ln2}{\\alpha _{\\mathrm{abs}}}</span>",
    "heading": "Absorption",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">\\langle S\\rangle=\\epsilon _0c\\langle E^2\\rangle=\\frac12\\epsilon _0cE_0^2=\\epsilon _0cE_{\\mathrm{rms}}^2</span><span class=\"fl-display\">\\mathbf S=\\frac1{\\mu _0}\\mathbf E\\times\\mathbf B,\\quad  Z_0=\\sqrt{\\frac{\\mu _0}{\\epsilon _0}}</span>",
    "heading": "Energy flux",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">0=E_s+E'_{\\mathrm{wall}}+E'_{\\mathrm{plug}},\\quad  E_{\\mathrm{holes}}=E_s+E_{\\mathrm{wall}}</span><span class=\"fl-display\">E_{\\mathrm{wall}}\\simeq E'_{\\mathrm{wall}}\\quad \\Longrightarrow\\quad  E_{\\mathrm{holes}}\\simeq-E'_{\\mathrm{plug}}</span>",
    "heading": "Screen subtraction",
    "major": true
   },
   {
    "body": "<p><b>Absorption coefficient:</b> The constant <i>α<sub>abs</sub></i> in <span class=\"fl-inline\">I(z)=I_0e^{-\\alpha_{\\rm abs}z}</span>.</p><p><b>Anomalous dispersion:</b> A frequency interval, usually near a resonance, where the real index decreases with increasing frequency.</p><p><b>Babinet-type principle:</b> A relation between fields diffracted by complementary opaque and open structures, subject to scalar, polarization, and boundary-condition qualifications.</p><p><b>Causal front:</b> The earliest onset of a new disturbance; unlike a phase crest, it can carry genuinely new information.</p><p><b>Coherent forward scattering:</b> Addition of material-radiated amplitudes with aligned phase in the forward direction, producing the macroscopic transmitted wave.</p><p><b>Complex index:</b> A refractive index whose real part describes phase accumulation and whose convention-dependent imaginary part describes attenuation or gain.</p><p><b>Dispersion:</b> Dependence of wave number or refractive index on frequency.</p><p><b>Driven oscillator:</b> A system forced by an external periodic field; its amplitude and phase depend on drive frequency.</p><p><b>Extinction by interference:</b> Reduction of a forward field through destructive cross terms between incident and material-radiated fields.</p><p><b>Group index:</b> <i>n<sub>g</sub>=n+ω dn/dω</i>, used for the group velocity of a narrowband packet in a weakly absorbing region.</p><p><b>Group velocity:</b> The derivative <i>dω/dk</i>; often an envelope velocity in a weakly dispersive transparent medium.</p><p><b>Imaginary index:</b> The component of complex <i>n</i> associated with exponential amplitude change, with sign determined by field convention.</p><p><b>Local field:</b> The microscopic electric field acting on a constituent, which can differ from the spatially averaged macroscopic field.</p><p><b>Normal dispersion:</b> Common transparent-region behavior in which index rises with frequency.</p><p><b>Optical path length:</b> For a uniform material, <i>nL</i>; it measures phase accumulation relative to vacuum length.</p><p><b>Oscillator strength:</b> A quantum-response weight describing how strongly a transition contributes to polarization.</p><p><b>Phase index:</b> The real index that relates phase velocity to <i>c/n</i> in a transparent or weakly absorbing material.</p><p><b>Phase velocity:</b> Speed of a surface of constant phase, <i>ω/k</i>.</p><p><b>Polarizability:</b> Induced dipole moment per applied local field in linear response.</p><p><b>Polarization density:</b> Electric dipole moment per unit volume.</p><p><b>Quadrature:</b> A relative phase of one quarter-cycle, or <i>90°</i>.</p><p><b>Refractive index:</b> A macroscopic parameter relating wave number in matter to vacuum wave number at a specified frequency.</p><p><b>Resonance:</b> A natural response frequency near which amplitude, phase, dispersion, and often absorption vary strongly.</p><p><b>Susceptibility:</b> The proportionality <i>χ<sub>e</sub></i> in <i>P=ε<sub>0</sub>χ<sub>e</sub>E</i>.</p>",
    "heading": "Glossary"
   }
  ]
 }
]);
