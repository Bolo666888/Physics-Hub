Feynman.add('1-29', 'answers', {
 "MCQ-01": {
  "answer": "B",
  "page": 5,
  "why": "<p>The elementary far-zone field is proportional to the source acceleration evaluated at <i>t-r/c</i>. Retarded time identifies the source event whose light-speed influence reaches the detector now.</p>",
  "other": {
   "A": "<p>The detector responds to the field that arrives, but its own acceleration is not the source quantity in the radiation formula. It may accelerate afterward because the field acts on it.</p>",
   "C": "<p>A causal retarded solution never depends on a source's future velocity. Future source behavior cannot influence an earlier observation without violating finite propagation speed.</p>",
   "D": "<p>Detector position determines distance, direction, and arrival time, but the radiating source quantity in this formula is acceleration. Present detector position is not substituted for retarded source motion.</p>"
  }
 },
 "MCQ-02": {
  "answer": "C",
  "page": 5,
  "why": "<p>Far-zone field amplitude scales as <i>1/r</i>. Increasing range from <i>25</i> to <i>100 m</i> multiplies amplitude by <i>25/100=1/4</i>, so <i>8.0/4=2.0 V m<sup>−1</sup></i>.</p>",
  "other": {
   "A": "<p>Halving the amplitude would correspond to doubling the range. Here the range increases by a factor of four, so the amplitude must fall by a factor of four.</p>",
   "B": "<p>This is a factor of sixteen reduction, which would describe intensity rather than field amplitude when distance increases by four. It also has field units attached to an intensity-style ratio.</p>",
   "D": "<p>This reverses the inverse-distance law and predicts a larger field farther away. In a lossless far zone the field is geometrically diluted, not amplified with range.</p>"
  }
 },
 "MCQ-03": {
  "answer": "C",
  "page": 5,
  "why": "<p>At <i>90°</i> from the acceleration axis, <i>sinϑ=1</i>, so the radiation field amplitude and intensity reach their angular maxima.</p>",
  "other": {
   "A": "<p>The acceleration axis is a radiation null in the elementary dipole pattern because the transverse acceleration component is zero there. This answer reverses the angular dependence.</p>",
   "B": "<p>A short electric dipole is not isotropic. Its field amplitude varies as <i>sinϑ</i>, and its intensity varies as <i>sin<sup>2</sup>ϑ</i>.</p>",
   "D": "<p>At <i>45°</i>, the intensity is half the broadside maximum because <i>sin<sup>2</sup> 45°=1/2</i>. It is substantial but not greatest.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 6,
  "why": "<p>With fixed <i>x<sub>0</sub></i>, acceleration amplitude is <i>ω<sup>2</sup>x<sub>0</sub></i>. Doubling <i>ω</i> multiplies acceleration and hence far-zone field amplitude by <i>2<sup>2</sup>=4</i>, within the stated model.</p>",
  "other": {
   "A": "<p>This treats radiation amplitude as proportional to frequency rather than acceleration. Harmonic acceleration contains <i>ω<sup>2</sup>x<sub>0</sub></i>, so one additional factor of two is missing.</p>",
   "C": "<p>A factor of eight has no basis in the displacement-to-acceleration relation. It may result from mixing amplitude and power scaling without completing either correctly.</p>",
   "D": "<p>Sixteen is the corresponding intensity factor because intensity is proportional to field amplitude squared. The question asks for field amplitude, not intensity.</p>"
  }
 },
 "MCQ-05": {
  "answer": "C",
  "page": 6,
  "why": "<p>At a fixed observation time, field values at different radii contain source acceleration from different retarded times. Earlier parts of the source history appear farther outward.</p>",
  "other": {
   "A": "<p>Retardation samples earlier, not future, source behavior. Features farther from the source were emitted at earlier times because they have traveled longer.</p>",
   "B": "<p>An instantaneous copy at every radius would require information to propagate infinitely fast. The <i>t-r/c</i> argument explicitly rules out that picture.</p>",
   "D": "<p>A radiation profile evolves. Advancing time carries recognizable phase features outward at speed <i>c</i>, while their envelope changes approximately as <i>1/r</i>.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 6,
  "why": "<p>At a fixed point in a vacuum plane wave, <span class=\"fl-inline\">S(t)=c\\epsilon_0E_0^2\\cos^2(\\omega t+\\delta)</span>. The identity <span class=\"fl-inline\">\\cos^2\\alpha=(1+\\cos2\\alpha)/2</span> splits this into a constant term and a component oscillating at twice the frequency. A cycle average removes the latter,</p><span class=\"fl-display\">\\langle S\\rangle=\\tfrac12 c\\epsilon_0 E_0^2.</span><p>The numerical factor is appropriate because <span class=\"fl-inline\">E_0</span> is a peak field.</p>",
  "other": {
   "B": "<p>Energy flux is quadratic, not linear, in field amplitude. This expression also fails dimensional analysis for a Poynting flux.</p>",
   "C": "<p>The coefficient should be one half, not two. This option is four times too large because it mishandles cycle averaging.</p>",
   "D": "<p>Dividing by <i>c</i> gives the wrong units and scale. Vacuum wave energy transport uses <i>cε<sub>0</sub>E<sup>2</sup></i>, with a cycle-average factor for a peak sinusoidal amplitude.</p>"
  }
 },
 "MCQ-07": {
  "answer": "B",
  "page": 6,
  "why": "<p>For a locally plane sinusoidal wave in the vacuum radiation zone, the average power per unit area is proportional to the squared peak field. At two distances in the same direction,</p><span class=\"fl-display\">\\frac{I(r_2)}{I(r_1)}=\\left(\\frac{E_0(r_2)}{E_0(r_1)}\\right)^2=\\left(\\frac{r_1}{r_2}\\right)^2.</span><p>Doubling the radius gives a quarter of the intensity. The same solid angle cuts out four times the area there, so the power through that patch stays fixed.</p>",
  "other": {
   "A": "<p>Constant intensity would imply increasing total power through larger spheres. It is incompatible with ordinary lossless spherical spreading from a compact source.</p>",
   "C": "<p>This confuses field amplitude with intensity. The electric and magnetic amplitudes fall as <i>1/r</i>, while their quadratic energy flux falls faster.</p>",
   "D": "<p>A <i>1/r<sup>4</sup></i> intensity would follow from squaring a <i>1/r<sup>2</sup></i> static-field amplitude, not the <i>1/r</i> radiation field specified here.</p>"
  }
 },
 "MCQ-08": {
  "answer": "A",
  "page": 7,
  "why": "<p>A cone of fixed solid angle has area <i>r<sup>2</sup>ΔΩ</i>. Multiplying this by intensity proportional to <i>1/r<sup>2</sup></i> yields constant power in a lossless region.</p>",
  "other": {
   "B": "<p>A passive detector measures arriving energy and does not replenish a propagating wave. Energy conservation is explained by geometry, not detector creation.</p>",
   "C": "<p>In a stationary vacuum, the wavelength is fixed by frequency and does not grow with propagation radius. Spherical wavefront area grows instead.</p>",
   "D": "<p>The field amplitude falls as <i>1/r</i>, so it is not constant. Constant field over expanding area would imply increasing transmitted power.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 7,
  "why": "<p>The radiated field of an ideal short dipole is proportional to <span class=\"fl-inline\">\\sin\\vartheta</span>, where <span class=\"fl-inline\">\\vartheta</span> is measured from the dipole axis. Squaring and normalizing to the equatorial maximum gives</p><span class=\"fl-display\">I(30^\\circ)=I_{\\max}\\sin^2(30^\\circ)</span><span class=\"fl-display\">=(12.0\\ \\mathrm{W/m^2})(1/2)^2=3.00\\ \\mathrm{W/m^2}.</span><p>The same radius is used in both directions, so the distance factor cancels.</p>",
  "other": {
   "B": "<p>This uses the field-amplitude factor <i>sin30°=1/2</i> directly on intensity. Intensity requires the square of that factor.</p>",
   "C": "<p>A value of <i>9.00</i> corresponds to a factor <i>3/4</i>, not <i>sin<sup>2</sup> 30°</i>. It may come from confusing complementary angles.</p>",
   "D": "<p>This is close to multiplying by <i>cos30°</i>, but the dipole intensity law uses <i>sin<sup>2</sup>ϑ</i> when <i>ϑ</i> is measured from the dipole axis.</p>"
  }
 },
 "MCQ-10": {
  "answer": "C",
  "page": 7,
  "why": "<p>Destructive interference reduces flux in one region and constructive interference enhances it elsewhere. Global accounting can also include changed work on source currents and mutual coupling.</p>",
  "other": {
   "A": "<p>Waves are not independent labeled energy streams after superposition. The energy flux belongs to the total field, and a local negative cross term does not permanently consume half of each wave.</p>",
   "B": "<p>Conservation does not fail at a null. A complete spatial and source-power accounting preserves energy while redistributing directional flux.</p>",
   "D": "<p>An ordinary detector at a null receives little energy; it does not indefinitely store the difference between separate-source and combined intensities.</p>"
  }
 },
 "MCQ-11": {
  "answer": "C",
  "page": 8,
  "why": "<p>At a fixed point, the phase changes by <span class=\"fl-inline\">\\omega\\Delta t</span> in a time <span class=\"fl-inline\">\\Delta t</span>. The smallest positive time for a complete cycle satisfies</p><span class=\"fl-display\">\\omega T=2\\pi,\\qquad T=\\frac{2\\pi}{\\omega}.</span><p>For example, <span class=\"fl-inline\">\\omega=10\\pi\\,\\mathrm{rad/s}</span> corresponds to <span class=\"fl-inline\">5</span> full cycles per second and a period of <span class=\"fl-inline\">0.20\\,\\mathrm s</span>.</p>",
  "other": {
   "A": "<p>This has units of inverse time rather than time because <i>ω</i> already has units of radians per second. It also reverses the intended ratio.</p>",
   "B": "<p>Substitution would give <span class=\"fl-inline\">\\omega T=1/(2\\pi)</span> radians. A complete cycle requires <span class=\"fl-inline\">2\\pi</span> radians.</p>",
   "D": "<p>A square-root relation is not part of the definition of angular frequency. It also gives dimensions inconsistent with a period.</p>"
  }
 },
 "MCQ-12": {
  "answer": "D",
  "page": 8,
  "why": "<p>In vacuum the field travels one wavelength during one period. Convert megahertz to cycles per second, then use <span class=\"fl-inline\">\\lambda=c/\\nu</span>.</p><span class=\"fl-display\">\\lambda=\\frac{3.00\\times10^8\\ \\mathrm{m/s}}{75.0\\times10^6\\ \\mathrm{s^{-1}}}</span><span class=\"fl-display\">=4.00\\ \\mathrm m.</span><p>Halving the frequency at the same propagation speed would double the wavelength.</p>",
  "other": {
   "A": "<p><i>0.250 m</i> corresponds to roughly <i>1.20 GHz</i>, not <i>75.0 MHz</i>, in vacuum.</p>",
   "B": "<p>A <i>1.00 m</i> wavelength corresponds to about <i>300 MHz</i>, four times the specified frequency.</p>",
   "C": "<p>A <i>2.00 m</i> wavelength corresponds to <i>150 MHz</i>, twice the specified frequency.</p>"
  }
 },
 "MCQ-13": {
  "answer": "C",
  "page": 8,
  "why": "<p>Freeze the time and move a distance <span class=\"fl-inline\">\\lambda</span> along the wave. The phase of a traveling sinusoid changes in magnitude by one full cycle.</p><span class=\"fl-display\">k\\lambda=2\\pi,\\qquad k=\\frac{2\\pi}{\\lambda}.</span><p>For instance, crests spaced <span class=\"fl-inline\">0.50\\,\\mathrm m</span> apart give <span class=\"fl-inline\">k=4\\pi\\,\\mathrm{rad/m}</span>. Dividing <span class=\"fl-inline\">k</span> by <span class=\"fl-inline\">2\\pi</span> gives cycles per meter.</p>",
  "other": {
   "A": "<p>This has units of length, not inverse length. It is the reciprocal form of the correct relationship rearranged incorrectly.</p>",
   "B": "<p><i>1/ω</i> has units of time, so it cannot be a spatial wave number. It is related to period only after a <i>2π</i> factor.</p>",
   "D": "<p><i>cλ</i> has units of area per time, not radians per metre. It does not describe spatial phase rate.</p>"
  }
 },
 "MCQ-14": {
  "answer": "D",
  "page": 8,
  "why": "<p>Follow one crest by requiring its phase to remain constant as time advances. The changes in time and position then obey</p><span class=\"fl-display\">\\omega\\Delta t-k\\Delta x=0,</span><span class=\"fl-display\">\\frac{\\Delta x}{\\Delta t}=\\frac{\\omega}{k}&gt;0.</span><p>The crest moves toward increasing <span class=\"fl-inline\">x</span>. Reversing the sign of the spatial term reverses the direction of travel.</p>",
  "other": {
   "A": "<p>The explicit linked time and position dependence is a signature of propagation. A fixed phase has nonzero velocity <i>ω/k</i>.</p>",
   "B": "<p>Negative-<i>x</i> propagation corresponds to a phase such as <i>ω t+kx</i> under the same positive <i>ω,k</i> convention.</p>",
   "C": "<p>One cosine with this phase represents one traveling direction, not an equal superposition of oppositely directed waves. A standing wave requires both.</p>"
  }
 },
 "MCQ-15": {
  "answer": "B",
  "page": 9,
  "why": "<p>A useful far-zone decision checks that radiative <i>1/r</i> terms dominate and that source extent produces acceptably small wavefront-curvature error, often involving both <i>λ</i> and <i>D<sup>2</sup>/λ</i>.</p>",
  "other": {
   "A": "<p>Merely exceeding the physical size does not guarantee suppression of reactive terms or sufficiently flat phase across the aperture.</p>",
   "C": "<p>Half a wavelength is generally too close for a radiation-only approximation, and it ignores the dimensions of an extended source.</p>",
   "D": "<p>Detector area does not establish far-zone propagation. In fact, a large detector can average over angular phase variation and reduce fringe contrast.</p>"
  }
 },
 "MCQ-16": {
  "answer": "C",
  "page": 9,
  "why": "<p>In vacuum the crest speed is <span class=\"fl-inline\">c=\\lambda\\nu</span>. Doubling the number of cycles per second halves the distance between successive crests.</p><span class=\"fl-display\">\\lambda'=\\frac{c}{2\\nu}=\\frac{\\lambda}{2},</span><span class=\"fl-display\">k'=\\frac{2\\pi}{\\lambda'}=2k.</span><p>The temporal and spatial phase rates both double, so their ratio <span class=\"fl-inline\">\\omega/k</span> still equals the vacuum wave speed.</p>",
  "other": {
   "A": "<p>This reverses both consequences of <i>λν=c</i> and <i>k=2π/λ</i>. Higher frequency in fixed-speed vacuum means shorter, not longer, wavelength.</p>",
   "B": "<p>Wavelength cannot remain unchanged when frequency doubles at fixed speed. The doubled wave number part is right but the wavelength statement is not.</p>",
   "D": "<p>Wavelength does halve, but wave number is inversely proportional to wavelength and therefore doubles rather than remaining unchanged.</p>"
  }
 },
 "MCQ-17": {
  "answer": "D",
  "page": 9,
  "why": "<p>The phase advances by a full turn per wavelength. Express the extra path as a fraction of a cycle and convert to radians.</p><span class=\"fl-display\">|\\Delta\\phi|=\\frac{2\\pi}{\\lambda}\\frac{\\lambda}{4}=\\frac\\pi2.</span><p>For the <span class=\"fl-inline\">e^{i(\\omega t-kr)}</span> convention the longer path lags by this angle.</p>",
  "other": {
   "A": "<p>A phase of <i>2π</i> corresponds to one full wavelength and is equivalent to zero phase modulo a cycle.</p>",
   "B": "<p>This treats the full cycle as <i>π</i> rather than <i>2π</i>, losing a factor of two.</p>",
   "C": "<p>A phase of <i>π</i> corresponds to a half-wavelength path difference, not a quarter wavelength.</p>"
  }
 },
 "MCQ-18": {
  "answer": "D",
  "page": 9,
  "why": "<p>At the detector the two electric-field amplitudes point along the same axis and reach their maxima together. The combined peak field is <span class=\"fl-inline\">2E_1</span>, so</p><span class=\"fl-display\">\\frac{I}{I_1}=\\frac{|E_1+E_1|^2}{|E_1|^2}=4.</span><p>The extra <span class=\"fl-inline\">2I_1</span> beyond the sum of individual intensities is the positive interference term at this point.</p>",
  "other": {
   "A": "<p>One-source intensity would require a resultant amplitude equal to one field. Two equal in-phase fields have twice that amplitude.</p>",
   "B": "<p>This adds the separate intensities and discards the coherent cross term. Direct power addition applies when the average cross term vanishes, not when phases match.</p>",
   "C": "<p>Eight would require an amplitude ratio <i>√(8)</i>, not the factor of two produced by two equal aligned phasors.</p>"
  }
 },
 "MCQ-19": {
  "answer": "B",
  "page": 10,
  "why": "<p>Use one field as the phase reference. A quarter-cycle delay makes the second phasor perpendicular to the first in the complex plane, even with the same physical polarization.</p><span class=\"fl-display\">I=I_1|1+i|^2=I_1(1^2+1^2)=2I_1.</span><p>The cross term vanishes because <span class=\"fl-inline\">\\cos(\\pi/2)=0</span>. This value can occur for perfectly coherent waves at a fixed phase difference.</p>",
  "other": {
   "A": "<p>A null occurs at phase difference <i>π</i>, where equal phasors oppose, not at the quarter-cycle difference <i>π/2</i>.</p>",
   "C": "<p>The resultant amplitude is <i>√(2)</i> times one field, so its intensity is twice, not equal to, one-source intensity.</p>",
   "D": "<p>Four times one-source intensity is the in-phase value. Perpendicular phasors at <i>π/2</i> do not make amplitude <i>2E<sub>1</sub></i>.</p>"
  }
 },
 "MCQ-20": {
  "answer": "A",
  "page": 10,
  "why": "<p>Broadside is perpendicular to the line joining the sources. Equal propagation distances then leave the zero feed phase difference unchanged. For matching polarizations the fields add to <span class=\"fl-inline\">2E_1</span>, so</p><span class=\"fl-display\">\\frac I{I_1}=\\left|\\frac{2E_1}{E_1}\\right|^2=4.</span><p>The normalization uses the intensity of one source operating alone.</p>",
  "other": {
   "B": "<p>Broadside path lengths are equal, so in-phase transmitters do not acquire the half-cycle difference needed for cancellation.</p>",
   "C": "<p>A normalized value of two occurs for a <i>π/2</i> arrival phase or incoherent power addition, neither of which applies at broadside here.</p>",
   "D": "<p>One-source intensity would mean partial cancellation. The two equal broadside contributions instead align completely.</p>"
  }
 },
 "MCQ-21": {
  "answer": "A",
  "page": 10,
  "why": "<p>At endfire the line of sight runs along the pair. The path difference has magnitude <span class=\"fl-inline\">d=\\lambda/2</span>, giving a phase lag of <span class=\"fl-inline\">\\pi</span>. Equal parallel fields therefore cancel.</p><span class=\"fl-display\">\\frac I{I_1}=|1+e^{i\\pi}|^2=0.</span><p>Here the zero is caused by the pair's relative phase. Each radiator contributes a nonzero field when driven separately.</p>",
  "other": {
   "B": "<p>Two is the quarter-cycle benchmark, but endfire path difference is <i>λ/2</i>, not <i>λ/4</i>.</p>",
   "C": "<p>A ratio of one would require <span class=\"fl-inline\">\\cos\\Delta\\phi=-1/2</span>. The half-wavelength path difference gives <span class=\"fl-inline\">\\cos\\Delta\\phi=-1</span>.</p>",
   "D": "<p>Four is the broadside maximum. Endfire adds a half-wavelength path difference for a half-wave-spaced pair.</p>"
  }
 },
 "MCQ-22": {
  "answer": "B",
  "page": 11,
  "why": "<p>Project the separation onto the observation direction. The angle is measured from broadside, so</p><span class=\"fl-display\">|\\Delta r|\\approx d\\sin30^\\circ=\\frac\\lambda2\\frac12=\\frac\\lambda4.</span><p>The corresponding phase lag is a quarter turn. This projection assumes the rays to the detector are nearly parallel.</p>",
  "other": {
   "A": "<p>This would be the endfire path difference, where <i>sinθ=1</i>, not the value at <i>30°</i>.</p>",
   "C": "<p>A full wavelength exceeds the physical spacing of <i>λ/2</i>, so it cannot be the projected path difference.</p>",
   "D": "<p>The projected separation cannot exceed the actual separation, making <i>2λ</i> geometrically impossible here.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 11,
  "why": "<p>Broadside propagation contributes zero relative phase. A feed difference <i>π</i> leaves equal fields opposite, converting the in-phase maximum into an ideal null.</p>",
  "other": {
   "A": "<p>Changing intrinsic phase by <i>π</i> reverses the broadside phasors. The original maximum therefore cannot remain unchanged.</p>",
   "C": "<p>Feed phase changes relative timing of source oscillations; it does not change the vacuum wavelength, which is set by frequency.</p>",
   "D": "<p>Each element continues to radiate. Their fields cancel only in selected directions after superposition; neither individual field becomes zero everywhere.</p>"
  }
 },
 "MCQ-24": {
  "answer": "D",
  "page": 11,
  "why": "<p>Equal fields align when their relative phase is an integer multiple of <span class=\"fl-inline\">2\\pi</span>. Select the zero-order maximum at the requested angle.</p><span class=\"fl-display\">0=\\alpha+kd\\sin\\theta_0,</span><span class=\"fl-display\">\\alpha=-kd\\sin\\theta_0\\pmod{2\\pi}.</span><p>The feed phase cancels the path contribution at <span class=\"fl-inline\">\\theta_0</span>. Setting <span class=\"fl-inline\">\\theta_0=0</span> recovers the in-phase broadside maximum.</p>",
  "other": {
   "A": "<p>The projected path difference for an angle from broadside uses <i>sinθ<sub>0</sub></i>, not <i>cosθ<sub>0</sub></i>, under the declared geometry.</p>",
   "B": "<p>This doubles rather than cancels the propagation phase, so it generally steers away from the requested zero-order maximum.</p>",
   "C": "<p>The ratio <i>k/d</i> has units of inverse square length rather than a dimensionless phase, so this option fails dimensional analysis.</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 11,
  "why": "<p>Use <span class=\"fl-inline\">\\Delta\\phi=\\alpha+kd\\sin\\theta</span>. With <span class=\"fl-inline\">d=\\lambda/4</span> the path contributions at the two ends are <span class=\"fl-inline\">\\pm\\pi/2</span>. Choosing <span class=\"fl-inline\">\\alpha=-\\pi/2</span> gives</p><span class=\"fl-display\">\\Delta\\phi(+90^\\circ)=0,</span><span class=\"fl-display\">\\Delta\\phi(-90^\\circ)=-\\pi.</span><p>Equal parallel fields then add at one end and cancel at the other. Reversing the feed phase exchanges the two directions.</p>",
  "other": {
   "A": "<p>A quarter-cycle feed phase breaks the symmetry between opposite endfire directions. The propagation phase changes sign between them.</p>",
   "B": "<p>No principle fixes the opposite direction at one-source intensity. The relative phase can reach <i>π</i>, producing complete cancellation for equal amplitudes.</p>",
   "C": "<p>A normalized value of three is possible for some phase, but it is not imposed by quarter-wave endfire phasing.</p>"
  }
 },
 "MCQ-26": {
  "answer": "B",
  "page": 12,
  "why": "<p>Starting at broadside, the first cancellation occurs when the two arriving fields oppose each other. The path difference has reached half a wavelength.</p><span class=\"fl-display\">d\\sin\\theta_{\\rm null}=\\frac{\\lambda}{2},</span><span class=\"fl-display\">\\sin\\theta_{\\rm null}=\\frac{\\lambda}{2(10\\lambda)}=\\frac1{20}.</span><p>This is about <span class=\"fl-inline\">2.87^\\circ</span> from broadside. An equal null occurs on the opposite side.</p>",
  "other": {
   "A": "<p>This condition gives a path difference of one wavelength and therefore another maximum, not the first null.</p>",
   "C": "<p>This gives a two-wavelength path difference, which is constructive because it corresponds to <i>4π</i> phase.</p>",
   "D": "<p>This is half the correct sine value and would create only a quarter-wavelength path difference, giving <i>π/2</i> phase rather than a null.</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 12,
  "why": "<p>At the specified detector, each field contributes the same complex amplitude. The six phasors add to <span class=\"fl-inline\">6E_1</span>, so the normalized intensity is</p><span class=\"fl-display\">\\frac{I}{I_1}=\\left|\\frac{6E_1}{E_1}\\right|^2=36.</span><p>This comparison holds each contribution fixed and normalizes to a single field. Randomly wandering phases would instead give a mean ratio of six.</p>",
  "other": {
   "B": "<p>Twelve is neither the coherent intensity factor nor the incoherent sum. It likely mixes doubling with the number of sources.</p>",
   "C": "<p>Six is the intensity expected when cross terms average away for six equal mutually incoherent sources, not for exact phase alignment.</p>",
   "D": "<p>Two hundred sixteen is <i>6<sup>3</sup></i>. Intensity is the square, not the cube, of the field-amplitude ratio.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 12,
  "why": "<p>In a uniformly spaced array, neighboring elements can arrive in phase even when the path difference is a nonzero integer number of wavelengths. With in-phase feeds this occurs at</p><span class=\"fl-display\">d\\sin\\theta=m\\lambda.</span><p>An additional visible order with <span class=\"fl-inline\">m\\ne0</span> produces another full array-factor maximum, called a grating lobe. The individual element pattern can suppress it in the measured radiation.</p>",
  "other": {
   "A": "<p>Reactive near fields are source-bound terms and are not what array theory calls grating lobes.</p>",
   "C": "<p>A dipole-axis null belongs to the element factor and is a minimum, whereas a grating lobe is an additional array maximum.</p>",
   "D": "<p>Detector saturation is an instrumentation artifact. A grating lobe is predicted by the phase geometry even with an ideal linear detector.</p>"
  }
 },
 "MCQ-29": {
  "answer": "B",
  "page": 13,
  "why": "<p>The projected path difference of adjacent elements is <span class=\"fl-inline\">d\\sin\\theta</span> with <span class=\"fl-inline\">\\theta</span> measured from broadside. For the first positive grating order,</p><span class=\"fl-display\">2\\lambda\\sin\\theta=\\lambda,\\qquad\\sin\\theta=\\tfrac12.</span><p>The positive angle is <span class=\"fl-inline\">30^\\circ</span>. A matching order occurs at <span class=\"fl-inline\">-30^\\circ</span> with the opposite signed path difference.</p>",
  "other": {
   "A": "<p>At <i>15°</i>, the adjacent path is <i>2λsin15°≈0.518λ</i>, not one wavelength.</p>",
   "C": "<p>At <i>60°</i>, the path difference is about <i>1.732λ</i>, which is not one whole wavelength.</p>",
   "D": "<p>At <i>45°</i>, the path difference is <i>√(2)λ</i>, not an integer wavelength.</p>"
  }
 },
 "MCQ-30": {
  "answer": "C",
  "page": 13,
  "why": "<p>The element factor supplies one radiator's directional amplitude and polarization; multiplying it by the array factor gives the ideal total field pattern.</p>",
  "other": {
   "A": "<p>Distance provides common geometric falloff, but it does not describe the individual directional nulls and maxima of an element.</p>",
   "B": "<p>Detector resistance affects received output calibration but does not replace the source element pattern in the radiated field.</p>",
   "D": "<p>Period sets wave scale through frequency, but squaring it is not a directional pattern factor.</p>"
  }
 },
 "MCQ-31": {
  "answer": "A",
  "page": 13,
  "why": "<p>Choose the first phasor as the reference. Factor the mean phase out of the sum.</p><span class=\"fl-display\">A(1+e^{i\\Delta\\phi})=2Ae^{i\\Delta\\phi/2}\\cos(\\Delta\\phi/2).</span><p>The exponential has unit magnitude, so the resultant amplitude is <span class=\"fl-inline\">2A|\\cos(\\Delta\\phi/2)|</span>. A negative cosine changes the phase by <span class=\"fl-inline\">\\pi</span> while the reported amplitude stays nonnegative.</p>",
  "other": {
   "B": "<p>The half-angle is required by the cosine addition identity. Using <i>cosΔφ</i> would incorrectly predict zero amplitude at <i>π/2</i>.</p>",
   "C": "<p>This has the wrong trigonometric function and lacks the factor of two. It would predict zero for in-phase fields.</p>",
   "D": "<p>Phase is periodic, so no physically correct amplitude can grow linearly without bound as <i>Δφ</i> increases.</p>"
  }
 },
 "MCQ-32": {
  "answer": "A",
  "page": 13,
  "why": "<p>Let <span class=\"fl-inline\">Z=A_1e^{i\\phi_1}+A_2e^{i\\phi_2}</span>. In <span class=\"fl-inline\">ZZ^*</span>, the diagonal products give <span class=\"fl-inline\">A_1^2+A_2^2</span>. The other terms have opposite phases <span class=\"fl-inline\">\\pm\\Delta\\phi</span>, where <span class=\"fl-inline\">\\Delta\\phi=\\phi_2-\\phi_1</span>. Adding that conjugate pair gives the interference term.</p><span class=\"fl-display\">|Z|^2=A_1^2+A_2^2+2A_1A_2\\cos\\Delta\\phi.</span>",
  "other": {
   "B": "<p>The magnitude squared involves the cosine of phase difference, not a lone sine product, and must include both self terms.</p>",
   "C": "<p>This omits the cross term. It applies only when the cosine term is zero or averages away.</p>",
   "D": "<p><i>(A<sub>1</sub>-A<sub>2</sub>)<sup>2</sup></i> is only the minimum case when the phasors oppose by <i>π</i>, not the result for every phase.</p>"
  }
 },
 "MCQ-33": {
  "answer": "D",
  "page": 14,
  "why": "<p>Resolve both phasors along their angle bisector. Each contributes <span class=\"fl-inline\">A\\cos60^\\circ=A/2</span> along the bisector, and their transverse parts cancel.</p><span class=\"fl-display\">A_R=2A\\cos60^\\circ=A.</span><p>The squared-magnitude formula confirms this result since <span class=\"fl-inline\">\\cos120^\\circ=-1/2</span>.</p>",
  "other": {
   "A": "<p><i>2A</i> occurs only when the phasors align at zero phase difference modulo <i>360°</i>.</p>",
   "B": "<p>Zero resultant requires a <i>180°</i> difference for equal amplitudes, not <i>120°</i>.</p>",
   "C": "<p><i>√(2)A</i> is the resultant at <i>90°</i>, where the phasors are perpendicular.</p>"
  }
 },
 "MCQ-34": {
  "answer": "A",
  "page": 14,
  "why": "<p>With nonnegative magnitudes <span class=\"fl-inline\">5</span> and <span class=\"fl-inline\">3</span>, the cross term is most negative at relative phase <span class=\"fl-inline\">\\pi</span>. The smallest squared amplitude becomes</p><span class=\"fl-display\">A_{\\min}^2=5^2+3^2-2(5)(3)=4.</span><p>Taking the positive square root gives <span class=\"fl-inline\">2</span>, the difference of the field magnitudes. Unequal phasors cannot cancel completely.</p>",
  "other": {
   "B": "<p>A residual of one would correspond to amplitudes differing by one, such as five and four, not five and three.</p>",
   "C": "<p>Eight is the maximum resultant amplitude when the phasors align, not the minimum.</p>",
   "D": "<p>Unequal phasors cannot cancel completely. The longer phasor leaves a residual even when they point in opposite directions.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 14,
  "why": "<p>Equal magnitudes pointing oppositely cancel when the fields share frequency, spatial mode, and polarization at the detector. Those overlap conditions are part of a true field null.</p>",
  "other": {
   "B": "<p>A <i>π/2</i> difference makes equal phasors perpendicular and gives a nonzero resultant <i>√(2)A</i>, not cancellation.</p>",
   "C": "<p>Zero phase aligns rather than opposes fields, and unequal amplitudes cannot cancel in any event.</p>",
   "D": "<p>Rapid random phase removes a stable cross term and leaves summed average intensities; it does not create a persistent zero.</p>"
  }
 },
 "MCQ-36": {
  "answer": "D",
  "page": 14,
  "why": "<p>Divide the total field by the first field. The remaining phasor sum is <span class=\"fl-inline\">1+e^{i\\Delta\\phi}</span>. Multiplying by its conjugate gives</p><span class=\"fl-display\">\\frac I{I_1}=|1+e^{i\\Delta\\phi}|^2=2+2\\cos\\Delta\\phi.</span><p>The result ranges from zero for opposite phases to four for aligned phases. At a quarter turn the cross term vanishes, leaving two.</p>",
  "other": {
   "A": "<p>This omits the two self-intensity terms and can become negative, which is impossible for measured average intensity.</p>",
   "B": "<p>This expression has the wrong phase dependence and gives <i>2I<sub>1</sub></i> rather than <i>4I<sub>1</sub></i> at zero phase.</p>",
   "C": "<p>It predicts a null for in-phase fields and a maximum at <i>π/2</i>, reversing the correct benchmarks.</p>"
  }
 },
 "MCQ-37": {
  "answer": "C",
  "page": 15,
  "why": "<p>The propagation path difference is the projection of the separation onto the viewing direction. In units of wavelength it is</p><span class=\"fl-display\">\\frac{\\Delta r}{\\lambda}=\\frac d\\lambda\\sin\\theta=(1.60)(0.625)=1.</span><p>The relative phase is a full turn. The arriving phasors align, giving <span class=\"fl-inline\">I/I_1=|1+e^{2\\pi i}|^2=4</span>. The same alignment occurs at broadside even though the path difference there is zero.</p>",
  "other": {
   "A": "<p>A null requires an odd half-wavelength path difference. Here the computed path difference is one complete wavelength, so the arrivals are equivalent in phase.</p>",
   "B": "<p>A normalized value of two occurs when the cross term is zero. Here it reaches its maximum positive value.</p>",
   "D": "<p>A ratio of one would require <span class=\"fl-inline\">2+2\\cos\\Delta\\phi=1</span>, so <span class=\"fl-inline\">\\cos\\Delta\\phi=-1/2</span>. The actual phase gives a cosine of one.</p>"
  }
 },
 "MCQ-38": {
  "answer": "C",
  "page": 15,
  "why": "<p>A phasor encodes amplitude and phase compactly. Multiplication by the common <i>e<sup>iω t</sup></i> and taking the real part recover the physical electric field.</p>",
  "other": {
   "A": "<p>Phasors incorporate phases after geometry has supplied them; they do not eliminate the need to calculate path differences.</p>",
   "B": "<p>Classical detectors record real fields or their physical consequences. The imaginary component is mathematical bookkeeping, not a separate measurable field.</p>",
   "D": "<p>A phasor is a field amplitude. Its squared magnitude, with appropriate constants and averaging, relates to intensity.</p>"
  }
 },
 "MCQ-39": {
  "answer": "A",
  "page": 15,
  "why": "<p>For fixed nonzero field magnitudes and matching polarization, the only phase-dependent factor in the cross term is <span class=\"fl-inline\">\\cos\\delta</span>. A uniform distribution gives</p><span class=\"fl-display\">\\langle\\cos\\delta\\rangle=\\frac1{2\\pi}\\int_0^{2\\pi}\\cos\\delta\\,d\\delta=0.</span><p>The detector retains the two separate mean intensities. Merely visiting every phase would be insufficient if some phases were favored.</p>",
  "other": {
   "B": "<p>Maximum negative cross term requires stable opposition. Random sampling includes positive and negative cosine values.</p>",
   "C": "<p>The two self terms remain, but the cross term itself does not become their sum.</p>",
   "D": "<p>Maximum positive cross term requires stable in-phase arrival, not a relative phase sampling every value.</p>"
  }
 },
 "MCQ-40": {
  "answer": "B",
  "page": 15,
  "why": "<p>Convert intensities to field magnitudes in common units. They are <span class=\"fl-inline\">3</span> and <span class=\"fl-inline\">2</span>, so the extrema are <span class=\"fl-inline\">(3+2)^2=25</span> and <span class=\"fl-inline\">(3-2)^2=1</span>.</p><span class=\"fl-display\">\\mathcal V=\\frac{I_{\\max}-I_{\\min}}{I_{\\max}+I_{\\min}}</span><span class=\"fl-display\">=\\frac{25-1}{25+1}=\\frac{12}{13}.</span><p>The minimum is positive even for full coherence because one field is stronger.</p>",
  "other": {
   "A": "<p>This is <span class=\"fl-inline\">(9-4)/(9+4)</span>, the imbalance between separate beams. The visibility instead uses the extrema measured with both beams present.</p>",
   "C": "<p>Unit visibility requires equal individual intensities and a zero minimum. The unequal amplitudes here leave a residual.</p>",
   "D": "<p>The phase scan gives a peak-to-valley difference of <span class=\"fl-inline\">24</span> and an extrema sum of <span class=\"fl-inline\">26</span>. Their ratio exceeds three quarters.</p>"
  }
 },
 "MCQ-41": {
  "answer": "D",
  "page": 16,
  "why": "<p>Coherence concerns phase stability across measurements. A phase scan would distinguish a stable coherent cosine variation from an averaged absence of fringes.</p>",
  "other": {
   "A": "<p>Coherent sources can have a zero cross term at <i>Δφ=π/2</i> because the cosine is zero. Incoherence is not the only cause.</p>",
   "B": "<p>Orthogonal polarization also removes a scalar cross term, but the stated phase alone already explains the result; polarization cannot be inferred.</p>",
   "C": "<p>Both sources can radiate normally. Their two self-intensity contributions remain even though this particular cross term is zero.</p>"
  }
 },
 "MCQ-42": {
  "answer": "D",
  "page": 16,
  "why": "<p>For matched polarizations the cross term in the time-averaged signal contains the average of the cosine of the relative phase.</p><span class=\"fl-display\">\\langle I\\rangle=I_1+I_2+2\\sqrt{I_1I_2}\\,\\langle\\cos\\Delta\\phi\\rangle.</span><p>If the phase drifts through many cycles during one exposure, this term can average away. A shared source reference helps fix the relative drive phase so stable path differences produce reproducible fringes.</p>",
  "other": {
   "A": "<p>Unrelated free-running oscillators generally drift in relative phase, washing out a stable time-averaged pattern.</p>",
   "B": "<p>Reactive near fields complicate the geometry and do not by themselves stabilize source phase.</p>",
   "C": "<p>Saturation distorts the detector response and can flatten maxima; it is an error source rather than a coherence method.</p>"
  }
 },
 "MCQ-43": {
  "answer": "B",
  "page": 16,
  "why": "<p>Operating each source alone directly measures the two received amplitudes through the square roots of their intensities. Unequal single-source readings diagnose amplitude mismatch.</p>",
  "other": {
   "A": "<p>Unrecorded range changes mix amplitude and phase effects, making diagnosis less rather than more reliable.</p>",
   "C": "<p>Radians and degrees are both valid when used consistently. Arbitrarily replacing one with the other creates errors and does not test hardware.</p>",
   "D": "<p>Increasing spacing does not guarantee removal of reflections and may add lobes; it is not a direct amplitude-balance measurement.</p>"
  }
 },
 "MCQ-44": {
  "answer": "A",
  "page": 17,
  "why": "<p>The interference term contains a dot product of polarization vectors. Orthogonality makes that overlap zero in the ideal power sum.</p>",
  "other": {
   "B": "<p>Polarization orientation does not change the vacuum propagation speed.</p>",
   "C": "<p>Orthogonal polarizations can have the same frequency. Frequency equality does not ensure a nonzero vector overlap.</p>",
   "D": "<p>Each wave can have a substantial electric field. It is their cross term, not their self-intensity, that vanishes.</p>"
  }
 },
 "MCQ-45": {
  "answer": "A",
  "page": 17,
  "why": "<p>When range is too short compared with an aperture scale such as <i>2D<sup>2</sup>/λ</i>, source-to-detector rays are not adequately parallel and phase curvature matters.</p>",
  "other": {
   "B": "<p>Detector bandwidth affects temporal averaging and coherence but does not directly create geometric wavefront curvature.</p>",
   "C": "<p>A shared oscillator improves phase stability and has no adverse effect on the parallel-ray approximation.</p>",
   "D": "<p>Peak and rms conventions change numerical amplitude factors, not propagation geometry.</p>"
  }
 },
 "MCQ-46": {
  "answer": "D",
  "page": 17,
  "why": "<p>In-phase field components add linearly, so <i>6.0+6.0=12.0 V m<sup>−1</sup></i>. The corresponding intensity would be four times one-source intensity.</p>",
  "other": {
   "A": "<p>Thirty-six is <i>6<sup>2</sup></i> with inappropriate field units. Squaring amplitude relates to intensity, not combined peak field.</p>",
   "B": "<p><i>8.49=6√(2)</i> is the resultant of perpendicular phasors or a peak-rms conversion used in the wrong place.</p>",
   "C": "<p>This ignores the second aligned field and would equal only one source's amplitude.</p>"
  }
 },
 "MCQ-47": {
  "answer": "D",
  "page": 17,
  "why": "<p>Wider spacing can narrow a feature around broadside while also admitting many lobes and nulls across the visible sector.</p>",
  "other": {
   "A": "<p>Large spacing creates repeated integer-cycle path conditions, so excluding other maxima is precisely the error to avoid.</p>",
   "B": "<p>Increasing spacing makes phase vary more rapidly with direction and generally creates structure rather than isotropy.</p>",
   "C": "<p>The propagation phase is <i>kdsinθ</i>; larger <i>d</i> increases its angular sensitivity.</p>"
  }
 },
 "MCQ-48": {
  "answer": "B",
  "page": 18,
  "why": "<p>Monochromatic interference depends on phase modulo <i>2π</i>. Adding one complete cycle leaves every cosine and squared magnitude unchanged.</p>",
  "other": {
   "A": "<p>A full <i>2π</i> phase advance returns a sinusoid and phasor to the same physical state, so maxima do not become nulls.</p>",
   "C": "<p>Wavelength is set by propagation speed and frequency, neither of which changes when a phase label is advanced by one cycle.</p>",
   "D": "<p>Coherence describes phase stability, not whether the chosen phase representative lies inside one particular <i>2π</i> interval.</p>"
  }
 },
 "MCQ-49": {
  "answer": "C",
  "page": 18,
  "why": "<p>Geometry and feed settings determine arrival phases; phasors then add the fields; squaring the resultant gives the detector's intensity response.</p>",
  "other": {
   "A": "<p>Coherent intensities cannot generally be added first, and taking a square root afterward cannot reconstruct the missing signed cross term.</p>",
   "B": "<p>Detector power is a consequence of field combination, not the appropriate starting point for inferring arbitrary source phase.</p>",
   "D": "<p>Phases are not squared to form path, and adding distances without signs loses the relative propagation information.</p>"
  }
 },
 "MCQ-50": {
  "answer": "C",
  "page": 18,
  "why": "<p>A reproducible fringe curve whose phase translates as the controlled source phase changes demonstrates a stable phase relationship and the expected coherent cross term.</p>",
  "other": {
   "A": "<p>Equal rated powers do not guarantee equal received fields, common polarization, frequency equality, or phase locking.</p>",
   "B": "<p>A single low reading could result from amplitude loss, an element null, detector error, or chance geometry; it does not establish coherence.</p>",
   "D": "<p>Position-independent output suggests no resolved fringe or detector insensitivity, not strong evidence of stable coherence.</p>"
  }
 },
 "FRQ-01": {
  "page": 22,
  "why": "<p><b>(a)</b> The propagation delay is</p><span class=\"fl-display\">\\Delta t=\\frac rc=\\frac{600}{3.00\\times10^8}=2.00\\times10^{-6}\\,\\mathrm{s}.</span><p>Therefore a measurement at time <i>t</i> samples source acceleration at <i>t<sub>r</sub>=t-2.00 μ s</i>, within the fixed-source-distance approximation.</p><p><b>(b)</b> At one observation time, the field at each radius depends on <i>a(t-r/c)</i>. Larger <i>r</i> means an earlier sampled source time, so earlier features lie farther outward. Advancing time moves a feature to larger <i>r</i> at speed <i>c</i>, while its envelope weakens approximately as <i>1/r</i>. A snapshot is thus a spatially encoded, reversed-in-radius retarded history rather than an instantaneous copy.</p><p><b>(c)</b> With direction fixed, <i>E ∝ 1/r</i>. Hence <i>E<sub>600</sub>/E<sub>300</sub>=300/600=1/2</i>. Since <i>I ∝ E<sup>2</sup></i>, <i>I<sub>600</sub>/I<sub>300</sub>=1/4</i>. The angular factor is unchanged.</p><p><b>(d)</b> The approximation assumes a compact, slowly moving source so that one can use a nearly fixed distance and the nonrelativistic acceleration field. An extended source needs separate retarded distances and phases; relativistic motion needs the full Liénard-Wiechert angular factors. At insufficient range, induction and quasistatic terms and wavefront curvature also matter.</p>",
  "review": "<ul><li><b>3 points:</b> Correct <i>2.00 μ s</i> delay, retarded-time expression, and causal interpretation.</li><li><b>3 points:</b> Explains radius as a map of earlier source times and outward translation at <i>c</i>.</li><li><b>3 points:</b> Gives field ratio <i>1/2</i>, intensity ratio <i>1/4</i>, and distinguishes amplitude from intensity.</li><li><b>3 points:</b> States two valid limitations with a meaningful explanation of each.</li></ul><h4>Acceptable alternatives</h4><p>Using the exact value of <i>c</i> gives <i>2.001 μ s</i> and is fully acceptable. A spacetime light-cone description can replace the snapshot language. Valid limitations include finite source size, relativistic beaming, changing source-observer distance, near-field terms, material propagation, or detector not being in the far zone.</p><h4>Common errors</h4><p>Using <i>t+r/c</i> violates retardation. Applying <i>1/r<sup>2</sup></i> to field amplitude quarters the field instead of halving it. Saying only \"the formula is approximate\" without naming a failed assumption does not satisfy part (d).</p>"
 },
 "FRQ-02": {
  "page": 23,
  "why": "<p><b>(a)</b> Each time derivative brings down a factor of <span class=\"fl-inline\">\\omega</span>. The first derivative turns the cosine into a negative sine and the second gives a negative cosine.</p><span class=\"fl-display\">a(t)=-\\omega ^2x_0\\cos \\omega  t.</span><p>Use the acceleration at the retarded time <span class=\"fl-inline\">t-r/c</span>. Only the part transverse to the line of sight radiates toward the observer. Its magnitude supplies the projection factor <span class=\"fl-inline\">\\sin\\vartheta</span>, and spreading of the wave gives the field factor <span class=\"fl-inline\">1/r</span>. Up to a constant prefactor the field is</p><span class=\"fl-display\">E(r,t,\\vartheta)\\propto\\frac{\\omega ^2 x_0\\sin \\vartheta}r\\cos [\\omega(t-\\frac rc)+\\phi],</span><p>Here <span class=\"fl-inline\">\\phi</span> accommodates the sign of the charge, the minus sign in the acceleration and the orientation chosen for the polarization axis.</p><p><b>(b)</b> At <i>90°</i>, the field angular factor is <i>1</i>; at <i>30°</i>, it is <i>1/2</i>. Thus <i>E<sub>90</sub>/E<sub>30</sub>=2</i>, and <i>I<sub>90</sub>/I<sub>30</sub>=2<sup>2</sup>=4</i>.</p><p><b>(c)</b> Since acceleration and radiation field amplitudes scale as <i>ω<sup>2</sup></i>, tripling <i>ω</i> multiplies field amplitude by <i>3<sup>2</sup>=9</i>. Intensity scales as field squared, so it increases by <i>9<sup>2</sup>=81</i>.</p><p><b>(d)</b> A real fixed-power drive need not maintain constant displacement amplitude. Antenna impedance, radiation resistance, matching, bandwidth, source size relative to wavelength, and mechanical or electrical losses change with frequency. The small-amplitude and nonrelativistic assumptions can also fail. The <i>81</i> factor compares prescribed motions, not equal input powers.</p>",
  "review": "<ul><li><b>3 points:</b> Correct acceleration and a retarded sinusoidal radiation field with <i>1/r</i> and <i>sinϑ</i>.</li><li><b>3 points:</b> Correct angular field ratio <i>2</i> and intensity ratio <i>4</i>.</li><li><b>3 points:</b> Correct frequency scaling factors <i>9</i> and <i>81</i>, with the field-before-intensity logic.</li><li><b>3 points:</b> Gives at least two concrete real-source qualifications and distinguishes fixed displacement from fixed power.</li></ul><h4>Acceptable alternatives</h4><p>The field may be written with an overall minus sign instead of phase <i>φ=π</i>. Ratios can be reported in the inverse order if labeled. A dipole-moment formulation <i>p=qx</i> is equivalent.</p><h4>Common errors</h4><p>Differentiating once gives velocity and loses a power of <i>ω</i>. Applying <i>sin<sup>2</sup>ϑ</i> to field rather than intensity gives the wrong angular ratio. Treating <i>81</i> as universal ignores source dynamics.</p>"
 },
 "FRQ-03": {
  "page": 24,
  "why": "<p><b>(a)</b> For a sinusoid,</p><span class=\"fl-display\">E_{\\mathrm{rms}}=\\frac{15.0}{\\sqrt2}=10.6\\,\\mathrm{V/m}.</span><p>The average intensity is</p><span class=\"fl-display\">\\begin{aligned} I&amp;=\\frac12 c\\epsilon_0 E_0^2\\\\ &amp;=\\frac12(2.9979\\times10^8)\\\\ &amp;\\quad{}\\times(8.854\\times10^{-12})(15.0)^2\\\\ &amp;=0.299\\,\\mathrm{W/m^2}.\\end{aligned}</span><p><b>(b)</b> Tripling range reduces peak field by three: <i>E<sub>0</sub>=5.00 V m<sup>−1</sup></i>. Intensity falls by nine: <i>I=0.0332 W m<sup>−2</sup></i>.</p><p><b>(c)</b> At <i>40.0 m</i>, the cone area is <i>r<sup>2</sup>ΔΩ=32.0 m<sup>2</sup></i>, so <i>P=0.299(32.0)=9.56 W</i>. At <i>120 m</i>, area is <i>288 m<sup>2</sup></i>, and <i>P=0.0332(288)=9.56 W</i>. Rounding differences are harmless.</p><p><b>(d)</b> Constructive interference raises the Poynting flux in selected directions but negative cross terms lower it elsewhere. Energy belongs to the total field. A global power balance also accounts for the work required to sustain source currents and any mutual coupling; a directional factor of four is not a claim that total power quadruples under every feeding constraint.</p>",
  "review": "<ul><li><b>3 points:</b> Correct rms conversion, Poynting-flux formula, units, and <i>0.299 W m<sup>−2</sup></i>.</li><li><b>3 points:</b> Correct <i>5.00 V m<sup>−1</sup></i> and <i>0.0332 W m<sup>−2</sup></i> with scaling rationale.</li><li><b>3 points:</b> Correct cone areas and equal powers near <i>9.56 W</i>.</li><li><b>3 points:</b> Coherent explanation of directional redistribution and global source-energy accounting.</li></ul><h4>Acceptable alternatives</h4><p>Using <i>E<sub>rms</sub><sup>2</sup>/Z<sub>0</sub></i> is equivalent. Values based on <i>c=3.00×10<sup>8</sup> m s<sup>−1</sup></i> earn full credit. A sphere-area argument may replace the cone calculation if the specified solid angle is correctly restored.</p><h4>Common errors</h4><p>Using the peak field in an rms formula without the factor <i>1/2</i> doubles intensity. Applying <i>1/r<sup>2</sup></i> to field makes the second intensity too small by another factor of nine. Treating the physical cone area as fixed defeats the solid-angle argument.</p>"
 },
 "FRQ-04": {
  "page": 24,
  "why": "<p><b>(a)</b> Reading the phase gives <i>ω=1.20×10<sup>9</sup> rad s<sup>−1</sup></i> and <i>k=4.00 rad m<sup>−1</sup></i>. Therefore</p><span class=\"fl-display\">\\nu=\\frac{\\omega}{2\\pi }=1.91\\times10^8\\,\\mathrm{Hz},\\quad  T=\\frac{2\\pi }{\\omega}=5.24\\,\\mathrm{ns}.</span><p><b>(b)</b> The wavelength is</p><span class=\"fl-display\">\\lambda =\\frac{2\\pi }k=1.571\\,\\mathrm{m},</span><p>and phase velocity is <i>ω/k=3.00×10<sup>8</sup> m s<sup>−1</sup></i>, matching vacuum <i>c</i> to the stated precision.</p><p><b>(c)</b> Holding <i>ω t-kx</i> constant gives <i>dx/dt=ω/k&gt;0</i>; the phase pattern travels in the positive <i>x</i> direction.</p><p><b>(d)</b> After <i>T/4</i>, every chosen crest has advanced</p><span class=\"fl-display\">v_{\\mathrm p}\\frac T4=\\frac{\\lambda}4=0.393\\,\\mathrm{m}</span><p>toward positive <i>x</i>. At a fixed location the phase has advanced by <i>π/2</i>. The profile retains its sinusoidal shape in this nondispersive model.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-1-29-04.svg\" width=\"720\" height=\"494\" alt=\"The solid curve starts at a crest at zero. The dashed profile, one quarter of a period later, has the same crest one quarter wavelength farther right.\"></button><figcaption>The crest advances <span class=\"fl-inline\">\\lambda/4=0.393\\,\\mathrm m</span>. At <span class=\"fl-inline\">x=0</span> the field falls from <span class=\"fl-inline\">E_0</span> to zero. A comparison at fixed position measures the oscillation in time.</figcaption></figure>",
  "review": "<ul><li><b>3 points:</b> Correctly extracts <i>ω,k</i> and calculates <i>ν,T</i> with units.</li><li><b>3 points:</b> Correct <i>λ</i>, <i>v<sub>p</sub></i>, and comparison to <i>c</i>.</li><li><b>3 points:</b> Uses a constant-phase argument to justify positive-<i>x</i> propagation.</li><li><b>3 points:</b> Gives quarter-period phase advance and crest displacement <i>λ/4</i> in the correct direction.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent values with more significant figures are valid. A graph description using <i>E(x,t+T/4)=E<sub>0</sub>sin(kx)</i> must handle signs consistently; tracking a labeled crest is the clearest test.</p><h4>Common errors</h4><p>Taking <i>ν=ω</i> confuses radians per second with cycles per second. Using <i>1/k</i> for wavelength loses <i>2π</i>. Inferring direction from the sign of field rather than constant phase is unreliable.</p>"
 },
 "FRQ-05": {
  "page": 25,
  "why": "<p><b>(a)</b> The phase velocity is</p><span class=\"fl-display\">v_{\\mathrm p}=\\frac{\\omega}k=2.00\\times10^8\\,\\mathrm{m/s}.</span><p>Also,</p><span class=\"fl-display\">\\nu=\\frac{9.00\\times10^8}{2\\pi }=1.43\\times10^8\\,\\mathrm{Hz},\\quad \\lambda =\\frac{2\\pi }{4.50}=1.40\\,\\mathrm{m}.</span><p>The consistency check <i>λν=v<sub>p</sub></i> succeeds.</p><p><b>(b)</b> Over <i>0.700 m</i>, spatial phase changes by <i>kΔ x=(4.50)(0.700)=3.15 rad</i>, approximately <i>180.5°</i>.</p><p><b>(c)</b> The relation <i>ω=ck</i> is the vacuum nondispersive relation. Material polarization changes the relationship between frequency and wave number. Here the given ratio is <i>2.00×10<sup>8</sup> m s<sup>−1</sup></i>, so imposing <i>c</i> would contradict the data.</p><p><b>(d)</b> Phase velocity follows a monochromatic phase, <i>v<sub>p</sub>=ω/k</i>. Group velocity describes the motion of a narrowband envelope and is <i>v<sub>g</sub>=dω/dk</i>. One needs the dispersion relation <i>ω(k)</i>, or sufficiently local measurements at nearby frequencies, not just one <i>(ω,k)</i> pair.</p>",
  "review": "<ul><li><b>3 points:</b> Correct <i>v<sub>p</sub></i>, <i>ν</i>, and <i>λ</i> with a consistency check.</li><li><b>3 points:</b> Correct <i>3.15 rad</i> phase advance and unit interpretation.</li><li><b>3 points:</b> Explains why the vacuum relation is inapplicable and uses the supplied data.</li><li><b>3 points:</b> Correctly distinguishes phase and group velocity and identifies needed dispersion information.</li></ul><h4>Acceptable alternatives</h4><p>Reporting the phase advance as <i>0.501</i> cycles or about <i>180°</i> is equivalent. Discussion of refractive index <i>n≈1.50</i> is welcome but not required. Group delay measurements over finite bandwidth are a valid alternative data source.</p><h4>Common errors</h4><p>Using <i>c/ν</i> for wavelength despite the stated medium ignores <i>k</i>. Confusing <i>kΔ x</i> with <i>Δ x/k</i> fails units. One phase-speed value cannot determine a derivative.</p>"
 },
 "FRQ-06": {
  "page": 26,
  "why": "<p><b>(a)</b> The range is</p><span class=\"fl-display\">\\frac r{\\lambda}=\\frac{150}{0.400}=375</span><p>wavelengths. For each electrically small element, this strongly suggests that reactive and induction terms are small compared with the <i>1/r</i> radiation term. It does not yet settle the far-zone status of the entire aperture.</p><p><b>(b)</b> The aperture estimate is</p><span class=\"fl-display\">\\frac{2D^2}{\\lambda }=\\frac{2(8.00)^2}{0.400}=320\\,\\mathrm{m}.</span><p>Since <i>150 m&lt;320 m</i>, the detector is short of this conservative Fraunhofer estimate. Treating all rays from the array as parallel may introduce appreciable phase error.</p><p><b>(c)</b> At finite range, spherical path lengths include a quadratic position term across the aperture. The edge elements can therefore arrive with phases different from the <i>dsinθ</i> linear projection. Maxima may shift or broaden, nulls may fill, and a measured scan need not match the far-field array factor.</p><p><b>(d)</b> Computationally, sum complex fields using each element's exact distance and <i>1/r<sub>j</sub></i> amplitude, or perform a near-to-far electromagnetic calculation. Experimentally, repeat the scan at ranges approaching or exceeding <i>320 m</i>, or measure phase over a surface and transform it to the far zone.</p>",
  "review": "<ul><li><b>3 points:</b> Correct ratio <i>375</i> and a limited conclusion about element near-field terms.</li><li><b>3 points:</b> Correct <i>320 m</i> estimate and justified whole-array assessment.</li><li><b>3 points:</b> Explains curvature-induced phase error and at least one pattern consequence.</li><li><b>3 points:</b> Supplies one viable computational and one viable experimental response.</li></ul><h4>Acceptable alternatives</h4><p>Different far-field criteria are acceptable if their phase-error tolerance is stated. Full-wave simulation, exact Green-function summation, compact-range testing, or a calibrated near-field scanner are valid methods.</p><h4>Common errors</h4><p>Concluding \"far field\" from <i>r/λ</i> alone ignores <i>D</i>. Treating <i>2D<sup>2</sup>/λ</i> as an exact discontinuous boundary overstates a rule of thumb. Merely moving the detector without preserving angular geometry can confound the test.</p>"
 },
 "FRQ-07": {
  "page": 27,
  "why": "<p><b>(a)</b> In the far zone, the rays are nearly parallel, so projecting separation onto the observation direction gives <i>Δ r=dsinθ</i>. With <i>d=λ/2</i>,</p><span class=\"fl-display\">\\Delta\\phi=k\\Delta r=\\frac{2\\pi }{\\lambda }\\frac{\\lambda }2\\sin \\theta =\\pi \\sin \\theta .</span><p><b>(b)</b> Equal-source normalized intensity is <i>I/I<sub>1</sub>=2+2cosΔφ</i>. Thus</p><span class=\"fl-display\">\\theta =0^\\circ:4,\\quad \\theta =30^\\circ:2,\\quad \\theta =90^\\circ:0.</span><p>At <i>30°</i>, the phase is <i>π/2</i>.</p><p><b>(c)</b> A null requires <i>πsinθ=±π</i> in the visible range, giving <i>θ=±90°</i>. The pattern is symmetric about broadside because with <i>α=0</i>, replacing <i>θ</i> by <i>-θ</i> reverses phase but leaves its cosine unchanged.</p><p><b>(d)</b> Adding separate intensities would always give <i>2I<sub>1</sub></i>. It would miss the positive cross term at broadside, where the actual value is <i>4I<sub>1</sub></i>, and the negative cross term at endfire, where it is zero. Coherent fields must be added before squaring.</p>",
  "review": "<ul><li><b>3 points:</b> Correct projection argument and <i>Δφ=πsinθ</i>.</li><li><b>3 points:</b> Correct normalized values <i>4,2,0</i> with phase reasoning.</li><li><b>3 points:</b> Correct first-null directions and symmetry explanation.</li><li><b>3 points:</b> Clearly contrasts field-first addition with erroneous intensity addition at both limits.</li></ul><h4>Acceptable alternatives</h4><p>Angles may be reported as broadside and both endfire directions without signed notation. A phasor drawing can replace algebra if it establishes the same values. Reversing the signed path convention is acceptable because cosine is even here.</p><h4>Common errors</h4><p>Using <i>dcosθ</i> without redefining the angle shifts broadside and endfire. Squaring the phase rather than the resultant amplitude is invalid. Calling <i>30°</i> a null confuses <i>λ/4</i> with <i>λ/2</i>.</p>"
 },
 "FRQ-08": {
  "page": 28,
  "why": "<p><b>(a)</b> Adding the intrinsic phase <i>α=π</i> gives</p><span class=\"fl-display\">\\Delta\\phi(\\theta )=\\pi +\\pi \\sin \\theta .</span><p>Any expression differing by a sign or <i>2π</i> but following a declared convention is equivalent.</p><p><b>(b)</b> At broadside, <i>Δφ=π</i>, so <i>I/I<sub>1</sub>=0</i>. At <i>+30°</i>, <i>Δφ=3π/2</i>, giving <i>2</i>; at <i>-30°</i>, it is <i>π/2</i>, also giving <i>2</i>. At <i>+90°</i>, the phase is <i>2π</i>, and at <i>-90°</i> it is zero, so both endfire directions give <i>4</i>.</p><p><b>(c)</b> Relative to the in-phase pair, the broadside maximum becomes a null, and the two endfire nulls become maxima. Intermediate values are multiplied according to the shifted cosine; the pattern remains symmetric in this special half-wave, opposite-feed case.</p><p><b>(d)</b> Received amplitudes may be unequal because of feed error, coupling, or unequal paths, leaving a residual. Phase drift, polarization mismatch, multipath, detector spatial averaging, noise, and detector nonlinearity can also fill the null.</p>",
  "review": "<ul><li><b>3 points:</b> Correct phase function including intrinsic <i>π</i>.</li><li><b>3 points:</b> Correct broadside, <i>30°</i>, and both endfire normalized intensities.</li><li><b>3 points:</b> Correctly identifies exchanged extrema and surviving symmetry.</li><li><b>3 points:</b> Names and explains two plausible null-filling mechanisms.</li></ul><h4>Acceptable alternatives</h4><p>Using <i>α=-π</i> gives the same physical drive. At <i>30°</i>, either signed direction may be evaluated first. A plotted qualitative pattern is acceptable for part (c) if extrema and symmetry are correct.</p><h4>Common errors</h4><p>Changing feed phase but also changing wavelength double-counts the adjustment. Assuming only one endfire maximum confuses this case with quarter-wave directional phasing. A phase error alone is not the only reason a null can fill.</p>"
 },
 "FRQ-09": {
  "page": 29,
  "why": "<p><b>(a)</b> Since <i>kd=(2π/λ)(λ/4)=π/2</i>,</p><span class=\"fl-display\">\\Delta\\phi =-\\frac\\pi2+\\frac\\pi2\\sin \\theta</span><p>Therefore the phases at <i>-90°,0°,+90°</i> are <i>-π,-π/2,0</i>, respectively.</p><p><b>(b)</b> Substituting into <i>2+2cosΔφ</i> gives normalized intensities <i>0,2,4</i> in the same order.</p><p><b>(c)</b> The feed phase already delays one source. Propagation adds phase with opposite signs in opposite directions. Toward positive endfire, propagation cancels the feed delay, while toward negative endfire it adds to a half-cycle difference. The phased excitation breaks left-right symmetry.</p><p><b>(d)</b> Replacing <i>α</i> by <i>+π/2</i> mirrors the pattern: the <i>+90°</i> maximum and <i>-90°</i> null exchange. Broadside remains at <i>2I<sub>1</sub></i>, and the allowed intensity range and total geometric spacing remain unchanged.</p>",
  "review": "<ul><li><b>3 points:</b> Correct phase expression and three phase values.</li><li><b>3 points:</b> Correct normalized values <i>0,2,4</i>.</li><li><b>3 points:</b> Explains signed addition of source and propagation phase and broken symmetry.</li><li><b>3 points:</b> Correctly predicts endfire exchange and unchanged broadside value.</li></ul><h4>Acceptable alternatives</h4><p>If the student defines positive angle oppositely, the endfire labels reverse; full credit requires internal consistency. A delay-time explanation of a quarter period may replace radian language.</p><h4>Common errors</h4><p>Using <i>kd=π</i> treats quarter-wave spacing as half-wave. Assuming cosine symmetry forces equal endfire intensities despite the nonzero feed phase. Reversing <i>α</i> changes direction, not the magnitude scale.</p>"
 },
 "FRQ-10": {
  "page": 30,
  "why": "<p><b>(a)</b> A zero-order maximum requires</p><span class=\"fl-display\">\\alpha =-kd\\sin 25.0^\\circ=-2\\pi (0.600)\\sin 25.0^\\circ=-1.59\\,\\mathrm{rad}</span><p>or about <i>-91.3°</i>.</p><p><b>(b)</b> At broadside, <i>Δφ=α</i>, so</p><span class=\"fl-display\">\\frac{I(0)}{I_1}=2+2\\cos (-1.59)\\approx1.96.</span><p><b>(c)</b> Write <i>α/(2π)=-0.2536</i>. Maxima require</p><span class=\"fl-display\">-0.2536+0.600\\sin \\theta =m.</span><p>For <i>m=0</i>, <i>sinθ=0.4226</i>, giving <i>25.0°</i>. The choices <i>m=1</i> and <i>m=-1</i> require sine magnitudes greater than one, so no other visible maximum exists.</p><p><b>(d)</b> Swapping source labels changes the sign of intrinsic phase. Reversing the positive angle changes the sign of the propagation term. Therefore \"lead\" or \"lag\" must name the source and the positive viewing direction; only the resulting arrival-phase condition is invariant.</p>",
  "review": "<ul><li><b>3 points:</b> Correct steering equation and phase <i>-1.59 rad</i> modulo <i>2π</i>.</li><li><b>3 points:</b> Correct broadside substitution and normalized intensity near <i>1.96</i>.</li><li><b>3 points:</b> Checks integer orders and finds only the <i>25.0°</i> visible maximum.</li><li><b>3 points:</b> Explains how source and angle conventions control signs.</li></ul><h4>Acceptable alternatives</h4><p>The equivalent phase <i>4.69 rad</i> earns full credit. A numerical root search is acceptable for part (c) if all visible orders are checked. Small rounding changes near <i>1.95</i> are acceptable.</p><h4>Common errors</h4><p>Using degrees directly inside an expression evaluated in radians produces a wrong phase. Checking only the designed order without testing <i>m=±1</i> is incomplete. A steering sign stated without convention cannot be independently interpreted.</p>"
 },
 "FRQ-11": {
  "page": 31,
  "why": "<p><b>(a)</b> A first null requires <i>dsinθ=λ/2</i>. Therefore</p><span class=\"fl-display\">\\sin \\theta _{\\mathrm{null}}=\\frac1{10},\\quad \\theta _{\\mathrm{null}}=5.74^\\circ.</span><p><b>(b)</b> Maxima satisfy <i>5λsinθ=mλ</i>, so <i>sinθ=m/5</i>. The nonnegative visible orders <i>m=0,1,2,3,4,5</i> give</p><span class=\"fl-display\">\\theta =0^\\circ,\\,11.54^\\circ,\\,23.58^\\circ,\\,36.87^\\circ,\\,53.13^\\circ,\\,90^\\circ.</span><p>The endfire point must still be multiplied by the element factor.</p><p><b>(c)</b> Increasing <i>d</i> makes <i>kdsinθ</i> change faster with angle. The first null moves closer to broadside, narrowing that local lobe, while more integer-wavelength path conditions enter <i>|sinθ|≤1</i>. Thus narrow features coexist with more lobes.</p><p><b>(d)</b> The array factor gives location-dependent coherent addition among element positions. The individual element factor multiplies it. A predicted array maximum can be weakened or eliminated if that direction lies near an element null or has polarization mismatch. For vertical dipoles observed in their horizontal plane, the element factor is maximal and equal, so the listed array maxima survive ideally.</p>",
  "review": "<ul><li><b>3 points:</b> Correct null condition and <i>5.74°</i>.</li><li><b>3 points:</b> Finds all six nonnegative maximum directions and checks visible integer orders.</li><li><b>3 points:</b> Relates increased spacing to narrower local width and more lobes.</li><li><b>3 points:</b> Correctly explains multiplication by element factor with an appropriate example.</li></ul><h4>Acceptable alternatives</h4><p>Including symmetric negative angles is acceptable and thorough. Rounding maxima to one decimal degree is sufficient. A graphical solution of <i>sinθ=m/5</i> earns credit if all orders are present.</p><h4>Common errors</h4><p>Using <i>dsinθ=λ</i> for the first null instead finds the first secondary maximum. Listing only broadside overlooks repeated orders. Treating the endfire array-factor result as the whole antenna pattern ignores element orientation.</p>"
 },
 "FRQ-12": {
  "page": 32,
  "why": "<p><b>(a)</b> At broadside every arrival phase is equal. The field ratio is <i>E/E<sub>1</sub>=6</i>, and the intensity ratio is <i>I/I<sub>1</sub>=6<sup>2</sup>=36</i>.</p><p><b>(b)</b> At <i>θ=30°</i>,</p><span class=\"fl-display\">\\Delta r_{\\mathrm{adjacent}}=d\\sin \\theta =2\\lambda \\left(\\frac12 \\right)=\\lambda ,</span><p>so the adjacent phase is <i>kΔ r=2π</i>. This is a full-strength grating-lobe direction.</p><p><b>(c)</b> With adjacent phase <i>ψ</i>, the phasor ratio is</p><span class=\"fl-display\">\\sum_{n=0}^5 e^{in\\psi}.</span><p>At broadside, <i>ψ=0</i>; at <i>30°</i>, <i>ψ=2π</i>. In either case every exponential equals one, so the sum is six. The apparent <i>0/0</i> form in the sine-ratio formula is interpreted by this limit.</p><p><b>(d)</b> For an ideal uniform linear array scanned throughout <i>-90°</i> to <i>+90°</i>, the standard conservative spacing is <i>d≤λ/2</i>. Narrower spacing can increase mutual coupling, and the exact grating-lobe limit depends on scan sector, frequency bandwidth, element pattern, and feed architecture.</p>",
  "review": "<ul><li><b>3 points:</b> Correct coherent field ratio <i>6</i> and intensity ratio <i>36</i>.</li><li><b>3 points:</b> Identifies <i>30°</i>, one-wavelength path, and <i>2π</i> phase.</li><li><b>3 points:</b> Uses the six-term geometric sum and explains both alignment cases.</li><li><b>3 points:</b> States <i>d≤λ/2</i> for full ideal scanning and one meaningful qualification.</li></ul><h4>Acceptable alternatives</h4><p>The symmetric <i>-30°</i> grating lobe is equally valid. Other integer orders can be discussed. A phasor diagram with six coincident vectors can replace the exponential sum if the phase is verified.</p><h4>Common errors</h4><p>Reporting intensity ratio six confuses coherent addition with incoherent power addition. Calling a <i>2π</i> difference destructive ignores phase periodicity. Presenting <i>λ/2</i> as an unconditional rule without scan or bandwidth context loses qualification credit.</p>"
 },
 "FRQ-13": {
  "page": 33,
  "why": "<p><b>(a)</b> Applying the sum identity,</p><span class=\"fl-display\">\\cos  u+\\cos  v=2\\cos \\left(\\frac{u-v}2\\right)\\cos \\left(\\frac{u+v}2\\right),</span><p>gives</p><span class=\"fl-display\">E=2A\\cos \\left(\\frac{\\Delta\\phi}2\\right)\\cos \\left(\\omega  t+\\frac{\\Delta\\phi}2\\right).</span><p>The nonnegative amplitude is <i>2A|cos(Δφ/2)|</i>, with a corresponding phase adjustment if the factor is negative.</p><p><b>(b)</b> The phasors <i>A</i> at angles <i>0</i> and <i>Δφ</i> form an isosceles triangle. Their squared resultant is</p><span class=\"fl-display\">A_R^2=2A^2+2A^2\\cos \\Delta\\phi=4A^2\\cos^2(\\Delta\\phi/2),</span><p>which gives the same magnitude.</p><p><b>(c)</b> For phase <i>0</i>, <i>A<sub>R</sub>=2A</i> and <i>I/I<sub>1</sub>=4</i>. For <i>π/2</i>, <i>A<sub>R</sub>=√(2)A</i> and <i>I/I<sub>1</sub>=2</i>. For <i>π</i>, both are zero.</p><p><b>(d)</b> A negative half-angle cosine means the signed coefficient points opposite the chosen resultant reference direction. One may retain a signed amplitude, or use a positive amplitude and add <i>π</i> to resultant phase. These descriptions represent the same real sinusoid.</p>",
  "review": "<ul><li><b>3 points:</b> Correct identity, resultant expression, amplitude, and phase.</li><li><b>3 points:</b> Correct independent phasor derivation and half-angle equivalence.</li><li><b>3 points:</b> Correct <i>2A,√(2)A,0</i> amplitudes and <i>4,2,0</i> normalized intensities.</li><li><b>3 points:</b> Correct interpretation of a negative amplitude and <i>π</i> phase shift.</li></ul><h4>Acceptable alternatives</h4><p>Students may place the two phases symmetrically at <i>±Δφ/2</i>, yielding resultant phase zero by construction. A parallelogram or rectangular-component derivation is equivalent.</p><h4>Common errors</h4><p>Using <i>2AcosΔφ</i> predicts the wrong quarter-cycle value. Squaring each field separately removes interference. Taking an absolute value without tracking the resultant phase can obscure waveform sign.</p>"
 },
 "FRQ-14": {
  "page": 34,
  "why": "<p><b>(a)</b> Set the first phase to zero. Then</p><span class=\"fl-display\">A_R^2=5.00^2+3.00^2+2(5.00)(3.00)\\cos 70.0^\\circ=44.26,</span><p>so <i>A<sub>R</sub>=6.65 V m<sup>−1</sup></i>.</p><p><b>(b)</b> Rectangular components are</p><span class=\"fl-display\">X=5.00+3.00\\cos 70.0^\\circ=6.03,\\quad  Y=3.00\\sin 70.0^\\circ=2.82.</span><p>Thus</p><span class=\"fl-display\">\\phi_R=\\tan^{-1}(Y/X)=25.1^\\circ</span><p>leading the first field. Both components are positive, so no quadrant correction is needed.</p><p><b>(c)</b> The extrema are <i>A<sub>max</sub>=5.00+3.00=8.00 V m<sup>−1</sup></i> and <i>A<sub>min</sub>=|5.00-3.00|=2.00 V m<sup>−1</sup></i>.</p><p><b>(d)</b> At opposition, the <i>5.00</i> phasor exceeds the <i>3.00</i> phasor, leaving residual <i>2.00</i>. A deeper minimum could be obtained by attenuating the stronger field, amplifying the weaker one, changing receiver position to balance geometric amplitudes, or adjusting polarization overlap, followed by accurate <i>π</i> phase setting.</p>",
  "review": "<ul><li><b>3 points:</b> Correct cosine-law setup and <i>6.65 V m<sup>−1</sup></i>.</li><li><b>3 points:</b> Correct rectangular components, quadrant logic, and <i>25.1°</i>.</li><li><b>3 points:</b> Correct extrema <i>8.00</i> and <i>2.00 V m<sup>−1</sup></i>.</li><li><b>3 points:</b> Explains unequal-amplitude residual and proposes a valid balancing method.</li></ul><h4>Acceptable alternatives</h4><p>A complex-number calculation or scale drawing with accurate numerical results is acceptable. The resultant phase may be reported as <i>0.438 rad</i>. Any physically credible amplitude-balancing method earns part (d).</p><h4>Common errors</h4><p>Adding <i>70°</i> to both amplitudes treats phase as a scalar magnitude. Using intensity ratios directly as field ratios misses square roots. The inverse tangent should use the resultant components, not <i>3/5</i> alone.</p>"
 },
 "FRQ-15": {
  "page": 35,
  "why": "<p><b>(a)</b> The conjugate is <i>A<sub>1</sub></i><span class=\"fl-inline\">e^{-i\\phi_1}</span><i>+A<sub>2</sub></i><span class=\"fl-inline\">e^{-i\\phi_2}</span>. Multiplication gives</p><span class=\"fl-display\">|\\widetilde E|^2=A_1^2+A_2^2+A_1A_2e^{i(\\phi_1-\\phi_2)}+A_1A_2e^{-i(\\phi_1-\\phi_2)}</span><p>and therefore</p><span class=\"fl-display\">|\\widetilde E|^2=A_1^2+A_2^2+2A_1A_2\\cos (\\phi_2-\\phi_1).</span><p><b>(b)</b> The first two terms are self terms. The last is the interference term. It is positive when <i>cosΔφ&gt;0</i>, zero at odd multiples of <i>π/2</i>, and most negative at odd multiples of <i>π</i>. It is most positive at multiples of <i>2π</i>.</p><p><b>(c)</b> With <i>A<sub>1</sub>=A<sub>2</sub>=A</i>, division by <i>A<sup>2</sup></i> gives <i>2+2cosΔφ</i>. The identity <i>1+cos x=2cos<sup>2</sup>(x/2)</i> gives</p><span class=\"fl-display\">2+2\\cos \\Delta\\phi=4\\cos^2(\\Delta\\phi/2).</span><p><b>(d)</b> A signed field component indicates vector direction and oscillates through positive and negative values. Energy flux in a forward plane wave is proportional to a squared field after appropriate averaging, so it is nonnegative. Instantaneous Poynting-vector direction can be more subtle in near fields, but average far-zone intensity is not a signed electric field.</p>",
  "review": "<ul><li><b>3 points:</b> Correct conjugate multiplication and final cosine cross term.</li><li><b>3 points:</b> Correctly classifies self and cross terms and phase-sign cases.</li><li><b>3 points:</b> Correct equal-amplitude normalization and half-angle identity.</li><li><b>3 points:</b> Distinguishes signed instantaneous field from nonnegative average intensity.</li></ul><h4>Acceptable alternatives</h4><p>A time-domain expansion followed by averaging <i>cos ucos v</i> is equivalent. Phase difference can be defined with the opposite sign because cosine is even. Energy-density reasoning can supplement the Poynting explanation.</p><h4>Common errors</h4><p>Multiplying a phasor by itself rather than its conjugate leaves a complex result. Omitting one cross product loses the factor of two. Claiming intensity follows the sign of <i>E</i> confuses field direction with energy flux.</p>"
 },
 "FRQ-16": {
  "page": 36,
  "why": "<p><b>(a)</b> Field amplitudes are proportional to <span class=\"fl-inline\">\\sqrt{16}=4</span> and <span class=\"fl-inline\">\\sqrt9=3</span>. At constructive and destructive phases,</p><span class=\"fl-display\">I_{\\max}=(4+3)^2=49.0\\,\\mathrm{W/m^2},\\quad  I_{\\min}=(4-3)^2=1.00\\,\\mathrm{W/m^2}.</span><p><b>(b)</b> The full-coherence visibility is</p><span class=\"fl-display\">\\mathcal V_{\\mathrm{ideal}}=\\frac{49-1}{49+1}=0.960.</span><p>Equivalently, <span class=\"fl-inline\">\\frac{2\\sqrt{(16)(9)}}{16+9}=\\frac{24}{25}</span>.</p><p><b>(c)</b> If other contrast losses are controlled, partial coherence multiplies ideal visibility:</p><span class=\"fl-display\">|\\gamma_{12}|=\\frac{0.576}{0.960}=0.600.</span><p><b>(d)</b> Finite bandwidth contains frequencies with different propagation phases. A detector integrating them sums shifted fringe patterns, reducing their common cross term. Phase drift similarly samples different cosine values during integration. Each source's individual average power can remain <i>16</i> or <i>9</i>, while correlation between them decreases.</p>",
  "review": "<ul><li><b>3 points:</b> Correctly converts intensities to amplitude proportions and finds <i>49.0</i> and <i>1.00</i>.</li><li><b>3 points:</b> Correct visibility <i>0.960</i> with formula.</li><li><b>3 points:</b> Correct coherence magnitude <i>0.600</i> and stated assumptions.</li><li><b>3 points:</b> Explains averaging of phase-dependent cross terms while self terms remain.</li></ul><h4>Acceptable alternatives</h4><p>Any common proportionality units for amplitudes are acceptable because they cancel. A correlation-function or coherence-time explanation is valid. If a student notes that polarization or detector size could also reduce visibility, credit it as a qualification, not a replacement for the stated inference.</p><h4>Common errors</h4><p>Using intensities <i>16</i> and <i>9</i> as phasor lengths gives wrong extrema. The ratio <span class=\"fl-inline\">\\frac{16-9}{16+9}</span> compares the separate beams. Use the measured fringe extrema to calculate visibility. A measured-to-ideal ratio can estimate coherence only after other contrast losses are controlled.</p>"
 },
 "FRQ-17": {
  "page": 37,
  "why": "<p><b>(a)</b> When <b><i>E</i></b><i><sub>1</sub>+</i><b><i>E</i></b><i><sub>2</sub></i> is squared, the cross term is <i>2</i><b><i>E</i></b><i><sub>1</sub>·</i><b><i>E</i></b><i><sub>2</sub></i>. For linear unit polarizations <span class=\"fl-inline\">\\hat{\\mathbf{e}}_{1}</span> and <span class=\"fl-inline\">\\hat{\\mathbf{e}}_{2}</span>, their dot product is <i>cosβ</i>. Thus the phase-dependent term is reduced by the polarization overlap.</p><p><b>(b)</b> For equal one-wave intensity and ideal coherence,</p><span class=\"fl-display\">\\frac I{I_1}=2+2\\cos \\beta \\cos \\Delta\\phi.</span><p>At <i>0°</i>, the range is <i>0</i> to <i>4</i>. At <i>60°</i>, <i>cosβ=1/2</i>, so the range is <i>1</i> to <i>3</i>. At <i>90°</i>, the cross term is zero and the total remains <i>2</i> as phase changes.</p><p><b>(c)</b> A linear analyzer projects both incoming fields onto its transmission axis. The two transmitted components now share that polarization and can interfere if both projections are nonzero and phase coherent. The analyzer does not make the original vector fields parallel; it selects a common measurement channel.</p><p><b>(d)</b> The analyzer rejects part of each field, reducing transmitted intensity and possibly making amplitudes unequal. Its angle and polarization-dependent transmission must be calibrated. One should measure each beam through the analyzer separately and control phase shifts or birefringence introduced by optics.</p>",
  "review": "<ul><li><b>3 points:</b> Derives the dot-product factor <i>cosβ</i>.</li><li><b>3 points:</b> Correctly compares the three modulation ranges.</li><li><b>3 points:</b> Explains common-axis projection and restored channel interference.</li><li><b>3 points:</b> States one real cost and one concrete calibration or control.</li></ul><h4>Acceptable alternatives</h4><p>Jones-vector calculations, Malus-law projections, or a component diagram are equivalent. At <i>90°</i>, a <i>45°</i> analyzer is a useful explicit example because both transmitted amplitudes can be equal.</p><h4>Common errors</h4><p>Using <i>cos<sup>2</sup>β</i> directly for the field cross term double-squares polarization overlap. Saying orthogonal waves have zero total intensity discards their self terms. An analyzer cannot restore coherence if the phase relation itself is unstable.</p>"
 },
 "FRQ-18": {
  "page": 37,
  "why": "<p><b>(a)</b> Derive two transmitter signals from one oscillator, split them through a calibrated variable phase shifter and amplitude controls, and drive identical parallel antennas. Place a polarization-matched linear detector on a far-zone arc centered on the pair, with source separation known relative to wavelength. Use absorbers or an open range to reduce reflections and keep the detector in its linear region.</p><p><b>(b)</b> First record background with both sources off. Measure each source alone over the scan to establish <i>I<sub>1</sub>(θ)</i> and <i>I<sub>2</sub>(θ)</i>, then balance received amplitudes. Operate both sources and step feed phase through at least one full cycle at fixed geometry, or scan angle with phase fixed. Repeat scans to estimate drift and uncertainty.</p><p><b>(c)</b> Multipath can be reduced with absorbing material, time gating, or geometry changes. Phase drift is reduced with a shared reference and monitored with a phase receiver. Polarization mismatch is controlled by antenna alignment and rotation tests. Detector nonlinearity is checked with calibrated attenuation. Near-field curvature is tested by increasing range or exact-distance modeling. Cable radiation and mutual coupling require shielding, matched feeds, and current monitoring.</p><p><b>(d)</b> Plot combined intensity, preferably normalized to a one-source reference, against calibrated total phase. Fit <i>a+bcos(Δφ+φ<sub>0</sub>)</i>. Support for the model includes a <i>2π</i> period, correct phase translation when the feed is changed, balanced limits approaching <i>0</i> and <i>4I<sub>1</sub></i>, stable repeats, and residuals consistent with measurement noise.</p>",
  "review": "<ul><li><b>3 points:</b> Specifies phase-locked sources, known geometry, matching polarization, far-zone placement, and linear detection.</li><li><b>3 points:</b> Includes background, separate-source balance, combined phase scan, and repetition.</li><li><b>3 points:</b> Names at least three systematics with physically matched mitigations.</li><li><b>3 points:</b> Gives an appropriate cosine graph and fit plus multiple falsifiable model signatures.</li></ul><h4>Acceptable alternatives</h4><p>A fixed two-antenna receiver with an electronic phase sweep is equivalent to moving the detector. Vector-network-analyzer, software-defined-radio, or lock-in methods are valid. A frequency sweep can be used if its changing element patterns and amplitudes are calibrated.</p><h4>Common errors</h4><p>Using unrelated generators without phase monitoring washes out the pattern. Measuring only a predicted null cannot distinguish interference from no signal. Normalizing by an unmeasured nameplate power ignores path, gain, and coupling imbalance.</p>"
 },
 "FRQ-19": {
  "page": 38,
  "why": "<p><b>(a)</b> The exact path difference is</p><span class=\"fl-display\">\\Delta r=4.30-4.00=0.300\\,\\mathrm{m}=\\frac{\\lambda }2,</span><p>so <i>Δφ=kΔ r=π</i>.</p><p><b>(b)</b> The phasors oppose, but their amplitudes differ:</p><span class=\"fl-display\">A_R=C\\left|\\frac1{4.00}-\\frac1{4.30}\\right|=0.01744\\,C.</span><p>The sign of the resultant follows the nearer, stronger contribution; the requested magnitude is positive.</p><p><b>(c)</b> At mean range <i>4.15 m</i>, an equal-amplitude far-zone model with phase <i>π</i> predicts zero. Relative to one equalized amplitude <i>C/4.15</i>, the exact residual ratio is</p><span class=\"fl-display\">\\frac{0.01744C}{C/4.15}=0.0724,</span><p>so the residual intensity is about <i>0.00524</i>, or <i>0.524%</i>, of that one-source reference. The ideal null is close but not exact.</p><p><b>(d)</b> The projected <i>dsinθ</i> formula is efficient when detector range is much larger than source separation and aperture size, so rays are parallel and amplitudes nearly equal. Exact distances are preferable for nearby detectors, large apertures, high phase accuracy, or whenever <i>r<sub>1</sub></i> and <i>r<sub>2</sub></i> are already known.</p>",
  "review": "<ul><li><b>3 points:</b> Correct <i>0.300 m</i>, <i>λ/2</i>, and <i>π</i> phase.</li><li><b>3 points:</b> Correct unequal-amplitude subtraction and <i>0.01744C</i>.</li><li><b>3 points:</b> Gives zero equal-range prediction and quantitatively compares the <i>7.24%</i> amplitude or <i>0.524%</i> intensity residual.</li><li><b>3 points:</b> Clearly states conditions favoring projected versus exact path treatment.</li></ul><h4>Acceptable alternatives</h4><p>The actual resultant may be reported as a signed <i>+0.01744C</i> with a declared phase reference. Comparing actual and approximate intensities in absolute units of <i>C<sup>2</sup></i> is equivalent. A Fresnel-curvature discussion can supplement part (d).</p><h4>Common errors</h4><p>Equal phase opposition does not ensure cancellation when <i>1/r<sub>j</sub></i> amplitudes differ. Averaging ranges before calculating both amplitudes erases the very correction under study. Intensity residual is the square of the amplitude residual ratio.</p>"
 },
 "FRQ-20": {
  "page": 39,
  "why": "<p><b>(a)</b> The fixed path difference is</p><span class=\"fl-display\">\\Delta r=d\\sin 30.0^\\circ=(0.750)(0.500)=0.375\\,\\mathrm{m}.</span><p>With <i>k=2πν/c</i>,</p><span class=\"fl-display\">\\frac{I(\\nu)}{I_1}=2+2\\cos \\left(\\frac{2\\pi \\nu(0.375)}c\\right).</span><p><b>(b)</b> The first null has phase <i>π</i>:</p><span class=\"fl-display\">\\nu_{\\mathrm{null}}=\\frac c{2\\Delta r}=4.00\\times10^8\\,\\mathrm{Hz}.</span><p>The first positive nonzero-order maximum has phase <i>2π</i>:</p><span class=\"fl-display\">\\nu_{\\max,1}=\\frac c{\\Delta r}=8.00\\times10^8\\,\\mathrm{Hz}.</span><p><b>(c)</b> At order <i>m</i>, center phase is <i>2π m</i>. A <i>10%</i> full fractional band spans roughly <i>±0.05(2π m)</i> in phase. For high <i>m</i>, many appreciably different phases are averaged, reducing the cosine cross term. The maximum is lowered and nearby minima fill; spectral weighting determines the exact sinc-like reduction.</p><p><b>(d)</b> Frequency averaging reduces temporal coherence in the same way that phase drift does. The repeated maxima are the frequency-domain counterpart of integer-cycle grating-lobe conditions from periodic path differences. Practical arrays therefore face bandwidth-dependent beam squint and lobe movement; fixed phase shifters do not reproduce a true delay across a wide band.</p>",
  "review": "<ul><li><b>3 points:</b> Correct path difference and frequency-dependent normalized-intensity expression.</li><li><b>3 points:</b> Correct first null <i>400 MHz</i> and nonzero maximum <i>800 MHz</i>.</li><li><b>3 points:</b> Explains high-order phase spread and loss of averaged contrast.</li><li><b>3 points:</b> Makes correct connections to coherence, repeated orders, and a practical broadband-array limitation.</li></ul><h4>Acceptable alternatives</h4><p>Using the exact value of <i>c</i> gives approximately <i>399.7</i> and <i>799.4 MHz</i>. An integral over a rectangular spectrum may quantify the reduction with a sinc function. Discussion of true-time-delay beamforming is a strong practical connection.</p><h4>Common errors</h4><p>Using <i>d</i> rather than <i>dsinθ</i> doubles the path here. A null needs half a cycle, not a full one. Treating a broadband detector as though every frequency shared one phase overestimates visibility.</p>"
 }
});
