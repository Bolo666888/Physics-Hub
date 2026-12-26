Feynman.add('3-19', 'lessons', [
 {
  "id": "1",
  "title": "Schrödinger's equation for the hydrogen atom",
  "page": 3,
  "groups": [
   {
    "body": "<p>How does a three-dimensional wave equation turn the attraction between one proton and one electron into a calculable stationary-state problem?</p>"
   },
   {
    "body": "<p>Fix the proton at the origin and measure energy from a separated electron and proton at rest. Keep the nonrelativistic electron kinetic energy and Coulomb attraction. This approximation omits spin, nuclear recoil, magnetic interactions and relativistic effects.</p><p>Write <span class=\"fl-inline\">\\kappa=e^2/(4\\pi\\epsilon_0)</span> in SI. The chapter writes the same Coulomb strength as <span class=\"fl-inline\">e^2</span>. The stationary spatial function is an amplitude. After normalization <span class=\"fl-inline\">|\\psi|^2</span> is the probability per unit volume.</p><span class=\"fl-display\">i\\hbar \\frac{\\partial \\Psi}{\\partial t}=\\left[-\\frac{\\hbar ^2}{2m_e}\\nabla ^2-\\frac\\kappa r\\right]\\Psi,\\quad\\Psi(\\mathbf r,t)=e^{-iEt/\\hbar }\\psi (\\mathbf r)</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>The time derivative of <span class=\"fl-inline\">e^{-iEt/\\hbar}</span> brings down <span class=\"fl-inline\">-iE/\\hbar</span>. Cancel the shared exponential to obtain</p><span class=\"fl-display\">-\\frac{\\hbar^2}{2m_e}\\nabla^2\\psi=\\left(E+\\frac{\\kappa}{r}\\right)\\psi.</span><p>With <span class=\"fl-inline\">x=r\\sin\\theta\\cos\\phi</span>, <span class=\"fl-inline\">y=r\\sin\\theta\\sin\\phi</span> and <span class=\"fl-inline\">z=r\\cos\\theta</span>, the Laplacian separates into radial and angular derivatives.</p><span class=\"fl-display\">\\nabla^2\\psi=\\frac1r\\partial_r^2(r\\psi)+\\frac1{r^2}\\Delta_\\Omega\\psi.</span><p>The potential depends on <span class=\"fl-inline\">r</span> alone, so the Hamiltonian commutes with orbital rotations. Spin-orbit and relativistic corrections can split some of the resulting Coulomb degeneracies.</p><p>To include recoil in relative motion, replace <span class=\"fl-inline\">m_e</span> by <span class=\"fl-inline\">\\mu=m_eM/(m_e+M)</span>. A finite <span class=\"fl-inline\">M</span> gives <span class=\"fl-inline\">\\mu&lt;m_e</span>. The length scale varies as <span class=\"fl-inline\">1/\\mu</span>, while the magnitude of the binding energy varies as <span class=\"fl-inline\">\\mu</span>.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The Coulomb field selects the radial coordinate, while rotational symmetry organizes angular dependence. A stationary state has a time-independent probability density even though its complex phase advances. Negative energy means only that the bound state lies below the chosen zero at infinite separation. Spectral lines arise from differences between allowed stationary energies, not from a classical electron radiating while circling the nucleus.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Every Hamiltonian term has energy units. At large <i>r</i>, the potential tends to zero and a bound solution must decay. A global phase leaves all probabilities unchanged. If <i>κ</i> is set to zero, no discrete Coulomb bound spectrum remains. The spherical and Cartesian Laplacians must agree when applied to a test function such as <i>r<sup>2</sup>=x<sup>2</sup>+y<sup>2</sup>+z<sup>2</sup></i>.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Finite proton mass, intrinsic spin, fine structure, radiative shifts, and external fields are outside this Hamiltonian. The central-field treatment is nevertheless the correct foundation for the large hydrogen energy scale and orbital shapes.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A stationary wavefunction is not a classical orbit or a charge cloud continuously smeared through space. It predicts a distribution of localized detection events, and its complex phase is essential even when its density is steady.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>This setup supports atomic spectroscopy, separation in central potentials, orbital-angular-momentum classification, and controlled estimates of recoil or relativistic corrections.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-19T-05-17.webp\" alt=\"Spherical Coordinates · x · y · z · theta · r · spherical coordinates separate radial Coulomb motion from angular momentum\"></button><figcaption>Spherical coordinates align Coulomb symmetry with radial and angular pieces of the Laplacian.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Suppose a fixed proton binds an electron in a spherically symmetric spatial state <span class=\"fl-inline\">\\psi=C e^{-r/a}</span>. Can one choose <span class=\"fl-inline\">a</span> so that the Schrödinger equation holds at every radius? For <span class=\"fl-inline\">r&gt;0</span> the radial Laplacian is <span class=\"fl-inline\">\\psi''+2\\psi'/r</span>.</p><p>Differentiate twice, insert the derivatives into the Hamiltonian and divide by the nonzero wave function.</p><span class=\"fl-display\">\\frac{H\\psi}{\\psi}=-\\frac{\\hbar^2}{2m_ea^2}+\\frac1r\\left(\\frac{\\hbar^2}{m_ea}-\\kappa\\right).</span><p>For an eigenstate this ratio must equal one constant energy. The coefficient of <span class=\"fl-inline\">1/r</span> therefore vanishes, selecting <span class=\"fl-inline\">a=\\hbar^2/(m_e\\kappa)=a_0</span>. The remaining constant is <span class=\"fl-inline\">-m_e\\kappa^2/(2\\hbar^2)</span>. The spatial variation of the kinetic term exactly cancels that of the potential.</p>",
    "heading": "Worked example - Testing an exponential directly in the hydrogen equation",
    "kind": "example"
   },
   {
    "body": "<p>Replace the proton by a fixed nucleus of charge <span class=\"fl-inline\">+2e</span> with only one bound electron. How do the exponential radius and binding energy change?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The potential strength doubles to <span class=\"fl-inline\">2\\kappa</span>. The cancellation requires <span class=\"fl-inline\">a=a_0/2</span>, and the energy is four times as negative. This scaling applies to a single electron. A second electron would introduce repulsion and change the problem.</p>"
   },
   {
    "heading": "Self-check - A deliberately light nucleus",
    "kind": "check",
    "body": "<p>Keep the Coulomb strength fixed but choose a hypothetical nucleus with mass <span class=\"fl-inline\">M=9m_e</span>. Compared with a fixed nucleus, what factors multiply the radius scale and the frequency of the same spectral line?</p>",
    "answer": "<p>Separating the center of mass replaces <span class=\"fl-inline\">m_e</span> in the internal problem by the reduced mass <span class=\"fl-inline\">\\mu=m_e M/(m_e+M)=9m_e/10</span>. For fixed Coulomb strength the radius scale varies inversely with <span class=\"fl-inline\">\\mu</span>, while every energy difference is proportional to <span class=\"fl-inline\">\\mu</span>.</p><span class=\"fl-display\">\\frac{a}{a_\\infty}=\\frac{m_e}{\\mu}=\\frac{10}{9},\\qquad \\frac{\\nu}{\\nu_\\infty}=\\frac{\\mu}{m_e}=\\frac9{10}.</span><p>Here the subscript <span class=\"fl-inline\">\\infty</span> denotes a fixed nucleus. The product <span class=\"fl-inline\">a\\nu</span> is unchanged in this comparison of internal levels, which omits recoil from emission of the photon itself.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Spherically symmetric solutions",
  "page": 5,
  "groups": [
   {
    "body": "<p>Why does requiring a finite, normalizable <i>s</i>-state convert a continuous family of formal solutions into the discrete hydrogen energies?</p>"
   },
   {
    "body": "<p>For a spherical state the angular part of the Laplacian vanishes. Use <span class=\"fl-inline\">a_0=\\hbar^2/(m_e\\kappa)</span> and <span class=\"fl-inline\">E_R=m_e\\kappa^2/(2\\hbar^2)</span> as the length and energy units. Set <span class=\"fl-inline\">\\rho=r/a_0</span>, <span class=\"fl-inline\">\\varepsilon=E/E_R</span> and <span class=\"fl-inline\">f=\\rho\\psi</span>. Then <span class=\"fl-inline\">\\kappa/a_0=2E_R</span> supplies the factor of two in the radial equation.</p><p>The regular bound solution has <span class=\"fl-inline\">f(0)=0</span>, <span class=\"fl-inline\">\\varepsilon&lt;0</span> and a decaying tail. Removing the exponential gives the following series and recurrence.</p><span class=\"fl-display\">\\frac{d^2 f}{d\\rho ^2}=-\\left(\\varepsilon+\\frac2\\rho \\right)f,\\quad f=e^{-\\alpha \\rho }\\sum_{k=1}^\\infty a_k\\rho ^k,\\quad a_{k+1}=\\frac{2(\\alpha  k-1)}{k(k+1)}a_k</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Set <span class=\"fl-inline\">\\alpha=\\sqrt{-\\varepsilon}&gt;0</span> to match the decaying solution at large radius. Put <span class=\"fl-inline\">f=e^{-\\alpha\\rho}g</span> and differentiate twice. The term <span class=\"fl-inline\">\\alpha^2g</span> cancels the energy term, leaving</p><span class=\"fl-display\">g''-2\\alpha g'+\\frac{2g}{\\rho}=0.</span><p>Matching coefficients of <span class=\"fl-inline\">\\rho^{k-1}</span> gives <span class=\"fl-inline\">k(k+1)a_{k+1}=2(\\alpha k-1)a_k</span>. A regular series that continues indefinitely has large-order ratio <span class=\"fl-inline\">2\\alpha/k</span>. It develops an <span class=\"fl-inline\">e^{2\\alpha\\rho}</span> contribution up to powers of <span class=\"fl-inline\">\\rho</span>, overwhelming the original decay.</p><p>For <span class=\"fl-inline\">\\alpha n=1</span>, <span class=\"fl-inline\">a_{n+1}</span> and every later coefficient vanish. This selects <span class=\"fl-inline\">E_n=-E_R/n^2</span>. Divide by <span class=\"fl-inline\">\\rho</span> to recover the spatial amplitudes. Their first three shapes, before normalization, are</p><span class=\"fl-display\">\\psi_{1s}\\propto e^{-\\rho},\\qquad \\psi_{2s}\\propto(1-\\rho/2)e^{-\\rho/2},</span><span class=\"fl-display\">\\psi_{3s}\\propto(1-2\\rho/3+2\\rho^2/27)e^{-\\rho/3}.</span>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Quantization is a boundary-value result: acceptable behavior at both the origin and infinity is possible only for selected energies. The amplitude may change sign across radial nodes, but probability remains nonnegative. For an <i>s</i>-state, the probability in a shell is <i>4π r<sup>2</sup>|ψ|<sup>2</sup>dr</i>. Consequently the <i>1s</i> probability density is largest at the origin while the radial probability is zero there and reaches its maximum at one Bohr radius.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>The energy approaches zero from below as <i>n→∞</i>. The <i>n=1</i> polynomial has no radial node, <i>n=2</i> has one, and <i>n=3</i> has two. Substitution of each displayed shape into the dimensionless equation checks both coefficients and energy. Multiplying by a constant changes normalization but not nodes or energy.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>This construction treats only <i>l=0</i>. Continuum states with <i>E&gt;0</i> are not obtained by the terminating bound-state series, and finite-size or relativistic effects slightly alter the ideal spectrum.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A formal infinite series is not automatically a physical state. Normalizability is a separate condition, and the most probable radius must not be confused with the point at which the density is largest.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The method illustrates nondimensionalization, asymptotic factoring, power-series recurrences, boundary-induced quantization, radial probability distributions, and node counting.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-19T-06-19.webp\" alt=\"S State Radial Functions · radius · radial amplitude · 1s 2s 3s · higher s states acquire radial nodes while remaining finite at the proton\"></button><figcaption>The first three s-state amplitudes terminate, decay, and acquire successive radial nodes.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Use the dimensionless radius <span class=\"fl-inline\">\\rho=r/a_0</span> and the regular series <span class=\"fl-inline\">f=e^{-\\alpha\\rho}\\sum a_k\\rho^k</span> for a hydrogen s state. Take <span class=\"fl-inline\">\\alpha=1/3</span> and set <span class=\"fl-inline\">a_1=1</span> temporarily. What radial polynomial follows?</p><p>In the recurrence, <span class=\"fl-inline\">k=1</span> gives <span class=\"fl-inline\">a_2=-2/3</span>. At <span class=\"fl-inline\">k=2</span> the multiplier is <span class=\"fl-inline\">-1/9</span>, giving <span class=\"fl-inline\">a_3=2/27</span>. At <span class=\"fl-inline\">k=3</span> the numerator vanishes, terminating the series. Divide <span class=\"fl-inline\">f</span> by <span class=\"fl-inline\">\\rho</span> to recover the shape of the radial wave function.</p><span class=\"fl-display\">R_{30}\\propto e^{-\\rho/3}\\left(1-\\frac{2\\rho}{3}+\\frac{2\\rho^2}{27}\\right).</span><p>The polynomial vanishes at <span class=\"fl-inline\">\\rho=(9\\pm3\\sqrt3)/2</span>, approximately 1.90 and 7.10. These two radii give spherical nodes. The overall normalization cannot change their positions.</p>",
    "heading": "Worked example - Locating both radial nodes of the 3s orbital",
    "kind": "example"
   },
   {
    "body": "<p>The reduced function <span class=\"fl-inline\">f</span> also vanishes at the origin. Why does that not count as a third node of the 3s spatial wave function?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The regular solution starts as <span class=\"fl-inline\">f\\sim\\rho</span>, so the ratio <span class=\"fl-inline\">f/\\rho</span> tends to a finite nonzero constant. The origin has vanishing shell probability because the shell area shrinks, even though the local s-state density there is nonzero.</p>"
   },
   {
    "heading": "Self-check - The slope at the nucleus",
    "kind": "check",
    "body": "<p>Normalize a regular <span class=\"fl-inline\">s</span> solution temporarily by setting <span class=\"fl-inline\">a_1=1</span>. Use the first recurrence step and the exponential to find <span class=\"fl-inline\">d\\psi/d\\rho</span> at <span class=\"fl-inline\">\\rho=0</span>. Does the answer depend on <span class=\"fl-inline\">n</span>?</p>",
    "answer": "<p>At <span class=\"fl-inline\">k=1</span> the recurrence gives <span class=\"fl-inline\">a_2=\\alpha-1</span>. Divide the reduced solution by <span class=\"fl-inline\">\\rho</span> and expand both factors.</p><span class=\"fl-display\">\\psi=(1-\\alpha\\rho+\\cdots)(1+(\\alpha-1)\\rho+\\cdots).</span><p>The linear coefficient is <span class=\"fl-inline\">-1</span> for every <span class=\"fl-inline\">n</span>. In physical units the one-sided radial derivative satisfies <span class=\"fl-inline\">\\psi'(0)=-\\psi(0)/a_0</span> for this Coulomb problem.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "States with an angular dependence",
  "page": 6,
  "groups": [
   {
    "body": "<p>How can rotational symmetry determine the allowed angular patterns without solving every angular differential equation from scratch?</p>"
   },
   {
    "body": "<p>For orbital quantum number <span class=\"fl-inline\">\\ell</span>, the magnitude associated with <span class=\"fl-inline\">L^2</span> is <span class=\"fl-inline\">\\hbar\\sqrt{\\ell(\\ell+1)}</span>. A measurement along a chosen axis gives <span class=\"fl-inline\">m\\hbar</span> with <span class=\"fl-inline\">m=-\\ell,-\\ell+1,\\ldots,\\ell</span>. The largest projection is <span class=\"fl-inline\">\\ell\\hbar</span>.</p><p>A point on the observation axis remains fixed under rotation about that axis. A scalar orbital component that is nonzero at this point must therefore have projection zero about the viewing direction. The existence of this zero component requires integer <span class=\"fl-inline\">\\ell</span>. Rotate the laboratory axis onto the observation direction and take the overlap with that component. The result is proportional to a spherical harmonic.</p><span class=\"fl-display\">\\psi _{lm}(r,\\theta ,\\phi )=\\langle  l,0|R_y(\\theta )R_z(\\phi )|l,m\\rangle  F_l(r)=\\sqrt{\\frac{4\\pi}{2l+1}}Y_{lm}(\\theta ,\\phi )F_l(r)</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For <span class=\"fl-inline\">\\ell=1</span>, the row of rotation overlaps for inputs <span class=\"fl-inline\">m=+1,0,-1</span> is</p><span class=\"fl-display\">\\left(-\\frac{\\sin\\theta\\,e^{i\\phi}}{\\sqrt2},\\cos\\theta,\\frac{\\sin\\theta\\,e^{-i\\phi}}{\\sqrt2}\\right).</span><p>The squared magnitudes sum to one at each direction. To normalize each angular function separately over the sphere, multiply each amplitude by <span class=\"fl-inline\">\\sqrt{3/(4\\pi)}</span>. The phases still matter when combining components to make a real orbital.</p><p>The sequence <span class=\"fl-inline\">\\ell=0,1,2,3,4,5</span> corresponds to <span class=\"fl-inline\">s,p,d,f,g,h</span>. Inversion sends <span class=\"fl-inline\">(\\theta,\\phi)</span> to <span class=\"fl-inline\">(\\pi-\\theta,\\phi+\\pi)</span> and gives the common factor <span class=\"fl-inline\">(-1)^\\ell</span> for a fixed multiplet. The same projection argument applies to a spin-zero particle emitted by a nucleus when its orbital angular momentum is specified.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>An orbital picture is a signed or complex amplitude pattern, not a hard-edged lobe occupied by an electron. The <i>m=0 p</i>-state has a nodal plane and opposite amplitude phase on its two sides, although both lobes have positive probability. Rotated real orbitals such as <i>p<sub>x</sub></i> and <i>p<sub>y</sub></i> are coherent combinations of the complex <i>m=±1</i> states, not those states separately.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>For fixed <i>l</i>, count exactly <i>2l+1</i> values of <i>m</i>. The squared <i>l=1,m=0</i> angular factor is proportional to <i>cos<sup>2</sup>θ</i> and vanishes in the equatorial plane. Inversion flips every <i>p</i>-amplitude and preserves every <i>d</i>-amplitude. Any normalized rotation among degenerate <i>m</i>-states preserves total probability.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The discussion concerns orbital rather than intrinsic electron spin. External nonspherical fields can select an axis and mix or split angular states. Radial behavior remains to be determined from the radial equation.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The sign on an orbital lobe is not electric charge and not a negative probability. It records amplitude phase, which becomes observable through interference or matrix elements.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Spherical harmonics organize atomic orbitals, angular emission patterns, selection-rule reasoning, multipoles, and rotations of degenerate quantum states.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-19T-08-13.webp\" alt=\"Angular Orbitals · p-x p-y p-z · real p orbitals are linear combinations inside the degenerate l=1 subspace\"></button><figcaption>Spherical-harmonic phase patterns distinguish s, p, and d angular states from their probabilities.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>At fixed <span class=\"fl-inline\">r</span> and <span class=\"fl-inline\">\\theta</span>, the real angular dependence of a <span class=\"fl-inline\">d</span> orbital is proportional to <span class=\"fl-inline\">\\sin^2\\theta\\cos(2\\phi)</span>. Which <span class=\"fl-inline\">L_z</span> readings can occur, and with what probabilities?</p><p>Resolve the azimuthal factor using exponentials.</p><span class=\"fl-display\">\\cos(2\\phi)=\\tfrac12(e^{2i\\phi}+e^{-2i\\phi}).</span><p>The operator <span class=\"fl-inline\">-i\\hbar\\partial_\\phi</span> gives eigenvalues <span class=\"fl-inline\">+2\\hbar</span> and <span class=\"fl-inline\">-2\\hbar</span> on those terms. Their polar factors have the same norm, and the two azimuthal functions are orthogonal over a full turn. Normalizing the complete state therefore gives equal probabilities. The mean is zero while <span class=\"fl-inline\">\\langle L_z^2\\rangle=4\\hbar^2</span>.</p>",
    "heading": "Worked example - Finding an angular momentum distribution without doing an integral",
    "kind": "example"
   },
   {
    "body": "<p>Replace <span class=\"fl-inline\">\\cos(2\\phi)</span> by <span class=\"fl-inline\">\\sin(2\\phi)</span>. Do the probabilities change? Which feature of the orbital would reveal the difference?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The expansion now has a relative minus sign and a common phase, with the same magnitudes. The two <span class=\"fl-inline\">L_z</span> probabilities remain one half. The angular nodes rotate by <span class=\"fl-inline\">\\pi/4</span> around <span class=\"fl-inline\">z</span>, so a measurement of position can distinguish the two patterns.</p>"
   },
   {
    "heading": "Self-check - Is the stretched state parallel to the axis?",
    "kind": "check",
    "body": "<p>Prepare the largest positive projection of a <span class=\"fl-inline\">4f</span> orbital. What fraction of its squared angular momentum lies in <span class=\"fl-inline\">L_z^2</span>? How does this fraction change for a general stretched state with <span class=\"fl-inline\">\\ell&gt;0</span>?</p>",
    "answer": "<p>A <span class=\"fl-inline\">4f</span> orbital has <span class=\"fl-inline\">\\ell=3</span>. At maximum positive projection <span class=\"fl-inline\">m=3</span>, so <span class=\"fl-inline\">L_z^2</span> has eigenvalue <span class=\"fl-inline\">9\\hbar^2</span> and <span class=\"fl-inline\">L^2</span> has eigenvalue <span class=\"fl-inline\">12\\hbar^2</span>. The fraction is <span class=\"fl-inline\">3/4</span>. For any stretched state with <span class=\"fl-inline\">\\ell&gt;0</span>,</p><span class=\"fl-display\">\\frac{\\langle L_z^2\\rangle}{\\langle L^2\\rangle}=\\frac{\\ell^2}{\\ell(\\ell+1)}=\\frac{\\ell}{\\ell+1}.</span><p>The fraction approaches one as <span class=\"fl-inline\">\\ell</span> grows. The remaining transverse contribution <span class=\"fl-inline\">\\langle L_x^2+L_y^2\\rangle=\\ell\\hbar^2</span> is positive for every such state.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "The general solution for hydrogen",
  "page": 8,
  "groups": [
   {
    "body": "<p>How do separation of variables and regularity combine the radial and angular results into every nonrelativistic hydrogen bound state?</p>"
   },
   {
    "body": "<p>Write the stationary wavefunction as a radial factor times a spherical harmonic. Substitution into the spherical Schrödinger equation separates all angle dependence from all radius dependence, so both sides equal a constant <i>K<sub>l</sub></i>. Evaluating the angular equation on a convenient highest-<i>m</i> harmonic gives <i>K<sub>l</sub>=l(l+1)</i>. The radial equation then resembles the <i>s</i>-equation plus a positive centrifugal pseudopotential.</p><span class=\"fl-display\">\\frac1r\\frac{d^2(rF_l)}{dr^2}=-\\frac{2m_e}{\\hbar ^2}\\left[E+\\frac\\kappa r-\\frac{l(l+1)\\hbar ^2}{2m_e r^2}\\right]F_l,\\quad E_n=-\\frac{E_R}{n^2}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>To see the angular eigenvalue directly, use <span class=\"fl-inline\">Y_{\\ell\\ell}\\propto e^{i\\ell\\phi}\\sin^\\ell\\theta</span>. In the angular Laplacian the polar derivative contributes <span class=\"fl-inline\">\\ell^2\\cot^2\\theta-\\ell</span> times the function. The azimuthal derivative contributes <span class=\"fl-inline\">-\\ell^2\\csc^2\\theta</span>. Their sum gives <span class=\"fl-inline\">-\\ell(\\ell+1)</span> for the angular eigenvalue, shared by every <span class=\"fl-inline\">m</span> in the multiplet.</p><p>For <span class=\"fl-inline\">F\\sim r^p</span> the leading radial powers require <span class=\"fl-inline\">p(p+1)=\\ell(\\ell+1)</span>. The regular branch starts at <span class=\"fl-inline\">p=\\ell</span>. Expand the reduced function <span class=\"fl-inline\">\\rho F</span> as an exponential times a series. Comparing coefficients gives</p><span class=\"fl-display\">[k(k+1)-\\ell(\\ell+1)]a_{k+1}=2(\\alpha k-1)a_k.</span><p>At <span class=\"fl-inline\">k=\\ell</span> the coefficient of <span class=\"fl-inline\">a_{\\ell+1}</span> vanishes, leaving this first nonzero coefficient free. At <span class=\"fl-inline\">k=n</span> the right side vanishes when <span class=\"fl-inline\">\\alpha=1/n</span>, ending the series. Thus <span class=\"fl-inline\">\\ell=0,\\ldots,n-1</span> and <span class=\"fl-inline\">m=-\\ell,\\ldots,\\ell</span>. The positive term <span class=\"fl-inline\">L^2/(2m_e r^2)</span> from angular kinetic energy explains the suppression at small radius.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>For a central potential the energy of a given radial and orbital state is independent of <span class=\"fl-inline\">m</span>. The Coulomb problem has an additional degeneracy across <span class=\"fl-inline\">\\ell</span> at fixed <span class=\"fl-inline\">n</span>. Any combination of states sharing one energy evolves by a common phase. A perturbation that preserves spherical symmetry can separate the <span class=\"fl-inline\">\\ell</span> levels while preserving the magnetic degeneracy.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>The allowed range <i>l≤ n-1</i> makes the lowest <i>p</i>-state <i>n=2</i> and the lowest <i>d</i>-state <i>n=3</i>. Summing <i>2l+1</i> over <i>l=0</i> through <i>n-1</i> gives <i>n<sup>2</sup></i> spatial states before spin. Setting <i>l=0</i> recovers the previous recurrence and radial equation. The centrifugal term dominates as <i>r→0</i> for <i>l&gt;0</i>.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The <i>n</i>-only degeneracy is broken by spin-orbit coupling, relativistic corrections, radiative effects, external fields, and non-Coulomb screening in many-electron atoms.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The quantum number <i>m</i> does not alter the radial function or Coulomb energy here, and the appearance of <i>l(l+1)</i> must not be replaced by a classical <i>l<sup>2</sup></i> guess.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The result supplies the complete orbital basis used in atomic structure, perturbation theory, spectroscopy, chemical bonding, and central-potential scattering.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-19T-09-20.webp\" alt=\"Centrifugal Effective Potential · radius · effective potential · l &gt; 0 barrier · Coulomb tail · the l(l+1) centrifugal term suppresses high-l amplitude near the origin\"></button><figcaption>The positive inverse-square angular kinetic term suppresses high-l amplitude near the origin.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>For ideal hydrogen a radial function behaves as <span class=\"fl-inline\">r^l</span> times a decaying exponential and a polynomial of degree <span class=\"fl-inline\">n-l-1</span>. Which states in the <span class=\"fl-inline\">n=4</span> shell have exactly one positive radial node, and what are their energies?</p><p>The regular radial polynomials have <span class=\"fl-inline\">n-l-1</span> positive zeros. Setting <span class=\"fl-inline\">4-l-1=1</span> gives <span class=\"fl-inline\">l=2</span>, the <span class=\"fl-inline\">4d</span> subshell. There are five values <span class=\"fl-inline\">m=-2,-1,0,1,2</span>. Each has the same radial function and a different angular factor.</p><span class=\"fl-display\">E_4=-\\frac{13.6\\,\\mathrm{eV}}{4^2}\\simeq-0.850\\,\\mathrm{eV}.</span><p>The degeneracy in <span class=\"fl-inline\">m</span> follows from rotational symmetry. In the ideal Coulomb problem other <span class=\"fl-inline\">l</span> values in this shell also share the energy even though their radial nodes differ.</p>",
    "heading": "Worked example - Selecting all hydrogen states with one radial node",
    "kind": "example"
   },
   {
    "body": "<p>Which <span class=\"fl-inline\">n=4</span> subshell has no positive radial node, and how many one-electron states does it offer when spin is included?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Zero radial nodes requires <span class=\"fl-inline\">l=n-1=3</span>, giving <span class=\"fl-inline\">4f</span>. The seven allowed <span class=\"fl-inline\">m</span> values each admit two spin projections, for fourteen complete states. Vanishing at <span class=\"fl-inline\">r=0</span> from the factor <span class=\"fl-inline\">r^3</span> is excluded from the count of positive radial nodes.</p>"
   },
   {
    "heading": "Self-check - Starting the 3p recurrence",
    "kind": "check",
    "body": "<p>Use <span class=\"fl-inline\">\\ell=1</span>, <span class=\"fl-inline\">n=3</span> and <span class=\"fl-inline\">a_2=1</span> to find <span class=\"fl-inline\">a_3</span> and <span class=\"fl-inline\">a_4</span>. At what positive radius does the spatial amplitude vanish?</p>",
    "answer": "<p>With <span class=\"fl-inline\">\\alpha=1/3</span> the step from <span class=\"fl-inline\">k=2</span> has denominator <span class=\"fl-inline\">6-2=4</span>. Thus <span class=\"fl-inline\">a_3=2(2/3-1)/4=-1/6</span>. At <span class=\"fl-inline\">k=3</span> the numerator is zero, so <span class=\"fl-inline\">a_4=0</span>. Dividing the reduced solution by <span class=\"fl-inline\">\\rho</span> gives</p><span class=\"fl-display\">F_{31}\\propto \\rho(1-\\rho/6)e^{-\\rho/3}.</span><p>The positive radial node is <span class=\"fl-inline\">r=6a_0</span>.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The hydrogen wave functions",
  "page": 9,
  "groups": [
   {
    "body": "<p>What spatial information is encoded by <i>n,l,m</i>, and how should orbital pictures, degeneracy, and nodes be interpreted?</p>"
   },
   {
    "body": "<p>The principal number <i>n≥1</i> sets the ideal Coulomb energy. For each <i>n</i>, <i>l</i> ranges from zero to <i>n-1</i>, and each <i>l</i> has <i>2l+1</i> projections. The number of radial nodes is <i>n-l-1</i>; angular nodes supply the remaining structure. The <i>1s</i> state is nondegenerate spatially, spherically symmetric, and finite at the origin. Higher <i>s</i>-states alternate amplitude sign across spherical nodes. A <i>p</i>-state has one angular nodal plane in a suitably oriented real combination, while <i>d</i>-states have more complicated angular nodes.</p><span class=\"fl-display\">\\psi _{nlm}(r,\\theta ,\\phi )=R_{nl}(r)Y_{lm}(\\theta ,\\phi ),\\quad N_\\mathrm{spatial}(n)=\\sum_{l=0}^{n-1}(2l+1)=n^2,\\quad R_{nl}(r)\\sim r^l</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>At <span class=\"fl-inline\">n=2</span> the <span class=\"fl-inline\">2s</span> state and three <span class=\"fl-inline\">2p</span> states share a common energy. Inside the <span class=\"fl-inline\">p</span> subspace write <span class=\"fl-inline\">|m\\rangle</span> for a state with <span class=\"fl-inline\">L_z=m\\hbar</span>. One real-orbital convention is <span class=\"fl-inline\">p_z=|0\\rangle</span> and</p><span class=\"fl-display\">p_x=\\frac{|-1\\rangle-|+1\\rangle}{\\sqrt2},\\qquad</span><span class=\"fl-display\">p_y=\\frac{i(|+1\\rangle+|-1\\rangle)}{\\sqrt2}.</span><p>Taking the difference of the two complex harmonics produces <span class=\"fl-inline\">\\sin\\theta\\cos\\phi</span>, while the phased sum produces <span class=\"fl-inline\">\\sin\\theta\\sin\\phi</span>. Each normalized combination remains stationary because its components have identical time factors.</p><p>The radial factor <span class=\"fl-inline\">r^\\ell</span> suppresses all nonzero-<span class=\"fl-inline\">\\ell</span> states near the nucleus. Including the volume element makes a small shell's probability proportional to <span class=\"fl-inline\">r^{2\\ell+2}dr</span> to leading order.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Orbital drawings usually show isosurfaces or qualitative high-density regions and encode phase by colors or signs. They are not electron trajectories, containers, or measurements of a permanent classical shape in an isolated spherically symmetric ensemble. Degenerate combinations allow an orbital aligned with an apparatus or bond even though the <i>L<sub>z</sub></i> basis uses complex angular functions.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>For <i>n=3</i>, state counting gives one <i>3s</i>, three <i>3p</i>, and five <i>3d</i> spatial states. Their radial-node counts are two, one, and zero. Every <i>l&gt;0</i> radial amplitude vanishes at <i>r=0</i>. A unitary change from <i>m</i>-states to real orbitals preserves orthonormality and total probability.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Pictures omit electron spin and usually suppress radial normalization and exact contour values. Weak perturbations can select particular combinations and lift degeneracy, so the preferred orbital basis depends on the physical question.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The <i>p<sub>x</sub></i> and <i>p<sub>y</sub></i> orbitals are not the <i>m=+1</i> and <i>m=-1</i> eigenstates. They are coherent superpositions, and their opposite lobe signs represent phase rather than charge.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Node counting and real-orbital construction guide chemical hybridization, transition amplitudes, field-induced splitting, and qualitative interpretation of atomic images.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-19T-11-18.webp\" alt=\"Hydrogen Energy Levels · n=1 · n=2 · n=3 · n=4 · n=5 · ionization · Coulomb levels depend on n alone and crowd toward zero energy\"></button><figcaption>Allowed l multiplets and degeneracies assemble under each ideal Coulomb principal energy.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>For a hydrogen <span class=\"fl-inline\">1s</span> state the local density is <span class=\"fl-inline\">e^{-2r/a_0}/(\\pi a_0^3)</span>. Find the probability of a position measurement outside a sphere of radius <span class=\"fl-inline\">2a_0</span>.</p><p>Every direction is equivalent. Multiply the density by the shell volume <span class=\"fl-inline\">4\\pi r^2\\,dr</span> and change variables to <span class=\"fl-inline\">u=2r/a_0</span>. The lower limit becomes 4.</p><span class=\"fl-display\">\\begin{aligned}P(r&gt;2a_0)&amp;=\\tfrac12\\int_4^\\infty u^2e^{-u}\\,du\\\\&amp;=\\tfrac12(4^2+2\\cdot4+2)e^{-4}\\\\&amp;=13e^{-4}\\simeq0.238.\\end{aligned}</span><p>Integration by parts twice supplies the polynomial factor. Almost a quarter of the measurements lie beyond that radius, even though the local density there has fallen to <span class=\"fl-inline\">e^{-4}</span> times its central value. The large shell area matters.</p>",
    "heading": "Worked example - How much of the ground state lies beyond two Bohr radii?",
    "kind": "example"
   },
   {
    "body": "<p>Does a sphere of radius <span class=\"fl-inline\">a_0</span> contain most of the probability? Reuse the integral with its new lower limit.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>No. For the boundary <span class=\"fl-inline\">r=a_0</span>, the variable <span class=\"fl-inline\">u=2r/a_0</span> starts at <span class=\"fl-inline\">2</span> in the outside integral.</p><span class=\"fl-display\">P(r&gt;a_0)=\\frac12\\int_2^\\infty u^2e^{-u}\\,du=\\frac{2^2+2(2)+2}{2}e^{-2}=5e^{-2}.</span><p>The outside probability is about <span class=\"fl-inline\">0.677</span>, leaving only <span class=\"fl-inline\">32.3\\%</span> inside. The radial probability density peaks at <span class=\"fl-inline\">a_0</span>, but the radius enclosing half the probability is larger.</p>"
   },
   {
    "heading": "Self-check - Stationary but without definite parity",
    "kind": "check",
    "body": "<p>Prepare <span class=\"fl-inline\">(|2s\\rangle+|2p_z\\rangle)/\\sqrt2</span> in ideal hydrogen. Does its density change in time? Does inversion leave the state unchanged up to a phase? What would an energy measurement give?</p>",
    "answer": "<p>Both terms carry the common phase <span class=\"fl-inline\">e^{-iE_2t/\\hbar}</span>, so the density is stationary and the measured energy is certainly <span class=\"fl-inline\">-E_R/4</span>. Inversion reverses only the <span class=\"fl-inline\">p</span> term. The resulting difference is orthogonal to the original sum. A parity measurement therefore gives the two signs with equal probability.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "The periodic table",
  "page": 11,
  "groups": [
   {
    "body": "<p>How far can hydrogenic orbitals, Pauli exclusion, screening, and electron repulsion explain recurring chemical behavior in many-electron atoms?</p>"
   },
   {
    "body": "<p>For a neutral atom with <span class=\"fl-inline\">Z</span> electrons the spatial Hamiltonian contains one nuclear attraction per electron and one repulsion per unordered electron pair. The exact wavefunction depends on all the electron coordinates, with the spin labels included when imposing fermion antisymmetry.</p><p>In a central-field approximation each electron experiences an average spherical potential. The labels <span class=\"fl-inline\">\\ell,m</span> remain useful, but screening changes the radial potential and generally separates energies at the same <span class=\"fl-inline\">n</span>. With two possible spin projections the exclusion principle gives the following capacity <span class=\"fl-inline\">C_\\ell</span>.</p><span class=\"fl-display\">H=\\sum_i\\left[-\\frac{\\hbar ^2}{2m_e}\\nabla _i^2-\\frac{Z\\kappa}{r_i}\\right]+\\sum_{i&lt;j}\\frac{\\kappa}{r_{ij}},\\quad C_l=2(2l+1)</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Helium uses both <span class=\"fl-inline\">1s</span> spin orbitals. In lithium the <span class=\"fl-inline\">2s</span> function can penetrate the core more than <span class=\"fl-inline\">2p</span> and sample a larger effective nuclear charge. Filling <span class=\"fl-inline\">2s</span> followed by <span class=\"fl-inline\">2p</span> gives the sequence through neon. Sodium through argon repeats the valence sequence with <span class=\"fl-inline\">3s</span> and <span class=\"fl-inline\">3p</span>.</p><p>Three nearly degenerate <span class=\"fl-inline\">p</span> orbitals can take three parallel-spin electrons in distinct spatial functions. The fourth must pair. The additional repulsion helps explain the drops in ionization energy at oxygen and sulfur compared with their half-filled neighbors.</p><p>Beyond argon, <span class=\"fl-inline\">4s</span> occupation is favored initially. The relative <span class=\"fl-inline\">3d</span> and <span class=\"fl-inline\">4s</span> energies change with occupancy and charge state. The close competition helps explain variable transition-metal valence and these dominant neutral configurations.</p><span class=\"fl-display\">\\mathrm{Cr}:[\\mathrm{Ar}]\\,3d^5 4s^1,\\quad \\mathrm{Cu}:[\\mathrm{Ar}]\\,3d^{10}4s^1</span><p>Gallium through krypton then fill <span class=\"fl-inline\">4p</span> over the completed <span class=\"fl-inline\">3d^{10}4s^2</span> set.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Chemical periodicity reflects repeating outer-shell patterns, but configuration labels are an approximation to correlated many-electron states. Filled low-energy shells resist both loss and gain of electrons, explaining noble-gas inactivity. A filled <i>s</i>-subshell alone is not enough: beryllium and magnesium remain reactive because their occupied outer subshells are relatively high in energy. Ionization energy is an energetic removal cost, not a direct count of filled boxes.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Capacities are two for <i>s</i>, six for <i>p</i>, and ten for <i>d</i>. H and Li have low-occupancy outer <i>s</i>-states, while He, Ne, Ar, and Kr complete low-energy shells. Nitrogen's three <i>p</i>-electrons can occupy distinct orientations before oxygen must pair. The Cr and Cu configurations test whether near-degenerate <i>4s</i> and <i>3d</i> energies are treated flexibly rather than as an inflexible filling slogan.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The mean central field omits detailed correlation, nonspherical interactions, relativistic effects, and environment-dependent orbital energies. It gives a qualitative map rather than exact ionization energies or universal configuration orderings.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Hydrogen's <i>n</i>-only energy rule does not survive screening, and the periodic table cannot be derived by blindly filling an immutable list of isolated-atom levels.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The model explains shell capacities, ionization trends, valence, noble gases, transition-metal exceptions, and why orbital penetration matters in chemical structure.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-19T-12-18.webp\" alt=\"Periodic Shell Filling · 1s 2s 2p 3s 3p 4s/3d · filling order shaped by screening and penetration · subshell capacities and near-degeneracies organize periodic chemistry\"></button><figcaption>Screening, capacity, p-shell pairing, and close 4s-3d competition organize the first 36 elements.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>An atom has a closed core and two electrons in an otherwise empty p subshell. Ignore energy splittings initially. How many distinct choices of occupied one-electron states are possible, and how many have both spins up along a specified axis?</p><p>For <span class=\"fl-inline\">l=1</span> the three spatial labels <span class=\"fl-inline\">m=-1,0,1</span> each allow two spin projections. The pair must occupy two distinct complete states, and swapping electron names does not create another occupation.</p><span class=\"fl-display\">N=\\binom62=15,\\qquad N_{\\uparrow\\uparrow}=\\binom32=3.</span><p>The three parallel-up choices necessarily use distinct spatial orbitals. The remaining twelve include three parallel-down choices and nine choices with opposite spin projections. Electron repulsion and angular-momentum coupling can split and mix these configurations.</p>",
    "heading": "Worked example - Counting available states in a partially filled p subshell",
    "kind": "example"
   },
   {
    "body": "<p>A p subshell now has four electrons. How many occupation patterns does it have? Can all four spins point up?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The three possible <span class=\"fl-inline\">m</span> values each admit two spin directions. Choosing four occupied states from these six is equivalent to specifying the two holes.</p><span class=\"fl-display\">\\binom64=\\binom62=\\frac{6\\cdot5}{2}=15.</span><p>Only three states have spin up along the chosen axis. Four electrons therefore require at least one down projection and at least one doubly occupied spatial orbital.</p>"
   },
   {
    "heading": "Self-check - Counting pair energies",
    "kind": "check",
    "body": "<p>In the full Hamiltonian, how many electron-electron repulsion terms occur for neutral lithium and for its singly charged positive ion? Does the change give the ionization energy by itself?</p>",
    "answer": "<p>Each unordered pair occurs once, giving <span class=\"fl-inline\">N(N-1)/2</span> terms for <span class=\"fl-inline\">N</span> electrons. Lithium has three and <span class=\"fl-inline\">\\mathrm{Li}^+</span> has one. Removing an electron changes the kinetic and nuclear terms as well as the repulsion and lets the remaining orbitals relax. The ionization energy requires the difference between two complete energies.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 12,
  "groups": [
   {
    "body": "<p><b>Problem.</b> For the Coulomb potential <span class=\"fl-inline\">-\\kappa/r</span> with <span class=\"fl-inline\">\\kappa=e^2/(4\\pi\\epsilon_0)</span> in SI units, derive the hydrogen length and binding-energy scales. Estimate the effect of proton motion using <span class=\"fl-inline\">m_p/m_e\\simeq1836</span>.</p><p><b>Solution.</b> For a trial exponential <span class=\"fl-inline\">e^{-r/a}</span>, applying the radial kinetic operator produces a term <span class=\"fl-inline\">\\hbar^2/(m_e a r)</span> in <span class=\"fl-inline\">H\\psi/\\psi</span>. A stationary ground-state solution requires it to cancel <span class=\"fl-inline\">-\\kappa/r</span>. This fixes</p><span class=\"fl-display\">a_0=\\frac{\\hbar^2}{m_e\\kappa}.</span><p>The remaining constant is <span class=\"fl-inline\">-\\hbar^2/(2m_e a_0^2)</span>. The positive binding scale is</p><span class=\"fl-display\">E_R=\\frac{m_e\\kappa^2}{2\\hbar^2}=\\frac{\\kappa}{2a_0}\\simeq13.6\\,\\mathrm{eV}.</span><p>The chapter's electrostatic shorthand <span class=\"fl-inline\">e^2</span> for the Coulomb coefficient already corresponds to <span class=\"fl-inline\">\\kappa</span> in SI. Use the conversion factor only once. The product <span class=\"fl-inline\">E_R a_0=\\kappa/2</span> checks the units.</p><p><b>Finite-mass check.</b> Relative motion replaces <span class=\"fl-inline\">m_e</span> by <span class=\"fl-inline\">\\mu=m_em_p/(m_e+m_p)</span>. Energies and transition frequencies scale as <span class=\"fl-inline\">\\mu/m_e</span>, so the fractional frequency change from the fixed-proton result is <span class=\"fl-inline\">-m_e/(m_e+m_p)\\simeq-5.44\\times10^{-4}</span>. The length scale increases by the reciprocal factor.</p>",
    "heading": "Worked Example 1 - Atomic units without unit mixing",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For the hydrogen <span class=\"fl-inline\">s</span>-wave recurrence with <span class=\"fl-inline\">a_1=1</span> and <span class=\"fl-inline\">\\rho=r/a_0</span>, find the <span class=\"fl-inline\">2s</span> radial polynomial. Repeat for <span class=\"fl-inline\">3s</span> and locate the radial nodes.</p><p><b>Solution.</b> Write the reduced radial function as <span class=\"fl-inline\">f=e^{-\\alpha\\rho}\\sum_{k\\ge1}a_k\\rho^k</span>. The radial amplitude is proportional to <span class=\"fl-inline\">f/\\rho</span>. Its coefficients obey</p><span class=\"fl-display\">a_{k+1}=\\frac{2(\\alpha k-1)}{k(k+1)}a_k.</span><p>For <span class=\"fl-inline\">\\alpha=1/2</span>, <span class=\"fl-inline\">a_2=-1/2</span> and <span class=\"fl-inline\">a_3=0</span>. All later terms vanish. Thus <span class=\"fl-inline\">R_{20}\\propto(1-\\rho/2)e^{-\\rho/2}</span> has a node at <span class=\"fl-inline\">\\rho=2</span> and dimensionless energy <span class=\"fl-inline\">\\varepsilon=-\\alpha^2=-1/4</span>.</p><p><b>Next state.</b> With <span class=\"fl-inline\">\\alpha=1/3</span>, the first two steps give <span class=\"fl-inline\">a_2=-2/3</span>, <span class=\"fl-inline\">a_3=2/27</span>, then <span class=\"fl-inline\">a_4=0</span>. The polynomial is</p><span class=\"fl-display\">1-\\frac{2\\rho}{3}+\\frac{2\\rho^2}{27}.</span><p>Multiplying by <span class=\"fl-inline\">27</span> and solving the quadratic gives <span class=\"fl-inline\">\\rho=(9\\pm3\\sqrt3)/2</span>. Both roots are positive. The reduced function also vanishes at zero because of its extra factor <span class=\"fl-inline\">\\rho</span>, which is not a node of the physical <span class=\"fl-inline\">s</span> amplitude there.</p>",
    "heading": "Worked Example 2 - Termination of the 2s series",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For a normalized hydrogen <span class=\"fl-inline\">1s</span> state, compare the maximum of the probability per unit volume, the maximum of the radial density and the mean radius.</p><p><b>Solution.</b> The density per volume is <span class=\"fl-inline\">|\\psi|^2=e^{-2r/a_0}/(\\pi a_0^3)</span>, greatest at the origin. A shell of thickness <span class=\"fl-inline\">dr</span> has volume <span class=\"fl-inline\">4\\pi r^2dr</span>. Multiplying by that volume gives the probability <span class=\"fl-inline\">p(r)\\,dr</span> with</p><span class=\"fl-display\">p(r)=\\frac{4r^2}{a_0^3}e^{-2r/a_0}.</span><p>Its derivative is proportional to <span class=\"fl-inline\">r(1-r/a_0)e^{-2r/a_0}</span>. The radial density vanishes at zero and infinity and peaks at <span class=\"fl-inline\">r=a_0</span>.</p><p><b>Mean check.</b> Substitute <span class=\"fl-inline\">u=2r/a_0</span> into <span class=\"fl-inline\">\\int_0^\\infty r p(r)\\,dr</span>.</p><span class=\"fl-display\">\\langle r\\rangle=\\frac{a_0}{4}\\int_0^\\infty u^3 e^{-u}\\,du</span><span class=\"fl-display\">=\\frac{3a_0}{2}.</span><p>The tail toward large radii makes the mean larger than the most probable radius. A single point at the origin has zero volume despite its high density.</p>",
    "heading": "Worked Example 3 - Density maximum versus radial maximum",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A hydrogen <span class=\"fl-inline\">p_z</span> orbital has angular amplitude <span class=\"fl-inline\">Y_{10}\\propto\\cos\\theta</span>. Compare detection in equal small solid angles near the poles and the equator at the same radius. Express the corresponding <span class=\"fl-inline\">p_x</span> direction in the magnetic basis.</p><p><b>Solution.</b> At a radius where the radial function is nonzero, the probability per solid angle scales as <span class=\"fl-inline\">|\\cos\\theta|^2</span>. Its limiting values at <span class=\"fl-inline\">\\theta=0,\\pi/2,\\pi</span> are in the ratio <span class=\"fl-inline\">1:0:1</span>. A finite bin straddling the equator can still collect counts from directions off the node.</p><p><b>Phase check.</b> Inversion sends <span class=\"fl-inline\">\\theta</span> to <span class=\"fl-inline\">\\pi-\\theta</span>. The amplitude reverses sign and the probability stays fixed. Turning the orbital axis to <span class=\"fl-inline\">x</span> replaces <span class=\"fl-inline\">\\cos\\theta</span> by <span class=\"fl-inline\">\\sin\\theta\\cos\\phi</span>. With <span class=\"fl-inline\">Y_{1,\\pm1}\\propto\\mp\\sin\\theta\\,e^{\\pm i\\phi}</span>, the normalized angular ket is</p><span class=\"fl-display\">|p_x\\rangle=\\frac{|1,-1\\rangle-|1,+1\\rangle}{\\sqrt2}.</span><p>Its nodal plane is <span class=\"fl-inline\">x=0</span>, perpendicular to the new orbital axis.</p>",
    "heading": "Worked Example 4 - Angular probability of a pz state",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Verify the angular eigenvalue <span class=\"fl-inline\">\\ell(\\ell+1)</span> using <span class=\"fl-inline\">Y_{\\ell\\ell}\\propto e^{i\\ell\\phi}\\sin^\\ell\\theta</span>. Check the <span class=\"fl-inline\">\\ell=1,m=0</span> case independently.</p><p><b>Solution.</b> For <span class=\"fl-inline\">Y=Y_{\\ell\\ell}</span> the polar derivative is <span class=\"fl-inline\">\\partial_\\theta Y=\\ell\\cot\\theta\\,Y</span>. Differentiating once more in the angular Laplacian gives</p><span class=\"fl-display\">\\frac{\\partial_\\theta(\\sin\\theta\\,\\partial_\\theta Y)}{\\sin\\theta}</span><span class=\"fl-display\">=(-\\ell+\\ell^2\\cot^2\\theta)Y.</span><p>The azimuthal term is <span class=\"fl-inline\">\\partial_\\phi^2Y/\\sin^2\\theta=-\\ell^2\\csc^2\\theta\\,Y</span>. Adding them and using <span class=\"fl-inline\">\\csc^2\\theta-\\cot^2\\theta=1</span> gives <span class=\"fl-inline\">-\\ell(\\ell+1)Y</span>. The separation constant in the radial equation is therefore <span class=\"fl-inline\">\\ell(\\ell+1)</span>.</p><p><b>Check.</b> For <span class=\"fl-inline\">\\ell=0</span> the function is constant and the result is zero. For <span class=\"fl-inline\">Y\\propto\\cos\\theta</span> the azimuthal term vanishes. The polar term is <span class=\"fl-inline\">\\partial_\\theta(-\\sin^2\\theta)/\\sin\\theta=-2\\cos\\theta</span>, giving the expected <span class=\"fl-inline\">\\ell=1</span> eigenvalue for <span class=\"fl-inline\">m=0</span>.</p>",
    "heading": "Worked Example 5 - Finding the angular separation constant",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Compare regular hydrogen <span class=\"fl-inline\">s</span>, <span class=\"fl-inline\">p</span> and <span class=\"fl-inline\">d</span> radial amplitudes near the nucleus. Which states respond in first order to a pointlike perturbation <span class=\"fl-inline\">g\\delta^{(3)}(\\mathbf r)</span>?</p><p><b>Solution.</b> Try <span class=\"fl-inline\">R_\\ell(r)\\sim r^\\nu</span>. The most singular radial derivative and angular terms scale as <span class=\"fl-inline\">r^{\\nu-2}</span>, while the Coulomb term scales as <span class=\"fl-inline\">r^{\\nu-1}</span>. Canceling the leading coefficient requires</p><span class=\"fl-display\">\\nu(\\nu+1)=\\ell(\\ell+1).</span><p>The roots are <span class=\"fl-inline\">\\ell</span> and <span class=\"fl-inline\">-\\ell-1</span>. Regularity of the ordinary Coulomb wave function selects <span class=\"fl-inline\">\\nu=\\ell</span>. The <span class=\"fl-inline\">s</span>, <span class=\"fl-inline\">p</span> and <span class=\"fl-inline\">d</span> radial factors therefore start as a constant, <span class=\"fl-inline\">r</span> and <span class=\"fl-inline\">r^2</span>, respectively.</p><p><b>Contact check.</b> The first-order expectation of the localized perturbation is <span class=\"fl-inline\">g|\\psi(\\mathbf0)|^2</span>. Only <span class=\"fl-inline\">s</span> states can have a nonzero shift in this nonrelativistic point-nucleus model. The centrifugal term in the radial equation accounts for the suppression at higher <span class=\"fl-inline\">\\ell</span>.</p>",
    "heading": "Worked Example 6 - Centrifugal suppression near the origin",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Count the spatial and spin states of ideal hydrogen at <span class=\"fl-inline\">n=3</span>. Which physical effects can remove the degeneracy?</p><p><b>Solution.</b> The allowed orbital labels are <span class=\"fl-inline\">\\ell=0,1,2</span>. For each one there are <span class=\"fl-inline\">2\\ell+1</span> projections from <span class=\"fl-inline\">-\\ell</span> to <span class=\"fl-inline\">+\\ell</span>, so</p><span class=\"fl-display\">N_{\\rm spatial}=1+3+5=9.</span><p>The <span class=\"fl-inline\">3s</span> sector contributes one orbital, <span class=\"fl-inline\">3p</span> contributes three and <span class=\"fl-inline\">3d</span> contributes five. Each can be paired with two electron spin projections, giving <span class=\"fl-inline\">18</span> states when proton spin is omitted.</p><p><b>Check.</b> The general sum <span class=\"fl-inline\">\\sum_{\\ell=0}^{n-1}(2\\ell+1)=n^2</span> gives the same result. In the ideal Coulomb model they all have energy <span class=\"fl-inline\">-E_R/9</span>. Fine structure, nuclear-spin coupling and external fields can split levels. Including proton spin also enlarges the state space.</p>",
    "heading": "Worked Example 7 - Counting the n=3 manifold",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Construct real <span class=\"fl-inline\">p_x</span> and <span class=\"fl-inline\">p_y</span> orbitals from the normalized magnetic states <span class=\"fl-inline\">|1,+1\\rangle</span> and <span class=\"fl-inline\">|1,-1\\rangle</span>. Is either one an eigenstate of <span class=\"fl-inline\">L_z</span>?</p><p><b>Solution.</b> Write <span class=\"fl-inline\">|+\\rangle=|1,+1\\rangle</span> and <span class=\"fl-inline\">|-\\rangle=|1,-1\\rangle</span> and adopt the phases <span class=\"fl-inline\">Y_{1,\\pm1}\\propto\\mp e^{\\pm i\\phi}\\sin\\theta</span>. Adding or subtracting the exponential factors produces the sine and cosine dependence of the Cartesian directions.</p><span class=\"fl-display\">|p_x\\rangle=\\frac{|-\\rangle-|+\\rangle}{\\sqrt2},</span><span class=\"fl-display\">|p_y\\rangle=i\\,\\frac{|+\\rangle+|-\\rangle}{\\sqrt2}.</span><p>Each ket has norm one and their overlap is zero. Thus this change of basis is unitary on the two-state subspace.</p><p><b>Projection check.</b> Since <span class=\"fl-inline\">L_z|\\pm\\rangle=\\pm\\hbar|\\pm\\rangle</span>, application to the real combinations gives</p><span class=\"fl-display\">L_z|p_x\\rangle=i\\hbar|p_y\\rangle,\\qquad</span><span class=\"fl-display\">L_z|p_y\\rangle=-i\\hbar|p_x\\rangle.</span><p>Neither ket has a definite <span class=\"fl-inline\">L_z</span>. Both give equal probabilities for <span class=\"fl-inline\">\\pm\\hbar</span>, yet either can be stationary when the magnetic energies coincide.</p>",
    "heading": "Worked Example 8 - Constructing real px and py orbitals",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Identify the term that prevents helium from being two independent hydrogen-like atoms. How can both electrons occupy the same <span class=\"fl-inline\">1s</span> spatial orbital without violating exclusion?</p><p><b>Solution.</b> With a fixed nucleus of charge <span class=\"fl-inline\">+2e</span> and <span class=\"fl-inline\">\\kappa=e^2/(4\\pi\\epsilon_0)</span>, define <span class=\"fl-inline\">h(i)=-\\hbar^2\\nabla_i^2/(2m_e)-2\\kappa/r_i</span>. The Hamiltonian is</p><span class=\"fl-display\">H=h(1)+h(2)+\\frac{\\kappa}{|\\mathbf r_1-\\mathbf r_2|}.</span><p>The first two terms act on different coordinates and commute. Their sum has eigenfunctions built from products of one-electron eigenfunctions. The repulsion depends on both positions together. An averaged central field captures some screening but misses the full correlation between the positions.</p><p><b>Spin check.</b> The product <span class=\"fl-inline\">\\phi_{1s}(\\mathbf r_1)\\phi_{1s}(\\mathbf r_2)</span> is symmetric. Multiplying by the antisymmetric spin singlet makes the whole state antisymmetric. The two occupied spin orbitals have opposite spin labels, so no complete one-electron state is occupied twice.</p>",
    "heading": "Worked Example 9 - Why helium is not separable",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Why does lithium's third electron enter a <span class=\"fl-inline\">2s</span> orbital even though the hydrogen <span class=\"fl-inline\">2s</span> and <span class=\"fl-inline\">2p</span> orbitals have the same energy in the ideal Coulomb model? Predict the analogous configuration in sodium.</p><p><b>Solution.</b> Two electrons of opposite spin fill <span class=\"fl-inline\">1s</span>. A third electron must use a different spin orbital. In the region far outside the core, the lithium nucleus of charge <span class=\"fl-inline\">+3e</span> is screened by two core electrons. Closer in, that screening is less complete.</p><p>Near the nucleus the regular <span class=\"fl-inline\">2s</span> radial factor approaches a nonzero constant, while the <span class=\"fl-inline\">2p</span> radial factor vanishes linearly. Include the spherical volume factor <span class=\"fl-inline\">r^2</span> to compare the probability inside a small radius <span class=\"fl-inline\">b</span>.</p><span class=\"fl-display\">P_{2s}(r&lt;b)\\propto\\int_0^b r^2\\,dr=\\frac{b^3}{3},\\qquad P_{2p}(r&lt;b)\\propto\\int_0^b r^4\\,dr=\\frac{b^5}{5}.</span><p>The two proportionality constants depend on the orbitals. As <span class=\"fl-inline\">b</span> shrinks, the <span class=\"fl-inline\">2p</span> probability falls faster. The <span class=\"fl-inline\">2s</span> electron has greater access to the inner region of stronger attraction. The screened potential is no longer a pure <span class=\"fl-inline\">1/r</span> potential, and in lithium the <span class=\"fl-inline\">2s</span> level lies below <span class=\"fl-inline\">2p</span>.</p><p><b>Count check.</b> Lithium has <span class=\"fl-inline\">1s^2\\,2s^1</span>. Its outer electron is less tightly held than the two core electrons. Sodium has a closed ten-electron core and one further electron, giving <span class=\"fl-inline\">1s^2\\,2s^2\\,2p^6\\,3s^1</span>. Both have one electron outside a closed core.</p>",
    "heading": "Worked Example 10 - Penetration orders 2s below 2p",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Why does a smooth rise in first ionization energy from nitrogen to oxygen fail? Use orbital occupancy and compare the next period and the closed shell at neon.</p><p><b>Solution.</b> The three <span class=\"fl-inline\">p</span> orbitals are spatially distinct. In the ground configuration of nitrogen, three <span class=\"fl-inline\">2p</span> electrons occupy them singly with parallel spins. Oxygen adds a fourth <span class=\"fl-inline\">2p</span> electron, which must pair with an electron of opposite spin in one orbital.</p><span class=\"fl-display\">2p^3:\\ (1,1,1),\\qquad 2p^4:\\ (2,1,1).</span><p>Removing an electron from the pair relieves some repulsion and leaves a half-filled <span class=\"fl-inline\">p</span> subshell. This favors ionization of oxygen compared with the smooth trend based on increasing nuclear charge alone.</p><p><b>Comparison.</b> Phosphorus and sulfur repeat the <span class=\"fl-inline\">3p^3</span> to <span class=\"fl-inline\">3p^4</span> change. Neon has <span class=\"fl-inline\">2p^6</span>, or <span class=\"fl-inline\">(2,2,2)</span>, with a tightly bound closed shell. Occupancy helps explain the local anomaly but cannot replace a total-energy comparison of the neutral atom and its ion.</p>",
    "heading": "Worked Example 11 - The nitrogen-to-oxygen ionization break",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Compare the simple filling-order prediction for chromium and copper with their neutral ground configurations. Why can nearby transition metals have different valences yet share chemical features?</p><p><b>Solution.</b> Beyond the eighteen-electron argon core, potassium and calcium initially fill <span class=\"fl-inline\">4s</span>. Keeping two electrons there throughout would suggest <span class=\"fl-inline\">3d^4\\,4s^2</span> for chromium and <span class=\"fl-inline\">3d^9\\,4s^2</span> for copper. The energies of <span class=\"fl-inline\">3d</span> and <span class=\"fl-inline\">4s</span> are close and change with occupancy. Electron repulsion, exchange and orbital readjustment affect the total energies of competing configurations.</p><p>The lower configurations for the neutral atoms are</p><span class=\"fl-display\">\\mathrm{Cr}:\\ [\\mathrm{Ar}]\\,3d^5\\,4s^1,</span><span class=\"fl-display\">\\mathrm{Cu}:\\ [\\mathrm{Ar}]\\,3d^{10}\\,4s^1.</span><p><b>Check.</b> The totals are <span class=\"fl-inline\">18+5+1=24</span> and <span class=\"fl-inline\">18+10+1=29</span>. Half-filled and filled <span class=\"fl-inline\">d</span> subshells describe these outcomes. A universal bonus for such occupancies would be too simple. Similar outer orbitals give related chemistry, while the small energy differences let bonding and ionization change which electrons participate.</p>",
    "heading": "Worked Example 12 - Near-degenerate 4s and 3d configurations",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> What selects the discrete hydrogen energies?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The solution regular at the origin must also decay fast enough at large radius to be normalizable. In the hydrogen power series these conditions require the polynomial to terminate. They select <span class=\"fl-inline\">\\alpha=1/n</span> and the discrete bound energies <span class=\"fl-inline\">-E_R/n^2</span>.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does a p-state vanish at the nucleus?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A <span class=\"fl-inline\">p</span> orbital has <span class=\"fl-inline\">\\ell=1</span>. Its regular radial solution behaves as <span class=\"fl-inline\">R_1(r)\\propto r</span> near zero, so the amplitude vanishes at the origin in every direction. The other local power <span class=\"fl-inline\">r^{-2}</span> fails the regularity condition.</p>"
   },
   {
    "body": "<p><b>Question.</b> What does an orbital's plus or minus lobe mean?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> In a real orbital drawing opposite signs represent a relative phase of <span class=\"fl-inline\">\\pi</span>. Squaring gives a nonnegative density in either lobe. The sign becomes important when the amplitude combines with another orbital, producing constructive or destructive interference.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why can a real <span class=\"fl-inline\">p_x</span> orbital be stationary in ideal hydrogen even though it has no definite <span class=\"fl-inline\">L_z</span>?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The two <span class=\"fl-inline\">m=\\pm1</span> terms have the same energy in the ideal Coulomb Hamiltonian. Both acquire the same time phase, leaving their relative phase and the spatial density unchanged. An interaction that splits those energies can change the orientation in time.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is 2s lower than 2p in lithium?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The <span class=\"fl-inline\">2s</span> orbital penetrates the <span class=\"fl-inline\">1s</span> core more strongly than <span class=\"fl-inline\">2p</span>. It samples regions where the nucleus is less screened and gains more binding. This breaks the same-<span class=\"fl-inline\">n</span> degeneracy of the ideal one-electron Coulomb problem.</p>"
   },
   {
    "body": "<p><b>Question.</b> How many electron states fit in a <span class=\"fl-inline\">d</span> subshell?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> For <span class=\"fl-inline\">\\ell=2</span> the allowed magnetic projections are <span class=\"fl-inline\">-2,-1,0,1,2</span>. Each of these five spatial orbitals has two possible spin projections. Filling each complete spin orbital once gives ten electrons.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is a filled s-subshell not sufficient for inertness?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Two electrons can fill an <span class=\"fl-inline\">s</span> orbital even when that orbital is weakly bound or close in energy to empty orbitals. Chemical inertness also depends on removal energies and the energetic cost of rearranging electrons into available states.</p>"
   },
   {
    "body": "<p><b>Question.</b> When can a simple orbital filling order give the wrong ground configuration?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> If orbital energies are close, changing the occupancy can change screening, exchange and the orbitals themselves enough to reorder the candidate configurations. The central-field diagram is a guide. The lowest total many-electron energy decides the ground state.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 23,
  "groups": [
   {
    "body": "<p>Quantization follows boundary conditions, not classical orbit closure. The chapter's Coulomb notation must not be mixed with an extra SI factor. A stationary amplitude is not a path, a lobe sign is phase rather than charge, and point density differs from radial probability. Orbital l is integral, m is a projection, and the centrifugal term contains l(l+1). Real p orbitals are coherent combinations of magnetic states. Hydrogen's n-only degeneracy is special to the Coulomb potential and is lifted by screening. Pauli exclusion constrains complete spin orbitals; opposite-spin electrons may share one spatial orbital. Periodic trends are central-field approximations plus repulsion, not exact consequences of a rigid filling mnemonic.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The fixed-proton Coulomb Hamiltonian separates in spherical coordinates. Scaling introduces the Bohr radius and Rydberg energy; a decaying exponential times a radial series is normalizable only when the series terminates, yielding <i>E<sub>n</sub>=-E<sub>R</sub>/n<sup>2</sup></i>. Rotations produce spherical harmonics with integer l, <i>2l+1</i> projections, and parity <i>(-1)<sup>l</sup></i>. Separation gives <i>l(l+1)</i>, an inverse-square centrifugal term, regular behavior <i>R<sub>nl</sub>~ r<sup>l</sup></i>, and ranges <i>l&lt;n</i>, <i>|m|≤ l</i>. In many-electron atoms, screening breaks l-degeneracy, penetration orders subshells, spin doubles capacity, and repulsion refines filling. These ingredients explain recurring periods, noble-gas stability, p-shell ionization anomalies, and close 4s-3d configurations within stated limits.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">i\\hbar \\frac{\\partial \\Psi}{\\partial t}=\\left[-\\frac{\\hbar ^2}{2m_e}\\nabla ^2-\\frac\\kappa r\\right]\\Psi,\\quad\\Psi(\\mathbf r,t)=e^{-iEt/\\hbar }\\psi (\\mathbf r)</span>",
    "heading": "19-1 Schrödinger's equation for the hydrogen atom"
   },
   {
    "body": "<span class=\"fl-display\">\\frac{d^2 f}{d\\rho ^2}=-\\left(\\varepsilon+\\frac2\\rho \\right)f,\\quad f=e^{-\\alpha \\rho }\\sum_{k=1}^\\infty a_k\\rho ^k,\\quad a_{k+1}=\\frac{2(\\alpha  k-1)}{k(k+1)}a_k</span>",
    "heading": "19-2 Spherically symmetric solutions"
   },
   {
    "body": "<span class=\"fl-display\">\\psi _{lm}(r,\\theta ,\\phi )=\\langle  l,0|R_y(\\theta )R_z(\\phi )|l,m\\rangle  F_l(r)=\\sqrt{\\frac{4\\pi}{2l+1}}Y_{lm}(\\theta ,\\phi )F_l(r)</span>",
    "heading": "19-3 States with an angular dependence"
   },
   {
    "body": "<span class=\"fl-display\">\\frac1r\\frac{d^2(rF_l)}{dr^2}=-\\frac{2m_e}{\\hbar ^2}\\left[E+\\frac\\kappa r-\\frac{l(l+1)\\hbar ^2}{2m_e r^2}\\right]F_l,\\quad E_n=-\\frac{E_R}{n^2}</span>",
    "heading": "19-4 The general solution for hydrogen"
   },
   {
    "body": "<span class=\"fl-display\">\\psi _{nlm}(r,\\theta ,\\phi )=R_{nl}(r)Y_{lm}(\\theta ,\\phi ),\\quad N_\\mathrm{spatial}(n)=\\sum_{l=0}^{n-1}(2l+1)=n^2,\\quad R_{nl}(r)\\sim r^l</span>",
    "heading": "19-5 The hydrogen wave functions"
   },
   {
    "body": "<span class=\"fl-display\">H=\\sum_i\\left[-\\frac{\\hbar ^2}{2m_e}\\nabla _i^2-\\frac{Z\\kappa}{r_i}\\right]+\\sum_{i&lt;j}\\frac{\\kappa}{r_{ij}},\\quad C_l=2(2l+1)</span>",
    "heading": "19-6 The periodic table"
   },
   {
    "body": "<ul><li><b>Stationary state.</b> Energy eigenstate whose probability density is time independent.</li><li><b>Central potential.</b> Potential depending only on distance from one center.</li><li><b>Bohr radius.</b> Natural Coulomb length of hydrogen.</li><li><b>Rydberg energy.</b> Hydrogen binding scale in this chapter.</li><li><b>Radial probability.</b> Probability per unit radius including spherical volume.</li><li><b>Normalizability.</b> Requirement that integrated probability be finite.</li><li><b>Spherical harmonic.</b> Allowed angular function <i>Y<sub>lm</sub></i>.</li><li><b>Magnetic quantum number.</b> Projection label from <i>-l</i> through <i>l</i>.</li><li><b>Orbital parity.</b> Inversion eigenvalue <i>(-1)<sup>l</sup></i>.</li><li><b>Centrifugal pseudopotential.</b> Radial representation of angular kinetic energy.</li><li><b>Radial node.</b> Spherical surface where radial amplitude vanishes.</li><li><b>Angular node.</b> Surface where angular amplitude vanishes.</li><li><b>Degeneracy.</b> Distinct states with one energy.</li><li><b>Subshell.</b> States sharing n and l in a central field.</li><li><b>Screening.</b> Reduction of nuclear attraction by other electrons.</li><li><b>Penetration.</b> Orbital access inside a screening cloud.</li><li><b>Ionization energy.</b> Cost to remove the least-bound electron.</li><li><b>Central-field approximation.</b> Average spherical replacement for correlated forces.</li><li><b>Spin orbital.</b> Combined spatial and spin one-electron state.</li><li><b>Configuration.</b> Approximate orbital occupancy pattern.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
