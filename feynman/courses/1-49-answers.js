Feynman.add('1-49', 'answers', {
 "MCQ-01": {
  "answer": "B",
  "page": 4,
  "why": "<p>A fixed support requires <span class=\"fl-inline\">y_i(0,t)+y_r(0,t)=0</span> at every time. The returning pulse must therefore cancel the arriving displacement at the end,</p><span class=\"fl-display\">y_r(0,t)=-y_i(0,t).</span><p>A positive crest returns as a trough. The string tension and mass per length are unchanged, so the pulse keeps its speed.</p>",
  "other": {
   "A": "<p>That behavior fits an ideal free end, not a clamp.</p>",
   "C": "<p>Reflection reverses propagation but need not dissipate energy.</p>",
   "D": "<p>Wave speed is set by the medium, not reflection.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 4,
  "why": "<p>On the full line the constant-speed wave operator factors,</p><span class=\"fl-display\">\\partial_t^2-c^2\\partial_x^2=(\\partial_t-c\\partial_x)(\\partial_t+c\\partial_x).</span><p>The characteristic coordinates are <span class=\"fl-inline\">x-ct</span> and <span class=\"fl-inline\">x+ct</span>. In these coordinates the mixed derivative of the displacement vanishes. Integrating once in each variable gives <span class=\"fl-inline\">F(x-ct)+G(x+ct)</span>, allowing independent right-going and left-going profiles.</p>",
  "other": {
   "A": "<p>One separated product is not the most general traveling solution.</p>",
   "B": "<p>The product generally leaves a cross term <span class=\"fl-inline\">-4c^2F'G'</span> in <span class=\"fl-inline\">y_{tt}-c^2y_{xx}</span>.</p>",
   "C": "<p>This form lacks the required traveling-wave dependence.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 4,
  "why": "<p>The clamp keeps the material point at <span class=\"fl-inline\">x=0</span> at its equilibrium height at every instant. This imposes</p><span class=\"fl-display\">y(0,t)=0\\quad\\text{for all }t.</span><p>A wave can still pull on the clamp with a nonzero slope. The initial displacement away from the endpoint is free to vary subject to the boundary condition.</p>",
  "other": {
   "B": "<p>Zero slope describes an ideal free-end force condition.</p>",
   "C": "<p>This would specify one initial shape, not the boundary through time.</p>",
   "D": "<p>A clamp does not impose wave speed as a transverse velocity.</p>"
  }
 },
 "MCQ-04": {
  "answer": "C",
  "page": 4,
  "why": "<p>For a string on <span class=\"fl-inline\">x&gt;0</span>, let <span class=\"fl-inline\">F(x+ct)</span> approach the clamp at zero. On an extended line add a reflected image,</p><span class=\"fl-display\">y(x,t)=F(x+ct)-F(ct-x).</span><p>At <span class=\"fl-inline\">x=0</span> both arguments are <span class=\"fl-inline\">ct</span>, so the sum vanishes for any pulse shape. Only the portion on the real string is used.</p>",
  "other": {
   "A": "<p>The image is mathematical, not an added object.</p>",
   "B": "<p>The boundary construction does not alter <i>c</i>.</p>",
   "D": "<p>Incident and reflected fields coexist near the boundary.</p>"
  }
 },
 "MCQ-05": {
  "answer": "C",
  "page": 5,
  "why": "<p>An incident displacement <span class=\"fl-inline\">A\\cos\\theta</span> at the support requires a reflected displacement <span class=\"fl-inline\">-A\\cos\\theta</span> there. The identity</p><span class=\"fl-display\">-\\cos\\theta=\\cos(\\theta+\\pi)</span><p>shows a phase change of <span class=\"fl-inline\">\\pi</span> modulo <span class=\"fl-inline\">2\\pi</span>. This comparison is made at the boundary to exclude propagation phase.</p>",
  "other": {
   "A": "<p>Zero phase reversal applies to ideal free-end displacement reflection.</p>",
   "B": "<p>A quarter-cycle shift would not simply invert every displacement.</p>",
   "D": "<p>A full-cycle shift leaves the sinusoid unchanged.</p>"
  }
 },
 "MCQ-06": {
  "answer": "B",
  "page": 5,
  "why": "<p>In a standing wave <span class=\"fl-inline\">y(x,t)=X(x)\\cos(\\omega t)</span>, a node occurs at <span class=\"fl-inline\">X(x)=0</span>. Its displacement vanishes throughout the cycle. At times when the cosine is zero every point passes through equilibrium, including points that are antinodes.</p>",
  "other": {
   "A": "<p>At a displacement node the slope can be nonzero, so the nearby string can still store elastic energy.</p>",
   "C": "<p>In a standing wave a node has zero amplitude for every phase. A nonzero crest can never occupy it.</p>",
   "D": "<p>All non-nodal points share the mode frequency; a node is an amplitude condition.</p>"
  }
 },
 "MCQ-07": {
  "answer": "D",
  "page": 5,
  "why": "<p>For the spatial factor <span class=\"fl-inline\">\\sin(kx)</span>, nodes satisfy <span class=\"fl-inline\">kx_n=n\\pi</span>. Subtract neighboring positions and use <span class=\"fl-inline\">k=2\\pi/\\lambda</span>,</p><span class=\"fl-display\">x_{n+1}-x_n=\\frac{\\pi}{k}=\\frac{\\lambda}{2}.</span><p>The nearest antinode lies halfway between them, a quarter wavelength from either node.</p>",
  "other": {
   "A": "<p>The displacement factor <span class=\"fl-inline\">\\sin(kx)</span> vanishes whenever <span class=\"fl-inline\">kx</span> increases by <span class=\"fl-inline\">\\pi</span>. Advancing a full wavelength passes two such intervals.</p>",
   "B": "<p>Moving <span class=\"fl-inline\">\\lambda/4</span> away from a node changes the spatial phase by <span class=\"fl-inline\">\\pi/2</span> and brings you to a maximum of the envelope.</p>",
   "C": "<p>Each node interval spans half a cycle in space. A distance of <span class=\"fl-inline\">2\\lambda</span> spans four consecutive intervals.</p>"
  }
 },
 "MCQ-08": {
  "answer": "A",
  "page": 5,
  "why": "<p>For a small slope the transverse component of the tension has magnitude approximately <span class=\"fl-inline\">T|\\partial_xy|</span>. With negligible endpoint mass and no applied transverse force, this must vanish,</p><span class=\"fl-display\">\\left.\\partial_xy\\right|_{\\rm end}=0.</span><p>The displacement is free to oscillate and a reflected pulse keeps its sign.</p>",
  "other": {
   "B": "<p>That is the fixed-end displacement condition.</p>",
   "C": "<p>A free endpoint can accelerate and does not require zero temporal curvature.</p>",
   "D": "<p>The entire wave number need not vanish.</p>"
  }
 },
 "MCQ-09": {
  "answer": "D",
  "page": 5,
  "why": "<p>Take equal amplitudes with opposite directions and matching frequencies. Adding the two waves gives</p><span class=\"fl-display\">A\\cos(kx-\\omega t)+A\\cos(kx+\\omega t)</span><span class=\"fl-display\">=2A\\cos(kx)\\cos(\\omega t).</span><p>The zeros of the spatial factor remain fixed, even as both component waves travel through them.</p>",
  "other": {
   "A": "<p>A lone traveling disturbance does not make fixed nodes.</p>",
   "B": "<p>In a linear string the two traveling displacements add at each point. A product of position and time factors emerges after applying the cosine sum identity.</p>",
   "C": "<p>Stable nodes require coherent matching components.</p>"
  }
 },
 "MCQ-10": {
  "answer": "B",
  "page": 6,
  "why": "<p>For a string with tension <span class=\"fl-inline\">T</span> and mass per length <span class=\"fl-inline\">\\mu</span>, the small-slope energy per length is</p><span class=\"fl-display\">\\mathcal E=\\tfrac12\\mu y_t^2+\\tfrac12T y_x^2.</span><p>Both terms are nonnegative. Reflection can reverse the energy flux and invert the displacement while preserving the energy. A fixed end has zero velocity and does no work.</p>",
  "other": {
   "A": "<p>An immovable ideal support does no work.</p>",
   "C": "<p>It is returned in the reflected wave.</p>",
   "D": "<p>Changing <span class=\"fl-inline\">A</span> to <span class=\"fl-inline\">-A</span> shifts a sinusoidal wave by half a cycle. Both amplitudes have the same magnitude and give the same <span class=\"fl-inline\">A^2</span>.</p>"
  }
 },
 "MCQ-11": {
  "answer": "C",
  "page": 6,
  "why": "<p>Fixing the left endpoint removes the cosine term from <span class=\"fl-inline\">X(x)=A\\sin(kx)+B\\cos(kx)</span>. At the right end a nonzero amplitude requires</p><span class=\"fl-display\">\\sin(kL)=0,\\qquad k_nL=n\\pi</span><p>with <span class=\"fl-inline\">n=1,2,\\ldots</span>. The choice <span class=\"fl-inline\">n=0</span> would make the spatial sine vanish everywhere.</p>",
  "other": {
   "A": "<p>This would omit valid odd half-wave counts.</p>",
   "B": "<p>That spectrum fits one fixed and one free boundary.</p>",
   "D": "<p>Both sides are dimensionless, but <span class=\"fl-inline\">\\sin(1/n)</span> is nonzero for every positive integer <span class=\"fl-inline\">n</span>. The right endpoint would move.</p>"
  }
 },
 "MCQ-12": {
  "answer": "A",
  "page": 6,
  "why": "<p>Mode <span class=\"fl-inline\">n</span> has <span class=\"fl-inline\">n</span> intervals between consecutive nodes. Each interval spans half a wavelength, so</p><span class=\"fl-display\">L=n\\frac{\\lambda_n}{2},\\qquad\\lambda_n=\\frac{2L}{n}.</span><p>The fundamental therefore has wavelength <span class=\"fl-inline\">2L</span> and the second harmonic has wavelength <span class=\"fl-inline\">L</span>.</p>",
  "other": {
   "B": "<p>The condition <span class=\"fl-inline\">kL=n\\pi</span> fits <span class=\"fl-inline\">n</span> half-wavelengths between the endpoints. Fitting <span class=\"fl-inline\">n</span> whole wavelengths would skip the fundamental and all other odd modes.</p>",
   "C": "<p>That grows with mode number instead of shrinking.</p>",
   "D": "<p>The expression <span class=\"fl-inline\">n/(2L)</span> counts cycles per unit length. Its reciprocal gives the wavelength.</p>"
  }
 },
 "MCQ-13": {
  "answer": "C",
  "page": 6,
  "why": "<p>The two fixed endpoints give <span class=\"fl-inline\">k_n=n\\pi/L</span>. In a nondispersive string <span class=\"fl-inline\">\\omega_n=ck_n</span>. Converting from radians to cycles per second,</p><span class=\"fl-display\">f_n=\\frac{\\omega_n}{2\\pi}=\\frac{nc}{2L}.</span><p>Every increment of one in <span class=\"fl-inline\">n</span> adds the fundamental frequency <span class=\"fl-inline\">c/(2L)</span>.</p>",
  "other": {
   "A": "<p>This makes higher modes lower in frequency.</p>",
   "B": "<p>This has time rather than frequency units.</p>",
   "D": "<p>The ideal nondispersive string is linear in <i>n</i>, not quadratic.</p>"
  }
 },
 "MCQ-14": {
  "answer": "D",
  "page": 7,
  "why": "<p>Set the fourth mode shape <span class=\"fl-inline\">\\sin(4\\pi x/L)</span> equal to zero. Its nodes are</p><span class=\"fl-display\">x=0,\\quad L/4,\\quad L/2,\\quad 3L/4,\\quad L.</span><p>Discard the two supports to count three interior nodes. In general an <span class=\"fl-inline\">n</span>th mode has <span class=\"fl-inline\">n-1</span> interior nodes.</p>",
  "other": {
   "A": "<p>This confuses loop count with interior-node count.</p>",
   "B": "<p>This counts all nodes including both endpoints.</p>",
   "C": "<p>This is one fewer than required.</p>"
  }
 },
 "MCQ-15": {
  "answer": "B",
  "page": 7,
  "why": "<p>The fourth mode fits four half-wavelengths into <span class=\"fl-inline\">L</span>. Its five nodes cut the string into four intervals, each with one antinode. Those four intervals are the four loops.</p>",
  "other": {
   "A": "<p>Mode four has three internal nodes plus two fixed endpoints. Those five nodes bound four loops.</p>",
   "C": "<p>This is total node count, not loop count.</p>",
   "D": "<p>One loop fills the interval from a node to the next node, already half a wavelength. Counting each half of a loop separately doubles the count.</p>"
  }
 },
 "MCQ-16": {
  "answer": "A",
  "page": 7,
  "why": "<p>The length and endpoint conditions fix each allowed wavelength. Tension changes the wave speed <span class=\"fl-inline\">c=\\sqrt{T/\\mu}</span>, so the same frequency ratio applies to every mode,</p><span class=\"fl-display\">\\frac{f'_n}{f_n}=\\frac{c'}{c}=\\sqrt{\\frac{4T}{T}}=2.</span><p>The natural frequencies all double.</p>",
  "other": {
   "B": "<p>This treats frequency as directly proportional to tension.</p>",
   "C": "<p>Increased restoring force raises, not lowers, frequency.</p>",
   "D": "<p>The boundary spacing fixes each mode's wavelength, but increasing the tension raises the speed <span class=\"fl-inline\">\\sqrt{T/\\mu}</span> and therefore its frequency.</p>"
  }
 },
 "MCQ-17": {
  "answer": "B",
  "page": 7,
  "why": "<p>The lowest fixed-end mode fits half a wavelength into the string. Doubling the length therefore doubles its wavelength. At unchanged wave speed,</p><span class=\"fl-display\">f'_1=\\frac{c}{2(2L)}=\\frac{f_1}{2}.</span><p>The period becomes twice as long because a round trip covers twice the distance.</p>",
  "other": {
   "A": "<p>A doubled frequency would require a shorter round trip. The longer string increases the travel time at fixed wave speed.</p>",
   "C": "<p>A fourfold increase would require the wavelength to shrink to one quarter. The new fundamental spans twice the original wavelength.</p>",
   "D": "<p>At fixed speed a round trip along twice the length takes twice as long. The period cannot stay fixed.</p>"
  }
 },
 "MCQ-18": {
  "answer": "C",
  "page": 7,
  "why": "<p>For example, the initial shape <span class=\"fl-inline\">F(x)=\\sin(\\pi x/L)+0.2\\sin(3\\pi x/L)</span> satisfies both fixed-end conditions. Released from rest, each term acquires its own cosine time factor. Linearity makes their sum a solution, even though the shape is not a single sine and can change with time.</p>",
  "other": {
   "A": "<p>A suitable modal sum still vanishes at both ends.</p>",
   "B": "<p>It generally excites many natural frequencies.</p>",
   "D": "<p>Superposition is precisely what permits it.</p>"
  }
 },
 "MCQ-19": {
  "answer": "D",
  "page": 8,
  "why": "<p>Compare <span class=\"fl-inline\">\\sin(2\\pi x/L)</span> with the allowed shapes <span class=\"fl-inline\">\\sin(n\\pi x/L)</span>. The index is exactly two. For speed <span class=\"fl-inline\">c</span>, the solution with zero initial velocity is</p><span class=\"fl-display\">y=A\\sin(2\\pi x/L)\\cos(2\\pi ct/L).</span><p>It has one interior node at <span class=\"fl-inline\">L/2</span> and no projection onto the other fixed-string modes.</p>",
  "other": {
   "A": "<p>One sine function is already a single basis element.</p>",
   "B": "<p>The spatial phase completes two half-waves, not one.</p>",
   "C": "<p>The shape is nonzero and satisfies both boundaries.</p>"
  }
 },
 "MCQ-20": {
  "answer": "A",
  "page": 8,
  "why": "<p>Two corresponding points in adjacent loops differ in position by <span class=\"fl-inline\">\\lambda/2</span>. The spatial factor changes sign because</p><span class=\"fl-display\">\\sin(kx+\\pi)=-\\sin(kx).</span><p>The time factor is common to the entire mode, so one loop moves up while its neighbor moves down. Their phase difference is <span class=\"fl-inline\">\\pi</span>.</p>",
  "other": {
   "B": "<p>Every point in one mode shares the same frequency.</p>",
   "C": "<p>The sign reverses across a node.</p>",
   "D": "<p>For an ideal undamped mode the time factor is sinusoidal. The opposite signs of adjacent loops represent a phase difference of <span class=\"fl-inline\">\\pi</span> that persists every cycle.</p>"
  }
 },
 "MCQ-21": {
  "answer": "A",
  "page": 8,
  "why": "<p>Fixed ends on a uniform string select evenly spaced wave numbers, <span class=\"fl-inline\">\\Delta k=\\pi/L</span>. Linear dispersion converts that spacing into</p><span class=\"fl-display\">\\Delta\\omega=c\\Delta k=\\frac{\\pi c}{L}.</span><p>Every frequency interval is the same. If bending stiffness changes the dispersion law, equal steps in <span class=\"fl-inline\">k</span> can correspond to unequal frequency intervals.</p>",
  "other": {
   "B": "<p>A rectangular membrane generally has frequencies proportional to <span class=\"fl-inline\">\\sqrt{(n/a)^2+(m/b)^2}</span>. This second spatial index does not produce an evenly spaced harmonic ladder.</p>",
   "C": "<p>Stiffness introduces dispersion and shifts high modes.</p>",
   "D": "<p>Nonlinearity can mix and shift frequencies.</p>"
  }
 },
 "MCQ-22": {
  "answer": "D",
  "page": 8,
  "why": "<p>Write the initial displacement as a sum of fixed-string sines. Multiply by <span class=\"fl-inline\">\\sin(m\\pi x/L)</span> and integrate over the length. The cross terms vanish and the matching sine contributes its squared norm <span class=\"fl-inline\">L/2</span>. Thus</p><span class=\"fl-display\">a_m=\\frac2L\\int_0^L y(x,0)\\sin\\!\\left(\\frac{m\\pi x}{L}\\right)dx.</span><p>Repeating the projection on the initial velocity supplies the other initial data for each mode.</p>",
  "other": {
   "A": "<p>Frequencies do not directly give spatial coefficients.</p>",
   "B": "<p>All modes vanish at the endpoints, so those values cannot distinguish them.</p>",
   "C": "<p>Projection onto the basis is the defining method.</p>"
  }
 },
 "MCQ-23": {
  "answer": "C",
  "page": 9,
  "why": "<p>To vanish at both <span class=\"fl-inline\">x=0</span> and <span class=\"fl-inline\">x=a</span>, take the factor <span class=\"fl-inline\">\\sin(n\\pi x/a)</span>. The other two edges likewise require <span class=\"fl-inline\">\\sin(m\\pi y/b)</span>. Multiply them,</p><span class=\"fl-display\">X_{nm}(x,y)=\\sin\\frac{n\\pi x}{a}\\sin\\frac{m\\pi y}{b}.</span><p>Either zero factor forces the whole product to vanish, regardless of the coordinate along that edge.</p>",
  "other": {
   "A": "<p>Cosines do not vanish at the zero-coordinate edges and a sum does not enforce all four.</p>",
   "B": "<p>This does not generally vanish on both far edges with independent indices.</p>",
   "D": "<p>At <span class=\"fl-inline\">x=0</span> the first sine vanishes but the second generally survives. The whole edge has to remain fixed for every <span class=\"fl-inline\">y</span>.</p>"
  }
 },
 "MCQ-24": {
  "answer": "B",
  "page": 9,
  "why": "<p>A second derivative in <span class=\"fl-inline\">x</span> gives the factor <span class=\"fl-inline\">-(n\\pi/a)^2</span>, and one in <span class=\"fl-inline\">y</span> gives <span class=\"fl-inline\">-(m\\pi/b)^2</span>. Add the two curvatures in the wave equation, then take the positive frequency,</p><span class=\"fl-display\">\\omega_{nm}=\\pi c\\sqrt{(n/a)^2+(m/b)^2}.</span><p>Both squared terms have units of inverse length squared. Multiplying their combined square root by <span class=\"fl-inline\">c</span> gives inverse seconds.</p>",
  "other": {
   "A": "<p>Component wave numbers combine quadratically, not linearly.</p>",
   "C": "<p>A product has the wrong dimensions and geometry.</p>",
   "D": "<p>Dividing a speed by dimensionless indices leaves speed units and omits the dimensions of the membrane.</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 9,
  "why": "<p>The horizontal-coordinate factor is <span class=\"fl-inline\">\\sin(3\\pi x/a)</span>, with interior zeros <span class=\"fl-inline\">x=a/3</span> and <span class=\"fl-inline\">2a/3</span>. These give two vertical lines. The other factor <span class=\"fl-inline\">\\sin(2\\pi y/b)</span> vanishes inside at <span class=\"fl-inline\">y=b/2</span>, giving one horizontal line.</p>",
  "other": {
   "A": "<p>This includes an extra line in each direction.</p>",
   "B": "<p>Swapping the two indices gives the line counts for the <span class=\"fl-inline\">(2,3)</span> mode.</p>",
   "C": "<p>The product <i>nm</i> counts regions, not nodal lines.</p>"
  }
 },
 "MCQ-26": {
  "answer": "A",
  "page": 9,
  "why": "<p>There are <span class=\"fl-inline\">n-1</span> interior vertical lines and <span class=\"fl-inline\">m-1</span> interior horizontal lines. Along with the edges they form <span class=\"fl-inline\">n</span> columns and <span class=\"fl-inline\">m</span> rows. Crossing any single nodal line flips one sine's sign. Hence there are <span class=\"fl-inline\">nm</span> alternating regions, six for the <span class=\"fl-inline\">(3,2)</span> mode.</p>",
  "other": {
   "B": "<p>Adding interval counts does not count grid cells.</p>",
   "C": "<p>This counts intersections of interior nodal lines, not regions.</p>",
   "D": "<p>That combination relates to frequency in a square, not region count.</p>"
  }
 },
 "MCQ-27": {
  "answer": "B",
  "page": 9,
  "why": "<p>For a square of side <span class=\"fl-inline\">a</span>, both index pairs give</p><span class=\"fl-display\">\\omega=\\frac{\\pi c}{a}\\sqrt{1^2+2^2}=\\frac{\\pi c\\sqrt5}{a}.</span><p>One mode has a horizontal midline node and the other has a vertical one. Independent mode shapes sharing a frequency are called degenerate.</p>",
  "other": {
   "A": "<p>They are distinct shapes despite equal frequency.</p>",
   "C": "<p>An octave would require one frequency to be twice the other. Both modes have squared wave number <span class=\"fl-inline\">5\\pi^2/a^2</span> on the square.</p>",
   "D": "<p>Each index is a positive integer. Swapping the two sine factors still makes the displacement vanish on all four edges.</p>"
  }
 },
 "MCQ-28": {
  "answer": "C",
  "page": 10,
  "why": "<p>Compare the squared frequencies to avoid taking two square roots,</p><span class=\"fl-display\">\\omega_{nm}^2-\\omega_{mn}^2</span><span class=\"fl-display\">=\\pi^2c^2(n^2-m^2)(a^{-2}-b^{-2}).</span><p>This vanishes for a square or for equal indices. For unequal sides and distinct positive indices, swapping the indices changes the frequency.</p>",
  "other": {
   "A": "<p>That symmetry exists only when side lengths match.</p>",
   "B": "<p>Vertical and horizontal nodal counts swap.</p>",
   "D": "<p>Index exchange does not change equation linearity.</p>"
  }
 },
 "MCQ-29": {
  "answer": "C",
  "page": 10,
  "why": "<p>For a fixed square membrane the frequency is proportional to <span class=\"fl-inline\">\\sqrt{n^2+m^2}</span>. Compare the first two distinct values,</p><span class=\"fl-display\">\\frac{f_{12}}{f_{11}}=\\sqrt{\\frac{1+4}{1+1}}=\\sqrt{\\frac52}\\simeq1.58.</span><p>This noninteger ratio already rules out a spectrum composed entirely of integer multiples of the fundamental.</p>",
  "other": {
   "A": "<p>The fixed edges are exactly what select the modes.</p>",
   "B": "<p>Wave speed retains ordinary speed units.</p>",
   "D": "<p>Some modes share a frequency, while the <span class=\"fl-inline\">(1,1)</span> mode and the <span class=\"fl-inline\">(1,2)</span> mode have different frequencies.</p>"
  }
 },
 "MCQ-30": {
  "answer": "A",
  "page": 10,
  "why": "<p>In a fixed cavity the geometry and boundary conditions select the allowed <span class=\"fl-inline\">k_j</span>. For a uniform nondispersive medium each nonzero resonance has <span class=\"fl-inline\">f_j=ck_j/(2\\pi)</span>. Doubling <span class=\"fl-inline\">c</span> therefore doubles all those frequencies and leaves their ratios unchanged.</p>",
  "other": {
   "B": "<p>The period halves when sound traverses a fixed path twice as fast. Frequency is the reciprocal of that period.</p>",
   "C": "<p>Frequency is linear in wave speed for fixed geometry.</p>",
   "D": "<p>Wave speed is part of the dispersion relation.</p>"
  }
 },
 "MCQ-31": {
  "answer": "D",
  "page": 10,
  "why": "<p>The vibrating vocal folds provide a periodic source with many harmonics. The vocal tract responds more strongly near some frequencies than others. Moving the tongue or lips shifts its resonances and changes the relative strengths of the radiated harmonics. This allows different vowels at the same pitch.</p>",
  "other": {
   "A": "<p>A linear, time-independent cavity driven by a steady sinusoid responds at that drive frequency. Its resonance changes the response amplitude and phase.</p>",
   "B": "<p>A common scale factor changes loudness while leaving relative harmonic strengths unchanged. The two vowels differ in those relative strengths.</p>",
   "C": "<p>Passing only the shared fundamental would give two sinusoidal outputs at the same frequency. Vowel spectra retain a pattern of stronger and weaker overtones.</p>"
  }
 },
 "MCQ-32": {
  "answer": "B",
  "page": 11,
  "why": "<p>Apply <span class=\"fl-inline\">\\partial_x^2+\\partial_y^2</span> to <span class=\"fl-inline\">e^{i(k_xx+k_yy)}</span>. Each second derivative multiplies the field by the negative square of its own component. The combined factor is <span class=\"fl-inline\">-(k_x^2+k_y^2)</span>, giving</p><span class=\"fl-display\">k^2=k_x^2+k_y^2.</span><p>Components of <span class=\"fl-inline\">3</span> and <span class=\"fl-inline\">4</span> inverse metres give a wave number of <span class=\"fl-inline\">5</span> inverse metres.</p>",
  "other": {
   "A": "<p>The sum has units of inverse length. The requested squared magnitude has units of inverse length squared.</p>",
   "C": "<p>The Laplacian does not multiply component curvatures.</p>",
   "D": "<p>Both spatial directions contribute with the same sign.</p>"
  }
 },
 "MCQ-33": {
  "answer": "B",
  "page": 11,
  "why": "<p>Suppose <span class=\"fl-inline\">X_1</span> and <span class=\"fl-inline\">X_2</span> satisfy the same linear homogeneous boundary conditions and <span class=\"fl-inline\">\\nabla^2X_j=-k^2X_j</span>. For <span class=\"fl-inline\">X=aX_1+bX_2</span>,</p><span class=\"fl-display\">\\nabla^2X=-k^2(aX_1+bX_2)=-k^2X.</span><p>The same <span class=\"fl-inline\">k</span> and frequency apply to the combined shape. Its nodal pattern can be different from either original pattern.</p>",
  "other": {
   "A": "<p>Both components accumulate the same phase rate.</p>",
   "C": "<p>Both the wave equation and the fixed-edge conditions are linear and homogeneous. Their residuals remain zero when the two shapes are added.</p>",
   "D": "<p>Two independent mode shapes can sum to the zero field only when both coefficients vanish. The question excludes that case.</p>"
  }
 },
 "MCQ-34": {
  "answer": "D",
  "page": 11,
  "why": "<p>The extra force on the first bob is <span class=\"fl-inline\">-k(x-y)</span>. In the symmetric mode <span class=\"fl-inline\">x=y</span>, so the force vanishes. Each bob obeys</p><span class=\"fl-display\">\\ddot x+\\omega_0^2x=0</span><p>and the in-phase frequency remains <span class=\"fl-inline\">\\omega_0</span> for any spring stiffness in this ideal linear model.</p>",
  "other": {
   "A": "<p>Opposite displacements give <span class=\"fl-inline\">x-y=2x</span>, producing the extra term <span class=\"fl-inline\">2k/m</span> in the squared frequency. In-phase displacements give <span class=\"fl-inline\">x-y=0</span>.</p>",
   "B": "<p>The coupling spring is unstretched during this mode, but each pendulum still has its own gravitational restoring force.</p>",
   "C": "<p>Moving two equal pendulums together does not double each one's frequency.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 11,
  "why": "<p>Opposite motion has <span class=\"fl-inline\">y=-x</span>. In the equation for the first bob the spring extension is <span class=\"fl-inline\">x-y=2x</span>, giving</p><span class=\"fl-display\">m\\ddot x=-m\\omega_0^2x-2kx.</span><p>After dividing by <span class=\"fl-inline\">m</span>, the coefficient of <span class=\"fl-inline\">-x</span> is <span class=\"fl-inline\">\\omega_0^2+2k/m</span>. It reduces to the single-pendulum value as <span class=\"fl-inline\">k\\to0</span>.</p>",
  "other": {
   "B": "<p>This omits the coupling restoring force.</p>",
   "C": "<p>Positive coupling stiffens rather than destabilizes this mode.</p>",
   "D": "<p>The uncoupled term is not doubled this way.</p>"
  }
 },
 "MCQ-36": {
  "answer": "C",
  "page": 11,
  "why": "<p>When the two displacements are measured in the same direction, the symmetric mode has <span class=\"fl-inline\">x(t)=y(t)</span>. Factoring out the common coordinate leaves the vector <span class=\"fl-inline\">(1,1)</span>. Its unit version is <span class=\"fl-inline\">(1,1)/\\sqrt2</span>, and either overall sign represents the same mode.</p>",
  "other": {
   "A": "<p>Its components have opposite signs. With both coordinates measured in the same direction the two bobs would move apart or together, stretching or compressing the spring.</p>",
   "B": "<p>One oscillator alone is not a mode when coupling is present.</p>",
   "D": "<p>The zero vector is not a physical mode shape.</p>"
  }
 },
 "MCQ-37": {
  "answer": "D",
  "page": 12,
  "why": "<p>Add the two oscillator equations. The equal and opposite spring terms cancel in the equation for <span class=\"fl-inline\">x+y</span>. Subtracting the equations gives twice the coupling term in the equation for <span class=\"fl-inline\">x-y</span>. Dividing by <span class=\"fl-inline\">\\sqrt2</span> gives the orthonormal transformation</p><span class=\"fl-display\">q_s=\\frac{x+y}{\\sqrt2},\\qquad q_a=\\frac{x-y}{\\sqrt2}.</span><p>The inverse is <span class=\"fl-inline\">x=(q_s+q_a)/\\sqrt2</span> and <span class=\"fl-inline\">y=(q_s-q_a)/\\sqrt2</span>.</p>",
  "other": {
   "A": "<p>Products and ratios make the transformation nonlinear.</p>",
   "B": "<p>Velocities alone do not rotate the coordinate basis.</p>",
   "C": "<p>Adding a stiffness constant is dimensionally invalid.</p>"
  }
 },
 "MCQ-38": {
  "answer": "B",
  "page": 12,
  "why": "<p>The symmetric frequency is always <span class=\"fl-inline\">\\omega_0</span>. For the antisymmetric motion take the limit</p><span class=\"fl-display\">\\lim_{k\\to0}\\sqrt{\\omega_0^2+2k/m}=\\omega_0.</span><p>Both independent oscillations then share the same frequency. With no coupling a displacement of just one bob can persist as a single-frequency motion.</p>",
  "other": {
   "A": "<p>Removing a spring cannot create infinite stiffness.</p>",
   "C": "<p>Removing the coupling leaves each bob's gravitational restoring force. The individual pendulums still oscillate at <span class=\"fl-inline\">\\omega_0</span>.</p>",
   "D": "<p>For weak coupling the splitting is approximately <span class=\"fl-inline\">k/(m\\omega_0)</span> and tends to zero with <span class=\"fl-inline\">k</span>.</p>"
  }
 },
 "MCQ-39": {
  "answer": "A",
  "page": 12,
  "why": "<p>Write the initial displacement as the sum of a symmetric vector and an antisymmetric one,</p><span class=\"fl-display\">(X,0)=\\tfrac X2(1,1)+\\tfrac X2(1,-1).</span><p>Their second components cancel at release. As time passes, the two modes acquire different phases and the second bob begins to move.</p>",
  "other": {
   "B": "<p>That would displace both pendulums equally.</p>",
   "C": "<p>Pure antisymmetric motion would require the second bob to start displaced by <span class=\"fl-inline\">-X</span> when the first starts at <span class=\"fl-inline\">X</span>. Here it starts at zero.</p>",
   "D": "<p>Every linear initial condition can be decomposed into the mode basis.</p>"
  }
 },
 "MCQ-40": {
  "answer": "C",
  "page": 12,
  "why": "<p>For the stated initial displacement, the second coordinate's envelope is proportional to <span class=\"fl-inline\">|\\sin(\\pi\\Delta f\\,t)|</span>, where <span class=\"fl-inline\">\\Delta f</span> is the positive mode splitting in hertz. Its first maximum requires</p><span class=\"fl-display\">\\pi\\Delta f\\,t=\\frac{\\pi}{2},\\qquad t=\\frac1{2\\Delta f}.</span><p>At that time the two modes have slipped by half a cycle relative to each other. The first coordinate's envelope vanishes.</p>",
  "other": {
   "A": "<p>The exchange uses the slow splitting, not mean frequency.</p>",
   "B": "<p>At <span class=\"fl-inline\">2/\\Delta f</span> the relative phase has advanced by two full cycles and the second envelope is back at zero. The first transfer needs only half a cycle.</p>",
   "D": "<p>Finite phase accumulation requires finite time.</p>"
  }
 },
 "MCQ-41": {
  "answer": "B",
  "page": 13,
  "why": "<p>A free mode satisfies <span class=\"fl-inline\">(K-\\omega^2M)\\mathbf a=0</span>. If <span class=\"fl-inline\">\\mathbf a</span> solves this homogeneous equation, so does <span class=\"fl-inline\">s\\mathbf a</span> for every scalar <span class=\"fl-inline\">s</span>. For a nondegenerate mode the equation sets the component ratios. A normalization convention or the physical initial conditions supply the scale.</p>",
  "other": {
   "A": "<p>A nonzero free mode requires <span class=\"fl-inline\">\\det(K-\\omega^2M)=0</span>. That condition selects the possible frequencies even though the amplitude can be scaled freely.</p>",
   "C": "<p>The mass matrix multiplies <span class=\"fl-inline\">\\omega^2</span>. It helps set the eigenfrequencies but leaves both sides proportional to the overall mode amplitude.</p>",
   "D": "<p>A physical mode requires a nonzero vector.</p>"
  }
 },
 "MCQ-42": {
  "answer": "A",
  "page": 13,
  "why": "<p>Different lengths give different small-angle frequencies <span class=\"fl-inline\">\\omega_j=\\sqrt{g/L_j}</span>. Substituting equal displacements would remove the spring forces, leaving two unequal natural frequencies for what should be one common oscillation. In general the relative amplitudes adjust to the detuning and coupling, breaking the exact equal-magnitude patterns of the identical pair.</p>",
  "other": {
   "B": "<p>Those forms rely on identical oscillators.</p>",
   "C": "<p>A linear two-degree system still has two modes.</p>",
   "D": "<p>Coupling and detuning jointly set the shapes.</p>"
  }
 },
 "MCQ-43": {
  "answer": "D",
  "page": 13,
  "why": "<p>For small conservative oscillations with a positive definite mass matrix and symmetric positive definite stiffness, the generalized eigenproblem has <span class=\"fl-inline\">N</span> independent mode vectors. Two modes can share a frequency. Each vector takes two real initial data, one displacement and one velocity, giving <span class=\"fl-inline\">2N</span> initial values for <span class=\"fl-inline\">N</span> spatial modes.</p>",
  "other": {
   "A": "<p>Second-order time dependence does not double independent spatial modes in this count.</p>",
   "B": "<p>Multiple coordinates permit multiple independent patterns.</p>",
   "C": "<p>Infinity belongs to continuous degrees of freedom.</p>"
  }
 },
 "MCQ-44": {
  "answer": "C",
  "page": 13,
  "why": "<p>Insert <span class=\"fl-inline\">\\mathbf x=\\mathbf a e^{i\\omega t}</span> into the free equation <span class=\"fl-inline\">M\\ddot{\\mathbf x}+K\\mathbf x=0</span>. Twice differentiating contributes <span class=\"fl-inline\">-\\omega^2</span>. Cancel the common exponential,</p><span class=\"fl-display\">(K-\\omega^2M)\\mathbf a=0.</span><p>For a single coordinate this gives <span class=\"fl-inline\">k-m\\omega^2=0</span>, as expected for a mass on a spring.</p>",
  "other": {
   "A": "<p>The free homogeneous problem has no forcing vector and uses <i>ω<sup>2</sup></i>.</p>",
   "B": "<p>This omits the eigenvector and has incompatible types.</p>",
   "D": "<p>Modes seek nontrivial vectors at special frequencies.</p>"
  }
 },
 "MCQ-45": {
  "answer": "D",
  "page": 13,
  "why": "<p>If <span class=\"fl-inline\">K-\\omega^2M</span> were invertible, multiplying the free mode equation by its inverse would leave <span class=\"fl-inline\">\\mathbf a=0</span>. A nonzero solution therefore requires</p><span class=\"fl-display\">\\det(K-\\omega^2M)=0.</span><p>Find the allowed squared frequencies from this condition, then solve for the mode vectors in the corresponding null spaces.</p>",
  "other": {
   "A": "<p>An invertible matrix would force the zero vector.</p>",
   "B": "<p>Physical stiffness and inertia need not vanish.</p>",
   "C": "<p>Only some symmetric systems have equal-coordinate modes.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 14,
  "why": "<p>Use <span class=\"fl-inline\">K\\mathbf a_s=\\omega_s^2M\\mathbf a_s</span> and multiply from the left by <span class=\"fl-inline\">\\mathbf a_r^T</span>. Symmetry lets the same scalar be evaluated using the equation for <span class=\"fl-inline\">r</span>. Subtracting gives</p><span class=\"fl-display\">(\\omega_s^2-\\omega_r^2)\\mathbf a_r^TM\\mathbf a_s=0.</span><p>Distinct squared frequencies force the mass-weighted inner product to vanish.</p>",
  "other": {
   "B": "<p>Frequency products do not define spatial orthogonality.</p>",
   "C": "<p>One entry cannot capture the full coordinate weighting.</p>",
   "D": "<p>Orthogonality follows from the eigenproblem, not arbitrary choices.</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 14,
  "why": "<p>If <span class=\"fl-inline\">\\mathbf a</span> solves <span class=\"fl-inline\">K\\mathbf a=\\omega^2M\\mathbf a</span>, then <span class=\"fl-inline\">-\\mathbf a</span> changes the sign of both sides. The frequency and all component ratios remain fixed. In a real sinusoidal motion that sign can be absorbed into a phase shift of <span class=\"fl-inline\">\\pi</span>.</p>",
  "other": {
   "A": "<p>The displacement changes sign every half-period. Choosing the opposite overall sign simply starts the same oscillation half a cycle later.</p>",
   "C": "<p>The natural frequency magnitude is unchanged.</p>",
   "D": "<p>The force law stays fixed. Reversing the displacement vector reverses <span class=\"fl-inline\">K\\mathbf a</span> through linearity alone.</p>"
  }
 },
 "MCQ-48": {
  "answer": "D",
  "page": 14,
  "why": "<p>For a point force <span class=\"fl-inline\">F(t)</span> along the string's transverse displacement at <span class=\"fl-inline\">x_d</span>, the generalized force for shape <span class=\"fl-inline\">X_n</span> is</p><span class=\"fl-display\">Q_n(t)=F(t)X_n(x_d).</span><p>At a node this vanishes even if the drive frequency equals the resonance frequency. A small placement error can produce weak coupling near that node.</p>",
  "other": {
   "A": "<p>An antinode maximizes the magnitude of the mode displacement and hence the coupling to a point force.</p>",
   "B": "<p>At this offset the spatial phase differs from a node by <span class=\"fl-inline\">\\pi/4</span>. The displacement factor has magnitude <span class=\"fl-inline\">|\\sin(\\pi/4)|=1/\\sqrt2</span> of its maximum, so the force still drives the mode.</p>",
   "C": "<p>Matching the drive frequency changes how a mode responds to a nonzero force. Only a placement with zero mode displacement eliminates the spatial coupling.</p>"
  }
 },
 "MCQ-49": {
  "answer": "C",
  "page": 14,
  "why": "<p>A definite-energy state of a time-independent Hamiltonian evolves as</p><span class=\"fl-display\">\\psi(\\mathbf r,t)=\\phi_E(\\mathbf r)e^{-iEt/\\hbar}.</span><p>The time dependence is one common phase. The spatial probability density remains <span class=\"fl-inline\">|\\phi_E|^2</span>, analogous to the fixed shape associated with a single classical normal mode.</p>",
  "other": {
   "A": "<p>The analogy concerns eigenmodes, not forcing.</p>",
   "B": "<p>Energy states have spatial amplitude patterns.</p>",
   "D": "<p>The key structure is linear eigenstate evolution.</p>"
  }
 },
 "MCQ-50": {
  "answer": "A",
  "page": 15,
  "why": "<p>The two time factors are <span class=\"fl-inline\">e^{-iE_1t/\\hbar}</span> and <span class=\"fl-inline\">e^{-iE_2t/\\hbar}</span>. Dividing the second by the first gives</p><span class=\"fl-display\">e^{-i(E_2-E_1)t/\\hbar}.</span><p>The signed phase of that ratio decreases at rate <span class=\"fl-inline\">(E_2-E_1)/\\hbar</span>. Its positive angular beat frequency is the magnitude of that rate. The period is <span class=\"fl-inline\">2\\pi\\hbar/(E_2-E_1)</span>.</p>",
  "other": {
   "B": "<p>This has wrong dimensions and uses a sum.</p>",
   "C": "<p>This has time units, not angular frequency.</p>",
   "D": "<p>Unequal energies generate changing relative phase.</p>"
  }
 },
 "FRQ-01": {
  "page": 20,
  "why": "<p><b>(a)</b> The incident argument <span class=\"fl-inline\">x+ct</span> moves left toward the clamp. A reflected argument <span class=\"fl-inline\">ct-x</span> moves right and agrees with the incident one at zero. Subtract the two profiles,</p><span class=\"fl-display\">y(x,t)=F(x+ct)-F(ct-x).</span><p>The reflected part is an inverted image moving back through <span class=\"fl-inline\">x\\ge0</span>.</p><p><b>(b)</b> At the fixed endpoint both arguments become <span class=\"fl-inline\">ct</span>. Therefore <span class=\"fl-inline\">y(0,t)=F(ct)-F(ct)=0</span> for every time, even during overlap. This works for any incident shape that solves the traveling-wave problem.</p><p><b>(c)</b> A reflected displacement of opposite sign corresponds to a phase shift <span class=\"fl-inline\">\\pi</span> for a sinusoid. With tension <span class=\"fl-inline\">T</span> and mass per length <span class=\"fl-inline\">\\mu</span>, the energy per length is</p><span class=\"fl-display\">\\mathcal E=\\tfrac12\\mu y_t^2+\\tfrac12Ty_x^2\\ge0.</span><p>Since <span class=\"fl-inline\">y_t(0,t)=0</span>, the clamp does no work. The reflected disturbance carries the energy back along the string.</p><p><b>(d)</b> A massless free end needs zero transverse force, hence <span class=\"fl-inline\">y_x(0,t)=0</span>. Use <span class=\"fl-inline\">F(x+ct)+F(ct-x)</span> instead. Its slope at the endpoint is <span class=\"fl-inline\">F'(ct)-F'(ct)=0</span>, while its displacement is <span class=\"fl-inline\">2F(ct)</span>. There is no sign inversion, and a sinusoid has an antinode at this end.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for retaining the incident <i>F(x+ct)</i>, 1 point for an oppositely traveling reflected term <i>-F(-x+ct)</i>, and 1 point for a total field whose reflected pulse moves away from the clamp with inverted displacement.</li><li><b>(b), 3:</b> 1 point for substituting <i>x=0</i>, 1 point for showing the two arguments both become <i>ct</i>, and 1 point for proving <i>y(0,t)=0</i> for every time rather than at one instant.</li><li><b>(c), 3:</b> 1 point for identifying displacement inversion or phase shift <i>π</i>, 1 point for noting that energy remains nonnegative because it is quadratic, and 1 point for stating that energy returns along the physical string while the immovable support does no work.</li><li><b>(d), 3:</b> 1 point for the free-end condition <i>∂ y/∂ x=0</i>, 1 point for no displacement inversion, and 1 point for identifying an endpoint antinode rather than the fixed-end node.</li></ul><p><b>Acceptable alternatives.</b> Equivalent traveling-argument conventions earn full credit when the reflected wave moves in the correct direction and cancellation at the wall is shown.</p><p><b>Common errors.</b> Common errors are inventing a physical image string, checking the boundary only at one time, calling negative amplitude negative energy, or assigning the fixed and free phase rules backward.</p>"
 },
 "FRQ-02": {
  "page": 20,
  "why": "<p><b>(a)</b> The incident phase advances toward increasing <span class=\"fl-inline\">x</span>. Reverse the sign of <span class=\"fl-inline\">kx</span> to travel left, and choose reflection coefficient <span class=\"fl-inline\">-1</span> so the two terms cancel at the clamp,</p><span class=\"fl-display\">y_c=Ae^{i(\\omega t-kx)}-Ae^{i(\\omega t+kx)}.</span><p><b>(b)</b> Factor out <span class=\"fl-inline\">Ae^{i\\omega t}</span> and use the sine identity,</p><span class=\"fl-display\">y_c=Ae^{i\\omega t}(e^{-ikx}-e^{ikx})</span><span class=\"fl-display\">=-2iAe^{i\\omega t}\\sin(kx).</span><p>The physical displacement is the real part <span class=\"fl-inline\">y=2A\\sin(kx)\\sin(\\omega t)</span>.</p><p><b>(c)</b> A node requires <span class=\"fl-inline\">\\sin(kx)=0</span> throughout the motion. On the physical half-line,</p><span class=\"fl-display\">x_n=-\\frac{n\\pi}{k}=-\\frac{n\\lambda}{2},\\qquad n=0,1,2,\\ldots</span><p>The nearest antinode is at <span class=\"fl-inline\">x=-\\lambda/4</span>, a distance <span class=\"fl-inline\">\\lambda/4</span> from the support. The nodes and antinodes stay fixed.</p><p><b>(d)</b> Every point has the same factor <span class=\"fl-inline\">\\sin(\\omega t)</span>. The spatial coefficient <span class=\"fl-inline\">2A\\sin(kx)</span> sets its amplitude and sign. Opposite signs shift phase by <span class=\"fl-inline\">\\pi</span> without changing the frequency. At a node the coefficient vanishes, so there is no oscillation to time.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the incident direction. Reverse the propagation direction. Choose the sign that enforces zero displacement.</li><li><b>Part (b), 3 points.</b> Factor out the common time dependence. Apply the exponential sine identity. Obtain a real standing wave.</li><li><b>Part (c), 3 points.</b> Find the full sequence of nodes. Put the nearest antinode on the string. Distinguish fixed locations from moving crests.</li><li><b>Part (d), 3 points.</b> Identify the shared frequency. Interpret the signed spatial coefficient. Explain what happens at nodes.</li></ul><h4>Alternative approach</h4><p>Measure distance <span class=\"fl-inline\">s=-x</span> outward from the clamp. In this coordinate the nodes are at <span class=\"fl-inline\">s=n\\lambda/2</span> and the nearest antinode is at <span class=\"fl-inline\">s=\\lambda/4</span>. A consistent overall phase choice leaves these locations fixed.</p><h4>Common errors</h4><p>For the incident phase given here the wave travels right toward the clamp. A positive value of <span class=\"fl-inline\">x</span> lies beyond that clamp. Always distinguish distance from signed position.</p>"
 },
 "FRQ-03": {
  "page": 21,
  "why": "<p><b>(a)</b> A separated shape is <span class=\"fl-inline\">X(x)=A\\sin(kx)+B\\cos(kx)</span>. The left clamp gives <span class=\"fl-inline\">B=0</span>. A nontrivial right-end condition requires</p><span class=\"fl-display\">\\sin(kL)=0,\\qquad k_n=\\frac{n\\pi}{L},\\quad n=1,2,\\ldots</span><p><b>(b)</b> Use <span class=\"fl-inline\">\\omega_n=ck_n</span> and <span class=\"fl-inline\">f_n=\\omega_n/(2\\pi)</span>. Thus</p><span class=\"fl-display\">f_n=\\frac{nc}{2L}=n\\frac{160}{1.60}\\,\\mathrm{Hz}.</span><p>For the first four modes this gives <span class=\"fl-inline\">100</span>, <span class=\"fl-inline\">200</span>, <span class=\"fl-inline\">300</span> and <span class=\"fl-inline\">400</span> hertz.</p><p><b>(c)</b> Three half-waves fit into the string, so <span class=\"fl-inline\">\\lambda_3=2L/3\\simeq0.533\\,\\mathrm m</span>. The nodes at <span class=\"fl-inline\">L/3</span> and <span class=\"fl-inline\">2L/3</span> lie inside the string. Two more occur at the supports, dividing the string into three loops.</p><p><b>(d)</b> Fixed endpoints enforce an integer number of half-waves. Uniform tension and mass per length give constant speed along the string. Small slopes and negligible bending stiffness allow the linear nondispersive law <span class=\"fl-inline\">\\omega=ck</span>. These ingredients give exact harmonic spacing in the ideal model.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for a sine spatial factor that vanishes at <i>x=0</i>, 1 point for imposing <i>sin(kL)=0</i>, and 1 point for <i>k<sub>n</sub>=nπ/L</i> with positive integer <i>n</i>.</li><li><b>(b), 3:</b> 1 point for <i>f<sub>1</sub>=c/(2L)=100 Hz</i>, 1 point for harmonic scaling <i>f<sub>n</sub>=nf<sub>1</sub></i>, and 1 point for listing <i>100,200,300,400 Hz</i>.</li><li><b>(c), 3:</b> 1 point for <i>λ<sub>3</sub>=2L/3=0.533 m</i>, 1 point for two interior nodes, and 1 point for three loops or an equivalent correctly labeled node sketch.</li><li><b>(d), 3:</b> 1 point each for three relevant explained assumptions chosen from uniform tension, uniform linear density, small displacement, ideal fixed ends, negligible bending stiffness or loss, and nondispersive speed.</li></ul><p><b>Acceptable alternatives.</b> A half-wavelength fitting derivation is equivalent to separation of variables. Reasonable rounding is acceptable.</p><p><b>Common errors.</b> Common errors are admitting <i>n=0</i> as a vibrating mode, missing the factor two in wavelength, counting endpoints as interior nodes, or claiming all real strings must be exactly harmonic.</p>"
 },
 "FRQ-04": {
  "page": 22,
  "why": "<p><b>(a)</b> Divide the restoring tension by the inertia per unit length and take the positive root,</p><span class=\"fl-display\">c=\\sqrt{\\frac T\\mu}=\\sqrt{\\frac{45.0}{5.00\\times10^{-3}}}\\,\\mathrm{m/s}</span><span class=\"fl-display\">\\simeq94.87\\,\\mathrm{m/s}.</span><p><b>(b)</b> The fixed-end fundamental has wavelength <span class=\"fl-inline\">2L=2.40\\,\\mathrm m</span>. Thus <span class=\"fl-inline\">f_1=c/(2L)\\simeq39.53\\,\\mathrm{Hz}</span> and <span class=\"fl-inline\">f_3=3f_1\\simeq118.6\\,\\mathrm{Hz}</span>.</p><p><b>(c)</b> At <span class=\"fl-inline\">80.0\\,\\mathrm N</span> the allowed wavelengths stay unchanged. Every frequency scales by the speed ratio</p><span class=\"fl-display\">\\frac{f_n'}{f_n}=\\sqrt{\\frac{80.0}{45.0}}=\\frac43.</span><p>Using unrounded values yields <span class=\"fl-inline\">f'_1\\simeq52.70\\,\\mathrm{Hz}</span> and <span class=\"fl-inline\">f'_3\\simeq158.1\\,\\mathrm{Hz}</span>.</p><p><b>(d)</b> The units of <span class=\"fl-inline\">T/\\mu</span> are <span class=\"fl-inline\">\\mathrm{N\\,m/kg}=\\mathrm{m^2/s^2}</span>. Dividing its square root by length gives inverse seconds as required. The ideal speed and frequencies approach zero with tension. An actual slack string would cease to satisfy the taut-string assumptions.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for <i>c=√(T/μ)</i>, 1 point for substituting <i>45.0/(5.00×10<sup>−3</sup>)</i>, and 1 point for <i>c=94.87 m s<sup>−1</sup></i>.</li><li><b>(b), 3:</b> 1 point for <i>f<sub>1</sub>=c/(2L)</i>, 1 point for <i>f<sub>1</sub>=39.53 Hz</i>, and 1 point for <i>f<sub>3</sub>=3f<sub>1</sub>=118.6 Hz</i>.</li><li><b>(c), 3:</b> 1 point for the scaling ratio <i>√(80/45)=4/3</i>, 1 point for <i>f<sub>1</sub>'=52.70 Hz</i>, and 1 point for <i>f<sub>3</sub>'=158.1 Hz</i>.</li><li><b>(d), 3:</b> 1 point for reducing <i>T/μ</i> to speed-squared dimensions, 1 point for a correct hertz-versus-speed unit check, and 1 point for the physical limit <i>T→0 ⇒ c,f<sub>n</sub>→0</i>.</li></ul><p><b>Acceptable alternatives.</b> Direct recalculation from the new tension is acceptable. Results using more or fewer significant figures earn full credit.</p><p><b>Common errors.</b> Common errors are using <i>T/μ</i> without a square root, treating frequency as proportional to tension, multiplying rather than dividing by length, or giving hertz to wave speed.</p>"
 },
 "FRQ-05": {
  "page": 22,
  "why": "<p><b>(a)</b> Each loop spans a half-wave between two neighboring nodes, so five loops mean <span class=\"fl-inline\">n=5</span>. They have six boundaries along the string. Excluding the endpoints leaves four interior nodes at <span class=\"fl-inline\">x=jL/5</span> for <span class=\"fl-inline\">j=1,2,3,4</span>.</p><p><b>(b)</b> The loop length is <span class=\"fl-inline\">1.50/5=0.300</span> metres. The full wavelength is twice this distance,</p><span class=\"fl-display\">\\lambda_5=\\frac{2L}{5}=0.600\\,\\mathrm m.</span><p><b>(c)</b> The wave speed follows from wavelength and frequency,</p><span class=\"fl-display\">c=f_5\\lambda_5=250(0.600)\\,\\mathrm{m/s}=150\\,\\mathrm{m/s}.</span><p>The fundamental is <span class=\"fl-inline\">f_1=f_5/5=50.0\\,\\mathrm{Hz}</span>, also equal to <span class=\"fl-inline\">c/(2L)</span>.</p><p><b>(d)</b> Keeping tension and linear density fixed keeps <span class=\"fl-inline\">c</span> fixed. Doubling <span class=\"fl-inline\">L</span> doubles every modal wavelength, halving each frequency. The new fundamental is <span class=\"fl-inline\">25.0\\,\\mathrm{Hz}</span> and the fifth mode is at <span class=\"fl-inline\">125\\,\\mathrm{Hz}</span>. Its interior nodes lie <span class=\"fl-inline\">0.600\\,\\mathrm m</span> apart.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for equating five loops with five half-wavelengths, 1 point for <i>n=5</i>, and 1 point for four interior nodes while excluding endpoints.</li><li><b>(b), 3:</b> 1 point for <i>λ<sub>n</sub>=2L/n</i>, 1 point for substituting <i>L=1.50 m</i> and <i>n=5</i>, and 1 point for <i>λ=0.600 m</i>.</li><li><b>(c), 3:</b> 1 point for <i>c=fλ=(250)(0.600)=150 m s<sup>−1</sup></i>, 1 point for <i>f<sub>1</sub>=f<sub>5</sub>/5</i>, and 1 point for <i>f<sub>1</sub>=50.0 Hz</i>.</li><li><b>(d), 3:</b> 1 point for noting that unchanged tension and density keep wave speed fixed, 1 point for inverse-length frequency scaling, and 1 point for all frequencies halving, including a new fundamental <i>25.0 Hz</i>.</li></ul><p><b>Acceptable alternatives.</b> A sketch with labeled nodes and loops may replace part of the verbal counting explanation.</p><p><b>Common errors.</b> Common errors are setting <i>n</i> equal to interior-node count, using <i>λ=L/n</i>, confusing measured fifth-mode frequency with fundamental, or claiming length changes wave speed.</p>"
 },
 "FRQ-06": {
  "page": 23,
  "why": "<p><b>(a)</b> Write <span class=\"fl-inline\">S_n(x)=\\sin(n\\pi x/L)</span> and <span class=\"fl-inline\">\\omega_n=n\\pi c/L</span>. Each term starts at rest, so its time dependence is a cosine,</p><span class=\"fl-display\">y=aS_1(x)\\cos(\\omega_1t)</span><span class=\"fl-display\">\\quad+bS_2(x)\\cos(2\\omega_1t).</span><p><b>(b)</b> At the left end <span class=\"fl-inline\">S_n(0)=\\sin 0=0</span> and at the right end <span class=\"fl-inline\">S_n(L)=\\sin(n\\pi)=0</span>. Each term therefore satisfies both clamps at all times.</p><p><b>(c)</b> At zero time both cosine factors are one. Differentiation gives</p><span class=\"fl-display\">y_t=-a\\omega_1S_1(x)\\sin(\\omega_1t)</span><span class=\"fl-display\">\\quad-2b\\omega_1S_2(x)\\sin(2\\omega_1t).</span><p>Both sine factors vanish initially. Thus the displacement and velocity agree with the prescribed data.</p><p><b>(d)</b> Since the first mode is present, its coefficient first regains its initial value after <span class=\"fl-inline\">T_1=2\\pi/\\omega_1=2L/c</span>. The second mode completes two cycles in that time. Both velocities are again zero. At half this time the first coefficient has the opposite sign, so the full shape has yet to return.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for retaining the two stated sine spatial modes, 1 point for cosine time factors selected by zero initial velocity, and 1 point for <i>y=asin(π x/L)cosω<sub>1</sub>t+bsin(2π x/L)cosω<sub>2</sub>t</i> with <i>ω<sub>2</sub>=2ω<sub>1</sub></i>.</li><li><b>(b), 3:</b> 1 point for evaluating each sine at <i>x=0</i>, 1 point for evaluating each at <i>x=L</i>, and 1 point for concluding that every term and the sum vanish at both clamps for all time.</li><li><b>(c), 3:</b> 1 point for recovering the stated displacement when both cosines equal one at <i>t=0</i>, 1 point for differentiating the time factors, and 1 point for showing both modal velocities vanish initially.</li><li><b>(d), 3:</b> 1 point for identifying <i>T<sub>1</sub>=2π/ω<sub>1</sub></i>, 1 point for noting that mode 2 completes two cycles during <i>T<sub>1</sub></i>, and 1 point for concluding that the full displacement-and-velocity state first repeats after <i>T<sub>1</sub></i> when both coefficients are nonzero.</li></ul><p><b>Acceptable alternatives.</b> Equivalent phase notation is acceptable. If one coefficient is zero, the shorter corresponding single-mode period may be identified.</p><p><b>Common errors.</b> Common errors are assigning one frequency to both spatial modes, using sine time factors despite zero velocity and nonzero displacement, or checking only one endpoint.</p>"
 },
 "FRQ-07": {
  "page": 23,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">S_n=\\sin(n\\pi x/L)</span> for positive integer <span class=\"fl-inline\">n</span>. The product-to-sum identity gives cosines of the sum and difference wave numbers. Only a zero difference leaves a constant on integration. Thus</p><span class=\"fl-display\">\\int_0^L S_m S_n\\,dx=\\frac L2\\delta_{mn},</span><p>where <span class=\"fl-inline\">\\delta_{mn}</span> is one for equal indices and zero otherwise.</p><p><b>(b)</b> Multiply <span class=\"fl-inline\">f=\\sum_n a_nS_n</span> by <span class=\"fl-inline\">S_m</span> and integrate. Only <span class=\"fl-inline\">a_mL/2</span> survives on the right, giving</p><span class=\"fl-display\">a_m=\\frac2L\\int_0^L f(x)S_m(x)\\,dx.</span><p><b>(c)</b> For <span class=\"fl-inline\">f=3S_1-2S_2</span> the first two integrals are <span class=\"fl-inline\">3L/2</span> and <span class=\"fl-inline\">-L</span>. The coefficients are <span class=\"fl-inline\">a_1=3</span> and <span class=\"fl-inline\">a_2=-2</span>, with every higher coefficient zero. The minus reverses the second shape's sign and leaves its energy nonnegative.</p><p><b>(d)</b> The endpoint samples of every sine mode are zero. All coefficient choices therefore give identical endpoint readings. To distinguish modes one needs interior information, such as the projections above.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for integrating on <i>[0,L]</i>, 1 point for zero when the positive indices differ, and 1 point for <i>L/2</i> when they are equal.</li><li><b>(b), 3:</b> 1 point for multiplying the expansion by <i>sin(mπ x/L)</i>, 1 point for integrating and eliminating cross terms, and 1 point for <i>a<sub>m</sub>=(2/L)∫<sub>0</sub><sup>L</sup>f(x)sin(mπ x/L) dx</i>.</li><li><b>(c), 3:</b> 1 point for <i>a<sub>1</sub>=3</i>, 1 point for <i>a<sub>2</sub>=-2</i>, and 1 point for stating that all other coefficients vanish or interpreting the negative sign as phase rather than energy.</li><li><b>(d), 3:</b> 1 point for observing that every sine mode vanishes at both endpoints, 1 point for recognizing that all modal sums therefore share identical endpoint samples, and 1 point for explaining why interior information or projection is required.</li></ul><p><b>Acceptable alternatives.</b> A normalized orthonormal basis with factors <i>√(2/L)</i> is acceptable if coefficients are converted consistently.</p><p><b>Common errors.</b> Common errors are omitting the normalization factor, claiming cross terms remain for different integers, squaring coefficients during displacement projection, or using only boundary values.</p>"
 },
 "FRQ-08": {
  "page": 24,
  "why": "<p><b>(a)</b> Set <span class=\"fl-inline\">u=X(x)Y(y)T(t)</span>. Divide through by the product wherever it is nonzero,</p><span class=\"fl-display\">\\frac{T''}{c^2T}=\\frac{X''}{X}+\\frac{Y''}{Y}.</span><p>Independent variation of <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">y</span> requires each spatial quotient to be constant. Write them as <span class=\"fl-inline\">-k_x^2</span> and <span class=\"fl-inline\">-k_y^2</span>. The two zero-coordinate edges select <span class=\"fl-inline\">\\sin(k_xx)\\sin(k_yy)</span>.</p><p><b>(b)</b> The remaining edges require <span class=\"fl-inline\">\\sin(k_xa)=\\sin(k_yb)=0</span>. Thus <span class=\"fl-inline\">k_x=n\\pi/a</span>, <span class=\"fl-inline\">k_y=m\\pi/b</span>, and</p><span class=\"fl-display\">X_nY_m\\propto\\sin\\frac{n\\pi x}{a}\\sin\\frac{m\\pi y}{b}.</span><p>Both indices must be positive integers to obtain distinct nonzero sine modes.</p><p><b>(c)</b> The time equation is <span class=\"fl-inline\">T''+c^2(k_x^2+k_y^2)T=0</span>. Read off the natural angular frequency,</p><span class=\"fl-display\">\\omega_{nm}=\\pi c\\sqrt{(n/a)^2+(m/b)^2}.</span><p><b>(d)</b> Each contribution involves two independent standing-wave counts under one square root. For example, a square gives <span class=\"fl-inline\">\\omega_{12}/\\omega_{11}=\\sqrt{5/2}</span>, which is not an integer. Special ratios still occur, such as <span class=\"fl-inline\">\\omega_{22}/\\omega_{11}=2</span>.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for a separated product <i>X(x)Y(y)τ(t)</i>, 1 point for selecting sine dependence in both confined directions, and 1 point for <i>sin(nπ x/a)sin(mπ y/b)</i>.</li><li><b>(b), 3:</b> 1 point for vanishing at <i>x=0,a</i>, 1 point for vanishing at <i>y=0,b</i>, and 1 point for requiring positive integers <i>n,m</i> rather than zero indices.</li><li><b>(c), 3:</b> 1 point for component wave numbers <i>nπ/a</i> and <i>mπ/b</i>, 1 point for adding their squares through the Laplacian, and 1 point for <i>ω<sub>nm</sub>=π c√((n/a)<sup>2</sup>+(m/b)<sup>2</sup>)</i>.</li><li><b>(d), 3:</b> 1 point for identifying the two independent integer indices, 1 point for the square-root combination of weighted squares, and 1 point for concluding that the ordered frequencies are not generally integer multiples despite special degeneracies or ratios.</li></ul><p><b>Acceptable alternatives.</b> A four-reflected-plane-wave derivation earns full credit if it produces the same component conditions and frequency.</p><p><b>Common errors.</b> Common errors are adding sine factors instead of multiplying, allowing zero indices, combining component wave numbers linearly, or assuming every confined system has a harmonic ladder.</p>"
 },
 "FRQ-09": {
  "page": 25,
  "why": "<p><b>(a)</b> The mode shape is</p><span class=\"fl-display\">U(x,y)=\\sin(4\\pi x/a)\\sin(3\\pi y/b).</span><p>The first factor vanishes where <span class=\"fl-inline\">4\\pi x/a=j\\pi</span>. Exclude the two edges to obtain three vertical lines at <span class=\"fl-inline\">x=a/4</span>, <span class=\"fl-inline\">a/2</span> and <span class=\"fl-inline\">3a/4</span>.</p><p><b>(b)</b> For the second factor the zeros satisfy <span class=\"fl-inline\">3\\pi y/b=j\\pi</span>. The interior choices <span class=\"fl-inline\">j=1,2</span> give two horizontal lines at <span class=\"fl-inline\">y=b/3</span> and <span class=\"fl-inline\">2b/3</span>.</p><p><b>(c)</b> The lines form four columns and three rows, giving <span class=\"fl-inline\">4\\times3=12</span> regions. Crossing one nodal line changes the sign of a single sine. Adjacent regions sharing an edge oscillate <span class=\"fl-inline\">\\pi</span> out of phase. Diagonally opposite regions at an intersection have the same sign.</p><p><b>(d)</b> Outline the fixed rectangle and include all four edges as nodes. Draw three vertical lines at the quarter marks and two horizontal lines at the third marks. Start with a positive sign in the lower left and alternate across every row and column. Reversing all signs gives the same mode half a cycle later.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-1-49-09.svg\" width=\"720\" height=\"492\" alt=\"A rectangle with vertical nodes at one quarter, one half and three quarters of its width and horizontal nodes at one and two thirds of its height. The twelve regions alternate signs, starting positive at lower left.\"></button><figcaption>The solid frame and dashed interior lines stay at zero displacement. Signs show a single instant. Half a period later every sign reverses.</figcaption></figure>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for <i>n-1=3</i> vertical interior lines, 1 point for their locations <i>a/4,a/2,3a/4</i>, and 1 point for associating them with zeros of the <i>x</i>-dependent sine factor.</li><li><b>(b), 3:</b> 1 point for <i>m-1=2</i> horizontal interior lines, 1 point for their locations <i>b/3,2b/3</i>, and 1 point for associating them with zeros of the <i>y</i>-dependent factor.</li><li><b>(c), 3:</b> 1 point for <i>nm=12</i> sign regions, 1 point for a four-column by three-row grid, and 1 point for explaining the phase reversal on crossing one nodal line.</li><li><b>(d), 3:</b> 1 point for including all four boundary edges as nodes, 1 point for including the five correct interior lines, and 1 point for a complete labeled sketch or equivalent verbal grid without counting boundaries as interior.</li></ul><p><b>Acceptable alternatives.</b> A correctly labeled diagram is preferred and may replace prose in part (d). Axis labels may be swapped if the index convention is declared.</p><p><b>Common errors.</b> Common errors are counting boundaries as interior lines, multiplying interior-line counts to get regions, or saying all regions move in phase.</p>"
 },
 "FRQ-10": {
  "page": 25,
  "why": "<p><b>(a)</b> Convert angular frequency to cycles per second. For a square the formula is <span class=\"fl-inline\">f_{nm}=c\\sqrt{n^2+m^2}/(2a)</span>, so</p><span class=\"fl-display\">f_{12}=f_{21}=\\frac{c\\sqrt5}{2a},</span><span class=\"fl-display\">f_{22}=\\frac{c\\sqrt8}{2a}=\\frac{c\\sqrt2}{a}.</span><p><b>(b)</b> The first pair is degenerate. Exchanging the axes leaves the square and its boundary conditions unchanged, but swaps a horizontal interior node for a vertical one. The two shapes are independent even though their frequencies agree.</p><p><b>(c)</b> Write <span class=\"fl-inline\">U_{nm}=\\sin(n\\pi x/a)\\sin(m\\pi y/a)</span>. Take</p><span class=\"fl-display\">U_+=\\frac{U_{12}+U_{21}}{\\sqrt2},\\qquad</span><span class=\"fl-display\">U_-=\\frac{U_{12}-U_{21}}{\\sqrt2}.</span><p>These are independent because the original pair can be recovered by taking their sum and difference. Both have the same frequency as the originals.</p><p><b>(d)</b> Increase the vertical side to <span class=\"fl-inline\">b&gt;a</span>. The vertical wave number is now <span class=\"fl-inline\">m\\pi/b</span>, so each frequency falls. The <span class=\"fl-inline\">(1,2)</span> mode drops more because it has the larger vertical index. In fact</p><span class=\"fl-display\">f_{12}^2-f_{21}^2=\\frac{3c^2}{4}(b^{-2}-a^{-2})&lt;0.</span><p>Thus a rectangular distortion splits the pair.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for <i>f<sub>12</sub>=f<sub>21</sub>=(c/2a)√(5)</i>, 1 point for <i>f<sub>22</sub>=(c/2a)√(8)</i>, and 1 point for keeping ordinary frequency distinct from angular frequency.</li><li><b>(b), 3:</b> 1 point for identifying <i>(1,2)</i> and <i>(2,1)</i> as degenerate, 1 point for the unchanged value of <i>n<sup>2</sup>+m<sup>2</sup></i>, and 1 point for explaining axis-exchange symmetry of the square.</li><li><b>(c), 3:</b> 1 point for naming two independent degenerate shapes, 1 point for noting that their sum and difference or another independent pair are also valid, and 1 point for recognizing arbitrary normalization within the two-dimensional subspace.</li><li><b>(d), 3:</b> 1 point for noting that unequal side lengths break exchange symmetry, 1 point for predicting frequency splitting of the formerly degenerate pair, and 1 point for explaining that the selected patterns align with the distorted rectangle.</li></ul><p><b>Acceptable alternatives.</b> Any two linearly independent combinations earn credit. Normalization and global sign are arbitrary.</p><p><b>Common errors.</b> Common errors are calling degenerate shapes identical, claiming all three frequencies match, treating a sum of degenerate modes as multifrequency motion, or saying asymmetry cannot lift degeneracy.</p>"
 },
 "FRQ-11": {
  "page": 26,
  "why": "<p><b>(a)</b> In the rectangular frequency formula, <span class=\"fl-inline\">1/b=2/a</span>. Factor out the common frequency <span class=\"fl-inline\">c/(2a)=75\\,\\mathrm{Hz}</span>,</p><span class=\"fl-display\">f_{nm}=75\\sqrt{n^2+4m^2}\\,\\mathrm{Hz}.</span><p>Hence <span class=\"fl-inline\">f_{11}=75\\sqrt5\\,\\mathrm{Hz}\\simeq167.7\\,\\mathrm{Hz}</span>.</p><p><b>(b)</b> Increasing the index along the long side gives</p><span class=\"fl-display\">f_{21}=75\\sqrt{4+4}\\,\\mathrm{Hz}\\simeq212.1\\,\\mathrm{Hz}.</span><p>Increasing it along the short side gives</p><span class=\"fl-display\">f_{12}=75\\sqrt{1+16}\\,\\mathrm{Hz}\\simeq309.2\\,\\mathrm{Hz}.</span><p><b>(c)</b> The order is <span class=\"fl-inline\">f_{11}&lt;f_{21}&lt;f_{12}</span>. No pair among these three is degenerate. Doubling the index along the shorter side costs a larger increase in the squared wave number.</p><p><b>(d)</b> The geometry fixes both spatial wave numbers. Increasing <span class=\"fl-inline\">c</span> by <span class=\"fl-inline\">25\\%</span> multiplies every frequency by <span class=\"fl-inline\">1.25</span>, preserving all frequency ratios and mode shapes. The new values are about <span class=\"fl-inline\">209.6</span>, <span class=\"fl-inline\">265.2</span> and <span class=\"fl-inline\">386.5</span> hertz in the same order.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for <i>f<sub>nm</sub>=(c/2)√((n/a)<sup>2</sup>+(m/b)<sup>2</sup>)</i>, 1 point for the <i>(1,1)</i> substitution, and 1 point for <i>f<sub>11</sub>=167.7 Hz</i>.</li><li><b>(b), 3:</b> 1 point for correctly pairing indices with <i>a=0.80 m</i> and <i>b=0.40 m</i>, 1 point for <i>f<sub>21</sub>=212.1 Hz</i>, and 1 point for <i>f<sub>12</sub>=309.2 Hz</i>.</li><li><b>(c), 3:</b> 1 point for the order <i>f<sub>11</sub>&lt;f<sub>21</sub>&lt;f<sub>12</sub></i>, 1 point for observing that no two calculated values match, and 1 point for explaining that a nonsquare rectangle lacks index-swap degeneracy.</li><li><b>(d), 3:</b> 1 point for holding boundary-selected wave numbers fixed, 1 point for using <i>f ∝ c</i>, and 1 point for concluding that every frequency rises by <i>25%</i> while ideal mode shapes and ordering remain unchanged.</li></ul><p><b>Acceptable alternatives.</b> Small numerical differences from rounding earn full credit. An angular-frequency calculation converted at the end is equivalent.</p><p><b>Common errors.</b> Common errors are swapping dimensions inconsistently, omitting squares, forgetting the factor one half in ordinary frequency, or assuming index swaps are degenerate on every rectangle.</p>"
 },
 "FRQ-12": {
  "page": 26,
  "why": "<p><b>(a)</b> Each ideal resonance has <span class=\"fl-inline\">f_j=ck_j/(2\\pi)</span>. For unchanged geometry and boundary conditions the allowed <span class=\"fl-inline\">k_j</span> stay fixed, so</p><span class=\"fl-display\">\\frac{f'_j}{f_j}=\\frac{686}{343}=2.</span><p>For example, a resonance near <span class=\"fl-inline\">500\\,\\mathrm{Hz}</span> moves to about <span class=\"fl-inline\">1000\\,\\mathrm{Hz}</span>.</p><p><b>(b)</b> The vocal folds generate a periodic source with a fundamental frequency and harmonics. The tract acts as a frequency-selective filter. Its resonance frequencies can move without the mechanical source frequency doubling.</p><p><b>(c)</b> For a <span class=\"fl-inline\">100\\,\\mathrm{Hz}</span> source, a resonance near <span class=\"fl-inline\">500\\,\\mathrm{Hz}</span> favors the fifth harmonic. Near <span class=\"fl-inline\">1000\\,\\mathrm{Hz}</span> it favors the tenth. The change in relative harmonic strengths alters the spectral envelope and vowel quality at the same source pitch.</p><p><b>(d)</b> Use a numerical cavity or a recording with a simulated filter for this comparison. Inhaling a different gas can displace oxygen. Real tracts have losses, moving walls, open ends and coupling between source and cavity, so the simple factor of two is an idealized prediction.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for recognizing fixed geometric wave numbers, 1 point for <i>ω=ck</i>, and 1 point for concluding that changing <i>343</i> to <i>686 m s<sup>−1</sup></i> doubles all ideal cavity frequencies.</li><li><b>(b), 3:</b> 1 point for identifying vocal cords as a harmonic-rich source, 1 point for identifying the tract as a resonant filter, and 1 point for explicitly stating that source pitch and cavity resonances are distinct quantities.</li><li><b>(c), 3:</b> 1 point for connecting shifted resonances to different emphasized source harmonics, 1 point for describing the changed spectral envelope, and 1 point for relating that filtering to vowel or voice quality rather than simply faster speech.</li><li><b>(d), 3:</b> 1 point for warning against inhalation or oxygen-displacement hazards, 1 point for a relevant geometric or open-boundary limitation, and 1 point for a relevant loss, temperature, nonuniform-gas, or source-load-coupling limitation.</li></ul><p><b>Acceptable alternatives.</b> A tube-mode analogy is acceptable if source and filter roles remain distinct. The question does not request an actual inhalation experiment.</p><p><b>Common errors.</b> Common errors are saying speech simply occurs twice as fast, equating resonance frequency with vocal-cord pitch, ignoring open-boundary corrections, or recommending unsafe gas exposure.</p>"
 },
 "FRQ-13": {
  "page": 27,
  "why": "<p><b>(a)</b> With <span class=\"fl-inline\">x=Ae^{i\\omega t}</span> and <span class=\"fl-inline\">y=Be^{i\\omega t}</span>, both accelerations contribute a factor <span class=\"fl-inline\">-\\omega^2</span>. Put <span class=\"fl-inline\">g_c=k/m</span> and <span class=\"fl-inline\">D=\\omega_0^2+g_c-\\omega^2</span>. Divide by the common mass and time factor to obtain</p><span class=\"fl-display\">DA-g_cB=0,\\qquad DB-g_cA=0.</span><p><b>(b)</b> A nonzero vector requires zero determinant,</p><span class=\"fl-display\">D^2-g_c^2=(D-g_c)(D+g_c)=0.</span><p>The two positive angular frequencies are therefore</p><span class=\"fl-display\">\\omega_1=\\omega_0,\\qquad\\omega_2=\\sqrt{\\omega_0^2+2k/m}.</span><p><b>(c)</b> Substituting <span class=\"fl-inline\">D=g_c</span> gives <span class=\"fl-inline\">B/A=1</span> for the lower mode. With <span class=\"fl-inline\">D=-g_c</span> the higher mode has <span class=\"fl-inline\">B/A=-1</span>. The homogeneous equations leave the overall size and sign free.</p><p><b>(d)</b> The lower pattern moves both bobs equally and leaves the coupling spring unstretched. In the higher pattern the relative change is <span class=\"fl-inline\">x-y=2x</span>. The spring adds restoring force with no extra bob inertia, raising the frequency.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for replacing each second derivative by <i>-ω<sup>2</sup></i>, 1 point for obtaining <i>(ω<sup>2</sup>-ω<sub>0</sub><sup>2</sup>-k/m)A=-(k/m)B</i>, and 1 point for the corresponding exchanged equation for <i>B</i>.</li><li><b>(b), 3:</b> 1 point for a determinant or symmetry consistency condition, 1 point for <i>ω<sub>1</sub><sup>2</sup>=ω<sub>0</sub><sup>2</sup></i>, and 1 point for <i>ω<sub>2</sub><sup>2</sup>=ω<sub>0</sub> <sup>2</sup>+2k/m</i>.</li><li><b>(c), 3:</b> 1 point for <i>A/B=1</i> at the lower frequency, 1 point for <i>A/B=-1</i> at the higher frequency, and 1 point for noting arbitrary overall scale and sign.</li><li><b>(d), 3:</b> 1 point for noting zero coupling-spring extension in the in-phase mode, 1 point for doubled relative extension in the out-of-phase mode, and 1 point for linking the extra restoring force to the higher frequency.</li></ul><p><b>Acceptable alternatives.</b> A determinant calculation or direct substitution of symmetric and antisymmetric patterns is acceptable. Labels 1 and 2 may be interchanged if frequencies and shapes match.</p><p><b>Common errors.</b> Common errors are using <i>A=0</i> as a mode, forgetting the factor two, claiming coupling raises the symmetric frequency, or trying to determine overall amplitude from homogeneous equations.</p>"
 },
 "FRQ-14": {
  "page": 28,
  "why": "<p><b>(a)</b> Add the definitions to isolate <span class=\"fl-inline\">x</span> and subtract them to isolate <span class=\"fl-inline\">y</span>,</p><span class=\"fl-display\">x=\\frac{q_s+q_a}{\\sqrt2},\\qquad y=\\frac{q_s-q_a}{\\sqrt2}.</span><p><b>(b)</b> Adding the two physical equations cancels the internal forces. Divide by <span class=\"fl-inline\">m\\sqrt2</span> to find</p><span class=\"fl-display\">\\ddot q_s+\\omega_0^2q_s=0.</span><p>Only the original pendulum restoring force acts in this coordinate.</p><p><b>(c)</b> Subtraction gives a spring contribution <span class=\"fl-inline\">-2k(x-y)</span>. Dividing again by <span class=\"fl-inline\">m\\sqrt2</span> yields</p><span class=\"fl-display\">\\ddot q_a+\\left(\\omega_0^2+\\frac{2k}{m}\\right)q_a=0.</span><p><b>(d)</b> In these coordinates the mass matrix is <span class=\"fl-inline\">mI</span> and the stiffness matrix is diagonal,</p><span class=\"fl-display\">K'=\\begin{pmatrix}m\\omega_0^2&amp;0\\\\0&amp;m\\omega_0^2+2k\\end{pmatrix}.</span><p>The off-diagonal entries vanish, so neither normal coordinate drives the other. This change of basis diagonalizes the system.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for adding the normal-coordinate definitions, 1 point for subtracting them, and 1 point for <i>x=(q<sub>s</sub>+q<sub>a</sub>)/√(2)</i>, <i>y=(q<sub>s</sub>-q<sub>a</sub>)/√(2)</i>.</li><li><b>(b), 3:</b> 1 point for adding the original physical equations, 1 point for canceling both coupling contributions, and 1 point for <span class=\"fl-inline\">\\ddot q_s+\\omega_0^2q_s=0</span>.</li><li><b>(c), 3:</b> 1 point for subtracting the physical equations, 1 point for retaining twice the coupling stiffness, and 1 point for <span class=\"fl-inline\">\\ddot q_a+(\\omega_0^2+2k/m)q_a=0</span>.</li><li><b>(d), 3:</b> 1 point for observing that the original <i>x,y</i> equations are coupled, 1 point for observing that each transformed equation contains only one normal coordinate, and 1 point for describing the resulting diagonal mass/stiffness representation.</li></ul><p><b>Acceptable alternatives.</b> Unnormalized sums and differences are acceptable; the square-root normalization merely makes the coordinate rotation orthonormal for equal masses.</p><p><b>Common errors.</b> Common errors are failing to invert consistently, retaining a coupling term in the symmetric equation, assigning the higher frequency to the sum coordinate, or calling a nonlinear product a normal coordinate.</p>"
 },
 "FRQ-15": {
  "page": 28,
  "why": "<p><b>(a)</b> Write <span class=\"fl-inline\">C_j=\\cos(2\\pi f_jt)</span>. Equal contributions to <span class=\"fl-inline\">x</span> and opposite contributions to <span class=\"fl-inline\">y</span> give</p><span class=\"fl-display\">x=\\frac X2(C_1+C_2),\\qquad y=\\frac X2(C_1-C_2).</span><p>At release both cosines are one and their derivatives vanish, giving the specified state.</p><p><b>(b)</b> The splitting is <span class=\"fl-inline\">\\Delta f=0.06\\,\\mathrm{Hz}</span>. The envelope factors are <span class=\"fl-inline\">\\cos(\\pi\\Delta f\\,t)</span> and <span class=\"fl-inline\">\\sin(\\pi\\Delta f\\,t)</span>. A relative modal phase of <span class=\"fl-inline\">\\pi</span> first puts the entire displacement envelope on the second bob at</p><span class=\"fl-display\">t_{\\rm swap}=\\frac{1}{2\\Delta f}=\\frac{25}{3}\\,\\mathrm s\\simeq8.33\\,\\mathrm s.</span><p>This statement concerns the envelope. The first bob's instantaneous velocity need not vanish then.</p><p><b>(c)</b> A <span class=\"fl-inline\">2\\pi</span> phase difference restores the envelope magnitudes at <span class=\"fl-inline\">1/\\Delta f=50/3\\,\\mathrm s\\simeq16.7\\,\\mathrm s</span>. Both mode cosines then equal <span class=\"fl-inline\">-1/2</span>, giving <span class=\"fl-inline\">x=-X/2</span>. An exact state return requires both cycle counts to be integers. With <span class=\"fl-inline\">t</span> in seconds,</p><span class=\"fl-display\">f_1t=t,\\qquad f_2t=\\frac{53t}{50}.</span><p>The smallest positive common return is <b>50 seconds</b>, when the modes have made 50 and 53 cycles.</p><p><b>(d)</b> Each ideal mode conserves energy. Relative phase changes make the two terms cancel in one physical coordinate and reinforce in the other. This exchange is reversible. Damping removes mechanical energy, so even a later phase alignment gives a smaller amplitude.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Combine the symmetric and antisymmetric modes. Give the relative signs and normalization. Verify both initial positions and velocities.</li><li><b>Part (b), 3 points.</b> Calculate the splitting. Set the relative phase to <span class=\"fl-inline\">\\pi</span>. Obtain the first envelope exchange time.</li><li><b>Part (c), 3 points.</b> Find the envelope return. Require both phases to return individually. Obtain the least common period of <span class=\"fl-inline\">50\\,\\mathrm s</span>.</li><li><b>Part (d), 3 points.</b> State conservation of ideal modal energies. Explain the coordinate exchange. Contrast with the declining damped amplitudes.</li></ul><h4>Alternative approach</h4><p>Count complete beats. After one beat the two modes share a residual phase of <span class=\"fl-inline\">4\\pi/3</span> modulo <span class=\"fl-inline\">2\\pi</span>. After three beats that residual is a whole number of cycles, giving the first full return.</p><h4>Common errors</h4><p>Matching the phases to each other restores constructive interference. Restoring the original state also requires matching them to their initial phases. A measured splitting with finite precision would support an approximate beat time without guaranteeing exact recurrence.</p>"
 },
 "FRQ-16": {
  "page": 29,
  "why": "<p><b>(a)</b> A label exchange now swaps different restoring coefficients. For example, if <span class=\"fl-inline\">x=y</span>, the spring exerts no force and the bobs would need to follow different uncoupled frequencies. Neither <span class=\"fl-inline\">(1,1)</span> nor <span class=\"fl-inline\">(1,-1)</span> is an exact normal mode for unequal lengths.</p><p><b>(b)</b> Set <span class=\"fl-inline\">g_c=k/m</span> and <span class=\"fl-inline\">D_j=\\Omega_j^2+g_c</span>. For a common frequency <span class=\"fl-inline\">\\omega</span>, the determinant condition and amplitude ratio are</p><span class=\"fl-display\">(D_1-\\omega^2)(D_2-\\omega^2)-g_c^2=0,</span><span class=\"fl-display\">\\frac BA=\\frac{D_1-\\omega^2}{g_c}.</span><p>The two roots are</p><span class=\"fl-display\">\\omega_\\pm^2=\\frac{D_1+D_2}{2}</span><span class=\"fl-display\">\\quad\\pm\\sqrt{\\left(\\frac{D_1-D_2}{2}\\right)^2+g_c^2}.</span><p><b>(c)</b> If <span class=\"fl-inline\">|D_1-D_2|\\gg g_c</span>, the squared frequencies lie near <span class=\"fl-inline\">D_1,D_2</span>. The smaller component in each mode is of relative order <span class=\"fl-inline\">g_c/|D_1-D_2|</span>. Each mode concentrates on one bob and approaches its uncoupled frequency as the coupling vanishes.</p><p><b>(d)</b> With unequal projection weights, an initial displacement of one bob generally leaves an incomplete envelope transfer. Tune one length and measure both resonances. The square root stays positive, so the two squared frequencies have a minimum gap <span class=\"fl-inline\">2g_c</span> at equal uncoupled frequencies. On either side of that avoided crossing the modes exchange which bob moves more.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for recognizing that unequal lengths break exchange symmetry, 1 point for rejecting exact <i>(1,1)</i> and <i>(1,-1)</i> requirements, and 1 point for predicting unequal component amplitudes in the eigenvectors.</li><li><b>(b), 3:</b> 1 point for writing different diagonal restoring terms in <b><i>K</i></b> <i>-ω<sup>2</sup></i> <b><i>M</i></b>, 1 point for setting the two-by-two determinant to zero, and 1 point for substituting each root to obtain its amplitude ratio.</li><li><b>(c), 3:</b> 1 point for comparing detuning with coupling, 1 point for frequencies approaching the two uncoupled values when detuning dominates, and 1 point for modes localized mostly on separate pendulums.</li><li><b>(d), 3:</b> 1 point for predicting incomplete transfer from an initially localized excitation, 1 point for explaining the unbalanced modal mixture, and 1 point for a valid experimental signature such as avoided crossing or exchange of mode character near resonance.</li></ul><p><b>Acceptable alternatives.</b> A qualitative two-by-two matrix discussion is sufficient; an exact formula is not required. Electrical or mass-spring analogies earn credit.</p><p><b>Common errors.</b> Common errors are retaining <i>A=± B</i> without symmetry, saying modes disappear, predicting complete transfer for arbitrarily large detuning, or treating coupling as damping.</p>"
 },
 "FRQ-17": {
  "page": 30,
  "why": "<p><b>(a)</b> Seek a motion with one common time dependence, <span class=\"fl-inline\">\\mathbf x=\\mathbf a e^{i\\omega t}</span>. Its second derivative is <span class=\"fl-inline\">-\\omega^2\\mathbf x</span>. Cancel the nonzero exponential to obtain</p><span class=\"fl-display\">(K-\\omega^2M)\\mathbf a=0.</span><p><b>(b)</b> A physical mode requires <span class=\"fl-inline\">\\mathbf a\\ne0</span>. An invertible matrix would force the zero vector. Nontrivial solutions therefore occur precisely when</p><span class=\"fl-display\">\\det(K-\\omega^2M)=0.</span><p><b>(c)</b> Put <span class=\"fl-inline\">\\mathbf b=M^{1/2}\\mathbf a</span>. The equivalent ordinary eigenproblem is</p><span class=\"fl-display\">(M^{-1/2}KM^{-1/2})\\mathbf b=\\omega^2\\mathbf b.</span><p>The matrix is real symmetric, so it has <span class=\"fl-inline\">N</span> independent eigenvectors, including multiplicities. Transforming them back gives a basis for both the initial displacement and velocity. Several independent shapes can have the same eigenvalue.</p><p><b>(d)</b> For a modal coordinate <span class=\"fl-inline\">q</span>, write <span class=\"fl-inline\">\\lambda=\\omega^2</span> so <span class=\"fl-inline\">\\ddot q+\\lambda q=0</span>. If <span class=\"fl-inline\">\\lambda=0</span>, then <span class=\"fl-inline\">q=A+Bt</span>, as for a free translation. If <span class=\"fl-inline\">\\lambda=-s^2&lt;0</span>, then</p><span class=\"fl-display\">q=Ae^{st}+Be^{-st}.</span><p>The growing branch signals instability. It is a modal direction without stable periodic oscillation.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for the modal trial <span class=\"fl-inline\">\\mathbf x=\\mathbf a e^{i\\omega t}</span>, 1 point for <span class=\"fl-inline\">\\ddot{\\mathbf x}=-\\omega^2\\mathbf x</span>, and 1 point for <span class=\"fl-inline\">(\\mathbf K-\\omega^2\\mathbf M)\\mathbf a=\\mathbf0</span>.</li><li><b>(b), 3:</b> 1 point for requiring a nonzero vector <b><i>a</i></b>, 1 point for recognizing that the coefficient matrix must be singular, and 1 point for <span class=\"fl-inline\">\\det(\\mathbf K-\\omega^2\\mathbf M)=0</span>.</li><li><b>(c), 3:</b> 1 point for connecting dimension <i>N</i> to <i>N</i> generalized eigenvalues or modal directions, 1 point for counting degeneracy correctly, and 1 point for stating that general initial coordinates and velocities expand in this basis under the stated conservative assumptions.</li><li><b>(d), 3:</b> 1 point for interpreting <i>ω<sup>2</sup>=0</i> as a free rigid motion or missing restoring force, 1 point for interpreting <i>ω<sup>2</sup>&lt;0</i> as real exponential behavior, and 1 point for identifying the latter as instability rather than stable vibration.</li></ul><p><b>Acceptable alternatives.</b> Equivalent mass-scaled standard eigenproblems are acceptable. Nuance about constraints or singular mass matrices earns credit when clearly stated.</p><p><b>Common errors.</b> Common errors are using <i>ω</i> instead of <i>ω<sup>2</sup></i> after two derivatives, setting determinant to one, doubling the mode count because time equations are second order, or calling instability an ordinary sinusoidal mode.</p>"
 },
 "FRQ-18": {
  "page": 30,
  "why": "<p><b>(a)</b> Multiply the equation for <span class=\"fl-inline\">r</span> by <span class=\"fl-inline\">\\mathbf a_s^T</span>. Transpose the equation for <span class=\"fl-inline\">s</span> and multiply it on the right by <span class=\"fl-inline\">\\mathbf a_r</span>. Symmetry gives the same left side <span class=\"fl-inline\">\\mathbf a_s^TK\\mathbf a_r</span>. Subtracting gives</p><span class=\"fl-display\">(\\omega_r^2-\\omega_s^2)\\mathbf a_s^TM\\mathbf a_r=0.</span><p>For different squared frequencies this forces <span class=\"fl-inline\">\\mathbf a_s^TM\\mathbf a_r=0</span>.</p><p><b>(b)</b> The eigenproblem is homogeneous. Rescaling a vector by a nonzero number preserves its eigenvalue and divides its coefficient by the same number for fixed motion. Unit modal mass is obtained with</p><span class=\"fl-display\">\\widehat{\\mathbf a}_n=\\frac{\\mathbf a_n}{\\sqrt{\\mathbf a_n^TM\\mathbf a_n}}.</span><p>Unit Euclidean length or unit largest component also fixes the scale.</p><p><b>(c)</b> Choose the vectors orthonormal in the mass inner product. Expand <span class=\"fl-inline\">\\mathbf x_0=\\sum_n q_n(0)\\mathbf a_n</span>. Multiplying by <span class=\"fl-inline\">\\mathbf a_j^TM</span> selects one term,</p><span class=\"fl-display\">q_j(0)=\\mathbf a_j^TM\\mathbf x_0,\\qquad</span><span class=\"fl-display\">\\dot q_j(0)=\\mathbf a_j^TM\\mathbf v_0.</span><p>The second relation projects the initial velocity in the same way.</p><p><b>(d)</b> For repeated eigenvalues the subtraction gives zero regardless of the inner product. Choose an orthonormal basis within the degenerate subspace using the same mass weighting. Another such basis changes the coefficients but preserves their combined motion. A small asymmetry can split the frequencies and select particular mode shapes.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for cross-left-multiplying the two eigenvalue equations, 1 point for using symmetry of <b><i>K</i></b> and <b><i>M</i></b> and subtracting, and 1 point for <i>(ω<sub>r</sub><sup>2</sup>-ω<sub>s</sub><sup>2</sup>)</i> <b><i>a</i></b><i><sub>s</sub><sup>T</sup></i> <b><i>M</i></b> <b><i>a</i></b><i><sub>r</sub>=0</i>, hence mass orthogonality for distinct frequencies.</li><li><b>(b), 3:</b> 1 point for noting the homogeneous eigenvector's arbitrary nonzero scale, 1 point for naming a valid convention such as unit modal mass, and 1 point for explaining that physical modal coefficients change inversely with the chosen normalization.</li><li><b>(c), 3:</b> 1 point for assuming or stating <b><i>a</i></b><i><sub>n</sub><sup>T</sup></i> <b><i>M</i></b> <b><i>a</i></b><i><sub>n</sub>=1</i>, 1 point for the projection <i>q<sub>n</sub>(0)=</i> <b><i>a</i></b><i><sub>n</sub><sup>T</sup></i> <b><i>M</i></b> <b><i>x</i></b><i><sub>0</sub></i>, and 1 point for an analogous velocity projection or reconstruction statement.</li><li><b>(d), 3:</b> 1 point for observing that equal frequencies make the subtraction proof inconclusive, 1 point for choosing an orthogonal basis inside the degenerate subspace, and 1 point for explaining that asymmetry can select and split particular combinations.</li></ul><p><b>Acceptable alternatives.</b> An ordinary dot-product proof is acceptable for <b><i>M</i></b> proportional to identity. Projection formulas may be expressed through a matrix inverse for unnormalized modes.</p><p><b>Common errors.</b> Common errors are claiming all eigenvectors are unique, using ordinary orthogonality with unequal masses without qualification, or assuming degenerate vectors cannot be orthogonalized.</p>"
 },
 "FRQ-19": {
  "page": 31,
  "why": "<p><b>(a)</b> Use a mounted low-tension string, a tension sensor, a small transverse driver and a camera with a calibrated length scale. Guard moving parts. Measure the linear density separately. At fixed length and density, sweep frequency at small amplitude for several measured tensions. Keep the driver away from the nodes of the modes to be tested.</p><p><b>(b)</b> Record response amplitude versus drive frequency and fit the first four peaks. Use a video of each pattern to find persistent minima of the displacement amplitude. For mode <span class=\"fl-inline\">n</span>, the expected nodes are</p><span class=\"fl-display\">x_j=jL/n,\\qquad j=0,1,\\ldots,n.</span><p>Count loops to assign <span class=\"fl-inline\">n</span> independently. For <span class=\"fl-inline\">L=1.20\\,\\mathrm m</span> the fourth mode should have interior nodes at <span class=\"fl-inline\">0.30</span>, <span class=\"fl-inline\">0.60</span> and <span class=\"fl-inline\">0.90</span> metres.</p><p><b>(c)</b> At one tension test whether <span class=\"fl-inline\">f_n/n</span> is constant. At fixed mode number plot <span class=\"fl-inline\">f_n^2</span> against <span class=\"fl-inline\">T</span>. From the string model,</p><span class=\"fl-display\">f_n^2=\\frac{n^2}{4L^2\\mu}T.</span><p>Compare the fitted slope with this prediction and the intercept with zero. The independent check <span class=\"fl-inline\">2Lf_1=\\sqrt{T/\\mu}</span> compares two estimates of speed.</p><p><b>(d)</b> Repeat both sweep directions and estimate uncertainties from peak fits, the camera scale, length, tension and linear density. Compare residuals with those uncertainties. Systematic high-mode shifts may indicate bending stiffness. Frequency changes with amplitude suggest nonlinearity, while broad resonances suggest damping. Check endpoint compliance and driver loading before attributing deviations to the string.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for a securely mounted low-tension string with calibrated tension and density, 1 point for a small controlled shaker plus camera or stroboscope, and 1 point for independently varying drive frequency and tension while holding length and density fixed.</li><li><b>(b), 3:</b> 1 point for locating resonance peaks from response amplitude, 1 point for imaging stationary nodes and comparing with <i>jL/n</i>, and 1 point for assigning each of the first four modes from both frequency and loop count.</li><li><b>(c), 3:</b> 1 point for testing <i>f<sub>n</sub>/n</i> constancy, 1 point for testing <i>f<sub>n</sub> ∝ √(T)</i>, and 1 point for a numerical cross-check such as <i>2Lf<sub>1</sub>=√(T/μ)</i>.</li><li><b>(d), 3:</b> 1 point for identifying quantitative uncertainties in effective length, tension, density, drive, or imaging, 1 point for a convergence or repeatability control, and 1 point for a breakdown sign such as high-mode stiffness shifts, amplitude dependence, broad asymmetric peaks, or endpoint compliance.</li></ul><p><b>Acceptable alternatives.</b> A safe acoustic tube or numerical finite-difference experiment is acceptable if it tests boundaries, shapes, and scaling with comparable controls.</p><p><b>Common errors.</b> Common errors are identifying modes from frequency alone, varying multiple parameters without controls, driving at unsafe amplitude, treating resonance width as measurement failure only, or claiming any deviation falsifies wave physics.</p>"
 },
 "FRQ-20": {
  "page": 32,
  "why": "<p><b>(a)</b> The eigenfunctions play the role of spatial mode shapes. Each term has a single time factor with angular frequency <span class=\"fl-inline\">E_j/\\hbar</span>, and the complex coefficient <span class=\"fl-inline\">c_j</span> sets its initial weight and phase.</p><p><b>(b)</b> Define <span class=\"fl-inline\">\\Delta E=E_2-E_1</span>. Relative to the first time factor the second is</p><span class=\"fl-display\">\\frac{e^{-iE_2t/\\hbar}}{e^{-iE_1t/\\hbar}}=e^{-i\\Delta E\\,t/\\hbar}.</span><p>The signed phase rate in this order is <span class=\"fl-inline\">-\\Delta E/\\hbar</span>. In the density the cross term is</p><span class=\"fl-display\">2\\operatorname{Re}\\!\\left[c_1^*c_2\\phi_1^*\\phi_2e^{-i\\Delta E\\,t/\\hbar}\\right].</span><p>It can oscillate at angular frequency <span class=\"fl-inline\">|\\Delta E|/\\hbar</span> where the amplitudes overlap.</p><p><b>(c)</b> With one term the phase cancels from the absolute square. A normalized eigenstate has time-independent position density <span class=\"fl-inline\">|\\phi_j|^2</span> and stationary measurement probabilities for time-independent observables.</p><p><b>(d)</b> A string coordinate is a measurable displacement. A complex wavefunction gives probability amplitudes, whose relative phase can affect outcome probabilities. The modal analogy describes the linear evolution. It does not prescribe a classical trajectory for a measured particle.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for identifying <i>φ<sub>n</sub></i> as the analogue of a classical mode shape, 1 point for identifying <i>E<sub>n</sub>/</i>ℏ as its phase angular frequency, and 1 point for describing <i>c<sub>n</sub></i> as the complex superposition coefficient.</li><li><b>(b), 3:</b> 1 point for subtracting the two phase exponents, 1 point for the signed rate <i>(E<sub>2</sub>-E<sub>1</sub>)/</i>ℏ up to convention, and 1 point for noting that interference observables can vary at the magnitude of this difference rate.</li><li><b>(c), 3:</b> 1 point for setting one coefficient to zero, 1 point for recognizing that the remaining eigenstate acquires only a global time phase, and 1 point for concluding that its probability density is stationary for the time-independent system.</li><li><b>(d), 3:</b> 1 point for distinguishing probability amplitude from mechanical displacement, 1 point for rejecting literal hidden classical mode trajectories, and 1 point for a valid quantum-specific qualification involving measurement, probabilities, or nonclassical observables.</li></ul><p><b>Acceptable alternatives.</b> Sign conventions in the exponential may reverse phase direction but not the magnitude of the relative rate. More advanced discussion of degeneracy is welcome.</p><p><b>Common errors.</b> Common errors are using an energy sum, multiplying rather than dividing by ℏ, claiming global phase changes probability density, or treating <i>|c<sub>n</sub>|</i> as a classical displacement without qualification.</p>"
 },
 "Extension": {
  "page": 32,
  "why": "<p><b>Prompt A.</b> At a clamp the total displacement must vanish for all times. With incident amplitude <span class=\"fl-inline\">A_i</span> and reflected amplitude <span class=\"fl-inline\">A_r</span> at the support,</p><span class=\"fl-display\">A_i+A_r=0,\\qquad A_r/A_i=-1.</span><p>The displacement inverts, a phase shift of <span class=\"fl-inline\">\\pi</span> for a sinusoid. The immovable support does no work, and the ideal reflected wave carries the incident energy back down the string.</p><p><b>Prompt B.</b> A fixed string selects <span class=\"fl-inline\">k_n=n\\pi/L</span>. With constant speed <span class=\"fl-inline\">c</span>, its frequencies are <span class=\"fl-inline\">f_n=nc/(2L)</span>. A fixed square membrane of side <span class=\"fl-inline\">a</span> instead selects two indices,</p><span class=\"fl-display\">f_{nm}=\\frac{c}{2a}\\sqrt{n^2+m^2}.</span><p>Since <span class=\"fl-inline\">f_{12}/f_{11}=\\sqrt{5/2}</span> is not an integer, confinement alone does not guarantee a harmonic series.</p><p><b>Prompt C.</b> For two equal bobs of mass <span class=\"fl-inline\">m</span>, coupling spring stiffness <span class=\"fl-inline\">k</span> and uncoupled angular frequency <span class=\"fl-inline\">\\omega_0</span>, the spring force on the first is <span class=\"fl-inline\">-k(x-y)</span>. In phase, <span class=\"fl-inline\">x=y</span> and this term vanishes. In opposite motion, <span class=\"fl-inline\">x=-y</span> and it becomes <span class=\"fl-inline\">-2kx</span>. Thus</p><span class=\"fl-display\">\\omega_s=\\omega_0,\\qquad\\omega_a=\\sqrt{\\omega_0^2+2k/m}.</span><p>Only the antisymmetric frequency increases.</p><p><b>Prompt D.</b> At release the initial displacement <span class=\"fl-inline\">(X,0)</span> can be written as</p><span class=\"fl-display\">(X,0)=\\frac X2(1,1)+\\frac X2(1,-1).</span><p>With both bobs initially at rest the first coordinate then follows</p><span class=\"fl-display\">x(t)=\\tfrac X2[\\cos(\\omega_st)+\\cos(\\omega_at)].</span><p>It contains two frequencies. Each independent normal coordinate of this stable linear system oscillates at its own frequency. Superposing them with weights fixed by the initial data gives the observed motion.</p>",
  "review": "<ul><li><b>Prompt A:</b> A complete response imposes zero fixed-end displacement, includes reflected displacement inversion or a <i>π</i> phase shift, and keeps reflected energy positive.</li><li><b>Prompt B:</b> A complete response ties the string's harmonic ladder to equally spaced wave numbers plus linear dispersion, then contrasts it with the membrane's two-index square-root spectrum.</li><li><b>Prompt C:</b> A complete response states that the in-phase spring is unstretched and stays at <i>ω<sub>0</sub></i>, whereas only the out-of-phase mode gains the <i>2k/m</i> contribution to frequency squared.</li><li><b>Prompt D:</b> A complete response distinguishes one-frequency modal motion from a general multifrequency superposition and states decomposition into independent linear modes as the chapter-wide principle.</li></ul><p><b>Acceptable alternatives.</b> Well-labeled boundary, nodal, or eigenvector diagrams may replace some prose. Any additional correct counterexample to universal harmonic spacing earns credit.</p><p><b>Common errors.</b> Common errors are merely labeling statements false, confusing reflected sign with energy direction, asserting membranes have no modes, or saying superposition makes frequencies interact in an ideal linear system.</p>"
 }
});
