Feynman.add('3-10', 'answers', {
 "MCQ-01": {
  "answer": "D",
  "page": 3,
  "why": "<p>In the orthonormal localized basis, the symmetric column has equal components. Each row of the matrix then gives the same factor.</p><span class=\"fl-display\">\\begin{pmatrix}\\alpha&amp;-J\\\\-J&amp;\\alpha\\end{pmatrix}\\binom11=(\\alpha-J)\\binom11.</span><p>The antisymmetric column has eigenvalue <span class=\"fl-inline\">\\alpha+J</span>, higher by <span class=\"fl-inline\">2J</span>.</p>",
  "other": {
   "A": "<p>For opposite signs the off-diagonal term contributes <span class=\"fl-inline\">+J</span> to the eigenvalue, giving the higher orbital.</p>",
   "B": "<p>Its energy expectation is <span class=\"fl-inline\">\\alpha</span>, but the coupling gives a component on the other center when <span class=\"fl-inline\">H</span> acts.</p>",
   "C": "<p>Equal on-site energies make the localized levels degenerate only before coupling. A nonzero <span class=\"fl-inline\">J</span> separates the eigenvalues by <span class=\"fl-inline\">2J</span>.</p>"
  }
 },
 "MCQ-02": {
  "answer": "A",
  "page": 3,
  "why": "<p>Add the nuclear repulsion to the lower electronic energy to obtain the full potential curve <span class=\"fl-inline\">U(R)</span>. At a regular stable minimum <span class=\"fl-inline\">U'(R_e)=0</span> and <span class=\"fl-inline\">U''(R_e)&gt;0</span>. For binding the minimum must lie below the separated fragments. For a quantum vibrational state also check that its energy is below threshold.</p>",
  "other": {
   "B": "<p>The proton repulsion adds a separation-dependent slope and energy. A minimum of the electronic part need not survive in the sum.</p>",
   "C": "<p>Positive curvature can give local stability while separation remains energetically favorable.</p>",
   "D": "<p>With negative curvature the force <span class=\"fl-inline\">-U'</span> drives a small displacement farther from the stationary point.</p>"
  }
 },
 "MCQ-03": {
  "answer": "D",
  "page": 3,
  "why": "<p>For equivalent centers <span class=\"fl-inline\">E_{\\rm upper}-E_{\\rm lower}=2|J(R)|</span>. As separation becomes large the localized tails overlap less, the coupling vanishes and the two electronic energies approach the same isolated-center value.</p>",
  "other": {
   "A": "<p>Both levels approach the same atomic energy. The binding energy of one center is measured from a different reference.</p>",
   "B": "<p>The repulsion contributes the same energy to both curves at fixed <span class=\"fl-inline\">R</span> and cancels from the splitting.</p>",
   "C": "<p>The tails of the two orbitals overlap less as the distance increases. Treating <span class=\"fl-inline\">J</span> as constant misses this dependence.</p>"
  }
 },
 "MCQ-04": {
  "answer": "A",
  "page": 4,
  "why": "<p>In the static massive-field equation the inverse length is <span class=\"fl-inline\">\\kappa=mc/\\hbar</span>. The radial solution contains <span class=\"fl-inline\">e^{-\\kappa R}</span>, which falls by a factor <span class=\"fl-inline\">e</span> over <span class=\"fl-inline\">\\lambda=1/\\kappa=\\hbar/(mc)</span>.</p>",
  "other": {
   "B": "<p>This is the decay constant multiplying <span class=\"fl-inline\">R</span> in the exponent. Its units are inverse length.</p>",
   "C": "<p>This interval changes the exponent by <span class=\"fl-inline\">-2\\pi</span>. The requested decrease requires a change of <span class=\"fl-inline\">-1</span>.</p>",
   "D": "<p>Half the decay length gives a factor <span class=\"fl-inline\">e^{-1/2}</span> for <span class=\"fl-inline\">RV</span>. It would give <span class=\"fl-inline\">1/e</span> for the squared magnitude.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 4,
  "why": "<p>Outside a point source the radial equation reduces to <span class=\"fl-inline\">(RV)''=(RV)/\\lambda^2</span>. Requiring the solution to decay at infinity selects <span class=\"fl-inline\">RV\\propto e^{-R/\\lambda}</span>. Dividing by <span class=\"fl-inline\">R</span> restores the three-dimensional geometric factor.</p>",
  "other": {
   "A": "<p>This solves the differential equation, but exponential growth dominates the denominator at large distance.</p>",
   "C": "<p>The one-dimensional exponential solves the equation for <span class=\"fl-inline\">RV</span>. Multiplying this proposed <span class=\"fl-inline\">V</span> by <span class=\"fl-inline\">R</span> introduces an extra derivative term.</p>",
   "D": "<p>Twice differentiating the cosine gives a minus sign. The given equation has positive <span class=\"fl-inline\">1/\\lambda^2</span>.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 4,
  "why": "<p>The scalar factor <span class=\"fl-inline\">e^{-R/\\lambda}/R</span> captures the connection between mediator mass and range. A single central function cannot describe channels with different spin, isospin or tensor dependence. The lesson therefore uses it to estimate the long-distance scale.</p>",
  "other": {
   "B": "<p>The scale is <span class=\"fl-inline\">\\lambda=\\hbar/(mc)</span>. Increasing the mass shortens the exponential tail.</p>",
   "C": "<p>The displayed potential has no spin operators or preferred direction. Such an effect needs more than radial dependence.</p>",
   "D": "<p>An additional term of much shorter range can change the inner curve substantially while barely affecting the tail.</p>"
  }
 },
 "MCQ-07": {
  "answer": "D",
  "page": 5,
  "why": "<p>Exchange multiplies the singlet spin factor by <span class=\"fl-inline\">-1</span>. Since the total two-electron state must also gain a minus sign, the spatial factor must have exchange eigenvalue <span class=\"fl-inline\">+1</span>.</p>",
  "other": {
   "A": "<p>Two antisymmetric factors would give a symmetric total state, since the two minus signs multiply.</p>",
   "B": "<p>The singlet has definite spin exchange parity. Any antisymmetric spatial part would give a forbidden symmetric total contribution.</p>",
   "C": "<p>A symmetric spatial product of the same orbital at both positions is allowed for a singlet and can be nonzero at coincidence.</p>"
  }
 },
 "MCQ-08": {
  "answer": "A",
  "page": 5,
  "why": "<p>For complete electron coordinates including spin, <span class=\"fl-inline\">P_{12}\\Psi=-\\Psi</span>. This excludes a nonzero symmetric total state. The sign can come from the spatial part or the spin part when the state factors.</p>",
  "other": {
   "B": "<p>The shared orbital gives a symmetric spatial factor. The singlet supplies the required minus sign.</p>",
   "C": "<p>A spin triplet is symmetric under exchange. The spatial sign makes the total state antisymmetric.</p>",
   "D": "<p>Distinct orbitals allow a nonzero determinant even with parallel spins. Exchanging the electrons changes its sign.</p>"
  }
 },
 "MCQ-09": {
  "answer": "C",
  "page": 6,
  "why": "<p>Let <span class=\"fl-inline\">u</span> and <span class=\"fl-inline\">v</span> be the two assignments of electrons to orbitals on opposite centers. In the combinations <span class=\"fl-inline\">u\\pm v</span> the energy numerator contains</p><span class=\"fl-display\">\\pm2\\operatorname{Re}\\langle u|H|v\\rangle</span><p>in addition to the diagonal terms. After normalization the two spatial symmetries can therefore have different energies under the same Hamiltonian.</p>",
  "other": {
   "A": "<p>Exchanging the electrons takes <span class=\"fl-inline\">u</span> to <span class=\"fl-inline\">v</span> and leaves <span class=\"fl-inline\">H</span> invariant. Their diagonal expectations are equal.</p>",
   "B": "<p>The Coulomb repulsion has the same sign in both sectors. The spatial probability distribution can change its expectation.</p>",
   "D": "<p>In that limit the two normalized energy quotients have identical numerators and denominators.</p>"
  }
 },
 "MCQ-10": {
  "answer": "B",
  "page": 6,
  "why": "<p>In a stationary superposition <span class=\"fl-inline\">c_1|K_1\\rangle+c_2|K_2\\rangle</span>, both coefficients acquire the same overall energy phase. Their relative weight stays fixed. The drawings represent possible bond arrangements contributing to one quantum state.</p>",
  "other": {
   "A": "<p>Such a change requires dynamics beyond the common phase of one energy eigenstate.</p>",
   "C": "<p>A configuration coupled to another is generally not an energy eigenstate. The full stationary combination evolves at its eigenenergy.</p>",
   "D": "<p>A coherent superposition retains its phase relation in stationary evolution. Distinct configurations alone cause no loss of coherence.</p>"
  }
 },
 "MCQ-11": {
  "answer": "A",
  "page": 6,
  "why": "<p>Expand the self-overlap before choosing a normalization factor. For normalized configurations <span class=\"fl-inline\">\\lvert A\\rangle,\\lvert B\\rangle</span> with <span class=\"fl-inline\">S=\\langle A\\vert B\\rangle</span>,</p><span class=\"fl-display\">\\|\\,|A\\rangle\\pm|B\\rangle\\,\\|^2=2\\pm2\\operatorname{Re}S.</span><p>For the sum the squared norm is <span class=\"fl-inline\">2+2(1/4)=5/2</span>. A positive multiplier <span class=\"fl-inline\">N</span> must obey <span class=\"fl-inline\">N^2(5/2)=1</span>, giving <span class=\"fl-inline\">N=\\sqrt{2/5}</span>. At zero overlap this procedure recovers <span class=\"fl-inline\">1/\\sqrt2</span>.</p>",
  "other": {
   "B": "<p>This would work for zero overlap. Here each of the two cross terms contributes <span class=\"fl-inline\">1/4</span> to the squared norm.</p>",
   "C": "<p>This factor normalizes the difference, where the two cross terms subtract.</p>",
   "D": "<p>This is the inverse squared norm. The factor multiplying the ket enters the squared norm twice.</p>"
  }
 },
 "MCQ-12": {
  "answer": "C",
  "page": 7,
  "why": "<p>Energy matching selects a possible line. For light polarized along <span class=\"fl-inline\">\\mathbf e</span> the transition amplitude contains <span class=\"fl-inline\">\\langle f|\\mathbf e\\cdot\\hat{\\mathbf d}|i\\rangle</span>. If symmetry forces it to zero, the electric-dipole intensity also vanishes at this order.</p>",
  "other": {
   "A": "<p>Permanent moments are diagonal expectations. An off-diagonal dipole can connect states even if both diagonal expectations vanish.</p>",
   "B": "<p>Orthogonal energy eigenstates can be connected because the dipole operator acts on the initial ket before projection.</p>",
   "D": "<p>The interaction takes a dot product. A perpendicular dipole gives zero for this polarization.</p>"
  }
 },
 "MCQ-13": {
  "answer": "D",
  "page": 7,
  "why": "<p>In an infinite well, the difference of two energies is</p><span class=\"fl-display\">\\Delta E=\\frac{\\pi^2\\hbar^2}{2mL^2}(n_f^2-n_i^2).</span><p>Keeping the same pair of levels and doubling <span class=\"fl-inline\">L</span> divides the gap by four. Since <span class=\"fl-inline\">\\lambda=hc/\\Delta E</span>, the photon wavelength increases by four. Real conjugated chains can change their occupations and geometry too, so this fixed-level scaling is an illustration.</p>",
  "other": {
   "A": "<p>The gap follows the inverse square of length. The wavelength changes inversely with that gap.</p>",
   "B": "<p>Holding the labels fixed leaves the difference of squared quantum numbers unchanged, but the common energy scale still changes.</p>",
   "C": "<p>A linear change would miss the square of length in the confinement energies of this model.</p>"
  }
 },
 "MCQ-14": {
  "answer": "B",
  "page": 8,
  "why": "<p>For a photon in vacuum <span class=\"fl-inline\">\\Delta E=h\\nu=hc/\\lambda</span>. If the band moves from <span class=\"fl-inline\">450</span> to <span class=\"fl-inline\">600\\,\\mathrm{nm}</span>, for example, the new gap is <span class=\"fl-inline\">450/600=0.75</span> times the original one.</p>",
  "other": {
   "A": "<p>This is the fractional increase in wavelength. Photon energy is inversely proportional to wavelength.</p>",
   "C": "<p>The fractional energy decrease is <span class=\"fl-inline\">1-450/600</span>. Using the initial wavelength in the denominator of this difference overestimates the decrease.</p>",
   "D": "<p>Halving the gap would double the wavelength to <span class=\"fl-inline\">900\\,\\mathrm{nm}</span>.</p>"
  }
 },
 "MCQ-15": {
  "answer": "D",
  "page": 8,
  "why": "<p>The visible gap determines where the transition falls. For the same polarization and otherwise identical conditions the ratio of electric-dipole line strengths is</p><span class=\"fl-display\">\\frac{S_2}{S_1}=\\frac{\\lvert d_2\\rvert^2}{\\lvert d_1\\rvert^2}=\\left(\\frac1{10}\\right)^2=\\frac1{100}.</span><p>A weak or symmetry-forbidden dipole can therefore leave a molecule only faintly colored even with a visible gap.</p>",
  "other": {
   "A": "<p>Equal gaps select the same photon energy, yet the two transition amplitudes can differ.</p>",
   "B": "<p>This is the amplitude ratio. The line strength involves the modulus squared of the matrix element.</p>",
   "C": "<p>No third factor of the dipole enters the squared transition amplitude. The shared transition frequency also cancels.</p>"
  }
 },
 "MCQ-16": {
  "answer": "B",
  "page": 8,
  "why": "<p>The diagonal terms come from <span class=\"fl-inline\">\\sigma_z</span>. In the upper right, <span class=\"fl-inline\">\\sigma_x</span> contributes <span class=\"fl-inline\">1</span> and <span class=\"fl-inline\">\\sigma_y</span> contributes <span class=\"fl-inline\">-i</span>. Adding them with the field components gives</p><span class=\"fl-display\">H=-\\mu\\begin{pmatrix}B_z&amp;B_x-iB_y\\\\B_x+iB_y&amp;-B_z\\end{pmatrix}.</span><p>The lower-left entry is the complex conjugate of the upper-right entry for a real field.</p>",
  "other": {
   "A": "<p>A pure <span class=\"fl-inline\">x</span> field must mix the two <span class=\"fl-inline\">z</span> states. Even for a pure <span class=\"fl-inline\">z</span> field the two diagonal shifts have opposite signs.</p>",
   "C": "<p>Set <span class=\"fl-inline\">B_x=B_y=0</span>. This choice would put the remaining <span class=\"fl-inline\">B_z</span> into off-diagonal elements, although <span class=\"fl-inline\">\\sigma_z</span> is diagonal in the stated basis.</p>",
   "D": "<p>A pure <span class=\"fl-inline\">y</span> field requires <span class=\"fl-inline\">H_{12}=i\\mu B_y</span> and <span class=\"fl-inline\">H_{21}=-i\\mu B_y</span>. Giving both entries the same imaginary sign destroys Hermiticity.</p>"
  }
 },
 "MCQ-17": {
  "answer": "C",
  "page": 9,
  "why": "<p>Anticommuting distinct Pauli matrices cancels the mixed terms in <span class=\"fl-inline\">H^2</span>.</p><span class=\"fl-display\">H^2=\\mu^2(B_x^2+B_y^2+B_z^2)I.</span><p>The trace is zero, so the two energies are opposite and have magnitude <span class=\"fl-inline\">\\mu|\\mathbf B|</span> for <span class=\"fl-inline\">\\mu&gt;0</span>.</p>",
  "other": {
   "A": "<p>This retains the diagonal entries alone. A field along <span class=\"fl-inline\">x</span> has zero <span class=\"fl-inline\">B_z</span> and still splits the levels.</p>",
   "B": "<p>A signed sum can vanish even for a nonzero field. Anticommutation removes the mixed terms when the Hamiltonian is squared.</p>",
   "D": "<p>These would have nonzero trace for a nonzero field. Every Pauli matrix in this Hamiltonian is traceless.</p>"
  }
 },
 "MCQ-18": {
  "answer": "C",
  "page": 9,
  "why": "<p>The positive eigenvector of <span class=\"fl-inline\">\\hat{\\mathbf n}\\cdot\\boldsymbol\\sigma</span> obeys <span class=\"fl-inline\">c_-/c_+=e^{i\\phi}\\tan(\\theta/2)</span> away from the south pole. Normalization gives</p><span class=\"fl-display\">c=\\binom{\\cos(\\theta/2)}{e^{i\\phi}\\sin(\\theta/2)}.</span><p>The limiting state at <span class=\"fl-inline\">\\theta=\\pi</span> has only the lower component.</p>",
  "other": {
   "A": "<p>At <span class=\"fl-inline\">\\theta=\\pi/2</span> this gives the south pole. The intended direction lies on the equator.</p>",
   "B": "<p>The negative phase sends <span class=\"fl-inline\">+y</span> to <span class=\"fl-inline\">-y</span> at <span class=\"fl-inline\">\\theta=\\phi=\\pi/2</span>. It reverses the azimuth.</p>",
   "D": "<p>Interchanging the two magnitudes reverses the <span class=\"fl-inline\">z</span> projection. At zero polar angle it gives the lower component alone.</p>"
  }
 },
 "MCQ-19": {
  "answer": "B",
  "page": 9,
  "why": "<p>Find the field magnitude first, <span class=\"fl-inline\">B=\\sqrt{3^2+4^2}\\,\\mathrm{mT}=5\\,\\mathrm{mT}</span>. The two eigenenergies lie on opposite sides of the midpoint, so</p><span class=\"fl-display\">\\Delta E=\\mu B-(-\\mu B)=\\mu(10\\,\\mathrm{mT}).</span><p>Rotating the entire field without changing its length would give the same gap.</p>",
  "other": {
   "A": "<p>This is the magnitude of one eigenvalue measured from the center of the doublet.</p>",
   "C": "<p>This doubles the sum of the field components. Orthogonal components combine by the square root of the sum of squares.</p>",
   "D": "<p>Zero <span class=\"fl-inline\">B_z</span> makes the diagonal entries zero in the <span class=\"fl-inline\">z</span> basis. The transverse field still gives off-diagonal coupling.</p>"
  }
 },
 "MCQ-20": {
  "answer": "C",
  "page": 10,
  "why": "<p>Write <span class=\"fl-inline\">\\boldsymbol\\mu_e=\\gamma_e\\mathbf S</span> with <span class=\"fl-inline\">\\gamma_e&lt;0</span>. The moment is antiparallel to the spin. Minimizing <span class=\"fl-inline\">-\\boldsymbol\\mu_e\\cdot\\mathbf B</span> thus favors spin opposite the field for an electron.</p>",
  "other": {
   "A": "<p>With a negative gyromagnetic ratio, spin and moment have opposite directions in either energy eigenstate.</p>",
   "B": "<p>This makes <span class=\"fl-inline\">-\\boldsymbol\\mu_e\\cdot\\mathbf B</span> positive. It describes the upper level.</p>",
   "D": "<p>An opposing moment raises the magnetic energy, and a negative <span class=\"fl-inline\">\\gamma_e</span> would require the spin to point along the field.</p>"
  }
 },
 "MCQ-21": {
  "answer": "C",
  "page": 10,
  "why": "<p>For a fixed uniform field, use its spin eigenbasis. The amplitudes evolve as <span class=\"fl-inline\">C_\\pm(t)=C_\\pm(0)e^{-iE_\\pm t/\\hbar}</span>. Each magnitude stays fixed while the phase difference changes, rotating the transverse expectation. This concerns the spin part of the motion.</p>",
  "other": {
   "A": "<p>Spatial separation from the magnetic moment requires a gradient of its energy. Both energies are constant in space here.</p>",
   "B": "<p>The two phase factors have unit modulus. Alignment would require relaxation beyond this Hamiltonian.</p>",
   "D": "<p>The field eigenbasis has no off-diagonal coupling. Oscillating populations appear for a transverse test.</p>"
  }
 },
 "MCQ-22": {
  "answer": "B",
  "page": 11,
  "why": "<p>A Hermitian matrix has real diagonal entries <span class=\"fl-inline\">a,d</span> and conjugate off-diagonal entries <span class=\"fl-inline\">z,z^*</span>. Matching entries gives</p><span class=\"fl-display\">h_0=\\frac{a+d}2,\\quad h_z=\\frac{a-d}2,\\quad h_x=\\operatorname{Re}z,\\quad h_y=-\\operatorname{Im}z.</span><p>Here <span class=\"fl-inline\">z=H_{12}</span>. These four real numbers determine <span class=\"fl-inline\">h_0 I+\\mathbf h\\cdot\\boldsymbol\\sigma</span>.</p>",
  "other": {
   "A": "<p>This allows arbitrary diagonal energies but misses the complex coupling in the chosen basis.</p>",
   "C": "<p>Every term here is traceless. A nonzero mean energy requires a multiple of the identity.</p>",
   "D": "<p>The imaginary part of an off-diagonal element needs <span class=\"fl-inline\">\\sigma_y</span>. These real matrices cannot supply it in a fixed basis.</p>"
  }
 },
 "MCQ-23": {
  "answer": "D",
  "page": 11,
  "why": "<p>The matrix <span class=\"fl-inline\">\\mathbf h\\cdot\\boldsymbol\\sigma</span> has eigenvalues <span class=\"fl-inline\">\\pm|\\mathbf h|</span>. The identity term shifts both levels together, leaving the angular rate</p><span class=\"fl-display\">\\omega=\\frac{(h_0+|\\mathbf h|)-(h_0-|\\mathbf h|)}{\\hbar}=\\frac{2|\\mathbf h|}{\\hbar}.</span><p>Only the component transverse to <span class=\"fl-inline\">\\mathbf h</span> moves.</p>",
  "other": {
   "A": "<p>This is the angular rate of one energy phase relative to the midpoint. A transverse signal compares the two opposite phase rates.</p>",
   "B": "<p>This would change if the energy zero were moved. The common shift <span class=\"fl-inline\">h_0</span> cancels in a relative phase.</p>",
   "C": "<p>Dividing the gap by Planck’s constant <span class=\"fl-inline\">h</span> gives cycles per unit time. The angular rate is larger by <span class=\"fl-inline\">2\\pi</span>.</p>"
  }
 },
 "MCQ-24": {
  "answer": "A",
  "page": 11,
  "why": "<p>A spin measurement along any chosen axis gives projections <span class=\"fl-inline\">\\pm\\hbar/2</span>. The spinor and its operators describe this intrinsic angular momentum. Treating it as ordinary rotation of a charged surface adds an unsupported material radius and surface speed.</p>",
  "other": {
   "B": "<p>The two spin eigenvalues along any chosen axis are <span class=\"fl-inline\">\\pm\\hbar/2</span>. This requires no material surface.</p>",
   "C": "<p>The changing relative phase of two spin amplitudes gives this motion directly.</p>",
   "D": "<p>Projection onto either analyzer spinor gives an amplitude, whose modulus squared is the corresponding probability.</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 12,
  "why": "<p>A common two-component equation determines how amplitudes evolve once its matrix is specified. A molecular transition uses an electric dipole matrix element, for example, while a spin analyzer projects onto a direction. Equal gaps alone cannot equate those measurements.</p>",
  "other": {
   "A": "<p>An electric field couples through the electric dipole. Equal spectra put no requirement on the two dipole matrix elements.</p>",
   "B": "<p>A nearby third state can limit the molecular model even if the spin model has no such level.</p>",
   "C": "<p>Energy values alone do not specify how a preparation projects onto the energy eigenstates.</p>"
  }
 },
 "MCQ-26": {
  "answer": "D",
  "page": 12,
  "why": "<p>Replacing <span class=\"fl-inline\">|R\\rangle</span> by <span class=\"fl-inline\">-|R\\rangle</span> reverses the displayed coupling sign and the right component of each column. The characteristic equation <span class=\"fl-inline\">(E-\\alpha)^2=|J|^2</span> and both physical energies are unchanged.</p>",
  "other": {
   "A": "<p>That energy contains the right bra and ket. Both signs change and cancel.</p>",
   "B": "<p>The gap depends on the modulus of the tunneling element, which the basis change preserves.</p>",
   "C": "<p>The coefficient of the right ket must change sign as well to keep the wavefunction unchanged.</p>"
  }
 },
 "MCQ-27": {
  "answer": "B",
  "page": 12,
  "why": "<p>Set the separated-fragment energy to zero. The signed depth is</p><span class=\"fl-display\">D_e=U(\\infty)-U(R_e)=-0.18\\,\\mathrm{eV}.</span><p>The fragments have lower energy. A local restoring force can coexist with this negative depth, so the minimum can describe a metastable configuration if a barrier slows escape.</p>",
  "other": {
   "A": "<p>Curvature governs small displacements. The dissociation limit fixes the sign of the well depth.</p>",
   "C": "<p>A barrier between the minimum and the asymptotic region can impede escape despite the favorable final energy.</p>",
   "D": "<p>The specified total potential already includes the nuclear repulsion. Adding it again would double-count it.</p>"
  }
 },
 "MCQ-28": {
  "answer": "C",
  "page": 13,
  "why": "<p>Initially the decaying orbital tails barely meet. Bringing the nuclei closer increases the overlap and typically increases <span class=\"fl-inline\">|J(R)|</span>, opening the gap <span class=\"fl-inline\">2|J(R)|</span>. At shorter distances nuclear repulsion must also enter the binding calculation.</p>",
  "other": {
   "A": "<p>Equal diagonal entries set the center of the doublet. A growing coupling pushes the two combinations apart.</p>",
   "B": "<p>Even a small nonzero tunneling element opens a gap. The orbital tails can already overlap at large separation.</p>",
   "D": "<p>At each fixed separation the nuclear term shifts both levels equally. It influences binding without contributing to their gap.</p>"
  }
 },
 "MCQ-29": {
  "answer": "B",
  "page": 13,
  "why": "<p>The inverse range is <span class=\"fl-inline\">mc/\\hbar</span>. Doubling the mass gives <span class=\"fl-inline\">\\lambda'=\\lambda/2</span>. At the original distance <span class=\"fl-inline\">R=\\lambda</span>, the exponential is now</p><span class=\"fl-display\">e^{-R/\\lambda'}=e^{-2}.</span><p>The geometric factor <span class=\"fl-inline\">1/R</span> stays unchanged in this comparison.</p>",
  "other": {
   "A": "<p>That would follow from halving the mediator mass. The coefficient of <span class=\"fl-inline\">R</span> in the exponent grows with mass.</p>",
   "C": "<p>The old separation is now two new decay lengths. Keeping <span class=\"fl-inline\">R</span> fixed does not hold <span class=\"fl-inline\">R/\\lambda</span> fixed.</p>",
   "D": "<p>The exponential decay constant is proportional to mass, even though its square occurs in the differential equation.</p>"
  }
 },
 "MCQ-30": {
  "answer": "A",
  "page": 14,
  "why": "<p>At fixed nonzero separation, <span class=\"fl-inline\">R/\\lambda=mcR/\\hbar\\to0</span> as <span class=\"fl-inline\">m\\to0</span>. The exponential tends to one. For fixed coupling the potential therefore approaches an inverse-distance form.</p>",
  "other": {
   "B": "<p>The radial derivative of an inverse-distance potential gives an inverse-square force. The question concerns the potential itself.</p>",
   "C": "<p>At fixed coupling the mass enters through the exponent. That exponent tends to zero and its exponential tends to one.</p>",
   "D": "<p>The exponential loses its distance dependence, but the geometric factor <span class=\"fl-inline\">1/R</span> remains.</p>"
  }
 },
 "MCQ-31": {
  "answer": "A",
  "page": 14,
  "why": "<p>Fitting a long-range decay length leaves short-range matrix elements undetermined. Within a low-energy effective theory one includes regulated contact terms appropriate to the channel, fits coefficients to data and checks dependence on resolution. Many-body interactions enter where the system and order require them.</p>",
  "other": {
   "B": "<p>The mass also controls the measured long-distance falloff. Altering it to mimic an independent short-range effect can spoil that fit.</p>",
   "C": "<p>A finer grid solves the given equation more accurately. It cannot supply omitted interactions.</p>",
   "D": "<p>Varying resolution can require adjusting the coefficients to the same data. The remaining variation is a check on the approximation.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 14,
  "why": "<p>The spin triplet is symmetric under electron exchange. The required minus sign must therefore come from space, for instance through <span class=\"fl-inline\">a(1)b(2)-b(1)a(2)</span> for distinct independent orbitals <span class=\"fl-inline\">a,b</span>.</p>",
  "other": {
   "A": "<p>Exchanging the coordinates leaves this sum unchanged. With symmetric triplet spin it would give a symmetric total state.</p>",
   "B": "<p>Exchanging the coordinates gives the other assignment. A single assignment lacks the required exchange sign.</p>",
   "D": "<p>Each term is symmetric by itself. The minus sign between different double occupancies does not make the result odd under exchange.</p>"
  }
 },
 "MCQ-33": {
  "answer": "B",
  "page": 15,
  "why": "<p>The shared spatial orbital gives <span class=\"fl-inline\">\\varphi(\\mathbf r_1)\\varphi(\\mathbf r_2)</span>, unchanged by exchange. The spin state must then change sign, selecting</p><span class=\"fl-display\">\\frac{|\\uparrow\\downarrow\\rangle-|\\downarrow\\uparrow\\rangle}{\\sqrt2}.</span>",
  "other": {
   "A": "<p>The plus sign gives the symmetric zero-projection triplet. Combining it with a shared orbital would leave the total state symmetric.</p>",
   "C": "<p>A single ordered product contains both singlet and triplet components. Exchanging the particle labels fails to give the required overall minus sign.</p>",
   "D": "<p>Equal magnitudes are insufficient. The exchanged coefficients must equal the negatives of the original coefficients, which requires a relative phase of <span class=\"fl-inline\">\\pi</span>.</p>"
  }
 },
 "MCQ-34": {
  "answer": "C",
  "page": 15,
  "why": "<p>In the separated-atom limit the two assignments occupy almost disjoint regions of electron configuration space. Their overlap and exchange matrix element go to zero, leaving the symmetric and antisymmetric combinations degenerate in this model.</p>",
  "other": {
   "A": "<p>Atomic binding contributes to both separated assignments, so this common energy disappears from their difference.</p>",
   "B": "<p>Distinct supports reduce the interference term that distinguishes symmetric and antisymmetric combinations.</p>",
   "D": "<p>Distinct symmetry sectors can be degenerate. Different labels alone do not guarantee different energies.</p>"
  }
 },
 "MCQ-35": {
  "answer": "C",
  "page": 15,
  "why": "<p>A rotation by one bond takes any carbon-carbon link into the next. A symmetry-adapted stationary state gives the same bond expectation on every link. Equal lengths support this description without requiring a switching rate between drawings.</p>",
  "other": {
   "A": "<p>A one-bond rotation would swap the larger and smaller values. That contradicts invariance of the expectation.</p>",
   "B": "<p>The symmetry of the stationary state relates adjacent expectations at each time. No switching frequency enters.</p>",
   "D": "<p>Nonzero equal couplings on each link respect the same rotational symmetry and can produce a delocalized ground state.</p>"
  }
 },
 "MCQ-36": {
  "answer": "A",
  "page": 16,
  "why": "<p>The ket <span class=\"fl-inline\">N(|A\\rangle+|B\\rangle)</span> has squared norm <span class=\"fl-inline\">2|N|^2</span> when the two unit kets are orthogonal. Setting this to one gives <span class=\"fl-inline\">N=1/\\sqrt2</span> with the positive phase convention.</p>",
  "other": {
   "B": "<p>Using <span class=\"fl-inline\">1/2</span> gives total squared norm <span class=\"fl-inline\">2(1/2)^2=1/2</span>.</p>",
   "C": "<p>The sum has length <span class=\"fl-inline\">\\sqrt2</span>. Normalization divides by that length.</p>",
   "D": "<p>Without a factor the squared norm is two.</p>"
  }
 },
 "MCQ-37": {
  "answer": "D",
  "page": 16,
  "why": "<p>Within the two-configuration model the electric-dipole strength is proportional to the squared transition matrix element. Its zero predicts a dark line in that model. If the band is observed, test additional electronic configurations or vibrational coupling.</p>",
  "other": {
   "A": "<p>Matching the photon energy gives a resonance condition. A vanishing matrix element still removes this contribution.</p>",
   "B": "<p>The zero refers to one pair of model states and one mechanism. Another final state may have a nonzero dipole coupling.</p>",
   "C": "<p>The ground-state expectation is a diagonal element. Absorption into another state depends on an off-diagonal matrix element.</p>"
  }
 },
 "MCQ-38": {
  "answer": "B",
  "page": 17,
  "why": "<p>Twisting reduces overlap across a link and can divide a chromophore into shorter conjugated segments. A larger optical gap then often shifts the band toward shorter wavelength. A single isolated two-site splitting <span class=\"fl-inline\">2|J|</span> instead shrinks as its coupling weakens, so the many-site assumption matters.</p>",
  "other": {
   "A": "<p>A single pair can have a smaller splitting when its coupling decreases. A long chain also has a confinement length that changes when the link is broken.</p>",
   "C": "<p>Holding the electron count fixed allows the spatial extent and energies of the occupied and empty orbitals to change.</p>",
   "D": "<p>The shorter fragments still have electronic states. Whether they absorb visible light depends on their gaps and dipoles.</p>"
  }
 },
 "MCQ-39": {
  "answer": "D",
  "page": 17,
  "why": "<p>Blue to red means increasing wavelength. For the same spectral feature, <span class=\"fl-inline\">\\nu=c/\\lambda</span> and the photon energy both decrease. This displacement of the band is called a red shift.</p>",
  "other": {
   "A": "<p>A blue shift moves to shorter wavelengths. Here the peak travels in the other direction.</p>",
   "B": "<p>Multiplying the longer wavelength by a larger frequency would exceed <span class=\"fl-inline\">c</span>. The product stays fixed in vacuum.</p>",
   "C": "<p>The peak position is specified, but no peak height or integrated strength has been supplied.</p>"
  }
 },
 "MCQ-40": {
  "answer": "D",
  "page": 17,
  "why": "<p>Let <span class=\"fl-inline\">Q</span> be a vibrational coordinate that breaks the symmetry. If the unperturbed transition dipole is zero, the leading allowed term may be</p><span class=\"fl-display\">d_{fi}(Q)\\simeq Q\\,d'_{fi}(0).</span><p>A vibrational transition with a nonzero matrix element of <span class=\"fl-inline\">Q</span> can then give the electronic band measurable intensity.</p>",
  "other": {
   "A": "<p>The gap fixes the resonant photon energy. The transition still needs a nonzero matrix element.</p>",
   "B": "<p>This changes neither the gap nor the symmetry of the dipole operator.</p>",
   "C": "<p>For an even state the diagonal expectation of the odd coordinate <span class=\"fl-inline\">Q</span> vanishes. The linear term then integrates to zero.</p>"
  }
 },
 "MCQ-41": {
  "answer": "B",
  "page": 18,
  "why": "<p>A purely longitudinal field gives <span class=\"fl-inline\">H=-\\mu B_z\\sigma_z</span>. Its evolution multiplies the components by <span class=\"fl-inline\">e^{\\pm i\\mu B_z t/\\hbar}</span>, both of unit magnitude. A transverse analyzer can still see the changing relative phase.</p>",
  "other": {
   "A": "<p>A longitudinal field has zero off-diagonal matrix elements in the <span class=\"fl-inline\">z</span> basis, so neither component feeds the other.</p>",
   "C": "<p>The stated Hamiltonian describes a closed spin. It contains no mechanism that relaxes the initial imbalance.</p>",
   "D": "<p>A diagonal matrix still gives the two nonzero components different phase rates when their energies differ.</p>"
  }
 },
 "MCQ-42": {
  "answer": "A",
  "page": 18,
  "why": "<p>Reversal changes <span class=\"fl-inline\">H</span> into <span class=\"fl-inline\">-H</span> for the field-only Hamiltonian. Each fixed laboratory eigenket keeps its direction and acquires the opposite eigenvalue, interchanging the upper and lower assignments. The separation stays <span class=\"fl-inline\">2\\mu B</span>.</p>",
  "other": {
   "B": "<p>The difference for two fixed laboratory labels changes sign. Relabeling the upper and lower levels keeps the gap positive.</p>",
   "C": "<p>Each run has the same field magnitude. The separation of the levels within one run depends on that magnitude.</p>",
   "D": "<p>Its energy changes sign under <span class=\"fl-inline\">H\\mapsto-H</span>. The laboratory ket that used to be lower now lies above its partner.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 19,
  "why": "<p>The half polar angle is <span class=\"fl-inline\">\\pi/4</span> and <span class=\"fl-inline\">e^{i\\phi}=1</span>. Both coordinates equal <span class=\"fl-inline\">1/\\sqrt2</span>. The exchange matrix <span class=\"fl-inline\">\\sigma_x</span> leaves this column unchanged, verifying the <span class=\"fl-inline\">+x</span> assignment.</p>",
  "other": {
   "B": "<p>The quarter-cycle relative phase corresponds to azimuth <span class=\"fl-inline\">\\pi/2</span> and hence the positive <span class=\"fl-inline\">y</span> direction.</p>",
   "C": "<p>This is the north pole, where the polar angle is zero. An equatorial direction has both <span class=\"fl-inline\">z</span> outcomes equally likely.</p>",
   "D": "<p>The minus sign adds azimuth <span class=\"fl-inline\">\\pi</span>. Applying <span class=\"fl-inline\">\\sigma_x</span> returns the negative of this column.</p>"
  }
 },
 "MCQ-44": {
  "answer": "B",
  "page": 19,
  "why": "<p>For a superposition of the field eigenstates, the two phase rates have opposite signs. Their difference has magnitude <span class=\"fl-inline\">2\\mu B/\\hbar</span>, the angular frequency of transverse precession. A field-axis eigenstate has no rotating transverse component.</p>",
  "other": {
   "A": "<p>This is the magnitude of one component’s phase rate. The two phases rotate in opposite senses and separate twice as fast.</p>",
   "C": "<p>This gives cycles per second. One full cycle corresponds to <span class=\"fl-inline\">2\\pi</span> radians.</p>",
   "D": "<p>This has dimensions of time. It gives the period for the relative phase to advance through <span class=\"fl-inline\">2\\pi</span>.</p>"
  }
 },
 "MCQ-45": {
  "answer": "C",
  "page": 19,
  "why": "<p>The spin obeys <span class=\"fl-inline\">d\\langle\\mathbf S\\rangle/dt=\\gamma_e\\langle\\mathbf S\\rangle\\times\\mathbf B</span>. At fixed spin the field reversal negates this derivative and hence the sense of transverse motion, while <span class=\"fl-inline\">|\\gamma_e|B</span> is unchanged.</p>",
  "other": {
   "A": "<p>The field enters the torque linearly. Reversing it reverses the initial transverse velocity.</p>",
   "B": "<p>Each run has the same field magnitude and gyromagnetic ratio, so both have equal angular speeds.</p>",
   "D": "<p>The reversed field remains perpendicular to the starting spin. The magnitude of their cross product is unchanged.</p>"
  }
 },
 "MCQ-46": {
  "answer": "D",
  "page": 20,
  "why": "<p>In an adiabatic magnetic gradient the spin energies depend on position. With <span class=\"fl-inline\">E_\\pm=\\mp\\mu B(\\mathbf r)</span> the branch forces are</p><span class=\"fl-display\">\\mathbf F_\\pm=-\\nabla E_\\pm=\\pm\\mu\\nabla B.</span><p>Different impulses can then correlate the spin and spatial wave packets while preserving joint norm.</p>",
  "other": {
   "A": "<p>Opposite spin energies produce opposite phase gradients. The resulting momentum changes can separate the two packets.</p>",
   "B": "<p>A permanent magnetic moment can have a position-dependent energy even on a neutral particle. Its negative gradient supplies a force.</p>",
   "C": "<p>A detector selecting only one path can lose counts. Counting both paths in the isolated model recovers the full probability.</p>"
  }
 },
 "MCQ-47": {
  "answer": "A",
  "page": 20,
  "why": "<p>The term <span class=\"fl-inline\">h_0I</span> commutes with the traceless part and multiplies all amplitudes by <span class=\"fl-inline\">e^{-ih_0t/\\hbar}</span>. Multiplying by the conjugate to compute a probability cancels that factor, so every closed-system probability is unchanged.</p>",
  "other": {
   "B": "<p>The beat uses the difference of the energy eigenvalues. Adding the same <span class=\"fl-inline\">h_0</span> to both leaves the difference fixed.</p>",
   "C": "<p>A term in <span class=\"fl-inline\">\\sigma_z</span> would change the axis for a transverse Hamiltonian. The identity has no preferred spin direction.</p>",
   "D": "<p>The extra factor has unit modulus and the eigenvectors are unchanged, so both energy probabilities stay fixed.</p>"
  }
 },
 "MCQ-48": {
  "answer": "B",
  "page": 20,
  "why": "<p>For nonzero <span class=\"fl-inline\">\\mathbf h</span>, a Bloch vector parallel to <span class=\"fl-inline\">\\mathbf h</span> represents the eigenket of energy <span class=\"fl-inline\">h_0+|\\mathbf h|</span>. Evolution multiplies that ket by one phase. Equivalently, the cross product of the axis and the Bloch vector vanishes.</p>",
  "other": {
   "A": "<p>A great circle requires an initial vector perpendicular to the axis. Here there is no transverse component to rotate.</p>",
   "C": "<p>Every rotation about an axis leaves vectors along that axis unchanged, including a half-turn.</p>",
   "D": "<p>The state is an eigenket and stays pure. A pure two-state system has a Bloch vector of unit length.</p>"
  }
 },
 "MCQ-49": {
  "answer": "A",
  "page": 21,
  "why": "<p>Torque predicts how the mean spin direction turns. For example, the equation <span class=\"fl-inline\">\\dot{\\mathbf s}=\\gamma\\,\\mathbf s\\times\\mathbf B</span> describes precession of <span class=\"fl-inline\">\\mathbf s=\\langle\\mathbf S\\rangle</span>. A single analyzer still produces discrete results, and the spinor contains phase information beyond the arrow.</p>",
  "other": {
   "B": "<p>The mean varies continuously. Each individual projective measurement still yields one of two discrete results.</p>",
   "C": "<p>An eigenstate of one spin component has uncertain transverse components. A mean vector does not give three simultaneous outcomes.</p>",
   "D": "<p>The classical arrow returns to itself. A spinor can acquire a minus sign that is detectable relative to a coherent reference.</p>"
  }
 },
 "MCQ-50": {
  "answer": "C",
  "page": 21,
  "why": "<p>For specified real coefficients and <span class=\"fl-inline\">\\mathbf h\\ne0</span>, the eigenenergies are <span class=\"fl-inline\">h_0\\pm|\\mathbf h|</span>. The eigenstates lie along opposite Bloch directions <span class=\"fl-inline\">\\pm\\hat{\\mathbf h}</span>, and a transverse component rotates at <span class=\"fl-inline\">2|\\mathbf h|/\\hbar</span>. To predict detector counts one also needs the preparation and the measurement operator.</p>",
  "other": {
   "A": "<p>Different physical systems can realize the same two-by-two matrix. A map from the basis labels to the apparatus is additional information.</p>",
   "B": "<p>The matrix acts only on the retained pair. It contains no spectrum for other states.</p>",
   "D": "<p>Even a known gap and eigenvectors require a transition operator and initial population to predict line strengths.</p>"
  }
 },
 "FRQ-01": {
  "page": 22,
  "why": "<p><b>(a)</b> Interchanging centers <span class=\"fl-inline\">L</span> and <span class=\"fl-inline\">R</span> leaves the equal-sign combination fixed and reverses the opposite-sign combination. With orthonormal center states,</p><span class=\"fl-display\">|\\pm\\rangle=(|L\\rangle\\pm|R\\rangle)/\\sqrt2.</span><p>The two unit kets are orthogonal.</p><p><b>(b)</b> At fixed separation use the real tunneling convention <span class=\"fl-inline\">J(R)&gt;0</span>. Direct multiplication gives</p><span class=\"fl-display\">\\begin{pmatrix}\\alpha&amp;-J\\\\-J&amp;\\alpha\\end{pmatrix}\\binom1{\\pm1}=(\\alpha\\mp J)\\binom1{\\pm1}.</span><p>The symmetric electronic level is lower by <span class=\"fl-inline\">2J</span>.</p><p><b>(c)</b> For fixed nuclei add their repulsion to the lower electronic branch.</p><span class=\"fl-display\">U(R)=\\alpha(R)-J(R)+\\frac{e^2}{4\\pi\\epsilon_0R}.</span><p>Seek <span class=\"fl-inline\">U'(R_e)=0</span>, <span class=\"fl-inline\">U''(R_e)&gt;0</span> and <span class=\"fl-inline\">U(R_e)&lt;U(\\infty)</span>, where the reference is a hydrogen atom plus a proton. With moving nuclei, a bound vibrational level must fit below that threshold.</p><p><b>(d)</b> As <span class=\"fl-inline\">R\\to\\infty</span>, physical orbital overlap, <span class=\"fl-inline\">J</span> and proton repulsion all vanish. The model's localized kets were already orthonormal. The two electronic branches converge to the isolated hydrogen energy, making either localization an equally good limiting choice.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Form both combinations. Normalize them. Verify exchange parity.</li><li><b>Part (b), 3 points.</b> Assemble the Hamiltonian. Multiply both columns. Associate the energies with the symmetries.</li><li><b>Part (c), 3 points.</b> Include nuclear repulsion. Test for a restoring minimum. Compare with the proper dissociation energy.</li><li><b>Part (d), 3 points.</b> Take the coupling and repulsion limits. Recover degeneracy. Interpret the separated fragments.</li></ul><h4>Alternative approach</h4><p>One may solve the generalized eigenvalue problem with an explicit overlap matrix and then take the orthonormal limit.</p><h4>Common errors</h4><p>The sign of a coupling depends on basis phase. The lower total energy relative to separated fragments tests binding.</p>"
 },
 "FRQ-02": {
  "page": 23,
  "why": "<p><b>(a)</b> For a fixed-nuclei one-electron ion the full curve includes electronic kinetic energy, attraction to each nucleus and proton repulsion. Allow orbitals to relax as <span class=\"fl-inline\">R</span> varies. If the electronic eigenvalue already includes kinetic and attractive terms, add only the missing nuclear term and use a common dissociation reference.</p><p><b>(b)</b> Write <span class=\"fl-inline\">U=E_{\\rm el}(R)+C/R</span> with <span class=\"fl-inline\">C=e^2/(4\\pi\\epsilon_0)</span>. Then</p><span class=\"fl-display\">F_R=-U'(R)=-E'_{\\rm el}(R)+C/R^2.</span><p>A regular minimum has <span class=\"fl-inline\">F_R(R_e)=0</span> and <span class=\"fl-inline\">U''(R_e)&gt;0</span>. A small displacement produces <span class=\"fl-inline\">F_R\\simeq-U''(R_e)(R-R_e)</span>.</p><p><b>(c)</b> A minimum above <span class=\"fl-inline\">U(\\infty)</span> has negative well depth relative to dissociation. The separated fragments have lower energy. A barrier could delay escape and produce metastability, without establishing a stable ground-state bond.</p><p><b>(d)</b> As the centers coalesce, two fixed hydrogenic orbitals become nearly linearly dependent and poorly describe the contracted electron cloud. Include functions adapted to the combined nuclear charge and vary their radial extent. Test convergence of the full curve as the basis grows.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the electronic contributions. Include proton repulsion. Use a consistent reference without double counting.</li><li><b>Part (b), 3 points.</b> Differentiate the complete curve. Set zero force. Identify the restoring sign.</li><li><b>Part (c), 3 points.</b> Compare the reference energies. Recognize the open dissociation channel. Distinguish metastability.</li><li><b>Part (d), 3 points.</b> Identify the short-distance failure. Propose a basis improvement. Check convergence.</li></ul><h4>Alternative approach</h4><p>A variational potential curve or force-balance calculation is acceptable.</p><h4>Common errors</h4><p>A lowering measured relative to a nearby trial orbital is not a dissociation energy. State the fragment reference explicitly.</p>"
 },
 "FRQ-03": {
  "page": 24,
  "why": "<p><b>(a)</b> Use orthonormalized left and right orbitals for the active electron. A real coupling <span class=\"fl-inline\">-J</span>, <span class=\"fl-inline\">J&gt;0</span>, gives</p><span class=\"fl-display\">H=\\begin{pmatrix}\\alpha+\\delta&amp;-J\\\\-J&amp;\\alpha-\\delta\\end{pmatrix}.</span><p>Here <span class=\"fl-inline\">2\\delta</span> is the signed left-minus-right offset. Core electrons of an effective center are outside this active space.</p><p><b>(b)</b> The traceless matrix <span class=\"fl-inline\">K=\\delta\\sigma_z-J\\sigma_x</span> obeys <span class=\"fl-inline\">K^2=(\\delta^2+J^2)I</span>. Set <span class=\"fl-inline\">D=\\sqrt{\\delta^2+J^2}</span>. The two energies and component ratios are</p><span class=\"fl-display\">E_\\pm=\\alpha\\pm D,\\qquad \\frac{C_R}{C_L}=\\frac{\\delta\\mp D}{J}.</span><p>The first row gives the ratio, then normalization gives the lower-state left weight <span class=\"fl-inline\">P_L=(1-\\delta/D)/2</span>.</p><p><b>(c)</b> At <span class=\"fl-inline\">\\delta=0</span> both levels have equal weights on the two sites. For <span class=\"fl-inline\">|\\delta|\\gg J</span>, the upper-energy site has probability approximately <span class=\"fl-inline\">J^2/(4\\delta^2)</span> in the lower eigenstate. The electron then resides mostly on the lower-energy center.</p><p><b>(d)</b> Reversal exchanges <span class=\"fl-inline\">P_L</span> with <span class=\"fl-inline\">1-P_L</span> in the lower state and similarly exchanges the upper-state weights. The gap <span class=\"fl-inline\">2D</span> is even in <span class=\"fl-inline\">\\delta</span>, so the energies alone cannot identify which center dominates.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify the basis. Give both local energies. Include the Hermitian coupling.</li><li><b>Part (b), 3 points.</b> Obtain the two roots. Solve the component ratio. Normalize a localized weight.</li><li><b>Part (c), 3 points.</b> Check equal sharing. Identify the favored center. Quantify the small residual weight.</li><li><b>Part (d), 3 points.</b> Reverse the detuning. Swap localized weights. Verify the unchanged splitting.</li></ul><h4>Alternative approach</h4><p>A mixing-angle or Pauli-vector derivation is acceptable.</p><h4>Common errors</h4><p>The two diagonal site energies differ by <span class=\"fl-inline\">2\\delta</span>. The eigenvalue difference includes the tunneling contribution as well.</p>"
 },
 "FRQ-04": {
  "page": 25,
  "why": "<p><b>(a)</b> For a schematic attractive static channel with one massive mediator, use</p><span class=\"fl-display\">V(R)=-g^2\\frac{e^{-R/\\lambda}}R,\\qquad\\lambda=\\frac{\\hbar}{mc}.</span><p>This length is the distance for <span class=\"fl-inline\">R|V|</span> to fall by a factor <span class=\"fl-inline\">e</span>. The coupling includes the chosen normalization constants.</p><p><b>(b)</b> The mass scale in energy units is</p><span class=\"fl-display\">mc^2=\\frac{\\hbar c}{\\lambda}\\simeq\\frac{197\\,\\mathrm{MeV\\,fm}}{1.4\\,\\mathrm{fm}}\\simeq141\\,\\mathrm{MeV}.</span><p>Taking the ratio cancels the coupling and leaves both exponential and geometric suppression.</p><span class=\"fl-display\">\\frac{|V(R+\\lambda)|}{|V(R)|}=e^{-1}\\frac R{R+\\lambda}.</span><p><b>(c)</b> As <span class=\"fl-inline\">m\\to0</span>, <span class=\"fl-inline\">\\lambda\\to\\infty</span> and the exponential tends to one at fixed <span class=\"fl-inline\">R</span>. A massless photon gives the long-range Coulomb dependence <span class=\"fl-inline\">1/R</span> in the static limit. The interaction sign depends on the charges. Increasing the mediator mass shortens the range.</p><p><b>(d)</b> A realistic low-energy nuclear interaction must resolve spin, isospin and tensor structure. Pion contributions, regulated short-range terms and, for larger nuclear systems, many-body forces are constrained by symmetries and data. One fitted exponential scale cannot determine these operators.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify the single-exchange model. State the mass-range relation. Identify the exponential factor.</li><li><b>Part (b), 3 points.</b> Restore the factor of <span class=\"fl-inline\">c</span>. Evaluate the rest energy. Include both factors in the ratio.</li><li><b>Part (c), 3 points.</b> Take the massless limit. Connect to the static Coulomb potential. Distinguish range from sign.</li><li><b>Part (d), 3 points.</b> State the tail's limited scope. Identify missing operator structure. Explain the need for short-range input.</li></ul><h4>Alternative approach</h4><p>One can set <span class=\"fl-inline\">\\hbar=c=1</span> during the derivation and restore <span class=\"fl-inline\">\\hbar c</span> when converting femtometers to inverse energy.</p><h4>Common errors</h4><p>Using <span class=\"fl-inline\">e^{-1}</span> alone compares the reduced quantities <span class=\"fl-inline\">R|V|</span>. The actual potential contains a further factor of <span class=\"fl-inline\">1/R</span>.</p>"
 },
 "FRQ-05": {
  "page": 26,
  "why": "<p><b>(a)</b> The proposed route assigns a measured trajectory and a free-particle energy relation to an internal contribution to a quantum amplitude. No separate on-shell pion is observed in this scattering description.</p><p><b>(b)</b> A pion field can couple at two vertices. For example, one vertex converts <span class=\"fl-inline\">p</span> to <span class=\"fl-inline\">n</span> and supplies the exchanged positive charge to another vertex that converts <span class=\"fl-inline\">n</span> to <span class=\"fl-inline\">p</span>. For a given final state add allowed amplitudes before squaring.</p><span class=\"fl-display\">P_f\\propto|\\mathcal A_\\pi+\\mathcal A_{\\rm other}|^2.</span><p><b>(c)</b> The static tail behaves as <span class=\"fl-inline\">e^{-mcR/\\hbar}/R</span>, so the exponential range is <span class=\"fl-inline\">\\lambda=\\hbar/(mc)</span>. A distance of a few femtometers suggests a rest-energy scale of order <span class=\"fl-inline\">10^2\\,\\mathrm{MeV}</span> via <span class=\"fl-inline\">mc^2=\\hbar c/\\lambda</span>.</p><p><b>(d)</b> The scalar range estimate leaves out channel-dependent spin and isospin operators and tensor forces. Shorter distances require further contributions such as multipion exchange and fitted contact terms. Larger systems can require many-body forces. The range alone cannot establish binding.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the trajectory assumption. Distinguish external particles from an internal line. Explain why an on-shell track is unwarranted.</li><li><b>Part (b), 3 points.</b> Describe both couplings. Respect conserved charge. Combine contributions coherently.</li><li><b>Part (c), 3 points.</b> Identify the tail. Relate range to mass. Interpret the nuclear scale.</li><li><b>Part (d), 3 points.</b> Identify missing channel structure. Explain the short-range limitation. State what the estimate cannot predict.</li></ul><h4>Alternative approach</h4><p>A propagator-based or effective-field-theory explanation is acceptable.</p><h4>Common errors</h4><p>An internal contribution can interfere with other contributions to the same outcome. A classical story assigning a unique track loses this interference.</p>"
 },
 "FRQ-06": {
  "page": 27,
  "why": "<p><b>(a)</b> With normalized orbitals on nuclei A and B, the two assignments of electron coordinates are</p><span class=\"fl-display\">u=\\phi_A(1)\\phi_B(2),\\qquad v=\\phi_B(1)\\phi_A(2).</span><p>Swapping the electron labels interchanges <span class=\"fl-inline\">u</span> and <span class=\"fl-inline\">v</span>. Define <span class=\"fl-inline\">S=\\langle\\phi_A|\\phi_B\\rangle</span>.</p><p><b>(b)</b> Since <span class=\"fl-inline\">\\langle u|v\\rangle=SS^*=|S|^2</span>, for independent orbitals the normalized spatial functions are</p><span class=\"fl-display\">\\psi_\\pm=\\frac{u\\pm v}{\\sqrt{2(1\\pm|S|^2)}}.</span><p>They have exchange signs <span class=\"fl-inline\">+1</span> and <span class=\"fl-inline\">-1</span> respectively.</p><p><b>(c)</b> The total state must change sign. Pair <span class=\"fl-inline\">\\psi_+</span> with the antisymmetric spin singlet and <span class=\"fl-inline\">\\psi_-</span> with any symmetric spin triplet. Both products are antisymmetric.</p><p><b>(d)</b> Opposite spin projections allow a singlet. Parallel projections require a triplet, whose spatial factor vanishes for identical orbital assignments because <span class=\"fl-inline\">u-v=0</span> then. The singlet permits double occupancy of a bonding orbital. The observed ground-state separation near <span class=\"fl-inline\">0.74\\,\\text{Å}</span> depends on the complete energy curve, including Coulomb repulsion.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Write the first assignment. Exchange the electrons. Define the single-orbital overlap.</li><li><b>Part (b), 3 points.</b> Compute the assignment overlap. Normalize sum and difference. Verify both exchange signs.</li><li><b>Part (c), 3 points.</b> State the fermion requirement. Pair the symmetric space. Pair the antisymmetric space.</li><li><b>Part (d), 3 points.</b> Distinguish possible spin sectors. Show the identical-orbital cancellation. Separate the symmetry rule from the energetic prediction.</li></ul><h4>Alternative approach</h4><p>First- or second-quantized antisymmetrized notation is acceptable.</p><h4>Common errors</h4><p>A labeled product of up and down spins alone is not the singlet. The exchanged spin ordering is needed as well.</p>"
 },
 "FRQ-07": {
  "page": 28,
  "why": "<p><b>(a)</b> Exchange the entire electron coordinates <span class=\"fl-inline\">x_i=(\\mathbf r_i,s_i)</span>. The Pauli requirement is <span class=\"fl-inline\">\\Psi(x_2,x_1)=-\\Psi(x_1,x_2)</span>. A spatial orbital by itself leaves out the spin label.</p><p><b>(b)</b> For one normalized spatial orbital <span class=\"fl-inline\">\\varphi</span> the pair can occupy</p><span class=\"fl-display\">\\Psi=\\varphi(\\mathbf r_1)\\varphi(\\mathbf r_2)\\chi_s,</span><span class=\"fl-display\">\\chi_s=\\frac{|\\uparrow\\downarrow\\rangle-|\\downarrow\\uparrow\\rangle}{\\sqrt2}.</span><p><b>(c)</b> Exchange commutes the spatial factors and reverses the two spin terms. Therefore <span class=\"fl-inline\">P_{12}\\Psi=(+1)(-1)\\Psi=-\\Psi</span>, as required.</p><p><b>(d)</b> In a ground-configuration description of helium the two spin orbitals are <span class=\"fl-inline\">1s\\uparrow</span> and <span class=\"fl-inline\">1s\\downarrow</span>. Both use the same spatial function. A third electron in that spatial orbital would repeat a spin orbital, giving a determinant with identical columns and hence zero.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Include spin and position. Give the total exchange sign. Distinguish spatial and spin orbitals.</li><li><b>Part (b), 3 points.</b> Use one orbital twice. Antisymmetrize the spin orderings. Normalize the spin state.</li><li><b>Part (c), 3 points.</b> Check the spatial sign. Check the spin sign. Multiply the signs.</li><li><b>Part (d), 3 points.</b> Give a chemical example. Identify its two spin orbitals. Show why a third occupation fails.</li></ul><h4>Alternative approach</h4><p>A Slater-determinant demonstration is acceptable.</p><h4>Common errors</h4><p>Exclusion applies to the complete one-electron state. Opposite spins permit two electrons to share a spatial orbital.</p>"
 },
 "FRQ-08": {
  "page": 29,
  "why": "<p><b>(a)</b> Write <span class=\"fl-inline\">u=A(1)B(2)</span> and <span class=\"fl-inline\">v=B(1)A(2)</span> for normalized orbitals <span class=\"fl-inline\">A,B</span>. These assignments describe the same kind of outcome when the two electrons are untagged. Their coordinate labels cannot supply a measurement of which electron belongs to which nucleus.</p><p><b>(b)</b> For <span class=\"fl-inline\">s=\\langle u|v\\rangle=|\\langle A|B\\rangle|^2</span>,</p><span class=\"fl-display\">|\\psi_\\pm|^2=\\frac{|u|^2+|v|^2\\pm2\\operatorname{Re}(u^*v)}{2(1\\pm s)}.</span><p>Where <span class=\"fl-inline\">u=v</span>, the antisymmetric spatial state has a node and the symmetric amplitudes add.</p><p><b>(c)</b> For an exchange-invariant Hamiltonian let <span class=\"fl-inline\">D=\\langle u|H|u\\rangle=\\langle v|H|v\\rangle</span> and <span class=\"fl-inline\">K=\\operatorname{Re}\\langle u|H|v\\rangle</span>. Expanding the expectation in each normalized state gives</p><span class=\"fl-display\">E_\\pm=\\frac{D\\pm K}{1\\pm s}.</span><p>The singlet uses the plus spatial sign and the triplet the minus. The same kinetic and Coulomb operators sample different spatial states.</p><p><b>(d)</b> As the atoms separate, <span class=\"fl-inline\">s</span> and <span class=\"fl-inline\">K</span> tend to zero. Subtracting the energies gives</p><span class=\"fl-display\">E_--E_+=\\frac{2(Ds-K)}{1-s^2}\\longrightarrow0.</span><p>The splitting disappears even though the fermion symmetry rule remains.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the alternatives. Exchange the two electron coordinates. Explain indistinguishability.</li><li><b>Part (b), 3 points.</b> Include the signed interference term. Normalize with the overlap. Identify a spatial node.</li><li><b>Part (c), 3 points.</b> Identify direct and exchange terms. Derive the normalized energies. Connect the sign to the spin sector.</li><li><b>Part (d), 3 points.</b> Take the overlap limit. Take the exchange-integral limit. Recover degeneracy.</li></ul><h4>Alternative approach</h4><p>A Heitler-London integral or qualitative cross-term derivation is acceptable.</p><h4>Common errors</h4><p>Using the same normalization for both spatial combinations at finite overlap can change the predicted splitting.</p>"
 },
 "FRQ-09": {
  "page": 30,
  "why": "<p><b>(a)</b> Let the normalized configurations have real overlap <span class=\"fl-inline\">S=\\langle K_1|K_2\\rangle</span> with <span class=\"fl-inline\">|S|&lt;1</span>. Expanding the norm gives <span class=\"fl-inline\">2\\pm2S</span>, so</p><span class=\"fl-display\">|\\pm\\rangle=\\frac{|K_1\\rangle\\pm|K_2\\rangle}{\\sqrt{2(1\\pm S)}}.</span><p><b>(b)</b> Let the diagonal energy be <span class=\"fl-inline\">D</span> and the real off-diagonal matrix element <span class=\"fl-inline\">K</span>. On the two sign patterns the Hamiltonian matrix acts by <span class=\"fl-inline\">D\\pm K</span> and the overlap matrix by <span class=\"fl-inline\">1\\pm S</span>. Thus</p><span class=\"fl-display\">E_\\pm=\\frac{D\\pm K}{1\\pm S},\\qquad E_--E_+=\\frac{2(DS-K)}{1-S^2}.</span><p>The symmetric state lies below <span class=\"fl-inline\">D</span> when <span class=\"fl-inline\">K&lt;DS</span>. Coherent coupling in this nonorthogonal basis determines the splitting.</p><p><b>(c)</b> A one-bond ring rotation interchanges the two drawings. A symmetry-adapted stationary ground state has the same bond order on every rotated link, consistent with six equal equilibrium bond lengths and no periodic rearrangement of single and double bonds.</p><p><b>(d)</b> Six <span class=\"fl-inline\">\\pi</span> electrons in six orbitals allow many more configurations. A larger space is needed for correlation, additional excited states and their coupling to vibrations. A two-configuration gap alone cannot determine the observed spectrum.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the real overlap. Include both cross terms. Normalize both combinations.</li><li><b>Part (b), 3 points.</b> Distinguish the two matrices. Compute the energies. Identify the condition for lowering.</li><li><b>Part (c), 3 points.</b> Describe the ring symmetry. Infer equivalent bond orders. Relate them to equal lengths.</li><li><b>Part (d), 3 points.</b> Identify the omitted configurations. Give a missing interaction. State a limit of spectral prediction.</li></ul><h4>Alternative approach</h4><p>A six-site tight-binding treatment may replace the two-configuration illustration.</p><h4>Common errors</h4><p>The off-diagonal Hamiltonian entry by itself depends on the chosen zero of energy when <span class=\"fl-inline\">S\\ne0</span>. The combination <span class=\"fl-inline\">K-DS</span> is independent of that choice.</p>"
 },
 "FRQ-10": {
  "page": 31,
  "why": "<p><b>(a)</b> A gap near <span class=\"fl-inline\">3\\,\\mathrm{eV}</span> gives the candidate vacuum wavelength <span class=\"fl-inline\">hc/\\Delta E\\simeq413\\,\\mathrm{nm}</span>. For a chosen light polarization <span class=\"fl-inline\">\\mathbf e</span>, absorption strength also depends on</p><span class=\"fl-display\">|d_{eg}|^2=|\\langle e|\\mathbf e\\cdot\\hat{\\mathbf d}|g\\rangle|^2.</span><p>A gap alone specifies no intensity.</p><p><b>(b)</b> If a symmetry of the molecule reverses the sign of the complete dipole integrand while preserving the integration domain, then <span class=\"fl-inline\">d_{eg}=-d_{eg}</span> and the integral is zero. In the model the proposed line is electric-dipole forbidden.</p><p><b>(c)</b> A nearby measured band could involve other electronic configurations or a vibration that permits a transition. To assign it, compare the allowed symmetries, polarization and strength as well as the energy.</p><p><b>(d)</b> In an orthonormalized two-state model let the energies differ by <span class=\"fl-inline\">2\\delta</span> with real coupling <span class=\"fl-inline\">-J</span>. The lower state has weight</p><span class=\"fl-display\">P_1=\\tfrac12\\left(1-\\frac{\\delta}{\\sqrt{\\delta^2+J^2}}\\right)</span><p>on the site of energy <span class=\"fl-inline\">D+\\delta</span>. The favored component gains weight. If the symmetry responsible for cancellation is broken, allowed character can mix in. Recalculate the dipole under the remaining symmetries to test that possibility.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Convert gap to photon scale. Specify the transition matrix element. Distinguish energy from strength.</li><li><b>Part (b), 3 points.</b> Apply the symmetry to the integrand. Demonstrate cancellation. Identify the forbidden channel.</li><li><b>Part (c), 3 points.</b> Identify extra states or channels. Explain the ambiguity of a gap match. Name an independent spectral test.</li><li><b>Part (d), 3 points.</b> Predict unequal weights. Identify the relevant broken symmetry. Recheck the transition dipole.</li></ul><h4>Alternative approach</h4><p>Group-theory or parity selection-rule reasoning is acceptable.</p><h4>Common errors</h4><p>A substitution can change the spectrum while leaving a particular selection rule intact. Unequal weights alone do not guarantee a bright line.</p>"
 },
 "FRQ-11": {
  "page": 32,
  "why": "<p><b>(a)</b> Model an even number <span class=\"fl-inline\">N</span> of sites by one orbital each, uniform nearest-neighbor hopping <span class=\"fl-inline\">-J</span> with <span class=\"fl-inline\">J&gt;0</span>, equal site energy <span class=\"fl-inline\">\\alpha</span> and open ends. Assume one electron per site and two spin states per orbital. Neglect interactions and bond alternation.</p><p><b>(b)</b> Standing waves vanish at sites <span class=\"fl-inline\">0,N+1</span>, giving</p><span class=\"fl-display\">E_j=\\alpha-2J\\cos\\frac{j\\pi}{N+1}.</span><p>At half filling the two levels bordering the gap have indices <span class=\"fl-inline\">N/2</span> and <span class=\"fl-inline\">N/2+1</span>. Subtracting them gives</p><span class=\"fl-display\">\\Delta E=4J\\sin\\frac{\\pi}{2(N+1)}\\simeq\\frac{2\\pi J}{N+1}.</span><p>The gap narrows with length for this model. A box with fixed level indices gives a different inverse-square scaling.</p><p><b>(c)</b> For an allowed transition <span class=\"fl-inline\">\\lambda=hc/\\Delta E</span> and <span class=\"fl-inline\">d\\lambda/\\lambda=-d(\\Delta E)/\\Delta E</span>. A smaller gap shifts the band to longer wavelength. A ten percent decrease in gap multiplies <span class=\"fl-inline\">\\lambda</span> by <span class=\"fl-inline\">1/0.9\\simeq1.11</span>.</p><p><b>(d)</b> Twisting can reduce orbital overlap, alternating bond strengths can preserve a finite gap, and solvent polarization can stabilize the initial and final states differently. Selection rules may also move the strongest visible band away from the smallest gap.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the chain and boundary. Specify filling. State simplifying assumptions.</li><li><b>Part (b), 3 points.</b> Obtain the standing-wave energies. Select the occupied and empty levels. Derive the gap trend.</li><li><b>Part (c), 3 points.</b> Use the photon relation. Give the shift sign. Quantify a fractional change.</li><li><b>Part (d), 3 points.</b> Explain a geometric effect. Explain a coupling or electronic correction. Explain an environmental or selection effect.</li></ul><h4>Alternative approach</h4><p>Particle-in-a-box or tight-binding scaling is acceptable in its declared regime.</p><h4>Common errors</h4><p>A growing chain with extra electrons changes the highest occupied level index. Holding that index fixed silently changes the scaling model.</p>"
 },
 "FRQ-12": {
  "page": 33,
  "why": "<p><b>(a)</b> A populated initial state must have an accessible energy difference matching the incident photons. A strong band also needs substantial transition strength for the light polarization. A visible energy difference alone leaves the absorption probability undetermined.</p><p><b>(b)</b> For a chosen polarization <span class=\"fl-inline\">\\mathbf e</span> the electric-dipole oscillator strength scales as</p><span class=\"fl-display\">f_{ge}\\propto (E_e-E_g)|\\langle e|\\mathbf e\\cdot\\hat{\\mathbf d}|g\\rangle|^2.</span><p>In particular, halving this transition matrix element at fixed gap quarters the strength.</p><p><b>(c)</b> For a simple orthonormal pair of charge configurations with half-difference <span class=\"fl-inline\">\\delta</span> and coupling <span class=\"fl-inline\">-J</span>, the gap is <span class=\"fl-inline\">2\\sqrt{J^2+\\delta^2}</span>. Moving the charge center can alter <span class=\"fl-inline\">\\delta</span> and <span class=\"fl-inline\">J</span>, changing both the gap and how strongly each configuration contributes. This also changes the dipole matrix element between the resulting states.</p><p><b>(d)</b> Under white illumination the observed color comes from the spectrum reaching the eye after selective absorption. Different absorption bands can therefore give magenta and green appearances. A symmetry-forbidden visible transition may remove so little light that the third sample looks nearly colorless, assuming no other strong visible band.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the occupied initial state. Match energy. Require substantial coupling.</li><li><b>Part (b), 3 points.</b> Include the energy factor. Use the squared transition element. Interpret its magnitude.</li><li><b>Part (c), 3 points.</b> Connect charge distribution to site energies. Relate the changes to mixing and the gap. Explain the change in strength.</li><li><b>Part (d), 3 points.</b> Use the transmitted or reflected spectrum. Relate different bands to perceived hues. Explain the weak-color case.</li></ul><h4>Alternative approach</h4><p>Oscillator-strength or transition-rate language is acceptable.</p><h4>Common errors</h4><p>The wavelength removed from white light need not be the hue that reaches the eye. Also distinguish a change in peak position from a change in intensity.</p>"
 },
 "FRQ-13": {
  "page": 34,
  "why": "<p><b>(a)</b> Take <span class=\"fl-inline\">\\hat{\\boldsymbol\\mu}=\\mu\\boldsymbol\\sigma</span> with <span class=\"fl-inline\">\\mu&gt;0</span> and use the ordered kets <span class=\"fl-inline\">|+z\\rangle,|-z\\rangle</span>. The magnetic energy is <span class=\"fl-inline\">H=-\\hat{\\boldsymbol\\mu}\\cdot\\mathbf B</span>.</p><p><b>(b)</b> The longitudinal Pauli matrix contributes diagonal entries <span class=\"fl-inline\">+1,-1</span>. The two transverse matrices have upper-right entries <span class=\"fl-inline\">1,-i</span> and lower-left entries <span class=\"fl-inline\">1,i</span>. Collect the field components.</p><span class=\"fl-display\">H=-\\mu\\begin{pmatrix}B_z&amp;B_x-iB_y\\\\B_x+iB_y&amp;-B_z\\end{pmatrix}.</span><p><b>(c)</b> For real fields the diagonal entries are real and <span class=\"fl-inline\">H_{21}=H_{12}^*</span>, giving <span class=\"fl-inline\">H^\\dagger=H</span>. Squaring the matrix cancels both off-diagonal entries.</p><span class=\"fl-display\">H^2=\\mu^2(B_x^2+B_y^2+B_z^2)I.</span><p>The trace is zero, hence <span class=\"fl-inline\">E_\\pm=\\mp\\mu|\\mathbf B|</span> where <span class=\"fl-inline\">\\pm</span> labels spin along the field.</p><p><b>(d)</b> With no common offset, field reversal gives <span class=\"fl-inline\">H\\to-H</span>. Each fixed laboratory eigenvector keeps its direction but its energy changes sign. For nonzero field the lower and upper assignments exchange, leaving the gap <span class=\"fl-inline\">2\\mu|\\mathbf B|</span> unchanged.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Set the signed convention. Order the basis. Give the interaction energy.</li><li><b>Part (b), 3 points.</b> Determine the diagonal entries. Compute the upper coupling. Compute its conjugate.</li><li><b>Part (c), 3 points.</b> Check Hermiticity. Compute the square. Use the trace to assign both energies.</li><li><b>Part (d), 3 points.</b> Reverse the Hamiltonian. Exchange the energy assignments. Keep the gap magnitude.</li></ul><h4>Alternative approach</h4><p>Pauli-vector or explicit component algebra is acceptable.</p><h4>Common errors</h4><p>The imaginary parts from <span class=\"fl-inline\">B_y</span> have opposite signs. Using the same entry twice would generally destroy Hermiticity.</p>"
 },
 "FRQ-14": {
  "page": 35,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">c=\\cos(\\theta/2)</span> and <span class=\"fl-inline\">s=\\sin(\\theta/2)</span>. In the positive moment convention the lower state has eigenvalue <span class=\"fl-inline\">+1</span> under <span class=\"fl-inline\">\\hat{\\mathbf n}\\cdot\\boldsymbol\\sigma</span>. Its first row requires <span class=\"fl-inline\">v_2/v_1=e^{i\\phi}\\tan(\\theta/2)</span> away from the south pole. Choose</p><span class=\"fl-display\">|+\\mathbf n\\rangle=\\binom{c}{e^{i\\phi}s}.</span><p><b>(b)</b> Swap the components, conjugate them and reverse one sign to obtain</p><span class=\"fl-display\">|-\\mathbf n\\rangle=\\binom{-e^{-i\\phi}s}{c}.</span><p>This orthogonal direction has the other eigenvalue <span class=\"fl-inline\">-1</span> of the traceless Pauli operator.</p><p><b>(c)</b> Each squared norm is <span class=\"fl-inline\">c^2+s^2=1</span>, and the overlap is <span class=\"fl-inline\">-ce^{-i\\phi}s+se^{-i\\phi}c=0</span>. At <span class=\"fl-inline\">\\theta=0</span> the aligned ket is <span class=\"fl-inline\">|+z\\rangle</span>. At <span class=\"fl-inline\">\\theta=\\pi</span> it is <span class=\"fl-inline\">e^{i\\phi}|-z\\rangle</span>, with an irrelevant overall phase.</p><p><b>(d)</b> Changing the coordinate <span class=\"fl-inline\">\\phi\\to\\phi+2\\pi</span> leaves the chosen spinor exactly unchanged. The symmetric phase convention <span class=\"fl-inline\">e^{-i\\phi/2}|+\\mathbf n\\rangle</span> would acquire a sign but describes the same ray. An active rotation acts through</p><span class=\"fl-display\">U_z(2\\pi)=e^{-i\\pi\\sigma_z}=-I.</span><p>That physical sign can affect interference against a coherent unrotated reference. Rephasing the coordinate basis consistently changes no observation.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Select the lower-energy sign. Solve the component ratio. Normalize the spinor.</li><li><b>Part (b), 3 points.</b> Construct the partner. Include its phase. Identify the opposite eigenvalue.</li><li><b>Part (c), 3 points.</b> Check both norms. Cancel the overlap. Verify the two poles.</li><li><b>Part (d), 3 points.</b> Track the chosen coordinate convention. Apply the active rotation. Explain the role of a reference.</li></ul><h4>Alternative approach</h4><p>Rotation-operator or direct eigenvector derivation is acceptable.</p><h4>Common errors</h4><p>A full turn of the direction coordinates and applying a rotation operator describe different operations. Specify which one is performed.</p>"
 },
 "FRQ-15": {
  "page": 36,
  "why": "<p><b>(a)</b> For <span class=\"fl-inline\">\\mu B_0&gt;0</span> the energies of <span class=\"fl-inline\">|\\pm z\\rangle</span> are <span class=\"fl-inline\">\\mp\\mu B_0</span>. The input <span class=\"fl-inline\">|+x\\rangle=(|+z\\rangle+|-z\\rangle)/\\sqrt2</span> contains both with equal weights and zero initial phase difference.</p><p><b>(b)</b> With <span class=\"fl-inline\">a=\\mu B_0/\\hbar</span>, the free energy phases give</p><span class=\"fl-display\">C_\\pm=e^{\\pm iat}/\\sqrt2,\\qquad C_-/C_+=e^{-2iat}.</span><p>The Bloch azimuth measured from <span class=\"fl-inline\">+x</span> toward <span class=\"fl-inline\">+y</span> is <span class=\"fl-inline\">-2at</span>.</p><p><b>(c)</b> The <span class=\"fl-inline\">+x</span> and <span class=\"fl-inline\">+y</span> amplitude projections are <span class=\"fl-inline\">(C_++C_-)/\\sqrt2</span> and <span class=\"fl-inline\">(C_+-iC_-)/\\sqrt2</span> respectively. Squaring gives</p><span class=\"fl-display\">P(+x)=\\cos^2(at),\\quad P(+y)=\\tfrac12[1-\\sin(2at)].</span><p>On each axis the opposite spin projection has the complementary probability. The angular frequency is <span class=\"fl-inline\">2\\mu B_0/\\hbar</span> and the initial turn is toward <span class=\"fl-inline\">-y</span>.</p><p><b>(d)</b> A field along <span class=\"fl-inline\">x</span> adds <span class=\"fl-inline\">-\\mu B_1\\cos(\\omega t)\\sigma_x</span>. Near the gap frequency a rotating component couples the two levels coherently, stimulating absorption or emission. A spin maser needs an inverted population and resonant feedback with sufficient gain to overcome loss. The initial <span class=\"fl-inline\">+x</span> preparation alone has equal populations.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the eigenbasis. Assign the energies. Prepare a coherent equal superposition.</li><li><b>Part (b), 3 points.</b> Use the signed phase rule. Give both amplitudes. Derive the azimuth.</li><li><b>Part (c), 3 points.</b> Project with conjugated test rows. Obtain both signals. Give the angular rate and sense.</li><li><b>Part (d), 3 points.</b> Identify the transverse coupling. Tune to the energy splitting. State the additional gain requirements.</li></ul><h4>Alternative approach</h4><p>State-vector, density-matrix, or Bloch-vector propagation is acceptable.</p><h4>Common errors</h4><p>Pure dephasing can reduce the transverse interference at fixed free-evolution populations. The transverse drive itself can transfer population.</p>"
 },
 "FRQ-16": {
  "page": 37,
  "why": "<p><b>(a)</b> With <span class=\"fl-inline\">e&gt;0</span> the electron charge is <span class=\"fl-inline\">-e</span>. Write <span class=\"fl-inline\">\\gamma_e=-ge/(2m_e)&lt;0</span> with positive spin factor <span class=\"fl-inline\">g</span>. Since <span class=\"fl-inline\">\\mathbf S=\\hbar\\boldsymbol\\sigma/2</span>, the positive projection magnitude <span class=\"fl-inline\">\\mu=|\\gamma_e|\\hbar/2</span> gives <span class=\"fl-inline\">\\boldsymbol\\mu_e=-\\mu\\boldsymbol\\sigma</span>.</p><p><b>(b)</b> For <span class=\"fl-inline\">\\mathbf B=B\\hat{\\mathbf z}</span> with <span class=\"fl-inline\">B&gt;0</span>, <span class=\"fl-inline\">E_m=-\\gamma_e m\\hbar B</span>. Substitution gives</p><span class=\"fl-display\">E_{+1/2}=+\\frac{|\\gamma_e|\\hbar B}{2},\\quad E_{-1/2}=-\\frac{|\\gamma_e|\\hbar B}{2}.</span><p>The lower spin is antiparallel to the field and its magnetic moment is parallel.</p><p><b>(c)</b> The torque equation is <span class=\"fl-inline\">d\\langle\\mathbf S\\rangle/dt=\\gamma_e\\langle\\mathbf S\\rangle\\times\\mathbf B</span>. Thus <span class=\"fl-inline\">\\dot\\phi=-\\gamma_e B&gt;0</span>, with magnitude <span class=\"fl-inline\">|\\gamma_e|B</span>. A spin starting along <span class=\"fl-inline\">+x</span> moves toward <span class=\"fl-inline\">+y</span>.</p><p><b>(d)</b> For positive <span class=\"fl-inline\">\\gamma</span> the magnetic moment is parallel to spin. Then the <span class=\"fl-inline\">+z</span> spin is lower, <span class=\"fl-inline\">\\dot\\phi=-\\gamma B&lt;0</span> and a spin starting along <span class=\"fl-inline\">+x</span> turns toward <span class=\"fl-inline\">-y</span>. The speed is the same only for equal <span class=\"fl-inline\">|\\gamma|</span>.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Include the charge sign. Relate spin to Pauli matrices. Separate magnitude from signed coefficient.</li><li><b>Part (b), 3 points.</b> Write the Zeeman energy. Substitute both projections. Identify the favored spin and moment.</li><li><b>Part (c), 3 points.</b> Give the torque law. Evaluate the signed rate. Check a transverse direction.</li><li><b>Part (d), 3 points.</b> Reverse moment alignment. Reverse the level ordering. Determine the new sense.</li></ul><h4>Alternative approach</h4><p>A signed <i>γ<sub>e</sub></i> or explicit charge-and-<i>g</i> notation is acceptable.</p><h4>Common errors</h4><p>Inserting the positive magnitude directly into a signed gyromagnetic formula reverses both the lower-state label and the rotation sense.</p>"
 },
 "FRQ-17": {
  "page": 38,
  "why": "<p><b>(a)</b> The identity term commutes with every operator, so the evolution acquires the common phase <span class=\"fl-inline\">e^{-ih_0t/\\hbar}</span>. It changes neither populations nor relative phase. The three components of <span class=\"fl-inline\">\\mathbf h</span> determine the eigenbasis and splitting. In the chosen <span class=\"fl-inline\">z</span> basis, <span class=\"fl-inline\">h_x,h_y</span> give off-diagonal mixing and <span class=\"fl-inline\">h_z</span> supplies the diagonal bias.</p><p><b>(b)</b> The Pauli identity <span class=\"fl-inline\">\\sigma_i\\sigma_j=\\delta_{ij}I+i\\epsilon_{ijk}\\sigma_k</span> gives <span class=\"fl-inline\">(\\mathbf h\\cdot\\boldsymbol\\sigma)^2=|\\mathbf h|^2 I</span> because <span class=\"fl-inline\">h_i h_j</span> is symmetric. The traceless part therefore has opposite eigenvalues,</p><span class=\"fl-display\">E_\\pm=h_0\\pm|\\mathbf h|,\\qquad \\Delta E=2|\\mathbf h|.</span><p>For nonzero <span class=\"fl-inline\">\\mathbf h</span> its eigenstates point along and opposite to the direction of <span class=\"fl-inline\">\\mathbf h</span>.</p><p><b>(c)</b> Differentiate the expectation value. With <span class=\"fl-inline\">[\\sigma_j,\\sigma_i]=2i\\epsilon_{jik}\\sigma_k</span> one finds</p><span class=\"fl-display\">\\dot r_i=\\frac i\\hbar\\langle[H,\\sigma_i]\\rangle=\\frac2\\hbar\\epsilon_{ijk}h_j r_k.</span><p>Thus <span class=\"fl-inline\">\\dot{\\mathbf r}=(2/\\hbar)\\mathbf h\\times\\mathbf r</span>. The rotation is right-handed about <span class=\"fl-inline\">\\mathbf h</span> with angular speed <span class=\"fl-inline\">\\Delta E/\\hbar</span>. The cross product preserves both the length and the component along the axis.</p><p><b>(d)</b> Parallel and antiparallel vectors have zero torque and stay fixed. A perpendicular pure state traces a great circle. For <span class=\"fl-inline\">\\mathbf h=h\\hat{\\mathbf z}</span> with <span class=\"fl-inline\">h&gt;0</span> and <span class=\"fl-inline\">\\mathbf r(0)=\\hat{\\mathbf x}</span>,</p><span class=\"fl-display\">\\mathbf r(t)=(\\cos(2ht/\\hbar),\\sin(2ht/\\hbar),0).</span><p>When <span class=\"fl-inline\">\\mathbf h=0</span> the levels are degenerate and every Bloch vector stays fixed.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Factor the identity phase. Identify the preferred axis. Distinguish the transverse coupling from the diagonal bias.</li><li><b>Part (b), 3 points.</b> Square the Pauli combination. Use zero trace to identify both signs. Compute the gap.</li><li><b>Part (c), 3 points.</b> Apply the commutator equation. Obtain the signed cross product. Give the axis and angular speed.</li><li><b>Part (d), 3 points.</b> Check aligned vectors. Calculate a perpendicular rotation. Treat zero splitting.</li></ul><h4>Alternative approach</h4><p>Exponentiate the traceless part using its square and calculate the three Pauli expectations directly.</p><h4>Common errors</h4><p>The spinor phase rate <span class=\"fl-inline\">|\\mathbf h|/\\hbar</span> is half the relative phase rate. Reversing the order of the cross product reverses the predicted rotation.</p>"
 },
 "FRQ-18": {
  "page": 39,
  "why": "<p><b>(a)</b> Use <span class=\"fl-inline\">\\mu&gt;0</span> for moment magnitude. The two internal Hamiltonians are</p><span class=\"fl-display\">H_u=-\\mu\\boldsymbol\\sigma\\cdot\\mathbf B_0,\\qquad H_g=-\\mu\\boldsymbol\\sigma\\cdot\\mathbf B(\\mathbf r).</span><p>Here <span class=\"fl-inline\">\\mathbf r</span> is the beam particle's position. Include <span class=\"fl-inline\">\\mathbf p^2/(2M)</span> to follow the motion, restricting the force comparison to the magnetic moment.</p><p><b>(b)</b> For uniform <span class=\"fl-inline\">B_0=|\\mathbf B_0|</span>, the two field-axis components pick up <span class=\"fl-inline\">e^{\\pm i\\mu B_0t/\\hbar}</span>. The populations stay fixed. Their relative phase changes by <span class=\"fl-inline\">2\\mu B_0t/\\hbar</span> in magnitude, and neither energy has a spatial slope to split the beam.</p><p><b>(c)</b> For adiabatic following and <span class=\"fl-inline\">B=|\\mathbf B(\\mathbf r)|</span>, take <span class=\"fl-inline\">+</span> to mean moment aligned with the local field. Then</p><span class=\"fl-display\">E_\\pm=\\mp\\mu B,\\qquad \\mathbf F_\\pm=\\pm\\mu\\nabla B.</span><p>The two impulses correlate spin with path. Rapid axis changes can mix the branches and invalidate independent force laws.</p><p><b>(d)</b> Recombine the packets with matched positions and momenta and stable relative phase. Project both spin labels onto a common spin outcome. If the residual records have overlap <span class=\"fl-inline\">q</span>, the cross term is proportional to <span class=\"fl-inline\">2\\operatorname{Re}(q A_+ A_-^*)</span>. Orthogonal records eliminate it.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the moment convention. Write both internal terms. Retain position in the motional problem.</li><li><b>Part (b), 3 points.</b> Give the two phases. Check the populations. Explain the absence of separation.</li><li><b>Part (c), 3 points.</b> State the adiabatic assumption. Derive both force signs. Interpret the path correlation.</li><li><b>Part (d), 3 points.</b> Overlap the spatial modes. Remove spin distinguishability. Account for phase stability and other records.</li></ul><h4>Alternative approach</h4><p>Energy-gradient or wave-packet phase-gradient derivation is acceptable.</p><h4>Common errors</h4><p>Spatial overlap alone cannot give a spin-insensitive interference term when the two paths still carry orthogonal spins.</p>"
 },
 "FRQ-19": {
  "page": 40,
  "why": "<p><b>(a)</b> A material sphere suggests continuous angular momentum projections. It gives no reason for two projections on every axis or the intrinsic electron moment. To generate angular momentum of order <span class=\"fl-inline\">\\hbar</span> by shrinking a body of fixed mass and radius <span class=\"fl-inline\">R</span>, the surface speed would scale as <span class=\"fl-inline\">\\hbar/(mR)</span> and eventually violate relativity.</p><p><b>(b)</b> Use a normalized two-component spinor, with spin and field interaction</p><span class=\"fl-display\">\\mathbf S=\\frac{\\hbar}{2}\\boldsymbol\\sigma,\\qquad H=-\\gamma_e\\mathbf S\\cdot\\mathbf B.</span><p>Each Pauli component has eigenvalues <span class=\"fl-inline\">\\pm1</span>, so each spin projection yields <span class=\"fl-inline\">\\pm\\hbar/2</span>. The electron has <span class=\"fl-inline\">\\gamma_e&lt;0</span>.</p><p><b>(c)</b> The mean spin obeys <span class=\"fl-inline\">d\\langle\\mathbf S\\rangle/dt=\\gamma_e\\langle\\mathbf S\\rangle\\times\\mathbf B</span>. A precessing arrow predicts ensemble means but carries no overall spinor phase and gives no material trajectory.</p><p><b>(d)</b> Split a coherent beam into two paths and rotate spin in just one, compensating unrelated path phases. The spin operation is</p><span class=\"fl-display\">U(\\theta)=e^{-i\\theta\\hat{\\mathbf n}\\cdot\\boldsymbol\\sigma/2}.</span><p>At <span class=\"fl-inline\">2\\pi</span> it is <span class=\"fl-inline\">-I</span>, shifting a balanced interference fringe by <span class=\"fl-inline\">\\pi</span> relative to the reference path. At <span class=\"fl-inline\">4\\pi</span> it is <span class=\"fl-inline\">I</span> and the original fringes return. The spin direction alone has already returned after <span class=\"fl-inline\">2\\pi</span>.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the discrete projection problem. Identify the intrinsic moment problem. Check the small-radius speed scale.</li><li><b>Part (b), 3 points.</b> Specify the spinor. Distinguish spin and Pauli eigenvalues. Include the signed magnetic interaction.</li><li><b>Part (c), 3 points.</b> Give the torque equation. Interpret the vector as an expectation. State a limit of the analogy.</li><li><b>Part (d), 3 points.</b> Provide a coherent reference. Predict the first full turn. Predict the second and compare the directions.</li></ul><h4>Alternative approach</h4><p>An evidence-based conceptual argument with spinor predictions is acceptable.</p><h4>Common errors</h4><p>Measuring only the direction of a spin after a full turn loses the relative sign. Compare amplitudes at a common output.</p>"
 },
 "FRQ-20": {
  "page": 41,
  "why": "<p><b>(a)</b> Match each diagonal average to <span class=\"fl-inline\">h_0</span> and each half-difference to <span class=\"fl-inline\">h_z</span>. In the ion basis <span class=\"fl-inline\">(L,R)</span> with real hopping <span class=\"fl-inline\">-J</span>,</p><span class=\"fl-display\">h_0=\\frac{\\alpha_L+\\alpha_R}2,\\quad\\mathbf h=\\left(-J,0,\\frac{\\alpha_L-\\alpha_R}2\\right).</span><p>In the localized ammonia basis <span class=\"fl-inline\">(1,2)</span> use <span class=\"fl-inline\">h_0=E_0</span>, <span class=\"fl-inline\">\\mathbf h=(-A,0,\\mu\\mathcal E)</span>. In the ordered spin basis <span class=\"fl-inline\">(+z,-z)</span> use <span class=\"fl-inline\">h_0=0</span>, <span class=\"fl-inline\">\\mathbf h=-\\mu_s\\mathbf B</span> for the positive moment convention.</p><p><b>(b)</b> For real coefficients the Pauli anticommutators remove all distinct-index products in the square.</p><span class=\"fl-display\">(H-h_0 I)^2=|\\mathbf h|^2 I.</span><p>The traceless part has opposite eigenvalues. Thus the two energies are <span class=\"fl-inline\">h_0\\pm|\\mathbf h|</span> with gap <span class=\"fl-inline\">2|\\mathbf h|</span>.</p><p><b>(c)</b> The ion can be tested for left-site charge using <span class=\"fl-inline\">(I+\\sigma_z)/2</span> as an occupancy projector. In ammonia the signed dipole is <span class=\"fl-inline\">-\\mu\\sigma_z</span> for the chosen bias sign. The spin analyzer measures <span class=\"fl-inline\">\\hbar\\sigma_z/2</span>. These have different units and physical meanings.</p><p><b>(d)</b> Additional orbitals can enter the ion bond. A drive can reach another rotational manifold in ammonia. Coupling the spin to unresolved motion can entangle it with that motion, spoiling closed spin-only evolution. Test each approximation against its own omitted channels.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Map the molecular ion. Map biased ammonia. Map spin in the field.</li><li><b>Part (b), 3 points.</b> Square the traceless matrix. Use its trace. State both roots and gap.</li><li><b>Part (c), 3 points.</b> Identify an ion observable. Identify a molecular observable. Identify a spin observable.</li><li><b>Part (d), 3 points.</b> Give an orbital limitation. Give a molecular limitation. Give a spin-only limitation.</li></ul><h4>Alternative approach</h4><p>A table or three separate Pauli mappings is acceptable.</p><h4>Common errors</h4><p>Matching the gap fixes a possible oscillation frequency. It leaves preparation, the orientation of the eigenstates and the measured operator undetermined.</p>"
 }
});
