Feynman.add('3-19', 'answers', {
 "MCQ-01": {
  "answer": "A",
  "page": 3,
  "why": "<p>With the heavy proton held at the origin, the kinetic term is <span class=\"fl-inline\">\\mathbf p^2/(2m_e)</span> and the potential is <span class=\"fl-inline\">-\\kappa/r</span>. Allowing a nucleus of mass <span class=\"fl-inline\">M</span> to recoil replaces <span class=\"fl-inline\">m_e</span> in the relative motion by</p><span class=\"fl-display\">\\mu=\\frac{m_e M}{m_e+M}.</span><p>The fractional reduction of the binding scale is <span class=\"fl-inline\">1-\\mu/m_e=m_e/(M+m_e)</span>. It is larger for ordinary hydrogen than for an isotope with a heavier nucleus.</p>",
  "other": {
   "B": "<p>Circular trajectories are absent from the operator. It acts on a spatial amplitude with a distribution of positions.</p>",
   "C": "<p>A quadratic kinetic term and a scalar Coulomb potential omit relativistic corrections and spin-dependent splittings.</p>",
   "D": "<p>A uniform force would have constant magnitude. The Coulomb force instead decreases as <span class=\"fl-inline\">1/r^2</span>.</p>"
  }
 },
 "MCQ-02": {
  "answer": "B",
  "page": 3,
  "why": "<p>At large separation the potential approaches zero. A state with <span class=\"fl-inline\">E&lt;0</span> lies below the lowest free relative kinetic energy, so at least <span class=\"fl-inline\">-E</span> must be supplied for ionization.</p><p>Adding a constant <span class=\"fl-inline\">C</span> to the Hamiltonian gives <span class=\"fl-inline\">E'=E+C</span> and moves the threshold to <span class=\"fl-inline\">C</span>. The physical ionization energy remains <span class=\"fl-inline\">C-E'=-E</span>.</p>",
  "other": {
   "A": "<p>The probability density is <span class=\"fl-inline\">|\\psi|^2</span> and stays nonnegative regardless of the potential's sign.</p>",
   "C": "<p>The mean kinetic energy is nonnegative. A sufficiently negative potential contribution binds the system.</p>",
   "D": "<p>Spectral frequencies come from energy differences. A common shift changes the overall phase without changing those differences.</p>"
  }
 },
 "MCQ-03": {
  "answer": "B",
  "page": 3,
  "why": "<p>For an angularly independent wave, <span class=\"fl-inline\">\\nabla^2\\psi=(r\\psi)''/r</span> for <span class=\"fl-inline\">r&gt;0</span>. Multiply the equation by <span class=\"fl-inline\">r</span> and set <span class=\"fl-inline\">f=r\\psi</span> to get</p><span class=\"fl-display\">-\\frac{\\hbar^2}{2m}f''+V(r)f=Ef,\\qquad f(0)=0.</span><p>For an isotropic oscillator the same reduction gives <span class=\"fl-inline\">V(r)=m\\omega^2r^2/2</span>. The radial domain is still <span class=\"fl-inline\">r\\ge0</span>. Using <span class=\"fl-inline\">\\rho=r/a_0</span> merely rescales the reduced function.</p>",
  "other": {
   "A": "<p>Multiplying by <span class=\"fl-inline\">r</span> changes <span class=\"fl-inline\">V\\psi</span> to <span class=\"fl-inline\">Vf</span> in the reduced equation. The Coulomb attraction remains.</p>",
   "C": "<p>For the spherical wave the norm is <span class=\"fl-inline\">4\\pi\\int |f|^2dr</span>, retaining the radial factor through <span class=\"fl-inline\">f</span>.</p>",
   "D": "<p>Regularity requires <span class=\"fl-inline\">f(0)=0</span>. The ratio <span class=\"fl-inline\">f/r</span> can approach a finite nonzero value, as in the ground state.</p>"
  }
 },
 "MCQ-04": {
  "answer": "D",
  "page": 4,
  "why": "<p>With <span class=\"fl-inline\">\\rho=r/a_0</span> and <span class=\"fl-inline\">f=e^{-\\alpha\\rho}\\sum a_k\\rho^k</span>, the large-order coefficient ratio approaches <span class=\"fl-inline\">2\\alpha/k</span>. A generic regular series grows like <span class=\"fl-inline\">e^{2\\alpha\\rho}</span> up to powers, leaving exponential growth even after the prefactor.</p><p>Termination at <span class=\"fl-inline\">k=n</span> requires <span class=\"fl-inline\">\\alpha n=1</span>. This gives a decay length <span class=\"fl-inline\">na_0</span> for the exponential factor and energy <span class=\"fl-inline\">-E_R/n^2</span>.</p>",
  "other": {
   "A": "<p>The series can be regular at zero. The failure occurs in the distant tail of the regular nonterminating solution.</p>",
   "B": "<p>Powers of radius are integrable when multiplied by a decaying exponential. Excited states require such polynomials.</p>",
   "C": "<p>Choosing the series degree selects a solution at a particular energy. It cannot change the potential.</p>"
  }
 },
 "MCQ-05": {
  "answer": "D",
  "page": 4,
  "why": "<p>Regularity and decay require <span class=\"fl-inline\">\\alpha=1/n</span> with <span class=\"fl-inline\">\\alpha^2=-E/E_R</span>. Thus the levels approach the ionization threshold from below. Their adjacent separation is</p><span class=\"fl-display\">E_{n+1}-E_n=E_R\\frac{2n+1}{n^2(n+1)^2}</span><span class=\"fl-display\">\\simeq \\frac{2E_R}{n^3}\\quad(n\\gg1).</span><p>The shrinking spacing follows from the difference of inverse squares.</p>",
  "other": {
   "A": "<p>This predicts positive energies and growing separation, incompatible with the bound spectrum below zero.</p>",
   "B": "<p>The ground state has <span class=\"fl-inline\">\\ell=0</span> and a finite energy. This denominator would be zero.</p>",
   "C": "<p>The number of magnetic substates counts a degeneracy. The <span class=\"fl-inline\">1s</span> and <span class=\"fl-inline\">2s</span> states have the same projection count but different energies.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 4,
  "why": "<p>The density <span class=\"fl-inline\">|\\psi|^2\\propto e^{-2r/a_0}</span> decreases outwards. Equal radial widths sample increasing shell areas, so the radial density is <span class=\"fl-inline\">p(r)=4\\pi r^2|\\psi|^2</span>. For <span class=\"fl-inline\">r&gt;0</span> its logarithmic derivative is</p><span class=\"fl-display\">\\frac{p'(r)}{p(r)}=\\frac2r-\\frac2{a_0}.</span><p>It changes from positive to negative at <span class=\"fl-inline\">a_0</span>. Equal small volume bins instead follow the local density and favor the region nearest the center.</p>",
  "other": {
   "B": "<p>The area of a shell tends to zero at the center, so the radial probability density vanishes there.</p>",
   "C": "<p>Multiplication by <span class=\"fl-inline\">4\\pi r^2</span> accounts for the volume of a shell. The local density lacks that factor.</p>",
   "D": "<p>The ground-state amplitude is finite and nonzero at the center, while the area factor vanishes.</p>"
  }
 },
 "MCQ-07": {
  "answer": "B",
  "page": 5,
  "why": "<p>Count zeros at positive finite radius. The radial polynomial has <span class=\"fl-inline\">n-\\ell-1</span> such zeros, so <span class=\"fl-inline\">4p</span> has <span class=\"fl-inline\">4-1-1=2</span>. Across <span class=\"fl-inline\">4s,4p,4d,4f</span> the radial counts are <span class=\"fl-inline\">3,2,1,0</span>. In the usual real orbital basis the angular counts are <span class=\"fl-inline\">0,1,2,3</span>, giving three nodes in each case.</p>",
  "other": {
   "A": "<p>One describes the angular node of a real <span class=\"fl-inline\">p</span> orbital. The radial polynomial here is quadratic.</p>",
   "C": "<p>Three radial zeros occur for <span class=\"fl-inline\">4s</span>. One unit of orbital angular momentum reduces that count by one.</p>",
   "D": "<p>Changing <span class=\"fl-inline\">m</span> leaves the radial factor unchanged. Magnetic degeneracy supplies no additional radial zeros.</p>"
  }
 },
 "MCQ-08": {
  "answer": "A",
  "page": 5,
  "why": "<p>For <span class=\"fl-inline\">\\ell=2</span>, start at <span class=\"fl-inline\">m=-\\ell</span> and increase by one through <span class=\"fl-inline\">+\\ell</span>. The five values give ten spin orbitals when both electron spin projections are available.</p><p>The seven-value list belongs to <span class=\"fl-inline\">\\ell=3</span>, with <span class=\"fl-inline\">m=-3,-2,-1,0,1,2,3</span>. Its full subshell holds fourteen electrons.</p>",
  "other": {
   "B": "<p>A negative component of angular momentum is allowed even though its magnitude is nonnegative.</p>",
   "C": "<p>The extreme projections in this list have <span class=\"fl-inline\">|m|=3</span>, greater than <span class=\"fl-inline\">\\ell=2</span>.</p>",
   "D": "<p>The two extremal projections omit the three intermediate ones generated by the ladder operators.</p>"
  }
 },
 "MCQ-09": {
  "answer": "D",
  "page": 5,
  "why": "<p>A sign reversal of a real orbital is a relative phase of <span class=\"fl-inline\">\\pi</span>. Both lobes still give nonnegative density. To see why the sign matters, let two facing orbital contributions have equal magnitude <span class=\"fl-inline\">b</span> at one point. Before any overall normalization,</p><span class=\"fl-display\">|b+b|^2=4|b|^2,\\qquad |b-b|^2=0.</span><p>The second combination has a node there, while the first reinforces the amplitude.</p>",
  "other": {
   "A": "<p>The electron has one fixed charge. A sign of the orbital amplitude does not mark a region of positive charge.</p>",
   "B": "<p>Taking the squared modulus removes the sign of each isolated lobe.</p>",
   "C": "<p>A real stationary spatial wavefunction can carry zero probability current even when it has lobes of opposite sign.</p>"
  }
 },
 "MCQ-10": {
  "answer": "B",
  "page": 6,
  "why": "<p>Inversion leaves <span class=\"fl-inline\">r</span> fixed and sends the direction to the opposite point on the sphere. A degree-<span class=\"fl-inline\">\\ell</span> spherical harmonic contributes the factor <span class=\"fl-inline\">(-1)^\\ell</span>, independent of <span class=\"fl-inline\">m</span>.</p><p>For two <span class=\"fl-inline\">d</span> states both factors are even, whereas the dipole operator is odd. The integral <span class=\"fl-inline\">\\langle d'|\\mathbf r|d\\rangle</span> changes sign under inversion and therefore vanishes.</p>",
  "other": {
   "A": "<p>Symmetry of the Hamiltonian permits both even and odd eigenstates. A <span class=\"fl-inline\">p</span> orbital is odd.</p>",
   "C": "<p>An <span class=\"fl-inline\">s</span> orbital depends only on radius and is unchanged by inversion.</p>",
   "D": "<p>All orientations in the same <span class=\"fl-inline\">\\ell</span> multiplet share a parity. A <span class=\"fl-inline\">p</span> state with <span class=\"fl-inline\">m=0</span> is still odd.</p>"
  }
 },
 "MCQ-11": {
  "answer": "D",
  "page": 6,
  "why": "<p>Away from a radial zero, the angular density of <span class=\"fl-inline\">p_z</span> is proportional to <span class=\"fl-inline\">\\cos^2\\theta</span>. It vanishes for <span class=\"fl-inline\">\\theta=\\pi/2</span>, which is the plane <span class=\"fl-inline\">z=0</span>.</p><p>In the usual spherical-harmonic phases, <span class=\"fl-inline\">(Y_{1,-1}-Y_{1,1})/\\sqrt2</span> instead gives the real <span class=\"fl-inline\">p_x</span> dependence <span class=\"fl-inline\">\\sin\\theta\\cos\\phi</span>. Its nodal plane is <span class=\"fl-inline\">x=0</span>.</p>",
  "other": {
   "A": "<p>The two poles have opposite amplitude signs but the same maximal squared magnitude.</p>",
   "B": "<p>The angular factor depends only on direction. A spherical node at fixed radius would require the radial factor to vanish.</p>",
   "C": "<p>Taking an absolute square preserves every zero of the original amplitude.</p>"
  }
 },
 "MCQ-12": {
  "answer": "A",
  "page": 6,
  "why": "<p>A point on the axis is unchanged by every rotation around it. An orbital eigenfunction with projection <span class=\"fl-inline\">m</span> acquires a phase <span class=\"fl-inline\">e^{im\\phi}</span> under the corresponding azimuthal change. Its value can remain nonzero at this fixed point for every <span class=\"fl-inline\">\\phi</span> only when <span class=\"fl-inline\">m=0</span>.</p><p>For <span class=\"fl-inline\">\\ell=1</span> the weights of the rotated zero-projection state are <span class=\"fl-inline\">\\sin^2\\theta/2,\\cos^2\\theta,\\sin^2\\theta/2</span>. Their sum is one.</p>",
  "other": {
   "B": "<p>A <span class=\"fl-inline\">p_z</span> state can have a nonzero value on the <span class=\"fl-inline\">z</span> axis while retaining <span class=\"fl-inline\">\\ell=1</span>.</p>",
   "C": "<p>Every squared magnitude is nonnegative. Each nonzero-projection component vanishes separately on its own axis.</p>",
   "D": "<p>This argument concerns a scalar spatial amplitude and holds in a model with spin omitted.</p>"
  }
 },
 "MCQ-13": {
  "answer": "D",
  "page": 6,
  "why": "<p>The angular Laplacian obeys <span class=\"fl-inline\">\\Delta_\\Omega Y_{\\ell m}=-\\ell(\\ell+1)Y_{\\ell m}</span>. The kinetic energy contributes another minus sign and gives</p><span class=\"fl-display\">V_{\\rm cent}(r)=\\frac{\\hbar^2\\ell(\\ell+1)}{2m_e r^2}.</span><p>For an <span class=\"fl-inline\">s</span> state the barrier vanishes. For a <span class=\"fl-inline\">d</span> state its coefficient is six in units of <span class=\"fl-inline\">\\hbar^2/(2m_e)</span>, suppressing density and sensitivity to short-range perturbations.</p>",
  "other": {
   "A": "<p>The largest projection squared omits the transverse contributions to the eigenvalue of <span class=\"fl-inline\">\\mathbf L^2</span>.</p>",
   "B": "<p>This counts the number of projections and incorrectly predicts a barrier even at <span class=\"fl-inline\">\\ell=0</span>.</p>",
   "C": "<p>A projection along one axis cannot determine a rotationally invariant radial term.</p>"
  }
 },
 "MCQ-14": {
  "answer": "B",
  "page": 7,
  "why": "<p>Factoring the regular power <span class=\"fl-inline\">r^\\ell</span> and exponential tail leaves a polynomial of degree <span class=\"fl-inline\">n-\\ell-1</span>. That degree cannot be negative, hence <span class=\"fl-inline\">0\\le\\ell\\le n-1</span>.</p><p>An <span class=\"fl-inline\">f</span> orbital has <span class=\"fl-inline\">\\ell=3</span> and first occurs at <span class=\"fl-inline\">n=4</span>. A <span class=\"fl-inline\">g</span> orbital has <span class=\"fl-inline\">\\ell=4</span> and first occurs at <span class=\"fl-inline\">n=5</span>.</p>",
  "other": {
   "A": "<p>This excludes the regular <span class=\"fl-inline\">s</span> solution while including a negative polynomial degree at the other endpoint.</p>",
   "C": "<p>Principal and orbital labels are distinct. The <span class=\"fl-inline\">n=1</span> ground state has <span class=\"fl-inline\">\\ell=0</span>.</p>",
   "D": "<p>Energy independence of <span class=\"fl-inline\">\\ell</span> within a shell does not override the radial boundary conditions.</p>"
  }
 },
 "MCQ-15": {
  "answer": "D",
  "page": 7,
  "why": "<p>Each allowed <span class=\"fl-inline\">\\ell</span> has <span class=\"fl-inline\">2\\ell+1</span> magnetic states. Sum over the full principal shell before counting spin.</p><span class=\"fl-display\">\\sum_{\\ell=0}^{n-1}(2\\ell+1)=n(n-1)+n=n^2.</span><p>Including both spin projections doubles the count. Fine structure can split levels with different total angular momentum, and an external magnetic field can resolve magnetic projections.</p>",
  "other": {
   "A": "<p>The extra two counts spin. Each pair still uses the same spatial orbital.</p>",
   "B": "<p>A shell contains several angular momenta, with maximum <span class=\"fl-inline\">\\ell=n-1</span>. It is not a single <span class=\"fl-inline\">\\ell=n</span> multiplet.</p>",
   "C": "<p>This count gives zero for the ground shell, which contains exactly one spatial orbital.</p>"
  }
 },
 "MCQ-16": {
  "answer": "C",
  "page": 7,
  "why": "<p>Insert <span class=\"fl-inline\">R\\sim r^p</span> into the radial equation near zero. Balancing the most singular kinetic and angular terms gives</p><span class=\"fl-display\">p(p+1)=\\ell(\\ell+1).</span><p>The roots are <span class=\"fl-inline\">\\ell</span> and <span class=\"fl-inline\">-\\ell-1</span>. Regularity selects the first. For <span class=\"fl-inline\">\\ell=0</span> the singular <span class=\"fl-inline\">1/r</span> branch fails the physical origin condition even though its norm integral near zero is finite.</p><p>Only <span class=\"fl-inline\">s</span> states in this model can have nonzero density at the nucleus, which makes them sensitive to contact interactions.</p>",
  "other": {
   "A": "<p>The divergent root is incompatible with regularity of the physical Coulomb solution at the origin.</p>",
   "B": "<p>Only <span class=\"fl-inline\">\\ell=0</span> permits a nonzero limiting value. For example, a <span class=\"fl-inline\">p</span> radial amplitude starts linearly.</p>",
   "D": "<p>The leading radial shell probability behaves as <span class=\"fl-inline\">r^{2\\ell+2}</span>. The amplitude itself has the lower power <span class=\"fl-inline\">\\ell</span>.</p>"
  }
 },
 "MCQ-17": {
  "answer": "C",
  "page": 8,
  "why": "<p>The real angular factor <span class=\"fl-inline\">x/r=\\sin\\theta\\cos\\phi</span> uses both <span class=\"fl-inline\">e^{i\\phi}</span> and <span class=\"fl-inline\">e^{-i\\phi}</span>. In the conventional spherical harmonic phases the normalized combination is</p><span class=\"fl-display\">p_x=(Y_{1,-1}-Y_{1,1})/\\sqrt2.</span><p>A mixture of the two projections with equal weights gives the same <span class=\"fl-inline\">L_z</span> counts. Its density is independent of <span class=\"fl-inline\">\\phi</span>, so it lacks the <span class=\"fl-inline\">x=0</span> nodal plane created by coherent cancellation.</p>",
  "other": {
   "A": "<p>A pure <span class=\"fl-inline\">m=1</span> harmonic has an azimuthally uniform squared magnitude and definite positive <span class=\"fl-inline\">L_z</span>.</p>",
   "B": "<p>Zero projection along <span class=\"fl-inline\">x</span> and zero projection along <span class=\"fl-inline\">z</span> are different states. Expanding one in the other basis requires a rotation.</p>",
   "D": "<p>The coherence between the two components supplies the <span class=\"fl-inline\">\\cos^2\\phi</span> modulation in the measured density.</p>"
  }
 },
 "MCQ-18": {
  "answer": "A",
  "page": 8,
  "why": "<p>A regular <span class=\"fl-inline\">2s</span> amplitude can reach the nucleus, whereas <span class=\"fl-inline\">2p</span> vanishes linearly there. Inside the screening cloud of the <span class=\"fl-inline\">1s</span> pair, the outer electron samples stronger nuclear attraction. Greater penetration tends to lower the <span class=\"fl-inline\">2s</span> energy.</p><p>The same argument favors the new <span class=\"fl-inline\">ns</span> orbital over <span class=\"fl-inline\">np</span> near the start of a period. Detailed ordering also depends on electron interactions.</p>",
  "other": {
   "B": "<p>The pure Coulomb model makes <span class=\"fl-inline\">2s</span> and <span class=\"fl-inline\">2p</span> degenerate. Core screening changes the radial potential and lifts that degeneracy.</p>",
   "C": "<p>The <span class=\"fl-inline\">2p</span> probability density is zero at the origin and never negative anywhere.</p>",
   "D": "<p>Both spatial orbitals allow two spin projections. The difference here comes from the radial overlap with the core.</p>"
  }
 },
 "MCQ-19": {
  "answer": "C",
  "page": 8,
  "why": "<p>Fix <span class=\"fl-inline\">n</span> and <span class=\"fl-inline\">\\ell</span>. The magnetic label has <span class=\"fl-inline\">2\\ell+1</span> choices, and independently <span class=\"fl-inline\">m_s=\\pm1/2</span> gives two choices. Each distinct spin orbital can hold one electron, so</p><span class=\"fl-display\">N_{\\max}=2(2\\ell+1).</span><p>For a <span class=\"fl-inline\">p</span> subshell, <span class=\"fl-inline\">\\ell=1</span> gives three spatial orbitals and six available spin orbitals.</p>",
  "other": {
   "A": "<p>Three counts spatial orbitals. The two spin projections can occupy the same spatial factor.</p>",
   "B": "<p>Eight includes a filled <span class=\"fl-inline\">s</span> subshell along with the six <span class=\"fl-inline\">p</span> electrons.</p>",
   "D": "<p>Ten is the capacity for <span class=\"fl-inline\">\\ell=2</span>, which has five magnetic projections.</p>"
  }
 },
 "MCQ-20": {
  "answer": "D",
  "page": 9,
  "why": "<p>Two electrons in the same spatial factor have a symmetric spatial product. Their antisymmetric spin factor is</p><span class=\"fl-display\">\\chi=\\frac{|\\uparrow\\downarrow\\rangle-|\\downarrow\\uparrow\\rangle}{\\sqrt2}.</span><p>It uses the two distinct <span class=\"fl-inline\">1s</span> spin orbitals. A third electron would repeat a complete label, so in the ground-state filling picture lithium begins the <span class=\"fl-inline\">n=2</span> shell despite its greater nuclear charge.</p>",
  "other": {
   "A": "<p>The combined space and spin wavefunction still changes sign when the two electrons are exchanged.</p>",
   "B": "<p>The hydrogenic <span class=\"fl-inline\">1s</span> spatial orbital has no angular nodal plane dividing regions of opposite sign.</p>",
   "C": "<p>The two-electron wavefunction describes simultaneous occupation. No time sharing is needed.</p>"
  }
 },
 "MCQ-21": {
  "answer": "C",
  "page": 9,
  "why": "<p>For nearly degenerate <span class=\"fl-inline\">p</span> orbitals the parallel-spin state uses different spatial orbitals. Antisymmetry reduces the probability of finding like-spin electrons close together. The exchange contribution can lower the interaction energy compared with early pairing.</p><p>Phosphorus has three singly occupied <span class=\"fl-inline\">3p</span> orbitals. Sulfur adds a paired electron. Removing a member of that pair leaves a half-filled subshell and helps explain why the first ionization energy falls slightly from phosphorus to sulfur.</p>",
  "other": {
   "A": "<p>A spatial orbital can contain an opposite-spin pair. Exclusion alone does not select the lowest-energy spin arrangement across different orbitals.</p>",
   "B": "<p>In a spherical one-electron field the energy is independent of the magnetic projection.</p>",
   "D": "<p>Orbital orientation describes an amplitude. Singly occupied orbitals can overlap in space without defining classical paths.</p>"
  }
 },
 "MCQ-22": {
  "answer": "A",
  "page": 9,
  "why": "<p>A closed valence shell fills the available low-energy spin orbitals. Ionization removes a tightly bound electron. An incoming electron must instead start a higher set of states.</p><p>Neon already has <span class=\"fl-inline\">2p^6</span> and no low-energy vacancy in its outer shell. Sodium has <span class=\"fl-inline\">3s^1</span>, so an extra electron can enter the other <span class=\"fl-inline\">3s</span> spin orbital and form a weakly bound negative ion.</p>",
  "other": {
   "B": "<p>Even a neutral closed-shell atom can be polarized by an external charge. Its electromagnetic interactions do not vanish.</p>",
   "C": "<p>A localized bound orbital has a tail that extends beyond any conventional atomic radius.</p>",
   "D": "<p>Neon and argon close with a filled <span class=\"fl-inline\">p</span> subshell. A filled <span class=\"fl-inline\">s</span> subshell alone is common in reactive atoms too.</p>"
  }
 },
 "MCQ-23": {
  "answer": "D",
  "page": 10,
  "why": "<p>Compare complete configurations at the nuclear charge and occupancy of the neutral atom. Penetration into the core can make <span class=\"fl-inline\">4s</span> occupation favorable in potassium and calcium. Screening and repulsion change as electrons are added, so the <span class=\"fl-inline\">4s</span> and <span class=\"fl-inline\">3d</span> ordering can change too.</p><p>For copper, <span class=\"fl-inline\">3d^{10}4s^1</span> has lower total energy than <span class=\"fl-inline\">3d^94s^2</span>. A fixed list of single-electron energies misses that competition.</p>",
  "other": {
   "A": "<p>The hydrogen spectrum orders smaller <span class=\"fl-inline\">n</span> below larger <span class=\"fl-inline\">n</span>. A many-electron atom also has screening and occupation-dependent interactions.</p>",
   "B": "<p>The <span class=\"fl-inline\">3d</span> spin orbitals are available as soon as their quantum numbers are allowed. Exclusion only blocks an already occupied spin orbital.</p>",
   "C": "<p>An <span class=\"fl-inline\">s</span> electron interacts electrostatically with other charges. Its penetration changes the amount of screening.</p>"
  }
 },
 "MCQ-24": {
  "answer": "A",
  "page": 10,
  "why": "<p>Replacing all pair interactions by a spherical mean field discards how the preferred location of one electron depends on the instantaneous position of another. An explicit correlation factor can restore some of this dependence.</p><p>For two electrons, start with an antisymmetric state <span class=\"fl-inline\">\\Phi</span> and use</p><span class=\"fl-display\">\\Psi=\\mathcal N\\,f(|\\mathbf r_1-\\mathbf r_2|)\\Phi.</span><p>A symmetric function of separation preserves exchange antisymmetry and can change the weight of close pairs.</p>",
  "other": {
   "B": "<p>Spherical symmetry supports the angular momentum labels used to classify the one-electron orbitals.</p>",
   "C": "<p>Electrons remain identical fermions. Any orbital approximation must enforce antisymmetry.</p>",
   "D": "<p>The average field can organize shells qualitatively, while missing correlations can shift calculated ionization energies.</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 10,
  "why": "<p>The squared magnitude of a normalized one-electron orbital gives probability per unit volume. A drawn contour marks a chosen value of this density or an enclosed fraction of the probability.</p><p>A single energy eigenstate has only an overall time phase. For a superposition of two energies the density can contain</p><span class=\"fl-display\">2\\,\\mathrm{Re}\\!\\left[c_1^*c_2\\psi_1^*\\psi_2 e^{-i(E_2-E_1)t/\\hbar}\\right],</span><p>so local probabilities can change with time even in a static potential.</p>",
  "other": {
   "A": "<p>A stationary orbital gives a spatial detection distribution without specifying an orbit through successive points.</p>",
   "B": "<p>Changing a plotting threshold moves the surface and leaves the underlying quantum state unchanged.</p>",
   "C": "<p>An electron's charge sign is fixed. Opposite orbital signs describe relative phases that can interfere.</p>"
  }
 },
 "MCQ-26": {
  "answer": "C",
  "page": 11,
  "why": "<p>Separate the center of mass from the relative coordinate. For equal and opposite relative momenta the kinetic energies add.</p><span class=\"fl-display\">\\frac{p^2}{2m_e}+\\frac{p^2}{2M}=\\frac{p^2}{2\\mu},\\quad \\frac1\\mu=\\frac1{m_e}+\\frac1M.</span><p>Thus <span class=\"fl-inline\">\\mu=m_eM/(m_e+M)</span>. With <span class=\"fl-inline\">M</span> about <span class=\"fl-inline\">1836m_e</span> the binding scale decreases by about <span class=\"fl-inline\">0.054\\%</span>. Doubling the nuclear mass roughly halves that fractional change.</p>",
  "other": {
   "A": "<p>The same <span class=\"fl-inline\">\\hbar</span> appears in the commutator for each canonical coordinate, including the relative one.</p>",
   "B": "<p>Recoil changes the kinetic term. The opposite electric charges still attract.</p>",
   "D": "<p>The total mass governs center-of-mass translation. Internal binding depends on the reduced mass.</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 11,
  "why": "<p>If the reference zero is lowered by <span class=\"fl-inline\">C&gt;0</span>, every numerical energy increases by <span class=\"fl-inline\">C</span>. An ionization limit previously at zero is now at <span class=\"fl-inline\">C</span>. Taking either a transition difference or the gap to that threshold cancels the shift.</p><span class=\"fl-display\">(E_f+C)-(E_i+C)=E_f-E_i.</span><p>All time factors acquire the same phase <span class=\"fl-inline\">e^{-iCt/\\hbar}</span>, with no effect on relative phases.</p>",
  "other": {
   "B": "<p>The energy levels move together by a constant in the new coordinates.</p>",
   "C": "<p>Eigenfunctions stay unchanged under a constant energy shift, including their integrability.</p>",
   "D": "<p>The gradient of a constant is zero. A reference change produces no force.</p>"
  }
 },
 "MCQ-28": {
  "answer": "C",
  "page": 11,
  "why": "<p>Differentiating <span class=\"fl-inline\">f=r\\psi</span> twice gives <span class=\"fl-inline\">f''=r\\psi''+2\\psi'</span>. Dividing by <span class=\"fl-inline\">r</span> recovers the radial Laplacian for <span class=\"fl-inline\">r&gt;0</span>. The identity is independent of the potential.</p><p>For an isotropic harmonic potential the reduced spherical equation becomes</p><span class=\"fl-display\">-\\frac{\\hbar^2}{2m}f''+\\frac12m\\omega^2r^2 f=Ef.</span><p>The condition <span class=\"fl-inline\">f(0)=0</span> retains the radial boundary.</p>",
  "other": {
   "A": "<p>A harmonic potential gives levels different from those of an inverse-radius potential, despite the same kinetic operator.</p>",
   "B": "<p>The substitution removes a first derivative. States with nonzero <span class=\"fl-inline\">\\ell</span> retain the angular barrier.</p>",
   "D": "<p>The volume element follows from the dimension and coordinates. It cannot be changed by choosing a different force law.</p>"
  }
 },
 "MCQ-29": {
  "answer": "B",
  "page": 12,
  "why": "<p>To end with <span class=\"fl-inline\">a_n\\ne0</span> and <span class=\"fl-inline\">a_{n+1}=0</span>, use <span class=\"fl-inline\">n\\ge1</span> so the denominator is finite. The numerator then requires <span class=\"fl-inline\">\\alpha n-1=0</span>. Every later coefficient is proportional to the preceding zero.</p><p>At <span class=\"fl-inline\">n=2</span> this gives <span class=\"fl-inline\">e^{-\\rho/2}</span> and <span class=\"fl-inline\">E=-E_R/4</span>. In general the exponential decay length is <span class=\"fl-inline\">na_0</span> and the energy is <span class=\"fl-inline\">-E_R/n^2</span>.</p>",
  "other": {
   "A": "<p>A negative decay constant would make the chosen exponential grow with distance.</p>",
   "C": "<p>This works only for the accidental case <span class=\"fl-inline\">n=1</span>. For <span class=\"fl-inline\">n=2</span> it leaves a nonzero numerator.</p>",
   "D": "<p>The denominator <span class=\"fl-inline\">n(n+1)</span> cannot vanish for a positive integer. This proposed equation also excludes excited levels.</p>"
  }
 },
 "MCQ-30": {
  "answer": "D",
  "page": 12,
  "why": "<p>Factor the exact difference to expose the small parameter <span class=\"fl-inline\">1/n</span>.</p><span class=\"fl-display\">\\Delta E=\\frac{E_R}{n^2}\\left[1-(1+1/n)^{-2}\\right].</span><p>The bracket is <span class=\"fl-inline\">2/n-3/n^2+\\cdots</span>, so the gap stays positive and approaches zero as <span class=\"fl-inline\">2E_R/n^3</span>. Doubling a large <span class=\"fl-inline\">n</span> leaves roughly one-eighth the original spacing.</p>",
  "other": {
   "A": "<p>A fixed gap would prevent infinitely many levels from accumulating at a finite ionization threshold.</p>",
   "B": "<p>The energies converge toward the same finite limit as the orbital scale grows.</p>",
   "C": "<p>The sign of a radial amplitude is unrelated to energy ordering. The energy becomes less negative with every increase of <span class=\"fl-inline\">n</span>.</p>"
  }
 },
 "MCQ-31": {
  "answer": "A",
  "page": 12,
  "why": "<p>For a spherical density <span class=\"fl-inline\">D(r)</span> the probability in a thin shell is <span class=\"fl-inline\">D(r)\\,dV</span>. Differentiating the enclosed volume gives</p><span class=\"fl-display\">dV=d(4\\pi r^3/3)=4\\pi r^2\\,dr.</span><p>With equal small volumes the radial widths instead shrink approximately as <span class=\"fl-inline\">1/r^2</span> away from the center. Counts per bin then follow the density itself. For <span class=\"fl-inline\">1s</span> that makes the innermost bin the largest.</p>",
  "other": {
   "B": "<p>The same volume factor appears for a particle in a spherical box with no Coulomb force.</p>",
   "C": "<p>A regular <span class=\"fl-inline\">1s</span> amplitude is finite at the origin. The radial factor in the histogram comes from coordinates.</p>",
   "D": "<p>Solid angle is dimensionless and integrates to <span class=\"fl-inline\">4\\pi</span>. The area element is <span class=\"fl-inline\">r^2d\\Omega</span>.</p>"
  }
 },
 "MCQ-32": {
  "answer": "B",
  "page": 13,
  "why": "<p>For <span class=\"fl-inline\">4d</span>, <span class=\"fl-inline\">n=4</span> and <span class=\"fl-inline\">\\ell=2</span>, so <span class=\"fl-inline\">n-\\ell-1=1</span>. In the scaled variable <span class=\"fl-inline\">x=2r/(na_0)</span>, the radial polynomial is proportional to <span class=\"fl-inline\">6-x</span>. It vanishes at <span class=\"fl-inline\">r=12a_0</span>.</p><p>Across the real <span class=\"fl-inline\">4s,4p,4d,4f</span> orbitals each extra angular node replaces one of the three radial nodes of <span class=\"fl-inline\">4s</span>. All have three nodes in this counting convention.</p>",
  "other": {
   "A": "<p>A real <span class=\"fl-inline\">d</span> orbital has two angular nodes. They do not count as zeros of its radial polynomial.</p>",
   "C": "<p>The principal number counts one more than the sum of radial and angular nodes.</p>",
   "D": "<p>Nine is the number of spatial orbitals in the entire <span class=\"fl-inline\">n=3</span> shell, unrelated to the positive radial zeros of <span class=\"fl-inline\">4d</span>.</p>"
  }
 },
 "MCQ-33": {
  "answer": "C",
  "page": 13,
  "why": "<p>An <span class=\"fl-inline\">f</span> subshell has <span class=\"fl-inline\">\\ell=3</span>. The sequence from <span class=\"fl-inline\">-3</span> through <span class=\"fl-inline\">3</span> is <span class=\"fl-inline\">-3,-2,-1,0,1,2,3</span>. Each projection labels an independent spatial function. With the two spin projections for each spatial choice, the capacity becomes <span class=\"fl-inline\">7\\times2=14</span> electrons.</p>",
  "other": {
   "A": "<p>The sequence <span class=\"fl-inline\">s,p,d,f</span> starts at <span class=\"fl-inline\">\\ell=0</span>. Its fourth member has <span class=\"fl-inline\">\\ell=3</span>, with several possible projections.</p>",
   "B": "<p>There are three positive and three negative values plus just one zero. The zero projection has no distinct negative partner.</p>",
   "D": "<p>Fourteen is the spin-orbital count. Spin has not yet been included in this question.</p>"
  }
 },
 "MCQ-34": {
  "answer": "B",
  "page": 13,
  "why": "<p>At a point in the overlap region let the two contributions to one molecular amplitude be <span class=\"fl-inline\">u</span> and <span class=\"fl-inline\">v</span>. The two sign choices give</p><span class=\"fl-display\">|u\\pm v|^2=|u|^2+|v|^2\\pm2\\,\\mathrm{Re}(u^*v).</span><p>For equal real facing contributions the plus sign enhances density between the nuclei. The difference creates a node there. Changing the phase convention for a basis orbital also changes its expansion coefficient.</p>",
  "other": {
   "A": "<p>A complete record of the alternative destroys the interference between those distinguishable histories.</p>",
   "C": "<p>Summing densities omits the phase-sensitive term, so the two relative signs would give identical answers.</p>",
   "D": "<p>Multiplying all components by the same minus sign leaves every relative phase unchanged.</p>"
  }
 },
 "MCQ-35": {
  "answer": "D",
  "page": 14,
  "why": "<p>Each basis function of a <span class=\"fl-inline\">d</span> subshell acquires <span class=\"fl-inline\">(-1)^2=+1</span> under inversion. Linearity gives the same result for every superposition within that subshell.</p><p>Consequently the integrand <span class=\"fl-inline\">\\psi_{d'}^*\\,\\mathbf r\\,\\psi_d</span> is odd. Contributions at <span class=\"fl-inline\">\\mathbf r</span> and <span class=\"fl-inline\">-\\mathbf r</span> cancel in the electric-dipole matrix element for states of definite <span class=\"fl-inline\">d</span> parity about the same center.</p>",
  "other": {
   "A": "<p>A <span class=\"fl-inline\">p</span> function is odd. Increasing <span class=\"fl-inline\">\\ell</span> by one reverses that sign.</p>",
   "B": "<p>The parity operator gives the same eigenvalue for every <span class=\"fl-inline\">m</span> within a fixed <span class=\"fl-inline\">\\ell</span> sector.</p>",
   "C": "<p>Superposing basis states of a common parity preserves their parity even when the combination has no definite <span class=\"fl-inline\">L_z</span>.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 14,
  "why": "<p>Turning the orbital axis to <span class=\"fl-inline\">x</span> changes <span class=\"fl-inline\">z/r</span> to <span class=\"fl-inline\">x/r</span>. The numerator vanishes on the <span class=\"fl-inline\">yz</span> plane. In the usual phase convention one may also use</p><span class=\"fl-display\">\\frac{Y_{1,-1}-Y_{1,1}}{\\sqrt2}\\propto \\sin\\theta\\cos\\phi.</span><p>The coherent combination has the same node. An equal incoherent mixture would lose the <span class=\"fl-inline\">\\phi</span> dependence.</p>",
  "other": {
   "A": "<p>This was the plane normal to the old <span class=\"fl-inline\">z</span> axis. A physical rotation of the orbital moves its node too.</p>",
   "C": "<p>The <span class=\"fl-inline\">xz</span> plane contains the new <span class=\"fl-inline\">x</span> axis, along which the angular magnitude is maximal.</p>",
   "D": "<p>Rigid rotation carries a zero of the amplitude to another zero without filling it.</p>"
  }
 },
 "MCQ-37": {
  "answer": "C",
  "page": 14,
  "why": "<p>Expand the original orbital in the new <span class=\"fl-inline\">L_z</span> basis by taking overlaps with each rotated basis ket. For an initial <span class=\"fl-inline\">m=0</span> and the chapter's <span class=\"fl-inline\">y</span> rotation the three amplitudes are</p><span class=\"fl-display\">(\\sin\\theta/\\sqrt2,\\cos\\theta,-\\sin\\theta/\\sqrt2).</span><p>Their squared magnitudes sum to <span class=\"fl-inline\">\\sin^2\\theta+\\cos^2\\theta=1</span>. A right-angle turn leaves the two extreme projections equally probable.</p>",
  "other": {
   "A": "<p>Direction cosines can be negative. Probabilities come from the absolute squares of the projection amplitudes.</p>",
   "B": "<p>Rotating the apparatus leaves the central potential and the radial quantum numbers unchanged.</p>",
   "D": "<p>A change of measurement axis can transfer all the weight out of a formerly certain channel.</p>"
  }
 },
 "MCQ-38": {
  "answer": "B",
  "page": 15,
  "why": "<p>For <span class=\"fl-inline\">\\ell&gt;0</span> the positive angular kinetic term grows as <span class=\"fl-inline\">1/r^2</span>, faster than the attractive <span class=\"fl-inline\">1/r</span>. The regular radial solution therefore starts as <span class=\"fl-inline\">r^\\ell</span> near the origin.</p><p>For a small core of radius <span class=\"fl-inline\">b</span>, the probability inside scales as</p><span class=\"fl-display\">\\int_0^b r^2r^{2\\ell}\\,dr\\ \\propto\\ b^{2\\ell+3}.</span><p>That gives a seventh power for <span class=\"fl-inline\">d</span> and a third power for <span class=\"fl-inline\">s</span>, explaining the much weaker core sensitivity of a <span class=\"fl-inline\">d</span> electron.</p>",
  "other": {
   "A": "<p>The term arises from differentiating the angular wavefunction. Its coefficient depends on the state, even for a point nucleus.</p>",
   "C": "<p>The coefficient multiplies <span class=\"fl-inline\">1/r^2</span> and becomes small at large radius.</p>",
   "D": "<p>The angular kinetic contribution is positive. Its increasing strength with <span class=\"fl-inline\">\\ell</span> suppresses penetration into the core.</p>"
  }
 },
 "MCQ-39": {
  "answer": "A",
  "page": 15,
  "why": "<p>A <span class=\"fl-inline\">d</span> orbital has <span class=\"fl-inline\">\\ell=2</span>. Set the number of radial nodes to its smallest value, zero, to find <span class=\"fl-inline\">n_{\\min}=\\ell+1=3</span>. The same argument gives <span class=\"fl-inline\">4f</span> and <span class=\"fl-inline\">5g</span> as the first allowed members of those series.</p>",
  "other": {
   "B": "<p>The first shell permits only <span class=\"fl-inline\">\\ell=0</span> and has one spatial state.</p>",
   "C": "<p>At <span class=\"fl-inline\">n=2</span> the largest allowed <span class=\"fl-inline\">\\ell</span> is one, giving a <span class=\"fl-inline\">p</span> orbital.</p>",
   "D": "<p>Five counts the possible <span class=\"fl-inline\">m</span> labels for a <span class=\"fl-inline\">d</span> orbital. A <span class=\"fl-inline\">5d</span> state is allowed but has two radial nodes already.</p>"
  }
 },
 "MCQ-40": {
  "answer": "A",
  "page": 15,
  "why": "<p>The <span class=\"fl-inline\">n=4</span> orbital choices <span class=\"fl-inline\">s,p,d,f</span> contribute <span class=\"fl-inline\">1,3,5,7</span> spatial states. Including the two independent spin labels gives</p><span class=\"fl-display\">2(1+3+5+7)=32.</span><p>For a spin-independent Coulomb Hamiltonian all have the same energy. Spin-orbit and other fine-structure terms or external fields can split portions of that degeneracy.</p>",
  "other": {
   "B": "<p>Sixteen is the dimension before attaching spin to each spatial state.</p>",
   "C": "<p>Counting just the four values of <span class=\"fl-inline\">\\ell</span> misses their varying numbers of magnetic projections.</p>",
   "D": "<p>The lists of <span class=\"fl-inline\">m</span> already include both signs. Doubling them again would count the same states twice.</p>"
  }
 },
 "MCQ-41": {
  "answer": "B",
  "page": 15,
  "why": "<p>For a contact perturbation <span class=\"fl-inline\">V'=g\\delta^3(\\mathbf r)</span>, the first-order matrix element is</p><span class=\"fl-display\">\\langle V'\\rangle=g|\\psi(0)|^2.</span><p>Regular orbitals start with <span class=\"fl-inline\">r^\\ell</span>, so only <span class=\"fl-inline\">s</span> orbitals survive at the center. Within a degenerate Coulomb shell all matrix elements involving <span class=\"fl-inline\">\\ell&gt;0</span> vanish. This explains the particular sensitivity of nonrelativistic <span class=\"fl-inline\">s</span> states to contact hyperfine interactions and the finite size of a small nucleus.</p>",
  "other": {
   "A": "<p>The large centrifugal term suppresses high-<span class=\"fl-inline\">\\ell</span> density where the perturbation acts.</p>",
   "C": "<p>Equal unperturbed energies do not imply equal probability densities at one point.</p>",
   "D": "<p>A <span class=\"fl-inline\">p_z</span> orbital has <span class=\"fl-inline\">m=0</span>, yet its amplitude tends to zero at the origin.</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 16,
  "why": "<p>Up to a phase, the real <span class=\"fl-inline\">p_x</span> state is <span class=\"fl-inline\">(|1,-1\\rangle-|1,+1\\rangle)/\\sqrt2</span> in the <span class=\"fl-inline\">L_z</span> basis. Squaring its three coefficients gives <span class=\"fl-inline\">(1/2,0,1/2)</span>, so the mean is zero and the variance is <span class=\"fl-inline\">\\hbar^2</span>.</p><p>An incoherent mixture could give these projection counts. It would lack the destructive interference on the <span class=\"fl-inline\">yz</span> plane that reveals the real orbital.</p>",
  "other": {
   "A": "<p>Zero is the expectation value of <span class=\"fl-inline\">L_z</span>. It is absent from the actual outcomes of this state.</p>",
   "B": "<p>The sign of a real lobe is an amplitude phase, with no preferred circulation about <span class=\"fl-inline\">z</span>.</p>",
   "D": "<p>The <span class=\"fl-inline\">m=0</span> ket is <span class=\"fl-inline\">p_z</span> and is orthogonal to the prepared <span class=\"fl-inline\">p_x</span> orbital.</p>"
  }
 },
 "MCQ-43": {
  "answer": "B",
  "page": 16,
  "why": "<p>The inner electrons screen the nucleus less effectively at small radii. A penetrating orbital places more weight where the change from the screened outer potential is strongly negative. In first-order language the quantity to compare is</p><span class=\"fl-display\">\\Delta E=\\int |\\psi(\\mathbf r)|^2\\Delta V(r)\\,d^3r.</span><p>A more negative shift generally favors <span class=\"fl-inline\">ns</span> over <span class=\"fl-inline\">np</span> near the start of a period, other effects being comparable.</p>",
  "other": {
   "A": "<p>The multiplicity of equivalent orientations gives no extra attractive potential to one occupied orbital.</p>",
   "C": "<p>A node is a place of vanishing amplitude and carries no localized charge.</p>",
   "D": "<p>Increasing <span class=\"fl-inline\">\\ell</span> strengthens the short-distance angular barrier, which opposes penetration.</p>"
  }
 },
 "MCQ-44": {
  "answer": "A",
  "page": 16,
  "why": "<p>The Pauli principle allows one electron for each complete set <span class=\"fl-inline\">(n,\\ell,m,m_s)</span>. At fixed <span class=\"fl-inline\">n,\\ell</span> there are <span class=\"fl-inline\">2\\ell+1</span> possible <span class=\"fl-inline\">m</span> values and two choices of <span class=\"fl-inline\">m_s</span> for every one. For <span class=\"fl-inline\">f</span>, <span class=\"fl-inline\">\\ell=3</span>, so the product <span class=\"fl-inline\">2(2\\ell+1)</span> equals fourteen.</p>",
  "other": {
   "B": "<p>Seven is half filling, with a possible opposite-spin partner still available in each orbital.</p>",
   "C": "<p>Eighteen is the capacity for <span class=\"fl-inline\">\\ell=4</span>, where there are nine magnetic projections.</p>",
   "D": "<p>Thirty-two includes all four subshells in the fourth principal shell. Only fourteen belong to <span class=\"fl-inline\">4f</span>.</p>"
  }
 },
 "MCQ-45": {
  "answer": "C",
  "page": 17,
  "why": "<p>The <span class=\"fl-inline\">1s</span> spatial labels are fixed to <span class=\"fl-inline\">(1,0,0)</span>. Only <span class=\"fl-inline\">m_s=+1/2</span> and <span class=\"fl-inline\">-1/2</span> remain. Three electrons confined to these two spin orbitals would repeat a column of the antisymmetrized determinant and make the state identically zero.</p><p>Greater nuclear attraction changes binding energies but supplies no extra spin label. Lithium therefore starts filling <span class=\"fl-inline\">2s</span>.</p>",
  "other": {
   "A": "<p>A detection samples a probability distribution. The number of independent spin orbitals follows from their quantum labels.</p>",
   "B": "<p>Adding an electron changes charge by <span class=\"fl-inline\">-e</span>. A normalized quantum state still has positive unit norm.</p>",
   "D": "<p>The nuclear attraction persists even in a filled shell. Exclusion limits which states another electron can occupy.</p>"
  }
 },
 "MCQ-46": {
  "answer": "C",
  "page": 17,
  "why": "<p>Nitrogen has a half-filled <span class=\"fl-inline\">2p^3</span> subshell with three singly occupied orbitals. Oxygen's <span class=\"fl-inline\">2p^4</span> configuration contains a pair. Removing one of that pair relieves repulsion and leaves a half-filled subshell, helping offset the larger nuclear charge.</p><p>The comparison repeats for <span class=\"fl-inline\">3p^3</span> phosphorus and <span class=\"fl-inline\">3p^4</span> sulfur, where the first ionization energy also drops slightly.</p>",
  "other": {
   "A": "<p>In both neutral ground states the outer electrons occupy the second principal shell.</p>",
   "B": "<p>A closed <span class=\"fl-inline\">2p</span> subshell holds six electrons. Nitrogen has three, and the first electron removed from oxygen comes from <span class=\"fl-inline\">2p</span>.</p>",
   "D": "<p>Oxygen has an additional proton. Screening by electrons alters the field experienced by another electron without reducing the number of protons.</p>"
  }
 },
 "MCQ-47": {
  "answer": "D",
  "page": 17,
  "why": "<p>The <span class=\"fl-inline\">n=2</span> shell contains one <span class=\"fl-inline\">s</span> orbital and three <span class=\"fl-inline\">p</span> orbitals. Beryllium's two outer electrons occupy only the <span class=\"fl-inline\">2s</span> part. Accessible <span class=\"fl-inline\">2p</span> states allow the valence distribution to reorganize in bonding.</p><p>Neon has all eight second-shell spin orbitals occupied. A further electron would have to enter a higher shell, whereas sodium already offers an open <span class=\"fl-inline\">3s</span> spin orbital.</p>",
  "other": {
   "A": "<p>The filled <span class=\"fl-inline\">2s</span> spatial orbital contains the two opposite spin projections.</p>",
   "B": "<p>A central-field approximation changes how the electronic potential is represented. It leaves the nucleus intact.</p>",
   "C": "<p>Filling every spatial orbital with a spin pair gives an even number of electrons.</p>"
  }
 },
 "MCQ-48": {
  "answer": "A",
  "page": 18,
  "why": "<p>Compare the total energies after allowing the orbitals to adjust. Changing <span class=\"fl-inline\">3d^44s^2</span> to <span class=\"fl-inline\">3d^54s^1</span> removes an <span class=\"fl-inline\">s</span> pair and permits one electron in each <span class=\"fl-inline\">d</span> orbital with parallel spins. Changes in exchange, screening and repulsion can offset the one-electron cost.</p><p>Copper also favors a rearrangement, from the simple filling guess <span class=\"fl-inline\">3d^94s^2</span> to <span class=\"fl-inline\">3d^{10}4s^1</span>. Both comparisons preserve the number of electrons.</p>",
  "other": {
   "B": "<p>There are five distinct <span class=\"fl-inline\">d</span> spatial orbitals. The chromium arrangement obeys exclusion.</p>",
   "C": "<p>Even in hydrogen, <span class=\"fl-inline\">3d</span> and <span class=\"fl-inline\">4s</span> have different principal quantum numbers and different energies.</p>",
   "D": "<p>The occupied <span class=\"fl-inline\">4s</span> state is itself part of the fourth shell.</p>"
  }
 },
 "MCQ-49": {
  "answer": "B",
  "page": 18,
  "why": "<p>An independent central field assigns an energy contribution to each electron through a function of its own radius. The exact repulsion depends on <span class=\"fl-inline\">r_{12}=|\\mathbf r_1-\\mathbf r_2|</span>. Two electrons at the same individual radii can have very different separations and interaction energies.</p><p>A variational wavefunction containing an explicit factor such as <span class=\"fl-inline\">1+c r_{12}</span> lets the pair distribution adjust to this difference.</p>",
  "other": {
   "A": "<p>Three projections are precisely what spherical symmetry predicts for <span class=\"fl-inline\">\\ell=1</span>.</p>",
   "C": "<p>Unit normalization is a consistency condition for a one-electron probability distribution.</p>",
   "D": "<p>Nonzero central density is expected for a regular <span class=\"fl-inline\">s</span> orbital in a Coulomb field.</p>"
  }
 },
 "MCQ-50": {
  "answer": "C",
  "page": 18,
  "why": "<p>For <span class=\"fl-inline\">\\Psi=e^{-iEt/\\hbar}\\psi</span>, the complex conjugate contributes the inverse phase, giving</p><span class=\"fl-display\">|\\Psi(\\mathbf r,t)|^2=e^{iEt/\\hbar}e^{-iEt/\\hbar}|\\psi|^2=|\\psi|^2.</span><p>Two overlapping coherent components with different energies can develop a changing relative phase at angular frequency <span class=\"fl-inline\">|E_2-E_1|/\\hbar</span>. Their interference can make the local probability oscillate.</p>",
  "other": {
   "A": "<p>The Schrödinger equation still evolves an energy eigenstate, with the energy setting its phase rate.</p>",
   "B": "<p>Both radial and angular functions can remain fixed while the same phase multiplies the entire spatial amplitude.</p>",
   "D": "<p>The equality holds at every instant, even for a detector with arbitrarily fine time resolution.</p>"
  }
 },
 "FRQ-01": {
  "page": 19,
  "why": "<p><b>(a)</b> The model uses a fixed, pointlike proton, nonrelativistic electron motion and a spin-independent electrostatic interaction. It also neglects radiation corrections. Since the separated pair starts at zero energy, <span class=\"fl-inline\">E&lt;0</span> means a bound state with ionization energy <span class=\"fl-inline\">-E</span>.</p><p><b>(b)</b> Insert <span class=\"fl-inline\">\\Psi=\\psi e^{-iEt/\\hbar}</span> in the time-dependent equation. The left side becomes <span class=\"fl-inline\">E\\Psi</span>. The Hamiltonian acts on space only, so the common phase cancels.</p><span class=\"fl-display\">\\left[-\\frac{\\hbar^2}{2m_e}\\nabla^2-\\frac{\\kappa}{r}\\right]\\psi=E\\psi.</span><p>The density is independent of time because the phase has unit modulus.</p><p><b>(c)</b> Center-of-mass separation gives <span class=\"fl-inline\">1/\\mu=1/m_e+1/M</span>, so <span class=\"fl-inline\">\\mu&lt;m_e</span>. Put <span class=\"fl-inline\">\\mu</span> into both scales and compare with their fixed-nucleus values.</p><span class=\"fl-display\">\\frac{a_\\mu}{a_0}=\\frac{m_e}{\\mu}=1+\\frac{m_e}{M},</span><span class=\"fl-display\">\\frac{E_{R,\\mu}}{E_R}=\\frac{\\mu}{m_e}=\\frac1{1+m_e/M}.</span><p>The relative orbitals expand and the positive binding scale decreases. Bound energies become less negative. Both ratios approach one as <span class=\"fl-inline\">M</span> increases.</p><p><b>(d)</b> Fine-structure splittings involve relativistic kinetic corrections and spin-orbit coupling absent from this Hamiltonian. Hyperfine splitting instead needs the nuclear spin and magnetic interaction. The Lamb shift involves quantum electrodynamic corrections.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specifies the nuclear mass and size assumptions. Identifies the nonrelativistic and spin-independent approximations. Interprets binding relative to the continuum.</li><li><b>Part (b), 3 points.</b> Separates the time factor. Evaluates its derivative. Obtains the spatial eigenvalue equation.</li><li><b>Part (c), 3 points.</b> Derives the reduced mass. Finds the increase in the length scale. Finds the decrease in binding energy magnitude.</li><li><b>Part (d), 3 points.</b> Names a missing observed feature. Identifies its relevant interaction. Connects that interaction to a model omission.</li></ul><h4>Alternative approach</h4><p>Using Gaussian-style notation with <i>e<sup>2</sup></i> in place of <i>κ</i> is acceptable if no extra <i>4πε<sub>0</sub></i> is inserted. A center-of-mass derivation may state the same reduced-mass result.</p><h4>Common errors</h4><p>Common failures include calling negative total energy negative kinetic energy, treating a stationary state as a circular orbit, or adding recoil while still using <i>m<sub>e</sub></i> in the derived scales.</p>"
 },
 "FRQ-02": {
  "page": 20,
  "why": "<p><b>(a)</b> For a spherical function <span class=\"fl-inline\">f=r\\psi</span>, differentiating twice gives <span class=\"fl-inline\">f''=r\\psi''+2\\psi'=r\\nabla^2\\psi</span>. Multiply the Schrödinger equation by <span class=\"fl-inline\">r</span> to get</p><span class=\"fl-display\">-\\frac{\\hbar^2}{2m_e} f''-\\frac{\\kappa}{r}f=Ef.</span><p>Regularity gives <span class=\"fl-inline\">f(0)=0</span>. For the bound state <span class=\"fl-inline\">f\\to0</span> at infinity and <span class=\"fl-inline\">\\int_0^\\infty |f|^2dr</span> is finite.</p><p><b>(b)</b> Set <span class=\"fl-inline\">a_0=\\hbar^2/(m_e\\kappa)</span>, <span class=\"fl-inline\">E_R=m_e\\kappa^2/(2\\hbar^2)</span>, <span class=\"fl-inline\">\\rho=r/a_0</span> and <span class=\"fl-inline\">\\varepsilon=E/E_R</span>. The kinetic prefactor becomes <span class=\"fl-inline\">E_R</span> while <span class=\"fl-inline\">\\kappa/a_0=2E_R</span>. Divide through by <span class=\"fl-inline\">E_R</span>.</p><span class=\"fl-display\">\\frac{d^2 f}{d\\rho^2}=-\\left(\\varepsilon+\\frac2\\rho\\right)f.</span><p><b>(c)</b> If <span class=\"fl-inline\">f=Ar+O(r^2)</span> then <span class=\"fl-inline\">\\psi=f/r\\to A</span>. The zero of <span class=\"fl-inline\">f</span> accounts for the radial factor. A finite nonzero <span class=\"fl-inline\">s</span> amplitude at the origin is compatible with it.</p><p><b>(d)</b> For a central <span class=\"fl-inline\">V(r)</span> the same differentiation gives <span class=\"fl-inline\">-\\hbar^2 f''/(2m_e)+Vf=Ef</span> on <span class=\"fl-inline\">r&gt;0</span>. The radial measure remains <span class=\"fl-inline\">4\\pi|f|^2dr</span> for this spherical wave. Regularity and square integrability still apply when appropriate to the potential and state. The Coulomb scales and series recurrence depend on the specific interaction.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Expands the spherical Laplacian. Obtains the reduced equation. States both boundary conditions.</li><li><b>Part (b), 3 points.</b> Defines the scales and variables. Converts both dimensional coefficients. Gets the correct sign and factor two.</li><li><b>Part (c), 3 points.</b> Expands the regular solution. Divides by radius before taking the limit. Explains why zero amplitude is unnecessary.</li><li><b>Part (d), 3 points.</b> Keeps the geometric identity. Uses the new potential and appropriate boundary data. Separates geometric results from Coulomb-specific ones.</li></ul><h4>Alternative approach</h4><p>A derivation performed directly with <i>ψ</i> and its first-derivative radial equation earns full credit when it gives the same regularity and normalization conditions.</p><h4>Common errors</h4><p>Typical errors are omitting the factor of <i>r</i> when multiplying the equation, imposing <i>ψ(0)=0</i> on all s-states, or assuming every central potential has hydrogen energies.</p>"
 },
 "FRQ-03": {
  "page": 21,
  "why": "<p><b>(a)</b> Confinement to a region of size <span class=\"fl-inline\">a</span> suggests <span class=\"fl-inline\">p\\sim\\hbar/a</span>. Estimate the two terms by</p><span class=\"fl-display\">E(a)=\\frac{\\hbar^2}{2m_e a^2}-\\frac{\\kappa}{a}.</span><p>The kinetic term grows faster than the attraction in magnitude at small <span class=\"fl-inline\">a</span>, so compression cannot lower the energy without bound in this estimate.</p><p><b>(b)</b> Set the first derivative to zero.</p><span class=\"fl-display\">-\\frac{\\hbar^2}{m_e a^3}+\\frac{\\kappa}{a^2}=0,\\qquad a_0=\\frac{\\hbar^2}{m_e\\kappa}.</span><p>Here <span class=\"fl-inline\">E''(a_0)=\\kappa/a_0^3&gt;0</span>. Substitution gives <span class=\"fl-inline\">E(a_0)=-m_e\\kappa^2/(2\\hbar^2)=-E_R</span>. This estimate reproduces the exact coefficients for a normalized exponential trial function.</p><p><b>(c)</b> Since <span class=\"fl-inline\">\\kappa</span> has units of energy times length and <span class=\"fl-inline\">\\hbar^2/m_e</span> has units of energy times length squared, their ratio is a length. At the optimum <span class=\"fl-inline\">T=\\kappa/(2a_0)</span> and <span class=\"fl-inline\">V=-\\kappa/a_0</span>. The kinetic term cancels half of the attraction, leaving <span class=\"fl-inline\">E_R=\\kappa/(2a_0)</span> in energy units.</p><p><b>(d)</b> Holding mass fixed while doubling <span class=\"fl-inline\">\\kappa</span> halves the size and quadruples the binding magnitude. This scaling assumes the same point-nucleus nonrelativistic model remains applicable.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Relates momentum to localization. Gives the positive kinetic scale. Gives the attractive Coulomb scale.</li><li><b>Part (b), 3 points.</b> Differentiates and solves. Confirms a minimum. Substitutes back for the negative energy.</li><li><b>Part (c), 3 points.</b> Checks length units. Checks energy units. Explains the half factor with both terms.</li><li><b>Part (d), 3 points.</b> Halves the radius. Quadruples the energy magnitude. States what is held fixed.</li></ul><h4>Alternative approach</h4><p>An uncertainty-principle argument with a dimensionless coefficient near unity is acceptable for part (a); exact recovery requires the stated variational form and its derivative.</p><h4>Common errors</h4><p>Frequent mistakes include balancing instead of minimizing and losing the factor two, mixing the chapter's <i>e<sup>2</sup></i> notation with SI <i>κ</i>, or claiming both scales vary linearly with charge product.</p>"
 },
 "FRQ-04": {
  "page": 21,
  "why": "<p><b>(a)</b> Far from the nucleus <span class=\"fl-inline\">f''\\simeq-\\varepsilon f=\\alpha^2 f</span>. For positive <span class=\"fl-inline\">\\alpha</span> choose the decaying exponential. Independently, <span class=\"fl-inline\">f/\\rho</span> must approach a regular <span class=\"fl-inline\">s</span> amplitude at zero, so <span class=\"fl-inline\">f</span> starts at power one.</p><p><b>(b)</b> To end at <span class=\"fl-inline\">k=2</span>, choose <span class=\"fl-inline\">2\\alpha=1</span>. The first two recurrence steps then give <span class=\"fl-inline\">a_2=\\alpha-1=-1/2</span> and <span class=\"fl-inline\">a_3=0</span>, so</p><span class=\"fl-display\">f=e^{-\\rho/2}(\\rho-\\rho^2/2).</span><p>The positive radial node lies at <span class=\"fl-inline\">\\rho=2</span>.</p><p><b>(c)</b> At large <span class=\"fl-inline\">k</span>, <span class=\"fl-inline\">a_{k+1}/a_k\\simeq2\\alpha/k</span>. The nonterminating regular series has a growing component like <span class=\"fl-inline\">e^{2\\alpha\\rho}</span> up to powers of <span class=\"fl-inline\">\\rho</span>. Multiplying by the prescribed decay still leaves growth like <span class=\"fl-inline\">e^{\\alpha\\rho}</span>, so the bound-state norm diverges.</p><p><b>(d)</b> The last nonzero coefficient <span class=\"fl-inline\">a_n</span> must have a zero multiplier. Hence</p><span class=\"fl-display\">\\alpha n=1,\\quad \\varepsilon=-1/n^2,\\quad E_n=-E_R/n^2.</span><p>The levels accumulate from below at zero. Positive energies describe the scattering continuum, with different asymptotic boundary conditions.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Derives the asymptotic equation. Chooses positive decay rate. Uses regularity to eliminate the constant term.</li><li><b>Part (b), 3 points.</b> Determines the decay parameter. Computes the next two coefficients. Reconstructs the reduced solution.</li><li><b>Part (c), 3 points.</b> Finds the large-order ratio. Identifies the exponential growth. Tests the full solution for integrability.</li><li><b>Part (d), 3 points.</b> Sets the numerator to zero. Obtains the signed spectrum. Identifies the continuum threshold.</li></ul><h4>Alternative approach</h4><p>Starting the polynomial for <i>ψ</i> rather than <i>f</i> is acceptable if the shifted powers and recurrence are handled consistently.</p><h4>Common errors</h4><p>Common errors are assuming the exponential alone guarantees normalization, setting the recurrence denominator to zero, or forgetting that <i>α</i> is positive for the selected decaying branch.</p>"
 },
 "FRQ-05": {
  "page": 22,
  "why": "<p><b>(a)</b> With <span class=\"fl-inline\">\\rho=r/a_0</span>, omit one normalization constant for each spatial amplitude.</p><span class=\"fl-display\">\\psi_{1s}\\propto e^{-\\rho},\\quad \\psi_{2s}\\propto(1-\\rho/2)e^{-\\rho/2},</span><span class=\"fl-display\">\\psi_{3s}\\propto(1-2\\rho/3+2\\rho^2/27)e^{-\\rho/3}.</span><p>The first has no node, the second one at <span class=\"fl-inline\">\\rho=2</span>, and the third two at <span class=\"fl-inline\">\\rho=(9\\pm3\\sqrt3)/2</span>. The exponentials never vanish at finite radius.</p><p><b>(b)</b> The point density <span class=\"fl-inline\">e^{-2\\rho}</span> up to scale is largest at zero. For equal shell widths include the area factor. Differentiating the radial density gives</p><span class=\"fl-display\">\\frac{d}{d\\rho}(\\rho^2e^{-2\\rho})=2\\rho(1-\\rho)e^{-2\\rho}.</span><p>The slope changes from positive to negative at <span class=\"fl-inline\">\\rho=1</span>, giving <span class=\"fl-inline\">r=a_0</span>. The radial density itself vanishes at zero.</p><p><b>(c)</b> The real <span class=\"fl-inline\">2s</span> amplitude changes sign across the nodal sphere, a phase difference of <span class=\"fl-inline\">\\pi</span>. Squaring gives zero on the sphere and positive density on both sides. The electron's charge stays fixed and the node is a property of this state, with no material barrier there.</p><p><b>(d)</b> Prepare many copies, record one radius per copy and normalize counts in equally wide shells. The <span class=\"fl-inline\">1s</span> data have one maximum. The <span class=\"fl-inline\">2s</span> data have two maxima separated by a minimum at <span class=\"fl-inline\">2a_0</span> in the narrow-bin limit. A bin straddling the node includes nearby nonzero density, so look for the dip deepening as resolution improves.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Gives the three exponential scales. Supplies the three polynomial factors. Counts the positive radial zeros.</li><li><b>Part (b), 3 points.</b> Locates the point-density maximum. Includes shell area. Derives the nonzero maximum.</li><li><b>Part (c), 3 points.</b> Gives the phase change. Explains the Born density. Avoids a charge reversal or a physical wall.</li><li><b>Part (d), 3 points.</b> Specifies repeated position sampling. Distinguishes one peak from two. Locates the dip and accounts for resolution.</li></ul><h4>Alternative approach</h4><p>Equivalent normalized Laguerre-polynomial forms are acceptable, provided the radius convention and node positions are made explicit.</p><h4>Common errors</h4><p>Errors include plotting <i>|ψ|<sup>2</sup></i> as if it were probability per unit radius, counting a sign reversal as negative probability, or inferring node number from the exponential alone.</p>"
 },
 "FRQ-06": {
  "page": 23,
  "why": "<p><b>(a)</b> A rotation about the viewing direction fixes the point being observed. A nonzero value of a scalar orbital there must be invariant under that rotation. In the basis with this direction as its axis only the zero-projection component can contribute. The angular amplitude is therefore proportional to <span class=\"fl-inline\">\\langle\\ell,0|R|\\ell,m\\rangle</span>.</p><p><b>(b)</b> For <span class=\"fl-inline\">\\ell=1,m=0</span> the overlap is <span class=\"fl-inline\">\\cos\\theta</span>. Put <span class=\"fl-inline\">u=\\cos\\theta</span>. Its squared integral is <span class=\"fl-inline\">2\\pi\\int_{-1}^1u^2du=4\\pi/3</span>, giving</p><span class=\"fl-display\">Y_{10}=\\sqrt{\\frac3{4\\pi}}\\cos\\theta,\\quad p_\\Omega=\\frac3{4\\pi}\\cos^2\\theta.</span><p>Both poles are maxima and the equator is a node.</p><p><b>(c)</b> Rotating the prepared axis to <span class=\"fl-inline\">x</span> replaces <span class=\"fl-inline\">z/r</span> by <span class=\"fl-inline\">x/r=\\sin\\theta\\cos\\phi</span>. The normalization is unchanged. Opposite lobes lie along the two <span class=\"fl-inline\">x</span> directions with the <span class=\"fl-inline\">yz</span> plane between them.</p><p><b>(d)</b> The coherent <span class=\"fl-inline\">p_x</span> state has density <span class=\"fl-inline\">3\\sin^2\\theta\\cos^2\\phi/(4\\pi)</span>. The equal mixture of the two extreme projections gives <span class=\"fl-inline\">3\\sin^2\\theta/(8\\pi)</span>, independent of azimuth. A measurement along <span class=\"fl-inline\">y</span> gives a node only for the pure state, even though both preparations give equal <span class=\"fl-inline\">L_z=\\pm\\hbar</span> counts.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identifies the fixed direction. Selects zero projection about that direction. Uses a rotation overlap.</li><li><b>Part (b), 3 points.</b> Finds the angular factor. Normalizes with solid angle. Gives the density and node.</li><li><b>Part (c), 3 points.</b> Rotates the coordinate factor. Locates the new plane. Identifies the lobe orientation and phase relation.</li><li><b>Part (d), 3 points.</b> Compares identical projection statistics. Distinguishes the interference terms. Proposes a directional measurement.</li></ul><h4>Alternative approach</h4><p>Any consistent spherical-harmonic phase convention is acceptable; observable densities and nodes must agree after the corresponding coefficient changes.</p><h4>Common errors</h4><p>Common errors are treating a rotation as relabeling probabilities, identifying <i>p<sub>x</sub></i> with a single <i>L<sub>z</sub></i> eigenstate, or claiming the lobe sign is measurable without interference.</p>"
 },
 "FRQ-07": {
  "page": 24,
  "why": "<p><b>(a)</b> Inversion preserves radius. A spherical harmonic of degree <span class=\"fl-inline\">\\ell</span> obeys</p><span class=\"fl-display\">Y_{\\ell m}(-\\hat{\\mathbf r})=(-1)^\\ell Y_{\\ell m}(\\hat{\\mathbf r}).</span><p>The <span class=\"fl-inline\">s,p,d</span> signs are respectively <span class=\"fl-inline\">+,-,+</span>.</p><p><b>(b)</b> For a real <span class=\"fl-inline\">p</span> state along a unit vector <span class=\"fl-inline\">\\hat{\\mathbf n}</span> the angular factor is <span class=\"fl-inline\">\\hat{\\mathbf n}\\cdot\\hat{\\mathbf r}</span>. It vanishes in the plane through the origin perpendicular to <span class=\"fl-inline\">\\hat{\\mathbf n}</span>. Opposite lobes reverse sign and have equal nonnegative densities at inversion-related points.</p><p><b>(c)</b> Under inversion the dipole matrix element obeys</p><span class=\"fl-display\">D_{fi}=-(-1)^{\\ell_i+\\ell_f}D_{fi}.</span><p>Thus <span class=\"fl-inline\">s</span> to <span class=\"fl-inline\">p</span> and <span class=\"fl-inline\">p</span> to <span class=\"fl-inline\">d</span> can survive this test. For <span class=\"fl-inline\">s</span> to <span class=\"fl-inline\">d</span> the factor is <span class=\"fl-inline\">-1</span>, forcing zero. Other angular constraints or a radial cancellation can still eliminate a parity-allowed transition.</p><p><b>(d)</b> Every <span class=\"fl-inline\">m</span> for a fixed <span class=\"fl-inline\">\\ell</span> acquires the same sign. By linearity one can factor that sign out of any real or complex combination within the subshell. Rotating the axis only mixes the <span class=\"fl-inline\">m</span> coefficients and leaves the parity unchanged.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Leaves the radial factor unchanged. Gives the harmonic transformation. Classifies all three subshells.</li><li><b>Part (b), 3 points.</b> Writes an oriented amplitude. Identifies the nodal plane. Interprets the opposite signs.</li><li><b>Part (c), 3 points.</b> Includes the odd operator. Identifies the two parity-allowed pairs. Demonstrates the forbidden integral.</li><li><b>Part (d), 3 points.</b> Shows independence of projection. Extends to superpositions. Explains invariance under rotation.</li></ul><h4>Alternative approach</h4><p>A direct variable-change proof in the spatial integral is acceptable instead of invoking named selection rules.</p><h4>Common errors</h4><p>Errors include assigning parity from m, claiming a sign change gives negative probability, or treating parity permission as proof that every geometrically allowed matrix element is nonzero.</p>"
 },
 "FRQ-08": {
  "page": 25,
  "why": "<p><b>(a)</b> Write <span class=\"fl-inline\">\\psi=F(r)Y(\\theta,\\phi)</span>. Divide the eigenvalue equation by the product away from nodes and multiply by <span class=\"fl-inline\">r^2</span> to obtain</p><span class=\"fl-display\">\\frac{r(rF)''}{F}+\\frac{2m_e r^2}{\\hbar^2}\\left(E+\\frac\\kappa r\\right)</span><span class=\"fl-display\">=-\\frac{\\Delta_\\Omega Y}{Y}=K.</span><p>Varying the angles leaves the radial expression fixed. Varying the radius leaves the angular expression fixed. A constant is the only common value.</p><p><b>(b)</b> Use <span class=\"fl-inline\">Y_{\\ell\\ell}\\propto\\sin^\\ell\\theta\\,e^{i\\ell\\phi}</span>. The polar part of <span class=\"fl-inline\">\\Delta_\\Omega</span> gives <span class=\"fl-inline\">(\\ell^2\\cot^2\\theta-\\ell)Y</span> and the azimuthal part gives <span class=\"fl-inline\">-\\ell^2\\csc^2\\theta\\,Y</span>. Their sum is <span class=\"fl-inline\">-\\ell(\\ell+1)Y</span>. Rotational symmetry gives the same result for all <span class=\"fl-inline\">m</span>. With <span class=\"fl-inline\">u=rF</span>,</p><span class=\"fl-display\">-\\frac{\\hbar^2}{2m_e}u''+\\left[\\frac{\\ell(\\ell+1)\\hbar^2}{2m_e r^2}-\\frac\\kappa r\\right]u=Eu.</span><p><b>(c)</b> Inserting <span class=\"fl-inline\">F\\sim r^s</span> and matching terms in <span class=\"fl-inline\">r^{s-2}</span> gives <span class=\"fl-inline\">s(s+1)=\\ell(\\ell+1)</span>. The roots are <span class=\"fl-inline\">\\ell</span> and <span class=\"fl-inline\">-\\ell-1</span>. Choose <span class=\"fl-inline\">\\ell</span> for regularity. Even for <span class=\"fl-inline\">\\ell=0</span>, where <span class=\"fl-inline\">1/r</span> is locally square integrable, the singular branch violates the Coulomb origin condition.</p><p><b>(d)</b> The inverse-square term represents angular kinetic energy. An <span class=\"fl-inline\">s</span> state can have finite density at the nucleus. A <span class=\"fl-inline\">d</span> amplitude starts at <span class=\"fl-inline\">r^2</span> and its density at <span class=\"fl-inline\">r^4</span>, so it has much less weight near the nucleus.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Separates the product. Isolates radius and angle dependence. Argues for a common constant.</li><li><b>Part (b), 3 points.</b> Evaluates the angular derivatives or equivalent operator. Obtains <span class=\"fl-inline\">K=\\ell(\\ell+1)</span>. Writes the radial equation with the positive barrier.</li><li><b>Part (c), 3 points.</b> Balances the leading powers. Gives both roots. Uses the regular boundary condition.</li><li><b>Part (d), 3 points.</b> Explains the source of the barrier. States the <span class=\"fl-inline\">s</span> behavior. Relates the <span class=\"fl-inline\">d</span> amplitude to its density.</li></ul><h4>Alternative approach</h4><p>A derivation from the <i>L<sup>2</sup></i> operator eigenvalue rather than direct angular differentiation is fully acceptable.</p><h4>Common errors</h4><p>Common mistakes are replacing <i>l(l+1)</i> by <i>l<sup>2</sup></i>, choosing the singular radial branch, or interpreting the pseudopotential as a new charged particle.</p>"
 },
 "FRQ-09": {
  "page": 26,
  "why": "<p><b>(a)</b> Regularity gives <span class=\"fl-inline\">F_\\ell\\sim r^\\ell</span>, so <span class=\"fl-inline\">u=rF_\\ell</span> starts at power <span class=\"fl-inline\">\\ell+1</span>. Factor the multiplier as <span class=\"fl-inline\">(k-\\ell)(k+\\ell+1)</span>. At <span class=\"fl-inline\">k=\\ell</span> the lower coefficients are already zero, and the equation reads <span class=\"fl-inline\">0=0</span>. Choose <span class=\"fl-inline\">a_{\\ell+1}</span> freely and start iterating at <span class=\"fl-inline\">k=\\ell+1</span>.</p><p><b>(b)</b> At large <span class=\"fl-inline\">k</span> the ratio of successive coefficients approaches <span class=\"fl-inline\">2\\alpha/k</span>. An infinite regular series would undo the decay. At the final nonzero index <span class=\"fl-inline\">n</span> the multiplier of <span class=\"fl-inline\">a_n</span> on the right must vanish.</p><span class=\"fl-display\">\\alpha n=1,\\qquad E=-\\alpha^2E_R=-E_R/n^2.</span><p><b>(c)</b> The final power cannot come before the initial one. With integer orbital labels this requires</p><span class=\"fl-display\">n=1,2,\\ldots,\\quad 0\\le\\ell&lt;n,\\quad -\\ell\\le m\\le\\ell.</span><p>The third shell contains <span class=\"fl-inline\">3s</span> with <span class=\"fl-inline\">m=0</span>, <span class=\"fl-inline\">3p</span> with <span class=\"fl-inline\">m=-1,0,1</span>, and <span class=\"fl-inline\">3d</span> with <span class=\"fl-inline\">m=-2,\\ldots,2</span>, giving nine spatial states.</p><p><b>(d)</b> Spherical symmetry provides separation and <span class=\"fl-inline\">2\\ell+1</span> projections. For regular solutions in potentials less singular than <span class=\"fl-inline\">1/r^2</span> at zero the leading radial power is generally <span class=\"fl-inline\">r^\\ell</span>. The exact inverse-square spectrum and the equality of all <span class=\"fl-inline\">\\ell</span> energies in one hydrogen shell follow from the Coulomb interaction. A general central force can split those energies.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Uses the reduced radial power. Identifies the vanishing factor. Seeds the regular series without dividing by zero.</li><li><b>Part (b), 3 points.</b> Connects termination to decay. Stops at the numerator zero. Gives the energy.</li><li><b>Part (c), 3 points.</b> Constrains the principal and orbital labels. Gives the magnetic range. Enumerates the third shell.</li><li><b>Part (d), 3 points.</b> Identifies rotational consequences. Qualifies the origin behavior. Identifies the Coulomb energy law and degeneracy.</li></ul><h4>Alternative approach</h4><p>Equivalent indexing that begins the polynomial at zero is acceptable if the correspondence between the polynomial power and <i>rF<sub>l</sub></i> is stated.</p><h4>Common errors</h4><p>Errors include reading a zero denominator as a termination condition, allowing <i>l=n</i>, or exporting the Coulomb energy degeneracy to every central field.</p>"
 },
 "FRQ-10": {
  "page": 26,
  "why": "<p><b>(a)</b> Each <span class=\"fl-inline\">\\ell</span> supplies <span class=\"fl-inline\">2\\ell+1</span> spatial states. For <span class=\"fl-inline\">n=4</span> the labels <span class=\"fl-inline\">0,1,2,3</span> give</p><span class=\"fl-display\">\\sum_{\\ell=0}^3(2\\ell+1)=1+3+5+7=16.</span><p>Both signs of each nonzero projection are included.</p><p><b>(b)</b> Add two spin projections for each spatial function, giving 32 choices for a single electron. If many independent electrons had access to these spin orbitals, exclusion would allow at most one per complete label, hence capacity 32. Real screening can split their one-electron energies.</p><p><b>(c)</b> Within <span class=\"fl-inline\">4p</span> suppress the common radial function and choose the real orbital</p><span class=\"fl-display\">|4p_x\\rangle=\\frac{|4,1,-1\\rangle-|4,1,1\\rangle}{\\sqrt2}.</span><p>Each component evolves with the same <span class=\"fl-inline\">e^{-iE_4t/\\hbar}</span>, so the relative phase and directional density stay fixed.</p><p><b>(d)</b> A magnetic field distinguishes orbital and spin projections in an uncoupled basis. Spin-orbit interaction can split <span class=\"fl-inline\">j=\\ell\\pm1/2</span> for <span class=\"fl-inline\">\\ell&gt;0</span>. A static electric field along <span class=\"fl-inline\">z</span> mixes opposite-parity orbital states of common <span class=\"fl-inline\">m</span> and can split the resulting combinations. Relativistic and radiative corrections supply other departures from the ideal spectrum.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Lists the orbital labels. Uses magnetic multiplicities. Computes sixteen spatial states.</li><li><b>Part (b), 3 points.</b> Counts both spin projections. Distinguishes alternative states from simultaneous occupants. Applies exclusion to capacity.</li><li><b>Part (c), 3 points.</b> Uses a normalized combination. Selects a real orientation. Factors out the common time phase.</li><li><b>Part (d), 3 points.</b> Identifies the magnetic labels. Relates spin-orbit splitting to total angular momentum. Explains how a directional electric field mixes states.</li></ul><h4>Alternative approach</h4><p>State counting via the identity <i>Σ<sub>l=0</sub><sup>n-1</sup>(2l+1)=n<sup>2</sup></i> or by explicitly listing every multiplet is acceptable.</p><h4>Common errors</h4><p>Typical errors are doubling signed m-values twice, counting spin inside <i>n<sup>2</sup></i>, or asserting that a superposition of nondegenerate energies would have a stationary density.</p>"
 },
 "FRQ-11": {
  "page": 27,
  "why": "<p><b>(a)</b> Use <span class=\"fl-inline\">n_r=n-\\ell-1</span> and <span class=\"fl-inline\">R_{n\\ell}\\sim r^\\ell</span>. For <span class=\"fl-inline\">3s</span> there are two radial nodes and a constant leading term. For <span class=\"fl-inline\">3p</span> there is one radial node and a linear leading term. For <span class=\"fl-inline\">3d</span> there are no radial nodes and the leading term is quadratic. The ideal binding energies are equal.</p><p><b>(b)</b> A radial zero makes a spherical surface. An angular zero depends on direction, giving planes or cones through the center for familiar real orbitals. Colors can show a sign reversal across a simple node. A density plot keeps the zero but loses the sign. An isosurface shows a chosen level and omits the outer tail.</p><p><b>(c)</b> The equal-magnitude <span class=\"fl-inline\">m=\\pm1</span> terms of <span class=\"fl-inline\">2p_x</span> both have <span class=\"fl-inline\">\\ell=1</span>, hence <span class=\"fl-inline\">L^2=2\\hbar^2</span>. Their <span class=\"fl-inline\">L_z</span> values differ.</p><span class=\"fl-display\">\\langle L_z\\rangle=0,\\qquad (\\Delta L_z)^2=\\hbar^2.</span><p>The positive variance demonstrates that this orbital has no sharp <span class=\"fl-inline\">L_z</span>.</p><p><b>(d)</b> For a weak perturbation approximately constant inside a very small radius <span class=\"fl-inline\">b</span>, the first-order shift is proportional to the probability there. Its leading power is <span class=\"fl-inline\">b^{2\\ell+3}</span>, giving <span class=\"fl-inline\">b^3,b^5,b^7</span> respectively. Typical sensitivity therefore falls from <span class=\"fl-inline\">3s</span> to <span class=\"fl-inline\">3p</span> to <span class=\"fl-inline\">3d</span>. A strict point contact leaves only the first.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Gives both <span class=\"fl-inline\">3s</span> features. Gives both <span class=\"fl-inline\">3p</span> features. Gives both <span class=\"fl-inline\">3d</span> features.</li><li><b>Part (b), 3 points.</b> Identifies spherical nodes. Identifies angular nodes. Compares signs and zeros in the two displays.</li><li><b>Part (c), 3 points.</b> Identifies the two coherent components. Computes the definite squared angular momentum. Shows the spread of projections.</li><li><b>Part (d), 3 points.</b> Connects the shift to integrated core probability. Derives the increasing radial powers. Ranks the three states for a small finite core.</li></ul><h4>Alternative approach</h4><p>Any equivalent real-orbital phase convention is acceptable, and angular-node descriptions may use either Cartesian planes or spherical-harmonic language.</p><h4>Common errors</h4><p>Common errors are counting angular nodes as radial nodes, treating orbital contour surfaces as walls, or claiming equal energy forces identical probability density.</p>"
 },
 "FRQ-12": {
  "page": 28,
  "why": "<p><b>(a)</b> Each electron feels the attraction to charge <span class=\"fl-inline\">+2e</span>. The electron pair contributes one repulsive interaction with <span class=\"fl-inline\">r_{12}=|\\mathbf r_1-\\mathbf r_2|</span>.</p><span class=\"fl-display\">H=\\sum_{i=1}^2\\left(-\\frac{\\hbar^2}{2m_e}\\nabla_i^2-\\frac{2\\kappa}{r_i}\\right)+\\frac{\\kappa}{r_{12}}.</span><p>The last term couples their two positions.</p><p><b>(b)</b> Divide the putative product equation by <span class=\"fl-inline\">\\phi_1(\\mathbf r_1)\\phi_2(\\mathbf r_2)</span> where it is nonzero. For hydrogenic orbitals the one-body pieces give <span class=\"fl-inline\">E_1+E_2</span>, while <span class=\"fl-inline\">\\kappa/r_{12}</span> varies with the relative angle even at fixed radii. Their sum cannot be a constant eigenvalue.</p><p><b>(c)</b> Use the same <span class=\"fl-inline\">1s</span> orbital for both electrons and form the normalized spin singlet.</p><span class=\"fl-display\">\\Psi=\\phi_{1s}(\\mathbf r_1)\\phi_{1s}(\\mathbf r_2)</span><span class=\"fl-display\">{}\\times\\frac{|\\uparrow\\downarrow\\rangle-|\\downarrow\\uparrow\\rangle}{\\sqrt2}.</span><p>Exchange preserves the spatial factor and changes the spin sign, giving the required fermion antisymmetry.</p><p><b>(d)</b> An average spherical field replaces the instantaneous pair repulsion by a screened one-body potential. It captures average screening but misses the adjustment of the conditional density around the other electron. This affects the pair distribution and the binding energy.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Includes two kinetic energies. Gives both attractions with the charge factor. Adds one positive pair interaction.</li><li><b>Part (b), 3 points.</b> Tests a product by substitution. Demonstrates dependence on the relative coordinate. Explains why separation fails.</li><li><b>Part (c), 3 points.</b> Gives the shared spatial product. Constructs the singlet. Checks the total exchange sign.</li><li><b>Part (d), 3 points.</b> Describes the average field. Retains screening. Gives a specific missing pair effect.</li></ul><h4>Alternative approach</h4><p>Atomic units or the chapter's <i>e<sup>2</sup></i> notation are acceptable when the sign and every pair interaction are clear.</p><h4>Common errors</h4><p>Errors include omitting the repulsive term, saying opposite spins make electrons distinguishable, or claiming a mean field exactly reproduces their joint probability.</p>"
 },
 "FRQ-13": {
  "page": 29,
  "why": "<p><b>(a)</b> At fixed <span class=\"fl-inline\">n,\\ell</span>, take <span class=\"fl-inline\">m=-\\ell,\\ldots,\\ell</span>. Each of the <span class=\"fl-inline\">2\\ell+1</span> spatial functions can be combined with <span class=\"fl-inline\">m_s=\\pm1/2</span>. Exclusion allows one occupant per complete spin orbital.</p><span class=\"fl-display\">C_\\ell=2(2\\ell+1),\\quad (C_s,C_p,C_d)=(2,6,10).</span><p><b>(b)</b> The <span class=\"fl-inline\">n=1</span> shell has only <span class=\"fl-inline\">\\ell=m=0</span>. The two helium electrons occupy the two <span class=\"fl-inline\">1s</span> spin orbitals, using a singlet spin state for the symmetric spatial product. A third electron has no independent <span class=\"fl-inline\">1s</span> spin orbital left, even with a larger nuclear charge.</p><p><b>(c)</b> In lithium the <span class=\"fl-inline\">2s</span> function can approach a nonzero value at the nucleus, while the <span class=\"fl-inline\">2p</span> radial function starts linearly. The <span class=\"fl-inline\">2s</span> electron penetrates the <span class=\"fl-inline\">1s^2</span> core and feels a larger effective nuclear charge there. This breaks the ideal Coulomb degeneracy in favor of <span class=\"fl-inline\">1s^2 2s^1</span>.</p><p><b>(d)</b> First ionization leaves <span class=\"fl-inline\">\\mathrm{Li}^+</span> in a compact <span class=\"fl-inline\">1s^2</span> configuration. The outer electron provided little screening in the core, but removing its repulsion allows the core orbitals to relax. A quantitative ionization energy needs the difference between relaxed neutral and ionic total energies, including their different correlation energies.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Counts the magnetic states. Includes spin and exclusion. Computes the three capacities.</li><li><b>Part (b), 3 points.</b> Identifies the unique spatial orbital. Pairs the spin states antisymmetrically. Explains why a third label is unavailable.</li><li><b>Part (c), 3 points.</b> Compares the origin powers. Connects penetration to weaker screening. Predicts the lithium configuration.</li><li><b>Part (d), 3 points.</b> Identifies the residual ion. Describes the change in repulsion or screening. Requires relaxation and correlation for accurate energies.</li></ul><h4>Alternative approach</h4><p>A Pauli argument formulated with antisymmetrized determinants instead of spin-orbital boxes is acceptable and more complete.</p><h4>Common errors</h4><p>Typical errors are giving an s-subshell more than two states, treating penetration as tunneling through a hard core, or retaining hydrogenic 2s-2p degeneracy after screening.</p>"
 },
 "FRQ-14": {
  "page": 30,
  "why": "<p><b>(a)</b> Suppress the common <span class=\"fl-inline\">1s^2</span> core. Lithium and beryllium have <span class=\"fl-inline\">2s^1</span> and <span class=\"fl-inline\">2s^2</span>. The six atoms B, C, N, O, F and Ne have <span class=\"fl-inline\">2s^2 2p^q</span> with <span class=\"fl-inline\">q=1,2,3,4,5,6</span> in order. One <span class=\"fl-inline\">s</span> function holds two electrons, and three <span class=\"fl-inline\">p</span> functions hold six.</p><p><b>(b)</b> Within the nearly degenerate <span class=\"fl-inline\">p</span> orbitals the first three electrons can occupy different functions with parallel spins. The corresponding spatial antisymmetry lowers the probability of close like-spin pairs, gaining exchange energy. The fourth electron must pair with opposite spin in one of the three functions.</p><p><b>(c)</b> Across the period the rising nuclear charge generally strengthens valence binding. Removing a <span class=\"fl-inline\">2p</span> electron from nitrogen breaks a half-filled set. Removing one from oxygen relieves the extra repulsion of the first pair and leaves a half-filled set, producing a local decrease.</p><p><b>(d)</b> The exact antisymmetric state can contain several configurations whose amplitudes depend on electron separations. Also, changing occupancy changes screening and lets the orbitals readjust. A fixed set of boxes omits both effects.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Gives Li and Be. Maps B through Ne. Justifies both capacity limits.</li><li><b>Part (b), 3 points.</b> Uses the small orbital energy differences. Explains the exchange advantage. Applies exclusion at the first forced pair.</li><li><b>Part (c), 3 points.</b> Predicts the broad trend. Identifies the two initial occupancies. Explains the local drop through the ionic configurations.</li><li><b>Part (d), 3 points.</b> Identifies configuration mixing. Connects correlation to the pair interaction. Describes orbital relaxation.</li></ul><h4>Alternative approach</h4><p>Equivalent spectroscopic configurations such as <i>[He]2s<sup>2</sup>2p<sup>k</sup></i> are acceptable when each electron count is correct.</p><h4>Common errors</h4><p>Errors include pairing p-electrons before all three orientations are used, interpreting boxes as classical locations, or claiming ionization energy must increase without exceptions.</p>"
 },
 "FRQ-15": {
  "page": 31,
  "why": "<p><b>(a)</b> Replace the <span class=\"fl-inline\">1s^2</span> core by a neon core and increase the valence principal label from two to three. The pairs Li and Na, Be and Mg have <span class=\"fl-inline\">ns^1</span> and <span class=\"fl-inline\">ns^2</span> respectively. For the rest use <span class=\"fl-inline\">ns^2np^q</span>.</p><span class=\"fl-display\">\\begin{array}{c|cccccc}q&amp;1&amp;2&amp;3&amp;4&amp;5&amp;6\\\\ \\hline n=2&amp;\\mathrm B&amp;\\mathrm C&amp;\\mathrm N&amp;\\mathrm O&amp;\\mathrm F&amp;\\mathrm{Ne}\\\\ n=3&amp;\\mathrm{Al}&amp;\\mathrm{Si}&amp;\\mathrm P&amp;\\mathrm S&amp;\\mathrm{Cl}&amp;\\mathrm{Ar}\\end{array}</span><p><b>(b)</b> The outer electrons have the greatest spatial reach and are usually the easiest to exchange or share. Matching valence counts give similar vacancies and unpaired spins. The larger radius and different core screening in the next period allow quantitative differences in bonding and ionization.</p><p><b>(c)</b> Magnesium has <span class=\"fl-inline\">3s^2</span> with the <span class=\"fl-inline\">3p</span> subshell empty. Argon has <span class=\"fl-inline\">3s^2 3p^6</span>, closing the low-energy valence set. Adding to argon requires access to a higher set of states, and removal disrupts this stable configuration. The <span class=\"fl-inline\">3d</span> subshell need not be filled for this noble-gas pattern.</p><p><b>(d)</b> First ionization energy rises overall with increasing effective attraction. Sulfur's first <span class=\"fl-inline\">3p</span> pair makes it slightly easier to ionize than half-filled phosphorus, echoing the second-period oxygen anomaly. The exact size of this difference depends on many-electron energies.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identifies the new core. Pairs the <span class=\"fl-inline\">s</span>-block configurations. Maps all six <span class=\"fl-inline\">p</span> occupations.</li><li><b>Part (b), 3 points.</b> Identifies valence participation. Relates recurring vacancies to chemistry. Allows for changes in size and screening.</li><li><b>Part (c), 3 points.</b> Contrasts the two configurations. Explains the accessible states in magnesium. Connects argon closure to its stability.</li><li><b>Part (d), 3 points.</b> Gives the trend. Identifies a specific reversal. Attributes the reversal to the relevant subshell change.</li></ul><h4>Alternative approach</h4><p>Answers may describe chemical recurrence qualitatively without invoking an octet slogan, provided the actual s and p capacities are explicit.</p><h4>Common errors</h4><p>Common errors are treating equal valence counts as identical energies, calling magnesium a noble gas, or overlooking the p-pairing anomaly.</p>"
 },
 "FRQ-16": {
  "page": 32,
  "why": "<p><b>(a)</b> Nitrogen and phosphorus end in <span class=\"fl-inline\">2p^3</span> and <span class=\"fl-inline\">3p^3</span>. Oxygen and sulfur end in <span class=\"fl-inline\">2p^4</span> and <span class=\"fl-inline\">3p^4</span>. In the three orbital slots a representative maximum-spin arrangement is</p><span class=\"fl-display\">p^3:(\\uparrow,\\uparrow,\\uparrow),\\quad p^4:(\\uparrow\\downarrow,\\uparrow,\\uparrow).</span><p>Which spatial label carries the pair is arbitrary in this simplified degenerate picture.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-3-19-16.svg\" width=\"720\" height=\"425\" alt=\"Nitrogen and phosphorus have one electron in each of the three p orbitals. Oxygen and sulfur have a fourth electron paired with opposite spin in one orbital.\"></button><figcaption>Each box represents one spatial orbital. The gold electron shares an orbital with a spin-up electron. Removing it leaves the three singly occupied orbitals of the upper row.</figcaption></figure><p><b>(b)</b> All three orbitals are singly occupied at <span class=\"fl-inline\">p^3</span>. The next electron needs an opposite-spin partner in one of them. Removing a member of this pair saves repulsion and restores the favorable half-filled pattern. This effect can outweigh the increase in attraction in both comparisons.</p><p><b>(c)</b> In each step the nucleus gains a proton. The first ionization energy compares the energies of two many-electron systems, with the free electron at rest assigned zero.</p><span class=\"fl-display\">I_1(Z)=E_Z(Z-1)-E_Z(Z).</span><p>Here <span class=\"fl-inline\">E_Z(N)</span> is the energy of <span class=\"fl-inline\">N</span> electrons at nuclear charge <span class=\"fl-inline\">Z</span>. The interaction and relaxation changes in this difference need not vary monotonically with <span class=\"fl-inline\">Z</span>.</p><p><b>(d)</b> Let <span class=\"fl-inline\">\\Delta</span> be the cost to occupy the higher orbital and <span class=\"fl-inline\">P</span> the net cost to pair in the lower one, including lost exchange. Relative to occupying the lower orbital once, the two choices differ by <span class=\"fl-inline\">\\Delta-P</span>. When <span class=\"fl-inline\">\\Delta&gt;P</span>, pairing can occur early. The original half-filled comparison must then be reevaluated in the split levels.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Gives the second-period counts. Gives the third-period counts. Shows a Pauli-allowed arrangement for each.</li><li><b>Part (b), 3 points.</b> Identifies the need for pairing. Relates pairing to interaction energy. Predicts the lower removal cost for <span class=\"fl-inline\">p^4</span>.</li><li><b>Part (c), 3 points.</b> Gives the direction of the charge change. Compares neutral and ion at fixed charge. Explains why their difference can fall.</li><li><b>Part (d), 3 points.</b> Defines competing orbital and pairing costs. Gives a threshold for early pairing. Explains why the anomaly can change.</li></ul><h4>Alternative approach</h4><p>Orbital box diagrams or a verbal occupancy statement are equally acceptable if spin pairing and the three spatial orientations are unambiguous.</p><h4>Common errors</h4><p>Errors include claiming the paired spins are identical, attributing the anomaly to lower nuclear charge, or applying the spherical filling pattern unchanged after a strong symmetry-breaking field.</p>"
 },
 "FRQ-17": {
  "page": 33,
  "why": "<p><b>(a)</b> In the neutral potential just beyond argon, <span class=\"fl-inline\">4s</span> penetrates the core and can sample stronger attraction than a <span class=\"fl-inline\">3d</span> orbital. The lower total energies initially give <span class=\"fl-inline\">\\mathrm{K}:[\\mathrm{Ar}]4s^1</span> and <span class=\"fl-inline\">\\mathrm{Ca}:[\\mathrm{Ar}]4s^2</span>. Principal number alone would give the wrong addition order.</p><p><b>(b)</b> For <span class=\"fl-inline\">\\ell=2</span> the allowed projections are <span class=\"fl-inline\">-2,-1,0,1,2</span>. With two spin labels each, <span class=\"fl-inline\">3d</span> can accommodate <span class=\"fl-inline\">2(2\\cdot2+1)=10</span> electrons. This accounts for the ten places available across the first transition series.</p><p><b>(c)</b> At fixed nuclear charge and total occupancy, let <span class=\"fl-inline\">E(d,s)</span> be the relaxed energy with <span class=\"fl-inline\">d</span> and <span class=\"fl-inline\">s</span> electrons in these two subshells. The cost to move one <span class=\"fl-inline\">s</span> electron to <span class=\"fl-inline\">d</span> is</p><span class=\"fl-display\">\\Delta E=E(d+1,s-1)-E(d,s).</span><p>Direct repulsion, exchange and screening change with the occupations. Since the initial gap is small, the sign of this difference can change across atoms and ions.</p><p><b>(d)</b> Compare photoelectron thresholds leading to different resolved ionic configurations. Finding that <span class=\"fl-inline\">4s</span> removal costs less than <span class=\"fl-inline\">3d</span> removal from a given transition atom is compatible with the earlier filling of <span class=\"fl-inline\">4s</span> in potassium. Several accessible charge states can also support variable valence.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Uses core penetration. Compares energies at the relevant occupation. Gives both configurations.</li><li><b>Part (b), 3 points.</b> Enumerates the magnetic projections. Counts the spin orbitals. Connects the capacity to the series length.</li><li><b>Part (c), 3 points.</b> Compares like total electron counts. Identifies occupation-dependent interactions. Explains an order reversal.</li><li><b>Part (d), 3 points.</b> Specifies an experiment. Identifies what energy difference is measured. Relates its possible ordering to the model.</li></ul><h4>Alternative approach</h4><p>An explanation based on self-consistent total energies rather than named penetration is acceptable when it explicitly rejects a rigid universal Aufbau order.</p><h4>Common errors</h4><p>Common errors are saying every n=3 orbital must precede n=4, counting only five total d-electrons, or assuming isolated-atom order remains fixed in every ion and compound.</p>"
 },
 "FRQ-18": {
  "page": 33,
  "why": "<p><b>(a)</b> An argon core contains 18 electrons. For chromium the two assignments both give <span class=\"fl-inline\">18+5+1=18+4+2=24</span>. For copper they give <span class=\"fl-inline\">18+10+1=18+9+2=29</span>. The rigid filling guesses are <span class=\"fl-inline\">3d^44s^2</span> and <span class=\"fl-inline\">3d^94s^2</span>.</p><p><b>(b)</b> The relevant comparison is between total energies at fixed electron number. In chromium, <span class=\"fl-inline\">3d^54s^1</span> permits one electron in each of the five <span class=\"fl-inline\">d</span> orbitals with parallel spins. In copper, <span class=\"fl-inline\">3d^{10}4s^1</span> completes the <span class=\"fl-inline\">d</span> subshell. Both can benefit from the balance of repulsion, exchange and orbital relaxation when the one-electron gap is small.</p><p><b>(c)</b> A configuration specifies integer occupation numbers for one basis description. The actual correlated state can contain several antisymmetrized configurations.</p><span class=\"fl-display\">|\\Psi\\rangle=\\sum_k c_k|\\Phi_k\\rangle,\\qquad \\sum_k |c_k|^2=1</span><p>for an orthonormal basis. The mean occupation of a subshell can then be nonintegral. No electron has a permanent identity attached to a particular orbital.</p><p><b>(d)</b> Ionization changes screening and the relaxed orbital sizes. Removing the extended <span class=\"fl-inline\">4s</span> electron from neutral copper can leave a <span class=\"fl-inline\">3d^{10}</span> ion. In a compound, neighboring charges can split the <span class=\"fl-inline\">d</span> orientations and mix atomic and ligand orbitals. The energy comparison must be repeated in that environment.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Counts the core. Checks chromium and its alternative. Checks copper and its alternative.</li><li><b>Part (b), 3 points.</b> Recognizes close energies. Explains the two different occupation advantages. Compares complete configurations.</li><li><b>Part (c), 3 points.</b> Interprets the superscripts. Allows superposition and antisymmetry. Distinguishes mean occupation from particle labels.</li><li><b>Part (d), 3 points.</b> Describes the effect of changing charge. Gives a plausible removal channel. Includes the influence of bonding.</li></ul><h4>Alternative approach</h4><p>Answers need not claim uniquely special stability of half-filled shells; a careful near-degenerate total-energy account is preferred and earns full credit.</p><h4>Common errors</h4><p>Errors include miscounting the argon core, treating textbook configurations as exact single determinants, or assuming electrons must always be removed in reverse written filling order.</p>"
 },
 "FRQ-19": {
  "page": 34,
  "why": "<p><b>(a)</b> Helium completes <span class=\"fl-inline\">1s^2</span>. Neon and argon close the outer <span class=\"fl-inline\">ns^2 np^6</span> set with <span class=\"fl-inline\">n=2,3</span>. Krypton adds a filled <span class=\"fl-inline\">3d</span> subshell between argon and its <span class=\"fl-inline\">4s^24p^6</span> closure. Its electron count checks as</p><span class=\"fl-display\">18+10+2+6=36.</span><p>Be and Mg close only the valence <span class=\"fl-inline\">s</span> subshell. The corresponding <span class=\"fl-inline\">p</span> states remain vacant.</p><p><b>(b)</b> Let <span class=\"fl-inline\">E_N</span> denote the energy at fixed nuclear charge with <span class=\"fl-inline\">N</span> electrons. With a free electron at rest as reference, removal costs <span class=\"fl-inline\">I=E_{N-1}-E_N</span>. For a compact closed set this is large. Addition must access a higher orbital and can fail to bind an extra electron. Both facts suppress ordinary charge transfer.</p><p><b>(c)</b> Magnesium has a paired <span class=\"fl-inline\">3s^2</span> configuration yet its outer electrons are comparatively easy to remove and empty <span class=\"fl-inline\">3p</span> functions can participate in bonding. A filled <span class=\"fl-inline\">s</span> pair alone therefore cannot predict a noble gas.</p><p><b>(d)</b> A field can induce a dipole and cause light scattering. Correlated fluctuations of two neutral atoms can produce a dispersion attraction. Sufficient energy can also excite or ionize a closed-shell atom.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identifies the helium exception. Describes the three valence closures. Contrasts the two alkaline earths.</li><li><b>Part (b), 3 points.</b> Defines an ionization cost. Explains why addition is unfavorable. Relates both to weak chemical activity.</li><li><b>Part (c), 3 points.</b> Gives a concrete paired example. Mentions the nearby vacant states. Connects the example to reactivity.</li><li><b>Part (d), 3 points.</b> Identifies one electromagnetic response. Gives another interaction. Explains how a neutral atom can participate.</li></ul><h4>Alternative approach</h4><p>A discussion in terms of large HOMO-LUMO or removal-addition gaps is acceptable if linked back to the shell-capacity model.</p><h4>Common errors</h4><p>Common errors are claiming closed shells eliminate all fields, treating orbital drawings as impermeable spheres, or classifying every <i>ns<sup>2</sup></i> atom as a noble gas.</p>"
 },
 "FRQ-20": {
  "page": 35,
  "why": "<p><b>(a)</b> For a spherical, spin-independent field the angular factors are still <span class=\"fl-inline\">Y_{\\ell m}</span>, with parity <span class=\"fl-inline\">(-1)^\\ell</span> and <span class=\"fl-inline\">2\\ell+1</span> projections. Radial nodes remain useful labels even though the radial functions change. Two spin projections are available per spatial orbital.</p><p><b>(b)</b> In hydrogen, states with the same <span class=\"fl-inline\">n</span> and different <span class=\"fl-inline\">\\ell</span> are degenerate. The screened potential varies with radius differently from <span class=\"fl-inline\">-\\kappa/r</span>. The shift in a given orbital depends on its radial density.</p><span class=\"fl-display\">\\Delta E_{n\\ell}\\simeq\\int_0^\\infty |R_{n\\ell}|^2\\Delta V(r)\\,r^2dr.</span><p>An <span class=\"fl-inline\">s</span> orbital can penetrate deeply into the core, where screening is weaker, lifting its degeneracy with the corresponding <span class=\"fl-inline\">p</span> state.</p><p><b>(c)</b> Exclusion gives capacity <span class=\"fl-inline\">2(2\\ell+1)</span>. In three nearly degenerate <span class=\"fl-inline\">p</span> orbitals exchange favors single occupancy before pairing, with consequences for ionization. The five <span class=\"fl-inline\">d</span> functions admit ten electrons. Competition with <span class=\"fl-inline\">4s</span> accounts for the transition series and for the chromium and copper rearrangements.</p><p><b>(d)</b> The hydrogen basis organizes capacities and recurring valence patterns. Fixed hydrogen energies omit occupation-dependent screening, nonspherical interactions and correlated motion. Relativistic corrections can also matter. Optimize antisymmetrized orbitals self-consistently, then mix configurations to improve total energies and joint probabilities.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Retains angular labels and multiplicities. Gives parity and radial information. Counts spin separately.</li><li><b>Part (b), 3 points.</b> Identifies the lost degeneracy. Explains radial screening. Links unequal penetration to different energies.</li><li><b>Part (c), 3 points.</b> Derives capacities. Explains the pairing tendency. Addresses the <span class=\"fl-inline\">4s</span> and <span class=\"fl-inline\">3d</span> competition.</li><li><b>Part (d), 3 points.</b> Identifies two useful predictions. States at least three physical limitations. Gives an improvement that addresses a limitation.</li></ul><h4>Alternative approach</h4><p>Hartree-Fock, configuration interaction, or another explicitly named improved method is acceptable when its additional physical content is accurately described.</p><h4>Common errors</h4><p>Errors include discarding hydrogen orbitals entirely, retaining exact n-only degeneracy under screening, or presenting the Aufbau sequence as a universal theorem independent of charge state.</p>"
 }
});
