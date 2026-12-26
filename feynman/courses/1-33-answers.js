Feynman.add('1-33', 'answers', {
 "MCQ-01": {
  "answer": "B",
  "page": 3,
  "why": "<p>For a plane wave in vacuum, the divergence equations give <span class=\"fl-inline\">\\mathbf k\\cdot\\mathbf E=\\mathbf k\\cdot\\mathbf B=0</span>. A wave traveling along <span class=\"fl-inline\">+z</span> therefore has no longitudinal field components. Faraday's law gives</p><span class=\"fl-display\">\\mathbf B=\\frac{\\hat{\\mathbf z}\\times\\mathbf E}{c}.</span><p>The cross product makes the two fields mutually perpendicular. Any electric polarization built from the <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">y</span> components can satisfy these conditions.</p>",
  "other": {
   "A": "<p>Longitudinal electric and magnetic fields are not the plane-wave solution in the stated isotropic source-free region.</p>",
   "C": "<p>In the stated setting the electric field, like the magnetic field, is transverse rather than parallel to propagation.</p>",
   "D": "<p>The plane perpendicular to <i>z</i> contains two independent directions; their amplitudes and phase define polarization.</p>"
  }
 },
 "MCQ-02": {
  "answer": "C",
  "page": 4,
  "why": "<p>Both Jones entries are positive real numbers with the same magnitude. Taking the real field at <span class=\"fl-inline\">z=0</span> gives</p><span class=\"fl-display\">\\mathbf E(t)=\\frac{\\cos\\omega t}{\\sqrt2}(\\hat{\\mathbf x}+\\hat{\\mathbf y}).</span><p>The ratio <span class=\"fl-inline\">E_y/E_x</span> stays at one whenever the field is nonzero. The field reverses along the fixed line at <span class=\"fl-inline\">45^\\circ</span> to the <span class=\"fl-inline\">x</span> axis.</p>",
  "other": {
   "A": "<p>A definite Jones vector represents a fully polarized coherent state, not an unpolarized statistical mixture.</p>",
   "B": "<p>Circular polarization requires equal magnitudes and a quarter-cycle relative phase, absent here.</p>",
   "D": "<p>The two coordinates reach their maxima and zeros together. A nondegenerate ellipse requires a relative phase different from both zero and <span class=\"fl-inline\">\\pi</span> modulo a full turn.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 4,
  "why": "<p>At <span class=\"fl-inline\">z=0</span> multiply both Jones components by <span class=\"fl-inline\">e^{-i\\omega t}</span> and take the real part. The factor <span class=\"fl-inline\">i</span> in the second entry gives a positive sine.</p><span class=\"fl-display\">(E_x,E_y)=\\frac1{\\sqrt2}(\\cos\\omega t,\\sin\\omega t).</span><p>The squared length stays <span class=\"fl-inline\">1/2</span> as the field turns from <span class=\"fl-inline\">+x</span> toward <span class=\"fl-inline\">+y</span>. This is circular polarization. The apparent clockwise sense reverses when viewed from the opposite side.</p>",
  "other": {
   "B": "<p>Equal magnitudes yield a line only when relative phase is <i>0</i> or <i>π</i>.</p>",
   "C": "<p>An imaginary entry encodes phase; it does not signal randomness or loss of polarization.</p>",
   "D": "<p>The <i>y</i> component has the same magnitude as the <i>x</i> component and is certainly nonzero.</p>"
  }
 },
 "MCQ-04": {
  "answer": "C",
  "page": 4,
  "why": "<p>Write the component phases as <span class=\"fl-inline\">\\phi_x</span> and <span class=\"fl-inline\">\\phi_y</span>. Multiplying by <span class=\"fl-inline\">e^{i\\alpha}</span> adds the same real angle to each, so</p><span class=\"fl-display\">(\\phi_y+\\alpha)-(\\phi_x+\\alpha)=\\phi_y-\\phi_x.</span><p>Both component magnitudes are unchanged. The tip of the physical field visits the same ellipse at shifted times. The global phase can matter in interference with a separate reference beam.</p>",
  "other": {
   "A": "<p>Rotation of the ellipse requires changing component relationships, not multiplying both by one common phase.</p>",
   "B": "<p>Linear-to-elliptical conversion requires a relative phase change between entries.</p>",
   "D": "<p>Unpolarization is statistical loss of fixed correlations, not the addition of a deterministic global phase.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 4,
  "why": "<p>With stable positive amplitudes <span class=\"fl-inline\">A,B</span> and relative phase <span class=\"fl-inline\">\\pi</span>, the real fields at a fixed point can be written</p><span class=\"fl-display\">E_x=A\\cos\\omega t,\\qquad E_y=-B\\cos\\omega t.</span><p>Eliminating the time gives <span class=\"fl-inline\">E_y=-(B/A)E_x</span>. The endpoint follows a line of negative slope regardless of the amplitude ratio. An in-phase pair would give a line of positive slope.</p>",
  "other": {
   "A": "<p>Circular polarization requires a quarter-cycle phase and equal magnitudes, not an antiphase relation.</p>",
   "C": "<p>A stable relative phase specifies a fully polarized state rather than an unpolarized ensemble.</p>",
   "D": "<p>Unequal amplitudes change the line's direction; they do not open it into an ellipse when phase is <i>0</i> or <i>π</i>.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 5,
  "why": "<p>Project the normalized circular state onto a real linear analyzer axis at angle <span class=\"fl-inline\">\\theta</span>. Its transmitted fraction is</p><span class=\"fl-display\">\\frac12|\\cos\\theta+i\\sin\\theta|^2=\\frac12.</span><p>An equal incoherent mixture of <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">y</span> linear states gives <span class=\"fl-inline\">(\\cos^2\\theta+\\sin^2\\theta)/2</span> as well. Insert a quarter-wave plate before the analyzer. Circular input then becomes linear with a dark analyzer setting, while unpolarized light stays unpolarized.</p>",
  "other": {
   "B": "<p>The observation is consistent with unpolarized light but does not uniquely establish it.</p>",
   "C": "<p>Circular light is also consistent, but the observation alone does not require circularity.</p>",
   "D": "<p>Fixed linear polarization would give a cosine-squared modulation and a dark crossed orientation.</p>"
  }
 },
 "MCQ-07": {
  "answer": "B",
  "page": 5,
  "why": "<p>Let the Jones components have magnitudes <span class=\"fl-inline\">a,b</span> and relative phase <span class=\"fl-inline\">\\delta</span>. In common intensity units <span class=\"fl-inline\">S_0=a^2+b^2</span> and <span class=\"fl-inline\">S_1=a^2-b^2</span>. The remaining two components are the cosine and sine quadratures of the correlation, up to a sign convention.</p><span class=\"fl-display\">S_2^2+S_3^2=4a^2b^2(\\cos^2\\delta+\\sin^2\\delta).</span><p>Adding <span class=\"fl-inline\">S_1^2</span> gives <span class=\"fl-inline\">(a^2+b^2)^2=S_0^2</span>. A partially polarized beam has a shorter Stokes vector for the same total intensity.</p>",
  "other": {
   "A": "<p><i>S<sub>0</sub></i> is total intensity and is positive for a nonzero beam.</p>",
   "C": "<p>Equality of all three components describes only special points, not every polarization.</p>",
   "D": "<p><i>S<sub>3</sub></i> is nonzero for states with circular content under the chosen sign convention.</p>"
  }
 },
 "MCQ-08": {
  "answer": "B",
  "page": 5,
  "why": "<p>Start with the normalized vector <span class=\"fl-inline\">(1,1)^{\\mathsf T}/\\sqrt2</span>. Delay one component by a quarter cycle relative to the other, choosing the phase sign that multiplies its entry by <span class=\"fl-inline\">i</span>. The new vector is <span class=\"fl-inline\">(1,i)^{\\mathsf T}/\\sqrt2</span>.</p><span class=\"fl-display\">|E_x|^2+|E_y|^2=\\tfrac12+\\tfrac12=1.</span><p>The motion has changed from linear to circular while the total intensity is unchanged. An ideal retarder performs exactly this type of operation.</p>",
  "other": {
   "A": "<p>A common phase is globally unobservable in polarization and cannot reshape the ellipse.</p>",
   "C": "<p>Renaming an axis changes language, not the physical field state.</p>",
   "D": "<p>A common time-origin shift changes both component phases together and is equivalent to global phase.</p>"
  }
 },
 "MCQ-09": {
  "answer": "B",
  "page": 6,
  "why": "<p>Average the products of the complex component amplitudes over the detector's integration time. The diagonal entries of the coherence matrix are <span class=\"fl-inline\">\\langle|E_x|^2\\rangle</span> and <span class=\"fl-inline\">\\langle|E_y|^2\\rangle</span>. The off-diagonal correlation is <span class=\"fl-inline\">\\langle E_x E_y^*\\rangle</span> and its conjugate.</p><p>For instance, equal component powers with a uniformly wandering relative phase have zero mean cross term. The resulting matrix is proportional to the identity, describing unpolarized light even when the instantaneous field is nonzero.</p>",
  "other": {
   "A": "<p>One fixed Jones vector assumes stable coherence and cannot encode arbitrary fast statistical fluctuations.</p>",
   "C": "<p>Statistical variation of transverse components does not create a longitudinal wave.</p>",
   "D": "<p>Random fluctuations can average to many degrees of polarization and are not forced into one circular pure state.</p>"
  }
 },
 "MCQ-10": {
  "answer": "D",
  "page": 6,
  "why": "<p>A single Jones entry <span class=\"fl-inline\">a+ib</span> supplies two coefficients for one spatial component. At <span class=\"fl-inline\">z=0</span> with a negative time exponent,</p><span class=\"fl-display\">\\operatorname{Re}[(a+ib)e^{-i\\omega t}]</span><span class=\"fl-display\">=a\\cos\\omega t+b\\sin\\omega t.</span><p>For example, <span class=\"fl-inline\">3+4i</span> gives amplitude <span class=\"fl-inline\">5</span> for that component with coefficient phase <span class=\"fl-inline\">\\arctan(4/3)</span>. A separate Jones entry describes the other transverse direction.</p>",
  "other": {
   "A": "<p>Physical spatial directions are the separate Jones entries, such as <i>x</i> and <i>y</i>, not real and imaginary parts.</p>",
   "B": "<p>A Jones vector normally represents electric-field components; magnetic field is determined separately from propagation.</p>",
   "C": "<p>Crystal eigenmodes may form a basis, but real/imaginary parts themselves do not label the two rays.</p>"
  }
 },
 "MCQ-11": {
  "answer": "C",
  "page": 6,
  "why": "<p>The incident wave can drive the dipole along <span class=\"fl-inline\">x</span> or <span class=\"fl-inline\">y</span>. Project the incident field onto the plane perpendicular to the scattered direction <span class=\"fl-inline\">\\hat{\\mathbf x}</span>.</p><span class=\"fl-display\">\\mathbf E_{\\perp}=\\mathbf E-(\\mathbf E\\cdot\\hat{\\mathbf x})\\hat{\\mathbf x}=E_y\\hat{\\mathbf y}.</span><p>The <span class=\"fl-inline\">x</span>-driven dipole has an axial null toward the observer. Only the <span class=\"fl-inline\">y</span> component remains, perpendicular to the <span class=\"fl-inline\">xz</span> scattering plane.</p>",
  "other": {
   "A": "<p>A dipole driven along <i>x</i> is viewed along its oscillation axis and has zero ideal far radiation there.</p>",
   "B": "<p>The incident plane wave traveling along <i>z</i> has no longitudinal <i>z</i> electric component in this model.</p>",
   "D": "<p>At exactly <i>90°</i>, the dipole pattern suppresses the <i>x</i>-driven contribution but not the <i>y</i>-driven one.</p>"
  }
 },
 "MCQ-12": {
  "answer": "B",
  "page": 6,
  "why": "<p>If the acceleration makes angle <span class=\"fl-inline\">\\alpha</span> with the viewing direction, its transverse part has magnitude <span class=\"fl-inline\">a\\sin\\alpha</span>. The intensity depends on the square of that projection.</p><span class=\"fl-display\">I(\\alpha)\\propto a^2\\sin^2\\alpha.</span><p>On the axis, <span class=\"fl-inline\">\\alpha=0</span> or <span class=\"fl-inline\">\\pi</span>, so this factor vanishes even while the charges accelerate. The broadside direction at <span class=\"fl-inline\">\\pi/2</span> receives the largest radiation intensity.</p>",
  "other": {
   "A": "<p>Acceleration is a property of the source motion and does not stop because an observer moves to its axis.</p>",
   "C": "<p>The dipole zero applies to linear oscillation generally and is not restricted to circularly polarized excitation.</p>",
   "D": "<p>The source frequency and wavelength do not diverge as the observation direction changes.</p>"
  }
 },
 "MCQ-13": {
  "answer": "D",
  "page": 7,
  "why": "<p>For unpolarized input the perpendicular and parallel scattered intensities are proportional to <span class=\"fl-inline\">1</span> and <span class=\"fl-inline\">\\cos^2\\Theta</span>. The degree of linear polarization is their difference divided by their sum. At <span class=\"fl-inline\">60^\\circ</span>, <span class=\"fl-inline\">\\cos^2\\Theta=1/4</span>, so</p><span class=\"fl-display\">P=\\frac{1-1/4}{1+1/4}=\\frac{3}{5}=0.60.</span><p>This falls between the forward value zero and the right-angle value one.</p>",
  "other": {
   "A": "<p>This gives the relative intensity of the parallel component. The polarization requires comparing both components.</p>",
   "B": "<p>A polarization of <span class=\"fl-inline\">0.40</span> would require a parallel-to-perpendicular intensity ratio of <span class=\"fl-inline\">3/7</span>. Here the ratio is <span class=\"fl-inline\">1/4</span>.</p>",
   "C": "<p>The cosine of <span class=\"fl-inline\">60^\\circ</span> is <span class=\"fl-inline\">1/2</span>. The intensity ratio uses its square and then enters a normalized difference.</p>"
  }
 },
 "MCQ-14": {
  "answer": "A",
  "page": 7,
  "why": "<p>Ideal single scattering at <span class=\"fl-inline\">90^\\circ</span> eliminates one polarization component. Extra light from other paths can restore some of that component. For example, adding unpolarized background <span class=\"fl-inline\">B</span> to a fully polarized signal of intensity <span class=\"fl-inline\">I</span> gives</p><span class=\"fl-display\">P=\\frac{(I+B/2)-B/2}{I+B}=\\frac I{I+B}.</span><p>If <span class=\"fl-inline\">B=I/4</span>, the measured degree falls to <span class=\"fl-inline\">0.80</span>. Multiple scattering, ground reflections, aerosols and a finite field of view can all change the mixture.</p>",
  "other": {
   "B": "<p>Air does not make ordinary optical waves longitudinal; the transverse-field condition remains central.</p>",
   "C": "<p>A dipole radiates zero, not maximum, along its acceleration axis.</p>",
   "D": "<p>Ideal right-angle Rayleigh scattering is a standard mechanism for producing strong linear polarization.</p>"
  }
 },
 "MCQ-15": {
  "answer": "B",
  "page": 7,
  "why": "<p>Draw the incident ray along <span class=\"fl-inline\">+z</span> and the scattered ray along <span class=\"fl-inline\">+x</span>. The electric field driving the dipole can point along <span class=\"fl-inline\">x</span> or <span class=\"fl-inline\">y</span>. An <span class=\"fl-inline\">x</span>-oriented dipole cannot radiate along its own axis, so the observer sees only the <span class=\"fl-inline\">y</span> component.</p><p>The surviving electric field is perpendicular to both propagation directions, hence normal to the scattering plane.</p>",
  "other": {
   "A": "<p>Any radiative electric field must be transverse to the scattered propagation direction.</p>",
   "C": "<p>The incident propagation direction lies in the scattering plane. The surviving dipole motion is perpendicular to that plane.</p>",
   "D": "<p>Ideal single scattering creates a preferred linear state even when the incident ensemble is unpolarized.</p>"
  }
 },
 "MCQ-16": {
  "answer": "D",
  "page": 7,
  "why": "<p>The eigenmodes accumulate phases <span class=\"fl-inline\">k_0n_1L</span> and <span class=\"fl-inline\">k_0n_2L</span> through the same plate. Subtract them, using the vacuum wave number <span class=\"fl-inline\">k_0=2\\pi/\\lambda_0</span>.</p><span class=\"fl-display\">\\delta=\\frac{2\\pi}{\\lambda_0}\\Delta n\\,L.</span><p>One vacuum wavelength of extra optical path gives a full <span class=\"fl-inline\">2\\pi</span> of relative phase.</p>",
  "other": {
   "A": "<p>This ratio is dimensionless, but when <span class=\"fl-inline\">\\Delta n L=\\lambda_0</span> it gives <span class=\"fl-inline\">1/(2\\pi)</span> radians for a full cycle. One cycle is <span class=\"fl-inline\">2\\pi</span> radians.</p>",
   "B": "<p>Retardance grows with thickness and birefringence, rather than decreasing with their product.</p>",
   "C": "<p>This decreases with thickness and cannot describe accumulated phase.</p>"
  }
 },
 "MCQ-17": {
  "answer": "D",
  "page": 8,
  "why": "<p>A quarter-cycle lag requires the two optical paths to differ by <span class=\"fl-inline\">\\lambda_0/4=150\\,\\mathrm{nm}</span>. Divide that difference by the index contrast.</p><span class=\"fl-display\">L=\\frac{150\\,\\mathrm{nm}}{0.0100}=15.0\\,\\mu\\mathrm m.</span><p>Adding a full wave of path difference could preserve the relative phase but would require more material.</p>",
  "other": {
   "A": "<p>This is too small by a factor of ten and would give only <i>π/20</i> retardance.</p>",
   "B": "<p>This thickness gives <i>0.1</i> wave of path difference, not one quarter wave.</p>",
   "C": "<p>This gives a full-wave optical-path difference and retardance <i>2π</i>.</p>"
  }
 },
 "MCQ-18": {
  "answer": "C",
  "page": 8,
  "why": "<p>Resolve the input along the plate axes. A half-wave delay reverses the sign of the perpendicular component relative to the fast-axis component, reflecting the line about the fast axis. Its angle relative to that axis changes from <span class=\"fl-inline\">+30^\\circ</span> to <span class=\"fl-inline\">-30^\\circ</span>.</p><span class=\"fl-display\">\\psi_{\\rm out}=2(20^\\circ)-50^\\circ=-10^\\circ.</span><p>A line has the same orientation after a half-turn, so this also reads <span class=\"fl-inline\">170^\\circ</span>.</p>",
  "other": {
   "A": "<p>This reflects the input around the laboratory zero rather than around the plate axis.</p>",
   "B": "<p>A half-wave plate generally changes a line not aligned with an eigenaxis.</p>",
   "D": "<p>Doubling the input laboratory angle is not the half-wave transformation rule.</p>"
  }
 },
 "MCQ-19": {
  "answer": "B",
  "page": 8,
  "why": "<p>Resolve the field along the two plate axes. For input along the first axis, the second component vanishes. Suppress the common phase of the plate and write its relative delay as a factor <span class=\"fl-inline\">i</span>.</p><span class=\"fl-display\">\\begin{pmatrix}1&amp;0\\\\0&amp;i\\end{pmatrix}\\binom{A}{0}=\\binom{A}{0}.</span><p>For the other axis the output is <span class=\"fl-inline\">(0,iA)^{\\mathsf T}</span>, again linear. A phase delay changes the polarization ellipse only when both components are present.</p>",
  "other": {
   "A": "<p>Circular output requires equal nonzero projections onto both axes plus a quarter-wave relative delay.</p>",
   "C": "<p>A deterministic lossless eigenmode remains fully polarized.</p>",
   "D": "<p>An ideal retarder is not an ideal absorbing polarizer and need not halve intensity.</p>"
  }
 },
 "MCQ-20": {
  "answer": "D",
  "page": 8,
  "why": "<p>The components along the plate axes acquire different phases. Project both onto the crossed analyzer. Up to a common phase their amplitudes combine as</p><span class=\"fl-display\">\\frac{E_A}{E_1}=\\sin\\theta\\cos\\theta(1-e^{i\\delta}).</span><p>Use <span class=\"fl-inline\">|1-e^{i\\delta}|^2=4\\sin^2(\\delta/2)</span> to obtain</p><span class=\"fl-display\">\\frac{I_A}{I_1}=\\sin^2(2\\theta)\\sin^2(\\delta/2).</span><p>Either an aligned eigenaxis or zero delay restores darkness.</p>",
  "other": {
   "A": "<p>This expression does not vanish at zero retardance for general <i>θ</i>, contradicting crossed-analyzer cancellation.</p>",
   "B": "<p>It lacks the doubled-axis-angle geometry and uses full rather than half retardance inside the sine.</p>",
   "C": "<p>Axis alignment would incorrectly predict maximum angular factor instead of zero.</p>"
  }
 },
 "MCQ-21": {
  "answer": "C",
  "page": 9,
  "why": "<p>Take the first polarizer's angle as zero. A half-wave plate reflects the orientation of the input line about its fast axis, here at <span class=\"fl-inline\">45^\\circ</span>.</p><span class=\"fl-display\">\\psi_{\\rm out}=2(45^\\circ)-0^\\circ=90^\\circ.</span><p>The output is aligned with the crossed analyzer. The transmitted fraction relative to the intensity just after the first polarizer is therefore <span class=\"fl-inline\">\\cos^2(90^\\circ-90^\\circ)=1</span>.</p>",
  "other": {
   "A": "<p>Darkness occurs for aligned retarder axes or a full-wave-equivalent delay, not this configuration.</p>",
   "B": "<p>A quarter-wave plate at <i>45°</i> would give one half, but the item specifies half-wave.</p>",
   "D": "<p>One quarter is the result of two <i>45°</i> analyzer projections without the stated retarder transformation.</p>"
  }
 },
 "MCQ-22": {
  "answer": "D",
  "page": 9,
  "why": "<p>A birefringent sheet gives its two eigencomponents a relative phase <span class=\"fl-inline\">\\delta=2\\pi\\Delta n(\\lambda_0)L/\\lambda_0</span>. For a sheet axis at angle <span class=\"fl-inline\">\\theta</span> to the first polarizer, transmission through the crossed analyzer is</p><span class=\"fl-display\">\\frac I{I_1}=\\sin^2(2\\theta)\\sin^2(\\delta/2).</span><p>At <span class=\"fl-inline\">\\theta=45^\\circ</span> a wavelength with <span class=\"fl-inline\">\\delta=\\pi</span> is fully passed, while one with <span class=\"fl-inline\">\\delta=2\\pi</span> is blocked. The analyzer therefore changes the spectrum of the transmitted white light.</p>",
  "other": {
   "A": "<p>Ordinary cellophane in this experiment is not acting as a line-emission source.</p>",
   "B": "<p>Malus's projection law remains applicable; wavelength dependence enters through the intervening retardance.</p>",
   "C": "<p>A passive sheet does not make broadband white light monochromatic.</p>"
  }
 },
 "MCQ-23": {
  "answer": "D",
  "page": 9,
  "why": "<p>In a uniform plate the fringe order counts wavelengths in the difference between the two optical paths. For thickness <span class=\"fl-inline\">t</span> and calibrated stress-optic coefficient <span class=\"fl-inline\">C</span>,</p><span class=\"fl-display\">N_f=\\frac{\\Delta n\\,t}{\\lambda_0}</span><span class=\"fl-display\">=\\frac{Ct}{\\lambda_0}(\\sigma_1-\\sigma_2).</span><p>Adding the same compressive stress to both principal stresses leaves the order unchanged. Recovering a signed difference requires an axis convention and enough information to identify the order.</p>",
  "other": {
   "A": "<p>Pure hydrostatic stress does not generally set the in-plane principal-stress difference measured by this model.</p>",
   "B": "<p>Temperature can affect birefringence, but the calibrated photoelastic pattern is designed to report stress-induced path difference.</p>",
   "C": "<p>The simplest fringe law depends on a difference, not the average of three stresses.</p>"
  }
 },
 "MCQ-24": {
  "answer": "B",
  "page": 9,
  "why": "<p>In the convention used here the Kerr constant <span class=\"fl-inline\">K</span> relates the induced index difference to the field through</p><span class=\"fl-display\">\\Delta n=K\\lambda_0 E^2.</span><p>At a fixed wavelength, doubling the field gives four times the induced birefringence. Reversing the field leaves it unchanged, which distinguishes this response from an effect linear in the field.</p>",
  "other": {
   "A": "<p>The common Kerr response grows rather than falls with field magnitude.</p>",
   "C": "<p>A linear electro-optic response is the Pockels effect and requires appropriate crystal symmetry.</p>",
   "D": "<p>Field independence would provide no electrically controlled modulation.</p>"
  }
 },
 "MCQ-25": {
  "answer": "A",
  "page": 10,
  "why": "<p>Let <span class=\"fl-inline\">\\hat{\\mathbf u}</span> be the chosen positive direction of the analyzer's pass axis. Dot the incident amplitude with this unit vector to obtain the signed transmitted field component.</p><span class=\"fl-display\">E_t=\\hat{\\mathbf u}\\cdot\\mathbf E_0=E_0\\cos\\theta.</span><p>For <span class=\"fl-inline\">\\theta=60^\\circ</span> the amplitude is halved. The intensity is then one quarter of the original because it involves the squared amplitude.</p>",
  "other": {
   "B": "<p>Cosine squared applies after converting field amplitude to intensity.</p>",
   "C": "<p>This would transmit zero for aligned input and maximum for crossed input, reversing the analyzer.</p>",
   "D": "<p>One-half is an ensemble intensity average for unpolarized input, not a universal field amplitude.</p>"
  }
 },
 "MCQ-26": {
  "answer": "B",
  "page": 10,
  "why": "<p>The analyzer projects the field onto its pass axis. Intensity is proportional to the squared magnitude of the transmitted field, so</p><span class=\"fl-display\">\\frac{I}{I_0}=\\left|\\frac{E_0\\cos\\theta}{E_0}\\right|^2=\\cos^2\\theta.</span><p>Both <span class=\"fl-inline\">\\cos\\theta</span> and <span class=\"fl-inline\">\\cos^2\\theta</span> have the expected values at <span class=\"fl-inline\">0^\\circ</span> and <span class=\"fl-inline\">90^\\circ</span>. At <span class=\"fl-inline\">60^\\circ</span> the amplitude halves and the intensity falls to one quarter, separating the two predictions.</p>",
  "other": {
   "A": "<p>This uses the field projection factor directly as if intensity were proportional to field rather than field squared.</p>",
   "C": "<p>The perpendicular component has amplitude proportional to <span class=\"fl-inline\">\\sin\\theta</span>. It is rejected, and its intensity would involve the square of the sine.</p>",
   "D": "<p>The fixed half factor applies to unpolarized input entering its first ideal polarizer, not arbitrary linear input.</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 10,
  "why": "<p>Resolve each incident linear polarization into its component along the transmission axis. A polarization at angle <span class=\"fl-inline\">\\theta</span> contributes a fraction <span class=\"fl-inline\">\\cos^2\\theta</span> of its intensity. Unpolarized light has no preferred transverse axis, so the two orthogonal projections contribute equally,</p><span class=\"fl-display\">\\langle\\cos^2\\theta\\rangle=\\langle\\sin^2\\theta\\rangle=\\tfrac12.</span><p>The output intensity is <span class=\"fl-inline\">I_0/2</span> and the transmitted light is linearly polarized along the pass axis. This fixed direction sets the input polarization for a second analyzer.</p>",
  "other": {
   "B": "<p>The sheet removes the orthogonal statistical component and therefore changes both intensity and polarization.</p>",
   "C": "<p>Intensities from an unpolarized ensemble do not cancel as signed amplitudes in this measurement.</p>",
   "D": "<p>One ideal linear polarizer prepares linear, not circular, output and transmits one half rather than one quarter.</p>"
  }
 },
 "MCQ-28": {
  "answer": "A",
  "page": 10,
  "why": "<p>The first sheet rotates the transmitted direction to <span class=\"fl-inline\">30^\\circ</span>. The angle for the second projection is therefore <span class=\"fl-inline\">90^\\circ-30^\\circ=60^\\circ</span>. Multiply the fractions of intensity that survive each projection.</p><span class=\"fl-display\">\\frac{I}{I_0}=\\cos^2 30^\\circ\\cos^2 60^\\circ</span><span class=\"fl-display\">=\\frac34\\frac14=\\frac3{16}.</span>",
  "other": {
   "B": "<p>This commonly comes from inserting an unwarranted unpolarized factor <i>1/2</i>.</p>",
   "C": "<p>This keeps only the <i>60°</i> projection and omits loss at the <i>30°</i> sheet.</p>",
   "D": "<p>This multiplies the first factor by one half rather than by the second angle's one quarter.</p>"
  }
 },
 "MCQ-29": {
  "answer": "D",
  "page": 11,
  "why": "<p>The incoming polarization is already parallel to the first sheet. That sheet transmits all the incident intensity. The middle sheet turns the transmitted polarization to <span class=\"fl-inline\">45^\\circ</span>, making the angle to the final sheet another <span class=\"fl-inline\">45^\\circ</span>.</p><span class=\"fl-display\">\\frac I{I_0}=\\cos^20^\\circ\\cos^245^\\circ\\cos^245^\\circ</span><span class=\"fl-display\">=1\\cdot\\frac12\\cdot\\frac12=\\frac14.</span><p>Without the middle sheet the crossed pair would be dark. The extra transmission follows from two successive projections, with three quarters of the incident power still removed.</p>",
  "other": {
   "A": "<p>The intermediate <i>45°</i> sheet prevents the final sheet from seeing a state exactly crossed to it.</p>",
   "B": "<p>One eighth would include an extra first-polarizer half factor appropriate to initially unpolarized input.</p>",
   "C": "<p>This includes only one of the two <i>45°</i> intensity projections.</p>"
  }
 },
 "MCQ-30": {
  "answer": "D",
  "page": 11,
  "why": "<p>Resolve the incident intensity along the two orthogonal axes, then apply the appropriate power transmission to each one. With no further analyzer the detector adds both transmitted powers.</p><span class=\"fl-display\">\\frac{I_{\\rm out}}{I_{\\rm in}}=T_\\parallel\\cos^2\\theta+T_\\perp\\sin^2\\theta.</span><p>At <span class=\"fl-inline\">0^\\circ</span> and <span class=\"fl-inline\">90^\\circ</span> this measures the two transmissions separately. At <span class=\"fl-inline\">45^\\circ</span> it gives their average.</p>",
  "other": {
   "A": "<p>It forces both eigen-transmissions into one angular term and fails to give <i>T<sub>⊥</sub></i> at crossed input.</p>",
   "B": "<p>A product independent of input angle cannot describe axis-selective transmission.</p>",
   "C": "<p>It linearly combines intensity coefficients with unsquared field projections.</p>"
  }
 },
 "MCQ-31": {
  "answer": "A",
  "page": 11,
  "why": "<p>Split a right-angle turn into <span class=\"fl-inline\">N</span> equal rotations of the pass axis. Each projection retains <span class=\"fl-inline\">\\cos^2(\\pi/2N)</span> of its input power. For large <span class=\"fl-inline\">N</span>,</p><span class=\"fl-display\">\\frac{I_N}{I_0}=\\cos^{2N}\\!\\left(\\frac{\\pi}{2N}\\right)</span><span class=\"fl-display\">\\simeq e^{-\\pi^2/(4N)}.</span><p>The loss per step falls as <span class=\"fl-inline\">1/N^2</span>, faster than the number of steps grows. Real sheets add insertion losses that can eventually outweigh this gain.</p>",
  "other": {
   "B": "<p>Passive polarizers do not amplify optical fields; they absorb, reflect, or reject components.</p>",
   "C": "<p>The explanation uses projections, not uncontrolled retardance between sheets.</p>",
   "D": "<p>Each ideal sheet prepares a linear state along its pass axis rather than an unpolarized state.</p>"
  }
 },
 "MCQ-32": {
  "answer": "A",
  "page": 11,
  "why": "<p>Choose the opposite circular basis vectors <span class=\"fl-inline\">\\mathbf e_\\pm=(\\hat{\\mathbf x}\\pm i\\hat{\\mathbf y})/\\sqrt2</span>. Add them with equal real coefficients.</p><span class=\"fl-display\">\\frac{\\mathbf e_++\\mathbf e_-}{\\sqrt2}=\\hat{\\mathbf x}.</span><p>Their <span class=\"fl-inline\">y</span> components cancel and the <span class=\"fl-inline\">x</span> components reinforce. Changing the fixed relative phase rotates the resulting line. Losing that phase relation would prevent the cancellation from holding at every instant.</p>",
  "other": {
   "B": "<p>One circular component alone gives a rotating field of nonzero helicity, not a line.</p>",
   "C": "<p>Propagating light's polarization basis is transverse in the isotropic setting.</p>",
   "D": "<p>Incoherent circular components describe an unpolarized or partially polarized mixture, not a definite linear state.</p>"
  }
 },
 "MCQ-33": {
  "answer": "B",
  "page": 12,
  "why": "<p>Choose circular unit vectors <span class=\"fl-inline\">(\\hat x\\pm i\\hat y)/\\sqrt2</span>. Give their coefficients phases <span class=\"fl-inline\">\\mp\\Delta\\phi/2</span> after dropping a common phase. On adding the components the field direction is</p><span class=\"fl-display\">\\hat x\\cos(\\Delta\\phi/2)+\\hat y\\sin(\\Delta\\phi/2).</span><p>Thus the azimuth changes by half the phase difference. Swapping the order used to define the difference reverses the sign, and a full <span class=\"fl-inline\">2\\pi</span> phase difference restores the original line.</p>",
  "other": {
   "A": "<p>This reverses the factor-of-two relationship between circular relative phase and linear azimuth.</p>",
   "C": "<p>Circular birefringence can rotate polarization throughout a bulk medium and is not restricted to an interface geometry.</p>",
   "D": "<p>A nonzero circular index difference is precisely the mechanism of natural optical rotation.</p>"
  }
 },
 "MCQ-34": {
  "answer": "D",
  "page": 12,
  "why": "<p>In a dilute solution use the product of specific rotation, path length and concentration. The length is already in decimeters and the concentration is in grams per milliliter, matching the calibration.</p><span class=\"fl-display\">\\theta=[\\alpha]\\ell c=40^\\circ(1.50)(0.250)=15.0^\\circ.</span><p>Holding the other factors fixed, doubling the path would give <span class=\"fl-inline\">30.0^\\circ</span>. The same factor of two follows from doubling the concentration within the linear range.</p>",
  "other": {
   "A": "<p>A rotation of <span class=\"fl-inline\">6.0^\\circ</span> at the stated path length would require a concentration of <span class=\"fl-inline\">0.100\\,\\mathrm{g/mL}</span>.</p>",
   "B": "<p>The product <span class=\"fl-inline\">40(0.250)=10</span> gives degrees per decimeter. The light traverses one and a half decimeters.</p>",
   "C": "<p>With a rotation rate of <span class=\"fl-inline\">10^\\circ</span> per decimeter this result would require a <span class=\"fl-inline\">1.25\\,\\mathrm{dm}</span> path, shorter than the sample.</p>"
  }
 },
 "MCQ-35": {
  "answer": "C",
  "page": 12,
  "why": "<p>For mirror-image molecules under the same conditions, write the two specific rotations as <span class=\"fl-inline\">+a</span> and <span class=\"fl-inline\">-a</span>. In the dilute additive limit the rotations of the two contributions sum to</p><span class=\"fl-display\">\\theta=a\\ell c_+-a\\ell c_-=a\\ell(c_+-c_-).</span><p>Equal concentrations give zero natural rotation. The sample can still contain many chiral molecules. This measurement detects an imbalance between the two populations.</p>",
  "other": {
   "A": "<p>Opposite enantiomers rotate in opposite rather than identical directions under one convention.</p>",
   "B": "<p>No universal quarter-turn follows from equal concentrations; magnitude also depends on path, wavelength, and species.</p>",
   "D": "<p>Faraday rotation requires magnetic bias and is not created merely by mixing molecular mirror images.</p>"
  }
 },
 "MCQ-36": {
  "answer": "A",
  "page": 13,
  "why": "<p>Decompose a linearly polarized wave into opposite circular components with equal incident amplitudes. Suppose their amplitude attenuation coefficients are <span class=\"fl-inline\">\\alpha_+</span> and <span class=\"fl-inline\">\\alpha_-</span>. After traveling distance <span class=\"fl-inline\">L</span> their magnitude ratio is</p><span class=\"fl-display\">\\frac{|A_+|}{|A_-|}=e^{-(\\alpha_+-\\alpha_-)L}.</span><p>Unequal absorption makes the ratio differ from one. The rotating components then fail to cancel completely along a fixed transverse direction, generally producing an ellipse. Circular birefringence can also introduce a relative phase.</p>",
  "other": {
   "B": "<p>This describes lossless linear birefringence, which is a phase-index difference between linear eigenaxes.</p>",
   "C": "<p>\"Dichroism\" means unequal absorption, not necessarily complete absorption of both states.</p>",
   "D": "<p>Linear light contains both circular components and generally still propagates, though its state and intensity may change.</p>"
  }
 },
 "MCQ-37": {
  "answer": "C",
  "page": 13,
  "why": "<p>Refer both passes to the same transverse laboratory axes and use a normal return mirror that adds no differential polarization phase. A reciprocal natural rotation of <span class=\"fl-inline\">\\theta</span> unwinds on the return. A Faraday rotator with unchanged magnetic bias rotates again in the same laboratory sense.</p><span class=\"fl-display\">\\theta_{\\rm natural,rt}=\\theta-\\theta=0,</span><span class=\"fl-display\">\\theta_{\\rm Faraday,rt}=\\theta+\\theta=2\\theta.</span><p>Thus a <span class=\"fl-inline\">45^\\circ</span> Faraday rotator gives a <span class=\"fl-inline\">90^\\circ</span> round-trip rotation relative to the original line, the crossed orientation for the input polarizer.</p>",
  "other": {
   "A": "<p>A Faraday rotator with fixed magnetic bias is the standard nonreciprocal counterexample.</p>",
   "B": "<p>Natural optical activity can arise from molecular chirality without an applied magnetic field.</p>",
   "D": "<p>It reverses the two mechanisms and would eliminate the basis of Faraday optical isolation.</p>"
  }
 },
 "MCQ-38": {
  "answer": "D",
  "page": 13,
  "why": "<p>Draw the incident wave vector and the surface normal. For oblique incidence these two directions define a plane. The electric field of the <span class=\"fl-inline\">s</span> component lies along</p><span class=\"fl-display\">\\hat{\\mathbf s}\\propto\\hat{\\mathbf n}\\times\\hat{\\mathbf k}_i.</span><p>It is perpendicular to that plane and parallel to the interface. At exact normal incidence the plane is no longer unique, so a choice of transverse reference axes is needed.</p>",
  "other": {
   "A": "<p>A normal electric component belongs to p geometry in general, not to the definition of s.</p>",
   "B": "<p>Electric field parallel to wavevector would be longitudinal and is excluded for the incident plane wave here.</p>",
   "C": "<p>Electric field in the plane of incidence defines p polarization.</p>"
  }
 },
 "MCQ-39": {
  "answer": "C",
  "page": 13,
  "why": "<p>Refer the electric fields to a common transverse axis. At one normal air–glass interface the field ratio is</p><span class=\"fl-display\">r=\\frac{n_1-n_2}{n_1+n_2}=\\frac{1.00-1.50}{1.00+1.50}=-0.20.</span><p>The reflected and incident waves occupy the same medium, so the power ratio is <span class=\"fl-inline\">R=|r|^2=0.040</span>. The remaining <span class=\"fl-inline\">96\\%</span> crosses the single lossless interface. A second surface would introduce additional reflected paths.</p>",
  "other": {
   "A": "<p><i>0.20</i> is the magnitude of the amplitude ratio, not its squared power reflectance.</p>",
   "B": "<p>This would correspond to an amplitude magnitude <i>0.40</i>, too large for the stated index contrast.</p>",
   "D": "<p>One quarter would require a much larger amplitude mismatch.</p>"
  }
 },
 "MCQ-40": {
  "answer": "A",
  "page": 14,
  "why": "<p>At Brewster incidence the transmitted angle <span class=\"fl-inline\">r_B</span> is complementary to the incidence angle <span class=\"fl-inline\">i_B</span>. Insert <span class=\"fl-inline\">\\sin r_B=\\cos i_B</span> in Snell's law.</p><span class=\"fl-display\">n_1\\sin i_B=n_2\\cos i_B,</span><span class=\"fl-display\">\\tan i_B=\\frac{n_2}{n_1}.</span><p>For air to glass with index ratio <span class=\"fl-inline\">1.50</span>, the result is <span class=\"fl-inline\">i_B=\\arctan(1.50)\\simeq56.3^\\circ</span>.</p>",
  "other": {
   "B": "<p>This can exceed one for air-to-glass and therefore cannot be a universal sine relation.</p>",
   "C": "<p>The cosine ratio is not obtained from the Brewster geometry and Snell's law.</p>",
   "D": "<p><i>45°</i> occurs only for equal indices, where the interface has no useful reflection contrast.</p>"
  }
 },
 "MCQ-41": {
  "answer": "B",
  "page": 14,
  "why": "<p>The reflected direction makes the incidence angle <span class=\"fl-inline\">i_B</span> with the normal, and the transmitted direction makes <span class=\"fl-inline\">r_B</span> with the opposite normal. The angle between the outgoing rays is therefore</p><span class=\"fl-display\">180^\\circ-i_B-r_B=180^\\circ-90^\\circ=90^\\circ.</span><p>In the dipole picture, the transmitted <span class=\"fl-inline\">p</span> field then drives oscillations along the reflected direction, an axial null for dipole radiation.</p>",
  "other": {
   "A": "<p>Parallel reflected and refracted rays would not occupy the required opposite interface directions.</p>",
   "C": "<p>Equality of reflected incidence angles is the reflection law and does not describe the refracted ray.</p>",
   "D": "<p>Brewster incidence is oblique except for a physically degenerate limit.</p>"
  }
 },
 "MCQ-42": {
  "answer": "A",
  "page": 14,
  "why": "<p>Resolve the unpolarized incident light into equal average powers in <span class=\"fl-inline\">s</span> and <span class=\"fl-inline\">p</span>. The ideal Brewster condition gives <span class=\"fl-inline\">R_p=0</span> while <span class=\"fl-inline\">R_s&gt;0</span> at a boundary with index contrast.</p><span class=\"fl-display\">I_{r,p}=0,\\qquad I_{r,s}=\\tfrac12R_s I_{\\rm in}.</span><p>The reflected beam has finite power and only the component perpendicular to the plane of incidence. The transmitted beam still contains both polarizations.</p>",
  "other": {
   "B": "<p>p is the component specifically suppressed at Brewster incidence.</p>",
   "C": "<p>Removing one linear component from an incoherent unpolarized mixture leaves a linear, not circular, state.</p>",
   "D": "<p>Total reflected intensity is nonzero because s-polarized incident power still reflects.</p>"
  }
 },
 "MCQ-43": {
  "answer": "D",
  "page": 14,
  "why": "<p>For glass of index <span class=\"fl-inline\">1.50</span>, Snell’s law gives <span class=\"fl-inline\">r=\\arcsin(\\sin45^\\circ/1.50)\\simeq28.1^\\circ</span>. Inserting the angles in the two Fresnel formulas gives</p><span class=\"fl-display\">R_s=\\frac{\\sin^2(i-r)}{\\sin^2(i+r)}\\simeq0.092,</span><span class=\"fl-display\">R_p=\\frac{\\tan^2(i-r)}{\\tan^2(i+r)}\\simeq0.0085.</span><p>Both start at <span class=\"fl-inline\">0.040</span> at normal incidence. As the angle approaches Brewster incidence from below, the reflected <span class=\"fl-inline\">p</span> component tends to zero and <span class=\"fl-inline\">R_s</span> grows.</p>",
  "other": {
   "A": "<p>Neither coefficient is generally zero at <i>45°</i>, and p reaches zero only at Brewster angle.</p>",
   "B": "<p>For air to a higher-index dielectric below Brewster angle, p reflection is typically suppressed relative to s.</p>",
   "C": "<p>Transparency does not make oblique boundary matching identical for s and p.</p>"
  }
 },
 "MCQ-44": {
  "answer": "A",
  "page": 15,
  "why": "<p>In a fixed incident and reflected basis, write the real negative coefficient as <span class=\"fl-inline\">r=-|r|</span>. Then the reflected phasor is</p><span class=\"fl-display\">E_r=-|r|E_i=|r|e^{i\\pi}E_i.</span><p>An interference experiment can detect this relative phase. A detector measuring reflected power alone records <span class=\"fl-inline\">R=|r|^2</span>, which is positive. Reversing a basis vector can change the reported phase sign, so its orientation must be specified.</p>",
  "other": {
   "B": "<p>Field phase does not reverse the incident beam's energy-flow direction beyond the ordinary reflected direction.</p>",
   "C": "<p>Physical power reflectance is <i>|r|<sup>2</sup></i> and cannot be negative.</p>",
   "D": "<p>Zero reflection requires <i>r=0</i>, not merely <i>r&lt;0</i>.</p>"
  }
 },
 "MCQ-45": {
  "answer": "C",
  "page": 15,
  "why": "<p>For a plane wave in a transparent nonmagnetic medium, the normal energy flux is proportional to <span class=\"fl-inline\">n|E|^2\\cos\\theta</span>. Divide the transmitted flux by the incident flux, using <span class=\"fl-inline\">t=E_t/E_i</span> for the full electric amplitude of a given polarization.</p><span class=\"fl-display\">T=\\frac{n_2\\cos r}{n_1\\cos i}|t|^2.</span><p>At normal incidence from air to glass of index <span class=\"fl-inline\">1.50</span>, <span class=\"fl-inline\">t=0.80</span> gives <span class=\"fl-inline\">T=1.50(0.80)^2=0.96</span>. The reflected fraction <span class=\"fl-inline\">0.04</span> brings the total to one.</p>",
  "other": {
   "A": "<p>A transmitted electromagnetic wave has linked electric and magnetic fields.</p>",
   "B": "<p>Amplitude coefficients are squared routinely, but the result needs the correct flux normalization.</p>",
   "D": "<p>Snell's law fixes transmitted direction; it does not normally suppress all transmitted power.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 15,
  "why": "<p>With no absorption and no propagating transmitted wave, the two reflection coefficients have unit modulus. Write <span class=\"fl-inline\">r_s=e^{i\\phi_s}</span> and <span class=\"fl-inline\">r_p=e^{i\\phi_p}</span>. A linearly polarized incident wave with both components present acquires the relative phase</p><span class=\"fl-display\">\\Delta\\phi=\\phi_p-\\phi_s.</span><p>If the new relative phase is neither zero nor <span class=\"fl-inline\">\\pi</span> modulo <span class=\"fl-inline\">2\\pi</span>, the two components no longer reverse together. Their tip generally traces an ellipse even though no reflected power has been lost.</p>",
  "other": {
   "B": "<p>No component must become longitudinal and vanish; both s and p fields reflect.</p>",
   "C": "<p>Unit reflectance returns the incident power rather than amplifying it.</p>",
   "D": "<p>The ideal interface is lossless; phase conversion is retarder-like, not absorptive polarization selection.</p>"
  }
 },
 "MCQ-47": {
  "answer": "C",
  "page": 15,
  "why": "<p>Let <span class=\"fl-inline\">\\theta</span> be the angle between the wave vector and the optic axis. For a uniaxial dielectric, with principal indices <span class=\"fl-inline\">n_o,n_e</span>, the effective extraordinary phase index obeys</p><span class=\"fl-display\">\\frac1{n_{\\rm eff}^2}=\\frac{\\cos^2\\theta}{n_o^2}+\\frac{\\sin^2\\theta}{n_e^2}.</span><p>At <span class=\"fl-inline\">\\theta=0</span> the extraordinary index becomes <span class=\"fl-inline\">n_o</span>. The two transverse states then have the same phase speed, and symmetry prevents angular walk-off along that axis.</p>",
  "other": {
   "A": "<p>Along the optic axis the two modes become degenerate rather than maximally separated.</p>",
   "B": "<p>Both independent transverse polarizations remain possible at the degeneracy.</p>",
   "D": "<p>The ordinary wave does not stop; it simply shares the same phase index as the other mode.</p>"
  }
 },
 "MCQ-48": {
  "answer": "C",
  "page": 16,
  "why": "<p>Put the optic axis along <span class=\"fl-inline\">z</span>. At a fixed frequency the extraordinary wave vectors in the <span class=\"fl-inline\">xz</span> plane trace an ellipse.</p><span class=\"fl-display\">\\frac{k_x^2}{n_e^2}+\\frac{k_z^2}{n_o^2}=\\frac{\\omega^2}{c^2}.</span><p>The normal to this curve points along <span class=\"fl-inline\">(k_x/n_e^2,k_z/n_o^2)</span>. It generally differs from the radial direction <span class=\"fl-inline\">(k_x,k_z)</span>. In a transparent crystal the energy can therefore travel at an angle to the wave normal, producing walk-off.</p>",
  "other": {
   "A": "<p>An anisotropic tensor response changes the relation among <b><i>E</i></b>, <b><i>D</i></b>, wavevector, and energy flow.</p>",
   "B": "<p>Collinearity of wave-normal and energy flow is the ordinary spherical-surface case, not general extraordinary behavior.</p>",
   "D": "<p>Tangential wavevector matching follows interface phase continuity for both eigenmodes.</p>"
  }
 },
 "MCQ-49": {
  "answer": "B",
  "page": 16,
  "why": "<p>Use <span class=\"fl-inline\">\\mathbf e_\\pm=(\\hat{\\mathbf x}\\pm i\\hat{\\mathbf y})/\\sqrt2</span>. A linear field at angle <span class=\"fl-inline\">\\psi</span> has a unit vector that can be written</p><span class=\"fl-display\">\\hat{\\mathbf x}\\cos\\psi+\\hat{\\mathbf y}\\sin\\psi</span><span class=\"fl-display\">=\\frac{e^{-i\\psi}\\mathbf e_++e^{i\\psi}\\mathbf e_-}{\\sqrt2}.</span><p>Both coefficients have magnitude <span class=\"fl-inline\">1/\\sqrt2</span>. Their relative phase specifies the line orientation. For example, changing that phase difference by <span class=\"fl-inline\">\\pi/2</span> rotates the axis by <span class=\"fl-inline\">45^\\circ</span> in this convention.</p>",
  "other": {
   "A": "<p>Unequal incoherent helicities would generally give partial circular polarization rather than a definite linear field.</p>",
   "C": "<p>Both components share the same optical frequency; helicity is not a frequency multiplier.</p>",
   "D": "<p>Linear polarization remains a transverse vector structure and has a precise circular-basis decomposition.</p>"
  }
 },
 "MCQ-50": {
  "answer": "C",
  "page": 16,
  "why": "<p>A circularly polarized plane-wave photon carries energy <span class=\"fl-inline\">\\hbar\\omega</span> and spin projection <span class=\"fl-inline\">+\\hbar</span> or <span class=\"fl-inline\">-\\hbar</span> along the beam. For complete absorption of energy <span class=\"fl-inline\">U</span> at a single helicity, the photon count is <span class=\"fl-inline\">N=U/(\\hbar\\omega)</span>. Thus</p><span class=\"fl-display\">|J_z|=N\\hbar=\\frac U\\omega.</span><p>The units are joule-seconds, as required for angular momentum. Reversing helicity reverses the transferred spin without changing its magnitude.</p>",
  "other": {
   "A": "<p><i>Uω</i> has units of power-like energy per time rather than angular momentum.</p>",
   "B": "<p>This dimensionless ratio is the reciprocal photon count. Angular momentum per absorbed photon must be multiplied by the count.</p>",
   "D": "<p><i>U/c</i> has momentum units and describes the scale of linear momentum, not angular momentum.</p>"
  }
 },
 "FRQ-01": {
  "page": 20,
  "why": "<p><b>(a)</b> Here <i>A<sub>x</sub>=3E<sub>0</sub></i>, <i>A<sub>y</sub>=E<sub>0</sub></i>, and <i>δ=π/3</i>. Since <i>δ</i> is neither <i>0</i> nor <i>π</i>, the components are not in a fixed real ratio, so the state is not linear. Since the amplitudes are unequal and the phase is not a quarter cycle, it is not circular. It is elliptical.</p><p><b>(b)</b> Substitution into the general ellipse gives</p><span class=\"fl-display\">\\left(\\frac{E_x}{3E_0}\\right)^2+\\left(\\frac{E_y}{E_0}\\right)^2-2\\frac{E_x E_y}{3E_0^2}\\cos \\frac{\\pi }3=\\sin^2\\frac{\\pi }3.</span><p>Therefore</p><span class=\"fl-display\">\\frac{E_x^2}{9E_0^2}+\\frac{E_y^2}{E_0^2}-\\frac{E_xE_y}{3E_0^2}=\\frac34.</span><p><b>(c)</b> To find the major axis, maximize the mean squared projection onto a direction at angle <span class=\"fl-inline\">\\psi</span> to <span class=\"fl-inline\">x</span>. The cross term contributes <span class=\"fl-inline\">2A_x A_y\\cos\\delta</span> and the difference of the diagonal terms is <span class=\"fl-inline\">A_x^2-A_y^2</span>. Their ratio fixes the tangent of twice the angle.</p><span class=\"fl-display\">\\tan(2\\psi)=\\frac{2(3)(1)\\cos (\\pi /3)}{3^2-1^2}=\\frac38.</span><p>Using the quadrant consistent with the positive numerator and denominator, <i>2ψ=20.56°</i>, so <i>ψ=10.28°</i>.</p><p><b>(d)</b> One must state propagation direction, time-factor convention, and whether the observer looks toward or along propagation. Those determine the sign assigned to the apparent field rotation; a bare right/left label is incomplete.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 amplitudes/phase, 1 rejects linear, 1 rejects circular/classifies ellipse. (b) 1 general relation, 1 substitution, 1 simplified equation. (c) 1 doubled-angle formula, 1 ratio, 1 angle/quadrant. (d) 1 propagation, 1 time convention, 1 viewing direction. Total: 12.</p><p><b>Acceptable alternatives.</b> A parametric plot or matrix diagonalization may determine the same ellipse and orientation.</p><p><b>Common errors.</b> Calling unequal amplitudes automatically elliptical without checking phase; treating <i>3:1</i> as the ellipse-axis ratio before rotation; forgetting the factor of two in <i>ψ</i>.</p>"
 },
 "FRQ-02": {
  "page": 21,
  "why": "<p><b>(a)</b> The last three Stokes components form a vector whose length measures the polarized intensity. Divide its length by the total intensity <span class=\"fl-inline\">S_0</span>.</p><span class=\"fl-display\">P=\\frac{\\sqrt{S_1^2+S_2^2+S_3^2}}{S_0}=\\frac{\\sqrt{3^2+4^2}}{10.0}=0.500.</span><p>The beam is 50 percent polarized.</p><p><b>(b)</b> For the linear azimuth,</p><span class=\"fl-display\">\\psi=\\frac12 \\operatorname{atan2}(S_2,S_1)=\\frac12 \\operatorname{atan2}(4,3)=26.6^\\circ.</span><p><b>(c)</b> A Jones vector has fixed complex component correlations and therefore represents <i>P=1</i>. This beam has <i>P=0.5</i>, requiring an ensemble or coherence description that includes both polarized and unpolarized contributions.</p><p><b>(d)</b> For the two stated hypotheses, place a calibrated quarter-wave plate before a linear analyzer and measure the two complementary analyzer outputs that correspond to opposite circular projections. Equivalently, measure one circular-projection channel together with independently calibrated total intensity. Pure circular light puts all ideal power into one of the complementary channels and none into the other, with the choice set by helicity; unpolarized light divides equally between them. A full Stokes measurement is useful confirmation but is not the minimum test requested.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 formula, 1 substitution, 1 result. (b) 1 half-angle relation, 1 two-argument angle, 1 value. (c) 1 Jones purity, 1 comparison with <i>P</i>, 1 statistical alternative. (d) 1 quarter-wave conversion, 1 complementary circular projections or calibrated-total equivalent, 1 decision criterion. Total: 12.</p><p><b>Acceptable alternatives.</b> A calibrated division-of-amplitude polarimeter measuring all Stokes channels simultaneously is valid.</p><p><b>Common errors.</b> Reporting <i>P=5</i>; omitting the half-angle; claiming constant linear-analyzer power alone distinguishes circular from unpolarized light.</p>"
 },
 "FRQ-03": {
  "page": 22,
  "why": "<p><b>(a)</b> Resolve incident electric fluctuations perpendicular and parallel to the scattering plane. Dipole radiation has intensity proportional to <i>1-(</i><span class=\"fl-inline\">\\hat{\\mathbf{n}}</span><i>·</i><span class=\"fl-inline\">\\hat{\\mathbf{a}}</span><i>)<sup>2</sup></i>. The perpendicular driven dipole stays perpendicular to an observer within the plane, giving <i>I<sub>⊥</sub> ∝ 1</i>. The in-plane dipole's transverse acceleration projection gives <i>I<sub>∥</sub> ∝ cos<sup>2</sup>Θ</i>.</p><p><b>(b)</b> The degree of linear polarization is the normalized difference:</p><span class=\"fl-display\">P_L=\\frac{I_\\perp-I_\\parallel}{I_\\perp+I_\\parallel}=\\frac{1-\\cos^2\\Theta}{1+\\cos^2\\Theta}=\\frac{\\sin^2\\Theta}{1+\\cos^2\\Theta}.</span><p><b>(c)</b> At <i>30°</i>, <i>P<sub>L</sub>=(1/4)/(1+3/4)=1/7=0.143</i>. At <i>90°</i>, <i>P<sub>L</sub>=1</i>. At <i>180°</i>, <i>P<sub>L</sub>=0</i>.</p><p><b>(d)</b> Multiple scattering mixes planes and states; aerosols may not be in the Rayleigh size regime. Ground reflection, clouds, finite solar disk, detector field of view, and background light are additional valid qualifications.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 dipole pattern, 1 perpendicular component, 1 parallel factor. (b) 1 normalized difference, 1 substitution, 1 simplified formula. (c) 1 point for each angle. (d) 1 point each for two mechanisms and 1 explanation of model departure. Total: 12.</p><p><b>Acceptable alternatives.</b> A vector cross-product derivation of each scattered component earns full credit.</p><p><b>Common errors.</b> Interchanging parallel and perpendicular labels; using <i>cos<sup>2</sup>Θ</i> as the degree itself; saying real light becomes longitudinal.</p>"
 },
 "FRQ-04": {
  "page": 22,
  "why": "<p><b>(a)</b> Ideal single scattering predicts weak polarization near forward/backward directions and a maximum near <i>90°</i> from the Sun. The electric polarization is perpendicular to the Sun-sky-point-observer scattering plane.</p><p><b>(b)</b> Mount a camera or photodiode behind a rotatable calibrated linear analyzer. Record sky direction relative to the Sun, analyzer angle, intensity, time, and perhaps wavelength band. Angular distance is the independent variable; modulation amplitude and mean intensity are dependent observables.</p><p><b>(c)</b> At each sky direction fit</p><span class=\"fl-display\">I(\\alpha )=A+B\\cos 2(\\alpha -\\alpha _0).</span><p>Then <i>P<sub>L</sub>=|B|/A</i> after dark/background correction, and <i>α<sub>0</sub></i> gives azimuth. Alternatively calculate <i>S<sub>1</sub>,S<sub>2</sub></i> from four analyzer orientations.</p><p><b>(d)</b> Control exposure, spectral band, field of view, and detector orientation. Record clouds, haze, ground glare, and time-dependent solar position. Propagate analyzer-angle and intensity calibration uncertainty. Never look at or point magnifying optics directly at the Sun; mask an exclusion region around it.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 angular trend, 1 maximum, 1 direction. (b) 1 apparatus, 1 independent variable, 1 observables. (c) 1 model, 1 extracted degree, 1 azimuth/Stokes alternative. (d) 1 controls, 1 uncertainties, 1 solar safety. Total: 12.</p><p><b>Acceptable alternatives.</b> A smartphone raw-image polarimeter is acceptable if exposure locking and calibration are specified.</p><p><b>Common errors.</b> Measuring only one analyzer angle; ignoring changing brightness while rotating; directing an unfiltered telescope at the Sun.</p>"
 },
 "FRQ-05": {
  "page": 23,
  "why": "<p><b>(a)</b> For a quarter wave,</p><span class=\"fl-display\">L_Q=\\frac{\\lambda _0}{4\\Delta n}=\\frac{640\\,\\mathrm{nm}}{4(0.00800)}=20.0\\,\\mu\\mathrm m.</span><p><b>(b)</b> A half-wave delay requires the two components to accumulate an optical path difference <span class=\"fl-inline\">\\lambda_0/2</span>. Set <span class=\"fl-inline\">\\Delta n L</span> equal to that smallest positive difference.</p><span class=\"fl-display\">L_H=\\frac{\\lambda _0}{2\\Delta n}=40.0\\,\\mu\\mathrm m.</span><p><b>(c)</b> At <i>45°</i>, input has equal amplitudes on fast and slow axes. A quarter-wave delay gives a relative phase of <i>π/2</i>, so the ideal output is circular. Its handedness depends on which axis is slow plus propagation/viewing convention.</p><p><b>(d)</b> <i>δ=2πΔ n(λ)L/λ</i>. Both the explicit <i>1/λ</i> factor and dispersion of <i>Δ n</i> vary with wavelength; temperature and oblique incidence can also change effective retardance.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 relation, 1 substitution, 1 value/unit. (b) same. (c) 1 equal components, 1 phase, 1 circular/convention. (d) 1 formula, 1 explicit wavelength effect, 1 dispersion or other qualification. Total: 12.</p><p><b>Acceptable alternatives.</b> Odd higher-order thicknesses are valid if the response is reduced modulo <i>2π</i>, but the question requests thinnest.</p><p><b>Common errors.</b> Swapping quarter- and half-wave factors; reporting nanometres instead of micrometres; claiming every input becomes circular.</p>"
 },
 "FRQ-06": {
  "page": 23,
  "why": "<p><b>(a)</b> Resolving a unit input along retarder axes and projecting onto the crossed analyzer gives complex amplitude</p><span class=\"fl-display\">\\frac{E_A}{E_1}=\\sin \\theta \\cos \\theta (1-e^{i\\delta})</span><p>up to an irrelevant overall sign or phase.</p><p><b>(b)</b> The analyzer transmits the squared modulus of the projected amplitude. Use <span class=\"fl-inline\">|1-e^{i\\delta}|^2=2-2\\cos\\delta=4\\sin^2(\\delta/2)</span> and then the double-angle identity.</p><span class=\"fl-display\">\\left|\\frac{E_A}{E_1}\\right|^2=4\\sin^2\\theta \\cos^2\\theta \\sin^2(\\delta/2)=\\sin^2(2\\theta )\\sin^2(\\delta/2).</span><p><b>(c)</b> With <i>θ=30°</i> and <i>δ=2π/3</i>, both sine-squared factors are <i>3/4</i>. Thus</p><span class=\"fl-display\">I_A=24.0\\left(\\frac34\\right)^2=13.5\\,\\mathrm{W/m^2}.</span><p><b>(d)</b> Aligning a retarder axis with the first polarizer, <i>θ=0°</i> or <i>90°</i>, launches one eigenmode and keeps the final state crossed. A retardance <i>δ=2π m</i> also restores the original linear state; both make the formula zero.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 resolution, 1 phase factor, 1 projected amplitude. (b) 1 modulus, 1 identity, 1 final formula. (c) 1 factors, 1 product, 1 value/unit. (d) 1 alignment, 1 retardance, 1 physical reason. Total: 12.</p><p><b>Acceptable alternatives.</b> Full Jones-matrix multiplication in laboratory axes is equivalent.</p><p><b>Common errors.</b> Adding intensities of coherent eigencomponents; using <i>sin<sup>2</sup>δ</i>; applying an extra unpolarized half factor.</p>"
 },
 "FRQ-07": {
  "page": 24,
  "why": "<p><b>(a)</b> In the planar stress-optic model,</p><span class=\"fl-display\">N_f=\\frac{\\Delta n\\,t}{\\lambda _0}=\\frac{C(\\sigma_1-\\sigma_2)t}{\\lambda _0}.</span><p><b>(b)</b> One unit of fringe order corresponds to one wavelength of optical path difference. Divide the observed path difference by the thickness to get the index change and then by <span class=\"fl-inline\">C</span> to get the stress difference in pascals.</p><span class=\"fl-display\">\\sigma_1-\\sigma_2=\\frac{N_f\\lambda _0}{Ct}=\\frac{2.00(540\\times10^{-9})}{(3.00\\times10^{-12})(6.00\\times10^{-3})}=6.00\\times10^7\\,\\mathrm{Pa}=60.0\\,\\mathrm{MPa}.</span><p><b>(c)</b> With stress, coefficient, and wavelength fixed, <i>N<sub>f</sub> ∝ t</i>. Doubling thickness gives <i>N<sub>f</sub>=4.00</i>.</p><p><b>(d)</b> White-light hue combines several wavelength-dependent transmissions and is periodic in retardance. Different orders, thicknesses, dispersion, illumination spectra, and camera responses can yield similar colors; calibration or monochromatic fringe counting is needed.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 retardance/order, 1 stress law, 1 combined equation. (b) 1 rearrangement, 1 substitution, 1 value/unit. (c) 1 proportionality, 1 doubled value, 1 conditions. (d) 1 wavelength/order ambiguity, 1 additional instrumental/material effect, 1 calibration need. Total: 12.</p><p><b>Acceptable alternatives.</b> A signless magnitude is sufficient because the fringe order alone does not label principal-stress sign.</p><p><b>Common errors.</b> Using millimetres without conversion; solving for average stress; treating a color as a unique absolute stress label.</p>"
 },
 "FRQ-08": {
  "page": 25,
  "why": "<p><b>(a)</b> Convert the induced optical path difference <span class=\"fl-inline\">L\\Delta n</span> to phase by multiplying by the vacuum wave number. The explicit wavelength in the stated Kerr law then cancels.</p><span class=\"fl-display\">\\delta=\\frac{2\\pi \\Delta nL}{\\lambda _0}=\\frac{2\\pi (K\\lambda _0 E^2)L}{\\lambda _0}=2\\pi  KLE^2.</span><p><b>(b)</b> Set <i>δ=π</i>:</p><span class=\"fl-display\">E=\\frac1{\\sqrt{2KL}}=\\frac1{\\sqrt{2(2.00\\times10^{-14})(0.0200)}}=3.54\\times10^7\\,\\mathrm{V/m}.</span><p><b>(c)</b> At <i>45°</i> between crossed polarizers, a half-wave cell rotates the prepared line into the analyzer axis. Ideal output equals the intensity just after the first polarizer.</p><p><b>(d)</b> The Kerr response is even in field and proportional to <i>E<sup>2</sup></i>; the Pockels response is linear in <i>E</i> in suitable non-centrosymmetric crystals. Electrode nonuniformity, high required field, dielectric breakdown, heating, response time, and wavelength dispersion are valid limitations.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 retardance, 1 substitution, 1 cancellation. (b) 1 half-wave condition, 1 rearrangement, 1 value/unit. (c) 1 axis factor, 1 half-wave factor, 1 full normalized transmission. (d) 1 Kerr scaling, 1 Pockels contrast, 1 limitation. Total: 12.</p><p><b>Acceptable alternatives.</b> A different published Kerr-constant convention is acceptable if units and resulting retardance are derived consistently.</p><p><b>Common errors.</b> Retaining a spurious wavelength after substitution; taking <i>E=1/(2KL)</i>; claiming field reversal changes Kerr retardance sign.</p>"
 },
 "FRQ-09": {
  "page": 25,
  "why": "<p><b>(a)</b> Average Malus's factor over the incident polarization directions. The mean of <span class=\"fl-inline\">\\cos^2\\theta</span> is <span class=\"fl-inline\">1/2</span>, independent of the first sheet's orientation, giving</p><span class=\"fl-display\">I_1=\\frac{160}2=80.0\\,\\mathrm{W/m^2}.</span><p><b>(b)</b> The transmitted beam now has a definite linear polarization. At each subsequent sheet the angle relative to the previous sheet is <span class=\"fl-inline\">30^\\circ</span>. Multiplication by <span class=\"fl-inline\">\\cos^2(30^\\circ)=3/4</span> gives <span class=\"fl-inline\">60.0\\,\\mathrm{W/m^2}</span> after the second sheet and <span class=\"fl-inline\">45.0\\,\\mathrm{W/m^2}</span> after the third. After the last,</p><span class=\"fl-display\">I_f=80.0(\\cos^2 30^\\circ)^3=80.0\\left(\\frac34\\right)^3=33.75\\,\\mathrm{W/m^2}.</span><p><b>(c)</b> The final electric field lies along the last pass axis at <span class=\"fl-inline\">100^\\circ</span>. An axis has no preferred arrow, so <span class=\"fl-inline\">-80^\\circ</span> denotes the same linear polarization.</p><p><b>(d)</b> Without the two middle sheets the remaining axes differ by <span class=\"fl-inline\">90^\\circ</span>. The final intensity is <span class=\"fl-inline\">80.0\\cos^2(90^\\circ)=0</span> in the ideal model. The two intermediate sheets reduce the intensity at each step but leave a component along the next axis. They allow some light to reach the output without increasing the power at any stage.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 unpolarized rule, 1 calculation, 1 state. (b) 1 gaps, 1 product, 1 value/unit. (c) 1 final axis, 1 linear state, 1 equivalence. (d) 1 crossed gap, 1 zero, 1 projection explanation. Total: 12.</p><p><b>Acceptable alternatives.</b> Repeated Jones projectors may replace the scalar Malus calculation after the first sheet.</p><p><b>Common errors.</b> Applying <i>1/2</i> at every polarizer; measuring all angles from the first sheet; claiming added sheets amplify light.</p>"
 },
 "FRQ-10": {
  "page": 26,
  "why": "<p><b>(a)</b> The first projection gives <i>I<sub>1</sub>=I<sub>0</sub>cos<sup>2</sup>θ</i>. The final gap is <i>90°-θ</i>, so</p><span class=\"fl-display\">\\frac I{I_0}=\\cos^2\\theta \\cos^2(90^\\circ-\\theta )=\\cos^2\\theta \\sin^2\\theta =\\frac14\\sin^2(2\\theta ).</span><p><b>(b)</b> The maximum occurs when <i>sin<sup>2</sup>(2θ)=1</i>, hence <i>θ=45°</i> modulo <i>90°</i>, and <i>I<sub>max</sub>/I<sub>0</sub>=1/4</i>.</p><p><b>(c)</b> Without the intermediate sheet, the final projection of the <i>0°</i> state onto <i>90°</i> is zero. The middle sheet discards part of the field while preparing a <i>45°</i> state with a final-axis component. Output remains below input.</p><p><b>(d)</b> Dividing the total rotation into many small equal steps makes each cosine-squared loss close to one and can raise ideal transmission. Real sheets add insertion loss, imperfect extinction, reflections, and alignment errors, so indefinitely many do not approach lossless operation.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 first projection, 1 second, 1 identity. (b) 1 maximizing condition, 1 angle, 1 value. (c) 1 crossed baseline, 1 state preparation, 1 conservation. (d) 1 small steps, 1 limiting trend, 1 real limitation. Total: 12.</p><p><b>Acceptable alternatives.</b> Differentiation of the product or symmetry about <i>45°</i> both establish the maximum.</p><p><b>Common errors.</b> Maximizing <i>cos<sup>2</sup>θ</i> alone; adding intensities instead of multiplying sequential factors; claiming <i>1/4</i> exceeds incident power.</p>"
 },
 "FRQ-11": {
  "page": 26,
  "why": "<p><b>(a)</b> Specific rotation is quoted per decimeter of path and per unit mass concentration. The given length and concentration already use those units, so their product scales the signed rotation directly.</p><span class=\"fl-display\">\\theta =[\\alpha ]\\ell c=(62.0^\\circ)(2.50)(0.150)=23.25^\\circ.</span><p>The positive sign follows the convention attached to the tabulated specific rotation.</p><p><b>(b)</b> If <i>I<sub>s</sub></i> is intensity after the transparent sample, the unchanged analyzer transmits</p><span class=\"fl-display\">I=I_s\\cos^2(23.25^\\circ)=0.844I_s.</span><p><b>(c)</b> The original line is equal coherent opposite circular components. Different circular phase indices accumulate relative phase <i>2θ=46.5°</i>; their equal-amplitude recombination remains linear but rotates by half that difference.</p><p><b>(d)</b> Prepare fixed linear input and determine the analyzer minimum for several concentrations at fixed length, then several lengths at fixed concentration. Subtract a solvent blank; keep wavelength and temperature fixed; fit <i>θ</i> versus <i>lc</i>. Slopes consistent across the two series support <i>θ=[α]lc</i>.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 law, 1 substitution, 1 angle/sign. (b) 1 Malus relation, 1 angle, 1 fraction. (c) 1 circular decomposition, 1 relative phase, 1 half-angle rotation. (d) 1 concentration series, 1 length series, 1 controls/fit. Total: 12.</p><p><b>Acceptable alternatives.</b> Maximum rather than minimum analyzer tracking is acceptable if the <i>90°</i> offset is handled.</p><p><b>Common errors.</b> Using metres instead of decimetres in a tabulated convention; applying sine squared at the original axis; equating rotation with relative circular phase rather than half of it.</p>"
 },
 "FRQ-12": {
  "page": 27,
  "why": "<p><b>(a)</b> A transparent natural rotator has different phase indices for opposite circular eigenmodes. A circularly dichroic sample has different absorption for them and may also have phase dispersion. A Faraday rotator has magnetically biased circular eigenmodes with a nonreciprocal phase difference.</p><p><b>(b)</b> Pure natural activity with equal circular absorption keeps an initially linear state linear and rotates it. Pure circular dichroism makes the two circular amplitudes unequal, producing elliptical output. An ideal lossless Faraday rotator also preserves linearity while rotating.</p><p><b>(c)</b> Natural optical activity is reciprocal and unwinds in an appropriate reverse path. Circular dichroism in an unbiased chiral medium is also reciprocal, though absorption remains. With magnetic bias fixed, Faraday rotation is nonreciprocal and its round-trip rotation adds.</p><p><b>(d)</b> Record a full Stokes vector before and after the sample. Rotation with negligible <i>S<sub>3</sub></i> suggests pure rotatory action; induced <i>S<sub>3</sub></i> and helicity-dependent transmission indicate circular dichroism. Repeat in reverse propagation: cancellation favors natural activity, while added rotation identifies Faraday behavior.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 for each mechanism. (b) 1 for each output classification. (c) 1 natural, 1 dichroic reciprocity/absorption, 1 Faraday. (d) 1 Stokes plan, 1 dichroism criterion, 1 reversal criterion. Total: 12.</p><p><b>Acceptable alternatives.</b> Direct opposite-circular transmission and phase interferometry may replace Stokes reconstruction.</p><p><b>Common errors.</b> Calling circular birefringence circular dichroism; asserting every rotator makes elliptical light; ignoring magnetic-bias direction on reversal.</p>"
 },
 "FRQ-13": {
  "page": 27,
  "why": "<p><b>(a)</b> At normal incidence both polarizations give the same reflected power fraction. Square the field ratio <span class=\"fl-inline\">(n_1-n_2)/(n_1+n_2)</span> because incident and reflected beams lie in the same medium.</p><span class=\"fl-display\">R=\\left(\\frac{1.60-1.00}{1.60+1.00}\\right)^2=\\left(\\frac{0.60}{2.60}\\right)^2=0.0533.</span><p>Thus one ideal interface reflects <i>5.33%</i> at normal incidence.</p><p><b>(b)</b> At the Brewster angle the transmitted angle is <span class=\"fl-inline\">90^\\circ-i_B</span>. Substitute this into Snell’s law to obtain <span class=\"fl-inline\">\\tan i_B=n_2/n_1</span>.</p><span class=\"fl-display\">i_B=\\tan^{-1}(1.60)=58.0^\\circ.</span><p><b>(c)</b> At Brewster incidence,</p><span class=\"fl-display\">r_B=90.0^\\circ-i_B=32.0^\\circ.</span><p>Snell's law checks this: <i>sin58.0°≈1.60sin32.0°</i>. Their sum is <i>90.0°</i>.</p><p><b>(d)</b> p reflectance vanishes ideally, but s reflectance remains. Equal incident s and p statistical powers therefore leave a nonzero reflected beam that is purely s polarized. Brewster incidence does not eliminate total reflection.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 formula, 1 arithmetic, 1 percent. (b) 1 relation, 1 substitution, 1 angle. (c) 1 complement, 1 value, 1 Snell check. (d) 1 p zero, 1 s survival, 1 polarization/power conclusion. Total: 12.</p><p><b>Acceptable alternatives.</b> Directly solving Snell plus the Fresnel p numerator for zero is valid.</p><p><b>Common errors.</b> Reporting amplitude <i>0.231</i> as power; using <i>sin<sup>−1</sup>(1.60)</i>; claiming reflected intensity is zero.</p>"
 },
 "FRQ-14": {
  "page": 28,
  "why": "<p><b>(a)</b> Conservation of the tangential wave number gives <span class=\"fl-inline\">n_1\\sin i=n_2\\sin r</span>. Take the forward transmitted solution in glass.</p><span class=\"fl-display\">\\sin  r=\\frac{\\sin 60.0^\\circ}{1.50}=0.57735,\\quad  r=35.26^\\circ.</span><p><b>(b)</b> Using the angle form,</p><span class=\"fl-display\">R_s=\\frac{\\sin^2(60.0^\\circ-35.26^\\circ)}{\\sin^2(60.0^\\circ+35.26^\\circ)}=0.1766.</span><p><b>(c)</b> For the component in the plane of incidence, the Fresnel amplitude uses the ratio of tangents of the angle difference and sum. Its square gives the reflected power fraction.</p><span class=\"fl-display\">R_p=\\frac{\\tan^2(24.74^\\circ)}{\\tan^2(95.26^\\circ)}=0.00180.</span><p>The incidence angle is close to the <i>56.3°</i> Brewster angle, so <i>R<sub>p</sub>&lt;&lt; R<sub>s</sub></i>.</p><p><b>(d)</b> Unpolarized input divides its incident power equally between the two orthogonal polarizations. Add their reflected powers with those equal incident weights.</p><span class=\"fl-display\">R_u=\\frac{R_s+R_p}2=0.0892.</span><p>Thus <i>8.92%</i> of unpolarized intensity reflects. Absorption or complex index, surface roughness, coatings, contamination, finite beam divergence, and detector aperture can modify these values.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 Snell relation, 1 sine value, 1 angle. (b) 1 formula, 1 angle substitution, 1 result. (c) same plus comparison as the third point. (d) 1 average, 1 value, 1 two qualifications. Total: 12.</p><p><b>Acceptable alternatives.</b> Index-and-cosine amplitude coefficients squared give the same powers.</p><p><b>Common errors.</b> Using degrees as radians in a calculator; averaging amplitudes rather than powers; overlooking that <i>tan95.26°</i> is negative before squaring.</p>"
 },
 "FRQ-15": {
  "page": 29,
  "why": "<p><b>(a)</b> Remove one common reflection phase and normalize:</p><span class=\"fl-display\">\\mathbf J_{\\mathrm{out}}=\\frac1{\\sqrt2}(1,e^{i\\Delta})_{s,p}^{T}.</span><p>Any reversed sign convention for one p basis vector is acceptable if applied throughout.</p><p><b>(b)</b> For <i>Δ=0</i>, equal in-phase components give linear polarization at <i>45°</i> in the s/p basis. For <i>Δ=π/2</i>, they give circular polarization. For <i>Δ=π</i>, they give linear polarization at <i>-45°</i>.</p><p><b>(c)</b> Unit reflectance preserves each component's magnitude and total power, but polarization depends on relative phase as well as magnitude. Differential reflection phase acts as a lossless retarder.</p><p><b>(d)</b> Measure analyzer transmission at horizontal, vertical, and diagonal axes, then insert a known quarter-wave plate and repeat to obtain the circular Stokes component. Reconstruct <i>S<sub>2</sub> ∝ cosΔ</i> and convention-dependent <i>S<sub>3</sub> ∝ sinΔ</i>, then determine <i>Δ</i> with a two-argument arctangent.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 equal amplitudes, 1 relative phase, 1 normalization/convention. (b) 1 each classification. (c) 1 unit magnitudes, 1 phase importance, 1 retarder conclusion. (d) 1 linear analyses, 1 quarter-wave analysis, 1 phase reconstruction. Total: 12.</p><p><b>Acceptable alternatives.</b> Ellipsometry that directly fits the complex p/s ratio is fully acceptable.</p><p><b>Common errors.</b> Calling unit reflectance zero phase; treating <i>Δ=π</i> as unpolarized; trying to recover the sign of <i>sinΔ</i> from linear analyzers alone.</p>"
 },
 "FRQ-16": {
  "page": 30,
  "why": "<p><b>(a)</b> Use the wave normal to measure <span class=\"fl-inline\">\\vartheta</span>. At <span class=\"fl-inline\">45^\\circ</span> both weights are <span class=\"fl-inline\">1/2</span>, so average the <b>reciprocal squares</b> of the two principal indices and only then take the inverse square root.</p><span class=\"fl-display\">\\frac1{n_{\\mathrm{eff}}^2}=\\frac{\\cos^2 45^\\circ}{1.66^2}+\\frac{\\sin^2 45^\\circ}{1.49^2}=0.4067,</span><p>so</p><span class=\"fl-display\">n_{\\mathrm{eff}}=1.568.</span><p><b>(b)</b> Along the optic axis, <i>ϑ=0</i>, the formula gives <i>n<sub>eff</sub>=n<sub>o</sub>=1.66</i>. Perpendicular to it, <i>ϑ=90°</i>, it gives <i>n<sub>eff</sub>=n<sub>e</sub>=1.49</i>.</p><p><b>(c)</b> Along the optic axis the extraordinary and ordinary phase indices are equal, so the two transverse modes have no phase-velocity or refraction-direction splitting. That degeneracy defines the optic-axis direction.</p><p><b>(d)</b> Wavevector is normal to the phase fronts and satisfies tangential boundary matching. Energy flow follows the group-velocity or Poynting direction, normal to the ellipsoidal constant-frequency surface; it need not be parallel to the extraordinary wavevector, producing walk-off.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 formula, 1 substitution, 1 value. (b) 1 each limit plus 1 interpretation. (c) 1 index equality, 1 no splitting, 1 definition. (d) 1 wavevector role, 1 energy direction, 1 walk-off. Total: 12.</p><p><b>Acceptable alternatives.</b> An index-ellipsoid graphical construction is acceptable if it yields the stated values and directions.</p><p><b>Common errors.</b> Arithmetic averaging <i>n<sub>o</sub>,n<sub>e</sub></i>; swapping the two angular limits; claiming energy flow violates phase matching.</p>"
 },
 "FRQ-17": {
  "page": 30,
  "why": "<p><b>(a)</b> Incident light decomposes into orthogonal crystal eigenpolarizations. The ordinary mode sees its ordinary index and a spherical wave-normal surface; the extraordinary mode sees direction-dependent tensor response. Their different refraction or walk-off directions produce two spatial images.</p><p><b>(b)</b> A rotating analyzer modulates each beam by Malus's law relative to its eigenpolarization. Ideally the beams' maxima occur <i>90°</i> apart, and an analyzer angle that extinguishes one transmits the other most strongly.</p><p><b>(c)</b> Input aligned with one eigenpolarization launches only that mode ideally, so one image disappears. Rotating input by <i>90°</i> selects the other. Intermediate angles change relative image powers by squared projections.</p><p><b>(d)</b> Send a collimated beam through a known thickness, image the exit plane, and measure separation between centroids; divide transverse displacement by thickness or fit geometry to obtain walk-off angle. Control crystal orientation and incidence. Beam divergence, face nonparallelism, refraction outside the crystal, centroid calibration, and axis misalignment are valid systematics.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 decomposition, 1 mode distinction, 1 separation. (b) 1 Malus modulation, 1 orthogonality, 1 extinction prediction. (c) 1 one-mode launch, 1 rotated selection, 1 intermediate projection. (d) 1 measurement, 1 conversion, 1 two errors/controls. Total: 12.</p><p><b>Acceptable alternatives.</b> A point-object imaging geometry is acceptable if ordinary refraction is separated from extraordinary walk-off.</p><p><b>Common errors.</b> Saying one photon is divided physically into halves; identifying the optic axis with either output ray; measuring image spacing without thickness or geometric calibration.</p>"
 },
 "FRQ-18": {
  "page": 31,
  "why": "<p><b>(a)</b> Convert the wavelength to <span class=\"fl-inline\">5.00\\times10^{-7}\\,\\mathrm m</span>. Divide <span class=\"fl-inline\">c\\simeq3.00\\times10^8\\,\\mathrm{m/s}</span> by this length to obtain cycles per second. Each cycle advances the phase by <span class=\"fl-inline\">2\\pi</span> radians.</p><span class=\"fl-display\">f=\\frac c{\\lambda }=6.00\\times10^{14}\\,\\mathrm{Hz},\\quad \\omega =2\\pi  f=3.77\\times10^{15}\\,\\mathrm{rad/s}.</span><p><b>(b)</b> In the narrowband approximation all photons carry nearly the same energy,</p><span class=\"fl-display\">hf=\\frac{hc}{\\lambda }=3.98\\times10^{-19}\\,\\mathrm{J},</span><p>so dividing the total pulse energy by the rounded photon energy gives</p><span class=\"fl-display\">N=\\frac{1.00\\times10^{-3}}{3.98\\times10^{-19}}=2.51\\times10^{15}.</span><p>Keeping the SI constants unrounded gives <span class=\"fl-inline\">N\\simeq2.52\\times10^{15}</span>. The small difference comes from rounding <span class=\"fl-inline\">hf</span> before division.</p><p><b>(c)</b> For positive helicity, the classical ratio of spin angular momentum to energy is <span class=\"fl-inline\">1/\\omega</span>. Full absorption transfers that spin to the absorber.</p><span class=\"fl-display\">L=\\frac U{\\omega }=2.65\\times10^{-19}\\,\\mathrm{J\\,s}.</span><p>In the photon description, each photon carries <span class=\"fl-inline\">+\\hbar</span> along the propagation direction. Using <span class=\"fl-inline\">hf=\\hbar\\omega</span> gives the same expression for the transfer.</p><span class=\"fl-display\">L=N\\hbar=\\frac{U}{hf}\\hbar=\\frac{U}{\\omega}.</span><p>The approximate product <span class=\"fl-inline\">(2.51\\times10^{15})(1.055\\times10^{-34})\\,\\mathrm{J\\,s}</span> also gives <span class=\"fl-inline\">2.65\\times10^{-19}\\,\\mathrm{J\\,s}</span>.</p><p><b>(d)</b> Reversing helicity reverses the axial spin transfer and the corresponding torque without changing energy. A linear polarization has equal weights in the two helicity states. Its average axial spin per photon is <span class=\"fl-inline\">(\\hbar-\\hbar)/2=0</span>.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 frequency relation, 1 value, 1 angular frequency. (b) 1 photon energy, 1 quotient, 1 count. (c) 1 classical route, 1 quantum route, 1 agreement/unit. (d) 1 sign reversal, 1 unchanged energy, 1 linear limit. Total: 12.</p><p><b>Acceptable alternatives.</b> Using exact SI constants gives slightly different final digits and earns full credit.</p><p><b>Common errors.</b> Using frequency rather than angular frequency in <i>U/ω</i>; reporting <i>U/c</i>; assigning <i>ℏ</i> spin to a linearly polarized photon as a definite helicity.</p>"
 },
 "FRQ-19": {
  "page": 32,
  "why": "<p><b>(a)</b> Let the plate axes be</p><span class=\"fl-display\">\\hat{\\mathbf e}_f=\\frac1{\\sqrt2}(1,1)^T,\\quad \\hat{\\mathbf e}_s=\\frac1{\\sqrt2}(-1,1)^T.</span><p>Then horizontal input is <span class=\"fl-inline\">\\hat{\\mathbf{x}}</span><i>=(</i><span class=\"fl-inline\">\\hat{\\mathbf{e}}_{f}</span><i>-</i><span class=\"fl-inline\">\\hat{\\mathbf{e}}_{s}</span><i>)/√(2)</i>, giving equal eigenaxis amplitudes.</p><p><b>(b)</b> If the slow component gains phase <i>+π/2</i>,</p><span class=\"fl-display\">\\mathbf J=\\frac1{\\sqrt2}(\\hat{\\mathbf e}_f-i\\hat{\\mathbf e}_s)=\\frac12 (1+i,1-i)^T.</span><p>The laboratory components have equal magnitudes and relative phase <i>-π/2</i>, so the output is circular under the stated convention.</p><p><b>(c)</b> Horizontal projection has squared magnitude</p><span class=\"fl-display\">\\left|\\frac{1+i}2\\right|^2=\\frac12.</span><p>Thus the analyzer transmits one half of the intensity incident on the lossless plate.</p><p><b>(d)</b> Ideal unpolarized input remains unpolarized after a deterministic lossless retarder because its averaged Stokes vector has no preferred direction; the analyzer still transmits half. A Jones vector cannot represent this ensemble, so a coherence or Mueller/Stokes treatment is required.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 axes, 1 decomposition, 1 equal amplitudes. (b) 1 relative phase, 1 transformed vector, 1 classification. (c) 1 projection, 1 modulus square, 1 fraction. (d) 1 unpolarized behavior, 1 half transmission, 1 formalism limit. Total: 12.</p><p><b>Acceptable alternatives.</b> A rotated quarter-wave Jones matrix in the horizontal/vertical basis is equivalent; opposite circular sign follows from choosing the other slow axis.</p><p><b>Common errors.</b> Treating the wave plate as an absorber; forgetting to square the horizontal amplitude; claiming a retarder polarizes an unpolarized ensemble.</p>"
 },
 "FRQ-20": {
  "page": 33,
  "why": "<p><b>(a)</b> Send at least horizontal, vertical, <i>45°</i> linear, and both circular input states. For each, measure a full output Stokes vector using linear analyzers and a calibrated quarter-wave plate. Record total transmission while rotating the unknown about the beam.</p><p><b>(b)</b> A linear polarizer shows a high-transmission pass axis, low orthogonal transmission, and nearly fixed linear output. A linear retarder preserves ideal intensity but changes states depending periodically on its axis and input. A reciprocal rotator shifts every linear azimuth by approximately the same angle without selecting one device axis. A depolarizer reduces degree of polarization and cannot be represented by one Jones matrix.</p><p><b>(c)</b> Wavelength scans reveal chromatic retardance and optical-rotation dispersion. Reverse propagation makes reciprocal rotation unwind; a fixed-axis retarder follows reciprocal transpose behavior, while a polarizer retains its axis-selective loss. These tests also guard against misidentifying one special input-output coincidence.</p><p><b>(d)</b> Calibrate source Stokes states, analyzer Mueller response, detector linearity, background, and wavelength. Fit candidate Mueller matrices with uncertainty and compare residuals or information criteria. Repeat orientations and reverse tests. Report \"inconclusive\" if more than one candidate fits within uncertainty, if degree-of-polarization changes are below calibration error, or if the element combines mechanisms.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 diverse inputs, 1 full analyzer, 1 transmission/rotation scan. (b) credit 3 for four distinctive predictions with mechanisms. (c) 1 wavelength, 1 reverse propagation, 1 identification benefit. (d) 1 calibration/controls, 1 uncertainty/model comparison, 1 inconclusive criterion. Total: 12.</p><p><b>Acceptable alternatives.</b> A calibrated ellipsometer or complete Mueller polarimeter may replace the proposed sequential apparatus.</p><p><b>Common errors.</b> Testing only horizontal input; calling any rotated line optical activity; forcing one label when data show combined diattenuation, retardance, and depolarization.</p>"
 }
});
