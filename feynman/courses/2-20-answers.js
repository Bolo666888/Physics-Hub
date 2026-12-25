Feynman.add('2-20', 'answers', {
 "MCQ-01": {
  "answer": "D",
  "page": 5,
  "why": "<p>In the region of interest set <span class=\"fl-inline\">\\rho=0</span> and <span class=\"fl-inline\">\\mathbf j=\\mathbf0</span>. The curl laws still allow changing fields. For instance, a pulse launched earlier can cross the region after its source has switched off. Its history enters through the initial or boundary data.</p>",
  "other": {
   "A": "<p>Traveling vacuum fields are allowed.</p>",
   "B": "<p>Zero is only one homogeneous solution.</p>",
   "C": "<p>The term describes the local domain, not all history.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 5,
  "why": "<p>With <span class=\"fl-inline\">\\mathbf j=0</span>, the magnetic curl law in vacuum becomes</p><span class=\"fl-display\">\\nabla\\times\\mathbf B=\\mu_0\\epsilon_0\\partial_t\\mathbf E</span><span class=\"fl-display\">=c^{-2}\\partial_t\\mathbf E.</span><p>The displacement term remains. Dropping it would remove the coupling that sustains a moving wave.</p>",
  "other": {
   "A": "<p>Magnetic divergence is zero.</p>",
   "B": "<p>Faraday's law has a minus sign.</p>",
   "C": "<p>That explicitly includes a charge source.</p>"
  }
 },
 "MCQ-03": {
  "answer": "D",
  "page": 6,
  "why": "<p>Faraday's law already contains one curl. Applying a second curl produces</p><span class=\"fl-display\">\\nabla\\times(\\nabla\\times\\mathbf E)</span><span class=\"fl-display\">=\\nabla(\\nabla\\cdot\\mathbf E)-\\nabla^2\\mathbf E.</span><p>In vacuum without charge the first term on the right vanishes. The minus sign in front of the Laplacian then cancels the minus sign in Faraday's law.</p>",
  "other": {
   "A": "<p>The operations and dimensions do not match.</p>",
   "B": "<p>Divergence of a curl is zero.</p>",
   "C": "<p>The sign and divergence term are missing.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 6,
  "why": "<p>Consider <span class=\"fl-inline\">\\mathbf E=\\hat{\\mathbf x}F(x-ct)</span> for a smooth nonconstant <span class=\"fl-inline\">F</span>. Every component solves the wave equation, yet <span class=\"fl-inline\">\\nabla\\cdot\\mathbf E=F'(x-ct)</span> violates vacuum Gauss's law somewhere. A candidate field pair must satisfy both first-order curl relations as well as both divergence conditions.</p>",
  "other": {
   "A": "<p>Electric and magnetic fields are vector waves.</p>",
   "C": "<p>They do in source-free vacuum.</p>",
   "D": "<p>It contains a second time derivative.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 7,
  "why": "<p>With no <span class=\"fl-inline\">y</span> or <span class=\"fl-inline\">z</span> dependence, the divergence and longitudinal magnetic curl relations reduce to</p><span class=\"fl-display\">\\partial_x E_x=0,\\qquad \\partial_t E_x=c^2(\\nabla\\times\\mathbf B)_x=0.</span><p>Both derivatives vanish. Any longitudinal electric field is a constant background. The oscillating wave is transverse.</p>",
  "other": {
   "A": "<p>That would generally violate zero divergence.</p>",
   "C": "<p>Zero spatial derivative forbids this.</p>",
   "D": "<p>The two dynamic longitudinal components vanish independently. Maxwell's equations do not tie the constant longitudinal backgrounds to each other.</p>"
  }
 },
 "MCQ-06": {
  "answer": "B",
  "page": 7,
  "why": "<p>Use the right-handed coordinate axes. For a single vacuum wave traveling along <span class=\"fl-inline\">+x</span>,</p><span class=\"fl-display\">\\mathbf B=\\frac{1}{c}\\hat{\\mathbf x}\\times(E_y\\hat{\\mathbf y})</span><span class=\"fl-display\">=\\frac{E_y}{c}\\hat{\\mathbf z}.</span><p>The magnetic component reverses when <span class=\"fl-inline\">E_y</span> changes sign. Their cross product always sends energy along <span class=\"fl-inline\">+x</span> when the fields are nonzero.</p>",
  "other": {
   "A": "<p>The longitudinal dynamic component vanishes.</p>",
   "C": "<p>A time-varying electric plane wave requires a magnetic field.</p>",
   "D": "<p>That would be parallel to the electric field.</p>"
  }
 },
 "MCQ-07": {
  "answer": "B",
  "page": 8,
  "why": "<p>Take a recognizable feature of <span class=\"fl-inline\">f</span> at argument <span class=\"fl-inline\">\\xi_0</span>. At later times that feature satisfies <span class=\"fl-inline\">x-ct=\\xi_0</span>, hence</p><span class=\"fl-display\">x(t)=\\xi_0+ct.</span><p>Its slope in a plot of position versus time is <span class=\"fl-inline\">+c</span>. The shape translates without stretching.</p>",
  "other": {
   "A": "<p>That corresponds to <i>x+ct</i>.</p>",
   "C": "<p>Its features change position with time.</p>",
   "D": "<p>The dimensions and fixed-phase condition give speed <i>c</i>.</p>"
  }
 },
 "MCQ-08": {
  "answer": "A",
  "page": 8,
  "why": "<p>Follow the crest initially at <span class=\"fl-inline\">x_0</span>. Since the argument <span class=\"fl-inline\">x+ct</span> must stay equal to <span class=\"fl-inline\">x_0</span>, its new position is <span class=\"fl-inline\">x_0-ct</span>. After a time <span class=\"fl-inline\">\\Delta t</span> the crest has moved <span class=\"fl-inline\">c\\Delta t</span> toward negative <span class=\"fl-inline\">x</span>.</p>",
  "other": {
   "B": "<p>The fixed-feature motion is definite.</p>",
   "C": "<p>This is a one-dimensional profile.</p>",
   "D": "<p>That requires <i>x-ct</i>.</p>"
  }
 },
 "MCQ-09": {
  "answer": "C",
  "page": 9,
  "why": "<p>Use the coordinates <span class=\"fl-inline\">u=x-ct</span> and <span class=\"fl-inline\">v=x+ct</span>. The one-dimensional wave equation becomes <span class=\"fl-inline\">4\\partial_u\\partial_v\\psi=0</span>. Integrate first in <span class=\"fl-inline\">v</span> and then in <span class=\"fl-inline\">u</span> to obtain</p><span class=\"fl-display\">\\psi(x,t)=f(x-ct)+g(x+ct).</span><p>Two independent functions allow the initial displacement and initial velocity to be specified.</p>",
  "other": {
   "A": "<p>Separate arbitrary functions do not generally satisfy the equation.</p>",
   "B": "<p>Many nonzero solutions exist.</p>",
   "D": "<p>A function of <span class=\"fl-inline\">x^2-c^2t^2=uv</span> alone ties the two traveling coordinates together. Even the simple choice <span class=\"fl-inline\">\\psi=uv</span> has a nonzero mixed derivative.</p>"
  }
 },
 "MCQ-10": {
  "answer": "A",
  "page": 9,
  "why": "<p>The cosine addition formula gives</p><span class=\"fl-display\">2\\cos(kx)\\cos(\\omega t)</span><span class=\"fl-display\">=\\cos(kx-\\omega t)+\\cos(kx+\\omega t).</span><p>With <span class=\"fl-inline\">\\omega=ck</span>, the first term travels right and the second left. Their sum has fixed nodes wherever <span class=\"fl-inline\">\\cos(kx)=0</span>. Each term solves the linear equation, so their sum does too.</p>",
  "other": {
   "B": "<p>Each constituent travels at <i>c</i>.</p>",
   "C": "<p>Its time dependence is nonzero.</p>",
   "D": "<p>They are superpositions within it.</p>"
  }
 },
 "MCQ-11": {
  "answer": "A",
  "page": 10,
  "why": "<p>A feature observed at <span class=\"fl-inline\">x&gt;0</span> and time <span class=\"fl-inline\">t</span> left the origin at <span class=\"fl-inline\">t_s</span> satisfying <span class=\"fl-inline\">c(t-t_s)=x</span>. Hence</p><span class=\"fl-display\">t_s=t-\\frac{x}{c}.</span><p>For example, a detector <span class=\"fl-inline\">3\\,\\mathrm m</span> away observes the source about <span class=\"fl-inline\">10\\,\\mathrm{ns}</span> later.</p>",
  "other": {
   "B": "<p>It has time units.</p>",
   "C": "<p>That would be advanced rather than retarded.</p>",
   "D": "<p>The subtraction is the travel delay.</p>"
  }
 },
 "MCQ-12": {
  "answer": "D",
  "page": 10,
  "why": "<p>For a harmonic vacuum wave, Faraday's law gives <span class=\"fl-inline\">\\mathbf k\\times\\mathbf E=\\omega\\mathbf B</span>. Put <span class=\"fl-inline\">\\mathbf k=(\\omega/c)\\hat{\\mathbf n}</span> and divide by <span class=\"fl-inline\">\\omega</span>,</p><span class=\"fl-display\">\\mathbf B=c^{-1}\\hat{\\mathbf n}\\times\\mathbf E.</span><p>The magnetic field is perpendicular to both vectors. All frequencies traveling in this direction in vacuum share the same relation.</p>",
  "other": {
   "A": "<p>This is a scalar and transversality makes it zero.</p>",
   "B": "<p>The magnitude factor is inverted.</p>",
   "C": "<p>The fields have different units and directions.</p>"
  }
 },
 "MCQ-13": {
  "answer": "A",
  "page": 11,
  "why": "<p>Substitute the magnetic field in the ordered cross product. Since <span class=\"fl-inline\">\\hat{\\mathbf n}\\cdot\\mathbf E=0</span>, the triple product simplifies to</p><span class=\"fl-display\">\\mathbf E\\times\\mathbf B</span><span class=\"fl-display\">=\\frac1c\\mathbf E\\times(\\hat{\\mathbf n}\\times\\mathbf E)=\\frac{E^2}{c}\\hat{\\mathbf n}.</span><p>Dividing by <span class=\"fl-inline\">\\mu_0</span> gives the Poynting vector, so energy flows forward even when both fields reverse sign.</p>",
  "other": {
   "B": "<p>With physical fields it points along energy flow.</p>",
   "C": "<p>The cross product is a vector.</p>",
   "D": "<p>A cross product is perpendicular to both factors.</p>"
  }
 },
 "MCQ-14": {
  "answer": "A",
  "page": 11,
  "why": "<p>Transversality makes the magnitude of <span class=\"fl-inline\">\\hat{\\mathbf n}\\times\\mathbf E</span> equal to <span class=\"fl-inline\">E</span>. Thus <span class=\"fl-inline\">B_0=E_0/c</span>, or</p><span class=\"fl-display\">E_0=cB_0.</span><p>A magnetic amplitude of <span class=\"fl-inline\">2\\,\\mathrm{\\mu T}</span> means an electric amplitude of about <span class=\"fl-inline\">600\\,\\mathrm{V/m}</span>. The units follow from <span class=\"fl-inline\">1\\,\\mathrm T=1\\,\\mathrm{V\\,s/m^2}</span>.</p>",
  "other": {
   "B": "<p>The factor is inverted.</p>",
   "C": "<p>This ignores the SI unit difference.</p>",
   "D": "<p>This has wrong dimensions and scaling.</p>"
  }
 },
 "MCQ-15": {
  "answer": "C",
  "page": 12,
  "why": "<p>Substitute a mode <span class=\"fl-inline\">e^{i(\\mathbf k\\cdot\\mathbf r-\\omega t)}</span> into the vacuum wave equation. The Laplacian gives <span class=\"fl-inline\">-|\\mathbf k|^2</span> times the mode and the time derivative twice gives <span class=\"fl-inline\">-\\omega^2</span> times it. For positive angular frequency,</p><span class=\"fl-display\">-|\\mathbf k|^2+\\frac{\\omega^2}{c^2}=0,</span><span class=\"fl-display\">\\omega=c|\\mathbf k|.</span>",
  "other": {
   "A": "<p>This does not have frequency dimensions.</p>",
   "B": "<p>Dynamic radiation has nonzero frequency.</p>",
   "D": "<p>The speed factor is inverted dimensionally.</p>"
  }
 },
 "MCQ-16": {
  "answer": "A",
  "page": 12,
  "why": "<p>Move one wavelength along the wave vector while holding time fixed. The phase then advances by one full turn,</p><span class=\"fl-display\">|\\mathbf k|\\lambda=2\\pi,\\qquad \\lambda=\\frac{2\\pi}{|\\mathbf k|}.</span><p>Doubling the wave number halves the spacing of neighboring crests.</p>",
  "other": {
   "B": "<p>The dependence is inverted.</p>",
   "C": "<p>That combination is angular frequency.</p>",
   "D": "<p>This has wrong dimensions.</p>"
  }
 },
 "MCQ-17": {
  "answer": "C",
  "page": 13,
  "why": "<p>At fixed <span class=\"fl-inline\">t</span> and phase <span class=\"fl-inline\">\\phi_0</span>, all positions satisfy <span class=\"fl-inline\">\\mathbf k\\cdot\\mathbf r=\\omega t+\\phi_0</span>. Subtract this equation at two points on the same phase surface,</p><span class=\"fl-display\">\\mathbf k\\cdot(\\mathbf r_2-\\mathbf r_1)=0.</span><p>Every displacement within that surface is perpendicular to the same nonzero wave vector. The surface is a plane.</p>",
  "other": {
   "A": "<p>A single plane-wave phase is not radial.</p>",
   "B": "<p>The specified phase has planar geometry.</p>",
   "D": "<p>The surface is two-dimensional and set by the wave vector.</p>"
  }
 },
 "MCQ-18": {
  "answer": "A",
  "page": 13,
  "why": "<p>Take a fixed phase <span class=\"fl-inline\">\\mathbf k\\cdot\\mathbf r-\\omega t</span>. Its normal displacement obeys <span class=\"fl-inline\">|\\mathbf k|\\Delta s=\\omega\\Delta t</span>. For <span class=\"fl-inline\">\\omega&gt;0</span>, the normal speed is positive along <span class=\"fl-inline\">\\mathbf k</span>,</p><span class=\"fl-display\">v_{\\rm ph}=\\omega/|\\mathbf k|.</span><p>This is the velocity of a phase plane. The electric vector may oscillate along either transverse axis.</p>",
  "other": {
   "B": "<p>Electric field is transverse to it.</p>",
   "C": "<p>Magnetic field is also transverse.</p>",
   "D": "<p>Source geometry need not align with a remote wave vector.</p>"
  }
 },
 "MCQ-19": {
  "answer": "D",
  "page": 14,
  "why": "<p>Resolve the electric amplitude along the wave vector and two perpendicular axes. The source-free equation <span class=\"fl-inline\">\\mathbf k\\cdot\\mathbf E_0=0</span> removes the parallel component. For example, if <span class=\"fl-inline\">\\mathbf k</span> points along <span class=\"fl-inline\">z</span>, one may choose <span class=\"fl-inline\">E_x,E_y</span> independently and then infer <span class=\"fl-inline\">\\mathbf B</span> from Faraday's law.</p>",
  "other": {
   "A": "<p>One is constrained by transversality.</p>",
   "B": "<p>Dynamic longitudinal vacuum plane waves are excluded.</p>",
   "C": "<p>Magnetic field is fixed once direction and transverse electric field are known.</p>"
  }
 },
 "MCQ-20": {
  "answer": "C",
  "page": 15,
  "why": "<p>Suppose the transverse components are <span class=\"fl-inline\">E_x=a\\cos\\theta</span> and <span class=\"fl-inline\">E_y=b\\cos\\theta</span>. Then</p><span class=\"fl-display\">\\mathbf E=(a\\hat{\\mathbf x}+b\\hat{\\mathbf y})\\cos\\theta.</span><p>The vector changes length and sign along a fixed line. A phase difference of <span class=\"fl-inline\">\\pi</span> just replaces <span class=\"fl-inline\">b</span> with <span class=\"fl-inline\">-b</span>, giving another line.</p>",
  "other": {
   "A": "<p>At a <span class=\"fl-inline\">60^\\circ</span> phase difference, one component is generally nonzero when the other crosses zero. The tip traces a nondegenerate ellipse.</p>",
   "B": "<p>That produces circular polarization when amplitudes also match.</p>",
   "D": "<p>That is not a vacuum plane-wave polarization.</p>"
  }
 },
 "MCQ-21": {
  "answer": "C",
  "page": 15,
  "why": "<p>Let <span class=\"fl-inline\">E_x=A\\cos\\theta</span> and <span class=\"fl-inline\">E_y=\\pm A\\sin\\theta</span> with <span class=\"fl-inline\">\\theta</span> changing uniformly in time. The two transverse components have equal amplitudes and are a quarter cycle apart,</p><span class=\"fl-display\">E_x^2+E_y^2=A^2.</span><p>The tip rotates at constant radius. Reversing the sign of the phase delay reverses the sense of rotation.</p>",
  "other": {
   "A": "<p>That is linear along one axis.</p>",
   "B": "<p>Their sum has a fixed direction.</p>",
   "D": "<p>That is linear.</p>"
  }
 },
 "MCQ-22": {
  "answer": "A",
  "page": 16,
  "why": "<p>One example uses <span class=\"fl-inline\">E_x=a\\cos\\theta</span> and <span class=\"fl-inline\">E_y=b\\sin\\theta</span> with unequal positive amplitudes. Eliminate the phase to obtain</p><span class=\"fl-display\">\\frac{E_x^2}{a^2}+\\frac{E_y^2}{b^2}=1.</span><p>This ellipse has semiaxes <span class=\"fl-inline\">a,b</span>. More general phase offsets can tilt the ellipse. Equal amplitudes in quadrature give a circle and in-phase components give a line.</p>",
  "other": {
   "B": "<p>There is no polarization trajectory then.</p>",
   "C": "<p>A scalar amplitude alone does not specify electromagnetic polarization.</p>",
   "D": "<p>Polarization concerns the dynamic transverse electric field.</p>"
  }
 },
 "MCQ-23": {
  "answer": "C",
  "page": 16,
  "why": "<p>Take two equal waves polarized along <span class=\"fl-inline\">y</span> traveling in opposite <span class=\"fl-inline\">x</span> directions. For the same electric sign their magnetic components have opposite signs. Adding the fields yields</p><span class=\"fl-display\">E_y=2E_0\\cos(kx)\\cos(\\omega t),</span><span class=\"fl-display\">cB_z=2E_0\\sin(kx)\\sin(\\omega t).</span><p>At <span class=\"fl-inline\">x=0</span> the magnetic field vanishes permanently while the electric field oscillates. Each constituent separately obeys the single-wave amplitude relation.</p>",
  "other": {
   "A": "<p>The field-ratio issue comes from superposition.</p>",
   "B": "<p>Their magnetic field is generally nonzero.</p>",
   "D": "<p>The superposition still obeys them.</p>"
  }
 },
 "MCQ-24": {
  "answer": "B",
  "page": 17,
  "why": "<p>In vacuum the Poynting vector and the signed power through a surface are</p><span class=\"fl-display\">\\mathbf S=\\frac{\\mathbf E\\times\\mathbf B}{\\mu_0},\\qquad P=\\int_S\\mathbf S\\cdot d\\mathbf a.</span><p>For a uniform wave crossing a flat patch of area <span class=\"fl-inline\">A</span> at angle <span class=\"fl-inline\">\\theta</span> to the normal, <span class=\"fl-inline\">P=SA\\cos\\theta</span>. This checks both the direction and the watts-per-square-metre units.</p>",
  "other": {
   "A": "<p>The fields cannot be added dimensionally.</p>",
   "C": "<p>Electric divergence is proportional to charge density. It can vanish even when a vacuum wave transports energy.</p>",
   "D": "<p>This is scalar and vanishes for a plane wave.</p>"
  }
 },
 "MCQ-25": {
  "answer": "B",
  "page": 17,
  "why": "<p>Evaluate the magnetic contribution using <span class=\"fl-inline\">B=E/c</span> for this individual wave. Then</p><span class=\"fl-display\">u_B=\\frac{E^2}{2\\mu_0c^2}=\\frac{\\epsilon_0 E^2}{2}=u_E.</span><p>Each contribution supplies half the instantaneous total. At a field zero both densities vanish, so equality still holds even though a numerical ratio there would be undefined.</p>",
  "other": {
   "A": "<p>Maxwell constraints fix it.</p>",
   "C": "<p>The magnetic field is essential.</p>",
   "D": "<p>The conversion constants make them equal.</p>"
  }
 },
 "MCQ-26": {
  "answer": "C",
  "page": 18,
  "why": "<p>The Laplacian <span class=\"fl-inline\">\\partial_x^2+\\partial_y^2+\\partial_z^2</span> is invariant under a rotation of the axes. The frequency <span class=\"fl-inline\">\\omega=c|\\mathbf k|</span> also depends only on the length of the wave vector. Sources and boundaries can favor a direction even though the vacuum wave equation treats all directions alike.</p>",
  "other": {
   "A": "<p>Plane waves in arbitrary directions are also solutions.</p>",
   "B": "<p>That was a convenient special case.</p>",
   "D": "<p>Propagation is transverse to electric field.</p>"
  }
 },
 "MCQ-27": {
  "answer": "D",
  "page": 18,
  "why": "<p>Write <span class=\"fl-inline\">\\mathbf E_0=E_\\parallel\\hat{\\mathbf k}+\\mathbf E_\\perp</span>. The dot product selects only the longitudinal part,</p><span class=\"fl-display\">\\mathbf k\\cdot\\mathbf E_0=|\\mathbf k|E_\\parallel=0.</span><p>At nonzero wave number this removes one component and leaves two possible transverse polarizations.</p>",
  "other": {
   "A": "<p>A nonzero perpendicular vector can have zero dot product.</p>",
   "B": "<p>The condition concerns geometry, not frequency.</p>",
   "C": "<p>A zero dot product means perpendicular for nonzero vectors.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 19,
  "why": "<p>Use the phase <span class=\"fl-inline\">\\mathbf k\\cdot\\mathbf r-\\omega t</span> in complex exponential form. Curl supplies <span class=\"fl-inline\">i\\mathbf k\\times</span> and the time derivative supplies <span class=\"fl-inline\">-i\\omega</span>. Faraday's minus sign then gives</p><span class=\"fl-display\">i\\mathbf k\\times\\mathbf E_0=i\\omega\\mathbf B_0.</span><p>Dividing by <span class=\"fl-inline\">i</span> fixes the magnetic amplitude and the order of the cross product.</p>",
  "other": {
   "A": "<p>The left side is scalar and cannot equal a vector.</p>",
   "C": "<p>Dynamic electric modes require magnetic fields.</p>",
   "D": "<p>This would make electric field longitudinal.</p>"
  }
 },
 "MCQ-29": {
  "answer": "B",
  "page": 19,
  "why": "<p>Decompose suitable initial fields in unbounded vacuum into spatial Fourier modes. For each <span class=\"fl-inline\">\\mathbf k\\ne\\mathbf0</span>, keep the two transverse polarizations and evolve their phases at <span class=\"fl-inline\">\\omega=c|\\mathbf k|</span>. The equations are linear, so adding these solutions reconstructs the field evolution.</p>",
  "other": {
   "A": "<p>Plane waves are basis functions, not literal source shapes.</p>",
   "C": "<p>A curved pulse can emerge from interference among many directions. A point-source singularity would need separate source or boundary data.</p>",
   "D": "<p>Classical vacuum equations here are linear.</p>"
  }
 },
 "MCQ-30": {
  "answer": "A",
  "page": 20,
  "why": "<p>A single Fourier component extends across all space. Localizing a packet requires constructive interference near its center and cancellation outside. In a Gaussian example the amplitude envelope and its Fourier envelope obey</p><span class=\"fl-display\">e^{-x^2/(2a^2)}\\longleftrightarrow e^{-a^2k^2/2}</span><p>up to normalization. Halving the width <span class=\"fl-inline\">a</span> doubles the wave-number width.</p>",
  "other": {
   "B": "<p>A perfect single frequency extends indefinitely.</p>",
   "C": "<p>Vacuum components still propagate at <i>c</i>.</p>",
   "D": "<p>It constrains polarizations but not all wave packets.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 20,
  "why": "<p>Superpose the fields before computing energy. Even the electric term alone contains a cross term,</p><span class=\"fl-display\">|\\mathbf E_1+\\mathbf E_2|^2</span><span class=\"fl-display\">=E_1^2+E_2^2+2\\mathbf E_1\\cdot\\mathbf E_2.</span><p>For two parallel, copropagating equal waves the intensity can range from zero to four times a single-wave intensity as the relative phase changes. The time-averaged Poynting vector also contains mixed terms.</p>",
  "other": {
   "A": "<p>Interference redistributes energy while conserving it globally.</p>",
   "C": "<p>Field equations remain linear.</p>",
   "D": "<p>They also interfere.</p>"
  }
 },
 "MCQ-32": {
  "answer": "D",
  "page": 21,
  "why": "<p>For two aligned sinusoidal waves the product of the fields includes a beat factor <span class=\"fl-inline\">\\cos(\\Delta\\omega\\,t+\\delta)</span>. Over many beat periods this term has nearly equal positive and negative contributions. Random relative phases can likewise average to zero. A stable phase difference can preserve interference.</p>",
  "other": {
   "A": "<p>Averaging can remove cross terms for nonzero fields.</p>",
   "B": "<p>That is when coherent interference persists.</p>",
   "C": "<p>An instantaneous detector retains the cross term.</p>"
  }
 },
 "MCQ-33": {
  "answer": "A",
  "page": 21,
  "why": "<p>In a linear medium the total fields at one point are the sums of all component fields. A tuned receiver can separate stations by frequency. Rotating or aiming its antenna can also select a polarization or propagation direction without removing the other waves.</p>",
  "other": {
   "B": "<p>Weaker components still contribute and can be detected selectively.</p>",
   "C": "<p>Fields are not material streams needing exclusive lanes.</p>",
   "D": "<p>Interference is local redistribution, not general destruction.</p>"
  }
 },
 "MCQ-34": {
  "answer": "C",
  "page": 22,
  "why": "<p>A short straight receiving dipole samples the component along its sensitive axis <span class=\"fl-inline\">\\hat{\\mathbf a}</span>. For a linearly polarized incident wave,</p><span class=\"fl-display\">V_{\\rm rec}\\propto\\hat{\\mathbf a}\\cdot\\mathbf E=E\\cos\\theta.</span><p>At <span class=\"fl-inline\">60^\\circ</span> the voltage amplitude is halved. For the same load the received power is one quarter of its aligned value. An ideal perpendicular dipole gives a null.</p>",
  "other": {
   "A": "<p>It changes coupling, not the source history.</p>",
   "B": "<p>Vacuum speed remains <i>c</i>.</p>",
   "D": "<p>Electromagnetic projection is the relevant effect.</p>"
  }
 },
 "MCQ-35": {
  "answer": "D",
  "page": 22,
  "why": "<p>Imagine a field pattern, then ask what a detector would record. A proposed vacuum wave with a longitudinal oscillating electric field might look convincing, yet it fails the charge-free divergence law. A viable model must survive the equations and predict a measurable signal.</p>",
  "other": {
   "A": "<p>Scientific proposals must confront existing knowledge.</p>",
   "B": "<p>Vividness does not ensure physical consistency.</p>",
   "C": "<p>Abstract fields often require mathematics and instruments.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 23,
  "why": "<p>A field line is tangent to the instantaneous field. Add a uniform <span class=\"fl-inline\">y</span> field to an equal uniform <span class=\"fl-inline\">x</span> field. The resultant lines make <span class=\"fl-inline\">45^\\circ</span> with the original direction because the vectors add. The drawing changes without any material threads moving through space.</p>",
  "other": {
   "A": "<p>Fields have measurable effects.</p>",
   "C": "<p>The fields are vector quantities.</p>",
   "D": "<p>They are useful within declared limits.</p>"
  }
 },
 "MCQ-37": {
  "answer": "B",
  "page": 23,
  "why": "<p>A stretched string and a vacuum wave can share the same one-dimensional equation. The string suggests how pulses reflect and interfere. Its mass density, tension and rest frame are extra mechanical properties that the common differential equation alone cannot establish for vacuum.</p>",
  "other": {
   "A": "<p>Limited analogies can be powerful.</p>",
   "C": "<p>That imports an unsupported mechanical property.</p>",
   "D": "<p>Convenience is not evidence.</p>"
  }
 },
 "MCQ-38": {
  "answer": "D",
  "page": 24,
  "why": "<p>For a short dipole one possible response is <span class=\"fl-inline\">\\mathcal R[\\mathbf E,\\mathbf B]=\\ell_{\\rm eff}\\hat{\\mathbf a}\\cdot\\mathbf E</span>. The effective length converts a field projection to a voltage. Noise <span class=\"fl-inline\">\\eta</span> enters separately, so calibration helps infer the incident field from the measured voltage.</p>",
  "other": {
   "A": "<p>Noise is represented separately by <i>η</i>.</p>",
   "B": "<p>The response describes the instrument.</p>",
   "C": "<p>It is a response operator, not a new field.</p>"
  }
 },
 "MCQ-39": {
  "answer": "A",
  "page": 24,
  "why": "<p>Two sources can look the same color while containing different narrow spectral peaks. A calibrated intensity curve can resolve their wavelengths and relative heights if the instrument bandwidth allows it. Repeating the measurement at several angles can also reveal a directional pattern.</p>",
  "other": {
   "B": "<p>Data still require interpretation and calibration.</p>",
   "C": "<p>Graphs can encode reproducible measurements.</p>",
   "D": "<p>The measured spectral pattern is objective within uncertainty.</p>"
  }
 },
 "MCQ-40": {
  "answer": "A",
  "page": 25,
  "why": "<p>A radial gradient has component <span class=\"fl-inline\">\\partial_r\\psi</span>. Its flux through a sphere carries the area factor <span class=\"fl-inline\">4\\pi r^2</span>. Taking flux difference per shell volume gives, for <span class=\"fl-inline\">r&gt;0</span>,</p><span class=\"fl-display\">\\nabla^2\\psi=\\frac1{r^2}\\partial_r(r^2\\partial_r\\psi)</span><span class=\"fl-display\">=\\partial_r^2\\psi+\\frac2r\\partial_r\\psi.</span><p>As a check, <span class=\"fl-inline\">\\psi=r^2</span> yields <span class=\"fl-inline\">2+4=6</span>, matching the Cartesian calculation.</p>",
  "other": {
   "B": "<p>Only special radial functions are harmonic.</p>",
   "C": "<p>That omits the spherical geometry term.</p>",
   "D": "<p>A derivative is missing and units are wrong.</p>"
  }
 },
 "MCQ-41": {
  "answer": "C",
  "page": 26,
  "why": "<p>Differentiate the rescaled variable <span class=\"fl-inline\">u=r\\psi</span> twice with respect to radius,</p><span class=\"fl-display\">\\partial_r^2u=r\\partial_r^2\\psi+2\\partial_r\\psi=r\\nabla^2\\psi.</span><p>Also <span class=\"fl-inline\">\\partial_t^2u=r\\partial_t^2\\psi</span>. Multiplying the radial wave equation by <span class=\"fl-inline\">r</span> thus gives <span class=\"fl-inline\">\\partial_r^2u=c^{-2}\\partial_t^2u</span> for <span class=\"fl-inline\">r&gt;0</span>. The original field is recovered by division by <span class=\"fl-inline\">r</span>.</p>",
  "other": {
   "A": "<p>The origin still requires special treatment.</p>",
   "B": "<p>The propagation speed remains <i>c</i>.</p>",
   "D": "<p>Time derivatives remain.</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 26,
  "why": "<p>A feature of the reduced profile <span class=\"fl-inline\">r\\psi</span> has fixed argument <span class=\"fl-inline\">t-r/c=t_0</span>. Solving gives</p><span class=\"fl-display\">r=c(t-t_0).</span><p>It therefore moves outward at <span class=\"fl-inline\">c</span>. The amplitude factor <span class=\"fl-inline\">1/r</span> accounts for geometric spreading without changing the feature's travel speed.</p>",
  "other": {
   "A": "<p>It has no traveling radial phase and wrong amplitude law.</p>",
   "B": "<p>That represents inward motion.</p>",
   "D": "<p>The spherical amplitude factor is inverted.</p>"
  }
 },
 "MCQ-43": {
  "answer": "B",
  "page": 27,
  "why": "<p>Track a fixed feature of <span class=\"fl-inline\">r\\psi</span> by setting <span class=\"fl-inline\">t+r/c=t_0</span>. Solving for radius gives <span class=\"fl-inline\">r=c(t_0-t)</span>, which decreases as time advances. The incoming solution reaches the center at <span class=\"fl-inline\">t_0</span>, where the source, boundary or regularity condition matters.</p>",
  "other": {
   "A": "<p>It lacks an inward traveling argument.</p>",
   "C": "<p>This is not the characteristic solution.</p>",
   "D": "<p>That moves outward.</p>"
  }
 },
 "MCQ-44": {
  "answer": "C",
  "page": 27,
  "why": "<p>Compare the same outgoing feature at successive radii in the radiation zone. The product <span class=\"fl-inline\">r\\psi=f(t-r/c)</span> stays fixed along its path. Thus</p><span class=\"fl-display\">\\frac{\\psi_2}{\\psi_1}=\\frac{r_1}{r_2}.</span><p>At twice the radius the amplitude is halved and the intensity is quartered.</p>",
  "other": {
   "A": "<p>That is the intensity scaling.</p>",
   "B": "<p>That would make total power grow with sphere area.</p>",
   "D": "<p>That contradicts spreading and energy conservation.</p>"
  }
 },
 "MCQ-45": {
  "answer": "C",
  "page": 28,
  "why": "<p>Let <span class=\"fl-inline\">dP/d\\Omega</span> denote the power per unit solid angle radiated into a given direction in lossless space. The corresponding area is <span class=\"fl-inline\">r^2d\\Omega</span>. Therefore the far-zone radial intensity obeys</p><span class=\"fl-display\">\\langle S_r\\rangle=\\frac1{r^2}\\frac{dP}{d\\Omega}.</span><p>An uneven angular pattern changes the coefficient with direction while preserving inverse-square spreading along a ray.</p>",
  "other": {
   "A": "<p>That is the field-amplitude law.</p>",
   "B": "<p>That is too rapid for leading far-zone fields.</p>",
   "D": "<p>That would create increasing total power.</p>"
  }
 },
 "MCQ-46": {
  "answer": "C",
  "page": 28,
  "why": "<p>Both <span class=\"fl-inline\">f(t-r/c)/r</span> and <span class=\"fl-inline\">g(t+r/c)/r</span> solve the exterior scalar wave equation. For an isolated emitter switched on from rest with no incident field, a detector first responds after the outward travel delay. The initial state and outgoing radiation condition exclude the independently converging profile.</p>",
  "other": {
   "A": "<p>The time reverse of an outgoing vacuum pulse is an incoming solution with correspondingly reversed wave data.</p>",
   "B": "<p>They also propagate at <i>c</i>.</p>",
   "D": "<p>An emitting source supplies outward energy.</p>"
  }
 },
 "MCQ-47": {
  "answer": "D",
  "page": 29,
  "why": "<p>At a time with <span class=\"fl-inline\">f(t)\\ne0</span>, a smooth outgoing profile satisfies</p><span class=\"fl-display\">\\frac{f(t-r/c)}{r}=\\frac{f(t)}r-\\frac{f'(t)}c+O(r).</span><p>The leading term diverges at the center. The exterior formula needs an interior source model or a boundary. A regular solution through the center needs cancellation of the singular coefficient.</p>",
  "other": {
   "A": "<p>It is valid in the exterior region.</p>",
   "B": "<p>The origin is the zero-radius singular point.</p>",
   "C": "<p>It diverges as radius tends to zero.</p>"
  }
 },
 "MCQ-48": {
  "answer": "A",
  "page": 29,
  "why": "<p>A scalar can encode the radial delay and amplitude. Electromagnetic radiation must also give transverse vector directions and their angular dependence. For example, radiation from an oscillating electric dipole has a leading amplitude proportional to <span class=\"fl-inline\">\\sin\\theta/r</span>, with a null along the dipole axis.</p>",
  "other": {
   "B": "<p>They do, with angular patterns.</p>",
   "C": "<p>Scalar wave equations are valid mathematical models.</p>",
   "D": "<p>It is the correct leading far-zone amplitude scaling.</p>"
  }
 },
 "MCQ-49": {
  "answer": "D",
  "page": 30,
  "why": "<p>In the far zone the leading transverse fields satisfy <span class=\"fl-inline\">\\mathbf B\\simeq\\hat{\\mathbf r}\\times\\mathbf E/c</span>. They give positive outward flux with</p><span class=\"fl-display\">\\langle S_r\\rangle\\simeq\\epsilon_0 c\\langle E^2\\rangle.</span><p>Field amplitudes proportional to <span class=\"fl-inline\">1/r</span> then carry the same power per solid angle through successively larger spheres. A reactive field can return stored energy during the cycle.</p>",
  "other": {
   "A": "<p>That is characteristic of a faster-falling near term.</p>",
   "B": "<p>Real finite-source zones have distinct scaling.</p>",
   "C": "<p>That indicates reactive storage.</p>"
  }
 },
 "MCQ-50": {
  "answer": "D",
  "page": 30,
  "why": "<p>Start by checking the domain, sources and boundary data. Test the two divergences and two curls, then predict polarization, arrival time, detector signal and energy flow. For example, a longitudinal sinusoid can pass the scalar wave test while failing the electric divergence law.</p>",
  "other": {
   "A": "<p>Visualization alone cannot enforce constraints.</p>",
   "B": "<p>A sine can have wrong direction or vector structure.</p>",
   "C": "<p>That misses Maxwell and physical selection conditions.</p>"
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
  "why": "<p><b>(a)</b> Examples include Earth's nearly static magnetic field, electrostatic fields, power-frequency wiring fields, radio transmissions, visible light, infrared thermal radiation, ultraviolet, cosmic or astronomical radio signals, lightning transients, and fields of passing charged particles. Maxwell linearity makes their vectors add at each point.</p><p><b>(b)</b> A detector has a response set by orientation, size, resonance, impedance, bandwidth, aperture, sampling, and noise. A short dipole favors one electric projection, a loop favors magnetic flux change, and a square-law sensor measures time-averaged intensity. A zero output can therefore mean polarization or bandwidth mismatch rather than absence.</p><p><b>(c)</b> Use a spectrum analyzer or Fourier transform for frequency, spatially separated synchronized sensors for phase-delay direction, and two or more orthogonal antenna orientations for polarization. A magnetic measurement checks the right-handed triad. Calibration and a controlled reference source quantify phase and amplitude response.</p><p><b>(d)</b> Voltages, counts, time stamps, and calibrated spectra are direct records. Source location, motion, and identity are inferred using a propagation and instrument model. Confidence improves when the model predicts multiple independent observations, such as delays across an array and consistent polarization, and when alternative sources are tested.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: Examples include Earth's nearly static magnetic field, electrostatic fields, power-frequency wiring fields, radio transmissions, visible light, infrared thermal radiation, ultraviolet, cosmic or astronomical radio signals, lightning transients, and fields of passing charged particles. Maxwell linearity makes their vectors add at each point.</li><li><b>Part (b), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: A detector has a response set by orientation, size, resonance, impedance, bandwidth, aperture, sampling, and noise. A short dipole favors one electric projection, a loop favors magnetic flux change, and a square-law sensor measures time-averaged intensity. A zero output can therefore mean polarization or bandwidth mismatch rather than absence.</li><li><b>Part (c), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: Use a spectrum analyzer or Fourier transform for frequency, spatially separated synchronized sensors for phase-delay direction, and two or more orthogonal antenna orientations for polarization. A magnetic measurement checks the right-handed triad. Calibration and a controlled reference source quantify phase and amplitude response.</li><li><b>Part (d), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: Voltages, counts, time stamps, and calibrated spectra are direct records. Source location, motion, and identity are inferred using a propagation and instrument model. Confidence improves when the model predicts multiple independent observations, such as delays across an array and consistent polarization, and when alternative sources are tested.</li></ul><p><b>Acceptable alternatives.</b> Different detector examples and measurement sequences are acceptable if they connect response to field components quantitatively. A shifted phase origin, reversed axis, different transverse basis, or equivalent characteristic variable is acceptable only when propagation, magnetic sign, polarization, and energy direction are adjusted consistently. Exact forms and reasonable rounding receive full credit.</p><p><b>Common errors.</b> Claiming the detector sees the full vector field automatically, confusing field presence with instrument output, or presenting a remote-source story as direct observation. A formula earns limited credit if its source-free domain, boundary condition, detector response, or vector constraint is never identified. A vivid picture without a quantitative Maxwell or measurement check is not a complete physical argument.</p>"
 },
 "FRQ-11": {
  "page": 43,
  "why": "<p><b>(a)</b> A scientific model must be consistent with established laws and prior measurements; specify variables and a domain; produce quantitative predictions under stated conditions; and be testable against reproducible observations with uncertainty. It should also expose assumptions and limiting cases. Novelty is valuable only together with these constraints.</p><p><b>(b)</b> The thread picture may help represent propagation direction, tension-like coupling, or a transverse disturbance. It fails if treated as conserved material filaments, if it requires a preferred mechanical rest frame, or if it cannot represent superposition and observer-dependent electric-magnetic decomposition. Retain the mapping that predicts field direction and discard imported mechanical substance claims.</p><p><b>(c)</b> Equations encode vector values at every point and enforce relations that no static image can show simultaneously. Diagrams select geometry or phase. Instruments map fields to voltages, forces, counts, spectra, and images through calibrated response. Using all three allows operational understanding without pretending the field looks like familiar matter.</p><p><b>(d)</b> Measure a plane wave's simultaneous electric and magnetic vectors. Maxwell theory predicts both are transverse, <i>E=cB</i>, and <b><i>E</i></b> <i>×</i> <b><i>B</i></b> follows the measured phase-propagation direction. A vague elastic-thread story does not quantitatively fix all three relations unless it has effectively been supplemented by Maxwell equations. Reversing direction while holding electric polarization tests the required magnetic sign reversal.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: A scientific model must be consistent with established laws and prior measurements; specify variables and a domain; produce quantitative predictions under stated conditions; and be testable against reproducible observations with uncertainty. It should also expose assumptions and limiting cases. Novelty is valuable only together with these constraints.</li><li><b>Part (b), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: The thread picture may help represent propagation direction, tension-like coupling, or a transverse disturbance. It fails if treated as conserved material filaments, if it requires a preferred mechanical rest frame, or if it cannot represent superposition and observer-dependent electric-magnetic decomposition. Retain the mapping that predicts field direction and discard imported mechanical substance claims.</li><li><b>Part (c), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: Equations encode vector values at every point and enforce relations that no static image can show simultaneously. Diagrams select geometry or phase. Instruments map fields to voltages, forces, counts, spectra, and images through calibrated response. Using all three allows operational understanding without pretending the field looks like familiar matter.</li><li><b>Part (d), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: Measure a plane wave's simultaneous electric and magnetic vectors. Maxwell theory predicts both are transverse, <i>E=cB</i>, and <b><i>E</i></b> <i>×</i> <b><i>B</i></b> follows the measured phase-propagation direction. A vague elastic-thread story does not quantitatively fix all three relations unless it has effectively been supplemented by Maxwell equations. Reversing direction while holding electric polarization tests the required magnetic sign reversal.</li></ul><p><b>Acceptable alternatives.</b> Any alternative model audit receives full credit if it clearly distinguishes useful mapping, imported ontology, quantitative consequence, and experimental test. A shifted phase origin, reversed axis, different transverse basis, or equivalent characteristic variable is acceptable only when propagation, magnetic sign, polarization, and energy direction are adjusted consistently. Exact forms and reasonable rounding receive full credit.</p><p><b>Common errors.</b> Equating difficulty visualizing with unreality, accepting a model because it is vivid, or rejecting every analogy rather than bounding its use. A formula earns limited credit if its source-free domain, boundary condition, detector response, or vector constraint is never identified. A vivid picture without a quantitative Maxwell or measurement check is not a complete physical argument.</p>"
 },
 "FRQ-12": {
  "page": 44,
  "why": "<p><b>(a)</b> Use parallel translucent phase planes normal to <b><i>k</i></b>, electric arrows in one transverse direction whose lengths encode signed amplitude, and magnetic arrows in the perpendicular transverse direction. A propagation arrow gives phase and energy direction. A scale bar and time label specify one snapshot. Lines connecting arrow tips, if used, are explicitly graphs of amplitude versus position.</p><p><b>(b)</b> At one fixed location show a small sequence of electric arrows over time tracing a circle in the transverse plane, plus corresponding magnetic arrows. In a separate spatial snapshot, show phase variation without drawing a particle trajectory. Label the viewing direction and the phase convention so handedness is unambiguous.</p><p><b>(c)</b> Plot electric amplitude proportional to <i>cos kx</i> and magnetic amplitude proportional to <i>sin kx</i>, perhaps in separate aligned strips to avoid false vector addition. Mark fixed electric nodes and magnetic nodes a quarter wavelength apart. Add small arrows indicating the two counterpropagating constituent waves.</p><p><b>(d)</b> Warnings should state that arrows are sampled vector values, not material objects; field lines are not conserved strands; electric and magnetic scales have different SI units; the plane wave is ideal and infinite; handedness depends on view; a standing wave is a superposition; and only the real field is physical if complex notation appears. Any four well-targeted warnings earn credit.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: Use parallel translucent phase planes normal to <b><i>k</i></b>, electric arrows in one transverse direction whose lengths encode signed amplitude, and magnetic arrows in the perpendicular transverse direction. A propagation arrow gives phase and energy direction. A scale bar and time label specify one snapshot. Lines connecting arrow tips, if used, are explicitly graphs of amplitude versus position.</li><li><b>Part (b), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: At one fixed location show a small sequence of electric arrows over time tracing a circle in the transverse plane, plus corresponding magnetic arrows. In a separate spatial snapshot, show phase variation without drawing a particle trajectory. Label the viewing direction and the phase convention so handedness is unambiguous.</li><li><b>Part (c), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: Plot electric amplitude proportional to <i>cos kx</i> and magnetic amplitude proportional to <i>sin kx</i>, perhaps in separate aligned strips to avoid false vector addition. Mark fixed electric nodes and magnetic nodes a quarter wavelength apart. Add small arrows indicating the two counterpropagating constituent waves.</li><li><b>Part (d), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: Warnings should state that arrows are sampled vector values, not material objects; field lines are not conserved strands; electric and magnetic scales have different SI units; the plane wave is ideal and infinite; handedness depends on view; a standing wave is a superposition; and only the real field is physical if complex notation appears. Any four well-targeted warnings earn credit.</li></ul><p><b>Acceptable alternatives.</b> A carefully specified animation or interactive representation is acceptable. The key is to map visual channels to physical variables and disclose limitations. A shifted phase origin, reversed axis, different transverse basis, or equivalent characteristic variable is acceptable only when propagation, magnetic sign, polarization, and energy direction are adjusted consistently. Exact forms and reasonable rounding receive full credit.</p><p><b>Common errors.</b> Using an unlabeled helix, drawing electric field along propagation, putting electric and magnetic fields parallel, or omitting phase and scale conventions. A formula earns limited credit if its source-free domain, boundary condition, detector response, or vector constraint is never identified. A vivid picture without a quantitative Maxwell or measurement check is not a complete physical argument.</p>"
 },
 "FRQ-13": {
  "page": 45,
  "why": "<p><b>(a)</b> A calibrated spectrometer sorts incident field energy by wavelength and records a response at each viewing direction. The resulting surface or family of curves can reveal peaks, widths, and shifts in infrared, ultraviolet, radio, or fine visible detail that unaided senses cannot resolve. The graph is an operational representation linked to fields through detector response.</p><p><b>(b)</b> Use a rotatable, wavelength-calibrated spectrometer with fixed source geometry and record dark and reference spectra. Sample angle finely, fit the spectral peak and uncertainty at each angle, then repeat to assess drift. A control source with known stationary lines distinguishes instrument wavelength drift from a physical angular shift.</p><p><b>(c)</b> Raw counts and settings are data. Calibration converts counts to intensity and pixels to wavelength. A scattering or interference model explains the angular peak trajectory. Whether the plot is beautiful is a personal or cultural judgment that may motivate attention but does not validate the model. Reporting these layers separately prevents aesthetic preference from masquerading as evidence.</p><p><b>(d)</b> The equal status of spatial derivatives and regular time term can suggest a broader spacetime symmetry and guide candidate equations. But a suggestion becomes physics only after its transformation rules, empirical predictions, and compatibility with measurements are tested. Boundary conditions and source physics remain necessary even when the differential equation looks elegant.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: A calibrated spectrometer sorts incident field energy by wavelength and records a response at each viewing direction. The resulting surface or family of curves can reveal peaks, widths, and shifts in infrared, ultraviolet, radio, or fine visible detail that unaided senses cannot resolve. The graph is an operational representation linked to fields through detector response.</li><li><b>Part (b), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: Use a rotatable, wavelength-calibrated spectrometer with fixed source geometry and record dark and reference spectra. Sample angle finely, fit the spectral peak and uncertainty at each angle, then repeat to assess drift. A control source with known stationary lines distinguishes instrument wavelength drift from a physical angular shift.</li><li><b>Part (c), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: Raw counts and settings are data. Calibration converts counts to intensity and pixels to wavelength. A scattering or interference model explains the angular peak trajectory. Whether the plot is beautiful is a personal or cultural judgment that may motivate attention but does not validate the model. Reporting these layers separately prevents aesthetic preference from masquerading as evidence.</li><li><b>Part (d), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: The equal status of spatial derivatives and regular time term can suggest a broader spacetime symmetry and guide candidate equations. But a suggestion becomes physics only after its transformation rules, empirical predictions, and compatibility with measurements are tested. Boundary conditions and source physics remain necessary even when the differential equation looks elegant.</li></ul><p><b>Acceptable alternatives.</b> Any nonvisible spectral band or angularly resolved field measurement is acceptable if calibration and uncertainty are explicit. A shifted phase origin, reversed axis, different transverse basis, or equivalent characteristic variable is acceptable only when propagation, magnetic sign, polarization, and energy direction are adjusted consistently. Exact forms and reasonable rounding receive full credit.</p><p><b>Common errors.</b> Treating a plotted curve as the field itself without response modeling, omitting controls, or using symmetry and beauty as sufficient proof. A formula earns limited credit if its source-free domain, boundary condition, detector response, or vector constraint is never identified. A vivid picture without a quantitative Maxwell or measurement check is not a complete physical argument.</p>"
 },
 "FRQ-14": {
  "page": 47,
  "why": "<p><b>(a)</b> By the chain rule, <i>∂ψ/∂ x=ψ'(r)∂ r/∂ x</i>. Since <i>∂ r/∂ x=x/r</i>, the result is <i>∂<sub>x</sub>ψ=(x/r)ψ'</i>. Here primes denote ordinary radial derivatives while <i>r</i> is positive.</p><p><b>(b)</b> Differentiate again: <i>∂<sub>x</sub><sup>2</sup>ψ=(x<sup>2</sup>/r<sup>2</sup>)ψ''+[1/r-x<sup>2</sup>/r<sup>3</sup>]ψ'</i>, or <i>(x<sup>2</sup>/r<sup>2</sup>)ψ''+(1/r)(1-x<sup>2</sup>/r<sup>2</sup>)ψ'</i>. The <i>y</i> and <i>z</i> formulas follow by replacing <i>x</i> with the corresponding coordinate.</p><p><b>(c)</b> Adding second-derivative terms, the coefficients of <i>ψ''</i> sum to <i>(x<sup>2</sup>+y<sup>2</sup>+z<sup>2</sup>)/r<sup>2</sup>=1</i>. The coefficients of <i>ψ'</i> sum to <i>(1/r)[3-(x<sup>2</sup>+y<sup>2</sup>+z<sup>2</sup>)/r<sup>2</sup>]=2/r</i>. Thus ∇ <i><sup>2</sup>ψ=ψ''+(2/r)ψ'</i>.</p><p><b>(d)</b> Differentiate <i>rψ</i>: <i>d(rψ)/dr=ψ+rψ'</i> and <i>d<sup>2</sup>(rψ)/dr<sup>2</sup>=2ψ'+rψ''</i>. Division by <i>r</i> gives the previous expression. These steps require <i>r&gt;0</i>. At the origin division by <i>r</i> is illegal and singular solutions can hide a source.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: By the chain rule, <i>∂ψ/∂ x=ψ'(r)∂ r/∂ x</i>. Since <i>∂ r/∂ x=x/r</i>, the result is <i>∂<sub>x</sub>ψ=(x/r)ψ'</i>. Here primes denote ordinary radial derivatives while <i>r</i> is positive.</li><li><b>Part (b), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: Differentiate again: <i>∂<sub>x</sub><sup>2</sup>ψ=(x<sup>2</sup>/r<sup>2</sup>)ψ''+[1/r-x<sup>2</sup>/r<sup>3</sup>]ψ'</i>, or <i>(x<sup>2</sup>/r<sup>2</sup>)ψ''+(1/r)(1-x<sup>2</sup>/r<sup>2</sup>)ψ'</i>. The <i>y</i> and <i>z</i> formulas follow by replacing <i>x</i> with the corresponding coordinate.</li><li><b>Part (c), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: Adding second-derivative terms, the coefficients of <i>ψ''</i> sum to <i>(x<sup>2</sup>+y<sup>2</sup>+z<sup>2</sup>)/r<sup>2</sup>=1</i>. The coefficients of <i>ψ'</i> sum to <i>(1/r)[3-(x<sup>2</sup>+y<sup>2</sup>+z<sup>2</sup>)/r<sup>2</sup>]=2/r</i>. Thus ∇ <i><sup>2</sup>ψ=ψ''+(2/r)ψ'</i>.</li><li><b>Part (d), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: Differentiate <i>rψ</i>: <i>d(rψ)/dr=ψ+rψ'</i> and <i>d<sup>2</sup>(rψ)/dr<sup>2</sup>=2ψ'+rψ''</i>. Division by <i>r</i> gives the previous expression. These steps require <i>r&gt;0</i>. At the origin division by <i>r</i> is illegal and singular solutions can hide a source.</li></ul><p><b>Acceptable alternatives.</b> A divergence-theorem derivation of the radial Laplacian is acceptable if it obtains both terms and clearly states positive radius. A shifted phase origin, reversed axis, different transverse basis, or equivalent characteristic variable is acceptable only when propagation, magnetic sign, polarization, and energy direction are adjusted consistently. Exact forms and reasonable rounding receive full credit.</p><p><b>Common errors.</b> Omitting the <i>2ψ'/r</i> term, treating partial and radial derivatives as identical without a chain rule, or applying the formula uncritically at the origin. A formula earns limited credit if its source-free domain, boundary condition, detector response, or vector constraint is never identified. A vivid picture without a quantitative Maxwell or measurement check is not a complete physical argument.</p>"
 },
 "FRQ-15": {
  "page": 48,
  "why": "<p><b>(a)</b> For radial <i>ψ(r,t)</i>, the equation is <i>r<sup>−1</sup>∂<sub>r</sub><sup>2</sup>(rψ)-c<sup>−2</sup>∂<sub>t</sub><sup>2</sup>ψ=0</i>. Let <i>u=rψ</i>, multiply by <i>r</i>, and note that <i>r∂<sub>t</sub><sup>2</sup>ψ=∂<sub>t</sub><sup>2</sup>u</i>. Then <i>∂<sub>r</sub><sup>2</sup>u-c<sup>−2</sup>∂<sub>t</sub> <sup>2</sup>u=0</i>, the one-dimensional wave equation on the radial half-line.</p><p><b>(b)</b> The one-dimensional solution is <i>u=f(t-r/c)+g(t+r/c)</i>, using time-like characteristic arguments. Dividing by <i>r</i> gives <i>ψ=[f(t-r/c)+g(t+r/c)]/r</i> for <i>r&gt;0</i>. The profiles are arbitrary subject to regularity and problem conditions.</p><p><b>(c)</b> Hold <i>t-r/c</i> constant: <i>dr/dt=c</i>, so <i>f/r</i> moves outward. Hold <i>t+r/c</i> constant: <i>dr/dt=-c</i>, so <i>g/r</i> moves inward. Both solve the homogeneous exterior equation. Selecting one requires initial or boundary information.</p><p><b>(d)</b> A scalar wave captures retarded time, inward or outward propagation, and geometric amplitude. Electromagnetic radiation must also obey vector divergence and curl laws. Its leading far field is transverse and has angular-dependent polarization; a nonzero globally isotropic vector field cannot be perpendicular to every radial direction.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: For radial <i>ψ(r,t)</i>, the equation is <i>r<sup>−1</sup>∂<sub>r</sub><sup>2</sup>(rψ)-c<sup>−2</sup>∂<sub>t</sub><sup>2</sup>ψ=0</i>. Let <i>u=rψ</i>, multiply by <i>r</i>, and note that <i>r∂<sub>t</sub><sup>2</sup>ψ=∂<sub>t</sub><sup>2</sup>u</i>. Then <i>∂<sub>r</sub><sup>2</sup>u-c<sup>−2</sup>∂<sub>t</sub><sup>2</sup>u=0</i>, the one-dimensional wave equation on the radial half-line.</li><li><b>Part (b), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: The one-dimensional solution is <i>u=f(t-r/c)+g(t+r/c)</i>, using time-like characteristic arguments. Dividing by <i>r</i> gives <i>ψ=[f(t-r/c)+g(t+r/c)]/r</i> for <i>r&gt;0</i>. The profiles are arbitrary subject to regularity and problem conditions.</li><li><b>Part (c), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: Hold <i>t-r/c</i> constant: <i>dr/dt=c</i>, so <i>f/r</i> moves outward. Hold <i>t+r/c</i> constant: <i>dr/dt=-c</i>, so <i>g/r</i> moves inward. Both solve the homogeneous exterior equation. Selecting one requires initial or boundary information.</li><li><b>Part (d), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: A scalar wave captures retarded time, inward or outward propagation, and geometric amplitude. Electromagnetic radiation must also obey vector divergence and curl laws. Its leading far field is transverse and has angular-dependent polarization; a nonzero globally isotropic vector field cannot be perpendicular to every radial direction.</li></ul><p><b>Acceptable alternatives.</b> Equivalent characteristic forms <i>F(r-ct)/r</i> and <i>G(r+ct)/r</i> are accepted with correctly identified directions. A shifted phase origin, reversed axis, different transverse basis, or equivalent characteristic variable is acceptable only when propagation, magnetic sign, polarization, and energy direction are adjusted consistently. Exact forms and reasonable rounding receive full credit.</p><p><b>Common errors.</b> Forgetting to divide by radius, claiming the inward solution violates the differential equation, or treating a scalar as a full Maxwell field without vector checks. A formula earns limited credit if its source-free domain, boundary condition, detector response, or vector constraint is never identified. A vivid picture without a quantitative Maxwell or measurement check is not a complete physical argument.</p>"
 },
 "FRQ-16": {
  "page": 49,
  "why": "<p><b>(a)</b> For <i>ψ=f(t-r/c)/r</i>, compare the same value of retarded argument at two radii. The numerator is identical while the denominator changes, so <i>ψ<sub>2</sub>/ψ<sub>1</sub>=r<sub>1</sub>/r<sub>2</sub></i>. Thus leading far-zone field amplitude is proportional to <i>1/r</i>.</p><p><b>(b)</b> If a lossless source radiates fixed power into a fixed angular pattern, power through a spherical patch is intensity times area. Area grows as <i>r<sup>2</sup></i>, so intensity must fall as <i>1/r<sup>2</sup></i>. Since wave energy density and flux are quadratic in amplitude, this independently implies amplitude proportional to <i>1/r</i>.</p><p><b>(c)</b> The radius increases by a factor of five. Amplitude becomes <i>30(8/40)=6.0 V m<sup>−1</sup></i>. The intensity ratio is <i>(8/40)<sup>2</sup>=1/25</i>. Total power is unchanged because the full spherical area is twenty-five times larger.</p><p><b>(d)</b> The simple laws require an exterior lossless far zone, comparison along the same angular direction and retarded feature, and a localized source. Absorption, scattering, focusing, apertures, changing angular pattern, near-field terms, or a radius comparable to source size can modify observed scaling. The point-source form is invalid at its center.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: For <i>ψ=f(t-r/c)/r</i>, compare the same value of retarded argument at two radii. The numerator is identical while the denominator changes, so <i>ψ<sub>2</sub>/ψ<sub>1</sub>=r<sub>1</sub>/r<sub>2</sub></i>. Thus leading far-zone field amplitude is proportional to <i>1/r</i>.</li><li><b>Part (b), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: If a lossless source radiates fixed power into a fixed angular pattern, power through a spherical patch is intensity times area. Area grows as <i>r<sup>2</sup></i>, so intensity must fall as <i>1/r<sup>2</sup></i>. Since wave energy density and flux are quadratic in amplitude, this independently implies amplitude proportional to <i>1/r</i>.</li><li><b>Part (c), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: The radius increases by a factor of five. Amplitude becomes <i>30(8/40)=6.0 V m<sup>−1</sup></i>. The intensity ratio is <i>(8/40)<sup>2</sup>=1/25</i>. Total power is unchanged because the full spherical area is twenty-five times larger.</li><li><b>Part (d), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: The simple laws require an exterior lossless far zone, comparison along the same angular direction and retarded feature, and a localized source. Absorption, scattering, focusing, apertures, changing angular pattern, near-field terms, or a radius comparable to source size can modify observed scaling. The point-source form is invalid at its center.</li></ul><p><b>Acceptable alternatives.</b> A Poynting-vector calculation earns full credit. Numerical values with sensible rounding are accepted. A shifted phase origin, reversed axis, different transverse basis, or equivalent characteristic variable is acceptable only when propagation, magnetic sign, polarization, and energy direction are adjusted consistently. Exact forms and reasonable rounding receive full credit.</p><p><b>Common errors.</b> Applying inverse-square scaling to field amplitude, comparing different parts of a pulse at equal clock time without retardation, or claiming geometric dilution is dissipative loss. A formula earns limited credit if its source-free domain, boundary condition, detector response, or vector constraint is never identified. A vivid picture without a quantitative Maxwell or measurement check is not a complete physical argument.</p>"
 },
 "FRQ-17": {
  "page": 50,
  "why": "<p><b>(a)</b> The radial equation for <i>u=rψ</i> contains second derivatives and is unchanged under an appropriate reversal of time. Its general solution includes <i>f(t-r/c)</i> and <i>g(t+r/c)</i>. Therefore local mathematics gives expanding and converging waves on equal footing.</p><p><b>(b)</b> For an isolated source problem, one specifies no coordinated incoming radiation from distant boundaries before the source is driven. The corresponding retarded or outgoing radiation condition keeps the outward term generated by source history. This is additional global information, not an algebraic consequence of the homogeneous equation.</p><p><b>(c)</b> A surrounding phased array of antennas can emit with carefully chosen delays and phases so wavefronts converge toward a focus. Mirrors or time-reversal acoustics-like electromagnetic systems can also approximate an incoming field over a finite solid angle. The external equipment supplies the energy and coordination that an isolated-source setup lacks.</p><p><b>(d)</b> Time reversing an ideal outgoing pulse produces an incoming pulse and reverses the required source or absorber evolution. Maxwell's local equations permit this paired solution. Ordinary preparation supplies low-correlation incoming conditions and a driven source, so the retarded solution is observed. Radiation, absorption, and thermodynamic preparation make exact reversal exceptionally demanding.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: The radial equation for <i>u=rψ</i> contains second derivatives and is unchanged under an appropriate reversal of time. Its general solution includes <i>f(t-r/c)</i> and <i>g(t+r/c)</i>. Therefore local mathematics gives expanding and converging waves on equal footing.</li><li><b>Part (b), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: For an isolated source problem, one specifies no coordinated incoming radiation from distant boundaries before the source is driven. The corresponding retarded or outgoing radiation condition keeps the outward term generated by source history. This is additional global information, not an algebraic consequence of the homogeneous equation.</li><li><b>Part (c), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: A surrounding phased array of antennas can emit with carefully chosen delays and phases so wavefronts converge toward a focus. Mirrors or time-reversal acoustics-like electromagnetic systems can also approximate an incoming field over a finite solid angle. The external equipment supplies the energy and coordination that an isolated-source setup lacks.</li><li><b>Part (d), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: Time reversing an ideal outgoing pulse produces an incoming pulse and reverses the required source or absorber evolution. Maxwell's local equations permit this paired solution. Ordinary preparation supplies low-correlation incoming conditions and a driven source, so the retarded solution is observed. Radiation, absorption, and thermodynamic preparation make exact reversal exceptionally demanding.</li></ul><p><b>Acceptable alternatives.</b> A Green-function discussion using retarded and advanced solutions is acceptable if the role of boundary conditions is explicit. A shifted phase origin, reversed axis, different transverse basis, or equivalent characteristic variable is acceptable only when propagation, magnetic sign, polarization, and energy direction are adjusted consistently. Exact forms and reasonable rounding receive full credit.</p><p><b>Common errors.</b> Saying incoming waves are mathematically impossible, confusing inward propagation with negative energy, or assigning the arrow solely to the sign of <i>c<sup>2</sup></i>. A formula earns limited credit if its source-free domain, boundary condition, detector response, or vector constraint is never identified. A vivid picture without a quantitative Maxwell or measurement check is not a complete physical argument.</p>"
 },
 "FRQ-18": {
  "page": 51,
  "why": "<p><b>(a)</b> Unless the numerator is specially zero, division by <i>r</i> makes the amplitude diverge as <i>r→0</i>. The radial Laplacian identity and multiplication by <i>r</i> were used only for positive radius, so the derivation never established a homogeneous equation at the origin. The exterior solution's domain excludes that point.</p><p><b>(b)</b> The function <i>1/r</i> has zero Laplacian at every point with <i>r&gt;0</i>, yet electrostatics identifies it as the potential of a point charge because it is singular at the origin and has nonzero flux through enclosing spheres. Likewise, an outgoing <i>1/r</i> wave can solve the homogeneous wave equation outside while representing a source at the center.</p><p><b>(c)</b> A nonzero outward Poynting flux integrated over a sphere is power leaving its interior. If this occurs for every enclosing sphere, energy must be supplied by changing matter or fields within the excluded inner region, or by an imposed inner boundary. Empty homogeneous space cannot continuously create the outward energy.</p><p><b>(d)</b> A finite antenna or current distribution makes fields finite and complicated inside and near the source. At distances large compared with source size and appropriate wavelength scale, the leading radiation retains retarded time, transverse geometry, angular pattern, and <i>1/r</i> amplitude. The singular core is replaced, but the far asymptotic behavior remains.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: Unless the numerator is specially zero, division by <i>r</i> makes the amplitude diverge as <i>r→0</i>. The radial Laplacian identity and multiplication by <i>r</i> were used only for positive radius, so the derivation never established a homogeneous equation at the origin. The exterior solution's domain excludes that point.</li><li><b>Part (b), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: The function <i>1/r</i> has zero Laplacian at every point with <i>r&gt;0</i>, yet electrostatics identifies it as the potential of a point charge because it is singular at the origin and has nonzero flux through enclosing spheres. Likewise, an outgoing <i>1/r</i> wave can solve the homogeneous wave equation outside while representing a source at the center.</li><li><b>Part (c), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: A nonzero outward Poynting flux integrated over a sphere is power leaving its interior. If this occurs for every enclosing sphere, energy must be supplied by changing matter or fields within the excluded inner region, or by an imposed inner boundary. Empty homogeneous space cannot continuously create the outward energy.</li><li><b>Part (d), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: A finite antenna or current distribution makes fields finite and complicated inside and near the source. At distances large compared with source size and appropriate wavelength scale, the leading radiation retains retarded time, transverse geometry, angular pattern, and <i>1/r</i> amplitude. The singular core is replaced, but the far asymptotic behavior remains.</li></ul><p><b>Acceptable alternatives.</b> A distributional delta-function explanation is accepted. A conservation-law argument alone can earn full credit if the excluded domain is clear. A shifted phase origin, reversed axis, different transverse basis, or equivalent characteristic variable is acceptable only when propagation, magnetic sign, polarization, and energy direction are adjusted consistently. Exact forms and reasonable rounding receive full credit.</p><p><b>Common errors.</b> Claiming the exterior equation is wrong everywhere, ignoring the domain at zero radius, or saying a finite source must radiate isotropically. A formula earns limited credit if its source-free domain, boundary condition, detector response, or vector constraint is never identified. A vivid picture without a quantitative Maxwell or measurement check is not a complete physical argument.</p>"
 },
 "FRQ-19": {
  "page": 52,
  "why": "<p><b>(a)</b> Far radiation is predominantly transverse, electric and magnetic fields are nearly in phase with <i>E=cB</i>, amplitude scales as <i>1/r</i>, and average Poynting flux is outward and scales as <i>1/r<sup>2</sup></i>. Near fields may have longitudinal components, different electric-magnetic phase and ratios, faster radial falloff, and energy that returns toward the source over a cycle.</p><p><b>(b)</b> The <i>1/r</i> term decays slowest and eventually dominates relative to <i>1/r<sup>2</sup></i> and <i>1/r<sup>3</sup></i>. Its square supplies the leading <i>1/r<sup>2</sup></i> radiated intensity. Closer to the source, large coefficients and reactive terms can make the faster-falling contributions important despite their asymptotic behavior.</p><p><b>(c)</b> At large radius a detector aperture spans a small patch of a spherical wavefront. The normal and amplitude vary negligibly across that patch, so fields resemble a plane wave traveling along local radial direction. This is a local approximation; globally the wavefront remains curved and amplitude changes with radius and angle.</p><p><b>(d)</b> Measure complex electric and magnetic vectors at multiple radii along one direction. Plot <i>rE<sub>⊥</sub></i>, <i>rB<sub>⊥</sub></i>, <i>r<sup>2</sup>mean(S<sub>r</sub>)</i>, longitudinal fraction, <i>E/(cB)</i>, and relative phase. Define a tolerance, such as all normalized quantities stable within a specified percentage, and identify the first radius meeting it. Include source-size, wavelength, probe perturbation, alignment, and reflections in uncertainty.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: Far radiation is predominantly transverse, electric and magnetic fields are nearly in phase with <i>E=cB</i>, amplitude scales as <i>1/r</i>, and average Poynting flux is outward and scales as <i>1/r<sup>2</sup></i>. Near fields may have longitudinal components, different electric-magnetic phase and ratios, faster radial falloff, and energy that returns toward the source over a cycle.</li><li><b>Part (b), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: The <i>1/r</i> term decays slowest and eventually dominates relative to <i>1/r<sup>2</sup></i> and <i>1/r<sup>3</sup></i>. Its square supplies the leading <i>1/r<sup>2</sup></i> radiated intensity. Closer to the source, large coefficients and reactive terms can make the faster-falling contributions important despite their asymptotic behavior.</li><li><b>Part (c), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: At large radius a detector aperture spans a small patch of a spherical wavefront. The normal and amplitude vary negligibly across that patch, so fields resemble a plane wave traveling along local radial direction. This is a local approximation; globally the wavefront remains curved and amplitude changes with radius and angle.</li><li><b>Part (d), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: Measure complex electric and magnetic vectors at multiple radii along one direction. Plot <i>rE<sub>⊥</sub></i>, <i>rB<sub>⊥</sub></i>, <i>r<sup>2</sup>mean(S<sub>r</sub>)</i>, longitudinal fraction, <i>E/(cB)</i>, and relative phase. Define a tolerance, such as all normalized quantities stable within a specified percentage, and identify the first radius meeting it. Include source-size, wavelength, probe perturbation, alignment, and reflections in uncertainty.</li></ul><p><b>Acceptable alternatives.</b> Other quantitative far-zone criteria are acceptable. A source-specific criterion using aperture size and wavelength earns credit with assumptions. A shifted phase origin, reversed axis, different transverse basis, or equivalent characteristic variable is acceptable only when propagation, magnetic sign, polarization, and energy direction are adjusted consistently. Exact forms and reasonable rounding receive full credit.</p><p><b>Common errors.</b> Defining far only as a fixed number of meters, using one magnitude without phase or direction, or assuming near-field energy is lost each cycle. A formula earns limited credit if its source-free domain, boundary condition, detector response, or vector constraint is never identified. A vivid picture without a quantitative Maxwell or measurement check is not a complete physical argument.</p>"
 },
 "FRQ-20": {
  "page": 54,
  "why": "<p><b>(a)</b> Specify source current and charge distribution, dimensions, orientation, time waveform, energy supply, and environment. For fields specify observation position, retarded time, angular direction, polarization, spectrum, and near- or far-zone status. For detectors specify aperture, orientation, bandwidth, phase response, sampling, calibration, noise, and timing. State boundaries, reflectors, absorbers, and whether free-space equations apply along the path.</p><p><b>(b)</b> In a small far-zone detector region, decompose the pulse into transverse Fourier modes with <i>ω=c|</i> <b><i>k</i></b> <i>|</i>, <b><i>k</i></b> <i>·</i> <b><i>E</i></b><i><sub>0</sub>=0</i>, and <b><i>B</i></b><i><sub>0</sub>=</i> <b><i>k</i></b> <i>×</i> <b><i>E</i></b><i><sub>0</sub>/ω</i>. Superpose modes to recover the waveform and polarization. If the aperture is not small relative to curvature or the field is near-zone, use a full angular spectrum or numerical Maxwell solution.</p><p><b>(c)</b> Represent leading radiation as <b><i>E</i></b> <i>=</i> <b><i>F</i></b> <i>(</i> <span class=\"fl-inline\">\\hat{\\mathbf{r}}</span><i>,t-r/c)/r</i> and <b><i>B</i></b> <i>≈</i> <span class=\"fl-inline\">\\hat{\\mathbf{r}}</span><i>×</i> <b><i>E</i></b> <i>/c</i>. Compute <b><i>S</i></b>, integrate over solid angle to obtain radiated power, and compare pulse energy with source electrical work minus stored, reflected, absorbed, and dissipated energy. At the detector, account for captured area and response efficiency.</p><p><b>(d)</b> Measure arrival time at several distances; amplitude versus radius; full polarization using orthogonal probes; electric-magnetic ratio and phase; Poynting direction; frequency and phase spectrum; angular radiation pattern; source input power; detector calibration; reflections with and without absorbers; and near-to-far scaling. Reversing source orientation or polarization supplies controls. Disagreement localizes missing geometry, bandwidth, medium, or boundary effects.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: Specify source current and charge distribution, dimensions, orientation, time waveform, energy supply, and environment. For fields specify observation position, retarded time, angular direction, polarization, spectrum, and near- or far-zone status. For detectors specify aperture, orientation, bandwidth, phase response, sampling, calibration, noise, and timing. State boundaries, reflectors, absorbers, and whether free-space equations apply along the path.</li><li><b>Part (b), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: In a small far-zone detector region, decompose the pulse into transverse Fourier modes with <i>ω=c|</i> <b><i>k</i></b> <i>|</i>, <b><i>k</i></b> <i>·</i> <b><i>E</i></b><i><sub>0</sub>=0</i>, and <b><i>B</i></b><i><sub>0</sub>=</i> <b><i>k</i></b> <i>×</i> <b><i>E</i></b><i><sub>0</sub>/ω</i>. Superpose modes to recover the waveform and polarization. If the aperture is not small relative to curvature or the field is near-zone, use a full angular spectrum or numerical Maxwell solution.</li><li><b>Part (c), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: Represent leading radiation as <b><i>E</i></b> <i>=</i> <b><i>F</i></b> <i>(</i> <span class=\"fl-inline\">\\hat{\\mathbf{r}}</span><i>,t-r/c)/r</i> and <b><i>B</i></b> <i>≈</i> <span class=\"fl-inline\">\\hat{\\mathbf{r}}</span><i>×</i> <b><i>E</i></b> <i>/c</i>. Compute <b><i>S</i></b>, integrate over solid angle to obtain radiated power, and compare pulse energy with source electrical work minus stored, reflected, absorbed, and dissipated energy. At the detector, account for captured area and response efficiency.</li><li><b>Part (d), 3 points:</b> Award 1 point for the controlling Maxwell, wave, geometry, modeling, or conservation principle; 1 point for valid development or calculation; and 1 point for a conclusion with direction, units, domain, limitation, or measurement meaning. Expected substance: Measure arrival time at several distances; amplitude versus radius; full polarization using orthogonal probes; electric-magnetic ratio and phase; Poynting direction; frequency and phase spectrum; angular radiation pattern; source input power; detector calibration; reflections with and without absorbers; and near-to-far scaling. Reversing source orientation or polarization supplies controls. Disagreement localizes missing geometry, bandwidth, medium, or boundary effects.</li></ul><p><b>Acceptable alternatives.</b> A block diagram or parameter table is acceptable. Any five independent measurements earn full credit if each tests a stated model relation. A shifted phase origin, reversed axis, different transverse basis, or equivalent characteristic variable is acceptable only when propagation, magnetic sign, polarization, and energy direction are adjusted consistently. Exact forms and reasonable rounding receive full credit.</p><p><b>Common errors.</b> Using a global plane wave for a finite source without approximation, omitting source work, treating a detector voltage as the full field, or checking only amplitude while ignoring polarization and timing. A formula earns limited credit if its source-free domain, boundary condition, detector response, or vector constraint is never identified. A vivid picture without a quantitative Maxwell or measurement check is not a complete physical argument.</p>"
 }
});
