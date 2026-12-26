Feynman.add('2-24', 'lessons', [
 {
  "id": "1",
  "title": "The transmission line",
  "page": 3,
  "groups": [
   {
    "body": "<p>How does a circuit become a wave system when voltage and current vary along its length? A short segment of two-conductor line stores electric energy in a distributed capacitance and magnetic energy in a distributed inductance. Applying Kirchhoff's laws locally and taking the segment length toward zero gives coupled differential equations and waves with a characteristic impedance.</p>"
   },
   {
    "body": "<p>Use a uniform, lossless two-conductor line along coordinate <i>z</i>, with inductance per length <i>L'</i> and capacitance per length <i>C'</i>. Voltage <i>V(z,t)</i> is the conductor potential difference, and current <i>I(z,t)</i> has a chosen positive direction. The transverse dimensions are small compared with wavelength so one TEM-like line mode dominates, but the line length need not be small.</p><span class=\"fl-display\">\\frac{\\partial V}{\\partial z}=-L'\\frac{\\partial I}{\\partial t},\\quad\\frac{\\partial I}{\\partial z}=-C'\\frac{\\partial V}{\\partial t},\\quad Z_0=\\sqrt{\\frac{L'}{C'}}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>A length <span class=\"fl-inline\">\\Delta z</span> of lossless line has series inductance <span class=\"fl-inline\">L'\\Delta z</span> and shunt capacitance <span class=\"fl-inline\">C'\\Delta z</span>. Choose positive current along increasing <span class=\"fl-inline\">z</span>. The voltage drop along the inductance and the current diverted into the capacitance are, to first order,</p><span class=\"fl-display\">V(z)-V(z+\\Delta z)\\simeq L'\\Delta z\\,\\partial_t I</span><span class=\"fl-display\">I(z)-I(z+\\Delta z)\\simeq C'\\Delta z\\,\\partial_t V.</span><p>Divide by <span class=\"fl-inline\">\\Delta z</span> and take the limit to obtain the two first-order line equations. Differentiate the voltage equation with respect to <span class=\"fl-inline\">z</span> and use the current equation on the right.</p><span class=\"fl-display\">\\partial_z^2 V=L'C'\\partial_t^2V,\\qquad v=\\frac1{\\sqrt{L'C'}}</span><p>For forward and backward voltages <span class=\"fl-inline\">F(t-z/v)</span> and <span class=\"fl-inline\">G(t+z/v)</span>, the sign of the spatial derivative reverses. Substitution gives the traveling-wave currents for a single fixed reference direction.</p><span class=\"fl-display\">V=F+G,\\qquad I=\\frac{F-G}{Z_0},\\qquad Z_0=\\sqrt{L'/C'}</span><p>The ratio of total voltage to total current therefore need not equal <span class=\"fl-inline\">Z_0</span> when a wave is reflected.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Characteristic impedance is a property of a traveling field pattern, not necessarily a local resistor. A semi-infinite lossless line can accept positive average power because energy travels away indefinitely. A finite line returns energy from an unmatched termination. Voltage and current are circuit summaries of the transverse electric and magnetic fields and therefore have propagation delay.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>The product of inductance per length and capacitance per length has units of inverse speed squared. Their ratio has units of resistance squared. A load equal to characteristic impedance gives no reflected wave in the ideal model. In the short-line, low-frequency limit, expanding the delay recovers familiar lumped capacitance and inductance.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The simple model omits conductor resistance, dielectric conductance, radiation, dispersion, and higher transverse modes. A general lossy line uses complex propagation constant and characteristic impedance. When the transverse dimensions are not small enough for a single potential difference to describe the field, a full waveguide-mode treatment is required.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Characteristic impedance is not the direct-current resistance from end to end. An open lossless line can have finite instantaneous current and voltage during a reflection even though its terminal current is zero. Kirchhoff's laws have not failed; they became local differential laws rather than one equation for the entire long structure.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Coaxial cables, paired conductors, printed traces, and pulses all require line reasoning when delay matters. Matching, termination, time-domain reflectometry, and impedance transforms follow from decomposing the solution into forward and backward waves.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-24T-05-14.webp\" alt=\"Transmission Line · distributed voltage and current propagate together\"></button><figcaption>Distributed inductance and capacitance turn local voltage-current laws into traveling waves.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A short voltage pulse is launched down a lossless <span class=\"fl-inline\">50\\,\\Omega</span> cable at <span class=\"fl-inline\">2.0\\times10^8\\,\\mathrm{m/s}</span>. The first distinct echo at the source arrives 120 ns later, with the same sign and one third the incident voltage. Estimate the location and resistance of the termination.</p><p>The echo traveled to the termination and back. Half the measured time gives the one-way distance.</p><span class=\"fl-display\">\\ell=\\frac{v\\Delta t}{2}=12\\,\\mathrm m.</span><p>For a purely resistive load, the voltage reflection coefficient is <span class=\"fl-inline\">\\Gamma=(R_L-Z_0)/(R_L+Z_0)</span>. Rearrange before substituting the amplitude ratio.</p><span class=\"fl-display\">R_L=Z_0\\frac{1+\\Gamma}{1-\\Gamma}=50\\,\\Omega\\frac{4/3}{2/3}=100\\,\\Omega.</span><p>A load above the line impedance reflects a positive voltage. The result assumes the recorded echo has been separated from any further reflections at the source.</p>",
    "heading": "Worked example - Locating a mismatch from a returning pulse",
    "kind": "example"
   },
   {
    "body": "<p>The same cable now returns an inverted echo with one third the incident amplitude after the same delay. What has changed?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The distance is unchanged. Now <span class=\"fl-inline\">\\Gamma=-1/3</span>, giving <span class=\"fl-inline\">R_L=50(2/3)/(4/3)=25\\,\\Omega</span>. The two loads reflect the same fraction of incident power, <span class=\"fl-inline\">|\\Gamma|^2=1/9</span>. The sign of the voltage reflection distinguishes them.</p>"
   },
   {
    "heading": "Self-check · Account for power at a cable termination",
    "kind": "check",
    "body": "<p>A forward pulse has a flat <span class=\"fl-inline\">3.0\\,\\mathrm V</span> level on a lossless <span class=\"fl-inline\">50\\,\\Omega</span> line and a reflected voltage of <span class=\"fl-inline\">+1.0\\,\\mathrm V</span> when it reaches the load. Find the load current and power during overlap there. Do they agree with the incident power minus reflected power?</p>",
    "answer": "<p>The voltages add and the backward current carries a minus sign. The load therefore sees <span class=\"fl-inline\">4.0\\,\\mathrm V</span> and <span class=\"fl-inline\">(3.0-1.0)/50=0.040\\,\\mathrm A</span>, giving <span class=\"fl-inline\">0.16\\,\\mathrm W</span> into <span class=\"fl-inline\">100\\,\\Omega</span>.</p><span class=\"fl-display\">P_{\\rm in}-P_{\\rm back}=\\frac{3.0^2-1.0^2}{50}\\,\\mathrm W=0.16\\,\\mathrm W</span><p>These are instantaneous pulse levels. No sinusoidal averaging factor is needed.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The rectangular waveguide",
  "page": 5,
  "groups": [
   {
    "body": "<p>Can a hollow conducting pipe carry electromagnetic energy even though it has no second inner conductor and therefore no ordinary TEM voltage? Yes. The fields form transverse standing patterns that satisfy conducting-wall boundaries while their phase advances along the guide. Each allowed pattern is a mode with its own cutoff and dispersion.</p>"
   },
   {
    "body": "<p>Take a perfectly conducting rectangular guide with broad dimension <span class=\"fl-inline\">a</span> along <span class=\"fl-inline\">x</span>, narrow dimension <span class=\"fl-inline\">b</span> along <span class=\"fl-inline\">y</span> and propagation along <span class=\"fl-inline\">z</span>. The interior is vacuum. Seek fields with time and axial factor <span class=\"fl-inline\">e^{i(\\beta z-\\omega t)}</span>. Every tangential electric component vanishes at the walls.</p><span class=\"fl-display\">k^2=\\frac{\\omega ^2}{c^2}=\\beta ^2+k_c^2,\\quad k_c^2=\\left(\\frac{m\\pi}a\\right)^2+\\left(\\frac{n\\pi}b\\right)^2</span><p>The total wave number is <span class=\"fl-inline\">k=\\omega/c</span>. The transverse wave number <span class=\"fl-inline\">k_c</span> is fixed by the mode and cross section. The remaining axial wave number <span class=\"fl-inline\">\\beta</span> depends on frequency.</p>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For the dominant mode take an electric field along <span class=\"fl-inline\">y</span> independent of <span class=\"fl-inline\">y</span>. At <span class=\"fl-inline\">x=0</span> and <span class=\"fl-inline\">x=a</span> this component is tangential and must vanish. The lowest nonzero pattern is</p><span class=\"fl-display\">E_y=E_0\\sin(\\pi x/a)e^{i(\\beta z-\\omega t)}.</span><p>It is normal to the <span class=\"fl-inline\">y</span> walls, and its divergence vanishes. Inserting it into the wave equation gives <span class=\"fl-inline\">\\beta^2+(\\pi/a)^2=\\omega^2/c^2</span>. Now use <span class=\"fl-inline\">\\nabla\\times\\mathbf E=i\\omega\\mathbf B</span> to find the two magnetic components.</p><span class=\"fl-display\">B_x=-\\frac{\\beta}{\\omega}E_y,\\qquad B_z=\\frac{1}{i\\omega}\\partial_x E_y</span><p>The magnetic field has a longitudinal part even though the electric field is purely transverse. This is the <span class=\"fl-inline\">\\mathrm{TE}_{10}</span> mode. For real positive <span class=\"fl-inline\">\\beta</span> the minus sign of <span class=\"fl-inline\">B_x</span> gives positive axial energy flux, since <span class=\"fl-inline\">\\hat{\\mathbf y}\\times(-\\hat{\\mathbf x})=\\hat{\\mathbf z}</span>.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The guide walls continually redirect the field so that transverse standing structure and axial traveling phase coexist. Surface charges and currents on the metal enforce the boundary. Energy travels along the guide through the axial component of the Poynting vector. Unlike a two-conductor TEM line, a simply connected hollow guide has a nonzero lowest cutoff.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Every tangential electric component must vanish at each wall. The transverse index factor must have the correct sine or cosine parity for the selected TE or TM family. Uniformly scaling the cross-section changes cutoff inversely, while changing only guide length does not change the infinite-guide cutoff.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Finite conductivity causes attenuation and field penetration. Bends, ports, seams, and dielectric filling perturb the ideal pattern. Near cutoff, loss and discontinuities can be especially important. At sufficiently high frequency several modes propagate, so a single-mode description can fail.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A hollow guide is not a giant wire carrying a scalar current down its empty center. Nor is TE10 a free-space plane wave squeezed unchanged into a box. Its longitudinal magnetic field, wall currents, transverse standing variation, cutoff, and dispersion are essential parts of the solution.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Rectangular guides carry microwave power with low dielectric loss, feed antennas and accelerators, and form filters through controlled discontinuities. Selecting a cross-section begins with the desired dominant-mode cutoff and a safe distance from the next-mode cutoff.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-24T-07-13.webp\" alt=\"Rectangular Waveguide · wall boundary conditions quantize transverse structure\"></button><figcaption>The dominant rectangular-guide field satisfies conducting walls while phase advances axially.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>In a rectangular guide of width <span class=\"fl-inline\">a</span>, the dominant mode has <span class=\"fl-inline\">E_y=E_m\\sin(\\pi x/a)</span> at a chosen phase. A short electric probe can be placed either at the center or one sixth of the width from the side wall. How do its readings compare?</p><p>At <span class=\"fl-inline\">x=a/2</span> the sine equals one. At <span class=\"fl-inline\">x=a/6</span> it equals one half. For an identical weakly coupled probe parallel to <span class=\"fl-inline\">y</span>, induced voltage is proportional to the local electric field.</p><span class=\"fl-display\">\\frac{V(a/6)}{V(a/2)}=\\frac12,\\qquad \\frac{P(a/6)}{P(a/2)}=\\frac14.</span><p>The power ratio assumes the same matched readout. At the side walls this tangential field vanishes, as required for a perfect conductor. The spatial profile explains why the position of a probe is as important as its calibration.</p>",
    "heading": "Worked example - Choosing where to place an electric probe",
    "kind": "example"
   },
   {
    "body": "<p>If you turn the centered probe through a right angle to align it with <span class=\"fl-inline\">x</span>, what should an ideal short electric probe read? Does that establish that the guide carries no power?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Its voltage is proportional to the component of <span class=\"fl-inline\">\\mathbf E</span> along the probe. For a pure <span class=\"fl-inline\">\\mathrm{TE}_{10}</span> field in this orientation that component is zero. A strong <span class=\"fl-inline\">y</span> field and a propagating wave can still be present. Rotate the probe back or sample the corresponding magnetic field to test that possibility.</p>"
   },
   {
    "heading": "Self-check · Find the longitudinal magnetic field with a loop probe",
    "kind": "check",
    "body": "<p>A small loop with normal along <span class=\"fl-inline\">z</span> responds to the local oscillating <span class=\"fl-inline\">B_z</span> through its area. In pure <span class=\"fl-inline\">\\mathrm{TE}_{10}</span> operation, should it be placed near <span class=\"fl-inline\">x=a/2</span> or near <span class=\"fl-inline\">x=0</span> for a strong signal? Compare the ideal short electric probe along <span class=\"fl-inline\">y</span>.</p>",
    "answer": "<p>The electric probe follows <span class=\"fl-inline\">\\sin(\\pi x/a)</span> and peaks at the center. For the magnetic loop,</p><span class=\"fl-display\">|B_z|=\\frac{\\pi |E_0|}{a\\omega}|\\cos(\\pi x/a)|.</span><p>The longitudinal magnetic field vanishes at the center and is largest near the side walls. A null at one probe position or orientation need not mean that the mode is absent.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "The cutoff frequency",
  "page": 7,
  "groups": [
   {
    "body": "<p>Why does a hollow guide refuse to transmit a mode below a definite frequency? The transverse boundary consumes a fixed part of the total wave-number budget. Only when the free-space wave number exceeds the transverse eigenvalue can the remaining axial propagation constant be real. Below that point the field is evanescent rather than a power-carrying traveling mode.</p>"
   },
   {
    "body": "<p>For a specified transverse pattern, let <span class=\"fl-inline\">k_c</span> be its fixed transverse wave number. It sets the minimum angular frequency for an oscillatory axial dependence in a perfectly conducting vacuum guide.</p><span class=\"fl-display\">\\omega _c=ck_c,\\quad\\beta =\\sqrt{\\frac{\\omega ^2}{c^2}-k_c^2}</span><p>Use the factor <span class=\"fl-inline\">e^{i\\beta z-i\\omega t}</span>. For propagation along <span class=\"fl-inline\">+z</span> choose the positive real root above cutoff. For a semi-infinite guide extending to <span class=\"fl-inline\">+z</span> below cutoff choose the positive imaginary root, so the field decays with distance. At exact cutoff <span class=\"fl-inline\">\\beta=0</span> and the axial wavelength tends to infinity.</p>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For <span class=\"fl-inline\">\\mathrm{TE}_{10}</span> the wall separation fixes <span class=\"fl-inline\">k_c=\\pi/a</span>. Thus <span class=\"fl-inline\">f_c=c/(2a)</span>. Below cutoff put <span class=\"fl-inline\">\\beta=i\\alpha</span>, where</p><span class=\"fl-display\">\\alpha=\\sqrt{k_c^2-\\omega^2/c^2},\\qquad e^{i\\beta z}=e^{-\\alpha z}.</span><p>An oscillating field still penetrates the entrance region. For the electric component <span class=\"fl-inline\">E_y</span> of this mode, the magnetic component <span class=\"fl-inline\">B_x=-i\\alpha E_y/\\omega</span> is in quadrature. Using peak phasors, the time-averaged axial flux is</p><span class=\"fl-display\">\\langle S_z\\rangle=-\\frac{1}{2\\mu_0}\\operatorname{Re}(E_y B_x^*)=0.</span><p>This result applies to a <b>single</b> decaying solution. In a finite section both exponential solutions can be needed to meet the boundary conditions at the two ends.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Cutoff is geometric dispersion. The field can penetrate a finite distance below cutoff and can mediate tunneling or reactive coupling through a short section, but it does not become an ordinary propagating mode in an infinite uniform guide. Different mode indices have different cutoffs, enabling a single-mode band.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>At very high frequency, axial constant approaches the free-space wave number. At cutoff it approaches zero. Increasing the broad dimension lowers TE10 cutoff. Below cutoff the attenuation constant has units of inverse length, and an evanescent amplitude must decay away from a passive excitation rather than grow without a source.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Loss makes propagation constants complex even above cutoff and can blur the simple threshold in a finite measured device. Dielectric filling replaces <i>c</i> by material wave speed if dispersion is negligible. A discontinuity can couple evanescent and propagating modes, so local below-cutoff fields are common near joints.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Below cutoff does not mean the field is identically zero at the entrance, and above cutoff does not guarantee good transmission through arbitrary plumbing. Cutoff is mode-specific: a frequency below one higher mode's cutoff may still propagate in the dominant mode.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Waveguide size acts as a high-pass selector. Below-cutoff sections form attenuators and reactive irises; mode-selective apertures and filters exploit the different decay constants. Design must compare operating frequency with the cutoffs of all modes, not only TE10.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-24T-09-12.webp\" alt=\"Cutoff Dispersion · cutoff below cutoff the axial propagation constant is imaginary\"></button><figcaption>Axial propagation constant becomes real only above the mode-specific cutoff.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A mode driven at <span class=\"fl-inline\">6.0\\,\\mathrm{GHz}</span> has amplitude falling by a factor of <span class=\"fl-inline\">e</span> in 10 mm along a uniform empty guide. Suppose it is below cutoff and wall losses are negligible. What cutoff does the observation imply?</p><p>Write the decaying axial factor as <span class=\"fl-inline\">e^{-\\alpha z}</span>. The measured decay length gives <span class=\"fl-inline\">\\alpha=100\\,\\mathrm{m^{-1}}</span>. Below cutoff <span class=\"fl-inline\">\\beta^2=-\\alpha^2</span>, so the dispersion relation becomes</p><span class=\"fl-display\">k_c^2=\\left(\\frac{2\\pi f}{c}\\right)^2+\\alpha^2.</span><p>At 6.0 GHz the free-space wave number is about <span class=\"fl-inline\">126\\,\\mathrm{m^{-1}}</span>. The inferred transverse wave number is about <span class=\"fl-inline\">161\\,\\mathrm{m^{-1}}</span>, giving <span class=\"fl-inline\">f_c=ck_c/(2\\pi)\\simeq7.7\\,\\mathrm{GHz}</span>. The result puts the drive below cutoff as assumed.</p>",
    "heading": "Worked example - Inferring cutoff from an evanescent tail",
    "kind": "example"
   },
   {
    "body": "<p>A square-law detector samples the same field at points 20 mm apart. What ratio of local readings is expected? Does the reading directly measure forward transmitted power?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Over 20 mm the field amplitude falls by <span class=\"fl-inline\">e^{-2}</span>. A square-law reading falls by <span class=\"fl-inline\">e^{-4}\\simeq0.0183</span>. A single decaying evanescent mode in an ideal semi-infinite guide has zero time-averaged axial power flow. Detecting local field strength is therefore different from measuring through power.</p>"
   },
   {
    "heading": "Worked Example · Power across a short below-cutoff section",
    "kind": "example",
    "body": "<p>A finite section has axial electric amplitude <span class=\"fl-inline\">E_y(z)=F e^{-\\alpha z}+G e^{\\alpha z}</span> at a chosen transverse position. Both terms have the same transverse pattern. How can their combination carry nonzero mean axial power when either term alone carries none?</p><p><b>Solution.</b> With time factor <span class=\"fl-inline\">e^{-i\\omega t}</span>, Faraday’s law gives</p><span class=\"fl-display\">B_x=\\frac{i}{\\omega}\\partial_zE_y=\\frac{i\\alpha}{\\omega}(-F e^{-\\alpha z}+G e^{\\alpha z}).</span><p>In <span class=\"fl-inline\">E_y B_x^*</span> the terms proportional to <span class=\"fl-inline\">|F|^2</span> and <span class=\"fl-inline\">|G|^2</span> are imaginary. The two mixed terms have opposite exponential factors that cancel. Taking the real part in the power formula yields</p><span class=\"fl-display\">\\langle S_z\\rangle=\\frac{\\alpha}{\\mu_0\\omega}\\operatorname{Im}(F^*G).</span><p>A relative phase can therefore support energy transfer across the short section. The growing term is allowed over a finite length. Its coefficient is fixed by matching fields at the far end.</p>"
   },
   {
    "heading": "Self-check · Change the relative phase",
    "kind": "check",
    "body": "<p>At <span class=\"fl-inline\">z=0</span> take <span class=\"fl-inline\">F=E_0</span> real and <span class=\"fl-inline\">G=iE_0/4</span>. In which direction does the mean power flow? What if <span class=\"fl-inline\">G</span> is replaced by <span class=\"fl-inline\">E_0/4</span>?</p>",
    "answer": "<p>In the first case the product <span class=\"fl-inline\">F^*G=iE_0^2/4</span> has positive imaginary part, so</p><span class=\"fl-display\">\\langle S_z\\rangle=\\frac{\\alpha E_0^2}{4\\mu_0\\omega}&gt;0.</span><p>With both amplitudes real the imaginary part vanishes. The field can still be large locally, but the two solutions no longer combine to give a nonzero mean axial flux.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "The speed of the guided waves",
  "page": 9,
  "groups": [
   {
    "body": "<p>What moves faster than light in a guide, and what does not? The axial phase of a monochromatic pattern has phase velocity greater than <i>c</i>, while a narrowband envelope, energy, and information move with group velocity below <i>c</i>. Their product equals <i>c<sup>2</sup></i> in an empty ideal guide because transverse wave number remains fixed for one mode.</p>"
   },
   {
    "body": "<p>For one propagating mode in a uniform vacuum guide, <span class=\"fl-inline\">\\omega^2=c^2(\\beta^2+k_c^2)</span>. A phase crest satisfies <span class=\"fl-inline\">\\beta z-\\omega t=\\text{constant}</span>. The beat envelope of two nearby frequencies instead follows <span class=\"fl-inline\">\\Delta\\beta\\,z-\\Delta\\omega\\,t=\\text{constant}</span>. In the limit of small frequency separation this gives</p><span class=\"fl-display\">v_p=\\frac\\omega \\beta &gt;c,\\quad v_g=\\frac{d\\omega }{d\\beta }=\\frac{c^2\\beta }\\omega &lt;c,\\quad v_pv_g=c^2</span><p>Here <span class=\"fl-inline\">k_c&gt;0</span> and <span class=\"fl-inline\">\\omega&gt;\\omega_c</span>. The group speed describes a narrow envelope within a single mode, away from sharp changes in attenuation and coupling.</p>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Hold the transverse pattern fixed as frequency changes. Differentiating the dispersion equation gives <span class=\"fl-inline\">2\\omega\\,d\\omega=2c^2\\beta\\,d\\beta</span>. Express the two speeds in terms of the ratio <span class=\"fl-inline\">\\omega_c/\\omega</span>.</p><span class=\"fl-display\">v_g=c\\sqrt{1-\\frac{\\omega_c^2}{\\omega^2}},\\qquad v_p=\\frac{c}{\\sqrt{1-\\omega_c^2/\\omega^2}}</span><p>The reciprocal factors cancel in the product. Close to cutoff <span class=\"fl-inline\">v_g</span> is small while <span class=\"fl-inline\">v_p</span> is large. Far above cutoff both approach <span class=\"fl-inline\">c</span>. The arrival time of a narrow packet over length <span class=\"fl-inline\">L</span> is <span class=\"fl-inline\">L/v_g</span>. Components of a broadband pulse can acquire appreciably different delays, distorting its envelope.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A phase crest is not a material object or a unique signal marker. A pulse requires a range of frequencies whose interference envelope moves at group velocity under the stated approximation. The superluminal phase speed therefore cannot transmit a message faster than light. Slow group motion near cutoff corresponds to energy taking a strongly zigzagging path in the plane-wave picture.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Far above cutoff, phase and group velocities both approach <i>c</i> from opposite sides. Near cutoff their limits are infinity and zero while their product remains <i>c<sup>2</sup></i>. A measured group delay over length must increase near cutoff. Energy velocity computed from power flow divided by stored energy per length agrees with group velocity in the lossless guide.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>In absorbing or strongly dispersive systems, group velocity can cease to be a simple energy or front velocity. Broad pulses reshape, and causal signal fronts still obey relativistic constraints. The product rule is specific to an ideal empty uniform guide mode with frequency-independent transverse eigenvalue.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>No contradiction with relativity follows from phase velocity greater than <i>c</i>. Multiplying guide wavelength by frequency gives phase velocity, not necessarily signal speed. Group velocity is not obtained by simply dividing distance between adjacent standing-wave maxima by the time for a phase shift unless the measurement tracks an envelope or modulation.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Group delay matters for pulse timing, radar, accelerators, and dispersive microwave networks. Phase velocity matters for phase matching, especially when synchronizing a field pattern to charged particles. Structures can be periodically loaded to change phase velocity while controlling group velocity and power flow.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-24T-11-14.webp\" alt=\"Phase Group Velocity · phase · group · phase can exceed c while signal and energy remain subluminal\"></button><figcaption>Phase and group velocities separate near cutoff yet obey their ideal product relation.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A 3.0 m vacuum guide has a mode with cutoff at 6.0 GHz. Compare the arrival times of narrow packets centered at 7.5 and 10.0 GHz in that mode. Assume their bandwidths are small enough to neglect distortion.</p><p>Differentiate the dispersion relation at fixed transverse wave number. Express the group speed in terms of quantities measured in hertz.</p><span class=\"fl-display\">v_g=\\frac{c^2\\beta}{\\omega}=c\\sqrt{1-(f_c/f)^2}.</span><p>The lower-frequency packet moves at <span class=\"fl-inline\">0.60c</span>, taking 16.7 ns. The higher-frequency one moves at <span class=\"fl-inline\">0.80c</span>, taking 12.5 ns. Launched together, their centers emerge about 4.2 ns apart. The frequency dependence of this delay also explains why a broad packet can spread.</p>",
    "heading": "Worked example - Timing two narrow pulses through the same guide",
    "kind": "example"
   },
   {
    "body": "<p>Which packet has the higher axial phase velocity, and would following a crest predict the arrival order correctly?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Since <span class=\"fl-inline\">v_pv_g=c^2</span>, the lower-frequency packet has the larger phase velocity, about <span class=\"fl-inline\">1.67c</span> versus <span class=\"fl-inline\">1.25c</span>. Following a crest would reverse the predicted order. The envelope forms through interference over a range of frequencies and moves with <span class=\"fl-inline\">d\\omega/d\\beta</span> in this narrow-band limit.</p>"
   },
   {
    "heading": "Self-check · Infer the cutoff from a delay",
    "kind": "check",
    "body": "<p>A narrow <span class=\"fl-inline\">10.0\\,\\mathrm{GHz}</span> pulse takes <span class=\"fl-inline\">25.0\\,\\mathrm{ns}</span> to cross <span class=\"fl-inline\">6.0\\,\\mathrm m</span> in a single mode of an empty guide. Neglect launch and detection delays. Find the cutoff frequency and guided wavelength using <span class=\"fl-inline\">c=3.0\\times10^8\\,\\mathrm{m/s}</span>.</p>",
    "answer": "<p>The measured group speed is <span class=\"fl-inline\">2.40\\times10^8\\,\\mathrm{m/s}=0.80c</span>. Inverting the dispersion relation,</p><span class=\"fl-display\">f_c=f\\sqrt{1-(v_g/c)^2}=6.0\\,\\mathrm{GHz}.</span><p>The phase speed is <span class=\"fl-inline\">c^2/v_g=1.25c</span>, so <span class=\"fl-inline\">\\lambda_g=v_p/f=37.5\\,\\mathrm{mm}</span>. Using the measured group speed in the wavelength formula would give <span class=\"fl-inline\">24\\,\\mathrm{mm}</span>.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Observing guided waves",
  "page": 11,
  "groups": [
   {
    "body": "<p>How can an invisible guide mode be measured without confusing field pattern, reflection, and instrument loading? Small electric or magnetic probes sample a selected local component. A movable probe reveals guide wavelength and standing-wave ratio, while phase-sensitive measurements separate forward and reflected waves. The probe itself must remain a controlled perturbation.</p>"
   },
   {
    "body": "<p>Take the load at <span class=\"fl-inline\">z=0</span> and the input region at <span class=\"fl-inline\">z&lt;0</span>. For the probe calculation use time factor <span class=\"fl-inline\">e^{i\\omega t}</span>, so a wave traveling toward the load has spatial factor <span class=\"fl-inline\">e^{-i\\beta z}</span>. This choice conjugates the phasors used with <span class=\"fl-inline\">e^{-i\\omega t}</span> earlier. Measurable positions of maxima and minima are unchanged.</p><p>Let <span class=\"fl-inline\">A</span> and <span class=\"fl-inline\">\\Gamma A</span> be the incident and reflected amplitudes of the same propagating mode at the load. With modal impedance <span class=\"fl-inline\">Z_g</span> and load impedance <span class=\"fl-inline\">Z_L</span>, the voltage reflection coefficient and standing-wave ratio are</p><span class=\"fl-display\">\\Gamma=\\frac{Z_L-Z_g}{Z_L+Z_g},\\quad\\mathrm{SWR}=\\frac{1+|\\Gamma|}{1-|\\Gamma|}</span><p>A weak electric probe must be oriented along a nonzero electric component. The ratio uses field amplitudes. A square-law instrument requires taking the square root of its maximum-to-minimum reading ratio.</p>",
    "heading": "Building the model"
   },
   {
    "body": "<p>At the termination the modal voltages add and the backward current carries the opposite sign. Thus <span class=\"fl-inline\">Z_L=Z_g(1+\\Gamma)/(1-\\Gamma)</span>, which gives the reflection coefficient above. At a probe position <span class=\"fl-inline\">z</span>, factor the incident wave out of the field.</p><span class=\"fl-display\">E(z)=Ae^{-i\\beta z}(1+\\Gamma e^{2i\\beta z})</span><p>The phase difference is <span class=\"fl-inline\">\\arg\\Gamma+2\\beta z</span>. At a maximum the two contributions are in phase, and at a minimum they differ by <span class=\"fl-inline\">\\pi</span>. For <span class=\"fl-inline\">0&lt;|\\Gamma|\\le1</span> the extrema are</p><span class=\"fl-display\">|E|_{\\max}=|A|(1+|\\Gamma|),\\qquad |E|_{\\min}=|A|(1-|\\Gamma|).</span><p>Consecutive maxima require a phase change of <span class=\"fl-inline\">2\\pi</span>, hence <span class=\"fl-inline\">\\Delta z=\\pi/\\beta=\\lambda_g/2</span>. The amplitude ratio supplies <span class=\"fl-inline\">|\\Gamma|</span>, and the location of a minimum supplies its phase modulo <span class=\"fl-inline\">2\\pi</span>. A matched load has no ripple from which to infer a phase.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A standing pattern is evidence of counterpropagating components, not proof that no net energy flows. When the reflected amplitude is smaller, the difference in forward and backward powers is positive. A matched termination removes the ideal reflection and leaves a traveling pattern with uniform sampled magnitude, though its phase still advances.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>For a matched load, reflection coefficient is zero and standing-wave ratio is one. For an ideal open or short line analog, reflection magnitude is one and a complete node appears in the appropriate component. Maxima spacing yields half the guide wavelength, which exceeds free-space wavelength above cutoff.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The scalar reflection formula assumes one mode and a defined modal impedance. A discontinuity can excite higher propagating or evanescent modes. Strong probes, large slots, imperfect calibration, and detector nonlinearity distort the pattern. Near a node, noise can make ratio estimates unstable.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A probe reading zero does not prove the entire electromagnetic field or power is zero; it may sample a node, the wrong component, or the wrong orientation. A standing wave does not necessarily imply equal forward and backward power unless minima go to zero.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Slotted-line measurements, vector network analyzers, directional couplers, bead-pull mapping, and field probes determine guide wavelength, reflection, impedance, and mode content. Calibration defines the measurement reference plane so a connector or adapter is not mistaken for the device under test.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-24T-13-14.webp\" alt=\"Standing Wave Probe · slots, probes, bends, and terminations reveal the guided field\"></button><figcaption>A movable probe samples maxima and minima from forward-reflected interference.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Take a load at <span class=\"fl-inline\">z=0</span> and use the convention <span class=\"fl-inline\">E(z)=A(e^{-i\\beta z}+\\Gamma e^{i\\beta z})</span> in the guide at <span class=\"fl-inline\">z&lt;0</span>. The guided wavelength is 8 cm. A minimum lies 1 cm before the load. Find the phase of <span class=\"fl-inline\">\\Gamma</span>.</p><p>Factor out the incident wave. The relative phase of the reflected term is <span class=\"fl-inline\">\\arg\\Gamma+2\\beta z</span>. A minimum requires this to be <span class=\"fl-inline\">\\pi</span> modulo <span class=\"fl-inline\">2\\pi</span>. At <span class=\"fl-inline\">z=-1\\,\\mathrm{cm}</span>,</p><span class=\"fl-display\">2\\beta z=2\\frac{2\\pi}{8\\,\\mathrm{cm}}(-1\\,\\mathrm{cm})=-\\frac{\\pi}{2}.</span><p>Thus <span class=\"fl-inline\">\\arg\\Gamma=3\\pi/2</span>, or <span class=\"fl-inline\">-90^\\circ</span>. The position fixes the phase. Measuring the depths of maxima and minima separately fixes the magnitude.</p>",
    "heading": "Worked example - Getting the reflection phase from a moving probe",
    "kind": "example"
   },
   {
    "body": "<p>If the measured maximum and minimum field amplitudes are in a ratio of 3 to 1, what fraction of the incident power is reflected?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Write the extrema as <span class=\"fl-inline\">|A|(1+|\\Gamma|)</span> and <span class=\"fl-inline\">|A|(1-|\\Gamma|)</span>. Their ratio is 3, so <span class=\"fl-inline\">|\\Gamma|=(3-1)/(3+1)=1/2</span>. The reflected power fraction is <span class=\"fl-inline\">|\\Gamma|^2=1/4</span>. Both waves are in the same mode, so their common power normalization cancels.</p>"
   },
   {
    "heading": "Self-check · Recover the complex load",
    "kind": "check",
    "body": "<p>The worked probe measurement gives <span class=\"fl-inline\">\\arg\\Gamma=-90^\\circ</span>. For the same load the field-amplitude ratio is <span class=\"fl-inline\">3</span>, giving <span class=\"fl-inline\">|\\Gamma|=1/2</span>. What is <span class=\"fl-inline\">Z_L/Z_g</span> with the stated time convention? Does the load absorb power?</p>",
    "answer": "<p>Insert <span class=\"fl-inline\">\\Gamma=-i/2</span> into the ratio of the modal voltage and current factors.</p><span class=\"fl-display\">\\frac{Z_L}{Z_g}=\\frac{1-i/2}{1+i/2}=\\frac{3-4i}{5}.</span><p>The positive real part is consistent with absorption for real positive <span class=\"fl-inline\">Z_g</span>. In the single-mode model <span class=\"fl-inline\">1-|\\Gamma|^2=0.75</span> of the incident power enters the load. The standing pattern still has both maxima and minima.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Waveguide plumbing",
  "page": 13,
  "groups": [
   {
    "body": "<p>How are bends, twists, tapers, windows, irises, junctions, and loads assembled without losing power to reflection or unwanted modes? Each discontinuity must rearrange surface currents and fields. Smooth geometry can transform a mode gradually, whereas an abrupt change stores reactive energy and launches reflected, evanescent, or higher-order modes.</p>"
   },
   {
    "body": "<p>Treat a uniform input guide connected to another structure through a finite transition. Expand fields on each side in the complete local mode set, including evanescent modes near the junction. Enforce tangential field continuity across apertures and conductor conditions on metal. For a slowly varying single-mode taper, an adiabatic approximation suppresses mode conversion.</p><span class=\"fl-display\">P_\\mathrm{in}=P_\\mathrm{out}+P_\\mathrm{reflected}+P_\\mathrm{loss}\\quad\\text{steady state}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Enclose a bend or junction by a surface cutting the uniform guides. The time average of the stored-energy derivative vanishes in periodic steady state. Poynting’s theorem then equates incoming power to all outgoing power plus dissipation. Include power leaving through any radiation aperture in the outward balance.</p><p>Fields at a discontinuity must also satisfy pointwise boundary conditions. Expand the fields on both sides in modes and match their tangential components over the opening. Evanescent terms can be needed to fit the field at an edge even when only one mode propagates far away. Their stored energy helps explain why a narrow iris can act as a reactive circuit element.</p><p>A matching section uses a different effect. The reflected waves from its two ends can cancel at its entrance when their phases and magnitudes are chosen together. A quarter guided wavelength gives a round-trip phase change of <span class=\"fl-inline\">\\pi</span>.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Plumbing is field engineering, not merely making the metal interior continuous. A bend that preserves the dominant mode in one plane may couple strongly in another. A twist rotates polarization over distance. A matched absorber must accept energy and dissipate it without sending a coherent wave back toward the source.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>For a lossless fitting, incident modal power must equal transmitted plus reflected propagating power. Reciprocity provides another check for passive linear structures. Making a taper longer and smoother should reduce reflection over an appropriate band. Fields near a sharp step may be large even if far-field reflection is small.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Adiabatic intuition fails near modal degeneracy or cutoff, where propagation constants approach one another or zero. Manufacturing tolerances, surface roughness, gaps, and material loss matter at short wavelengths. A scalar impedance transformer cannot describe substantial multi-mode conversion.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A right-angle metal pipe is not automatically a perfect microwave bend. Matching at one frequency does not ensure broad bandwidth. Evanescent modes carry no net power far from a uniform junction but are indispensable for satisfying local boundary conditions and storing reactive energy.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Waveguide components implement filters, power dividers, couplers, polarizers, transitions, phase shifters, and terminations. Design combines mode charts, equivalent circuits, full-wave simulation, and calibrated scattering measurements.</p>",
    "heading": "Applications"
   },
   {
    "body": "<p>A bend receives 10 W in one mode. A directional coupler measures 0.40 W reflected. At the output, mode-selective measurements find 8.8 W in the intended mode and 0.50 W in another propagating mode. How much power is unaccounted for?</p><p>Use a surface enclosing the bend and average over many cycles in steady state. Reflected power leaves through the input, and both forward modes leave through the output.</p><span class=\"fl-display\">P_{\\rm missing}=(10-0.40-8.8-0.50)\\,\\mathrm W=0.30\\,\\mathrm W.</span><p>The desired transmission is 88 percent. Only 3 percent is left for dissipation, radiation leakage or measurement error if all propagating channels have been counted. Measuring only the intended output would lump several different effects together.</p>",
    "heading": "Worked example - Finding where the missing power went",
    "kind": "example"
   },
   {
    "body": "<p>Suppose a redesigned bend eliminates reflection and unwanted mode conversion while dissipating the same 0.30 W. What useful power reaches the output, and why can fields near the bend still look complicated?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Power balance leaves <span class=\"fl-inline\">10.0-0.30=9.70\\,\\mathrm W</span> in the intended mode. Local evanescent fields can still be required to satisfy the wall conditions. Their amplitudes fall away from the transition, so complicated fields close to the bend can coexist with a clean outgoing mode far away.</p>"
   },
   {
    "heading": "Worked Example · Match a real load with a quarter-wave section",
    "kind": "example",
    "body": "<p>In a single-mode lossless model a line of impedance <span class=\"fl-inline\">Z_g=100\\,\\Omega</span> feeds a real <span class=\"fl-inline\">400\\,\\Omega</span> load. Insert a uniform section one quarter of its own guided wavelength long. Which characteristic impedance <span class=\"fl-inline\">Z_t</span> removes the input reflection at the design frequency?</p><p><b>Solution.</b> With time factor <span class=\"fl-inline\">e^{i\\omega t}</span> the forward and backward phase factors from the load back to the section entrance are <span class=\"fl-inline\">i</span> and <span class=\"fl-inline\">-i</span>. If the load wave amplitudes are <span class=\"fl-inline\">V^+</span> and <span class=\"fl-inline\">V^-</span>, adding the voltages and subtracting the backward current gives</p><span class=\"fl-display\">V_{\\rm in}=i(V^+-V^-)=i Z_t I_L</span><span class=\"fl-display\">I_{\\rm in}=\\frac{i}{Z_t}(V^++V^-)=\\frac{i}{Z_t}V_L.</span><p>Their ratio gives <span class=\"fl-inline\">Z_{\\rm in}=Z_t^2/Z_L</span>. Set this equal to <span class=\"fl-inline\">Z_g</span>.</p><span class=\"fl-display\">Z_t=\\sqrt{Z_g Z_L}=200\\,\\Omega</span><p>The load is still mismatched to the intermediate section. The net reflection vanishes as viewed from the input guide. This calculation neglects losses, higher modes and reactances at the junctions.</p>"
   },
   {
    "heading": "Self-check · Make the intermediate section twice as long",
    "kind": "check",
    "body": "<p>At the same frequency, double the length of this section from <span class=\"fl-inline\">\\lambda_t/4</span> to <span class=\"fl-inline\">\\lambda_t/2</span>. What impedance and voltage reflection coefficient now appear at the input guide?</p>",
    "answer": "<p>Each traveling component acquires a factor of <span class=\"fl-inline\">-1</span> between the load and the entrance. Both net voltage and net current therefore reverse, preserving their ratio. The input sees <span class=\"fl-inline\">400\\,\\Omega</span> and</p><span class=\"fl-display\">\\Gamma_{\\rm in}=\\frac{400-100}{400+100}=0.60.</span><p>The reflected power fraction is <span class=\"fl-inline\">0.60^2=0.36</span>. The quarter-wave cancellation was tied to the length as well as the intermediate impedance.</p>"
   }
  ]
 },
 {
  "id": "7",
  "title": "Waveguide modes",
  "page": 14,
  "groups": [
   {
    "body": "<p>How do multiple allowed patterns coexist, and when may one safely speak of the mode? TE and TM families are classified by which longitudinal field component vanishes. Each transverse index pair has its own cutoff, impedance, symmetry, loss, and coupling. Orthogonality lets ideal modes carry independent amplitudes in a uniform guide.</p>"
   },
   {
    "body": "<p>In a rectangular guide, TE modes have <i>E<sub>z</sub>=0</i> and a nonzero longitudinal magnetic field; TM modes have <i>B<sub>z</sub>=0</i> and a nonzero longitudinal electric field. Indices <i>m,n</i> count transverse variation. TE modes allow one index to vanish but not both; rectangular-guide TM modes require both indices nonzero. The guide is uniform and perfectly conducting.</p><span class=\"fl-display\">\\omega _{c,mn}=c\\sqrt{\\left(\\frac{m\\pi}a\\right)^2+\\left(\\frac{n\\pi}b\\right)^2}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Separate the axial dependence from the longitudinal field in an empty rectangular guide. A transverse magnetic mode has <span class=\"fl-inline\">B_z=0</span> and its longitudinal electric field must vanish on every side wall, giving</p><span class=\"fl-display\">E_z\\propto\\sin(m\\pi x/a)\\sin(n\\pi y/b).</span><p>Either zero index would make this field identically zero. For a transverse electric mode, <span class=\"fl-inline\">E_z=0</span> and the wall condition gives zero normal derivative of the longitudinal magnetic field. Its pattern is</p><span class=\"fl-display\">B_z\\propto\\cos(m\\pi x/a)\\cos(n\\pi y/b).</span><p>One zero index is possible. If both indices vanish, the transverse derivatives vanish and a uniform oscillating axial flux would require a nonzero electric circulation along the conducting perimeter. That candidate fails Faraday’s law.</p><p>The curl equations determine the transverse components. Orthogonality lets us project an excitation onto each pattern. Exceeding a mode’s cutoff allows it to propagate, but does not guarantee that a particular source couples to it.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The TE10 mode has the lowest cutoff when the broad side exceeds the narrow side. Operating between its cutoff and the next cutoff gives a useful single-mode band, but discontinuities still create local evanescent modes. Higher modes cause distinct phase delays and field patterns, leading to pulse distortion and hot spots if unintentionally excited.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>The TE00 label produces no physical wave in a simply connected hollow guide. TM modes cannot use a zero index in the rectangular case because the required longitudinal electric field would become trivial. A source or probe placed on a symmetry node cannot couple to an odd or even mode forbidden by overlap.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Finite conductivity makes modes attenuate differently. Dielectric loading can hybridize modes and alter classification. Nonuniform guides couple modes even when they are orthogonal locally. Close to cutoff, a small geometric or material change strongly changes the propagation constant.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Mode is not another word for frequency alone. Two modes at the same frequency can have different indices and propagation constants. A guide operating above the dominant cutoff is not automatically single-mode; the operating frequency must also lie below every competing-mode cutoff that can be excited.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Mode control determines power capacity, polarization purity, accelerator field symmetry, and measurement accuracy. Launchers and tapers are placed and oriented to maximize overlap with a desired mode and minimize overlap with competitors.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-24T-16-14.webp\" alt=\"Waveguide Modes · wall boundary conditions quantize transverse structure\"></button><figcaption>TE and TM patterns have distinct transverse indices, cutoffs, and probe overlaps.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>An empty rectangular guide has width 30 mm and height 12 mm. Would 11 GHz give operation with only the lowest mode allowed to propagate?</p><p>The lowest cutoff is <span class=\"fl-inline\">c/(2a)=5.0\\,\\mathrm{GHz}</span> for <span class=\"fl-inline\">\\mathrm{TE}_{10}</span>. Compare the next variation across the broad dimension with the first across the narrow dimension.</p><span class=\"fl-display\">f_{20}=\\frac ca=10.0\\,\\mathrm{GHz},\\qquad f_{01}=\\frac c{2b}=12.5\\,\\mathrm{GHz}.</span><p>A mode varying along both dimensions has cutoff at least <span class=\"fl-inline\">\\sqrt{f_{10}^2+f_{01}^2}</span>, still higher. At 11 GHz the <span class=\"fl-inline\">\\mathrm{TE}_{20}</span> mode can carry power along with <span class=\"fl-inline\">\\mathrm{TE}_{10}</span>. A symmetric launcher might excite one preferentially, but the guide permits both.</p>",
    "heading": "Worked example - Checking the next mode before choosing a frequency",
    "kind": "example"
   },
   {
    "body": "<p>Make the guide height 18 mm while keeping the width fixed. What is the new upper edge of the single-mode interval?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The <span class=\"fl-inline\">20</span> cutoff stays at 10 GHz. The <span class=\"fl-inline\">01</span> cutoff drops to <span class=\"fl-inline\">c/(2b)=8.33\\,\\mathrm{GHz}</span>. It is now the first competing mode, so only the interval from 5.0 to 8.33 GHz is single-mode, excluding the cutoffs themselves.</p>"
   },
   {
    "heading": "Self-check · Suppress one of two allowed modes",
    "kind": "check",
    "body": "<p>In the <span class=\"fl-inline\">30\\,\\mathrm{mm}</span> by <span class=\"fl-inline\">12\\,\\mathrm{mm}</span> guide at <span class=\"fl-inline\">11\\,\\mathrm{GHz}</span>, both <span class=\"fl-inline\">\\mathrm{TE}_{10}</span> and <span class=\"fl-inline\">\\mathrm{TE}_{20}</span> can propagate. Suppose two short <span class=\"fl-inline\">y</span>-directed electric sources of equal strength are centered at <span class=\"fl-inline\">x=a/4</span> and <span class=\"fl-inline\">3a/4</span> in the same transverse plane. Which of the two modes do they excite in phase? What changes if one drive reverses?</p>",
    "answer": "<p>Their overlap with <span class=\"fl-inline\">\\mathrm{TE}_{m0}</span> is proportional to the weighted sum of the two <span class=\"fl-inline\">\\sin(m\\pi x/a)</span> values. For the same drive phase,</p><span class=\"fl-display\">S_1=\\sin(\\pi/4)+\\sin(3\\pi/4)=\\sqrt2</span><span class=\"fl-display\">S_2=\\sin(\\pi/2)+\\sin(3\\pi/2)=0.</span><p>The symmetric drive suppresses <span class=\"fl-inline\">\\mathrm{TE}_{20}</span>. Reversing the second source replaces the sums by differences, giving <span class=\"fl-inline\">S_1=0</span> and <span class=\"fl-inline\">S_2=2</span>. The allowed frequencies have stayed the same.</p>"
   }
  ]
 },
 {
  "id": "8",
  "title": "Another way of looking at the guided waves",
  "page": 16,
  "groups": [
   {
    "body": "<p>Can cutoff and the unusual velocities be understood without beginning from separated differential equations? A guide mode can be pictured as a superposition of plane waves bouncing obliquely between walls. Their transverse wave-vector components interfere to satisfy the standing boundary, while their common axial component produces propagation.</p>"
   },
   {
    "body": "<p>Let a vacuum plane-wave component have magnitude <i>k=ω/c</i>, axial component <i>k<sub>z</sub>=β=kcosθ</i>, and fixed transverse component <i>k<sub>c</sub>=ksinθ</i>. Reflected components reverse transverse direction while retaining axial phase. Their superposition supplies the required wall nodes. The ray picture is interpretive and exact only for suitable mode decompositions.</p><span class=\"fl-display\">v_p=\\frac c{\\cos \\theta },\\quad v_g=c\\cos \\theta ,\\quad k_c=k\\sin \\theta</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Let <span class=\"fl-inline\">\\theta</span> be the angle of a constituent plane wave to the guide axis. Its wave vector has axial component <span class=\"fl-inline\">\\beta=k\\cos\\theta</span> and transverse component <span class=\"fl-inline\">k_c=k\\sin\\theta</span>. Reflection reverses the transverse component and preserves the axial component. Two opposite transverse directions can therefore form a standing pattern across the guide while both advance along it.</p><p>For a fixed axis position in the cross section a phase crest obeys <span class=\"fl-inline\">\\beta z-\\omega t=\\text{constant}</span>. Its axial speed is <span class=\"fl-inline\">\\omega/\\beta=c/\\cos\\theta</span>. Now compare a ray segment between reflections from walls separated by <span class=\"fl-inline\">a</span>.</p><span class=\"fl-display\">\\Delta z=a\\cot\\theta,\\qquad \\Delta t=\\frac{a}{c\\sin\\theta}</span><span class=\"fl-display\">\\frac{\\Delta z}{\\Delta t}=c\\cos\\theta=v_g</span><p>This is the axial speed of energy transport in the ideal guide. As cutoff is approached the ray becomes almost transverse. A crest can sweep far along the axis in little time while the energy advances very little.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The picture unifies geometry, cutoff, dispersion, and the product of phase and group velocities. A fixed transverse standing pattern requires a minimum total wave number. Above cutoff, extra wave number contributes to axial phase. The zigzag path makes group delay longer than straight free-space travel while allowing phase intersections to sweep rapidly.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>For small bounce angle, both velocities approach <i>c</i>. As angle approaches one quarter turn, axial group speed approaches zero. The trigonometric components reproduce the quadratic dispersion relation. The interpretation must agree with Poynting-vector power flow and not imply superluminal information.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>A literal ray path can mislead near features smaller than wavelength, in evanescent regions, or for complex multi-mode fields. Loss and dielectric dispersion alter the simple component speeds. The rigorous mode solution remains authoritative; the plane-wave construction is a complementary mental model.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Individual photons or energy packets should not be imagined as classical balls making perfectly specular bounces that locate them at every moment. The picture represents wave-vector components. The superluminal phase intersection is not a faster-than-light object.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The oblique-wave view helps choose dimensions, explain guide wavelength, estimate group delay, and understand why periodic loading can slow phase fronts for particle acceleration. It also makes the analogy between waveguide cutoff and a fixed transverse momentum transparent.</p>",
    "heading": "Applications"
   },
   {
    "body": "<p>A plane-wave component in a vacuum guide travels at <span class=\"fl-inline\">60^\\circ</span> to the axis, reflecting between walls separated by <span class=\"fl-inline\">a=30\\,\\mathrm{mm}</span>. How far does it advance along the guide between wall encounters?</p><p>The transverse projection of the path length <span class=\"fl-inline\">s</span> equals <span class=\"fl-inline\">a</span>. Its axial projection is <span class=\"fl-inline\">s\\cos\\theta</span>.</p><span class=\"fl-display\">s=\\frac a{\\sin60^\\circ}=34.6\\,\\mathrm{mm},\\qquad \\Delta z=\\frac a{\\tan60^\\circ}=17.3\\,\\mathrm{mm}.</span><p>The travel time is <span class=\"fl-inline\">s/c</span>, about 115 ps. Dividing the axial advance by that time gives <span class=\"fl-inline\">c\\cos60^\\circ=0.50c</span>. The reflected waves combine into a transverse standing pattern, while the energy advances with this reduced axial speed.</p>",
    "heading": "Worked example - Counting wall crossings on a zigzag path",
    "kind": "example"
   },
   {
    "body": "<p>As the frequency of this mode approaches cutoff from above, what happens to the ray angle, axial advance and time between wall encounters?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The transverse wave number is fixed. Since <span class=\"fl-inline\">\\sin\\theta=k_c/k</span>, the angle tends to <span class=\"fl-inline\">90^\\circ</span>. The axial advance <span class=\"fl-inline\">a/\\tan\\theta</span> tends to zero, while the path length approaches <span class=\"fl-inline\">a</span> and the time approaches <span class=\"fl-inline\">a/c</span>. The field can still oscillate across the guide even as the net axial group velocity vanishes.</p>"
   },
   {
    "heading": "Self-check · Convert a measured delay to a crossing count",
    "kind": "check",
    "body": "<p>A narrow pulse in a vacuum guide takes <span class=\"fl-inline\">2.0\\,\\mathrm{ns}</span> to advance <span class=\"fl-inline\">0.36\\,\\mathrm m</span>. Treat its mode as rays reflecting across a width of <span class=\"fl-inline\">30\\,\\mathrm{mm}</span>. What is the angle to the axis, and how many full wall spacings does one ray traverse in that time? Use <span class=\"fl-inline\">c=3.0\\times10^8\\,\\mathrm{m/s}</span>.</p>",
    "answer": "<p>The axial speed is <span class=\"fl-inline\">0.60c</span>, so <span class=\"fl-inline\">\\cos\\theta=0.60</span> and <span class=\"fl-inline\">\\theta\\simeq53.1^\\circ</span>. The total path length is <span class=\"fl-inline\">c\\Delta t=0.60\\,\\mathrm m</span>. Its transverse travel, with successive crossings counted positively, is</p><span class=\"fl-display\">c\\Delta t\\sin\\theta=(0.60)(0.80)\\,\\mathrm m=0.48\\,\\mathrm m.</span><p>That is <span class=\"fl-inline\">0.48/0.030=16</span> wall spacings. Unfolding the reflections gives the same result from <span class=\"fl-inline\">\\sqrt{(0.60)^2-(0.36)^2}\\,\\mathrm m</span>.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 18,
  "groups": [
   {
    "body": "<p><b>Problem.</b> A uniform lossless line has inductance <span class=\"fl-inline\">L'</span> and capacitance <span class=\"fl-inline\">C'</span> per unit length. Take current positive toward increasing <span class=\"fl-inline\">z</span>. Derive the wave equations for voltage and current and identify the wave speed.</p><p><b>Solution.</b> A segment of length <span class=\"fl-inline\">dz</span> has a series inductive drop <span class=\"fl-inline\">L'dz\\,\\partial_t I</span>. Its shunt capacitance draws current <span class=\"fl-inline\">C'dz\\,\\partial_t V</span>. In each case the input minus the output equals the indicated quantity. Divide by <span class=\"fl-inline\">dz</span> and take the limit.</p><span class=\"fl-display\">\\partial_z V=-L'\\partial_t I,\\qquad</span><span class=\"fl-display\">\\partial_z I=-C'\\partial_t V.</span><p>Differentiate the first equation in <span class=\"fl-inline\">z</span>, commute the mixed derivatives and substitute the second equation. Interchanging voltage and current gives the companion result.</p><span class=\"fl-display\">\\partial_z^2 V=L'C'\\partial_t^2 V,</span><span class=\"fl-display\">\\partial_z^2 I=L'C'\\partial_t^2 I.</span><p>Both waves have speed <span class=\"fl-inline\">v=1/\\sqrt{L'C'}</span>. The product <span class=\"fl-inline\">L'C'</span> has units <span class=\"fl-inline\">\\mathrm{s^2/m^2}</span>.</p><p><b>Loss check.</b> Series resistance <span class=\"fl-inline\">R'</span> and shunt conductance <span class=\"fl-inline\">G'</span> per length add <span class=\"fl-inline\">-R'I</span> and <span class=\"fl-inline\">-G'V</span> to the respective first-order equations. For waves proportional to <span class=\"fl-inline\">e^{i\\omega t-\\gamma z}</span> this gives</p><span class=\"fl-display\">\\gamma^2=(R'+i\\omega L')(G'+i\\omega C').</span><p>Without losses the forward solution is <span class=\"fl-inline\">\\gamma=i\\omega\\sqrt{L'C'}</span>. With passive loss the forward wave attenuates.</p>",
    "heading": "Worked Example 1 - Telegrapher equations",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A lossless line has <span class=\"fl-inline\">L'=250\\,\\mathrm{nH/m}</span> and <span class=\"fl-inline\">C'=100\\,\\mathrm{pF/m}</span>. Derive the voltage-current ratio for forward and backward waves with the same positive current reference.</p><p><b>Solution.</b> A forward wave proportional to <span class=\"fl-inline\">e^{i(\\omega t-\\beta z)}</span> has <span class=\"fl-inline\">\\beta=\\omega\\sqrt{L'C'}</span>. Inserting that wave in <span class=\"fl-inline\">\\partial_z V=-L'\\partial_t I</span> gives</p><span class=\"fl-display\">-i\\beta V^+=-i\\omega L'I^+,</span><span class=\"fl-display\">Z_0=\\frac{V^+}{I^+}=\\frac{\\omega L'}{\\beta}=\\sqrt{\\frac{L'}{C'}}.</span><p>The stated values give <span class=\"fl-inline\">Z_0=50\\,\\Omega</span> and <span class=\"fl-inline\">v=2.0\\times10^8\\,\\mathrm{m/s}</span>. A real ratio allows forward energy flow without any heat deposited along the line.</p><p><b>Check.</b> For a backward wave <span class=\"fl-inline\">\\partial_z</span> contributes <span class=\"fl-inline\">+i\\beta</span>, so <span class=\"fl-inline\">I^-=-V^-/Z_0</span> with current still referenced toward <span class=\"fl-inline\">+z</span>. This sign makes the power of the backward wave negative in that reference.</p>",
    "heading": "Worked Example 2 - Characteristic impedance",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A line with real <span class=\"fl-inline\">Z_0</span> ends in load <span class=\"fl-inline\">Z_L</span>. Derive the voltage reflection coefficient at the load. Compare a matched <span class=\"fl-inline\">50\\,\\Omega</span> line with the same line terminated in <span class=\"fl-inline\">55\\,\\Omega</span> or <span class=\"fl-inline\">45\\,\\Omega</span>.</p><p><b>Solution.</b> At the load the incident and reflected voltages add. The backward current has the opposite sign relative to its voltage. Let <span class=\"fl-inline\">\\Gamma=V^-/V^+</span> at this plane. Then</p><span class=\"fl-display\">Z_L=\\frac{V^++V^-}{(V^+-V^-)/Z_0}</span><span class=\"fl-display\">=Z_0\\frac{1+\\Gamma}{1-\\Gamma}.</span><p>Solving gives <span class=\"fl-inline\">\\Gamma=(Z_L-Z_0)/(Z_L+Z_0)</span>. At the match <span class=\"fl-inline\">\\Gamma=0</span>, so all the incident power goes into the load and there is no standing-wave modulation.</p><p><b>Check.</b> The two mismatches give <span class=\"fl-inline\">\\Gamma=1/21</span> and <span class=\"fl-inline\">\\Gamma=-1/19</span>, respectively. The negative sign reverses the reflected voltage. The reflected power fraction is <span class=\"fl-inline\">|\\Gamma|^2</span>, so both errors reflect less than <span class=\"fl-inline\">0.3\\%</span> of the incident power.</p>",
    "heading": "Worked Example 3 - Matched termination",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A <span class=\"fl-inline\">3\\,\\mathrm V</span> pulse travels on a <span class=\"fl-inline\">50\\,\\Omega</span> lossless line. Find the reflected pulse and the terminal voltage and current during overlap at an ideal open circuit. Repeat for a short circuit.</p><p><b>Solution.</b> The incident current is <span class=\"fl-inline\">3/50=0.060\\,\\mathrm A</span> toward the load. At an open end the total current must vanish. Since the backward contribution is <span class=\"fl-inline\">-V^-/Z_0</span>, cancellation requires <span class=\"fl-inline\">V^-=+3\\,\\mathrm V</span>. The voltage reflection coefficient is <span class=\"fl-inline\">+1</span>.</p><span class=\"fl-display\">V_{\\rm open}=6\\,\\mathrm V,\\qquad I_{\\rm open}=0.</span><p>At a short the total voltage must vanish. Now <span class=\"fl-inline\">V^-=-3\\,\\mathrm V</span>, so <span class=\"fl-inline\">\\Gamma=-1</span>. The backward pulse contributes another <span class=\"fl-inline\">+0.060\\,\\mathrm A</span> to the signed current.</p><span class=\"fl-display\">V_{\\rm short}=0,\\qquad I_{\\rm short}=0.120\\,\\mathrm A.</span><p><b>Check.</b> Either terminal has zero instantaneous power <span class=\"fl-inline\">VI</span>. The reflected pulse carries the incident energy away, even when the terminal voltage or current doubles.</p>",
    "heading": "Worked Example 4 - Open-line pulse",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A rectangular vacuum waveguide has width <span class=\"fl-inline\">a=25\\,\\mathrm{mm}</span> along <span class=\"fl-inline\">x</span> and height <span class=\"fl-inline\">b=10\\,\\mathrm{mm}</span> along <span class=\"fl-inline\">y</span>. Find the cutoff of the <span class=\"fl-inline\">\\mathrm{TE}_{10}</span> mode and the range in which it is the only propagating mode. Use <span class=\"fl-inline\">c\\approx3.00\\times10^8\\,\\mathrm{m/s}</span>.</p><p><b>Solution.</b> The electric field points along <span class=\"fl-inline\">y</span> and must vanish at the side walls <span class=\"fl-inline\">x=0,a</span>. The lowest allowed transverse pattern is proportional to <span class=\"fl-inline\">\\sin(\\pi x/a)</span>, with no variation along <span class=\"fl-inline\">y</span>. Its transverse wave number is <span class=\"fl-inline\">k_c=\\pi/a</span>. At cutoff the axial wave number is zero.</p><span class=\"fl-display\">\\omega_c=ck_c,\\qquad f_c=\\frac{c}{2a}=6.0\\,\\mathrm{GHz}.</span><p>The next candidates have <span class=\"fl-inline\">f_{20}=c/a=12\\,\\mathrm{GHz}</span> and <span class=\"fl-inline\">f_{01}=c/(2b)=15\\,\\mathrm{GHz}</span>. Modes with both indices nonzero start still higher than <span class=\"fl-inline\">f_{01}</span> here. The single-mode interval is <span class=\"fl-inline\">6&lt;f&lt;12</span> in gigahertz.</p><p><b>Check.</b> Doubling <span class=\"fl-inline\">a</span> halves the first cutoff. A hollow single-conductor guide has no independent zero-cutoff TEM mode to add to this count.</p>",
    "heading": "Worked Example 5 - TE10 cutoff",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A vacuum guide mode has cutoff frequency <span class=\"fl-inline\">6.0\\,\\mathrm{GHz}</span>. Drive it at <span class=\"fl-inline\">10\\,\\mathrm{GHz}</span>. Find the axial wave number and compare it with the wave number in free space.</p><p><b>Solution.</b> The boundary fixes <span class=\"fl-inline\">k_c=\\omega_c/c</span>. The total squared wave number is the sum of the transverse and axial contributions.</p><span class=\"fl-display\">\\beta^2+k_c^2=(\\omega/c)^2,</span><span class=\"fl-display\">\\beta=\\frac{\\omega}{c}\\sqrt{1-(f_c/f)^2}.</span><p>For a wave with phase <span class=\"fl-inline\">\\omega t-\\beta z</span> choose the positive root for travel toward <span class=\"fl-inline\">+z</span>. The square root is <span class=\"fl-inline\">\\sqrt{1-0.6^2}=0.8</span>. The free-space wave number is about <span class=\"fl-inline\">209\\,\\mathrm{rad/m}</span>, so <span class=\"fl-inline\">\\beta\\approx168\\,\\mathrm{rad/m}</span>. A forward wave can carry average power down the guide.</p><p><b>Check.</b> As <span class=\"fl-inline\">f</span> decreases toward <span class=\"fl-inline\">f_c</span> from above, <span class=\"fl-inline\">\\beta</span> approaches zero and the axial wavelength <span class=\"fl-inline\">2\\pi/\\beta</span> grows without bound. The transverse variation remains fixed.</p>",
    "heading": "Worked Example 6 - Above-cutoff propagation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> The same <span class=\"fl-inline\">6.0\\,\\mathrm{GHz}</span> cutoff mode is driven at <span class=\"fl-inline\">4.8\\,\\mathrm{GHz}</span> into a very long vacuum guide. Find the field decay length and the relative amplitude <span class=\"fl-inline\">3.0\\,\\mathrm{cm}</span> past the entrance.</p><p><b>Solution.</b> Now the axial wave number squared is negative. Choose the solution that remains bounded as <span class=\"fl-inline\">z</span> increases. Its amplitude varies as <span class=\"fl-inline\">e^{-\\alpha z}</span>, with</p><span class=\"fl-display\">\\alpha=\\frac{2\\pi f_c}{c}\\sqrt{1-(f/f_c)^2}</span><span class=\"fl-display\">=(40\\pi)(0.6)\\,\\mathrm{m^{-1}}\\approx75.4\\,\\mathrm{m^{-1}}.</span><p>The distance for a factor <span class=\"fl-inline\">1/e</span> is <span class=\"fl-inline\">1/\\alpha\\approx1.33\\,\\mathrm{cm}</span>. At <span class=\"fl-inline\">3.0\\,\\mathrm{cm}</span> the amplitude fraction is <span class=\"fl-inline\">e^{-75.4(0.030)}\\approx0.104</span>.</p><p><b>Check.</b> The field near the entrance is finite. A single decaying mode carries no time-averaged axial power to infinity in the ideal guide. If the section is short, matching at a second interface can allow transmission through the evanescent region.</p>",
    "heading": "Worked Example 7 - Below-cutoff decay",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A vacuum guide has cutoff <span class=\"fl-inline\">f_c=6.0\\,\\mathrm{GHz}</span> for one mode. At <span class=\"fl-inline\">10\\,\\mathrm{GHz}</span>, how far apart are equal-phase crests along the axis? Compare this guide wavelength with the free-space wavelength.</p><p><b>Solution.</b> At fixed time a displacement of one axial wavelength must change the phase by <span class=\"fl-inline\">2\\pi</span>. Using the dispersion relation,</p><span class=\"fl-display\">\\lambda_g=\\frac{2\\pi}{\\beta}</span><span class=\"fl-display\">=\\frac{\\lambda_0}{\\sqrt{1-(f_c/f)^2}}.</span><p>Here <span class=\"fl-inline\">\\lambda_0=c/f=3.0\\,\\mathrm{cm}</span>. Dividing by <span class=\"fl-inline\">0.8</span> gives <span class=\"fl-inline\">\\lambda_g=3.75\\,\\mathrm{cm}</span>. Part of the spatial variation required by the wave equation lies across the guide, so one axial phase cycle takes more distance.</p><p><b>Check.</b> Far above cutoff the square root approaches one and <span class=\"fl-inline\">\\lambda_g</span> approaches <span class=\"fl-inline\">\\lambda_0</span> for this mode. Other modes may then also propagate in the same guide.</p>",
    "heading": "Worked Example 8 - Guide wavelength",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Follow a crest of a single sinusoidal guide mode with fixed transverse wave number <span class=\"fl-inline\">k_c</span>. For <span class=\"fl-inline\">f=10\\,\\mathrm{GHz}</span> and <span class=\"fl-inline\">f_c=6.0\\,\\mathrm{GHz}</span> in vacuum, find the axial phase velocity. Can a message travel at that speed?</p><p><b>Solution.</b> Along the crest, <span class=\"fl-inline\">\\omega t-\\beta z</span> is constant. Differentiating that phase gives <span class=\"fl-inline\">\\omega-\\beta\\,dz/dt=0</span>. The dispersion relation then yields</p><span class=\"fl-display\">v_p=\\frac{\\omega}{\\beta}</span><span class=\"fl-display\">=\\frac{c}{\\sqrt{1-(f_c/f)^2}}=1.25c.</span><p>The crest advances one guide wavelength in one period. With <span class=\"fl-inline\">\\lambda_g=3.75\\,\\mathrm{cm}</span> and <span class=\"fl-inline\">T=0.10\\,\\mathrm{ns}</span> the ratio is <span class=\"fl-inline\">3.75\\times10^8\\,\\mathrm{m/s}</span>.</p><p><b>Check.</b> As the axial wave number tends to zero at cutoff the phase speed grows without bound. A perfectly periodic crest has no unique starting marker. Transmitting a change requires more than one frequency, so this speed cannot be used as the arrival speed of new information.</p>",
    "heading": "Worked Example 9 - Phase velocity",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A narrowband pulse centered at <span class=\"fl-inline\">10\\,\\mathrm{GHz}</span> travels <span class=\"fl-inline\">1.2\\,\\mathrm m</span> in a single mode with <span class=\"fl-inline\">6.0\\,\\mathrm{GHz}</span> cutoff. Estimate its delay in a lossless vacuum guide. Compare with free space.</p><p><b>Solution.</b> At fixed transverse wave number the dispersion law is <span class=\"fl-inline\">\\omega^2=c^2(\\beta^2+k_c^2)</span>. Differentiating with respect to <span class=\"fl-inline\">\\beta</span> gives</p><span class=\"fl-display\">2\\omega\\frac{d\\omega}{d\\beta}=2c^2\\beta,</span><span class=\"fl-display\">v_g=\\frac{c^2\\beta}{\\omega}=c\\sqrt{1-(f_c/f)^2}.</span><p>Here <span class=\"fl-inline\">v_g=0.80c</span>. The envelope delay is about <span class=\"fl-inline\">1.2/(0.80c)=5.0\\,\\mathrm{ns}</span>, compared with <span class=\"fl-inline\">4.0\\,\\mathrm{ns}</span> in free space. The single-mode energy velocity is also <span class=\"fl-inline\">0.80c</span> in this ideal guide.</p><p><b>Check.</b> Near cutoff the group velocity decreases and the delay rises. If the pulse spectrum samples a wide range of group velocities, the envelope spreads and one delay no longer describes its shape.</p>",
    "heading": "Worked Example 10 - Group velocity",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An empty lossless guide has measured phase velocity <span class=\"fl-inline\">1.25c</span>. Infer the group velocity from the dispersion law. Does the same product of velocities hold for a dielectric filling?</p><p><b>Solution.</b> For the mode under study, <span class=\"fl-inline\">v_p=\\omega/\\beta</span>. Differentiation of the vacuum dispersion law at fixed transverse pattern gives <span class=\"fl-inline\">v_g=c^2\\beta/\\omega</span>. Multiplication cancels the axial wave number.</p><span class=\"fl-display\">v_pv_g=\\frac{\\omega}{\\beta}\\frac{c^2\\beta}{\\omega}=c^2.</span><p>The inferred group velocity is <span class=\"fl-inline\">c^2/(1.25c)=0.80c</span>. Both velocities approach <span class=\"fl-inline\">c</span> far above cutoff in this vacuum model.</p><p><b>Extension.</b> With a uniform nondispersive filling of refractive index <span class=\"fl-inline\">n</span>, replace <span class=\"fl-inline\">c</span> by <span class=\"fl-inline\">c/n</span> throughout, giving <span class=\"fl-inline\">v_pv_g=c^2/n^2</span>. If <span class=\"fl-inline\">n</span> varies with frequency, differentiating <span class=\"fl-inline\">\\beta^2+k_c^2=n^2\\omega^2/c^2</span> also differentiates <span class=\"fl-inline\">n</span>. The product then becomes</p><span class=\"fl-display\">v_pv_g=\\frac{c^2}{n(n+\\omega\\,dn/d\\omega)}</span><p>for a transparent filling with the same fixed transverse pattern.</p>",
    "heading": "Worked Example 11 - Velocity product",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A probe samples one field component in a guide with a partial reflection. Adjacent maxima lie <span class=\"fl-inline\">1.875\\,\\mathrm{cm}</span> apart. Determine the guide wavelength and predict how the maxima move if the reflection phase increases by <span class=\"fl-inline\">\\pi/2</span> at the same reference plane.</p><p><b>Solution.</b> Use <span class=\"fl-inline\">e^{i\\omega t}</span> and write the field phasor as a forward wave plus a reflected wave with relative amplitude <span class=\"fl-inline\">r&gt;0</span> and phase <span class=\"fl-inline\">\\phi</span> at <span class=\"fl-inline\">z=0</span>.</p><span class=\"fl-display\">E=A(e^{-i\\beta z}+r e^{i(\\beta z+\\phi)}).</span><p>The squared magnitude contains a term <span class=\"fl-inline\">2r|A|^2\\cos(2\\beta z+\\phi)</span>. Consecutive maxima therefore satisfy</p><span class=\"fl-display\">2\\beta\\Delta z=2\\pi,\\qquad</span><span class=\"fl-display\">\\Delta z=\\pi/\\beta=\\lambda_g/2.</span><p>The inferred guide wavelength is <span class=\"fl-inline\">3.750\\,\\mathrm{cm}</span>. The spacing measures the wavelength even if the reflection phase is unknown.</p><p><b>Phase check.</b> Track a fixed maximum by keeping <span class=\"fl-inline\">2\\beta z+\\phi</span> constant. An increase of <span class=\"fl-inline\">\\pi/2</span> moves it by <span class=\"fl-inline\">-\\pi/(4\\beta)=-\\lambda_g/8</span>, about <span class=\"fl-inline\">-4.69\\,\\mathrm{mm}</span>. All maxima shift together, leaving the spacing unchanged.</p>",
    "heading": "Worked Example 12 - Standing-wave spacing",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A calibrated probe gives maximum and minimum field amplitudes of <span class=\"fl-inline\">6</span> and <span class=\"fl-inline\">2\\,\\mathrm{V/m}</span> along a lossless guide carrying one mode. Find the standing-wave ratio, reflection magnitude and fraction of incident power reflected.</p><p><b>Solution.</b> Let <span class=\"fl-inline\">A</span> and <span class=\"fl-inline\">B</span> be the nonnegative forward and reflected amplitudes of the sampled component, with <span class=\"fl-inline\">B\\le A</span>. Constructive and destructive interference give <span class=\"fl-inline\">A+B=6</span> and <span class=\"fl-inline\">A-B=2</span> in volts per meter. Thus <span class=\"fl-inline\">A=4\\,\\mathrm{V/m}</span> and <span class=\"fl-inline\">B=2\\,\\mathrm{V/m}</span>.</p><span class=\"fl-display\">\\mathrm{SWR}=\\frac{A+B}{A-B}=3,\\qquad</span><span class=\"fl-display\">|\\Gamma|=\\frac{\\mathrm{SWR}-1}{\\mathrm{SWR}+1}=\\frac12.</span><p>The two waves have the same modal impedance, so the reflected power fraction is <span class=\"fl-inline\">|\\Gamma|^2=1/4</span>. Three quarters of the incident power continues as net forward flow.</p><p><b>Check.</b> The extrema alone cannot give the reflection phase. Locate a maximum relative to a known reference plane or measure the complex field there. A detector proportional to power would require taking the square root of the maximum-to-minimum reading ratio first.</p>",
    "heading": "Worked Example 13 - Standing-wave ratio",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A short electric probe rotates in a linearly polarized field at one fixed point in a guide. The rms signal is <span class=\"fl-inline\">8\\,\\mathrm{mV}</span> when aligned with the field. Predict its readings at <span class=\"fl-inline\">60^\\circ</span> and <span class=\"fl-inline\">90^\\circ</span> to the field. What can be learned from a zero?</p><p><b>Solution.</b> For a weakly coupled probe of effective length <span class=\"fl-inline\">\\ell_{\\rm eff}</span> pointing along <span class=\"fl-inline\">\\hat{\\mathbf u}</span> the induced voltage is proportional to the local projection,</p><span class=\"fl-display\">\\tilde V=\\ell_{\\rm eff}\\,\\hat{\\mathbf u}\\cdot\\tilde{\\mathbf E}.</span><p>The rms magnitude is <span class=\"fl-inline\">8|\\cos\\theta|</span> millivolts. It falls to <span class=\"fl-inline\">4\\,\\mathrm{mV}</span> at <span class=\"fl-inline\">60^\\circ</span> and to zero at <span class=\"fl-inline\">90^\\circ</span>. A detector proportional to squared voltage reads a quarter of its aligned value at <span class=\"fl-inline\">60^\\circ</span>.</p><p><b>Check.</b> Rotate the probe before moving it. A recovered signal identifies a polarization null. If every direction gives zero, sample nearby points to look for an electric node. A small loop can sense changing magnetic flux even where this electric probe reads zero.</p>",
    "heading": "Worked Example 14 - Probe orientation",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why can a lossless line have a real characteristic impedance?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A forward wave has <span class=\"fl-inline\">I^+=V^+/Z_0</span>, so an rms voltage <span class=\"fl-inline\">V^+</span> transports average power <span class=\"fl-inline\">|V^+|^2/Z_0</span>. This energy flows along the line. A matched load can absorb it at the far end even though no part of the lossless line dissipates it.</p>"
   },
   {
    "body": "<p><b>Question.</b> What fixes a hollow guide's cutoff?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The conducting walls restrict the transverse pattern and fix its wave number <span class=\"fl-inline\">k_c</span>. Propagation requires a real nonzero axial wave number, so <span class=\"fl-inline\">\\omega^2/c^2</span> must exceed <span class=\"fl-inline\">k_c^2</span> in a vacuum guide. For the first half wave across width <span class=\"fl-inline\">a</span>, <span class=\"fl-inline\">k_c=\\pi/a</span>.</p>"
   },
   {
    "body": "<p><b>Question.</b> Does below cutoff mean zero field everywhere?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. A single evanescent solution decays as <span class=\"fl-inline\">e^{-\\alpha z}</span> from the entrance and can be appreciable over a distance of order <span class=\"fl-inline\">1/\\alpha</span>. A second structure within that region can couple to the field even though it would decay away in a very long uniform guide.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why may the axial phase velocity in a vacuum waveguide exceed <span class=\"fl-inline\">c</span>?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A fixed-phase point moves at <span class=\"fl-inline\">\\omega/\\beta</span>. The axial wave number <span class=\"fl-inline\">\\beta</span> is smaller than the total <span class=\"fl-inline\">\\omega/c</span> because the walls impose transverse variation. The resulting fast phase pattern does not convey a new signal at that speed.</p>"
   },
   {
    "body": "<p><b>Question.</b> What moves with group velocity in the ideal single-mode limit?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> In a uniform lossless vacuum guide a narrowband envelope travels at <span class=\"fl-inline\">d\\omega/d\\beta</span> when distortion is small. The ratio of axial power to electromagnetic energy per unit length gives the same velocity for that mode. Individual crests can move faster through the envelope.</p>"
   },
   {
    "body": "<p><b>Question.</b> Can a pattern with stationary maxima and minima have nonzero net power flow?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. A partial reflection creates a stationary modulation, but the two traveling powers need not be equal. For reflection magnitude <span class=\"fl-inline\">r</span> the net power is <span class=\"fl-inline\">P_{\\rm in}(1-r^2)</span>. A pure standing wave has <span class=\"fl-inline\">r=1</span> and zero net power.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why are evanescent modes needed at a junction?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> At a sudden change of cross section the incoming propagating pattern alone usually cannot satisfy the local field conditions at every point. Evanescent modes add transverse patterns that allow matching near the junction. Their amplitudes decay away from it, leaving only the propagating modes far away.</p>"
   },
   {
    "body": "<p><b>Question.</b> What defines a useful single-mode band?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Choose frequencies above the desired mode's cutoff and below the lowest competing cutoff. For the <span class=\"fl-inline\">25</span> by <span class=\"fl-inline\">10\\,\\mathrm{mm}</span> guide in the example that interval runs from <span class=\"fl-inline\">6</span> to <span class=\"fl-inline\">12\\,\\mathrm{GHz}</span>, excluding the endpoints. Practical operation leaves a margin because dispersion grows near cutoff.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 32,
  "groups": [
   {
    "body": "<p>A long line's characteristic impedance is not its end-to-end resistance. Hollow waveguides carry vector field modes, not an undefined current in empty space. Cutoff is mode-specific, and below-cutoff fields can exist locally while decaying. Guide wavelength differs from free-space wavelength. Phase velocity can exceed <i>c</i> because a phase crest is not energy or information; group and energy velocities remain subluminal in the ideal model. A zero probe reading can be a node or polarization mismatch. Discontinuities require evanescent modes locally. TE00 is not a hollow-guide mode, rectangular TM modes require two nonzero indices, and operation above TE10 cutoff is not automatically single-mode.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Distributed inductance and capacitance make voltage and current propagate with a geometry-defined speed and characteristic impedance. A hollow rectangular conductor supports TE and TM patterns whose transverse boundaries impose nonzero wave-number eigenvalues. A mode propagates only above its cutoff; below it the axial field is evanescent. Dispersion makes axial phase velocity exceed <i>c</i> while group and energy velocity stay below it, with an ideal product of <i>c<sup>2</sup></i>. Reflections create standing patterns from which guide wavelength and reflection magnitude can be measured. Bends, irises, tapers, and loads redistribute modes while obeying Poynting power balance. Orthogonality and cutoff charts support single-mode design, while the oblique-wave picture provides a complementary geometric explanation.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\frac{\\partial V}{\\partial z}=-L'\\frac{\\partial I}{\\partial t},\\quad\\frac{\\partial I}{\\partial z}=-C'\\frac{\\partial V}{\\partial t},\\quad Z_0=\\sqrt{\\frac{L'}{C'}}</span>",
    "heading": "24-1 The transmission line"
   },
   {
    "body": "<span class=\"fl-display\">k^2=\\frac{\\omega ^2}{c^2}=\\beta ^2+k_c^2,\\quad k_c^2=\\left(\\frac{m\\pi}a\\right)^2+\\left(\\frac{n\\pi}b\\right)^2</span>",
    "heading": "24-2 The rectangular waveguide"
   },
   {
    "body": "<span class=\"fl-display\">\\omega _c=ck_c,\\quad\\beta =\\sqrt{\\frac{\\omega ^2}{c^2}-k_c^2}</span>",
    "heading": "24-3 The cutoff frequency"
   },
   {
    "body": "<span class=\"fl-display\">v_p=\\frac\\omega \\beta &gt;c,\\quad v_g=\\frac{d\\omega }{d\\beta }=\\frac{c^2\\beta }\\omega &lt;c,\\quad v_pv_g=c^2</span>",
    "heading": "24-4 The speed of the guided waves"
   },
   {
    "body": "<span class=\"fl-display\">\\Gamma=\\frac{Z_L-Z_g}{Z_L+Z_g},\\quad\\mathrm{SWR}=\\frac{1+|\\Gamma|}{1-|\\Gamma|}</span>",
    "heading": "24-5 Observing guided waves"
   },
   {
    "body": "<span class=\"fl-display\">P_\\mathrm{in}=P_\\mathrm{out}+P_\\mathrm{reflected}+P_\\mathrm{loss}\\quad\\text{steady state}</span>",
    "heading": "24-6 Waveguide plumbing"
   },
   {
    "body": "<span class=\"fl-display\">\\omega _{c,mn}=c\\sqrt{\\left(\\frac{m\\pi}a\\right)^2+\\left(\\frac{n\\pi}b\\right)^2}</span>",
    "heading": "24-7 Waveguide modes"
   },
   {
    "body": "<span class=\"fl-display\">v_p=\\frac c{\\cos \\theta },\\quad v_g=c\\cos \\theta ,\\quad k_c=k\\sin \\theta</span>",
    "heading": "24-8 Another way of looking at the guided waves"
   },
   {
    "body": "<ul><li><b>transmission line.</b> A distributed two-conductor structure described by position-dependent voltage and current.</li><li><b>inductance per length.</b> Magnetic storage parameter <i>L'</i> of a uniform line.</li><li><b>capacitance per length.</b> Electric storage parameter <i>C'</i> of a uniform line.</li><li><b>characteristic impedance.</b> The voltage-current ratio of a pure traveling line wave.</li><li><b>reflection coefficient.</b> The complex ratio of reflected to incident modal amplitude at a reference plane.</li><li><b>rectangular waveguide.</b> A hollow conducting guide with a rectangular cross-section.</li><li><b>TE mode.</b> A guide mode with zero longitudinal electric field.</li><li><b>TM mode.</b> A guide mode with zero longitudinal magnetic field.</li><li><b>cutoff.</b> The frequency at which a mode's axial propagation constant changes from evanescent to propagating.</li><li><b>evanescent field.</b> A non-propagating modal component that decays exponentially in a uniform passive region.</li><li><b>propagation constant.</b> The axial phase accumulation per unit length for a propagating mode.</li><li><b>guide wavelength.</b> The axial distance for one full modal phase cycle.</li><li><b>phase velocity.</b> The axial speed of a constant-phase point.</li><li><b>group velocity.</b> The derivative of frequency with respect to axial wave number for a modal packet.</li><li><b>standing-wave ratio.</b> The ratio of maximum to minimum sampled magnitude in a forward-reflected interference pattern.</li><li><b>mode matching.</b> Expansion in local modes and enforcement of interface field conditions.</li><li><b>single-mode band.</b> A frequency interval with one desired propagating mode and no competing propagating modes.</li><li><b>adiabatic taper.</b> A slowly varying transition designed to keep power in one evolving local mode.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
