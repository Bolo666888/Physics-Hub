Feynman.add('3-06', 'lessons', [
 {
  "id": "1",
  "title": "Transforming amplitudes",
  "page": 3,
  "groups": [
   {
    "body": "<p>How can the same spin state be described in two complete analyzer bases without changing any physical prediction?</p>"
   },
   {
    "body": "<p>Let <i>{|i<sub>S</sub></i>⟩<i>}</i> and <i>{|j<sub>T</sub></i>⟩<i>}</i> be orthonormal complete bases for the same two-dimensional state space. Write <i>C<sub>i</sub>=</i>⟨ <i>i<sub>S</sub>|ψ</i>⟩ and <i>C'<sub>j</sub>=</i>⟨ <i>j<sub>T</sub>|ψ</i>⟩. The reverse amplitude is the complex conjugate: ⟨<i>χ|ψ</i>⟩<i><sup>*</sup>=</i>⟨<i>ψ|χ</i>⟩. Completeness and orthogonality, not a hidden classical direction, justify the change of basis.</p><span class=\"fl-display\">\\sum_i|i_S\\rangle \\langle  i_S|=I,\\quad C'_j=\\sum_i\\langle  j_T|i_S\\rangle  C_i,\\quad R^\\dagger  R=I</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Insert the identity between the new bra and the state. The coefficients <i>R<sub>ji</sub>=</i>⟨ <i>j<sub>T</sub>|i<sub>S</sub></i>⟩ form the transformation matrix. Orthonormality of both bases gives <i>Σ<sub>j</sub>R<sub>ji</sub><sup>*</sup>R<sub>jk</sub>=δ<sub>ik</sub></i>, so the transformation is unitary and preserves <i>Σ<sub>i</sub>|C<sub>i</sub>|<sup>2</sup></i>. A second basis change composes by matrix multiplication in temporal order. Rephasing any basis vector changes a row or column phase but leaves every closed amplitude and probability invariant. Choosing the common phase so that the transformation belongs to <i>SU(2)</i> is a convention that makes composition clean; it adds no observable.</p><p><b>Reasoning audit for Transforming amplitudes.</b> Rebuild the argument around its controlling question: How can the same spin state be described in two complete analyzer bases without changing any physical prediction? Name the prepared state or model space, identify the mathematical quantity that is propagated, and locate the first step at which an observable probability is formed. If alternatives contribute to one detector event, state whether a physical record distinguishes them before choosing amplitude or probability addition. Finally identify the approximation in the displayed derivation whose removal would change the prediction.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A state is the basis-independent object; its component column is a coordinate description. The entries of a rotation matrix are themselves transition amplitudes between preparation and analyzer states. Unitarity is the operational statement that a complete analyzer still finds the particle somewhere with total probability one. Relative phases between components remain essential because later analyzers recombine them.</p><p><b>Operational reading.</b> In Transforming amplitudes, the preparation licenses a particular state, basis, or Hamiltonian; the evolution rule turns it into amplitudes for specified final events; and repeated detector counts test their absolute squares. Keep those three layers distinct. The practical destination of this section is Change-of-basis amplitudes connect sequential Stern-Gerlach analyzers, polarization qubits, quantum gates, tomography, and any two-level measurement. That application is meaningful only when the state description and the actual measurement basis are both stated.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>For identical bases <i>R=I</i>. Applying the inverse <i>R</i><sup>†</sup> restores the original components. The norm and every inner product are unchanged. Multiplying the entire state by <i>e<sup>iδ</sup></i> changes no probability, while multiplying only one component generally changes interference in another basis.</p><p><b>Targeted audit.</b> For Transforming amplitudes, carry out the checks above before trusting the interpretation. In addition, verify that every complex phase enters only through a convention-invariant combination, every reported probability is normalized, and every dimensional quantity has the stated units. Then take one simple limit suggested by the model and confirm that the equation approaches the expected special case. This guards directly against the section's characteristic error: A basis change does not physically rotate the particle or erase information. It relabels the same state with new amplitudes; an active physical rotation uses the inverse-sign unitary and must be distinguished explicitly.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The two-component description assumes an isolated spin-one-half degree of freedom and a complete pair of outcomes. Spatial wave packets, apparatus entanglement, loss, and additional internal levels require a larger state space. A nonunitary effective map can describe postselection, but it is not a closed basis rotation.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A basis change does not physically rotate the particle or erase information. It relabels the same state with new amplitudes; an active physical rotation uses the inverse-sign unitary and must be distinguished explicitly.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Change-of-basis amplitudes connect sequential Stern-Gerlach analyzers, polarization qubits, quantum gates, tomography, and any two-level measurement.</p><p><b>Transfer task.</b> Starting from Transforming amplitudes, change one apparatus setting or one model parameter in this application: Change-of-basis amplitudes connect sequential Stern-Gerlach analyzers, polarization qubits, quantum gates, tomography, and any two-level measurement. Predict first which amplitude or matrix element changes, then which probability changes, and finally which recorded frequency would reveal it. This sequence turns the section into a reusable method rather than an isolated formula.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-06T-05-21.webp\" alt=\"Spinor Amplitude Transform · old amplitudes · a+, a- · unitary matrix · half-angle entries · new amplitudes · b+, b- · a unitary spinor transformation preserves total probability\"></button><figcaption>Overlap amplitudes transform one normalized spinor between two complete orthonormal bases.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A proposed transformation has real first row <span class=\"fl-inline\">(\\sqrt3/2,1/2)</span> and second row <span class=\"fl-inline\">(1/2,\\sqrt3/2)</span>. Each column gives probabilities summing to one for its own input. Can these be the amplitudes of a lossless change of spin basis?</p><p>Different orthogonal inputs must stay orthogonal. The proposed columns have inner product <span class=\"fl-inline\">\\sqrt3/2</span>, so they fail this test. Consider their equal superposition. The total output probability would become</p><span class=\"fl-display\">2\\left|\\frac{\\sqrt3+1}{2\\sqrt2}\\right|^2=1+\\frac{\\sqrt3}{2}.</span><p>It exceeds one. Replacing the lower left entry by <span class=\"fl-inline\">-1/2</span> makes the columns orthogonal and preserves every entry's magnitude. Predictions for superpositions now obey probability conservation.</p>",
    "heading": "Worked example - Repairing an analyzer table from probability conservation",
    "kind": "example"
   },
   {
    "body": "<p>Keeping the first row fixed, can the entire corrected second row be multiplied by <span class=\"fl-inline\">i</span> without spoiling unitarity? How must a later basis conversion handle the change?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Yes. A common phase on one row preserves its norm and its zero inner product with the other row. It corresponds to choosing a phase convention for that output basis vector. Later overlap tables must use the matching inverse phase for that intermediate component.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Transforming to a rotated coordinate system",
  "page": 5,
  "groups": [
   {
    "body": "<p>Why can rotational symmetry determine spin-one-half transformation amplitudes from the relative orientation of two analyzers?</p>"
   },
   {
    "body": "<p>An apparatus <i>S</i> prepares the <i>+S</i> or <i>-S</i> state and an apparatus <i>T</i> analyzes in a rotated frame. Isotropy says probabilities depend only on the rotation taking <i>S</i> to <i>T</i>, not on the laboratory's absolute orientation. Both channels of an intermediate analyzer remain open, so no measurement record distinguishes them and their amplitudes must be summed.</p><span class=\"fl-display\">R_{ki}^{US}=\\sum_j R_{kj}^{UT}R_{ji}^{TS},\\quad R_\\mathrm{std}=\\frac R{\\sqrt{\\det R}},\\quad\\det R_\\mathrm{std}=1</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Resolve the amplitude from an <i>S</i> state to a <i>U</i> outcome through the complete <i>T</i> basis. Because neither <i>T</i> path is blocked nor recorded, the alternatives are coherent, so the matrix product follows. Probability preservation makes a raw overlap matrix <i>R</i> unitary, whose determinant is a unit-modulus phase <i>e<sup>iχ</sup></i>. Choose the square-root branch continuously from the identity and define <i>R<sub>std</sub>=R/e<sup>iχ/2</sup>=R/√(det R)</i>. The standardized matrix has determinant one. Under composition, the continuous determinant half-phases multiply with the raw matrices, so standardized representatives obey the same ordered group law; the remaining possible common sign is precisely the double cover that later gives <i>2π maps to -I</i>.</p><p><b>Reasoning audit for Transforming to a rotated coordinate system.</b> Rebuild the argument around its controlling question: Why can rotational symmetry determine spin-one-half transformation amplitudes from the relative orientation of two analyzers? Name the prepared state or model space, identify the mathematical quantity that is propagated, and locate the first step at which an observable probability is formed. If alternatives contribute to one detector event, state whether a physical record distinguishes them before choosing amplitude or probability addition. Finally identify the approximation in the displayed derivation whose removal would change the prediction.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The rotation matrix is not an ordinary rotation of a three-component arrow. It acts on two complex amplitudes and represents the same physical spatial rotation up to a sign. The map from <i>SU(2)</i> spinors to <i>SO(3)</i> directions is two-to-one: <i>U</i> and <i>-U</i> rotate the Bloch vector identically.</p><p><b>Operational reading.</b> In Transforming to a rotated coordinate system, the preparation licenses a particular state, basis, or Hamiltonian; the evolution rule turns it into amplitudes for specified final events; and repeated detector counts test their absolute squares. Keep those three layers distinct. The practical destination of this section is Composition laws let a complicated analyzer orientation be built from rotations about convenient axes and underlie single-qubit gate synthesis. That application is meaningful only when the state description and the actual measurement basis are both stated.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Composition order matters for rotations about different axes. A rotation followed by its inverse gives identity. Directly verify <i>det(R/√(det R))=1</i> for a two-by-two matrix. Follow the square-root branch continuously; an arbitrary branch jump can introduce the meaningful spinor sign. If the intermediate analyzer blocks or records a channel, the completeness sum no longer describes the experimental operation.</p><p><b>Targeted audit.</b> For Transforming to a rotated coordinate system, carry out the checks above before trusting the interpretation. In addition, verify that every complex phase enters only through a convention-invariant combination, every reported probability is normalized, and every dimensional quantity has the stated units. Then take one simple limit suggested by the model and confirm that the equation approaches the expected special case. This guards directly against the section's characteristic error: Passing through a wide-open analyzer is modeled as identity only when the paths are coherently recombined. Merely leaving both exits physically separate can entangle spin with path and change later interference.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Rotational isotropy and an ideal two-outcome spin degree of freedom are assumed. Magnetic fields during flight can add dynamical phases. Real Stern-Gerlach devices couple spin to position and may not implement a perfectly reversible open-channel transformation.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Passing through a wide-open analyzer is modeled as identity only when the paths are coherently recombined. Merely leaving both exits physically separate can entangle spin with path and change later interference.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Composition laws let a complicated analyzer orientation be built from rotations about convenient axes and underlie single-qubit gate synthesis.</p><p><b>Transfer task.</b> Starting from Transforming to a rotated coordinate system, change one apparatus setting or one model parameter in this application: Composition laws let a complicated analyzer orientation be built from rotations about convenient axes and underlie single-qubit gate synthesis. Predict first which amplitude or matrix element changes, then which probability changes, and finally which recorded frequency would reveal it. This sequence turns the section into a reusable method rather than an isolated formula.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-06T-07-17.webp\" alt=\"Rotated Axes · laboratory rotated · coordinate rotation mixes up and down amplitudes through half angles\"></button><figcaption>Sequential rotated analyzers compose through an open intermediate basis in a fixed matrix order.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A spin-up beam faces a final filter whose positive axis points opposite to the initial axis. Insert positive-channel selectors that turn the axis through a total of <span class=\"fl-inline\">\\pi</span> in <span class=\"fl-inline\">N</span> equal steps, counting the final filter as the last step. What fraction survives?</p><p>For a spin-half state, each successive positive overlap has magnitude <span class=\"fl-inline\">\\cos[\\pi/(2N)]</span>. Selection prepares the input state for the next step. Multiply the conditional probabilities.</p><span class=\"fl-display\">P_N=\\left[\\cos^2\\!\\left(\\frac{\\pi}{2N}\\right)\\right]^N.</span><p>With one step no atoms pass. With two steps the fraction is <span class=\"fl-inline\">1/4</span>, and with four it is about 0.531. For many steps <span class=\"fl-inline\">\\ln P_N\\simeq-\\pi^2/(4N)</span>, so the ideal survival probability approaches one as the increments shrink.</p>",
    "heading": "Worked example - Taking many small steps between crossed spin filters",
    "kind": "example"
   },
   {
    "body": "<p>What happens if each intermediate stage simply re-expresses the unchanged state in new coordinates and keeps all channels coherent with no physical rotation?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The successive basis transformations multiply to the direct transformation from the initial to the final basis. The final positive state is orthogonal to the original one. Its probability stays zero. The increasing survival above depends on actually selecting a channel at each step.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Rotations about the z-axis",
  "page": 7,
  "groups": [
   {
    "body": "<p>Why does a passive rotation of the reference axes about <i>z</i> change spin-up and spin-down phases by opposite half angles?</p>"
   },
   {
    "body": "<p>Use the passive convention of the chapter: the physical state is fixed while the analyzer frame is rotated through a right-handed angle <i>φ</i>. The <i>z</i>-outcome probabilities cannot change, so only phases can change. Continuous composition makes each phase linear in <i>φ</i>, and the smallest nontrivial spin-one-half representation uses opposite coefficients <i>±1/2</i>.</p><span class=\"fl-display\">C'_+=e^{i\\phi /2}C_+,\\quad C'_-=e^{-i\\phi /2}C_-,\\quad R_z(2\\pi)=-I,\\quad R_z(4\\pi)=I</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Let the diagonal factors be <i>e<sup>imφ</sup></i> and <i>e<sup>−imφ</sup></i>. Two successive rotations require phases to add. Rotational consistency with transverse analyzers selects <i>m=1/2</i>. Therefore a <i>2π</i> axis rotation multiplies both components by <i>-1</i>, and a <i>4π</i> rotation restores the exact spinor. The common minus sign leaves any isolated spin probability unchanged, yet it becomes a relative phase if only one arm of a coherent interferometer undergoes the rotation.</p><p><b>Reasoning audit for Rotations about the z-axis.</b> Rebuild the argument around its controlling question: Why does a passive rotation of the reference axes about <i>z</i> change spin-up and spin-down phases by opposite half angles? Name the prepared state or model space, identify the mathematical quantity that is propagated, and locate the first step at which an observable probability is formed. If alternatives contribute to one detector event, state whether a physical record distinguishes them before choosing amplitude or probability addition. Finally identify the approximation in the displayed derivation whose removal would change the prediction.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The Bloch vector and all spin-direction probabilities return after <i>2π</i>, while the spinor itself returns only after <i>4π</i>. This is the central distinction between rays and vectors: a pure state is physically unchanged by a global phase, but controlled phase differences between histories are observable.</p><p><b>Operational reading.</b> In Rotations about the z-axis, the preparation licenses a particular state, basis, or Hamiltonian; the evolution rule turns it into amplitudes for specified final events; and repeated detector counts test their absolute squares. Keep those three layers distinct. The practical destination of this section is Half-angle phase shifts appear in neutron interferometry, spin echo, qubit phase gates, geometric phases, and the topology of rotations. That application is meaningful only when the state description and the actual measurement basis are both stated.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>At <i>φ=0</i> the identity is recovered. At <i>φ=π</i>, a transverse <i>+x</i> state becomes the ray associated with <i>-x</i>. Norms are preserved. The active-state rotation is <i>U<sub>z</sub>(φ)=</i><span class=\"fl-inline\">e^{-i\\phi\\sigma_z /2}</span>, the inverse of this passive transformation.</p><p><b>Targeted audit.</b> For Rotations about the z-axis, carry out the checks above before trusting the interpretation. In addition, verify that every complex phase enters only through a convention-invariant combination, every reported probability is normalized, and every dimensional quantity has the stated units. Then take one simple limit suggested by the model and confirm that the equation approaches the expected special case. This guards directly against the section's characteristic error: Saying that a spin-one-half particle must be physically turned through <i>4π</i> before any observable returns is wrong. Directional observables return after <i>2π</i>; only a phase-sensitive comparison detects the intervening sign.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The sign of the exponent depends on whether the state or coordinate frame is rotated. The <i>4π</i> statement concerns coherent spinor evolution; an ordinary measurement of a single isolated orientation cannot distinguish the global sign after <i>2π</i>.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Saying that a spin-one-half particle must be physically turned through <i>4π</i> before any observable returns is wrong. Directional observables return after <i>2π</i>; only a phase-sensitive comparison detects the intervening sign.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Half-angle phase shifts appear in neutron interferometry, spin echo, qubit phase gates, geometric phases, and the topology of rotations.</p><p><b>Transfer task.</b> Starting from Rotations about the z-axis, change one apparatus setting or one model parameter in this application: Half-angle phase shifts appear in neutron interferometry, spin echo, qubit phase gates, geometric phases, and the topology of rotations. Predict first which amplitude or matrix element changes, then which probability changes, and finally which recorded frequency would reveal it. This sequence turns the section into a reusable method rather than an isolated formula.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-06T-09-15.webp\" alt=\"Z Rotation Phase · up phase · down phase · a z rotation gives opposite phases to the two z-basis amplitudes\"></button><figcaption>A z-axis frame rotation gives opposite half-angle phases and the two-pi spinor sign.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Start with a state pointing along the laboratory <span class=\"fl-inline\">+x</span> direction, represented by <span class=\"fl-inline\">(1,1)/\\sqrt2</span> in the <span class=\"fl-inline\">z</span> basis. Turn the reference axes about <span class=\"fl-inline\">z</span> by <span class=\"fl-inline\">\\phi</span> while leaving the state fixed. What probability belongs to the new <span class=\"fl-inline\">+x'</span> direction?</p><p>With the passive convention of this section the new components are <span class=\"fl-inline\">(e^{i\\phi/2},e^{-i\\phi/2})/\\sqrt2</span>. In these coordinates a positive <span class=\"fl-inline\">x'</span> projection adds the components with equal weight.</p><span class=\"fl-display\">\\mathcal A_{+x'}=\\frac{e^{i\\phi/2}+e^{-i\\phi/2}}2=\\cos(\\phi/2).</span><p>At <span class=\"fl-inline\">\\phi=120^\\circ</span> the probability is <span class=\"fl-inline\">1/4</span>. The two <span class=\"fl-inline\">z</span> populations remain exactly equal. The transverse analyzer is sensitive to the relative phase between them.</p>",
    "heading": "Worked example - Reading a passive turn with a transverse analyzer",
    "kind": "example"
   },
   {
    "body": "<p>For <span class=\"fl-inline\">\\phi=90^\\circ</span> what does a positive <span class=\"fl-inline\">y'</span> analyzer record? Check by identifying where the new <span class=\"fl-inline\">y'</span> axis points in the laboratory.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>A positive quarter turn of the axes sends <span class=\"fl-inline\">y'</span> toward laboratory <span class=\"fl-inline\">-x</span>. The spin points along <span class=\"fl-inline\">+x</span>, so the positive <span class=\"fl-inline\">y'</span> probability is zero. In components the transformed state is proportional to <span class=\"fl-inline\">(1,-i)</span>, the negative <span class=\"fl-inline\">y'</span> eigenstate.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Rotations of 180 and 90 about y",
  "page": 9,
  "groups": [
   {
    "body": "<p>How do spatial symmetry, phase convention, and composition determine finite rotations that mix the <i>z</i>-basis amplitudes?</p>"
   },
   {
    "body": "<p>Keep the passive rotated-axis convention and choose the standard <i>y</i>-axis phase. A <i>180<sup>°</sup></i> rotation exchanges the meanings of up and down, while two successive <i>180<sup>°</sup></i> rotations must produce the spinor factor <i>-I</i>. A <i>90<sup>°</sup></i> transformation is a unitary square root of the <i>180<sup>°</sup></i> result.</p><span class=\"fl-display\">C'_+=\\cos \\frac\\theta 2 C_++\\sin \\frac\\theta 2 C_-,\\quad C'_-=-\\sin \\frac\\theta 2 C_++\\cos \\frac\\theta 2 C_-</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For <i>θ=π</i>, the standard convention gives <i>C'<sub>+</sub>=C<sub>-</sub></i> and <i>C'<sub>-</sub>=-C<sub>+</sub></i>. Squaring this transformation produces <i>(-C<sub>+</sub>,-C<sub>-</sub>)</i>, exactly the <i>2π</i> spinor sign. For <i>θ=π/2</i>, unitarity and the square condition yield coefficients <i>1/√(2)</i> with the same sign pattern. Continuity extends the result to arbitrary <i>θ</i>. The relative minus sign cannot be removed without also changing basis phases elsewhere.</p><p><b>Reasoning audit for Rotations of 180 and 90 about y.</b> Rebuild the argument around its controlling question: How do spatial symmetry, phase convention, and composition determine finite rotations that mix the <i>z</i>-basis amplitudes? Name the prepared state or model space, identify the mathematical quantity that is propagated, and locate the first step at which an observable probability is formed. If alternatives contribute to one detector event, state whether a physical record distinguishes them before choosing amplitude or probability addition. Finally identify the approximation in the displayed derivation whose removal would change the prediction.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A <i>+z</i> preparation has equal probabilities for <i>+x</i> and <i>-x</i>, but the signed amplitudes matter when recombined. The half-angle structure is not an empirical probability shortcut; it is the unique continuous unitary representation consistent with rotation composition and spin one-half.</p><p><b>Operational reading.</b> In Rotations of 180 and 90 about y, the preparation licenses a particular state, basis, or Hamiltonian; the evolution rule turns it into amplitudes for specified final events; and repeated detector counts test their absolute squares. Keep those three layers distinct. The practical destination of this section is These rotations implement real-valued qubit gates, convert <i>z</i>-basis preparations into transverse superpositions, and calibrate Stern-Gerlach analyzers. That application is meaningful only when the state description and the actual measurement basis are both stated.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>At <i>θ=0</i> the identity appears; at <i>π</i> the channels swap with one minus sign; at <i>2π</i> both amplitudes change sign. The columns are orthonormal and the transformation's inverse is obtained by replacing <i>θ</i> with <i>-θ</i>.</p><p><b>Targeted audit.</b> For Rotations of 180 and 90 about y, carry out the checks above before trusting the interpretation. In addition, verify that every complex phase enters only through a convention-invariant combination, every reported probability is normalized, and every dimensional quantity has the stated units. Then take one simple limit suggested by the model and confirm that the equation approaches the expected special case. This guards directly against the section's characteristic error: The minus sign is not a negative probability and cannot be discarded merely because each single-channel probability uses an absolute square.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Different phase conventions can move the minus sign among matrix entries, but all complete experimental probabilities agree. One must not combine formulas taken from inconsistent conventions.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The minus sign is not a negative probability and cannot be discarded merely because each single-channel probability uses an absolute square.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>These rotations implement real-valued qubit gates, convert <i>z</i>-basis preparations into transverse superpositions, and calibrate Stern-Gerlach analyzers.</p><p><b>Transfer task.</b> Starting from Rotations of 180 and 90 about y, change one apparatus setting or one model parameter in this application: These rotations implement real-valued qubit gates, convert <i>z</i>-basis preparations into transverse superpositions, and calibrate Stern-Gerlach analyzers. Predict first which amplitude or matrix element changes, then which probability changes, and finally which recorded frequency would reveal it. This sequence turns the section into a reusable method rather than an isolated formula.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-06T-11-16.webp\" alt=\"Y Rotation Half Angles · 0 deg 180 deg 360 deg · physical directions repeat after 360 degrees, while a spinor changes sign\"></button><figcaption>Half-angle sine and cosine amplitudes generate the standard y-axis channel mixing.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A normalized spinor has real components <span class=\"fl-inline\">C_+=3/5</span> and <span class=\"fl-inline\">C_-=4/5</span>. Through what positive angle should the coordinate axes turn about <span class=\"fl-inline\">y</span> to make the negative component vanish?</p><p>Use the second row of the passive transformation. Writing <span class=\"fl-inline\">s=\\sin(\\theta/2)</span> and <span class=\"fl-inline\">c=\\cos(\\theta/2)</span> gives</p><span class=\"fl-display\">C'_-=-\\frac35s+\\frac45c=0.</span><p>Hence <span class=\"fl-inline\">\\tan(\\theta/2)=4/3</span> and <span class=\"fl-inline\">\\theta\\simeq106.26^\\circ</span>. In the chosen range <span class=\"fl-inline\">c=3/5</span> and <span class=\"fl-inline\">s=4/5</span>. The first component becomes <span class=\"fl-inline\">9/25+16/25=1</span>. In the new basis the original spin therefore points along the positive quantization axis.</p>",
    "heading": "Worked example - Rotating a real spinor until one component disappears",
    "kind": "example"
   },
   {
    "body": "<p>Now let the lower component be <span class=\"fl-inline\">4i/5</span>. Can any real rotation of the axes about <span class=\"fl-inline\">y</span> alone remove it?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The new lower component is <span class=\"fl-inline\">-3s/5+4ic/5</span>. Its real and imaginary parts could both vanish only if <span class=\"fl-inline\">s=c=0</span>, which is impossible. An additional change of azimuth can remove the relative phase before the real mixing step.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Rotations about x",
  "page": 11,
  "groups": [
   {
    "body": "<p>How can rotations about <i>x</i> be synthesized from known <i>y</i>- and <i>z</i>-axis transformations, and why do their mixing amplitudes carry <i>i</i>?</p>"
   },
   {
    "body": "<p>Conjugate a <i>z</i>-axis rotation by <i>±90<sup>°</sup></i> rotations about <i>y</i>, which carries the <i>z</i>-axis onto <i>x</i>. Because the chapter uses passive coordinate rotations, preserve the stated order and signs. The complex phases distinguish <i>x</i>- from <i>y</i>-axis mixing.</p><span class=\"fl-display\">C'_+=\\cos \\frac\\alpha 2 C_++i\\sin \\frac\\alpha 2 C_-,\\quad C'_-=i\\sin \\frac\\alpha 2 C_++\\cos \\frac\\alpha 2 C_-</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Apply <i>R<sub>y</sub>(π/2)</i>, then <i>R<sub>z</sub>(α)</i> in the intermediate frame, then <i>R<sub>y</sub>(-π/2)</i>. Multiplying in the order of action and collecting exponentials gives the displayed cosine and <i>i</i>-sine terms. In Pauli language the passive matrix is <i>R<sub>x</sub>(α)=cos(α/2)I+isin(α/2)σ<sub>x</sub></i>. Its active inverse has the minus sign before <i>i</i>.</p><p><b>Reasoning audit for Rotations about x.</b> Rebuild the argument around its controlling question: How can rotations about <i>x</i> be synthesized from known <i>y</i>- and <i>z</i>-axis transformations, and why do their mixing amplitudes carry <i>i</i>? Name the prepared state or model space, identify the mathematical quantity that is propagated, and locate the first step at which an observable probability is formed. If alternatives contribute to one detector event, state whether a physical record distinguishes them before choosing amplitude or probability addition. Finally identify the approximation in the displayed derivation whose removal would change the prediction.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The imaginary relative phase encodes an azimuthal quarter-turn on the Bloch sphere. Equal magnitudes alone cannot distinguish <i>+x</i>, <i>-x</i>, <i>+y</i>, and <i>-y</i>; the relative phase completes the physical state description.</p><p><b>Operational reading.</b> In Rotations about x, the preparation licenses a particular state, basis, or Hamiltonian; the evolution rule turns it into amplitudes for specified final events; and repeated detector counts test their absolute squares. Keep those three layers distinct. The practical destination of this section is Axis conjugation is a standard technique for qubit control, composite pulses, and converting an available physical rotation into a desired logical gate. That application is meaningful only when the state description and the actual measurement basis are both stated.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>At <i>α=π</i>, the amplitudes exchange with common factor <i>i</i>, which is equivalent to the expected ray transformation. <i>R<sub>x</sub></i><sup>†</sup> <i>R<sub>x</sub>=I</i>. Reversing the angle complex-conjugates the off-diagonal terms. Four quarter-turns yield <i>-I</i>, not <i>I</i>.</p><p><b>Targeted audit.</b> For Rotations about x, carry out the checks above before trusting the interpretation. In addition, verify that every complex phase enters only through a convention-invariant combination, every reported probability is normalized, and every dimensional quantity has the stated units. Then take one simple limit suggested by the model and confirm that the equation approaches the expected special case. This guards directly against the section's characteristic error: A complex amplitude is not an unphysical mathematical decoration. The phase <i>i</i> changes what a later analyzer observes even though it does not change the immediate <i>z</i>-basis probabilities.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Axis labels and signs are convention dependent. The formula assumes right-handed axes and the same passive convention used for <i>R<sub>z</sub></i> and <i>R<sub>y</sub></i>. Dynamical rotations caused by a magnetic Hamiltonian require matching time and gyromagnetic signs.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A complex amplitude is not an unphysical mathematical decoration. The phase <i>i</i> changes what a later analyzer observes even though it does not change the immediate <i>z</i>-basis probabilities.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Axis conjugation is a standard technique for qubit control, composite pulses, and converting an available physical rotation into a desired logical gate.</p><p><b>Transfer task.</b> Starting from Rotations about x, change one apparatus setting or one model parameter in this application: Axis conjugation is a standard technique for qubit control, composite pulses, and converting an available physical rotation into a desired logical gate. Predict first which amplitude or matrix element changes, then which probability changes, and finally which recorded frequency would reveal it. This sequence turns the section into a reusable method rather than an isolated formula.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-06T-12-14.webp\" alt=\"X Rotation · rotation about x mixes z-basis amplitudes with a relative imaginary phase\"></button><figcaption>Conjugating a z rotation by y quarter-turns creates an x rotation with imaginary mixing phase.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A spin points along <span class=\"fl-inline\">+y</span>, so its <span class=\"fl-inline\">z</span> components are <span class=\"fl-inline\">(1,i)/\\sqrt2</span>. The reference axes turn by a positive angle <span class=\"fl-inline\">\\alpha</span> about <span class=\"fl-inline\">x</span>. Which <span class=\"fl-inline\">z'</span> population grows at small positive angles?</p><p>The passive <span class=\"fl-inline\">x</span> transformation has diagonal elements <span class=\"fl-inline\">c=\\cos(\\alpha/2)</span> and off-diagonal elements <span class=\"fl-inline\">is=i\\sin(\\alpha/2)</span>. Multiplying the column gives</p><span class=\"fl-display\">C'_+=\\frac{c-s}{\\sqrt2},\\qquad C'_-=\\frac{i(c+s)}{\\sqrt2}.</span><p>The positive probability is <span class=\"fl-inline\">(1-\\sin\\alpha)/2</span>. The negative one grows, reaching one at <span class=\"fl-inline\">\\alpha=\\pi/2</span>. This agrees with geometry because the new positive <span class=\"fl-inline\">z'</span> direction then points along the old negative <span class=\"fl-inline\">y</span> axis.</p>",
    "heading": "Worked example - Finding the sign of a quarter turn from a known input",
    "kind": "example"
   },
   {
    "body": "<p>Physically rotate the spin by the same positive quarter turn about <span class=\"fl-inline\">x</span> while keeping the apparatus fixed. What changes in the calculation and result?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The active rotation uses the inverse matrix, with <span class=\"fl-inline\">-is</span> off the diagonal. The physical <span class=\"fl-inline\">+y</span> direction turns into <span class=\"fl-inline\">+z</span>. The positive detector now fires with certainty, the reverse of the passive prediction for <span class=\"fl-inline\">z'</span>.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Arbitrary rotations",
  "page": 13,
  "groups": [
   {
    "body": "<p>How does one represent any spatial rotation on a spin-one-half state and connect the spinor to an observable direction?</p>"
   },
   {
    "body": "<p>Any orientation can be assembled from Euler rotations, or any active rotation can be specified by angle <i>θ</i> and unit axis <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span>. Pauli matrices provide a compact generator. The passive matrix is the inverse of the active unitary. A normalized pure spinor corresponds to a Bloch vector <b><i>s</i></b> <i>=</i>⟨ <b><i>σ</i></b> ⟩ of unit length.</p><span class=\"fl-display\">R(\\alpha ,\\beta ,\\gamma )=R_z(\\gamma )R_x(\\alpha )R_z(\\beta ),\\quad U_{\\hat{\\mathbf n}}(\\theta )=\\cos \\frac\\theta 2 I-i\\sin \\frac\\theta 2\\hat{\\mathbf n}\\cdot \\boldsymbol\\sigma</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Use the official passive Euler construction: rotate the axes first by <i>β</i> about the original <i>z</i>, next by <i>α</i> about the intermediate <i>x</i>, and finally by <i>γ</i> about the final <i>z</i>. Because the rightmost matrix acts first, <i>R=R<sub>z</sub>(γ)R<sub>x</sub>(α)R<sub>z</sub>(β)</i>. Writing <i>c=cos(α/2)</i> and <i>s=sin(α/2)</i>, its amplitude table is <i>R<sub>++</sub>=c e<sup>i(β+γ)/2</sup></i>, <i>R<sub>+-</sub>=i s e<sup>−i(β-γ)/2</sup></i>, <i>R<sub>-+</sub>=i s e<sup>i(β-γ)/2</sup></i>, and <i>R<sub>--</sub>=c e<sup>−i(β+γ)/2</sup></i>. Direct conjugate-transpose comparison gives <i>R<sup>−1</sup>=R<sub>z</sub>(-β)R<sub>x</sub>(-α)R<sub>z</sub>(-γ)</i>. The table is unitary and has determinant one. As a modern compact extension, any active rotation is <span class=\"fl-inline\">e^{-i\\theta\\hat{\\mathbf n}\\cdot\\boldsymbol\\sigma/2}</span>; because the squared Pauli-axis operator is identity, it separates into cosine and sine terms and rotates Bloch expectations through the ordinary angle.</p><p><b>Reasoning audit for Arbitrary rotations.</b> Rebuild the argument around its controlling question: How does one represent any spatial rotation on a spin-one-half state and connect the spinor to an observable direction? Name the prepared state or model space, identify the mathematical quantity that is propagated, and locate the first step at which an observable probability is formed. If alternatives contribute to one detector event, state whether a physical record distinguishes them before choosing amplitude or probability addition. Finally identify the approximation in the displayed derivation whose removal would change the prediction.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The Bloch sphere is a geometry of pure-state rays, not the physical surface of a spinning object. Antipodal points are orthogonal states. The two spinors <i>C</i> and <i>-C</i> map to the same Bloch point, which is why <i>SU(2)</i> double-covers ordinary rotations.</p><p><b>Operational reading.</b> In Arbitrary rotations, the preparation licenses a particular state, basis, or Hamiltonian; the evolution rule turns it into amplitudes for specified final events; and repeated detector counts test their absolute squares. Keep those three layers distinct. The practical destination of this section is Arbitrary spin rotations unify Stern-Gerlach prediction, magnetic resonance, qubit gates, state tomography, and geometric control. That application is meaningful only when the state description and the actual measurement basis are both stated.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Set all Euler angles to zero and recover identity. Set <i>β=γ=0</i> and recover the earlier <i>R<sub>x</sub>(α)</i> table. The two columns are orthonormal and the determinant is one. Multiplying by <i>R<sub>z</sub>(-β)R<sub>x</sub>(-α)R<sub>z</sub>(-γ)</i> gives identity. Opposite analyzer probabilities sum to one. The axis-angle unitary reduces to <i>-I</i> at <i>2π</i> and <i>I</i> at <i>4π</i>; noncommuting order can be checked with perpendicular quarter-turns.</p><p><b>Targeted audit.</b> For Arbitrary rotations, carry out the checks above before trusting the interpretation. In addition, verify that every complex phase enters only through a convention-invariant combination, every reported probability is normalized, and every dimensional quantity has the stated units. Then take one simple limit suggested by the model and confirm that the equation approaches the expected special case. This guards directly against the section's characteristic error: A point on the Bloch sphere does not assert that all three spin components have simultaneous definite values. It summarizes probabilities for alternative measurement axes.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The Bloch sphere represents pure states of one two-level system. Mixed states lie inside the sphere, and entangled subsystems generally have reduced Bloch vectors shorter than one. Overall phase is omitted, so the sphere cannot alone track interferometric phase against an external reference.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A point on the Bloch sphere does not assert that all three spin components have simultaneous definite values. It summarizes probabilities for alternative measurement axes.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Arbitrary spin rotations unify Stern-Gerlach prediction, magnetic resonance, qubit gates, state tomography, and geometric control.</p><p><b>Transfer task.</b> Starting from Arbitrary rotations, change one apparatus setting or one model parameter in this application: Arbitrary spin rotations unify Stern-Gerlach prediction, magnetic resonance, qubit gates, state tomography, and geometric control. Predict first which amplitude or matrix element changes, then which probability changes, and finally which recorded frequency would reveal it. This sequence turns the section into a reusable method rather than an isolated formula.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-06T-14-16.webp\" alt=\"Bloch Sphere Rotation · state · every pure spin-one-half state is a point on the Bloch sphere\"></button><figcaption>An SU(2) spinor rotation maps two-to-one onto an ordinary Bloch-sphere rotation.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Actively rotate <span class=\"fl-inline\">|+z\\rangle</span> by <span class=\"fl-inline\">\\pi</span> about the unit direction <span class=\"fl-inline\">(\\hat{\\mathbf x}+\\hat{\\mathbf z})/\\sqrt2</span>. What state appears at the output, and which analyzer could confirm the direction in a single ideal setting?</p><p>For a half-turn the scalar cosine term vanishes. The operator is <span class=\"fl-inline\">-i(\\sigma_x+\\sigma_z)/\\sqrt2</span>. Acting on the initial state, <span class=\"fl-inline\">\\sigma_x</span> flips it and <span class=\"fl-inline\">\\sigma_z</span> leaves it unchanged.</p><span class=\"fl-display\">U|+z\\rangle=-\\frac{i}{\\sqrt2}\\left(|-z\\rangle+|+z\\rangle\\right).</span><p>Up to a common phase this is <span class=\"fl-inline\">|+x\\rangle</span>. A positive <span class=\"fl-inline\">x</span> filter transmits the whole beam. A <span class=\"fl-inline\">z</span> measurement would give equal probabilities and would miss the coherence between the two components.</p>",
    "heading": "Worked example - A half-turn about a diagonal axis",
    "kind": "example"
   },
   {
    "body": "<p>Apply the identical half-turn a second time. What does a spin analyzer see, and how could a coherent reference path reveal more?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The two turns give <span class=\"fl-inline\">U^2=-I</span>, so spin analysis alone recovers a positive <span class=\"fl-inline\">z</span> result with certainty. If only one interferometer arm underwent both rotations, its minus sign would be relative to the other arm and could shift the interference pattern by half a period.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 14,
  "groups": [
   {
    "body": "<p><b>Problem.</b> The amplitudes of a spin-<span class=\"fl-inline\">1/2</span> state in a <span class=\"fl-inline\">z</span> basis are <span class=\"fl-inline\">C_+=3/5</span> and <span class=\"fl-inline\">C_-=4/5</span>. Find the amplitudes and probabilities after a passive <span class=\"fl-inline\">90^\\circ</span> rotation of the axes about <span class=\"fl-inline\">y</span>. Recover the initial amplitudes by reversing the rotation.</p><p><b>Solution.</b> The two rows of the passive rotation matrix form a sum and a signed difference with the common factor <span class=\"fl-inline\">1/\\sqrt2</span>. Apply these rows to the amplitudes before squaring.</p><span class=\"fl-display\">C'_+=\\frac{3+4}{5\\sqrt2}=\\frac7{5\\sqrt2},</span><span class=\"fl-display\">C'_-=\\frac{-3+4}{5\\sqrt2}=\\frac1{5\\sqrt2}.</span><p>The new analyzer probabilities are <span class=\"fl-inline\">49/50</span> and <span class=\"fl-inline\">1/50</span>. They sum to one. The large imbalance comes from constructive and destructive addition of amplitudes in the two channels.</p><p><b>Inverse check.</b> The inverse matrix is the transpose because these rows are real and orthonormal. It gives</p><span class=\"fl-display\">\\frac{C'_+-C'_-}{\\sqrt2}=\\frac{7-1}{10}=\\frac35,</span><span class=\"fl-display\">\\frac{C'_++C'_-}{\\sqrt2}=\\frac{7+1}{10}=\\frac45.</span>",
    "heading": "Worked Example 1 - Basis change by overlaps",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Compare the spinors <span class=\"fl-inline\">u=(1,i)^T/\\sqrt2</span>, <span class=\"fl-inline\">e^{i\\delta}u</span> and <span class=\"fl-inline\">v=(1,-i)^T/\\sqrt2</span> in a <span class=\"fl-inline\">z</span> basis. Which can be distinguished by a spin measurement?</p><p><b>Solution.</b> Multiplying <span class=\"fl-inline\">u</span> by a common phase multiplies its overlap with any analyzer ket by that phase. Every absolute square stays fixed. The first two spinors therefore describe the same ray. The third changes the phase of only one component relative to the other.</p><span class=\"fl-display\">u^\\dagger v=\\tfrac12[1+(-i)(-i)]=0.</span><p>The two directions <span class=\"fl-inline\">u</span> and <span class=\"fl-inline\">v</span> are orthogonal, though all three spinors have unit norm and all give equal probabilities in a <span class=\"fl-inline\">z</span> measurement.</p><p><b>Analyzer check.</b> The <span class=\"fl-inline\">y</span> analyzer has eigenkets <span class=\"fl-inline\">u</span> and <span class=\"fl-inline\">v</span> for its positive and negative channels. Its positive channel accepts <span class=\"fl-inline\">u</span> and <span class=\"fl-inline\">e^{i\\delta}u</span> with certainty and rejects <span class=\"fl-inline\">v</span> with certainty. The phase difference has become a measurable difference of probabilities.</p>",
    "heading": "Worked Example 2 - Global versus relative phase",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Express the transition amplitude from input <span class=\"fl-inline\">|i_S\\rangle</span> to output <span class=\"fl-inline\">|k_U\\rangle</span> through a complete two-state basis <span class=\"fl-inline\">T</span>. What changes if the negative <span class=\"fl-inline\">T</span> channel is blocked?</p><p><b>Solution.</b> The sum of the two projectors onto <span class=\"fl-inline\">T</span> is the identity. Insert that sum between the output bra and the input ket.</p><span class=\"fl-display\">\\langle k_U|i_S\\rangle</span><span class=\"fl-display\">=\\sum_{j=\\pm}\\langle k_U|j_T\\rangle\\langle j_T|i_S\\rangle.</span><p>When no record distinguishes the two alternatives, square the magnitude of the sum. For <span class=\"fl-inline\">T=S</span> only the term <span class=\"fl-inline\">j=i</span> survives by orthogonality, recovering the direct overlap.</p><p><b>Blocked channel.</b> Transmission through the positive channel alone is the projection <span class=\"fl-inline\">P_+=|+_T\\rangle\\langle+_T|</span>. Its survival probability is <span class=\"fl-inline\">|\\langle+_T|i_S\\rangle|^2</span>. The joint probability of survival and output <span class=\"fl-inline\">k</span> is</p><span class=\"fl-display\">|\\langle k_U|+_T\\rangle\\langle+_T|i_S\\rangle|^2.</span><p>Divide by the survival probability, if nonzero, to describe just the transmitted particles. The missing channel makes the filter nonunitary.</p>",
    "heading": "Worked Example 3 - Composition through an open basis",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Apply a passive rotation of <span class=\"fl-inline\">2\\pi</span> about <span class=\"fl-inline\">z</span> to a spinor with components <span class=\"fl-inline\">C_+,C_-</span>. Which probabilities change? Compare with a physical rotation applied to just one arm of an interferometer.</p><p><b>Solution.</b> The passive rotation multiplies the two components by <span class=\"fl-inline\">e^{i\\phi/2}</span> and <span class=\"fl-inline\">e^{-i\\phi/2}</span>. At <span class=\"fl-inline\">\\phi=2\\pi</span> these factors coincide.</p><span class=\"fl-display\">e^{i\\pi}=e^{-i\\pi}=-1,\\qquad C'=-C.</span><p>A common minus sign leaves every isolated measurement probability unchanged. A second full turn multiplies both components by <span class=\"fl-inline\">-1</span> again, restoring <span class=\"fl-inline\">C</span>.</p><p><b>Interference check.</b> A physical <span class=\"fl-inline\">2\\pi</span> spin rotation also gives <span class=\"fl-inline\">-I</span>. Suppose the two path amplitudes at one output are proportional to <span class=\"fl-inline\">1</span> and <span class=\"fl-inline\">e^{i\\delta}</span> with otherwise identical spin states. Rotating only the second arm replaces the sum by a difference.</p><span class=\"fl-display\">|1\\pm e^{i\\delta}|^2=2\\pm2\\cos\\delta.</span><p>The maxima and minima interchange, a fringe shift of <span class=\"fl-inline\">\\pi</span>. A common coordinate change on both arms would leave their relative phase intact.</p>",
    "heading": "Worked Example 4 - Two-pi sign",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Prepare <span class=\"fl-inline\">|+z\\rangle</span>. What is the probability for <span class=\"fl-inline\">+x</span> after rotating the analyzer by <span class=\"fl-inline\">90^\\circ</span> about <span class=\"fl-inline\">y</span>? Compare with a <span class=\"fl-inline\">y</span> measurement, keeping track of the phases assigned to the basis kets.</p><p><b>Solution.</b> Apply the passive <span class=\"fl-inline\">y</span> rotation to <span class=\"fl-inline\">(1,0)^T</span>. Its first column is</p><span class=\"fl-display\">C'=\\frac1{\\sqrt2}\\begin{pmatrix}1\\\\-1\\end{pmatrix}.</span><p>Both <span class=\"fl-inline\">x</span> channels have probability <span class=\"fl-inline\">1/2</span>. The negative amplitude in this convention comes from the chosen phase of the negative channel. It does not represent a negative probability.</p><p><b>Comparison.</b> Choose the <span class=\"fl-inline\">y</span> eigenkets <span class=\"fl-inline\">(1,\\pm i)^T/\\sqrt2</span> in the original <span class=\"fl-inline\">z</span> basis. Taking their conjugate transposes against <span class=\"fl-inline\">|+z\\rangle</span> gives <span class=\"fl-inline\">1/\\sqrt2</span> for each overlap. A definite <span class=\"fl-inline\">z</span> preparation predicts a balanced transverse analyzer without assigning a definite transverse outcome to each particle.</p>",
    "heading": "Worked Example 5 - Transverse probability",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Verify directly that the inverse passive rotation about <span class=\"fl-inline\">y</span> is obtained by reversing the angle. Why does this procedure fail after one Stern–Gerlach channel has been blocked?</p><p><b>Solution.</b> Write <span class=\"fl-inline\">c=\\cos(\\theta/2)</span> and <span class=\"fl-inline\">s=\\sin(\\theta/2)</span>. The passive rotation maps the original components <span class=\"fl-inline\">(a,b)</span> to <span class=\"fl-inline\">(ca+sb,-sa+cb)</span>. For the reverse rotation only <span class=\"fl-inline\">s</span> changes sign. The restored first component is</p><span class=\"fl-display\">c(ca+sb)-s(-sa+cb)</span><span class=\"fl-display\">=(c^2+s^2)a=a.</span><p>The second component is <span class=\"fl-inline\">s(ca+sb)+c(-sa+cb)=b</span>. Thus <span class=\"fl-inline\">R_y(-\\theta)=R_y(\\theta)^\\dagger</span> and their product is the identity.</p><p><b>Filter check.</b> Blocking the second output erases <span class=\"fl-inline\">-sa+cb</span>. Applying the inverse to <span class=\"fl-inline\">(ca+sb,0)</span> gives <span class=\"fl-inline\">(c,s)(ca+sb)</span>, which has lost one independent amplitude. Renormalizing the survivors cannot reconstruct it.</p>",
    "heading": "Worked Example 6 - Y-axis inverse",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Starting with components <span class=\"fl-inline\">(1,0)^T</span> for <span class=\"fl-inline\">|+z\\rangle</span>, rotate the coordinate axes passively by <span class=\"fl-inline\">90^\\circ</span> about <span class=\"fl-inline\">x</span>. What distinguishes the resulting components from those of an <span class=\"fl-inline\">x</span> eigenstate?</p><p><b>Solution.</b> In the convention of this chapter the diagonal entries of <span class=\"fl-inline\">R_x(\\alpha)</span> are <span class=\"fl-inline\">\\cos(\\alpha/2)</span> and the off-diagonal entries are <span class=\"fl-inline\">i\\sin(\\alpha/2)</span>. Multiplying by the initial column selects the first column.</p><span class=\"fl-display\">R_x(\\pi/2)\\begin{pmatrix}1\\\\0\\end{pmatrix}</span><span class=\"fl-display\">=\\frac1{\\sqrt2}\\begin{pmatrix}1\\\\i\\end{pmatrix}.</span><p>The new <span class=\"fl-inline\">z</span> outcomes are equally likely. The relative phase <span class=\"fl-inline\">i</span> makes this column a <span class=\"fl-inline\">+1</span> eigenvector of <span class=\"fl-inline\">\\sigma_y</span> in the new coordinates. A positive <span class=\"fl-inline\">x</span> eigenvector would have the relative factor <span class=\"fl-inline\">+1</span>.</p><p><b>Reverse turn.</b> Starting again with <span class=\"fl-inline\">|+z\\rangle</span> and using <span class=\"fl-inline\">-\\pi/2</span> changes <span class=\"fl-inline\">i</span> to <span class=\"fl-inline\">-i</span>. The two populations are unchanged, but the new <span class=\"fl-inline\">y</span> projection reverses.</p>",
    "heading": "Worked Example 7 - X-axis quarter turn",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Find the active spin-<span class=\"fl-inline\">1/2</span> unitary for a rotation of <span class=\"fl-inline\">\\pi</span> about a unit vector <span class=\"fl-inline\">\\hat{\\mathbf n}</span>. Apply it to a state parallel to the axis and to a state perpendicular to it.</p><p><b>Solution.</b> Set <span class=\"fl-inline\">N=\\hat{\\mathbf n}\\cdot\\boldsymbol\\sigma</span>. The Pauli algebra gives <span class=\"fl-inline\">N^2=I</span> and <span class=\"fl-inline\">N^\\dagger=N</span>. Separate even and odd powers of <span class=\"fl-inline\">N</span> in the exponential.</p><span class=\"fl-display\">U(\\theta)=I\\cos(\\theta/2)-iN\\sin(\\theta/2),</span><span class=\"fl-display\">U(\\pi)=-iN.</span><p>On <span class=\"fl-inline\">|+\\hat{\\mathbf n}\\rangle</span> the operator <span class=\"fl-inline\">N</span> has eigenvalue <span class=\"fl-inline\">+1</span>. The state therefore gets a phase <span class=\"fl-inline\">-i</span> and stays aligned. For a perpendicular direction <span class=\"fl-inline\">\\hat{\\mathbf m}</span>, the operators <span class=\"fl-inline\">N</span> and <span class=\"fl-inline\">\\hat{\\mathbf m}\\cdot\\boldsymbol\\sigma</span> anticommute. Acting with <span class=\"fl-inline\">N</span> changes the latter eigenvalue from <span class=\"fl-inline\">+1</span> to <span class=\"fl-inline\">-1</span>, reversing that spin direction.</p><p><b>Check.</b> The product <span class=\"fl-inline\">(iN)(-iN)=I</span> verifies unitarity. Two half turns give <span class=\"fl-inline\">(-iN)^2=-I</span>, the spinor sign for a full turn.</p>",
    "heading": "Worked Example 8 - Axis-angle active rotation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A pure spin-<span class=\"fl-inline\">1/2</span> state has Bloch vector <span class=\"fl-inline\">\\mathbf s</span> at angle <span class=\"fl-inline\">\\eta</span> to the analyzer axis <span class=\"fl-inline\">\\hat{\\mathbf a}</span>. Find the positive-channel probability. What projection would be inferred from 750 positive results in 1000 trials?</p><p><b>Solution.</b> The operator <span class=\"fl-inline\">\\hat{\\mathbf a}\\cdot\\boldsymbol\\sigma</span> has eigenvalues <span class=\"fl-inline\">\\pm1</span>, so its positive-channel projector is <span class=\"fl-inline\">(I+\\hat{\\mathbf a}\\cdot\\boldsymbol\\sigma)/2</span>. Take the expectation value using <span class=\"fl-inline\">\\langle\\boldsymbol\\sigma\\rangle=\\mathbf s</span>.</p><span class=\"fl-display\">P_+=\\frac{1+\\mathbf s\\cdot\\hat{\\mathbf a}}{2}</span><span class=\"fl-display\">=\\frac{1+\\cos\\eta}{2}=\\cos^2(\\eta/2).</span><p>An antiparallel state gives zero, a perpendicular one gives <span class=\"fl-inline\">1/2</span> and a parallel one gives one.</p><p><b>Data check.</b> Estimate the projection as <span class=\"fl-inline\">2(750/1000)-1=0.50</span>. For the assumed pure state this suggests <span class=\"fl-inline\">\\eta\\approx60^\\circ</span>. Sampling causes uncertainty and a single axis leaves the azimuth undetermined.</p>",
    "heading": "Worked Example 9 - Bloch analyzer rule",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Compare active <span class=\"fl-inline\">90^\\circ</span> rotations about <span class=\"fl-inline\">x</span> then <span class=\"fl-inline\">y</span> with the reverse order. Give a preparation and a measurement that distinguish the two sequences.</p><p><b>Solution.</b> Write <span class=\"fl-inline\">X,Y,Z</span> for the Pauli matrices. The active quarter turns are <span class=\"fl-inline\">U_x=(I-iX)/\\sqrt2</span> and <span class=\"fl-inline\">U_y=(I-iY)/\\sqrt2</span>. The first physical turn multiplies the state on the right of the product. Since <span class=\"fl-inline\">YX=-iZ</span> and <span class=\"fl-inline\">XY=iZ</span>,</p><span class=\"fl-display\">U_y U_x=\\tfrac12[I-i(X+Y)+iZ],</span><span class=\"fl-display\">U_x U_y=\\tfrac12[I-i(X+Y)-iZ].</span><p>The <span class=\"fl-inline\">Z</span> terms have opposite signs. Both products are unitary because each factor is unitary.</p><p><b>Analyzer check.</b> Start along <span class=\"fl-inline\">+z</span>. Turning first about <span class=\"fl-inline\">x</span> sends the spin to <span class=\"fl-inline\">-y</span>, where the <span class=\"fl-inline\">y</span> turn leaves it. Reversing the order sends it to <span class=\"fl-inline\">+x</span>, where the <span class=\"fl-inline\">x</span> turn leaves it. A positive <span class=\"fl-inline\">x</span> analyzer gives probability <span class=\"fl-inline\">1/2</span> for the first sequence and one for the second.</p>",
    "heading": "Worked Example 10 - Noncommuting rotations",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Construct the two orthogonal spinors for a direction <span class=\"fl-inline\">\\hat{\\mathbf n}</span> with polar angles <span class=\"fl-inline\">\\theta,\\phi</span>. Choose opposite half phases on the two components.</p><p><b>Solution.</b> Write <span class=\"fl-inline\">c=\\cos(\\theta/2)</span> and <span class=\"fl-inline\">s=\\sin(\\theta/2)</span>. The positive spinor needs <span class=\"fl-inline\">z</span> probabilities <span class=\"fl-inline\">c^2</span> and <span class=\"fl-inline\">s^2</span> and a relative phase <span class=\"fl-inline\">e^{i\\phi}</span>. The symmetric convention gives</p><span class=\"fl-display\">|+\\hat{\\mathbf n}\\rangle=\\begin{pmatrix}ce^{-i\\phi/2}\\\\se^{i\\phi/2}\\end{pmatrix}.</span><p>The transverse Bloch components follow from <span class=\"fl-inline\">2C_+^*C_-=\\sin\\theta\\,e^{i\\phi}</span> and the longitudinal one from <span class=\"fl-inline\">|C_+|^2-|C_-|^2=\\cos\\theta</span>. This verifies the specified direction.</p><p><b>Orthogonal state.</b> Exchange <span class=\"fl-inline\">c</span> and <span class=\"fl-inline\">s</span> and change the sign of one component, keeping the two row phases.</p><span class=\"fl-display\">|-\\hat{\\mathbf n}\\rangle=\\begin{pmatrix}-se^{-i\\phi/2}\\\\ce^{i\\phi/2}\\end{pmatrix}.</span><p>The inner product is <span class=\"fl-inline\">-cs+sc=0</span>. Both norms are one. The second spinor has the opposite Bloch vector.</p>",
    "heading": "Worked Example 11 - Spinor for a direction",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Replace the two basis kets <span class=\"fl-inline\">|+\\rangle,|-\\rangle</span> by <span class=\"fl-inline\">e^{i\\alpha}|+\\rangle,e^{i\\beta}|-\\rangle</span>. How do the components and operator matrix change? Show how a minus sign can move between entries of <span class=\"fl-inline\">R_y(\\pi)</span>.</p><p><b>Solution.</b> Let <span class=\"fl-inline\">D=\\operatorname{diag}(e^{i\\alpha},e^{i\\beta})</span>. Each component is an overlap with a basis bra, so <span class=\"fl-inline\">C'_+=e^{-i\\alpha}C_+</span> and <span class=\"fl-inline\">C'_-=e^{-i\\beta}C_-</span>. In matrix form,</p><span class=\"fl-display\">C'=D^\\dagger C,\\qquad A'=D^\\dagger A D.</span><p>For any second state <span class=\"fl-inline\">B</span> the transformed matrix element is <span class=\"fl-inline\">B^\\dagger DD^\\dagger A DD^\\dagger C=B^\\dagger A C</span>. The representation changes but the amplitude stays fixed.</p><p><b>Sign check.</b> Choose <span class=\"fl-inline\">\\alpha=0</span>, <span class=\"fl-inline\">\\beta=\\pi</span> for both the input and output bases. Then <span class=\"fl-inline\">D=\\operatorname{diag}(1,-1)</span> and</p><span class=\"fl-display\">D^\\dagger\\begin{pmatrix}0&amp;1\\\\-1&amp;0\\end{pmatrix}D</span><span class=\"fl-display\">=\\begin{pmatrix}0&amp;-1\\\\1&amp;0\\end{pmatrix}.</span><p>The minus sign changes position because the second row and second column each change sign.</p>",
    "heading": "Worked Example 12 - Rephased basis",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A raw overlap matrix is <span class=\"fl-inline\">R=e^{i\\pi/6}R_y(\\pi/2)</span>. Choose the determinant-one representative continuously from the identity. How does this choice behave under composition?</p><p><b>Solution.</b> The determinant of the passive <span class=\"fl-inline\">y</span> rotation is one. Multiplying a two-dimensional matrix by a scalar multiplies its determinant by the square of that scalar, so</p><span class=\"fl-display\">\\det R=e^{i\\pi/3},\\quad \\sqrt{\\det R}=e^{i\\pi/6}.</span><p>The stated square root follows the common phase continuously from zero. Dividing by it gives <span class=\"fl-inline\">R_{\\rm std}=R_y(\\pi/2)</span>, which has orthonormal columns and determinant one. The removed factor has unit magnitude and leaves analyzer probabilities unchanged.</p><p><b>Composition check.</b> Let <span class=\"fl-inline\">R_j=e^{i\\chi_j/2}S_j</span> with <span class=\"fl-inline\">\\det S_j=1</span>. Then</p><span class=\"fl-display\">R_2R_1=e^{i(\\chi_1+\\chi_2)/2}S_2S_1.</span><p>Tracking the summed phase continuously and dividing it out gives <span class=\"fl-inline\">S_2S_1</span>. The determinant at a single endpoint does not specify the sign of the square root. Choosing a new principal root at every step can introduce an unintended sign change.</p>",
    "heading": "Worked Example 13 - Standardizing a unitary rotation phase",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Build the passive Euler rotation for successive turns <span class=\"fl-inline\">\\beta</span> about <span class=\"fl-inline\">z</span>, <span class=\"fl-inline\">\\alpha</span> about the intermediate <span class=\"fl-inline\">x</span> axis and <span class=\"fl-inline\">\\gamma</span> about the final <span class=\"fl-inline\">z</span> axis. Extract the corresponding active axis and angle.</p><p><b>Solution.</b> The first transformation acts on the column first, so</p><span class=\"fl-display\">R=R_z(\\gamma)R_x(\\alpha)R_z(\\beta).</span><p>Write <span class=\"fl-inline\">c=\\cos(\\alpha/2)</span>, <span class=\"fl-inline\">s=\\sin(\\alpha/2)</span>, <span class=\"fl-inline\">u=(\\beta+\\gamma)/2</span> and <span class=\"fl-inline\">v=(\\beta-\\gamma)/2</span>. The rightmost diagonal matrix multiplies the columns of <span class=\"fl-inline\">R_x</span> by opposite phases. The leftmost one multiplies the rows, giving</p><span class=\"fl-display\">R=\\begin{pmatrix}ce^{iu}&amp;is e^{-iv}\\\\is e^{iv}&amp;ce^{-iu}\\end{pmatrix}.</span><p>Each column has squared norm <span class=\"fl-inline\">c^2+s^2=1</span> and their cross product in the Hermitian inner product is zero. For <span class=\"fl-inline\">\\beta=\\gamma=0</span> this reduces to <span class=\"fl-inline\">R_x(\\alpha)</span>.</p><p><b>Active rotation.</b> Reverse the order and negate all three angles to get <span class=\"fl-inline\">U=R^\\dagger</span>. Comparing entries with <span class=\"fl-inline\">U=qI-i\\mathbf b\\cdot\\boldsymbol\\sigma</span> gives</p><span class=\"fl-display\">q=c\\cos u,\\qquad</span><span class=\"fl-display\">\\mathbf b=(s\\cos v,s\\sin v,c\\sin u).</span><p>Since <span class=\"fl-inline\">q^2+|\\mathbf b|^2=1</span>, the angle is <span class=\"fl-inline\">2\\operatorname{atan2}(|\\mathbf b|,q)</span> and the axis is <span class=\"fl-inline\">\\mathbf b/|\\mathbf b|</span> when <span class=\"fl-inline\">\\mathbf b\\ne0</span>. For <span class=\"fl-inline\">\\mathbf b=0</span> the unitary is <span class=\"fl-inline\">\\pm I</span> and no axis is singled out.</p>",
    "heading": "Worked Example 14 - Passive Euler amplitude table",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why is a transformation matrix unitary?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The entry <span class=\"fl-inline\">R_{ji}=\\langle j_T|i_S\\rangle</span> is an overlap. In <span class=\"fl-inline\">(R^\\dagger R)_{ik}</span> the sum over intermediate <span class=\"fl-inline\">T</span> states inserts the identity, leaving <span class=\"fl-inline\">\\langle i_S|k_S\\rangle=\\delta_{ik}</span>. Thus the basis change preserves all inner products, including the norm.</p>"
   },
   {
    "body": "<p><b>Question.</b> Does a global phase ever affect a single closed-system measurement probability?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. For a common phase the factors in an expectation value are <span class=\"fl-inline\">e^{-i\\delta}</span> from the bra and <span class=\"fl-inline\">e^{i\\delta}</span> from the ket. They cancel. Applying a phase to only one coherent path changes a relative phase, so recombination can detect it.</p>"
   },
   {
    "body": "<p><b>Question.</b> How can a spinor change sign after a full turn without changing its spin statistics?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The state vectors <span class=\"fl-inline\">C</span> and <span class=\"fl-inline\">-C</span> lie on the same ray. Every overlap acquires a common minus sign, which disappears upon taking its absolute square. A relative sign between two coherent arms is measurable because the two amplitudes are added before squaring.</p>"
   },
   {
    "body": "<p><b>Question.</b> What is the difference between active and passive rotations?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> An active rotation changes the state in fixed axes. A passive rotation rotates the basis while the physical state stays fixed. For the same axis and angle the two matrices are inverses, so the passive component rule is the adjoint of the active unitary.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why do spinor formulas contain half angles?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The spin generator along a unit axis is <span class=\"fl-inline\">\\hbar\\,\\hat{\\mathbf n}\\cdot\\boldsymbol\\sigma/2</span>. Dividing it by <span class=\"fl-inline\">\\hbar</span> in the rotation exponential leaves the factor <span class=\"fl-inline\">1/2</span>. One spatial turn gives <span class=\"fl-inline\">-I</span> on a spinor and two give <span class=\"fl-inline\">I</span>, reflecting the two-to-one map from <span class=\"fl-inline\">SU(2)</span> to spatial rotations.</p>"
   },
   {
    "body": "<p><b>Question.</b> Can equal component magnitudes determine a spin state?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. The columns <span class=\"fl-inline\">(1,1)^T/\\sqrt2</span> and <span class=\"fl-inline\">(1,i)^T/\\sqrt2</span> have identical <span class=\"fl-inline\">z</span> probabilities. A positive <span class=\"fl-inline\">x</span> analyzer accepts the first with probability one and the second with probability one half. The missing information is the relative phase.</p>"
   },
   {
    "body": "<p><b>Question.</b> When may amplitudes through an intermediate basis be summed?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Insert a complete intermediate basis and sum the path amplitudes when no record distinguishes the alternatives leading to the same output. If orthogonal records remain, their cross term vanishes when the record is ignored. Then the separate probabilities add.</p>"
   },
   {
    "body": "<p><b>Question.</b> What does the Bloch sphere omit?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A point on the surface specifies a pure spin state up to a common phase. A vector inside the sphere represents a mixed state. For a subsystem that vector describes local statistics, but it does not specify correlations with other systems or determine which larger state produced it.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 28,
  "groups": [
   {
    "body": "<p>A spinor is not an ordinary classical three-vector. A basis transformation does not itself rotate the physical state, and active and passive angle signs must not be mixed. Unitarity follows from completeness and orthonormality, not from an assumption that amplitudes are probabilities. Global phase is unobservable, but a phase applied to one coherent branch or one component becomes relative and can change later counts. The half angle is a group-representation fact, not an apparatus error or a literal claim that the particle rotates at half speed. After <i>2π</i>, all isolated directional observables return even though the continuously followed spinor is multiplied by <i>-1</i>; exact spinor return occurs at <i>4π</i>. A wide-open Stern-Gerlach splitter acts as identity only when its paths are coherently recombined and no record remains. Points on the Bloch sphere summarize alternative measurement probabilities and do not assign simultaneous definite values to noncommuting components.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Any state may be resolved through a complete orthonormal basis, so amplitudes in a rotated analyzer are linear combinations with coefficients ⟨ <i>j<sub>T</sub>|i<sub>S</sub></i>⟩. These matrices are unitary and compose in physical order. With the chapter's passive convention, a <i>z</i> rotation gives phases <i>e<sup>± iφ/2</sup></i>; a <i>y</i> rotation mixes amplitudes with real half-angle sine and cosine; and an <i>x</i> rotation carries imaginary mixing phases. Pauli matrices combine these cases into <span class=\"fl-inline\">U_{\\hat{\\mathbf n}}</span><i>(θ)=cos(θ/2)I-isin(θ/2)</i> <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span><i>·</i> <b><i>σ</i></b> for active rotations. The <i>SU(2)</i> matrix is <i>-I</i> after <i>2π</i> and <i>I</i> after <i>4π</i>, while the Bloch vector returns after <i>2π</i>. Analyzer probabilities follow <i>[1+</i> <b><i>s</i></b> <i>·</i> <span class=\"fl-inline\">\\hat{\\mathbf{a}}</span><i>]/2</i>. Phase conventions may move signs among components, but complete experimental predictions remain invariant when conventions are used consistently.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\sum_i|i_S\\rangle \\langle  i_S|=I,\\quad C'_j=\\sum_i\\langle  j_T|i_S\\rangle  C_i,\\quad R^\\dagger  R=I</span>",
    "heading": "6-1 Transforming amplitudes"
   },
   {
    "body": "<span class=\"fl-display\">R_{ki}^{US}=\\sum_j R_{kj}^{UT}R_{ji}^{TS},\\quad R_\\mathrm{std}=\\frac R{\\sqrt{\\det R}},\\quad\\det R_\\mathrm{std}=1</span>",
    "heading": "6-2 Transforming to a rotated coordinate system"
   },
   {
    "body": "<span class=\"fl-display\">C'_+=e^{i\\phi /2}C_+,\\quad C'_-=e^{-i\\phi /2}C_-,\\quad R_z(2\\pi)=-I,\\quad R_z(4\\pi)=I</span>",
    "heading": "6-3 Rotations about the z-axis"
   },
   {
    "body": "<span class=\"fl-display\">C'_+=\\cos \\frac\\theta 2 C_++\\sin \\frac\\theta 2 C_-,\\quad C'_-=-\\sin \\frac\\theta 2 C_++\\cos \\frac\\theta 2 C_-</span>",
    "heading": "6-4 Rotations of 180 and 90 about y"
   },
   {
    "body": "<span class=\"fl-display\">C'_+=\\cos \\frac\\alpha 2 C_++i\\sin \\frac\\alpha 2 C_-,\\quad C'_-=i\\sin \\frac\\alpha 2 C_++\\cos \\frac\\alpha 2 C_-</span>",
    "heading": "6-5 Rotations about x"
   },
   {
    "body": "<span class=\"fl-display\">R(\\alpha ,\\beta ,\\gamma )=R_z(\\gamma )R_x(\\alpha )R_z(\\beta ),\\quad U_{\\hat{\\mathbf n}}(\\theta )=\\cos \\frac\\theta 2 I-i\\sin \\frac\\theta 2\\hat{\\mathbf n}\\cdot \\boldsymbol\\sigma</span>",
    "heading": "6-6 Arbitrary rotations"
   },
   {
    "body": "<ul><li><b>State vector.</b> Basis-independent quantum state represented by a component column in a chosen basis.</li><li><b>Completeness.</b> Identity resolution obtained by summing projectors over every basis state.</li><li><b>Orthogonality.</b> Zero inner product between distinct perfectly distinguishable basis states.</li><li><b>Unitary transformation.</b> Linear map preserving norms and inner products.</li><li><b>Global phase.</b> Common complex phase multiplying a full state without changing its ray.</li><li><b>Relative phase.</b> Phase difference between components or histories that can affect interference.</li><li><b>Passive rotation.</b> Change of coordinate basis describing a fixed physical state.</li><li><b>Active rotation.</b> Physical unitary rotation of the state in a fixed basis.</li><li><b>Spinor.</b> Two-component complex object carrying the spin-one-half representation of rotations.</li><li><b>Half angle.</b> Appearance of one-half the spatial rotation angle in a spinor unitary.</li><li><b>Pauli matrices.</b> Three Hermitian two-state generators associated with spin components.</li><li><b>SU(2).</b> Group of two-dimensional special unitary matrices describing spinor rotations.</li><li><b>SO(3).</b> Group of proper rotations of ordinary three-dimensional vectors.</li><li><b>Double cover.</b> Two-to-one mapping in which <i>U</i> and <i>-U</i> produce one ordinary spatial rotation.</li><li><b>Bloch vector.</b> Three expectation values of Pauli matrices that locate a pure qubit ray on a sphere.</li><li><b>Analyzer axis.</b> Direction defining the two outcomes of an ideal spin-component measurement.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
