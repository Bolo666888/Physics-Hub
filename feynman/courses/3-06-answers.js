Feynman.add('3-06', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 3,
  "why": "<p>Each projector keeps one component and discards the other. In the ordered basis <span class=\"fl-inline\">|+\\rangle,|-\\rangle</span> the two matrices add to the identity.</p><span class=\"fl-display\">\\begin{pmatrix}1&amp;0\\\\0&amp;0\\end{pmatrix}+\\begin{pmatrix}0&amp;0\\\\0&amp;1\\end{pmatrix}=I.</span><p>The complete sum therefore recovers any vector in this two-dimensional space.</p>",
  "other": {
   "A": "<p>The sum of kets alone is not the identity operator.</p>",
   "B": "<p>Distinct orthonormal states have zero overlap.</p>",
   "D": "<p>Equating the basis states destroys the two-dimensional space.</p>"
  }
 },
 "MCQ-02": {
  "answer": "C",
  "page": 3,
  "why": "<p>Prepare spin down along the analyzer axis and test for spin up along that same axis. The up output has probability <span class=\"fl-inline\">|\\langle+|-\\rangle|^2=0</span>. Only a zero complex amplitude has zero squared magnitude, which is the orthogonality condition.</p>",
  "other": {
   "A": "<p>Unit overlap would make the states identical.</p>",
   "B": "<p>A minus sign is a phase, not orthogonality.</p>",
   "D": "<p>A nonzero imaginary overlap also violates orthogonality.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 3,
  "why": "<p>In a common orthonormal basis <span class=\"fl-inline\">\\langle\\chi|\\psi\\rangle=\\sum_i\\chi_i^*\\psi_i</span>. Taking the complex conjugate exchanges the roles of the components and yields <span class=\"fl-inline\">\\langle\\psi|\\chi\\rangle</span>. Both overlaps therefore have the same magnitude even when their phases differ.</p>",
  "other": {
   "B": "<p>A universal minus sign has no basis.</p>",
   "C": "<p>Nonorthogonal transitions need not vanish.</p>",
   "D": "<p>Equality without conjugation fails for complex phases.</p>"
  }
 },
 "MCQ-04": {
  "answer": "D",
  "page": 4,
  "why": "<p>Expand the input in the old basis, <span class=\"fl-inline\">|\\psi\\rangle=\\sum_i C_i|i_S\\rangle</span>. Project onto the new outcome <span class=\"fl-inline\">|j_T\\rangle</span> to get</p><span class=\"fl-display\">C'_j=\\langle j_T|\\psi\\rangle=\\sum_i\\langle j_T|i_S\\rangle C_i.</span><p>The new label indexes a row of the overlap matrix, and the old one indexes a column.</p>",
  "other": {
   "A": "<p>Probabilities cannot retain the phase needed for a basis change.</p>",
   "B": "<p>A path count is not a complex transition amplitude.</p>",
   "C": "<p>Only identical bases have the identity overlap matrix.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 4,
  "why": "<p>A change of basis relabels the same physical preparation and analyzer. For any columns <span class=\"fl-inline\">u,v</span> their overlap transforms to <span class=\"fl-inline\">(Ru)^\\dagger(Rv)=u^\\dagger R^\\dagger Rv</span>. Requiring this to equal <span class=\"fl-inline\">u^\\dagger v</span> for every pair gives <span class=\"fl-inline\">R^\\dagger R=I</span>, including preservation of total probability when <span class=\"fl-inline\">u=v</span>.</p>",
  "other": {
   "A": "<p>Complex components are generally necessary.</p>",
   "C": "<p>Relative phases carry physical information.</p>",
   "D": "<p>Many-to-one collapse is not a reversible basis change.</p>"
  }
 },
 "MCQ-06": {
  "answer": "D",
  "page": 4,
  "why": "<p>The first rotation produces the intermediate column <span class=\"fl-inline\">C'=R_1 C</span>. Substitute that column in the second operation,</p><span class=\"fl-display\">C''=R_2 C'=R_2R_1 C.</span><p>The order follows directly from matrix action on a column. Reversing it generally describes a different sequence of rotations.</p>",
  "other": {
   "A": "<p>Reversing order changes noncommuting rotations.</p>",
   "B": "<p>Sequential linear maps compose by multiplication, not addition.</p>",
   "C": "<p>Squaring entries discards phase and is not matrix composition.</p>"
  }
 },
 "MCQ-07": {
  "answer": "A",
  "page": 5,
  "why": "<p>Every test amplitude acquires the same factor when the entire ket is rephased. For a normalized test <span class=\"fl-inline\">|\\chi\\rangle</span>,</p><span class=\"fl-display\">|\\langle\\chi|e^{i\\delta}\\psi\\rangle|^2</span><span class=\"fl-display\">=|e^{i\\delta}|^2|\\langle\\chi|\\psi\\rangle|^2.</span><p>The prefactor is one. The bra and ket phases also cancel in every expectation value.</p>",
  "other": {
   "B": "<p>If both components are present this changes their relative phase and can alter a transverse spin measurement.</p>",
   "C": "<p>Changing one probability violates normalization unless compensated.</p>",
   "D": "<p>An orthogonal ray predicts different outcomes.</p>"
  }
 },
 "MCQ-08": {
  "answer": "C",
  "page": 5,
  "why": "<p>Let the active unitary be <span class=\"fl-inline\">U</span>. Rotating the state in fixed axes produces <span class=\"fl-inline\">UC</span>. For a basis whose new kets are <span class=\"fl-inline\">U|j\\rangle</span>, the same physical state has components</p><span class=\"fl-display\">C'_j=\\langle j|U^\\dagger|\\psi\\rangle.</span><p>The passive map is <span class=\"fl-inline\">U^\\dagger=U^{-1}</span>. Transforming both state and test consistently as coordinates preserves all predictions.</p>",
  "other": {
   "A": "<p>Angle signs generally reverse.</p>",
   "B": "<p>A passive map changes components while preserving physics.</p>",
   "D": "<p>Closed active spin rotations are unitary.</p>"
  }
 },
 "MCQ-09": {
  "answer": "B",
  "page": 5,
  "why": "<p>In the chapter's passive convention the component of spin projection <span class=\"fl-inline\">m\\hbar</span> acquires the factor <span class=\"fl-inline\">e^{im\\phi}</span>. For <span class=\"fl-inline\">m=+1/2</span>,</p><span class=\"fl-display\">C'_+=e^{i\\phi/2}C_+.</span><p>Its magnitude is unchanged. The other component gets the opposite half-angle phase, giving a relative phase shift of <span class=\"fl-inline\">\\phi</span>.</p>",
  "other": {
   "A": "<p>The full angle describes a different representation.</p>",
   "C": "<p>A pure phase is required because the <i>z</i>-outcome probability stays fixed.</p>",
   "D": "<p>Channel exchange occurs only for suitable rotations about transverse axes.</p>"
  }
 },
 "MCQ-10": {
  "answer": "C",
  "page": 6,
  "why": "<p>Use the continuous spin-half rotation starting from the identity. For any unit axis <span class=\"fl-inline\">\\hat{\\mathbf n}</span> the active rotation is</p><span class=\"fl-display\">U(\\theta)=\\cos(\\theta/2)I</span><span class=\"fl-display\">\\quad-i\\sin(\\theta/2)\\,\\hat{\\mathbf n}\\cdot\\boldsymbol\\sigma.</span><p>At <span class=\"fl-inline\">2\\pi</span> the sine vanishes and the cosine equals <span class=\"fl-inline\">-1</span>, leaving <span class=\"fl-inline\">-I</span>. A second full turn restores <span class=\"fl-inline\">I</span>.</p>",
  "other": {
   "A": "<p>The Bloch vector returns, but the selected continuous spinor representative is <i>-I</i>.</p>",
   "B": "<p>A rotation cannot annihilate a normalized state.</p>",
   "D": "<p>The phase is fixed by continuous composition, not universally <i>i</i>.</p>"
  }
 },
 "MCQ-11": {
  "answer": "D",
  "page": 6,
  "why": "<p>For a spin-half rotation about a fixed axis the two eigenvalues are <span class=\"fl-inline\">e^{\\pm i\\theta/2}</span>. To recover the identity matrix both must be <span class=\"fl-inline\">+1</span>, which requires</p><span class=\"fl-display\">\\theta/2=2\\pi n,\\qquad n\\in\\mathbb Z.</span><p>The smallest positive angle is <span class=\"fl-inline\">4\\pi</span>. At <span class=\"fl-inline\">2\\pi</span> the entire spinor has opposite sign.</p>",
  "other": {
   "A": "<p>A quarter- or half-turn changes direction.</p>",
   "B": "<p>A <i>π</i> rotation is not identity.</p>",
   "C": "<p>At <i>2π</i> only the ray, not the chosen spinor, returns exactly.</p>"
  }
 },
 "MCQ-12": {
  "answer": "B",
  "page": 6,
  "why": "<p>At one balanced output let each unrotated branch contribute amplitude <span class=\"fl-inline\">1/2</span>. The probability starts at <span class=\"fl-inline\">|1/2+1/2|^2=1</span>. A full spin turn on one arm changes it to</p><span class=\"fl-display\">P=|1/2-1/2|^2=0.</span><p>Keeping both branches coherent makes the relative sign visible. Other arm phases must be controlled to isolate it.</p>",
  "other": {
   "A": "<p>Norm is insensitive to global phase.</p>",
   "C": "<p>Directional probabilities return after <i>2π</i>.</p>",
   "D": "<p>Without recombination there is no phase comparison.</p>"
  }
 },
 "MCQ-13": {
  "answer": "D",
  "page": 7,
  "why": "<p>For the passive <span class=\"fl-inline\">y</span> rotation, let <span class=\"fl-inline\">c=\\cos(\\theta/2)</span> and <span class=\"fl-inline\">s=\\sin(\\theta/2)</span>. At <span class=\"fl-inline\">\\theta=\\pi</span> these are zero and one, respectively. Thus</p><span class=\"fl-display\">R_y(\\pi)=\\begin{pmatrix}0&amp;1\\\\-1&amp;0\\end{pmatrix},</span><span class=\"fl-display\">R_y(\\pi)C=(C_-,-C_+)^T.</span><p>The minus sign makes a second such rotation give <span class=\"fl-inline\">-I</span>.</p>",
  "other": {
   "A": "<p>Identity cannot flip the axis.</p>",
   "B": "<p>Unitarity forbids annihilation.</p>",
   "C": "<p>Omitting the relative sign breaks the correct composition law.</p>"
  }
 },
 "MCQ-14": {
  "answer": "D",
  "page": 7,
  "why": "<p>The chapter's passive <span class=\"fl-inline\">y</span> convention has the negative sine in the lower left. At <span class=\"fl-inline\">\\theta=\\pi/2</span> the two half-angle functions equal <span class=\"fl-inline\">1/\\sqrt2</span>, giving</p><span class=\"fl-display\">R_y(\\pi/2)C=\\frac1{\\sqrt2}</span><span class=\"fl-display\">\\quad\\times\\begin{pmatrix}C_++C_-\\\\-C_++C_-\\end{pmatrix}.</span><p>The two output rows have unit norm and zero overlap. Applying this same matrix twice gives the signed half-turn.</p>",
  "other": {
   "A": "<p>The analyzer axis has changed.</p>",
   "B": "<p>Without the factor <span class=\"fl-inline\">1/\\sqrt2</span> the squared norm doubles. The displayed lower row also has the opposite sign from the specified convention.</p>",
   "C": "<p>A common phase alone cannot mix the outcomes.</p>"
  }
 },
 "MCQ-15": {
  "answer": "B",
  "page": 8,
  "why": "<p>The real <span class=\"fl-inline\">y</span>-rotation matrix has <span class=\"fl-inline\">\\cos(\\theta/2)</span> along the diagonal and opposite signed sines off it. Negating the angle flips just the two sine terms, exactly transposing the matrix,</p><span class=\"fl-display\">R_y(-\\theta)=R_y(\\theta)^\\dagger=R_y(\\theta)^{-1}.</span><p>This follows because the rows are orthonormal.</p>",
  "other": {
   "A": "<p>Entrywise squaring is not inversion.</p>",
   "C": "<p>Probability data generally cannot reconstruct phases.</p>",
   "D": "<p>An arbitrary row exchange is a different basis convention.</p>"
  }
 },
 "MCQ-16": {
  "answer": "C",
  "page": 8,
  "why": "<p>With <span class=\"fl-inline\">c=\\cos(\\alpha/2)</span> and <span class=\"fl-inline\">s=\\sin(\\alpha/2)</span> the passive <span class=\"fl-inline\">x</span> matrix is</p><span class=\"fl-display\">R_x=\\begin{pmatrix}c&amp;is\\\\is&amp;c\\end{pmatrix}.</span><p>The columns have overlap <span class=\"fl-inline\">cis-isc=0</span> and squared norms <span class=\"fl-inline\">c^2+s^2=1</span>. The imaginary factor distinguishes this transverse axis from the real <span class=\"fl-inline\">y</span> rotation in the same phase convention.</p>",
  "other": {
   "A": "<p>Probabilities are real absolute squares.</p>",
   "B": "<p>In this matrix the conjugate imaginary terms cancel in the overlap of the columns, preserving orthogonality and normalization.</p>",
   "D": "<p>Deleting selected phases changes later interference.</p>"
  }
 },
 "MCQ-17": {
  "answer": "D",
  "page": 8,
  "why": "<p>A spin-half component has eigenvalue <span class=\"fl-inline\">\\pm\\hbar/2</span>. Exponentiating the rotation generator gives phases <span class=\"fl-inline\">e^{\\mp i\\theta/2}</span> for an active turn through <span class=\"fl-inline\">\\theta</span>. A full turn reverses both signs, while a second restores them. This is the two-to-one map from spinor rotations to ordinary spatial rotations.</p>",
  "other": {
   "A": "<p>It is not an instrumental defect.</p>",
   "B": "<p>No literal classical rotation rate is implied.</p>",
   "C": "<p>Angles are not probabilities.</p>"
  }
 },
 "MCQ-18": {
  "answer": "A",
  "page": 9,
  "why": "<p>The projector onto spin up along <span class=\"fl-inline\">\\hat{\\mathbf a}</span> is <span class=\"fl-inline\">P_+=(I+\\hat{\\mathbf a}\\cdot\\boldsymbol\\sigma)/2</span>. Take its expectation value using <span class=\"fl-inline\">\\mathbf s=\\langle\\boldsymbol\\sigma\\rangle</span>,</p><span class=\"fl-display\">P({+}\\hat{\\mathbf a})=\\frac{1+\\mathbf s\\cdot\\hat{\\mathbf a}}{2}.</span><p>For unit <span class=\"fl-inline\">\\mathbf s</span> the dot product lies between minus one and one, so the result always lies in the probability interval.</p>",
  "other": {
   "B": "<p>A dot product may be negative and is not itself a probability.</p>",
   "C": "<p>The normalization and sign are wrong.</p>",
   "D": "<p>Only perpendicular axes give one half.</p>"
  }
 },
 "MCQ-19": {
  "answer": "A",
  "page": 9,
  "why": "<p>Distribute the azimuthal phase symmetrically between the two entries,</p><span class=\"fl-display\">|\\hat{\\mathbf n},+\\rangle=\\begin{pmatrix}e^{-i\\phi/2}\\cos(\\theta/2)\\\\e^{i\\phi/2}\\sin(\\theta/2)\\end{pmatrix}.</span><p>The squared magnitudes sum to one and their difference is <span class=\"fl-inline\">\\cos\\theta</span>. The product <span class=\"fl-inline\">2C_+^*C_-=\\sin\\theta\\,e^{i\\phi}</span> supplies the two transverse Bloch components.</p>",
  "other": {
   "B": "<p>Full angles give wrong analyzer probabilities.</p>",
   "C": "<p>Each exponential has magnitude one, so this pair has squared norm two and norm <span class=\"fl-inline\">\\sqrt2</span>. Its relative phase also doubles the azimuth.</p>",
   "D": "<p>A fixed pair cannot encode every direction.</p>"
  }
 },
 "MCQ-20": {
  "answer": "B",
  "page": 9,
  "why": "<p>Take the normalized columns <span class=\"fl-inline\">(1,1)^T/\\sqrt2</span> and <span class=\"fl-inline\">(1,-1)^T/\\sqrt2</span>. Their <span class=\"fl-inline\">z</span> counts are identical, yet their inner product is zero. They represent opposite <span class=\"fl-inline\">x</span> directions, so a positive <span class=\"fl-inline\">x</span> test accepts the first and rejects the second.</p>",
  "other": {
   "A": "<p>Tomography needs more than one basis.</p>",
   "C": "<p>Only a common phase is globally irrelevant.</p>",
   "D": "<p>Both can be normalized.</p>"
  }
 },
 "MCQ-21": {
  "answer": "B",
  "page": 10,
  "why": "<p>The Pauli generators have a nonzero commutator proportional to <i>σ<sub>z</sub></i>.</p>",
  "other": {
   "A": "<p>Matrix products are order sensitive.</p>",
   "C": "<p>Each rotation remains normalized.</p>",
   "D": "<p>Both operations are unitary amplitude maps.</p>"
  }
 },
 "MCQ-22": {
  "answer": "A",
  "page": 10,
  "why": "<p>Exponentiating the Pauli generator works because its square is identity.</p>",
  "other": {
   "B": "<p>The full angle and vector dimensions are wrong.</p>",
   "C": "<p>A finite exponential is not exactly first order.</p>",
   "D": "<p>Squaring loses the direction and rotation phase.</p>"
  }
 },
 "MCQ-23": {
  "answer": "A",
  "page": 10,
  "why": "<p>Conjugation of Pauli observables is unchanged when <i>U</i> is replaced by <i>-U</i>.</p>",
  "other": {
   "B": "<p>The cover concerns group elements, not probability count.</p>",
   "C": "<p>Spinors are state-space objects.</p>",
   "D": "<p>The sign is global unless compared with a reference.</p>"
  }
 },
 "MCQ-24": {
  "answer": "D",
  "page": 11,
  "why": "<p>Indistinguishable alternatives to the same final event require amplitude addition.</p>",
  "other": {
   "A": "<p>A path record suppresses their cross term.</p>",
   "B": "<p>Blocking removes rather than coherently includes an alternative.</p>",
   "C": "<p>Completeness relies on coherent resolution when used as an identity operation.</p>"
  }
 },
 "MCQ-25": {
  "answer": "C",
  "page": 11,
  "why": "<p>Bloch-vector length measures purity for a two-level density matrix.</p>",
  "other": {
   "A": "<p>The sphere encodes measurement probabilities, not hidden components.</p>",
   "B": "<p>Global phase is omitted.</p>",
   "D": "<p>Entanglement can make the reduced state mixed and shorten the vector.</p>"
  }
 },
 "MCQ-26": {
  "answer": "C",
  "page": 12,
  "why": "<p>Apply the projectors separately to <span class=\"fl-inline\">|\\psi\\rangle=a|+\\rangle+b|-\\rangle</span>. The first returns <span class=\"fl-inline\">a|+\\rangle</span> and the second <span class=\"fl-inline\">b|-\\rangle</span>. Their sum is the original state, including the relative phase of its two components.</p>",
  "other": {
   "A": "<p>A complete projector sum is the identity, not the zero operator.</p>",
   "B": "<p>Completeness includes both basis projectors.</p>",
   "D": "<p>Identity action preserves normalization rather than multiplying it.</p>"
  }
 },
 "MCQ-27": {
  "answer": "D",
  "page": 12,
  "why": "<p>The state <span class=\"fl-inline\">|+\\rangle</span> has components <span class=\"fl-inline\">(1,0)</span> in its own analyzer basis. Its overlap with itself is</p><span class=\"fl-display\">\\langle+|+\\rangle=1^*1+0^*0=1.</span><p>This is a property of the normalized basis state. An arbitrary input <span class=\"fl-inline\">|\\psi\\rangle</span> instead reaches that analyzer output with probability <span class=\"fl-inline\">|\\langle+|\\psi\\rangle|^2</span>.</p>",
  "other": {
   "A": "<p>A normalized state has unit self-overlap.</p>",
   "B": "<p>Half-integer spin does not make a norm negative.</p>",
   "C": "<p>Self-overlap is fixed at one and is not one component population.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 12,
  "why": "<p>Swapping bra and ket conjugates the overlap. Thus <span class=\"fl-inline\">(i/2)^*=-i/2</span>. Both directions give probability <span class=\"fl-inline\">1/4</span>. The sign change is visible in an interference calculation even though either overlap alone has the same squared magnitude.</p>",
  "other": {
   "A": "<p>The reverse requires complex conjugation.</p>",
   "C": "<p>Probability is the absolute square, not the reverse amplitude.</p>",
   "D": "<p>Reciprocal and conjugate are different operations.</p>"
  }
 },
 "MCQ-29": {
  "answer": "D",
  "page": 13,
  "why": "<p>Multiply <span class=\"fl-inline\">C'=RC</span> from the left by <span class=\"fl-inline\">R^\\dagger</span>. The product <span class=\"fl-inline\">R^\\dagger R</span> is the identity, so <span class=\"fl-inline\">R^\\dagger C'=C</span>. The complex conjugation matters even for a diagonal matrix whose entries are pure phases.</p>",
  "other": {
   "A": "<p>Transpose alone fails for complex entries.</p>",
   "B": "<p>A generic rotation is not self-inverse.</p>",
   "C": "<p>Entrywise reciprocal is not matrix inversion.</p>"
  }
 },
 "MCQ-30": {
  "answer": "A",
  "page": 13,
  "why": "<p>The entries of <span class=\"fl-inline\">R^\\dagger R</span> are inner products of the columns of <span class=\"fl-inline\">R</span>. Ones on the diagonal enforce unit length and zeros off the diagonal enforce orthogonality. Consequently every pair of transformed vectors has the same overlap as before.</p>",
  "other": {
   "B": "<p>The unitary diagonal matrix <span class=\"fl-inline\">\\operatorname{diag}(1,i)</span> squares to <span class=\"fl-inline\">\\operatorname{diag}(1,-1)</span>, so a second application need not undo the first.</p>",
   "C": "<p>Unitary need not mean Hermitian.</p>",
   "D": "<p>A unitary matrix has nonzero determinant of unit modulus.</p>"
  }
 },
 "MCQ-31": {
  "answer": "A",
  "page": 13,
  "why": "<p>Equality on every input column requires <span class=\"fl-inline\">(R_2R_1-R_1R_2)C=0</span> for all <span class=\"fl-inline\">C</span>, hence a vanishing commutator. Rotations about one axis commute because their angles simply add. If only isolated probabilities are compared, an overall sign difference can escape detection.</p>",
  "other": {
   "B": "<p>Unitarity alone does not make two matrices commute.</p>",
   "C": "<p>Perpendicular-axis rotations usually do not commute.</p>",
   "D": "<p>Normalization of one input says nothing about operator commutation.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 14,
  "why": "<p>A reference branch lets the two possible histories contribute <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">e^{i\\delta}b</span> to one event. Their probability is</p><span class=\"fl-display\">|a|^2+|b|^2+2\\operatorname{Re}(a^*be^{i\\delta}).</span><p>Changing the phase on one branch changes the cross term. Rephasing both together would leave it fixed.</p>",
  "other": {
   "A": "<p>A phase on the whole state remains global.</p>",
   "B": "<p>Destroying the reference prevents phase comparison.</p>",
   "D": "<p>Randomization suppresses rather than reveals a stable fringe.</p>"
  }
 },
 "MCQ-33": {
  "answer": "A",
  "page": 14,
  "why": "<p>At the same physical angle the active state rotation is the inverse of the passive coordinate rotation. For the upper component take the reciprocal of its unit-modulus phase,</p><span class=\"fl-display\">(e^{i\\phi/2})^{-1}=e^{-i\\phi/2}.</span><p>Applying the two transformations in succession recovers the initial column.</p>",
  "other": {
   "B": "<p>Using the same sign twice would double the phase of the upper component instead of undoing the change of axes.</p>",
   "C": "<p>Spin one-half uses the half angle.</p>",
   "D": "<p>A rotation factor must retain its unit-modulus phase.</p>"
  }
 },
 "MCQ-34": {
  "answer": "C",
  "page": 15,
  "why": "<p>The active unitary is <span class=\"fl-inline\">U_z=e^{-i\\phi S_z/\\hbar}</span>. Substitute the lower eigenvalue <span class=\"fl-inline\">S_z=-\\hbar/2</span> to obtain</p><span class=\"fl-display\">C'_-=\\exp[-i\\phi(-1/2)]C_-=e^{i\\phi/2}C_-.</span><p>The minus in the generator and the negative eigenvalue cancel.</p>",
  "other": {
   "A": "<p>The negative half-angle is the passive, not active, lower-component phase.</p>",
   "B": "<p>A <i>z</i>-axis rotation changes phase without attenuating a component.</p>",
   "D": "<p>Off-diagonal mixing belongs to transverse-axis rotations.</p>"
  }
 },
 "MCQ-35": {
  "answer": "C",
  "page": 15,
  "why": "<p>A full turn sends the spinor to <span class=\"fl-inline\">-|\\psi\\rangle</span>. Any isolated analyzer then sees</p><span class=\"fl-display\">|\\langle\\chi|(-\\psi)\\rangle|^2=|\\langle\\chi|\\psi\\rangle|^2.</span><p>Both outcomes have the original probabilities. If just one arm of a coherent interferometer receives the rotation, the same minus sign becomes relative to the unrotated arm.</p>",
  "other": {
   "A": "<p>Probabilities cannot be negative.</p>",
   "B": "<p>A <i>2π</i> rotation returns every analyzer direction.</p>",
   "D": "<p>A unitary never annihilates a normalized state.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 15,
  "why": "<p>Build the density matrix after the turn. With <span class=\"fl-inline\">|\\psi'\\rangle=-|\\psi\\rangle</span>,</p><span class=\"fl-display\">\\rho'=(-|\\psi\\rangle)(-\\langle\\psi|)=\\rho.</span><p>Every analyzer probability <span class=\"fl-inline\">\\operatorname{Tr}(\\rho P)</span> and every component of the Bloch vector <span class=\"fl-inline\">\\operatorname{Tr}(\\rho\\boldsymbol\\sigma)</span> is therefore unchanged.</p>",
  "other": {
   "A": "<p>The continuous spinor returns only up to a minus sign.</p>",
   "C": "<p>Observable directions already return after <i>2π</i>.</p>",
   "D": "<p>The returned Bloch vector is a physical expectation, not a random phase.</p>"
  }
 },
 "MCQ-37": {
  "answer": "B",
  "page": 16,
  "why": "<p>If one branch acquires a minus sign, a balanced output changes from the plus to the minus interference law,</p><span class=\"fl-display\">\\left|\\frac{1\\pm e^{i\\delta}}2\\right|^2=\\frac{1\\pm\\cos\\delta}{2}.</span><p>Since <span class=\"fl-inline\">-\\cos\\delta=\\cos(\\delta+\\pi)</span>, the peaks shift by half a fringe period and the ideal contrast stays unchanged.</p>",
  "other": {
   "A": "<p>A controlled minus sign is a relative <i>π</i> phase.</p>",
   "C": "<p>A minus sign corresponds to <i>π</i>, not <i>π/2</i>.</p>",
   "D": "<p>Ideal coherent evolution shifts the fringe rather than erasing it.</p>"
  }
 },
 "MCQ-38": {
  "answer": "D",
  "page": 16,
  "why": "<p>Apply the signed exchange of components twice. The first step takes <span class=\"fl-inline\">(C_+,C_-)</span> to <span class=\"fl-inline\">(C_-,-C_+)</span>. Repeating on those new entries gives</p><span class=\"fl-display\">(C'_-, -C'_+)=(-C_+,-C_-).</span><p>Both signs reverse together, so the norm is preserved and every single-arm probability returns.</p>",
  "other": {
   "A": "<p>Two standard <i>y</i> half turns give <i>-I</i>.</p>",
   "B": "<p>This is the result of the first half-turn. The second uses the already transformed components as its input.</p>",
   "C": "<p>Unitarity preserves a nonzero norm.</p>"
  }
 },
 "MCQ-39": {
  "answer": "B",
  "page": 17,
  "why": "<p>For a <span class=\"fl-inline\">+z</span> input the initial column is <span class=\"fl-inline\">(1,0)^T</span>. The positive row of the <span class=\"fl-inline\">90^\\circ</span> analyzer is <span class=\"fl-inline\">(1,1)/\\sqrt2</span>, so</p><span class=\"fl-display\">\\langle{+}x|{+}z\\rangle=\\frac1{\\sqrt2},</span><span class=\"fl-display\">P({+}x\\mid{+}z)=\\left|\\frac1{\\sqrt2}\\right|^2=\\frac12.</span><p>The negative output takes the remaining half. Perpendicular spatial axes do not imply orthogonal positive-spin kets.</p>",
  "other": {
   "A": "<p>A perpendicular analyzer does not retain certainty.</p>",
   "C": "<p>Perpendicular spin outcomes are equiprobable.</p>",
   "D": "<p>The absolute square of <i>1/√(2)</i> is <i>1/2</i>.</p>"
  }
 },
 "MCQ-40": {
  "answer": "D",
  "page": 17,
  "why": "<p>Write <span class=\"fl-inline\">s=\\sin(\\theta/2)</span> and <span class=\"fl-inline\">c=\\cos(\\theta/2)</span>. In the product of the two matrices the diagonal entries are <span class=\"fl-inline\">c^2+s^2</span> and the off-diagonal entries cancel,</p><span class=\"fl-display\">R_y(-\\theta)R_y(\\theta)=\\begin{pmatrix}1&amp;0\\\\0&amp;1\\end{pmatrix}.</span><p>These rotations undo one another. Two half-turns with the <b>same</b> sign would instead produce a full turn.</p>",
  "other": {
   "A": "<p>A rotation followed by its inverse gives <i>I</i>, with no unavoidable sign.</p>",
   "B": "<p>The angles are opposite and cancel.</p>",
   "C": "<p>The product cannot be one fixed Pauli matrix for every angle.</p>"
  }
 },
 "MCQ-41": {
  "answer": "C",
  "page": 17,
  "why": "<p>Cosine is even and sine is odd. Reversing the angle sends the common off-diagonal entry <span class=\"fl-inline\">i\\sin(\\alpha/2)</span> to <span class=\"fl-inline\">-i\\sin(\\alpha/2)</span>, giving</p><span class=\"fl-display\">R_x(-\\alpha)=R_x(\\alpha)^\\dagger.</span><p>Thus angle reversal preserves all entry magnitudes and yields the inverse unitary, as expected.</p>",
  "other": {
   "A": "<p>Odd sine terms reverse under angle reversal.</p>",
   "B": "<p>They are required for the inverse rotation.</p>",
   "D": "<p>Angle reversal changes sign, not magnitude.</p>"
  }
 },
 "MCQ-42": {
  "answer": "B",
  "page": 18,
  "why": "<p>A spatial rotation acts on the spin-vector operator by conjugation. The two minus signs in <span class=\"fl-inline\">(-U)\\sigma_j(-U)^\\dagger</span> cancel, so <span class=\"fl-inline\">U</span> and <span class=\"fl-inline\">-U</span> act identically. Any further common factor <span class=\"fl-inline\">e^{i\\gamma}</span> must obey <span class=\"fl-inline\">e^{2i\\gamma}=1</span> to keep determinant one. Only the two signs qualify.</p>",
  "other": {
   "A": "<p>The covering is two-to-one.</p>",
   "C": "<p>No fourfold ambiguity occurs.</p>",
   "D": "<p>Only a common sign, not arbitrary relative phases, is identified.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 18,
  "why": "<p>For a normalized axis and its opposite, <span class=\"fl-inline\">\\mathbf s\\cdot\\hat{\\mathbf a}=-|\\hat{\\mathbf a}|^2=-1</span>. Inserting the value gives</p><span class=\"fl-display\">P({+}\\hat{\\mathbf a})=\\frac{1-1}{2}=0.</span><p>The complementary negative channel has probability one, as expected for a state prepared opposite to the positive analyzer axis.</p>",
  "other": {
   "B": "<p>Antiparallel pure-state analyzers never give the positive outcome.</p>",
   "C": "<p>One half occurs for perpendicular axes.</p>",
   "D": "<p>A probability cannot be negative.</p>"
  }
 },
 "MCQ-44": {
  "answer": "D",
  "page": 18,
  "why": "<p>The spin-up state at polar angle <span class=\"fl-inline\">\\theta</span> has positive <span class=\"fl-inline\">z</span> amplitude <span class=\"fl-inline\">e^{-i\\phi/2}\\cos(\\theta/2)</span> in the symmetric convention. Its squared magnitude is</p><span class=\"fl-display\">P({+}z)=\\cos^2(\\theta/2)=\\frac{1+\\cos\\theta}{2}.</span><p>The azimuthal factor cancels. At <span class=\"fl-inline\">\\theta=\\pi</span> the probability vanishes.</p>",
  "other": {
   "A": "<p>The full-angle cosine gives the difference <span class=\"fl-inline\">P({+}z)-P({-}z)</span>. It can be negative and is not the positive-channel probability.</p>",
   "B": "<p>This is the <i>-z</i> probability.</p>",
   "C": "<p>Azimuth changes relative phase, not <i>z</i>-population.</p>"
  }
 },
 "MCQ-45": {
  "answer": "A",
  "page": 19,
  "why": "<p>The <span class=\"fl-inline\">z</span> measurement determines <span class=\"fl-inline\">|C_+|^2</span> and <span class=\"fl-inline\">|C_-|^2</span>. The transverse tests also measure interference,</p><span class=\"fl-display\">P({+}x)=\\tfrac12+\\operatorname{Re}(C_+^*C_-),</span><span class=\"fl-display\">P({+}y)=\\tfrac12+\\operatorname{Im}(C_+^*C_-).</span><p>Together they determine the complex cross term and distinguish different relative phases when both components are nonzero.</p>",
  "other": {
   "B": "<p>The repeated histogram contains the same incomplete information.</p>",
   "C": "<p>Both states already have norm one.</p>",
   "D": "<p>Global phase is not an observable.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 19,
  "why": "<p>Functions of the same generator commute.</p>",
  "other": {
   "B": "<p>Finite rotations inherit the noncommutation of their generators.</p>",
   "C": "<p>Perpendicular generators have a nonzero commutator.</p>",
   "D": "<p>Same-axis rotations commute for arbitrary angles.</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 19,
  "why": "<p>Cosine is one and sine is zero.</p>",
  "other": {
   "A": "<p>Minus identity occurs at <i>2π</i>, not zero angle.</p>",
   "C": "<p>This is the <i>π</i>-rotation unitary.</p>",
   "D": "<p>At zero angle the exponential is the identity.</p>"
  }
 },
 "MCQ-48": {
  "answer": "A",
  "page": 20,
  "why": "<p>The <i>SO(3)</i> orientation has returned to identity after <i>2π</i>, while its continuous <i>SU(2)</i> lift ends at minus identity.</p>",
  "other": {
   "B": "<p>Both groups have returned to identity after <i>4π</i>.</p>",
   "C": "<p>Both form continuous quarter turns.</p>",
   "D": "<p>Both identity elements agree at zero angle.</p>"
  }
 },
 "MCQ-49": {
  "answer": "C",
  "page": 20,
  "why": "<p>Entanglement with the record removes observable interference in the reduced system.</p>",
  "other": {
   "A": "<p>A distinguishable record removes the open-basis identity operation.</p>",
   "B": "<p>Physical entanglement matters whether or not anyone reads the record.</p>",
   "D": "<p>Record overlap cannot create more contrast than perfect coherence.</p>"
  }
 },
 "MCQ-50": {
  "answer": "B",
  "page": 21,
  "why": "<p>All spin directions then have equal probabilities.</p>",
  "other": {
   "A": "<p>The north pole is pure.</p>",
   "C": "<p>Equatorial points are also pure surface states.</p>",
   "D": "<p>Every physical one-qubit state lies on or inside the sphere.</p>"
  }
 },
 "FRQ-01": {
  "page": 21,
  "why": "<p><b>(a)</b> Define <i>C<sub>i</sub>=</i>⟨ <i>i<sub>S</sub>|ψ</i>⟩, <i>C'<sub>j</sub>=</i>⟨ <i>j<sub>T</sub>|ψ</i>⟩, and the analyzer outcomes <i>j=±</i>. State that both bases are orthonormal and complete. The component labels are coordinates in declared bases, not extra physical properties carried simultaneously by the spin.</p><p><b>(b)</b> Insert <i>Σ<sub>i</sub>|i<sub>S</sub></i>⟩⟨ <i>i<sub>S</sub>|=I</i> to obtain <i>C'<sub>j</sub>=Σ<sub>i</sub></i>⟨ <i>j<sub>T</sub>|i<sub>S</sub></i>⟩ <i>C<sub>i</sub></i>. Identify <i>R<sub>ji</sub></i> with the overlap amplitude. Inserting <i>I=Σ<sub>i</sub>|i<sub>S</sub></i>⟩⟨ <i>i<sub>S</sub>|</i> between ⟨ <i>j<sub>T</sub>|</i> and <i>|ψ</i>⟩ is the entire amplitude-level derivation.</p><p><b>(c)</b> Use orthonormality to show <i>R</i><sup>†</sup> <i>R=I</i>, so <i>Σ<sub>j</sub>|C'<sub>j</sub>|<sup>2</sup>=Σ<sub>i</sub>|C<sub>i</sub>|<sup>2</sup>=1</i>. The detector frequencies test these squared magnitudes. Explicitly, <i>Σ<sub>j</sub>R<sub>ji</sub><sup>*</sup>R<sub>jk</sub>=δ<sub>ik</sub></i>, so <i>C'</i><sup>†</sup> <i>C'=C</i><sup>†</sup> <i>R</i><sup>†</sup> <i>RC=C</i><sup>†</sup> <i>C</i>.</p><p><b>(d)</b> Rephase one basis ket and show that its coordinate and overlap phases compensate in every closed amplitude. If <i>|i<sub>S</sub></i>⟩<i>→ </i><span class=\"fl-inline\">e^{i\\chi_i}</span><i>|i<sub>S</sub></i>⟩, then <i>C<sub>i</sub>→ </i><span class=\"fl-inline\">e^{-i\\chi_i}</span><i>C<sub>i</sub></i> and <i>R<sub>ji</sub>→ </i><span class=\"fl-inline\">e^{i\\chi_i}</span><i>R<sub>ji</sub></i>, leaving each product unchanged.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and conventions of Completeness and a basis transform; 1 point for the requested definitions; 1 point for the explicit result: Define <i>C<sub>i</sub>=</i>⟨ <i>i<sub>S</sub>|ψ</i>⟩, <i>C'<sub>j</sub>=</i>⟨ <i>j<sub>T</sub>|ψ</i>⟩, and the analyzer outcomes <i>j=±</i>. State that both bases are orthonormal and complete. The component labels are coordinates in declared bases, not extra physical properties carried simultaneously by the spin.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting identity or matrix; 1 point for intermediate algebra specific to Completeness and a basis transform; 1 point for the derived result: Insert <i>Σ<sub>i</sub>|i<sub>S</sub></i>⟩⟨ <i>i<sub>S</sub>|=I</i> to obtain <i>C'<sub>j</sub>=Σ<sub>i</sub></i>⟨ <i>j<sub>T</sub>|i<sub>S</sub></i>⟩ <i>C<sub>i</sub></i>. Identify <i>R<sub>ji</sub></i> with the overlap amplitude. Inserting <i>I=Σ<sub>i</sub>|i<sub>S</sub></i>⟩⟨ <i>i<sub>S</sub>|</i> between ⟨ <i>j<sub>T</sub>|</i> and <i>|ψ</i>⟩ is the entire amplitude-level derivation.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for normalization, unitarity, or limiting checks; 1 point for the interpretation: Use orthonormality to show <i>R</i><sup>†</sup> <i>R=I</i>, so <i>Σ<sub>j</sub>|C'<sub>j</sub>|<sup>2</sup>=Σ<sub>i</sub>|C<sub>i</sub>|<sup>2</sup>=1</i>. The detector frequencies test these squared magnitudes. Explicitly, <i>Σ<sub>j</sub>R<sub>ji</sub><sup>*</sup>R<sub>jk</sub>=δ<sub>ik</sub></i>, so <i>C'</i><sup>†</sup> <i>C'=C</i><sup>†</sup> <i>R</i><sup>†</sup> <i>RC=C</i><sup>†</sup> <i>C</i>.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for its observable consequence; 1 point for the stated limitation or diagnostic: Rephase one basis ket and show that its coordinate and overlap phases compensate in every closed amplitude. If <i>|i<sub>S</sub></i>⟩<i>→ </i><span class=\"fl-inline\">e^{i\\chi_i}</span><i>|i<sub>S</sub></i>⟩, then <i>C<sub>i</sub>→ </i><span class=\"fl-inline\">e^{-i\\chi_i}</span><i>C<sub>i</sub></i> and <i>R<sub>ji</sub>→ </i><span class=\"fl-inline\">e^{i\\chi_i}</span><i>R<sub>ji</sub></i>, leaving each product unchanged.</li></ul><h4>Acceptable alternatives</h4><p>Bra-ket insertion or explicit two-by-two component algebra is acceptable if unitarity is derived. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not transform probabilities instead of amplitudes or omit the conjugation in the unitarity check. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-02": {
  "page": 22,
  "why": "<p><b>(a)</b> Use the ordered complex inner product; distinguish a bra from a ket and state the measured transition probabilities. The ordered amplitude ⟨<i>χ|ψ</i>⟩ and its reverse need not be numerically equal, though their absolute squares are equal.</p><p><b>(b)</b> Writing <i>|χ</i>⟩<i>=Σ<sub>i</sub> c<sub>i</sub>|i</i>⟩ and <i>|ψ</i>⟩<i>=Σ<sub>i</sub> d<sub>i</sub>|i</i>⟩ gives ⟨<i>χ|ψ</i>⟩<i>=Σ<sub>i</sub> c<sub>i</sub><sup>*</sup>d<sub>i</sub></i>. Conjugation gives <i>Σ<sub>i</sub> d<sub>i</sub><sup>*</sup>c<sub>i</sub>=</i>⟨<i>ψ|χ</i>⟩. Conjugating <i>Σ<sub>i</sub> c<sub>i</sub><sup>*</sup>d<sub>i</sub></i> reverses every factor and gives <i>Σ<sub>i</sub> d<sub>i</sub><sup>*</sup>c<sub>i</sub></i>, which is precisely the reverse inner product.</p><p><b>(c)</b> The reverse amplitudes have equal modulus. In a two-route network <i>A=A<sub>1</sub>+A<sub>2</sub></i>, the observable is <i>P=|A<sub>1</sub>|<sup>2</sup>+|A<sub>2</sub>|<sup>2</sup>+2 Re(A<sub>1</sub><sup>*</sup>A<sub>2</sub>)</i>; ordered phases therefore enter the cross term even though a single reciprocal probability is unchanged. The cross term <i>2Re(A<sub>1</sub><sup>*</sup>A<sub>2</sub>)</i> shows why phase information lost from a single reciprocal probability can reappear in a coherent network.</p><p><b>(d)</b> Under <i>|χ</i>⟩<i>→ e<sup>iα</sup>|χ</i>⟩ and <i>|ψ</i>⟩<i>→ e<sup>iβ</sup>|ψ</i>⟩, the overlap gains <i>e<sup>i(β-α)</sup></i>, while its modulus and any closed network with compensating endpoints are invariant. Endpoint rephasings multiply the open amplitude by <i>e<sup>i(β-α)</sup></i>, while every closed probability loses that common factor.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and conventions of Conjugate symmetry and inner products; 1 point for the requested definitions; 1 point for the explicit result: Use the ordered complex inner product; distinguish a bra from a ket and state the measured transition probabilities. The ordered amplitude ⟨<i>χ|ψ</i>⟩ and its reverse need not be numerically equal, though their absolute squares are equal.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting identity or matrix; 1 point for intermediate algebra specific to Conjugate symmetry and inner products; 1 point for the derived result: Writing <i>|χ</i>⟩<i>=Σ<sub>i</sub> c<sub>i</sub>|i</i>⟩ and <i>|ψ</i>⟩<i>=Σ<sub>i</sub> d<sub>i</sub>|i</i>⟩ gives ⟨<i>χ|ψ</i>⟩<i>=Σ<sub>i</sub> c<sub>i</sub><sup>*</sup>d<sub>i</sub></i>. Conjugation gives <i>Σ<sub>i</sub> d<sub>i</sub><sup>*</sup>c<sub>i</sub>=</i>⟨<i>ψ|χ</i>⟩. Conjugating <i>Σ<sub>i</sub> c<sub>i</sub><sup>*</sup>d<sub>i</sub></i> reverses every factor and gives <i>Σ<sub>i</sub> d<sub>i</sub><sup>*</sup>c<sub>i</sub></i>, which is precisely the reverse inner product.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for normalization, unitarity, or limiting checks; 1 point for the interpretation: The reverse amplitudes have equal modulus. In a two-route network <i>A=A<sub>1</sub>+A<sub>2</sub></i>, the observable is <i>P=|A<sub>1</sub>|<sup>2</sup>+|A<sub>2</sub>|<sup>2</sup>+2 Re(A<sub>1</sub><sup>*</sup>A<sub>2</sub>)</i>; ordered phases therefore enter the cross term even though a single reciprocal probability is unchanged. The cross term <i>2Re(A<sub>1</sub><sup>*</sup>A<sub>2</sub>)</i> shows why phase information lost from a single reciprocal probability can reappear in a coherent network.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for its observable consequence; 1 point for the stated limitation or diagnostic: Under <i>|χ</i>⟩<i>→ e<sup>iα</sup>|χ</i>⟩ and <i>|ψ</i>⟩<i>→ e<sup>iβ</sup>|ψ</i>⟩, the overlap gains <i>e<sup>i(β-α)</sup></i>, while its modulus and any closed network with compensating endpoints are invariant. Endpoint rephasings multiply the open amplitude by <i>e<sup>i(β-α)</sup></i>, while every closed probability loses that common factor.</li></ul><h4>Acceptable alternatives</h4><p>Component-sum or abstract inner-product axioms are acceptable if ordered phases and the cross term are shown. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not assert that reciprocal complex amplitudes are equal without conjugation. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-03": {
  "page": 23,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">C</span> be the column of overlaps of a fixed physical state with the input spin basis. With <span class=\"fl-inline\">R_1</span> mapping components into the intermediate frame and <span class=\"fl-inline\">R_2</span> into the final frame, <span class=\"fl-inline\">C'=R_1C</span> and <span class=\"fl-inline\">C''=R_2C'</span>. Neither step records a spin outcome or removes a component.</p><p><b>(b)</b> Substitution gives <span class=\"fl-inline\">C''=R_2R_1C</span>. The first matrix to act is on the right. Because each maps between orthonormal bases,</p><span class=\"fl-display\">(R_2R_1)^\\dagger(R_2R_1)=R_1^\\dagger R_2^\\dagger R_2R_1=I.</span><p>The adjoint reverses the product order, allowing the inner pair to cancel first.</p><p><b>(c)</b> Return to the original basis by undoing the last rotation first. Thus</p><span class=\"fl-display\">(R_2R_1)^{-1}=R_1^\\dagger R_2^\\dagger.</span><p>The norm is <span class=\"fl-inline\">C''^\\dagger C''=C^\\dagger C=1</span>. Each choice of a complete analyzer has total probability one, although its two individual port probabilities can differ.</p><p><b>(d)</b> Use <span class=\"fl-inline\">C=(1,1)^T/\\sqrt2</span>, <span class=\"fl-inline\">R_z=\\operatorname{diag}(e^{i\\pi/4},e^{-i\\pi/4})</span> and</p><span class=\"fl-display\">R_y=\\frac1{\\sqrt2}\\begin{pmatrix}1&amp;1\\\\-1&amp;1\\end{pmatrix}.</span><p>The first component of <span class=\"fl-inline\">R_yR_zC</span> is <span class=\"fl-inline\">\\cos(\\pi/4)</span>, so the final plus-port probability is <span class=\"fl-inline\">1/2</span>. In reverse order <span class=\"fl-inline\">R_yC=(1,0)^T</span> and <span class=\"fl-inline\">R_z</span> changes only its phase, giving probability one. The physical analyzer axes differ. Merely transforming the state and the same fixed detector into another coordinate basis leaves every probability unchanged.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the passive convention. Label the two component changes. Exclude an intermediate projection.</li><li><b>Part (b), 3 points.</b> Form the ordered product. Reverse order under adjoint. Reduce the two unitary pairs.</li><li><b>Part (c), 3 points.</b> Undo the last rotation first. Write the complete inverse. Prove norm preservation.</li><li><b>Part (d), 3 points.</b> Use two consistently signed quarter-turns. Compute both final plus probabilities. Distinguish analyzer reorientation from a coordinate description.</li></ul><h4>Alternative approach</h4><p>An active-rotation convention is equivalent with the corresponding inverse rotations. A three-dimensional rotation of the analyzer axes also gives the two probabilities from their projections onto the prepared spin direction.</p><h4>Common errors</h4><p>Individual matrix entries depend on the basis. A changed prediction requires a physically different analyzer or preparation, and reversing two rotations is generally different from inverting their product.</p>"
 },
 "FRQ-04": {
  "page": 24,
  "why": "<p><b>(a)</b> State the chapter's passive convention and identify the active unitary as its inverse. A passive rotation changes the coordinate axes of a fixed state; an active rotation changes the state while the laboratory axes remain fixed.</p><p><b>(b)</b> For the passive map derive <i>C'<sub>+</sub>=e<sup>iφ/2</sup>C<sub>+</sub></i>, <i>C'<sub>-</sub>=e<sup>−iφ/2</sup>C<sub>-</sub></i>. For the active map reverse the exponent signs. Thus <i>R<sub>z</sub><sup>passive</sup>(φ)=diag(e<sup>iφ/2</sup>,e<sup>−iφ/2</sup>)</i> and <i>U<sub>z</sub><sup>active</sup>(φ)=R<sub>z</sub></i><sup>†</sup>.</p><p><b>(c)</b> For <i>+x=(1,1)<sup>T</sup>/√(2)</i> at <i>φ=π/2</i>, the passive column is <i>C<sub>p</sub>=(e<sup>iπ/4</sup>,e<sup>−iπ/4</sup>)<sup>T</sup>/√(2)</i>, while the active column in fixed axes is <i>C<sub>a</sub>=(e<sup>−iπ/4</sup>,e<sup>iπ/4</sup>)<sup>T</sup>/√(2)=|+y</i>⟩ up to global phase. Hence the active state gives <i>P(+y)=1</i> and <i>P(-y)=0</i>. The equivalent passive analyzer translation follows from ⟨ <i>+y|U<sub>z</sub>|+x</i>⟩<i>=</i>⟨ <i>R<sub>z</sub>(+y)|+x</i>⟩; <i>R<sub>z</sub>|+y</i>⟩ is <i>+x</i> up to common phase, so the same probabilities result. The two columns refer to different choices of what was rotated. Comparing one laboratory event therefore requires the analyzer translation ⟨ <i>a|U<sub>z</sub>|ψ</i>⟩<i>=</i>⟨ <i>R<sub>z</sub> a|ψ</i>⟩; comparing their bare component ratios without this translation is not a physical disagreement.</p><p><b>(d)</b> Use the two explicit columns to show that pairing <i>C<sub>p</sub></i> with a fixed active <i>+y</i> analyzer instead of translating the analyzer reverses the inferred transverse direction. Using passive component phases with active analyzer angles doubles or reverses the intended relative rotation, producing the wrong transverse sign.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and conventions of Passive versus active z rotations; 1 point for the requested definitions; 1 point for the explicit result: State the chapter's passive convention and identify the active unitary as its inverse. A passive rotation changes the coordinate axes of a fixed state; an active rotation changes the state while the laboratory axes remain fixed.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting identity or matrix; 1 point for intermediate algebra specific to Passive versus active z rotations; 1 point for the derived result: For the passive map derive <i>C'<sub>+</sub>=e<sup>iφ/2</sup>C<sub>+</sub></i>, <i>C'<sub>-</sub>=e<sup>−iφ/2</sup>C<sub>-</sub></i>. For the active map reverse the exponent signs. Thus <i>R<sub>z</sub><sup>passive</sup>(φ)=diag(e<sup>iφ/2</sup>,e<sup>−iφ/2</sup>)</i> and <i>U<sub>z</sub><sup>active</sup>(φ)=R<sub>z</sub></i><sup>†</sup>.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for normalization, unitarity, or limiting checks; 1 point for the interpretation: For <i>+x=(1,1)<sup>T</sup>/√(2)</i> at <i>φ=π/2</i>, the passive column is <i>C<sub>p</sub>=(e<sup>iπ/4</sup>,e<sup>−iπ/4</sup>)<sup>T</sup>/√(2)</i>, while the active column in fixed axes is <i>C<sub>a</sub>=(e<sup>−iπ/4</sup>,e<sup>iπ/4</sup>)<sup>T</sup>/√(2)=|+y</i>⟩ up to global phase. Hence the active state gives <i>P(+y)=1</i> and <i>P(-y)=0</i>. The equivalent passive analyzer translation follows from ⟨ <i>+y|U<sub>z</sub>|+x</i>⟩<i>=</i>⟨ <i>R<sub>z</sub>(+y)|+x</i>⟩; <i>R<sub>z</sub>|+y</i>⟩ is <i>+x</i> up to common phase, so the same probabilities result. The two columns refer to different choices of what was rotated. Comparing one laboratory event therefore requires the analyzer translation ⟨ <i>a|U<sub>z</sub>|ψ</i>⟩<i>=</i>⟨ <i>R<sub>z</sub> a|ψ</i>⟩; comparing their bare component ratios without this translation is not a physical disagreement.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for its observable consequence; 1 point for the stated limitation or diagnostic: Use the two explicit columns to show that pairing <i>C<sub>p</sub></i> with a fixed active <i>+y</i> analyzer instead of translating the analyzer reverses the inferred transverse direction. Using passive component phases with active analyzer angles doubles or reverses the intended relative rotation, producing the wrong transverse sign.</li></ul><h4>Acceptable alternatives</h4><p>Either convention may be used if every angle sign and analyzer orientation is translated consistently. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not mix passive component phases with active analyzer geometry. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-05": {
  "page": 25,
  "why": "<p><b>(a)</b> Let the phases be <i>e<sup>imφ</sup></i> and <i>e<sup>−imφ</sup></i>, and state the composition and transverse-isotropy requirements. Unchanged <i>z</i>-channel probabilities allow only diagonal unit-modulus factors, and determinant-one standardization makes them reciprocal.</p><p><b>(b)</b> For <i>+x=(1,1)<sup>T</sup>/√(2)</i>, the transformed ratio is <i>C'<sub>-</sub>/C'<sub>+</sub>=e<sup>−2imφ</sup></i>. In axes passively rotated by <i>φ</i>, the same laboratory <i>+x</i> direction has azimuth <i>-φ</i>, so its spinor ratio must be <i>e<sup>−iφ</sup></i>. Equality for every continuous <i>φ</i> gives <i>2m=1</i>, hence <i>m=1/2</i>. Using a component ratio removes any common phase, so this comparison fixes the representation coefficient rather than a gauge choice. The opposite sign would describe the oppositely directed passive rotation.</p><p><b>(c)</b> The resulting <i>2π</i> matrix is <i>-I</i>, which preserves every isolated probability, while <i>4π</i> gives <i>I</i>. At <i>2π</i>, both factors are <i>-1</i>; at <i>4π</i>, both return to <i>+1</i>, while all ray probabilities already return after <i>2π</i>.</p><p><b>(d)</b> Try <i>m=1</i>: the ratio becomes <i>e<sup>−2iφ</sup></i>, so a <i>π</i> frame turn would already return the transverse ray, contradicting the analyzer geometry. Full-angle phases would rotate the Bloch azimuth twice as fast and make a physical <i>π</i> rotation return the transverse ray incorrectly.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and conventions of Deriving the z half angle; 1 point for the requested definitions; 1 point for the explicit result: Let the phases be <i>e<sup>imφ</sup></i> and <i>e<sup>−imφ</sup></i>, and state the composition and transverse-isotropy requirements. Unchanged <i>z</i>-channel probabilities allow only diagonal unit-modulus factors, and determinant-one standardization makes them reciprocal.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting identity or matrix; 1 point for intermediate algebra specific to Deriving the z half angle; 1 point for the derived result: For <i>+x=(1,1)<sup>T</sup>/√(2)</i>, the transformed ratio is <i>C'<sub>-</sub>/C'<sub>+</sub>=e<sup>−2imφ</sup></i>. In axes passively rotated by <i>φ</i>, the same laboratory <i>+x</i> direction has azimuth <i>-φ</i>, so its spinor ratio must be <i>e<sup>−iφ</sup></i>. Equality for every continuous <i>φ</i> gives <i>2m=1</i>, hence <i>m=1/2</i>. Using a component ratio removes any common phase, so this comparison fixes the representation coefficient rather than a gauge choice. The opposite sign would describe the oppositely directed passive rotation.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for normalization, unitarity, or limiting checks; 1 point for the interpretation: The resulting <i>2π</i> matrix is <i>-I</i>, which preserves every isolated probability, while <i>4π</i> gives <i>I</i>. At <i>2π</i>, both factors are <i>-1</i>; at <i>4π</i>, both return to <i>+1</i>, while all ray probabilities already return after <i>2π</i>.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for its observable consequence; 1 point for the stated limitation or diagnostic: Try <i>m=1</i>: the ratio becomes <i>e<sup>−2iφ</sup></i>, so a <i>π</i> frame turn would already return the transverse ray, contradicting the analyzer geometry. Full-angle phases would rotate the Bloch azimuth twice as fast and make a physical <i>π</i> rotation return the transverse ray incorrectly.</li></ul><h4>Acceptable alternatives</h4><p>A group-composition or transverse-spin eigenstate derivation is acceptable if the <i>2π</i> and <i>4π</i> endpoints follow. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not replace the spinor half angle by the ordinary vector angle. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-06": {
  "page": 27,
  "why": "<p><b>(a)</b> Name the path and spin degrees of freedom, maintain coherence, and identify recombined detector ports as the observable. The pulse area and magnetic moment must be calibrated so the controlled arm implements the spin unitary <i>-I</i>, while ordinary path and dynamical phases are either matched or scanned.</p><p><b>(b)</b> The controlled physical spin rotation multiplies only the second path amplitude by <i>-1=e<sup>iπ</sup></i>. With equal path magnitudes and adjustable reference phase <i>δ</i>, the two output-port amplitudes are proportional to <i>1-e<sup>iδ</sup></i> and <i>1+e<sup>iδ</sup></i>, up to beam-splitter convention. The joint state changes from <i>(|r</i>⟩<i>+|s</i>⟩<i>)|χ</i>⟩<i>/√(2)</i> to <i>(|r</i>⟩<i>-|s</i>⟩<i>)|χ</i>⟩<i>/√(2)</i>.</p><p><b>(c)</b> The normalized port probabilities are <i>P<sub>1</sub>=[1-cosδ]/2</i> and <i>P<sub>2</sub>=[1+cosδ]/2</i>, interchanged relative to the no-spin-rotation case. Either arm alone retains unchanged directional spin probabilities. A balanced recombiner converts the relative <i>π</i> phase into complementary probabilities <i>[1-/+cosδ]/2</i>, providing an observable port swap.</p><p><b>(d)</b> An orthogonal path record deletes the cross term, leaving one half at each balanced output and no sensitivity to the spinor sign. Orthogonal record states set their overlap to zero, delete the interference term, and leave <i>1/2,1/2</i> independently of the spinor sign.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and conventions of Two-pi interferometry; 1 point for the requested definitions; 1 point for the explicit result: Name the path and spin degrees of freedom, maintain coherence, and identify recombined detector ports as the observable. The pulse area and magnetic moment must be calibrated so the controlled arm implements the spin unitary <i>-I</i>, while ordinary path and dynamical phases are either matched or scanned.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting identity or matrix; 1 point for intermediate algebra specific to Two-pi interferometry; 1 point for the derived result: The controlled physical spin rotation multiplies only the second path amplitude by <i>-1=e<sup>iπ</sup></i>. With equal path magnitudes and adjustable reference phase <i>δ</i>, the two output-port amplitudes are proportional to <i>1-e<sup>iδ</sup></i> and <i>1+e<sup>iδ</sup></i>, up to beam-splitter convention. The joint state changes from <i>(|r</i>⟩<i>+|s</i>⟩<i>)|χ</i>⟩<i>/√(2)</i> to <i>(|r</i>⟩<i>-|s</i>⟩<i>)|χ</i>⟩<i>/√(2)</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for normalization, unitarity, or limiting checks; 1 point for the interpretation: The normalized port probabilities are <i>P<sub>1</sub>=[1-cosδ]/2</i> and <i>P<sub>2</sub>=[1+cosδ]/2</i>, interchanged relative to the no-spin-rotation case. Either arm alone retains unchanged directional spin probabilities. A balanced recombiner converts the relative <i>π</i> phase into complementary probabilities <i>[1-/+cosδ]/2</i>, providing an observable port swap.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for its observable consequence; 1 point for the stated limitation or diagnostic: An orthogonal path record deletes the cross term, leaving one half at each balanced output and no sensitivity to the spinor sign. Orthogonal record states set their overlap to zero, delete the interference term, and leave <i>1/2,1/2</i> independently of the spinor sign.</li></ul><h4>Acceptable alternatives</h4><p>A Mach-Zehnder amplitude table or controlled-unitary calculation is acceptable if ordinary path phases are calibrated. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not claim that <i>-I</i> changes one isolated spin probability; it is visible only as a controlled relative phase. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-07": {
  "page": 28,
  "why": "<p><b>(a)</b> Use the standard phase convention and identify how the <i>z</i>-axis labels reverse. A passive <i>y</i>-axis half turn reverses the labeled <i>z</i> direction, so the two component channels must exchange.</p><p><b>(b)</b> Symmetry requires channel exchange; composition with a second half turn requires one relative minus sign, giving <i>C'<sub>+</sub>=C<sub>-</sub></i>, <i>C'<sub>-</sub>=-C<sub>+</sub></i>. Continuity from the identity and determinant one select entries <i>R<sub>++</sub>=R<sub>--</sub>=0</i>, <i>R<sub>+-</sub>=1</i>, and <i>R<sub>-+</sub>=-1</i> in the declared convention.</p><p><b>(c)</b> Applying the map twice yields <i>(-C<sub>+</sub>,-C<sub>-</sub>)</i>, the correct <i>2π</i> spinor result. Output probabilities still sum to one. Squaring gives <i>-I</i>, not <i>+I</i>, while the column norm remains unchanged at every step.</p><p><b>(d)</b> Move the minus sign by rephasing one basis ket and demonstrate that all complete transition probabilities remain the same. A diagonal basis rephasing can move the visible minus sign between off-diagonal entries but cannot alter a completed transition probability.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and conventions of Y-axis half turn; 1 point for the requested definitions; 1 point for the explicit result: Use the standard phase convention and identify how the <i>z</i>-axis labels reverse. A passive <i>y</i>-axis half turn reverses the labeled <i>z</i> direction, so the two component channels must exchange.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting identity or matrix; 1 point for intermediate algebra specific to Y-axis half turn; 1 point for the derived result: Symmetry requires channel exchange; composition with a second half turn requires one relative minus sign, giving <i>C'<sub>+</sub>=C<sub>-</sub></i>, <i>C'<sub>-</sub>=-C<sub>+</sub></i>. Continuity from the identity and determinant one select entries <i>R<sub>++</sub>=R<sub>--</sub>=0</i>, <i>R<sub>+-</sub>=1</i>, and <i>R<sub>-+</sub>=-1</i> in the declared convention.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for normalization, unitarity, or limiting checks; 1 point for the interpretation: Applying the map twice yields <i>(-C<sub>+</sub>,-C<sub>-</sub>)</i>, the correct <i>2π</i> spinor result. Output probabilities still sum to one. Squaring gives <i>-I</i>, not <i>+I</i>, while the column norm remains unchanged at every step.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for its observable consequence; 1 point for the stated limitation or diagnostic: Move the minus sign by rephasing one basis ket and demonstrate that all complete transition probabilities remain the same. A diagonal basis rephasing can move the visible minus sign between off-diagonal entries but cannot alter a completed transition probability.</li></ul><h4>Acceptable alternatives</h4><p>A continuity argument or Pauli-exponential derivation is acceptable in the declared phase convention. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not remove the relative minus sign, because two half turns must produce <i>-I</i>. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-08": {
  "page": 29,
  "why": "<p><b>(a)</b> Let the real matrix entries be constrained by unitarity, continuity from identity, and the known square. Take the branch continuously connected to <i>I</i>, not an algebraically valid square root reached by a discontinuous sign jump.</p><p><b>(b)</b> Solving gives <i>R<sub>y</sub>(π/2)</i> acting as <i>C'<sub>+</sub>=(C<sub>+</sub>+C<sub>-</sub>)/√(2)</i>, <i>C'<sub>-</sub>=(-C<sub>+</sub>+C<sub>-</sub>)/√(2)</i>. The solution has entries <i>R<sub>++</sub>=R<sub>+-</sub>=R<sub>--</sub>=1/√(2)</i> and <i>R<sub>-+</sub>=-1/√(2)</i>.</p><p><b>(c)</b> For <i>+z</i> input, the two new outcome probabilities are one half. Squaring the matrix reproduces the half-turn with its crucial sign. Acting on <i>+z</i> gives equal magnitudes, and a second application produces <i>(0,-1)<sup>T</sup></i>, the half-turn result up to the declared labels.</p><p><b>(d)</b> Choose the other mathematical square root and explain how continuity or rotation direction selects the physical branch. Changing the angle sign transposes the real matrix, so <i>R<sub>y</sub>(-θ)=R<sub>y</sub>(θ)</i><sup>†</sup><i>=R<sub>y</sub>(θ)<sup>−1</sup></i>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and conventions of Y-axis quarter turn; 1 point for the requested definitions; 1 point for the explicit result: Let the real matrix entries be constrained by unitarity, continuity from identity, and the known square. Take the branch continuously connected to <i>I</i>, not an algebraically valid square root reached by a discontinuous sign jump.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting identity or matrix; 1 point for intermediate algebra specific to Y-axis quarter turn; 1 point for the derived result: Solving gives <i>R<sub>y</sub>(π/2)</i> acting as <i>C'<sub>+</sub>=(C<sub>+</sub>+C<sub>-</sub>)/√(2)</i>, <i>C'<sub>-</sub>=(-C<sub>+</sub>+C<sub>-</sub>)/√(2)</i>. The solution has entries <i>R<sub>++</sub>=R<sub>+-</sub>=R<sub>--</sub>=1/√(2)</i> and <i>R<sub>-+</sub>=-1/√(2)</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for normalization, unitarity, or limiting checks; 1 point for the interpretation: For <i>+z</i> input, the two new outcome probabilities are one half. Squaring the matrix reproduces the half-turn with its crucial sign. Acting on <i>+z</i> gives equal magnitudes, and a second application produces <i>(0,-1)<sup>T</sup></i>, the half-turn result up to the declared labels.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for its observable consequence; 1 point for the stated limitation or diagnostic: Choose the other mathematical square root and explain how continuity or rotation direction selects the physical branch. Changing the angle sign transposes the real matrix, so <i>R<sub>y</sub>(-θ)=R<sub>y</sub>(θ)</i><sup>†</sup><i>=R<sub>y</sub>(θ)<sup>−1</sup></i>.</li></ul><h4>Acceptable alternatives</h4><p>Solving the matrix square root or using the arbitrary-angle group law is acceptable if the identity-connected branch is chosen. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not choose a disconnected square-root branch without stating a reversed rotation path. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-09": {
  "page": 30,
  "why": "<p><b>(a)</b> State the passive axis-conjugation sequence that carries <i>z</i> onto <i>x</i>. Conjugation first carries the desired <i>x</i> axis to the known <i>z</i> axis, performs the <i>z</i> rotation, and carries the axes back.</p><p><b>(b)</b> Multiply <i>R<sub>y</sub>(-π/2)R<sub>z</sub>(α)R<sub>y</sub>(π/2)</i> in the correct action order to obtain cosine diagonal and <i>i</i>-sine off-diagonal amplitudes. Multiplication gives the passive matrix with <i>cos(α/2)</i> on the diagonal and <i>isin(α/2)</i> in the symmetric off-diagonal positions under this convention.</p><p><b>(c)</b> A <i>+z</i> input at <i>α=π/2</i> becomes <i>(1,i)/√(2)</i>, which has equal <i>z</i> populations but a definite transverse relative phase. For <i>α=π/2</i>, the output <i>(1,i)<sup>T</sup>/√(2)</i> is verified by a definite signed <i>y</i>-analyzer result, not by its equal <i>z</i> counts alone.</p><p><b>(d)</b> Reverse the sequence or angle and verify that the result is the conjugate-transpose inverse. Reversing the physical sequence produces the inverse because each constituent matrix is replaced by its dagger in reverse order.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and conventions of X-axis rotation by conjugation; 1 point for the requested definitions; 1 point for the explicit result: State the passive axis-conjugation sequence that carries <i>z</i> onto <i>x</i>. Conjugation first carries the desired <i>x</i> axis to the known <i>z</i> axis, performs the <i>z</i> rotation, and carries the axes back.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting identity or matrix; 1 point for intermediate algebra specific to X-axis rotation by conjugation; 1 point for the derived result: Multiply <i>R<sub>y</sub>(-π/2)R<sub>z</sub>(α)R<sub>y</sub>(π/2)</i> in the correct action order to obtain cosine diagonal and <i>i</i>-sine off-diagonal amplitudes. Multiplication gives the passive matrix with <i>cos(α/2)</i> on the diagonal and <i>isin(α/2)</i> in the symmetric off-diagonal positions under this convention.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for normalization, unitarity, or limiting checks; 1 point for the interpretation: A <i>+z</i> input at <i>α=π/2</i> becomes <i>(1,i)/√(2)</i>, which has equal <i>z</i> populations but a definite transverse relative phase. For <i>α=π/2</i>, the output <i>(1,i)<sup>T</sup>/√(2)</i> is verified by a definite signed <i>y</i>-analyzer result, not by its equal <i>z</i> counts alone.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for its observable consequence; 1 point for the stated limitation or diagnostic: Reverse the sequence or angle and verify that the result is the conjugate-transpose inverse. Reversing the physical sequence produces the inverse because each constituent matrix is replaced by its dagger in reverse order.</li></ul><h4>Acceptable alternatives</h4><p>Pauli exponentiation may replace the conjugation construction if the same active or passive convention is retained. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not drop the imaginary off-diagonal phase or reverse the conjugation order. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-10": {
  "page": 31,
  "why": "<p><b>(a)</b> Identify one-basis populations as incomplete state information and select <i>x</i>- and <i>y</i>-basis analyzers. Both candidates have density-matrix diagonals <i>1/2,1/2</i>, so a <i>z</i> histogram discards the distinguishing off-diagonal phase.</p><p><b>(b)</b> Let <i>ψ<sub>x</sub>=(1,1)<sup>T</sup>/√(2)</i> and <i>ψ<sub>y</sub>=(1,i)<sup>T</sup>/√(2)</i>. Before squaring, <i>(</i>⟨<i>+x|ψ<sub>x</sub></i>⟩<i>,</i>⟨<i>-x|ψ<sub>x</sub></i>⟩<i>)=(1,0)</i> and <i>(</i>⟨<i>+y|ψ<sub>x</sub></i>⟩<i>,</i>⟨<i>-y|ψ<sub>x</sub></i>⟩<i>)=((1-i)/2,(1+i)/2)</i>. For <i>ψ<sub>y</sub></i>, the ordered <i>x</i> amplitudes are <i>((1+i)/2,(1-i)/2)</i>, while its ordered <i>y</i> amplitudes are <i>(1,0)</i>. The complex pairs must be retained until the Born step: each pair has squared magnitudes summing to one, and its phases explain why changing the analyzer basis reveals information absent from the <i>z</i> histogram.</p><p><b>(c)</b> Squaring gives <i>ψ<sub>x</sub></i> distributions <i>x:(1,0)</i>, <i>y:(1/2,1/2)</i>, and <i>ψ<sub>y</sub></i> distributions <i>x:(1/2,1/2)</i>, <i>y:(1,0)</i>; both give <i>z:(1/2,1/2)</i>. The named transverse tests distinguish them and every pair normalizes. Three Pauli expectations reconstruct an arbitrary state; for a promised pure state, normalization and two independent directional data determine its Bloch point.</p><p><b>(d)</b> Multiplying either whole spinor by <i>e<sup>iδ</sup></i> multiplies every listed overlap by that common phase and therefore changes none of the six probabilities. Multiplying the entire column by <i>e<sup>iγ</sup></i> leaves <i>C<sub>i</sub><sup>*</sup>C<sub>j</sub></i>, every density matrix element, and every analyzer probability invariant.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and conventions of Relative phase tomography; 1 point for the requested definitions; 1 point for the explicit result: Identify one-basis populations as incomplete state information and select <i>x</i>- and <i>y</i>-basis analyzers. Both candidates have density-matrix diagonals <i>1/2,1/2</i>, so a <i>z</i> histogram discards the distinguishing off-diagonal phase.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting identity or matrix; 1 point for intermediate algebra specific to Relative phase tomography; 1 point for the derived result: Let <i>ψ<sub>x</sub>=(1,1)<sup>T</sup>/√(2)</i> and <i>ψ<sub>y</sub>=(1,i)<sup>T</sup>/√(2)</i>. Before squaring, <i>(</i>⟨<i>+x|ψ<sub>x</sub></i>⟩<i>,</i>⟨<i>-x|ψ<sub>x</sub></i>⟩<i>)=(1,0)</i> and <i>(</i>⟨<i>+y|ψ<sub>x</sub></i>⟩<i>,</i>⟨<i>-y|ψ<sub>x</sub></i>⟩<i>)=((1-i)/2,(1+i)/2)</i>. For <i>ψ<sub>y</sub></i>, the ordered <i>x</i> amplitudes are <i>((1+i)/2,(1-i)/2)</i>, while its ordered <i>y</i> amplitudes are <i>(1,0)</i>. The complex pairs must be retained until the Born step: each pair has squared magnitudes summing to one, and its phases explain why changing the analyzer basis reveals information absent from the <i>z</i> histogram.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for normalization, unitarity, or limiting checks; 1 point for the interpretation: Squaring gives <i>ψ<sub>x</sub></i> distributions <i>x:(1,0)</i>, <i>y:(1/2,1/2)</i>, and <i>ψ<sub>y</sub></i> distributions <i>x:(1/2,1/2)</i>, <i>y:(1,0)</i>; both give <i>z:(1/2,1/2)</i>. The named transverse tests distinguish them and every pair normalizes. Three Pauli expectations reconstruct an arbitrary state; for a promised pure state, normalization and two independent directional data determine its Bloch point.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for its observable consequence; 1 point for the stated limitation or diagnostic: Multiplying either whole spinor by <i>e<sup>iδ</sup></i> multiplies every listed overlap by that common phase and therefore changes none of the six probabilities. Multiplying the entire column by <i>e<sup>iγ</sup></i> leaves <i>C<sub>i</sub><sup>*</sup>C<sub>j</sub></i>, every density matrix element, and every analyzer probability invariant.</li></ul><h4>Acceptable alternatives</h4><p>Bloch-vector or density-matrix tomography is acceptable if it identifies the transverse measurement that distinguishes the states. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not conclude that equal <i>z</i> populations imply identical quantum states. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-11": {
  "page": 32,
  "why": "<p><b>(a)</b> State the Pauli algebra result <i>(</i> <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span><i>·</i> <b><i>σ</i></b> <i>)<sup>2</sup>=I</i> and the active sign convention. The Pauli identity <i>(</i> <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span><i>·</i> <b><i>σ</i></b> <i>)<sup>2</sup>=I</i> makes every even power <i>I</i> and every odd power <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span><i>·</i> <b><i>σ</i></b>.</p><p><b>(b)</b> Expand the exponential into even and odd powers to obtain <i>U=cos(θ/2)I-isin(θ/2)</i> <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span><i>·</i> <b><i>σ</i></b>. Grouping the exponential series therefore yields <i>U=cos(θ/2)I-isin(θ/2)</i> <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span><i>·</i> <b><i>σ</i></b>.</p><p><b>(c)</b> Show unitarity and the limits <i>U(0)=I</i>, <i>U(2π)=-I</i>, <i>U(4π)=I</i>. Multiplication by its dagger gives <i>I</i>; the special angles give <i>I,-I,I</i> at <i>0,2π,4π</i>.</p><p><b>(d)</b> Replace <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span> by <i>-</i> <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span> and explain its equivalence to reversing <i>θ</i>. Because the generator changes sign, <i>U<sub>-n̂</sub>(θ)=U<sub>n̂</sub>(-θ)=U<sub>n̂</sub>(θ)</i><sup>†</sup>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and conventions of Axis-angle Pauli exponential; 1 point for the requested definitions; 1 point for the explicit result: State the Pauli algebra result <i>(</i> <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span><i>·</i> <b><i>σ</i></b> <i>)<sup>2</sup>=I</i> and the active sign convention. The Pauli identity <i>(</i> <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span><i>·</i> <b><i>σ</i></b> <i>)<sup>2</sup>=I</i> makes every even power <i>I</i> and every odd power <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span><i>·</i> <b><i>σ</i></b>.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting identity or matrix; 1 point for intermediate algebra specific to Axis-angle Pauli exponential; 1 point for the derived result: Expand the exponential into even and odd powers to obtain <i>U=cos(θ/2)I-isin(θ/2)</i> <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span><i>·</i> <b><i>σ</i></b>. Grouping the exponential series therefore yields <i>U=cos(θ/2)I-isin(θ/2)</i> <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span><i>·</i> <b><i>σ</i></b>.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for normalization, unitarity, or limiting checks; 1 point for the interpretation: Show unitarity and the limits <i>U(0)=I</i>, <i>U(2π)=-I</i>, <i>U(4π)=I</i>. Multiplication by its dagger gives <i>I</i>; the special angles give <i>I,-I,I</i> at <i>0,2π,4π</i>.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for its observable consequence; 1 point for the stated limitation or diagnostic: Replace <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span> by <i>-</i> <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span> and explain its equivalence to reversing <i>θ</i>. Because the generator changes sign, <i>U<sub>-n̂</sub>(θ)=U<sub>n̂</sub>(-θ)=U<sub>n̂</sub>(θ)</i><sup>†</sup>.</li></ul><h4>Acceptable alternatives</h4><p>Power-series or spectral-projector derivations are acceptable if the half angle and sign convention are explicit. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not use <i>θ</i> rather than <i>θ/2</i> in the trigonometric coefficients. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-12": {
  "page": 33,
  "why": "<p><b>(a)</b> Define the three expectation values and distinguish them from simultaneously possessed classical components. Define <i>s<sub>k</sub>=</i>⟨<i>ψ|σ<sub>k</sub>|ψ</i>⟩; these are expectation values for alternative measurements, not simultaneous classical components.</p><p><b>(b)</b> Use <i>U</i><sup>†</sup> <b><i>σ</i></b> <i>U</i> to show that <b><i>s</i></b> undergoes the corresponding ordinary <i>SO(3)</i> rotation. Pauli conjugation gives <i>U</i><sup>†</sup><i>(</i> <b><i>a</i></b> <i>·</i> <b><i>σ</i></b> <i>)U=[R</i> <b><i>a</i></b> <i>]·</i> <b><i>σ</i></b>, so the expectation vector follows the corresponding <i>SO(3)</i> rotation.</p><p><b>(c)</b> The Bloch vector returns after <i>2π</i>, even though the continuous spinor lift changes sign. All directional analyzer probabilities therefore return. The maps <i>U</i> and <i>-U</i> produce the same conjugation, explaining why the Bloch vector closes after <i>2π</i> while the continuous spinor does not.</p><p><b>(d)</b> Replace the pure state with a mixed density matrix and show that a unitary preserves the Bloch-vector length below one. For <i>ρ=(I+</i> <b><i>s</i></b> <i>·</i> <b><i>σ</i></b> <i>)/2</i>, unitary conjugation rotates <b><i>s</i></b> without changing its length.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and conventions of Bloch-vector rotation; 1 point for the requested definitions; 1 point for the explicit result: Define the three expectation values and distinguish them from simultaneously possessed classical components. Define <i>s<sub>k</sub>=</i>⟨<i>ψ|σ<sub>k</sub>|ψ</i>⟩; these are expectation values for alternative measurements, not simultaneous classical components.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting identity or matrix; 1 point for intermediate algebra specific to Bloch-vector rotation; 1 point for the derived result: Use <i>U</i><sup>†</sup> <b><i>σ</i></b> <i>U</i> to show that <b><i>s</i></b> undergoes the corresponding ordinary <i>SO(3)</i> rotation. Pauli conjugation gives <i>U</i><sup>†</sup><i>(</i> <b><i>a</i></b> <i>·</i> <b><i>σ</i></b> <i>)U=[R</i> <b><i>a</i></b> <i>]·</i> <b><i>σ</i></b>, so the expectation vector follows the corresponding <i>SO(3)</i> rotation.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for normalization, unitarity, or limiting checks; 1 point for the interpretation: The Bloch vector returns after <i>2π</i>, even though the continuous spinor lift changes sign. All directional analyzer probabilities therefore return. The maps <i>U</i> and <i>-U</i> produce the same conjugation, explaining why the Bloch vector closes after <i>2π</i> while the continuous spinor does not.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for its observable consequence; 1 point for the stated limitation or diagnostic: Replace the pure state with a mixed density matrix and show that a unitary preserves the Bloch-vector length below one. For <i>ρ=(I+</i> <b><i>s</i></b> <i>·</i> <b><i>σ</i></b> <i>)/2</i>, unitary conjugation rotates <b><i>s</i></b> without changing its length.</li></ul><h4>Acceptable alternatives</h4><p>Pauli conjugation or density-matrix evolution is acceptable if the two-to-one map is explained. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not interpret Pauli expectations as simultaneously definite classical spin components. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-13": {
  "page": 34,
  "why": "<p><b>(a)</b> Represent the positive-outcome projector by <i>[I+</i> <span class=\"fl-inline\">\\hat{\\mathbf{a}}</span><i>·</i> <b><i>σ</i></b> <i>]/2</i>. The positive projector is <i>Π<sub>+</sub>=(I+</i> <span class=\"fl-inline\">\\hat{\\mathbf{a}}</span><i>·</i> <b><i>σ</i></b> <i>)/2</i>, with <i>Π<sub>+</sub><sup>2</sup>=Π<sub>+</sub></i>.</p><p><b>(b)</b> Evaluate its expectation value to derive <i>P(+</i> <span class=\"fl-inline\">\\hat{\\mathbf{a}}</span><i>)=[1+</i> <b><i>s</i></b> <i>·</i> <span class=\"fl-inline\">\\hat{\\mathbf{a}}</span><i>]/2=cos<sup>2</sup>(η/2)</i>. Using <i>ρ=(I+</i> <b><i>s</i></b> <i>·</i> <b><i>σ</i></b> <i>)/2</i> and Pauli traces gives <i>P<sub>+</sub>=Tr(ρΠ<sub>+</sub>)=[1+</i> <b><i>s</i></b> <i>·</i> <span class=\"fl-inline\">\\hat{\\mathbf{a}}</span><i>]/2</i>.</p><p><b>(c)</b> Parallel, perpendicular, and antiparallel analyzer axes give probabilities one, one half, and zero, respectively. For pure <i>|</i> <b><i>s</i></b> <i>|=1</i>, the dot product is <i>cosη</i>, so the result is <i>cos<sup>2</sup>(η/2)</i> and has the correct three limiting cases.</p><p><b>(d)</b> Use an unpolarized mixed input with <b><i>s</i></b> <i>=0</i> and predict every analyzer distribution. The maximally mixed state has <b><i>s</i></b> <i>=0</i> and therefore gives <i>P<sub>+</sub>=P<sub>-</sub>=1/2</i> for every analyzer direction.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and conventions of Analyzer probability from geometry; 1 point for the requested definitions; 1 point for the explicit result: Represent the positive-outcome projector by <i>[I+</i> <span class=\"fl-inline\">\\hat{\\mathbf{a}}</span><i>·</i> <b><i>σ</i></b> <i>]/2</i>. The positive projector is <i>Π<sub>+</sub>=(I+</i> <span class=\"fl-inline\">\\hat{\\mathbf{a}}</span><i>·</i> <b><i>σ</i></b> <i>)/2</i>, with <i>Π<sub>+</sub><sup>2</sup>=Π<sub>+</sub></i>.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting identity or matrix; 1 point for intermediate algebra specific to Analyzer probability from geometry; 1 point for the derived result: Evaluate its expectation value to derive <i>P(+</i> <b><i>a</i></b> <i>)=[1+</i> <b><i>s</i></b> <i>·</i> <span class=\"fl-inline\">\\hat{\\mathbf{a}}</span><i>]/2=cos<sup>2</sup>(η/2)</i>. Using <i>ρ=(I+</i> <b><i>s</i></b> <i>·</i> <b><i>σ</i></b> <i>)/2</i> and Pauli traces gives <i>P<sub>+</sub>=Tr(ρΠ<sub>+</sub>)=[1+</i> <b><i>s</i></b> <i>·</i> <span class=\"fl-inline\">\\hat{\\mathbf{a}}</span><i>]/2</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for normalization, unitarity, or limiting checks; 1 point for the interpretation: Parallel, perpendicular, and antiparallel analyzer axes give probabilities one, one half, and zero, respectively. For pure <i>|</i> <b><i>s</i></b> <i>|=1</i>, the dot product is <i>cosη</i>, so the result is <i>cos<sup>2</sup>(η/2)</i> and has the correct three limiting cases.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for its observable consequence; 1 point for the stated limitation or diagnostic: Use an unpolarized mixed input with <b><i>s</i></b> <i>=0</i> and predict every analyzer distribution. The maximally mixed state has <b><i>s</i></b> <i>=0</i> and therefore gives <i>P<sub>+</sub>=P<sub>-</sub>=1/2</i> for every analyzer direction.</li></ul><h4>Acceptable alternatives</h4><p>Projector expectation or direct spinor overlap is acceptable if the half-angle law and limiting cases are checked. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not use <i>cos<sup>2</sup>η</i>; the spin-one-half overlap contains the half angle. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-14": {
  "page": 35,
  "why": "<p><b>(a)</b> State the symmetric phase convention and note its remaining global-phase freedom. The symmetric convention assigns opposite azimuthal half-phases to the two <i>z</i>-basis components; another common phase would describe the same ray.</p><p><b>(b)</b> Use rotation or Hamiltonian eigenstate reasoning to obtain <i>C<sub>+</sub>=cos(θ/2)e<sup>−iφ/2</sup></i>, <i>C<sub>-</sub>=sin(θ/2)e<sup>iφ/2</sup></i>. Solving <i>(</i> <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span><i>·</i> <b><i>σ</i></b> <i>)|+</i> <b><i>n</i></b> ⟩<i>=|+</i> <b><i>n</i></b> ⟩ gives the stated cosine and sine half-angle ratio.</p><p><b>(c)</b> The norm is one; <i>z</i>-basis probabilities encode <i>θ</i>, and relative phase <i>e<sup>iφ</sup></i> encodes azimuth. The magnitudes sum to one, <i>P(+z)=cos<sup>2</sup>(θ/2)</i>, and <i>C<sub>-</sub>/C<sub>+</sub>=e<sup>iφ</sup>tan(θ/2)</i> carries the azimuth.</p><p><b>(d)</b> A normalized orthogonal choice is <i>|-</i> <b><i>n</i></b> ⟩<i>=(-sin(θ/2)e<sup>−iφ/2</sup>,cos(θ/2)e<sup>iφ/2</sup>)<sup>T</sup></i>. Directly, ⟨<i>+</i> <b><i>n</i></b> <i>|-</i> <b><i>n</i></b> ⟩<i>=-cos(θ/2)sin(θ/2)+sin(θ/2)cos(θ/2)=0</i>. At <i>θ=0</i> or <i>π</i>, only one component survives, so its <i>φ</i>-factor is a global phase and the pole has no measurable azimuth. Different north- and south-pole gauges can move the surviving phase between components. On their common domain they differ only by a nonzero common phase and therefore give the same projectors and analyzer probabilities.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and conventions of Spinor for arbitrary direction; 1 point for the requested definitions; 1 point for the explicit result: State the symmetric phase convention and note its remaining global-phase freedom. The symmetric convention assigns opposite azimuthal half-phases to the two <i>z</i>-basis components; another common phase would describe the same ray.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting identity or matrix; 1 point for intermediate algebra specific to Spinor for arbitrary direction; 1 point for the derived result: Use rotation or Hamiltonian eigenstate reasoning to obtain <i>C<sub>+</sub>=cos(θ/2)e<sup>−iφ/2</sup></i>, <i>C<sub>-</sub>=sin(θ/2)e<sup>iφ/2</sup></i>. Solving <i>(</i> <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span><i>·</i> <b><i>σ</i></b> <i>)|+</i> <b><i>n</i></b> ⟩<i>=|+</i> <b><i>n</i></b> ⟩ gives the stated cosine and sine half-angle ratio.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for normalization, unitarity, or limiting checks; 1 point for the interpretation: The norm is one; <i>z</i>-basis probabilities encode <i>θ</i>, and relative phase <i>e<sup>iφ</sup></i> encodes azimuth. The magnitudes sum to one, <i>P(+z)=cos<sup>2</sup>(θ/2)</i>, and <i>C<sub>-</sub>/C<sub>+</sub>=e<sup>iφ</sup>tan(θ/2)</i> carries the azimuth.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for its observable consequence; 1 point for the stated limitation or diagnostic: A normalized orthogonal choice is <i>|-</i> <b><i>n</i></b> ⟩<i>=(-sin(θ/2)e<sup>−iφ/2</sup>,cos(θ/2)e<sup>iφ/2</sup>)<sup>T</sup></i>. Directly, ⟨<i>+</i> <b><i>n</i></b> <i>|-</i> <b><i>n</i></b> ⟩<i>=-cos(θ/2)sin(θ/2)+sin(θ/2)cos(θ/2)=0</i>. At <i>θ=0</i> or <i>π</i>, only one component survives, so its <i>φ</i>-factor is a global phase and the pole has no measurable azimuth. Different north- and south-pole gauges can move the surviving phase between components. On their common domain they differ only by a nonzero common phase and therefore give the same projectors and analyzer probabilities.</li></ul><h4>Acceptable alternatives</h4><p>Direct eigenvector solution or rotation from <i>+z</i> is acceptable with a declared global-phase convention. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not treat pole azimuth as an observable phase when only one component is nonzero. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-15": {
  "page": 36,
  "why": "<p><b>(a)</b> Declare that the rightmost unitary acts first and use Pauli generator signs consistently. Use <i>U<sub>x</sub>=(I-iσ<sub>x</sub>)/√(2)</i> and <i>U<sub>y</sub>=(I-iσ<sub>y</sub>)/√(2)</i>, with the rightmost pulse applied first.</p><p><b>(b)</b> Expand both products; the cross terms contain <i>σ<sub>x</sub>σ<sub>y</sub>=iσ<sub>z</sub></i> in one order and <i>σ<sub>y</sub>σ<sub>x</sub>=-iσ<sub>z</sub></i> in the other. The two products differ in the sign of their <i>σ<sub>z</sub></i> term because <i>σ<sub>x</sub>σ<sub>y</sub>=iσ<sub>z</sub></i> but <i>σ<sub>y</sub>σ<sub>x</sub>=-iσ<sub>z</sub></i>.</p><p><b>(c)</b> For initial <i>+z</i>, apply <i>U<sub>y</sub></i> first and <i>U<sub>x</sub></i> second in sequence A, giving product <i>U<sub>x</sub>U<sub>y</sub></i> and final <i>+x</i>; therefore <i>P<sub>A</sub>(+x)=1</i>, <i>P<sub>A</sub>(-x)=0</i>. Apply <i>U<sub>x</sub></i> first and <i>U<sub>y</sub></i> second in sequence B, giving <i>U<sub>y</sub>U<sub>x</sub></i> and final <i>-y</i>; therefore a <i>+x</i> analyzer gives <i>P<sub>B</sub>(+x)=P<sub>B</sub>(-x)=1/2</i>. Naming both the input and final analyzer makes the order test operational. Equal norms in the two sequences do not imply equal <i>+x</i> counts because unitarity preserves total probability, not every channel probability.</p><p><b>(d)</b> For <i>ρ=I/2</i>, either product gives <i>Uρ U</i><sup>†</sup><i>=I/2</i>, so every analyzer returns one half and the order becomes invisible. For <i>ρ=I/2</i>, <i>Uρ U</i><sup>†</sup><i>=ρ</i> for either order, making every such distinction invisible.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and conventions of Noncommuting quarter turns; 1 point for the requested definitions; 1 point for the explicit result: Declare that the rightmost unitary acts first and use Pauli generator signs consistently. Use <i>U<sub>x</sub>=(I-iσ<sub>x</sub>)/√(2)</i> and <i>U<sub>y</sub>=(I-iσ<sub>y</sub>)/√(2)</i>, with the rightmost pulse applied first.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting identity or matrix; 1 point for intermediate algebra specific to Noncommuting quarter turns; 1 point for the derived result: Expand both products; the cross terms contain <i>σ<sub>x</sub>σ<sub>y</sub>=iσ<sub>z</sub></i> in one order and <i>σ<sub>y</sub>σ<sub>x</sub>=-iσ<sub>z</sub></i> in the other. The two products differ in the sign of their <i>σ<sub>z</sub></i> term because <i>σ<sub>x</sub>σ<sub>y</sub>=iσ<sub>z</sub></i> but <i>σ<sub>y</sub>σ<sub>x</sub>=-iσ<sub>z</sub></i>.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for normalization, unitarity, or limiting checks; 1 point for the interpretation: For initial <i>+z</i>, apply <i>U<sub>y</sub></i> first and <i>U<sub>x</sub></i> second in sequence A, giving product <i>U<sub>x</sub>U<sub>y</sub></i> and final <i>+x</i>; therefore <i>P<sub>A</sub>(+x)=1</i>, <i>P<sub>A</sub>(-x)=0</i>. Apply <i>U<sub>x</sub></i> first and <i>U<sub>y</sub></i> second in sequence B, giving <i>U<sub>y</sub>U<sub>x</sub></i> and final <i>-y</i>; therefore a <i>+x</i> analyzer gives <i>P<sub>B</sub>(+x)=P<sub>B</sub>(-x)=1/2</i>. Naming both the input and final analyzer makes the order test operational. Equal norms in the two sequences do not imply equal <i>+x</i> counts because unitarity preserves total probability, not every channel probability.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for its observable consequence; 1 point for the stated limitation or diagnostic: For <i>ρ=I/2</i>, either product gives <i>Uρ U</i><sup>†</sup><i>=I/2</i>, so every analyzer returns one half and the order becomes invisible. For <i>ρ=I/2</i>, <i>Uρ U</i><sup>†</sup><i>=ρ</i> for either order, making every such distinction invisible.</li></ul><h4>Acceptable alternatives</h4><p>Matrix multiplication or Bloch-sphere rotations are acceptable if one analyzer prediction distinguishes the orders. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not commute <i>σ<sub>x</sub></i> and <i>σ<sub>y</sub></i> or forget which operator acts first. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-16": {
  "page": 37,
  "why": "<p><b>(a)</b> The two routes are <i>+y</i> and <i>-y</i>. In the coherent device their spatial modes are restored to the same state; in the tagged device record kets <i>|r<sub>+</sub></i>⟩<i>,|r<sub>-</sub></i>⟩ remain. Open paths are coherent only when their spatial modes and all auxiliary records are restored to the same final state.</p><p><b>(b)</b> For coherent recombination, completeness gives <i>Σ<sub>j=± y</sub></i>⟨ <i>+z|j</i>⟩⟨ <i>j|+z</i>⟩<i>=1</i> and the analogous <i>-z</i> amplitude is zero. For orthogonal records, each <i>y</i> route contributes probability <i>1/2×1/2</i> to either final <i>z</i> outcome. Completeness makes the two <i>y</i>-route amplitudes sum to ⟨<i>± z|I|+z</i>⟩; a record instead requires a reduced-state probability sum.</p><p><b>(c)</b> The coherent result is <i>P(+z)=1,P(-z)=0</i>. The recorded result is <i>P(+z)=P(-z)=1/2</i>. The missing cross term is exactly what distinguished identity-like recombination from dephasing. The ideal coherent result is <i>1,0</i>, whereas orthogonal records give <i>1/2,1/2</i>; their difference is exactly the missing cross term.</p><p><b>(d)</b> If ⟨ <i>r<sub>-</sub>|r<sub>+</sub></i>⟩<i>=q</i>, the <i>z</i>-signal contrast is multiplied by the appropriate real part of <i>q</i>; <i>q=1</i> restores coherence and <i>q=0</i> gives equal outputs. For record overlap <i>q</i>, the cross term is multiplied by <i>q</i>, so the recovered contrast continuously interpolates between zero and one.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and conventions of Open versus recorded intermediate analyzer; 1 point for the requested definitions; 1 point for the explicit result: The two routes are <i>+y</i> and <i>-y</i>. In the coherent device their spatial modes are restored to the same state; in the tagged device record kets <i>|r<sub>+</sub></i>⟩<i>,|r<sub>-</sub></i>⟩ remain. Open paths are coherent only when their spatial modes and all auxiliary records are restored to the same final state.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting identity or matrix; 1 point for intermediate algebra specific to Open versus recorded intermediate analyzer; 1 point for the derived result: For coherent recombination, completeness gives <i>Σ<sub>j=± y</sub></i>⟨ <i>+z|j</i>⟩⟨ <i>j|+z</i>⟩<i>=1</i> and the analogous <i>-z</i> amplitude is zero. For orthogonal records, each <i>y</i> route contributes probability <i>1/2×1/2</i> to either final <i>z</i> outcome. Completeness makes the two <i>y</i>-route amplitudes sum to ⟨<i>± z|I|+z</i>⟩; a record instead requires a reduced-state probability sum.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for normalization, unitarity, or limiting checks; 1 point for the interpretation: The coherent result is <i>P(+z)=1,P(-z)=0</i>. The recorded result is <i>P(+z)=P(-z)=1/2</i>. The missing cross term is exactly what distinguished identity-like recombination from dephasing. The ideal coherent result is <i>1,0</i>, whereas orthogonal records give <i>1/2,1/2</i>; their difference is exactly the missing cross term.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for its observable consequence; 1 point for the stated limitation or diagnostic: If ⟨ <i>r<sub>-</sub>|r<sub>+</sub></i>⟩<i>=q</i>, the <i>z</i>-signal contrast is multiplied by the appropriate real part of <i>q</i>; <i>q=1</i> restores coherence and <i>q=0</i> gives equal outputs. For record overlap <i>q</i>, the cross term is multiplied by <i>q</i>, so the recovered contrast continuously interpolates between zero and one.</li></ul><h4>Acceptable alternatives</h4><p>Path amplitudes or reduced-density-matrix reasoning is acceptable if record overlap controls the cross term. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not add route probabilities when no record distinguishes the coherently recombined paths. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-17": {
  "page": 38,
  "why": "<p><b>(a)</b> Treat basis-ket phases as conventions and require each book to use its convention throughout state and operator representations. Let diagonal unitaries <i>D<sub>S</sub>,D<sub>T</sub></i> encode rephasings of the source and target basis kets.</p><p><b>(b)</b> Represent a rephasing by diagonal unitary <i>D</i>; the matrix changes as <i>R→ D<sub>T</sub></i><sup>†</sup> <i>R D<sub>S</sub></i>, with coordinates changing compatibly. The overlap table changes as <i>R→ D<sub>T</sub></i><sup>†</sup> <i>R D<sub>S</sub></i>, while the coordinate columns acquire the inverse matching changes.</p><p><b>(c)</b> Closed transition amplitudes and all probabilities agree, even though individual matrix entries differ. Substitution into a complete source-to-target amplitude cancels every <i>D</i>, proving convention independence of the detector probability.</p><p><b>(d)</b> Combine a matrix from one book with state components from the other and show how an apparent contradiction arises. Combining a rephased matrix with unrephased components prevents the cancellation and creates only an artificial sign discrepancy.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and conventions of Rotation-matrix phase conventions; 1 point for the requested definitions; 1 point for the explicit result: Treat basis-ket phases as conventions and require each book to use its convention throughout state and operator representations. Let diagonal unitaries <i>D<sub>S</sub>,D<sub>T</sub></i> encode rephasings of the source and target basis kets.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting identity or matrix; 1 point for intermediate algebra specific to Rotation-matrix phase conventions; 1 point for the derived result: Represent a rephasing by diagonal unitary <i>D</i>; the matrix changes as <i>R→ D<sub>T</sub></i><sup>†</sup> <i>R D<sub>S</sub></i>, with coordinates changing compatibly. The overlap table changes as <i>R→ D<sub>T</sub></i><sup>†</sup> <i>R D<sub>S</sub></i>, while the coordinate columns acquire the inverse matching changes.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for normalization, unitarity, or limiting checks; 1 point for the interpretation: Closed transition amplitudes and all probabilities agree, even though individual matrix entries differ. Substitution into a complete source-to-target amplitude cancels every <i>D</i>, proving convention independence of the detector probability.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for its observable consequence; 1 point for the stated limitation or diagnostic: Combine a matrix from one book with state components from the other and show how an apparent contradiction arises. Combining a rephased matrix with unrephased components prevents the cancellation and creates only an artificial sign discrepancy.</li></ul><h4>Acceptable alternatives</h4><p>An explicit rephased numerical example may replace the diagonal-matrix proof if all compensating phases are traced. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not mix a matrix from one basis-phase convention with components from another. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-18": {
  "page": 40,
  "why": "<p><b>(a)</b> The first operation is <i>R<sub>z</sub>(β)</i>, followed by the intermediate <i>R<sub>x</sub>(α)</i>, and then the final <i>R<sub>z</sub>(γ)</i>. With component columns and rightmost-first action, <i>R=R<sub>z</sub>(γ)R<sub>x</sub>(α)R<sub>z</sub>(β)</i>. The angle attached to the transverse turn is <i>α</i>; <i>β</i> and <i>γ</i> are the two <i>z</i>-turn angles. This assignment is part of the official convention and fixes the table.</p><p><b>(b)</b> Let <i>c=cos(α/2)</i> and <i>s=sin(α/2)</i>. Matrix multiplication gives <i>R<sub>++</sub>=c e<sup>i(β+γ)/2</sup></i>, <i>R<sub>+-</sub>=i s e<sup>−i(β-γ)/2</sup></i>, <i>R<sub>-+</sub>=i s e<sup>i(β-γ)/2</sup></i>, and <i>R<sub>--</sub>=c e<sup>−i(β+γ)/2</sup></i>. The <i>i</i> in both off-diagonal entries is the signature of the intermediate <i>x</i> turn. Setting <i>β=γ=0</i> recovers <i>R<sub>x</sub>(α)</i>, while setting <i>α=0</i> gives one net <i>z</i> turn.</p><p><b>(c)</b> The columns have unit norm and zero mutual inner product, and <i>R<sub>++</sub>R<sub>--</sub>-R<sub>+-</sub>R<sub>-+</sub>=c<sup>2</sup>+s<sup>2</sup>=1</i>. The inverse is <i>R<sup>−1</sup>=R<sub>z</sub>(-β)R<sub>x</sub>(-α)R<sub>z</sub>(-γ)=R</i><sup>†</sup>, which reverses the physical sequence and restores every component. The determinant check uses <i>(i s)(i s)=-s<sup>2</sup></i>, so the determinant is <i>c<sup>2</sup>+s<sup>2</sup>=1</i>. Multiplying by the stated inverse cancels the three factors in reverse order.</p><p><b>(d)</b> A closed <i>2π</i> orientation path is identity in <i>SO(3)</i> but ends at <i>-I</i> in its continuous <i>SU(2)</i> lift; a <i>4π</i> path returns both to identity. A closed <i>2π</i> orientation loop ends at <i>-I</i> in the continuous spinor lift, while a <i>4π</i> loop ends at <i>I</i>, although both are identity rotations in ordinary orientation space.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and conventions of Euler and arbitrary rotations; 1 point for the requested definitions; 1 point for the explicit result: The first operation is <i>R<sub>z</sub>(β)</i>, followed by the intermediate <i>R<sub>x</sub>(α)</i>, and then the final <i>R<sub>z</sub>(γ)</i>. With component columns and rightmost-first action, <i>R=R<sub>z</sub>(γ)R<sub>x</sub>(α)R<sub>z</sub>(β)</i>. The angle attached to the transverse turn is <i>α</i>; <i>β</i> and <i>γ</i> are the two <i>z</i>-turn angles. This assignment is part of the official convention and fixes the table.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting identity or matrix; 1 point for intermediate algebra specific to Euler and arbitrary rotations; 1 point for the derived result: Let <i>c=cos(α/2)</i> and <i>s=sin(α/2)</i>. Matrix multiplication gives <i>R<sub>++</sub>=c e<sup>i(β+γ)/2</sup></i>, <i>R<sub>+-</sub>=i s e<sup>−i(β-γ)/2</sup></i>, <i>R<sub>-+</sub>=i s e<sup>i(β-γ)/2</sup></i>, and <i>R<sub>--</sub>=c e<sup>−i(β+γ)/2</sup></i>. The <i>i</i> in both off-diagonal entries is the signature of the intermediate <i>x</i> turn. Setting <i>β=γ=0</i> recovers <i>R<sub>x</sub>(α)</i>, while setting <i>α=0</i> gives one net <i>z</i> turn.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for normalization, unitarity, or limiting checks; 1 point for the interpretation: The columns have unit norm and zero mutual inner product, and <i>R<sub>++</sub>R<sub>--</sub>-R<sub>+-</sub>R<sub>-+</sub>=c<sup>2</sup>+s<sup>2</sup>=1</i>. The inverse is <i>R<sup>−1</sup>=R<sub>z</sub>(-β)R<sub>x</sub>(-α)R<sub>z</sub>(-γ)=R</i><sup>†</sup>, which reverses the physical sequence and restores every component. The determinant check uses <i>(i s)(i s)=-s<sup>2</sup></i>, so the determinant is <i>c<sup>2</sup>+s<sup>2</sup>=1</i>. Multiplying by the stated inverse cancels the three factors in reverse order.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for its observable consequence; 1 point for the stated limitation or diagnostic: A closed <i>2π</i> orientation path is identity in <i>SO(3)</i> but ends at <i>-I</i> in its continuous <i>SU(2)</i> lift; a <i>4π</i> path returns both to identity. A closed <i>2π</i> orientation loop ends at <i>-I</i> in the continuous spinor lift, while a <i>4π</i> loop ends at <i>I</i>, although both are identity rotations in ordinary orientation space.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent Euler convention is acceptable only when its axes, order, and phase table are stated consistently. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not replace the official intermediate <i>x</i> rotation by a <i>y</i> rotation, interchange <i>α</i> with <i>β</i>, or reverse the rightmost-first multiplication order while retaining the official amplitude table. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-19": {
  "page": 41,
  "why": "<p><b>(a)</b> Use <i>|+x</i>⟩<i>=(1,1)<sup>T</sup>/√(2)</i>, so <i>ρ<sub>pure</sub>=(I+σ<sub>x</sub>)/2</i>. The incoherent mixture is <i>ρ<sub>mix</sub>=I/2</i>, with ordered rows <i>(1/2,0)</i> and <i>(0,1/2)</i>. The two density operators have identical diagonal entries but different off-diagonal coherence. Their traces are one, and their purities are one and one half, respectively.</p><p><b>(b)</b> In ordered <i>(+,-)</i> channels, the pure state gives <i>x:(1,0)</i>, <i>y:(1/2,1/2)</i>, and <i>z:(1/2,1/2)</i>. The mixture gives <i>x:(1/2,1/2)</i>, <i>y:(1/2,1/2)</i>, and <i>z:(1/2,1/2)</i>. Only the <i>x</i> distribution differs in this comparison; the shared <i>y</i> and <i>z</i> distributions provide normalization checks but cannot alone identify the preparation.</p><p><b>(c)</b> The shared <i>z</i> histogram cannot certify coherence. The <i>x</i> analyzer separates unit Bloch length from zero Bloch length: its asymmetry is one for the pure state and zero for the mixture. Measuring transverse asymmetries distinguishes unit Bloch length from zero Bloch length without assigning hidden outcomes to unmeasured axes.</p><p><b>(d)</b> In the declared convention, partial dephasing is <i>ρ(q)=½[(1,q);(q<sup>*</sup>,1)]</i>, <i>|q|≤1</i>. It has <i>s<sub>x</sub>=Re q</i>, <i>s<sub>y</sub>=-Im q</i>, <i>s<sub>z</sub>=0</i>, hence <i>|</i> <b><i>s</i></b> <i>|=|q|</i>. The limits <i>q=1</i> and <i>q=0</i> recover pure <i>+x</i> and the equal mixture. Positivity requires <i>|q|≤1</i>. Its magnitude controls transverse visibility, while its argument rotates the surviving transverse Bloch direction under the declared sign convention.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and conventions of Pure and mixed two-state geometry; 1 point for the requested definitions; 1 point for the explicit result: Use <i>|+x</i>⟩<i>=(1,1)<sup>T</sup>/√(2)</i>, so <i>ρ<sub>pure</sub>=(I+σ<sub>x</sub>)/2</i>. The incoherent mixture is <i>ρ<sub>mix</sub>=I/2</i>, with ordered rows <i>(1/2,0)</i> and <i>(0,1/2)</i>. The two density operators have identical diagonal entries but different off-diagonal coherence. Their traces are one, and their purities are one and one half, respectively.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting identity or matrix; 1 point for intermediate algebra specific to Pure and mixed two-state geometry; 1 point for the derived result: In ordered <i>(+,-)</i> channels, the pure state gives <i>x:(1,0)</i>, <i>y:(1/2,1/2)</i>, and <i>z:(1/2,1/2)</i>. The mixture gives <i>x:(1/2,1/2)</i>, <i>y:(1/2,1/2)</i>, and <i>z:(1/2,1/2)</i>. Only the <i>x</i> distribution differs in this comparison; the shared <i>y</i> and <i>z</i> distributions provide normalization checks but cannot alone identify the preparation.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for normalization, unitarity, or limiting checks; 1 point for the interpretation: The shared <i>z</i> histogram cannot certify coherence. The <i>x</i> analyzer separates unit Bloch length from zero Bloch length: its asymmetry is one for the pure state and zero for the mixture. Measuring transverse asymmetries distinguishes unit Bloch length from zero Bloch length without assigning hidden outcomes to unmeasured axes.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for its observable consequence; 1 point for the stated limitation or diagnostic: In the declared convention, partial dephasing is <i>ρ(q)=½[(1,q);(q<sup>*</sup>,1)]</i>, <i>|q|≤1</i>. It has <i>s<sub>x</sub>=Re q</i>, <i>s<sub>y</sub>=-Im q</i>, <i>s<sub>z</sub>=0</i>, hence <i>|</i> <b><i>s</i></b> <i>|=|q|</i>. The limits <i>q=1</i> and <i>q=0</i> recover pure <i>+x</i> and the equal mixture. Positivity requires <i>|q|≤1</i>. Its magnitude controls transverse visibility, while its argument rotates the surviving transverse Bloch direction under the declared sign convention.</li></ul><h4>Acceptable alternatives</h4><p>Spinor-plus-ensemble or density-matrix methods are acceptable if one transverse statistic distinguishes them. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not use one basis histogram to certify purity or coherence. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-20": {
  "page": 42,
  "why": "<p><b>(a)</b> Use <i>U<sub>k</sub>(θ)=cos(θ/2)I-isin(θ/2)σ<sub>k</sub></i> and the initial column <i>(1,0)<sup>T</sup></i>. Every pulse must be translated into the same active convention before the product <i>U<sub>y</sub>(-π/2)U<sub>z</sub>(φ)U<sub>x</sub>(π/2)</i> is formed.</p><p><b>(b)</b> After the first two gates the column is <i>(e<sup>−iφ/2</sup>,-i e<sup>iφ/2</sup>)<sup>T</sup>/√(2)</i>. Multiplying by <i>U<sub>y</sub>(-π/2)</i> gives <i>C<sub>+</sub>=[e<sup>−iφ/2</sup>-i e<sup>iφ/2</sup>]/2</i> and <i>C<sub>-</sub>=[-e<sup>−iφ/2</sup>-i e<sup>iφ/2</sup>]/2</i>. Direct multiplication gives <i>C<sub>+</sub>=[e<sup>−iφ/2</sup>-i e<sup>iφ/2</sup>]/2</i> and <i>C<sub>-</sub>=[-e<sup>−iφ/2</sup>-i e<sup>iφ/2</sup>]/2</i>.</p><p><b>(c)</b> Absolute squares give <i>P(+z)=[1+sinφ]/2</i> and <i>P(-z)=[1-sinφ]/2</i>. They sum to one and convert the controllable <i>z</i>-phase into population; the steepest response occurs near <i>φ=0</i> modulo <i>π</i>. The cross terms yield <i>P(+z)=[1+sinφ]/2</i> and <i>P(-z)=[1-sinφ]/2</i>, which sum to one.</p><p><b>(d)</b> A common factor <i>e<sup>iδ</sup></i> multiplies both final amplitudes and cancels. An extra relative <i>z</i> phase shifts <i>φ</i>, moving the measured fringe. A common phase cancels from both absolute squares, while a relative <i>z</i> phase shifts <i>φ</i> and translates the measured fringe.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and conventions of Integrated spin-control audit; 1 point for the requested definitions; 1 point for the explicit result: Use <i>U<sub>k</sub>(θ)=cos(θ/2)I-isin(θ/2)σ<sub>k</sub></i> and the initial column <i>(1,0)<sup>T</sup></i>. Every pulse must be translated into the same active convention before the product <i>U<sub>y</sub>(-π/2)U<sub>z</sub>(φ)U<sub>x</sub>(π/2)</i> is formed.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting identity or matrix; 1 point for intermediate algebra specific to Integrated spin-control audit; 1 point for the derived result: After the first two gates the column is <i>(e<sup>−iφ/2</sup>,-i e<sup>iφ/2</sup>)<sup>T</sup>/√(2)</i>. Multiplying by <i>U<sub>y</sub>(-π/2)</i> gives <i>C<sub>+</sub>=[e<sup>−iφ/2</sup>-i e<sup>iφ/2</sup>]/2</i> and <i>C<sub>-</sub>=[-e<sup>−iφ/2</sup>-i e<sup>iφ/2</sup>]/2</i>. Direct multiplication gives <i>C<sub>+</sub>=[e<sup>−iφ/2</sup>-i e<sup>iφ/2</sup>]/2</i> and <i>C<sub>-</sub>=[-e<sup>−iφ/2</sup>-i e<sup>iφ/2</sup>]/2</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for normalization, unitarity, or limiting checks; 1 point for the interpretation: Absolute squares give <i>P(+z)=[1+sinφ]/2</i> and <i>P(-z)=[1-sinφ]/2</i>. They sum to one and convert the controllable <i>z</i>-phase into population; the steepest response occurs near <i>φ=0</i> modulo <i>π</i>. The cross terms yield <i>P(+z)=[1+sinφ]/2</i> and <i>P(-z)=[1-sinφ]/2</i>, which sum to one.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for its observable consequence; 1 point for the stated limitation or diagnostic: A common factor <i>e<sup>iδ</sup></i> multiplies both final amplitudes and cancels. An extra relative <i>z</i> phase shifts <i>φ</i>, moving the measured fringe. A common phase cancels from both absolute squares, while a relative <i>z</i> phase shifts <i>φ</i> and translates the measured fringe.</li></ul><h4>Acceptable alternatives</h4><p>Sequential state propagation or one precomputed product matrix is acceptable if both final amplitudes are displayed. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not discard relative phases before the final pulse converts them into populations. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 }
});
