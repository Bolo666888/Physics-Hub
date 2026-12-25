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
    "body": "<p>For either root, <i>C<sub>2</sub>/C<sub>1</sub>=(E-H<sub>11</sub>)/H<sub>12</sub></i>, followed by <i>|C<sub>1</sub>|<sup>2</sup>+|C<sub>2</sub>|<sup>2</sup>=1</i>. Equivalent centers give the normalized sum at electronic energy <i>α-J</i> and difference at <i>α+J</i>; after proton repulsion, <i>E<sub>bond/anti</sub> ≈ α-/+ J+e<sup>2</sup>/(4πε<sub>0</sub>R)</i>. Binding requires a minimum below dissociation. For unlike centers set <i>Δ=α<sub>L</sub>-α<sub>R</sub></i>. The roots are <i>(α<sub>L</sub>+α<sub>R</sub>)/2±√((Δ/2)<sup>2</sup>+J<sup>2</sup>)</i>; when <i>|Δ|&gt;&gt; J</i>, the uncoupled levels shift outward by <i>J<sup>2</sup>/|Δ|</i> and mix by order <i>J/|Δ|</i>. At large <i>R</i>, a bound electron with <i>p<sup>2</sup>/(2m)=-W<sub>H</sub></i> has <i>p=i√(2mW<sub>H</sub>)</i>, giving <i>J(R) ∝ e<sup>−√(2mW</sup><sub>H</sub><sup>)R/</sup></i><sup>ℏ</sup><i>/R</i>. Proton-induced polarization contributes <i>-C<sub>4</sub>/R<sup>4</sup></i>, which has the same sign on both branches and eventually dominates exponential exchange. At small <i>R</i>, additional orbitals invalidate the basis.</p><p><b>Reasoning audit for The hydrogen molecular ion.</b> Rebuild the argument around its controlling question: How can one electron shared by two protons create a stable bond, and what does a two-localized-orbital Hamiltonian explain or omit? Name the prepared state or model space, identify the mathematical quantity that is propagated, and locate the first step at which an observable probability is formed. If alternatives contribute to one detector event, state whether a physical record distinguishes them before choosing amplitude or probability addition. Finally identify the approximation in the displayed derivation whose removal would change the prediction.</p>",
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
    "body": "<p>With exchanged pion energy small beside rest energy, <i>E<sup>2</sup>=p<sup>2</sup>c<sup>2</sup>+m<sub>π</sub><sup>2</sup>c<sup>4</sup></i> gives <i>p ≈ im<sub>π</sub> c</i>, hence <i>e<sup>−m</sup><sub>π</sub><sup>cR/</sup></i><sup>ℏ</sup><i>/R</i>. A range of <i>1</i> to <i>2 fm</i>, together with ℏ <i>c≈197 MeV fm</i>, implies the historical <i>100</i> to <i>200 MeV</i> pion scale. Similar non-electromagnetic long-range forces led to the expectation of nearly equal charged- and neutral-pion masses; their small difference includes electromagnetic effects. Heavier or multi-pion exchange falls as <i>e<sup>−m</sup><sub>x</sub><sup>cR/</sup></i><sup>ℏ</sup><i>/R</i> and is shorter-ranged. A massless virtual photon removes the exponential and yields Coulomb's <i>1/R</i>. Modern QCD-based effective theories add pion, contact, spin, isospin, tensor, regulator, and many-body terms.</p><p><b>Reasoning audit for Nuclear forces.</b> Rebuild the argument around its controlling question: What did exchange models teach about the range of nuclear forces, and why must their historical scope be stated carefully? Name the prepared state or model space, identify the mathematical quantity that is propagated, and locate the first step at which an observable probability is formed. If alternatives contribute to one detector event, state whether a physical record distinguishes them before choosing amplitude or probability addition. Finally identify the approximation in the displayed derivation whose removal would change the prediction.</p>",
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
    "body": "<p>Expand the dot product using the Pauli matrices. Hermiticity appears as conjugate off-diagonal entries. Since <i>(</i> <b><i>n</i></b> <i>̂·</i> <b><i>σ</i></b> <i>)<sup>2</sup>=I</i>, its eigenvalues are <i>±1</i>, giving energies <i>-/+μ B</i>. For field direction <i>(θ,φ)</i>, the lower-energy moment-aligned spinor can be written <i>cos(θ/2)|+z</i>⟩<i>+e<sup>iφ</sup>sin(θ/2)|-z</i>⟩. The orthogonal spinor uses the complementary half angles with a consistent phase choice.</p><p><b>Reasoning audit for The Hamiltonian of a spin one-half particle in a magnetic field.</b> Rebuild the argument around its controlling question: What is the most general two-state magnetic Hamiltonian for spin one-half, and how do its matrix, eigenstates, and Bloch geometry encode field direction? Name the prepared state or model space, identify the mathematical quantity that is propagated, and locate the first step at which an observable probability is formed. If alternatives contribute to one detector event, state whether a physical record distinguishes them before choosing amplitude or probability addition. Finally identify the approximation in the displayed derivation whose removal would change the prediction.</p>",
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
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 17,
  "groups": [
   {
    "body": "<p><b>Problem.</b> A two-center electronic matrix has diagonals <i>α</i> and coupling <i>-J</i>.</p><p><b>Representation.</b> Use equal and opposite combinations.</p><p><b>Solution.</b> The symmetric and antisymmetric electronic energies are <i>α-J</i> and <i>α+J</i>.</p><p><b>Physical interpretation.</b> Coherent sharing lowers one orbital and raises the other.</p><p><b>Verification.</b> The splitting is <i>2J</i>.</p><p><b>Extension.</b> Add proton repulsion as a function of separation.</p><p><b>Solution audit for Ion bonding split.</b> Use this representation: Use equal and opposite combinations. Verify it independently: The splitting is <i>2J</i>. Add coherent alternatives before squaring, but name the record before adding distinguishable probabilities. Preserve units and normalization. For the extension-Add proton repulsion as a function of separation.-identify the first equation changed.</p>",
    "heading": "Worked Example 1 - Ion bonding split",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An electronic branch is lowered at intermediate separation.</p><p><b>Representation.</b> Compare the complete energy with its dissociation limit.</p><p><b>Solution.</b> A stable bond requires a local minimum below the separated hydrogen-plus-proton energy after nuclear repulsion is included.</p><p><b>Physical interpretation.</b> Electronic lowering alone is not sufficient.</p><p><b>Verification.</b> The force vanishes at the minimum.</p><p><b>Extension.</b> Estimate a vibrational frequency from curvature.</p><p><b>Solution audit for Binding criterion.</b> Use this representation: Compare the complete energy with its dissociation limit. Verify it independently: The force vanishes at the minimum. Add coherent alternatives before squaring, but name the record before adding distinguishable probabilities. Preserve units and normalization. For the extension-Estimate a vibrational frequency from curvature.-identify the first equation changed.</p>",
    "heading": "Worked Example 2 - Binding criterion",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A mediator has mass <i>m</i>. Estimate the force range.</p><p><b>Representation.</b> Use its reduced Compton wavelength.</p><p><b>Solution.</b> <i>λ=</i>ℏ<i>/(mc)</i>.</p><p><b>Physical interpretation.</b> Heavier exchange is shorter ranged.</p><p><b>Verification.</b> The units are length.</p><p><b>Extension.</b> Compare pion and massless limits.</p><p><b>Solution audit for Mediator range.</b> Use this representation: Use its reduced Compton wavelength. Verify it independently: The units are length. Add coherent alternatives before squaring, but name the record before adding distinguishable probabilities. Preserve units and normalization. For the extension-Compare pion and massless limits.-identify the first equation changed.</p>",
    "heading": "Worked Example 3 - Mediator range",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Compare the schematic potential at <i>R=λ</i> and <i>R=3λ</i>, ignoring the <i>1/R</i> factor.</p><p><b>Representation.</b> Evaluate the exponential.</p><p><b>Solution.</b> The exponential changes from <i>e<sup>−1</sup></i> to <i>e<sup>−3</sup></i>, a further factor <i>e<sup>−2</sup></i>.</p><p><b>Physical interpretation.</b> Massive exchange rapidly loses range.</p><p><b>Verification.</b> The potential tends to zero at large distance.</p><p><b>Extension.</b> Restore the geometric <i>1/R</i> factor.</p><p><b>Solution audit for Yukawa suppression.</b> Use this representation: Evaluate the exponential. Verify it independently: The potential tends to zero at large distance. Add coherent alternatives before squaring, but name the record before adding distinguishable probabilities. Preserve units and normalization. For the extension-Restore the geometric <i>1/R</i> factor.-identify the first equation changed.</p>",
    "heading": "Worked Example 4 - Yukawa suppression",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two-electron spin is a singlet. What spatial symmetry is required?</p><p><b>Representation.</b> Enforce antisymmetry of the total state.</p><p><b>Solution.</b> The spatial factor must be symmetric.</p><p><b>Physical interpretation.</b> Opposite spin symmetry allows enhanced bonding-region density.</p><p><b>Verification.</b> Exchange gives minus times plus equals minus.</p><p><b>Extension.</b> Repeat for a triplet.</p><p><b>Solution audit for Fermion pairing.</b> Use this representation: Enforce antisymmetry of the total state. Verify it independently: Exchange gives minus times plus equals minus. Add coherent alternatives before squaring, but name the record before adding distinguishable probabilities. Preserve units and normalization. For the extension-Repeat for a triplet.-identify the first equation changed.</p>",
    "heading": "Worked Example 5 - Fermion pairing",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two electrons occupy the symmetric spin triplet sector.</p><p><b>Representation.</b> Use total fermion antisymmetry.</p><p><b>Solution.</b> Their spatial state must be antisymmetric and contains an exchange node.</p><p><b>Physical interpretation.</b> In the simple ground-configuration model this weakens bonding.</p><p><b>Verification.</b> The total state changes sign on exchange.</p><p><b>Extension.</b> Discuss state-specific excited triplet potentials.</p><p><b>Solution audit for Triplet spatial node.</b> Use this representation: Use total fermion antisymmetry. Verify it independently: The total state changes sign on exchange. Add coherent alternatives before squaring, but name the record before adding distinguishable probabilities. Preserve units and normalization. For the extension-Discuss state-specific excited triplet potentials.-identify the first equation changed.</p>",
    "heading": "Worked Example 6 - Triplet spatial node",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two Kekulé configurations have overlap <i>S</i>. Normalize their sum.</p><p><b>Representation.</b> Compute the norm including cross terms.</p><p><b>Solution.</b> <i>|+</i>⟩<i>=(|K<sub>1</sub></i>⟩<i>+|K<sub>2</sub></i>⟩<i>)/√(2(1+S))</i>.</p><p><b>Physical interpretation.</b> Valence-bond drawings need not be orthogonal.</p><p><b>Verification.</b> The self-overlap is one.</p><p><b>Extension.</b> Normalize their difference.</p><p><b>Solution audit for Benzene overlap normalization.</b> Use this representation: Compute the norm including cross terms. Verify it independently: The self-overlap is one. Add coherent alternatives before squaring, but name the record before adding distinguishable probabilities. Preserve units and normalization. For the extension-Normalize their difference.-identify the first equation changed.</p>",
    "heading": "Worked Example 7 - Benzene overlap normalization",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A toy model predicts a gap but a zero dipole matrix element.</p><p><b>Representation.</b> Apply the transition-strength criterion.</p><p><b>Solution.</b> The transition is dark in that ideal model; additional electronic states or vibronic symmetry breaking are needed to explain observed absorption.</p><p><b>Physical interpretation.</b> Energy matching alone does not guarantee light absorption.</p><p><b>Verification.</b> Oscillator strength is proportional to squared transition dipole.</p><p><b>Extension.</b> Add a symmetry-breaking distortion.</p><p><b>Solution audit for Optical selection audit.</b> Use this representation: Apply the transition-strength criterion. Verify it independently: Oscillator strength is proportional to squared transition dipole. Add coherent alternatives before squaring, but name the record before adding distinguishable probabilities. Preserve units and normalization. For the extension-Add a symmetry-breaking distortion.-identify the first equation changed.</p>",
    "heading": "Worked Example 8 - Optical selection audit",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A band absorbs wavelength <i>λ</i>. Find its photon energy.</p><p><b>Representation.</b> Use the Planck relation.</p><p><b>Solution.</b> <i>Δ E=hc/λ</i>.</p><p><b>Physical interpretation.</b> Longer absorbed wavelength means a smaller gap.</p><p><b>Verification.</b> The dimensions are energy.</p><p><b>Extension.</b> Explain complementary observed color.</p><p><b>Solution audit for Color-energy conversion.</b> Use this representation: Use the Planck relation. Verify it independently: The dimensions are energy. Add coherent alternatives before squaring, but name the record before adding distinguishable probabilities. Preserve units and normalization. For the extension-Explain complementary observed color.-identify the first equation changed.</p>",
    "heading": "Worked Example 9 - Color-energy conversion",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A field has components <i>B<sub>x</sub>,B<sub>y</sub>,B<sub>z</sub></i>.</p><p><b>Representation.</b> Expand <i>-μ</i> <b><i>B</i></b> <i>·</i> <b><i>σ</i></b>.</p><p><b>Solution.</b> <i>H<sub>12</sub>=-μ(B<sub>x</sub>-iB<sub>y</sub>)</i> and <i>H<sub>21</sub>=H<sub>12</sub><sup>*</sup></i>, with diagonal entries <i>-/+μ B<sub>z</sub></i>.</p><p><b>Physical interpretation.</b> Transverse fields couple <i>z</i>-basis states.</p><p><b>Verification.</b> The matrix is Hermitian.</p><p><b>Extension.</b> Set <i>B<sub>y</sub>=0</i>.</p><p><b>Solution audit for Spin matrix entries.</b> Use this representation: Expand <i>-μ</i> <b><i>B</i></b> <i>·</i> <b><i>σ</i></b>. Verify it independently: The matrix is Hermitian. Add coherent alternatives before squaring, but name the record before adding distinguishable probabilities. Preserve units and normalization. For the extension-Set <i>B<sub>y</sub>=0</i>.-identify the first equation changed.</p>",
    "heading": "Worked Example 10 - Spin matrix entries",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A field points at polar angles <i>(θ,φ)</i>. Find the aligned spinor.</p><p><b>Representation.</b> Use the half-angle representation.</p><p><b>Solution.</b> <i>|+</i> <b><i>n</i></b> ⟩<i>=cos(θ/2)|+z</i>⟩<i>+e<sup>iφ</sup>sin(θ/2)|-z</i>⟩.</p><p><b>Physical interpretation.</b> Spinor coordinates encode ordinary direction with half angles.</p><p><b>Verification.</b> The norm is one.</p><p><b>Extension.</b> Construct the orthogonal state.</p><p><b>Solution audit for Field-direction spinor.</b> Use this representation: Use the half-angle representation. Verify it independently: The norm is one. Add coherent alternatives before squaring, but name the record before adding distinguishable probabilities. Preserve units and normalization. For the extension-Construct the orthogonal state.-identify the first equation changed.</p>",
    "heading": "Worked Example 11 - Field-direction spinor",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Magnetic-moment projection magnitude is <i>μ</i> in uniform field <i>B</i>.</p><p><b>Representation.</b> Divide the two-level gap by ℏ.</p><p><b>Solution.</b> <i>|ω<sub>L</sub>|=2μ B/</i>ℏ.</p><p><b>Physical interpretation.</b> Precession comes from relative energy phase.</p><p><b>Verification.</b> Reversing field reverses sense, not magnitude.</p><p><b>Extension.</b> Use the signed electron gyromagnetic ratio.</p><p><b>Solution audit for Electron Larmor magnitude.</b> Use this representation: Divide the two-level gap by ℏ. Verify it independently: Reversing field reverses sense, not magnitude. Add coherent alternatives before squaring, but name the record before adding distinguishable probabilities. Preserve units and normalization. For the extension-Use the signed electron gyromagnetic ratio.-identify the first equation changed.</p>",
    "heading": "Worked Example 12 - Electron Larmor magnitude",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why must proton repulsion be included in the molecular ion?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A bond is determined by the complete separation-dependent energy, not electronic lowering alone.</p>"
   },
   {
    "body": "<p><b>Question.</b> What does a massive exchanged particle suggest about range?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The interaction is exponentially suppressed beyond a length of order ℏ<i>/(mc)</i>.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is the Yukawa form labelled historical and effective?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Modern nuclear forces contain spin, isospin, pion, contact, many-body, and QCD-based structure absent from one scalar potential.</p>"
   },
   {
    "body": "<p><b>Question.</b> How can spin affect hydrogen bonding without an explicit spin term?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Fermion antisymmetry ties spin symmetry to spatial symmetry and therefore to spatial energy.</p>"
   },
   {
    "body": "<p><b>Question.</b> Do Kekulé drawings describe benzene changing classically in time?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No; they are basis configurations superposed in stationary electronic states.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why can a visible-size energy gap still be optically dark?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The electric-dipole matrix element can vanish by symmetry.</p>"
   },
   {
    "body": "<p><b>Question.</b> What is the spectrum of <i>-μ</i> <b><i>B</i></b> <i>·</i> <b><i>σ</i></b>?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The energies are <i>-/+μ|</i> <b><i>B</i></b> <i>|</i>.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does spin precess at gap divided by ℏ?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Opposite energy phases advance at their energy difference, rotating transverse measurement probabilities.</p>"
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
    "body": "<p>Hermitian two-state matrices give real stationary roots and normalized eigenvectors. Molecular-ion exchange produces bonding and antibonding states, second-order asymmetric shifts, and an evanescent <i>e<sup>−√(2mW</sup><sub>H</sub><sup>)R/</sup></i><sup>ℏ</sup><i>/R</i> tail; a common <i>-C<sub>4</sub>/R<sup>4</sup></i> polarization attraction eventually dominates, while binding requires a full energy minimum. Charged and neutral pion channels motivate Yukawa's massive tail; heavier exchange is shorter-ranged and photons give unscreened <i>1/R</i>, with modern nuclear forces requiring richer QCD-based operators. Fermion antisymmetry links spin to spatial bonding, and ionic configurations extend covalent sharing toward charge transfer. Benzene's stationary superposition explains equivalent bonds and ortho-dibromobenzene; transition strength still needs a dipole matrix element. Conjugation guides, but does not uniquely fix, dye spectra. Spin half has Pauli-field energies <i>-/+μ B</i>, half-angle spinors, and precession at gap divided by ℏ, with the electron's signed gyromagnetic ratio fixing sense.</p>",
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
