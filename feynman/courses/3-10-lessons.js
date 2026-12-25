Feynman.add('3-10', 'lessons', [
 {
  "id": "1",
  "title": "The hydrogen molecular ion",
  "page": 4,
  "groups": [
   {
    "body": "<p>How can one electron shared by two protons create a stable bond, and what does a two-localized-orbital Hamiltonian explain or omit?</p>"
   },
   {
    "body": "<p>In an orthonormal two-state basis, <i>i</i>ℏ<i>(d(C)/dt)<sub>i</sub>=Σ<sub>j</sub>H<sub>ij</sub>C<sub>j</sub></i> with <i>H<sub>21</sub>=H<sub>12</sub><sup>*</sup></i>; each stationary root fixes a normalized component ratio. Equal diagonals <i>E<sub>0</sub></i> and coupling <i>-A</i> give normalized difference and sum states at <i>E<sub>0</sub>+A</i> and <i>E<sub>0</sub>-A</i>. For <i>H<sub>2</sub><sup>+</sup></i>, fix two protons at separation <i>R</i> and retain localized orbitals <i>|L</i>⟩<i>,|R</i>⟩. Their equal electronic diagonal is <i>α(R)</i>, their coupling is <i>-J(R)</i>, and the total energy includes proton repulsion.</p><span class=\"fl-display\">E_\\pm=\\frac{H_{11}+H_{22}}2\\pm\\sqrt{\\left(\\frac{H_{11}-H_{22}}2\\right)^2+|H_{12}|^2}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For either root, <i>C<sub>2</sub>/C<sub>1</sub>=(E-H<sub>11</sub>)/H<sub>12</sub></i>, followed by <i>|C<sub>1</sub>|<sup>2</sup>+|C<sub>2</sub>|<sup>2</sup>=1</i>. Equivalent centers give the normalized sum at electronic energy <i>α-J</i> and difference at <i>α+J</i>; after proton repulsion, <i>E<sub>bond/anti</sub> ≈ α-/+ J+e<sup>2</sup>/(4πε<sub>0</sub>R)</i>. Binding requires a minimum below dissociation. For unlike centers set <i>Δ=α<sub>L</sub>-α<sub>R</sub></i>. The roots are <i>(α<sub>L</sub>+α<sub>R</sub>)/2±√((Δ/2)<sup>2</sup>+J<sup>2</sup>)</i>; when <i>|Δ|&gt;&gt; J</i>, the uncoupled levels shift outward by <i>J<sup>2</sup>/|Δ|</i> and mix by order <i>J/|Δ|</i>. At large <i>R</i>, a bound electron with <i>p<sup>2</sup>/(2m)=-W<sub>H</sub></i> has <i>p=i√(2mW<sub>H</sub>)</i>, giving <i>J(R) ∝ </i><span class=\"fl-inline\">e^{-\\sqrt{2mW_H}R/\\hbar}</span><i>/R</i>. Proton-induced polarization contributes <i>-C<sub>4</sub>/R<sup>4</sup></i>, which has the same sign on both branches and eventually dominates exponential exchange. At small <i>R</i>, additional orbitals invalidate the basis.</p><p><b>Reasoning audit for The hydrogen molecular ion.</b> Rebuild the argument around its controlling question: How can one electron shared by two protons create a stable bond, and what does a two-localized-orbital Hamiltonian explain or omit? Name the prepared state or model space, identify the mathematical quantity that is propagated, and locate the first step at which an observable probability is formed. If alternatives contribute to one detector event, state whether a physical record distinguishes them before choosing amplitude or probability addition. Finally identify the approximation in the displayed derivation whose removal would change the prediction.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The electron is not a classical bead repeatedly choosing a proton. A stationary molecular orbital coherently spans both centers. Bonding and antibonding label wavefunction symmetry and energy, not a force added by hand. A potential minimum supplies an equilibrium separation and vibrational restoring force; electronic lowering alone is not sufficient if nuclear repulsion overwhelms it.</p><p><b>Operational reading.</b> In The hydrogen molecular ion, the preparation licenses a particular state, basis, or Hamiltonian; the evolution rule turns it into amplitudes for specified final events; and repeated detector counts test their absolute squares. Keep those three layers distinct. The practical destination of this section is The model introduces molecular orbitals, bonding-antibonding splitting, heteronuclear localization from diagonal mismatch, tight-binding methods, tunneling couplings, and the relation between electronic symmetry and chemical bonds. That application is meaningful only when the state description and the actual measurement basis are both stated.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Equivalent centers split by <i>2J</i>; strongly mismatched centers shift only by order <i>J<sup>2</sup>/|Δ|</i>. Exchange decays exponentially, whereas the common polarization attraction falls as <i>1/R<sup>4</sup></i>. Rephasing <i>|R</i>⟩ changes matrix signs, not the spectrum. Only the complete energy curve decides binding.</p><p><b>Targeted audit.</b> For The hydrogen molecular ion, carry out the checks above before trusting the interpretation. In addition, verify that every complex phase enters only through a convention-invariant combination, every reported probability is normalized, and every dimensional quantity has the stated units. Then take one simple limit suggested by the model and confirm that the equation approaches the expected special case. This guards directly against the section's characteristic error: The lower symmetric combination is not automatically a stable molecule. One must compare the complete <i>R</i>-dependent energy, including proton repulsion, and verify a minimum below the dissociation limit.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Accurate calculations include orbital overlap, polarization, excited orbitals, nuclear motion, relativistic corrections, and beyond-Born-Oppenheimer effects. A two-state LCAO model is qualitative at extreme separations.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The lower symmetric combination is not automatically a stable molecule. One must compare the complete <i>R</i>-dependent energy, including proton repulsion, and verify a minimum below the dissociation limit.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The model introduces molecular orbitals, bonding-antibonding splitting, heteronuclear localization from diagonal mismatch, tight-binding methods, tunneling couplings, and the relation between electronic symmetry and chemical bonds.</p><p><b>Transfer task.</b> Starting from The hydrogen molecular ion, change one apparatus setting or one model parameter in this application: The model introduces molecular orbitals, bonding-antibonding splitting, heteronuclear localization from diagonal mismatch, tight-binding methods, tunneling couplings, and the relation between electronic symmetry and chemical bonds. Predict first which amplitude or matrix element changes, then which probability changes, and finally which recorded frequency would reveal it. This sequence turns the section into a reusable method rather than an isolated formula.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-10T-05-15.webp\" alt=\"H2Plus Molecular Orbitals · + + · bonding: same-sign atomic amplitudes · tunneling between two proton-centered states splits bonding and antibonding energies\"></button><figcaption>Localized one-electron orbitals combine into bonding and antibonding molecular-ion branches.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>At a fixed proton separation, approximate the two localized electronic states of a molecular ion by orthonormal vectors <span class=\"fl-inline\">|L\\rangle,|R\\rangle</span> with coupling <span class=\"fl-inline\">-J</span> and <span class=\"fl-inline\">J&gt;0</span>. Imagine an external bias lowering the left site by <span class=\"fl-inline\">\\delta</span> and raising the right by <span class=\"fl-inline\">\\delta</span>. What fraction of the ground state is on the left when <span class=\"fl-inline\">\\delta=J</span>?</p><p>Remove the common diagonal energy. The lower eigenvalue is <span class=\"fl-inline\">-\\sqrt{J^2+\\delta^2}</span>. From the first row of the eigenvalue equation,</p><span class=\"fl-display\">\\frac{C_R}{C_L}=\\frac{\\sqrt{J^2+\\delta^2}-\\delta}{J}=\\sqrt2-1.</span><p>Normalizing gives <span class=\"fl-inline\">P_L=1/[1+(\\sqrt2-1)^2]\\simeq0.854</span>. A bias comparable to the coupling already concentrates much of the electron density on one side. The common proton repulsion at fixed separation shifts both eigenvalues equally and leaves this mixing unchanged.</p>",
    "heading": "Worked example - Localizing the electron by making the sites unequal",
    "kind": "example"
   },
   {
    "body": "<p>If the bias is reversed, what happens to the level splitting and the probability on the left?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The splitting <span class=\"fl-inline\">2\\sqrt{J^2+\\delta^2}</span> is even in <span class=\"fl-inline\">\\delta</span>. Reversing the bias interchanges the two sites, so <span class=\"fl-inline\">P_L</span> becomes about 0.146. Measuring the splitting alone does not identify which site is favored.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Nuclear forces",
  "page": 6,
  "groups": [
   {
    "body": "<p>What did exchange models teach about the range of nuclear forces, and why must their historical scope be stated carefully?</p>"
   },
   {
    "body": "<p>Yukawa's historical model connects finite nuclear-force range with virtual massive-meson exchange. A charged channel uses <i>p<sup>+</sup>→ n<sup>0</sup>+π<sup>+</sup></i>; a neutral channel uses <i>p<sup>+</sup>→ p<sup>+</sup>+π<sup>0</sup></i>, with analogous neutron processes. These are amplitudes, not classical pion paths. The scalar tail omits spin, isospin, tensor, multi-pion, and short-distance structure.</p><span class=\"fl-display\">V_Y(R)\\sim-g^2\\frac{e^{-R/\\lambda }}R,\\quad\\lambda =\\frac\\hbar {m_\\pi c},\\quad V_{m=0}(R)\\sim\\frac1R</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>With exchanged pion energy small beside rest energy, <i>E<sup>2</sup>=p<sup>2</sup>c<sup>2</sup>+m<sub>π</sub><sup>2</sup>c<sup>4</sup></i> gives <i>p ≈ im<sub>π</sub> c</i>, hence <span class=\"fl-inline\">e^{-m_{\\pi}cR/\\hbar}</span><i>/R</i>. A range of <i>1</i> to <i>2 fm</i>, together with ℏ <i>c≈197 MeV fm</i>, implies the historical <i>100</i> to <i>200 MeV</i> pion scale. Similar non-electromagnetic long-range forces led to the expectation of nearly equal charged- and neutral-pion masses; their small difference includes electromagnetic effects. Heavier or multi-pion exchange falls as <span class=\"fl-inline\">e^{-m_x cR/\\hbar}</span><i>/R</i> and is shorter-ranged. A massless virtual photon removes the exponential and yields Coulomb's <i>1/R</i>. Modern QCD-based effective theories add pion, contact, spin, isospin, tensor, regulator, and many-body terms.</p><p><b>Reasoning audit for Nuclear forces.</b> Rebuild the argument around its controlling question: What did exchange models teach about the range of nuclear forces, and why must their historical scope be stated carefully? Name the prepared state or model space, identify the mathematical quantity that is propagated, and locate the first step at which an observable probability is formed. If alternatives contribute to one detector event, state whether a physical record distinguishes them before choosing amplitude or probability addition. Finally identify the approximation in the displayed derivation whose removal would change the prediction.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The enduring lesson is the range-mass connection, not the claim that one scalar Yukawa potential is the whole nuclear force. Exchange is an amplitude process in quantum field theory, not tiny classical particles commuting back and forth on observable trajectories. A proton-neutron label exchange is also not by itself a complete account of binding.</p><p><b>Operational reading.</b> In Nuclear forces, the preparation licenses a particular state, basis, or Hamiltonian; the evolution rule turns it into amplitudes for specified final events; and repeated detector counts test their absolute squares. Keep those three layers distinct. The practical destination of this section is The range-mass connection informs pion physics, screened interactions, effective field theory, particle exchange, and the interpretation of short- versus long-range forces. That application is meaningful only when the state description and the actual measurement basis are both stated.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Range shrinks with mediator mass. Nearly equal pion masses give charged and neutral channels the same asymptotic range; heavier contributions die faster. The massless limit removes exponential screening. The scalar tail fixes neither every sign nor short-range behavior.</p><p><b>Targeted audit.</b> For Nuclear forces, carry out the checks above before trusting the interpretation. In addition, verify that every complex phase enters only through a convention-invariant combination, every reported probability is normalized, and every dimensional quantity has the stated units. Then take one simple limit suggested by the model and confirm that the equation approaches the expected special case. This guards directly against the section's characteristic error: Yukawa's potential is not the current complete fundamental theory of nuclei. It remains a valuable effective long-range idea and historical bridge to meson physics.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The single-boson scalar form is a historical large-distance caricature. Quantitative nuclear forces require spin, isospin, pion tensor forces, contact interactions, regulator dependence, three-nucleon forces, and ultimately QCD constraints.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Yukawa's potential is not the current complete fundamental theory of nuclei. It remains a valuable effective long-range idea and historical bridge to meson physics.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The range-mass connection informs pion physics, screened interactions, effective field theory, particle exchange, and the interpretation of short- versus long-range forces.</p><p><b>Transfer task.</b> Starting from Nuclear forces, change one apparatus setting or one model parameter in this application: The range-mass connection informs pion physics, screened interactions, effective field theory, particle exchange, and the interpretation of short- versus long-range forces. Predict first which amplitude or matrix element changes, then which probability changes, and finally which recorded frequency would reveal it. This sequence turns the section into a reusable method rather than an isolated formula.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-10T-07-16.webp\" alt=\"Nuclear Force Exchange · N N · exchange amplitude · state exchange creates an effective interaction whose range reflects the mediator\"></button><figcaption>A massive mediator produces a finite-range historical Yukawa tail, with modern-theory boundaries marked.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Suppose the magnitude of a central potential is modeled over a limited range by <span class=\"fl-inline\">|V(r)|=C e^{-r/\\lambda}/r</span>. At <span class=\"fl-inline\">r=1.0</span> fm its magnitude is 20 MeV, and at 3.0 fm it is 1.67 MeV. Estimate <span class=\"fl-inline\">\\lambda</span> without knowing <span class=\"fl-inline\">C</span>.</p><p>Multiply by <span class=\"fl-inline\">r</span> before comparing the two points. This removes the geometric factor and isolates the exponential.</p><span class=\"fl-display\">\\frac{3.0(1.67)}{1.0(20)}\\simeq0.25=e^{-2.0\\,\\mathrm{fm}/\\lambda}.</span><p>Taking a logarithm gives <span class=\"fl-inline\">\\lambda\\simeq2.0/\\ln4=1.44</span> fm. In the illustrative single-mass exchange model this corresponds to <span class=\"fl-inline\">mc^2=\\hbar c/\\lambda\\simeq137</span> MeV. Actual nuclear interactions have several contributions, so a range inferred this way describes the assumed tail.</p>",
    "heading": "Worked example - Extracting a range from an illustrative force law",
    "kind": "example"
   },
   {
    "body": "<p>If <span class=\"fl-inline\">r|V(r)|</span> were constant instead, what would happen to the inferred range? What radial dependence would remain?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The ratio would be one and the logarithmic slope zero. Within this model the inverse range then vanishes, leaving a <span class=\"fl-inline\">1/r</span> potential. A limited set of nearly equal data points could also indicate a range much longer than the measured interval.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "The hydrogen molecule",
  "page": 7,
  "groups": [
   {
    "body": "<p>How do two electrons, exchange symmetry, and spin combine to produce bonding and antibonding sectors in ordinary hydrogen?</p>"
   },
   {
    "body": "<p>With one localized orbital on each proton, two indistinguishable covalent assignments place one electron on each center. Fermion antisymmetry pairs their symmetric spatial sum with singlet spin and their antisymmetric spatial difference with triplet spin. A larger basis also contains ionic configurations with both electrons on one center.</p><span class=\"fl-display\">\\Psi_\\pm\\propto\\phi _A(1)\\phi _B(2)\\pm\\phi _B(1)\\phi _A(2),\\quad\\Psi_\\mathrm{total}(1,2)=-\\Psi_\\mathrm{total}(2,1)</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Equal addition enhances bonding-region density; subtraction creates an exchange node. Opposite-spin electrons can form the singlet bonding sector, whereas parallel spins require the triplet's antisymmetric spatial factor. The complete energy-including kinetic, both electron-proton attractions, electron repulsion, and proton repulsion-has its measured ground-state minimum near <i>0.74</i> Å. For unlike atoms, ionic configurations matter when one center's attraction offsets electron repulsion: both electrons can favor that center, leaving negative and positive ions. NaCl is the qualitative example. Covalent sharing and ionic charge transfer are continuously mixed quantum configurations, not exclusive classical categories.</p><p><b>Reasoning audit for The hydrogen molecule.</b> Rebuild the argument around its controlling question: How do two electrons, exchange symmetry, and spin combine to produce bonding and antibonding sectors in ordinary hydrogen? Name the prepared state or model space, identify the mathematical quantity that is propagated, and locate the first step at which an observable probability is formed. If alternatives contribute to one detector event, state whether a physical record distinguishes them before choosing amplitude or probability addition. Finally identify the approximation in the displayed derivation whose removal would change the prediction.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The exchange contribution is not an extra classical force between labelled electrons. It is the observable consequence of adding amplitudes for indistinguishable assignments with the required fermionic sign. Spin affects chemical energy because total antisymmetry ties spin symmetry to spatial symmetry, even when the nonrelativistic Hamiltonian has no explicit spin term. Adding ionic basis states shows how electron sharing can evolve continuously into strong charge transfer.</p><p><b>Operational reading.</b> In The hydrogen molecule, the preparation licenses a particular state, basis, or Hamiltonian; the evolution rule turns it into amplitudes for specified final events; and repeated detector counts test their absolute squares. Keep those three layers distinct. The practical destination of this section is Spin-spatial symmetry explains covalent bonding, exchange splitting, singlet-triplet spectroscopy, valence-bond theory, and the foundations of many-electron structure. That application is meaningful only when the state description and the actual measurement basis are both stated.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Exchanging electron labels changes the total state by a minus sign. Singlet spin is antisymmetric; triplet spin is symmetric. Therefore their spatial partners have opposite symmetry. The bonding curve should have its ground-state minimum near <i>0.74</i> Å, while the triplet curve lacks that same occupied bonding minimum. At large <i>R</i>, exchange overlap vanishes and separated atoms are recovered. A claimed bond must lie below the dissociation threshold.</p><p><b>Targeted audit.</b> For The hydrogen molecule, carry out the checks above before trusting the interpretation. In addition, verify that every complex phase enters only through a convention-invariant combination, every reported probability is normalized, and every dimensional quantity has the stated units. Then take one simple limit suggested by the model and confirm that the equation approaches the expected special case. This guards directly against the section's characteristic error: The Pauli principle does not say two electrons can never occupy the same spatial orbital. Opposite-spin electrons can share a symmetric spatial orbital because the total spin-space state remains antisymmetric.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Quantitative molecules need configuration interaction, ionic states, orbital relaxation, and nuclear motion. NaCl requires unlike-center energies and more than the two covalent assignments; excited singlet and triplet curves need state-specific treatment.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The Pauli principle does not say two electrons can never occupy the same spatial orbital. Opposite-spin electrons can share a symmetric spatial orbital because the total spin-space state remains antisymmetric.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Spin-spatial symmetry explains covalent bonding, exchange splitting, singlet-triplet spectroscopy, valence-bond theory, and the foundations of many-electron structure.</p><p><b>Transfer task.</b> Starting from The hydrogen molecule, change one apparatus setting or one model parameter in this application: Spin-spatial symmetry explains covalent bonding, exchange splitting, singlet-triplet spectroscopy, valence-bond theory, and the foundations of many-electron structure. Predict first which amplitude or matrix element changes, then which probability changes, and finally which recorded frequency would reveal it. This sequence turns the section into a reusable method rather than an isolated formula.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-10T-09-16.webp\" alt=\"Hydrogen Molecule Bond · + + · e e · spatial symmetry and antisymmetric spin allow two electrons to share a bond\"></button><figcaption>Fermion antisymmetry pairs singlet spin with symmetric bonding space and triplet spin with antisymmetric space.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Model two localized orthogonal orbitals <span class=\"fl-inline\">A</span> and <span class=\"fl-inline\">B</span> and the bonding orbital <span class=\"fl-inline\">g=(A+B)/\\sqrt2</span>. Put two electrons with a singlet spin state in <span class=\"fl-inline\">g</span>. What fraction of the spatial probability has both electrons at the same site?</p><p>Expand the symmetric spatial product, suppressing the spin factor.</p><span class=\"fl-display\">g(1)g(2)=\\tfrac12\\left(AA+AB+BA+BB\\right).</span><p>The four ordered product vectors are orthogonal. The probabilities for both on A and both on B are each <span class=\"fl-inline\">1/4</span>, so the total probability of double occupancy is <span class=\"fl-inline\">1/2</span>. A model charging an extra energy <span class=\"fl-inline\">U</span> for double occupancy contributes <span class=\"fl-inline\">U/2</span> to this trial state's expectation. This explains why electron repulsion can favor a more correlated state than this simple orbital product.</p>",
    "heading": "Worked example - The cost of putting both electrons on one site",
    "kind": "example"
   },
   {
    "body": "<p>Compare with the normalized spatial state <span class=\"fl-inline\">(AB+BA)/\\sqrt2</span> for the same singlet spin. Does avoiding double occupancy prove this second trial state has lower total energy?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Its double-occupancy probability is zero, so it saves <span class=\"fl-inline\">U/2</span> in that part of the energy. The two trial states can have different kinetic and hopping energies. The full Hamiltonian must be compared before selecting the lower state.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "The benzene molecule",
  "page": 9,
  "groups": [
   {
    "body": "<p>What does resonance among bonding drawings capture about benzene, and why is a literal two-Kekulé-state account insufficient?</p>"
   },
   {
    "body": "<p>Six carbon <i>p</i> orbitals and six pi electrons form a conjugated ring. Two Kekulé drawings are basis configurations, not separate structures. Benzene is unusually stabilized, and ortho-dibromobenzene is one substance rather than distinct single-bond and double-bond forms. A two-configuration model illustrates resonance lowering and bond equivalence; richer bases are needed quantitatively.</p><span class=\"fl-display\">|+\\rangle =\\frac{|K_1\\rangle +|K_2\\rangle }{\\sqrt{2(1+S)}},\\quad|-\\rangle =\\frac{|K_1\\rangle -|K_2\\rangle }{\\sqrt{2(1-S)}}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Coupling equivalent configurations splits symmetric and antisymmetric combinations. The lower stationary superposition explains resonance stabilization and equivalent carbon-carbon links, so the two ortho-dibromobenzene drawings do not label distinct bond-fixed molecules. A historical estimate gives a gap near <i>3 eV</i>, but the drawings overlap and omit other configurations. Moreover, the ideal two-state transition dipole can vanish; observed ultraviolet absorption needs allowed states or symmetry breaking. Substitution can make configuration energies and amplitudes unequal.</p><p><b>Reasoning audit for The benzene molecule.</b> Rebuild the argument around its controlling question: What does resonance among bonding drawings capture about benzene, and why is a literal two-Kekulé-state account insufficient? Name the prepared state or model space, identify the mathematical quantity that is propagated, and locate the first step at which an observable probability is formed. If alternatives contribute to one detector event, state whether a physical record distinguishes them before choosing amplitude or probability addition. Finally identify the approximation in the displayed derivation whose removal would change the prediction.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Resonance is a superposition in Hilbert space, not rapid classical alternation between line drawings. Equal bond lengths and the single ortho-dibromobenzene structure reflect a stationary delocalized electronic state. Optical activity is controlled by a transition matrix element and symmetry, not merely by an energy separation between two sketched structures.</p><p><b>Operational reading.</b> In The benzene molecule, the preparation licenses a particular state, basis, or Hamiltonian; the evolution rule turns it into amplitudes for specified final events; and repeated detector counts test their absolute squares. Keep those three layers distinct. The practical destination of this section is Benzene motivates aromaticity, delocalization, selection rules, cyclic tight-binding bands, valence-bond resonance, and the need to distinguish energy splitting from optical intensity. That application is meaningful only when the state description and the actual measurement basis are both stated.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>The symmetric and antisymmetric combinations are orthogonal when normalized with overlap. Interchanging the two Kekulé labels leaves physical spectra unchanged. A claimed optical line must have both the right gap and a nonzero dipole matrix element. Six pi orbitals imply more than two molecular levels.</p><p><b>Targeted audit.</b> For The benzene molecule, carry out the checks above before trusting the interpretation. In addition, verify that every complex phase enters only through a convention-invariant combination, every reported probability is normalized, and every dimensional quantity has the stated units. Then take one simple limit suggested by the model and confirm that the equation approaches the expected special case. This guards directly against the section's characteristic error: Benzene does not oscillate back and forth between two Kekulé structures. Those drawings are basis components of one stationary electronic state, and the simplest two-state optical prediction is incomplete.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Two drawings cannot reproduce the full benzene spectrum, correlation energy, vibronic coupling, or excited-state structure. Modern treatments use molecular orbitals, configuration interaction, density-functional methods, and symmetry analysis.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Benzene does not oscillate back and forth between two Kekulé structures. Those drawings are basis components of one stationary electronic state, and the simplest two-state optical prediction is incomplete.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Benzene motivates aromaticity, delocalization, selection rules, cyclic tight-binding bands, valence-bond resonance, and the need to distinguish energy splitting from optical intensity.</p><p><b>Transfer task.</b> Starting from The benzene molecule, change one apparatus setting or one model parameter in this application: Benzene motivates aromaticity, delocalization, selection rules, cyclic tight-binding bands, valence-bond resonance, and the need to distinguish energy splitting from optical intensity. Predict first which amplitude or matrix element changes, then which probability changes, and finally which recorded frequency would reveal it. This sequence turns the section into a reusable method rather than an isolated formula.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-10T-11-20.webp\" alt=\"Benzene Ring States · C · C · C · C · C · C · cyclic coupling creates delocalized ring states and characteristic level degeneracies\"></button><figcaption>Kekulé configurations feed a larger delocalized six-orbital pi system rather than classically alternating.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>In a six-site ring give each site energy <span class=\"fl-inline\">\\alpha</span> and couple nearest neighbors by <span class=\"fl-inline\">-J</span> with <span class=\"fl-inline\">J&gt;0</span>. For an amplitude changing by phase <span class=\"fl-inline\">q</span> at each step, the two neighbors contribute <span class=\"fl-inline\">-J(e^{iq}+e^{-iq})</span>. What energy do six independent pi electrons have in this model?</p><p>A circuit of the ring must restore the original amplitude, so <span class=\"fl-inline\">q=2\\pi n/6</span>. The levels are</p><span class=\"fl-display\">E_n=\\alpha-2J\\cos(2\\pi n/6).</span><p>The lowest energy is <span class=\"fl-inline\">\\alpha-2J</span>. The next two orbitals at <span class=\"fl-inline\">n=1,5</span> both have energy <span class=\"fl-inline\">\\alpha-J</span>. Each accepts two spins, filling these three orbitals. The total is <span class=\"fl-inline\">6\\alpha-8J</span>. Three disconnected identical two-site bonds would give <span class=\"fl-inline\">6\\alpha-6J</span>. Delocalization lowers the energy by <span class=\"fl-inline\">2J</span> within these simplifying assumptions.</p>",
    "heading": "Worked example - Filling the six orbitals of a simple benzene ring",
    "kind": "example"
   },
   {
    "body": "<p>What is the gap between the highest occupied and lowest empty one-electron levels in this model? Is that enough to guarantee a strong absorption line?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The next pair at <span class=\"fl-inline\">n=2,4</span> lies at <span class=\"fl-inline\">\\alpha+J</span>, giving a gap of <span class=\"fl-inline\">2J</span>. Optical strength also requires a nonzero transition dipole. Interactions and molecular vibrations can alter the actual observed spectrum.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Dyes",
  "page": 11,
  "groups": [
   {
    "body": "<p>Why can extending a conjugated electronic system shift absorption into the visible, and which factors prevent a one-parameter color rule?</p>"
   },
   {
    "body": "<p>Treat a chain of coupled <i>p</i> orbitals as a finite delocalized electronic system. Increasing effective conjugation length generally packs allowed energy levels more closely, lowering some occupied-to-unoccupied excitation gaps. Light absorption additionally requires a nonzero transition dipole and depends on molecular geometry, substituents, charge, vibrations, solvent, and aggregation. Historical examples such as magenta and malachite green emphasize that closely related frameworks can move the effective positive-charge center and redistribute electronic amplitudes; that change can shift the optical gap while retaining a large transition dipole and therefore strong absorption.</p><span class=\"fl-display\">\\Delta E_\\mathrm{opt}\\sim\\hbar \\omega =\\frac{hc}{\\lambda _\\mathrm{abs}},\\quad f\\propto\\Delta E_\\mathrm{opt}|\\langle  e|\\hat{\\mathbf d}|g\\rangle |^2</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>A particle-in-a-box or tight-binding analogy shows why longer delocalization tends to reduce characteristic spacings, though the precise scaling depends on the Hamiltonian and boundary conditions. A smaller optical gap corresponds to a longer absorbed wavelength. The observed color is complementary to the spectrum removed from white light and may include several overlapping bands. Oscillator strength depends on the transition dipole; symmetry can make a low-energy transition weak or forbidden even when its energy lies in the visible.</p><p><b>Reasoning audit for Dyes.</b> Rebuild the argument around its controlling question: Why can extending a conjugated electronic system shift absorption into the visible, and which factors prevent a one-parameter color rule? Name the prepared state or model space, identify the mathematical quantity that is propagated, and locate the first step at which an observable probability is formed. If alternatives contribute to one detector event, state whether a physical record distinguishes them before choosing amplitude or probability addition. Finally identify the approximation in the displayed derivation whose removal would change the prediction.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Color is a joint statement about level structure, allowed transitions, spectral line shapes, illumination, and human perception. Delocalization provides a design principle rather than a universal formula. In the magenta/malachite-green comparison, relocating the effective charge center changes the weights of resonance configurations and shifts the absorbing transition; a strong band additionally requires a sizable transition matrix element. More generally, changing conjugation can shift wavelength, while substituents and environment can change both energy and intensity.</p><p><b>Operational reading.</b> In Dyes, the preparation licenses a particular state, basis, or Hamiltonian; the evolution rule turns it into amplitudes for specified final events; and repeated detector counts test their absolute squares. Keep those three layers distinct. The practical destination of this section is Conjugation principles guide pigments, organic electronics, biological chromophores, solar cells, fluorescent probes, and tunable optical materials. That application is meaningful only when the state description and the actual measurement basis are both stated.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Energy and wavelength vary inversely. A red shift means lower photon energy. A gap alone does not guarantee strong absorption. Breaking conjugation often blue-shifts absorption. Units of <i>hc/λ</i> are energy.</p><p><b>Targeted audit.</b> For Dyes, carry out the checks above before trusting the interpretation. In addition, verify that every complex phase enters only through a convention-invariant combination, every reported probability is normalized, and every dimensional quantity has the stated units. Then take one simple limit suggested by the model and confirm that the equation approaches the expected special case. This guards directly against the section's characteristic error: A dye does not appear the same color as the wavelength it most strongly absorbs; under white light it often appears closer to the complementary transmitted or reflected color.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Real chromophores are multielectron, vibronic, solvent-sensitive systems. Configuration interaction, geometry relaxation, excited-state charge transfer, nonradiative decay, and aggregation can dominate simple one-dimensional models.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A dye does not appear the same color as the wavelength it most strongly absorbs; under white light it often appears closer to the complementary transmitted or reflected color.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Conjugation principles guide pigments, organic electronics, biological chromophores, solar cells, fluorescent probes, and tunable optical materials.</p><p><b>Transfer task.</b> Starting from Dyes, change one apparatus setting or one model parameter in this application: Conjugation principles guide pigments, organic electronics, biological chromophores, solar cells, fluorescent probes, and tunable optical materials. Predict first which amplitude or matrix element changes, then which probability changes, and finally which recorded frequency would reveal it. This sequence turns the section into a reusable method rather than an isolated formula.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-10T-13-16.webp\" alt=\"Dye Conjugation · longer conjugation lowers the electronic gap and shifts absorption toward red\"></button><figcaption>Conjugation changes optical gaps while symmetry and transition dipoles control absorption strength.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Use a one-dimensional box as a simple model for an even number <span class=\"fl-inline\">N</span> of mobile electrons in a conjugated chain of length <span class=\"fl-inline\">L</span>. Each spatial level <span class=\"fl-inline\">E_n=n^2h^2/(8mL^2)</span> holds two spins. Compare a six-electron chain with a twelve-electron chain twice as long.</p><p>The highest occupied level is <span class=\"fl-inline\">n=N/2</span>. Subtract its energy from that of the next level.</p><span class=\"fl-display\">\\Delta E=\\frac{h^2}{8mL^2}\\left[(n+1)^2-n^2\\right]=\\frac{h^2(N+1)}{8mL^2}.</span><p>Doubling both <span class=\"fl-inline\">N</span> and <span class=\"fl-inline\">L</span> changes the gap by <span class=\"fl-inline\">13/(4\\cdot7)=13/28</span>. For an allowed transition the corresponding wavelength increases by <span class=\"fl-inline\">28/13\\simeq2.15</span>. Filling the added electron states offsets part of the simple inverse-square length effect.</p>",
    "heading": "Worked example - Why the optical gap of a longer chain can shrink",
    "kind": "example"
   },
   {
    "body": "<p>If the length alone doubled with six electrons still present, what wavelength ratio would this model give? Why is that a different prediction?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The occupied quantum number would remain <span class=\"fl-inline\">n=3</span>. The entire energy difference would fall by a factor of four and the wavelength would quadruple. Adding electrons changes which two levels define the optical gap.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "The Hamiltonian of a spin one-half particle in a magnetic field",
  "page": 13,
  "groups": [
   {
    "body": "<p>What is the most general two-state magnetic Hamiltonian for spin one-half, and how do its matrix, eigenstates, and Bloch geometry encode field direction?</p>"
   },
   {
    "body": "<p>Use the <i>|+z</i>⟩<i>,|-z</i>⟩ basis and let <i>μ&gt;0</i> denote the magnitude of the magnetic-moment projection for the convention <i>H=-μ</i> <b><i>B</i></b> <i>·</i> <b><i>σ</i></b>. This is a generic two-state magnetic-moment model; mapping to an electron requires the signed gyromagnetic ratio. Any Hermitian two-state Hamiltonian can be written as <i>h<sub>0</sub>I+</i> <b><i>h</i></b> <i>·</i> <b><i>σ</i></b>.</p><span class=\"fl-display\">H_{11}=-\\mu  B_z,\\quad H_{22}=+\\mu  B_z,\\quad H_{12}=-\\mu (B_x-iB_y),\\quad H_{21}=-\\mu (B_x+iB_y),\\quad E_\\pm=\\mp\\mu |\\mathbf B|</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Expand the dot product using the Pauli matrices. Hermiticity appears as conjugate off-diagonal entries. Since <i>(</i> <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span><i>·</i> <b><i>σ</i></b> <i>)<sup>2</sup>=I</i>, its eigenvalues are <i>±1</i>, giving energies <i>-/+μ B</i>. For field direction <i>(θ,φ)</i>, the lower-energy moment-aligned spinor can be written <i>cos(θ/2)|+z</i>⟩<i>+e<sup>iφ</sup>sin(θ/2)|-z</i>⟩. The orthogonal spinor uses the complementary half angles with a consistent phase choice.</p><p><b>Reasoning audit for The Hamiltonian of a spin one-half particle in a magnetic field.</b> Rebuild the argument around its controlling question: What is the most general two-state magnetic Hamiltonian for spin one-half, and how do its matrix, eigenstates, and Bloch geometry encode field direction? Name the prepared state or model space, identify the mathematical quantity that is propagated, and locate the first step at which an observable probability is formed. If alternatives contribute to one detector event, state whether a physical record distinguishes them before choosing amplitude or probability addition. Finally identify the approximation in the displayed derivation whose removal would change the prediction.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Field direction selects the energy basis. The half angles are the spinor representation of ordinary directional geometry, and a <i>2π</i> physical rotation can change a spinor sign while leaving its isolated ray unchanged. Off-diagonal field components transfer amplitude between <i>z</i>-basis states; a purely longitudinal field changes their relative phase without changing their populations.</p><p><b>Operational reading.</b> In The Hamiltonian of a spin one-half particle in a magnetic field, the preparation licenses a particular state, basis, or Hamiltonian; the evolution rule turns it into amplitudes for specified final events; and repeated detector counts test their absolute squares. Keep those three layers distinct. The practical destination of this section is The Pauli Hamiltonian controls Stern-Gerlach splitting, magnetic resonance, spin qubits, magnetometry, and every effective two-level system written as an effective field. That application is meaningful only when the state description and the actual measurement basis are both stated.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>At <i>θ=0</i>, the aligned state is <i>|+z</i>⟩; at <i>θ=π</i>, it is <i>|-z</i>⟩ up to phase. Eigenvalues split by <i>2μ B</i>. The trace is zero for the magnetic part. Reversing <b><i>B</i></b> swaps the energy ordering. Off-diagonal entries are conjugates.</p><p><b>Targeted audit.</b> For The Hamiltonian of a spin one-half particle in a magnetic field, carry out the checks above before trusting the interpretation. In addition, verify that every complex phase enters only through a convention-invariant combination, every reported probability is normalized, and every dimensional quantity has the stated units. Then take one simple limit suggested by the model and confirm that the equation approaches the expected special case. This guards directly against the section's characteristic error: The sign of <i>μ</i> in this convenient Hamiltonian is not automatically the signed magnetic moment of an electron. State the convention before assigning which spin direction has lower energy.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Spatial gradients couple spin to motion, time-dependent fields drive transitions, and orbital angular momentum can contribute to real atomic magnetic moments. Relativistic and radiative corrections alter the gyromagnetic factor.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The sign of <i>μ</i> in this convenient Hamiltonian is not automatically the signed magnetic moment of an electron. State the convention before assigning which spin direction has lower energy.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The Pauli Hamiltonian controls Stern-Gerlach splitting, magnetic resonance, spin qubits, magnetometry, and every effective two-level system written as an effective field.</p><p><b>Transfer task.</b> Starting from The Hamiltonian of a spin one-half particle in a magnetic field, change one apparatus setting or one model parameter in this application: The Pauli Hamiltonian controls Stern-Gerlach splitting, magnetic resonance, spin qubits, magnetometry, and every effective two-level system written as an effective field. Predict first which amplitude or matrix element changes, then which probability changes, and finally which recorded frequency would reveal it. This sequence turns the section into a reusable method rather than an isolated formula.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-10T-15-15.webp\" alt=\"Spin Magnetic Precession · magnetic field · the two-state magnetic Hamiltonian produces Larmor precession of the electron spin\"></button><figcaption>An arbitrary magnetic field sets a Pauli effective axis, energy gap, half-angle spinors, and Bloch precession.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>For a two-state system with <span class=\"fl-inline\">H=-\\mu\\boldsymbol\\sigma\\cdot\\mathbf B</span> and <span class=\"fl-inline\">\\mu&gt;0</span>, suppose <span class=\"fl-inline\">H_{11}=-2\\mu B_0</span> and <span class=\"fl-inline\">H_{12}=-(3+4i)\\mu B_0</span>, with no common energy offset. Find the field and the energy separation.</p><p>Compare the diagonal with <span class=\"fl-inline\">-\\mu B_z</span>, then match the real and imaginary parts of <span class=\"fl-inline\">-\\mu(B_x-iB_y)</span>. The sign of the imaginary part fixes the sign of the transverse <span class=\"fl-inline\">y</span> component.</p><span class=\"fl-display\">\\mathbf B=B_0(3,-4,2),\\qquad |\\mathbf B|=\\sqrt{29}\\,B_0</span><p>for positive <span class=\"fl-inline\">B_0</span>. Hermiticity gives <span class=\"fl-inline\">H_{21}=H_{12}^*</span>. The two energies are <span class=\"fl-inline\">\\pm\\sqrt{29}\\,\\mu B_0</span>, separated by <span class=\"fl-inline\">2\\sqrt{29}\\,\\mu B_0</span>. All three field components contribute to the splitting.</p>",
    "heading": "Worked example - Reconstructing a magnetic field from matrix entries",
    "kind": "example"
   },
   {
    "body": "<p>If only the two off-diagonal entries are complex conjugated in this fixed basis, which component changes sign? Can the measured energies distinguish the two fields?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The real part is unchanged and the imaginary part reverses, so only <span class=\"fl-inline\">B_y</span> changes sign. Both fields have the same length, hence the same spectrum. A directional spin measurement is needed to distinguish them.</p>"
   }
  ]
 },
 {
  "id": "7",
  "title": "The spinning electron in a magnetic field",
  "page": 15,
  "groups": [
   {
    "body": "<p>How does the electron's signed magnetic moment generate quantum precession, and what survives or fails in the classical spinning-object analogy?</p>"
   },
   {
    "body": "<p>For a real electron let <i>e&gt;0</i> denote the magnitude of charge and write <b><i>μ</i></b><i><sub>e</sub>=γ<sub>e</sub></i> <b><i>S</i></b> with signed <i>γ<sub>e</sub>&lt;0</i>, approximately <i>-g e/(2m<sub>e</sub>)</i>. Then <i>H=-</i> <b><i>μ</i></b><i><sub>e</sub>·</i> <b><i>B</i></b>. In a uniform static field, a coherent superposition of the two field-axis energy eigenstates accumulates a relative phase.</p><span class=\"fl-display\">\\frac{d\\langle \\mathbf S\\rangle }{dt}=\\gamma _e\\langle \\mathbf S\\rangle \\times\\mathbf B,\\quad|\\omega _L|=|\\gamma _e|B,\\quad\\Delta E=\\hbar |\\omega _L|</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Use the Pauli commutators in the Heisenberg equation or evolve the two eigenstate phases. The expectation vector rotates about the field at the signed Larmor rate; the negative electron gyromagnetic ratio fixes the sense. In the convention of the preceding section, where the moment projection magnitude is <i>μ</i>, the splitting is <i>2μ B</i> and the angular-frequency magnitude is <i>2μ B/</i>ℏ. Add a weak transverse field <i>B<sub>1</sub>cosω t</i>: its off-diagonal Hamiltonian terms can drive spin flips, and the response is largest near <i>ω=|γ<sub>e</sub>|B<sub>0</sub></i>, where the drive matches the static-field splitting. Population inversion plus coherent stimulated emission or feedback turns this magnetic-resonance mechanism into the spin-maser idea. A general two-state Hamiltonian <i>h<sub>0</sub>I+</i> <b><i>h</i></b> <i>·</i> <b><i>σ</i></b> rotates its Bloch vector about <b><i>h</i></b> at rate <i>2|</i> <b><i>h</i></b> <i>|/</i>ℏ.</p><p><b>Reasoning audit for The spinning electron in a magnetic field.</b> Rebuild the argument around its controlling question: How does the electron's signed magnetic moment generate quantum precession, and what survives or fails in the classical spinning-object analogy? Name the prepared state or model space, identify the mathematical quantity that is propagated, and locate the first step at which an observable probability is formed. If alternatives contribute to one detector event, state whether a physical record distinguishes them before choosing amplitude or probability addition. Finally identify the approximation in the displayed derivation whose removal would change the prediction.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Precession summarizes changing measurement probabilities and expectation values. It does not require a tiny charged sphere spinning fast enough to create the moment; that classical picture conflicts with spin's intrinsic quantization and historically fails quantitatively. Uniform fields rotate phase, while gradients correlate spin with spatial paths.</p><p><b>Operational reading.</b> In The spinning electron in a magnetic field, the preparation licenses a particular state, basis, or Hamiltonian; the evolution rule turns it into amplitudes for specified final events; and repeated detector counts test their absolute squares. Keep those three layers distinct. The practical destination of this section is Electron spin resonance, near-resonant transverse-field control, spin masers, magnetic resonance imaging, atomic clocks, precision <i>g</i>-factor tests, and coherent qubit rotations all use this phase-precession relation. That application is meaningful only when the state description and the actual measurement basis are both stated.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>The frequency is proportional to field magnitude and reverses sense when the signed field or gyromagnetic ratio reverses. A state aligned with the field has no changing Bloch direction. Norm and field-axis populations remain fixed. The frequency equals the energy gap divided by ℏ.</p><p><b>Targeted audit.</b> For The spinning electron in a magnetic field, carry out the checks above before trusting the interpretation. In addition, verify that every complex phase enters only through a convention-invariant combination, every reported probability is normalized, and every dimensional quantity has the stated units. Then take one simple limit suggested by the model and confirm that the equation approaches the expected special case. This guards directly against the section's characteristic error: Quantum spin precession is not proof that the electron is an extended ball rotating in ordinary space. The spinor and its magnetic coupling are fundamental quantum degrees of freedom.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Relaxation, dephasing, magnetic-field inhomogeneity, relativistic motion, anomalous magnetic moment, and coupling to orbital degrees of freedom modify the ideal precession. Measurement outcomes remain discrete even when the expectation vector rotates smoothly.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Quantum spin precession is not proof that the electron is an extended ball rotating in ordinary space. The spinor and its magnetic coupling are fundamental quantum degrees of freedom.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Electron spin resonance, near-resonant transverse-field control, spin masers, magnetic resonance imaging, atomic clocks, precision <i>g</i>-factor tests, and coherent qubit rotations all use this phase-precession relation.</p><p><b>Transfer task.</b> Starting from The spinning electron in a magnetic field, change one apparatus setting or one model parameter in this application: Electron spin resonance, near-resonant transverse-field control, spin masers, magnetic resonance imaging, atomic clocks, precision <i>g</i>-factor tests, and coherent qubit rotations all use this phase-precession relation. Predict first which amplitude or matrix element changes, then which probability changes, and finally which recorded frequency would reveal it. This sequence turns the section into a reusable method rather than an isolated formula.</p>",
    "heading": "Applications"
   },
   {
    "body": "<p>A beam of electrons begins with mean spin along <span class=\"fl-inline\">+x</span> in a uniform field along <span class=\"fl-inline\">+z</span>. The signed gyromagnetic ratio is <span class=\"fl-inline\">\\gamma_e&lt;0</span>. Which way does the mean spin initially move, and how long does a quarter turn take if <span class=\"fl-inline\">|\\gamma_e|/(2\\pi)=28</span> GHz/T and <span class=\"fl-inline\">B=2.0</span> mT?</p><p>The cross product <span class=\"fl-inline\">\\langle\\mathbf S\\rangle\\times\\mathbf B</span> points along <span class=\"fl-inline\">-y</span>. Multiplication by the negative gyromagnetic ratio makes the derivative point along <span class=\"fl-inline\">+y</span>. The cyclic frequency is <span class=\"fl-inline\">28(0.0020)</span> GHz, or 56 MHz.</p><span class=\"fl-display\">t_{1/4}=\\frac1{4f}=\\frac1{4(56\\times10^6)}\\,\\mathrm{s}\\simeq4.46\\,\\mathrm{ns}.</span><p>After a quarter cycle a positive <span class=\"fl-inline\">y</span> analyzer transmits an ideally polarized beam. The sign would be lost if only the positive energy gap were used to describe the motion.</p>",
    "heading": "Worked example - Determining the electron's sense of precession",
    "kind": "example"
   },
   {
    "body": "<p>At that instant which way does the electron's mean magnetic moment point? What if the original magnetic field is reversed?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Since <span class=\"fl-inline\">\\boldsymbol\\mu_e=\\gamma_e\\mathbf S</span>, the magnetic moment points along <span class=\"fl-inline\">-y</span> when the spin points along <span class=\"fl-inline\">+y</span>. Reversing the field reverses the sense of precession while keeping its speed fixed. The quarter-turn spin then points toward <span class=\"fl-inline\">-y</span> and the moment toward <span class=\"fl-inline\">+y</span>.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 17,
  "groups": [
   {
    "body": "<p><b>Problem.</b> At proton separation <span class=\"fl-inline\">R</span> the localized electronic basis of a molecular ion is approximated as orthonormal. Both diagonal energies are <span class=\"fl-inline\">\\alpha(R)</span> and the coupling is <span class=\"fl-inline\">-J(R)</span> with <span class=\"fl-inline\">J&gt;0</span>. Find the electronic splitting and add the proton repulsion.</p><p><b>Solution.</b> The Hamiltonian maps <span class=\"fl-inline\">(1,1)^T</span> to <span class=\"fl-inline\">(\\alpha-J)(1,1)^T</span> and <span class=\"fl-inline\">(1,-1)^T</span> to <span class=\"fl-inline\">(\\alpha+J)(1,-1)^T</span>. Divide each column by <span class=\"fl-inline\">\\sqrt2</span> to normalize it. The symmetric orbital has the lower energy and the gap is <span class=\"fl-inline\">2J</span>.</p><p><b>Including both nuclei.</b> The repulsive proton energy is common to both electronic states. With <span class=\"fl-inline\">K=e^2/(4\\pi\\epsilon_0)</span> the two total energy curves are</p><span class=\"fl-display\">U_s(R)=\\alpha(R)-J(R)+K/R,</span><span class=\"fl-display\">U_a(R)=\\alpha(R)+J(R)+K/R.</span><p>Their difference remains <span class=\"fl-inline\">2J(R)</span>. Their individual slopes change, so equilibrium cannot be inferred from the electronic splitting alone. At large separation both the coupling and proton repulsion tend to zero.</p>",
    "heading": "Worked Example 1 - Ion bonding split",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> The electronic energy of a molecular ion decreases at intermediate separation. What extra tests establish a stable bond in the fixed-nuclei energy curve? Estimate the small-vibration frequency from the curve.</p><p><b>Solution.</b> Include nuclear repulsion and compare the total <span class=\"fl-inline\">U(R)</span> with the separated hydrogen-plus-proton energy <span class=\"fl-inline\">U_\\infty</span>. A smooth, isolated stable minimum at <span class=\"fl-inline\">R_e</span> with positive curvature obeys</p><span class=\"fl-display\">U'(R_e)=0,\\quad K=U''(R_e)&gt;0,</span><span class=\"fl-display\">D_e=U_\\infty-U(R_e)&gt;0.</span><p>The first condition sets the force to zero. The second makes it restoring, and the third places the minimum below dissociation.</p><p><b>Vibration check.</b> Near this minimum put <span class=\"fl-inline\">x=R-R_e</span>. The change in energy is approximately <span class=\"fl-inline\">Kx^2/2</span>, so the relative motion satisfies <span class=\"fl-inline\">M_r\\ddot x=-Kx</span>. For equal proton masses <span class=\"fl-inline\">M_r=m_p/2</span> and</p><span class=\"fl-display\">\\omega_{\\rm vib}=\\sqrt{K/M_r}.</span><p>A quantum vibrational ground state also has zero-point energy. In the harmonic estimate the remaining binding is <span class=\"fl-inline\">D_e-\\hbar\\omega_{\\rm vib}/2</span>, so a very shallow well warrants a separate bound-state check.</p>",
    "heading": "Worked Example 2 - Binding criterion",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Estimate the force range associated with an exchanged particle of mass <span class=\"fl-inline\">m</span> in the static scalar model. Use <span class=\"fl-inline\">\\hbar c\\simeq197\\,\\mathrm{MeV\\,fm}</span> and a pion-scale rest energy of <span class=\"fl-inline\">140\\,\\mathrm{MeV}</span>. Compare with the massless limit.</p><p><b>Solution.</b> The spatial factor in the potential is <span class=\"fl-inline\">e^{-mcR/\\hbar}/R</span>. Define the range as the length over which its exponential alone falls by <span class=\"fl-inline\">1/e</span>. This makes <span class=\"fl-inline\">mc\\lambda/\\hbar=1</span> and</p><span class=\"fl-display\">\\lambda=\\frac{\\hbar}{mc}=\\frac{\\hbar c}{mc^2}</span><span class=\"fl-display\">\\simeq\\frac{197}{140}\\,\\mathrm{fm}\\approx1.41\\,\\mathrm{fm}.</span><p>Doubling the mediator mass halves this length. The ratio of energy times length to energy has units of length.</p><p><b>Limit check.</b> At fixed <span class=\"fl-inline\">R</span> the exponential tends to one as <span class=\"fl-inline\">m\\to0</span>. The model then retains the <span class=\"fl-inline\">1/R</span> dependence without a finite exponential range. A force obtained by differentiating that potential still decreases with distance.</p>",
    "heading": "Worked Example 3 - Mediator range",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For <span class=\"fl-inline\">V(R)=-C e^{-R/\\lambda}/R</span> with <span class=\"fl-inline\">C&gt;0</span>, compare the exponential suppression at <span class=\"fl-inline\">R=\\lambda</span> and <span class=\"fl-inline\">3\\lambda</span>. How much smaller is the full potential magnitude at the larger distance?</p><p><b>Solution.</b> The exponential changes from <span class=\"fl-inline\">e^{-1}</span> to <span class=\"fl-inline\">e^{-3}</span>. The ratio of those factors is <span class=\"fl-inline\">e^{-2}\\approx0.135</span>. The geometric denominator also increases by a factor of three, giving</p><span class=\"fl-display\">\\frac{|V(3\\lambda)|}{|V(\\lambda)|}</span><span class=\"fl-display\">=\\frac{e^{-3}}{3e^{-1}}=\\frac{e^{-2}}3\\approx0.0451.</span><p>Only about <span class=\"fl-inline\">4.5\\%</span> of the original magnitude remains. The constant <span class=\"fl-inline\">C</span> cancels in the comparison.</p><p><b>Check.</b> Multiplying each measurement by its radius before taking the ratio recovers <span class=\"fl-inline\">e^{-2}</span>. For large <span class=\"fl-inline\">R</span> both the exponential and the geometric factor suppress the potential.</p>",
    "heading": "Worked Example 4 - Yukawa suppression",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two electrons are in a spin singlet. What symmetry must their spatial state have? Can they occupy the same bonding orbital? Compare with the spin triplet.</p><p><b>Solution.</b> For a product of a spatial factor <span class=\"fl-inline\">\\Phi</span> and a spin factor <span class=\"fl-inline\">\\chi</span>, exchanging the complete electron labels must multiply <span class=\"fl-inline\">\\Phi\\chi</span> by <span class=\"fl-inline\">-1</span>. The normalized singlet is</p><span class=\"fl-display\">\\chi_s=\\frac{|\\uparrow\\downarrow\\rangle-|\\downarrow\\uparrow\\rangle}{\\sqrt2}.</span><p>Its sign reverses under exchange, so the spatial factor must satisfy <span class=\"fl-inline\">\\Phi(2,1)=\\Phi(1,2)</span>. The orbital product <span class=\"fl-inline\">g(1)g(2)</span> has precisely this symmetry. Both electrons can therefore occupy a bonding orbital with substantial density between the nuclei.</p><p><b>Triplet check.</b> A triplet spin factor is symmetric. Its spatial partner must instead satisfy <span class=\"fl-inline\">\\Phi(2,1)=-\\Phi(1,2)</span>. The same-orbital product cannot satisfy that condition unless it vanishes.</p>",
    "heading": "Worked Example 5 - Fermion pairing",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two electrons occupy the triplet spin sector. Construct a compatible spatial wave function from orthonormal orbitals <span class=\"fl-inline\">a,b</span> and locate an exchange node. Does this prove that every triplet molecular state is unbound?</p><p><b>Solution.</b> The symmetric triplet requires an antisymmetric spatial factor. Subtract the two possible assignments of orbital labels.</p><span class=\"fl-display\">\\Phi(1,2)=\\frac{a(1)b(2)-b(1)a(2)}{\\sqrt2}.</span><p>The cross terms in its norm vanish by orbital orthogonality. Exchanging the particle coordinates gives <span class=\"fl-inline\">-\\Phi</span>. At equal positions the two products are identical, so <span class=\"fl-inline\">\\Phi(\\mathbf r,\\mathbf r)=0</span>. This is an exchange node in the joint configuration space.</p><p><b>Scope check.</b> Setting <span class=\"fl-inline\">a=b</span> would give the zero ket, so a triplet cannot place both electrons in the same lowest bonding orbital. That restriction weakens bonding in the simple ground-configuration picture. An excited triplet has its own energy curve and dissociation threshold. Its binding must be tested against that threshold.</p>",
    "heading": "Worked Example 6 - Triplet spatial node",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two normalized Kekulé configurations <span class=\"fl-inline\">|K_1\\rangle</span> and <span class=\"fl-inline\">|K_2\\rangle</span> have real overlap <span class=\"fl-inline\">S</span> with <span class=\"fl-inline\">|S|&lt;1</span>. Normalize their sum and difference and check their mutual overlap.</p><p><b>Solution.</b> In expanding the squared norm the two diagonal terms contribute one each and the two off-diagonal terms each contribute <span class=\"fl-inline\">\\pm S</span>.</p><span class=\"fl-display\">\\|\\,|K_1\\rangle\\pm|K_2\\rangle\\,\\|^2=2(1\\pm S).</span><p>The normalized combinations are therefore</p><span class=\"fl-display\">|\\pm\\rangle=\\frac{|K_1\\rangle\\pm|K_2\\rangle}{\\sqrt{2(1\\pm S)}}.</span><p>The numerator of <span class=\"fl-inline\">\\langle+|-\\rangle</span> is <span class=\"fl-inline\">1-S+S-1=0</span>. The two combinations are orthogonal even though the two original configurations overlap.</p><p><b>Check.</b> For <span class=\"fl-inline\">S=0</span> the denominators reduce to <span class=\"fl-inline\">\\sqrt2</span>. As <span class=\"fl-inline\">S\\to1</span> the raw difference loses its norm. At <span class=\"fl-inline\">S=1</span> the two identical kets no longer span a two-state model.</p>",
    "heading": "Worked Example 7 - Benzene overlap normalization",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A molecular model predicts an energy gap in the visible range but gives <span class=\"fl-inline\">\\langle f|\\hat d|i\\rangle=0</span> for the incident polarization. Can it account for a strong electric-dipole absorption line? How can a weak distortion change the result?</p><p><b>Solution.</b> A resonant photon supplies the right energy. The coupling to the field is also needed. With dipole interaction <span class=\"fl-inline\">-\\hat d\\mathcal E(t)</span> the transition amplitude is proportional to the matrix element <span class=\"fl-inline\">d_{fi}</span>. Its vanishing makes the electric-dipole transition dark in this model.</p><p><b>Distortion check.</b> Suppose a distortion mixes an allowed state <span class=\"fl-inline\">|g\\rangle</span> into the final state. To first order, <span class=\"fl-inline\">|f'\\rangle\\simeq|f\\rangle+\\eta|g\\rangle</span> with small <span class=\"fl-inline\">\\eta</span>. Then</p><span class=\"fl-display\">\\langle f'|\\hat d|i\\rangle\\simeq\\eta^*d_{gi}.</span><p>The squared matrix element grows as <span class=\"fl-inline\">|\\eta|^2|d_{gi}|^2</span>. Vibrational motion that breaks the original symmetry can therefore lend intensity to a weak line. The energy gap alone gives no estimate of its strength.</p>",
    "heading": "Worked Example 8 - Optical selection audit",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A dye absorbs strongly near wavelength <span class=\"fl-inline\">\\lambda=500\\,\\mathrm{nm}</span> in vacuum. Estimate the photon energy and compare it with absorption at <span class=\"fl-inline\">600\\,\\mathrm{nm}</span>. How is absorbed light related to the color seen in transmission?</p><p><b>Solution.</b> A photon has energy <span class=\"fl-inline\">h\\nu</span> and <span class=\"fl-inline\">\\nu=c/\\lambda</span>. Use <span class=\"fl-inline\">hc\\simeq1240\\,\\mathrm{eV\\,nm}</span> to cancel the nanometers directly.</p><span class=\"fl-display\">\\Delta E_{500}=\\frac{1240}{500}\\,\\mathrm{eV}=2.48\\,\\mathrm{eV},</span><span class=\"fl-display\">\\Delta E_{600}\\simeq2.07\\,\\mathrm{eV}.</span><p>The longer wavelength probes a smaller gap. The energy ratio is <span class=\"fl-inline\">600/500=1.20</span>, as expected for an inverse dependence.</p><p><b>Color check.</b> Under broad white illumination a strong absorption band removes part of the incident spectrum. The remaining wavelengths often give a complementary tint. Predicting the exact perceived color requires the full transmitted spectrum and the response of the eye.</p>",
    "heading": "Worked Example 9 - Color-energy conversion",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For <span class=\"fl-inline\">H=-\\mu\\mathbf B\\cdot\\boldsymbol\\sigma</span> with real <span class=\"fl-inline\">\\mu&gt;0</span>, find all four matrix entries in the <span class=\"fl-inline\">z</span> basis. What changes when the field lies in the <span class=\"fl-inline\">xz</span> plane?</p><p><b>Solution.</b> Only <span class=\"fl-inline\">\\sigma_z</span> contributes diagonal entries. The upper-right entries of <span class=\"fl-inline\">\\sigma_x</span> and <span class=\"fl-inline\">\\sigma_y</span> are <span class=\"fl-inline\">1</span> and <span class=\"fl-inline\">-i</span>, respectively. Collecting all terms gives</p><span class=\"fl-display\">H=-\\mu\\begin{pmatrix}B_z&amp;B_x-iB_y\\\\B_x+iB_y&amp;-B_z\\end{pmatrix}.</span><p>The diagonal elements are opposite and real, and <span class=\"fl-inline\">H_{21}=H_{12}^*</span>, as required for Hermiticity. The transverse field provides the coupling between the two <span class=\"fl-inline\">z</span> channels.</p><p><b>Plane check.</b> If <span class=\"fl-inline\">B_y=0</span> the coupling is real and equals <span class=\"fl-inline\">-\\mu B_x</span>. If <span class=\"fl-inline\">B_x</span> also vanishes, both channels evolve independently. Squaring the full matrix gives <span class=\"fl-inline\">\\mu^2|\\mathbf B|^2 I</span> for any orientation.</p>",
    "heading": "Worked Example 10 - Spin matrix entries",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A nonzero field points along a unit vector <span class=\"fl-inline\">\\hat{\\mathbf n}</span> with polar angles <span class=\"fl-inline\">\\theta,\\phi</span>. Construct the aligned and opposite spinors in a <span class=\"fl-inline\">z</span> basis and identify their energies for <span class=\"fl-inline\">H=-\\mu B\\hat{\\mathbf n}\\cdot\\boldsymbol\\sigma</span>, <span class=\"fl-inline\">\\mu&gt;0</span>.</p><p><b>Solution.</b> Choose the first component real and write <span class=\"fl-inline\">c=\\cos(\\theta/2)</span> and <span class=\"fl-inline\">s=\\sin(\\theta/2)</span>. The aligned ket has components</p><span class=\"fl-display\">|+\\hat{\\mathbf n}\\rangle=\\begin{pmatrix}c\\\\e^{i\\phi}s\\end{pmatrix}.</span><p>The first row of <span class=\"fl-inline\">\\hat{\\mathbf n}\\cdot\\boldsymbol\\sigma</span> gives <span class=\"fl-inline\">c\\cos\\theta+s\\sin\\theta=c</span>. The second gives <span class=\"fl-inline\">e^{i\\phi}(c\\sin\\theta-s\\cos\\theta)=e^{i\\phi}s</span>. The eigenvalue is <span class=\"fl-inline\">+1</span>, so its energy is <span class=\"fl-inline\">-\\mu B</span>.</p><p><b>Orthogonality check.</b> An independent normalized choice is</p><span class=\"fl-display\">|-\\hat{\\mathbf n}\\rangle=\\begin{pmatrix}-s\\\\e^{i\\phi}c\\end{pmatrix}.</span><p>The overlap is <span class=\"fl-inline\">-cs+sc=0</span>. This spinor has eigenvalue <span class=\"fl-inline\">-1</span> and energy <span class=\"fl-inline\">+\\mu B</span>. At <span class=\"fl-inline\">\\theta=0</span> the two columns reduce to the <span class=\"fl-inline\">z</span> eigenstates up to phase.</p>",
    "heading": "Worked Example 11 - Field-direction spinor",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A spin-<span class=\"fl-inline\">1/2</span> particle has magnetic-moment projection magnitude <span class=\"fl-inline\">\\mu</span> in a uniform field of magnitude <span class=\"fl-inline\">B</span>. Find the Larmor angular frequency. Use the signed electron gyromagnetic ratio <span class=\"fl-inline\">\\gamma_e&lt;0</span> to predict the initial motion of an electron spin pointing along <span class=\"fl-inline\">+x</span> in a <span class=\"fl-inline\">+z</span> field.</p><p><b>Solution.</b> The two interaction energies are <span class=\"fl-inline\">-\\mu B</span> and <span class=\"fl-inline\">+\\mu B</span>. A coherent superposition acquires relative phase with angular rate of magnitude</p><span class=\"fl-display\">|\\omega_L|=\\frac{2\\mu B}{\\hbar}.</span><p>For an electron, <span class=\"fl-inline\">\\boldsymbol\\mu=\\gamma_e\\mathbf S</span>, so <span class=\"fl-inline\">\\mu=|\\gamma_e|\\hbar/2</span> and <span class=\"fl-inline\">|\\omega_L|=|\\gamma_e|B</span>. The projection magnitude alone cannot determine the precession sense.</p><p><b>Sign check.</b> With <span class=\"fl-inline\">H=-\\gamma_e\\mathbf S\\cdot\\mathbf B</span> the spin obeys</p><span class=\"fl-display\">\\frac{d\\langle\\mathbf S\\rangle}{dt}=\\gamma_e\\langle\\mathbf S\\rangle\\times\\mathbf B.</span><p>Initially <span class=\"fl-inline\">\\hat{\\mathbf x}\\times\\hat{\\mathbf z}=-\\hat{\\mathbf y}</span>. Multiplication by negative <span class=\"fl-inline\">\\gamma_e</span> sends the mean spin toward <span class=\"fl-inline\">+y</span>. Reversing the field reverses the motion at fixed frequency magnitude.</p>",
    "heading": "Worked Example 12 - Electron Larmor magnitude",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why must proton repulsion be included in the molecular ion?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Varying proton separation changes the repulsive energy <span class=\"fl-inline\">e^2/(4\\pi\\epsilon_0R)</span> as well as the electronic energy. A binding prediction needs a minimum of their sum below the separated-particle limit. A decrease in just one term cannot establish that minimum.</p>"
   },
   {
    "body": "<p><b>Question.</b> What does a massive exchanged particle suggest about range?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The static scalar model contains <span class=\"fl-inline\">e^{-R/\\lambda}</span> with <span class=\"fl-inline\">\\lambda=\\hbar/(mc)</span>. A larger mass shortens the distance over which the exponential falls by a factor <span class=\"fl-inline\">1/e</span>. The range is a scale for suppression, with no abrupt cutoff at <span class=\"fl-inline\">R=\\lambda</span>.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is the Yukawa form labelled historical and effective?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The simple Yukawa form connects a mediator mass with the distance scale of a potential tail. It leaves out the spin and isospin dependence of nucleon interactions, tensor forces, short-distance terms and many-body contributions. Its range estimate alone cannot predict the full interaction.</p>"
   },
   {
    "body": "<p><b>Question.</b> How can spin affect the bond in a hydrogen molecule when the model Hamiltonian contains no explicit spin interaction?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The complete two-electron state must change sign on exchange. Singlet and triplet spin factors therefore require different spatial symmetries. These constraints change which orbital combinations are allowed and can change both kinetic and electrostatic energy.</p>"
   },
   {
    "body": "<p><b>Question.</b> Do Kekulé drawings describe benzene changing classically in time?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The two drawings label electronic configurations. A stationary molecular state can contain amplitudes for both with a fixed relative phase. It has a single time-dependent energy phase, so its charge density need not oscillate between the drawings.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why can a visible-size energy gap still be optically dark?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The energy gap determines which photon frequency is resonant. The electric-dipole matrix element determines whether that field polarization couples the states. If symmetry makes the integrand odd across a symmetric domain, the integral cancels and the electric-dipole transition is dark.</p>"
   },
   {
    "body": "<p><b>Question.</b> What are the eigenenergies of <span class=\"fl-inline\">H=-\\mu\\mathbf B\\cdot\\boldsymbol\\sigma</span> for <span class=\"fl-inline\">\\mu&gt;0</span>?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The Pauli identity gives <span class=\"fl-inline\">H^2=\\mu^2|\\mathbf B|^2 I</span>. Since the trace of <span class=\"fl-inline\">H</span> is zero, the two energies are <span class=\"fl-inline\">-\\mu|\\mathbf B|</span> and <span class=\"fl-inline\">+\\mu|\\mathbf B|</span>. The gap closes when the field vanishes.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does spin precess at gap divided by ℏ?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Each energy component has a phase rate <span class=\"fl-inline\">-E/\\hbar</span>. Taking the ratio of two amplitudes subtracts their phase rates, giving a relative angular speed <span class=\"fl-inline\">|\\Delta E|/\\hbar</span>. A transverse spin measurement combines the two components and detects that changing phase.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 30,
  "groups": [
   {
    "body": "<p>A two-state matrix is a reusable mathematical form, not evidence that all two-state systems share one microscopic mechanism. Molecular-ion stability requires the full separation-dependent energy and fails outside the orbital truncation. The Yukawa potential is a historical effective large-distance model, not modern complete nuclear theory or a classical courier picture. Electron exchange in hydrogen follows indistinguishability and fermion antisymmetry; it is distinct from mediator exchange. Opposite-spin electrons may share a spatial orbital. Benzene does not alternate classically between two drawings, and the naive two-Kekulé optical matrix element can vanish. Conjugation length influences but does not alone determine dye color or intensity. Spin half uses half-angle spinors and a Hermitian Pauli Hamiltonian; the electron's signed magnetic moment must be separated from a positive projection-magnitude convention, and precession does not imply a literal spinning charged sphere.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Hermitian two-state matrices give real stationary roots and normalized eigenvectors. Molecular-ion exchange produces bonding and antibonding states, second-order asymmetric shifts, and an evanescent <span class=\"fl-inline\">e^{-\\sqrt{2mW_H}R/\\hbar}</span><i>/R</i> tail; a common <i>-C<sub>4</sub>/R<sup>4</sup></i> polarization attraction eventually dominates, while binding requires a full energy minimum. Charged and neutral pion channels motivate Yukawa's massive tail; heavier exchange is shorter-ranged and photons give unscreened <i>1/R</i>, with modern nuclear forces requiring richer QCD-based operators. Fermion antisymmetry links spin to spatial bonding, and ionic configurations extend covalent sharing toward charge transfer. Benzene's stationary superposition explains equivalent bonds and ortho-dibromobenzene; transition strength still needs a dipole matrix element. Conjugation guides, but does not uniquely fix, dye spectra. Spin half has Pauli-field energies <i>-/+μ B</i>, half-angle spinors, and precession at gap divided by ℏ, with the electron's signed gyromagnetic ratio fixing sense.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">E_\\pm=\\frac{H_{11}+H_{22}}2\\pm\\sqrt{\\left(\\frac{H_{11}-H_{22}}2\\right)^2+|H_{12}|^2}</span>",
    "heading": "10-1 The hydrogen molecular ion"
   },
   {
    "body": "<span class=\"fl-display\">V_Y(R)\\sim-g^2\\frac{e^{-R/\\lambda }}R,\\quad\\lambda =\\frac\\hbar {m_\\pi c},\\quad V_{m=0}(R)\\sim\\frac1R</span>",
    "heading": "10-2 Nuclear forces"
   },
   {
    "body": "<span class=\"fl-display\">\\Psi_\\pm\\propto\\phi _A(1)\\phi _B(2)\\pm\\phi _B(1)\\phi _A(2),\\quad\\Psi_\\mathrm{total}(1,2)=-\\Psi_\\mathrm{total}(2,1)</span>",
    "heading": "10-3 The hydrogen molecule"
   },
   {
    "body": "<span class=\"fl-display\">|+\\rangle =\\frac{|K_1\\rangle +|K_2\\rangle }{\\sqrt{2(1+S)}},\\quad|-\\rangle =\\frac{|K_1\\rangle -|K_2\\rangle }{\\sqrt{2(1-S)}}</span>",
    "heading": "10-4 The benzene molecule"
   },
   {
    "body": "<span class=\"fl-display\">\\Delta E_\\mathrm{opt}\\sim\\hbar \\omega =\\frac{hc}{\\lambda _\\mathrm{abs}},\\quad f\\propto\\Delta E_\\mathrm{opt}|\\langle  e|\\hat{\\mathbf d}|g\\rangle |^2</span>",
    "heading": "10-5 Dyes"
   },
   {
    "body": "<span class=\"fl-display\">H_{11}=-\\mu  B_z,\\quad H_{22}=+\\mu  B_z,\\quad H_{12}=-\\mu (B_x-iB_y),\\quad H_{21}=-\\mu (B_x+iB_y),\\quad E_\\pm=\\mp\\mu |\\mathbf B|</span>",
    "heading": "10-6 The Hamiltonian of a spin one-half particle in a magnetic field"
   },
   {
    "body": "<span class=\"fl-display\">\\frac{d\\langle \\mathbf S\\rangle }{dt}=\\gamma _e\\langle \\mathbf S\\rangle \\times\\mathbf B,\\quad|\\omega _L|=|\\gamma _e|B,\\quad\\Delta E=\\hbar |\\omega _L|</span>",
    "heading": "10-7 The spinning electron in a magnetic field"
   },
   {
    "body": "<ul><li><b>LCAO.</b> Linear combination of atomic orbitals used to approximate molecular states.</li><li><b>Bonding orbital.</b> Combination whose total molecular energy can support a stable bond.</li><li><b>Antibonding orbital.</b> Higher symmetry partner with a node or reduced bonding density.</li><li><b>Born-Oppenheimer approximation.</b> Separation of fast electronic and slower nuclear motion.</li><li><b>Dissociation limit.</b> Energy of fragments at infinite separation.</li><li><b>Yukawa potential.</b> Historical massive-mediator finite-range potential form.</li><li><b>Compton range.</b> Length ℏ<i>/(mc)</i> associated with mediator mass.</li><li><b>Exchange symmetry.</b> Transformation property under identical-particle label interchange.</li><li><b>Spin singlet.</b> Antisymmetric two-spin state with total spin zero.</li><li><b>Spin triplet.</b> Symmetric three-component two-spin sector.</li><li><b>Kekulé configuration.</b> Valence-bond drawing used as a basis component for benzene.</li><li><b>Resonance.</b> Coherent superposition of coupled configurations, not classical alternation.</li><li><b>Conjugation.</b> Connected orbital overlap supporting electronic delocalization.</li><li><b>Chromophore.</b> Molecular group responsible for an optical absorption band.</li><li><b>Oscillator strength.</b> Dimensionless measure related to energy times squared transition dipole.</li><li><b>Pauli matrices.</b> Three Hermitian two-state generators representing effective axes.</li><li><b>Eigenspinor.</b> Spin-one-half state aligned or antialigned with an operator axis.</li><li><b>Gyromagnetic ratio.</b> Signed proportionality between magnetic moment and angular momentum.</li><li><b>Larmor precession.</b> Magnetic relative-phase rotation of a spin expectation direction.</li><li><b>Bloch vector.</b> Three-component representation of a two-state density operator.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
