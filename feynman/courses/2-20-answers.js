Feynman.add('2-20', 'answers', {
 "MCQ-01": {
  "answer": "D",
  "page": 5,
  "why": "<p>In the region of interest set <span class=\"fl-inline\">\\rho=0</span> and <span class=\"fl-inline\">\\mathbf j=\\mathbf0</span>. The curl laws still allow changing fields. For instance, a pulse launched earlier can cross the region after its source has switched off. Its history enters through the initial or boundary data.</p>",
  "other": {
   "A": "<p>A wave can have nonzero curls of both fields even where the charge and current vanish. The time derivatives couple those two curls.</p>",
   "B": "<p>Energy can enter or leave through a boundary. With no current doing work, the change in field energy is exactly the negative of the outward electromagnetic flux.</p>",
   "C": "<p>A pulse produced elsewhere can enter source-free space. Excluding incoming waves would impose an extra boundary condition.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 5,
  "why": "<p>With <span class=\"fl-inline\">\\mathbf j=0</span>, the magnetic curl law in vacuum becomes</p><span class=\"fl-display\">\\nabla\\times\\mathbf B=\\mu_0\\epsilon_0\\partial_t\\mathbf E</span><span class=\"fl-display\">=c^{-2}\\partial_t\\mathbf E.</span><p>The displacement term remains. Dropping it would remove the coupling that sustains a moving wave.</p>",
  "other": {
   "A": "<p>This drops the displacement current. A changing electric field can give a magnetic curl even in empty space.</p>",
   "B": "<p>Faraday's law has a minus sign. This sign would give the wrong relative orientation of the fields in a traveling wave.</p>",
   "C": "<p>The magnetic curl has the positive displacement term. With the negative sign in Faraday's law, that positive sign is needed for a propagating wave equation.</p>"
  }
 },
 "MCQ-03": {
  "answer": "D",
  "page": 6,
  "why": "<p>Faraday's law already contains one curl. Applying a second curl produces</p><span class=\"fl-display\">\\nabla\\times(\\nabla\\times\\mathbf E)</span><span class=\"fl-display\">=\\nabla(\\nabla\\cdot\\mathbf E)-\\nabla^2\\mathbf E.</span><p>In vacuum without charge the first term on the right vanishes. The minus sign in front of the Laplacian then cancels the minus sign in Faraday's law.</p>",
  "other": {
   "A": "<p>Try a gradient field with a spatially varying divergence. Its curl vanishes, while the two terms here generally add instead of canceling.</p>",
   "B": "<p>This holds if the gradient of the divergence vanishes. An arbitrary field can have nonuniform charge density, so that term must first be retained.</p>",
   "C": "<p>For <span class=\"fl-inline\">\\mathbf E=x^2\\hat{\\mathbf y}</span>, the first curl is <span class=\"fl-inline\">2x\\hat{\\mathbf z}</span> and the second is <span class=\"fl-inline\">-2\\hat{\\mathbf y}</span>. This order would give <span class=\"fl-inline\">+2\\hat{\\mathbf y}</span>.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 6,
  "why": "<p>Consider <span class=\"fl-inline\">\\mathbf E=\\hat{\\mathbf x}F(x-ct)</span> for a smooth nonconstant <span class=\"fl-inline\">F</span>. Every component solves the wave equation, yet <span class=\"fl-inline\">\\nabla\\cdot\\mathbf E=F'(x-ct)</span> violates vacuum Gauss's law somewhere. A candidate field pair must satisfy both first-order curl relations as well as both divergence conditions.</p>",
  "other": {
   "A": "<p>A smooth traveling pulse can satisfy Maxwell's equations with a matching magnetic field. Sinusoidal components are a way to represent the pulse, with no need to restrict it to one frequency.</p>",
   "C": "<p>Their units differ. Even a single vacuum plane wave has <span class=\"fl-inline\">E=cB</span> and the total fields in a superposition need not have that ratio.</p>",
   "D": "<p>Both <span class=\"fl-inline\">f(x-ct)</span> and <span class=\"fl-inline\">g(x+ct)</span> solve that equation. The missing information includes which magnetic sign accompanies each electric profile.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 7,
  "why": "<p>With no <span class=\"fl-inline\">y</span> or <span class=\"fl-inline\">z</span> dependence, the divergence and longitudinal magnetic curl relations reduce to</p><span class=\"fl-display\">\\partial_x E_x=0,\\qquad \\partial_t E_x=c^2(\\nabla\\times\\mathbf B)_x=0.</span><p>Both derivatives vanish. Any longitudinal electric field is a constant background. The oscillating wave is transverse.</p>",
  "other": {
   "A": "<p>A nonconstant longitudinal profile generally has <span class=\"fl-inline\">\\partial_xE_x\\ne0</span>. With no transverse variation to cancel it, the charge-free divergence condition fails.</p>",
   "C": "<p>With dependence only on <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">t</span>, the <span class=\"fl-inline\">x</span> component of <span class=\"fl-inline\">\\nabla\\times\\mathbf B</span> vanishes. The Ampère–Maxwell law then requires <span class=\"fl-inline\">\\partial_t E_x=0</span>.</p>",
   "D": "<p>The field-ratio rule belongs to the transverse traveling wave. Constant longitudinal background fields can be specified independently of each other.</p>"
  }
 },
 "MCQ-06": {
  "answer": "B",
  "page": 7,
  "why": "<p>Use the right-handed coordinate axes. For a single vacuum wave traveling along <span class=\"fl-inline\">+x</span>,</p><span class=\"fl-display\">\\mathbf B=\\frac{1}{c}\\hat{\\mathbf x}\\times(E_y\\hat{\\mathbf y})</span><span class=\"fl-display\">=\\frac{E_y}{c}\\hat{\\mathbf z}.</span><p>The magnetic component reverses when <span class=\"fl-inline\">E_y</span> changes sign. Their cross product always sends energy along <span class=\"fl-inline\">+x</span> when the fields are nonzero.</p>",
  "other": {
   "A": "<p>This sign makes <span class=\"fl-inline\">\\mathbf E\\times\\mathbf B</span> point along <span class=\"fl-inline\">-x</span>. It belongs to a wave traveling in the opposite direction.</p>",
   "C": "<p>The proposed magnetic component is longitudinal. If it varied with the traveling profile it would give a nonzero magnetic divergence.</p>",
   "D": "<p>Parallel electric and magnetic fields would have a zero cross product. The curl of the varying <span class=\"fl-inline\">y</span> component of the electric field requires a magnetic component along <span class=\"fl-inline\">z</span>.</p>"
  }
 },
 "MCQ-07": {
  "answer": "B",
  "page": 8,
  "why": "<p>Follow a fixed argument <span class=\"fl-inline\">\\xi_0</span> of the profile, so <span class=\"fl-inline\">x-ct=\\xi_0</span>. Its position satisfies</p><span class=\"fl-display\">x(t)=\\xi_0+ct.</span><p>The crest at <span class=\"fl-inline\">\\xi_0=-a</span> travels toward increasing <span class=\"fl-inline\">x</span> at speed <span class=\"fl-inline\">c</span> without stretching the profile.</p><span class=\"fl-display\">x(t)=-a+ct,\\qquad x(2a/c)=-a+2a=+a.</span><p>The crest crosses the origin halfway through this interval.</p>",
  "other": {
   "A": "<p>This moves the crest a distance <span class=\"fl-inline\">2a</span> toward decreasing <span class=\"fl-inline\">x</span>. Holding <span class=\"fl-inline\">x-ct</span> fixed requires <span class=\"fl-inline\">x</span> to increase with <span class=\"fl-inline\">t</span>.</p>",
   "C": "<p>A fixed value of the argument identifies a feature of the wave. At fixed position the argument changes by <span class=\"fl-inline\">-2a</span> during the stated interval.</p>",
   "D": "<p>The distance traveled is <span class=\"fl-inline\">2a</span>, but the starting point was <span class=\"fl-inline\">-a</span>. Add the signed initial position to that displacement.</p>"
  }
 },
 "MCQ-08": {
  "answer": "A",
  "page": 8,
  "why": "<p>At the origin at time zero the peak has argument zero. Holding that argument fixed gives <span class=\"fl-inline\">x+ct=0</span>, or <span class=\"fl-inline\">x=-ct</span>. The peak travels in the negative <span class=\"fl-inline\">x</span> direction. Setting <span class=\"fl-inline\">x=d</span> gives <span class=\"fl-inline\">t=-d/c</span>, one transit time <b>before</b> the origin records it.</p>",
  "other": {
   "B": "<p>A positive delay at the right-hand detector describes a right-moving pulse. Here the peak reaches the right-hand detector first.</p>",
   "C": "<p>At that instant the two detectors sample arguments separated by <span class=\"fl-inline\">d</span>. They cannot both see the same unique peak.</p>",
   "D": "<p>That magnitude would represent a trip over twice the detector separation. Only the one-way delay over <span class=\"fl-inline\">d</span> enters here.</p>"
  }
 },
 "MCQ-09": {
  "answer": "C",
  "page": 9,
  "why": "<p>Use the coordinates <span class=\"fl-inline\">u=x-ct</span> and <span class=\"fl-inline\">v=x+ct</span>. The one-dimensional wave equation becomes <span class=\"fl-inline\">4\\partial_u\\partial_v\\psi=0</span>. Integrate first in <span class=\"fl-inline\">v</span> and then in <span class=\"fl-inline\">u</span> to obtain</p><span class=\"fl-display\">\\psi(x,t)=f(x-ct)+g(x+ct).</span><p>Two independent functions allow the initial displacement and initial velocity to be specified.</p>",
  "other": {
   "A": "<p>This requires <span class=\"fl-inline\">g''(t)=c^2 f''(x)</span> for every <span class=\"fl-inline\">x,t</span>. Both sides would have to be the same constant, excluding almost all pulse shapes.</p>",
   "B": "<p>A single right-moving function forces <span class=\"fl-inline\">\\partial_t\\psi=-c\\partial_x\\psi</span> initially. Independent initial velocity data require a second function.</p>",
   "D": "<p>A product has a mixed derivative <span class=\"fl-inline\">f'g'</span> in the characteristic coordinates. That derivative need not vanish, so generic products fail the linear equation.</p>"
  }
 },
 "MCQ-10": {
  "answer": "A",
  "page": 9,
  "why": "<p>The cosine addition formula gives</p><span class=\"fl-display\">2\\cos(kx)\\cos(\\omega t)</span><span class=\"fl-display\">=\\cos(kx-\\omega t)+\\cos(kx+\\omega t).</span><p>With <span class=\"fl-inline\">\\omega=ck</span>, the first term travels right and the second left. Their sum has fixed nodes wherever <span class=\"fl-inline\">\\cos(kx)=0</span>. Each term solves the linear equation, so their sum does too.</p>",
  "other": {
   "B": "<p>The nodes occur wherever <span class=\"fl-inline\">\\cos kx=0</span> throughout the cycle. Each traveling contribution moves, but the nodes of their sum stay fixed.</p>",
   "C": "<p>The spatial and temporal second derivatives are <span class=\"fl-inline\">-k^2</span> and <span class=\"fl-inline\">-\\omega^2</span> times the same field. The equation holds instant by instant when <span class=\"fl-inline\">\\omega=ck</span>.</p>",
   "D": "<p>A local oscillation reveals frequency alone. A single forward wave has constant phase along <span class=\"fl-inline\">x-ct=\\mathrm{constant}</span>, whereas the product generally varies on such a path.</p>"
  }
 },
 "MCQ-11": {
  "answer": "A",
  "page": 10,
  "why": "<p>A feature observed at <span class=\"fl-inline\">x&gt;0</span> and time <span class=\"fl-inline\">t</span> left the origin at <span class=\"fl-inline\">t_s</span> satisfying <span class=\"fl-inline\">c(t-t_s)=x</span>. Hence</p><span class=\"fl-display\">t_s=t-\\frac{x}{c}.</span><p>For example, a detector <span class=\"fl-inline\">3\\,\\mathrm m</span> away observes the source about <span class=\"fl-inline\">10\\,\\mathrm{ns}</span> later.</p>",
  "other": {
   "B": "<p>Dividing distance by speed gives a time. To obtain the phase of a sinusoid one could multiply that time difference by an angular frequency.</p>",
   "C": "<p>Signal travel takes <span class=\"fl-inline\">x/c&gt;0</span>. Adding this delay to the observation time would refer to a source event that has yet to happen.</p>",
   "D": "<p>At a distance of one light-second the detector sees the source as it was one second earlier. The two times coincide only in the zero-distance limit.</p>"
  }
 },
 "MCQ-12": {
  "answer": "D",
  "page": 10,
  "why": "<p>For a harmonic vacuum wave, Faraday's law gives <span class=\"fl-inline\">\\mathbf k\\times\\mathbf E=\\omega\\mathbf B</span>. Put <span class=\"fl-inline\">\\mathbf k=(\\omega/c)\\hat{\\mathbf n}</span> and divide by <span class=\"fl-inline\">\\omega</span>,</p><span class=\"fl-display\">\\mathbf B=c^{-1}\\hat{\\mathbf n}\\times\\mathbf E.</span><p>The magnetic field is perpendicular to both vectors. All frequencies traveling in this direction in vacuum share the same relation.</p>",
  "other": {
   "A": "<p>Exchanging the two factors reverses the vector. A wave traveling along <span class=\"fl-inline\">+x</span> with <span class=\"fl-inline\">\\mathbf E</span> along <span class=\"fl-inline\">+y</span> needs <span class=\"fl-inline\">+z</span> for the magnetic direction.</p>",
   "B": "<p>The direction is correct but the SI conversion is reversed. Magnetic field has dimensions of electric field divided by speed.</p>",
   "C": "<p>This reproduces the ratio of magnitudes while making the vectors parallel. The wave needs a magnetic field perpendicular to both <span class=\"fl-inline\">\\mathbf E</span> and the propagation direction.</p>"
  }
 },
 "MCQ-13": {
  "answer": "A",
  "page": 11,
  "why": "<p>Substitute the magnetic field in the ordered cross product. Since <span class=\"fl-inline\">\\hat{\\mathbf n}\\cdot\\mathbf E=0</span>, the triple product simplifies to</p><span class=\"fl-display\">\\mathbf E\\times\\mathbf B</span><span class=\"fl-display\">=\\frac1c\\mathbf E\\times(\\hat{\\mathbf n}\\times\\mathbf E)=\\frac{E^2}{c}\\hat{\\mathbf n}.</span><p>Dividing by <span class=\"fl-inline\">\\mu_0</span> gives the Poynting vector, so energy flows forward even when both fields reverse sign.</p>",
  "other": {
   "B": "<p>The reversed product <span class=\"fl-inline\">\\mathbf B\\times\\mathbf E</span> points backward. In the product requested, both signs change together as a sinusoidal wave passes through a half-cycle.</p>",
   "C": "<p>This describes the magnetic direction. Crossing the two independent directions in the wavefront gives its normal.</p>",
   "D": "<p>The cross product is perpendicular to each factor. A nonzero <span class=\"fl-inline\">\\mathbf E\\times\\mathbf B</span> therefore cannot lie along <span class=\"fl-inline\">\\mathbf E</span>.</p>"
  }
 },
 "MCQ-14": {
  "answer": "A",
  "page": 11,
  "why": "<p>Transversality makes the magnitude of <span class=\"fl-inline\">\\hat{\\mathbf n}\\times\\mathbf E</span> equal to <span class=\"fl-inline\">E</span>. Thus <span class=\"fl-inline\">B_0=E_0/c</span>, or</p><span class=\"fl-display\">E_0=cB_0.</span><p>A magnetic amplitude of <span class=\"fl-inline\">2\\,\\mathrm{\\mu T}</span> means an electric amplitude of about <span class=\"fl-inline\">600\\,\\mathrm{V/m}</span>. The units follow from <span class=\"fl-inline\">1\\,\\mathrm T=1\\,\\mathrm{V\\,s/m^2}</span>.</p>",
  "other": {
   "B": "<p>This would give the rms electric field of a sinusoid. The supplied and requested quantities are both peak amplitudes.</p>",
   "C": "<p>The factor <span class=\"fl-inline\">\\sqrt2</span> would convert an rms magnetic reading of a sinusoid to a peak. The given field is already a peak.</p>",
   "D": "<p>The two equal contributions to energy density do not double the electric amplitude. Faraday's law directly relates the two field amplitudes.</p>"
  }
 },
 "MCQ-15": {
  "answer": "C",
  "page": 12,
  "why": "<p>Substitute a mode <span class=\"fl-inline\">e^{i(\\mathbf k\\cdot\\mathbf r-\\omega t)}</span> into the vacuum wave equation. The Laplacian gives <span class=\"fl-inline\">-|\\mathbf k|^2</span> times the mode and the time derivative twice gives <span class=\"fl-inline\">-\\omega^2</span> times it. For positive angular frequency,</p><span class=\"fl-display\">-|\\mathbf k|^2+\\frac{\\omega^2}{c^2}=0,</span><span class=\"fl-display\">\\omega=c|\\mathbf k|.</span>",
  "other": {
   "A": "<p>Dividing by <span class=\"fl-inline\">2\\pi</span> gives cycles per second. The phase uses an angular frequency in radians per second.</p>",
   "B": "<p>The wave-number magnitude already counts radians per meter. The additional <span class=\"fl-inline\">2\\pi</span> would be needed only if the spatial frequency were specified in cycles per meter.</p>",
   "D": "<p>This has units of area per time. It also predicts a lower frequency when the spatial oscillations become more closely spaced at fixed wave speed.</p>"
  }
 },
 "MCQ-16": {
  "answer": "A",
  "page": 12,
  "why": "<p>Move one wavelength along the wave vector while holding time fixed. The phase then advances by one full turn,</p><span class=\"fl-display\">|\\mathbf k|\\lambda=2\\pi,\\qquad \\lambda=\\frac{2\\pi}{|\\mathbf k|}.</span><p>Doubling the wave number halves the spacing of neighboring crests.</p>",
  "other": {
   "B": "<p>This is the number of cycles per meter. The requested distance per cycle is its reciprocal.</p>",
   "C": "<p>This advances the phase by half a cycle. At that distance a crest has become a trough.</p>",
   "D": "<p>This is the distance for one radian of phase change. A full cycle requires <span class=\"fl-inline\">2\\pi</span> radians.</p>"
  }
 },
 "MCQ-17": {
  "answer": "C",
  "page": 13,
  "why": "<p>At fixed <span class=\"fl-inline\">t</span> and phase <span class=\"fl-inline\">\\phi_0</span>, all positions satisfy <span class=\"fl-inline\">\\mathbf k\\cdot\\mathbf r=\\omega t+\\phi_0</span>. Subtract this equation at two points on the same phase surface,</p><span class=\"fl-display\">\\mathbf k\\cdot(\\mathbf r_2-\\mathbf r_1)=0.</span><p>Every displacement within that surface is perpendicular to the same nonzero wave vector. The surface is a plane.</p>",
  "other": {
   "A": "<p>A sphere has a normal that changes direction with position. The phase gradient of the given mode is the same vector <span class=\"fl-inline\">\\mathbf k</span> everywhere.</p>",
   "B": "<p>Displacing a point along <span class=\"fl-inline\">\\mathbf k</span> changes the phase by <span class=\"fl-inline\">|\\mathbf k|</span> times the displacement. A direction within a phase plane must leave the phase fixed.</p>",
   "D": "<p>Such a line can lie in a phase surface, but a second independent transverse displacement also leaves the phase fixed. The complete set has two dimensions.</p>"
  }
 },
 "MCQ-18": {
  "answer": "A",
  "page": 13,
  "why": "<p>Take a fixed phase <span class=\"fl-inline\">\\mathbf k\\cdot\\mathbf r-\\omega t</span>. Its normal displacement obeys <span class=\"fl-inline\">|\\mathbf k|\\Delta s=\\omega\\Delta t</span>. For <span class=\"fl-inline\">\\omega&gt;0</span>, the normal speed is positive along <span class=\"fl-inline\">\\mathbf k</span>,</p><span class=\"fl-display\">v_{\\rm ph}=\\omega/|\\mathbf k|.</span><p>This is the velocity of a phase plane. The electric vector may oscillate along either transverse axis.</p>",
  "other": {
   "B": "<p>The divergence condition places the electric oscillation in the plane perpendicular to <span class=\"fl-inline\">\\mathbf k</span>. Many polarization directions are possible for the same wave vector.</p>",
   "C": "<p>The magnetic oscillation is transverse too. Its direction requires knowledge of the electric polarization as well as the propagation direction.</p>",
   "D": "<p>The phase changes most rapidly along <span class=\"fl-inline\">\\mathbf k</span>. Directions of unchanged phase lie in the transverse plane.</p>"
  }
 },
 "MCQ-19": {
  "answer": "D",
  "page": 14,
  "why": "<p>Resolve the electric amplitude along the wave vector and two perpendicular axes. The source-free equation <span class=\"fl-inline\">\\mathbf k\\cdot\\mathbf E_0=0</span> removes the parallel component. For example, if <span class=\"fl-inline\">\\mathbf k</span> points along <span class=\"fl-inline\">z</span>, one may choose <span class=\"fl-inline\">E_x,E_y</span> independently and then infer <span class=\"fl-inline\">\\mathbf B</span> from Faraday's law.</p>",
  "other": {
   "A": "<p>The three Cartesian entries must satisfy one linear constraint, <span class=\"fl-inline\">\\mathbf k\\cdot\\mathbf E_0=0</span>. Choosing two transverse components fixes the full vector.</p>",
   "B": "<p>A longitudinal electric oscillation would have nonzero divergence for this nonzero wave number. It violates the source-free Gauss law.</p>",
   "C": "<p>Once <span class=\"fl-inline\">\\mathbf k</span>, <span class=\"fl-inline\">\\omega</span> and the transverse electric amplitude are specified, <span class=\"fl-inline\">\\mathbf B_0=\\mathbf k\\times\\mathbf E_0/\\omega</span>. The magnetic entries are tied to the electric ones.</p>"
  }
 },
 "MCQ-20": {
  "answer": "C",
  "page": 15,
  "why": "<p>Suppose the transverse components are <span class=\"fl-inline\">E_x=a\\cos\\theta</span> and <span class=\"fl-inline\">E_y=b\\cos\\theta</span>. Then</p><span class=\"fl-display\">\\mathbf E=(a\\hat{\\mathbf x}+b\\hat{\\mathbf y})\\cos\\theta.</span><p>The vector changes length and sign along a fixed line. A phase difference of <span class=\"fl-inline\">\\pi</span> just replaces <span class=\"fl-inline\">b</span> with <span class=\"fl-inline\">-b</span>, giving another line.</p>",
  "other": {
   "A": "<p>At an instant when the first component vanishes, a component offset by <span class=\"fl-inline\">60^\\circ</span> can remain nonzero. Their changing ratio gives an ellipse.</p>",
   "B": "<p>Equal amplitudes in quadrature give a rotating vector of constant length. That is the circular case.</p>",
   "D": "<p>A quarter-cycle lag makes each component reach its maximum when the other is zero. With unequal peaks the tip traces an ellipse with unequal semiaxes.</p>"
  }
 },
 "MCQ-21": {
  "answer": "C",
  "page": 15,
  "why": "<p>Let <span class=\"fl-inline\">E_x=A\\cos\\theta</span> and <span class=\"fl-inline\">E_y=\\pm A\\sin\\theta</span> with <span class=\"fl-inline\">\\theta</span> changing uniformly in time. The two transverse components have equal amplitudes and are a quarter cycle apart,</p><span class=\"fl-display\">E_x^2+E_y^2=A^2.</span><p>The tip rotates at constant radius. Reversing the sign of the phase delay reverses the sense of rotation.</p>",
  "other": {
   "A": "<p>At a fixed point one linearly oscillating component always lies along the same axis. A circle needs a second independent transverse component.</p>",
   "B": "<p>With the same phase the ratio of the two components stays fixed. For equal amplitudes the tip runs along a diagonal through the origin.</p>",
   "D": "<p>The two intercepts of the tip's path on the transverse axes have different magnitudes. The path is an ellipse with unequal semiaxes.</p>"
  }
 },
 "MCQ-22": {
  "answer": "A",
  "page": 16,
  "why": "<p>One example uses <span class=\"fl-inline\">E_x=a\\cos\\theta</span> and <span class=\"fl-inline\">E_y=b\\sin\\theta</span> with unequal positive amplitudes. Eliminate the phase to obtain</p><span class=\"fl-display\">\\frac{E_x^2}{a^2}+\\frac{E_y^2}{b^2}=1.</span><p>This ellipse has semiaxes <span class=\"fl-inline\">a,b</span>. More general phase offsets can tilt the ellipse. Equal amplitudes in quadrature give a circle and in-phase components give a line.</p>",
  "other": {
   "B": "<p>Their ratio stays <span class=\"fl-inline\">b/a</span> whenever the components are nonzero. The tip moves back and forth along a line.</p>",
   "C": "<p>The squared length is <span class=\"fl-inline\">a^2</span> throughout the cycle, so the semiaxes are equal.</p>",
   "D": "<p>The second frequency is twice the first. Eliminating <span class=\"fl-inline\">\\theta</span> gives <span class=\"fl-inline\">E_y=b[2(E_x/a)^2-1]</span>, a retraced segment of a parabola.</p>"
  }
 },
 "MCQ-23": {
  "answer": "C",
  "page": 16,
  "why": "<p>Take two equal waves polarized along <span class=\"fl-inline\">y</span> traveling in opposite <span class=\"fl-inline\">x</span> directions. For the same electric sign their magnetic components have opposite signs. Adding the fields yields</p><span class=\"fl-display\">E_y=2E_0\\cos(kx)\\cos(\\omega t),</span><span class=\"fl-display\">cB_z=2E_0\\sin(kx)\\sin(\\omega t).</span><p>At <span class=\"fl-inline\">x=0</span> the magnetic field vanishes permanently while the electric field oscillates. Each constituent separately obeys the single-wave amplitude relation.</p>",
  "other": {
   "A": "<p>Both vacuum constituents travel at <span class=\"fl-inline\">c</span>. Their propagation vectors differ in direction, which changes the sign of the magnetic component for a fixed electric direction.</p>",
   "B": "<p>The magnetic fields cancel at the electric antinodes in an ideal equal-amplitude standing wave. At the electric nodes the magnetic field oscillates with maximum amplitude.</p>",
   "D": "<p>The curl equations link changes in time to spatial derivatives. At an electric node the electric field can have a large spatial derivative and drive a changing magnetic field.</p>"
  }
 },
 "MCQ-24": {
  "answer": "B",
  "page": 17,
  "why": "<p>In vacuum the Poynting vector and the signed power through a surface are</p><span class=\"fl-display\">\\mathbf S=\\frac{\\mathbf E\\times\\mathbf B}{\\mu_0},\\qquad P=\\int_S\\mathbf S\\cdot d\\mathbf a.</span><p>For a uniform wave crossing a flat patch of area <span class=\"fl-inline\">A</span> at angle <span class=\"fl-inline\">\\theta</span> to the normal, <span class=\"fl-inline\">P=SA\\cos\\theta</span>. This checks both the direction and the watts-per-square-metre units.</p>",
  "other": {
   "A": "<p>This ordering predicts flow opposite to propagation for a traveling plane wave. For <span class=\"fl-inline\">\\mathbf E</span> along <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">\\mathbf B</span> along <span class=\"fl-inline\">y</span>, the energy goes along <span class=\"fl-inline\">+z</span>.</p>",
   "C": "<p>This gives field momentum density. Multiplication by <span class=\"fl-inline\">c^2</span> gives the energy flux since <span class=\"fl-inline\">\\epsilon_0c^2=1/\\mu_0</span>.</p>",
   "D": "<p>In a traveling plane wave the electric and magnetic vectors are perpendicular. Their dot product is zero even when the wave carries energy.</p>"
  }
 },
 "MCQ-25": {
  "answer": "B",
  "page": 17,
  "why": "<p>Evaluate the magnetic contribution using <span class=\"fl-inline\">B=E/c</span> for this individual wave. Then</p><span class=\"fl-display\">u_B=\\frac{E^2}{2\\mu_0c^2}=\\frac{\\epsilon_0 E^2}{2}=u_E.</span><p>Each contribution supplies half the instantaneous total. At a field zero both densities vanish, so equality still holds even though a numerical ratio there would be undefined.</p>",
  "other": {
   "A": "<p>The two fields are in phase in this traveling wave. The relation <span class=\"fl-inline\">B=E/c</span> makes the energy densities equal even during the rise to a crest.</p>",
   "C": "<p>This can occur at a fixed point in a standing wave. The electric and magnetic crests in one traveling plane wave occur together.</p>",
   "D": "<p>Both polarizations obey <span class=\"fl-inline\">\\mathbf B=\\hat{\\mathbf n}\\times\\mathbf E/c</span> with <span class=\"fl-inline\">\\mathbf E</span> transverse. The same magnitude relation holds at every phase.</p>"
  }
 },
 "MCQ-26": {
  "answer": "C",
  "page": 18,
  "why": "<p>The Laplacian <span class=\"fl-inline\">\\partial_x^2+\\partial_y^2+\\partial_z^2</span> is invariant under a rotation of the axes. The frequency <span class=\"fl-inline\">\\omega=c|\\mathbf k|</span> also depends only on the length of the wave vector. Sources and boundaries can favor a direction even though the vacuum wave equation treats all directions alike.</p>",
  "other": {
   "A": "<p>A plane wave with a single wave vector also solves the equation. Spherical wavefronts are associated with particular source and boundary conditions.</p>",
   "B": "<p>An oscillating electric dipole can radiate strongly across its axis and weakly along it. The source can break the rotational symmetry of the vacuum equations.</p>",
   "D": "<p>For a source-free plane wave <span class=\"fl-inline\">\\mathbf k\\cdot\\mathbf E_0=0</span>. The electric oscillation is transverse to the direction in which phase advances.</p>"
  }
 },
 "MCQ-27": {
  "answer": "D",
  "page": 18,
  "why": "<p>Write <span class=\"fl-inline\">\\mathbf E_0=E_\\parallel\\hat{\\mathbf k}+\\mathbf E_\\perp</span>. The dot product selects only the longitudinal part,</p><span class=\"fl-display\">\\mathbf k\\cdot\\mathbf E_0=|\\mathbf k|E_\\parallel=0.</span><p>At nonzero wave number this removes one component and leaves two possible transverse polarizations.</p>",
  "other": {
   "A": "<p>Multiplying the field by any constant preserves the homogeneous equation. The dot-product condition restricts direction, leaving amplitude free.</p>",
   "B": "<p>For propagation along <span class=\"fl-inline\">z</span>, both <span class=\"fl-inline\">E_x</span> and <span class=\"fl-inline\">E_y</span> can be present and still give zero dot product.</p>",
   "C": "<p>Two transverse components can have a quarter-cycle phase shift and create circular polarization. Both remain perpendicular to the wave vector.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 19,
  "why": "<p>Use the phase <span class=\"fl-inline\">\\mathbf k\\cdot\\mathbf r-\\omega t</span> in complex exponential form. Curl supplies <span class=\"fl-inline\">i\\mathbf k\\times</span> and the time derivative supplies <span class=\"fl-inline\">-i\\omega</span>. Faraday's minus sign then gives</p><span class=\"fl-display\">i\\mathbf k\\times\\mathbf E_0=i\\omega\\mathbf B_0.</span><p>Dividing by <span class=\"fl-inline\">i</span> fixes the magnetic amplitude and the order of the cross product.</p>",
  "other": {
   "A": "<p>Differentiating the exponential in time contributes <span class=\"fl-inline\">-i\\omega</span>. The extra minus sign in Faraday's law reverses that sign before cancellation of <span class=\"fl-inline\">i</span>.</p>",
   "C": "<p>The spatial curl supplies a factor of <span class=\"fl-inline\">i</span> as well. Keeping only one factor would incorrectly shift the wave magnetic field by a quarter cycle.</p>",
   "D": "<p>The wave vector already carries a factor <span class=\"fl-inline\">1/c</span> relative to angular frequency. This equation would give an extra inverse speed when solving for <span class=\"fl-inline\">B_0</span> from <span class=\"fl-inline\">E_0</span>.</p>"
  }
 },
 "MCQ-29": {
  "answer": "B",
  "page": 19,
  "why": "<p>Decompose suitable initial fields in unbounded vacuum into spatial Fourier modes. For each <span class=\"fl-inline\">\\mathbf k\\ne\\mathbf0</span>, keep the two transverse polarizations and evolve their phases at <span class=\"fl-inline\">\\omega=c|\\mathbf k|</span>. The equations are linear, so adding these solutions reconstructs the field evolution.</p>",
  "other": {
   "A": "<p>A single spatial Fourier component extends indefinitely. A localized pulse generally needs many wave vectors, with their phases set by the initial data.</p>",
   "C": "<p>The polarization amplitudes must be transverse, and the magnetic components must match the curl laws. Choosing six independent scalar field components would ignore these restrictions.</p>",
   "D": "<p>Moving a pulse in space changes the relative Fourier phases while retaining the same spectral intensities. Reconstructing its position requires field amplitudes with phase.</p>"
  }
 },
 "MCQ-30": {
  "answer": "A",
  "page": 20,
  "why": "<p>A single Fourier component extends across all space. Localizing a packet requires constructive interference near its center and cancellation outside. In a Gaussian example the amplitude envelope and its Fourier envelope obey</p><span class=\"fl-display\">e^{-x^2/(2a^2)}\\longleftrightarrow e^{-a^2k^2/2}</span><p>up to normalization. Halving the width <span class=\"fl-inline\">a</span> doubles the wave-number width.</p>",
  "other": {
   "B": "<p>A narrower real-space profile requires cancellation over more of space. Substituting <span class=\"fl-inline\">a/2</span> in the Fourier exponent makes the spectrum decay more slowly with <span class=\"fl-inline\">k</span>.</p>",
   "C": "<p>The propagation speed relates each mode's frequency to its wave number. It does not fix the range of wave numbers in the pulse.</p>",
   "D": "<p>The exponent also contains <span class=\"fl-inline\">k^2</span>. Reducing <span class=\"fl-inline\">a^2</span> by four is offset by doubling <span class=\"fl-inline\">|k|</span> at a given amplitude fraction.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 20,
  "why": "<p>Superpose the fields before computing energy. The electric contribution contains a mixed term.</p><span class=\"fl-display\">|\\mathbf E_1+\\mathbf E_2|^2</span><span class=\"fl-display\">=E_1^2+E_2^2+2\\mathbf E_1\\cdot\\mathbf E_2.</span><p>For equal in-phase fields this is four times the square of either electric amplitude. The magnetic amplitudes double in the same way. Their combined Poynting vector is four times the single-wave value.</p><p>For a general fixed phase difference <span class=\"fl-inline\">\\delta</span>, averaging the product over a cycle gives</p><span class=\"fl-display\">I_{\\rm sum}=2I(1+\\cos\\delta).</span><p>This ranges from zero for opposite phases to <span class=\"fl-inline\">4I</span> for equal phases. At a quarter-cycle shift the two intensities add without a mean cross term.</p>",
  "other": {
   "A": "<p>Direct addition of the separate intensities omits the coherent cross term. This value would describe, for example, a uniformly randomized relative phase after averaging.</p>",
   "C": "<p>Superposition adds the two field amplitudes. At zero phase difference the second field reinforces the first, so the intensity cannot stay at its original value.</p>",
   "D": "<p>Cancellation requires a relative phase of <span class=\"fl-inline\">\\pi</span> for equal amplitudes along the same polarization axis. These waves have zero phase difference.</p>"
  }
 },
 "MCQ-32": {
  "answer": "D",
  "page": 21,
  "why": "<p>After the fast oscillations are removed, the mixed term contains <span class=\"fl-inline\">\\cos(\\Delta\\omega\\,t+\\delta)</span>. Let <span class=\"fl-inline\">T</span> be the exposure and include the initial phase in <span class=\"fl-inline\">\\delta</span>. Its average factor is</p><span class=\"fl-display\">\\frac{\\sin(\\Delta\\omega T+\\delta)-\\sin\\delta}{\\Delta\\omega T}.</span><p>For <span class=\"fl-inline\">T=2\\pi n/|\\Delta\\omega|</span> with <span class=\"fl-inline\">n=1,2,\\ldots</span>, the two sines agree for any <span class=\"fl-inline\">\\delta</span>. For a long exposure with a partial final cycle the magnitude is at most <span class=\"fl-inline\">2/(|\\Delta\\omega|T)</span>. Random phase fluctuations can also wash out the interference.</p>",
  "other": {
   "A": "<p>The relative phase is then nearly constant throughout the exposure. The detector retains a contribution that depends on the starting phase.</p>",
   "B": "<p>One half-period can cover a positive lobe of a cosine. For example, the integral from <span class=\"fl-inline\">-\\pi/2</span> to <span class=\"fl-inline\">\\pi/2</span> is two, so cancellation is not guaranteed.</p>",
   "C": "<p>Equal amplitudes maximize the possible fringe visibility. They do not force the phase-dependent mean to vanish.</p>"
  }
 },
 "MCQ-33": {
  "answer": "A",
  "page": 21,
  "why": "<p>In a linear medium the total fields at one point are the sums of all component fields. A tuned receiver can separate stations by frequency. Rotating or aiming its antenna can also select a polarization or propagation direction without removing the other waves.</p>",
  "other": {
   "B": "<p>In a linear medium both fields remain present together. A large signal can overload receiver electronics without removing the weaker wave from the room.</p>",
   "C": "<p>At a fixed antenna the measured voltage can contain both frequencies at once. Frequency separation occurs when the receiver filters the time signal.</p>",
   "D": "<p>A polarization-sensitive antenna can help discriminate signals. Two stations with identical polarization can still be separated by their frequencies.</p>"
  }
 },
 "MCQ-34": {
  "answer": "C",
  "page": 22,
  "why": "<p>A short straight receiving dipole samples the component along its sensitive axis <span class=\"fl-inline\">\\hat{\\mathbf a}</span>. For a linearly polarized incident wave,</p><span class=\"fl-display\">V_{\\rm rec}\\propto\\hat{\\mathbf a}\\cdot\\mathbf E=E\\cos\\theta.</span><p>At <span class=\"fl-inline\">60^\\circ</span> the voltage amplitude is halved. For the same load the received power is one quarter of its aligned value. An ideal perpendicular dipole gives a null.</p>",
  "other": {
   "A": "<p>This is the fraction of the original voltage amplitude, <span class=\"fl-inline\">\\cos60^\\circ</span>. Power into the same load depends on the square of the voltage.</p>",
   "B": "<p>This is <span class=\"fl-inline\">\\sin^260^\\circ</span>, the projection result for an axis perpendicular to the rotated antenna within the wavefront.</p>",
   "D": "<p>The incident intensity stays fixed. The antenna samples only the projection of the electric field along its axis, so the power delivered to its load changes.</p>"
  }
 },
 "MCQ-35": {
  "answer": "D",
  "page": 22,
  "why": "<p>Imagine a field pattern, then ask what a detector would record. A proposed vacuum wave with a longitudinal oscillating electric field might look convincing, yet it fails the charge-free divergence law. A viable model must survive the equations and predict a measurable signal.</p>",
  "other": {
   "A": "<p>The dispersion relation constrains frequency and wavelength. A longitudinal sinusoid can satisfy it while violating Gauss's law.</p>",
   "B": "<p>Different transverse orientations can give the same intensity. A single power reading cannot resolve a polarization direction.</p>",
   "C": "<p>Sound can involve compression of matter. A vacuum plane wave has a charge-free electric divergence constraint that the acoustic analogy omits.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 23,
  "why": "<p>A field line is tangent to the instantaneous field. Add a uniform <span class=\"fl-inline\">y</span> field to an equal uniform <span class=\"fl-inline\">x</span> field. The resultant lines make <span class=\"fl-inline\">45^\\circ</span> with the original direction because the vectors add. The drawing changes without any material threads moving through space.</p>",
  "other": {
   "A": "<p>The charge feels one resultant force. A nonzero resultant vector determines a single tangent direction at each point.</p>",
   "C": "<p>The electric field determines the acceleration of a slow positive test charge in a purely electric field. A transverse initial velocity can produce a curved trajectory.</p>",
   "D": "<p>A plot may draw many or few lines for the same field. The plotted density represents strength only with a declared mapping.</p>"
  }
 },
 "MCQ-37": {
  "answer": "B",
  "page": 23,
  "why": "<p>A stretched string and a vacuum wave can share the same one-dimensional equation. The string suggests how pulses reflect and interfere. Its mass density, tension and rest frame are extra mechanical properties that the common differential equation alone cannot establish for vacuum.</p>",
  "other": {
   "A": "<p>The string coefficient is determined by tension and mass density. The electromagnetic speed follows from the coefficients of Maxwell's equations.</p>",
   "C": "<p>The equation in one set of coordinates gives no rule for changing observers. A preferred rest frame would require separate physical evidence.</p>",
   "D": "<p>A fixed-end string has a zero-displacement boundary. Electromagnetic reflection follows from the electric and magnetic boundary conditions and can have either phase.</p>"
  }
 },
 "MCQ-38": {
  "answer": "D",
  "page": 24,
  "why": "<p>The functional <span class=\"fl-inline\">\\mathcal R</span> maps the incident fields to the signal a calibrated detector would report. For this short dipole, take the positive axis <span class=\"fl-inline\">\\hat{\\mathbf a}</span> along the field. The noise contribution <span class=\"fl-inline\">\\eta</span> is separate.</p><span class=\"fl-display\">\\mathcal R=\\ell_{\\rm eff}\\hat{\\mathbf a}\\cdot\\mathbf E</span><span class=\"fl-display\">d=(0.20\\,\\mathrm m)(3.0\\,\\mathrm{V/m})=0.60\\,\\mathrm V .</span><p>Rotating the axis through <span class=\"fl-inline\">90^\\circ</span> makes the projection vanish without changing the incident field. At a known nonzero projection factor the same calibration can be used to infer the field strength.</p>",
  "other": {
   "A": "<p>Dividing the field by the antenna length would leave volts per square meter. The response must integrate or weight the field over an effective length.</p>",
   "B": "<p>The numerical field strength is a voltage per meter. A <span class=\"fl-inline\">0.20\\,\\mathrm m</span> effective length samples only one fifth of the voltage for a meter-long effective length.</p>",
   "C": "<p>The noise term is zero, while the response to an aligned electric field is maximal. A perpendicular axis would give a zero projection.</p>"
  }
 },
 "MCQ-39": {
  "answer": "A",
  "page": 24,
  "why": "<p>Two sources can look the same color while containing different narrow spectral peaks. A calibrated intensity curve can resolve their wavelengths and relative heights if the instrument bandwidth allows it. Repeating the measurement at several angles can also reveal a directional pattern.</p>",
  "other": {
   "B": "<p>A spectrum can have many weaker peaks or a broad continuous component. The tallest bin alone does not describe the remaining power.</p>",
   "C": "<p>Squaring the field amplitude discards its phase. A coherent reference or an interference measurement would supply additional information.</p>",
   "D": "<p>The instrument samples a particular range of directions. Mapping an angular distribution requires measurements at other angles or an additional source model.</p>"
  }
 },
 "MCQ-40": {
  "answer": "A",
  "page": 25,
  "why": "<p>A radial gradient has component <span class=\"fl-inline\">\\partial_r\\psi</span>. Its flux through a sphere carries the area factor <span class=\"fl-inline\">4\\pi r^2</span>. Taking flux difference per shell volume gives, for <span class=\"fl-inline\">r&gt;0</span>,</p><span class=\"fl-display\">\\nabla^2\\psi=\\frac1{r^2}\\partial_r(r^2\\partial_r\\psi)</span><span class=\"fl-display\">=\\partial_r^2\\psi+\\frac2r\\partial_r\\psi.</span><p>As a check, <span class=\"fl-inline\">\\psi=r^2</span> yields <span class=\"fl-inline\">2+4=6</span>, matching the Cartesian calculation.</p>",
  "other": {
   "B": "<p>This describes a two-dimensional radial field. The circumference grows like <span class=\"fl-inline\">r</span> in a plane while the spherical area here grows like <span class=\"fl-inline\">r^2</span>.</p>",
   "C": "<p>A constant radial gradient would give zero by this rule. More flux leaves the outer surface of a thin spherical shell because its area is larger.</p>",
   "D": "<p>For <span class=\"fl-inline\">\\psi=r^2</span> this gives <span class=\"fl-inline\">2-4=-2</span>. Each Cartesian coordinate contributes <span class=\"fl-inline\">+2</span> to the Laplacian of <span class=\"fl-inline\">x^2+y^2+z^2</span>.</p>"
  }
 },
 "MCQ-41": {
  "answer": "C",
  "page": 26,
  "why": "<p>Differentiate the rescaled variable <span class=\"fl-inline\">u=r\\psi</span> twice with respect to radius,</p><span class=\"fl-display\">\\partial_r^2u=r\\partial_r^2\\psi+2\\partial_r\\psi=r\\nabla^2\\psi.</span><p>Also <span class=\"fl-inline\">\\partial_t^2u=r\\partial_t^2\\psi</span>. Multiplying the radial wave equation by <span class=\"fl-inline\">r</span> thus gives <span class=\"fl-inline\">\\partial_r^2u=c^{-2}\\partial_t^2u</span> for <span class=\"fl-inline\">r&gt;0</span>. The original field is recovered by division by <span class=\"fl-inline\">r</span>.</p>",
  "other": {
   "A": "<p>Even <span class=\"fl-inline\">u=1</span> is smooth, yet <span class=\"fl-inline\">\\psi=1/r</span> is singular. A finite center requires more information about <span class=\"fl-inline\">u(0,t)</span>.</p>",
   "B": "<p>The functions <span class=\"fl-inline\">g(t+r/c)</span> and <span class=\"fl-inline\">f(t-r/c)</span> both solve the reduced equation. Boundary and initial conditions determine their weights.</p>",
   "D": "<p>The transformation is linear in the signed field and can take either sign. A wave energy density is normally quadratic in the fields or their derivatives.</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 26,
  "why": "<p>A feature of the reduced profile <span class=\"fl-inline\">r\\psi</span> has fixed argument <span class=\"fl-inline\">t-r/c=t_0</span>. Solving gives</p><span class=\"fl-display\">r=c(t-t_0).</span><p>It therefore moves outward at <span class=\"fl-inline\">c</span>. The amplitude factor <span class=\"fl-inline\">1/r</span> accounts for geometric spreading without changing the feature's travel speed.</p>",
  "other": {
   "A": "<p>This carries the correct delay but gives the field the inverse-square scaling of intensity. Multiplying by <span class=\"fl-inline\">r</span> would still leave a radius-dependent amplitude in the reduced wave.</p>",
   "B": "<p>Holding the argument fixed yields a decreasing radius with increasing time. The profile moves inward.</p>",
   "D": "<p>A planar waveform keeps its amplitude under translation. Spherical spreading introduces an additional <span class=\"fl-inline\">1/r</span> in the original field.</p>"
  }
 },
 "MCQ-43": {
  "answer": "B",
  "page": 27,
  "why": "<p>A fixed feature of the reduced profile satisfies <span class=\"fl-inline\">t+r/c=t_0</span>, or <span class=\"fl-inline\">r=c(t_0-t)</span>. Match its argument at the two detectors.</p><span class=\"fl-display\">t_1+\\frac{3a}{c}=t_2+\\frac a c</span><p>The inner arrival is <span class=\"fl-inline\">t_2=t_1+2a/c</span>. The predicted center time would be <span class=\"fl-inline\">t_0=t_1+3a/c</span>, where the source, boundary or regularity of the field matters.</p>",
  "other": {
   "A": "<p>An earlier arrival at the inner detector would indicate an outward pulse. The plus sign in <span class=\"fl-inline\">t+r/c</span> describes decreasing radius.</p>",
   "C": "<p>This is the travel time from the inner detector to the center added to <span class=\"fl-inline\">t_1</span>. The two detectors are separated by <span class=\"fl-inline\">2a</span>.</p>",
   "D": "<p>This gives the time that the tracked feature would reach the center. The inner detector records it before that.</p>"
  }
 },
 "MCQ-44": {
  "answer": "C",
  "page": 27,
  "why": "<p>Compare the same outgoing feature at successive radii in the radiation zone. The product <span class=\"fl-inline\">r\\psi=f(t-r/c)</span> stays fixed along its path. Thus</p><span class=\"fl-display\">\\frac{\\psi_2}{\\psi_1}=\\frac{r_1}{r_2}.</span><p>At twice the radius the amplitude is halved and the intensity is quartered.</p>",
  "other": {
   "A": "<p>This is the intensity ratio. The field amplitude enters quadratically in that intensity.</p>",
   "B": "<p>The waveform of <span class=\"fl-inline\">r\\psi</span> keeps its height at corresponding retarded times. The physical field <span class=\"fl-inline\">\\psi</span> includes the inverse distance factor.</p>",
   "D": "<p>This would spread a fixed power over an area growing linearly with radius, as in cylindrical spreading per unit length. A spherical surface grows quadratically.</p>"
  }
 },
 "MCQ-45": {
  "answer": "C",
  "page": 28,
  "why": "<p>Let <span class=\"fl-inline\">dP/d\\Omega</span> denote the power per unit solid angle radiated into a given direction in lossless space. The corresponding area is <span class=\"fl-inline\">r^2d\\Omega</span>. Therefore the far-zone radial intensity obeys</p><span class=\"fl-display\">\\langle S_r\\rangle=\\frac1{r^2}\\frac{dP}{d\\Omega}.</span><p>An uneven angular pattern changes the coefficient with direction while preserving inverse-square spreading along a ray.</p>",
  "other": {
   "A": "<p>A field amplitude falls in this way. The mean flux uses a product of electric and magnetic fields, each supplying one inverse distance.</p>",
   "B": "<p>This squares the inverse-square law a second time. The integrated power through a sphere would then shrink like <span class=\"fl-inline\">1/r^2</span> even in a lossless region.</p>",
   "D": "<p>Power entering a fixed solid angle stays constant. The area sharing that power grows by a factor of four each time the radius doubles.</p>"
  }
 },
 "MCQ-46": {
  "answer": "C",
  "page": 28,
  "why": "<p>Both <span class=\"fl-inline\">f(t-r/c)/r</span> and <span class=\"fl-inline\">g(t+r/c)/r</span> solve the exterior scalar wave equation. For an isolated emitter switched on from rest with no incident field, a detector first responds after the outward travel delay. The initial state and outgoing radiation condition exclude the independently converging profile.</p>",
  "other": {
   "A": "<p>Multiplying an inward radial field by <span class=\"fl-inline\">r</span> gives a function of <span class=\"fl-inline\">t+r/c</span> that solves the reduced equation. The differential equation admits both signs.</p>",
   "B": "<p>Inward and outward spherical waves can both have amplitudes proportional to <span class=\"fl-inline\">1/r</span>. A condition that distinguishes the direction of propagation is needed.</p>",
   "D": "<p>An inward pulse has positive energy while carrying it toward decreasing radius. The sign of the normal flux depends on the direction of motion.</p>"
  }
 },
 "MCQ-47": {
  "answer": "D",
  "page": 29,
  "why": "<p>At a time with <span class=\"fl-inline\">f(t)\\ne0</span>, a smooth outgoing profile satisfies</p><span class=\"fl-display\">\\frac{f(t-r/c)}{r}=\\frac{f(t)}r-\\frac{f'(t)}c+O(r).</span><p>The leading term diverges at the center. The exterior formula needs an interior source model or a boundary. A regular solution through the center needs cancellation of the singular coefficient.</p>",
  "other": {
   "A": "<p>For every strictly positive radius the scalar profile satisfies the homogeneous wave equation. The issue appears at the missing central point.</p>",
   "B": "<p>A constant nonzero <span class=\"fl-inline\">r\\psi</span> gives <span class=\"fl-inline\">\\psi</span> proportional to <span class=\"fl-inline\">1/r</span>. A regular center would require <span class=\"fl-inline\">r\\psi</span> to vanish there.</p>",
   "C": "<p>At fixed <span class=\"fl-inline\">t</span>, the numerator approaches <span class=\"fl-inline\">f(t)</span> as <span class=\"fl-inline\">r\\to0</span>. Smoothness controls the approach to this value but cannot make a nonzero value disappear.</p>"
  }
 },
 "MCQ-48": {
  "answer": "A",
  "page": 29,
  "why": "<p>A scalar can encode the radial delay and amplitude. Electromagnetic radiation must also give transverse vector directions and their angular dependence. For example, radiation from an oscillating electric dipole has a leading amplitude proportional to <span class=\"fl-inline\">\\sin\\theta/r</span>, with a null along the dipole axis.</p>",
  "other": {
   "B": "<p>The argument <span class=\"fl-inline\">t-r/c</span> already records the correct travel delay. What it leaves unspecified is the direction of each field at each observation angle.</p>",
   "C": "<p>A vector along the ray is longitudinal. The leading electric field of an outward electromagnetic wave must be tangent to the local wavefront.</p>",
   "D": "<p>Some rays are parallel to any chosen fixed vector. The radiation pattern or the transverse direction must vary with angle.</p>"
  }
 },
 "MCQ-49": {
  "answer": "D",
  "page": 30,
  "why": "<p>In the far zone the leading transverse fields satisfy <span class=\"fl-inline\">\\mathbf B\\simeq\\hat{\\mathbf r}\\times\\mathbf E/c</span>. They give positive outward flux with</p><span class=\"fl-display\">\\langle S_r\\rangle\\simeq\\epsilon_0 c\\langle E^2\\rangle.</span><p>Field amplitudes proportional to <span class=\"fl-inline\">1/r</span> then carry the same power per solid angle through successively larger spheres. A reactive field can return stored energy during the cycle.</p>",
  "other": {
   "A": "<p>This is consistent with the quasistatic part of a dipole field. At twice the distance it falls to one eighth, much faster than a radiating field amplitude.</p>",
   "B": "<p>The phase matters as well as the distance dependence. The cycle average of two sinusoidal components in quadrature gives zero, so this observation does not establish transported power.</p>",
   "C": "<p>Reactive energy can flow out and back in a cycle, giving no net transport. Outgoing radiation has positive mean power in a direction where the radiation amplitude is nonzero.</p>"
  }
 },
 "MCQ-50": {
  "answer": "D",
  "page": 30,
  "why": "<p>Start by checking the domain, sources and boundary data. Test the two divergences and two curls, then predict polarization, arrival time, detector signal and energy flow. For example, a longitudinal sinusoid can pass the scalar wave test while failing the electric divergence law.</p>",
  "other": {
   "A": "<p>The correct speed can occur for an inadmissible longitudinal candidate. Measuring or computing polarization and the magnetic partner tests more than the phase speed.</p>",
   "B": "<p>Two transverse waves can each have zero divergence and still have the wrong relative sign or delay. The curl equations must tie them together.</p>",
   "C": "<p>Reversing the magnetic sign leaves the energy density unchanged and reverses the Poynting vector. Boundary data and the field history matter.</p>"
  }
 },
 "FRQ-01": {
  "page": 31,
  "why": "<p><b>(a)</b> In a region with <span class=\"fl-inline\">\\rho=0</span> and <span class=\"fl-inline\">\\mathbf j=\\mathbf0</span> the vacuum fields obey</p><span class=\"fl-display\">\\nabla\\cdot\\mathbf E=0,\\qquad \\nabla\\cdot\\mathbf B=0,</span><span class=\"fl-display\">\\nabla\\times\\mathbf E=-\\partial_t\\mathbf B,</span><span class=\"fl-display\">\\nabla\\times\\mathbf B=c^{-2}\\partial_t\\mathbf E.</span><p>Nonzero fields may enter the region or be present initially. The source conditions are local.</p><p><b>(b)</b> Curl Faraday's law. On the left expand the double curl and remove the divergence term,</p><span class=\"fl-display\">\\nabla(\\nabla\\cdot\\mathbf E)-\\nabla^2\\mathbf E</span><span class=\"fl-display\">=-\\partial_t(\\nabla\\times\\mathbf B).</span><p>Substitute the magnetic curl from part (a). Both sides carry a minus sign, leaving</p><span class=\"fl-display\">\\nabla^2\\mathbf E-c^{-2}\\partial_t^2\\mathbf E=\\mathbf0.</span><p><b>(c)</b> Curl the magnetic equation and use <span class=\"fl-inline\">\\nabla\\cdot\\mathbf B=0</span>. Then</p><span class=\"fl-display\">-\\nabla^2\\mathbf B=c^{-2}\\partial_t(\\nabla\\times\\mathbf E)</span><span class=\"fl-display\">=-c^{-2}\\partial_t^2\\mathbf B.</span><p>Thus <span class=\"fl-inline\">\\nabla^2\\mathbf B-c^{-2}\\partial_t^2\\mathbf B=\\mathbf0</span>. Each Cartesian component propagates under the same wave operator as its electric counterpart.</p><p><b>(d)</b> Try <span class=\"fl-inline\">\\mathbf E=\\hat{\\mathbf y}\\cos(kx-ckt)</span> and <span class=\"fl-inline\">\\mathbf B=\\mathbf0</span> for <span class=\"fl-inline\">k&gt;0</span>. Both pass their wave equations and have zero divergence, yet electric curl and electric time derivative generally differ from zero. This pair fails both first-order curl equations. A physical solution must satisfy all four original laws and the specified initial and boundary data.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> State the two divergence constraints. Give Faraday's law. Give the source-free magnetic curl law.</li><li><b>Part (b), 3 points.</b> Take the second curl. Expand and use the electric divergence. Eliminate the magnetic field with the correct sign.</li><li><b>Part (c), 3 points.</b> Use the magnetic divergence. Substitute Faraday induction. Obtain the matching speed and wave equation.</li><li><b>Part (d), 3 points.</b> Show why the second-order test is incomplete. Identify the missing first-order or divergence checks. Impose the physical data.</li></ul><h4>Alternative approach</h4><p>A derivation beginning with magnetic field earns full credit if both results and signs are correct. Writing <i>c<sup>−2</sup>=μ<sub>0</sub>ε<sub>0</sub></i> is equivalent.</p><h4>Common errors</h4><p>The double curl becomes a negative Laplacian only after the divergence gradient vanishes. A successful component test does not fix the companion field.</p>"
 },
 "FRQ-02": {
  "page": 32,
  "why": "<p><b>(a)</b> A sudden current change creates a magnetic jump at the sheet. The coupled electric and magnetic curl laws carry the disturbance away at <span class=\"fl-inline\">c</span>. Translation symmetry parallel to an infinite uniform sheet makes the fronts planar. At time <span class=\"fl-inline\">t&gt;0</span> they are at <span class=\"fl-inline\">x=\\pm ct</span>. The region ahead of either front is still undisturbed.</p><p><b>(b)</b> Approximate the sheet current by steps of height <span class=\"fl-inline\">\\Delta K_i</span> at times <span class=\"fl-inline\">t_i</span>. On the positive side a signed field component with response coefficient <span class=\"fl-inline\">\\alpha</span> is</p><span class=\"fl-display\">F(x,t)=\\alpha\\sum_i\\Delta K_i H(t-t_i-x/c).</span><p>In the limit the sum yields <span class=\"fl-inline\">\\alpha K(t-x/c)</span> for an initially unexcited sheet. An earlier pulse remains in transit when the current at the sheet returns to zero.</p><p><b>(c)</b> Convert the detector distance to <span class=\"fl-inline\">1.50\\times10^3\\,\\mathrm m</span>. For the direct vacuum path use <span class=\"fl-inline\">c\\simeq3.00\\times10^8\\,\\mathrm{m/s}</span>,</p><span class=\"fl-display\">\\frac{x}{c}=5.00\\,\\mathrm{\\mu s},</span><span class=\"fl-display\">t_s=(12.0-5.00)\\,\\mathrm{\\mu s}=7.0\\,\\mathrm{\\mu s}.</span><p>The clocks must be synchronized. The observation time is given to the nearest tenth of a microsecond.</p><p><b>(d)</b> Limitations include finite source size and wavefront curvature; unknown multipath reflections or scattering; detector bandwidth, phase, orientation, and latency; material dispersion or absorption; noise and finite sampling; uncertain distance or clocks; and nonunique source geometry. A defensible reconstruction calibrates the response and uses multiple positions or polarizations to separate these effects.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the source change. Explain the planar fronts. Give the finite arrival time on either side.</li><li><b>Part (b), 3 points.</b> Represent the waveform by steps. Delay each response. Sum to recover the source history.</li><li><b>Part (c), 3 points.</b> Convert the distance. Calculate the flight time. Subtract it using consistent time units.</li><li><b>Part (d), 3 points.</b> Identify two propagation or geometry limits. Identify two additional detection, timing or sampling limits. Explain how calibration or extra detectors help.</li></ul><h4>Alternative approach</h4><p>A Green-function or convolution description is acceptable. Numerical answers with consistent significant figures receive full credit.</p><h4>Common errors</h4><p>Subtract the propagation delay from the recorded time. A single delayed record recovers the ideal sheet drive only under the assumed direct path and known detector response.</p>"
 },
 "FRQ-03": {
  "page": 33,
  "why": "<p><b>(a)</b> With only <span class=\"fl-inline\">x,t</span> dependence the divergences give <span class=\"fl-inline\">\\partial_xE_x=\\partial_xB_x=0</span>. The <span class=\"fl-inline\">x</span> components of both curls involve only <span class=\"fl-inline\">y,z</span> derivatives and vanish. Thus</p><span class=\"fl-display\">\\partial_tE_x=\\partial_tB_x=0.</span><p>Both longitudinal components are constant. Their time-dependent parts vanish.</p><p><b>(b)</b> For the stated <span class=\"fl-inline\">y</span> polarization, the <span class=\"fl-inline\">z</span> component of Faraday's law and <span class=\"fl-inline\">y</span> component of the magnetic curl law yield</p><span class=\"fl-display\">\\partial_t B_z=-\\partial_x E_y,</span><span class=\"fl-display\">\\partial_t E_y=-c^2\\partial_x B_z.</span><p>The second minus sign comes from <span class=\"fl-inline\">(\\nabla\\times\\mathbf B)_y=-\\partial_xB_z</span> in this geometry.</p><p><b>(c)</b> Differentiate the electric equation in time, commute the mixed derivatives and substitute the magnetic equation,</p><span class=\"fl-display\">\\partial_t^2 E_y=-c^2\\partial_x\\partial_t B_z</span><span class=\"fl-display\">=c^2\\partial_x^2 E_y.</span><p>Repeating the elimination in reverse yields <span class=\"fl-inline\">\\partial_t^2 B_z=c^2\\partial_x^2 B_z</span>. The original first-order pair also fixes the relative sign of the traveling components.</p><p><b>(d)</b> A uniform electrostatic field along any direction or a uniform magnetostatic field can satisfy the source-free local equations in the ideal region. Their spatial and temporal derivatives vanish, so they do not travel as the considered wave profile. They may be added by superposition, but should be labeled background fields rather than used to contradict wave transversality.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Eliminate longitudinal spatial variation. Use both longitudinal curl components. Separate constant and dynamic fields.</li><li><b>Part (b), 3 points.</b> Select the magnetic partner. Obtain the Faraday component. Obtain the signed electric evolution.</li><li><b>Part (c), 3 points.</b> Differentiate once more. Substitute the companion equation. Give the one-dimensional wave equation.</li><li><b>Part (d), 3 points.</b> Describe allowable uniform fields. Check their source-free derivatives. Distinguish background from wave polarization.</li></ul><h4>Alternative approach</h4><p>A rotated coordinate system earns full credit. Component signs may differ with a stated opposite coordinate or curl convention only if the final right-handed propagation triad is consistent.</p><h4>Common errors</h4><p>Divergence alone removes spatial variation of the longitudinal components. The two curl equations also remove their time variation.</p>"
 },
 "FRQ-04": {
  "page": 35,
  "why": "<p><b>(a)</b> Set <span class=\"fl-inline\">\\xi=x-ct</span>. Two applications of the chain rule give</p><span class=\"fl-display\">\\partial_x^2 E_y=E_0h''(\\xi),</span><span class=\"fl-display\">\\partial_t^2 E_y=c^2E_0h''(\\xi).</span><p>Hence <span class=\"fl-inline\">\\partial_x^2E_y-c^{-2}\\partial_t^2 E_y=0</span>. A point of fixed argument moves along <span class=\"fl-inline\">x=\\xi+ct</span> without changing the profile in ideal vacuum.</p><p><b>(b)</b> For the rightward pulse use the transverse Maxwell relation, with no static background,</p><span class=\"fl-display\">B_z=\\frac{E_0}{c}h(x-ct),</span><span class=\"fl-display\">\\mathbf S=\\frac{E_y^2}{\\mu_0 c}\\hat{\\mathbf x}.</span><p>The fields point along the <span class=\"fl-inline\">y,z</span> axes. A reversal of the sign of <span class=\"fl-inline\">h</span> reverses both and leaves the energy direction unchanged.</p><p><b>(c)</b> The feature <span class=\"fl-inline\">x+ct=\\text{constant}</span> travels left. Its propagation vector reverses, so</p><span class=\"fl-display\">B_z=-\\frac{E_0}{c}h(x+ct),</span><span class=\"fl-display\">\\mathbf S=-\\frac{E_y^2}{\\mu_0 c}\\hat{\\mathbf x}.</span><p>The electric wave equation permits either traveling argument. Faraday's equation ties the magnetic sign to that choice.</p><p><b>(d)</b> A snapshot of <span class=\"fl-inline\">E_y</span> alone cannot select a direction. Compare arrival times at two points, measure its time derivative along with its shape, or measure <span class=\"fl-inline\">E_y</span> and <span class=\"fl-inline\">B_z</span> simultaneously. For a mixture of pulses with backgrounds subtracted,</p><span class=\"fl-display\">E_{\\rightarrow}=\\tfrac12(E_y+cB_z),</span><span class=\"fl-display\">E_{\\leftarrow}=\\tfrac12(E_y-cB_z).</span><p>These follow by adding and subtracting the two wave contributions. For a single pulse one of the combinations vanishes.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use a traveling coordinate. Differentiate twice with the speed factors. Verify the wave equation and travel direction.</li><li><b>Part (b), 3 points.</b> Obtain the magnetic direction. Obtain its signed amplitude. Compute the Poynting direction.</li><li><b>Part (c), 3 points.</b> Reverse the propagation direction. Reverse the magnetic sign. Verify leftward transport.</li><li><b>Part (d), 3 points.</b> State the snapshot ambiguity. Supply a directional measurement. Account for mixed propagation.</li></ul><h4>Alternative approach</h4><p>A different transverse polarization is equivalent. A proof by direct substitution with explicit derivatives is accepted.</p><h4>Common errors</h4><p>Reversing propagation with the electric polarization held fixed reverses the magnetic field. A second-order equation for one component alone does not specify that sign.</p>"
 },
 "FRQ-05": {
  "page": 36,
  "why": "<p><b>(a)</b> With <span class=\"fl-inline\">f=75.0\\times10^6\\,\\mathrm{Hz}</span> use <span class=\"fl-inline\">c\\simeq3.00\\times10^8\\,\\mathrm{m/s}</span>,</p><span class=\"fl-display\">\\lambda=\\frac{c}{f}=4.00\\,\\mathrm m,</span><span class=\"fl-display\">k=\\frac{2\\pi}{\\lambda}\\simeq1.57\\,\\mathrm{rad/m}.</span><p>The angular frequency <span class=\"fl-inline\">\\omega=2\\pi f\\simeq4.71\\times10^8\\,\\mathrm{rad/s}</span> satisfies <span class=\"fl-inline\">\\omega=ck</span>.</p><p><b>(b)</b> Put <span class=\"fl-inline\">\\chi=ky-\\omega t</span>, which is zero at the origin at <span class=\"fl-inline\">t=0</span>. The magnetic direction is <span class=\"fl-inline\">\\hat{\\mathbf y}\\times\\hat{\\mathbf z}=\\hat{\\mathbf x}</span>. The real fields are</p><span class=\"fl-display\">\\mathbf E=E_0\\hat{\\mathbf z}\\cos\\chi,\\qquad E_0=120\\,\\mathrm{V/m},</span><span class=\"fl-display\">\\mathbf B=\\frac{E_0}{c}\\hat{\\mathbf x}\\cos\\chi.</span><p>The product <span class=\"fl-inline\">\\hat{\\mathbf z}\\times\\hat{\\mathbf x}=\\hat{\\mathbf y}</span> confirms the propagation direction.</p><p><b>(c)</b> The given amplitude is a peak value. Averaging <span class=\"fl-inline\">\\cos^2\\chi</span> over a period supplies one half, and the electric and magnetic energy densities are equal.</p><span class=\"fl-display\">B_0=\\frac{120}{3.00\\times10^8}\\,\\mathrm T</span><span class=\"fl-display\">=4.00\\times10^{-7}\\,\\mathrm T,</span><span class=\"fl-display\">\\langle S\\rangle=\\tfrac12\\epsilon_0cE_0^2\\simeq19.1\\,\\mathrm{W/m^2}.</span><p><b>(d)</b> At common time the phase displacement is <span class=\"fl-inline\">\\mathbf k\\cdot\\Delta\\mathbf r</span>. For <span class=\"fl-inline\">0.50\\,\\mathrm m</span> along <span class=\"fl-inline\">+y</span>,</p><span class=\"fl-display\">\\Delta\\chi=k\\Delta y\\simeq\\pi/4.</span><p>The same separation along <span class=\"fl-inline\">x</span> stays within one wavefront, so its phase difference is zero.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Convert the frequency. Find the wavelength. Calculate the angular wave number.</li><li><b>Part (b), 3 points.</b> Set the correct phase. Express the polarized electric field. Derive the in-phase magnetic field.</li><li><b>Part (c), 3 points.</b> Calculate the magnetic amplitude. Use the cycle average. Give the numerical intensity and units.</li><li><b>Part (d), 3 points.</b> Project along the wave vector. Calculate the longitudinal shift. Explain the zero transverse shift.</li></ul><h4>Alternative approach</h4><p>Equivalent sine forms or common phase shifts earn full credit. Numerical values may use a more precise value of <i>c</i>.</p><h4>Common errors</h4><p>Wave number measures phase in radians per length. Using <span class=\"fl-inline\">1/\\lambda</span> misses a full turn factor. Check magnetic direction with the energy flux before computing its magnitude.</p>"
 },
 "FRQ-06": {
  "page": 37,
  "why": "<p><b>(a)</b> Treat <span class=\"fl-inline\">A,B</span> as nonnegative electric amplitudes and exclude the zero wave. A single nonzero component or <span class=\"fl-inline\">\\delta=0,\\pi</span> modulo <span class=\"fl-inline\">2\\pi</span> gives a line. Equal amplitudes and <span class=\"fl-inline\">\\delta=\\pm\\pi/2</span> modulo <span class=\"fl-inline\">2\\pi</span> give a circle. Other cases give a noncircular ellipse. For <span class=\"fl-inline\">u=E_y/A</span> and <span class=\"fl-inline\">v=E_z/B</span> with both amplitudes nonzero, eliminating the phase gives</p><span class=\"fl-display\">u^2+v^2-2uv\\cos\\delta=\\sin^2\\delta.</span><p><b>(b)</b> With <span class=\"fl-inline\">A=B=E_0</span> and <span class=\"fl-inline\">\\delta=\\pi/2</span>, the second component becomes <span class=\"fl-inline\">E_z=-E_0\\sin\\chi</span>. The first is <span class=\"fl-inline\">E_y=E_0\\cos\\chi</span>, so</p><span class=\"fl-display\">E_y^2+E_z^2=E_0^2.</span><p>The tip traces a circle of constant radius in the transverse <span class=\"fl-inline\">yz</span> plane.</p><p><b>(c)</b> For propagation along positive <span class=\"fl-inline\">x</span>, take <span class=\"fl-inline\">\\mathbf B=\\hat{\\mathbf x}\\times\\mathbf E/c</span>. The magnetic components are</p><span class=\"fl-display\">B_x=0,\\qquad B_y=-E_z/c,\\qquad B_z=E_y/c.</span><p>Their dot product with the electric components vanishes and <span class=\"fl-inline\">|\\mathbf B|=|\\mathbf E|/c</span>. Here bold <span class=\"fl-inline\">\\mathbf B</span> is the magnetic field while the original scalar <span class=\"fl-inline\">B</span> labels an electric amplitude.</p><p><b>(d)</b> Let <span class=\"fl-inline\">\\chi=kx-\\omega t</span> and start at <span class=\"fl-inline\">x=t=0</span>. The electric vector points along <span class=\"fl-inline\">+y</span>. One quarter period later it points along <span class=\"fl-inline\">+z</span>. An observer facing the oncoming wave and an observer looking along the beam see opposite senses of rotation. Specifying this sequence and viewpoint resolves the handedness without relying on a label.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> State the linear cases. Specify both circular conditions. Identify the remaining elliptical cases.</li><li><b>Part (b), 3 points.</b> Convert the phase shift. Eliminate the phase. Interpret the locus and magnitude.</li><li><b>Part (c), 3 points.</b> Apply the directed cross product. Give both signed transverse components. Check orthogonality or magnitude.</li><li><b>Part (d), 3 points.</b> Declare the phase convention. Track the vector in time. Explain the viewing direction.</li></ul><h4>Alternative approach</h4><p>Jones-vector or complex-amplitude reasoning is acceptable if the physical real-field trajectory and convention are stated.</p><h4>Common errors</h4><p>Equal amplitudes alone can give a straight line. A quarter-period delay alone can give a noncircular ellipse. Check both amplitude and phase before assigning a polarization.</p>"
 },
 "FRQ-07": {
  "page": 38,
  "why": "<p><b>(a)</b> Choose the origin so that the two electric fields agree at <span class=\"fl-inline\">x=t=0</span>. With <span class=\"fl-inline\">\\omega=ck</span>, add their signed <span class=\"fl-inline\">y</span> components,</p><span class=\"fl-display\">E_y=E_0[\\cos(kx-\\omega t)+\\cos(kx+\\omega t)]</span><span class=\"fl-display\">=2E_0\\cos(kx)\\cos(\\omega t).</span><p>The spatial factor is independent of time, so its nodes are fixed.</p><p><b>(b)</b> The forward wave has <span class=\"fl-inline\">B_z=E_y/c</span> and the backward wave has <span class=\"fl-inline\">B_z=-E_y/c</span> for its own electric contribution. The resulting difference of cosines gives</p><span class=\"fl-display\">B_z=\\frac{2E_0}{c}\\sin(kx)\\sin(\\omega t).</span><p>This choice gives the correct energy direction for each constituent.</p><p><b>(c)</b> Electric nodes require <span class=\"fl-inline\">\\cos(kx)=0</span> while magnetic nodes require <span class=\"fl-inline\">\\sin(kx)=0</span>. For integer <span class=\"fl-inline\">n</span>,</p><span class=\"fl-display\">x_E=(2n+1)\\lambda/4,\\qquad x_B=n\\lambda/2.</span><p>The nearest unlike nodes are <span class=\"fl-inline\">\\lambda/4</span> apart. Each electric node lies at a magnetic antinode and conversely.</p><p><b>(d)</b> Multiply the two total fields to obtain the instantaneous energy flow,</p><span class=\"fl-display\">S_x=\\frac{E_0^2}{\\mu_0 c}\\sin(2kx)\\sin(2\\omega t).</span><p>Where nonzero it reverses periodically. Averaging over time gives zero flux, but the mean total energy density is</p><span class=\"fl-display\">\\langle u\\rangle=\\epsilon_0 E_0^2</span><p>from the sum of the electric and magnetic contributions. Energy moves locally between regions. The pointwise traveling-wave ratio fails for the total fields.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Choose the opposite traveling phases. Add the electric components. Obtain the standing pattern.</li><li><b>Part (b), 3 points.</b> Use opposite magnetic signs. Combine the two magnetic fields. Give the resulting direction and factors.</li><li><b>Part (c), 3 points.</b> Locate the electric nodes. Locate the magnetic nodes. Explain the quarter-wave displacement.</li><li><b>Part (d), 3 points.</b> Compute the instantaneous flux. Show zero mean transport. Demonstrate nonzero mean energy.</li></ul><h4>Alternative approach</h4><p>Equivalent phase-shifted standing-wave forms are accepted. Nodes may be reported in any consistent spatial origin.</p><h4>Common errors</h4><p>Adding both magnetic components with the same sign would put their nodes at the electric nodes and predict net propagation for equal counterpropagating waves.</p>"
 },
 "FRQ-08": {
  "page": 39,
  "why": "<p><b>(a)</b> On the complex mode, <span class=\"fl-inline\">\\nabla</span> acts as <span class=\"fl-inline\">i\\mathbf k</span> and <span class=\"fl-inline\">\\partial_t</span> as <span class=\"fl-inline\">-i\\omega</span>. The four equations become</p><span class=\"fl-display\">\\mathbf k\\cdot\\mathbf E_0=\\mathbf k\\cdot\\mathbf B_0=0,</span><span class=\"fl-display\">\\mathbf k\\times\\mathbf E_0=\\omega\\mathbf B_0,</span><span class=\"fl-display\">\\mathbf k\\times\\mathbf B_0=-\\frac{\\omega}{c^2}\\mathbf E_0.</span><p>Taking <span class=\"fl-inline\">\\mathbf k\\times</span> of the first curl relation gives <span class=\"fl-inline\">-k^2\\mathbf E_0=-(\\omega/c)^2\\mathbf E_0</span>. The positive-frequency branch has <span class=\"fl-inline\">\\omega=ck</span>.</p><p><b>(b)</b> The proposed directions are normalized since each squared norm is <span class=\"fl-inline\">(1+1)/2=1</span>. Their components give</p><span class=\"fl-display\">\\mathbf k\\cdot\\mathbf E_0=kE_0\\frac{1-1}{2}=0.</span><p>The proposed electric wave is transverse. The curl equations still determine its magnetic partner.</p><p><b>(c)</b> Put <span class=\"fl-inline\">\\hat{\\mathbf n}=(\\hat{\\mathbf x}+\\hat{\\mathbf y})/\\sqrt2</span>. In crossing it with the given electric direction both mixed terms contribute <span class=\"fl-inline\">-\\hat{\\mathbf z}/2</span>. Thus</p><span class=\"fl-display\">\\mathbf B_0=-\\frac{E_0}{c}\\hat{\\mathbf z},</span><span class=\"fl-display\">\\mathbf E_0\\times\\mathbf B_0=\\frac{E_0^2}{c}\\hat{\\mathbf n}.</span><p>The plane wave carries energy along the given wave vector.</p><p><b>(d)</b> The direction <span class=\"fl-inline\">\\hat{\\mathbf z}</span> is perpendicular both to <span class=\"fl-inline\">\\hat{\\mathbf n}</span> and to the given polarization. It supplies a second independent electric basis vector. Superpose the two transverse directions with relative amplitudes and phases to obtain linear or elliptical polarization. Recompute <span class=\"fl-inline\">\\mathbf B_0</span> by the same curl relation for the combined amplitude.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Translate both divergences. Translate both curls with their signs. Check the dispersion relation.</li><li><b>Part (b), 3 points.</b> Check the unit directions. Compute the dot product. Interpret the constraint.</li><li><b>Part (c), 3 points.</b> Evaluate the signed cross product. Set the magnetic magnitude. Verify the energy direction.</li><li><b>Part (d), 3 points.</b> Give a second transverse vector. Check independence. Explain how to build general modes.</li></ul><h4>Alternative approach</h4><p>Any normalized transverse basis is acceptable. Complex polarization vectors earn full credit with correct reality interpretation.</p><h4>Common errors</h4><p>Use <span class=\"fl-inline\">\\hat{\\mathbf n}</span> with the factor <span class=\"fl-inline\">1/c</span> or <span class=\"fl-inline\">\\mathbf k</span> with the factor <span class=\"fl-inline\">1/\\omega</span>. Swapping those factors changes the units and field ratio.</p>"
 },
 "FRQ-09": {
  "page": 40,
  "why": "<p><b>(a)</b> A single plane harmonic extends indefinitely. A localized packet needs enough spatial frequencies and directions to reinforce in the pulse and cancel outside it. Sharper localization along a direction requires a wider range of wave-number components in that direction. Vacuum modes obey <span class=\"fl-inline\">\\omega=c|\\mathbf k|</span>, so a short time envelope also needs bandwidth. A finite bandwidth smooths abrupt edges.</p><p><b>(b)</b> For each nonzero wave vector require</p><span class=\"fl-display\">\\mathbf k\\cdot\\mathbf E_0(\\mathbf k)=0,</span><span class=\"fl-display\">\\mathbf B_0(\\mathbf k)=\\frac{\\mathbf k\\times\\mathbf E_0(\\mathbf k)}{\\omega}.</span><p>The second relation also implies magnetic transversality. Fourier synthesis preserves the linear Maxwell constraints if each mode obeys them.</p><p><b>(c)</b> For equal copolarized amplitudes set <span class=\"fl-inline\">\\theta_i=k_i x-\\omega_i t</span>, let bars denote means and let <span class=\"fl-inline\">\\Delta</span> denote differences. The addition identity yields</p><span class=\"fl-display\">\\cos\\theta_1+\\cos\\theta_2</span><span class=\"fl-display\">=2\\cos\\left(\\frac{\\Delta k\\,x-\\Delta\\omega\\,t}{2}\\right)</span><span class=\"fl-display\">\\quad\\times\\cos(\\bar kx-\\bar\\omega t).</span><p>Close modes produce a slow envelope multiplying a fast carrier. For copropagating vacuum modes both speeds <span class=\"fl-inline\">\\Delta\\omega/\\Delta k</span> and <span class=\"fl-inline\">\\bar\\omega/\\bar k</span> equal <span class=\"fl-inline\">c</span>.</p><p><b>(d)</b> Energy depends quadratically on total fields, so cross terms contain relative phase. A detector averaging much longer than the beat or random phase-correlation time can make them vanish. Stable equal-frequency coherent fields preserve fringes. Orientation, polarization projection, aperture, and bandwidth also determine whether cross terms are observed.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Explain why one harmonic fails. Connect localization to spectral width. Relate frequency and wave vector.</li><li><b>Part (b), 3 points.</b> Constrain every electric amplitude. Obtain the magnetic partner. Explain why vector compatibility survives synthesis.</li><li><b>Part (c), 3 points.</b> Define the two phases. Derive the envelope and carrier. Compare their velocities for the stated geometry.</li><li><b>Part (d), 3 points.</b> Identify the quadratic cross term. Compare integration time with beat or coherence time. Explain persistent interference and detector selection.</li></ul><h4>Alternative approach</h4><p>A complex Fourier-integral derivation is acceptable. A one-dimensional packet earns full credit if its generalization is explicitly stated.</p><h4>Common errors</h4><p>A narrower spatial packet needs broader wave-number support. Adding two intensities before projecting and superposing the fields loses the phase-dependent term.</p>"
 },
 "FRQ-10": {
  "page": 41,
  "why": "<p><b>(a)</b> Examples include Earth's nearly static magnetic field, electrostatic fields, power-frequency wiring fields, radio transmissions, visible light, infrared thermal radiation, ultraviolet, cosmic or astronomical radio signals, lightning transients, and fields of passing charged particles. Maxwell linearity makes their vectors add at each point.</p><p><b>(b)</b> A linear receiver responds to a projection over a finite band. For a short dipole at one frequency, a simple voltage model is</p><span class=\"fl-display\">V(\\omega)=\\ell_{\\rm eff}(\\omega)\\hat{\\mathbf a}\\cdot\\mathbf E(\\omega).</span><p>Rotating its axis <span class=\"fl-inline\">\\hat{\\mathbf a}</span> can make a strong signal disappear. A loop instead responds to changing magnetic flux and a square-law detector to averaged power. Impedance, aperture, sampling and noise further limit the record.</p><p><b>(c)</b> Isolate a frequency by Fourier analysis and calibrate the antenna phases with a reference source. For a plane pulse measured at two stations the delay satisfies</p><span class=\"fl-display\">c\\Delta t=\\hat{\\mathbf n}\\cdot(\\mathbf r_2-\\mathbf r_1).</span><p>Use several independent baselines to recover direction. Measure two orthogonal transverse projections with a shared time reference to recover relative phase and amplitude. A magnetic probe provides a check on energy direction.</p><p><b>(d)</b> Voltages, counts and time stamps are recorded data. A calibrated spectrum is obtained by processing them. Source identity, location and motion are inferences from the instrument and propagation models. Test a proposed source by predicting delays and polarization at independent sensors and comparing plausible alternatives.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Give at least five concrete contributions. Distinguish static, periodic or transient behavior. Explain local vector superposition.</li><li><b>Part (b), 3 points.</b> Connect one detector to its selected field component. Describe a distinct response mechanism. Explain an instrumental null.</li><li><b>Part (c), 3 points.</b> Estimate the frequency. Resolve direction with calibrated spatial measurements. Measure amplitude and phase for polarization.</li><li><b>Part (d), 3 points.</b> Identify direct records. Distinguish processed data and source inference. Test an inference with independent observations.</li></ul><h4>Alternative approach</h4><p>Different detector examples and measurement sequences are acceptable if they connect response to field components quantitatively.</p><h4>Common errors</h4><p>One baseline fixes a direction projection. A single antenna voltage also confounds field strength with alignment. Neither generally determines a unique remote source.</p>"
 },
 "FRQ-11": {
  "page": 43,
  "why": "<p><b>(a)</b> Specify variables, units and a domain. Check consistency with earlier measurements and established limits. Predict a numerical outcome under declared conditions. State a reproducible measurement that could exclude the prediction within its uncertainty.</p><p><b>(b)</b> Elastic threads can illustrate a transverse disturbance traveling along an axis. Ask how two disturbances combine and how the picture describes fields for a moving observer. Conserved material strands or a preferred mechanical rest frame are additional claims requiring evidence. Keep only the correspondences that pass quantitative checks.</p><p><b>(c)</b> Equations encode vector values at every point and enforce relations that no static image can show simultaneously. Diagrams select geometry or phase. Instruments map fields to voltages, forces, counts, spectra, and images through calibrated response. Using all three allows operational understanding without pretending the field looks like familiar matter.</p><p><b>(d)</b> Send a linearly polarized plane wave through a region approximating vacuum. Determine <span class=\"fl-inline\">\\hat{\\mathbf n}</span> independently from timing, then use calibrated probes to test</p><span class=\"fl-display\">\\mathbf B=\\hat{\\mathbf n}\\times\\mathbf E/c.</span><p>For an electric amplitude <span class=\"fl-inline\">3.0\\,\\mathrm{V/m}</span> this predicts a perpendicular magnetic amplitude near <span class=\"fl-inline\">10\\,\\mathrm{nT}</span>. Reverse the propagation while keeping the electric polarization and reference phase fixed. The magnetic sign must reverse. A generic picture of transverse threads fixes neither this ratio nor the relative sign.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the model and its domain. Check existing evidence and limiting behavior. Provide a quantitative prediction and a falsifiable test.</li><li><b>Part (b), 3 points.</b> Name a useful part of the analogy. Expose a mechanical assumption. Test it against superposition or frame dependence.</li><li><b>Part (c), 3 points.</b> State what the equations encode. Explain a diagram's limitations. Relate a calibrated instrument output to the field.</li><li><b>Part (d), 3 points.</b> Specify independent measurements. Give the amplitude and direction prediction. Describe a reversal or other discriminating test.</li></ul><h4>Alternative approach</h4><p>A model of coupled oscillators can illustrate the same distinction if the quantities representing the two fields and the limits of the correspondence are explicit.</p><h4>Common errors</h4><p>A picture can suggest a test without providing its numerical prediction. State what observation would disagree with the prediction.</p>"
 },
 "FRQ-12": {
  "page": 44,
  "why": "<p><b>(a)</b> Take propagation along <span class=\"fl-inline\">+x</span>. At <span class=\"fl-inline\">t=0</span> mark equal-phase planes a wavelength apart and plot signed components on separately labeled scales,</p><span class=\"fl-display\">E_y=E_0\\cos kx,\\qquad cB_z=E_0\\cos kx.</span><p>Use arrow length for magnitude and arrowhead for sign. Label <span class=\"fl-inline\">+x</span> as phase and energy direction and add a scale bar. A curve connecting tips graphs values at different locations.</p><p><b>(b)</b> At a fixed station use <span class=\"fl-inline\">\\chi=kx-\\omega t</span> and draw <span class=\"fl-inline\">\\mathbf E/E_0=\\hat{\\mathbf y}\\cos\\chi-\\hat{\\mathbf z}\\sin\\chi</span> at quarter-period intervals. Starting at <span class=\"fl-inline\">x=t=0</span> the arrows point along <span class=\"fl-inline\">+y,+z,-y,-z</span>. Draw <span class=\"fl-inline\">\\mathbf B=\\hat{\\mathbf x}\\times\\mathbf E/c</span> for each. Mark the observer looking toward the source. Use a separate strip for simultaneous samples along <span class=\"fl-inline\">x</span>.</p><p><b>(c)</b> Use two aligned plots for the standing wave from equal opposing constituents. Label the signed spatial factors and their distinct time factors,</p><span class=\"fl-display\">E_y=2E_0\\cos(kx)\\cos(\\omega t),</span><span class=\"fl-display\">cB_z=2E_0\\sin(kx)\\sin(\\omega t).</span><p>The magnetic nodes are at <span class=\"fl-inline\">n\\lambda/2</span> and the electric nodes a quarter wavelength farther along. Include arrows for both traveling constituents.</p><p><b>(d)</b> Use four captions. Each arrow samples a field at its labeled point and time. A line through arrow tips does not trace a particle or a material thread. Electric and magnetic axes use different SI units, with <span class=\"fl-inline\">cB</span> plotted for comparison. The plane-wave pattern idealizes an unlimited transverse extent.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify propagation and phase planes. Encode perpendicular field directions and signed magnitudes. Give time, scale and meaning of the curves.</li><li><b>Part (b), 3 points.</b> Specify the time sequence. State the viewpoint and phase convention. Distinguish local rotation from a spatial snapshot.</li><li><b>Part (c), 3 points.</b> Label both space and time factors. Mark both sets of nodes. Identify the opposing waves.</li><li><b>Part (d), 3 points.</b> Clarify the meaning of the arrows and curves. State field units and scale conversion. Include a fourth warning about the idealization or viewpoint.</li></ul><h4>Alternative approach</h4><p>A carefully specified animation or interactive representation is acceptable. The key is to map visual channels to physical variables and disclose limitations.</p><h4>Common errors</h4><p>A single snapshot at <span class=\"fl-inline\">t=0</span> would show zero magnetic field everywhere in this standing wave. Use the signed spatial factors or a second instant to identify the permanent nodes.</p>"
 },
 "FRQ-13": {
  "page": 45,
  "why": "<p><b>(a)</b> A calibrated spectrometer sorts incident field energy by wavelength and records a response at each viewing direction. The resulting surface or family of curves can reveal peaks, widths, and shifts in infrared, ultraviolet, radio, or fine visible detail that unaided senses cannot resolve. The graph is an operational representation linked to fields through detector response.</p><p><b>(b)</b> Keep the source geometry fixed. Calibrate wavelength against known lines and collect dark and reference spectra. At each angle fit the peak and its uncertainty, repeat in reverse order to test drift and check a stationary control line. For independent estimates, compare the shift to</p><span class=\"fl-display\">\\sigma_{\\Delta\\lambda}=\\sqrt{\\sigma_1^2+\\sigma_2^2}.</span><p>Shared calibration errors require a covariance correction. A shift following the control line suggests an instrumental cause.</p><p><b>(c)</b> Raw counts and settings are data. Calibration converts counts to intensity and pixels to wavelength. A scattering or interference model explains the angular peak trajectory. Whether the plot is beautiful is a personal or cultural judgment that may motivate attention but does not validate the model. Reporting these layers separately prevents aesthetic preference from masquerading as evidence.</p><p><b>(d)</b> The operator <span class=\"fl-inline\">\\nabla^2-c^{-2}\\partial_t^2</span> is unchanged by spatial rotations. Its structure motivates asking which transformations involving time also preserve the wave equation. A broader theory must specify how fields and sources transform and predict measurable effects. Actual boundary conditions can break symmetries of the operator even when the underlying equation retains them.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the measured wavelength and angle axes. Link intensity to detector calibration. Explain a feature inaccessible to direct vision.</li><li><b>Part (b), 3 points.</b> Calibrate and subtract backgrounds. Estimate angular peak shifts with uncertainties. Control instrumental drift.</li><li><b>Part (c), 3 points.</b> Separate raw data and calibration. Identify a testable physical explanation. Keep aesthetic judgment distinct from evidence.</li><li><b>Part (d), 3 points.</b> Identify a specific symmetry. Propose what a broader theory must specify. Explain the need for experimental and boundary checks.</li></ul><h4>Alternative approach</h4><p>Any nonvisible spectral band or angularly resolved field measurement is acceptable if calibration and uncertainty are explicit.</p><h4>Common errors</h4><p>Peak comparisons require calibrated wavelengths and a drift control. A visually pleasing symmetry in the graph cannot establish the underlying dynamics.</p>"
 },
 "FRQ-14": {
  "page": 47,
  "why": "<p><b>(a)</b> Work at <span class=\"fl-inline\">r&gt;0</span>, with primes denoting derivatives of the radial function. Differentiate <span class=\"fl-inline\">r^2=x^2+y^2+z^2</span> holding <span class=\"fl-inline\">y,z</span> fixed,</p><span class=\"fl-display\">2r\\partial_xr=2x,\\qquad \\partial_xr=x/r.</span><p>The chain rule then gives <span class=\"fl-inline\">\\partial_x\\psi=(x/r)\\psi'</span>.</p><p><b>(b)</b> Each factor in <span class=\"fl-inline\">(x/r)\\psi'</span> depends on <span class=\"fl-inline\">x</span>. Since <span class=\"fl-inline\">\\partial_x(x/r)=1/r-x^2/r^3</span>, the product rule gives</p><span class=\"fl-display\">\\partial_x^2\\psi=\\frac{x^2}{r^2}\\psi''+\\left(\\frac1r-\\frac{x^2}{r^3}\\right)\\psi'.</span><p>The <span class=\"fl-inline\">y,z</span> expressions follow by replacing <span class=\"fl-inline\">x</span> with <span class=\"fl-inline\">y</span> and <span class=\"fl-inline\">z</span>, respectively, with the same <span class=\"fl-inline\">r</span> throughout.</p><p><b>(c)</b> In the sum of all three expressions, the multiplier of <span class=\"fl-inline\">\\psi''</span> is <span class=\"fl-inline\">(x^2+y^2+z^2)/r^2=1</span>. The coefficient of <span class=\"fl-inline\">\\psi'</span> is <span class=\"fl-inline\">3/r-r^2/r^3=2/r</span>. Hence</p><span class=\"fl-display\">\\nabla^2\\psi=\\psi''+\\frac{2}{r}\\psi'.</span><p>For <span class=\"fl-inline\">\\psi=r^2</span> this gives six, also the sum of the three Cartesian second derivatives.</p><p><b>(d)</b> The product rule gives <span class=\"fl-inline\">(r\\psi)'=\\psi+r\\psi'</span> and</p><span class=\"fl-display\">\\frac{(r\\psi)''}{r}=\\frac{2\\psi'+r\\psi''}{r}=\\nabla^2\\psi.</span><p>The division requires positive radius. A smooth field may have a well-defined limit at zero. A singular exterior solution needs a separate check for a source at the origin.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify the variables held fixed. Differentiate the radius. Apply the chain rule to the field.</li><li><b>Part (b), 3 points.</b> Differentiate the direction factor. Differentiate the radial derivative. Extend to the remaining coordinates.</li><li><b>Part (c), 3 points.</b> Sum the second-derivative coefficients. Sum the first-derivative coefficients. State or check the full radial expression.</li><li><b>Part (d), 3 points.</b> Differentiate the product twice. Recover the compact form. State the positive-radius restriction.</li></ul><h4>Alternative approach</h4><p>A divergence-theorem derivation of the radial Laplacian is acceptable if it obtains both terms and clearly states positive radius.</p><h4>Common errors</h4><p>The factor <span class=\"fl-inline\">x/r</span> is a direction cosine that changes as <span class=\"fl-inline\">x</span> varies. Treating it as constant drops the geometric spreading term.</p>"
 },
 "FRQ-15": {
  "page": 48,
  "why": "<p><b>(a)</b> In the exterior radial domain <span class=\"fl-inline\">r&gt;0</span>, let <span class=\"fl-inline\">u=r\\psi</span>. The scalar wave equation becomes</p><span class=\"fl-display\">\\frac1r\\partial_r^2(r\\psi)-c^{-2}\\partial_t^2\\psi=0.</span><p>Multiplying by <span class=\"fl-inline\">r</span> and using <span class=\"fl-inline\">\\partial_t^2 u=r\\partial_t^2\\psi</span> gives</p><span class=\"fl-display\">\\partial_r^2u-c^{-2}\\partial_t^2u=0.</span><p>This is the one-dimensional wave equation on the positive half-line.</p><p><b>(b)</b> The solution for <span class=\"fl-inline\">u</span> is the sum of two characteristic profiles. Undoing the rescaling gives</p><span class=\"fl-display\">\\psi(r,t)=\\frac{f(t-r/c)+g(t+r/c)}{r}.</span><p>The data set their shapes and may relate them. For example, a bounded extension through the center requires <span class=\"fl-inline\">f(t)+g(t)=0</span> there.</p><p><b>(c)</b> Fixed <span class=\"fl-inline\">t-r/c</span> requires <span class=\"fl-inline\">dr/dt=c</span>, so <span class=\"fl-inline\">f</span> moves outward. Fixed <span class=\"fl-inline\">t+r/c</span> gives <span class=\"fl-inline\">dr/dt=-c</span>, so <span class=\"fl-inline\">g</span> moves inward. Both solve the exterior equation. No incoming radiation is an extra condition used for an isolated emitter.</p><p><b>(d)</b> The scalar solution captures travel delays and the geometric amplitude factor. To construct electromagnetic radiation one must also supply the electric and magnetic vector fields, satisfy both divergences and both curl laws and match the source. The leading far fields are transverse with direction-dependent polarization. A rotationally symmetric vector pointing radially cannot supply a nonzero transverse radiation field.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Insert the radial Laplacian. Rescale the field. Obtain the half-line equation.</li><li><b>Part (b), 3 points.</b> Construct both traveling terms. Divide by radius. State how data or regularity restrict them.</li><li><b>Part (c), 3 points.</b> Track each argument. Assign outward and inward motion. Explain the need for boundary information.</li><li><b>Part (d), 3 points.</b> Identify what the scalar model predicts. Give Maxwell's vector restrictions. Explain the need for angular polarization structure.</li></ul><h4>Alternative approach</h4><p>A construction with variables <span class=\"fl-inline\">r-ct</span> and <span class=\"fl-inline\">r+ct</span> is equivalent after rescaling or reversing the profile arguments.</p><h4>Common errors</h4><p>The one-dimensional profiles add to <span class=\"fl-inline\">r\\psi</span>. Forgetting the final division would predict a constant amplitude on a growing spherical surface.</p>"
 },
 "FRQ-16": {
  "page": 49,
  "why": "<p><b>(a)</b> Compare a feature arriving at <span class=\"fl-inline\">(r_1,t_1)</span> and <span class=\"fl-inline\">(r_2,t_2)</span> along the same ray. Matching retarded time requires <span class=\"fl-inline\">t_2-t_1=(r_2-r_1)/c</span>. The numerator of <span class=\"fl-inline\">\\psi=f(t-r/c)/r</span> is then unchanged,</p><span class=\"fl-display\">r_2\\psi_2=r_1\\psi_1.</span><p>Thus the field amplitude falls as <span class=\"fl-inline\">1/r</span>.</p><p><b>(b)</b> Consider a fixed small solid angle <span class=\"fl-inline\">d\\Omega</span> containing outward power <span class=\"fl-inline\">dP</span>. Its cross section at radius <span class=\"fl-inline\">r</span> is <span class=\"fl-inline\">r^2d\\Omega</span>. Without losses or redistribution,</p><span class=\"fl-display\">I(r)r^2d\\Omega=dP,\\qquad I\\propto r^{-2}.</span><p>Since a radiation field's intensity is quadratic in amplitude, this independently recovers the amplitude scaling.</p><p><b>(c)</b> The radius grows by <span class=\"fl-inline\">40/8.0=5</span>. The two ratios are</p><span class=\"fl-display\">E_2=30\\frac{8.0}{40}\\,\\mathrm{V/m}=6.0\\,\\mathrm{V/m},</span><span class=\"fl-display\">\\frac{I_2}{I_1}=\\left(\\frac{8.0}{40}\\right)^2=\\frac1{25}.</span><p>The patch area is 25 times larger, so the power crossing it is unchanged.</p><p><b>(d)</b> The simple laws require an exterior lossless far zone, comparison along the same angular direction and retarded feature, and a localized source. Absorption, scattering, focusing, apertures, changing angular pattern, near-field terms, or a radius comparable to source size can modify observed scaling. The point-source form is invalid at its center.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Track one retarded feature. Hold its angular direction fixed. Obtain the amplitude ratio.</li><li><b>Part (b), 3 points.</b> Use fixed power in an angular patch. Calculate the growing area. Derive intensity and its relation to amplitude.</li><li><b>Part (c), 3 points.</b> Determine the radius ratio. Calculate the new field with units. Square the ratio for intensity.</li><li><b>Part (d), 3 points.</b> State the lossless far-zone assumptions. Give a propagation effect that alters scaling. Explain the near-source or comparison limits.</li></ul><h4>Alternative approach</h4><p>A Poynting-vector calculation earns full credit. Numerical values with sensible rounding are accepted.</p><h4>Common errors</h4><p>Compare the same part of the pulse at its two arrival times. Squaring the geometric factor twice would apply the intensity law to the field itself.</p>"
 },
 "FRQ-17": {
  "page": 50,
  "why": "<p><b>(a)</b> Substituting <span class=\"fl-inline\">u=r\\psi</span> gives <span class=\"fl-inline\">\\partial_t^2u=c^2\\partial_r^2u</span> in the exterior. The second derivatives produce the same squared factor for either sign of the traveling argument. Thus</p><span class=\"fl-display\">u=f(t-r/c)+g(t+r/c)</span><p>includes expanding and converging solutions at positive radius.</p><p><b>(b)</b> For a source switched on in otherwise quiet space, require no incident wave from the outer boundary and no earlier free pulse. Then the outgoing solution uses the source history at <span class=\"fl-inline\">t-r/c</span>. In the radial model the outgoing condition is particularly simple,</p><span class=\"fl-display\">(\\partial_t+c\\partial_r)(r\\psi)=0.</span><p>It holds for <span class=\"fl-inline\">f(t-r/c)</span> and excludes a changing incoming profile.</p><p><b>(c)</b> Place synchronized emitters around a target. For distance <span class=\"fl-inline\">R_i</span> from element <span class=\"fl-inline\">i</span> to the focus, choose its emission time to be <span class=\"fl-inline\">t_f-R_i/c</span>. Adjust phases and polarization for coherent arrival at <span class=\"fl-inline\">t_f</span>. Finite aperture and bandwidth limit the focus. The array supplies the inward energy that was excluded from the isolated-source problem.</p><p><b>(d)</b> Under time reversal in vacuum the electric field is even and the magnetic field and currents reverse. Thus the Poynting vector reverses, exchanging emission and convergence. Reversing a complete laboratory event would also require preparing the distant fields and reversing the evolution of the emitter and absorbers. Ordinary boundary and initial data select one of these histories.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the reduced equation. Check why both signs work. State the two directions.</li><li><b>Part (b), 3 points.</b> Specify the preparation. State the outgoing condition. Connect it to retarded time.</li><li><b>Part (c), 3 points.</b> Give a physical focusing arrangement. Coordinate travel times or phases. Account for finite coverage and input energy.</li><li><b>Part (d), 3 points.</b> Transform the fields and sources. Reverse the energy direction. Explain the physical preparation.</li></ul><h4>Alternative approach</h4><p>A Green-function discussion using retarded and advanced solutions is acceptable if the role of boundary conditions is explicit.</p><h4>Common errors</h4><p>Inward propagation carries positive energy with negative outward flux. Choosing an outgoing condition imposes a physical preparation on the exterior solutions.</p>"
 },
 "FRQ-18": {
  "page": 51,
  "why": "<p><b>(a)</b> For smooth <span class=\"fl-inline\">f</span> and small positive <span class=\"fl-inline\">r</span>,</p><span class=\"fl-display\">\\psi=\\frac{f(t-r/c)}{r}=\\frac{f(t)}r-\\frac{f'(t)}c+O(r).</span><p>At times with <span class=\"fl-inline\">f(t)\\ne0</span> the leading term diverges. A zero at one instant does not make the outgoing history regular. The reduction to a one-dimensional wave equation used division by <span class=\"fl-inline\">r</span> and only holds in the exterior.</p><p><b>(b)</b> For the electrostatic comparison, <span class=\"fl-inline\">\\nabla^2(1/r)=0</span> when <span class=\"fl-inline\">r&gt;0</span>. Yet for any sphere centered on the origin,</p><span class=\"fl-display\">\\oint -\\nabla(1/r)\\cdot d\\mathbf a</span><span class=\"fl-display\">=\\frac{1}{r^2}4\\pi r^2=4\\pi.</span><p>The nonzero flux identifies the excluded charge after restoring the usual potential coefficient. A homogeneous exterior equation can likewise coexist with central emission.</p><p><b>(c)</b> In the electromagnetic analogy, integrate energy conservation over the interior. For fields with energy <span class=\"fl-inline\">U</span> and outward power <span class=\"fl-inline\">P_{\\rm out}</span>,</p><span class=\"fl-display\">P_{\\rm out}=-\\int_V\\mathbf j\\cdot\\mathbf E\\,dV-\\frac{dU}{dt}.</span><p>A transient can drain previously stored energy. Sustained emission with bounded storage and no incoming wave requires work by an interior source or energy supplied through an inner boundary. This accounting complements the scalar singularity test.</p><p><b>(d)</b> A finite antenna or current distribution makes fields finite and complicated inside and near the source. At distances large compared with source size and appropriate wavelength scale, the leading radiation retains retarded time, transverse geometry, angular pattern, and <i>1/r</i> amplitude. The singular core is replaced, but the far asymptotic behavior remains.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Inspect the numerator as radius shrinks. Identify the singular term. Restrict the exterior argument to positive radii.</li><li><b>Part (b), 3 points.</b> Identify the exterior Laplacian. Evaluate the closed flux. Explain the missing central source.</li><li><b>Part (c), 3 points.</b> Integrate outward energy flow. Include the change in stored energy. Identify the required supply for sustained emission.</li><li><b>Part (d), 3 points.</b> Replace the point model with an extended source. Specify a far-zone limit. Recover the angular, delayed inverse-radius field.</li></ul><h4>Alternative approach</h4><p>A distributional delta-function explanation is accepted. A conservation-law argument alone can earn full credit if the excluded domain is clear.</p><h4>Common errors</h4><p>A nonzero instantaneous flux through one sphere can come from energy already in transit. Use the full time balance and the behavior at the excluded center.</p>"
 },
 "FRQ-19": {
  "page": 52,
  "why": "<p><b>(a)</b> Far radiation is predominantly transverse, electric and magnetic fields are nearly in phase with <i>E=cB</i>, amplitude scales as <i>1/r</i>, and average Poynting flux is outward and scales as <i>1/r<sup>2</sup></i>. Near fields may have longitudinal components, different electric-magnetic phase and ratios, faster radial falloff, and energy that returns toward the source over a cycle.</p><p><b>(b)</b> For a fixed direction with a nonzero leading radiation coefficient <span class=\"fl-inline\">A</span>, write the field amplitude as</p><span class=\"fl-display\">F=\\frac{A}{r}\\left(1+\\frac{B/A}{r}+\\frac{C/A}{r^2}\\right).</span><p>The relative corrections vanish with increasing radius and the leading intensity falls as <span class=\"fl-inline\">1/r^2</span>. A nodal direction with <span class=\"fl-inline\">A=0</span> is an exception. Large ratios of coefficients delay the onset of this limit.</p><p><b>(c)</b> A detector of transverse radius <span class=\"fl-inline\">a</span> at range <span class=\"fl-inline\">r</span> samples normals varying by order <span class=\"fl-inline\">a/r</span>. At its edge the extra path length is</p><span class=\"fl-display\">\\sqrt{r^2+a^2}-r\\simeq\\frac{a^2}{2r}.</span><p>If <span class=\"fl-inline\">a/r\\ll1</span>, <span class=\"fl-inline\">ka^2/(2r)\\ll1</span> and the angular pattern changes little across the aperture, the field locally resembles a plane wave along <span class=\"fl-inline\">\\hat{\\mathbf r}</span>. The global wavefront remains curved.</p><p><b>(d)</b> At several radii along a fixed nonnodal ray, measure calibrated complex transverse and longitudinal components. Compare <span class=\"fl-inline\">r|E_\\perp|</span>, <span class=\"fl-inline\">r|B_\\perp|</span> and <span class=\"fl-inline\">r^2\\langle S_r\\rangle</span> at matched source phase or retarded time. Check the longitudinal fraction, <span class=\"fl-inline\">|E|/(c|B|)</span> and relative phase. Declare tolerances and find the first radius beyond which all tests hold at successive stations. Include wavelength, source size, alignment, reflections and probe disturbance in the uncertainty.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Compare field directions and electric–magnetic phase. Check the amplitude ratio and distance scaling. Compare cycle-averaged outward power with reactive exchange.</li><li><b>Part (b), 3 points.</b> Factor the radiation term. Compare the relative decay rates. Address angular zeros or large coefficients.</li><li><b>Part (c), 3 points.</b> Estimate angular variation. Estimate phase variation. State the local approximation limits.</li><li><b>Part (d), 3 points.</b> Measure both fields at multiple ranges. Compare scaled amplitudes, flux and phase. Specify a sustained tolerance and experimental controls.</li></ul><h4>Alternative approach</h4><p>Other quantitative far-zone criteria are acceptable. A source-specific criterion using aperture size and wavelength earns credit with assumptions.</p><h4>Common errors</h4><p>The product of a complex field with <span class=\"fl-inline\">r</span> still carries a propagation phase. Compare magnitudes or compensate that phase before testing radial convergence.</p>"
 },
 "FRQ-20": {
  "page": 54,
  "why": "<p><b>(a)</b> Specify source current and charge distribution, dimensions, orientation, time waveform, energy supply, and environment. For fields specify observation position, retarded time, angular direction, polarization, spectrum, and near- or far-zone status. For detectors specify aperture, orientation, bandwidth, phase response, sampling, calibration, noise, and timing. State boundaries, reflectors, absorbers, and whether free-space equations apply along the path.</p><p><b>(b)</b> On a locally plane, source-free patch, use the spectrum of the pulse. Each positive-frequency component satisfies</p><span class=\"fl-display\">\\omega=c|\\mathbf k|,\\qquad \\mathbf k\\cdot\\mathbf E_0=0,</span><span class=\"fl-display\">\\mathbf B_0=\\frac{\\mathbf k\\times\\mathbf E_0}{\\omega}.</span><p>Sum the modes with their measured or predicted phases and take the real fields. Apply the detector's angular and frequency response. A large aperture or a near-zone receiver may require the full curved-wave solution.</p><p><b>(c)</b> For retarded time <span class=\"fl-inline\">s=t-r/c</span> write the leading radiation fields as</p><span class=\"fl-display\">\\mathbf E\\simeq\\mathbf F(\\hat{\\mathbf r},s)/r,</span><span class=\"fl-display\">\\mathbf B\\simeq\\hat{\\mathbf r}\\times\\mathbf E/c.</span><p>At matched <span class=\"fl-inline\">s</span> the radial energy flux integrated over the whole sphere gives</p><span class=\"fl-display\">P(s)\\simeq\\int r^2 S_r(r,s+r/c)\\,d\\Omega.</span><p>Integrate over the pulse and compare with net source work after changes in storage, losses and any returned energy, counting each transfer once. Only the power intercepted within the detector's effective area and converted by its calibrated response contributes to its record.</p><p><b>(d)</b> Time the leading edge at several ranges to test speed. Measure amplitude along one ray to test inverse-radius decay. Compare orthogonal probe phases to check polarization. Measure the magnetic field to test the predicted ratio and energy direction. Scan the angular pattern to estimate radiated energy and compare with source work. Repeat with a rotated transmitter or altered reflectors to separate alignment and multipath effects.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify source history, geometry and power. Specify propagation data and boundaries. Specify the detector response and uncertainties.</li><li><b>Part (b), 3 points.</b> State the approximation region. Construct transverse electric and magnetic modes. Reconstruct the signal and address breakdown.</li><li><b>Part (c), 3 points.</b> State the retarded angular field. Integrate outward flux over area and time. Balance source energy and distinguish captured energy.</li><li><b>Part (d), 3 points.</b> Match at least five measurements to predictions. Include timing, vector and power information. Use a discriminating control.</li></ul><h4>Alternative approach</h4><p>A block diagram or parameter table is acceptable. Any five independent measurements earn full credit if each tests a stated model relation.</p><h4>Common errors</h4><p>A local plane approximation gives the relation between nearby fields. It cannot be extended over the entire sphere to estimate total energy without the distance and angular factors.</p>"
 }
});
