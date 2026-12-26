Feynman.add('1-30', 'answers', {
 "MCQ-01": {
  "answer": "A",
  "page": 6,
  "why": "<p>For a set of coherent contributions the detector responds to the squared magnitude of the field sum.</p><span class=\"fl-display\">I\\propto\\left|\\sum_j A_j e^{i\\phi_j}\\right|^2.</span><p>Two separated slits suggest the name interference. Subdividing one wide slit into many strips and adding their fields gives a diffraction calculation. The number and geometry of contributions change, while the addition rule stays the same.</p>",
  "other": {
   "B": "<p>Light, sound, water waves, and matter waves can all show both effects.</p>",
   "C": "<p>Coherent diffraction also requires amplitude addition before intensity is formed.</p>",
   "D": "<p>No separate \"diffraction force\" exists; geometry and contributor count motivate the vocabulary.</p>"
  }
 },
 "MCQ-02": {
  "answer": "B",
  "page": 6,
  "why": "<p>Sum the geometric progression of phasors with common ratio <span class=\"fl-inline\">e^{i\\phi}</span>. Away from a principal maximum,</p><span class=\"fl-display\">S=A\\frac{1-e^{iN\\phi}}{1-e^{i\\phi}}.</span><p>Using <span class=\"fl-inline\">|1-e^{ix}|=2|\\sin(x/2)|</span> in both numerator and denominator gives the sine ratio. For <span class=\"fl-inline\">\\phi=2\\pi m</span> the original phasors align, so the limiting magnitude is <span class=\"fl-inline\">NA</span> even though both sines vanish.</p>",
  "other": {
   "A": "<p>This misses the finite geometric-series denominator and fails at many phases.</p>",
   "C": "<p>In-phase amplitudes grow as <i>N</i>, not shrink as <i>1/N</i>.</p>",
   "D": "<p>This confuses amplitude and intensity and uses the wrong phase argument.</p>"
  }
 },
 "MCQ-03": {
  "answer": "C",
  "page": 6,
  "why": "<p>At <span class=\"fl-inline\">\\phi=0</span> each source produces the same phasor <span class=\"fl-inline\">A</span> at the detector. Sum the fields first and compare the squared magnitude with that due to one source.</p><span class=\"fl-display\">E=NA,\\qquad \\frac{I}{I_0}=\\frac{|NA|^2}{|A|^2}=N^2.</span><p>For instance, four aligned sources give a peak sixteen times the single-source intensity. This is a peak in a particular direction, not an integral over the pattern.</p>",
  "other": {
   "A": "<p>This would ignore every source except one.</p>",
   "B": "<p><i>N</i> is the scale for incoherent intensity addition, not in-phase field addition.</p>",
   "D": "<p>Coherence enhances the selected direction rather than dividing intensity.</p>"
  }
 },
 "MCQ-04": {
  "answer": "C",
  "page": 7,
  "why": "<p>For equal amplitudes the array factor is proportional to <span class=\"fl-inline\">\\sin(N\\phi/2)/\\sin(\\phi/2)</span>. Move to positive phase from the central maximum. The first new numerator zero occurs at</p><span class=\"fl-display\">N\\phi/2=\\pi,\\qquad \\phi=\\frac{2\\pi}{N}.</span><p>For <span class=\"fl-inline\">N\\ge2</span> the denominator there is <span class=\"fl-inline\">\\sin(\\pi/N)\\ne0</span>. The corresponding zero on the opposite side is at <span class=\"fl-inline\">-2\\pi/N</span>, giving a full central width of <span class=\"fl-inline\">4\\pi/N</span> in phase.</p>",
  "other": {
   "A": "<p>This grows with source count instead of narrowing the peak.</p>",
   "B": "<p>At <span class=\"fl-inline\">\\pi/N</span> the numerator is <span class=\"fl-inline\">\\sin(\\pi/2)=1</span>. The first cancellation requires twice this phase increment.</p>",
   "D": "<p>This represents many complete turns, not the nearest zero.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 7,
  "why": "<p>Label the six contributions in order. Each has a partner three steps later, separated by <span class=\"fl-inline\">3(60^\\circ)=180^\\circ</span>.</p><span class=\"fl-display\">Ae^{ij\\pi/3}+Ae^{i(j+3)\\pi/3}=0.</span><p>The pairs with <span class=\"fl-inline\">j=0,1,2</span> exhaust the sum. Placed head to tail, the six arrows therefore close a regular hexagon.</p>",
  "other": {
   "A": "<p><i>6A</i> occurs when all six arrows align, not when they span a full circle.</p>",
   "C": "<p>Pairing some arrows does not leave a three-arrow remainder; opposite pairs cancel.</p>",
   "D": "<p>A root-mean-square sum of unrelated phases would have this scale. The fixed phases here pair every arrow with an opposite arrow.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 7,
  "why": "<p>A peak value describes a direction. To see how the pattern compensates, average the ideal equal-amplitude array factor over a full phase interval. Every cross term <span class=\"fl-inline\">e^{i(j-k)\\phi}</span> with <span class=\"fl-inline\">j\\ne k</span> integrates to zero.</p><span class=\"fl-display\">\\frac1{2\\pi}\\int_0^{2\\pi}\\left|\\sum_{j=0}^{N-1} e^{ij\\phi}\\right|^2d\\phi=N.</span><p>The maximum is <span class=\"fl-inline\">N^2</span> but the phase average is only <span class=\"fl-inline\">N</span>. To obtain actual radiated power, integrate the weighted pattern over solid angle and account for the power supplied to the coupled sources.</p>",
  "other": {
   "B": "<p>Intensity measures power per unit area. To obtain total power one must integrate the outward flux over a surrounding surface.</p>",
   "C": "<p>Coupling can affect the required drive power, but one bright direction alone does not determine the work done on each oscillator.</p>",
   "D": "<p>The peak can persist for steady monochromatic excitation.</p>"
  }
 },
 "MCQ-07": {
  "answer": "A",
  "page": 7,
  "why": "<p>With the specified convention the next radiator has a phasor advance <span class=\"fl-inline\">\\alpha</span> at emission and is closer to the observer by <span class=\"fl-inline\">d\\sin\\theta</span>. The shorter propagation distance reduces its phase lag by <span class=\"fl-inline\">kd\\sin\\theta</span>.</p><span class=\"fl-display\">\\phi=\\alpha+\\frac{2\\pi d}{\\lambda}\\sin\\theta.</span><p>A principal maximum occurs whenever <span class=\"fl-inline\">\\phi=2\\pi m</span> for an integer <span class=\"fl-inline\">m</span>. Changing the drive phase can therefore steer a peak without moving the sources.</p>",
  "other": {
   "B": "<p>Phase grows with path difference rather than its reciprocal.</p>",
   "C": "<p>The length <span class=\"fl-inline\">d</span> requires a wave number to give a phase. This expression would also erase the propagation phase whenever <span class=\"fl-inline\">\\alpha=0</span>.</p>",
   "D": "<p>Phase contributions add linearly, not as squared lengths.</p>"
  }
 },
 "MCQ-08": {
  "answer": "C",
  "page": 8,
  "why": "<p>The first zero occurs when the phase spans a full turn across the aperture. Opposite contributions then cancel in pairs. At angle <span class=\"fl-inline\">\\theta_1</span> from broadside,</p><span class=\"fl-display\">L\\sin\\theta_1=\\lambda,\\qquad\\sin\\theta_1=\\frac{0.020}{0.40}=0.0500.</span><p>The inverse sine gives <span class=\"fl-inline\">2.87^\\circ</span>, close to the small-angle estimate <span class=\"fl-inline\">0.0500</span> radians.</p>",
  "other": {
   "A": "<p>It is too narrow by nearly a factor of six.</p>",
   "B": "<p>This corresponds roughly to half the correct wavelength-to-aperture ratio.</p>",
   "D": "<p>This angle has sine about <span class=\"fl-inline\">0.10</span>. It gives two wavelengths of path difference across the opening, locating the second null.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 8,
  "why": "<p>For prescribed element weights <span class=\"fl-inline\">w_j</span>, the field pattern is a weighted sum.</p><span class=\"fl-display\">E(\\phi)=\\sum_j w_j e^{ij\\phi}.</span><p>Uniform weights stop abruptly at the edges. Reducing the outer weights smoothly makes the edge transition gentler and typically lowers the sidelobes relative to the main peak. The central peak generally broadens because the strongly illuminated region is shorter.</p>",
  "other": {
   "B": "<p>Uniform scaling raises all field magnitudes without changing the normalized pattern.</p>",
   "C": "<p>Random phases destroy the desired coherent beam rather than selectively suppress sidelobes.</p>",
   "D": "<p>Changing the addition rule is physically invalid for coherent sources.</p>"
  }
 },
 "MCQ-10": {
  "answer": "C",
  "page": 8,
  "why": "<p>The two fields have a common magnitude and a relative phase <span class=\"fl-inline\">\\phi</span>. Factor their sum about the mean phase.</p><span class=\"fl-display\">1+e^{i\\phi}=2e^{i\\phi/2}\\cos(\\phi/2).</span><p>The exponential has unit magnitude. Squaring the rest gives <span class=\"fl-inline\">4I_0\\cos^2(\\phi/2)</span>, with a maximum of <span class=\"fl-inline\">4I_0</span> at zero and a null at <span class=\"fl-inline\">\\pi</span>.</p>",
  "other": {
   "A": "<p>It can be negative and does not represent the squared two-field sum.</p>",
   "B": "<p>It is missing the fourfold in-phase enhancement and uses the wrong half-angle.</p>",
   "D": "<p>It has incorrect periodicity and zero locations.</p>"
  }
 },
 "MCQ-11": {
  "answer": "C",
  "page": 8,
  "why": "<p>With normal illumination, neighboring grooves start in phase. The outgoing path difference along a direction <span class=\"fl-inline\">\\theta</span> from the normal is <span class=\"fl-inline\">d\\sin\\theta</span>. An integer number of wavelengths preserves alignment.</p><span class=\"fl-display\">\\frac{2\\pi}{\\lambda}d\\sin\\theta=2\\pi m,</span><span class=\"fl-display\">d\\sin\\theta=m\\lambda.</span><p>The central order has <span class=\"fl-inline\">m=0</span>. A propagating order requires <span class=\"fl-inline\">|m|\\lambda\\le d</span>, since <span class=\"fl-inline\">|\\sin\\theta|</span> cannot exceed one.</p>",
  "other": {
   "A": "<p>This resembles a first-zero condition based on total aperture, not the repeated principal orders.</p>",
   "B": "<p>With angles from the normal, adjacent path difference uses sine.</p>",
   "D": "<p>Squaring sine has no phase-addition basis.</p>"
  }
 },
 "MCQ-12": {
  "answer": "D",
  "page": 9,
  "why": "<p>The line density counts how many equal periods fit into a unit length. Its reciprocal is the grating period.</p><span class=\"fl-display\">d=\\frac{1\\,\\mathrm{mm}}{500}=0.00200\\,\\mathrm{mm}.</span><p>Since one millimeter contains <span class=\"fl-inline\">1000</span> micrometers, the groove spacing is <span class=\"fl-inline\">2.00\\,\\mu\\mathrm m</span>. Multiplying this by <span class=\"fl-inline\">500</span> recovers one millimeter.</p>",
  "other": {
   "A": "<p>This confuses the line density number with a distance.</p>",
   "B": "<p>This spacing would fit <span class=\"fl-inline\">2000</span> periods in one millimeter, four times the given density.</p>",
   "C": "<p>It corresponds to only <i>200</i> lines per millimetre.</p>"
  }
 },
 "MCQ-13": {
  "answer": "D",
  "page": 9,
  "why": "<p>The normal-incidence condition is <span class=\"fl-inline\">d\\sin\\theta=m\\lambda</span>. The sine cannot exceed one in magnitude, so the possible orders obey</p><span class=\"fl-display\">|m|\\le\\frac d\\lambda=\\frac{2.00}{0.500}=4.</span><p>The limiting fourth order is at <span class=\"fl-inline\">90^\\circ</span>. It is a geometric solution at grazing incidence, which need not give a usable spot on a screen.</p>",
  "other": {
   "A": "<p>Several higher orders are allowed because <i>d/λ=4</i>.</p>",
   "B": "<p>This excludes valid third and grazing fourth solutions.</p>",
   "C": "<p>Third order is allowed but not the largest integer.</p>"
  }
 },
 "MCQ-14": {
  "answer": "C",
  "page": 9,
  "why": "<p>At fixed first order and normal incidence, <span class=\"fl-inline\">|\\sin\\theta|=\\lambda/d</span>. For example, take <span class=\"fl-inline\">d=2.00\\,\\mu\\mathrm m</span>. Red light at <span class=\"fl-inline\">650\\,\\mathrm{nm}</span> gives <span class=\"fl-inline\">|\\sin\\theta|=0.325</span> while violet at <span class=\"fl-inline\">400\\,\\mathrm{nm}</span> gives <span class=\"fl-inline\">0.200</span>.</p><p>The red angle is therefore larger in magnitude on either side of zero order. Changing the order sign changes the side of the pattern.</p>",
  "other": {
   "A": "<p>Violet has higher frequency and shorter wavelength, placing it closer to zero order.</p>",
   "B": "<p>The same grating equation applies to each color. Shorter blue wavelengths give smaller first-order angles than red ones.</p>",
   "D": "<p>Wavelength dependence is exactly why gratings disperse white light.</p>"
  }
 },
 "MCQ-15": {
  "answer": "B",
  "page": 9,
  "why": "<p>If each groove has complex angular response <span class=\"fl-inline\">g(\\theta)</span> and successive grooves differ by phase <span class=\"fl-inline\">\\phi</span>, the far-field intensity contains two factors.</p><span class=\"fl-display\">I(\\theta)\\propto |g(\\theta)|^2\\left|\\sum_{j=0}^{N-1}e^{ij\\phi}\\right|^2.</span><p>The sum gives <span class=\"fl-inline\">N^2</span> after squaring at any principal order, but the single-groove response varies with angle, groove shape and polarization. It can even suppress a geometrically allowed order.</p>",
  "other": {
   "A": "<p>All orders of one monochromatic beam share the same vacuum frequency and speed.</p>",
   "C": "<p>The geometric condition applies to every allowed order regardless of brightness.</p>",
   "D": "<p>Energy can be distributed among several transmitted, reflected, absorbed, and scattered channels.</p>"
  }
 },
 "MCQ-16": {
  "answer": "C",
  "page": 10,
  "why": "<p>An array of tilted reflecting facets still repeats at the grating period <span class=\"fl-inline\">d</span>. Choose the tilt so the strongest single-facet reflection points close to a desired grating direction at the design wavelength.</p><p>The array then reinforces light where each facet also sends substantial power. Other orders still obey the grating equation, but a smaller fraction of the available power may reach them.</p>",
  "other": {
   "A": "<p>Blaze does not remove the wavelength-dependent grating angles.</p>",
   "B": "<p>Illuminated groove count is determined by beam footprint, not the sawtooth purpose.</p>",
   "D": "<p>Equal order strength is the opposite of a practical blaze goal.</p>"
  }
 },
 "MCQ-17": {
  "answer": "D",
  "page": 10,
  "why": "<p>At normal incidence the incident sine is zero. Substitute the order and divide the wavelength by the groove spacing in matching units.</p><span class=\"fl-display\">\\sin\\theta_{\\rm out}=0+\\frac{(1)(0.60\\,\\mu\\mathrm m)}{2.0\\,\\mu\\mathrm m}=0.30.</span><p>Taking the inverse sine in degrees gives <span class=\"fl-inline\">\\theta_{\\rm out}\\simeq17.5^\\circ</span>. Using <span class=\"fl-inline\">0.30</span> itself as an angle in radians would give only the small-angle approximation.</p>",
  "other": {
   "A": "<p>Its sine is about <i>0.150</i>, half the required value.</p>",
   "B": "<p>This angle would require <span class=\"fl-inline\">\\lambda/d=\\sin30^\\circ=0.50</span>, so a first-order wavelength of <span class=\"fl-inline\">1.0\\,\\mu\\mathrm m</span>.</p>",
   "C": "<p>This angle has sine about <span class=\"fl-inline\">0.60</span>, twice the required ratio. It corresponds to second order for the same spacing and wavelength.</p>"
  }
 },
 "MCQ-18": {
  "answer": "C",
  "page": 10,
  "why": "<p>Let <span class=\"fl-inline\">u</span> run from <span class=\"fl-inline\">-1/2</span> to <span class=\"fl-inline\">1/2</span> across the line. The phase varies linearly as <span class=\"fl-inline\">\\Phi u</span>, so the normalized amplitude is</p><span class=\"fl-display\">\\int_{-1/2}^{1/2} e^{i\\Phi u}\\,du=\\frac{\\sin(\\Phi/2)}{\\Phi/2}.</span><p>Square its magnitude for the intensity. At <span class=\"fl-inline\">\\Phi=0</span> the integrand is one, which gives the continuous central value directly.</p>",
  "other": {
   "A": "<p>A cosine pattern has periodic equal maxima rather than a single central envelope with weakening lobes.</p>",
   "B": "<p>A real exponential decay is not the transform of a uniform finite line.</p>",
   "D": "<p>This grows without bound and has no diffraction zeros.</p>"
  }
 },
 "MCQ-19": {
  "answer": "B",
  "page": 10,
  "why": "<p>Compare the two products that determine angle at fixed groove spacing and incidence.</p><span class=\"fl-display\">(1)(600\\,\\mathrm{nm})=(2)(300\\,\\mathrm{nm}).</span><p>The grating sends the two wavelengths in the same direction even though their frequencies differ by a factor of two. A filter or another dispersing element can separate overlapping orders.</p>",
  "other": {
   "A": "<p>The two wavelengths have different frequencies in vacuum.</p>",
   "C": "<p>Grating period is a fixed property of the device.</p>",
   "D": "<p>Second order occurs at a nonzero angle whenever allowed.</p>"
  }
 },
 "MCQ-20": {
  "answer": "B",
  "page": 10,
  "why": "<p>For a fixed order <span class=\"fl-inline\">m</span> and grating spacing <span class=\"fl-inline\">d</span>, differentiate <span class=\"fl-inline\">d\\sin\\theta=m\\lambda</span> with respect to wavelength. The chain rule gives <span class=\"fl-inline\">d\\cos\\theta\\,(d\\theta/d\\lambda)=m</span>, so</p><span class=\"fl-display\">\\frac{d\\theta}{d\\lambda}=\\frac{m}{d\\cos\\theta}.</span><p>The angular separation per unit wavelength grows near grazing angles. Usable resolution also depends on peak width and detection efficiency.</p>",
  "other": {
   "A": "<p>This is the reciprocal of the correct derivative.</p>",
   "C": "<p>It has the wrong dimensions and angular dependence.</p>",
   "D": "<p>It is dimensionless rather than radians per length.</p>"
  }
 },
 "MCQ-21": {
  "answer": "A",
  "page": 11,
  "why": "<p>At a principal maximum of order <span class=\"fl-inline\">m</span>, a small wavelength change shifts the angle by <span class=\"fl-inline\">|\\delta\\theta|\\simeq |m|\\Delta\\lambda/(d\\cos\\theta)</span>. The nearest zero of the original line is about <span class=\"fl-inline\">\\lambda/(Nd\\cos\\theta)</span> away.</p><p>Equate these angular distances for the Rayleigh criterion, away from grazing emergence.</p><span class=\"fl-display\">|m|\\Delta\\lambda=\\frac{\\lambda}{N},</span><span class=\"fl-display\">R=\\frac{\\lambda}{\\Delta\\lambda}=|m|N.</span><p>Only the grooves inside the illuminated footprint contribute to <span class=\"fl-inline\">N</span>.</p>",
  "other": {
   "B": "<p>It predicts worse resolution from more lines.</p>",
   "C": "<p>Higher order increases angular dispersion. At fixed illuminated groove count this improves ideal resolution in proportion to order magnitude.</p>",
   "D": "<p>Resolving power is dimensionless, while this expression has wavelength units.</p>"
  }
 },
 "MCQ-22": {
  "answer": "D",
  "page": 11,
  "why": "<p>For a uniformly illuminated ideal grating the Rayleigh resolving power is the product of order magnitude and illuminated groove count.</p><span class=\"fl-display\">\\frac{\\lambda}{\\Delta\\lambda}=|m|N=2(5000)=10{,}000.</span><p>Thus <span class=\"fl-inline\">\\Delta\\lambda=600\\ \\mathrm{nm}/10{,}000=0.060\\ \\mathrm{nm}</span>. Illuminating twice as many lines at the same order would halve this ideal separation.</p>",
  "other": {
   "A": "<p>It corresponds to resolving power only <i>1000</i>.</p>",
   "B": "<p>It misses the second-order improvement by a factor of two.</p>",
   "C": "<p>It is too optimistic by a factor of two.</p>"
  }
 },
 "MCQ-23": {
  "answer": "D",
  "page": 11,
  "why": "<p>Two frequencies separated by <span class=\"fl-inline\">\\Delta\\nu</span> accumulate a relative phase <span class=\"fl-inline\">2\\pi\\Delta\\nu\\,T</span> across a delay span <span class=\"fl-inline\">T</span>. Requiring about one turn of relative phase gives</p><span class=\"fl-display\">2\\pi\\Delta\\nu\\,T\\sim2\\pi,\\qquad \\Delta\\nu\\sim1/T.</span><p>Increasing a coherent delay span from <span class=\"fl-inline\">1\\,\\mathrm{ms}</span> to <span class=\"fl-inline\">10\\,\\mathrm{ms}</span> reduces this frequency scale from <span class=\"fl-inline\">1000</span> to <span class=\"fl-inline\">100\\,\\mathrm{Hz}</span>. The precise coefficient depends on the weighting and resolution criterion.</p>",
  "other": {
   "A": "<p>Short wavelength alone does not replace the need for phase accumulation over delay.</p>",
   "B": "<p>Fewer coherent contributors usually shorten effective delay and worsen discrimination.</p>",
   "C": "<p>Smaller <i>T</i> makes <i>1/T</i> larger, giving poorer resolution.</p>"
  }
 },
 "MCQ-24": {
  "answer": "B",
  "page": 11,
  "why": "<p>Place the central maximum of one point-source pattern on the first minimum of another identical pattern. This defines the usual Rayleigh separation. For instance, a clear circular pupil at small angles gives</p><span class=\"fl-display\">\\Delta\\theta_{\\rm R}\\simeq1.22\\,\\lambda/D.</span><p>The measured dip depends on the source strengths and instrument response. A reliable estimate of two positions may be possible closer together with a known model and low noise, or require wider spacing in noisy data.</p>",
  "other": {
   "A": "<p>Statistical fitting can sometimes distinguish closer sources when response and noise are known.</p>",
   "C": "<p>It is used for optical, radio, acoustic, and other wave instruments.</p>",
   "D": "<p>The criterion concerns relative peak and zero positions, not equal brightness.</p>"
  }
 },
 "MCQ-25": {
  "answer": "C",
  "page": 12,
  "why": "<p>For a clear circular pupil the far-field amplitude is proportional to <span class=\"fl-inline\">2J_1(u)/u</span>, with <span class=\"fl-inline\">u=\\pi D\\sin\\theta/\\lambda</span>. The first positive zero of <span class=\"fl-inline\">J_1</span> is near <span class=\"fl-inline\">3.832</span>, giving</p><span class=\"fl-display\">\\sin\\theta_1\\approx\\frac{3.832}{\\pi}\\frac{\\lambda}{D}.</span><p>At small angles <span class=\"fl-inline\">\\theta_1\\approx1.22\\lambda/D</span> radians. The coefficient comes from the circular geometry and changes for other pupil shapes.</p>",
  "other": {
   "A": "<p>This coefficient does not match the first zero of a circular-aperture transform.</p>",
   "B": "<p>It has length units rather than angle.</p>",
   "D": "<p>It increases with aperture size and is not a small diffraction angle.</p>"
  }
 },
 "MCQ-26": {
  "answer": "A",
  "page": 12,
  "why": "<p>The diameter is <span class=\"fl-inline\">D/\\lambda=10.0/0.100=100</span> wavelengths. For a uniformly illuminated circular aperture, divide the first-zero coefficient by this ratio.</p><span class=\"fl-display\">\\theta_1\\simeq1.22\\frac{\\lambda}{D}=\\frac{1.22}{100}=0.0122\\,\\mathrm{rad}.</span><p>This is about <span class=\"fl-inline\">0.699^\\circ</span> from the axis to the first dark ring. The diameter across the central lobe is twice that angle.</p>",
  "other": {
   "B": "<p>This is too large by a factor of ten and would correspond to a one-metre dish.</p>",
   "C": "<p>A beam exceeding one radian is inconsistent with an aperture one hundred wavelengths wide.</p>",
   "D": "<p>Inverting the aperture formula for this angle would require <span class=\"fl-inline\">D\\simeq149\\,\\mathrm m</span>, about fifteen times the specified diameter.</p>"
  }
 },
 "MCQ-27": {
  "answer": "C",
  "page": 12,
  "why": "<p>At a point on the dish a height <span class=\"fl-inline\">z</span> above the vertex, the distance to the focus is <span class=\"fl-inline\">z+f</span> for focal length <span class=\"fl-inline\">f</span>. An axial plane wave starting at height <span class=\"fl-inline\">H</span> travels <span class=\"fl-inline\">H-z</span> to reach that point.</p><span class=\"fl-display\">(H-z)+(z+f)=H+f.</span><p>Every ray has the same total path in a common medium, so the contributions add coherently at the feed. The finite dish diameter still limits angular resolution.</p>",
  "other": {
   "A": "<p>Finite diameter always leaves an aperture diffraction pattern.</p>",
   "B": "<p>Geometry changes phase paths, not the source frequency or wavelength.</p>",
   "D": "<p>An ordinary reflector is reciprocal; nonreciprocity is not its focusing mechanism.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 12,
  "why": "<p>Exchange a transmitting antenna and a probe, keeping frequency, direction, polarization matching and the surroundings fixed. In a linear reciprocal system the coupling of the corresponding modes is unchanged.</p><p>For example, if the normalized transmitted power pattern is <span class=\"fl-inline\">1/4</span> of its maximum in a given direction, the matched normalized receive power sensitivity is also <span class=\"fl-inline\">1/4</span> there. The absolute powers need not agree. Nonreciprocal bias or time modulation can invalidate this comparison.</p>",
  "other": {
   "A": "<p>Electronics and source power differ between operating modes; reciprocity does not equate raw powers.</p>",
   "C": "<p>Directionality is exactly what antenna patterns describe.</p>",
   "D": "<p>Reciprocal loss remains loss in both directions rather than vanishing.</p>"
  }
 },
 "MCQ-29": {
  "answer": "A",
  "page": 13,
  "why": "<p>At normal incidence between transparent nonmagnetic media, the reflected electric field referred to the same transverse axis has amplitude coefficient</p><span class=\"fl-display\">r=\\frac{n_1-n_2}{n_1+n_2}.</span><p>For <span class=\"fl-inline\">n_2&gt;n_1</span> this is negative, which adds <span class=\"fl-inline\">\\pi</span> to the reflected field phase. A film calculation must compare the two reflection phases as well as the extra propagation phase.</p>",
  "other": {
   "B": "<p>Boundary index ordering can create a relative phase reversal.</p>",
   "C": "<p>A stationary passive boundary preserves temporal frequency.</p>",
   "D": "<p>Reflection phase is dimensionless and not a one-metre path addition.</p>"
  }
 },
 "MCQ-30": {
  "answer": "D",
  "page": 13,
  "why": "<p>The air-to-film reflection reverses the field sign, while the film-to-air reflection does not. At normal incidence the extra round trip must supply another <span class=\"fl-inline\">\\pi</span> for the two reflected fields to align at the first maximum.</p><span class=\"fl-display\">2nt=\\lambda/2,\\qquad t=\\frac{\\lambda}{4n}.</span><p>With <span class=\"fl-inline\">\\lambda=600\\ \\mathrm{nm}</span> and <span class=\"fl-inline\">n=1.50</span>, the thickness is <span class=\"fl-inline\">100\\ \\mathrm{nm}</span>.</p>",
  "other": {
   "A": "<p>This is half the first constructive thickness.</p>",
   "B": "<p>It corresponds to <i>λ/(2n)</i>, a destructive condition with one reversal.</p>",
   "C": "<p>It ignores index and round-trip travel.</p>"
  }
 },
 "MCQ-31": {
  "answer": "A",
  "page": 13,
  "why": "<p>At internal angle <span class=\"fl-inline\">\\theta_t</span> the normal wave number in a film of index <span class=\"fl-inline\">n</span> is <span class=\"fl-inline\">k_z=(2\\pi/\\lambda_0)n\\cos\\theta_t</span>. The two reflected contributions acquire a round-trip propagation phase difference</p><span class=\"fl-display\">\\Delta\\phi_{\\rm prop}=2k_z t=\\frac{4\\pi nt\\cos\\theta_t}{\\lambda_0}.</span><p>With fixed thickness <span class=\"fl-inline\">t</span> and unchanged reflection phase shifts, increasing <span class=\"fl-inline\">\\theta_t</span> reduces the wavelength reinforced at a given order for nearly constant <span class=\"fl-inline\">n</span>. Polarization can also affect how bright that color appears.</p>",
  "other": {
   "B": "<p>Observer motion in this context changes viewing direction, not source frequency.</p>",
   "C": "<p>The physical thickness stays fixed. It is the normal component of the wave vector that changes as the viewing angle varies.</p>",
   "D": "<p>Fresnel reflection phase is governed systematically by indices, angle, and polarization.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 13,
  "why": "<p>A ray scattered from the next deeper lattice plane travels an extra <span class=\"fl-inline\">d\\sin\\theta</span> on the incoming leg and the same extra distance on the outgoing leg. Constructive interference requires</p><span class=\"fl-display\">2d\\sin\\theta=m\\lambda.</span><p>Here <span class=\"fl-inline\">\\theta</span> is measured from the lattice planes. The angle between the incident and scattered beams is <span class=\"fl-inline\">2\\theta</span>.</p>",
  "other": {
   "A": "<p>It uses the wrong trigonometric projection and order placement.</p>",
   "B": "<p><i>N</i> belongs to a finite grating width, not a crystal plane spacing condition.</p>",
   "D": "<p>It is dimensionally wrong unless <i>m</i> carried inverse-length units.</p>"
  }
 },
 "MCQ-33": {
  "answer": "D",
  "page": 14,
  "why": "<p>For lattice planes a distance <span class=\"fl-inline\">d</span> apart the first Bragg order needs <span class=\"fl-inline\">\\sin\\theta=\\lambda/(2d)</span>. For example, let <span class=\"fl-inline\">d=0.20\\,\\mathrm{nm}</span> and use x-rays with <span class=\"fl-inline\">\\lambda=0.10\\,\\mathrm{nm}</span>.</p><span class=\"fl-display\">\\sin\\theta=\\frac{0.10}{2(0.20)}=0.25.</span><p>The resulting angle is about <span class=\"fl-inline\">14.5^\\circ</span> to the planes. Visible light at <span class=\"fl-inline\">500\\,\\mathrm{nm}</span> would require a sine of <span class=\"fl-inline\">1250</span> for this order, which is impossible.</p>",
  "other": {
   "A": "<p>X-rays carry momentum and exchange it during scattering.</p>",
   "B": "<p>Some crystals transmit visible light; universal absorption is false.</p>",
   "C": "<p>Radiation does not enlarge the lattice to optical scale.</p>"
  }
 },
 "MCQ-34": {
  "answer": "C",
  "page": 14,
  "why": "<p>At a lattice peak the cells contribute in step. Within each cell the atoms can still have different phases. If two identical scatterers have amplitude <span class=\"fl-inline\">f</span> and relative phase <span class=\"fl-inline\">\\phi</span>, the cell contributes</p><span class=\"fl-display\">F=f(1+e^{i\\phi}),\\qquad |F|^2=4|f|^2\\cos^2(\\phi/2).</span><p>This intensity factor can range from zero to <span class=\"fl-inline\">4|f|^2</span>. A lattice direction can satisfy Bragg geometry while the arrangement inside each cell extinguishes the peak.</p>",
  "other": {
   "A": "<p>Shape affects broadening, but atomic basis strongly controls individual peak intensities.</p>",
   "B": "<p>Temperature modifies intensities through motion but is not the sole determinant.</p>",
   "D": "<p>Adding atomic intensities first destroys interference and structural phase information.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 14,
  "why": "<p>Divide the opening into small patches. In the scalar aperture approximation assign each patch the local incident field and propagate its contribution to the observation point with the appropriate distance and phase. Add these complex contributions.</p><p>The patches represent boundary data for the transmitted wave. Their phases remain related under coherent illumination. No extra particles or powered emitters need to be placed in the opening.</p>",
  "other": {
   "B": "<p>Removing material does not create suspended atoms in the hole.</p>",
   "C": "<p>Their prescribed relative phase is essential to the diffraction pattern.</p>",
   "D": "<p>The method applies across wave phenomena within its approximation.</p>"
  }
 },
 "MCQ-36": {
  "answer": "C",
  "page": 14,
  "why": "<p>A contribution originating a distance <span class=\"fl-inline\">h</span> from the axis travels the hypotenuse of a right triangle to the detector. Subtract the axial distance and rationalize.</p><span class=\"fl-display\">\\Delta r=\\sqrt{s^2+h^2}-s</span><span class=\"fl-display\">=\\frac{h^2}{\\sqrt{s^2+h^2}+s}\\simeq\\frac{h^2}{2s}.</span><p>The approximation requires <span class=\"fl-inline\">|h|\\ll s</span>. Multiplying by <span class=\"fl-inline\">2\\pi/\\lambda</span> gives the quadratic propagation phase <span class=\"fl-inline\">\\pi h^2/(\\lambda s)</span>.</p>",
  "other": {
   "A": "<p>It has area units, not length.</p>",
   "B": "<p>The ratio <span class=\"fl-inline\">h/s</span> is a small angle scale with no length units. The requested difference must have units of distance.</p>",
   "D": "<p>This expression grows without bound when <span class=\"fl-inline\">h</span> approaches zero. The paths actually become identical on the axis.</p>"
  }
 },
 "MCQ-37": {
  "answer": "B",
  "page": 14,
  "why": "<p>Use a dimensionless transverse coordinate <span class=\"fl-inline\">u</span> so the quadratic phase is <span class=\"fl-inline\">\\pi u^2/2</span>. The Cornu spiral plots the real and imaginary parts of the running integral</p><span class=\"fl-display\">F(u)=\\int_0^u e^{i\\pi v^2/2}\\,dv.</span><p>An opening between <span class=\"fl-inline\">u_1</span> and <span class=\"fl-inline\">u_2</span> gives an amplitude proportional to the directed chord <span class=\"fl-inline\">F(u_2)-F(u_1)</span>. Squaring the chord length gives the corresponding intensity factor.</p>",
  "other": {
   "A": "<p>The spiral lives in amplitude space, not physical space.</p>",
   "C": "<p>Real screen edges need not be spiral shaped.</p>",
   "D": "<p>The two axes are accumulated cosine and sine contributions. Neither axis is the optical frequency.</p>"
  }
 },
 "MCQ-38": {
  "answer": "D",
  "page": 15,
  "why": "<p>For a coherent field at the ideal straight edge the available half-plane contributes half the unobstructed complex amplitude. Square the amplitude ratio to obtain the intensity ratio.</p><span class=\"fl-display\">\\frac{I_{\\rm edge}}{I_{\\rm free}}=\\left|\\frac12\\right|^2=\\frac14.</span><p>This result applies exactly on the geometrical shadow boundary. Moving the detector changes the phasor sum and the ratio.</p>",
  "other": {
   "A": "<p>This linearly maps amplitude to intensity.</p>",
   "B": "<p>Blocking cannot double intensity by the stated half-amplitude condition.</p>",
   "C": "<p>It squares and then introduces an extra factor of two.</p>"
  }
 },
 "MCQ-39": {
  "answer": "A",
  "page": 15,
  "why": "<p>At a detector near a straight edge, the field is a sum of contributions with different propagation phases. Suppose the field from the region left open has amplitude <span class=\"fl-inline\">1.1</span> and the part about to be covered contributes <span class=\"fl-inline\">-0.1</span> in the same units.</p><span class=\"fl-display\">I_{\\rm before}\\propto|1.1-0.1|^2=1,</span><span class=\"fl-display\">I_{\\rm after}\\propto|1.1|^2=1.21.</span><p>This example illustrates how removing an opposing contribution can increase the intensity at a point. Actual edge fringes follow from the Fresnel integral over the region left open.</p>",
  "other": {
   "B": "<p>Passive diffraction redistributes energy and does not create it.</p>",
   "C": "<p>Vacuum propagation speed is unchanged beside the edge.</p>",
   "D": "<p>Intensity is nonnegative; complex amplitude carries sign and phase.</p>"
  }
 },
 "MCQ-40": {
  "answer": "B",
  "page": 15,
  "why": "<p>For a plane incident wave and an aperture extending a distance <span class=\"fl-inline\">a</span> from its center, the excess path at the rim is approximately <span class=\"fl-inline\">a^2/(2s)</span>. Its phase relative to the center is</p><span class=\"fl-display\">\\Delta\\phi\\simeq\\frac{2\\pi}{\\lambda}\\frac{a^2}{2s}=\\pi N_F.</span><p>When <span class=\"fl-inline\">N_F\\ll1</span> the quadratic phase is small. The angular phase variation is still present and produces the far-field diffraction pattern. A nearby source or a lens can change this phase estimate.</p>",
  "other": {
   "A": "<p>Large, not small, Fresnel number signals strong near-field structure for this simple comparison.</p>",
   "C": "<p>Fraunhofer diffraction is still wave behavior, not the elimination of diffraction.</p>",
   "D": "<p>Total internal reflection concerns refractive-index boundaries.</p>"
  }
 },
 "MCQ-41": {
  "answer": "B",
  "page": 15,
  "why": "<p>Let two ideal complementary screens have transmission functions <span class=\"fl-inline\">t</span> and <span class=\"fl-inline\">1-t</span>. Their sum is unity, so linear scalar propagation gives</p><span class=\"fl-display\">E_{\\rm opening}+E_{\\rm obstacle}=E_{\\rm free}.</span><p>Away from the direct beam in the far field, the unobstructed contribution is negligible. The two diffracted amplitudes there are opposite and give equal intensities. This explains the related patterns of a circular hole and a disk of matching size.</p>",
  "other": {
   "A": "<p>Coincident grating orders compare different combinations of wavelength and order. Complementary screens exchange the open and covered areas at the same wavelength.</p>",
   "C": "<p>Phase and group velocity involve dispersion.</p>",
   "D": "<p>The relation follows from linear propagation of fields through complementary apertures. It does not require any particular pair of detectors.</p>"
  }
 },
 "MCQ-42": {
  "answer": "D",
  "page": 16,
  "why": "<p>For complex displacement <span class=\"fl-inline\">x(t)=x_0e^{i\\omega t}</span> the velocity is <span class=\"fl-inline\">i\\omega x(t)</span>. Apply the same derivative factor a second time.</p><span class=\"fl-display\">\\ddot x=(i\\omega)^2x=-\\omega^2x_0e^{i\\omega t}.</span><p>The negative sign is the half-cycle phase difference between acceleration and displacement. Taking real parts preserves that relation.</p>",
  "other": {
   "A": "<p>This is velocity, the first derivative.</p>",
   "B": "<p>The second derivative introduces a negative sign because <i>i<sup>2</sup>=-1</i>.</p>",
   "C": "<p>Integration would not produce this form for acceleration.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 16,
  "why": "<p>The detector height <span class=\"fl-inline\">z</span> stays fixed as the ring radius <span class=\"fl-inline\">\\rho</span> changes. Differentiate the squared distances and cancel the factor of two.</p><span class=\"fl-display\">2r\\,dr=2\\rho\\,d\\rho,\\qquad\\frac{\\rho\\,d\\rho}{r}=dr.</span><p>Thus the ring area factor cancels the point-source <span class=\"fl-inline\">1/r</span> dependence, and the lower integration limit changes from <span class=\"fl-inline\">\\rho=0</span> to <span class=\"fl-inline\">r=z</span> for <span class=\"fl-inline\">z&gt;0</span>.</p>",
  "other": {
   "B": "<p><i>z</i> is held fixed while integrating over the sheet radius.</p>",
   "C": "<p>It introduces a zero differential <i>dz</i>.</p>",
   "D": "<p>Radial distance obeys a square-root relation, not a linear sum.</p>"
  }
 },
 "MCQ-44": {
  "answer": "D",
  "page": 16,
  "why": "<p>Stop at a finite upper limit <span class=\"fl-inline\">R</span> to examine the endpoint directly.</p><span class=\"fl-display\">\\int_z^R e^{-ikr}\\,dr=\\frac{e^{-ikz}-e^{-ikR}}{ik}.</span><p>As <span class=\"fl-inline\">R</span> grows, the second phasor keeps unit magnitude and rotates indefinitely. Choosing successive endpoints a full or half cycle beyond <span class=\"fl-inline\">z</span> produces different limiting sequences. A particular finite aperture gives a finite integral, but there is no unique sharp-edge limit.</p>",
  "other": {
   "A": "<p>Units do not cause convergence failure.</p>",
   "B": "<p>The lower limit <i>z</i> is positive.</p>",
   "C": "<p><i>|e<sup>−ikr</sup>|=1</i>; it neither grows nor decays.</p>"
  }
 },
 "MCQ-45": {
  "answer": "B",
  "page": 16,
  "why": "<p>Write the sheet current as <span class=\"fl-inline\">K_x=\\eta qv_x</span>. Oppositely traveling outgoing waves have opposite magnetic fields at the sheet. Their jump fixes the electric field at the sheet to <span class=\"fl-inline\">-Z_0K_x/2</span>. Propagation to <span class=\"fl-inline\">z&gt;0</span> gives</p><span class=\"fl-display\">E_x(z,t)=-\\frac{K_x(t-z/c)}{2\\epsilon_0c}.</span><p>The ideal plane wave retains its magnitude with distance, but a change in current still takes time <span class=\"fl-inline\">z/c</span> to arrive.</p>",
  "other": {
   "A": "<p>The ideal infinite-sheet result has no <i>1/z<sup>2</sup></i> amplitude decay.</p>",
   "C": "<p>Field is linear in source current in this regime and retains phase.</p>",
   "D": "<p>It does not grow with observation distance.</p>"
  }
 },
 "MCQ-46": {
  "answer": "B",
  "page": 17,
  "why": "<p>A uniform infinite current sheet has no distinguished transverse position. With identical vacuum half-spaces, the tangential electric field at the sheet is continuous and the outgoing magnetic fields have opposite signs. For an <span class=\"fl-inline\">x</span>-directed surface current <span class=\"fl-inline\">K_x</span> their jump gives</p><span class=\"fl-display\">K_x=H_y^- - H_y^+=-2E_x/Z_0.</span><p>Above the sheet the outgoing wave is therefore</p><span class=\"fl-display\">E_x(z,t)=-\\frac{Z_0}{2}K_x(t-z/c).</span><p>Distance changes the delay. The flux per unit area stays constant because there is no geometric spreading of this ideal plane wave.</p>",
  "other": {
   "A": "<p>The delay is still <span class=\"fl-inline\">z/c</span>. The absence of spreading comes from the source geometry, with no change to the wave speed.</p>",
   "C": "<p>Each charge still has the ordinary radiation field; the sum changes overall geometry.</p>",
   "D": "<p>A plane wave with peak field <span class=\"fl-inline\">E_0</span> carries mean power <span class=\"fl-inline\">E_0^2/(2Z_0)</span> per unit area, even when that value is constant along the propagation direction.</p>"
  }
 },
 "MCQ-47": {
  "answer": "D",
  "page": 17,
  "why": "<p>The undamped exponential has modulus one for every finite real argument. To define the outgoing integral, insert a decaying factor first and keep <span class=\"fl-inline\">\\varepsilon&gt;0</span> while taking the upper limit to infinity.</p><span class=\"fl-display\">\\int_z^\\infty e^{-(\\varepsilon+ik)r}\\,dr=\\frac{e^{-(\\varepsilon+ik)z}}{\\varepsilon+ik}.</span><p>Only then take <span class=\"fl-inline\">\\varepsilon\\to0^+</span>, obtaining <span class=\"fl-inline\">e^{-ikz}/(ik)</span>. Setting <span class=\"fl-inline\">\\varepsilon=0</span> before integration would restore the rotating endpoint.</p>",
  "other": {
   "A": "<p>An oscillatory exponential has unit magnitude and no ordinary value at an infinite phase.</p>",
   "B": "<p>The notation indicates an order of limits. It assigns no algebraic property to an object called infinity.</p>",
   "C": "<p>The frequency stays positive during both limits. Setting it to zero would remove the very oscillations under discussion.</p>"
  }
 },
 "MCQ-48": {
  "answer": "A",
  "page": 17,
  "why": "<p>Take a unit length in the sheet perpendicular to the drift. In time <span class=\"fl-inline\">dt</span> the charges crossing that line occupy a strip of width <span class=\"fl-inline\">v\\,dt</span>. With <span class=\"fl-inline\">\\eta</span> particles per unit area the signed charge crossing per unit length is <span class=\"fl-inline\">\\eta qv\\,dt</span>.</p><span class=\"fl-display\">\\mathbf K=\\eta q\\mathbf v,\\qquad [K]=\\mathrm{A/m}.</span><p>This surface current determines the tangential magnetic-field jump and hence the emitted plane wave for equal vacuum half-spaces.</p>",
  "other": {
   "B": "<p>Gravity is unrelated to the electromagnetic sheet radiation.</p>",
   "C": "<p>Thermal flux does not represent moving electric charge.</p>",
   "D": "<p>Magnetic monopole density is neither required nor observed here.</p>"
  }
 },
 "MCQ-49": {
  "answer": "D",
  "page": 17,
  "why": "<p>Let <span class=\"fl-inline\">a</span> characterize the finite emitting radius. At large distance <span class=\"fl-inline\">z</span> the path excess of the rim over the center is about <span class=\"fl-inline\">a^2/(2z)</span>. Once <span class=\"fl-inline\">a^2/(\\lambda z)\\ll1</span>, the source is in the far-field regime for this observation.</p><p>For a fixed finite area, summing the elementary <span class=\"fl-inline\">1/z</span> fields now leaves that distance factor in the amplitude. The angular pattern reflects the aperture. Taking <span class=\"fl-inline\">a\\to\\infty</span> first would invalidate the small-phase estimate.</p>",
  "other": {
   "A": "<p>Exact plane-wave behavior requires effectively infinite translational symmetry; finite size matters.</p>",
   "B": "<p>A finite oscillating current distribution can radiate. Its finite footprint produces angular structure and, far away, geometric spreading.</p>",
   "C": "<p>Each contribution still arrives after a propagation delay. Large distance permits a controlled expansion of those delays while preserving their phase differences.</p>"
  }
 },
 "MCQ-50": {
  "answer": "A",
  "page": 18,
  "why": "<p>Determine the phase of each contribution from its source phase and path. Combine the fields and take the squared magnitude only after summation.</p><span class=\"fl-display\">I\\propto\\left|\\sum_j A_j e^{i\\phi_j}\\right|^2.</span><p>Two equal contributions at relative phase <span class=\"fl-inline\">\\pi</span> give zero. Squaring each separately would assign the same intensity to this dark point and to the bright point where their phases agree.</p>",
  "other": {
   "B": "<p>This loses the interference terms. The final square root would also return an amplitude scale instead of intensity.</p>",
   "C": "<p>A shared average phase would falsely align even opposite phasors that must cancel.</p>",
   "D": "<p>The <span class=\"fl-inline\">N^2</span> multiplier applies to <span class=\"fl-inline\">N</span> identical aligned fields. Other observing directions generally give other phase relations.</p>"
  }
 },
 "FRQ-01": {
  "page": 22,
  "why": "<p><b>Model response</b></p><p>(a) The geometric series gives</p><span class=\"fl-display\">E=A\\frac{1-e^{iN\\phi}}{1-e^{i\\phi}}=Ae^{i(N-1)\\phi/2}\\frac{\\sin (N\\phi/2)}{\\sin (\\phi/2)}.</span><p>(b) The exponential prefactor has unit magnitude, so</p><span class=\"fl-display\">I=I_0\\frac{\\sin ^2(N\\phi /2)}{\\sin ^2(\\phi /2)}</span><p>(c) Since <i>sin x≈ x</i>, the ratio tends to <i>N</i>. In-phase fields give amplitude <i>NA</i> and intensity <i>N<sup>2</sup>I<sub>0</sub></i>.</p><p>(d) The nearest numerator zeros are <i>Nφ/2=±π</i>, or <i>φ=±2π/N</i>. High intensity occupies a narrowing directional region and is balanced by cancellation elsewhere; total power depends on angular integration and source drive, not peak alone.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 geometric ratio, 1 sine form, 1 overall phase. (b) 1 modulus, 1 correct ratio squared, 1 reference to <i>I<sub>0</sub></i>. (c) 1 limit, 1 amplitude, 1 intensity. (d) 1 zero condition, 1 locations, 1 redistribution explanation. Total: 12.</p><p><b>Acceptable alternatives.</b> A phasor-circle chord derivation earns full credit.</p><p><b>Common errors.</b> Calling every zero-over-zero point a minimum; adding intensities first; claiming peak intensity equals total power.</p>"
 },
 "FRQ-02": {
  "page": 22,
  "why": "<p><b>Model response</b></p><p>(a) At <i>φ=0</i>, <i>E=8A</i> and <i>I=64I<sub>0</sub></i>.</p><p>(b) A closed polygon of eight equal arrows gives zero resultant. The smallest positive step that closes it is one full turn divided among the eight phasors.</p><span class=\"fl-display\">\\phi_1=\\frac{2\\pi }8=\\frac{\\pi }4=45^\\circ.</span><p>(c) At <i>φ=π/2</i>, eight phasors advance by quarter-turns and make two complete four-sided loops. Hence <i>E=0</i> and <i>I=0</i>. The sine formula agrees because <i>sin(8φ/2)=sin2π=0</i>.</p><p>(d) With comparable power per oscillator, doubling to <i>16</i> makes the peak amplitude double relative to the eight-source case and peak intensity quadruple, while the phase width to first zero halves. Integrated directional power grows on the scale of source count, not peak square.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 amplitude, 1 intensity, 1 comparison. (b) 1 formula, 1 radians, 1 degrees. (c) 1 polygon description, 1 zero amplitude, 1 intensity/formula check. (d) 1 peak scaling, 1 width scaling, 1 power qualification. Total: 12.</p><p><b>Acceptable alternatives.</b> Direct geometric-series evaluation at <i>π/2</i> is acceptable.</p><p><b>Common errors.</b> Reporting <i>8I<sub>0</sub></i> at coherence; using <i>π/8</i> for the first zero; confusing two completed loops with enhancement.</p>"
 },
 "FRQ-03": {
  "page": 23,
  "why": "<p><b>Model response</b></p><p>(a) Add the programmed feed phase to the propagation phase <span class=\"fl-inline\">kd\\sin\\theta</span>. The half-wavelength spacing makes <span class=\"fl-inline\">kd=\\pi</span>, with <span class=\"fl-inline\">\\theta</span> measured from broadside.</p><span class=\"fl-display\">\\phi(\\theta )=-\\frac{\\pi }2+2\\pi \\frac{0.50\\lambda }{\\lambda }\\sin \\theta =-\\frac{\\pi }2+\\pi \\sin \\theta .</span><p>(b) Set <i>φ=0</i>: <i>sinθ<sub>0</sub>=0.500</i>, so <i>θ<sub>0</sub>=30.0°</i>.</p><p>(c) First zeros satisfy <i>φ=±2π/16=±π/8</i>. Thus <i>sinθ=0.500±0.125</i>. The two nulls are <i>22.0°</i> and <i>38.7°</i>, offsets about <i>-8.0°</i> and <i>+8.7°</i>.</p><p>(d) Half-wavelength sampling prevents adjacent contributors from accumulating enough spatial phase to create most extra propagating aliases within ordinary steering range. Larger spacing can make distinct angles share phase modulo <i>2π</i>, producing grating lobes.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 general relation, 1 substitution, 1 simplification. (b) 1 maximum condition, 1 sine, 1 angle. (c) 1 phase offsets, 1 sine values, 1 angles. (d) 1 sampling idea, 1 alias explanation, 1 spacing comparison. Total: 12.</p><p><b>Acceptable alternatives.</b> A numerical array-factor plot can establish part (c).</p><p><b>Common errors.</b> Measuring from the array line instead of normal; omitting drive phase; assuming null offsets are exactly symmetric in angle rather than sine.</p>"
 },
 "FRQ-04": {
  "page": 23,
  "why": "<p><b>Model response</b></p><p>(a) Array T has a broader main lobe because reducing edge contributions decreases effective aperture width. Array U is narrower.</p><p>(b) T has lower sidelobes. A uniform aperture stops abruptly at its edges, introducing strong high-spatial-frequency content; a smooth taper softens the discontinuity.</p><p>(c) Peak intensity is one angular sample. Total power requires integrating the pattern and accounting for source drive and coupling. A narrow high peak can coexist with deep suppression elsewhere.</p><p>(d) Drive both arrays at the same frequency and calibrated total input. Rotate a far-field detector and plot normalized intensity <i>I/I<sub>max</sub></i> against <i>u=Lsinθ/λ</i>. Compare first-null width, full width at half maximum, and highest sidelobe in decibels while holding length, frequency, polarization, and total power fixed.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 each comparison, 1 effective-width reason. (b) 1 sidelobe comparison, 1 edge discontinuity, 1 smooth-taper link. (c) 1 local versus integral, 1 redistribution, 1 source-power caveat. (d) 1 viable scan, 1 normalized axes/metrics, 1 controls. Total: 12.</p><p><b>Acceptable alternatives.</b> A camera focal-plane measurement is valid if it samples the full angular pattern.</p><p><b>Common errors.</b> Claiming taper narrows the main beam; comparing unnormalized input powers; equating peak with total energy.</p>"
 },
 "FRQ-05": {
  "page": 24,
  "why": "<p><b>Model response</b></p><p>(a) The groove density is a number per unit length. Take its reciprocal, then convert millimetres to micrometres so the spacing can be compared directly with the wavelength.</p><span class=\"fl-display\">d=\\frac{1.00\\,\\mathrm{mm}}{800}=1.25\\,\\mu\\mathrm m.</span><p>(b) <i>d/λ=1.25/0.500=2.50</i>, so nonnegative orders are <i>m=0,1,2</i>.</p><p>(c) Use <span class=\"fl-inline\">d\\sin\\theta_m=m\\lambda</span> with <span class=\"fl-inline\">\\lambda=0.500\\ \\mu\\mathrm m</span>. Multiply the ratio <span class=\"fl-inline\">\\lambda/d=0.400</span> by each order before taking the inverse sine.</p><span class=\"fl-display\">\\theta _1=\\sin^{-1}(0.400)=23.6^\\circ,\\quad \\theta _2=\\sin^{-1}(0.800)=53.1^\\circ.</span><p>(d) The periodic array factor locates the orders, but a groove's element factor weights them. Groove blaze/profile, polarization, coating reflectivity or transmission, absorption, and shadowing can change intensity.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 reciprocal, 1 conversion, 1 value. (b) 1 bound, 1 ratio, 1 list. (c) 1 each angle, 1 direction/reasonableness. (d) 1 separation of factors, 1 each for two controls. Total: 12.</p><p><b>Acceptable alternatives.</b> Negative symmetric orders may be listed additionally.</p><p><b>Common errors.</b> Multiplying rather than inverting line density; including <i>m=3</i>; assuming equal permitted intensity.</p>"
 },
 "FRQ-06": {
  "page": 24,
  "why": "<p><b>Model response</b></p><p>(a) Solve the given signed grating relation for <span class=\"fl-inline\">\\sin\\theta_{\\rm out}</span>. Add the first-order term <span class=\"fl-inline\">\\lambda/d</span> to the incident sine with both lengths in micrometres.</p><span class=\"fl-display\">\\sin \\theta _{\\mathrm{out}}=\\sin 12.0^\\circ+\\frac{0.550}{1.80}=0.5135,</span><p>so <i>θ<sub>out</sub>=30.9°</i>.</p><p>(b) Differentiate at fixed incidence:</p><span class=\"fl-display\">d\\cos \\theta _{\\mathrm{out}}\\frac{d\\theta _{\\mathrm{out}}}{d\\lambda }=m,\\quad \\frac{d\\theta _{\\mathrm{out}}}{d\\lambda }=\\frac m{d\\cos \\theta _{\\mathrm{out}}}.</span><p>(c) At <i>30.9°</i>, the derivative is about <i>6.47×10<sup>5</sup> rad m<sup>−1</sup></i>. For <i>1.00 nm</i>, <i>Δθ=6.47×10<sup>−4</sup> rad=0.0371°</i>.</p><p>(d) A different signed-angle convention may define incident and outgoing angles on opposite sides as positive, changing the printed algebraic sign. The physical adjacent-groove path difference remains the same when the diagram and signs are consistent.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 equation, 1 sine, 1 angle. (b) 1 differentiation, 1 isolation, 1 units. (c) 1 derivative value, 1 multiplication, 1 conversion. (d) 1 convention recognition, 1 diagram/path explanation, 1 physical equivalence. Total: 12.</p><p><b>Acceptable alternatives.</b> Finite recalculation at <i>551 nm</i> is acceptable for part (c).</p><p><b>Common errors.</b> Treating nanometres as metres without conversion; differentiating incidence angle; declaring one sign convention universally wrong.</p>"
 },
 "FRQ-07": {
  "page": 25,
  "why": "<p><b>Model response</b></p><p>(a) The array factor comes from periodic positions and locates narrow orders. The element factor is the broad directional field of one groove or facet and weights those orders.</p><p>(b) Sawtooth facets direct their strongest single-groove reflection toward a chosen order. Multiplication by the unchanged periodic array factor boosts that order's efficiency while <i>dsinθ=mλ</i> still fixes its location.</p><p>(c) Equal <i>mλ</i> is required. For first-order <i>600 nm</i>, the overlapping second-order wavelength is <i>300 nm</i>.</p><p>(d) Use an order-sorting spectral filter that blocks <i>300 nm</i>, or use a cross-disperser that separates orders in a perpendicular direction. Choosing a different order or detector band is also possible.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 each factor, 1 distinction. (b) 1 facet direction, 1 efficiency, 1 unchanged location. (c) 1 equality, 1 algebra, 1 wavelength. (d) 1 each for two methods, 1 explanation. Total: 12.</p><p><b>Acceptable alternatives.</b> A monochromator prefilter or echelle order separation earns credit.</p><p><b>Common errors.</b> Claiming blaze changes groove spacing; choosing <i>1200 nm</i>; treating allowed order as automatically bright.</p>"
 },
 "FRQ-08": {
  "page": 25,
  "why": "<p><b>Model response</b></p><p>(a) Across the grating, an order-<i>m</i> maximum has about <i>mNλ</i> path difference. The neighboring first zero adds one wavelength: <i>mN(λ+Δλ)=mNλ+λ</i>. Thus <i>mNΔλ=λ</i> and <i>R=mN</i>.</p><p>(b) Multiply the absolute order by the number of illuminated lines. The resolving power is <span class=\"fl-inline\">R=\\lambda/\\Delta\\lambda</span>, so divide the central wavelength by <span class=\"fl-inline\">R</span>.</p><span class=\"fl-display\">R=3(12{,}000)=36{,}000,\\quad \\Delta\\lambda =\\frac{600.0}{36{,}000}=0.0167\\,\\mathrm{nm}.</span><p>(c) The separation is <i>0.020 nm&gt;0.0167 nm</i>, so it meets the ideal Rayleigh criterion, though only marginally.</p><p>(d) Entrance-slit width, finite detector pixels, aberration, nonuniform illumination, vibration, finite source linewidth, noise, and stray light can worsen the result.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 path difference, 1 extra cycle, 1 formula. (b) 1 resolving power, 1 division, 1 unit. (c) 1 separation, 1 comparison, 1 conclusion. (d) 1 point each for three valid effects. Total: 12.</p><p><b>Acceptable alternatives.</b> An angular Rayleigh derivation is equivalent.</p><p><b>Common errors.</b> Using total manufactured lines; omitting order; declaring Rayleigh an absolute guarantee.</p>"
 },
 "FRQ-09": {
  "page": 26,
  "why": "<p><b>Model response</b></p><p>(a) The coherent delay is the path difference divided by the propagation speed. Use the vacuum speed for this optical path difference.</p><span class=\"fl-display\">T=\\frac{1.20\\,\\mathrm{m}}{3.00\\times10^8\\,\\mathrm{m/s}}=4.00\\,\\mathrm{ns}.</span><p>(b) Two nearby frequencies accumulate one cycle of relative phase over the delay when <span class=\"fl-inline\">\\Delta\\nu\\,T\\approx1</span>. Convert the delay from nanoseconds to seconds before inverting.</p><span class=\"fl-display\">\\Delta\\nu\\sim\\frac1T=2.50\\times10^8\\,\\mathrm{Hz}.</span><p>(c) For small changes, <i>|Δλ|=λ<sup>2</sup>|Δν|/c</i>:</p><span class=\"fl-display\">\\Delta\\lambda =\\frac{(600\\times10^{-9})^2(2.50\\times10^8)}{3.00\\times10^8}=3.00\\times10^{-13}\\,\\mathrm{m}=0.000300\\,\\mathrm{nm}.</span><p>(d) A finite delay window has a Fourier transform whose width and sidelobes depend on weighting. Noise and a chosen estimation criterion determine how distinct two frequencies must be. Hence the reciprocal is a scale, not a universal exact boundary.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 relation, 1 calculation, 1 unit. (b) 1 reciprocal, 1 value, 1 interpretation. (c) 1 differential relation, 1 substitution, 1 conversion. (d) 1 window shape, 1 noise/criterion, 1 qualification. Total: 12.</p><p><b>Acceptable alternatives.</b> Resolving power <i>L/λ=2.00×10<sup>6</sup></i> gives the same <i>Δλ</i>.</p><p><b>Common errors.</b> Using path in place of time; reversing the reciprocal; reporting <i>0.300 nm</i>.</p>"
 },
 "FRQ-10": {
  "page": 27,
  "why": "<p><b>Model response</b></p><p>(a) For a uniformly illuminated circular pupil, the first zero of the diffraction pattern occurs at approximately <span class=\"fl-inline\">1.22\\lambda/D</span> radians. Use the full diameter and express the wavelength in metres.</p><span class=\"fl-display\">\\theta _1=1.22\\frac{500\\times10^{-9}}{0.250}=2.44\\times10^{-6}\\,\\mathrm{rad}.</span><p>Multiplying by <i>206,265</i> gives <i>0.503</i> arcseconds.</p><p>(b) Project that angular separation to the target range. The angle is small enough that <span class=\"fl-inline\">\\tan\\theta\\approx\\theta</span> with <span class=\"fl-inline\">\\theta</span> in radians.</p><span class=\"fl-display\">y\\approx L\\theta =(1.00\\times10^5)(2.44\\times10^{-6})=0.244\\,\\mathrm{m}.</span><p>(c) The coefficient comes from the first zero of the Bessel-function Airy pattern for a uniformly illuminated circular aperture. Other shapes, tapers, or definitions give different coefficients.</p><p>(d) Edge taper lowers sidelobes but broadens the central lobe. Atmospheric turbulence adds time-dependent phase error and generally worsens ground-based resolution unless corrected.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 formula, 1 radians, 1 arcseconds. (b) 1 small-angle setup, 1 value, 1 units. (c) 1 Airy/Bessel origin, 1 uniform-circle assumption, 1 nonuniversality. (d) 1 taper effect, 1 turbulence effect, 1 explanation. Total: 12.</p><p><b>Acceptable alternatives.</b> Exact tangent gives indistinguishable part (b).</p><p><b>Common errors.</b> Using radius instead of diameter; treating arcseconds as degrees; saying taper narrows the beam.</p>"
 },
 "FRQ-11": {
  "page": 27,
  "why": "<p><b>Model response</b></p><p>(a) A parabola is equidistant from its focus and directrix. Incoming on-axis plane-wave phase is equal at a reference plane, and the reflector's geometry makes reference-plane-to-surface-to-focus path constant. Contributions therefore reach the focus in phase.</p><p>(b) Approximate the dish as a uniformly illuminated circular aperture. Convert centimetres to metres before dividing by the dish diameter, then convert the angle from radians to degrees.</p><span class=\"fl-display\">\\theta _1=1.22\\frac{0.0600}{20.0}=3.66\\times10^{-3}\\,\\mathrm{rad}=0.210^\\circ.</span><p>(c) Reversing the reciprocal paths, a feed at the focus reflects into an approximately collimated on-axis beam with the same normalized angular pattern as the receive sensitivity.</p><p>(d) The system should be linear and time invariant, and materials/networks reciprocal. Magnetically biased or time-modulated elements can violate this. Surface error, feed misplacement, blockage, or nonuniform illumination degrades the pattern.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 parabola property, 1 equal path, 1 phase focus. (b) 1 formula, 1 radians, 1 degrees. (c) 1 reversal, 1 collimation, 1 pattern link. (d) 1 each for two assumptions, 1 degradation source. Total: 12.</p><p><b>Acceptable alternatives.</b> Equal-time reflection reasoning earns full part (a).</p><p><b>Common errors.</b> Claiming the dish removes diffraction; equating reciprocal patterns with equal electronic powers; using radius in place of diameter.</p>"
 },
 "FRQ-12": {
  "page": 28,
  "why": "<p><b>Model response</b></p><p>(a) The air-to-film reflection is toward higher index and gains <i>π</i>. The film-to-air reflection is toward lower index and gains no elementary reversal. Relative boundary phase is therefore <i>π</i>.</p><p>(b) Constructive reflected phase requires propagation phase plus <i>π</i> equal <i>2π</i> times an integer, giving</p><span class=\"fl-display\">2nt=\\left(m+\\frac12 \\right)\\lambda _0,\\quad  m=0,1,2,\\ldots</span><p>(c) One reflection contributes a phase reversal, so constructive reflection needs an odd half-wavelength of extra optical path. Set <span class=\"fl-inline\">2nt=(m+\\tfrac12)\\lambda</span> and start at <span class=\"fl-inline\">m=0</span>.</p><span class=\"fl-display\">t_m=\\frac{(m+1/2)560\\,\\mathrm{nm}}{2(1.40)}.</span><p>For <i>m=0</i>, <i>t=100 nm</i>; for <i>m=1</i>, <i>t=300 nm</i>.</p><p>(d) If the substrate has index above the film, both reflected rays receive <i>π</i>. Their relative reflection phase is zero, so constructive reflection becomes <i>2nt=mλ<sub>0</sub></i>; the smallest nonzero constructive thickness is <i>200 nm</i>.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 each boundary, 1 relative count. (b) 1 phase ledger, 1 condition, 1 order range. (c) 1 formula, 1 each value. (d) 1 second reversal, 1 swapped condition, 1 nonzero thickness. Total: 12.</p><p><b>Acceptable alternatives.</b> A complex reflection-coefficient treatment is valid if signs agree.</p><p><b>Common errors.</b> Ignoring boundary phase; using one-way path <i>nt</i>; calling zero thickness a meaningful film layer without qualification.</p>"
 },
 "FRQ-13": {
  "page": 28,
  "why": "<p><b>Model response</b></p><p>(a) Thickness changes with position, so round-trip propagation phase changes. At positions satisfying successive constructive conditions, the same wavelength is bright, producing fringes.</p><p>(b) For one reversal, bright conditions are <i>2nt=(m+1/2)λ</i>. Adjacent orders differ by</p><span class=\"fl-display\">2n\\Delta t=\\lambda ,\\quad \\Delta t=\\frac{\\lambda }{2n}.</span><p>(c) At normal incidence the round trip through the film adds one wavelength of optical path between adjacent bright fringes. Divide that wavelength by twice the film index.</p><span class=\"fl-display\">\\Delta t=\\frac{600\\,\\mathrm{nm}}{2(1.50)}=200\\,\\mathrm{nm}.</span><p>(d) Measure fringe spacing <i>Δ x</i> with a calibrated microscope. For small wedge angle <i>β</i>, <i>β≈Δ t/Δ x</i>. Fit fringe order versus position. A systematic error could be non-normal illumination, inaccurate wavelength, nonuniform index, or magnification calibration; measure incidence angle or calibrate the imaging scale.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 thickness gradient, 1 phase change, 1 fringe link. (b) 1 adjacent conditions, 1 subtraction, 1 formula. (c) 1 substitution, 1 value, 1 units. (d) 1 measurement, 1 wedge relation/fit, 1 systematic and mitigation. Total: 12.</p><p><b>Acceptable alternatives.</b> Transmission fringes are acceptable if the phase condition is revised consistently.</p><p><b>Common errors.</b> Using <i>λ/n</i> instead of <i>λ/(2n)</i>; measuring from one fringe without a fit; ignoring viewing angle.</p>"
 },
 "FRQ-14": {
  "page": 29,
  "why": "<p><b>Model response</b></p><p>(a) From first-order Bragg law,</p><span class=\"fl-display\">d=\\frac{0.154\\,\\mathrm{nm}}{2\\sin 25.0^\\circ}=0.182\\,\\mathrm{nm}.</span><p>(b) Second order requires</p><span class=\"fl-display\">\\sin\\theta_2=\\frac{2\\lambda}{2d}=2\\sin 25.0^\\circ\\approx0.845,</span><p>so it is allowed and <i>θ<sub>2</sub>=57.7°</i>.</p><p>(c) <i>θ</i> is measured between beam and lattice planes. The angle between incident and diffracted beams in symmetric geometry is <i>2θ</i>; the first peak here may be reported at <i>50.0°</i>.</p><p>(d) Positions determine lattice spacings. Atoms within a unit cell contribute complex amplitudes to a structure factor, and different bases can share the same lattice. Intensities and phase-retrieval constraints are needed to identify the basis.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 law, 1 substitution, 1 result. (b) 1 second-order setup, 1 feasibility, 1 angle. (c) 1 each angle definition, 1 numerical example. (d) 1 lattice/basis distinction, 1 structure factor, 1 intensity/phase need. Total: 12.</p><p><b>Acceptable alternatives.</b> Reciprocal-lattice language is fully acceptable.</p><p><b>Common errors.</b> Using <i>2θ</i> inside Bragg's sine; omitting order two; claiming peak positions uniquely give atom types.</p>"
 },
 "FRQ-15": {
  "page": 29,
  "why": "<p><b>Model response</b></p><p>(a) Use the distance from the slit center to one edge as <span class=\"fl-inline\">a</span>. Express the half-width, wavelength and propagation distance in metres to form a dimensionless ratio.</p><span class=\"fl-display\">N_F=\\frac{(0.50\\times10^{-3})^2}{(500\\times10^{-9})(0.50)}=1.00.</span><p>(b) A Fresnel number of order one means quadratic phase across the aperture matters. A simple far-field linear-phase approximation is not safely justified without a lens arrangement.</p><p>(c) Factor the large distance <span class=\"fl-inline\">s</span> out of the square root. The expansion parameter is <span class=\"fl-inline\">(h/s)^2</span>, so keeping its first power gives the quadratic path correction</p><span class=\"fl-display\">\\sqrt{s^2+h^2}=s\\sqrt{1+(h/s)^2}\\approx s\\left[1+\\frac12 (h/s)^2\\right]=s+\\frac{h^2}{2s},</span><p>using the binomial expansion for <i>|h|&lt;&lt; s</i>.</p><p>(d) Increasing <i>s</i> tenfold lowers <i>N<sub>F</sub></i> to <i>0.10</i>, moving toward Fraunhofer behavior. A physical Fresnel transverse scale <i>√(λ s)</i> grows by <i>√(10)</i>, while its angular scale decreases.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 conversions, 1 setup, 1 value. (b) 1 order-one interpretation, 1 quadratic phase, 1 regime conclusion. (c) 1 factorization, 1 expansion, 1 result/condition. (d) 1 new number, 1 regime change, 1 scale change. Total: 12.</p><p><b>Acceptable alternatives.</b> A more complete two-distance Fresnel number is acceptable if geometry is explicitly revised.</p><p><b>Common errors.</b> Using full slit width where prompt defines half-width; saying <i>N<sub>F</sub>=1</i> is deep far field; reversing distance dependence.</p>"
 },
 "FRQ-16": {
  "page": 30,
  "why": "<p><b>Model response</b></p><p>(a) The Cornu spiral is the complex-plane locus of the cumulative Fresnel integral as an aperture limit moves. The chord between two limit points represents resultant field amplitude from that region.</p><p>(b) At the ideal geometric edge, symmetry leaves half the unobstructed field:</p><span class=\"fl-display\">E_{\\mathrm{edge}}=E_{\\mathrm{free}}/2.</span><p>Therefore</p><span class=\"fl-display\">I_{\\mathrm{edge}}/I_{\\mathrm{free}}=|1/2|^2=1/4.</span><p>(c) On the bright side, changing the exposed spiral segment alternately removes constructive and destructive phasors, producing overshoot and fringes around the free intensity. Deeper into the shadow, only a shrinking spiral tail remains and intensity decays.</p><p>(d) Finite source size, finite spectral bandwidth, edge roughness, detector pixel averaging, polarization/vector effects, vibration, or limited coherence can wash out fringes.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 complex plane, 1 cumulative integral, 1 chord meaning. (b) 1 half amplitude, 1 square, 1 quarter result. (c) 1 phasor removal, 1 overshoot, 1 shadow decay. (d) 1 point each for three effects. Total: 12.</p><p><b>Acceptable alternatives.</b> Fresnel-integral notation is equivalent to the spiral description.</p><p><b>Common errors.</b> Calling the spiral a light path; reporting half intensity; claiming overshoot creates energy.</p>"
 },
 "FRQ-17": {
  "page": 31,
  "why": "<p><b>Model response</b></p><p>(a) In ideal scalar diffraction, fields from a screen and its complement add to the unobstructed field at corresponding points, with care in the exact forward direction.</p><p>(b) Edge contributions around a circular disk reach the on-axis point with equal phase by symmetry and add constructively, producing the Poisson-Arago bright spot.</p><p>(c) Half-period Fresnel-zone boundaries are chosen so path from successive boundaries to the observation point increases by <i>λ/2</i>. Adjacent zones therefore tend to contribute opposite phase.</p><p>(d) A zone plate opens alternate zones so the retained contributions arrive approximately in phase at a selected point, creating a diffractive focus. It is strongly chromatic and sends power into multiple orders; efficiency is limited for a simple binary plate.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 complementary definition, 1 field sum, 1 qualification. (b) 1 circular symmetry, 1 equal phase, 1 bright spot. (c) 1 boundary condition, 1 phase difference, 1 cancellation. (d) 1 alternating zones, 1 focus, 1 limitation. Total: 12.</p><p><b>Acceptable alternatives.</b> A phasor or path-difference diagram earns credit.</p><p><b>Common errors.</b> Adding complementary intensities; treating the bright spot as a ray through opaque material; claiming a zone plate is achromatic.</p>"
 },
 "FRQ-18": {
  "page": 31,
  "why": "<p><b>Model response</b></p><p>(a) Take <span class=\"fl-inline\">z&gt;0</span> and the <span class=\"fl-inline\">x</span> component of the field. The transverse acceleration term includes <span class=\"fl-inline\">-\\ddot x(t-r/c)</span>, so the two derivatives and the minus sign give a positive factor <span class=\"fl-inline\">\\omega^2</span>. For a far-zone source element viewed near the sheet normal, the contribution is</p><span class=\"fl-display\">dE\\approx\\frac{q\\omega ^2 x_0}{4\\pi \\epsilon_0 c^2}\\frac{e^{i\\omega (t-r/c)}}r,</span><p>where the transverse projection factor has been set to one. This is the scalar near-normal approximation. Directions from distant rings can be far from the normal.</p><p>(b) The circumference times the ring width gives area <span class=\"fl-inline\">2\\pi\\rho\\,d\\rho</span>. Multiplication by the number density gives <span class=\"fl-inline\">dN=2\\pi\\eta\\rho\\,d\\rho</span>. Extending the scalar model over all rings gives the formal sum</p><span class=\"fl-display\">E=\\frac{\\eta q\\omega ^2 x_0e^{i\\omega  t}}{2\\epsilon_0 c^2}\\int_0^\\infty\\frac{e^{-i\\omega  r/c}}r\\rho\\,d\\rho.</span><p>(c) From <i>r<sup>2</sup>=z<sup>2</sup>+ρ<sup>2</sup></i>, <i>r dr=ρ dρ</i>, and limits become <i>r=z</i> to infinity:</p><span class=\"fl-display\">E\\propto\\int_z^\\infty e^{-i\\omega  r/c}\\,dr.</span><p>(d) Use a positive taper <span class=\"fl-inline\">e^{-\\varepsilon r}</span> and take <span class=\"fl-inline\">\\varepsilon\\to0^+</span> after integrating. The radial factor becomes <span class=\"fl-inline\">ce^{-i\\omega z/c}/(i\\omega)</span>. Combining it with the original <span class=\"fl-inline\">\\omega^2</span> prefactor gives</p><span class=\"fl-display\">E=-\\frac{\\eta q}{2\\epsilon_0 c}i\\omega  x_0 e^{i\\omega (t-z/c)}=-\\frac{\\eta q}{2\\epsilon_0 c}v_x(t-z/c).</span><p>Infinite translational symmetry produces a plane wave, so no <i>1/z</i> spreading remains.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 acceleration scale, 1 retardation, 1 <i>1/r</i>. (b) 1 ring count, 1 constants, 1 integral. (c) 1 geometry, 1 differential, 1 limits. (d) 1 final field, 1 retarded velocity, 1 symmetry interpretation. Total: 12.</p><p><b>Acceptable alternatives.</b> Maxwell boundary conditions can replace integration if they also establish retardation.</p><p><b>Common errors.</b> Omitting ring area; setting <i>r=z</i> for every charge before integrating; retaining a point-source <i>1/z</i> factor.</p>"
 },
 "FRQ-19": {
  "page": 32,
  "why": "<p><b>Model response</b></p><p>(a) <i>e<sup>−ikr</sup></i> has constant magnitude and ever-rotating phase. Its antiderivative endpoint therefore has no ordinary limit as <i>r→∞</i>.</p><p>(b) For <i>ε&gt;0</i>,</p><span class=\"fl-display\">J_\\varepsilon=\\int_z^\\infty e^{-(\\varepsilon+ik)r}\\,dr=\\frac{e^{-(\\varepsilon+ik)z}}{\\varepsilon+ik}.</span><p>Taking <i>ε→0<sup>+</sup></i> gives <i>J=e<sup>−ikz</sup>/(ik)</i>.</p><p>(c) The current per unit width is <span class=\"fl-inline\">K_x=\\eta qv_x</span>. With no incident wave, symmetry sends equal electric fields into both half-spaces. Propagation along <span class=\"fl-inline\">\\pm z</span> gives magnetic components <span class=\"fl-inline\">H_y^\\pm=\\pm E_x/Z_0</span> with <span class=\"fl-inline\">Z_0=1/(\\epsilon_0c)</span>. The jump <span class=\"fl-inline\">H_y^--H_y^+=K_x</span> gives <span class=\"fl-inline\">-2E_x/Z_0=K_x</span>. Thus the radiated field magnitude is <span class=\"fl-inline\">|E_x|=|K_x|/(2\\epsilon_0c)</span>.</p><p>(d) The field depends on <i>t-z/c</i>, so changes propagate causally. A finite sheet lacks translational symmetry, has an aperture pattern, and eventually spreads; the infinite-plane limit cannot be used unchanged.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 unit magnitude, 1 rotating endpoint, 1 no-limit conclusion. (b) 1 integral, 1 evaluation, 1 limit. (c) 1 surface current, 1 impedance/symmetry, 1 field magnitude. (d) 1 retarded causality, 1 finite symmetry loss, 1 spreading conclusion. Total: 12.</p><p><b>Acceptable alternatives.</b> A finite tapered sheet limit earns full part (b).</p><p><b>Common errors.</b> Declaring <i>e<sup>−i∞</sup>=0</i> algebraically; omitting factor two; calling distance-independent amplitude superluminal.</p>"
 },
 "FRQ-20": {
  "page": 33,
  "why": "<p><b>Model response</b></p><p>(a) Measure wavelength and bandwidth, groove density, illuminated width and line count, incidence angle and sign convention, detector distance or focal calibration, entrance-slit width, beam profile, polarization, and groove efficiency/blaze. These determine ideal angle, array width, and <i>R=mN</i>.</p><p>(b) Nonuniform edge illumination, finite source bandwidth, broad entrance slit, groove-position error, aberration, vibration, detector pixels, polarization mismatch, blaze away from the chosen order, absorption, and stray light can broaden or weaken the peak.</p><p>(c) Vary illuminated width with masks while keeping groove profile, wavelength, incidence, and input power fixed. Plot normalized angular width against <i>1/N</i>; an array-width effect should scale linearly. Separately measure integrated efficiency of each order versus wavelength at fixed <i>N</i>. Width scaling with <i>1/N</i> but stable relative efficiency identifies array factor; wavelength/order-dependent power identifies element factor.</p><p>(d) Fit the full pattern with stated uncertainties and examine residuals, for example requiring reduced chi-square near one and no structured residual beyond a predeclared threshold. If measured illumination is tapered, replace equal weights with measured <i>w<sub>s</sub></i> in <i>E=Σ w<sub>s</sub>e<sup>isφ</sup></i> and revalidate on independent data.</p>",
  "review": "<p><b>Rubric (12 points).</b> (a) 1 geometry, 1 aperture, 1 source/detector measurements. (b) 1 point for at least two credible causes, 1 point for at least four total causes, and 1 point for spanning both broadening/width and weakening/efficiency mechanisms. (c) 1 width experiment, 1 axes/scaling, 1 efficiency separation. (d) 1 quantitative criterion, 1 residual/independent check, 1 weighted-array refinement. Total: 12.</p><p><b>Acceptable alternatives.</b> Likelihood or cross-validation criteria are acceptable when quantitatively defined.</p><p><b>Common errors.</b> Calling any nonideal peak a failure of superposition; changing several variables at once; fitting weights to the same data without validation.</p>"
 }
});
