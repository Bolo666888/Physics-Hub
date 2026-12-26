Feynman.add('2-24', 'answers', {
 "MCQ-01": {
  "answer": "A",
  "page": 3,
  "why": "<p>Combining the two lossless line equations gives <span class=\"fl-inline\">V_{zz}=L'C'V_{tt}</span>. Comparing with the wave equation fixes <span class=\"fl-inline\">v=1/\\sqrt{L'C'}</span>. For one forward wave the ratio <span class=\"fl-inline\">V/I=L'v</span> then gives <span class=\"fl-inline\">Z_0=\\sqrt{L'/C'}</span>.</p>",
  "other": {
   "B": "<p>The square root of <span class=\"fl-inline\">L'C'</span> measures delay per unit length. The product <span class=\"fl-inline\">L'C'</span> has dimensions of inverse speed squared.</p>",
   "C": "<p><span class=\"fl-inline\">L'/C'</span> has units of ohms squared. The expression assigned to impedance here actually gives the speed.</p>",
   "D": "<p>A lossless line has zero series resistance but a finite traveling-wave voltage-to-current ratio. The speed also depends on the filling medium.</p>"
  }
 },
 "MCQ-02": {
  "answer": "B",
  "page": 3,
  "why": "<p>A forward wave has real <span class=\"fl-inline\">Z_0</span> and carries power <span class=\"fl-inline\">V_{\\rm rms}^2/Z_0</span>. The energized length of a previously empty line keeps growing. The source’s work goes into the electric and magnetic fields of that new length.</p>",
  "other": {
   "A": "<p>The ideal conductors can have zero dc resistance. The real ratio <span class=\"fl-inline\">V/I</span> describes a traveling wave transporting energy.</p>",
   "C": "<p>The line stores electric and magnetic energy without converting them into heat. The energized region expands with time.</p>",
   "D": "<p>Zero current would give zero input power. A forward wave carries current in phase with its voltage.</p>"
  }
 },
 "MCQ-03": {
  "answer": "D",
  "page": 4,
  "why": "<p>For a load <span class=\"fl-inline\">Z_L</span> the voltage reflection coefficient is <span class=\"fl-inline\">\\Gamma=(Z_L-Z_0)/(Z_L+Z_0)</span>. At <span class=\"fl-inline\">Z_L=Z_0</span> the incident wave alone supplies the required voltage and current. The numerator vanishes.</p>",
  "other": {
   "A": "<p>The open end requires the reflected current to cancel the incident current. That requires a reflected voltage equal to the incident voltage.</p>",
   "B": "<p>A short forces the total voltage to vanish. The reflected voltage must be opposite to the incident one.</p>",
   "C": "<p>For <span class=\"fl-inline\">Z_L=iX</span> and real <span class=\"fl-inline\">Z_0</span>, the numerator and denominator of the reflection coefficient have equal magnitudes. All the incident power is reflected.</p>"
  }
 },
 "MCQ-04": {
  "answer": "A",
  "page": 4,
  "why": "<p>An open end carries zero total current. A backward wave contributes <span class=\"fl-inline\">-V_-/Z_0</span> to the current, so cancellation requires <span class=\"fl-inline\">V_-=V_+</span>. The end voltage doubles and the voltage reflection coefficient is <span class=\"fl-inline\">+1</span>.</p>",
  "other": {
   "B": "<p>A voltage reflection of <span class=\"fl-inline\">-1</span> cancels the voltage at the end. That is the short-circuit condition.</p>",
   "C": "<p>A zero reflected wave leaves nonzero current at the end. An open circuit requires the incident and reflected currents to cancel.</p>",
   "D": "<p>A quarter-cycle phase shift would leave a nonzero current. At the open end the voltage waves must have the same phase.</p>"
  }
 },
 "MCQ-05": {
  "answer": "A",
  "page": 5,
  "why": "<p>At a perfectly conducting wall the electric field parallel to the surface vanishes. Surface charge can support a normal component. The mode pattern has to satisfy the tangential condition everywhere on the metal.</p>",
  "other": {
   "B": "<p>A surface charge can terminate the normal electric field at the wall. The forbidden component lies along the conducting surface.</p>",
   "C": "<p>Tangential magnetic fields can drive surface currents, and the hollow interior can support magnetic fields throughout a propagating mode.</p>",
   "D": "<p>Phase can advance along the guide while the tangential electric field at each wall remains zero.</p>"
  }
 },
 "MCQ-06": {
  "answer": "B",
  "page": 6,
  "why": "<p>Let the broad dimension be <span class=\"fl-inline\">a&gt;b</span>. The smallest nonzero transverse wave number is <span class=\"fl-inline\">\\pi/a</span>, obtained with one half-wave across <span class=\"fl-inline\">a</span> and no variation across <span class=\"fl-inline\">b</span>. This is <span class=\"fl-inline\">\\mathrm{TE}_{10}</span>. A TM mode needs both transverse indices to be nonzero.</p>",
  "other": {
   "A": "<p>Zero transverse indices would require a nontrivial mode with zero cutoff. A hollow single-conductor guide has no such TEM solution.</p>",
   "C": "<p>A TM mode needs a longitudinal electric field that vanishes on every side wall. Both zero indices make that field identically zero.</p>",
   "D": "<p>The zero second index makes one sine factor in <span class=\"fl-inline\">E_z</span> vanish throughout the guide. The lowest TM pattern needs both indices positive.</p>"
  }
 },
 "MCQ-07": {
  "answer": "B",
  "page": 6,
  "why": "<p>The <span class=\"fl-inline\">\\mathrm{TE}_{10}</span> pattern fits one transverse half-wave across the broad width <span class=\"fl-inline\">a</span>. At cutoff there is no axial phase advance. Thus the vacuum wavelength is <span class=\"fl-inline\">2a</span> and <span class=\"fl-inline\">f_c=c/(2a)</span>.</p>",
  "other": {
   "A": "<p>Multiplying speed by a length gives area per time. Frequency needs speed divided by a length.</p>",
   "C": "<p>This has units of time. The period at cutoff is <span class=\"fl-inline\">2a/c</span>, with its reciprocal giving the frequency.</p>",
   "D": "<p>This fits a full wavelength across <span class=\"fl-inline\">a</span>. The first transverse pattern fits only half of one.</p>"
  }
 },
 "MCQ-08": {
  "answer": "A",
  "page": 7,
  "why": "<p>In an empty guide <span class=\"fl-inline\">\\beta^2=(\\omega/c)^2-k_c^2</span>. The positive forward propagation constant is real and nonzero when <span class=\"fl-inline\">\\omega&gt;ck_c=\\omega_c</span>. At equality it is zero, and below it the field is evanescent.</p>",
  "other": {
   "B": "<p>At zero frequency the squared axial wave number is <span class=\"fl-inline\">-k_c^2</span>. It cannot give a nonzero real propagation constant.</p>",
   "C": "<p>Below cutoff <span class=\"fl-inline\">\\beta^2</span> is negative, so the axial dependence is exponential.</p>",
   "D": "<p>A nonzero transverse wave number leaves a real axial component whenever the free-space wave number exceeds it.</p>"
  }
 },
 "MCQ-09": {
  "answer": "D",
  "page": 7,
  "why": "<p>Below cutoff, the squared axial wave number is negative. The bounded field extending away from the drive in a semi-infinite guide varies as <span class=\"fl-inline\">e^{-\\alpha z}</span>, with <span class=\"fl-inline\">\\alpha=\\sqrt{k_c^2-(\\omega/c)^2}</span>. This decay occurs even with perfectly conducting walls.</p>",
  "other": {
   "A": "<p>Above cutoff the axial phase speed can be large. Below cutoff there is no real axial wave number for this mode.</p>",
   "B": "<p>The energy densities depend on squared field magnitudes and can remain positive in an evanescent field.</p>",
   "C": "<p>A growing exponential is the other formal solution. In a semi-infinite guide with an entrance source it would diverge toward infinity.</p>"
  }
 },
 "MCQ-10": {
  "answer": "D",
  "page": 8,
  "why": "<p>A traveling mode has axial phase <span class=\"fl-inline\">\\beta z-\\omega t</span>. At fixed time, moving one guide wavelength advances the phase by <span class=\"fl-inline\">2\\pi</span>. Thus <span class=\"fl-inline\">\\beta\\lambda_g=2\\pi</span> and <span class=\"fl-inline\">\\lambda_g=2\\pi/\\beta</span> for <span class=\"fl-inline\">\\beta&gt;0</span>.</p>",
  "other": {
   "A": "<p>This is the number of cycles per unit length. Its reciprocal gives the distance for one full cycle.</p>",
   "B": "<p>The transverse wave number <span class=\"fl-inline\">k_c</span> sets the cutoff. The axial phase advance depends on <span class=\"fl-inline\">\\beta</span>, and a length requires an inverse wave number.</p>",
   "C": "<p>The product of a speed and <span class=\"fl-inline\">\\beta</span> has dimensions of inverse time. Wavelength is a spatial interval.</p>"
  }
 },
 "MCQ-11": {
  "answer": "C",
  "page": 9,
  "why": "<p>The walls require a nonzero transverse wave number <span class=\"fl-inline\">k_c</span>. Thus <span class=\"fl-inline\">\\beta=\\sqrt{k^2-k_c^2}&lt;k</span> in an empty guide. Dividing <span class=\"fl-inline\">2\\pi</span> by the smaller axial wave number gives a longer wavelength along the guide.</p>",
  "other": {
   "A": "<p>The transverse component reduces the axial wave number. A smaller axial phase change per meter means a longer repeat distance.</p>",
   "B": "<p>Exact equality would require zero transverse wave number. The hollow single-conductor guide imposes a nonzero cutoff.</p>",
   "D": "<p>Wavelength is a positive distance even if the signed wave number changes when the wave reverses direction.</p>"
  }
 },
 "MCQ-12": {
  "answer": "B",
  "page": 9,
  "why": "<p>Axial phase velocity is <span class=\"fl-inline\">\\omega/\\beta</span>. The transverse variation makes <span class=\"fl-inline\">\\beta&lt;\\omega/c</span>, so the axial phase advances faster than <span class=\"fl-inline\">c</span>. A surface of constant phase is a feature of an extended oscillating pattern.</p>",
  "other": {
   "A": "<p>A nonzero angular frequency and a finite positive axial wave number give a positive phase speed.</p>",
   "C": "<p>A phase speed of <span class=\"fl-inline\">c/2</span> would require <span class=\"fl-inline\">\\beta=2\\omega/c</span>. The dispersion relation instead gives <span class=\"fl-inline\">\\beta&lt;\\omega/c</span>.</p>",
   "D": "<p>Tracking a crest of a steady sinusoid does not identify the first arrival of new information. The front and phase speeds are distinct here.</p>"
  }
 },
 "MCQ-13": {
  "answer": "C",
  "page": 10,
  "why": "<p>A fixed guide mode obeys <span class=\"fl-inline\">\\omega^2=c^2(\\beta^2+k_c^2)</span>. Differentiate with <span class=\"fl-inline\">k_c</span> fixed to get <span class=\"fl-inline\">2\\omega\\,d\\omega=2c^2\\beta\\,d\\beta</span>. The packet speed is therefore <span class=\"fl-inline\">v_g=c^2\\beta/\\omega</span>.</p>",
  "other": {
   "A": "<p>This is the slope of a line from the origin to a point on the dispersion curve. Group speed uses the local tangent.</p>",
   "B": "<p>The ratio <span class=\"fl-inline\">\\beta/\\omega^2</span> has units of time squared per length. A derivative of angular frequency with respect to wave number has units of speed.</p>",
   "D": "<p>The factor multiplying <span class=\"fl-inline\">c^2</span> must have units of inverse speed. The ratio <span class=\"fl-inline\">\\omega/\\beta</span> is already a speed.</p>"
  }
 },
 "MCQ-14": {
  "answer": "A",
  "page": 10,
  "why": "<p>A crest moves at <span class=\"fl-inline\">v_p=\\omega/\\beta</span>, while the slope of the dispersion curve gives <span class=\"fl-inline\">v_g=c^2\\beta/\\omega</span>. Multiplying cancels the wave number and angular frequency, leaving <span class=\"fl-inline\">v_pv_g=c^2</span>.</p>",
  "other": {
   "B": "<p>In a forward mode with nonzero cutoff, phase speed alone exceeds <span class=\"fl-inline\">c</span> and group speed is positive. Their sum exceeds <span class=\"fl-inline\">c</span>.</p>",
   "C": "<p>As cutoff is approached from above, the group speed tends to zero while the phase speed grows without bound.</p>",
   "D": "<p>The ratio of speeds is dimensionless. It varies with the operating frequency relative to cutoff.</p>"
  }
 },
 "MCQ-15": {
  "answer": "D",
  "page": 11,
  "why": "<p>A sinusoidal crest repeats every wavelength. No particular crest marks the arrival of a change at the transmitter. To send a message, the source must introduce a modulation or a new wavefront, both subject to causal propagation.</p>",
  "other": {
   "A": "<p>The same causal speed limit applies to physical signals inside and outside the guide. The phase of an extended sinusoid is a different observable.</p>",
   "B": "<p>The walls select allowed transverse wave numbers. They do not change the vacuum speed in the local Maxwell equations.</p>",
   "C": "<p>In this lossless guide the energy transport speed is the group speed <span class=\"fl-inline\">c^2/v_p</span>, which is below <span class=\"fl-inline\">c</span> when <span class=\"fl-inline\">v_p&gt;c</span>.</p>"
  }
 },
 "MCQ-16": {
  "answer": "C",
  "page": 12,
  "why": "<p>The two waves share a frequency but accumulate opposite axial phases. At some positions the fields reinforce. A quarter guide wavelength away their relative phase has shifted by <span class=\"fl-inline\">\\pi</span>, and they interfere destructively.</p>",
  "other": {
   "A": "<p>A single lossless traveling mode has constant amplitude along a uniform guide. Its phase changes with position.</p>",
   "B": "<p>The magnetic field is generally present. For complete reflection, magnetic maxima can even lie at electric nodes.</p>",
   "D": "<p>A resistance sets how much power a load absorbs. A repeating spatial pattern depends on the relative phase of the two traveling waves.</p>"
  }
 },
 "MCQ-17": {
  "answer": "C",
  "page": 12,
  "why": "<p>The relative phase of opposite waves changes by <span class=\"fl-inline\">2\\beta\\Delta z</span>. For one maximum to repeat this change must be <span class=\"fl-inline\">2\\pi</span>. Thus the spacing is <span class=\"fl-inline\">\\pi/\\beta=\\lambda_g/2</span>.</p>",
  "other": {
   "A": "<p>The axial phase uses the guide wavelength, which varies relative to the free-space wavelength with frequency.</p>",
   "B": "<p>A quarter guide wavelength takes the pattern from a maximum to a minimum. A second quarter returns it to a maximum.</p>",
   "D": "<p>After a full guide wavelength an intermediate maximum has already occurred. The relative phase advances twice as fast as either wave's phase.</p>"
  }
 },
 "MCQ-18": {
  "answer": "B",
  "page": 13,
  "why": "<p>For a passive load, the ratio of maximum to minimum field amplitude is <span class=\"fl-inline\">S=(1+|\\Gamma|)/(1-|\\Gamma|)</span>. Solving gives <span class=\"fl-inline\">|\\Gamma|=(S-1)/(S+1)</span>. Moving the pattern along the line leaves this ratio unchanged.</p>",
  "other": {
   "A": "<p>Changing the reflection phase shifts the positions of the extrema while preserving their ratio. Their positions furnish the missing phase information.</p>",
   "C": "<p>The ratio contains no length scale. Even guides with different cutoffs can have the same degree of mismatch.</p>",
   "D": "<p>Different complex loads can have the same reflection magnitude. A measurement of phase or of a minimum's position is also needed.</p>"
  }
 },
 "MCQ-19": {
  "answer": "D",
  "page": 14,
  "why": "<p>A small electric probe samples a local field component. Its induced voltage can be tiny when placed at a field node or rotated across the local polarization. A low reading at one point cannot establish the total guided power.</p>",
  "other": {
   "A": "<p>Electric and magnetic standing-wave maxima need not coincide. A magnetic field can be strong at an electric node.</p>",
   "B": "<p>An above-cutoff mode can have a local node. Sampling one point cannot identify the sign of the squared propagation constant.</p>",
   "C": "<p>Conservation constrains the integral of the Poynting flux through the cross section. A single probe samples only one component at one position.</p>"
  }
 },
 "MCQ-20": {
  "answer": "C",
  "page": 14,
  "why": "<p>Integrate energy conservation over the bend or junction and average over one settled cycle. The net change of stored energy vanishes. For a closed, lossless junction the power incident in propagating modes must equal all outgoing propagating power.</p>",
  "other": {
   "A": "<p>Local stored energy can grow during part of a cycle, but its net change over a complete steady cycle is zero.</p>",
   "B": "<p>A lossless step can still reflect incident energy. Only the sum of all outgoing powers is fixed by conservation.</p>",
   "D": "<p>Evanescent fields can store energy near the junction even though they decay before reaching the distant measurement planes.</p>"
  }
 },
 "MCQ-21": {
  "answer": "B",
  "page": 15,
  "why": "<p>A sharp corner changes the allowed field shape over a short distance. The propagating modes alone may lack the spatial detail needed to enforce tangential boundary conditions. Decaying modes supply that detail and store energy locally.</p>",
  "other": {
   "A": "<p>Each evanescent contribution in a uniform semi-infinite outgoing guide decays away from the junction. It cannot deliver a finite flux at infinity.</p>",
   "C": "<p>These fields solve the same Maxwell equations as traveling modes. Omitting them can leave an error in the wall conditions.</p>",
   "D": "<p>Near a discontinuity the field can contain both propagating and evanescent components at one frequency.</p>"
  }
 },
 "MCQ-22": {
  "answer": "C",
  "page": 15,
  "why": "<p>A slowly varying cross section allows the field to adjust continuously to a local mode. When neighboring modes are well separated, the small scattered contributions can cancel in phase, reducing both reflection and unwanted conversion.</p>",
  "other": {
   "A": "<p>Smooth variation can limit scattering, but it cannot eliminate ohmic losses in real walls or guarantee perfect matching.</p>",
   "B": "<p>Local dimensions still set a local cutoff. A taper may even become too narrow for a particular mode to propagate.</p>",
   "D": "<p>The local modes are determined by the metal boundary conditions throughout the taper.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 16,
  "why": "<p>For a rectangular TM mode, the longitudinal electric field must vanish on every side wall. It contains <span class=\"fl-inline\">\\sin(m\\pi x/a)\\sin(n\\pi y/b)</span>. If either index is zero this product vanishes everywhere and gives no nontrivial TM mode.</p>",
  "other": {
   "A": "<p>The longitudinal electric field would vanish because both transverse sine factors are zero.</p>",
   "C": "<p>A single zero index is possible for some TE modes. In the TM solution it kills one of the two required sine factors.</p>",
   "D": "<p>A rectangular TM pattern need not have equal numbers of half waves along the two sides. The <span class=\"fl-inline\">(1,2)</span> pattern is an allowed example.</p>"
  }
 },
 "MCQ-24": {
  "answer": "D",
  "page": 17,
  "why": "<p>Each mode has its own cutoff. In the interval above the lowest cutoff and below the next one, only the lowest mode has a real nonzero propagation constant. Local evanescent fields can still be present near discontinuities.</p>",
  "other": {
   "A": "<p>A hollow single-conductor guide has a positive lowest cutoff. No ordinary mode propagates at arbitrarily low frequency.</p>",
   "B": "<p>Below all cutoffs there are no propagating modes. Single-mode operation requires one of them to carry power.</p>",
   "C": "<p>Degenerate propagating modes provide multiple independent field patterns at the same frequency. An arbitrary launch could excite more than one.</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 17,
  "why": "<p>A constituent plane wave at angle <span class=\"fl-inline\">\\theta</span> to the axis has axial wave number <span class=\"fl-inline\">k\\cos\\theta</span>. Dividing <span class=\"fl-inline\">\\omega</span> by it gives <span class=\"fl-inline\">c/\\cos\\theta</span>. The axial component of its energy velocity, by contrast, is <span class=\"fl-inline\">c\\cos\\theta</span>.</p>",
  "other": {
   "A": "<p>For an angle measured from the axis, <span class=\"fl-inline\">c\\sin\\theta</span> is the transverse component of the constituent wave velocity.</p>",
   "B": "<p>The energy velocity projects onto the axis by multiplication by <span class=\"fl-inline\">\\cos\\theta</span>. The axial phase speed comes from dividing by the projected wave number.</p>",
   "C": "<p>The forward wave has a positive axial projection for <span class=\"fl-inline\">\\theta&lt;90^\\circ</span>. Near cutoff the energy speed falls, while the phase speed increases.</p>"
  }
 },
 "MCQ-26": {
  "answer": "B",
  "page": 18,
  "why": "<p>Each expression contains <span class=\"fl-inline\">1/\\sqrt{C'}</span> with <span class=\"fl-inline\">L'</span> fixed. The line stores more charge per volt and a given wave voltage requires more current. Quadrupling <span class=\"fl-inline\">C'</span> halves both the speed and <span class=\"fl-inline\">Z_0</span>.</p>",
  "other": {
   "A": "<p>Larger capacitance requires more charging current for a given traveling voltage. The voltage-to-current ratio therefore falls.</p>",
   "C": "<p>The delay per length <span class=\"fl-inline\">\\sqrt{L'C'}</span> increases with capacitance. A longer delay gives a lower propagation speed.</p>",
   "D": "<p>A fixed speed would require the product <span class=\"fl-inline\">L'C'</span> to stay constant. Here only <span class=\"fl-inline\">L'</span> stays fixed.</p>"
  }
 },
 "MCQ-27": {
  "answer": "C",
  "page": 19,
  "why": "<p>The incident voltage-to-current ratio is <span class=\"fl-inline\">Z_0</span>. The load demands a different ratio, so a reflected wave is needed to satisfy the terminal condition. It can return to the source after a round trip of duration <span class=\"fl-inline\">2\\ell/v</span>.</p>",
  "other": {
   "A": "<p>An ideal lossless line stores and transports field energy. Any power absorbed by a resistive termination is dissipated at the load.</p>",
   "B": "<p>Propagation speed is fixed by the distributed line parameters. The backward wave supplies the adjustment needed at the load.</p>",
   "D": "<p>The incident pulse reaches the far end after one transit. Its interaction with the load generates the returning pulse.</p>"
  }
 },
 "MCQ-28": {
  "answer": "C",
  "page": 19,
  "why": "<p>Substitution gives <span class=\"fl-inline\">\\Gamma=\\Delta Z/(2Z_0+\\Delta Z)</span>. For a small mismatch this is about <span class=\"fl-inline\">\\Delta Z/(2Z_0)</span>. The reflected voltage is small, and its power fraction is smaller still because it scales as <span class=\"fl-inline\">|\\Gamma|^2</span>.</p>",
  "other": {
   "A": "<p>A small deviation makes the numerator of the reflection coefficient small compared with its denominator, so most power enters the load.</p>",
   "B": "<p>The numerator vanishes only at exact matching. There is no finite threshold for a reflection to appear.</p>",
   "D": "<p>The load changes the relative amplitudes of incident and reflected waves. The characteristic impedance remains a property of the line.</p>"
  }
 },
 "MCQ-29": {
  "answer": "A",
  "page": 20,
  "why": "<p>At a short, <span class=\"fl-inline\">V_++V_-=0</span>. The reflected voltage is inverted, giving <span class=\"fl-inline\">\\Gamma=-1</span>. In the current sum the backward wave has another sign reversal, so the two current contributions reinforce.</p>",
  "other": {
   "B": "<p>A coefficient of <span class=\"fl-inline\">+1</span> doubles the voltage at the load. The short forces it to zero.</p>",
   "C": "<p>A matched load would have zero reflection. A short cannot sustain the incident voltage on its own.</p>",
   "D": "<p>A quadrature reflected voltage leaves a total of <span class=\"fl-inline\">(1+i)V_+</span> at the load. A short requires exact cancellation.</p>"
  }
 },
 "MCQ-30": {
  "answer": "C",
  "page": 20,
  "why": "<p>The boundary equation <span class=\"fl-inline\">\\hat{\\mathbf n}\\times\\mathbf E=0</span> is local. A solution that fails it anywhere on the metal cannot be a mode of that guide, even if the field has a permitted axial wavelength.</p>",
  "other": {
   "A": "<p>The normal electric field can end on surface charge. Restricting that component does not enforce the tangential condition.</p>",
   "B": "<p>Two patches with opposite tangential fields can have zero average and still violate the condition at both patches.</p>",
   "D": "<p>Above cutoff some guide modes propagate. Each candidate must still have an allowed transverse pattern.</p>"
  }
 },
 "MCQ-31": {
  "answer": "A",
  "page": 21,
  "why": "<p>Zero transverse indices would give a uniform longitudinal magnetic phasor. The loop integral of tangential electric field around the metal cross section is zero. Faraday’s law then forces the oscillating magnetic flux through it to vanish, excluding that nonzero uniform field.</p>",
  "other": {
   "B": "<p>Equal dimensions can make the two lowest TE patterns degenerate. They still require variation along at least one transverse direction.</p>",
   "C": "<p>The exclusion follows from Faraday's law at a perfect wall. No absorption is needed.</p>",
   "D": "<p>A TM mode has a nonzero longitudinal electric field. That component vanishes by definition for TE modes.</p>"
  }
 },
 "MCQ-32": {
  "answer": "A",
  "page": 22,
  "why": "<p>The longest vacuum wavelength that fits the transverse half-wave changes from <span class=\"fl-inline\">2a</span> to <span class=\"fl-inline\">4a</span>. The wave speed stays <span class=\"fl-inline\">c</span>, so the cutoff <span class=\"fl-inline\">c/(2a)</span> is halved.</p>",
  "other": {
   "B": "<p>The transverse half-wavelength can now be twice as long, so the cutoff moves to a lower frequency.</p>",
   "C": "<p>The squared transverse wave number falls by four. Cutoff frequency is proportional to the wave number itself.</p>",
   "D": "<p>The second index is zero, so the height makes no contribution to this mode's cutoff. Its nonzero index is along the width.</p>"
  }
 },
 "MCQ-33": {
  "answer": "C",
  "page": 22,
  "why": "<p>The transverse wave number is fixed by the walls. As <span class=\"fl-inline\">\\omega\\to\\omega_c^+</span>, the difference <span class=\"fl-inline\">\\omega^2-\\omega_c^2</span> tends to zero. Hence <span class=\"fl-inline\">\\beta=\\sqrt{\\omega^2-\\omega_c^2}/c</span> tends to zero too.</p>",
  "other": {
   "A": "<p>The total wave number tends to <span class=\"fl-inline\">k_c</span>. The axial part is what remains after the transverse contribution is subtracted in quadrature.</p>",
   "B": "<p>The axial wavelength diverges at cutoff. The phase change per meter tends to zero.</p>",
   "D": "<p>A forward propagating mode has a positive real <span class=\"fl-inline\">\\beta</span> above cutoff. Its magnitude decreases continuously toward zero.</p>"
  }
 },
 "MCQ-34": {
  "answer": "D",
  "page": 23,
  "why": "<p>In a finite section the field is matched at <b>both</b> ends. For a mode with decay constant <span class=\"fl-inline\">\\alpha&gt;0</span>, the axial dependence can contain both exponentials.</p><span class=\"fl-display\">F(z)=A e^{-\\alpha z}+B e^{\\alpha z}.</span><p>A single decaying wave in a semi-infinite guide carries no average axial power. In a short section the two components can combine to transfer power to the outgoing guide. The coupling is usually much weaker when the length greatly exceeds <span class=\"fl-inline\">1/\\alpha</span>.</p>",
  "other": {
   "A": "<p>Exponential decay leaves finite amplitude after a finite distance. The interfaces can excite that field even though no traveling mode exists inside the section.</p>",
   "B": "<p>The two transitions generally reflect part of the incident power. Transmission depends on the length and the modal coupling at each end.</p>",
   "C": "<p>A pair of perfectly conducting transitions can transmit power through a short gap. Heating would consume energy.</p>"
  }
 },
 "MCQ-35": {
  "answer": "D",
  "page": 23,
  "why": "<p>The axial phase constant tends to zero. Since <span class=\"fl-inline\">\\lambda_g=2\\pi/\\beta</span>, a full cycle of axial phase then takes an increasingly long distance. The transverse pattern still fits the fixed guide width.</p>",
  "other": {
   "A": "<p>A vanishing axial wave number means the phase advances very slowly in space. A given phase interval then spans a greater distance.</p>",
   "B": "<p>The width fixes a transverse standing-wave scale. The axial wavelength depends on the drive frequency as well.</p>",
   "C": "<p>The free-space wavelength remains finite at this positive cutoff frequency. The axial wavelength diverges.</p>"
  }
 },
 "MCQ-36": {
  "answer": "A",
  "page": 24,
  "why": "<p>The ratio is <span class=\"fl-inline\">\\lambda_g/\\lambda_0=1/\\sqrt{1-(f_c/f)^2}</span>. As <span class=\"fl-inline\">f_c/f</span> gets small, it approaches one from above. For example at <span class=\"fl-inline\">10f_c</span> the ratio is about <span class=\"fl-inline\">1.005</span>.</p>",
  "other": {
   "B": "<p>A ratio of two would require <span class=\"fl-inline\">f_c/f=\\sqrt{3}/2</span>. That puts the drive close to cutoff.</p>",
   "C": "<p>For the same frequency the axial wave number is smaller than the free-space wave number. The guide wavelength therefore remains longer.</p>",
   "D": "<p>This divergence occurs just above cutoff, where <span class=\"fl-inline\">f_c/f</span> approaches one. At much higher frequency that fraction tends to zero.</p>"
  }
 },
 "MCQ-37": {
  "answer": "D",
  "page": 24,
  "why": "<p>A new message requires a change in the wave. In the ideal guide, a narrow packet has <span class=\"fl-inline\">v_g=d\\omega/d\\beta=c^2/v_{\\rm ph}&lt;c</span>. A sudden signal front is also limited by the local electromagnetic propagation speed.</p>",
  "other": {
   "A": "<p>A strictly monochromatic sinusoid repeats indefinitely. Introducing a new symbol changes the waveform and requires additional frequencies.</p>",
   "B": "<p>Near cutoff the phase speed increases but the group speed decreases. A localized envelope takes longer to travel a fixed distance.</p>",
   "C": "<p>The ideal guide has <span class=\"fl-inline\">v_gv_p=c^2</span>. A phase speed above <span class=\"fl-inline\">c</span> puts the group speed below it.</p>"
  }
 },
 "MCQ-38": {
  "answer": "B",
  "page": 25,
  "why": "<p>At cutoff the axial wave number <span class=\"fl-inline\">\\beta</span> tends to zero while <span class=\"fl-inline\">\\omega</span> tends to a positive value. The slope <span class=\"fl-inline\">d\\omega/d\\beta=c^2\\beta/\\omega</span> therefore vanishes. A narrow packet travels ever more slowly along the guide.</p>",
  "other": {
   "A": "<p>This is the behavior of <span class=\"fl-inline\">\\omega/\\beta</span> near a positive cutoff. The derivative <span class=\"fl-inline\">d\\omega/d\\beta</span> has the opposite trend.</p>",
   "C": "<p>Approach to <span class=\"fl-inline\">c</span> occurs at frequencies far above cutoff where the transverse wave number is relatively small.</p>",
   "D": "<p>With positive axial wave number the slope of the forward dispersion curve is positive. It goes to zero without changing sign.</p>"
  }
 },
 "MCQ-39": {
  "answer": "C",
  "page": 26,
  "why": "<p>Write <span class=\"fl-inline\">s=\\sqrt{1-(\\omega_c/\\omega)^2}</span>. Then <span class=\"fl-inline\">v_p=c/s</span> and <span class=\"fl-inline\">v_g=cs</span>. As the cutoff correction becomes small, <span class=\"fl-inline\">s</span> rises toward one. Phase speed approaches <span class=\"fl-inline\">c</span> from above and group speed approaches it from below.</p>",
  "other": {
   "A": "<p>Their product remains <span class=\"fl-inline\">c^2</span> at every finite frequency above cutoff, so they cannot both approach zero.</p>",
   "B": "<p>The group speed is <span class=\"fl-inline\">c\\sqrt{1-(f_c/f)^2}</span>, less than <span class=\"fl-inline\">c</span> for a nonzero cutoff.</p>",
   "D": "<p>The phase speed is the reciprocal of that square-root factor times <span class=\"fl-inline\">c</span>. It stays above <span class=\"fl-inline\">c</span>.</p>"
  }
 },
 "MCQ-40": {
  "answer": "A",
  "page": 26,
  "why": "<p>Average axial power divided by stored energy per unit length is the speed at which energy travels. For this mode it equals <span class=\"fl-inline\">c^2\\beta/\\omega</span>, the slope of the dispersion relation and hence the group velocity.</p>",
  "other": {
   "B": "<p>The phase speed tracks an axial crest. It can exceed <span class=\"fl-inline\">c</span> even though the energy flux divided by stored energy per length is smaller than <span class=\"fl-inline\">c</span>.</p>",
   "C": "<p>A moving intersection of phase surfaces with a wall is a geometric feature. It does not measure net power through a guide cross section.</p>",
   "D": "<p>Even though the constituent plane waves travel at <span class=\"fl-inline\">c</span>, only their axial velocity component contributes to forward energy transport.</p>"
  }
 },
 "MCQ-41": {
  "answer": "B",
  "page": 27,
  "why": "<p>If the two magnitudes are <span class=\"fl-inline\">A</span> and <span class=\"fl-inline\">B</span>, the largest amplitude is <span class=\"fl-inline\">A+B</span> and the smallest is <span class=\"fl-inline\">|A-B|</span>. A nonzero minimum therefore requires unequal magnitudes, assuming the probe has no background offset.</p>",
  "other": {
   "A": "<p>Equal magnitudes would cancel completely at the positions of destructive interference, producing zero minima.</p>",
   "C": "<p>A single forward mode in a lossless uniform guide has no axial amplitude modulation. The observed maxima require interference.</p>",
   "D": "<p>Two counterpropagating waves with the same transverse pattern already produce the observed periodic modulation.</p>"
  }
 },
 "MCQ-42": {
  "answer": "B",
  "page": 27,
  "why": "<p>Let the measured separation be <span class=\"fl-inline\">d</span>. Then <span class=\"fl-inline\">\\lambda_g=2d</span>, giving <span class=\"fl-inline\">|\\beta|=2\\pi/(2d)=\\pi/d</span>. A translation of the entire pattern changes the reflection phase while leaving the spacing unchanged.</p>",
  "other": {
   "A": "<p>Reflection magnitude controls the contrast between the largest and smallest amplitudes. Their spatial period is independent of that contrast.</p>",
   "C": "<p>A change in phase shifts both maxima by the same amount. Subtracting their positions removes that shift.</p>",
   "D": "<p>Scaling both waves by a common factor changes the power without changing the spacing.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 28,
  "why": "<p>A minimum occurs where the incident and reflected fields are in phase opposition. Its location fixes the relative propagation phase <span class=\"fl-inline\">2\\beta z</span>. With a calibrated origin and a declared positive direction you can subtract that contribution to recover the load phase.</p>",
  "other": {
   "B": "<p>The ratio determines <span class=\"fl-inline\">|\\Gamma|</span>. A second measurement of the same ratio gives no information about the position of the pattern.</p>",
   "C": "<p>Increasing the drive in a linear guide scales the pattern without locating any of its nodes relative to the load.</p>",
   "D": "<p>The spacing gives half the guide wavelength, which is already known. Absolute position relative to the chosen plane is still missing.</p>"
  }
 },
 "MCQ-44": {
  "answer": "A",
  "page": 29,
  "why": "<p>Faraday’s law gives the loop emf as <span class=\"fl-inline\">-d\\Phi_B/dt</span>, where <span class=\"fl-inline\">\\Phi_B</span> is magnetic flux through the loop. Rotating the loop changes the projected area. Its largest signal occurs when the local field is parallel to the loop normal.</p>",
  "other": {
   "B": "<p>A common shift of electric potential changes no loop emf. The observable is the closed-path integral of the electric field.</p>",
   "C": "<p>The electric circulation uses the field tangent to the loop wire. Faraday's law relates this to the changing <b>magnetic</b> flux through the loop.</p>",
   "D": "<p>Rotating the loop can reduce its flux to zero even at unchanged guided power.</p>"
  }
 },
 "MCQ-45": {
  "answer": "B",
  "page": 29,
  "why": "<p>The incident power now feeds the reflected and transmitted waves as well as wall heating. In steady state <span class=\"fl-inline\">P_{\\rm in}=P_r+P_t+P_{\\rm loss}</span>. A positive deficit in measured outgoing power is consistent with dissipation once all channels are included.</p>",
  "other": {
   "A": "<p>In a periodic steady state the stored energy returns to its initial value each cycle. A steady power deficit must go somewhere else.</p>",
   "C": "<p>Energy in joules cannot be added to terms in watts. A time derivative of stored energy would have the right units and zero cycle average here.</p>",
   "D": "<p>Ordinary resistive walls absorb power and heat up. They add a positive outgoing loss term to the balance.</p>"
  }
 },
 "MCQ-46": {
  "answer": "D",
  "page": 30,
  "why": "<p>Each below-cutoff contribution decreases as <span class=\"fl-inline\">e^{-\\alpha z}</span> away from the disturbance. After several decay lengths <span class=\"fl-inline\">1/\\alpha</span> the local correction is small. A mode close to cutoff can require a longer settling distance.</p>",
  "other": {
   "A": "<p>Growth at infinity is incompatible with a bounded response to a local excitation in the uniform outgoing guide.</p>",
   "B": "<p>The frequency and guide cross section stay fixed. Increasing distance from the iris cannot move a mode above its cutoff.</p>",
   "C": "<p>A decaying field makes a vanishing contribution to the power through a sufficiently distant cross section.</p>"
  }
 },
 "MCQ-47": {
  "answer": "D",
  "page": 30,
  "why": "<p>When <span class=\"fl-inline\">\\beta_1-\\beta_2</span> is small, the two modes slip in phase slowly. Conversion from successive parts of the taper can accumulate. Keeping the field in one local mode may require a longer transition or symmetry that suppresses coupling.</p>",
  "other": {
   "A": "<p>Similar propagation constants mean that phase mismatch does little to cancel successive contributions to conversion.</p>",
   "B": "<p>A small difference <span class=\"fl-inline\">|\\beta_1-\\beta_2|</span> means a large beat length. A taper that was gradual on the old scale may become too short.</p>",
   "C": "<p>Matching the input can suppress return power while still sending forward power into a different mode.</p>"
  }
 },
 "MCQ-48": {
  "answer": "C",
  "page": 31,
  "why": "<p>For TE modes the longitudinal magnetic field has cosine factors. One can be constant while the other varies. For example <span class=\"fl-inline\">\\mathrm{TE}_{10}</span> is allowed. A pair of zero indices cannot produce the required oscillating field in a hollow rectangular guide.</p>",
  "other": {
   "A": "<p>Both positive indices are required for TM patterns. A TE pattern can have one constant cosine factor.</p>",
   "B": "<p>The pair <span class=\"fl-inline\">(0,0)</span> leaves no transverse variation and cannot provide a nontrivial oscillating TE field in a hollow rectangular guide.</p>",
   "D": "<p>The <span class=\"fl-inline\">\\mathrm{TE}_{10}</span> mode is allowed even in a rectangle much wider than it is high.</p>"
  }
 },
 "MCQ-49": {
  "answer": "A",
  "page": 32,
  "why": "<p>The next mode now has real axial wave number and can transport energy along the guide. Whether it is excited depends on the source and symmetry. If both modes are excited, their different phases can change the transverse pattern with distance.</p>",
  "other": {
   "B": "<p>The first mode is still above its own cutoff. A new open channel does not eliminate it.</p>",
   "C": "<p>The source overlap with each mode sets the excitation amplitudes. Symmetry can even suppress the new mode completely.</p>",
   "D": "<p>Above the second cutoff the corresponding axial wave number is real. Failing to excite a propagating mode is different from exciting a decaying one.</p>"
  }
 },
 "MCQ-50": {
  "answer": "B",
  "page": 32,
  "why": "<p>As <span class=\"fl-inline\">\\theta\\to90^\\circ</span>, the axial wave number <span class=\"fl-inline\">k\\cos\\theta</span> becomes tiny. The phase speed <span class=\"fl-inline\">c/\\cos\\theta</span> grows while the axial energy speed <span class=\"fl-inline\">c\\cos\\theta</span> falls toward zero. Their product stays <span class=\"fl-inline\">c^2</span>.</p>",
  "other": {
   "A": "<p>Only the phase speed contains the reciprocal of the small axial projection factor. Energy advances more slowly along the guide.</p>",
   "C": "<p>The axial component of energy velocity is <span class=\"fl-inline\">c\\cos\\theta</span>. The phase speed contains the reciprocal cosine.</p>",
   "D": "<p>Both speeds approach <span class=\"fl-inline\">c</span> for nearly axial constituent waves far above cutoff. Near cutoff the angle is nearly a right angle.</p>"
  }
 },
 "FRQ-01": {
  "page": 33,
  "why": "<p><b>(a)</b> Measure voltage between the conductors and count current positive along increasing <span class=\"fl-inline\">z</span> on the first one. A short section contributes series inductance <span class=\"fl-inline\">L'dz</span> and shunt capacitance <span class=\"fl-inline\">C'dz</span>.</p><p><b>(b)</b> The voltage drop across the section is <span class=\"fl-inline\">L'dz\\,\\partial_t I</span>. The current entering minus that leaving charges the capacitance at rate <span class=\"fl-inline\">C'dz\\,\\partial_t V</span>. Divide by <span class=\"fl-inline\">dz</span> and take the limit.</p><span class=\"fl-display\">\\partial_z V=-L'\\partial_t I,\\quad \\partial_z I=-C'\\partial_t V</span><p><b>(c)</b> Differentiate the first equation in <span class=\"fl-inline\">z</span> and use the second for <span class=\"fl-inline\">\\partial_z I</span>. The two minus signs cancel. Interchanging <span class=\"fl-inline\">V</span> and <span class=\"fl-inline\">I</span> gives the other result.</p><span class=\"fl-display\">V_{zz}=L'C'V_{tt},\\quad I_{zz}=L'C'I_{tt}</span><p>The wave speed is <span class=\"fl-inline\">v=1/\\sqrt{L'C'}</span>. The product <span class=\"fl-inline\">L'C'</span> has units of squared time per squared length.</p><p><b>(d)</b> Add <span class=\"fl-inline\">-R'I</span> and <span class=\"fl-inline\">-G'V</span> to the respective right sides. For signals proportional to <span class=\"fl-inline\">e^{i\\omega t-\\gamma z}</span> the result is</p><span class=\"fl-display\">\\gamma^2=(R'+i\\omega L')(G'+i\\omega C')</span><p>The forward passive root has nonnegative real part. Positive loss produces attenuation as well as phase delay.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent standing-wave, separation-of-variables, transverse-resonance, Poynting-vector, or oblique-plane-wave derivation is acceptable when it imposes the same wall conditions and distinguishes phase from group or energy velocity. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using total wave number as the axial propagation constant, allowing propagation below cutoff, calling superluminal phase velocity a signal speed, omitting mode indices, using a voltage reflection formula without a defined transmission-line model, or placing a probe where the selected field component has a node. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-02": {
  "page": 34,
  "why": "<p><b>(a)</b> Take <span class=\"fl-inline\">V=V_+e^{i(\\omega t-\\beta z)}</span> and <span class=\"fl-inline\">I=I_+e^{i(\\omega t-\\beta z)}</span>. The positive current arrow points along <span class=\"fl-inline\">+z</span>. The physical fields are the real parts.</p><p><b>(b)</b> The voltage equation gives <span class=\"fl-inline\">-i\\beta V_+=-i\\omega L'I_+</span>. Substituting <span class=\"fl-inline\">\\beta=\\omega\\sqrt{L'C'}</span> yields</p><span class=\"fl-display\">Z_0=\\frac{V_+}{I_+}=\\frac{\\omega L'}{\\beta}=\\sqrt{\\frac{L'}{C'}}</span><p><b>(c)</b> The two phasors are in phase. A forward wave with peak voltage <span class=\"fl-inline\">|V_+|</span> transports average power <span class=\"fl-inline\">|V_+|^2/(2Z_0)</span>. A segment accepts this power at one end and passes it on at the other without heating.</p><p><b>(d)</b> The backward exponential contains <span class=\"fl-inline\">+i\\beta z</span>, changing the sign of the spatial derivative. Therefore <span class=\"fl-inline\">I_-=-V_-/Z_0</span>. The resulting negative axial power means flow toward decreasing <span class=\"fl-inline\">z</span>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent standing-wave, separation-of-variables, transverse-resonance, Poynting-vector, or oblique-plane-wave derivation is acceptable when it imposes the same wall conditions and distinguishes phase from group or energy velocity. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using total wave number as the axial propagation constant, allowing propagation below cutoff, calling superluminal phase velocity a signal speed, omitting mode indices, using a voltage reflection formula without a defined transmission-line model, or placing a probe where the selected field component has a node. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-03": {
  "page": 35,
  "why": "<p><b>(a)</b> At the load, <span class=\"fl-inline\">V=V_++V_-</span>. The current carried by the backward wave has the opposite reference sign, so <span class=\"fl-inline\">I=(V_+-V_-)/Z_0</span>.</p><p><b>(b)</b> Use <span class=\"fl-inline\">V=Z_L I</span> and gather the terms proportional to each wave. This gives <span class=\"fl-inline\">(Z_L+Z_0)V_-=(Z_L-Z_0)V_+</span>, hence</p><span class=\"fl-display\">\\Gamma=\\frac{V_-}{V_+}=\\frac{Z_L-Z_0}{Z_L+Z_0}</span><p><b>(c)</b> With a matched termination the numerator vanishes. No reflected wave remains to form a standing pattern, and the load receives all the incident power.</p><p><b>(d)</b> At <span class=\"fl-inline\">Z_L=1.02 Z_0</span>, <span class=\"fl-inline\">\\Gamma=0.02/2.02\\simeq0.00990</span>. Only <span class=\"fl-inline\">|\\Gamma|^2\\simeq9.8\\times10^{-5}</span> of the power returns. A small positive mismatch gives a positive reflection, while a slightly smaller resistance reverses its voltage sign.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent standing-wave, separation-of-variables, transverse-resonance, Poynting-vector, or oblique-plane-wave derivation is acceptable when it imposes the same wall conditions and distinguishes phase from group or energy velocity. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using total wave number as the axial propagation constant, allowing propagation below cutoff, calling superluminal phase velocity a signal speed, omitting mode indices, using a voltage reflection formula without a defined transmission-line model, or placing a probe where the selected field component has a node. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-04": {
  "page": 36,
  "why": "<p><b>(a)</b> The incident current toward the load is <span class=\"fl-inline\">V_0/Z_0</span>. An open end cannot sustain a terminal current, so the incident and reflected currents must cancel there.</p><p><b>(b)</b> The reflected current is <span class=\"fl-inline\">-V_0/Z_0</span> with the same reference arrow. Because a backward pulse has <span class=\"fl-inline\">I_-=-V_-/Z_0</span>, its voltage is <span class=\"fl-inline\">+V_0</span>. Thus <span class=\"fl-inline\">\\Gamma=+1</span>.</p><p><b>(c)</b> The voltages add to <span class=\"fl-inline\">2V_0</span> at the end. The instantaneous power delivered across the open is zero because the net current vanishes. The reflected pulse takes the energy back along the line.</p><p><b>(d)</b> At a short the terminal voltage vanishes, so <span class=\"fl-inline\">V_-=-V_0</span> and <span class=\"fl-inline\">\\Gamma=-1</span>. The currents add to <span class=\"fl-inline\">2V_0/Z_0</span> at the short. The terminal power is again zero.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent standing-wave, separation-of-variables, transverse-resonance, Poynting-vector, or oblique-plane-wave derivation is acceptable when it imposes the same wall conditions and distinguishes phase from group or energy velocity. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using total wave number as the axial propagation constant, allowing propagation below cutoff, calling superluminal phase velocity a signal speed, omitting mode indices, using a voltage reflection formula without a defined transmission-line model, or placing a probe where the selected field component has a node. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-05": {
  "page": 37,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">z</span> be the guide axis and the broad coordinate run from <span class=\"fl-inline\">x=0</span> to <span class=\"fl-inline\">x=a</span>. The electric field can point along <span class=\"fl-inline\">y</span> and vary as <span class=\"fl-inline\">\\sin(\\pi x/a)</span>. This gives tangential nodes on the <span class=\"fl-inline\">x</span> walls and no variation along <span class=\"fl-inline\">y</span>.</p><p><b>(b)</b> One half-wave across the width gives <span class=\"fl-inline\">k_c=\\pi/a</span>. The axial wave number satisfies <span class=\"fl-inline\">\\beta^2=(\\omega/c)^2-k_c^2</span>. Setting <span class=\"fl-inline\">\\beta=0</span> yields</p><span class=\"fl-display\">\\omega_c=\\frac{\\pi c}{a},\\quad f_c=\\frac{c}{2a}</span><p><b>(c)</b> With <span class=\"fl-inline\">a=0.030\\,\\mathrm m</span>, divide <span class=\"fl-inline\">3.00\\times10^8\\,\\mathrm{m/s}</span> by <span class=\"fl-inline\">0.060\\,\\mathrm m</span> to obtain <span class=\"fl-inline\">5.00\\,\\mathrm{GHz}</span>. At this frequency the free-space wavelength is twice the width.</p><p><b>(d)</b> Doubling the width doubles the transverse wavelength for the same mode. The new cutoff is <span class=\"fl-inline\">2.50\\,\\mathrm{GHz}</span>. A frequency above this lower cutoff can propagate even if it fell below the original one.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent standing-wave, separation-of-variables, transverse-resonance, Poynting-vector, or oblique-plane-wave derivation is acceptable when it imposes the same wall conditions and distinguishes phase from group or energy velocity. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using total wave number as the axial propagation constant, allowing propagation below cutoff, calling superluminal phase velocity a signal speed, omitting mode indices, using a voltage reflection formula without a defined transmission-line model, or placing a probe where the selected field component has a node. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-06": {
  "page": 37,
  "why": "<p><b>(a)</b> Write the field as a transverse pattern times <span class=\"fl-inline\">e^{i(\\beta z-\\omega t)}</span>. The walls set the transverse pattern, so <span class=\"fl-inline\">k_c</span> stays fixed when the frequency changes.</p><p><b>(b)</b> The wave equation requires <span class=\"fl-inline\">\\beta^2+k_c^2=\\omega^2/c^2</span>. A forward propagating wave has the positive root</p><span class=\"fl-display\">\\beta=\\frac{\\omega}{c}\\sqrt{1-\\frac{\\omega_c^2}{\\omega^2}}</span><p><b>(c)</b> At the given frequency <span class=\"fl-inline\">\\omega_c/\\omega=3/5</span>. Thus <span class=\"fl-inline\">\\beta/(\\omega/c)=4/5</span>. The real axial wave number gives a traveling phase and the mode can carry power down the guide.</p><p><b>(d)</b> As <span class=\"fl-inline\">\\omega</span> falls toward <span class=\"fl-inline\">\\omega_c</span>, <span class=\"fl-inline\">\\beta</span> tends to zero. The distance <span class=\"fl-inline\">2\\pi/\\beta</span> for a complete axial phase cycle grows without bound. The transverse spacing stays fixed.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent standing-wave, separation-of-variables, transverse-resonance, Poynting-vector, or oblique-plane-wave derivation is acceptable when it imposes the same wall conditions and distinguishes phase from group or energy velocity. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using total wave number as the axial propagation constant, allowing propagation below cutoff, calling superluminal phase velocity a signal speed, omitting mode indices, using a voltage reflection formula without a defined transmission-line model, or placing a probe where the selected field component has a node. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-07": {
  "page": 38,
  "why": "<p><b>(a)</b> The dispersion relation gives <span class=\"fl-inline\">\\beta^2=(0.8^2-1)k_c^2=-0.36k_c^2</span>. A negative value rules out a freely propagating sinusoidal phase along the axis.</p><p><b>(b)</b> For the factor <span class=\"fl-inline\">e^{i\\beta z}</span> choose <span class=\"fl-inline\">\\beta=i\\alpha</span>, with <span class=\"fl-inline\">\\alpha&gt;0</span>. The field then varies as <span class=\"fl-inline\">e^{-\\alpha z}</span> and</p><span class=\"fl-display\">\\alpha=\\sqrt{k_c^2-\\omega^2/c^2}=0.6k_c</span><p><b>(c)</b> At <span class=\"fl-inline\">2/k_c</span> the amplitude ratio is <span class=\"fl-inline\">e^{-1.2}\\simeq0.301</span>. In the ideal semi-infinite guide a single decaying field stores reactive energy and carries no time-averaged power to infinity. The decay does not require absorption.</p><p><b>(d)</b> A second boundary at finite distance requires matching both evanescent solutions. The resulting field can transfer power to a propagating mode beyond the section. Coupling usually weakens rapidly once the length greatly exceeds <span class=\"fl-inline\">1/\\alpha</span>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent standing-wave, separation-of-variables, transverse-resonance, Poynting-vector, or oblique-plane-wave derivation is acceptable when it imposes the same wall conditions and distinguishes phase from group or energy velocity. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using total wave number as the axial propagation constant, allowing propagation below cutoff, calling superluminal phase velocity a signal speed, omitting mode indices, using a voltage reflection formula without a defined transmission-line model, or placing a probe where the selected field component has a node. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-08": {
  "page": 39,
  "why": "<p><b>(a)</b> A displacement <span class=\"fl-inline\">\\lambda_g</span> at a fixed time advances the axial phase by <span class=\"fl-inline\">2\\pi</span>. Hence <span class=\"fl-inline\">\\beta\\lambda_g=2\\pi</span>.</p><p><b>(b)</b> Using <span class=\"fl-inline\">\\beta=(2\\pi/\\lambda_0)\\sqrt{1-(f_c/f)^2}</span> gives</p><span class=\"fl-display\">\\lambda_g=\\frac{\\lambda_0}{\\sqrt{1-(f_c/f)^2}}</span><p><b>(c)</b> At twice cutoff, <span class=\"fl-inline\">\\lambda_g/\\lambda_0=2/\\sqrt3\\simeq1.155</span>. A longer axial period is possible because some spatial variation is transverse.</p><p><b>(d)</b> For the same mode in the same guide <span class=\"fl-inline\">f_c</span> is fixed. As <span class=\"fl-inline\">f</span> rises, the ratio approaches one with leading correction <span class=\"fl-inline\">\\tfrac12(f_c/f)^2</span>. Other modes may also propagate at those frequencies, so the measurement must isolate the selected mode.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent standing-wave, separation-of-variables, transverse-resonance, Poynting-vector, or oblique-plane-wave derivation is acceptable when it imposes the same wall conditions and distinguishes phase from group or energy velocity. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using total wave number as the axial propagation constant, allowing propagation below cutoff, calling superluminal phase velocity a signal speed, omitting mode indices, using a voltage reflection formula without a defined transmission-line model, or placing a probe where the selected field component has a node. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-09": {
  "page": 40,
  "why": "<p><b>(a)</b> For a single frequency and fixed mode, <span class=\"fl-inline\">\\beta</span> and <span class=\"fl-inline\">\\omega</span> are constant. Following a crest gives <span class=\"fl-inline\">\\beta\\,dz-\\omega\\,dt=0</span>. Therefore <span class=\"fl-inline\">v_p=dz/dt=\\omega/\\beta</span>.</p><p><b>(b)</b> Insert <span class=\"fl-inline\">\\beta=\\sqrt{\\omega^2-\\omega_c^2}/c</span> to obtain</p><span class=\"fl-display\">v_p=\\frac{c}{\\sqrt{1-(\\omega_c/\\omega)^2}}</span><p><b>(c)</b> At twice cutoff this is <span class=\"fl-inline\">2c/\\sqrt3\\simeq1.155c</span>. A crest repeats every wavelength. Its speed describes a phase relation across the pattern. A new message requires a change in the field and cannot be identified with a single repeating crest.</p><p><b>(d)</b> Near cutoff the axial phase gradient becomes very small. The same small phase change in time corresponds to a large displacement of the crest, so <span class=\"fl-inline\">v_p</span> grows without bound while axial energy transfer slows.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent standing-wave, separation-of-variables, transverse-resonance, Poynting-vector, or oblique-plane-wave derivation is acceptable when it imposes the same wall conditions and distinguishes phase from group or energy velocity. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using total wave number as the axial propagation constant, allowing propagation below cutoff, calling superluminal phase velocity a signal speed, omitting mode indices, using a voltage reflection formula without a defined transmission-line model, or placing a probe where the selected field component has a node. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-10": {
  "page": 41,
  "why": "<p><b>(a)</b> The superposed waves have a slow modulation with phase <span class=\"fl-inline\">(\\Delta\\beta\\,z-\\Delta\\omega\\,t)/2</span>. Its speed is <span class=\"fl-inline\">\\Delta\\omega/\\Delta\\beta</span>. The narrowband limit gives <span class=\"fl-inline\">v_g=d\\omega/d\\beta</span>.</p><p><b>(b)</b> For a fixed transverse pattern, <span class=\"fl-inline\">\\omega^2=c^2\\beta^2+\\omega_c^2</span>. Differentiate with respect to <span class=\"fl-inline\">\\beta</span>.</p><span class=\"fl-display\">v_g=\\frac{c^2\\beta}{\\omega}=c\\sqrt{1-(\\omega_c/\\omega)^2}</span><p><b>(c)</b> At the stated frequency <span class=\"fl-inline\">v_g=0.8c</span>. The delay <span class=\"fl-inline\">\\ell/v_g=1.20/(2.40\\times10^8)\\,\\mathrm s</span> is <span class=\"fl-inline\">5.00\\,\\mathrm{ns}</span>. The same distance in free space would take <span class=\"fl-inline\">4.00\\,\\mathrm{ns}</span>.</p><p><b>(d)</b> Near cutoff the group speed falls rapidly and the group delay increases. Different spectral components then acquire noticeably different delays. A pulse can spread or distort, especially if part of its spectrum falls below cutoff.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent standing-wave, separation-of-variables, transverse-resonance, Poynting-vector, or oblique-plane-wave derivation is acceptable when it imposes the same wall conditions and distinguishes phase from group or energy velocity. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using total wave number as the axial propagation constant, allowing propagation below cutoff, calling superluminal phase velocity a signal speed, omitting mode indices, using a voltage reflection formula without a defined transmission-line model, or placing a probe where the selected field component has a node. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-11": {
  "page": 42,
  "why": "<p><b>(a)</b> Phase speed is the slope <span class=\"fl-inline\">\\omega/\\beta</span> of the line from the origin to a point on the dispersion curve. Group speed is the slope of the tangent there.</p><p><b>(b)</b> The mode obeys <span class=\"fl-inline\">\\omega^2=c^2(\\beta^2+k_c^2)</span>. Differentiation at fixed <span class=\"fl-inline\">k_c</span> gives <span class=\"fl-inline\">v_g=c^2\\beta/\\omega</span>. Hence</p><span class=\"fl-display\">v_p v_g=\\frac{\\omega}{\\beta}\\frac{c^2\\beta}{\\omega}=c^2</span><p><b>(c)</b> For <span class=\"fl-inline\">v_p=1.25c</span>, <span class=\"fl-inline\">v_g=c/1.25=0.80c</span>. The phase speed is above the vacuum value while energy moves more slowly than <span class=\"fl-inline\">c</span>.</p><p><b>(d)</b> For a constant refractive index <span class=\"fl-inline\">n</span>, replace <span class=\"fl-inline\">c</span> by <span class=\"fl-inline\">c/n</span> throughout. The product becomes <span class=\"fl-inline\">c^2/n^2</span>. In a transparent dispersive medium <span class=\"fl-inline\">n</span> depends on <span class=\"fl-inline\">\\omega</span>, so differentiating <span class=\"fl-inline\">n^2\\omega^2/c^2</span> also introduces <span class=\"fl-inline\">dn/d\\omega</span>. The constant-index result then needs correction.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent standing-wave, separation-of-variables, transverse-resonance, Poynting-vector, or oblique-plane-wave derivation is acceptable when it imposes the same wall conditions and distinguishes phase from group or energy velocity. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using total wave number as the axial propagation constant, allowing propagation below cutoff, calling superluminal phase velocity a signal speed, omitting mode indices, using a voltage reflection formula without a defined transmission-line model, or placing a probe where the selected field component has a node. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-12": {
  "page": 43,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">z=0</span> be the reference plane, with <span class=\"fl-inline\">+z</span> the incident direction. Using <span class=\"fl-inline\">e^{i\\omega t}</span>, write <span class=\"fl-inline\">E=A(e^{-i\\beta z}+\\rho e^{i\\phi}e^{i\\beta z})</span>, where <span class=\"fl-inline\">\\rho&gt;0</span> is the reflected-to-incident amplitude ratio.</p><p><b>(b)</b> Squaring the magnitude gives the interference pattern</p><span class=\"fl-display\">\\frac{|E|^2}{|A|^2}=1+\\rho^2+2\\rho\\cos(2\\beta z+\\phi)</span><p>Two successive maxima differ in cosine argument by <span class=\"fl-inline\">2\\pi</span>. Thus <span class=\"fl-inline\">d=\\pi/\\beta=\\lambda_g/2</span>.</p><p><b>(c)</b> Here <span class=\"fl-inline\">\\lambda_g=36\\,\\mathrm{mm}</span>, so <span class=\"fl-inline\">\\beta=2\\pi/(0.036\\,\\mathrm m)\\simeq175\\,\\mathrm{rad/m}</span>.</p><p><b>(d)</b> A phase change <span class=\"fl-inline\">\\Delta\\phi</span> translates every extremum by <span class=\"fl-inline\">-\\Delta\\phi/(2\\beta)</span> for this choice of axis. The spacing and maximum-to-minimum ratio stay the same.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent standing-wave, separation-of-variables, transverse-resonance, Poynting-vector, or oblique-plane-wave derivation is acceptable when it imposes the same wall conditions and distinguishes phase from group or energy velocity. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using total wave number as the axial propagation constant, allowing propagation below cutoff, calling superluminal phase velocity a signal speed, omitting mode indices, using a voltage reflection formula without a defined transmission-line model, or placing a probe where the selected field component has a node. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-13": {
  "page": 43,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">A\\ge B</span> be the incident and reflected magnitudes. Their phasors align at a maximum and oppose at a minimum, giving <span class=\"fl-inline\">E_{\\max}=A+B</span> and <span class=\"fl-inline\">E_{\\min}=A-B</span>.</p><p><b>(b)</b> Divide the two equations and set <span class=\"fl-inline\">|\\Gamma|=B/A</span>. With <span class=\"fl-inline\">S=E_{\\max}/E_{\\min}</span>,</p><span class=\"fl-display\">S=\\frac{1+|\\Gamma|}{1-|\\Gamma|},\\quad |\\Gamma|=\\frac{S-1}{S+1}</span><p><b>(c)</b> The measured ratio is <span class=\"fl-inline\">3</span>, so <span class=\"fl-inline\">|\\Gamma|=1/2</span>. The power fraction is <span class=\"fl-inline\">|\\Gamma|^2=1/4</span>. As a check, the separate amplitudes are <span class=\"fl-inline\">4.0</span> and <span class=\"fl-inline\">2.0\\,\\mathrm{V/m}</span>.</p><p><b>(d)</b> The magnitude ratio contains no position information. With axial phase convention <span class=\"fl-inline\">2\\beta z+\\phi</span>, a minimum at <span class=\"fl-inline\">z_m</span> gives <span class=\"fl-inline\">\\phi=\\pi-2\\beta z_m</span> modulo <span class=\"fl-inline\">2\\pi</span>. The origin must be the stated reference plane.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent standing-wave, separation-of-variables, transverse-resonance, Poynting-vector, or oblique-plane-wave derivation is acceptable when it imposes the same wall conditions and distinguishes phase from group or energy velocity. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using total wave number as the axial propagation constant, allowing propagation below cutoff, calling superluminal phase velocity a signal speed, omitting mode indices, using a voltage reflection formula without a defined transmission-line model, or placing a probe where the selected field component has a node. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-14": {
  "page": 44,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">\\theta</span> be the angle between the electric field phasor’s polarization axis and the probe’s effective length vector. Assume the field is nearly uniform over the probe and the probe perturbs it only weakly.</p><p><b>(b)</b> The voltage is proportional to the line integral of the field along the probe, so <span class=\"fl-inline\">V(\\theta)=V(0)\\cos\\theta</span>. Under fixed resistive loading this gives <span class=\"fl-inline\">P(\\theta)=P(0)\\cos^2\\theta</span>.</p><p><b>(c)</b> At <span class=\"fl-inline\">0^\\circ</span> the signal is maximal. At <span class=\"fl-inline\">60^\\circ</span> the voltage halves and the power falls to one quarter. At <span class=\"fl-inline\">90^\\circ</span> the electric response vanishes despite a nonzero field. A scan at multiple positions distinguishes orientation effects from a spatial node.</p><p><b>(d)</b> The loop emf is <span class=\"fl-inline\">-d\\Phi_B/dt</span>. For a small loop, <span class=\"fl-inline\">\\Phi_B\\simeq\\mathbf B\\cdot\\mathbf A</span>. Align the loop normal with the local magnetic field for maximum response.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent standing-wave, separation-of-variables, transverse-resonance, Poynting-vector, or oblique-plane-wave derivation is acceptable when it imposes the same wall conditions and distinguishes phase from group or energy velocity. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using total wave number as the axial propagation constant, allowing propagation below cutoff, calling superluminal phase velocity a signal speed, omitting mode indices, using a voltage reflection formula without a defined transmission-line model, or placing a probe where the selected field component has a node. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-15": {
  "page": 45,
  "why": "<p><b>(a)</b> The field must satisfy the metal boundary on the iris and continue through the opening. The one propagating mode cannot generally reproduce that abrupt spatial change. Higher evanescent modes provide the missing detail and store reactive energy locally.</p><p><b>(b)</b> With a matched continuation of the guide, the effective load admittance at the iris is <span class=\"fl-inline\">Y_0+iB</span>. The voltage reflection coefficient is</p><span class=\"fl-display\">\\Gamma=\\frac{Y_0-(Y_0+iB)}{Y_0+(Y_0+iB)}=\\frac{-iB}{2Y_0+iB}</span><p><b>(c)</b> The transmitted voltage ratio is <span class=\"fl-inline\">t=1+\\Gamma</span>. The two power fractions have numerators <span class=\"fl-inline\">B^2</span> and <span class=\"fl-inline\">4Y_0^2</span> over the common denominator <span class=\"fl-inline\">4Y_0^2+B^2</span>. They sum to one. A reactive element can redirect real power without consuming it.</p><p><b>(d)</b> Changing the aperture alters <span class=\"fl-inline\">B</span> and therefore the reflected amplitude and phase. Several irises can form coupled resonant sections. Their passband positions and widths can shift. Compare sweeps with fixed spacing to isolate the aperture effect.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent standing-wave, separation-of-variables, transverse-resonance, Poynting-vector, or oblique-plane-wave derivation is acceptable when it imposes the same wall conditions and distinguishes phase from group or energy velocity. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using total wave number as the axial propagation constant, allowing propagation below cutoff, calling superluminal phase velocity a signal speed, omitting mode indices, using a voltage reflection formula without a defined transmission-line model, or placing a probe where the selected field component has a node. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-16": {
  "page": 46,
  "why": "<p><b>(a)</b> The section ends in <span class=\"fl-inline\">Z_L</span>. At design frequency its phase length is <span class=\"fl-inline\">\\beta\\ell=\\pi/2</span>. Assume one propagating mode and define both end currents toward the load.</p><p><b>(b)</b> The forward and backward waves acquire opposite quarter-cycle shifts. Summing their voltage and current contributions with the <span class=\"fl-inline\">e^{i\\omega t}</span> convention gives <span class=\"fl-inline\">V_{\\rm in}=iZ_t I_L</span> and <span class=\"fl-inline\">I_{\\rm in}=iV_L/Z_t</span>. Dividing yields</p><span class=\"fl-display\">Z_{\\rm in}=Z_t^2\\frac{I_L}{V_L}=\\frac{Z_t^2}{Z_L}</span><p><b>(c)</b> Set <span class=\"fl-inline\">Z_{\\rm in}=Z_1</span>. Thus <span class=\"fl-inline\">Z_t=\\sqrt{Z_1Z_L}=100\\,\\Omega</span>. The check is <span class=\"fl-inline\">100^2/200=50</span> in ohms.</p><p><b>(d)</b> At a different frequency the physical length stays fixed but <span class=\"fl-inline\">\\beta\\ell</span> changes. Both end-voltage and end-current terms then generally enter each input variable. The reflected waves no longer cancel exactly. The simple match recurs at odd quarter wavelengths if the impedances remain unchanged.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent standing-wave, separation-of-variables, transverse-resonance, Poynting-vector, or oblique-plane-wave derivation is acceptable when it imposes the same wall conditions and distinguishes phase from group or energy velocity. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using total wave number as the axial propagation constant, allowing propagation below cutoff, calling superluminal phase velocity a signal speed, omitting mode indices, using a voltage reflection formula without a defined transmission-line model, or placing a probe where the selected field component has a node. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-17": {
  "page": 47,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">a(z)</span> represent the local width. Its relative change occurs over a length of order <span class=\"fl-inline\">a/|da/dz|</span>. Compare this with the local guide wavelength <span class=\"fl-inline\">2\\pi/\\beta</span> and with the beat length <span class=\"fl-inline\">2\\pi/|\\beta_1-\\beta_2|</span> for coupled forward modes.</p><p><b>(b)</b> A slowly changing profile excites only a small amount of scattered field per unit length. Contributions generated at different positions acquire different relative phases. When many phase cycles fit inside the taper, these contributions largely cancel.</p><p><b>(c)</b> An abrupt step requires an immediate change in transverse pattern. It can produce appreciable backward waves and other modes. A gradual taper with the desired mode propagating throughout can deliver most of the incident power into its continuation.</p><p><b>(d)</b> At cutoff <span class=\"fl-inline\">\\beta</span> approaches zero, making the guide wavelength very long. Near a degeneracy the beat length can also become large. A taper that was gentle elsewhere may then mix modes strongly. A longer transition can help, but it cannot create a propagating continuation through a region where the mode is below cutoff.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent standing-wave, separation-of-variables, transverse-resonance, Poynting-vector, or oblique-plane-wave derivation is acceptable when it imposes the same wall conditions and distinguishes phase from group or energy velocity. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using total wave number as the axial propagation constant, allowing propagation below cutoff, calling superluminal phase velocity a signal speed, omitting mode indices, using a voltage reflection formula without a defined transmission-line model, or placing a probe where the selected field component has a node. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-18": {
  "page": 48,
  "why": "<p><b>(a)</b> The walls fix <span class=\"fl-inline\">k_x=m\\pi/a</span> and <span class=\"fl-inline\">k_y=n\\pi/b</span>. Both TM indices must be positive. TE modes allow one zero index. At cutoff the axial wave number vanishes, so</p><span class=\"fl-display\">f_{mn}=\\frac c2\\sqrt{(m/a)^2+(n/b)^2}</span><p><b>(b)</b> The first three TE values are <span class=\"fl-inline\">5.00</span>, <span class=\"fl-inline\">10.0</span> and <span class=\"fl-inline\">12.5\\,\\mathrm{GHz}</span> respectively. The lowest TM mode has indices <span class=\"fl-inline\">(1,1)</span> and cutoff <span class=\"fl-inline\">\\sqrt{5^2+12.5^2}\\,\\mathrm{GHz}\\simeq13.46\\,\\mathrm{GHz}</span>.</p><p><b>(c)</b> The first competitor is <span class=\"fl-inline\">\\mathrm{TE}_{20}</span>. Only <span class=\"fl-inline\">\\mathrm{TE}_{10}</span> can propagate for <span class=\"fl-inline\">5.00&lt;f&lt;10.0</span> with <span class=\"fl-inline\">f</span> in GHz. At the exact lower cutoff that mode has no axial power flow.</p><p><b>(d)</b> Increasing <span class=\"fl-inline\">b</span> lowers the <span class=\"fl-inline\">\\mathrm{TE}_{01}</span> cutoff to <span class=\"fl-inline\">c/(2b)=8.33\\,\\mathrm{GHz}</span>. This becomes the upper boundary because the width and the <span class=\"fl-inline\">\\mathrm{TE}_{20}</span> threshold are unchanged.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent standing-wave, separation-of-variables, transverse-resonance, Poynting-vector, or oblique-plane-wave derivation is acceptable when it imposes the same wall conditions and distinguishes phase from group or energy velocity. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using total wave number as the axial propagation constant, allowing propagation below cutoff, calling superluminal phase velocity a signal speed, omitting mode indices, using a voltage reflection formula without a defined transmission-line model, or placing a probe where the selected field component has a node. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-19": {
  "page": 49,
  "why": "<p><b>(a)</b> A source does work on the field component along the current. At a fixed launch plane the drive of mode <span class=\"fl-inline\">j</span> is proportional to the overlap with its conjugate electric field, with a normalization set by modal power.</p><span class=\"fl-display\">a_j\\propto\\int_A\\mathbf J_t\\cdot\\mathbf E_{t,j}^*\\,dA</span><p><b>(b)</b> The first sine is even about the midpoint and the second is odd. A symmetric current times the odd field has equal and opposite contributions from the two halves. Its overlap vanishes.</p><p><b>(c)</b> For uniform current, the width factor is</p><span class=\"fl-display\">\\int_0^a\\sin(m\\pi x/a)\\,dx=\\frac{a[1-(-1)^m]}{m\\pi}</span><p>It is <span class=\"fl-inline\">2a/\\pi</span> for <span class=\"fl-inline\">m=1</span> and zero for <span class=\"fl-inline\">m=2</span>, confirming the symmetry argument.</p><p><b>(d)</b> Drive the two halves with opposite phases so the source also changes sign across the midpoint. The product with the second mode is then even and can have nonzero integral. Power propagates away in that mode only above its cutoff.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent standing-wave, separation-of-variables, transverse-resonance, Poynting-vector, or oblique-plane-wave derivation is acceptable when it imposes the same wall conditions and distinguishes phase from group or energy velocity. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using total wave number as the axial propagation constant, allowing propagation below cutoff, calling superluminal phase velocity a signal speed, omitting mode indices, using a voltage reflection formula without a defined transmission-line model, or placing a probe where the selected field component has a node. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-20": {
  "page": 49,
  "why": "<p><b>(a)</b> Each wave has <span class=\"fl-inline\">k=\\omega/c</span>, axial component <span class=\"fl-inline\">\\beta=k\\cos\\theta</span> and transverse component <span class=\"fl-inline\">\\pm k_c</span> with <span class=\"fl-inline\">k_c=k\\sin\\theta</span>. Their superposition can form the standing transverse pattern required by the walls.</p><p><b>(b)</b> Following an axial surface of constant phase gives <span class=\"fl-inline\">\\omega/\\beta</span>. The transverse energy flows of the two waves cancel and their forward components add. The axial speeds are</p><span class=\"fl-display\">v_p=\\frac c{\\cos\\theta},\\quad v_g=c\\cos\\theta</span><p><b>(c)</b> At <span class=\"fl-inline\">60^\\circ</span> they are <span class=\"fl-inline\">2c</span> and <span class=\"fl-inline\">c/2</span>. Their product is <span class=\"fl-inline\">c^2</span>. Squaring and adding the wave-number components gives <span class=\"fl-inline\">\\beta^2+k_c^2=\\omega^2/c^2</span>, exactly the modal dispersion relation.</p><p><b>(d)</b> The guide fixes <span class=\"fl-inline\">k_c</span>. As <span class=\"fl-inline\">\\omega</span> decreases toward <span class=\"fl-inline\">ck_c</span>, the angle tends to <span class=\"fl-inline\">90^\\circ</span>. Each component then travels almost across the guide. Axial energy transport tends to zero while axial phase speed becomes very large. Below cutoff no real propagation angle fits.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent standing-wave, separation-of-variables, transverse-resonance, Poynting-vector, or oblique-plane-wave derivation is acceptable when it imposes the same wall conditions and distinguishes phase from group or energy velocity. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include using total wave number as the axial propagation constant, allowing propagation below cutoff, calling superluminal phase velocity a signal speed, omitting mode indices, using a voltage reflection formula without a defined transmission-line model, or placing a probe where the selected field component has a node. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 }
});
