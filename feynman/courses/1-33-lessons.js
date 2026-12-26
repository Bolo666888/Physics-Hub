Feynman.add('1-33', 'lessons', [
 {
  "id": "1",
  "title": "The electric vector of light",
  "page": 6,
  "groups": [
   {
    "body": "<p>In a source-free homogeneous region, a plane electromagnetic wave has <b><i>E</i></b> <i>perpendicular to</i> <b><i>k</i></b> and <b><i>B</i></b> <i>perpendicular to</i> <b><i>k</i></b>, with <b><i>E</i></b>, <b><i>B</i></b>, and propagation direction mutually perpendicular. The electric field's direction within the transverse plane is not fixed by propagation alone.</p><p>Let</p><span class=\"fl-display\">E_x=A_x\\cos \\omega  t,\\quad  E_y=A_y\\cos (\\omega  t+\\delta )</span><p>at one location. If <i>δ=0</i> or <i>π</i>, the two components rise and fall in fixed proportion and the endpoint moves on a line. If <i>A<sub>x</sub>=A<sub>y</sub></i> and <i>δ=±π/2</i>, the endpoint moves on a circle. Every other stable combination generally traces an ellipse.</p><p>Eliminating time yields the polarization ellipse:</p><span class=\"fl-display\">\\left(\\frac{E_x}{A_x}\\right)^2+\\left(\\frac{E_y}{A_y}\\right)^2-2\\frac{E_xE_y}{A_xA_y}\\cos \\delta =\\sin ^2\\delta</span><p>Linear and circular states are special ellipses. The sense of rotation depends on the sign of <i>δ</i>, the chosen time factor, the propagation direction, and the viewer's direction. State those before using \"right\" or \"left.\"</p>",
    "heading": "Transverse components",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Classify <b><i>J</i></b><i>=(3,4)<sup>T</sup>/5</i>.</p><p><b>Solution.</b> Both entries are real and in phase, so the field is linear. Its angle from <i>+x</i> is</p><span class=\"fl-display\">\\psi=\\tan^{-1}(4/3)=53.1^\\circ</span><p><b>Interpretation.</b> Unequal component amplitudes do not imply elliptical polarization when relative phase is zero.</p><p><b>Reasonableness check.</b> The normalized squared amplitudes sum to one.</p>",
    "heading": "Worked Example 1 - Classifying a Jones vector",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Classify <span class=\"fl-inline\">\\mathbf J_1=(1,i)^T/\\sqrt2</span> and <span class=\"fl-inline\">\\mathbf J_2=(2,i)^T/\\sqrt5</span> with the convention <span class=\"fl-inline\">e^{i(kz-\\omega t)}</span>.</p><p><b>Solution.</b> At <span class=\"fl-inline\">z=0</span>, take the real parts after multiplying by <span class=\"fl-inline\">e^{-i\\omega t}</span>. The factor <span class=\"fl-inline\">i</span> turns the second component into a positive sine.</p><span class=\"fl-display\">\\mathbf E_1=\\frac1{\\sqrt2}(\\cos\\omega t,\\sin\\omega t),</span><span class=\"fl-display\">\\mathbf E_2=\\frac1{\\sqrt5}(2\\cos\\omega t,\\sin\\omega t).</span><p>For the first vector <span class=\"fl-inline\">E_x^2+E_y^2=1/2</span>, a circle. The second obeys</p><span class=\"fl-display\">\\frac{E_x^2}{4/5}+\\frac{E_y^2}{1/5}=1.</span><p>Its semiaxes lie along <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">y</span>, with ratio <span class=\"fl-inline\">2</span> to <span class=\"fl-inline\">1</span>. Both fields start on the positive <span class=\"fl-inline\">x</span> axis and move toward positive <span class=\"fl-inline\">y</span> at this location. Removing the factor <span class=\"fl-inline\">i</span> puts the components in phase and produces linear polarization in both cases.</p>",
    "heading": "Worked Example 2 - Circular and elliptical cases",
    "kind": "example"
   },
   {
    "body": "<p>The <i>x</i> and <i>y</i> entries are measurable spatial field components. The real and imaginary parts of a complex amplitude encode phase; they are not additional physical directions. Multiplying an entire Jones vector by <i>i</i> shifts time origin by a quarter cycle but does not change the polarization state. Multiplying only one component by <i>i</i> changes relative phase and therefore can change linear to elliptical polarization.</p>",
    "heading": "Complex notation is not extra space",
    "major": true
   },
   {
    "body": "<p>A perfectly monochromatic deterministic transverse field is fully polarized. Real sources have finite bandwidth and fluctuating emitting regions. If relative component amplitudes and phases vary faster than the detector averages, no fixed ellipse describes the averaged beam. <b>Unpolarized</b> light has no preferred polarization in its second-order statistics. <b>Partially polarized</b> light combines a polarized component with random fluctuations.</p><p>Jones vectors alone cannot represent unpolarized mixtures. Stokes parameters or a coherence matrix can. The degree of polarization satisfies <i>0≤ P≤1</i>. A rotating analyzer yielding constant intensity rules out a fixed linear polarization but does not by itself distinguish circular polarization from unpolarized light; both give analyzer-angle-independent ideal intensity.</p>",
    "heading": "Unpolarized and partially polarized light",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Ideal unpolarized light of intensity <i>I<sub>0</sub>=12.0 W m<sup>−2</sup></i> enters an ideal linear polarizer.</p><p><b>Solution.</b> Averaging <i>cos<sup>2</sup>θ</i> over uniformly random linear directions gives <i>1/2</i>:</p><span class=\"fl-display\">I=\\frac12 I_0=6.00\\ \\mathrm{W\\,m^{-2}}</span><p>The transmitted light is linearly polarized along the pass axis.</p><p><b>Reasonableness check.</b> Rotating the first ideal polarizer does not change the mean transmission for unpolarized input.</p>",
    "heading": "Worked Example 3 - Unpolarized light through a polarizer",
    "kind": "example"
   },
   {
    "body": "<p>An analyzer transmits constant intensity as it rotates. Is the incident beam necessarily unpolarized?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Ideal circularly polarized light also has equal projection intensity on every linear analyzer axis. Add a quarter-wave plate before the analyzer or measure full Stokes parameters.</p>"
   },
   {
    "heading": "Self-check · Distinguishing two rotating fields",
    "kind": "check",
    "body": "<p>The second component of <span class=\"fl-inline\">\\mathbf J_1</span> is changed from <span class=\"fl-inline\">i/\\sqrt2</span> to <span class=\"fl-inline\">-i/\\sqrt2</span>. Can a rotating ideal linear analyzer reveal this reversal? What happens if a plate first multiplies the <span class=\"fl-inline\">y</span> component by <span class=\"fl-inline\">-i</span>?</p>",
    "answer": "<p>For an analyzer at angle <span class=\"fl-inline\">\\alpha</span> the two transmitted intensity fractions are identical.</p><span class=\"fl-display\">\\frac12|\\cos\\alpha\\pm i\\sin\\alpha|^2=\\frac12.</span><p>The plate instead converts the two inputs to <span class=\"fl-inline\">(1,\\pm1)^T/\\sqrt2</span>. These linear polarizations are perpendicular. An analyzer at <span class=\"fl-inline\">+45^\\circ</span> then transmits the original state completely and blocks the reversed one.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Polarization of scattered light",
  "page": 7,
  "groups": [
   {
    "body": "<p>An incident electric field drives bound charges. An accelerating charge radiates most strongly perpendicular to its acceleration and not along the acceleration axis. For a small driven dipole with acceleration direction <span class=\"fl-inline\">\\hat{\\mathbf{a}}</span>, far-field intensity toward unit direction <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span> scales as</p><span class=\"fl-display\">I\\propto|\\hat{\\mathbf n}\\times(\\hat{\\mathbf n}\\times\\hat{\\mathbf a})|^2=1-(\\hat{\\mathbf n}\\cdot \\hat{\\mathbf a})^2</span><p>At <i>90°</i> to an unpolarized incident beam, one incident polarization drives charges along the observer's line of sight and cannot radiate toward the observer. The perpendicular drive component does radiate. The side-scattered light is therefore strongly linearly polarized.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-33T-08-16.webp\" alt=\"Right-angle dipole scattering is linearly polarized · 90-degree observer · scattered E is along dipole motion\"></button><figcaption>At right-angle scattering, dipoles cannot radiate along their motion, selecting one observed polarization.</figcaption></figure>",
    "heading": "Driven charges and dipole radiation",
    "major": true
   },
   {
    "body": "<p>Choose the scattering plane to be <span class=\"fl-inline\">xz</span> with the incident beam along <span class=\"fl-inline\">z</span>. An observer at angle <span class=\"fl-inline\">\\Theta</span> from the incident beam looks along <span class=\"fl-inline\">\\hat{\\mathbf n}=(\\sin\\Theta,0,\\cos\\Theta)</span>. Unpolarized incident light supplies equal mean intensity in the <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">y</span> drives.</p><p>The <span class=\"fl-inline\">y</span> drive is perpendicular to every viewing direction in this plane. Give it scattered intensity <span class=\"fl-inline\">I_0</span>. For the <span class=\"fl-inline\">x</span> drive the projection factor in the dipole law is <span class=\"fl-inline\">1-\\sin^2\\Theta</span>. The two measured intensities are therefore</p><span class=\"fl-display\">I_\\perp=I_0,\\qquad I_\\parallel=I_0\\cos^2\\Theta.</span><p>At <span class=\"fl-inline\">60^\\circ</span> the second intensity is a quarter of the first. Turning an analyzer from one direction to the other gives a four-to-one change. At <span class=\"fl-inline\">90^\\circ</span> the weaker contribution vanishes altogether.</p>",
    "heading": "Predicting the polarization at an intermediate angle"
   },
   {
    "body": "<p><b>Problem.</b> Incident light travels along <span class=\"fl-inline\">+z</span> and drives an isotropic point dipole. An observer lies along <span class=\"fl-inline\">+x</span>. Which incident electric component contributes to the scattered radiation?</p><p><b>Solution.</b> Write the incident field as <span class=\"fl-inline\">(E_x,E_y,0)</span>. The scattered electric field is proportional to its projection onto the plane perpendicular to the viewing direction.</p><span class=\"fl-display\">\\mathbf E_\\perp=\\mathbf E-(\\hat{\\mathbf n}\\cdot\\mathbf E)\\hat{\\mathbf n}.</span><p>With <span class=\"fl-inline\">\\hat{\\mathbf n}=\\hat{\\mathbf x}</span> this gives <span class=\"fl-inline\">(0,E_y,0)</span>. A purely <span class=\"fl-inline\">x</span>-polarized incident field gives no radiation toward this observer. Whenever a scattered field is present here, it is linearly polarized along <span class=\"fl-inline\">y</span>, perpendicular to the <span class=\"fl-inline\">xz</span> scattering plane.</p><p>Real skylight can be less polarized because of multiple scattering, aerosols, ground reflection and the angular extent of the Sun. A linear filter can reduce the polarized component by placing its transmission axis perpendicular to that component.</p>",
    "heading": "Worked Example 4 - Right-angle scattering",
    "kind": "example"
   },
   {
    "body": "<p>Why is light scattered exactly along a dipole's oscillation direction absent in the far field?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Electromagnetic radiation is transverse. The acceleration component perpendicular to the observation direction generates the radiative field; along the acceleration axis that component is zero.</p>"
   },
   {
    "heading": "Worked Example 4A · Inferring a scattering angle from an analyzer",
    "kind": "example",
    "body": "<p>With an unpolarized incident beam, an ideal rotating analyzer on the scattered light gives maximum and minimum readings of <span class=\"fl-inline\">9.00</span> and <span class=\"fl-inline\">3.00\\ \\mathrm{mW/m^2}</span>. What scattering angles fit a single isotropic dipole? Find the degree of linear polarization.</p><p><b>Solution.</b> The maximum selects light perpendicular to the scattering plane. The parallel component is weaker by <span class=\"fl-inline\">\\cos^2\\Theta</span>.</p><span class=\"fl-display\">\\cos^2\\Theta=\\frac{I_{\\min}}{I_{\\max}}=\\frac13.</span><p>Taking both signs of the square root gives <span class=\"fl-inline\">\\Theta\\approx54.7^\\circ</span> or <span class=\"fl-inline\">125.3^\\circ</span>. The relative intensity difference gives</p><span class=\"fl-display\">P_L=\\frac{I_{\\max}-I_{\\min}}{I_{\\max}+I_{\\min}}=\\frac{9-3}{9+3}=0.500.</span><p>The analyzer contrast alone cannot distinguish forward from backward scattering because the cosine is squared.</p>"
   },
   {
    "heading": "Self-check · Turning the analyzer halfway",
    "kind": "check",
    "body": "<p>In the preceding experiment, what irradiance passes at <span class=\"fl-inline\">45^\\circ</span> from the maximum axis? Why can the two contributions be added in intensity?</p>",
    "answer": "<p>For a single isotropic dipole driven by unpolarized light the two orthogonal driving components have zero mean cross term. Their projected intensities add.</p><span class=\"fl-display\">I(\\alpha)=9\\cos^2\\alpha+3\\sin^2\\alpha</span><p>in <span class=\"fl-inline\">\\mathrm{mW/m^2}</span>. At <span class=\"fl-inline\">45^\\circ</span> the reading is <span class=\"fl-inline\">6.00\\ \\mathrm{mW/m^2}</span>. Half of each component passes.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Birefringence",
  "page": 9,
  "groups": [
   {
    "body": "<p>An anisotropic material responds differently to electric fields along different directions. In a simple retarder, two perpendicular eigenpolarizations have refractive indices <i>n<sub>x</sub></i> and <i>n<sub>y</sub></i>. After thickness <i>L</i>, their relative phase delay is</p><span class=\"fl-display\">\\Delta\\phi =\\frac{2\\pi}{\\lambda _0}(n_y-n_x)L=\\frac{2\\pi\\Delta nL}{\\lambda _0}</span><p>The faster axis has smaller phase index. Input aligned with one eigenaxis remains linear along that axis. Input with components along both axes generally changes polarization as relative phase accumulates.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-33T-09-20.webp\" alt=\"An anisotropic crystal splits a beam into two polarization modes · ordinary ray · extraordinary ray · anisotropic crystal\"></button><figcaption>Anisotropic eigenpolarizations acquire different phase and may emerge as ordinary and extraordinary rays.</figcaption></figure>",
    "heading": "Two eigenpolarizations, two phase velocities",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A crystal has <i>|Δ n|=0.0090</i> at <i>540 nm</i>. Find the thinnest quarter-wave thickness.</p><p><b>Solution.</b> Quarter-wave retardance has <i>|Δφ|=π/2</i>:</p><span class=\"fl-display\">L=\\frac{\\lambda _0}{4|\\Delta n|}=\\frac{540\\ \\mathrm{nm}}{4(0.0090)}=15.0\\ \\mu\\mathrm m</span><p><b>Interpretation.</b> Linear input at <i>45°</i> to the axes emerges circular if amplitudes are equal and losses negligible.</p><p><b>Reasonableness check.</b> Small index difference requires thickness many wavelengths long.</p>",
    "heading": "Worked Example 5 - Quarter-wave thickness",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Linear polarization is at <i>30.0°</i> to a half-wave plate's fast axis. Find the output linear angle.</p><p><b>Solution.</b> A half-wave plate reverses the sign of one eigencomponent relative to the other, reflecting the polarization direction across the fast axis. Thus</p><span class=\"fl-display\">\\psi_{\\mathrm{out}}=-30.0^\\circ</span><p>relative to the fast axis, a <i>60.0°</i> rotation from the input direction.</p><p><b>Reasonableness check.</b> Input along an eigenaxis, <i>0°</i> or <i>90°</i>, would remain on that axis.</p>",
    "heading": "Worked Example 6 - Half-wave rotation",
    "kind": "example"
   },
   {
    "body": "<p>Place a retarder between crossed polarizers. If the retarder axes align with either polarizer, the input occupies one eigenaxis and remains blocked. At intermediate orientation, two components acquire phase difference and recombine with a projection onto the second polarizer.</p><p>For ideal crossed polarizers with retarder axis angle <i>θ</i> and retardance <i>δ</i>, normalized transmission after the first polarizer is</p><span class=\"fl-display\">\\frac I{I_1}=\\sin ^2(2\\theta )\\sin ^2(\\delta /2)</span><p>White light has wavelength-dependent <i>δ</i>, creating colors through cellophane or stressed plastic. A half-wave retarder at <i>45°</i> gives full ideal transmission through the crossed analyzer for the wavelength at exact half-wave retardance.</p>",
    "heading": "Crossed polarizers and a retarder",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A retarder has <i>δ=π/2</i> and axes at <i>45°</i> to the first of crossed polarizers. What fraction of intensity after the first polarizer reaches the output?</p><p><b>Solution.</b> Resolve the field along the two retarder axes. At <span class=\"fl-inline\">45^\\circ</span> the incident components have equal magnitudes. The plate gives them a relative phase <span class=\"fl-inline\">\\delta</span>, so they no longer cancel at the crossed analyzer. For axis angle <span class=\"fl-inline\">\\theta</span> the transmitted fraction is <span class=\"fl-inline\">\\sin^2(2\\theta)\\sin^2(\\delta/2)</span>. Here <span class=\"fl-inline\">2\\theta=90^\\circ</span> and <span class=\"fl-inline\">\\delta/2=45^\\circ</span>.</p><span class=\"fl-display\">\\frac I{I_1}=\\sin ^2(90^\\circ )\\sin ^2(45^\\circ )=\\frac12</span><p>This quarter-wave plate produces circular polarization, so any ideal linear analyzer passes half the incident intensity. Zero retardance or alignment with a plate axis would leave the original linear polarization blocked.</p>",
    "heading": "Worked Example 7 - Cellophane between crossed polarizers",
    "kind": "example"
   },
   {
    "body": "<p>Mechanical stress can create anisotropy in transparent polymers. Retardance becomes related to principal stress difference, producing photoelastic fringes between polarizers. Engineers use calibrated stress-optic coefficients to infer stress patterns, while recognizing that three-dimensional stress and edge conditions complicate inversion.</p>",
    "heading": "Stress and field-induced birefringence",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A stressed plate gives an optical path difference of <span class=\"fl-inline\">1.50\\,\\mu\\mathrm m</span> at a vacuum wavelength of <span class=\"fl-inline\">500\\,\\mathrm{nm}</span>. What is the retardation order?</p><p><b>Solution.</b> One fringe order corresponds to one extra wavelength of optical path. Convert <span class=\"fl-inline\">500\\,\\mathrm{nm}</span> to <span class=\"fl-inline\">0.500\\,\\mu\\mathrm m</span> before dividing the path difference by the wavelength.</p><span class=\"fl-display\">N_f=\\frac{\\Delta nL}{\\lambda _0}=\\frac{1.50\\ \\mu\\mathrm m}{0.500\\ \\mu\\mathrm m}=3.00</span><p>Each order contributes a phase delay of <span class=\"fl-inline\">2\\pi</span>. The accumulated delay is <span class=\"fl-inline\">6\\pi</span>, so the waves emerge in phase again. A measurement at one wavelength alone can miss these whole cycles.</p><p>An electric field can also induce birefringence. In a Kerr medium, one convention for the Kerr constant <span class=\"fl-inline\">K</span> gives the following quadratic dependence on electric field.</p><span class=\"fl-display\">\\Delta n=K\\lambda _0E^2</span><p>The linear Pockels effect in suitable non-centrosymmetric crystals provides another way to control the phase with an applied field.</p>",
    "heading": "Worked Example 8 - Photoelastic fringe order",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A cell develops <i>Δ n=2.00×10<sup>−5</sup></i> over <i>L=5.00 cm</i> at <i>500 nm</i>. Find retardance.</p><p><b>Solution.</b> Multiply the index difference by the cell length in meters. The optical path difference is <span class=\"fl-inline\">(2.00\\times10^{-5})(0.0500\\,\\mathrm m)=1.00\\,\\mu\\mathrm m</span>. Divide by the vacuum wavelength to count cycles, then multiply by <span class=\"fl-inline\">2\\pi</span> to express the delay in radians.</p><span class=\"fl-display\">\\Delta\\phi =\\frac{2\\pi(2.00\\times10^{-5})(0.0500)}{500\\times10^{-9}}=4\\pi</span><p>The two components acquire two whole cycles of relative phase. For monochromatic light the polarization is unchanged if differential losses are negligible. The same cell at a different wavelength need not give a whole number of cycles.</p>",
    "heading": "Worked Example 9 - Kerr-cell retardance",
    "kind": "example"
   },
   {
    "body": "<p>A lossless plate gives two cycles of relative retardance at wavelength <span class=\"fl-inline\">\\lambda_0</span>. Does it preserve every input polarization at every wavelength? Estimate the retardance at <span class=\"fl-inline\">0.8\\lambda_0</span> if the birefringence is constant.</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p>The relative phase is <span class=\"fl-inline\">\\delta=2\\pi\\Delta n\\,d/\\lambda</span>. At the design wavelength <span class=\"fl-inline\">4\\pi</span> is equivalent to zero relative phase, so an ideal plate preserves the polarization. At the shorter wavelength,</p><span class=\"fl-display\">\\delta'=\\frac{4\\pi}{0.8}=5\\pi\\equiv\\pi\\pmod{2\\pi}.</span><p>The plate now acts as a half-wave retarder. An input along one eigenaxis stays linearly polarized along it, while a linear input at <span class=\"fl-inline\">45^\\circ</span> turns through <span class=\"fl-inline\">90^\\circ</span>. Actual dispersion changes the numerical result.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Polarizers",
  "page": 12,
  "groups": [
   {
    "body": "<p>An ideal linear polarizer transmits one electric-field component and blocks the orthogonal one. If linearly polarized input makes angle <i>θ</i> with the pass axis,</p><span class=\"fl-display\">E_{\\mathrm{out}}=E_{\\mathrm{in}}\\cos \\theta</span><p>and Malus's law gives</p><span class=\"fl-display\">I_{\\mathrm{out}}=I_{\\mathrm{in}}\\cos ^2\\theta</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-33T-12-17.webp\" alt=\"A second polarizer transmits the squared projection of the field · axis 1 axis 2 · I = I0 cos squared theta\"></button><figcaption>A polarizer projects the electric field; sequential projections explain Malus's law and three-sheet transmission.</figcaption></figure><p>The blocked energy is absorbed, reflected, or scattered depending on polarizer design. Real polarizers have a pass-axis transmission below one and finite extinction ratio. Wire-grid, dichroic polymer, prism, and reflective polarizers use different mechanisms.</p>",
    "heading": "Dichroism and field projection",
    "major": true
   },
   {
    "body": "<p>Set the pass axis along <span class=\"fl-inline\">x</span>. The transmitted field is <span class=\"fl-inline\">E_x</span>. For an unpolarized beam, rotating the apparatus about the beam cannot change the long-time average. In particular, swapping the two transverse axes must give the same reading.</p><span class=\"fl-display\">\\langle E_x^2\\rangle=\\langle E_y^2\\rangle,\\qquad \\langle E^2\\rangle=\\langle E_x^2\\rangle+\\langle E_y^2\\rangle.</span><p>Each component therefore supplies half the incident intensity. The first ideal sheet leaves a linearly polarized beam. A second sheet parallel to it passes that entire beam. Applying another automatic factor of one half would ignore how the first measurement changed the light.</p>",
    "heading": "Where the first factor of one half comes from"
   },
   {
    "body": "<p><b>Problem.</b> Linearly polarized light of intensity <span class=\"fl-inline\">20.0\\,\\mathrm{W/m^2}</span> meets an ideal analyzer with its axis <span class=\"fl-inline\">35.0^\\circ</span> from the incident polarization. Find the transmitted intensity.</p><p><b>Solution.</b> The field amplitude transmitted along the analyzer axis is <span class=\"fl-inline\">E_0\\cos\\theta</span>. Intensity scales with the square of that amplitude, so Malus’s law gives <span class=\"fl-inline\">I=I_0\\cos^2\\theta</span>.</p><span class=\"fl-display\">I=20.0\\cos ^2(35.0^\\circ )=13.4\\ \\mathrm{W\\,m^{-2}}</span><p>At <span class=\"fl-inline\">45^\\circ</span> the transmitted fraction would be one half. The smaller angle here must transmit more than half but less than the full <span class=\"fl-inline\">20.0\\,\\mathrm{W/m^2}</span>.</p>",
    "heading": "Worked Example 10 - Malus's law",
    "kind": "example"
   },
   {
    "body": "<p>Two ideal crossed polarizers transmit no light. Insert a third at <i>45°</i>. It projects the first polarization onto a new direction, then the last polarizer projects that field again. For light already polarized along the first axis,</p><span class=\"fl-display\">I_{\\mathrm{out}}=I_0\\cos ^245^\\circ \\cos ^245^\\circ =\\frac14I_0</span><p>For initially unpolarized intensity <i>I<sub>u</sub></i>, the first polarizer supplies an additional factor <i>1/2</i>, so output is <i>I<sub>u</sub>/8</i>.</p>",
    "heading": "The three-polarizer effect",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Unpolarized light has intensity <i>80.0 W m<sup>−2</sup></i>. Polarizer axes are <i>0°,45°,90°</i>. Find output.</p><p><b>Solution.</b> The first sheet selects one linear component from unpolarized light and transmits half the incident intensity, leaving <span class=\"fl-inline\">40.0\\,\\mathrm{W/m^2}</span>. Its output is polarized at <span class=\"fl-inline\">0^\\circ</span>. The middle sheet makes a <span class=\"fl-inline\">45^\\circ</span> angle with that polarization and transmits a fraction <span class=\"fl-inline\">\\cos^2 45^\\circ=1/2</span>. Its output is now polarized at <span class=\"fl-inline\">45^\\circ</span>, so the last sheet makes another <span class=\"fl-inline\">45^\\circ</span> step.</p><span class=\"fl-display\">I_{\\mathrm{out}}=80.0\\left(\\frac12\\right)\\left(\\frac12\\right)\\left(\\frac12\\right)=10.0\\ \\mathrm{W\\,m^{-2}}</span><p>Without the middle sheet, the first and last axes would be crossed and the ideal output would be zero. The middle sheet changes the polarization reaching the last one while reducing the intensity from <span class=\"fl-inline\">40</span> to <span class=\"fl-inline\">20\\,\\mathrm{W/m^2}</span>.</p>",
    "heading": "Worked Example 11 - Three ideal sheets",
    "kind": "example"
   },
   {
    "body": "<p>Why can a third polarizer inserted between crossed sheets increase transmission? For an ideal middle sheet at <span class=\"fl-inline\">30^\\circ</span> to the first, what fraction of the light leaving the first sheet reaches the output?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p>The middle sheet projects the first polarization onto a new axis. The resulting light has a component along the final pass axis. The two angles for Malus's law are <span class=\"fl-inline\">30^\\circ</span> and <span class=\"fl-inline\">60^\\circ</span>.</p><span class=\"fl-display\">\\frac{I_{\\rm out}}{I_{\\rm first}}=\\cos^2 30^\\circ\\cos^2 60^\\circ=\\frac3{16}.</span><p>Without the middle sheet the fraction is zero. If the original beam was unpolarized, the first ideal sheet transmits half, so the fraction of the original beam is <span class=\"fl-inline\">3/32</span>.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Optical activity",
  "page": 13,
  "groups": [
   {
    "body": "<p>Some molecules and crystals lack mirror symmetry. Their response to opposite circular polarizations can differ. A linear field can be decomposed into equal-amplitude opposite circular components. If these components have indices <i>n<sub>+</sub></i> and <i>n<sub>-</sub></i>, propagation through length <i>L</i> creates relative phase</p><span class=\"fl-display\">\\Delta\\phi =\\frac{2\\pi}{\\lambda _0}(n_+-n_-)L</span><p>The linear-polarization azimuth rotates by half that phase:</p><span class=\"fl-display\">\\theta =\\frac{\\Delta\\phi }2=\\frac{\\pi(n_+-n_-)L}{\\lambda _0}</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-33T-14-17.webp\" alt=\"An optically active medium rotates linear polarization · different circular modes accumulate different phase · rotated plane\"></button><figcaption>Equal opposite circular components accumulate different phase, rotating their resultant linear polarization.</figcaption></figure><p>The sign reverses for the mirror-image molecular enantiomer under consistent convention. A racemic mixture can have canceling rotations. In solutions, rotation is often proportional to concentration and path length over a useful dilute range:</p><span class=\"fl-display\">\\theta =[\\alpha ]_{\\lambda ,T}\\ell c</span><p>where the specific rotation depends on wavelength, temperature, units, and chemical species.</p>",
    "heading": "Chirality and rotation",
    "major": true
   },
   {
    "body": "<p>Picture the field at a fixed plane as the sum of two arrows of equal length turning in opposite directions. With no phase lag their angles can be written <span class=\"fl-inline\">u</span> and <span class=\"fl-inline\">-u</span>. Their vertical components cancel, leaving a horizontal oscillation.</p><p>Now give one arrow an additional angle <span class=\"fl-inline\">\\Delta\\phi</span>. The two angles become <span class=\"fl-inline\">u+\\Delta\\phi</span> and <span class=\"fl-inline\">-u</span>. Two equal arrows add along their angular bisector whenever their sum is nonzero. The direction of the resulting line is</p><span class=\"fl-display\">\\frac{(u+\\Delta\\phi)+(-u)}{2}=\\frac{\\Delta\\phi}{2}.</span><p>The time-dependent angle has disappeared. The field can reverse along that line as it oscillates. Unequal absorption of the two circular components spoils the equal-length construction and can make the output elliptical.</p>",
    "heading": "Why the rotation is half the phase difference"
   },
   {
    "body": "<p><b>Problem.</b> A solution has specific rotation <i>52.0°</i> per <i>dm</i> per <i>g mL<sup>−1</sup></i>, concentration <i>0.200 g mL<sup>−1</sup></i>, and length <i>2.00 dm</i>. Find rotation.</p><p><b>Solution.</b> In the linear regime the angle obeys <span class=\"fl-inline\">\\theta=[\\alpha]\\,\\ell c</span>, where <span class=\"fl-inline\">[\\alpha]</span> is the specific rotation. The quoted length is already in decimeters and the concentration in grams per milliliter. Their units cancel the corresponding factors in the specific rotation.</p><span class=\"fl-display\">\\theta =(52.0^\\circ )(2.00)(0.200)=20.8^\\circ</span><p>The positive sign is inherited from the given specific rotation. At fixed wavelength and temperature this model predicts twice the angle for twice the path length or twice the concentration.</p>",
    "heading": "Worked Example 12 - Solution rotation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Let <i>n<sub>+</sub>-n<sub>-</sub>=1.00×10<sup>−5</sup></i>, <i>L=0.100 m</i>, and <i>λ<sub>0</sub>=500 nm</i>. Find linear-polarization rotation.</p><p><b>Solution.</b> Write the linear input as equal circular components. The index difference makes one component accumulate an extra phase <span class=\"fl-inline\">\\Delta\\phi=2\\pi(n_+-n_-)L/\\lambda_0</span>. Their resultant lies along their bisector, so the rotation is half this phase difference under the chosen sign convention.</p><span class=\"fl-display\">\\theta =\\frac{\\pi(1.00\\times10^{-5})(0.100)}{500\\times10^{-9}}=2\\pi\\ \\mathrm{rad}=360^\\circ</span><p>The relative phase is <span class=\"fl-inline\">4\\pi</span> and the linear polarization has turned through <span class=\"fl-inline\">2\\pi</span>. A single analyzer reading cannot distinguish this accumulated rotation from zero rotation because the output axes coincide.</p>",
    "heading": "Worked Example 13 - Circular birefringence",
    "kind": "example"
   },
   {
    "body": "<p>Natural optical activity is reciprocal: on reversing propagation through the same sample, the rotation unwinds relative to a fixed laboratory frame under a careful convention. Faraday rotation, produced by a magnetic field component along propagation, is nonreciprocal; a round trip doubles rather than cancels the rotation. This distinction matters in optical isolators.</p>",
    "heading": "Reciprocal versus nonreciprocal rotation",
    "major": true
   },
   {
    "body": "<p>Is every polarization rotation evidence of chiral molecules?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Linear birefringence plus misaligned axes can change analyzer angle, stress can induce anisotropy, and a magnetic field can cause Faraday rotation. The reversal behavior and wavelength dependence help distinguish mechanisms.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "The intensity of reflected light",
  "page": 15,
  "groups": [
   {
    "body": "<p>The <b>plane of incidence</b> contains incident wavevector and surface normal. s polarization has electric field perpendicular to that plane; p polarization lies within it. At a boundary from index <i>n<sub>1</sub></i> to <i>n<sub>2</sub></i>, Snell's law is</p><span class=\"fl-display\">n_1\\sin  i=n_2\\sin  r</span><p>For lossless nonmagnetic media, electric-field amplitude reflection coefficients are</p><span class=\"fl-display\">r_s=\\frac{n_1\\cos  i-n_2\\cos  r}{n_1\\cos  i+n_2\\cos  r}</span><span class=\"fl-display\">r_p=\\frac{n_2\\cos  i-n_1\\cos  r}{n_2\\cos  i+n_1\\cos  r}</span><p>Sign conventions for p basis vectors can change an overall sign. With the local p basis implicit in the displayed formula, <i>r<sub>p</sub></i> and <i>r<sub>s</sub></i> can even have opposite signs at normal incidence; this is a basis-orientation artifact, not a physical polarization difference. Power reflectances are unambiguous:</p><span class=\"fl-display\">R_s=|r_s|^2,\\quad  R_p=|r_p|^2</span><p>Equivalent angle-only forms are</p><span class=\"fl-display\">R_s=\\frac{\\sin ^2(i-r)}{\\sin ^2(i+r)},\\quad  R_p=\\frac{\\tan^2(i-r)}{\\tan^2(i+r)}</span><p>At normal incidence they agree:</p><span class=\"fl-display\">R=\\left(\\frac{n_2-n_1}{n_2+n_1}\\right)^2</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-33T-16-19.webp\" alt=\"At Brewster incidence the reflected and refracted rays are perpendicular · incident reflected · refracted · tan theta B = n2/n1\"></button><figcaption>At Brewster incidence the p-reflected amplitude vanishes while s polarization remains reflected.</figcaption></figure>",
    "heading": "s and p polarization",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Find single-surface normal-incidence reflectance from air to glass <i>n=1.50</i>.</p><p><b>Solution.</b> At normal incidence the electric-field reflection coefficient is <span class=\"fl-inline\">r=(n_1-n_2)/(n_1+n_2)</span>. For light coming from air, <span class=\"fl-inline\">r=-0.200</span>. The negative sign indicates phase reversal. The reflected wave travels in the original medium, so the fraction of incident power reflected is <span class=\"fl-inline\">|r|^2</span>.</p><span class=\"fl-display\">R=\\left(\\frac{1.50-1.00}{1.50+1.00}\\right)^2=0.0400</span><p>Four percent is reflected at this single ideal interface. Equal indices would make the numerator zero and remove reflection.</p>",
    "heading": "Worked Example 14 - Normal glass reflection",
    "kind": "example"
   },
   {
    "body": "<p>At Brewster incidence, reflected and refracted rays are perpendicular:</p><span class=\"fl-display\">i_B+r_B=90^\\circ</span><p>Combining with Snell's law yields</p><span class=\"fl-display\">\\tan i_B=\\frac{n_2}{n_1}</span><p>At this angle <i>r<sub>p</sub>=0</i>, so the reflected beam from unpolarized input is purely s polarized in an ideal lossless dielectric model. The physical dipole picture is that charges driven in the p direction cannot radiate along their oscillation direction, which coincides with the reflected ray.</p>",
    "heading": "Brewster's angle",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Find air-to-glass Brewster angle for <i>n<sub>2</sub>=1.50</i>.</p><p><b>Solution.</b> At the Brewster angle the reflected and refracted rays are perpendicular, giving <span class=\"fl-inline\">r_B=90^\\circ-i_B</span>. Substituting <span class=\"fl-inline\">\\sin r_B=\\cos i_B</span> into Snell’s law gives <span class=\"fl-inline\">n_1\\sin i_B=n_2\\cos i_B</span>. Divide by <span class=\"fl-inline\">n_1\\cos i_B</span> to find <span class=\"fl-inline\">\\tan i_B=n_2/n_1</span>.</p><span class=\"fl-display\">i_B=\\tan^{-1}(1.50)=56.3^\\circ ,\\quad  r_B=33.7^\\circ</span><p>The incidence angle exceeds <span class=\"fl-inline\">45^\\circ</span> because the second index is larger. For this ideal interface the reflected component polarized in the plane of incidence vanishes at this angle.</p>",
    "heading": "Worked Example 15 - Brewster angle for glass",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Air-to-glass incidence is <i>45.0°</i> with <i>n=1.50</i>. Find <i>R<sub>s</sub></i> and <i>R<sub>p</sub></i>.</p><p><b>Solution.</b> Snell's law gives</p><span class=\"fl-display\">r=\\sin ^{-1}\\left(\\frac{\\sin 45.0^\\circ }{1.50}\\right)=28.1^\\circ</span><p>Then</p><span class=\"fl-display\">R_s=\\frac{\\sin ^2(16.9^\\circ )}{\\sin ^2(73.1^\\circ )}\\approx 0.0920</span><span class=\"fl-display\">R_p=\\frac{\\tan^2(16.9^\\circ )}{\\tan^2(73.1^\\circ )}\\approx 0.00847</span><p><b>Interpretation.</b> p reflection is already strongly suppressed below Brewster angle, while s reflection has increased.</p><p><b>Reasonableness check.</b> At normal incidence both would be <i>0.0400</i>; angular separation of the coefficients is expected.</p><p>For absorbing media, indices can be complex and a true zero of p reflectance may not occur. Surface roughness, films, magnetic response, and finite angular spread modify the elementary formulas. Also distinguish amplitude coefficient sign from power reflectance.</p>",
    "heading": "Worked Example 16 - Oblique Fresnel reflectance",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Unpolarized light reaches an air–glass interface at <span class=\"fl-inline\">45^\\circ</span>. Given <span class=\"fl-inline\">R_s=0.0920</span> and <span class=\"fl-inline\">R_p=0.00847</span>, what fraction of the incident power is reflected?</p><p><b>Solution.</b> Split the incident intensity <span class=\"fl-inline\">I_0</span> equally between the two orthogonal polarizations. Their reflected intensities are <span class=\"fl-inline\">R_s I_0/2</span> and <span class=\"fl-inline\">R_p I_0/2</span>. Add these intensities and divide by <span class=\"fl-inline\">I_0</span>.</p><span class=\"fl-display\">R_u=\\frac{R_s+R_p}2=\\frac{0.0920+0.00847}2=0.0502</span><p>The reflected fraction is about <span class=\"fl-inline\">5.02\\%</span>, between the two component reflectances. Most of that reflected light is in the <span class=\"fl-inline\">s</span> component because its reflectance is much larger.</p>",
    "heading": "Worked Example 17 - Unpolarized reflected fraction",
    "kind": "example"
   },
   {
    "body": "<p>Light is incident from air onto ordinary clear glass at Brewster’s angle. You rotate a linear analyzer in the reflected beam and find an orientation that extinguishes it. What is the pass direction at extinction, and where does the incident p component go?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>For an ideal, lossless interface the p reflection coefficient vanishes at this angle. Only s light remains in the reflected beam, with its electric field perpendicular to the plane of incidence. The analyzer must pass p to block s. All incident p power crosses the interface into the refracted beam. Energy conservation concerns the power normal to the surface, so the transmitted electric amplitude need not equal the incident amplitude.</p>"
   }
  ]
 },
 {
  "id": "7",
  "title": "Anomalous refraction",
  "page": 18,
  "groups": [
   {
    "body": "<p>The historical phrase \"anomalous refraction\" refers to double refraction in anisotropic crystals. In a uniaxial crystal, the ordinary wave has a direction-independent phase index for a given frequency and a spherical wave-normal surface. Its ray obeys an ordinary Snell-like construction. The extraordinary wave has a direction-dependent effective index and an ellipsoidal wave-normal surface. Its wavevector normal and energy-flow direction can differ, producing <b>walk-off</b>.</p><p>Unpolarized input generally decomposes into orthogonal eigenpolarizations and can emerge as two separated images. Selecting one input eigenpolarization suppresses the other ray. Cubic crystals are optically isotropic in the lowest-order dielectric response, while lower-symmetry crystals can be birefringent.</p>",
    "heading": "Ordinary and extraordinary rays",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A crystal separates two orthogonally polarized rays. How much light goes into each if the linear input polarization is aligned with one eigenpolarization? What if it is rotated by <span class=\"fl-inline\">30^\\circ</span>?</p><p><b>Solution.</b> In the ideal lossless case, use an orthogonal pair of input modes normalized to carry the same power for unit amplitude. Project a unit input at angle <span class=\"fl-inline\">\\theta</span> onto the two modes. Their amplitudes are <span class=\"fl-inline\">\\cos\\theta</span> and <span class=\"fl-inline\">\\sin\\theta</span>, so</p><span class=\"fl-display\">\\frac{P_1}{P_{\\rm in}}=\\cos^2\\theta,\\qquad \\frac{P_2}{P_{\\rm in}}=\\sin^2\\theta.</span><p>At <span class=\"fl-inline\">0^\\circ</span> the input selects the first ray alone. At <span class=\"fl-inline\">30^\\circ</span> the powers split <span class=\"fl-inline\">3:1</span>, and at <span class=\"fl-inline\">90^\\circ</span> only the second ray remains. The two fractions add to one. Differential reflection or absorption would require separate transmission factors.</p>",
    "heading": "Worked Example 18 - Selecting a double-refracting ray",
    "kind": "example"
   },
   {
    "body": "<p>Any linear state can also be decomposed into equal opposite circular states. Using one convention,</p><span class=\"fl-display\">\\hat{\\mathbf x}=\\frac1{\\sqrt2}(\\hat{\\mathbf e}_++\\hat{\\mathbf e}_-)</span><p>As their relative phase changes, the recombined linear direction rotates. Unequal circular amplitudes produce an ellipse. Optical activity is thus circular birefringence, complementing the linear birefringence of a wave plate.</p>",
    "heading": "Circular basis and optical rotation",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Equal opposite circular components acquire relative phase <i>60.0°</i>. What happens to their linear resultant?</p><p><b>Solution.</b> Linear azimuth rotates by half the relative phase:</p><span class=\"fl-display\">\\theta =30.0^\\circ</span><p>Equal amplitudes keep the resultant linear.</p><p><b>Reasonableness check.</b> A <i>360°</i> relative phase would rotate the line <i>180°</i>, physically the same unoriented polarization axis.</p>",
    "heading": "Worked Example 19 - Relative circular phase and rotation",
    "kind": "example"
   },
   {
    "body": "<p>Circularly polarized light carries spin angular momentum along propagation. Classically, a circular field drives absorbers with torque. If energy <i>U</i> at angular frequency <i>ω</i> is fully absorbed, the angular momentum transfer magnitude is</p><span class=\"fl-display\">L=\\frac U{\\omega }</span><p>For one photon <i>U=ℏ ω</i>, giving spin projection <i>±ℏ</i> according to helicity convention. Linear polarization is an equal coherent superposition of opposite helicities and has zero mean spin along propagation, though structured beams can also carry orbital angular momentum.</p>",
    "heading": "Angular momentum",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A circularly polarized pulse has energy <i>2.00 mJ</i> at frequency <i>5.00×10<sup>14</sup> Hz</i>. Find its spin angular momentum magnitude.</p><p><b>Solution.</b> Each photon has energy <span class=\"fl-inline\">hf</span> and contributes spin magnitude <span class=\"fl-inline\">\\hbar</span> along the beam, with the same sign for every photon of a given circular polarization. The photon count is <span class=\"fl-inline\">N=U/(hf)</span>, so</p><span class=\"fl-display\">|L|=N\\hbar=\\frac{U}{2\\pi f}=\\frac{U}{\\omega}.</span><p>Convert the pulse energy from millijoules to joules and use <span class=\"fl-inline\">\\omega=2\\pi f\\approx3.142\\times10^{15}\\,\\mathrm{rad/s}</span>.</p><span class=\"fl-display\">L=\\frac{2.00\\times10^{-3}}{3.142\\times10^{15}}=6.37\\times10^{-19}\\ \\mathrm{J\\,s}</span><p>Dividing by <span class=\"fl-inline\">\\hbar</span> gives about <span class=\"fl-inline\">6.04\\times10^{15}</span> spin quanta, consistent with the photon count. Reversing the circular polarization reverses the axial angular momentum.</p>",
    "heading": "Worked Example 20 - Photon angular momentum",
    "kind": "example"
   },
   {
    "body": "<p>Do two spatially separated rays in a birefringent crystal prove that photons split in half?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. The field decomposes into eigenmodes. Individual detection events occur in one output channel, while probabilities follow mode amplitudes. Classical field splitting and quantum event statistics are compatible descriptions.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 20,
  "groups": [
   {
    "body": "<p>The preceding sections state the central results. This part rebuilds them from a few reusable ideas. Its purpose is not to add a separate list of facts, but to make the chapter transferable: once the same projection, phase, and boundary principles are visible in several settings, unfamiliar polarization arrangements become manageable.</p>",
    "heading": "Connected derivations and problem-solving insight"
   },
   {
    "body": "<p>Choose <i>A<sub>x</sub>&gt;0</i>, <i>A<sub>y</sub>&gt;0</i>, and take the <i>x</i> component as the phase reference. The ratio of amplitudes sets how much of the field occupies each transverse direction, while <i>δ</i> sets how those components are synchronized. Three quick tests settle many problems:</p><ul><li>If <i>sinδ=0</i>, both components reach extrema together or oppositely, and the state is linear.</li><li>If <i>|A<sub>x</sub>|=|A<sub>y</sub>|</i> and <i>|sinδ|=1</i>, the state is circular.</li><li>Otherwise, if both amplitudes are nonzero and phase is stable, the state is elliptical.</li></ul><p>The orientation <i>ψ</i> of the ellipse's principal axis obeys</p><span class=\"fl-display\">\\tan(2\\psi)=\\frac{2A_xA_y\\cos \\delta }{A_x^2-A_y^2}</span><p>This expression should be interpreted with a two-argument arctangent because the numerator and denominator together identify the correct quadrant. It also explains several limits. For <i>δ=0</i>, the ellipse collapses to a line whose tangent is <i>A<sub>y</sub>/A<sub>x</sub></i>. For a quarter-cycle phase difference, <i>cosδ=0</i>, so the ellipse axes coincide with <i>x,y</i>, unless the circular case makes every transverse axis equivalent.</p><p>One can obtain the ellipse equation without memorization. Write</p><span class=\"fl-display\">\\frac{E_y}{A_y}=\\cos \\omega  t\\cos \\delta -\\sin \\omega  t\\sin \\delta</span><p>and substitute <i>E<sub>x</sub>/A<sub>x</sub>=cosω t</i>. Isolate the sine term, square it, and use <i>sin<sup>2</sup>ω t=1-cos<sup>2</sup>ω t</i>. This derivation makes clear that the curve arises by eliminating time, not because a material particle literally travels down a helical beam path.</p><p>The same information appears in Stokes parameters. For a Jones pair <i>E<sub>x</sub>,E<sub>y</sub></i>, one common convention is</p><span class=\"fl-display\">S_0=|E_x|^2+|E_y|^2,\\quad  S_1=|E_x|^2-|E_y|^2</span><span class=\"fl-display\">S_2=2\\Re(E_xE_y^*),\\quad  S_3=2\\Im(E_xE_y^*)</span><p>Some references reverse the sign of <i>S<sub>3</sub></i>, mirroring the circular-handedness ambiguity. <i>S<sub>1</sub></i> compares horizontal and vertical intensity; <i>S<sub>2</sub></i> compares the two diagonal axes; <i>S<sub>3</sub></i> compares opposite circular analyses. For completely polarized light,</p><span class=\"fl-display\">S_1^2+S_2^2+S_3^2=S_0^2</span><p>For an ensemble-averaged beam, the degree of polarization is</p><span class=\"fl-display\">P=\\frac{\\sqrt{S_1^2+S_2^2+S_3^2}}{S_0}</span><p>Thus <i>P=0</i> for ideal unpolarized light, <i>P=1</i> for any pure ellipse, and intermediate values represent partial polarization. This statistical language resolves a subtle point: \"unpolarized\" does not mean the instantaneous electric field has no direction. It means the time- or ensemble-averaged correlations have no persistent preferred state.</p><p>To determine a state experimentally, intensity alone is insufficient. Measure total intensity, horizontal/vertical difference, diagonal difference, and circular difference. A quarter-wave plate followed by a linear analyzer converts the circular comparison into a measurable linear one. Reconstructing all four Stokes parameters is called polarimetry. Repeated measurements also reveal uncertainty and departures from an ideal pure state.</p>",
    "heading": "A. Reading the polarization ellipse quantitatively",
    "major": true
   },
   {
    "body": "<p>The scattering argument becomes especially transparent after choosing geometry. Let incident light travel along <i>z</i>, and let the observer lie in the <i>xz</i> plane at scattering angle <i>Θ</i> from <i>+z</i>. Resolve the incident unpolarized light into electric components perpendicular to the scattering plane, along <i>y</i>, and parallel to that plane, along <i>x</i>. Each component drives a corresponding dipole.</p><p>The <i>y</i>-oriented dipole is perpendicular to every observation direction in the <i>xz</i> plane, so its observed intensity keeps the maximum dipole factor. The <i>x</i>-oriented dipole becomes progressively aligned with the observer as <i>Θ</i> approaches <i>90°</i>, and its observed intensity carries a factor <i>cos<sup>2</sup>Θ</i>. Apart from a common scale,</p><span class=\"fl-display\">I_\\perp\\propto1,\\quad  I_\\parallel\\propto\\cos ^2\\Theta</span><p>For equal incident statistical weights, total intensity and degree of linear polarization therefore follow</p><span class=\"fl-display\">I\\propto1+\\cos ^2\\Theta,\\quad  P_L=\\frac{1-\\cos ^2\\Theta}{1+\\cos ^2\\Theta}=\\frac{\\sin ^2\\Theta}{1+\\cos ^2\\Theta}</span><p>At forward or backward scattering the two observed components are equal and <i>P<sub>L</sub>=0</i>. At right-angle scattering the parallel contribution vanishes and <i>P<sub>L</sub>=1</i>. This is a model result for small particles, single scattering, and an ideal detector direction. It is not a claim that every blue-sky observation reaches perfect polarization.</p><p>The pattern also explains why a polarizing filter can darken some regions of sky more than others. The preferred polarization direction depends on the great circle defined by the Sun, scattering point, and observer. Clouds and haze introduce particle sizes, multiple scattering, and mixed paths that weaken this simple geometry. A measured reduction from unity can therefore reveal environmental complexity rather than failure of electromagnetic transversality.</p><p>The same \"dipoles do not radiate along their acceleration\" idea helps interpret Brewster reflection. At the special geometry, the refracted electric oscillations associated with p polarization point along the would-be reflected direction. Their radiation into that direction vanishes in the ideal model. The scattering story and boundary-condition calculation are complementary: the first gives physical intuition, while Fresnel equations provide exact amplitudes.</p>",
    "heading": "B. From the dipole pattern to scattered-light polarization",
    "major": true
   },
   {
    "body": "<p>In an isotropic dielectric, induced polarization is parallel to electric field and is characterized by a scalar susceptibility. In an anisotropic dielectric, the response is a tensor. Certain input directions are eigenpolarizations: they propagate without continuously exchanging amplitude, although they accumulate different phases. Any other transverse input is resolved into these eigenvectors.</p><p>Suppose the two eigencomponents have equal amplitude after projection. Their common phase advance is irrelevant to polarization, but their relative phase is decisive. The sequence with increasing retardance is instructive:</p><ul><li>At <i>δ=0</i>, the resultant is the original line.</li><li>At <i>δ=π/2</i>, equal components produce a circle.</li><li>At <i>δ=π</i>, the resultant is linear again, reflected across an eigenaxis.</li><li>At <i>δ=3π/2</i>, the circle has the opposite rotation sense from the first quarter-wave state.</li><li>At <i>δ=2π</i>, the original line returns.</li></ul><p>This is a polarization cycle, not a cycle of lost and restored energy. An ideal retarder is unitary: it changes relative phase while preserving total squared field amplitude.</p><p>The Jones matrix gives a compact derivation of the crossed-polarizer retarder formula. After the first polarizer, take the unit field <i>(1,0)<sup>T</sup></i>. Resolve it along retarder axes at angle <i>θ</i>, add phase <i>e<sup>iδ</sup></i> to one component, rotate back, and project onto the crossed analyzer along <i>y</i>. The output field amplitude is proportional to</p><span class=\"fl-display\">\\sin \\theta \\cos \\theta (1-e^{i\\delta })</span><p>Its squared magnitude is</p><span class=\"fl-display\">4\\sin ^2\\theta \\cos ^2\\theta \\sin ^2(\\delta /2)=\\sin ^2(2\\theta )\\sin ^2(\\delta /2)</span><p>Every zero and maximum now has a physical cause. Axis alignment gives no two-component interference. A full-wave retardance gives no net relative change. A <i>45°</i> axis supplies equal components. A half-wave delay makes their projection onto the crossed analyzer add rather than cancel.</p><p>Real wave plates need tolerances. Differentiating the retardance relation gives, for small independent changes,</p><span class=\"fl-display\">\\frac{d(\\Delta\\phi )}{\\Delta\\phi }\\approx \\frac{d(\\Delta n)}{\\Delta n}+\\frac{dL}L-\\frac{d\\lambda _0}{\\lambda _0}</span><p>Temperature can change both thickness and birefringence; wavelength changes explicit scale and material dispersion. A \"quarter-wave plate\" is therefore shorthand for quarter-wave performance at a stated wavelength, temperature, and incidence geometry.</p><p>Photoelasticity uses the same retardance equation but lets stress create <i>Δ n</i>. In a thin planar model,</p><span class=\"fl-display\">\\Delta n=C(\\sigma _1-\\sigma _2)</span><p>where <i>C</i> is a stress-optic coefficient and <i>σ<sub>1</sub>-σ<sub>2</sub></i> is principal-stress difference. Fringe order becomes</p><span class=\"fl-display\">N_f=\\frac{Ct(\\sigma _1-\\sigma _2)}{\\lambda _0}</span><p>The colored pattern in white light is a map of wavelength-dependent analyzer transmission, not a direct color label for one unique stress without calibration. Similarly, a Kerr cell maps applied electric field to birefringence, but the exact constant definition and electrode geometry must be checked before numerical use.</p>",
    "heading": "C. Birefringence as a controlled phase machine",
    "major": true
   },
   {
    "body": "<p>Malus's law follows in two steps. First project the electric field onto an analyzer axis, giving the amplitude factor <i>cosθ</i>. Then use intensity proportional to squared field magnitude, giving <i>cos<sup>2</sup>θ</i>. Applying cosine directly to intensity confuses these steps.</p><p>For unpolarized light, averaging over all linear directions gives</p><span class=\"fl-display\">\\langle\\cos ^2\\theta \\rangle=\\frac12</span><p>The first ideal polarizer therefore transmits half the ensemble intensity, independent of its orientation. A subsequent analyzer no longer sees an unpolarized ensemble; it sees the pure state prepared by the first polarizer and must use Malus's law relative to that pass axis.</p><p>For axes <i>θ<sub>1</sub>,θ<sub>2</sub>,...,θ<sub>N</sub></i>, light already linearly polarized along <i>θ<sub>0</sub></i> has ideal output</p><span class=\"fl-display\">I_N=I_0\\prod_{j=1}^N\\cos ^2(\\theta _j-\\theta _{j-1})</span><p>This product is the safest approach to a chain: update the polarization after every sheet. If an unpolarized beam enters, prepend the factor <i>1/2</i> for the first sheet and begin the angle product with the second.</p><p>An interesting extension divides a <i>90°</i> rotation into many small steps. With <i>N</i> equal angular gaps, transmission after an already prepared input is</p><span class=\"fl-display\">\\frac I{I_0}=\\left[\\cos ^2\\left(\\frac{90^\\circ }N\\right)\\right]^N</span><p>As gaps become smaller this ideal expression approaches unity. Each sheet still discards a small orthogonal component; no sheet adds energy. The limiting behavior illustrates that many gentle projections can guide a state with much less loss than one abrupt projection. Practical polarizers have insertion loss, so adding indefinitely many real sheets eventually reduces transmission.</p><p>A useful nonideal model assigns intensity transmissions <i>T<sub>∥</sub></i> and <i>T<sub>⊥</sub></i> along pass and blocked axes. For linear input at angle <i>θ</i>,</p><span class=\"fl-display\">I_{\\mathrm{out}}=I_{\\mathrm{in}}(T_\\parallel\\cos ^2\\theta +T_\\perp\\sin ^2\\theta )</span><p>The extinction ratio <i>T<sub>∥</sub> /T<sub>⊥</sub></i> reports how well the device separates states. Detector dark signal can mimic <i>T<sub>⊥</sub></i>, so a careful experiment subtracts background and reports uncertainty rather than declaring an absolute zero.</p>",
    "heading": "D. Projection, loss, and sequences of polarizers",
    "major": true
   },
   {
    "body": "<p>The circular-basis explanation works because a linearly polarized field contains equal opposite rotating components. Let those components acquire phases <i>φ<sub>+</sub></i> and <i>φ<sub>-</sub></i>. Their common phase <i>(φ<sub>+</sub>+φ<sub>-</sub>)/2</i> merely advances the carrier, while half their difference rotates the line. Equal absorption keeps the result linear. If the sample absorbs one circular component more strongly, the amplitudes cease to be equal and the output becomes elliptical; this is circular dichroism.</p><p>A basic solution polarimeter places the sample between a preparation polarizer and a rotatable analyzer. One records the analyzer orientation giving minimum intensity before and after inserting the sample. Their difference, with modulo-<i>180°</i> ambiguity resolved, estimates <i>θ</i>. Long paths or concentrated solutions may rotate through more than one half-turn, so measurements at several lengths prevent choosing the wrong integer branch.</p><p>Specific rotation notation hides experimental conditions. The wavelength and temperature belong with the reported value, and concentration units must match its definition. Colored or absorbing samples may shift the apparent minimum, while scattering can depolarize the beam. A good analysis checks linearity with both path length and concentration and includes a solvent blank.</p><p>Reciprocity is best tested by tracking a complete round trip, including mirrors and reference axes. Natural optical activity arises without an externally imposed time-reversal-odd bias. A Faraday medium is biased by a magnetic field and rotates in the same laboratory sense for reverse travel when the magnetic field is held fixed, so a round trip adds. This nonreciprocity is why a <i>45°</i> Faraday rotator can help prevent reflected light from returning through a laser's input polarizer.</p><p>At a molecular level, chirality permits different dispersive response for opposite helicities. Mirror-image molecules reverse the sign under a consistent convention. Equal amounts of two enantiomers can cancel net rotation even though both species remain present. Thus zero observed rotation does not alone prove absence of chiral molecules; it may indicate a racemic mixture, inadequate sensitivity, or a path/concentration combination giving an integer half-turn ambiguity.</p>",
    "heading": "E. Optical rotation and how to measure it",
    "major": true
   },
   {
    "body": "<p>At a planar interface, the phase of the incident, reflected, and transmitted waves must agree everywhere along the surface. This requirement conserves frequency and tangential wavevector and produces the law of reflection plus Snell's law. Maxwell boundary conditions then require appropriate tangential electric and magnetic components to match. Solving separately for s and p orientations gives their different amplitude coefficients.</p><p>At normal incidence, there is no distinguished plane-polarization behavior and the two coefficients have equal power. If light travels from lower to higher index, the reflected electric amplitude in a fixed transverse basis changes sign, corresponding to a phase shift of <i>π</i>. If it travels from higher to lower index below the critical angle, that sign changes. The power reflectance cannot reveal this phase by itself, but interference can.</p><p>At oblique incidence, s electric field remains entirely tangential to the interface, while p electric field has both tangential and normal geometry. Boundary matching therefore treats them differently. The p amplitude crosses zero at Brewster angle. Beyond that angle its sign reverses, although <i>R<sub>p</sub></i> remains nonnegative. Near grazing incidence, both <i>R<sub>s</sub></i> and <i>R<sub>p</sub></i> approach one for ideal dielectrics, so Brewster suppression is localized rather than monotonic all the way to <i>90°</i>.</p><p>One can derive Brewster's formula directly from the p angle form. For <i>R<sub>p</sub></i> to vanish, <i>tan(i-r)=0</i>, which for the nontrivial refracting interface means the numerator of the amplitude vanishes. Equivalently, the denominator form and Snell geometry lead to <i>i+r=90°</i>. Then</p><span class=\"fl-display\">n_1\\sin  i_B=n_2\\sin (90^\\circ -i_B)=n_2\\cos  i_B</span><p>so</p><span class=\"fl-display\">\\tan i_B=\\frac{n_2}{n_1}</span><p>This derivation assumes real positive refractive indices and no magnetic complication. In metals and absorbing dielectrics, complex index usually replaces the exact zero with a minimum.</p><p>Power bookkeeping requires care. Reflectance is <i>|r|<sup>2</sup></i> because incident and reflected waves occupy the same medium at equal angle magnitudes. Transmittance needs the ratio of normal energy fluxes:</p><span class=\"fl-display\">T=\\frac{n_2\\cos  r}{n_1\\cos  i}|t|^2</span><p>for the stated nonmagnetic lossless assumptions. Thus <i>R+T=1</i> can hold even when <i>|r|<sup>2</sup>+|t|<sup>2</sup>≠1</i>. If total internal reflection occurs from high to low index, no propagating transmitted power exists, yet an evanescent field penetrates the second medium. The s and p reflection phases then differ; a linearly polarized superposition can return elliptically polarized even though both component powers are fully reflected.</p>",
    "heading": "F. Fresnel reflection as a boundary problem",
    "major": true
   },
   {
    "body": "<p>In a uniaxial crystal, the optic axis is a material direction, not necessarily the ray direction and not a line along which light must travel. For propagation along that axis, the two transverse eigenmodes are degenerate and double refraction disappears. Away from it, ordinary and extraordinary phase responses differ.</p><p>If <i>ϑ</i> is the angle between extraordinary wavevector and optic axis, a common uniaxial model gives</p><span class=\"fl-display\">\\frac1{n_{\\mathrm{eff}}^2(\\vartheta)}=\\frac{\\cos ^2\\vartheta}{n_o^2}+\\frac{\\sin ^2\\vartheta}{n_e^2}</span><p>At <i>ϑ=0</i>, this gives <i>n<sub>eff</sub>=n<sub>o</sub></i>, expressing degeneracy along the optic axis. At <i>90°</i>, it gives the principal extraordinary value <i>n<sub>e</sub></i>. Positive and negative uniaxial labels state whether <i>n<sub>e</sub></i> exceeds or falls below <i>n<sub>o</sub></i>; they do not label electric charge.</p><p>The boundary still conserves tangential wavevector for both modes. What differs is the constant-frequency surface inside the crystal. The ordinary surface is spherical, so its group-velocity normal points with its wavevector. The extraordinary surface is ellipsoidal, so its surface normal generally does not point radially. Energy flow follows that group-velocity or Poynting direction, producing spatial walk-off.</p><p>This distinction also refines the phrase \"light is transverse.\" Maxwell's equation imposes <b><i>k</i></b><i>·</i><b><i>D</i></b><i>=0</i> in a source-free anisotropic medium. Because <b><i>D</i></b> and <b><i>E</i></b> need not be parallel when the permittivity is a tensor, the extraordinary electric field can have a component along <b><i>k</i></b>. The electromagnetic mode remains fully consistent with Maxwell's equations; the elementary <b><i>E</i></b> <i>perpendicular to</i> <b><i>k</i></b> statement applies directly to isotropic media.</p><p>A calcite image splitter can therefore separate eigenmodes in direction and polarization. A thin wave plate is cut and oriented to minimize unwanted spatial splitting while retaining phase delay. These are two operating regimes of the same anisotropy, not unrelated effects.</p><p>Finally, circular angular momentum gives a mechanical test of field rotation. If an absorber receives power <i>P</i> from pure circular light, the ideal spin torque magnitude is</p><span class=\"fl-display\">\\tau =\\frac P{\\omega }</span><p>For partial circularity, multiply by the normalized circular Stokes component magnitude. Reversing helicity reverses torque. A half-wave plate can reverse circular helicity and must exchange twice the incident spin per transmitted photon with its mount in the ideal limit, illustrating angular-momentum conservation even when optical power is almost unchanged.</p>",
    "heading": "G. Why extraordinary refraction is geometrically unusual",
    "major": true
   },
   {
    "body": "<p>Many difficult-looking arrangements reduce to one of two routes. Use scalar intensities only when every stage destroys or randomizes relevant phase, as with unpolarized light entering an ideal polarizer followed by known linear analyzers. Use field amplitudes or Jones matrices when coherent components later recombine, as with retarders between polarizers. Never apply Malus's law separately to components and then discard phase if a later element mixes them.</p><p>Begin by drawing axes and propagation direction. State whether angles are measured from a pass axis, fast axis, surface normal, or plane of incidence. Convert an initial linear state at angle <i>α</i> to <i>(cosα,sinα)<sup>T</sup></i>. Rotate into each element's basis, apply its diagonal action, and rotate back only when needed. At an interface, first resolve into s and p. At detection, project onto the analyzer and square the magnitude, or form the required Stokes intensity.</p><p>Three checks catch most errors. First, a lossless retarder cannot change total intensity by itself. Second, an ideal passive analyzer cannot transmit more than the intensity incident on that analyzer. Third, formulas must respect symmetry: normal-incidence reflectance cannot depend on a chosen s/p label, and swapping equal retarder axes cannot alter observables except handedness or sign conventions.</p><p>Units and cyclic equivalences also matter. Retardance is dimensionless and may be reduced modulo <i>2π</i> for a single monochromatic state, but the unreduced value matters for wavelength sensitivity. A linear-polarization axis is physically equivalent after <i>180°</i>, not only after <i>360°</i>. Rotation data must therefore be unwrapped carefully when tracking a changing sample.</p>",
    "heading": "H. A disciplined strategy for mixed-element problems",
    "major": true
   },
   {
    "body": "<p>Polarization is unusually rich in indirect inference. A dark analyzer setting, for example, shows that the field reaching it has little component along one axis, but it does not identify what prepared that state. The cause could be a dichroic sheet, reflection near Brewster incidence, right-angle scattering, or an anisotropic crystal selecting an eigenmode. A persuasive experiment changes one controlled variable and asks whether the response follows the mechanism's distinctive law.</p><p>For a linear polarizer, rotate the analyzer and test a cosine-squared curve. For a retarder, rotate its axes and look for the <i>sin<sup>2</sup>(2θ)</i> dependence between crossed polarizers, then change wavelength to test retardance. For natural optical activity, change path length and concentration and seek proportional rotation without the axis-dependent modulation of a linear retarder. For Brewster reflection, scan incidence angle separately for s and p input and confirm that only the p channel has a deep minimum near <i>tan<sup>−1</sup>(n<sub>2</sub>/n<sub>1</sub>)</i>.</p><p>Likewise, a double image is evidence for two propagation eigenmodes, but a polarization analyzer establishes their orthogonal character. A color pattern in stressed plastic demonstrates wavelength-dependent retardance, but converting it to stress requires thickness and stress-optic calibration. A torque under illumination supports angular-momentum transfer, but thermal air currents and ordinary radiation pressure must be controlled before interpreting the torque as spin.</p><p>These evidence chains guard against naming a phenomenon from one visual resemblance. They also reveal the unity of the chapter. Every decisive test separates amplitude selection, phase delay, direction-dependent propagation, or polarization-dependent boundary response.</p>",
    "heading": "I. Evidence chains: what an observation proves",
    "major": true
   },
   {
    "body": "<p>Order-of-magnitude reasoning prevents calculator results from becoming detached from physics. Visible wavelengths are roughly half a micrometre. A birefringence of <i>10<sup>−2</sup></i> therefore needs a quarter-wave thickness of order <i>10 μ m</i>, whereas a weak circular index difference of <i>10<sup>−5</sup></i> may need centimetres to produce an easily observed rotation. These estimates explain why crystalline wave plates can be thin while solution polarimeters commonly use long cells.</p><p>At a modest air-glass index contrast, normal reflectance is only a few percent per surface. That is small enough to overlook on one interface but large enough for multiple uncoated optical surfaces to cause substantial loss and ghost images. At Brewster incidence, p reflection approaches zero but s reflection does not, so an unpolarized reflected beam can be strongly polarized without the total reflected power becoming zero.</p><p>Several limiting cases should become automatic. Let <i>Δ n→0</i>: a retarder becomes isotropic and cannot change polarization. Let polarizer axes approach equality: Malus transmission approaches the incident value. Let them approach <i>90°</i>: it approaches zero. Let <i>n<sub>2</sub>→ n<sub>1</sub></i>: Fresnel reflection disappears and Brewster's distinction loses practical meaning because there is no interface contrast. Let a scattering angle approach zero: axial symmetry prevents a preferred transverse linear direction for unpolarized input. Let extraordinary propagation approach the optic axis: the ordinary and extraordinary indices merge.</p><p>The angular-momentum relation has its own check. Since a photon has energy <i>ℏ ω</i>, dividing total energy by <i>ω</i> gives units of joule-seconds and equals photon number times <i>ℏ</i>. Higher-frequency photons carry more energy but the same spin quantum, so a fixed-energy pulse contains fewer photons and therefore less total spin at higher frequency. This inverse-<i>ω</i> dependence is not an arbitrary classical formula; it is exactly consistent with photon counting.</p><p>Finally, ideal zeros deserve suspicion in real measurements. Crossed polarizers leak because extinction is finite. Brewster minima remain nonzero because of absorption, roughness, divergence, and contamination. A nominal eigenaxis input can still excite both crystal modes because of alignment error. The useful response is to treat the ideal zero as a sensitive reference and identify which nonideal term controls the residual.</p>",
    "heading": "J. Scale estimates and limiting cases",
    "major": true
   },
   {
    "heading": "Deeper studies",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>An ideal linear polarizer with pass axis <i>x</i> has Jones matrix</p><span class=\"fl-display\">P_x=\\begin{bmatrix}1&amp;0\\\\0&amp;0\\end{bmatrix}</span><p>Measure the pass angle counterclockwise from the positive x-axis. To apply the polarizer, rotate the incident field into the element’s frame by the negative of this angle, keep its x component and rotate back. The rightmost matrix acts first. A rotated element therefore uses</p><span class=\"fl-display\">P(\\theta )=R(\\theta )P_xR(-\\theta )</span><p>where</p><span class=\"fl-display\">R(\\theta )=\\begin{bmatrix}\\cos \\theta &amp;-\\sin \\theta \\\\\\sin \\theta &amp;\\cos \\theta \\end{bmatrix}</span><p>An ideal retarder aligned to <i>x,y</i> is, up to global phase,</p><span class=\"fl-display\">W(\\delta )=\\begin{bmatrix}1&amp;0\\\\0&amp;e^{i\\delta }\\end{bmatrix}</span><p>Check the sign convention by applying the rotated projector to a vector already along its pass direction. The first rotation brings it onto x, the projector preserves it and the final rotation returns it unchanged. A vector perpendicular to that direction must give zero. For several elements, put each new matrix on the left of the product. Jones calculus cannot represent unpolarized light. Mueller matrices acting on Stokes vectors handle partial polarization and depolarization.</p><p>The normalized Stokes parameters can be written</p><span class=\"fl-display\">s_1=\\frac{I_H-I_V}{I_H+I_V},\\quad  s_2=\\frac{I_{45}-I_{135}}{I_{45}+I_{135}},\\quad  s_3=\\frac{I_R-I_L}{I_R+I_L}</span><p>For a fully polarized state, <i>s<sub>1</sub><sup>2</sup>+s<sub>2</sub><sup>2</sup>+s<sub>3</sub><sup>2</sup>=1</i>, the Poincaré sphere. Partially polarized light lies inside. Handedness sign in <i>s<sub>3</sub></i> follows the declared circular convention.</p>",
    "heading": "Jones matrices and their domain",
    "major": true
   },
   {
    "body": "<p>Retardance is <i>2πΔ n(λ)L/λ</i>. Both the explicit inverse wavelength and material dispersion make a plate exactly quarter-wave only near its design wavelength. Multi-order plates use thicker material and can be more temperature- and wavelength-sensitive. Zero-order compound plates subtract two larger retardances to leave a smaller net value. Achromatic designs combine materials and orientations.</p><p>Eigenaxes and pass axes are not the same concept. A retarder ideally transmits both eigenaxes with different phase. A dichroic polarizer transmits one axis and absorbs the other. Confusing phase selection with absorption selection causes incorrect energy conclusions.</p>",
    "heading": "Retarders are chromatic",
    "major": true
   },
   {
    "body": "<p>The dipole formula explains complete right-angle polarization for a single-scattering idealization. At other scattering angles, unpolarized input produces unequal orthogonal intensities and partial polarization. For ideal Rayleigh scattering, degree of linear polarization versus scattering angle <i>Θ</i> is</p><span class=\"fl-display\">P=\\frac{\\sin ^2\\Theta}{1+\\cos ^2\\Theta}</span><p>It vanishes forward and backward and reaches one at <i>90°</i>. Real atmospheric particles need Mie scattering or more complete models, and multiple scattering reduces polarization.</p>",
    "heading": "Scattering and polarization statistics",
    "major": true
   },
   {
    "body": "<p>Fresnel amplitude coefficients can be negative or complex. A negative real coefficient represents a <i>π</i> phase reversal, not negative intensity. Reflectance is modulus squared. Transmitted power is not generally <i>|t|<sup>2</sup></i> alone because impedance and normal energy-flux factors differ across media. For nonabsorbing media,</p><span class=\"fl-display\">T=\\frac{n_2\\cos  r}{n_1\\cos  i}|t|^2,\\quad  R+T=1</span><p>At total internal reflection, <i>|r<sub>s</sub>|=|r<sub>p</sub>|=1</i> but their phases differ, so reflection can convert linear polarization into elliptical. Brewster's exact zero requires ideal lossless isotropic media and a sharp planar interface.</p>",
    "heading": "Fresnel power and phase",
    "major": true
   },
   {
    "body": "<p>Linear birefringence chooses linear eigenstates; optical activity chooses circular eigenstates in an isotropic chiral medium. A reciprocal optical rotator accumulates opposite phase for the two circular components. Reversing propagation swaps the relationship between laboratory rotation and helicity so a round trip cancels under the appropriate mirror arrangement. A Faraday rotator's eigenmodes also appear circular, but magnetic bias breaks reciprocity and makes round-trip rotation add.</p><p>Circular dichroism occurs when opposite circular polarizations are absorbed differently. It produces ellipticity as well as rotation and is widely used to probe molecular structure. Optical activity therefore need not be a pure lossless rotation in real samples.</p>",
    "heading": "Optical activity as circular birefringence",
    "major": true
   },
   {
    "body": "<p>In an anisotropic medium, the dielectric response is a tensor. Constant-frequency surfaces in wavevector space determine phase propagation; group velocity, proportional to the surface normal in a lossless medium, gives energy direction. For the extraordinary mode these directions need not coincide. A scalar Snell law with one index is insufficient, although tangential wavevector remains conserved at a planar interface.</p><p>The ordinary and extraordinary labels refer to eigenmodes, not to one beam being physically normal and the other mysterious. Both satisfy Maxwell boundary conditions. A plate with parallel faces can emit parallel but displaced rays, and polarization analysis reveals their orthogonality.</p>",
    "heading": "Extraordinary refraction and walk-off",
    "major": true
   },
   {
    "body": "<p>The classical relation <i>L=U/ω</i> for pure circular polarization matches photon spin projection <i>±ℏ</i>. The sign depends on helicity convention. An elliptically polarized beam has a smaller spin component set by its degree of circular polarization. Spatially structured phase can add orbital angular momentum <i>ℓℏ</i> per photon, a separate degree of freedom not developed in the official chapter.</p>",
    "heading": "Angular momentum qualification",
    "major": true
   },
   {
    "heading": "Experiments",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Pass a laser through a polarizer and rotating analyzer. Record power versus angle, including dark background. Fit</p><span class=\"fl-display\">I(\\theta )=I_{\\min}+(I_{\\max}-I_{\\min})\\cos ^2(\\theta -\\theta _0)</span><p>The offset measures finite extinction and detector background. Avoid direct or reflected laser exposure.</p>",
    "heading": "Experiment A - Malus's law",
    "major": true
   },
   {
    "body": "<p>Place cellophane at angle <i>45°</i> between crossed polarizers. Record transmitted spectrum or color versus layer count and tilt. Fit wavelength-dependent retardance, not a single universal half-wave label.</p>",
    "heading": "Experiment B - Retardance with crossed polarizers",
    "major": true
   },
   {
    "body": "<p>Reflect a p-polarized laser from glass while scanning incidence angle. Measure reflected power and locate its minimum; compare <i>tan i<sub>B</sub>=n<sub>2</sub>/n<sub>1</sub></i>. Repeat with s polarization. Include angular zero, surface contamination, beam divergence, and detector alignment uncertainties.</p>",
    "heading": "Experiment C - Brewster angle",
    "major": true
   },
   {
    "body": "<p>Place a sugar solution between polarizer and analyzer. Measure analyzer angle of extinction for several concentrations or lengths. A linear fit tests <i>θ=[α]lc</i>. Reverse the cell to investigate reciprocity while maintaining viewing convention.</p>",
    "heading": "Experiment D - Optical rotation",
    "major": true
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 32,
  "groups": [
   {
    "body": "<ul><li>1 <b>\"Polarization is the direction the light ray travels.\"</b> It describes transverse field behavior, not propagation direction.</li><li>2 <b>\"Complex real and imaginary parts are two spatial axes.\"</b> Spatial axes are Jones entries; complex parts encode phase.</li><li>3 <b>\"Unequal</b> <i>x,y</i> <b>amplitudes always mean elliptical polarization.\"</b> In-phase components still produce a line.</li><li>4 <b>\"Circularly polarized light has a circular ray path.\"</b> The field rotates at a location; the beam can propagate straight.</li><li>5 <b>\"Handedness labels are universal.\"</b> Conventions differ; specify propagation, viewing, and time sign.</li><li>6 <b>\"Constant analyzer intensity proves unpolarized light.\"</b> Circular light also gives constant ideal linear-analyzer intensity.</li><li>7 <b>\"A polarizer creates energy when inserted between crossed sheets.\"</b> Projection changes state but output remains below input.</li><li>8 <b>\"A wave plate absorbs the slow component.\"</b> An ideal retarder delays phase and transmits both axes.</li><li>9 <b>\"Quarter-wave plates always make circular light.\"</b> Input must have equal eigenaxis amplitudes, usually <i>45°</i>, and correct retardance.</li><li>10 <b>\"Birefringence means every input splits spatially.\"</b> Eigenaxis input can launch only one mode; some geometries give phase retardance without visibly separated beams.</li><li>11 <b>\"Cubic crystals must be birefringent.\"</b> Cubic symmetry is isotropic in the ordinary linear dielectric response.</li><li>12 <b>\"Malus's law acts on intensity with</b> <i>cosθ</i><b>.\"</b> Field projects by cosine; intensity uses cosine squared.</li><li>13 <b>\"Unpolarized light through one ideal polarizer is unchanged.\"</b> Mean intensity halves and output becomes linear.</li><li>14 <b>\"Brewster angle eliminates all reflection.\"</b> Only p reflection vanishes ideally; s reflection remains.</li><li>15 <b>\"A negative Fresnel amplitude is negative power.\"</b> It indicates phase reversal; power is modulus squared.</li><li>16 <b>\"Natural optical activity and Faraday rotation are identical.\"</b> One is reciprocal chirality response; the other is magnetically biased and nonreciprocal.</li><li>17 <b>\"Extraordinary rays violate Maxwell's equations.\"</b> They follow anisotropic tensor dispersion and boundary phase matching.</li><li>18 <b>\"Wavevector always points along energy flow.\"</b> They can differ for extraordinary waves.</li><li>19 <b>\"Circular polarization has no angular momentum because the beam is straight.\"</b> Field rotation carries spin angular momentum along propagation.</li><li>20 <b>\"Linear polarization cannot be made from circular states.\"</b> Equal opposite circular components combine into a line.</li></ul>",
    "heading": "Misconceptions and repairs"
   },
   {
    "body": "<ul><li>Polarization is determined by two transverse electric-field amplitudes and their relative phase.</li><li>Stable components produce a general ellipse; lines and circles are special cases.</li><li>Jones vectors describe fully polarized coherent light; Stokes parameters describe partial polarization.</li><li>Right-angle dipole scattering selects linear polarization because a dipole does not radiate along its motion.</li><li>Birefringence produces retardance <i>2πΔ nL/λ<sub>0</sub></i>.</li><li>Quarter-wave and half-wave plates manipulate polarization through phase, not ideal absorption.</li><li>Polarizers project field amplitude; Malus's law is <i>I=I<sub>0</sub>cos<sup>2</sup>θ</i>.</li><li>Three polarizers can transmit through a crossed pair by sequential projections without creating energy.</li><li>Optical activity is circular birefringence; rotation is half the opposite-circular relative phase.</li><li>s and p polarizations have different Fresnel reflection coefficients.</li><li>At Brewster angle, <i>tan i<sub>B</sub>=n<sub>2</sub>/n<sub>1</sub></i> and ideal p reflectance vanishes.</li><li>Ordinary and extraordinary rays are anisotropic eigenmodes; extraordinary energy flow can walk off from its wavevector.</li><li>Linear states are equal opposite-circular superpositions.</li><li>Circular polarization carries angular momentum <i>U/ω</i>, corresponding to <i>±ℏ</i> per photon.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "body": "<p>Transverse components:</p><span class=\"fl-display\">E_x=A_x\\cos \\omega  t,\\quad  E_y=A_y\\cos (\\omega  t+\\delta )</span><p>Retardance:</p><span class=\"fl-display\">\\Delta\\phi =\\frac{2\\pi\\Delta nL}{\\lambda _0}</span><p>Quarter- and half-wave thickness:</p><span class=\"fl-display\">L_{\\mathrm{QWP}}=\\frac{\\lambda _0}{4|\\Delta n|},\\quad  L_{\\mathrm{HWP}}=\\frac{\\lambda _0}{2|\\Delta n|}</span><p>Malus's law:</p><span class=\"fl-display\">I=I_0\\cos ^2\\theta</span><p>Crossed polarizers with retarder:</p><span class=\"fl-display\">\\frac I{I_1}=\\sin ^2(2\\theta )\\sin ^2(\\delta /2)</span><p>Optical rotation from circular birefringence:</p><span class=\"fl-display\">\\theta =\\frac{\\pi(n_+-n_-)L}{\\lambda _0}</span><p>Brewster angle:</p><span class=\"fl-display\">\\tan i_B=\\frac{n_2}{n_1}</span><p>Fresnel reflectances:</p><span class=\"fl-display\">R_s=\\frac{\\sin ^2(i-r)}{\\sin ^2(i+r)},\\quad  R_p=\\frac{\\tan^2(i-r)}{\\tan^2(i+r)}</span><p>Normal incidence:</p><span class=\"fl-display\">R=\\left(\\frac{n_2-n_1}{n_2+n_1}\\right)^2</span><p>Circular-polarization angular momentum:</p><span class=\"fl-display\">L=\\frac U{\\omega },\\quad  L_{\\mathrm{photon}}=\\pm\\hbar</span>",
    "heading": "Formula sheet"
   },
   {
    "body": "<p><b>Analyzer:</b> Polarizer used to measure an incident polarization state.</p><p><b>Birefringence:</b> Different phase response for different polarization eigenmodes.</p><p><b>Brewster angle:</b> Incidence angle where ideal p-polarized reflection vanishes.</p><p><b>Circular birefringence:</b> Different phase indices for opposite circular eigenstates.</p><p><b>Circular dichroism:</b> Different absorption for opposite circular polarizations.</p><p><b>Dichroism:</b> Polarization-dependent absorption.</p><p><b>Extraordinary ray:</b> Anisotropic eigenmode with direction-dependent effective index and possible walk-off.</p><p><b>Fast axis:</b> Retarder eigenaxis with smaller phase index.</p><p><b>Jones vector:</b> Two complex transverse amplitudes representing fully polarized coherent light.</p><p><b>Malus's law:</b> Ideal analyzer intensity <i>I=I<sub>0</sub>cos<sup>2</sup>θ</i>.</p><p><b>Optical activity:</b> Rotation of linear polarization in a chiral medium.</p><p><b>Ordinary ray:</b> Uniaxial eigenmode with direction-independent ordinary phase index.</p><p><b>Plane of incidence:</b> Plane containing incident wavevector and interface normal.</p><p><b>Polarization ellipse:</b> Path traced by the transverse electric-field endpoint.</p><p><b>Retardance:</b> Relative phase delay introduced between eigenpolarizations.</p><p><b>s polarization:</b> Electric field perpendicular to the plane of incidence.</p><p><b>p polarization:</b> Electric field parallel to the plane of incidence.</p><p><b>Stokes parameters:</b> Four measurable quantities describing intensity and polarization statistics.</p><p><b>Walk-off:</b> Separation between extraordinary wave-normal and energy-flow directions.</p><p><b>Wave plate:</b> Birefringent retarder designed for a specified phase delay.</p>",
    "heading": "Glossary"
   }
  ]
 }
]);
