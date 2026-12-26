Feynman.add('1-37', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 7,
  "why": "<p>Record the impact position for each arrival. A single spot has no fringe spacing. After many trials the normalized bin counts follow <span class=\"fl-inline\">|\\phi_1+\\phi_2|^2</span> for the two coherent contributions to a bin. The relative phase changes the pattern even when the incident rate is low.</p>",
  "other": {
   "A": "<p>One event deposits the charge of a whole electron in a localized region. The pattern of bright bands appears across many events.</p>",
   "B": "<p>A mixture of fixed single-slit probabilities misses the interference term. It cannot predict an empty bin where both separate routes contribute.</p>",
   "D": "<p>Two possible paths to one registered event contribute amplitudes. They do not require two separate detection events.</p>"
  }
 },
 "MCQ-02": {
  "answer": "A",
  "page": 7,
  "why": "<p>To estimate a probability by a fraction, first define the trials that enter the denominator. Then specify the observed outcome that counts in the numerator. For example, the probability of a particular bin per emitted electron can differ from the fraction in that bin among detected electrons.</p>",
  "other": {
   "B": "<p>Combining unspecified preparations and settings changes the sample whose probability is being estimated.</p>",
   "C": "<p>A screen position generally receives contributions from both slits. Proximity alone does not measure which route was taken.</p>",
   "D": "<p>A phase helps define the preparation. It still leaves unspecified which outcome should count as success.</p>"
  }
 },
 "MCQ-03": {
  "answer": "D",
  "page": 8,
  "why": "<p>With rate <span class=\"fl-inline\">r</span>, exposure time <span class=\"fl-inline\">T</span> and probability <span class=\"fl-inline\">p_i</span> of a count in bin <span class=\"fl-inline\">i</span> per emitted electron, the expected count is <span class=\"fl-inline\">rTp_i</span>. Halving <span class=\"fl-inline\">r</span> halves each expected count. The normalized distribution has the same shape, though the smaller sample generally looks noisier.</p>",
  "other": {
   "A": "<p>Halving the rate changes the number of arriving particles. Each electron still carries charge <span class=\"fl-inline\">-e</span>.</p>",
   "B": "<p>At fixed momentum the wavelength <span class=\"fl-inline\">h/p</span> stays the same, and the geometry has not changed.</p>",
   "C": "<p>The mean count in every bin is scaled by the same factor. That factor cancels from the ideal fringe contrast.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 8,
  "why": "<p>Specify the final event first. For two coherent alternatives leading to that same event, add the complex amplitudes and take the squared magnitude. The resulting number predicts a frequency of localized detections in repeated runs.</p>",
  "other": {
   "A": "<p>Assigning a slit from a final position assumes a path record that the unmarked experiment does not supply.</p>",
   "C": "<p>An electron detected at the screen has arrived as a whole particle. The path amplitudes do not describe separate packets of fractional charge left behind.</p>",
   "D": "<p>A position detector records a location. Relative phase enters the predicted probabilities across repeated trials.</p>"
  }
 },
 "MCQ-05": {
  "answer": "A",
  "page": 8,
  "why": "<p>For a normalized one-dimensional wave function <span class=\"fl-inline\">\\psi</span>, a bin from <span class=\"fl-inline\">a</span> to <span class=\"fl-inline\">b</span> has probability</p><span class=\"fl-display\">P(a\\le x\\le b)=\\int_a^b|\\psi(x)|^2\\,dx.</span><p>In <span class=\"fl-inline\">N</span> independent preparations the expected count in that bin is <span class=\"fl-inline\">NP</span>. The count has standard deviation <span class=\"fl-inline\">\\sqrt{NP(1-P)}</span>, but the measured fraction has standard deviation <span class=\"fl-inline\">\\sqrt{P(1-P)/N}</span>. Increasing the number of trials makes the fraction more precise.</p>",
  "other": {
   "B": "<p>For a spread-out state, knowing all the bin probabilities still leaves many possible sequences of clicks.</p>",
   "C": "<p>Integrating <span class=\"fl-inline\">|\\psi|^2</span> over the separate bins gives far more information than the mean. Two patterns with the same center can have different widths.</p>",
   "D": "<p>Measured frequencies fluctuate between samples. Larger samples usually reduce the relative size of these fluctuations.</p>"
  }
 },
 "MCQ-06": {
  "answer": "C",
  "page": 8,
  "why": "<p>Partition the bin count by the route actually taken. With <span class=\"fl-inline\">N</span> incident bullets and route-specific bin counts <span class=\"fl-inline\">N_1,N_2</span>, the full bin fraction is</p><span class=\"fl-display\">\\frac{N_1+N_2}{N}=P_1+P_2.</span><p>This is the classical reference for comparison with unmarked electron paths.</p>",
  "other": {
   "A": "<p>A product of the two contributions would require a joint occurrence. A single bullet takes only one route.</p>",
   "B": "<p>Each event adds one count to the bin. The route labels cannot give impacts negative weight.</p>",
   "D": "<p>Averaging again would halve the total weight. The route frequencies are already included in the stated contributions.</p>"
  }
 },
 "MCQ-07": {
  "answer": "B",
  "page": 9,
  "why": "<p>Partition the trials by the route taken. Each bin contribution equals the probability of the route times the chance of reaching the bin given that route.</p><span class=\"fl-display\">P(x)=0.7(0.10)+0.3(0.04)=0.070+0.012=0.082.</span><p>The weighted mean lies between the two conditional probabilities and is closer to <span class=\"fl-inline\">0.10</span> because route 1 occurs more often.</p>",
  "other": {
   "A": "<p>It adds conditional values without route weights.</p>",
   "C": "<p>It results from subtracting rather than adding one contribution.</p>",
   "D": "<p>The value <span class=\"fl-inline\">0.028</span> multiplies the frequency of route 1 by the conditional probability for route 2. Pair each conditional value with its own route and include both contributions.</p>"
  }
 },
 "MCQ-08": {
  "answer": "D",
  "page": 9,
  "why": "<p>The observed fraction <span class=\"fl-inline\">N_i/N_{\\rm tot}</span> estimates probability in the bin. Divide by the width to obtain probability per unit length.</p><span class=\"fl-display\">\\widehat p_i=\\frac{N_i}{N_{\\rm tot}\\Delta x_i},\\qquad</span><span class=\"fl-display\">\\sum_i \\widehat p_i\\Delta x_i=1.</span><p>The normalization check works for unequal widths too. For example, 50 of 1,000 events in a <span class=\"fl-inline\">0.20\\,\\mathrm{mm}</span> bin give <span class=\"fl-inline\">0.25\\,\\mathrm{mm^{-1}}</span>.</p>",
  "other": {
   "A": "<p>The density at fixed width must grow with the bin count. This expression decreases as the bin accumulates more of the total.</p>",
   "B": "<p>Multiplying by the bin width gives units of length. A spatial probability density must have units of inverse length.</p>",
   "C": "<p>This fraction estimates the probability mass already in the bin. A density must also account for the width of the interval.</p>"
  }
 },
 "MCQ-09": {
  "answer": "D",
  "page": 9,
  "why": "<p>A Poisson count with mean <span class=\"fl-inline\">N</span> has variance <span class=\"fl-inline\">N</span> and hence standard deviation <span class=\"fl-inline\">\\sqrt N</span>. Divide the standard deviation by the mean.</p><span class=\"fl-display\">\\frac{\\sigma}{N}=\\frac{\\sqrt N}{N}=\\frac1{\\sqrt N}.</span><p>Going from 100 to 400 expected counts therefore reduces the relative standard deviation from ten percent to five percent.</p>",
  "other": {
   "A": "<p>The variance grows in proportion to <span class=\"fl-inline\">N</span>. The relative standard deviation divides the square root of that variance by the mean.</p>",
   "B": "<p>This gives the absolute count fluctuation. It still needs division by the expected count to express the fractional size.</p>",
   "C": "<p>The relative variance is <span class=\"fl-inline\">1/N</span>. Its square root gives the relative standard deviation.</p>"
  }
 },
 "MCQ-10": {
  "answer": "A",
  "page": 9,
  "why": "<p>Each ideal impact deposits one complete object. Changing the arrival rate changes how many impacts occur in a given time. The probability distribution of the positions can still be smooth when estimated from many discrete events.</p>",
  "other": {
   "B": "<p>Discreteness concerns the number of objects in each impact. A bullet can still land anywhere in a continuous range of positions.</p>",
   "C": "<p>Randomly timed impacts can each carry a whole bullet. The event size imposes no periodicity on the source.</p>",
   "D": "<p>The launching directions and the geometry can make some locations much more likely than others, even for identical bullets.</p>"
  }
 },
 "MCQ-11": {
  "answer": "C",
  "page": 10,
  "why": "<p>For route probabilities <span class=\"fl-inline\">w_1+w_2=1</span>, let <span class=\"fl-inline\">p_i(x)</span> denote the normalized landing density conditional on route <span class=\"fl-inline\">i</span>. The density without sorting by route is</p><span class=\"fl-display\">p(x)=w_1p_1(x)+w_2p_2(x).</span><p>Its integral is <span class=\"fl-inline\">w_1+w_2=1</span>. The unweighted sum would integrate to two and would count each route as a full ensemble.</p>",
  "other": {
   "A": "<p>A classical partition by route uses nonnegative counts. No relative phase is present in the data being combined.</p>",
   "B": "<p>Normalization fixes areas under the two curves, while their heights can differ if their widths or shapes differ.</p>",
   "D": "<p>A less frequent route still contributes. In a bin missed by the other route it can account for every recorded impact.</p>"
  }
 },
 "MCQ-12": {
  "answer": "B",
  "page": 10,
  "why": "<p>For Poisson counts the variance equals the mean. The standard deviation is the square root of that variance.</p><span class=\"fl-display\">\\sigma\\approx\\sqrt{400}=20.</span><p>This gives a relative fluctuation of <span class=\"fl-inline\">20/400=0.05</span>, or five percent, for a count of this size.</p>",
  "other": {
   "A": "<p>It gives the mean rather than its standard-deviation scale.</p>",
   "C": "<p>It is twice the correct value.</p>",
   "D": "<p>It squares rather than square-roots the count.</p>"
  }
 },
 "MCQ-13": {
  "answer": "A",
  "page": 10,
  "why": "<p>The physical displacement is the sum of the two displacements. Representing each by a phasor <span class=\"fl-inline\">h_j</span> makes the total phasor <span class=\"fl-inline\">h_1+h_2</span>. In units where a single intensity is <span class=\"fl-inline\">|h_j|^2</span>, the combined intensity is <span class=\"fl-inline\">|h_1+h_2|^2</span>.</p>",
  "other": {
   "B": "<p>Adding magnitudes predicts the maximum possible signal. It misses cancellation when the fields point in opposite directions.</p>",
   "C": "<p>This omits the product of the two fields. That term can survive time averaging when the waves maintain a fixed phase difference.</p>",
   "D": "<p>Interference depends on the phase difference. Adding a common phase to both waves can change their phase sum without changing the intensity.</p>"
  }
 },
 "MCQ-14": {
  "answer": "D",
  "page": 10,
  "why": "<p>Expand the product <span class=\"fl-inline\">(h_1+h_2)^*(h_1+h_2)</span>. The mixed products are complex conjugates, so their sum is real.</p><span class=\"fl-display\">h_1^*h_2+h_2^*h_1=2\\operatorname{Re}(h_1^*h_2)</span><span class=\"fl-display\">=2\\sqrt{I_1I_2}\\cos\\delta.</span><p>The cosine lets the same two magnitudes produce enhancement or suppression at different points.</p>",
  "other": {
   "A": "<p>A product of intensities has the wrong units. The product of two field magnitudes has the units of intensity.</p>",
   "B": "<p>Equal intensities would give zero modulation with this expression. They can instead give complete cancellation at a minimum.</p>",
   "C": "<p>A sine gives zero for in-phase waves. At zero phase difference the cross term must be largest and positive.</p>"
  }
 },
 "MCQ-15": {
  "answer": "B",
  "page": 11,
  "why": "<p>Each wave has amplitude magnitude <span class=\"fl-inline\">\\sqrt{I_0}</span> in the chosen units. At equal phase the resultant has twice that magnitude, giving</p><span class=\"fl-display\">I_{\\max}=(2\\sqrt{I_0})^2=4I_0.</span><p>This is a local maximum. The redistribution also produces regions of lower intensity.</p>",
  "other": {
   "A": "<p>This would be the result from one wave alone. A second field of the same magnitude contributes coherently at this point.</p>",
   "C": "<p>The sum of the intensities is the average over a uniform phase scan. The specified phase selects a bright fringe.</p>",
   "D": "<p>Cancellation requires the two equal fields to have opposite signs. They are aligned in this question.</p>"
  }
 },
 "MCQ-16": {
  "answer": "C",
  "page": 11,
  "why": "<p>Factor out one of the equal amplitudes <span class=\"fl-inline\">h</span>. The second amplitude is <span class=\"fl-inline\">he^{i\\pi}=-h</span>, so</p><span class=\"fl-display\">I=|h(1+e^{i\\pi})|^2=0.</span><p>A zero intensity here is compatible with nonzero intensity at other positions.</p>",
  "other": {
   "A": "<p>This is the bright-fringe result for a phase difference of zero. A phase difference of <span class=\"fl-inline\">\\pi</span> reverses the second amplitude.</p>",
   "B": "<p>Adding the two individual intensities leaves out the negative cross term <span class=\"fl-inline\">-2I_0</span> at this point.</p>",
   "D": "<p>Blocking either wave would leave <span class=\"fl-inline\">I_0</span>. With both present their amplitudes cancel exactly.</p>"
  }
 },
 "MCQ-17": {
  "answer": "D",
  "page": 11,
  "why": "<p>The two wave amplitudes have magnitudes <span class=\"fl-inline\">\\sqrt9=3</span> and <span class=\"fl-inline\">\\sqrt4=2</span>. At constructive interference their phases agree. Add the magnitudes and square the result.</p><span class=\"fl-display\">I_{\\max}=(3+2)^2=25.</span><p>At the opposite phase the intensity falls to <span class=\"fl-inline\">(3-2)^2=1</span>. Averaging the two extremes gives <span class=\"fl-inline\">13</span>, the sum of the individual intensities.</p>",
  "other": {
   "A": "<p>This is the sum without the interference term. At the maximum a cross term of <span class=\"fl-inline\">2(3)(2)=12</span> is added.</p>",
   "B": "<p>The two amplitude magnitudes add to five. Intensity comes from squaring that amplitude.</p>",
   "C": "<p>This squares two quantities that are already intensities after adding them. Take the square roots before performing the coherent addition.</p>"
  }
 },
 "MCQ-18": {
  "answer": "A",
  "page": 11,
  "why": "<p>Two coherent waves of equal amplitude cancel at a dark fringe and add at a bright one. With <i>I<sub>min</sub> = 0</i> and a nonzero maximum, the normalized contrast is</p><span class=\"fl-display\">\\mathcal V=(I_{\\max}-I_{\\min})/(I_{\\max}+I_{\\min})=1.</span><p>The numerator now equals the denominator, so the visibility reaches its upper limit.</p>",
  "other": {
   "B": "<p>Half visibility would leave nonzero intensity at the minimum. The two matched fields can cancel completely.</p>",
   "C": "<p>A difference of two nonnegative intensities cannot exceed their sum. Their normalized contrast is at most one.</p>",
   "D": "<p>Zero visibility means the intensity is constant across the scan. Here the phase changes the resultant amplitude from zero to twice a single amplitude.</p>"
  }
 },
 "MCQ-19": {
  "answer": "C",
  "page": 12,
  "why": "<p>Propagation changes the phase by <span class=\"fl-inline\">2\\pi</span> radians per wavelength. Multiply that rate by the extra distance.</p><span class=\"fl-display\">\\Delta\\phi=\\frac{2\\pi}{\\lambda}\\frac{\\lambda}{2}=\\pi.</span><p>With sources initially in phase, this propagation difference brings their contributions into opposition.</p>",
  "other": {
   "A": "<p>A quarter cycle corresponds to a distance <span class=\"fl-inline\">\\lambda/4</span>. This path difference spans twice that length.</p>",
   "B": "<p>One full turn requires a whole additional wavelength. The stated difference is only half a wavelength.</p>",
   "D": "<p>This would be the propagation phase accumulated across two complete wavelengths.</p>"
  }
 },
 "MCQ-20": {
  "answer": "B",
  "page": 12,
  "why": "<p>The cross term is <span class=\"fl-inline\">2I_0\\cos\\delta</span>. At a quarter cycle it vanishes. The total intensity is still <span class=\"fl-inline\">I_0+I_0=2I_0</span>, so vanishing of the cross term alone does not imply a dark point.</p>",
  "other": {
   "A": "<p>This is the maximum enhancement at equal phase, where the cosine equals one.</p>",
   "C": "<p>This is the maximal suppression at phase difference <span class=\"fl-inline\">\\pi</span>, where the cosine equals minus one.</p>",
   "D": "<p>A cross term equal to one individual intensity would require <span class=\"fl-inline\">\\cos\\delta=1/2</span>. The two phasors here are perpendicular.</p>"
  }
 },
 "MCQ-21": {
  "answer": "B",
  "page": 12,
  "why": "<p>For equal input magnitudes, normalized port intensities are</p><span class=\"fl-display\">p_\\pm=\\frac{1\\pm\\cos\\delta}{2}.</span><p>The cross terms have opposite signs. When one port is dark the other carries the full intensity, and <span class=\"fl-inline\">p_++p_-=1</span> holds for every phase.</p>",
  "other": {
   "A": "<p>A lossless splitter preserves the total output energy. Suppression at both ports would leave some incident energy unaccounted for.</p>",
   "C": "<p>A zero amplitude gives a zero count rate. Measured probabilities at both ports are nonnegative.</p>",
   "D": "<p>The two ports form the full set of outputs in this ideal steady-flow setup. No additional reservoir is required.</p>"
  }
 },
 "MCQ-22": {
  "answer": "A",
  "page": 12,
  "why": "<p>A detector that collects <span class=\"fl-inline\">N</span> individual electrons records total charge <span class=\"fl-inline\">-Ne</span>. Changing the arrival rate changes the accumulated charge in a fixed time. The same size of each isolated signal supports a discrete detection model and leaves the shape of the spatial distribution open.</p>",
  "other": {
   "B": "<p>Dividing each arrival among multiple pixels as fractional charges would conflict with the measured full charge per isolated event in this model.</p>",
   "C": "<p>Both routes produce the same detected charge. The click size supplies no way to identify a slit.</p>",
   "D": "<p>The charge of an individual click and the frequency of clicks at different positions are separate measurements.</p>"
  }
 },
 "MCQ-23": {
  "answer": "D",
  "page": 13,
  "why": "<p>For each arrival the two paths to a given bin enter the same probability <span class=\"fl-inline\">|\\phi_1+\\phi_2|^2</span>. The interference term belongs to the two alternatives for that arrival. No interaction between simultaneous electrons is needed.</p>",
  "other": {
   "A": "<p>Separating successive electrons in time does not distinguish the two alternatives for an individual electron.</p>",
   "B": "<p>The detector starts another trial after each count. Many separate electrons can be registered in the same bin over time.</p>",
   "C": "<p>Each localization event deposits a full charge. The two alternatives contribute to its probability.</p>"
  }
 },
 "MCQ-24": {
  "answer": "C",
  "page": 13,
  "why": "<p>For a matter wave the momentum magnitude is <span class=\"fl-inline\">p=\\hbar k</span>. Insert <span class=\"fl-inline\">k=2\\pi/\\lambda</span> and <span class=\"fl-inline\">\\hbar=h/(2\\pi)</span> to obtain</p><span class=\"fl-display\">\\lambda =h/p.</span><p>The ratio has units of length. Increasing the particle momentum by a factor of two halves the wavelength.</p>",
  "other": {
   "A": "<p>This is the number of wavelengths per unit length. The question asks for the length of a single wavelength.</p>",
   "B": "<p>Planck's constant already has units of momentum times length. Multiplying by momentum again leaves two unwanted powers of momentum.</p>",
   "D": "<p>This has units of inverse time. The spatial period of a matter wave must have dimensions of length.</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 13,
  "why": "<p>In the far field the path difference is <span class=\"fl-inline\">d\\sin\\theta</span>. Near the axis, <span class=\"fl-inline\">\\sin\\theta\\simeq x/L</span>. Bright bands satisfy <span class=\"fl-inline\">dx_m/L=m\\lambda</span>, so subtracting successive positions gives</p><span class=\"fl-display\">x_{m+1}-x_m\\simeq\\frac{\\lambda L}{d}.</span><p>The same geometry applies to a coherent electron beam using its de Broglie wavelength.</p>",
  "other": {
   "A": "<p>This has units of inverse length. It describes the spatial fringe frequency, the reciprocal of the spacing.</p>",
   "B": "<p>This would make adjacent bright bands closer when the wavelength grows. A larger path difference is needed for one phase cycle at longer wavelength.</p>",
   "C": "<p>The angular spacing is independent of screen distance. Moving the screen farther away increases the linear spacing.</p>"
  }
 },
 "MCQ-26": {
  "answer": "B",
  "page": 13,
  "why": "<p>For successive bright fringes the path difference changes by <span class=\"fl-inline\">\\lambda</span>, so <span class=\"fl-inline\">d\\Delta x/L=\\lambda</span> in the small-angle limit. Use <span class=\"fl-inline\">\\lambda=10^{-10}\\,\\mathrm m</span> and <span class=\"fl-inline\">d=10^{-6}\\,\\mathrm m</span>.</p><span class=\"fl-display\">\\Delta x=\\frac{10^{-10}(1)}{10^{-6}}=10^{-4}\\,\\mathrm{m}=0.10\\,\\mathrm{mm}.</span><p>The ratio <span class=\"fl-inline\">L/d=10^6</span> explains how a subnanometer wavelength produces a visible-scale spacing.</p>",
  "other": {
   "A": "<p>Here <span class=\"fl-inline\">\\lambda/d=10^{-4}</span>, a small angle in radians. A spacing ten times the screen distance would also violate the paraxial assumption.</p>",
   "C": "<p>This would require <span class=\"fl-inline\">\\lambda/d=10^{-2}</span> for a screen one meter away. The given lengths produce a ratio one hundred times smaller.</p>",
   "D": "<p>This is the wavelength. The screen spacing includes the dimensionless magnification <span class=\"fl-inline\">L/d=10^6</span>.</p>"
  }
 },
 "MCQ-27": {
  "answer": "C",
  "page": 14,
  "why": "<p>The final state carries no path label, so sum the complex contributions. Apply the Born rule once to that sum.</p><span class=\"fl-display\">P=|\\phi_1|^2+|\\phi_2|^2+2\\operatorname{Re}(\\phi_1^*\\phi_2).</span><p>The last term can have either sign, allowing both enhanced counts and dark fringes.</p>",
  "other": {
   "A": "<p>This omits interference between the paths. It applies to outcomes carrying distinguishable records or to a suitable phase average.</p>",
   "B": "<p>Without a conjugate, even one imaginary amplitude can give a negative square. A probability is real and nonnegative.</p>",
   "D": "<p>This forces perfect constructive interference even for amplitudes of opposite phase. Their relative angle must be retained.</p>"
  }
 },
 "MCQ-28": {
  "answer": "A",
  "page": 14,
  "why": "<p>Keep each sign until the paths have been combined. Their sum is <span class=\"fl-inline\">0.3-0.3=0</span>, so the bin has weight zero. Equivalently, the two positive terms total <span class=\"fl-inline\">0.18</span> and the cross term <span class=\"fl-inline\">2(0.3)(-0.3)=-0.18</span> cancels them.</p>",
  "other": {
   "B": "<p>The value <span class=\"fl-inline\">0.09+0.09</span> describes a sum of distinguishable alternatives. It loses the negative interference term here.</p>",
   "C": "<p>Adding the two absolute values before squaring would predict the bright fringe for two equal positive amplitudes.</p>",
   "D": "<p>This is the probability weight from either path alone. The other path contributes an equal amplitude of opposite sign.</p>"
  }
 },
 "MCQ-29": {
  "answer": "B",
  "page": 14,
  "why": "<p>Hold the first contribution at <span class=\"fl-inline\">0.30</span> and choose the second to be <span class=\"fl-inline\">+0.20</span> or <span class=\"fl-inline\">-0.20</span>. The separate weights are <span class=\"fl-inline\">0.09</span> and <span class=\"fl-inline\">0.04</span> in both cases. The combined weight can be <span class=\"fl-inline\">0.50^2=0.25</span> or <span class=\"fl-inline\">0.10^2=0.01</span>, depending on the relative phase.</p>",
  "other": {
   "A": "<p>Even amplitudes in exactly the same normalization can give different two-path signals. The missing information is how they combine.</p>",
   "C": "<p>Equal and opposite amplitudes cancel completely. Interference can suppress counts below both single-path values.</p>",
   "D": "<p>Keeping the magnitudes fixed while shifting one phase by <span class=\"fl-inline\">\\pi</span> reverses the sign of the cross term. The individual probabilities cannot determine even that sign.</p>"
  }
 },
 "MCQ-30": {
  "answer": "D",
  "page": 14,
  "why": "<p>Suppose the two paths contribute <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">-a</span> at this detector. With both slits open the weight is <span class=\"fl-inline\">|a-a|^2=0</span>. If blocking the second leaves the first amplitude unchanged, the weight rises to <span class=\"fl-inline\">|a|^2</span>. A local increase is compatible with fewer transmitted electrons overall.</p>",
  "other": {
   "A": "<p>The experiment holds that amplitude fixed. A change in the coherent sum alone can explain the local increase.</p>",
   "B": "<p>The observed count rate per incident beam has risen. Rescaling a histogram alone could not create events in an empty bin.</p>",
   "C": "<p>The total transmitted flux can fall even as this bin brightens. A local rate need not follow the total.</p>"
  }
 },
 "MCQ-31": {
  "answer": "C",
  "page": 15,
  "why": "<p>At the selected bin, write the two joint contributions as <span class=\"fl-inline\">a|D_1\\rangle</span> and <span class=\"fl-inline\">b|D_2\\rangle</span>. The mixed term of their squared norm is</p><span class=\"fl-display\">2\\operatorname{Re}(a^*b\\langle D_1|D_2\\rangle).</span><p>A perfectly resolving marker sets the inner product to zero. The direct electron probabilities then add even if the photon goes unread.</p>",
  "other": {
   "A": "<p>A tagged electron can still be detected. What disappears from the unsorted distribution is the cross term between the paths.</p>",
   "B": "<p>The physical correlation has already been established at scattering. The electron distribution alone follows by summing over the photon outcomes.</p>",
   "D": "<p>The overlap of the records can vanish even when each individual path keeps its original magnitude. Reducing both amplitudes equally would preserve contrast.</p>"
  }
 },
 "MCQ-32": {
  "answer": "A",
  "page": 15,
  "why": "<p>If the two records are orthogonal, ignoring them means adding the joint probabilities for the two recorded alternatives. Reading the results later can sort those events into groups. It cannot alter the already accumulated unsorted count.</p>",
  "other": {
   "B": "<p>The two detector states can already be orthogonal before either file is inspected. That orthogonality removes the cross term in the pooled counts.</p>",
   "C": "<p>Sorting changes the conditional sample. The unsorted signal already sums over distinct recorded outcomes.</p>",
   "D": "<p>A detector that ends in exactly the same state for both paths has no distinguishing record. The loss depends on the route dependence of the detector state.</p>"
  }
 },
 "MCQ-33": {
  "answer": "D",
  "page": 15,
  "why": "<p>With exposure time and geometry fixed, fewer photons in the slit region give each passing electron fewer chances to scatter. The fraction that keeps its path coherence can therefore rise even though an individual scattered photon can still resolve the slits.</p>",
  "other": {
   "A": "<p>The photon energy <span class=\"fl-inline\">hc/\\lambda</span> depends on wavelength. Dimming changes how many photons arrive per second.</p>",
   "B": "<p>Each photon still has momentum magnitude <span class=\"fl-inline\">h/\\lambda</span>. Reducing flux lowers the momentum delivered per unit time, averaged over many photons.</p>",
   "C": "<p>The diffraction scale is set by the wavelength and numerical aperture. Fewer photons can increase counting noise without changing that optical scale.</p>"
  }
 },
 "MCQ-34": {
  "answer": "B",
  "page": 15,
  "why": "<p>At fixed collection angle the smallest separation resolved by a photon microscope scales as <span class=\"fl-inline\">\\lambda/\\mathrm{NA}</span>, where <span class=\"fl-inline\">\\mathrm{NA}</span> is its numerical aperture. Increasing <span class=\"fl-inline\">\\lambda</span> reduces the photon momentum <span class=\"fl-inline\">h/\\lambda</span>, but it broadens the image from each slit. Overlapping images make the two routes harder to distinguish.</p>",
  "other": {
   "A": "<p>Both trends run the other way. Photon momentum falls while the diffraction spot grows.</p>",
   "C": "<p>The resolution trend is correct, but photon momentum is inversely proportional to wavelength. For a fixed scattering angle the impulse decreases.</p>",
   "D": "<p>A smaller typical impulse comes at the cost of a larger diffraction spot. Two nearby origins then produce more similar images.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 16,
  "why": "<p>For a vacuum photon use the frequency <span class=\"fl-inline\">c/\\lambda</span> in Planck’s energy relation. Since a massless particle has <span class=\"fl-inline\">E=pc</span>, dividing that energy by <span class=\"fl-inline\">c</span> gives</p><span class=\"fl-display\">p=E/c=(hc/\\lambda )/c=h/\\lambda .</span><p>A longer wavelength therefore reduces the momentum available for recoil in a path measurement.</p>",
  "other": {
   "B": "<p>Doubling the wavelength halves the photon energy and hence the momentum. This product would double the momentum.</p>",
   "C": "<p>The ratio of length to action has units of inverse momentum. The requested momentum must have units of mass times speed.</p>",
   "D": "<p>This is the photon energy. Dividing by <span class=\"fl-inline\">c</span> converts that energy into momentum magnitude.</p>"
  }
 },
 "MCQ-36": {
  "answer": "C",
  "page": 16,
  "why": "<p>Put <span class=\"fl-inline\">|D_1\\rangle=|D_2\\rangle=|D\\rangle</span>. Their inner product is <span class=\"fl-inline\">\\langle D|D\\rangle=1</span>. The detector state factors out of the full state, so this marker alone cannot reduce the interference contrast.</p>",
  "other": {
   "A": "<p>A zero overlap would make the marker states perfectly distinguishable. Identical normalized states have maximal overlap.</p>",
   "B": "<p>The two path populations can each equal one half. Their probabilities do not set the inner product of the two records.</p>",
   "D": "<p>This could be the amplitude of one branch of a balanced splitter. The marker overlap compares normalized detector states rather than splitter amplitudes.</p>"
  }
 },
 "MCQ-37": {
  "answer": "B",
  "page": 16,
  "why": "<p>The overlap <span class=\"fl-inline\">\\langle D_1|D_2\\rangle</span> multiplies the cross product of the path amplitudes. For orthogonal records it vanishes, leaving <span class=\"fl-inline\">|a|^2+|b|^2</span> for the bin. Neither path has to be blocked.</p>",
  "other": {
   "A": "<p>Unit overlap in magnitude means identical marker states up to phase. Orthogonality puts them at the opposite limit.</p>",
   "C": "<p>The two individual path probabilities remain. Only the term involving both paths vanishes when the marker overlap is zero.</p>",
   "D": "<p>A relative phase of <span class=\"fl-inline\">\\pi</span> could reverse a fringe while preserving the overlap magnitude. Orthogonal markers remove the modulation.</p>"
  }
 },
 "MCQ-38": {
  "answer": "D",
  "page": 17,
  "why": "<p>Normalize each subset to mean intensity one. The tagged subset is flat, while an ideal untagged subset varies as <span class=\"fl-inline\">1+\\cos\\delta</span>. Mixing before selecting any events gives</p><span class=\"fl-display\">I=0.70+0.30(1+\\cos\\delta).</span><p>The maximum and minimum are <span class=\"fl-inline\">1.30</span> and <span class=\"fl-inline\">0.70</span>. The visibility is therefore <span class=\"fl-inline\">(1.30-0.70)/(1.30+0.70)=0.30</span>. Incomplete coherence within the untagged subset lowers it further.</p>",
  "other": {
   "A": "<p>The incoherent majority prevents full unconditioned visibility.</p>",
   "B": "<p>The <span class=\"fl-inline\">70\\%</span> tagged population supplies a flat background here. Only the untagged part can supply a phase-dependent term.</p>",
   "C": "<p>A visibility of <span class=\"fl-inline\">0.03</span> would require losing another factor of ten in the fringe amplitude. With equal means and perfect coherence in the untagged subset, its full <span class=\"fl-inline\">0.30</span> weight can modulate the signal.</p>"
  }
 },
 "MCQ-39": {
  "answer": "C",
  "page": 17,
  "why": "<p>Suppose the file and the environment both carry a record. Even if the file is reset to a common state, orthogonal environmental states still label the paths. An unsorted fringe requires coherence of the complete alternatives reaching the chosen event.</p>",
  "other": {
   "A": "<p>Deleting the file leaves the other records correlated with the paths. Their distinguishability still suppresses interference.</p>",
   "B": "<p>Changing a stored result does not apply the inverse scattering interaction to the electron and detector.</p>",
   "D": "<p>Visibility depends on the overlap of the remaining records. There is no universal half-contrast rule for deleting one copy.</p>"
  }
 },
 "MCQ-40": {
  "answer": "A",
  "page": 17,
  "why": "<p>Each route ends in the same state, so each contributes to its amplitude. Form the sum first and multiply by its complex conjugate.</p><span class=\"fl-display\">P=\\sum_j|a_j|^2+2\\sum_{i&lt;j}\\operatorname{Re}(a_i^*a_j).</span><p>For example, a pair of equal and opposite contributions cancels in the total.</p>",
  "other": {
   "B": "<p>A sum of individual probabilities drops the cross terms between routes. It would be appropriate if the final states carried distinct records.</p>",
   "C": "<p>A product can describe a sequence of conditional selections. Alternative histories reaching the same outcome are combined in a sum.</p>",
   "D": "<p>This uses the largest possible resultant for given magnitudes. It ignores phase differences that can reduce the signal.</p>"
  }
 },
 "MCQ-41": {
  "answer": "D",
  "page": 17,
  "why": "<p>Each click in the bin belongs to exactly one recorded group. Summing the numbers of clicks over the groups and dividing by the total number of trials gives</p><span class=\"fl-display\">P(x)=\\sum_j P(x,j).</span><p>If the data are instead conditional on the marker, multiply <span class=\"fl-inline\">P(x\\mid j)</span> by <span class=\"fl-inline\">P(j)</span> before summing.</p>",
  "other": {
   "A": "<p>This counts only the most frequent joint outcome and discards all other records associated with the bin.</p>",
   "B": "<p>This produces positive interference terms between distinct records. The orthogonal final labels prevent those terms in unsorted data.</p>",
   "C": "<p>Each joint probability is already a squared magnitude. Squaring the total again would generally reduce the measured probability.</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 18,
  "why": "<p>The total weight is <span class=\"fl-inline\">1+1+2=4</span>. Divide each weight by this same total, giving <span class=\"fl-inline\">(1/4,1/4,1/2)</span>. The third outcome therefore occurs as frequently on average as the first two combined.</p>",
  "other": {
   "A": "<p>A raw weight can exceed one. A normalized probability cannot exceed one.</p>",
   "B": "<p>This would give equal weight to the three labels. The third carries twice the weight of either of the others.</p>",
   "D": "<p>This is the probability of either of the first two outcomes. The third has two units of weight.</p>"
  }
 },
 "MCQ-43": {
  "answer": "B",
  "page": 18,
  "why": "<p>Write the single-slit bin probabilities as <span class=\"fl-inline\">p_1,p_2&gt;0</span>. Any mixture <span class=\"fl-inline\">wp_1+(1-w)p_2</span> with <span class=\"fl-inline\">0\\le w\\le1</span> is at least <span class=\"fl-inline\">\\min(p_1,p_2)&gt;0</span>. A coherent sum can vanish when the two complex amplitudes are equal and opposite. The dark bin therefore excludes the unchanged-mixture prediction.</p>",
  "other": {
   "A": "<p>The comparison tests a specific prediction with fixed conditional distributions. It does not cover models that change the dynamics when the apparatus changes.</p>",
   "C": "<p>Both are measured positive. A negative interference term can cancel their sum while every observed probability remains nonnegative.</p>",
   "D": "<p>Several interpretations give the same probabilities for the two-slit setup. The observed pattern excludes predictions that disagree with it.</p>"
  }
 },
 "MCQ-44": {
  "answer": "A",
  "page": 18,
  "why": "<p>Selecting the marker result defines a conditional distribution.</p><span class=\"fl-display\">P(x\\mid m)=\\frac{P(x,m)}{P(m)}.</span><p>Different selected groups may show complementary fringes that cancel in the pooled counts. Weighting each conditional distribution by its group fraction restores <span class=\"fl-inline\">P(x)</span>.</p>",
  "other": {
   "B": "<p>The selection filters the sample being analyzed. Sorting the saved records leaves the original histogram unchanged.</p>",
   "C": "<p>A filter on recorded data changes the conditional distribution being examined. The earlier interaction that set the marker overlap is already complete.</p>",
   "D": "<p>Conditional probabilities must be normalized within the selected sample. The relevant denominator becomes the number of trials with that marker outcome.</p>"
  }
 },
 "MCQ-45": {
  "answer": "C",
  "page": 18,
  "why": "<p>An ideal experiment states the input, the relevant transformations and the event counted at the output. For instance, an ideal coherent two-path setup excludes a stray photon that could record the path. The resulting prediction can still be a distribution over many outcomes.</p>",
  "other": {
   "A": "<p>Even in an ideal interference experiment the incident state can have nonzero probabilities in several bins.</p>",
   "B": "<p>If events are lost, a per-incident-particle model must include those outcomes. A distribution conditional on detection needs its own stated normalization.</p>",
   "D": "<p>Distinct recorded outcomes remain exclusive in an ideal experiment. Idealization does not erase their physical differences.</p>"
  }
 },
 "MCQ-46": {
  "answer": "D",
  "page": 19,
  "why": "<p>For position and momentum along a common axis, the product of the two standard deviations has a lower bound with units of action.</p><span class=\"fl-display\">\\Delta x\\Delta p_x\\ge\\hbar/2.</span><p>The same preparation can yield a very sharp position distribution and a broad momentum distribution. A minimum-uncertainty Gaussian attains equality. States with additional phase variations can have larger products.</p>",
  "other": {
   "A": "<p>Planck's constant is <span class=\"fl-inline\">h=2\\pi\\hbar</span>. The proposed bound is too large by <span class=\"fl-inline\">2\\pi</span> and excludes a minimum-uncertainty Gaussian.</p>",
   "B": "<p>Dividing a length by momentum gives time per mass. The bound has units of action, which come from multiplying position and momentum.</p>",
   "C": "<p>A normalized Gaussian can attain <span class=\"fl-inline\">\\hbar/2</span>. It would violate this proposed bound, which is twice as large.</p>"
  }
 },
 "MCQ-47": {
  "answer": "A",
  "page": 19,
  "why": "<p>The uncertainty relation implies <span class=\"fl-inline\">\\Delta p_x\\ge\\hbar/(2\\Delta x)</span>. Halving the position spread doubles the <b>minimum</b> momentum spread. A minimum-uncertainty Gaussian attains this bound, so squeezing it in position broadens its momentum distribution. For arbitrary states the bound alone does not compare their actual momentum widths.</p>",
  "other": {
   "B": "<p>Halving both widths would make their product one quarter of the minimum. The widths vary inversely within this family.</p>",
   "C": "<p>Keeping <span class=\"fl-inline\">\\Delta p_x</span> fixed would lower the product below <span class=\"fl-inline\">\\hbar/2</span> after the change.</p>",
   "D": "<p>The constraint involves the spread about the mean. A packet centered at zero momentum can broaden while staying centered at zero.</p>"
  }
 },
 "MCQ-48": {
  "answer": "B",
  "page": 19,
  "why": "<p>Use the state’s position standard deviation in the lower bound <span class=\"fl-inline\">\\hbar/(2\\Delta x)</span>. Dividing action by length leaves momentum units.</p><span class=\"fl-display\">\\Delta p_x\\ge\\frac{1.055\\times10^{-34}}{2(1.0\\times10^{-9})}=5.28\\times10^{-26}\\,\\mathrm{kg\\,m/s}.</span><p>The closest choice is <span class=\"fl-inline\">5.3\\times10^{-26}\\,\\mathrm{kg\\,m/s}</span>. This value is attainable for a minimum-uncertainty state.</p>",
  "other": {
   "A": "<p>This numerical scale comes from multiplying <span class=\"fl-inline\">\\hbar/2</span> by <span class=\"fl-inline\">10^{-9}</span>. To obtain momentum, divide the action by the position spread.</p>",
   "C": "<p>This is close to <span class=\"fl-inline\">\\hbar/\\Delta x</span>. The lower bound contains a factor of one half, so a narrower momentum spread is possible.</p>",
   "D": "<p>Using <span class=\"fl-inline\">h</span> in place of <span class=\"fl-inline\">\\hbar</span> makes the result too large by <span class=\"fl-inline\">2\\pi</span>. The relation in terms of <span class=\"fl-inline\">h</span> is <span class=\"fl-inline\">\\Delta p_x\\ge h/(4\\pi\\Delta x)</span>.</p>"
  }
 },
 "MCQ-49": {
  "answer": "C",
  "page": 19,
  "why": "<p>Let <span class=\"fl-inline\">q</span> be the separation of the possible plate recoil momenta. Distinguishing them well requires <span class=\"fl-inline\">\\Delta P\\ll |q|</span>. The uncertainty relation then forces <span class=\"fl-inline\">\\Delta X\\ge\\hbar/(2\\Delta P)</span>. For a Gaussian plate state the phase spread <span class=\"fl-inline\">|q|\\Delta X/\\hbar</span> is large, so averaging over the unobserved plate coordinate suppresses the fringe modulation.</p>",
  "other": {
   "A": "<p>The uncertainty relation imposes a larger minimum position spread as the momentum spread decreases. Precise momentum preparation does not pin down the slit locations.</p>",
   "B": "<p>The two recoil distributions are displaced by much more than their width. They can therefore provide a distinguishable record of the route.</p>",
   "D": "<p>The impulses differ by <span class=\"fl-inline\">q</span>. A displacement <span class=\"fl-inline\">X</span> of the plate gives a relative phase <span class=\"fl-inline\">qX/\\hbar</span> up to sign, so the phase is path dependent.</p>"
  }
 },
 "MCQ-50": {
  "answer": "D",
  "page": 20,
  "why": "<p>At fixed geometry the fringe separation scales as <span class=\"fl-inline\">hL/(pd)</span>, so an ordinary macroscopic momentum gives extremely fine structure. Each detector bin can then average over many oscillations. Scattering from the surroundings can also leave distinguishable records of the path, reducing coherence even before detector averaging.</p>",
  "other": {
   "A": "<p>The wavelength decreases continuously as momentum grows. For every finite positive momentum, <span class=\"fl-inline\">h/p</span> is still positive.</p>",
   "B": "<p>Near the axis the screen spacing scales as <span class=\"fl-inline\">\\lambda L/d</span>. A shorter wavelength produces more closely spaced bands.</p>",
   "C": "<p>Scattered photons and collisions can leave different states of the surroundings for different trajectories. These correlations can make the interference term negligible.</p>"
  }
 },
 "FRQ-01": {
  "page": 25,
  "why": "<p><b>(a)</b> Exclusive routes partition the ensemble, so</p><span class=\"fl-display\">p(x)=P(1)p(x\\mid1)+P(2)p(x\\mid2).</span><p>This is the law of total probability, not amplitude superposition.</p><p><b>(b)</b> A route contributes only when it is taken and the bullet then reaches this bin. Multiply each conditional probability by its route probability before adding the two mutually exclusive contributions.</p><span class=\"fl-display\">p(x)=0.60(0.08)+0.40(0.03)=0.048+0.012=0.060.</span><p><b>(c)</b> Each registered object is one complete indestructible bullet. Lower source rate increases time between impacts but does not change mass or impact-unit size.</p><p><b>(d)</b> Routes must be mutually exclusive and exhaustive, route weights stable, detector response linear, and opening the other hole must not alter a route's conditional scattering distribution beyond the weights used.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> partition; weighted formula; probability interpretation.</li><li><b>(b), 3 points:</b> both products; addition; <i>0.060</i>.</li><li><b>(c), 3 points:</b> whole arrival; rate distinction; fixed event size.</li><li><b>(d), 3 points:</b> three relevant assumptions.</li></ul><p><b>Alternative approach.</b> Use 1,000 expected arrivals. Of the 600 using route 1, about 48 reach the bin. Of the 400 using route 2, about 12 reach it. This gives 60 in the bin per 1,000 arrivals.</p><p><b>Common errors.</b> A simple average of <span class=\"fl-inline\">0.08</span> and <span class=\"fl-inline\">0.03</span> would give <span class=\"fl-inline\">0.055</span> and would assume equal traffic on both routes. The specified source sends more bullets through route 1.</p>"
 },
 "FRQ-02": {
  "page": 25,
  "why": "<p><b>(a)</b> The estimated probability of landing anywhere within this bin is the fraction of the whole run that it contains.</p><span class=\"fl-display\">\\widehat P_i=125/5000=0.0250.</span><p><b>(b)</b> The bin fraction is dimensionless. Divide by its width in millimeters to estimate the mean density over the bin. Multiplying the result by the width should return the fraction of events.</p><span class=\"fl-display\">\\widehat p_i=0.0250/(0.20\\,\\mathrm{mm})=0.125\\,\\mathrm{mm}^{-1}.</span><p><b>(c)</b> Use the Poisson approximation for the bin count <span class=\"fl-inline\">n</span>. Its variance is estimated by <span class=\"fl-inline\">n</span> itself, so</p><span class=\"fl-display\">\\sigma_n\\simeq\\sqrt{125}=11.2,\\qquad</span><span class=\"fl-display\">\\frac{\\sigma_n}{n}\\simeq\\frac1{\\sqrt{125}}=0.0894.</span><p>For fixed exposure and width the density estimate scales linearly with the count. Its approximate standard uncertainty is therefore <span class=\"fl-inline\">0.125(0.0894)\\simeq0.0112\\,\\mathrm{mm}^{-1}</span>. A strictly fixed total count would call for binomial statistics in a single bin.</p><p><b>(d)</b> Compare a smooth intensity model with one allowing periodic modulation. Fit expected counts integrated over each bin and simulate smooth-model runs to see how often counting noise produces as large an improvement. Check the result in independent runs and change the applied phase to test whether the pattern shifts with it.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> fraction; arithmetic; interpretation.</li><li><b>(b), 3 points:</b> divide by width; value; units.</li><li><b>(c), 3 points:</b> square root; relative value; propagation statement.</li><li><b>(d), 3 points:</b> null model; statistical comparison; replication/control.</li></ul><p><b>Alternative approach.</b> For a fixed total <span class=\"fl-inline\">N</span> each bin alone has binomial variance <span class=\"fl-inline\">Np(1-p)</span>. Substituting the observed fraction gives <span class=\"fl-inline\">\\sqrt{125(1-0.025)}\\simeq11.0</span> counts, close to the Poisson estimate because the bin probability is small.</p><p><b>Common errors.</b> The bin probability is dimensionless. Dividing it by a length gives a density. For the relative uncertainty use the square root of the bin count divided by that same count, before rounding.</p>"
 },
 "FRQ-03": {
  "page": 26,
  "why": "<p><b>(a)</b> Take amplitudes <span class=\"fl-inline\">3e^{i\\phi_1}</span> and <span class=\"fl-inline\">2e^{i\\phi_2}</span>, with <span class=\"fl-inline\">\\delta=\\phi_2-\\phi_1</span>. Multiplication of their sum by its complex conjugate produces the two individual intensities and a cross term.</p><span class=\"fl-display\">I=9+4+2(3)(2)\\cos \\delta=13+12\\cos \\delta.</span><p><b>(b)</b> At <span class=\"fl-inline\">\\delta=0</span> the fields align, giving <span class=\"fl-inline\">I_{\\max}=(3+2)^2=25</span>. At <span class=\"fl-inline\">\\delta=\\pi</span> the smaller opposes the larger, giving <span class=\"fl-inline\">I_{\\min}=(3-2)^2=1</span>.</p><p><b>(c)</b> Visibility compares the intensity swing with the sum of the extreme intensities. Here the field magnitudes are unequal, so cancellation at the minimum is incomplete.</p><span class=\"fl-display\">\\mathcal V=\\frac{25-1}{25+1}=\\frac{24}{26}=0.923.</span><p><b>(d)</b> The cross term moves intensity from dark regions to bright ones. Averaging over a full phase cycle for this uniform pattern gives</p><span class=\"fl-display\">\\langle I\\rangle=13+\\frac{12}{2\\pi}\\int_0^{2\\pi}\\cos\\delta\\,d\\delta=13.</span><p>The result equals <span class=\"fl-inline\">I_1+I_2</span>. For a general finite screen one must include all outgoing directions and any other ports in the energy balance. A small patch can gain or lose power.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> amplitude roots; expansion; final phase formula.</li><li><b>(b), 3 points:</b> both phases; both values; interpretation.</li><li><b>(c), 3 points:</b> formula; substitution; result.</li><li><b>(d), 3 points:</b> spatial redistribution; global balance; conservation statement.</li></ul><p><b>Alternative approach.</b> Use a phasor triangle with side lengths 3 and 2. Its resultant ranges from 1 to 5, giving intensity extrema of 1 and 25 and visibility <span class=\"fl-inline\">12/13</span>.</p><p><b>Common errors.</b> Antiphase waves cancel completely only when their amplitudes match. Summing the intensities first would give 13 everywhere and predict no modulation.</p>"
 },
 "FRQ-04": {
  "page": 27,
  "why": "<p><b>(a)</b> An electron starting from rest gains kinetic energy <span class=\"fl-inline\">eV</span> on crossing the accelerating voltage <span class=\"fl-inline\">V</span>. The positive number <span class=\"fl-inline\">e</span> denotes its charge magnitude.</p><span class=\"fl-display\">eV=\\frac{p^2}{2m_e}\\Rightarrow p=\\sqrt{2m_e eV},\\quad \\lambda =h/p.</span><p><b>(b)</b> With <span class=\"fl-inline\">eV=150(1.602\\times10^{-19})\\,\\mathrm J</span>, the momentum is <span class=\"fl-inline\">p=6.62\\times10^{-24}\\,\\mathrm{kg\\,m/s}</span>. Dividing <span class=\"fl-inline\">h</span> by the unrounded momentum gives</p><span class=\"fl-display\">\\lambda =1.00\\times10^{-10}\\,\\mathrm{m}=0.100\\,\\mathrm{nm}.</span><p><b>(c)</b> The path difference at small screen displacement <span class=\"fl-inline\">x</span> is approximately <span class=\"fl-inline\">dx/L</span>. Adjacent maxima differ by one wavelength in path difference, so set <span class=\"fl-inline\">d\\Delta x/L=\\lambda</span>.</p><span class=\"fl-display\">\\Delta x=\\frac{\\lambda  L}d=\\frac{10^{-10}(1.00)}{10^{-6}}=10^{-4}\\,\\mathrm{m}=0.100\\,\\mathrm{mm}.</span><p><b>(d)</b> Both slits must be illuminated coherently. Keep the energy spread small, avoid path records, stabilize the phase and resolve distances well below <span class=\"fl-inline\">0.100\\,\\mathrm{mm}</span>. The predicted fringe angle is about <span class=\"fl-inline\">10^{-4}\\,\\mathrm{rad}</span>, consistent with the small-angle far-field treatment near the center. The electron energy <span class=\"fl-inline\">150\\,\\mathrm{eV}</span> is much less than <span class=\"fl-inline\">m_ec^2\\simeq511\\,\\mathrm{keV}</span>.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> energy relation; solve momentum; de Broglie relation.</li><li><b>(b), 3 points:</b> momentum; wavelength; units.</li><li><b>(c), 3 points:</b> formula; substitution; result.</li><li><b>(d), 3 points:</b> three requirements including coherence and resolution.</li></ul><p><b>Alternative approach.</b> Compute the angular spacing first using <span class=\"fl-inline\">\\Delta\\theta\\simeq\\lambda/d</span>. Multiplication by the screen distance then gives the same linear separation. Quadrupling the accelerating voltage would halve both spacings.</p><p><b>Common errors.</b> The voltage supplies an energy <span class=\"fl-inline\">eV</span>. Using the photon relation <span class=\"fl-inline\">p=E/c</span> with this kinetic energy would miss the electron's mass and the square-root dependence on voltage.</p>"
 },
 "FRQ-05": {
  "page": 28,
  "why": "<p><b>(a)</b> The phase has magnitude one, so the two separate weights are</p><span class=\"fl-display\">P_1=0.30^2=0.09,\\qquad P_2=0.40^2=0.16.</span><p><b>(b)</b> With no path record, add the complex amplitudes before squaring. The relative angle <span class=\"fl-inline\">\\pi/3</span> gives a positive cross term <span class=\"fl-inline\">2|\\phi_1||\\phi_2|\\cos(\\pi/3)</span>.</p><span class=\"fl-display\">P=0.09+0.16+2(0.30)(0.40)\\cos (\\pi /3)=0.25+0.12=0.37.</span><p><b>(c)</b> Orthogonal records would leave <span class=\"fl-inline\">P_{\\rm inc}=0.09+0.16=0.25</span>. The coherent count fraction exceeds this by <span class=\"fl-inline\">0.37-0.25=0.12</span>, exactly the positive cross term.</p><p><b>(d)</b> Squaring the two magnitudes separately discards the relative phase. Holding those magnitudes fixed and changing the phase to <span class=\"fl-inline\">2\\pi/3</span> reverses the cross term and gives <span class=\"fl-inline\">0.25-0.12=0.13</span>. The individual path weights alone therefore cannot predict the observed count.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> both squares; both values; probability-weight meaning.</li><li><b>(b), 3 points:</b> cross-term formula; cosine; <i>0.37</i>.</li><li><b>(c), 3 points:</b> sum; difference; interpretation.</li><li><b>(d), 3 points:</b> phase loss; relational nature; interference consequence.</li></ul><p><b>Alternative approach.</b> In Cartesian form the coherent sum is <span class=\"fl-inline\">0.50+i\\,0.20\\sqrt3</span>. Its squared magnitude is <span class=\"fl-inline\">0.50^2+3(0.20)^2=0.37</span>.</p><p><b>Common errors.</b> Adding the two magnitudes before squaring gives <span class=\"fl-inline\">0.49</span>. That is the maximum for zero phase difference, whereas the actual phase is <span class=\"fl-inline\">\\pi/3</span>.</p>"
 },
 "FRQ-06": {
  "page": 28,
  "why": "<p><b>(a)</b> Both routes lead to the same final state. Factor out their common amplitude <span class=\"fl-inline\">ae^{i\\theta}</span> and the remaining sum is <span class=\"fl-inline\">1-1</span>.</p><span class=\"fl-display\">P_{12}=|ae^{i\\theta }-ae^{i\\theta }|^2=0.</span><p><b>(b)</b> The individual weights are equal. Blocking either path eliminates the cross term.</p><span class=\"fl-display\">P_1=P_2=a^2,\\qquad P_1+P_2=2a^2.</span><p><b>(c)</b> At this bin the missing route used to cancel the surviving route. Closing a slit therefore raises the count fraction from zero to <span class=\"fl-inline\">a^2</span> even though fewer electrons get through the barrier overall.</p><p><b>(d)</b> Count all alternatives, including absorption at the barrier. Their total probability per incident electron stays one. The balance across the screen changes because some other bins lose constructive interference. If only transmitted electrons are counted, divide every bin by the new total transmission probability before comparing conditional distributions.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> amplitude sum; cancellation; zero square.</li><li><b>(b), 3 points:</b> both path values; sum; distinction from coherent case.</li><li><b>(c), 3 points:</b> removed amplitude; local increase; no electron creation.</li><li><b>(d), 3 points:</b> global distribution; redistribution; normalization.</li></ul><p><b>Alternative approach.</b> Set <span class=\"fl-inline\">\\theta=0</span> by extracting the common phase. On a real amplitude axis the two arrows then have lengths <span class=\"fl-inline\">a</span> and point in opposite directions, giving zero resultant.</p><p><b>Common errors.</b> The comparison uses a common incident flux. Renormalizing the one-slit run to a different number of incident electrons changes the raw counts and can obscure the local increase.</p>"
 },
 "FRQ-07": {
  "page": 29,
  "why": "<p><b>(a)</b> The field magnitudes are <span class=\"fl-inline\">\\sqrt{P_1}</span> and <span class=\"fl-inline\">\\sqrt{P_2}</span>. They add when aligned and subtract when opposite. Squaring those two resultant magnitudes gives</p><span class=\"fl-display\">P_{\\max,\\min}=(\\sqrt{P_1}\\pm\\sqrt{P_2})^2.</span><p><b>(b)</b> The difference of the extrema is <span class=\"fl-inline\">4\\sqrt{P_1P_2}</span> and their sum is <span class=\"fl-inline\">2(P_1+P_2)</span>. Their ratio is the visibility.</p><span class=\"fl-display\">\\mathcal V=\\frac{2\\sqrt{P_1 P_2}}{P_1+P_2}.</span><p><b>(c)</b> The magnitudes are <span class=\"fl-inline\">0.90</span> and <span class=\"fl-inline\">0.30</span>, so the maximum is <span class=\"fl-inline\">1.20^2=1.44</span> and the minimum is <span class=\"fl-inline\">0.60^2=0.36</span> in the chosen intensity units. Taking the ratio gives</p><span class=\"fl-display\">\\mathcal V=\\frac{2\\sqrt{0.81(0.09)}}{0.90}=\\frac{0.54}{0.90}=0.60.</span><p>Multiplying every intensity by a common factor leaves the visibility unchanged. For example, halving both extrema gives <span class=\"fl-inline\">(0.72-0.18)/(0.72+0.18)=0.60</span>.</p><p><b>(d)</b> A constant background <span class=\"fl-inline\">B</span> adds to both extrema. Their difference is unchanged but their sum increases by <span class=\"fl-inline\">2B</span>, lowering the contrast. Random phase drift during averaging reduces the oscillating part. A fixed phase offset only moves the fringe.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Obtain both amplitude magnitudes. Identify the relative phases for the extrema. Square the sum and the difference.</li><li><b>Part (b), 3 points.</b> Use the difference of the extrema. Divide by their sum. Simplify to the ideal visibility.</li><li><b>Part (c), 3 points.</b> Obtain the two magnitudes or the modulation amplitude. Evaluate the numerator and denominator consistently. Give <span class=\"fl-inline\">0.60</span>.</li><li><b>Part (d), 3 points.</b> Account for the equal background added at both extrema. Explain why random phase averaging changes the modulation. Predict the reduced contrast.</li></ul><h4>Alternative approach</h4><p>Write the signal as <span class=\"fl-inline\">P(\\delta)=0.90+0.54\\cos\\delta</span>. The modulation amplitude divided by the mean is <span class=\"fl-inline\">0.54/0.90=0.60</span>.</p><h4>Common errors</h4><p>The peak <span class=\"fl-inline\">1.44</span> is a relative intensity. Reading it as the probability of a single exclusive outcome would violate normalization. Adding a background and multiplying by a common calibration factor also have different effects on contrast.</p>"
 },
 "FRQ-08": {
  "page": 30,
  "why": "<p><b>(a)</b> A single click identifies one occupied bin. It cannot tell us how often the neighboring bins would have fired under the same conditions. Repeating the preparation builds the histogram needed to reveal a fringe period.</p><p><b>(b)</b> Paths within one electron's state can interfere. Lowering the source rate increases the time between electrons. As long as the illumination of the two slits remains coherent and stable, a sufficiently long run can reveal the same pattern.</p><p><b>(c)</b> Measure the bin efficiencies <span class=\"fl-inline\">\\eta_i</span> and expected backgrounds <span class=\"fl-inline\">b_i</span> independently. For a high-count run with observed counts <span class=\"fl-inline\">N_i</span> and bin widths <span class=\"fl-inline\">\\Delta x_i</span>, estimate</p><span class=\"fl-display\">w_i=\\frac{N_i-b_i}{\\eta_i},\\qquad</span><span class=\"fl-display\">\\widehat p_i=\\frac{w_i}{\\Delta x_i\\sum_jw_j}.</span><p>Check <span class=\"fl-inline\">\\sum_i\\widehat p_i\\Delta x_i=1</span>. At low counts fit a Poisson model to the observations including the background and efficiencies. Report intervals that account for calibration and background uncertainty.</p><p><b>(d)</b> Run the detector with the source blocked and with each slit open separately. Change the phase and look for fringes that move across fixed pixels. Repeat at lower flux for longer exposure and compare normalized patterns.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one sample; no local curve; ensemble need.</li><li><b>(b), 3 points:</b> within-particle alternatives; no electron-electron requirement; preserved coherence.</li><li><b>(c), 3 points:</b> binning; normalization; background/uncertainty.</li><li><b>(d), 3 points:</b> three meaningful controls including phase-dependent movement.</li></ul><p><b>Alternative approach.</b> With negligible background, equal efficiencies and equal widths, divide the count in each bin by the total accepted count and the common width. Compare runs at matched incident exposure as a separate check on losses.</p><p><b>Common errors.</b> Low flux by itself does not imply loss of coherence. Fixed pixel sensitivity can imitate a fringe in one exposure, so a phase scan is a stronger control than collecting more counts at one setting.</p>"
 },
 "FRQ-09": {
  "page": 30,
  "why": "<p><b>(a)</b> Illuminate the slit region with wavelength short enough to resolve their separation. Detect a scattered photon in a spatial mode correlated with slit 1 or slit 2 while recording the electron screen position.</p><p><b>(b)</b> An ideal marker leaves orthogonal photon records. The outcomes “bin <span class=\"fl-inline\">x</span> and slit 1” and “bin <span class=\"fl-inline\">x</span> and slit 2” are then distinguishable. Pooling the recorded events gives</p><span class=\"fl-display\">P(x)=P(x,1)+P(x,2)</span><span class=\"fl-display\">=P(1)P(x\\mid1)+P(2)P(x\\mid2).</span><p><b>(c)</b> A detector or uncontrolled environment can store the tag automatically. Human awareness occurs later and is irrelevant to state distinguishability.</p><p><b>(d)</b> Recoil is the momentum exchanged in scattering. Entanglement links the electron paths to different photon states. The overlap of those photon states determines how well they can distinguish the paths and how much interference survives in the pooled data.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> resolving illumination; scattering; correlated record.</li><li><b>(b), 3 points:</b> distinguishability; joint probabilities; summed distribution.</li><li><b>(c), 3 points:</b> physical storage; no consciousness; timing independence.</li><li><b>(d), 3 points:</b> define all three; relationship; nonidentity.</li></ul><p><b>Alternative approach.</b> Resolve the joint state into orthogonal photon modes at the chosen screen bin. The norm squared of this two-component vector is the sum of the individual squared magnitudes.</p><p><b>Common errors.</b> Choosing not to look at a record does not make the two recorded states identical. Summing conditional histograms also requires weighting them by the fractions in each group.</p>"
 },
 "FRQ-10": {
  "page": 31,
  "why": "<p><b>(a)</b> Dimming at fixed wavelength reduces photon flux, so fewer electrons scatter a photon. It leaves each photon's energy <span class=\"fl-inline\">hc/\\lambda</span> and momentum magnitude <span class=\"fl-inline\">h/\\lambda</span> unchanged. The probability of a recoil changes even though the momentum scale of a single scattering stays the same.</p><p><b>(b)</b> The tagged and untagged groups have distinct records. Let <span class=\"fl-inline\">P_N</span> be the normalized distribution within the tagged group, which has no interference, and let <span class=\"fl-inline\">P_I</span> be the normalized distribution in the untagged group. The unsorted distribution is</p><span class=\"fl-display\">P(x)=0.70P_N(x)+0.30P_I(x),</span><p>with <span class=\"fl-inline\">0.70+0.30=1</span> ensuring normalization.</p><p><b>(c)</b> Suppose the two groups have the same mean level <span class=\"fl-inline\">A</span> near a fringe, and the untagged pattern has unit visibility. Then <span class=\"fl-inline\">P_N=A</span> and <span class=\"fl-inline\">P_I=A(1+\\cos\\delta)</span>. Mixing gives</p><span class=\"fl-display\">P=A(1+0.30\\cos\\delta),\\qquad</span><span class=\"fl-display\">\\mathcal V=\\frac{1.30A-0.70A}{1.30A+0.70A}=0.30.</span><p>This is an approximate upper value for comparable mean levels. A lower intrinsic visibility in the untagged group makes the observed contrast smaller.</p><p><b>(d)</b> Sort by whether a resolving photon scattered. The tagged data contain the two single-slit patterns added with their respective weights. Fringes can remain within the untagged subset. Recombining these histograms in the measured <span class=\"fl-inline\">70:30</span> ratio should recover the unsorted counts.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> flux change; fixed energy; fixed momentum.</li><li><b>(b), 3 points:</b> correct weights; named components; normalization.</li><li><b>(c), 3 points:</b> coherent fraction; visibility estimate; assumptions.</li><li><b>(d), 3 points:</b> both subsets; predicted patterns; mixture link.</li></ul><p><b>Alternative approach.</b> If the two groups have different means <span class=\"fl-inline\">A_N,A_I</span> and the untagged contrast is <span class=\"fl-inline\">\\mathcal V_I</span>, the measured visibility is <span class=\"fl-inline\">0.30 A_I\\mathcal V_I/(0.70 A_N+0.30 A_I)</span>. Equal means give the simpler estimate.</p><p><b>Common errors.</b> The tagged fraction determines how many particles lose coherence. It is the untagged fraction that contributes the oscillating term here.</p>"
 },
 "FRQ-11": {
  "page": 31,
  "why": "<p><b>(a)</b> A photon of wavelength <span class=\"fl-inline\">\\lambda</span> has frequency <span class=\"fl-inline\">\\nu=c/\\lambda</span>. Substitute into <span class=\"fl-inline\">E=h\\nu</span> and then use the massless relation <span class=\"fl-inline\">E=pc</span>.</p><span class=\"fl-display\">E=hc/\\lambda ,\\quad  p=E/c=h/\\lambda .</span><p>Energy has units of joules, while <span class=\"fl-inline\">h/\\lambda</span> has units of <span class=\"fl-inline\">\\mathrm{kg\\,m/s}</span>.</p><p><b>(b)</b> Approximate the scattering as elastic and call the photon deflection angle <span class=\"fl-inline\">\\beta</span>. The momentum transfer is the difference of two vectors of equal length <span class=\"fl-inline\">p</span>. Its magnitude is</p><span class=\"fl-display\">q=2p\\sin(\\beta/2)=\\frac{2h}{\\lambda}\\sin(\\beta/2).</span><p>At fixed scattering angle, doubling the wavelength halves this recoil.</p><p><b>(c)</b> For fixed collection optics the diffraction spot width grows roughly as <span class=\"fl-inline\">\\lambda/\\mathrm{NA}</span>, where <span class=\"fl-inline\">\\mathrm{NA}</span> is the numerical aperture. When that width greatly exceeds the slit separation, the two possible images overlap strongly. An image then gives little information about which slit produced a photon.</p><p><b>(d)</b> Distinct photon states can record the path through entanglement. The more completely those states distinguish the routes, the less interference remains in the unsorted electron counts. The recoil estimate illustrates one mechanism, while the overlap of the marker states gives the general test.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> both formulas; derivation link; units/trend.</li><li><b>(b), 3 points:</b> longer wavelength; smaller momentum; recoil interpretation.</li><li><b>(c), 3 points:</b> diffraction; separation comparison; record failure.</li><li><b>(d), 3 points:</b> complementarity; state distinguishability; beyond-kick qualification.</li></ul><p><b>Alternative approach.</b> Draw the incoming and outgoing photon momenta from a common origin. The chord between their tips is the recoil. At backward scattering it has length <span class=\"fl-inline\">2h/\\lambda</span> and at zero deflection it vanishes.</p><p><b>Common errors.</b> Lengthening the wavelength reduces the momentum per photon and worsens spatial resolution for fixed optics. Simply dimming the same light changes neither of those single-photon scales.</p>"
 },
 "FRQ-12": {
  "page": 32,
  "why": "<p><b>(a)</b> The kets <span class=\"fl-inline\">|1\\rangle,|2\\rangle</span> label the electron paths and <span class=\"fl-inline\">\\phi_1,\\phi_2</span> are their amplitudes. The normalized marker states <span class=\"fl-inline\">|D_j\\rangle</span> depend on the route. With both paths populated, the state is entangled if the marker kets are linearly independent. A common marker up to phase can be factored out.</p><p><b>(b)</b> At a screen bin <span class=\"fl-inline\">x</span> include the propagation factor in <span class=\"fl-inline\">a_j=\\phi_j\\langle x|j\\rangle</span>. The vector left in the marker space is <span class=\"fl-inline\">a_1|D_1\\rangle+a_2|D_2\\rangle</span>. Define <span class=\"fl-inline\">\\gamma=\\langle D_1|D_2\\rangle</span>. The squared norm of the marker vector gives</p><span class=\"fl-display\">P(x)=|a_1|^2+|a_2|^2</span><span class=\"fl-display\">\\quad+2\\operatorname{Re}(a_1^*a_2\\gamma).</span><p>The conjugate pair of cross terms makes this contribution real. The argument of <span class=\"fl-inline\">\\gamma</span> shifts the fringes and its magnitude scales the modulation.</p><p><b>(c)</b> Keep the individual path weights fixed while scanning their phase. With unmarked visibility <span class=\"fl-inline\">\\mathcal V_0</span>,</p><span class=\"fl-display\">\\mathcal V=\\mathcal V_0|\\gamma|.</span><p>For overlaps <span class=\"fl-inline\">1</span>, <span class=\"fl-inline\">0.60</span> and <span class=\"fl-inline\">0</span> the contrasts are <span class=\"fl-inline\">\\mathcal V_0</span>, <span class=\"fl-inline\">0.60\\mathcal V_0</span> and zero. For example, with <span class=\"fl-inline\">\\mathcal V_0=0.80</span> the middle result is <span class=\"fl-inline\">0.48</span>, even though the marker overlap is <span class=\"fl-inline\">0.60</span>.</p><p><b>(d)</b> A macroscopic record correlates the paths with many environmental degrees of freedom. Deleting a displayed value leaves other copies of the information. Restoring the original unsorted interference requires coherent reversal of the path correlations before detection.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> electron factors; marker factors; entanglement criterion.</li><li><b>(b), 3 points:</b> cross pairing; overlap factor; conjugate/real probability.</li><li><b>(c), 3 points:</b> all three cases and visibility meaning.</li><li><b>(d), 3 points:</b> distributed correlations; deletion distinction; reversal requirement.</li></ul><p><b>Alternative approach.</b> Choose <span class=\"fl-inline\">|D_1\\rangle=|0\\rangle</span> and <span class=\"fl-inline\">|D_2\\rangle=0.60|0\\rangle+0.80|1\\rangle</span> for orthonormal marker states <span class=\"fl-inline\">|0\\rangle,|1\\rangle</span>. Adding <span class=\"fl-inline\">|a_1+0.60a_2|^2</span> and <span class=\"fl-inline\">|0.80a_2|^2</span> reproduces the partially marked result.</p><p><b>Common errors.</b> Marker kets differing only by a phase represent the same marker state. Their overlap has magnitude one, so the pattern can shift without losing visibility.</p>"
 },
 "FRQ-13": {
  "page": 33,
  "why": "<p><b>(a)</b> Associate a complex amplitude <span class=\"fl-inline\">\\phi</span> with a specified outcome of a normalized preparation. The Born rule assigns the outcome a real, nonnegative probability.</p><span class=\"fl-display\">P=|\\phi |^2</span><p>The square means <span class=\"fl-inline\">\\phi^*\\phi</span>. For example, an amplitude <span class=\"fl-inline\">i/2</span> gives probability <span class=\"fl-inline\">1/4</span>.</p><p><b>(b)</b> If several coherent routes reach the same final state with no distinguishing record, first add their amplitudes.</p><span class=\"fl-display\">\\phi=\\sum_j\\phi_j</span><p>Only then take the absolute square. This retains information about the relative phases.</p><p><b>(c)</b> Distinct orthogonal records give mutually exclusive joint outcomes. Ignoring the record means adding the probabilities of all those outcomes.</p><span class=\"fl-display\">P=\\sum_j P_j</span><p>The orthogonality removes interference even when no one reads the marker.</p><p><b>(d)</b> Let <span class=\"fl-inline\">\\phi_1</span> and <span class=\"fl-inline\">\\phi_2</span> include the amplitudes for reaching one fixed screen bin through each slit. With no marker,</p><span class=\"fl-display\">P_{\\rm bare}=|\\phi_1+\\phi_2|^2</span><span class=\"fl-display\">=|\\phi_1|^2+|\\phi_2|^2+2\\operatorname{Re}(\\phi_1^*\\phi_2).</span><p>Attach orthogonal path markers without changing the two path magnitudes. The same screen bin now has probability</p><span class=\"fl-display\">P_{\\rm marked}=|\\phi_1|^2+|\\phi_2|^2.</span><p>For <span class=\"fl-inline\">\\phi_1=1/4</span> and <span class=\"fl-inline\">\\phi_2=-1/4</span>, the unmarked bin is dark. The marked bin receives <span class=\"fl-inline\">1/16+1/16=1/8</span> of the events. The distinction comes from the physical records.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the amplitude for a specified event. Take the squared modulus. Interpret the result as the event probability.</li><li><b>Part (b), 3 points.</b> Require indistinguishable coherent alternatives. Sum complex amplitudes. Square the modulus of the total.</li><li><b>Part (c), 3 points.</b> Identify mutually distinguishable records. Form joint outcome probabilities. Sum them when the record is ignored.</li><li><b>Part (d), 3 points.</b> Write the coherent result for one bin. Write the marked result for the same bin. Identify the cross term that disappears.</li></ul><h4>Alternative approach</h4><p>Write the marked detector amplitude as the vector <span class=\"fl-inline\">\\phi_1|m_1\\rangle+\\phi_2|m_2\\rangle</span>. Its squared norm gives the same answer because <span class=\"fl-inline\">\\langle m_1|m_2\\rangle=0</span>.</p><h4>Common errors</h4><p>Squaring the amplitudes before adding in the unmarked case removes the dark fringe. Adding the marked amplitudes as scalars ignores the two distinct marker states.</p>"
 },
 "FRQ-14": {
  "page": 34,
  "why": "<p><b>(a)</b> Square each magnitude separately. The first two weights are <span class=\"fl-inline\">|1|^2=1</span> and <span class=\"fl-inline\">|i|^2=(-i)i=1</span>. The third weight includes both real and imaginary components.</p><span class=\"fl-display\">|1+i|^2=(1-i)(1+i)=2.</span><p><b>(b)</b> The total weight is <span class=\"fl-inline\">W=1+1+2=4</span>. Divide each weight by <span class=\"fl-inline\">W</span>.</p><span class=\"fl-display\">(P_1,P_2,P_3)=\\left(\\frac14,\\frac14,\\frac12\\right).</span><p>The check <span class=\"fl-inline\">1/4+1/4+1/2=1</span> confirms that the three outcome probabilities exhaust the preparation.</p><p><b>(c)</b> The labels refer to different detector events. They can be represented by orthogonal states, so their probabilities add. For example, the probability of either of the first two labels is <span class=\"fl-inline\">1/4+1/4=1/2</span>. A coherent sum over routes would apply to alternatives leading to one and the same complete event.</p><p><b>(d)</b> For a marker reading <span class=\"fl-inline\">m</span>, multiply the conditional frequency of <span class=\"fl-inline\">x</span> within that group by the group's fraction of the full sample. Summing the joint frequencies recovers the unsorted event probability.</p><span class=\"fl-display\">P(x)=\\sum_m P(m)P(x\\mid m)=\\sum_m P(x,m).</span><p>For example, if two marker groups have weights <span class=\"fl-inline\">1/4,3/4</span> and conditional probabilities <span class=\"fl-inline\">1,1/3</span> for <span class=\"fl-inline\">x</span>, then <span class=\"fl-inline\">P(x)=1/4+(3/4)(1/3)=1/2</span>.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Find the first weight. Use the conjugate for the imaginary amplitude. Obtain two for the third weight.</li><li><b>Part (b), 3 points.</b> Find the normalizing weight. Compute all three probabilities. Check their sum.</li><li><b>Part (c), 3 points.</b> Identify the distinct outcomes. Explain their exclusivity or orthogonality. Add their probabilities when grouping outcomes.</li><li><b>Part (d), 3 points.</b> Partition events by marker result. Use a weighted conditional sum or its joint-probability equivalent. Interpret the sum as the unsorted probability.</li></ul><h4>Alternative approach</h4><p>Normalize the amplitude column first. Dividing by <span class=\"fl-inline\">\\sqrt W=2</span> gives <span class=\"fl-inline\">(1,i,1+i)^T/2</span>. The squared component magnitudes reproduce the three probabilities.</p><h4>Common errors</h4><p>Dividing each amplitude by four would give total probability <span class=\"fl-inline\">1/4</span>. Averaging conditional frequencies with equal weights would also fail when the marker groups have unequal populations.</p>"
 },
 "FRQ-15": {
  "page": 34,
  "why": "<p><b>(a)</b> Suppose each particle takes exactly one route with a fixed weight <span class=\"fl-inline\">w_j</span>. Assume the landing distribution <span class=\"fl-inline\">p(x\\mid j)</span> for that route stays the same when the other slit opens. With <span class=\"fl-inline\">P_j=w_jp(x\\mid j)</span> and <span class=\"fl-inline\">w_1+w_2=1</span>, the mixture predicts</p><span class=\"fl-display\">P_{12}=P_1+P_2</span><p>In particular, a bin with two positive contributions cannot become dark under this rule.</p><p><b>(b)</b> For coherent two-slit detection without a path record, the measured pattern follows</p><span class=\"fl-display\">P_{12}=|\\phi_1+\\phi_2|^2,</span><p>where the amplitudes depend on the bin. Relative to a mixture with the same separate weights, the difference is</p><span class=\"fl-display\">P_{12}-(P_1+P_2)=2\\operatorname{Re}(\\phi_1^*\\phi_2).</span><p>For equal opposing amplitudes the interference term cancels the two positive contributions completely. For aligned amplitudes it reinforces them.</p><p><b>(c)</b> The dark bins rule out the joint assumptions of preassigned routes and unchanged route-conditioned landing probabilities. The comparison needs common incident-flux normalization so that changes in exposure cannot imitate changes in the distribution.</p><p><b>(d)</b> Contextual trajectory interpretations can reproduce amplitudes, and other interpretations make different ontological commitments with identical predictions. Bell and related no-go results require additional assumptions and correlation experiments.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> assumptions; mixture formula; weight qualification.</li><li><b>(b), 3 points:</b> amplitude formula; cross term; empirical mismatch.</li><li><b>(c), 3 points:</b> definite route; context independence; limited scope.</li><li><b>(d), 3 points:</b> interpretation underdetermination; contextual possibility; separate no-go requirements.</li></ul><p><b>Alternative approach.</b> For a phase scan, a mixture of two fixed distributions with fixed weights predicts a constant count rate at a selected bin. A reproducible periodic variation contradicts that model.</p><p><b>Common errors.</b> Opening the other path could alter a route-dependent law in a contextual model. The argument tests the fixed-mixture assumptions and cannot settle all possible trajectory models.</p>"
 },
 "FRQ-16": {
  "page": 35,
  "why": "<p><b>(a)</b> Treat <span class=\"fl-inline\">\\Delta x</span> and <span class=\"fl-inline\">\\Delta p_x</span> as standard deviations in a prepared state. Convert the position spread to meters and solve <span class=\"fl-inline\">\\Delta x\\,\\Delta p_x\\ge\\hbar/2</span> for the smallest allowed momentum spread. A minimum-uncertainty Gaussian can attain the bound.</p><span class=\"fl-display\">\\Delta p_x\\ge\\frac{\\hbar}{2\\Delta x}=\\frac{1.055\\times10^{-34}}{2(2.0\\times10^{-10})}=2.64\\times10^{-25}\\,\\mathrm{kg\\,m/s}.</span><p><b>(b)</b> Compute the reference momentum using the nonrelativistic mass–velocity relation. Dividing the lower bound from part (a) by this momentum gives a dimensionless comparison.</p><span class=\"fl-display\">p=m_e v=(9.11\\times10^{-31})(1.0\\times10^6)=9.11\\times10^{-25}\\,\\mathrm{kg\\,m/s}.</span><p>The minimum transverse spread is about <span class=\"fl-inline\">0.290p</span>, or <span class=\"fl-inline\">29\\%</span> of the reference momentum.</p><p><b>(c)</b> Prepare two large ensembles in the same state. On one ensemble measure <span class=\"fl-inline\">x</span> and on the other measure <span class=\"fl-inline\">p_x</span>. Compute the root mean square departure of each observable from its own mean, for example</p><span class=\"fl-display\">\\Delta p_x=\\sqrt{\\langle p_x^2\\rangle-\\langle p_x\\rangle^2}.</span><p><b>(d)</b> The lower bound constrains the position and momentum distributions of the prepared state. Detector broadening can change an observed width, but removing that contribution leaves the intrinsic constraint in place.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> formula; substitution; result/unit.</li><li><b>(b), 3 points:</b> momentum; ratio; interpretation.</li><li><b>(c), 3 points:</b> repeated preparation; distributions; standard deviations.</li><li><b>(d), 3 points:</b> state-level bound; perfect-instrument statement; error distinction.</li></ul><p><b>Alternative approach.</b> Divide the inequality by the positive reference momentum <span class=\"fl-inline\">p</span> first. Then the minimum ratio is <span class=\"fl-inline\">\\hbar/(2p\\Delta x)\\simeq0.29</span>, giving the same comparison without converting two tiny momenta separately.</p><p><b>Common errors.</b> A state may have zero mean transverse momentum and a nonzero spread. The uncertainty bound concerns the spread, and equality requires a state that attains the minimum.</p>"
 },
 "FRQ-17": {
  "page": 36,
  "why": "<p><b>(a)</b> The transmitted state is concentrated across a transverse region of size <span class=\"fl-inline\">a</span>. Define its actual standard deviation by <span class=\"fl-inline\">\\Delta x=C a</span>, where the dimensionless shape factor <span class=\"fl-inline\">C</span> depends on the illumination and aperture profile.</p><p><b>(b)</b> For finite variances, <span class=\"fl-inline\">\\Delta p_x\\ge\\hbar/(2Ca)</span>. Thus a lower scale for transverse momentum spread, suppressing the profile factor, is</p><span class=\"fl-display\">\\Delta p_x\\gtrsim\\frac{\\hbar}{2a}.</span><p>The units are action divided by length, which is momentum. The actual spread can exceed this lower scale.</p><p><b>(c)</b> At small angles <span class=\"fl-inline\">p_x\\simeq p\\theta</span>. Dividing the momentum estimate by <span class=\"fl-inline\">p</span> gives</p><span class=\"fl-display\">\\Delta\\theta \\gtrsim\\frac{\\hbar}{2ap}=\\frac{\\lambda }{4\\pi  a},</span><p>using <span class=\"fl-inline\">p=h/\\lambda</span>. A narrower slit raises this lower scale.</p><p><b>(d)</b> A uniformly illuminated sharp slit has a far-field amplitude proportional to <span class=\"fl-inline\">\\sin u/u</span>, with <span class=\"fl-inline\">u=ap_x/(2\\hbar)</span>. The first zero occurs at <span class=\"fl-inline\">u=\\pi</span>, hence <span class=\"fl-inline\">|p_x|=h/a</span> and <span class=\"fl-inline\">|\\theta|\\simeq\\lambda/a</span>. Its intensity tail behaves as <span class=\"fl-inline\">\\sin^2 u/u^2</span>. Weighting by <span class=\"fl-inline\">p_x^2</span> cancels that decay, so the ideal Fourier model has divergent momentum variance. First-zero width remains useful even when an RMS width does not exist.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> localization; <i>a</i> scale; definition caveat.</li><li><b>(b), 3 points:</b> uncertainty setup; estimate; units.</li><li><b>(c), 3 points:</b> angle relation; substitute de Broglie; scaling.</li><li><b>(d), 3 points:</b> order-one factors; width criteria; model limitation.</li></ul><p><b>Alternative approach.</b> For a minimum-uncertainty Gaussian of specified RMS width <span class=\"fl-inline\">a</span>, the uncertainty expression gives the exact RMS momentum spread <span class=\"fl-inline\">\\hbar/(2a)</span>. Such a Gaussian has no first diffraction zero.</p><p><b>Common errors.</b> An aperture's full opening and the position standard deviation need not match. A first zero, a half-maximum width and an RMS width also measure different features of the diffraction pattern.</p>"
 },
 "FRQ-18": {
  "page": 37,
  "why": "<p><b>(a)</b> Use the largest plate momentum spread that still meets the discrimination requirement. A smaller spread in momentum would force an even larger lower bound on position spread.</p><span class=\"fl-display\">\\Delta X\\ge\\frac{\\hbar}{2\\Delta P}=\\frac{1.055\\times10^{-34}}{2(5.0\\times10^{-29})}\\approx1.06\\times10^{-6}\\,\\mathrm{m}.</span><p><b>(b)</b> Momentum conservation gives the plate a recoil correlated with the electron's path. If the two possible recoil shifts are well separated compared with the prepared momentum spread and the readout uncertainty, a final plate momentum can identify the likely path.</p><p><b>(c)</b> The required narrow momentum distribution makes the position spread at least about a micrometer. If the two routes differ in recoil by <span class=\"fl-inline\">q</span>, moving the slit plate by <span class=\"fl-inline\">X</span> changes their relative phase by <span class=\"fl-inline\">qX/\\hbar</span> up to sign. For a Gaussian plate position distribution, averaging the phase factor reduces the contrast by <span class=\"fl-inline\">\\exp[-q^2(\\Delta X)^2/(2\\hbar^2)]</span>. Thus a kick separation large compared with <span class=\"fl-inline\">\\Delta P</span> suppresses the fringes. A displacement scale alone cannot fix a numerical contrast without the kick separation.</p><p><b>(d)</b> Clamping the plate localizes its position and stabilizes phase, but produces broad uncontrollable plate momentum. The small route-dependent recoil cannot be resolved, so path information is unavailable and interference can remain.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> bound; substitution; value/unit.</li><li><b>(b), 3 points:</b> momentum conservation; path-dependent kick; classification.</li><li><b>(c), 3 points:</b> position spread; phase/pattern shift; averaging.</li><li><b>(d), 3 points:</b> localization; broad momentum; restored indistinguishability.</li></ul><p><b>Alternative approach.</b> Work directly with Gaussian recoil states. For a minimum-uncertainty plate, inserting <span class=\"fl-inline\">\\Delta X=\\hbar/(2\\Delta P)</span> into the visibility factor gives <span class=\"fl-inline\">\\exp[-q^2/(8\\Delta P^2)]</span>. If <span class=\"fl-inline\">q=4\\Delta P</span>, the surviving contrast fraction is <span class=\"fl-inline\">e^{-2}\\simeq0.135</span>.</p><p><b>Common errors.</b> The micrometer scale is a lower bound on the spread of the plate position. A definite offset would shift fringes, while a distribution of offsets can wash them out. The bound alone does not determine the visibility.</p>"
 },
 "FRQ-19": {
  "page": 37,
  "why": "<p><b>(a)</b> Convert the mass to <span class=\"fl-inline\">10^{-3}\\,\\mathrm{kg}</span>. The nonrelativistic momentum is <span class=\"fl-inline\">p=mv=10^{-3}\\,\\mathrm{kg\\,m/s}</span>. Using the de Broglie relation <span class=\"fl-inline\">\\lambda=h/p</span> gives</p><span class=\"fl-display\">\\lambda =\\frac{6.626\\times10^{-34}}{10^{-3}}=6.63\\times10^{-31}\\,\\mathrm{m}.</span><p><b>(b)</b> To see the scale, suppose the ratio of screen distance to slit spacing were <span class=\"fl-inline\">L/d=10^3</span>. The formal spacing <span class=\"fl-inline\">\\lambda L/d</span> would be about <span class=\"fl-inline\">6.6\\times10^{-28}\\,\\mathrm m</span>. A pixel covering many periods sums alternating bright and dark contributions. Its average can show no modulation even if coherence has survived.</p><p><b>(c)</b> Air molecules and scattered thermal photons can carry away information about the two positions. The interference term is multiplied by the overlap of the two environmental states. Numerous such correlations can make this overlap negligible even before the detector averages anything.</p><p><b>(d)</b> The quantum prediction includes both mechanisms. In the measured distribution the cross term can fall below any observable scale, leaving ordinary addition of probabilities as an effective description.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> momentum; de Broglie formula; value/unit.</li><li><b>(b), 3 points:</b> fine scale; finite detector; averaging result.</li><li><b>(c), 3 points:</b> two environments; correlation; lost overlap.</li><li><b>(d), 3 points:</b> universal quantum rule; limiting conditions; effective-classical conclusion.</li></ul><p><b>Alternative approach.</b> Average a sinusoid over one whole spatial period. The modulation integrates to zero. In contrast, a sufficiently fine pixel can retain the spatial modulation if the environment has preserved coherence.</p><p><b>Common errors.</b> Finite resolution and physical path marking affect the data differently. A finer detector can help with spatial averaging, but cannot recover coherence lost to environmental records on its own.</p>"
 },
 "FRQ-20": {
  "page": 38,
  "why": "<p><b>(a)</b> Use a heralded single-photon source and a balanced Mach–Zehnder interferometer. Set the incident polarization, split each incoming mode between two arms, vary the phase <span class=\"fl-inline\">\\delta</span> in one arm and recombine at a second balanced splitter. Time-tag both output detectors relative to the herald. Keep the probability of multiple photons per trial small.</p><p><b>(b)</b> For each herald record the phase, marker setting and detector outcomes within a fixed time gate, including no click and double clicks. For ideal single-photon detection, choose the phase origin so that the two output amplitudes are <span class=\"fl-inline\">(1\\pm e^{i\\delta})/2</span>. Hence</p><span class=\"fl-display\">P_\\pm=\\frac{1\\pm\\cos\\delta}{2}.</span><p>Tag the arms with orthogonal polarizations and sum over polarization at each output. Both probabilities become <span class=\"fl-inline\">1/2</span> because the two contributions no longer interfere. Projecting onto a common polarization can recover fringes within a selected subset.</p><p><b>(c)</b> Count all outcomes per herald to check losses and multiple detections. Separately, for single clicks at equally efficient ports, the fraction <span class=\"fl-inline\">n_+/(n_++n_-)</span> estimates the conditional positive-port probability. Fit a sinusoidal phase scan and report</p><span class=\"fl-display\">\\mathcal V=\\frac{P_{\\max}-P_{\\min}}{P_{\\max}+P_{\\min}}.</span><p>At one setting, 800 positive and 200 negative clicks give <span class=\"fl-inline\">\\hat p=0.80</span> with binomial standard error <span class=\"fl-inline\">\\sqrt{0.8(0.2)/1000}\\simeq0.013</span>. Use the full scan to estimate visibility and its interval. Include calibration uncertainties, unequal efficiencies and dark counts in the fit.</p><p><b>(d)</b> Control path drift, finite bandwidth, polarization leakage and detector dead time. Use enclosed beams and interlocks. Repeat scans in randomized phase order. The ideal marked model predicts zero unsorted contrast. Reproducible modulation beyond the combined statistical and calibration errors would challenge that model after checking marker orthogonality and unintentional polarization selection.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define a coherent source and input state. Specify paths, recombination and phase control. State how output events are registered.</li><li><b>Part (b), 3 points.</b> Define the trial and recorded outcome. Derive or state both coherent port probabilities. Give the marker implementation and its prediction.</li><li><b>Part (c), 3 points.</b> Distinguish per-herald counts from detected fractions. Estimate contrast and uncertainty. Compare marked and unmarked phase scans with controls.</li><li><b>Part (d), 3 points.</b> Identify sources of drift, decoherence or bias. Include safety controls and state a model limitation. Specify a result that would challenge the prediction after controls.</li></ul><h4>Alternative approach</h4><p>A matter-wave interferometer can use the same comparison. Specify the preparation, how the two routes are marked, how losses are counted and which observable changes when the relative phase is scanned.</p><h4>Common errors</h4><p>A low count rate can reflect loss even with high visibility. Combining only favorable polarization outcomes can reveal conditional fringes and cannot test the prediction for an unsorted ensemble.</p>"
 }
});
