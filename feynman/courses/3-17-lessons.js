Feynman.add('3-17', 'lessons', [
 {
  "id": "1",
  "title": "Symmetry",
  "page": 3,
  "groups": [
   {
    "body": "<p>What mathematical criterion says that transforming a prepared state before evolution is equivalent to transforming it afterward?</p>"
   },
   {
    "body": "<p>Represent a candidate symmetry by a unitary operator <i>Q</i> and time evolution by <i>U(t)</i>. The same transformation must also act on apparatus directions and external fields named in the physical law; otherwise one has changed the experiment rather than tested the law.</p><span class=\"fl-display\">QU(t)=U(t)Q,\\quad[Q,U(t)]=0,\\quad[Q,H]=0</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>Compare the two orders.</b> For a fixed unitary <span class=\"fl-inline\">Q</span>, transforming a state and then evolving it must give the same result as evolving first and then transforming. Differentiate <span class=\"fl-inline\">QU(t)=U(t)Q</span> at <span class=\"fl-inline\">t=0</span>. Since <span class=\"fl-inline\">\\dot U(0)=-iH/\\hbar</span>, the condition is</p><span class=\"fl-display\">QH=HQ.</span><p>Conversely, if <span class=\"fl-inline\">Q</span> commutes with a time-independent <span class=\"fl-inline\">H</span>, it commutes with every power in <span class=\"fl-inline\">U(t)=e^{-iHt/\\hbar}</span>. This proves the equivalence for all times.</p><p><b>What stays fixed?</b> For <span class=\"fl-inline\">Q|\\psi\\rangle=q|\\psi\\rangle</span>, the transformed evolution gives</p><span class=\"fl-display\">QU(t)|\\psi\\rangle=U(t)Q|\\psi\\rangle</span><span class=\"fl-display\">=q\\,U(t)|\\psi\\rangle.</span><p>The state stays in the sector labeled by <span class=\"fl-inline\">q</span>. It can move between basis vectors in that sector. Similarly, <span class=\"fl-inline\">Q</span> can mix degenerate energy eigenvectors while preserving their energy.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Symmetry is a relation between preparations, dynamics, and transformed measurements. It yields selection rules and conserved labels because amplitudes connecting incompatible symmetry sectors vanish when both Hamiltonian and relevant observables respect the transformation.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Compute the commutator, test group composition, and verify that probabilities for transformed preparations and detectors agree. Distinguish invariance of the Hamiltonian from a particular state being unchanged.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>External fields, boundaries, or measurement axes may break a symmetry even when isolated microscopic laws possess it. Approximate symmetries yield approximate selection rules.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A symmetric law does not require every individual state to be invariant; states can transform into different states within a representation.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Use a measured multiplet degeneracy or forbidden transition to test the symmetry and then identify which perturbation lifts it.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-17T-05-18.webp\" alt=\"Symmetry Commutation · state Q then U · U then Q same result · a symmetry commutes with time evolution when applying the operations in either order agrees\"></button><figcaption>Two paths-transform then evolve or evolve then transform-meeting when the operators commute.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A two-site Hamiltonian has diagonal entries <span class=\"fl-inline\">E_0+\\delta</span> and <span class=\"fl-inline\">E_0-\\delta</span> and real off-diagonal entries <span class=\"fl-inline\">-J</span>. The swap <span class=\"fl-inline\">Q</span> exchanges <span class=\"fl-inline\">|1\\rangle</span> and <span class=\"fl-inline\">|2\\rangle</span>. Check the symmetry by acting in the two possible orders on <span class=\"fl-inline\">|1\\rangle</span>.</p><p>Applying the Hamiltonian before the swap leaves the original site energy attached to the swapped amplitude. Swapping first samples the other diagonal entry.</p><span class=\"fl-display\">\\begin{aligned}QH|1\\rangle&amp;=(E_0+\\delta)|2\\rangle-J|1\\rangle,\\\\HQ|1\\rangle&amp;=(E_0-\\delta)|2\\rangle-J|1\\rangle.\\end{aligned}</span><p>Their difference is <span class=\"fl-inline\">2\\delta|2\\rangle</span>. On <span class=\"fl-inline\">|2\\rangle</span> the difference is <span class=\"fl-inline\">-2\\delta|1\\rangle</span>. Thus the interchange is a symmetry precisely when the two site energies agree. Hopping between equivalent sites respects the symmetry.</p>",
    "heading": "Worked example - Is interchanging two sites a symmetry?",
    "kind": "example"
   },
   {
    "body": "<p>At <span class=\"fl-inline\">\\delta=0</span>, is an initially localized state itself invariant under the swap? What does the symmetry predict about its motion?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The swap takes <span class=\"fl-inline\">|1\\rangle</span> to the distinct state <span class=\"fl-inline\">|2\\rangle</span>. Symmetry guarantees that evolution from site 2 is the swapped image of evolution from site 1. In particular the two transfer probabilities in opposite directions agree at each time.</p>"
   },
   {
    "heading": "Self-check - A swap label and its energy",
    "kind": "check",
    "body": "<p>Return to the two equivalent sites with <span class=\"fl-inline\">\\delta=0</span> and <span class=\"fl-inline\">J&gt;0</span>. Which energies belong to the symmetric and antisymmetric combinations of site kets? Can a state prepared with one swap label evolve into the other?</p>",
    "answer": "<p>The symmetric and antisymmetric kets have swap eigenvalues <span class=\"fl-inline\">q=+1</span> and <span class=\"fl-inline\">q=-1</span>. Apply <span class=\"fl-inline\">H=E_0I-JQ</span> to either one.</p><span class=\"fl-display\">H|q\\rangle=(E_0-Jq)|q\\rangle,\\qquad E_{\\rm s}=E_0-J,\\quad E_{\\rm a}=E_0+J.</span><p>Each acquires only its own phase. Since <span class=\"fl-inline\">[H,Q]=0</span>, neither evolves into the other. A localized input can move between sites because it contains both swap labels and their phases evolve at different rates.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Symmetry and conservation",
  "page": 5,
  "groups": [
   {
    "body": "<p>How does inversion parity become a conserved quantum number, and when is an energy eigenstate guaranteed to have definite parity?</p>"
   },
   {
    "body": "<p>Spatial inversion sends every polar position vector <b><i>r</i></b> to <i>-</i> <b><i>r</i></b>. Its operator <i>P</i> obeys <i>P<sup>2</sup>=I</i>, so its eigenvalues are <i>+1</i> and <i>-1</i>, called even and odd parity.</p><span class=\"fl-display\">P^2=I,\\quad P|\\psi _\\pm\\rangle =\\pm|\\psi _\\pm\\rangle ,\\quad[P,H]=0</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>Use the energy eigenspace.</b> If <span class=\"fl-inline\">P</span> commutes with <span class=\"fl-inline\">H</span>, inversion of an energy eigenket gives</p><span class=\"fl-display\">HP|E\\rangle=PH|E\\rangle=EP|E\\rangle.</span><p>For a nondegenerate level, <span class=\"fl-inline\">P|E\\rangle</span> must be a multiple <span class=\"fl-inline\">p|E\\rangle</span>. Applying <span class=\"fl-inline\">P</span> twice gives <span class=\"fl-inline\">p^2=1</span>, so the multiple is <span class=\"fl-inline\">+1</span> or <span class=\"fl-inline\">-1</span>.</p><p><b>If several states share the energy,</b> use the even and odd projectors</p><span class=\"fl-display\">\\Pi_\\pm=\\frac{I\\pm P}{2}.</span><p>For an energy ket <span class=\"fl-inline\">|u\\rangle</span> each nonzero projection <span class=\"fl-inline\">\\Pi_\\pm|u\\rangle</span> still has that energy and satisfies <span class=\"fl-inline\">P\\Pi_\\pm|u\\rangle=\\pm\\Pi_\\pm|u\\rangle</span>. Normalize each nonzero result to get definite-parity states. An arbitrary initial combination need not have a definite sign.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Parity conservation means time evolution does not mix even and odd sectors. It can prohibit matrix elements when the operator and initial and final parities multiply to an odd integrand.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Apply inversion twice, verify eigenvalues, and check the degeneracy assumption before inferring a parity eigenstate. Under full inversion, polar vectors reverse while axial vectors such as angular momentum do not.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Parity is not conserved by the weak interaction. A chiral environment or external configuration can also make the effective Hamiltonian parity-asymmetric.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Parity inversion is not the same as an arbitrary mirror reflection, and angular momentum is an axial vector rather than a polar arrow.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Classify wavefunctions under inversion and predict which transition matrix elements vanish for a parity-even Hamiltonian.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-17T-06-19.webp\" alt=\"Parity Eigenstates · x · amplitude · even · odd · reflection eigenstates carry parity plus or minus one; degeneracy needs extra care\"></button><figcaption>Even and odd spatial wavefunctions under full inversion, with a degenerate-subspace caveat.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>In a symmetric well two stationary spatial states <span class=\"fl-inline\">u(x)</span> and <span class=\"fl-inline\">v(x)</span> are both even under <span class=\"fl-inline\">x\\mapsto-x</span>. Can an electric dipole perturbation proportional to <span class=\"fl-inline\">x</span> connect them at first order?</p><p>The relevant matrix element is an integral over the complete symmetric domain. Under inversion the two wave functions are unchanged but <span class=\"fl-inline\">x</span> changes sign.</p><span class=\"fl-display\">D=\\int_{-\\infty}^{\\infty}u^*(x)xv(x)\\,dx=-D.</span><p>Thus <span class=\"fl-inline\">D=0</span>. Contributions at <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">-x</span> cancel in the transition amplitude before any probability is formed. This selection rule applies to two odd states as well because their two odd signs cancel each other.</p>",
    "heading": "Worked example - A dipole transition that symmetry rules out",
    "kind": "example"
   },
   {
    "body": "<p>If one of the two states is even and the other odd, does symmetry guarantee a nonzero transition? What if the perturbation is proportional to <span class=\"fl-inline\">x^2</span>?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Opposite parities make the dipole integrand even, so cancellation by parity is no longer required. The integral can still vanish for other reasons. For an <span class=\"fl-inline\">x^2</span> perturbation the same pair gives an odd integrand and the matrix element must vanish.</p>"
   },
   {
    "heading": "Self-check - Parity of a traveling wave",
    "kind": "check",
    "body": "<p>On a symmetric periodic interval take the normalized wave <span class=\"fl-inline\">e^{ikx}/\\sqrt L</span> with <span class=\"fl-inline\">k=2\\pi/L</span>. Its density is even. Does the wave have a definite parity? What are its probabilities for the even and odd outcomes?</p>",
    "answer": "<p>Inversion changes <span class=\"fl-inline\">e^{ikx}</span> into the orthogonal periodic mode <span class=\"fl-inline\">e^{-ikx}</span>. The original wave is therefore not a parity eigenstate. Add and subtract the two modes to form its parity components.</p><span class=\"fl-display\">\\psi_{\\rm even}=\\frac{\\cos(kx)}{\\sqrt L},\\qquad \\psi_{\\rm odd}=\\frac{i\\sin(kx)}{\\sqrt L}.</span><p>Over one period both <span class=\"fl-inline\">\\cos^2(kx)</span> and <span class=\"fl-inline\">\\sin^2(kx)</span> integrate to <span class=\"fl-inline\">L/2</span>. The outcome probabilities are consequently <span class=\"fl-inline\">1/2</span> each. The constant density hides the phase change under inversion.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "The conservation laws",
  "page": 6,
  "groups": [
   {
    "body": "<p>Why are energy, momentum, and angular momentum the generators associated with continuous time, space, and rotation symmetries?</p>"
   },
   {
    "body": "<p>A smooth one-parameter unitary transformation is determined near the identity by a Hermitian generator. Repeating infinitesimal transformations exponentiates that generator. Eigenstates acquire phases whose rates define the conserved quantum numbers.</p><span class=\"fl-display\">R_z(d\\phi )=I+\\frac{iJ_zd\\phi }\\hbar ,\\quad T_x(dx)=I-\\frac{ip_x dx}\\hbar ,\\quad D_t(dt)=I-\\frac{iHdt}\\hbar</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>Rotating axes.</b> This chapter writes a positive turn of the axes about <span class=\"fl-inline\">z</span> with generator <span class=\"fl-inline\">+iJ_z/\\hbar</span>. For <span class=\"fl-inline\">J_z=m\\hbar</span>, the component obeys <span class=\"fl-inline\">dA/d\\phi=imA</span>. Integration gives</p><span class=\"fl-display\">A(\\phi)=e^{im\\phi}A(0).</span><p>For the same signed angle, an active rotation of the state in fixed axes uses the inverse phase.</p><p><b>Translating a state.</b> An active rightward displacement <span class=\"fl-inline\">a</span> sends <span class=\"fl-inline\">\\psi(x)</span> to <span class=\"fl-inline\">\\psi(x-a)</span>. A definite momentum component therefore transforms as</p><span class=\"fl-display\">e^{ip_x(x-a)/\\hbar}=e^{-ip_xa/\\hbar}e^{ip_xx/\\hbar}.</span><p>The operator is <span class=\"fl-inline\">T_x(a)=e^{-iap_x/\\hbar}</span> with generator <span class=\"fl-inline\">p_x=-i\\hbar\\partial_x</span>. The spatial wave has <span class=\"fl-inline\">p_x=\\hbar k</span>.</p><p><b>Evolving in time.</b> A stationary state gains phase <span class=\"fl-inline\">e^{-iEt/\\hbar}</span>, giving <span class=\"fl-inline\">E=\\hbar\\omega</span>. For each continuous symmetry of the Hamiltonian, differentiating its commutation relation at the identity shows that the corresponding generator commutes with <span class=\"fl-inline\">H</span>. Its outcome distribution is then conserved for a time-independent generator.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Conservation is the dynamical shadow of continuous homogeneity: no preferred time gives energy, no preferred position gives momentum, and no preferred orientation gives angular momentum.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Check group composition by adding parameters, check that generators are Hermitian, and compare active versus passive signs without mixing them. A <i>2π</i> spinor sign is a phase at the state-vector level but can matter relatively.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Boundaries and external fields can remove translation or rotation symmetry. Time-dependent Hamiltonians need not conserve energy even though the full theory may include the driving source.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The generator sign is not memorized independently of the transformation convention; derive it from how amplitudes change.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Use symmetry-breaking terms to predict forces, torques, splittings, and exchanged conserved quantities with an environment.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-17T-07-29.webp\" alt=\"Generator Phase Map · time shift · symmetry · energy · generator · space shift · symmetry · momentum · generator · rotation · symmetry · angular momentum · generator · continuous symmetries are generated by the observables that their dynamics conserve\"></button><figcaption>Rotation, space translation, and time translation mapped to angular momentum, momentum, and energy phases.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A particle moves in three dimensions under <span class=\"fl-inline\">H=\\mathbf p^2/(2m)+V(z)</span>, where <span class=\"fl-inline\">V</span> varies with height. Which components of momentum remain conserved, and does any component of angular momentum survive?</p><p>An arbitrary translation parallel to the <span class=\"fl-inline\">xy</span> plane leaves <span class=\"fl-inline\">V(z)</span> and the kinetic energy unchanged. Its generators <span class=\"fl-inline\">p_x</span> and <span class=\"fl-inline\">p_y</span> commute with <span class=\"fl-inline\">H</span>. By contrast the vertical momentum operator differentiates the potential when it acts on a product.</p><span class=\"fl-display\">[p_z,H]\\psi=-i\\hbar V'(z)\\psi.</span><p>This gives <span class=\"fl-inline\">d\\langle p_z\\rangle/dt=-\\langle V'(z)\\rangle</span>. Rotation about <span class=\"fl-inline\">z</span> also preserves <span class=\"fl-inline\">z</span> and the kinetic energy, so the orbital component <span class=\"fl-inline\">L_z</span> is conserved as well. These conclusions assume no extra boundaries that break the stated symmetries.</p>",
    "heading": "Worked example - Finding conserved momentum components from a potential",
    "kind": "example"
   },
   {
    "body": "<p>Add a quadratic term <span class=\"fl-inline\">k(x^2+y^2)/2</span> to the potential. Which of <span class=\"fl-inline\">p_x,p_y,L_z</span> is still conserved, and why?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Translations in either horizontal direction now change the distance from the axis and hence the potential. Rotations about <span class=\"fl-inline\">z</span> leave that distance fixed. Of the three listed quantities only <span class=\"fl-inline\">L_z</span> remains conserved in general.</p>"
   },
   {
    "heading": "Self-check - Moving a wave by half a wavelength",
    "kind": "check",
    "body": "<p>A superposition contains a uniform component and a component <span class=\"fl-inline\">e^{ikx}</span> with <span class=\"fl-inline\">k&gt;0</span>. Actively translate the packet by <span class=\"fl-inline\">\\pi/k</span>. Which amplitude changes sign, and what happens to the positions of the interference maxima?</p>",
    "answer": "<p>An active displacement <span class=\"fl-inline\">a</span> sends <span class=\"fl-inline\">\\psi(x)</span> to <span class=\"fl-inline\">\\psi(x-a)</span>. For <span class=\"fl-inline\">a=\\pi/k</span> the zero-momentum coefficient stays fixed while the second term acquires the phase <span class=\"fl-inline\">e^{-ika}=-1</span>.</p><span class=\"fl-display\">C_0+C_ke^{ikx}\\quad\\longrightarrow\\quad C_0-C_ke^{ikx}.</span><p>Squaring the new wave gives the translated density.</p><span class=\"fl-display\">|\\psi(x-a)|^2=|C_0|^2+|C_k|^2-2\\operatorname{Re}(C_0^*C_ke^{ikx}).</span><p>Only the cross term has changed sign. Maxima shift by half a wavelength into the former minima while the two momentum probabilities stay fixed.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Polarized light",
  "page": 8,
  "groups": [
   {
    "body": "<p>How can a classical circularly polarized beam reveal the angular momentum carried by individual photons?</p>"
   },
   {
    "body": "<p>Take propagation along <i>z</i>. Right and left circular polarization are eigenstates of rotations about the propagation axis with phases <i>e<sup>± iφ</sup></i>. A beam of energy <i>W=N</i>ℏ<i>ω</i> contains <i>N</i> photons in the number-state picture.</p><span class=\"fl-display\">J_z=N\\hbar =\\frac W\\omega ,\\quad R_z(\\phi )|R\\rangle =e^{i\\phi }|R\\rangle ,\\quad R_z(\\phi )|L\\rangle =e^{-i\\phi }|L\\rangle</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>A beam of angular frequency <span class=\"fl-inline\">\\omega</span> and power <span class=\"fl-inline\">P</span> supplies <span class=\"fl-inline\">P/(\\hbar\\omega)</span> photons per second on average. Let <span class=\"fl-inline\">p_R</span> and <span class=\"fl-inline\">p_L</span> be the probabilities for the two outcomes of a circular analyzer. For a beam without orbital angular momentum an ideal absorber takes up the full incoming angular momentum flux.</p><span class=\"fl-display\">\\mathcal T_z=\\frac{P}{\\hbar\\omega}(p_R-p_L)\\hbar.</span><p>Thus a pure right-circular beam gives <span class=\"fl-inline\">\\mathcal T_z/P=1/\\omega</span>. If a plate transmits the beam with reversed helicity at the same power, the outgoing flux has the opposite sign. Subtracting it doubles the torque.</p><p>A linear polarization has equal helicity weights and a definite relative phase. Individual circular measurements still yield <span class=\"fl-inline\">\\pm\\hbar</span>. A linear analyzer can distinguish this coherent state from an equal incoherent mixture even though both give zero mean torque.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Photon helicity is angular momentum projected along motion. A massless photon has only the two transverse helicities, not a third longitudinal <i>m=0</i> polarization.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Reverse circular handedness and verify torque sign reverses while power stays positive. Decompose linear polarization and recover zero mean but nonzero variance. Define helicity relative to each momentum.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Material absorption and finite beams can exchange orbital as well as spin angular momentum. The simple count assumes a monochromatic transverse beam and an axis along propagation.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Linear polarization is not a classical mixture of right and left photons unless phase coherence is actually lost.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Predict torque, polarization-analyzer statistics, and helicity correlations for prepared photon states.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-17T-09-15.webp\" alt=\"Photon Helicity · +h-bar -h-bar · linear polarization coherently superposes the two photon helicities; it is not zero spin\"></button><figcaption>Right and left circular fields, their rotation phases, and opposite torque transfer.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>An ideal lossless half-wave plate receives a right-circular beam along <span class=\"fl-inline\">+z</span> and reverses its helicity without reversing its propagation. The incident power is 2.0 W and the optical frequency is <span class=\"fl-inline\">5.0\\times10^{14}</span> Hz. Estimate the torque on a stationary plate.</p><p>Each incoming photon carries <span class=\"fl-inline\">+\\hbar</span> along the beam in this convention and each outgoing photon carries <span class=\"fl-inline\">-\\hbar</span>. The plate gains <span class=\"fl-inline\">2\\hbar</span> per photon. The photon rate is the incident power divided by <span class=\"fl-inline\">\\hbar\\omega</span>.</p><span class=\"fl-display\">\\mathcal T_z=2\\hbar\\frac{P}{\\hbar\\omega}=\\frac{2P}{2\\pi f}\\simeq1.27\\times10^{-15}\\,\\mathrm{N\\,m}.</span><p>The factor of two arises because the transmitted light carries angular momentum of the opposite sign. A perfectly absorbing surface with no outgoing angular momentum would receive half as much for this beam.</p>",
    "heading": "Worked example - The torque on a plate that reverses circular polarization",
    "kind": "example"
   },
   {
    "body": "<p>What average torque would the same plate experience from a linearly polarized beam of the same power, assuming no orbital angular momentum?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Linear polarization has equal probabilities for the two helicities. The opposite helicity changes give equal and opposite mean transfers. Both the incident and outgoing average angular momentum along the beam are zero, so the net average torque vanishes.</p>"
   },
   {
    "heading": "Self-check - Inferring polarization from torque",
    "kind": "check",
    "body": "<p>A circular analyzer passes three times as much power into its right port as its left. What torque would the whole beam give a perfect absorber? Could that measurement alone establish a definite relative phase?</p>",
    "answer": "<p>A power ratio <span class=\"fl-inline\">3:1</span> gives <span class=\"fl-inline\">P_R=3P/4</span> and <span class=\"fl-inline\">P_L=P/4</span>. With the lesson’s sign convention, right and left photons deliver opposite angular momenta to the absorber.</p><span class=\"fl-display\">\\mathcal T_z=\\hbar\\left(\\frac{P_R}{\\hbar\\omega}-\\frac{P_L}{\\hbar\\omega}\\right)=\\frac{P}{2\\omega}.</span><p>The torque measures the difference of the two powers. A fixed relative phase and a random phase give the same torque for these powers, so this measurement alone cannot establish coherence.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The disintegration of the Λ⁰",
  "page": 9,
  "groups": [
   {
    "body": "<p>How does the angular distribution of proton decay products show that the weak interaction distinguishes a process from its parity-inverted partner?</p>"
   },
   {
    "body": "<p>Prepare a polarized spin-one-half <i>Λ<sup>0</sup></i> at rest and observe <i>Λ<sup>0</sup>→ p+π<sup>−</sup></i>. Along a proton direction making angle <i>θ</i> with the preparation axis, two orthogonal final proton-spin records contribute probabilities rather than interfering amplitudes.</p><span class=\"fl-display\">f(\\theta )=|a|^2\\cos ^2\\frac\\theta 2+|b|^2\\sin ^2\\frac\\theta 2=\\beta (1+\\alpha \\cos \\theta )</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>The two proton spin states are orthogonal, so tracing over spin adds their probabilities. Use <span class=\"fl-inline\">\\cos^2(\\theta/2)=(1+\\cos\\theta)/2</span> and the corresponding minus sign for the sine squared. Write <span class=\"fl-inline\">A=|a|^2</span> and <span class=\"fl-inline\">B=|b|^2</span>.</p><span class=\"fl-display\">f(\\theta)=\\frac{A+B}{2}+\\frac{A-B}{2}\\cos\\theta.</span><p>The endpoints have values <span class=\"fl-inline\">A</span> and <span class=\"fl-inline\">B</span>. Their average sets <span class=\"fl-inline\">\\beta</span>, and their normalized difference sets the asymmetry.</p><span class=\"fl-display\">\\beta=\\frac{A+B}{2},\\qquad \\alpha=\\frac{A-B}{A+B}.</span><p>Parity reverses the proton momentum while preserving the spin direction. A parity-symmetric distribution would give <span class=\"fl-inline\">A=B</span>. For hemisphere counts the average of <span class=\"fl-inline\">\\cos\\theta</span> within the forward hemisphere is only <span class=\"fl-inline\">1/2</span> under uniform solid-angle weighting, so its integrated asymmetry has an extra factor of two in the denominator.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A nonzero coefficient of <i>cosθ</i> is a pseudoscalar correlation between the initial axial spin and final polar momentum. It changes sign under inversion and therefore exposes weak parity violation.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Integrate over solid angle to check normalization independent of <i>α</i>. Verify <i>|α|≤1</i>, <i>f(0)=|a|<sup>2</sup></i>, and <i>f(π)=|b|<sup>2</sup></i>. Do not add the orthogonal-spin amplitudes.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The formula idealizes complete polarization, ideal acceptance, and a two-body decay at rest. Detector efficiency and polarization dilution must be calibrated before attributing anisotropy to dynamics.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>An unmeasured final spin is not automatically coherent: orthogonal physical records require a probability sum.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Fit forward-backward counts to <i>α</i>, correct acceptance with control data, and test the parity-conserving null hypothesis.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-17T-10-23.webp\" alt=\"Lambda Decay Geometry · L · spin · proton · pion · cos angle · rate · an asymmetric decay distribution reveals parity violation after final spins are summed as probabilities\"></button><figcaption>Polarized Lambda⁰ decay axis, proton angle, and forward-backward asymmetry.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>For a fully polarized sample of <span class=\"fl-inline\">\\Lambda^0</span> particles let the proton yield per solid angle vary as <span class=\"fl-inline\">1+\\alpha\\cos\\theta</span>. A detector with uniform acceptance records 6500 protons in the forward hemisphere and 3500 backward. Infer <span class=\"fl-inline\">\\alpha</span>.</p><p>Use <span class=\"fl-inline\">u=\\cos\\theta</span>. The common azimuthal factor cancels, and the forward hemisphere covers <span class=\"fl-inline\">0&lt;u&lt;1</span>. Integrating over the two halves gives</p><span class=\"fl-display\">N_F\\propto1+\\alpha/2,\\qquad N_B\\propto1-\\alpha/2.</span><p>Their normalized difference is <span class=\"fl-inline\">\\alpha/2</span>, so the data give <span class=\"fl-inline\">\\alpha=2(6500-3500)/10000=0.60</span>. The factor of two appears because these are integrated hemispheres. The spin direction is axial under parity and the outgoing momentum is polar, so their correlation changes sign under inversion.</p>",
    "heading": "Worked example - Estimating the decay asymmetry from hemisphere counts",
    "kind": "example"
   },
   {
    "body": "<p>Suppose the initial polarization magnitude were only 0.75 and the distribution were <span class=\"fl-inline\">1+0.75\\alpha\\cos\\theta</span>. What underlying asymmetry would the same counts imply?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The observed coefficient is the product of polarization and decay asymmetry. Dividing 0.60 by 0.75 gives <span class=\"fl-inline\">\\alpha=0.80</span>. For an unpolarized ensemble the directional term would average away even if the underlying decay violates parity.</p>"
   },
   {
    "heading": "Self-check - Unequal detector efficiencies",
    "kind": "check",
    "body": "<p>A fully polarized sample gives 480 events in a narrow bin around <span class=\"fl-inline\">\\theta=0</span> and 300 in a matching bin around <span class=\"fl-inline\">\\pi</span>. The efficiencies are 80% and 50% respectively. Neglect the bin widths. What do these data imply for <span class=\"fl-inline\">\\alpha</span>?</p>",
    "answer": "<p>Correct the yields separately. The forward bin gives <span class=\"fl-inline\">480/0.80=600</span> and the backward bin gives <span class=\"fl-inline\">300/0.50=600</span>. The narrow bins sample <span class=\"fl-inline\">\\cos\\theta=+1</span> and <span class=\"fl-inline\">-1</span>, so their yields are proportional to <span class=\"fl-inline\">1+\\alpha</span> and <span class=\"fl-inline\">1-\\alpha</span>.</p><span class=\"fl-display\">\\widehat\\alpha=\\frac{N_F-N_B}{N_F+N_B}=\\frac{600-600}{600+600}=0.</span><p>There is no hemisphere averaging factor here. The estimate is consistent with zero asymmetry in this correlation, which by itself cannot establish parity conservation.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Summary of the rotation matrices",
  "page": 10,
  "groups": [
   {
    "body": "<p>Which componentwise rotation rules are needed for spin-one-half, spin-one, and photon polarization calculations?</p>"
   },
   {
    "body": "<p>Use spin-half basis order <span class=\"fl-inline\">(+,-)</span> and spin-one order <span class=\"fl-inline\">(+1,0,-1)</span>. This table uses <span class=\"fl-inline\">R_y(\\theta)=\\exp(+iJ_y\\theta/\\hbar)</span> and <span class=\"fl-inline\">R_z(\\phi)|m\\rangle=e^{im\\phi}|m\\rangle</span>. It transforms components when the axes turn by the indicated angles. For an active right-handed turn of the state in fixed axes, reverse the angles. This is why the signs of the sine terms differ from the active rotation in Chapter 12. Write <span class=\"fl-inline\">c=\\cos(\\theta/2)</span> and <span class=\"fl-inline\">s=\\sin(\\theta/2)</span>.</p><span class=\"fl-display\">d^1_{\\bullet,+1}=\\begin{pmatrix} c^2\\\\-\\sin \\theta /\\sqrt2\\\\s^2\\end{pmatrix},\\quad d^1_{\\bullet,0}=\\begin{pmatrix}\\sin \\theta /\\sqrt2\\\\\\cos \\theta \\\\-\\sin \\theta /\\sqrt2\\end{pmatrix},\\quad d^1_{\\bullet,-1}=\\begin{pmatrix} s^2\\\\\\sin \\theta /\\sqrt2\\\\c^2\\end{pmatrix}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>The spin-half table sends <span class=\"fl-inline\">|+\\rangle</span> to <span class=\"fl-inline\">c|+\\rangle-s|-\\rangle</span> and <span class=\"fl-inline\">|-\\rangle</span> to <span class=\"fl-inline\">s|+\\rangle+c|-\\rangle</span>. Apply this rule to each factor of <span class=\"fl-inline\">|{+}{+}\\rangle</span>. The two cross terms combine into the normalized symmetric state <span class=\"fl-inline\">|0\\rangle=(|{+}{-}\\rangle+|{-}{+}\\rangle)/\\sqrt2</span>.</p><span class=\"fl-display\">R_y|1\\rangle=c^2|1\\rangle-\\sqrt2cs|0\\rangle+s^2|{-1}\\rangle.</span><p>Reading down the first column thus gives the three output amplitudes for the same input. Applying the rule to <span class=\"fl-inline\">|0\\rangle</span> gives coefficients <span class=\"fl-inline\">\\sqrt2cs</span>, <span class=\"fl-inline\">c^2-s^2</span> and <span class=\"fl-inline\">-\\sqrt2cs</span>. The two contributions to the middle coefficient subtract because the two spinors have opposite off-diagonal signs.</p><p>A turn of the axes about <span class=\"fl-inline\">z</span> instead multiplies each component by <span class=\"fl-inline\">e^{im\\phi}</span>. The two photon helicities consequently pick up opposite phases <span class=\"fl-inline\">e^{\\pm i\\phi}</span> about the beam axis.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Rotation matrices change components, not physical states independently of convention. Probabilities use absolute squares, composition respects group order, and a basis phase change alters table signs without altering observations.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>At <i>θ=0</i>, recover the identity. At <i>θ=π</i>, spin-up and spin-down exchange up to convention signs. Sum squared coefficients in each column to one and verify composition for successive rotations about the same axis.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>These finite-dimensional matrices describe internal angular-momentum components; spatial orbital wavefunctions and changes of momentum direction may require additional rotation factors.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Do not transplant one table between active and passive conventions or reorder basis labels without transforming rows and columns consistently.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The same rotation can appear in different experiments. A beam selector reads the squared magnitude of one matrix element, while coherent recombination tests the relative phases of several elements. For a decay observed off the preparation axis, rotate into the observation direction before projecting onto the allowed final helicities.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-17T-11-22.webp\" alt=\"Rotation Matrix Summary · spin 1/2 · rotation matrix · spin 1 · rotation matrix · spin j · rotation matrix · the same rotation-group rules organize all spins, with dimension two j plus one\"></button><figcaption>Spin-one-half, spin-one, and photon basis states connected by componentwise rotation amplitudes.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Use the signed spin-one table for two successive changes of axes by <span class=\"fl-inline\">\\pi/2</span> about <span class=\"fl-inline\">y</span>. Start in the positive channel. What is the amplitude to reach the negative channel after both turns if all intermediate components remain coherent?</p><p>At a quarter turn the first column is <span class=\"fl-inline\">(1/2,-1/\\sqrt2,1/2)^{\\mathsf T}</span>. The final negative row of the second table is <span class=\"fl-inline\">(1/2,-1/\\sqrt2,1/2)</span>. Multiply the row and column, keeping the middle signs.</p><span class=\"fl-display\">\\mathcal A_{-\\leftarrow+}=\\tfrac14+\\tfrac12+\\tfrac14=1.</span><p>The probability is one, as expected for a total reversal of the quantization axis. The middle term represents an indistinguishable contribution to the same final amplitude.</p>",
    "heading": "Worked example - Composing two spin-one quarter turns",
    "kind": "example"
   },
   {
    "body": "<p>What is the probability of measuring <span class=\"fl-inline\">m=-1</span> after the second turn if all three intermediate channels were recorded and the results ignored?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The three alternatives now have distinct records. Add the squared magnitudes of their products to get <span class=\"fl-inline\">1/16+1/4+1/16=3/8</span>. The difference from unity is the interference lost when the intermediate projections became distinguishable.</p>"
   },
   {
    "heading": "Self-check - Reversing a turn with a record",
    "kind": "check",
    "body": "<p>Prepare <span class=\"fl-inline\">m=0</span>, turn the axes by <span class=\"fl-inline\">\\pi/2</span> about <span class=\"fl-inline\">y</span>, then undo the turn. What is the return probability with and without an intermediate projective measurement whose outcome is ignored?</p>",
    "answer": "<p>Without a measurement, the inverse matrix cancels the forward matrix, giving probability one. The first turn gives probabilities <span class=\"fl-inline\">(1/2,0,1/2)</span>. Each populated branch of the measured ensemble returns to zero with probability <span class=\"fl-inline\">1/2</span>.</p><span class=\"fl-display\">P_{\\rm return}=2\\left(\\frac12\\right)^2=\\frac12.</span><p>The record removes the cross term between the two return amplitudes.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 12,
  "groups": [
   {
    "body": "<p><b>Problem.</b> A state begins in the <span class=\"fl-inline\">q</span> eigenspace of a time-independent operator <span class=\"fl-inline\">Q</span> with <span class=\"fl-inline\">[Q,H]=0</span>. Show that its label persists under a constant Hamiltonian <span class=\"fl-inline\">H</span>. How can a weak symmetry-breaking term change this conclusion?</p><p><b>Solution.</b> Commutation with <span class=\"fl-inline\">H</span> implies commutation with each power of <span class=\"fl-inline\">H</span> and hence with <span class=\"fl-inline\">U(t)=e^{-iHt/\\hbar}</span>. Apply the operator to the evolved state.</p><span class=\"fl-display\">Q|\\psi(t)\\rangle=U(t)Q|\\psi(0)\\rangle</span><span class=\"fl-display\">=q|\\psi(t)\\rangle.</span><p>The ket can evolve within a degenerate eigenspace while the eigenvalue remains fixed. Unitarity also preserves its norm.</p><p><b>Perturbation check.</b> Add <span class=\"fl-inline\">\\epsilon V</span> with <span class=\"fl-inline\">[Q,V]\\ne0</span>. For an orthogonal eigenket <span class=\"fl-inline\">|r\\rangle</span> of a Hermitian <span class=\"fl-inline\">Q</span> with eigenvalue different from <span class=\"fl-inline\">q</span>, the first-order short-time amplitude is</p><span class=\"fl-display\">\\langle r|\\psi(t)\\rangle\\simeq-\\frac{i\\epsilon t}{\\hbar}\\langle r|V|\\psi(0)\\rangle.</span><p>A nonzero matrix element permits leakage with probability proportional to <span class=\"fl-inline\">\\epsilon^2t^2</span>. Breaking the commutation rule alone does not guarantee coupling to every other label.</p>",
    "heading": "Worked Example 1 - Commuting evolution",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Classify the parity of <span class=\"fl-inline\">f(x)=e^{-x^2/a^2}</span> and <span class=\"fl-inline\">g(x)=x e^{-x^2/a^2}</span> for <span class=\"fl-inline\">a&gt;0</span>. Does a superposition containing both have definite parity?</p><p><b>Solution.</b> Parity sends <span class=\"fl-inline\">x</span> to <span class=\"fl-inline\">-x</span>. The exponent is unchanged, so <span class=\"fl-inline\">Pf=f</span>. The extra factor <span class=\"fl-inline\">x</span> changes sign, so <span class=\"fl-inline\">Pg=-g</span>. Applying the transformation twice gives the original function in both cases.</p><p><b>Superposition check.</b> Take <span class=\"fl-inline\">u=cf+dg</span>. Its transform is <span class=\"fl-inline\">Pu=cf-dg</span>. For <span class=\"fl-inline\">c</span> and <span class=\"fl-inline\">d</span> both nonzero there is no common factor <span class=\"fl-inline\">+1</span> or <span class=\"fl-inline\">-1</span> that takes <span class=\"fl-inline\">u</span> to <span class=\"fl-inline\">Pu</span>. The even and odd parts can be recovered separately as <span class=\"fl-inline\">(u+Pu)/2=cf</span> and <span class=\"fl-inline\">(u-Pu)/2=dg</span>. Parity concerns a transformation of the entire function, regardless of its sign at one point.</p>",
    "heading": "Worked Example 2 - Parity of one-dimensional states",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two orthonormal kets <span class=\"fl-inline\">|1\\rangle</span> and <span class=\"fl-inline\">|2\\rangle</span> have equal energy <span class=\"fl-inline\">E</span> and inversion exchanges them. Construct a parity basis. Can a perturbation that preserves parity split the energies?</p><p><b>Solution.</b> In the original pair the parity matrix exchanges the two components. Its eigenvectors are the normalized sum and difference,</p><span class=\"fl-display\">|\\pm\\rangle=\\frac{|1\\rangle\\pm|2\\rangle}{\\sqrt2},</span><span class=\"fl-display\">P|\\pm\\rangle=\\pm|\\pm\\rangle.</span><p>The overlap is <span class=\"fl-inline\">(1-1)/2=0</span>. Both are still energy eigenkets because the unperturbed Hamiltonian acts as <span class=\"fl-inline\">EI</span> on this subspace.</p><p><b>Splitting check.</b> In this pair choose a perturbation <span class=\"fl-inline\">V=\\delta P</span> with real <span class=\"fl-inline\">\\delta</span>. It commutes with inversion and therefore cannot mix the two parities. Its eigenvalue shifts are <span class=\"fl-inline\">+\\delta</span> and <span class=\"fl-inline\">-\\delta</span>, producing a gap <span class=\"fl-inline\">2|\\delta|</span>. Preserving parity allows this splitting even though the original pair was degenerate.</p>",
    "heading": "Worked Example 3 - Degenerate parity choice",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Actively translate a momentum eigenstate to the right by <span class=\"fl-inline\">a</span>. Determine its phase and show how the same translation moves the center of a localized packet.</p><p><b>Solution.</b> The rightward translation is defined by <span class=\"fl-inline\">(T_x(a)\\psi)(x)=\\psi(x-a)</span>. For a momentum wave <span class=\"fl-inline\">e^{ipx/\\hbar}</span> it gives</p><span class=\"fl-display\">e^{ip(x-a)/\\hbar}=e^{-ipa/\\hbar}e^{ipx/\\hbar}.</span><p>The eigenvalue of the translation is <span class=\"fl-inline\">e^{-ipa/\\hbar}</span>. It becomes one at zero displacement and the two factors for displacements <span class=\"fl-inline\">a_1,a_2</span> multiply to the factor for <span class=\"fl-inline\">a_1+a_2</span>.</p><p><b>Packet check.</b> Every momentum in a packet acquires its own phase, so the position density becomes <span class=\"fl-inline\">|\\psi(x-a)|^2</span>. Set <span class=\"fl-inline\">u=x-a</span> in its first moment.</p><span class=\"fl-display\">\\langle x\\rangle'=\\int (u+a)|\\psi(u)|^2\\,du</span><span class=\"fl-display\">=\\langle x\\rangle+a.</span><p>The negative sign in the momentum phase has produced a positive shift of the position center.</p>",
    "heading": "Worked Example 4 - Translation phase",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An energy eigenstate evolves for a time <span class=\"fl-inline\">\\tau</span>. Find its phase and predict the beat frequency of two coherent components of energies <span class=\"fl-inline\">E_1,E_2</span>.</p><p><b>Solution.</b> The generator of time translations is <span class=\"fl-inline\">H</span>, so the energy ket acquires <span class=\"fl-inline\">e^{-iE\\tau/\\hbar}</span>. Divide the second component's evolution factor by the first.</p><span class=\"fl-display\">\\frac{e^{-iE_2\\tau/\\hbar}}{e^{-iE_1\\tau/\\hbar}}</span><span class=\"fl-display\">=e^{-i(E_2-E_1)\\tau/\\hbar}.</span><p>An analyzer that mixes both components can reveal this relative phase through an interference term. One cycle takes time <span class=\"fl-inline\">h/|E_2-E_1|</span> for unequal energies, giving ordinary frequency <span class=\"fl-inline\">\\nu=|E_2-E_1|/h</span>.</p><p><b>Check.</b> A common shift of both levels cancels in the ratio. Degenerate energies yield a constant relative phase and no beat.</p>",
    "heading": "Worked Example 5 - Time phase and energy",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A state initially has spinor <span class=\"fl-inline\">(1,0)^T</span> in a <span class=\"fl-inline\">z</span> basis. Rotate the axes passively through <span class=\"fl-inline\">\\theta</span> about <span class=\"fl-inline\">y</span> using this chapter's convention. Find the amplitudes and check half and full turns.</p><p><b>Solution.</b> The passive matrix is <span class=\"fl-inline\">\\exp(i\\theta\\sigma_y/2)</span>. The identity <span class=\"fl-inline\">\\sigma_y^2=I</span> reduces its exponential to a cosine times <span class=\"fl-inline\">I</span> plus <span class=\"fl-inline\">i\\sin(\\theta/2)\\sigma_y</span>. Selecting its first column gives</p><span class=\"fl-display\">C'=\\begin{pmatrix}\\cos(\\theta/2)\\\\-\\sin(\\theta/2)\\end{pmatrix}.</span><p>The component probabilities add to <span class=\"fl-inline\">\\cos^2(\\theta/2)+\\sin^2(\\theta/2)=1</span>.</p><p><b>Angle check.</b> At <span class=\"fl-inline\">\\pi</span> the column is <span class=\"fl-inline\">(0,-1)^T</span>, so the down channel is certain. At <span class=\"fl-inline\">2\\pi</span> the column is <span class=\"fl-inline\">(-1,0)^T</span>. This common minus sign preserves the initial probabilities. At <span class=\"fl-inline\">4\\pi</span> the original column itself returns.</p>",
    "heading": "Worked Example 6 - Spinor half angle",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A monochromatic circular beam of angular frequency <span class=\"fl-inline\">\\omega</span> propagates along <span class=\"fl-inline\">+z</span> and delivers absorbed power <span class=\"fl-inline\">P</span>. Find the torque for complete absorption, ignoring orbital angular momentum. Generalize to a helicity mixture.</p><p><b>Solution.</b> Each photon supplies energy <span class=\"fl-inline\">\\hbar\\omega</span>, so the absorber receives <span class=\"fl-inline\">P/(\\hbar\\omega)</span> photons per second on average. For helicity <span class=\"fl-inline\">s=\\pm1</span> each transfers angular momentum <span class=\"fl-inline\">s\\hbar</span> along the beam.</p><span class=\"fl-display\">\\mathcal T_z=s\\hbar\\frac{P}{\\hbar\\omega}=s\\frac P\\omega.</span><p>Power divided by angular frequency has units of joules, equivalent to newton meters for a torque.</p><p><b>Mixture check.</b> For absorbed powers <span class=\"fl-inline\">P_+</span> and <span class=\"fl-inline\">P_-</span>, sum the two signed transfers to obtain <span class=\"fl-inline\">\\mathcal T_z=(P_+-P_-)/\\omega</span>. Equal powers give zero mean torque. Reversing a pure helicity reverses the torque at fixed absorbed power.</p>",
    "heading": "Worked Example 7 - Circular-photon torque",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Use <span class=\"fl-inline\">|R\\rangle=(|x\\rangle+i|y\\rangle)/\\sqrt2</span> and <span class=\"fl-inline\">|L\\rangle=(|x\\rangle-i|y\\rangle)/\\sqrt2</span>. Resolve horizontal linear polarization into helicity amplitudes. How does a relative phase change its orientation?</p><p><b>Solution.</b> Adding the two kets cancels the <span class=\"fl-inline\">y</span> term, so <span class=\"fl-inline\">|x\\rangle=(|R\\rangle+|L\\rangle)/\\sqrt2</span>. Each helicity has probability <span class=\"fl-inline\">1/2</span> and the mean helicity is zero.</p><p><b>Phase check.</b> Multiply the left component by <span class=\"fl-inline\">e^{i\\delta}</span> and expand the result back into the linear basis. Up to the common factor <span class=\"fl-inline\">e^{i\\delta/2}</span> the normalized state becomes</p><span class=\"fl-display\">\\cos(\\delta/2)|x\\rangle+\\sin(\\delta/2)|y\\rangle.</span><p>The polarization direction rotates by <span class=\"fl-inline\">\\delta/2</span>. At <span class=\"fl-inline\">\\delta=\\pi</span> the output is vertical even though the two helicity probabilities are still equal.</p>",
    "heading": "Worked Example 8 - Linear polarization helicities",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For a fully polarized <span class=\"fl-inline\">\\Lambda^0</span> sample the two final spin channels contribute <span class=\"fl-inline\">|a|^2\\cos^2(\\theta/2)</span> and <span class=\"fl-inline\">|b|^2\\sin^2(\\theta/2)</span> to the angular density. What do the forward and backward directions measure? How does incomplete polarization affect them?</p><p><b>Solution.</b> The final spins are orthogonal, so add the probabilities. Put <span class=\"fl-inline\">A=|a|^2</span>, <span class=\"fl-inline\">B=|b|^2</span>. Half-angle identities give</p><span class=\"fl-display\">f(\\theta)=\\frac{A+B}{2}+\\frac{A-B}{2}\\cos\\theta.</span><p>Hence <span class=\"fl-inline\">f(0)=A</span> and <span class=\"fl-inline\">f(\\pi)=B</span>. The endpoint difference isolates <span class=\"fl-inline\">A-B</span> while their sum gives <span class=\"fl-inline\">A+B</span>. These are densities at the endpoints, not counts integrated over entire hemispheres.</p><p><b>Polarization check.</b> If the fractions pointing along and against the reference axis are <span class=\"fl-inline\">(1+P)/2</span> and <span class=\"fl-inline\">(1-P)/2</span>, the second group reverses the cosine term. Combining them gives</p><span class=\"fl-display\">f_P(\\theta)=\\frac{A+B}{2}+P\\frac{A-B}{2}\\cos\\theta.</span><p>An unpolarized sample has no directional asymmetry even if <span class=\"fl-inline\">A</span> and <span class=\"fl-inline\">B</span> are unequal.</p>",
    "heading": "Worked Example 9 - Lambda forward and backward",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For nonnegative <span class=\"fl-inline\">A=|a|^2</span> and <span class=\"fl-inline\">B=|b|^2</span> with <span class=\"fl-inline\">A+B&gt;0</span>, prove that <span class=\"fl-inline\">\\alpha=(A-B)/(A+B)</span> lies between <span class=\"fl-inline\">-1</span> and <span class=\"fl-inline\">1</span>. Infer <span class=\"fl-inline\">A/B</span> when <span class=\"fl-inline\">\\alpha=0.60</span>.</p><p><b>Solution.</b> Since <span class=\"fl-inline\">A,B\\ge0</span>, the inequalities <span class=\"fl-inline\">-(A+B)\\le A-B\\le A+B</span> hold. Divide by their positive sum to get <span class=\"fl-inline\">|\\alpha|\\le1</span>. This guarantees <span class=\"fl-inline\">1+\\alpha\\cos\\theta\\ge0</span> in every direction.</p><p><b>Inversion check.</b> Rearranging <span class=\"fl-inline\">\\alpha(A+B)=A-B</span> gives</p><span class=\"fl-display\">\\frac A B=\\frac{1+\\alpha}{1-\\alpha}</span><span class=\"fl-display\">=\\frac{1.60}{0.40}=4.</span><p>Thus <span class=\"fl-inline\">|a|/|b|=2</span>. At <span class=\"fl-inline\">\\alpha=1</span> the denominator vanishes because <span class=\"fl-inline\">B=0</span> and the backward density is zero. At <span class=\"fl-inline\">\\alpha=-1</span> the forward density vanishes.</p>",
    "heading": "Worked Example 10 - Lambda asymmetry bound",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A spin-one <span class=\"fl-inline\">m=0</span> state has passive rotation column <span class=\"fl-inline\">(\\sin\\theta/\\sqrt2,\\cos\\theta,-\\sin\\theta/\\sqrt2)^T</span> in the order <span class=\"fl-inline\">+1,0,-1</span>. Check normalization and find the analyzer probabilities at <span class=\"fl-inline\">\\theta=60^\\circ</span>.</p><p><b>Solution.</b> Taking absolute squares gives the two outer probabilities <span class=\"fl-inline\">\\sin^2\\theta/2</span> and the central probability <span class=\"fl-inline\">\\cos^2\\theta</span>. Their sum is</p><span class=\"fl-display\">\\tfrac12\\sin^2\\theta+\\cos^2\\theta+\\tfrac12\\sin^2\\theta=1.</span><p>At <span class=\"fl-inline\">60^\\circ</span> the outcome probabilities are <span class=\"fl-inline\">3/8,1/4,3/8</span>. The mean projection is zero because the outer probabilities agree.</p><p><b>Check.</b> At zero angle the original channel is certain. At <span class=\"fl-inline\">\\pi/2</span> the middle amplitude vanishes and the two outer probabilities are each <span class=\"fl-inline\">1/2</span>. Normalization alone cannot test their relative minus sign. That sign matters when amplitudes are recombined coherently.</p>",
    "heading": "Worked Example 11 - Spin-one column check",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> One rotation table uses <span class=\"fl-inline\">e^{-i\\theta J_z/\\hbar}</span> and another uses <span class=\"fl-inline\">e^{+i\\theta J_z/\\hbar}</span>. How can both be correct? Use a spin initially along <span class=\"fl-inline\">+x</span> and a <span class=\"fl-inline\">+y</span> analyzer to expose a possible sign mistake.</p><p><b>Solution.</b> An active state turn by <span class=\"fl-inline\">\\theta</span> with fixed axes uses <span class=\"fl-inline\">U=e^{-i\\theta J_z/\\hbar}</span>. A passive rotation of the axes by the same signed angle uses <span class=\"fl-inline\">U^\\dagger</span>. To describe an active turn by <span class=\"fl-inline\">+\\theta</span> through a passive change of coordinates, turn the axes by <span class=\"fl-inline\">-\\theta</span> instead.</p><p><b>Analyzer check.</b> An active turn sends the spin direction to <span class=\"fl-inline\">(\\cos\\theta,\\sin\\theta,0)</span>. Thus</p><span class=\"fl-display\">P(+y)=\\frac{1+\\sin\\theta}{2}.</span><p>At <span class=\"fl-inline\">\\theta=\\pi/2</span> this is one. Using the passive matrix for <span class=\"fl-inline\">+\\pi/2</span> while keeping the original fixed analyzer would give zero. A positive <span class=\"fl-inline\">x</span> check alone could miss the error because its cosine dependence is even in <span class=\"fl-inline\">\\theta</span>.</p>",
    "heading": "Worked Example 12 - Active-passive audit",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Does a symmetric Hamiltonian make every state invariant?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. A symmetry commuting with the Hamiltonian maps an allowed evolution to another allowed evolution. For a symmetric well, a packet on the left can have a distinct reflected partner on the right. The symmetry relates those two motions without making either packet invariant.</p>"
   },
   {
    "body": "<p><b>Question.</b> When does nondegeneracy guarantee definite parity?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> If <span class=\"fl-inline\">[P,H]=0</span>, then <span class=\"fl-inline\">P|\\psi\\rangle</span> has the same energy as an energy eigenket <span class=\"fl-inline\">|\\psi\\rangle</span>. A nondegenerate energy leaves only one direction for that ket. Since <span class=\"fl-inline\">P^2=I</span>, the proportionality factor has to be <span class=\"fl-inline\">+1</span> or <span class=\"fl-inline\">-1</span>.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is angular momentum unchanged under parity?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Under inversion both position and momentum reverse. Their cross product satisfies <span class=\"fl-inline\">(-\\mathbf r)\\times(-\\mathbf p)=\\mathbf r\\times\\mathbf p</span>, so orbital angular momentum is an axial vector. The parity transformation differs from reversing the motion in time.</p>"
   },
   {
    "body": "<p><b>Question.</b> What connects active translation phase to momentum?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A rightward active translation sends <span class=\"fl-inline\">\\psi(x)</span> to <span class=\"fl-inline\">\\psi(x-a)</span>. Acting on <span class=\"fl-inline\">e^{ipx/\\hbar}</span> gives the phase <span class=\"fl-inline\">e^{-ipa/\\hbar}</span>. Its phase rate with displacement is <span class=\"fl-inline\">-p/\\hbar</span>, identifying momentum as the Hermitian generator in <span class=\"fl-inline\">T_x(a)=e^{-ia\\hat p_x/\\hbar}</span>.</p>"
   },
   {
    "body": "<p><b>Question.</b> Does linear polarization mean photon helicity zero?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. A linearly polarized photon has equal probabilities for the two helicities <span class=\"fl-inline\">+1</span> and <span class=\"fl-inline\">-1</span>. Their average is zero, but an individual helicity measurement still gives one of those two values. The relative phase selects the linear axis.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why do the final proton spin channels in the <span class=\"fl-inline\">\\Lambda^0</span> decay distribution contribute separate probabilities?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The two outgoing proton spin states are orthogonal. Summing over that unobserved spin removes their interference term because it contains their zero inner product. Coherent contributions to the same final spin channel still add as amplitudes.</p>"
   },
   {
    "body": "<p><b>Question.</b> What does a nonzero decay asymmetry <span class=\"fl-inline\">\\alpha</span> reveal for a polarized <span class=\"fl-inline\">\\Lambda^0</span> sample?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The directional term correlates the initial spin with the outgoing momentum. Under parity the spin stays fixed while the momentum reverses. A nonzero coefficient of that sign-changing correlation signals parity violation in the decay.</p>"
   },
   {
    "body": "<p><b>Question.</b> What protects rotation-table predictions from convention changes?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> State amplitudes, operator matrices and analyzer bras must all use consistent phases and basis order. A passive basis change then cancels inside a physical matrix element. The same relative orientation gives the same probabilities whichever convention describes it.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 24,
  "groups": [
   {
    "body": "<p>A symmetry of the law does not mean every state is unchanged. A nondegenerate commuting energy state has definite parity, but an arbitrary vector in a degenerate space need not. Full inversion is not an unspecified mirror, and angular momentum is axial. Generator signs depend on active/passive convention, while predictions do not. Linear polarization is a coherent helicity superposition, not a statistical mixture or an unavailable photon <i>m=0</i> state. In Lambda decay, orthogonal final proton spins require adding probabilities. Parity conservation would force an isotropic rate in the stated geometry; a nonzero forward-backward term is a physical violation, not merely a rotation-table sign convention.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Symmetry means that transformation and evolution commute. Transformation eigenvalues therefore persist, and parity supplies the discrete example <i>P<sup>2</sup>=I</i> with eigenvalues <i>±1</i>. Continuous rotations, translations, and time translations are generated by <i>J</i>, <i>p</i>, and <i>H</i>, giving phases whose rates are angular momentum, momentum, and energy. Circular photons carry helicity <i>±</i>ℏ; linear light coherently combines them. Polarized <i>Λ<sup>0</sup></i> decay has distribution <i>f(θ)=β(1+αcosθ)</i>, obtained by adding probabilities for orthogonal proton-spin outcomes. Nonzero <i>α</i> violates parity. Componentwise spin-half, spin-one, and photon rotation rules complete the toolkit, provided basis order and active/passive conventions remain consistent.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">QU(t)=U(t)Q,\\quad[Q,U(t)]=0,\\quad[Q,H]=0</span>",
    "heading": "17-1 Symmetry"
   },
   {
    "body": "<span class=\"fl-display\">P^2=I,\\quad P|\\psi _\\pm\\rangle =\\pm|\\psi _\\pm\\rangle ,\\quad[P,H]=0</span>",
    "heading": "17-2 Symmetry and conservation"
   },
   {
    "body": "<span class=\"fl-display\">R_z(d\\phi )=I+\\frac{iJ_zd\\phi }\\hbar ,\\quad T_x(dx)=I-\\frac{ip_x dx}\\hbar ,\\quad D_t(dt)=I-\\frac{iHdt}\\hbar</span>",
    "heading": "17-3 The conservation laws"
   },
   {
    "body": "<span class=\"fl-display\">J_z=N\\hbar =\\frac W\\omega ,\\quad R_z(\\phi )|R\\rangle =e^{i\\phi }|R\\rangle ,\\quad R_z(\\phi )|L\\rangle =e^{-i\\phi }|L\\rangle</span>",
    "heading": "17-4 Polarized light"
   },
   {
    "body": "<span class=\"fl-display\">f(\\theta )=|a|^2\\cos ^2\\frac\\theta 2+|b|^2\\sin ^2\\frac\\theta 2=\\beta (1+\\alpha \\cos \\theta )</span>",
    "heading": "17-5 The disintegration of the Λ⁰"
   },
   {
    "body": "<span class=\"fl-display\">d^1_{\\bullet,+1}=\\begin{pmatrix} c^2\\\\-\\sin \\theta /\\sqrt2\\\\s^2\\end{pmatrix},\\quad d^1_{\\bullet,0}=\\begin{pmatrix}\\sin \\theta /\\sqrt2\\\\\\cos \\theta \\\\-\\sin \\theta /\\sqrt2\\end{pmatrix},\\quad d^1_{\\bullet,-1}=\\begin{pmatrix} s^2\\\\\\sin \\theta /\\sqrt2\\\\c^2\\end{pmatrix}</span>",
    "heading": "17-6 Summary of the rotation matrices"
   },
   {
    "body": "<ul><li><b>symmetry operator.</b> A transformation commuting with the relevant dynamics.</li><li><b>commutator.</b> The difference <i>AB-BA</i>, whose vanishing expresses compatible order of operations.</li><li><b>parity.</b> The eigenvalue under full spatial inversion.</li><li><b>degeneracy.</b> The existence of linearly independent states sharing one eigenvalue.</li><li><b>generator.</b> A Hermitian operator defining an infinitesimal continuous transformation.</li><li><b>helicity.</b> Angular momentum projected along a particle's direction of motion.</li><li><b>linear polarization.</b> A coherent superposition of opposite photon helicities.</li><li><b>axial vector.</b> A quantity such as angular momentum that does not reverse under full inversion.</li><li><b>pseudoscalar.</b> A rotational scalar that reverses sign under parity.</li><li><b>asymmetry parameter.</b> The normalized forward-backward coefficient <i>α</i> in Lambda decay.</li><li><b>active rotation.</b> A rotation of the physical state relative to fixed axes.</li><li><b>rotation matrix.</b> Component amplitudes relating angular-momentum bases before and after a rotation.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
