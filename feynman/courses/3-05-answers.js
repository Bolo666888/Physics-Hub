Feynman.add('3-05', 'answers', {
 "MCQ-01": {
  "answer": "D",
  "page": 3,
  "why": "<p>The first magnet gives the three spin projections different transverse motions. The reversed middle magnet turns the paths back toward one another and the last magnet restores common exit motion. When the paths remain coherent, the experiment can compare their amplitudes without a surviving position or velocity record.</p>",
  "other": {
   "A": "<p>The defining spin-one result is three discrete channels.</p>",
   "B": "<p>The ideal exit is arranged to have common position and matched motion.</p>",
   "C": "<p>The paths are alternative components of one atom's state, not three new atoms.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 3,
  "why": "<p>The operator for the spin component along <span class=\"fl-inline\">S</span> has eigenvalues <span class=\"fl-inline\">m\\hbar</span>. For spin one the allowed integers run from <span class=\"fl-inline\">-1</span> to <span class=\"fl-inline\">+1</span>, giving</p><span class=\"fl-display\">m\\hbar\\in\\{-\\hbar,0,+\\hbar\\}.</span><p>The zero projection is a real analyzer outcome. The total angular momentum is still that of a spin-one particle.</p>",
  "other": {
   "A": "<p>The <span class=\"fl-inline\">m=0</span> projection is also a spin-one eigenvalue. In the ideal field geometry that central beam has no first-order deflection.</p>",
   "B": "<p>A continuous range describes classical projections. The quantum measurement selects one of the discrete eigenvalues of <span class=\"fl-inline\">J_S</span>.</p>",
   "C": "<p>Allowed neighboring projections differ by <span class=\"fl-inline\">\\hbar</span>. Half-integer endpoint values belong to a different spin representation.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 3,
  "why": "<p>For each prepared state <span class=\"fl-inline\">|iS\\rangle</span> record a column of amplitudes <span class=\"fl-inline\">\\langle jT|iS\\rangle</span> for the three possible <span class=\"fl-inline\">T</span> outcomes. Three inputs times three outputs give nine <b>entries</b>. Normalization and orthogonality constrain the entries, so they are not nine independently adjustable complex parameters.</p>",
  "other": {
   "B": "<p>A single prepared input gives three output amplitudes. Each of the other two inputs requires its own column.</p>",
   "C": "<p>Orthogonality constrains the entries, but the full table still has a position for each ordered input and output pair.</p>",
   "D": "<p>A third channel label would describe an extra intermediate stage. This table connects just the input and output bases.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 4,
  "why": "<p>For a spin-one <span class=\"fl-inline\">+S</span> input the magnitudes in the <span class=\"fl-inline\">T</span> basis are <span class=\"fl-inline\">\\cos^2(\\alpha/2)</span>, <span class=\"fl-inline\">|\\sin\\alpha|/\\sqrt2</span> and <span class=\"fl-inline\">\\sin^2(\\alpha/2)</span>. At <span class=\"fl-inline\">90^\\circ</span> this gives</p><span class=\"fl-display\">(1/2,\\ 1/\\sqrt2,\\ 1/2).</span><p>Squaring each magnitude gives <span class=\"fl-inline\">(1/4,1/2,1/4)</span>, which sums to one. A pure state can give several possible outcomes in a rotated basis.</p>",
  "other": {
   "A": "<p>An equal mixture would give this distribution along every axis. Here the prepared input is one specific spin state.</p>",
   "C": "<p>The central amplitude has magnitude <span class=\"fl-inline\">1/\\sqrt2</span> at this angle. Its probability is therefore one half.</p>",
   "D": "<p>An immediate test along the preparation axis gives this result. Rotating the test by a right angle mixes all three channels.</p>"
  }
 },
 "MCQ-05": {
  "answer": "A",
  "page": 4,
  "why": "<p>With rows labeling <span class=\"fl-inline\">T</span> outputs and columns labeling <span class=\"fl-inline\">S</span> inputs, the rotated <span class=\"fl-inline\">+S</span> column in the lesson's convention is</p><span class=\"fl-display\">\\begin{pmatrix}\\cos^2(\\alpha/2)\\\\-\\sin\\alpha/\\sqrt2\\\\\\sin^2(\\alpha/2)\\end{pmatrix}.</span><p>Read the middle component for <span class=\"fl-inline\">0T</span>. The sign belongs to the chosen phase convention. Any rephasing must be applied to every related amplitude.</p>",
  "other": {
   "B": "<p>This is the <span class=\"fl-inline\">+0</span> element. Transposition changes the angle to <span class=\"fl-inline\">-\\alpha</span>, so the odd sine reverses sign.</p>",
   "C": "<p>The squared magnitude gives the channel probability. It cannot carry the sign of the transition amplitude.</p>",
   "D": "<p>This is the <span class=\"fl-inline\">00</span> entry. It equals one at zero angle, when the transition from <span class=\"fl-inline\">+</span> to <span class=\"fl-inline\">0</span> must vanish.</p>"
  }
 },
 "MCQ-06": {
  "answer": "B",
  "page": 5,
  "why": "<p>Let <span class=\"fl-inline\">p</span> be the nonzero probability of passing the <span class=\"fl-inline\">0T</span> selector. The joint probability of passing it and reaching channel <span class=\"fl-inline\">rR</span> is <span class=\"fl-inline\">p|\\langle rR|0T\\rangle|^2</span>. Divide by <span class=\"fl-inline\">p</span> to find</p><span class=\"fl-display\">P(rR\\mid 0T)=|\\langle rR|0T\\rangle|^2.</span><p>The first preparation affects how many atoms reach the selector. All surviving atoms enter the final ideal analyzer in the same selected state.</p>",
  "other": {
   "A": "<p>The middle selection prepares <span class=\"fl-inline\">0T</span>. Keeping <span class=\"fl-inline\">S</span> and <span class=\"fl-inline\">R</span> fixed while changing <span class=\"fl-inline\">T</span> can change the final distribution.</p>",
   "C": "<p>This product scales the number reaching the final analyzer. It divides out when conditioning on arrival there.</p>",
   "D": "<p>Taking <span class=\"fl-inline\">R=T</span> gives a certain central result. The zero magnetic quantum number still specifies a pure state.</p>"
  }
 },
 "MCQ-07": {
  "answer": "D",
  "page": 5,
  "why": "<p>Selection of <span class=\"fl-inline\">tT</span> inserts the projector <span class=\"fl-inline\">|tT\\rangle\\langle tT|</span>. Sandwich it between the prepared ket and the final bra,</p><span class=\"fl-display\">\\mathcal A=\\langle rR|tT\\rangle\\langle tT|sS\\rangle.</span><p>Read the product from right to left in chronological order. Only after multiplying these successive amplitudes does the modulus square give the joint probability.</p>",
  "other": {
   "A": "<p>Addition combines alternatives leading to one final event. In this history the atom must complete both successive steps.</p>",
   "B": "<p>This is the probability for the selected sequence. It omits the complex phase needed in an amplitude.</p>",
   "C": "<p>Conjugating both overlaps gives the product for the reversed transitions. This need not equal the forward amplitude.</p>"
  }
 },
 "MCQ-08": {
  "answer": "C",
  "page": 5,
  "why": "<p>A successful ideal filter selects one nondegenerate spin projection <span class=\"fl-inline\">|iS\\rangle</span>. The same-axis overlaps are <span class=\"fl-inline\">\\langle jS|iS\\rangle=\\delta_{ji}</span>, so a retest must recover the selected channel with probability one. Leakage into either neighboring channel points to imperfect selection or intervening evolution.</p>",
  "other": {
   "A": "<p>Rotated probabilities need not be equal.</p>",
   "B": "<p>Real beams need not have zero spatial width.</p>",
   "D": "<p>Two coherent channels generally form a different state.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 6,
  "why": "<p>For equal transmission and matched paths, summing all intermediate spin projections inserts the identity,</p><span class=\"fl-display\">\\sum_{t}|tT\\rangle\\langle tT|=I.</span><p>The final amplitude is unchanged up to a common phase. Unequal phases, loss or orthogonal path records can change the action even if every mask is open.</p>",
  "other": {
   "B": "<p>Permanent orthogonal records leave a distinguishable alternative for each path. Ignoring those records removes the interference terms required for coherent recombination.</p>",
   "C": "<p>Identical path intensities still allow relative phase shifts. For example, a sign change in just one amplitude leaves its intensity unchanged while changing later interference.</p>",
   "D": "<p>A blocked path removes a term from the completeness sum even when nobody examines the apparatus.</p>"
  }
 },
 "MCQ-10": {
  "answer": "D",
  "page": 6,
  "why": "<p>Suppose the three paths contribute <span class=\"fl-inline\">1/4</span>, <span class=\"fl-inline\">-1/2</span> and <span class=\"fl-inline\">1/4</span> to one final channel. The outer path alone gives <span class=\"fl-inline\">1/16</span>, while all three give</p><span class=\"fl-display\">\\left|\\frac14-\\frac12+\\frac14\\right|^2=0.</span><p>Destructive interference removes this particular outcome. With lossless recombination the remaining probability goes to other channels.</p>",
  "other": {
   "A": "<p>The effect needs no new path force.</p>",
   "B": "<p>Detector efficiency is not divided by path count.</p>",
   "C": "<p>Only the sum over all final outputs is constrained.</p>"
  }
 },
 "MCQ-11": {
  "answer": "C",
  "page": 7,
  "why": "<p>For the lesson's right-angle rotation the <span class=\"fl-inline\">+S</span> column is <span class=\"fl-inline\">(1/2,-1/\\sqrt2,1/2)</span> and the <span class=\"fl-inline\">0S</span> column is <span class=\"fl-inline\">(1/\\sqrt2,0,-1/\\sqrt2)</span>. Multiply matching entries and add,</p><span class=\"fl-display\">\\mathcal A_{0S}=\\frac1{2\\sqrt2}+0-\\frac1{2\\sqrt2}=0.</span><p>The balanced intermediate apparatus restores the input, so this orthogonal output is dark.</p>",
  "other": {
   "A": "<p>Summing the magnitudes of the two outer contributions misses their opposite signs. Each has magnitude <span class=\"fl-inline\">1/(2\\sqrt2)</span>.</p>",
   "B": "<p>The two outer contributions have individual squared magnitudes <span class=\"fl-inline\">1/8</span>. Adding those gives the probability for distinguishable paths, while this experiment recombines them coherently.</p>",
   "D": "<p>The balanced device returns the atom to <span class=\"fl-inline\">+S</span>. A unit return amplitude belongs to that channel, which is orthogonal to <span class=\"fl-inline\">0S</span>.</p>"
  }
 },
 "MCQ-12": {
  "answer": "B",
  "page": 7,
  "why": "<p>Orthonormality and completeness give <span class=\"fl-inline\">\\sum_i|i\\rangle\\langle i|=I</span>. Insert that operator between the final bra and prepared ket,</p><span class=\"fl-display\">\\langle\\chi|\\phi\\rangle=\\sum_i\\langle\\chi|i\\rangle\\langle i|\\phi\\rangle.</span><p>The product is the amplitude for one route. The coherent sum accounts for every intermediate channel exactly once.</p>",
  "other": {
   "A": "<p>This is real and nonnegative for every input. An amplitude can be complex and requires the relative phases of the different terms.</p>",
   "C": "<p>An intermediate route requires passing both transitions. The route vanishes when either transition vanishes, a property a sum of the two factors lacks.</p>",
   "D": "<p>The test state enters as a bra. Conjugate <span class=\"fl-inline\">\\langle i|\\chi\\rangle</span> to obtain the factor <span class=\"fl-inline\">\\langle\\chi|i\\rangle</span>.</p>"
  }
 },
 "MCQ-13": {
  "answer": "A",
  "page": 8,
  "why": "<p>The Kronecker delta distinguishes equal indices from unequal ones,</p><span class=\"fl-display\">\\langle j|i\\rangle=\\begin{cases}1&amp;j=i,\\\\0&amp;j\\ne i.\\end{cases}</span><p>Squaring the modulus gives the same two numbers. The selected channel is certain in an immediate retest and all other channels are excluded.</p>",
  "other": {
   "B": "<p>Three channels determine the number of entries. Repeating the same filter on a selected eigenstate gives a definite outcome, not an equal spread.</p>",
   "C": "<p>A normalized state has overlap one with itself. A zero diagonal entry would imply that state has zero norm.</p>",
   "D": "<p>The labels <span class=\"fl-inline\">+</span> and <span class=\"fl-inline\">-</span> are distinct just as <span class=\"fl-inline\">+</span> and <span class=\"fl-inline\">0</span> are. Both different-label overlaps vanish.</p>"
  }
 },
 "MCQ-14": {
  "answer": "C",
  "page": 8,
  "why": "<p>Project the normalized input onto <span class=\"fl-inline\">\\langle0S|</span>. The positive and negative components vanish by orthogonality, leaving <span class=\"fl-inline\">\\langle0S|\\psi\\rangle=c_0</span>. The Born rule gives</p><span class=\"fl-display\">P(0S)=c_0^*c_0=|c_0|^2.</span><p>For example, <span class=\"fl-inline\">c_0=i/2</span> gives <span class=\"fl-inline\">1/4</span> even though the amplitude itself is imaginary.</p>",
  "other": {
   "A": "<p>A component can be negative or complex, while a probability must be a real number between zero and one.</p>",
   "B": "<p>These are the two other outcomes. For a normalized input their sum is the probability of missing <span class=\"fl-inline\">0S</span>.</p>",
   "D": "<p>The three entries correspond to different output labels. The central-channel projector selects <span class=\"fl-inline\">c_0</span> alone.</p>"
  }
 },
 "MCQ-15": {
  "answer": "A",
  "page": 8,
  "why": "<p>Each of the three direct counts has probability <span class=\"fl-inline\">1/3</span> in either state. Their overlap is <span class=\"fl-inline\">(1+1-1)/3=1/3</span>. Testing against the first state would therefore accept the first with probability one and the second with probability <span class=\"fl-inline\">1/9</span>. A coherent measurement reveals the relative sign.</p>",
  "other": {
   "B": "<p>Relative phases are part of a pure state.</p>",
   "C": "<p>Equal populations do not imply a mixture.</p>",
   "D": "<p>The calculated overlap is not zero.</p>"
  }
 },
 "MCQ-16": {
  "answer": "D",
  "page": 9,
  "why": "<p>Feed <span class=\"fl-inline\">|i\\rangle</span> into the apparatus. Its output in the chosen basis is</p><span class=\"fl-display\">A|i\\rangle=\\sum_j|j\\rangle A_{ji}.</span><p>The <span class=\"fl-inline\">i</span>th column contains three complex output amplitudes. Repeating for all three input states gives the nine entries needed to propagate any coherent superposition by linearity.</p>",
  "other": {
   "A": "<p>Squaring entry magnitudes gives conditional channel weights. The complex entries also retain the phases needed for a subsequent apparatus.</p>",
   "B": "<p>Most bases do not diagonalize <span class=\"fl-inline\">A</span>. Off-diagonal entries can transfer amplitude between different basis labels.</p>",
   "C": "<p>An orthonormal basis has the identity overlap matrix. The insertion of <span class=\"fl-inline\">A</span> allows the outgoing state to differ from its input.</p>"
  }
 },
 "MCQ-17": {
  "answer": "B",
  "page": 9,
  "why": "<p>For input column <span class=\"fl-inline\">c</span>, the first output is <span class=\"fl-inline\">Ac</span>. Feeding it to the second apparatus gives <span class=\"fl-inline\">B(Ac)=(BA)c</span>. In components,</p><span class=\"fl-display\">(BA)_{ji}=\\sum_k B_{jk}A_{ki}.</span><p>Here the intermediate index <span class=\"fl-inline\">k</span> labels the output of <span class=\"fl-inline\">A</span> and the input of <span class=\"fl-inline\">B</span>. Its contributions add coherently.</p>",
  "other": {
   "A": "<p>Applying <span class=\"fl-inline\">AB</span> to a column gives <span class=\"fl-inline\">A(Bc)</span>, with <span class=\"fl-inline\">B</span> acting first. Exchanging the devices can change the result.</p>",
   "C": "<p>Acting with <span class=\"fl-inline\">A+B</span> gives <span class=\"fl-inline\">Ac+Bc</span>. This combines two outputs from the same input instead of sending <span class=\"fl-inline\">Ac</span> through the next device.</p>",
   "D": "<p>The second apparatus is specified by <span class=\"fl-inline\">B</span>. For a unitary device the adjoint would undo its action, which is a different sequence in general.</p>"
  }
 },
 "MCQ-18": {
  "answer": "C",
  "page": 10,
  "why": "<p>Expand the physical ket as <span class=\"fl-inline\">|\\psi\\rangle=\\sum_i |iS\\rangle c_i</span>. Taking its overlap with the new basis state gives</p><span class=\"fl-display\">c'_j=\\langle jT|\\psi\\rangle</span><span class=\"fl-display\">=\\sum_i\\langle jT|iS\\rangle c_i=\\sum_i U_{ji}c_i.</span><p>The chosen definition puts the new output label on the row. The physical state is unchanged by expressing it in different coordinates.</p>",
  "other": {
   "A": "<p>Squaring the overlaps discards relative phase. A component transformation must preserve the phase information that allows cancellation.</p>",
   "B": "<p>A ket can stay fixed while its projections on new basis vectors change. A single nonzero input component may spread across several output labels.</p>",
   "D": "<p>This interchanges row and column. In the given definition the <span class=\"fl-inline\">T</span> test is the row and the <span class=\"fl-inline\">S</span> input is the column.</p>"
  }
 },
 "MCQ-19": {
  "answer": "B",
  "page": 10,
  "why": "<p>The lesson's first row is <span class=\"fl-inline\">(\\cos^2(\\alpha/2),\\sin\\alpha/\\sqrt2,\\sin^2(\\alpha/2))</span>. At <span class=\"fl-inline\">\\alpha=\\pi/2</span> it reduces to</p><span class=\"fl-display\">\\left(\\frac12,\\frac1{\\sqrt2},\\frac12\\right).</span><p>The middle sign is positive. Interchanging the input and output roles would read the first column, which has the opposite middle sign.</p>",
  "other": {
   "A": "<p>These are the entries down the <span class=\"fl-inline\">+S</span> column. The <span class=\"fl-inline\">+T</span> row uses <span class=\"fl-inline\">d_{+0}=+\\sin\\alpha/\\sqrt2</span>.</p>",
   "C": "<p>A vanishing middle entry would forbid the transition from <span class=\"fl-inline\">0S</span> to <span class=\"fl-inline\">+T</span>. At this angle its probability is <span class=\"fl-inline\">1/2</span>.</p>",
   "D": "<p>These are the squared magnitudes. Squaring them again gives a row norm squared of <span class=\"fl-inline\">3/8</span>, in conflict with unitarity.</p>"
  }
 },
 "MCQ-20": {
  "answer": "C",
  "page": 10,
  "why": "<p>The question rotates the analyzer axes. In this passive convention the component with projection <span class=\"fl-inline\">m</span> acquires <span class=\"fl-inline\">e^{im\\beta}</span>. For <span class=\"fl-inline\">m=+1,0,-1</span> the column becomes</p><span class=\"fl-display\">\\begin{pmatrix}e^{i\\beta}c_+\\\\c_0\\\\e^{-i\\beta}c_-\\end{pmatrix}.</span><p>Each magnitude stays fixed. An active rotation of the state through the same angle uses the inverse phases.</p>",
  "other": {
   "A": "<p>This is the active state rotation. A change of the coordinate axes uses the inverse operation on the components.</p>",
   "B": "<p>A common factor would preserve all relative phases. The three projections have different values of <span class=\"fl-inline\">m</span>, so their factors depend on <span class=\"fl-inline\">m</span>.</p>",
   "D": "<p>Half angles apply to projections <span class=\"fl-inline\">\\pm\\hbar/2</span>. A spin-one basis has outer projections <span class=\"fl-inline\">\\pm\\hbar</span>.</p>"
  }
 },
 "MCQ-21": {
  "answer": "A",
  "page": 11,
  "why": "<p>The chapter uses the differences and sums of the outer components with a relative factor of <span class=\"fl-inline\">i</span>,</p><span class=\"fl-display\">C_x=\\frac{C_--C_+}{\\sqrt2},\\qquad C_y=-i\\frac{C_++C_-}{\\sqrt2},</span><span class=\"fl-display\">C_z=C_0.</span><p>For example, inserting <span class=\"fl-inline\">C_\\pm'=e^{\\pm i\\beta}C_\\pm</span> gives <span class=\"fl-inline\">C_x'=C_x\\cos\\beta+C_y\\sin\\beta</span> and <span class=\"fl-inline\">C_y'=-C_x\\sin\\beta+C_y\\cos\\beta</span>. These are the passive Cartesian rotation formulas.</p>",
  "other": {
   "B": "<p>In a rotation about <span class=\"fl-inline\">z</span>, <span class=\"fl-inline\">C_-</span> acquires a phase. A Cartesian <span class=\"fl-inline\">z</span> component must remain fixed under this rotation.</p>",
   "C": "<p>Squared magnitudes discard relative phase. A rotation about <span class=\"fl-inline\">z</span> can mix Cartesian <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">y</span> components while leaving all three spin probabilities unchanged.</p>",
   "D": "<p>Setting all outputs equal collapses three independent components to one number. A change of basis must be invertible.</p>"
  }
 },
 "MCQ-22": {
  "answer": "C",
  "page": 11,
  "why": "<p>Each of the <span class=\"fl-inline\">n</span> basis vectors contributes one complex coefficient to a state. A linear apparatus must specify <span class=\"fl-inline\">n</span> output coefficients for each of <span class=\"fl-inline\">n</span> independent inputs,</p><span class=\"fl-display\">A|i\\rangle=\\sum_{j=1}^n A_{ji}|j\\rangle.</span><p>This gives <span class=\"fl-inline\">n</span> state entries and <span class=\"fl-inline\">n^2</span> matrix entries. Normalization or unitarity can constrain their independent values.</p>",
  "other": {
   "A": "<p>A state column has only one coefficient per basis ket. A list of <span class=\"fl-inline\">n</span> eigenvalues alone generally cannot specify an apparatus in the chosen basis.</p>",
   "B": "<p>This would allow only one number per input for the apparatus. A general input basis ket can lead to amplitudes in every output channel.</p>",
   "D": "<p>A density matrix has <span class=\"fl-inline\">n^2</span> entries, but the question asks for a state vector and its <span class=\"fl-inline\">n</span> expansion coefficients.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 12,
  "why": "<p>For a definite input <span class=\"fl-inline\">i</span> the test succeeds with probability <span class=\"fl-inline\">|\\langle\\chi|A|iS\\rangle|^2</span>. The unpolarized ensemble uses each input with weight <span class=\"fl-inline\">1/3</span>. Average the three conditional probabilities,</p><span class=\"fl-display\">P(\\chi)=\\frac13\\sum_i|\\langle\\chi|A|iS\\rangle|^2.</span><p>There are no fixed relative phases between the separately prepared members of the mixture.</p>",
  "other": {
   "A": "<p>This expression includes cross terms between different initial preparations. It describes a coherent equal superposition in the stated phase convention.</p>",
   "C": "<p>A magnitude alone scales linearly with the transmitted field. A probability must scale as its squared magnitude, with each input weighted separately.</p>",
   "D": "<p>This gives each distinct preparation weight one. The source delivers only one atom per trial with probability <span class=\"fl-inline\">1/3</span> of each input.</p>"
  }
 },
 "MCQ-24": {
  "answer": "D",
  "page": 12,
  "why": "<p>Each of the three inputs has squared overlap <span class=\"fl-inline\">1/3</span> with the test. The classical input weights are also <span class=\"fl-inline\">1/3</span>, giving</p><span class=\"fl-display\">P=\\frac13\\left(\\frac13+\\frac13+\\frac13\\right)=\\frac13.</span><p>The negative sign would matter for a coherent superposition. It disappears from each separate conditional probability here.</p>",
  "other": {
   "A": "<p>This is the square of the sum of the signed contributions for a coherent input <span class=\"fl-inline\">(1,1,1)/\\sqrt3</span>. A mixture supplies no such fixed relative phases.</p>",
   "B": "<p>The three squared overlaps sum to one before weighting. Each prepared input occurs in only a third of the trials.</p>",
   "C": "<p>The minus sign disappears when its own squared magnitude is formed. Each input contributes a positive probability to the mixture.</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 12,
  "why": "<p>The selected branch is <span class=\"fl-inline\">P_t|\\psi\\rangle=|t\\rangle\\langle t|\\psi\\rangle</span>. Its squared norm is the probability <span class=\"fl-inline\">p=|\\langle t|\\psi\\rangle|^2</span>. If <span class=\"fl-inline\">p&gt;0</span>, the normalized transmitted ket is</p><span class=\"fl-display\">|\\psi_{\\rm out}\\rangle=\\frac{P_t|\\psi\\rangle}{\\sqrt p}.</span><p>It equals <span class=\"fl-inline\">|t\\rangle</span> up to a common phase. There is no transmitted state to normalize when <span class=\"fl-inline\">p=0</span>.</p>",
  "other": {
   "A": "<p>This would retain the blocked components unless the input was already entirely in the selected channel.</p>",
   "B": "<p>Summing all projected branches describes an unread measurement that keeps all outcomes. Here only one outcome survives.</p>",
   "C": "<p>A phase-only operation cannot remove a nonzero component in a blocked path.</p>"
  }
 },
 "MCQ-26": {
  "answer": "C",
  "page": 13,
  "why": "<p>Conditional on passing the first selector, the normalized input to the second is <span class=\"fl-inline\">|{+}S\\rangle</span>. With no intervening evolution,</p><span class=\"fl-display\">P({+}S\\mid {+}S)=|\\langle{+}S|{+}S\\rangle|^2=1.</span><p>The probability refers to the selected beam. The first filter may have rejected a fraction of the original atoms.</p>",
  "other": {
   "A": "<p>This would describe the first selection from an unpolarized ensemble. Conditioning on that selection changes the input to the next device.</p>",
   "B": "<p>A half probability can arise in a rotated analyzer. Aligned analyzers test exactly the same projection.</p>",
   "D": "<p>A zero result would require the second test state to be orthogonal to the prepared state. Here their overlap has magnitude one.</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 13,
  "why": "<p>The center path carries the eigenstate <span class=\"fl-inline\">|0S\\rangle</span> with component <span class=\"fl-inline\">S_S=0</span>. Selecting it and immediately repeating the same measurement returns zero with certainty. An equal mixture of <span class=\"fl-inline\">|{+}S\\rangle</span> and <span class=\"fl-inline\">|{-}S\\rangle</span> would instead give only outer outcomes, despite having the same mean projection.</p>",
  "other": {
   "B": "<p>The apparatus assigns it a definite quantum outcome.</p>",
   "C": "<p>A mixture and a pure zero state behave differently in later analyzers.</p>",
   "D": "<p>Collimation improves paths but does not remove the zero eigenvalue.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 14,
  "why": "<p>A complete set of analyzer channels has <span class=\"fl-inline\">\\sum_j|jT\\rangle\\langle jT|=I</span>. Take the expectation in the normalized prepared state,</p><span class=\"fl-display\">\\sum_j|\\langle jT|iS\\rangle|^2=\\langle iS|I|iS\\rangle=1.</span><p>The moduli squared are probabilities of mutually exclusive outputs. No comparable rule requires summing their signed amplitudes to one.</p>",
  "other": {
   "A": "<p>Rephasing even one basis vector changes its coefficient. A signed sum need not stay fixed.</p>",
   "C": "<p>Two equally likely channels each have amplitude magnitude <span class=\"fl-inline\">1/\\sqrt2</span>, so their magnitudes sum to <span class=\"fl-inline\">\\sqrt2</span>.</p>",
   "D": "<p>Aligned states can give a certain positive result. Turning the analyzer generally redistributes probability among all three channels.</p>"
  }
 },
 "MCQ-29": {
  "answer": "C",
  "page": 14,
  "why": "<p>At <span class=\"fl-inline\">\\alpha=60^\\circ</span> the positive-to-positive amplitude in the real rotation convention is</p><span class=\"fl-display\">\\cos^2(30^\\circ)=\\left(\\frac{\\sqrt3}{2}\\right)^2=\\frac34.</span><p>One more square gives <span class=\"fl-inline\">P({+}T\\mid{+}S)=9/16</span>. The center and opposite channels carry <span class=\"fl-inline\">6/16</span> and <span class=\"fl-inline\">1/16</span>, completing the probability.</p>",
  "other": {
   "A": "<p>This is the overlap <span class=\"fl-inline\">\\cos^2(30^\\circ)</span>. Taking its squared magnitude gives the probability of the positive outcome.</p>",
   "B": "<p>The middle path has probability <span class=\"fl-inline\">\\sin^2(60^\\circ)/2=3/8</span>. Its angular dependence differs from that of either outer path.</p>",
   "D": "<p>The opposite projection uses <span class=\"fl-inline\">\\sin^4(30^\\circ)=1/16</span>. The positive projection survives with certainty as the angle approaches zero.</p>"
  }
 },
 "MCQ-30": {
  "answer": "B",
  "page": 14,
  "why": "<p>Both signs of <span class=\"fl-inline\">1/\\sqrt2</span> yield probability <span class=\"fl-inline\">1/2</span> at the central detector. A coherent sum with a reference <span class=\"fl-inline\">b</span> instead contains</p><span class=\"fl-display\">|a+b|^2=|a|^2+|b|^2+2\\operatorname{Re}(a^*b).</span><p>Changing just <span class=\"fl-inline\">a</span> to <span class=\"fl-inline\">-a</span> can reverse that last term. A consistent basis rephasing also changes the matching downstream amplitude, leaving all physical predictions invariant.</p>",
  "other": {
   "A": "<p>Only the one path has changed phase. A common phase of the whole state would leave all interference patterns unchanged.</p>",
   "C": "<p>Both real amplitudes have squared magnitude <span class=\"fl-inline\">1/2</span>. A counting probability cannot acquire a minus sign.</p>",
   "D": "<p>Changing the central sign preserves all three individual magnitudes. The central overlap is still nonzero.</p>"
  }
 },
 "MCQ-31": {
  "answer": "D",
  "page": 15,
  "why": "<p>For either input the joint probability is the chance of passing <span class=\"fl-inline\">0T</span> multiplied by the conditional chance of subsequently passing <span class=\"fl-inline\">+R</span>. Therefore</p><span class=\"fl-display\">0.20(1/4)=0.050,\\qquad 0.45(1/4)=0.1125.</span><p>Among survivors the final fraction is the same. Relative to the incident beams the throughputs differ.</p>",
  "other": {
   "A": "<p>A quarter of each surviving beam passes the second filter. The requested fractions use the original incident counts as denominators.</p>",
   "B": "<p>These fractions reach the intermediate channel. Three quarters of each group then fail the final selection.</p>",
   "C": "<p>Multiplying by <span class=\"fl-inline\">3/4</span> counts the atoms rejected at the second stage after passing the first one.</p>"
  }
 },
 "MCQ-32": {
  "answer": "D",
  "page": 15,
  "why": "<p>In the ideal selected sequence, write <span class=\"fl-inline\">p=|\\langle tT|sS\\rangle|^2</span>. Provided the denominator is nonzero, the joint-probability ratio reduces to</p><span class=\"fl-display\">\\frac{p|\\langle rR|tT\\rangle|^2}{p|\\langle qR|tT\\rangle|^2}</span><span class=\"fl-display\">=\\frac{|\\langle rR|tT\\rangle|^2}{|\\langle qR|tT\\rangle|^2}.</span><p>The original <span class=\"fl-inline\">S</span> label appears only through the canceled factor.</p>",
  "other": {
   "A": "<p>If the two analyzer axes coincide, the <span class=\"fl-inline\">T</span> filter accepts one <span class=\"fl-inline\">S</span> projection with certainty and rejects the others.</p>",
   "B": "<p>A selected state can have unequal overlaps with <span class=\"fl-inline\">rR</span> and <span class=\"fl-inline\">qR</span>. Independence of the input does not require a ratio of one.</p>",
   "C": "<p>An ideal single-channel filter prepares <span class=\"fl-inline\">|tT\\rangle</span> from any input that passes it. The output spin need not equal the input spin.</p>"
  }
 },
 "MCQ-33": {
  "answer": "B",
  "page": 16,
  "why": "<p>A mask selects a spatial window. If several spin projections have wave packets in that window, the transmitted beam can retain spin correlated with its motion. A repeated analyzer can then detect unwanted channels. Their counts provide an experimental estimate of leakage.</p>",
  "other": {
   "A": "<p>The weights depend on the incident amplitudes and on how much of each wave packet passes the mask. Spatial overlap alone fixes neither.</p>",
   "C": "<p>An ideal analyzer separates the three orthogonal spin projections. An outer component cannot cancel the central projection in that measurement.</p>",
   "D": "<p>A spatial opening transmits every wave packet in its window, including tails associated with other spin projections.</p>"
  }
 },
 "MCQ-34": {
  "answer": "D",
  "page": 16,
  "why": "<p>Put <span class=\"fl-inline\">P_0=|0T\\rangle\\langle0T|</span>. The phase shifter and balanced recombiner implement</p><span class=\"fl-display\">U=I+(e^{i\\delta}-1)P_0.</span><p>The middle component acquires a phase of unit magnitude. The <span class=\"fl-inline\">T</span> probabilities stay fixed, but an analyzer mixing this path with either unaffected component can reveal the relative phase.</p>",
  "other": {
   "A": "<p>Multiplication by a unit complex number preserves norm. A later analyzer may redistribute counts, but summing over its outputs recovers the full intensity.</p>",
   "B": "<p>An isolated middle-path detector sees <span class=\"fl-inline\">|e^{i\\delta}c_0|^2=|c_0|^2</span> regardless of the phase.</p>",
   "C": "<p>A fixed phase leaves a definite relative phase. Averaging over random phases would be a different operation.</p>"
  }
 },
 "MCQ-35": {
  "answer": "C",
  "page": 17,
  "why": "<p>Write the final-channel amplitude together with the records as <span class=\"fl-inline\">\\sum_j a_j|m_j\\rangle</span>. Ignoring the records means evaluating the full norm,</p><span class=\"fl-display\">P=\\sum_{i,j}a_i^*a_j\\langle m_i|m_j\\rangle.</span><p>Orthogonal normalized records have <span class=\"fl-inline\">\\langle m_i|m_j\\rangle=\\delta_{ij}</span>, leaving <span class=\"fl-inline\">\\sum_j|a_j|^2</span>. The physical distinguishability persists without an observer reading the record.</p>",
  "other": {
   "A": "<p>This expression allows interference as if all three marker states coincided. Orthogonal records suppress the cross terms.</p>",
   "B": "<p>Adding magnitudes first would make every cross term positive, even when the paths leave distinguishable records.</p>",
   "D": "<p>The route amplitudes already include the probabilities of entering their paths. An additional average would lose two thirds of the total probability.</p>"
  }
 },
 "MCQ-36": {
  "answer": "C",
  "page": 17,
  "why": "<p>To return to the original state the reverse amplitude is the conjugate of the outward one. Thus each path contributes a positive squared overlap to the return amplitude,</p><span class=\"fl-display\">\\mathcal A_{+S}=\\frac14+\\frac12+\\frac14=1.</span><p>Here the paths have no relative phase shifts and the common phase has been set to zero.</p>",
  "other": {
   "A": "<p>A path with a negative outward overlap also has a negative return overlap in this convention. Its two signs cancel in the product.</p>",
   "B": "<p>Each path contributes a squared overlap. The weights at this angle are <span class=\"fl-inline\">1/4,1/2,1/4</span>, and no averaging factor enters their sum.</p>",
   "D": "<p>Squaring each return contribution before summing gives <span class=\"fl-inline\">1/16+1/4+1/16</span>. That is the return probability if a record distinguishes the paths.</p>"
  }
 },
 "MCQ-37": {
  "answer": "A",
  "page": 17,
  "why": "<p>Omitting channel <span class=\"fl-inline\">m</span> replaces the identity with <span class=\"fl-inline\">I-|m\\rangle\\langle m|</span>. The reconstructed amplitude becomes</p><span class=\"fl-display\">\\langle f|i\\rangle-\\langle f|m\\rangle\\langle m|i\\rangle.</span><p>If this omission is made for all final states, their total probability is <span class=\"fl-inline\">1-|\\langle m|i\\rangle|^2</span>. The omission is harmless to a particular amplitude only when its removed contribution vanishes.</p>",
  "other": {
   "B": "<p>The partial sum over intermediate states acts as a projector. The discarded component's norm is missing from the output.</p>",
   "C": "<p>The squared norm of the discarded component is already <span class=\"fl-inline\">p</span>. The surviving norm squared needs no further square.</p>",
   "D": "<p>The removed amplitude has magnitude <span class=\"fl-inline\">\\sqrt p</span>. Orthogonal components contribute their squared magnitudes to the normalization.</p>"
  }
 },
 "MCQ-38": {
  "answer": "C",
  "page": 18,
  "why": "<p>In an orthonormal basis <span class=\"fl-inline\">\\langle\\phi|\\chi\\rangle=\\sum_j\\phi_j^*\\chi_j</span>. Reverse the states and conjugate,</p><span class=\"fl-display\">\\langle\\chi|\\phi\\rangle^*=\\sum_j\\chi_j\\phi_j^*=\\langle\\phi|\\chi\\rangle.</span><p>A purely imaginary overlap such as <span class=\"fl-inline\">i/2</span> becomes <span class=\"fl-inline\">-i/2</span> on reversal. Either direction gives probability <span class=\"fl-inline\">1/4</span>.</p>",
  "other": {
   "A": "<p>Real overlaps satisfy this equality, but reversing a purely imaginary nonzero overlap changes its sign.</p>",
   "B": "<p>Using the same normalized ket on both sides would give <span class=\"fl-inline\">1=-1</span>. Only the imaginary part reverses sign.</p>",
   "D": "<p>The squared magnitude gives a real transition probability. It discards the phase of the overlap and generally changes its magnitude.</p>"
  }
 },
 "MCQ-39": {
  "answer": "A",
  "page": 18,
  "why": "<p>Any final bra acts linearly on a prepared ket. Multiplying the entire ket by <span class=\"fl-inline\">e^{i\\gamma}</span> sends each amplitude <span class=\"fl-inline\">a</span> to <span class=\"fl-inline\">e^{i\\gamma}a</span>, so</p><span class=\"fl-display\">|e^{i\\gamma}a|^2=e^{-i\\gamma}e^{i\\gamma}|a|^2=|a|^2.</span><p>Only changing phases relative to one another could alter the interference.</p>",
  "other": {
   "B": "<p>A projection in a new basis is a linear combination of the components. The same factor comes out of every sum.</p>",
   "C": "<p>The operation preserves each component's magnitude and cannot equalize unequal populations.</p>",
   "D": "<p>The imaginary part of the phase also contributes. Its <span class=\"fl-inline\">\\sin^2\\gamma</span> term brings the factor back to one.</p>"
  }
 },
 "MCQ-40": {
  "answer": "A",
  "page": 19,
  "why": "<p>The matching products of test and preparation amplitudes are <span class=\"fl-inline\">1/3,1/3,-1/3</span>. Sum these before squaring,</p><span class=\"fl-display\">\\mathcal A=\\frac{1+1-1}{3}=\\frac13,</span><span class=\"fl-display\">P=|\\mathcal A|^2=\\frac19.</span><p>An incoherent mixture with the same direct populations would give <span class=\"fl-inline\">1/3</span> because its three contributions add as probabilities.</p>",
  "other": {
   "B": "<p>This is the overlap amplitude. The probability requires its squared magnitude, even when the overlap is real and positive.</p>",
   "C": "<p>Matching magnitudes do not guarantee equal kets up to a common phase. The relative minus sign changes the projection.</p>",
   "D": "<p>One negative path cancels one of the two positive paths. A third contribution of <span class=\"fl-inline\">1/3</span> remains.</p>"
  }
 },
 "MCQ-41": {
  "answer": "B",
  "page": 19,
  "why": "<p>Insert the identity to the left and to the right of <span class=\"fl-inline\">A</span>. First resolve the prepared ket and then project each output on the test state,</p><span class=\"fl-display\">\\langle\\chi|A|\\phi\\rangle</span><span class=\"fl-display\">=\\sum_{i,j}\\langle\\chi|j\\rangle A_{ji}\\langle i|\\phi\\rangle.</span><p>Each term is one connected route from the input through the apparatus to the final test. Sum the products before computing a probability.</p>",
  "other": {
   "A": "<p>An input <span class=\"fl-inline\">i</span> and output <span class=\"fl-inline\">j</span> require row <span class=\"fl-inline\">j</span>, column <span class=\"fl-inline\">i</span>. Swapping the indices would apply the transpose of <span class=\"fl-inline\">A</span>.</p>",
   "C": "<p>The final test acts as a bra. Reversing its overlap conjugates the factor involving <span class=\"fl-inline\">\\chi</span>.</p>",
   "D": "<p>This sum discards interference between routes and has the form of a probability. The requested amplitude retains the complex products.</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 19,
  "why": "<p>Consider projectors <span class=\"fl-inline\">A</span> onto <span class=\"fl-inline\">|0\\rangle</span> and <span class=\"fl-inline\">B</span> onto <span class=\"fl-inline\">(|0\\rangle+|1\\rangle)/\\sqrt2</span>. Starting with <span class=\"fl-inline\">|0\\rangle</span>, passing <span class=\"fl-inline\">A</span> first costs no intensity, then <span class=\"fl-inline\">B</span> passes half. In reverse order the fraction is <span class=\"fl-inline\">(1/2)(1/2)=1/4</span>. This illustrates the effect of filter order. Some inputs or measurements can still give equal counts.</p>",
  "other": {
   "A": "<p>Some inputs give equal throughputs. For example, a state orthogonal to both selected spin-one states is blocked in either order.</p>",
   "B": "<p>Each projector preserves or decreases the norm. Applying two projections in either order cannot amplify a beam.</p>",
   "D": "<p>Both products compare operators in one common space. The issue is whether the products agree when the order is reversed.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 20,
  "why": "<p>Use <span class=\"fl-inline\">U_{ji}=\\langle jT|iS\\rangle</span> and sum the overlaps of columns <span class=\"fl-inline\">a,b</span>,</p><span class=\"fl-display\">(U^\\dagger U)_{ab}</span><span class=\"fl-display\">=\\sum_j\\langle aS|jT\\rangle\\langle jT|bS\\rangle</span><span class=\"fl-display\">=\\langle aS|bS\\rangle=\\delta_{ab}.</span><p>Completeness in the other basis gives <span class=\"fl-inline\">UU^\\dagger=I</span> as well. The transformation therefore preserves both norms and inner products.</p>",
  "other": {
   "B": "<p>In three dimensions three unit magnitudes in a column would give total probability three. It is the column norm that equals one.</p>",
   "C": "<p>A rotation generally spreads a projection eigenstate over several new channels. A unitary matrix can have nonzero off-diagonal entries.</p>",
   "D": "<p>Rephasing one basis vector changes the sum of the components. Unitarity preserves the inner product, including the squared norm.</p>"
  }
 },
 "MCQ-44": {
  "answer": "A",
  "page": 20,
  "why": "<p>For instance, the first and last columns of the right-angle rotation have inner product</p><span class=\"fl-display\">\\tfrac14-\\tfrac12+\\tfrac14=0.</span><p>An incorrect sign in one middle entry can change this sum to one while leaving every individual outcome probability unchanged. A consistent phase on a whole row or column preserves orthogonality.</p>",
  "other": {
   "B": "<p>A row norm depends on squared magnitudes. Flipping one entry's sign leaves that check unchanged.</p>",
   "C": "<p>The total tests the sum of the three column norms squared. It cannot see the relative signs between columns.</p>",
   "D": "<p>A population measurement squares each entry separately. A test of relative phase needs terms containing products of different entries.</p>"
  }
 },
 "MCQ-45": {
  "answer": "B",
  "page": 21,
  "why": "<p>Take <span class=\"fl-inline\">(|{+}S\\rangle+|{-}S\\rangle)/\\sqrt2</span> and reverse the sign of its second component. Both states have <span class=\"fl-inline\">S</span> populations <span class=\"fl-inline\">(1/2,0,1/2)</span>. Yet their inner product is <span class=\"fl-inline\">(1-1)/2=0</span>. A coherent projection onto the initial superposition accepts it with certainty and rejects the phase-shifted state.</p>",
  "other": {
   "A": "<p>Normalization constrains the sum of squared magnitudes. Independent phase factors can obey that constraint while altering the state.</p>",
   "C": "<p>For an input with two equally populated components the direct counts remain <span class=\"fl-inline\">1/2,0,1/2</span>, even after a phase shift.</p>",
   "D": "<p>A mixed-basis test adds contributions before squaring. Reversing one relative sign can turn complete transmission into complete rejection.</p>"
  }
 },
 "MCQ-46": {
  "answer": "B",
  "page": 21,
  "why": "<p>A spin-one system has a basis in which its three complex amplitudes transform with the ordinary three-dimensional rotation matrices. For instance, rotation about <span class=\"fl-inline\">z</span> mixes the Cartesian <span class=\"fl-inline\">x,y</span> amplitudes while preserving the <span class=\"fl-inline\">z</span> component. This transformation property does not assign a definite classical spin direction to every atom.</p>",
  "other": {
   "A": "<p>Populations are nonnegative and sum to one. A spatial rotation can make a Cartesian vector component negative.</p>",
   "C": "<p>Three states specify a dimension. How rotations act on them depends on the physical angular momentum representation.</p>",
   "D": "<p>The vector transformation law concerns how the amplitudes transform. Spin projections on different axes generally have no simultaneous eigenstate.</p>"
  }
 },
 "MCQ-47": {
  "answer": "A",
  "page": 21,
  "why": "<p>Consider an ideal particle in a one-dimensional box. There is a different orthogonal stationary state for every positive integer <span class=\"fl-inline\">n</span>. A normalized superposition can have infinitely many coefficients provided</p><span class=\"fl-display\">\\sum_{n=1}^\\infty |c_n|^2=1.</span><p>The number of spatial coordinates alone cannot bound the dimension of the state space.</p>",
  "other": {
   "B": "<p>The coordinate labels position within the box. Different standing-wave patterns along that same coordinate are orthogonal states.</p>",
   "C": "<p>For example, <span class=\"fl-inline\">|c_n|^2=2^{-n}</span> is positive for every <span class=\"fl-inline\">n\\ge1</span> and sums to one.</p>",
   "D": "<p>Each integer labels a separate allowed energy in a finite box. A discrete set can still have infinitely many members.</p>"
  }
 },
 "MCQ-48": {
  "answer": "D",
  "page": 22,
  "why": "<p>The density operator of the unpolarized spin-one mixture is</p><span class=\"fl-display\">\\rho=\\frac13\\sum_i |iS\\rangle\\langle iS|=\\frac I3.</span><p>A unitary change of basis produces <span class=\"fl-inline\">U\\rho U^\\dagger=UU^\\dagger/3=I/3</span>. Thus the same physical mixture is obtained by equally weighting any orthonormal triple.</p>",
  "other": {
   "A": "<p>In its own preparation basis each member gives a single certain result. The uniform probabilities emerge from averaging over members.</p>",
   "B": "<p>A unitary transformation of a ket leaves it pure. Mixing arises here from the preparation probabilities.</p>",
   "C": "<p>Coincident bases give the identity matrix with six zero entries and still yield the same mixture.</p>"
  }
 },
 "MCQ-49": {
  "answer": "B",
  "page": 22,
  "why": "<p>Both preparations can show <span class=\"fl-inline\">1/3</span> in each direct channel. For the coherent equal superposition, a projection back onto that same superposition has probability one. For the equal mixture it is <span class=\"fl-inline\">1/3</span>. Stable relative phases preserve the extra cross terms in the first experiment.</p>",
  "other": {
   "A": "<p>Beams of identical flux can have different normalized spin states. A second analyzer can distinguish them without changing the incident count.</p>",
   "C": "<p>The direct probabilities already sum to one in both cases. Each beam sends one third of its atoms into each channel.</p>",
   "D": "<p>An orthogonal marker correlated with each path removes spin interference when its record is ignored. The pure superposition retains interference.</p>"
  }
 },
 "MCQ-50": {
  "answer": "D",
  "page": 23,
  "why": "<p>For orthogonal path records and channel projectors <span class=\"fl-inline\">P_j</span>, discarding the record gives the spin density operator</p><span class=\"fl-display\">\\rho_{\\rm out}=\\sum_jP_j\\rho P_j.</span><p>Terms <span class=\"fl-inline\">P_i\\rho P_j</span> with <span class=\"fl-inline\">i\\ne j</span> drop out because the marker overlap is zero. The populations survive and their sum is conserved. A subsequent test therefore adds probabilities from the three recorded branches.</p>",
  "other": {
   "A": "<p>The two complete sums each give the identity. This would preserve even the off-diagonal terms removed by the records.</p>",
   "B": "<p>This describes selecting the central branch alone. Ignoring the record retains all the branches with their original probabilities.</p>",
   "C": "<p>A beam entering in one projection eigenstate still has that same projection. The detector erases spin coherences without forcing equal populations.</p>"
  }
 },
 "FRQ-01": {
  "page": 23,
  "why": "<p><b>(a)</b> The first magnet separates the spin projections. In an ideal symmetric model let its transverse acceleration be <span class=\"fl-inline\">a</span> for time <span class=\"fl-inline\">\\tau</span> in one outer channel. The reversed middle magnet applies <span class=\"fl-inline\">-a</span> for <span class=\"fl-inline\">2\\tau</span>, changing the transverse velocity from <span class=\"fl-inline\">a\\tau</span> to <span class=\"fl-inline\">-a\\tau</span>. The third applies <span class=\"fl-inline\">a</span> for <span class=\"fl-inline\">\\tau</span>, returning the velocity to zero. The first and last displacements cancel and the middle displacement is zero overall. The other outer channel bends oppositely.</p><p>Check the position at the midpoint of the long magnet. The first interval contributes <span class=\"fl-inline\">a\\tau^2/2</span>. During the next <span class=\"fl-inline\">\\tau</span> the velocity falls uniformly to zero, adding another <span class=\"fl-inline\">a\\tau^2/2</span>. At that instant the outer paths are farthest apart.</p><span class=\"fl-display\">z_{\\rm upper}=a\\tau^2,\\qquad z_{\\rm lower}=-a\\tau^2.</span><p>The second half of the apparatus reverses these displacements. The common longitudinal speed converts the duration ratio <span class=\"fl-inline\">1:2:1</span> into the same length ratio.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-3-05-01.svg\" width=\"720\" height=\"447\" alt=\"Three unmasked paths split and recombine. Each outer path starts to curve away, reverses curvature for twice the distance, and returns to the original line with zero transverse velocity.\"></button><figcaption>The signs label the acceleration of the upper path. The lower path has the opposite signs. With no mask, all three exit together. A mask at the dashed line could select the straight path.</figcaption></figure><p><b>(b)</b> The three projections along <span class=\"fl-inline\">S</span> are <span class=\"fl-inline\">+\\hbar,0,-\\hbar</span>. Same-axis eigenstates are orthonormal, so in row and column order <span class=\"fl-inline\">(+,0,-)</span>,</p><span class=\"fl-display\">[\\langle jS|iS\\rangle]_{ji}=\\begin{pmatrix}1&amp;0&amp;0\\\\0&amp;1&amp;0\\\\0&amp;0&amp;1\\end{pmatrix}.</span><p>All nine entries follow from <span class=\"fl-inline\">\\langle jS|iS\\rangle=\\delta_{ji}</span>.</p><p><b>(c)</b> The mask accepts just the central component. Conditioned on transmission, the state is <span class=\"fl-inline\">|0S\\rangle</span> up to an overall phase. The second analyzer reads the middle column of the identity and gives</p><span class=\"fl-display\">(P_{+S},P_{0S},P_{-S})=(0,1,0).</span><p><b>(d)</b> Transmit all paths without loss, match their exit position, motion and spatial mode, preserve coherence and equalize the phases up to a common factor. Then the apparatus acts as identity up to a global phase. A common attenuation preserves conditional fractions but reduces total throughput. Velocity spread, stray fields, diffraction or residual path records can spoil the ideal result.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for separation; 1 for reversed rebending; 1 for recombination with matched motion.</li><li><b>Part (b), 3 points:</b> 1 point for the three values; 1 for diagonal ones; 1 for all six off-diagonal zeros.</li><li><b>Part (c), 3 points:</b> 1 point for the probability triple; 1 for identifying postselection; 1 for explaining repeatability as state preparation.</li><li><b>Part (d), 3 points:</b> 1 point for all channels open; 1 for phase and mode matching; 1 for two realistic imperfections.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent trajectory diagram with forces and a clearly labelled mask earns full credit.</p><h4>Common errors</h4><p>Do not call the zero path a failure to interact, and do not treat a wide-open but dephased recombiner as identity.</p>"
 },
 "FRQ-02": {
  "page": 24,
  "why": "<p><b>(a)</b> The table <span class=\"fl-inline\">T_{ji}=\\langle jT|iS\\rangle</span> has one column for each preparation and one row for each output. That gives nine amplitudes. Completeness implies <span class=\"fl-inline\">\\sum_j|T_{ji}|^2=1</span> for each input <span class=\"fl-inline\">i</span> and makes distinct columns orthogonal.</p><p><b>(b)</b> Represent spin one by the symmetric product of two spin-half factors. Let <span class=\"fl-inline\">c=\\cos(\\alpha/2)</span> and <span class=\"fl-inline\">s=\\sin(\\alpha/2)</span>. In the given convention each positive input factor has new components <span class=\"fl-inline\">(c,-s)</span>. Expanding the product and combining the two mixed terms in <span class=\"fl-inline\">|0T\\rangle=(|+-\\rangle+|-+\\rangle)/\\sqrt2</span> gives</p><span class=\"fl-display\">|{+}S\\rangle=c^2|{+}T\\rangle-\\sqrt2cs|0T\\rangle+s^2|{-}T\\rangle.</span><p>Use <span class=\"fl-inline\">c^2=(1+\\cos\\alpha)/2</span>, <span class=\"fl-inline\">\\sqrt2cs=\\sin\\alpha/\\sqrt2</span> and <span class=\"fl-inline\">s^2=(1-\\cos\\alpha)/2</span> to read the requested column.</p><p><b>(c)</b> At <span class=\"fl-inline\">\\alpha=\\pi/3</span>, <span class=\"fl-inline\">c=\\sqrt3/2</span> and <span class=\"fl-inline\">s=1/2</span>. The signed amplitudes and probabilities are</p><span class=\"fl-display\">T_{\\cdot+}=\\left(\\tfrac34,-\\sqrt{3/8},\\tfrac14\\right)^T,</span><span class=\"fl-display\">P=\\tfrac1{16}(9,6,1).</span><p>The probabilities sum to <span class=\"fl-inline\">(9+6+1)/16=1</span>.</p><p><b>(d)</b> One prepared input samples a single column, and probabilities retain only its squared magnitudes. Other inputs probe the remaining columns. Coherent superpositions and recombination tests constrain relative phases, with independent phase conventions for basis kets still available.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for nine input-output pairs; 1 for column normalization; 1 for noting unitarity of a complete lossless table.</li><li><b>Part (b), 3 points:</b> 1 point for a valid rotation or symmetric-product expansion; 1 for the normalized middle-state coefficient and its sign; 1 for converting the half-angle coefficients to the stated column.</li><li><b>Part (c), 3 points:</b> 1 point for amplitudes; 1 for probabilities; 1 for an explicit normalization check.</li><li><b>Part (d), 3 points:</b> 1 point for squared-magnitude information loss; 1 for one-column limitation; 1 for a suitable interference or additional-input test.</li></ul><h4>Acceptable alternatives</h4><p>A correct Wigner spin-one rotation convention with consistently different rephasing is acceptable.</p><h4>Common errors</h4><p>Do not square amplitudes twice or discard the center sign before a later coherent sum.</p>"
 },
 "FRQ-03": {
  "page": 25,
  "why": "<p><b>(a)</b> Use the chapter's real convention with output rows and input columns. Writing <span class=\"fl-inline\">b=1/\\sqrt2</span> at this angle gives</p><span class=\"fl-display\">T=\\begin{pmatrix}1/2&amp;b&amp;1/2\\\\-b&amp;0&amp;b\\\\1/2&amp;-b&amp;1/2\\end{pmatrix}.</span><p>The middle row has opposite signs at its two ends.</p><p><b>(b)</b> The first and third squared norms are <span class=\"fl-inline\">1/4+b^2+1/4=1</span>, and the second is <span class=\"fl-inline\">2b^2=1</span>. For the first two rows,</p><span class=\"fl-display\">r_1\\cdot r_2=-b/2+0+b/2=0.</span><p>Also <span class=\"fl-inline\">r_1\\cdot r_3=1/2-b^2=0</span> and <span class=\"fl-inline\">r_2\\cdot r_3=0</span> by the same endpoint cancellation.</p><p><b>(c)</b> The input column <span class=\"fl-inline\">(1,0,0)^T</span> selects the first column of <span class=\"fl-inline\">T</span>. Squaring its entries gives</p><span class=\"fl-display\">(|1/2|^2,|-b|^2,|1/2|^2)=(1/4,1/2,1/4).</span><p><b>(d)</b> Flipping only <span class=\"fl-inline\">T_{0+}</span> from <span class=\"fl-inline\">-b</span> to <span class=\"fl-inline\">+b</span> leaves those probabilities and every row norm unchanged. The first two rows now have inner product <span class=\"fl-inline\">b</span>, so the altered matrix fails unitarity and predicts wrong recombination amplitudes. Rephasing a whole basis state consistently is different and preserves orthogonality.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for each completely correct row, including signs.</li><li><b>Part (b), 3 points:</b> 1 point for row norms; 1 for the explicit dot product; 1 for interpreting orthogonality as unitarity.</li><li><b>Part (c), 3 points:</b> 1 point for selecting the proper column; 1 for squaring once; 1 for the normalized triple.</li><li><b>Part (d), 3 points:</b> 1 point for a concrete sign error; 1 for why probabilities miss it; 1 for an interference consequence.</li></ul><h4>Acceptable alternatives</h4><p>The transpose convention is acceptable only if row and column meanings are declared and every later calculation is consistent.</p><h4>Common errors</h4><p>Do not replace the matrix by its entrywise probability table before testing orthogonality.</p>"
 },
 "FRQ-04": {
  "page": 26,
  "why": "<p><b>(a)</b> Multiply each incident count by the chance of passing the middle mask. The expected survivor counts are</p><span class=\"fl-display\">N_A=10{,}000(0.18)=1{,}800,</span><span class=\"fl-display\">N_B=10{,}000(0.42)=4{,}200.</span><p><b>(b)</b> In the stated output order multiply the same conditional triple <span class=\"fl-inline\">\\mathbf p=(1,2,1)/4</span> by each count,</p><span class=\"fl-display\">N_A\\mathbf p=(450,900,450),</span><span class=\"fl-display\">N_B\\mathbf p=(1050,2100,1050).</span><p>Each triple sums to the expected number through the middle filter.</p><p><b>(c)</b> Dividing the two triples by <span class=\"fl-inline\">1{,}800</span> and <span class=\"fl-inline\">4{,}200</span> respectively gives <span class=\"fl-inline\">(1/4,1/2,1/4)</span> in both cases. Once the middle filter prepares the pure state <span class=\"fl-inline\">|0T\\rangle</span>, only the final analyzer sets these conditional fractions. The earlier history remains visible in total throughput.</p><p><b>(d)</b> Two open coherent branches can retain the prepared superposition <span class=\"fl-inline\">a|t_1\\rangle+b|t_2\\rangle</span>. For normalized transmitted amplitudes, a given final channel has probability</p><span class=\"fl-display\">|a\\langle r|t_1\\rangle+b\\langle r|t_2\\rangle|^2.</span><p>The cross term depends on the relative phase as well as the input weights. Two sources can therefore give different normalized results.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for each count; 1 for identifying these as expected transmissions.</li><li><b>Part (b), 3 points:</b> 1 point for the A triple; 1 for the B triple; 1 for preserving channel order.</li><li><b>Part (c), 3 points:</b> 1 point for each normalized triple; 1 for the correct history-independence interpretation.</li><li><b>Part (d), 3 points:</b> 1 point for two branches; 1 for amplitude addition; 1 for retained phase or preparation dependence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent probabilities rather than counts earn full credit if the <i>10,000</i>-atom scale is recovered.</p><h4>Common errors</h4><p>Do not claim that absolute throughput is history independent; only the conditioned distribution is.</p>"
 },
 "FRQ-05": {
  "page": 27,
  "why": "<p><b>(a)</b> The selected <span class=\"fl-inline\">0T</span> branch has probability <span class=\"fl-inline\">p</span>. Multiply by each conditional probability in the order <span class=\"fl-inline\">+R,0R,-R</span>,</p><span class=\"fl-display\">\\mathbf P_{\\rm joint}=(0.20p,0.50p,0.30p).</span><p>The sum is <span class=\"fl-inline\">p</span>, accounting for all atoms that pass the mask. The unequal outer probabilities are possible for a general analyzer. A simple spin-axis rotation alone would give equal outer probabilities from <span class=\"fl-inline\">0T</span>.</p><p><b>(b)</b> Both joint counts include the common selection factor <span class=\"fl-inline\">p=|\\langle0T|sS\\rangle|^2</span>. For <span class=\"fl-inline\">p&gt;0</span>,</p><span class=\"fl-display\">\\frac{P(0R,0T\\mid sS)}{P({+}R,0T\\mid sS)}</span><span class=\"fl-display\">=\\frac{0.50p}{0.20p}=2.5.</span><p>With zero transmission the ratio would be undefined.</p><p><b>(c)</b> For <span class=\"fl-inline\">p=0.10</span> the three joints are <span class=\"fl-inline\">(0.02,0.05,0.03)</span>. For <span class=\"fl-inline\">p=0.70</span> they are <span class=\"fl-inline\">(0.14,0.35,0.21)</span>. Each entry is seven times larger for the second preparation, yet <span class=\"fl-inline\">0.05/0.02=0.35/0.14=2.5</span>.</p><p><b>(d)</b> Isolate one well-resolved pure channel and condition the final distribution on actual passage through it. The downstream transformation must be the same for both runs. Leakage from another spin state or a residual correlation with different exit velocities could make the final fractions history dependent.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for each joint probability.</li><li><b>Part (b), 3 points:</b> 1 point for the ratio setup; 1 for cancellation; 1 for the value <i>2.5</i>.</li><li><b>Part (c), 3 points:</b> 1 point for each pair of joints; 1 for comparing their ratios and absolute scales.</li><li><b>Part (d), 3 points:</b> 1 point for pure one-channel selection; 1 for correct conditioning; 1 for a named failure mode.</li></ul><h4>Acceptable alternatives</h4><p>A direct conditional-probability derivation is acceptable in place of bra-ket notation.</p><h4>Common errors</h4><p>Do not cancel <i>p</i> when <i>p=0</i>, because no conditioned ensemble then exists.</p>"
 },
 "FRQ-06": {
  "page": 27,
  "why": "<p><b>(a)</b> The three <span class=\"fl-inline\">S</span> components of the transmitted state have magnitudes <span class=\"fl-inline\">\\sqrt{0.95}</span>, <span class=\"fl-inline\">\\sqrt{0.05}</span> and zero. The retest gives</p><span class=\"fl-display\">(P_+,P_0,P_-)=(0.95,0.05,0).</span><p>Their sum is one, as expected for the normalized transmitted beam.</p><p><b>(b)</b> The five percent in the middle channel shows that the intended <span class=\"fl-inline\">+S</span> preparation is imperfect. The actual coherent ket is still pure. Its factor <span class=\"fl-inline\">e^{i\\delta}</span> disappears in the modulus squared, so the repeated <span class=\"fl-inline\">S</span> counts cannot determine <span class=\"fl-inline\">\\delta</span>.</p><p><b>(c)</b> Project on the normalized equal sum of the positive and central channels,</p><span class=\"fl-display\">\\mathcal A=\\frac{\\sqrt{0.95}+\\sqrt{0.05}e^{i\\delta}}{\\sqrt2}.</span><p>Expanding the squared magnitude gives</p><span class=\"fl-display\">P=\\frac12+\\sqrt{0.95(0.05)}\\cos\\delta.</span><p>The range is approximately <span class=\"fl-inline\">0.282</span> to <span class=\"fl-inline\">0.718</span> as the relative phase is scanned.</p><p><b>(d)</b> In the mixture each populated input passes this test with probability <span class=\"fl-inline\">1/2</span>, giving <span class=\"fl-inline\">0.95/2+0.05/2=1/2</span> at every phase. Scan a controlled phase offset before the test. A single reading at <span class=\"fl-inline\">\\delta=\\pi/2</span> would miss the distinction because both sources then give one half.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for each probability.</li><li><b>Part (b), 3 points:</b> 1 point for repeatability; 1 for the leakage statistic; 1 for phase invisibility in the same basis.</li><li><b>Part (c), 3 points:</b> 1 point for the amplitude; 1 for expansion; 1 for the cosine result.</li><li><b>Part (d), 3 points:</b> 1 point for averaging probabilities; 1 for the value one half; 1 for the diagnostic comparison.</li></ul><h4>Acceptable alternatives</h4><p>A different normalized superposition test is acceptable if it yields a correct phase-sensitive contrast.</p><h4>Common errors</h4><p>Do not average amplitudes when modeling the incoherent mixture.</p>"
 },
 "FRQ-07": {
  "page": 28,
  "why": "<p><b>(a)</b> The right-angle <span class=\"fl-inline\">+S</span> column in the signed convention is <span class=\"fl-inline\">(1/2,-1/\\sqrt2,1/2)^T</span>. The path probabilities in <span class=\"fl-inline\">+T,0T,-T</span> order are <span class=\"fl-inline\">(1/4,1/2,1/4)</span>.</p><p><b>(b)</b> For balanced coherent recombination insert the whole <span class=\"fl-inline\">T</span> basis,</p><span class=\"fl-display\">\\mathcal A_{jS}=\\sum_t\\langle jS|tT\\rangle\\langle tT|{+}S\\rangle</span><span class=\"fl-display\">=\\langle jS|{+}S\\rangle=\\delta_{j,+}.</span><p>Thus the final <span class=\"fl-inline\">S</span> probabilities are <span class=\"fl-inline\">(1,0,0)</span>.</p><p><b>(c)</b> With mutually orthogonal records, each return probability is the weighted average of the channel probabilities from each path. For the first two outputs,</p><span class=\"fl-display\">P_+=(1/4)^2+(1/2)^2+(1/4)^2=3/8,</span><span class=\"fl-display\">P_0=(1/4)(1/2)+0+(1/4)(1/2)=1/4.</span><p>Symmetry gives <span class=\"fl-inline\">P_-=3/8</span>. The triple <span class=\"fl-inline\">(3/8,1/4,3/8)</span> still sums to one even though the definite return is lost.</p><p><b>(d)</b> The record states are part of the complete alternatives. Their zero mutual overlaps remove cross terms upon ignoring the record subsystem; a conscious observation is unnecessary.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the probability triple; 1 for the signed amplitudes; 1 for distinguishing the two.</li><li><b>Part (b), 3 points:</b> 1 point for completeness; 1 for identity; 1 for the final distribution.</li><li><b>Part (c), 3 points:</b> 1 point for the <i>+S</i> calculation; 1 for <i>0S</i>; 1 for the normalized full triple.</li><li><b>Part (d), 3 points:</b> 1 point for complete record states; 1 for orthogonality; 1 for tracing or ignoring without consciousness.</li></ul><h4>Acceptable alternatives</h4><p>A density-matrix dephasing calculation earns full credit.</p><h4>Common errors</h4><p>Do not treat an unread physical record as if it had never interacted with the paths.</p>"
 },
 "FRQ-08": {
  "page": 29,
  "why": "<p><b>(a)</b> The first path gives <span class=\"fl-inline\">A=-1/(2\\sqrt2)</span>, so <span class=\"fl-inline\">|A|^2=1/8</span> per incident atom. The signed table in the lesson uses the opposite overall phase for this final bra. Both nonzero products change sign together.</p><p><b>(b)</b> The two amplitudes add to zero, so the probability is zero. The new route supplies an equal and opposite amplitude to the same complete final event.</p><p><b>(c)</b> Multiplying only the last product by its phase gives <span class=\"fl-inline\">A=(-1+e^{i\\delta})/(2\\sqrt2)</span>.</p><span class=\"fl-display\">P=\\frac{(-1+e^{i\\delta})(-1+e^{-i\\delta})}{8}=\\frac{1-\\cos\\delta}{4}.</span><p>At <span class=\"fl-inline\">\\delta=\\pi</span> the two products align and give <span class=\"fl-inline\">P=1/2</span>.</p><p><b>(d)</b> Orthogonal records remove the cross term. The unsorted probability is <span class=\"fl-inline\">1/8+1/8=1/4</span>, independent of <span class=\"fl-inline\">\\delta</span>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for amplitude; 1 for squaring; 1 for <i>1/8</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the sum; 1 for zero; 1 for the interference explanation.</li><li><b>Part (c), 3 points:</b> 1 point for the phased amplitude; 1 for the cosine form; 1 for the value one half.</li><li><b>Part (d), 3 points:</b> 1 point for record orthogonality; 1 for probability addition; 1 for the value one quarter.</li></ul><h4>Acceptable alternatives</h4><p>A phasor diagram with the correct magnitudes and angle earns full algebra credit.</p><h4>Common errors</h4><p>Do not add the two one-path probabilities in the coherent case.</p>"
 },
 "FRQ-09": {
  "page": 30,
  "why": "<p><b>(a)</b> In a complete orthonormal basis, distinct members have zero overlap and every member has unit norm. The three amplitude relations are</p><span class=\"fl-display\">\\langle j|i\\rangle=\\delta_{ji},</span><span class=\"fl-display\">\\langle\\chi|\\phi\\rangle=\\sum_i\\langle\\chi|i\\rangle\\langle i|\\phi\\rangle,</span><span class=\"fl-display\">\\langle\\phi|\\chi\\rangle=\\langle\\chi|\\phi\\rangle^*.</span><p>The middle line inserts the identity and the last reverses the overlap.</p><p><b>(b)</b> Choose <span class=\"fl-inline\">|\\phi\\rangle=|j\\rangle</span>. The second overlap becomes <span class=\"fl-inline\">\\delta_{ij}</span>, giving</p><span class=\"fl-display\">\\sum_i\\langle\\chi|i\\rangle\\delta_{ij}=\\langle\\chi|j\\rangle.</span><p>Exactly the term <span class=\"fl-inline\">i=j</span> survives, as it should for an input already equal to a basis vector.</p><p><b>(c)</b> Instead take <span class=\"fl-inline\">|\\chi\\rangle=|\\phi\\rangle</span> for a normalized preparation. By conjugate reciprocity,</p><span class=\"fl-display\">1=\\sum_i\\langle i|\\phi\\rangle^*\\langle i|\\phi\\rangle</span><span class=\"fl-display\">=\\sum_i|\\langle i|\\phi\\rangle|^2.</span><p>The probabilities sum to one without assuming equal populations.</p><p><b>(d)</b> Dropping channel <span class=\"fl-inline\">k</span> changes the reconstructed norm squared to <span class=\"fl-inline\">1-|\\langle k|\\phi\\rangle|^2</span>. The deficit is exactly the omitted probability. Another complete orthonormal basis resolves the same identity, so inserting it leaves the inner product unchanged.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for each law.</li><li><b>Part (b), 3 points:</b> 1 point for substitution; 1 for the delta; 1 for the surviving term.</li><li><b>Part (c), 3 points:</b> 1 point for normalized inner product; 1 for reciprocity; 1 for the probability sum.</li><li><b>Part (d), 3 points:</b> 1 point for missing channel; 1 for apparent loss; 1 for basis-independent identity.</li></ul><h4>Acceptable alternatives</h4><p>Operator completeness <i>Σ<sub>i</sub>|i</i>⟩⟨ <i>i|=I</i> may replace the amplitude wording.</p><h4>Common errors</h4><p>Do not replace the coherent completeness sum by a sum of probabilities.</p>"
 },
 "FRQ-10": {
  "page": 30,
  "why": "<p><b>(a)</b> Add the squared magnitudes, including <span class=\"fl-inline\">i^*i=1</span>. The sum is <span class=\"fl-inline\">1+1+4=6</span>, so</p><span class=\"fl-display\">c=\\frac1{\\sqrt6}(1,i,2)^T,\\qquad P=\\frac16(1,1,4).</span><p><b>(b)</b> Weight the three analyzer eigenvalues by the probabilities from part (a),</p><span class=\"fl-display\">\\langle S_S\\rangle=\\frac{\\hbar}6+0-\\frac{4\\hbar}6=-\\frac{\\hbar}{2}.</span><p>The mean is negative because the negative outcome is more likely. Individual atoms give only <span class=\"fl-inline\">+\\hbar,0,-\\hbar</span>.</p><p><b>(c)</b> A common phase multiplies every projection amplitude by <span class=\"fl-inline\">e^{i\\gamma}</span>, whose modulus is one. A phase on only the middle component leaves these direct populations unchanged but changes interference. For instance, changing <span class=\"fl-inline\">i</span> to <span class=\"fl-inline\">1</span> would make the test amplitude in part (d) vanish.</p><p><b>(d)</b> The test vector is real. Contract its conjugate transpose with the original normalized column,</p><span class=\"fl-display\">\\langle\\chi|\\psi\\rangle=\\frac{1+i-2}{\\sqrt{18}},</span><span class=\"fl-display\">P_\\chi=\\frac{|-1+i|^2}{18}=\\frac19.</span><p>The complex numerator contributes two to the squared norm.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for norm; 1 for normalized components; 1 for all probabilities.</li><li><b>Part (b), 3 points:</b> 1 point for eigenvalue weighting; 1 for <i>-</i>ℏ<i>/2</i>; 1 for ensemble interpretation.</li><li><b>Part (c), 3 points:</b> 1 point for common factor; 1 for probability invariance; 1 for relative-phase contrast.</li><li><b>Part (d), 3 points:</b> 1 point for conjugating the test ket; 1 for the amplitude; 1 for <i>1/9</i>.</li></ul><h4>Acceptable alternatives</h4><p>Any consistent global phase on the normalized state is acceptable.</p><h4>Common errors</h4><p>Do not interpret the component column as a classical probability vector.</p>"
 },
 "FRQ-11": {
  "page": 31,
  "why": "<p><b>(a)</b> The three route amplitudes refer to the same final event, so add first,</p><span class=\"fl-display\">\\mathcal A_0=\\tfrac13+\\tfrac13+\\tfrac13=1,\\qquad P_0=1.</span><p>All contributions are initially in phase.</p><p><b>(b)</b> Combine the two unchanged terms and multiply the middle one by <span class=\"fl-inline\">e^{i\\delta}</span>. Then</p><span class=\"fl-display\">\\mathcal A_\\delta=\\frac{2+e^{i\\delta}}3,</span><span class=\"fl-display\">P_\\delta=\\frac{(2+e^{i\\delta})(2+e^{-i\\delta})}9</span><span class=\"fl-display\">=\\frac{5+4\\cos\\delta}{9}.</span><p>This reproduces the original result at <span class=\"fl-inline\">\\delta=0</span>.</p><p><b>(c)</b> For <span class=\"fl-inline\">\\delta=\\pi</span> the middle term reverses sign. The remaining amplitude is <span class=\"fl-inline\">(2-1)/3=1/3</span>. Its probability <span class=\"fl-inline\">1/9</span> is one ninth of the fully constructive value. The two unchanged paths keep cancellation from being complete.</p><p><b>(d)</b> Independent random phases that eliminate <b>every</b> cross term leave <span class=\"fl-inline\">3|1/3|^2=1/3</span>. If only the middle phase were randomized, the two outer paths would remain coherent and phase averaging the expression in part (b) would give <span class=\"fl-inline\">5/9</span> instead.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for summing amplitudes; 1 for amplitude one; 1 for probability one.</li><li><b>Part (b), 3 points:</b> 1 point for the complex amplitude; 1 for expanding its modulus; 1 for the cosine expression.</li><li><b>Part (c), 3 points:</b> 1 point for phase substitution; 1 for <i>1/9</i>; 1 for the comparison.</li><li><b>Part (d), 3 points:</b> 1 point for removing cross terms; 1 for three self terms; 1 for one third.</li></ul><h4>Acceptable alternatives</h4><p>A phasor derivation is acceptable if the same formula and limits are obtained.</p><h4>Common errors</h4><p>Do not normalize this one selected-output phasor sum independently of the rest of the apparatus.</p>"
 },
 "FRQ-12": {
  "page": 32,
  "why": "<p><b>(a)</b> For this detector the remaining record vector is <span class=\"fl-inline\">a|D_a\\rangle+b|D_b\\rangle</span>. The detector probability with unread records is its squared norm. With real overlap <span class=\"fl-inline\">g</span> and equal amplitudes,</p><span class=\"fl-display\">P=|a|^2+|b|^2+2g\\operatorname{Re}(a^*b)</span><span class=\"fl-display\">=\\frac12+\\frac g2.</span><p><b>(b)</b> Identical records give <span class=\"fl-inline\">P(1)=1</span>. At <span class=\"fl-inline\">g=1/2</span> the cross term is <span class=\"fl-inline\">1/4</span>, giving <span class=\"fl-inline\">P=3/4</span>. Orthogonal records give <span class=\"fl-inline\">P(0)=1/2</span>, just the sum of the two path probabilities.</p><p><b>(c)</b> Scan a relative phase <span class=\"fl-inline\">\\delta</span> on the second path. Then <span class=\"fl-inline\">P(\\delta)=(1+g\\cos\\delta)/2</span>. For these balanced contributions,</p><span class=\"fl-display\">\\mathcal V=\\frac{P_{\\max}-P_{\\min}}{P_{\\max}+P_{\\min}}=g.</span><p>Full overlap preserves all interference, partial overlap reduces it, and perfectly distinguishable records remove the unsorted fringes.</p><p><b>(d)</b> For orthogonal records measure in the basis <span class=\"fl-inline\">(|D_a\\rangle\\pm|D_b\\rangle)/\\sqrt2</span>. The joint detector and record probabilities become</p><span class=\"fl-display\">P_\\pm=\\frac{|1\\pm e^{i\\delta}|^2}{8}</span><span class=\"fl-display\">=\\frac{1\\pm\\cos\\delta}{4}.</span><p>Sorting by the record reveals opposite fringes. Summing the subsets gives <span class=\"fl-inline\">1/2</span> at every phase, preserving the unsorted detector result.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the joint record expression; 1 for expansion; 1 for <i>(1+g)/2</i>.</li><li><b>Part (b), 3 points:</b> 1 point for each value.</li><li><b>Part (c), 3 points:</b> 1 point for identical; 1 for partial; 1 for orthogonal records.</li><li><b>Part (d), 3 points:</b> 1 point for a superposition record basis; 1 for conditional fringes; 1 for recovery of the unsorted sum.</li></ul><h4>Acceptable alternatives</h4><p>A reduced-density-matrix calculation earns full credit.</p><h4>Common errors</h4><p>Do not set <i>g=1</i> merely because the detector readout is ignored.</p>"
 },
 "FRQ-13": {
  "page": 33,
  "why": "<p><b>(a)</b> Each basis image is one column. Let <span class=\"fl-inline\">b=1/\\sqrt2</span>. The three columns are <span class=\"fl-inline\">(b,b,0)^T</span>, <span class=\"fl-inline\">(b,-b,0)^T</span> and <span class=\"fl-inline\">(0,0,e^{i\\phi})^T</span>, giving</p><span class=\"fl-display\">A=\\begin{pmatrix}b&amp;b&amp;0\\\\b&amp;-b&amp;0\\\\0&amp;0&amp;e^{i\\phi}\\end{pmatrix}.</span><p><b>(b)</b> The squared norms are <span class=\"fl-inline\">2b^2,2b^2,|e^{i\\phi}|^2</span>, all one for real <span class=\"fl-inline\">\\phi</span>. The first two columns have inner product <span class=\"fl-inline\">b^2-b^2=0</span>. The third shares no occupied entry with either. Hence <span class=\"fl-inline\">A^\\dagger A=I</span> and all input norms are preserved.</p><p><b>(c)</b> The preparation uses the first and third basis states with weight <span class=\"fl-inline\">1/\\sqrt2</span> in amplitude. Add the corresponding columns and apply this factor,</p><span class=\"fl-display\">A|\\psi\\rangle=\\frac{|+\\rangle+|0\\rangle}{2}+\\frac{e^{i\\phi}}{\\sqrt2}|-\\rangle.</span><p>The three probabilities sum to <span class=\"fl-inline\">1/4+1/4+1/2=1</span>.</p><p><b>(d)</b> The test bra selects the positive and negative components. Their weighted sum and its squared magnitude are</p><span class=\"fl-display\">\\mathcal A=\\frac1{2\\sqrt2}+\\frac{e^{i\\phi}}2,</span><span class=\"fl-display\">P=\\frac18+\\frac14+\\frac{\\cos\\phi}{2\\sqrt2}</span><span class=\"fl-display\">=\\frac38+\\frac{\\cos\\phi}{2\\sqrt2}.</span><p>The unequal path magnitudes keep the minimum probability above zero.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for each correct row or equivalently each correct column.</li><li><b>Part (b), 3 points:</b> 1 point for norms; 1 for orthogonality; 1 for the unitarity conclusion.</li><li><b>Part (c), 3 points:</b> 1 point for linearity; 1 for the component column; 1 for normalization.</li><li><b>Part (d), 3 points:</b> 1 point for the bra overlap; 1 for the amplitude; 1 for the cosine probability.</li></ul><h4>Acceptable alternatives</h4><p>A global rephasing of any output column is acceptable if used consistently.</p><h4>Common errors</h4><p>Do not treat the three stated input mappings as matrix rows; they are columns in the declared convention.</p>"
 },
 "FRQ-14": {
  "page": 33,
  "why": "<p><b>(a)</b> Insert <span class=\"fl-inline\">I=\\sum_i|i\\rangle\\langle i|</span> on each side of the operator, using independent indices. The transition amplitude is</p><span class=\"fl-display\">\\langle\\chi|IAI|\\phi\\rangle</span><span class=\"fl-display\">=\\sum_{j,i}\\langle\\chi|j\\rangle\\langle j|A|i\\rangle\\langle i|\\phi\\rangle.</span><p>The central overlap is <span class=\"fl-inline\">A_{ji}</span>, with input <span class=\"fl-inline\">i</span> and output <span class=\"fl-inline\">j</span>.</p><p><b>(b)</b> Diagonality requires <span class=\"fl-inline\">j=i</span>. The negative channel carries zero input amplitude and zero test overlap. This leaves only the pairs <span class=\"fl-inline\">(+,+)</span> and <span class=\"fl-inline\">(0,0)</span>.</p><p><b>(c)</b> The positive path contributes <span class=\"fl-inline\">1/2</span> and the central path contributes <span class=\"fl-inline\">ie^{i\\delta}/2</span>. Thus</p><span class=\"fl-display\">\\mathcal A=\\frac{1+ie^{i\\delta}}2,</span><span class=\"fl-display\">P=\\frac{1+1+2\\operatorname{Re}(ie^{i\\delta})}{4}</span><span class=\"fl-display\">=\\frac{1-\\sin\\delta}{2}.</span><p>The minus sign follows from <span class=\"fl-inline\">\\operatorname{Re}(ie^{i\\delta})=-\\sin\\delta</span>.</p><p><b>(d)</b> At <span class=\"fl-inline\">\\delta=\\pi/2</span> the central contribution is <span class=\"fl-inline\">-1/2</span> and the result is zero. At <span class=\"fl-inline\">-\\pi/2</span> it is <span class=\"fl-inline\">+1/2</span> and the probability is one. Neither path magnitude has changed. The relative phase controls which contributions reinforce.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for each inserted identity; 1 for the resulting indexed expression.</li><li><b>Part (b), 3 points:</b> 1 point for diagonality; 1 for <i>j=i</i>; 1 for the absent minus term.</li><li><b>Part (c), 3 points:</b> 1 point for the amplitude; 1 for modulus expansion; 1 for the sine form.</li><li><b>Part (d), 3 points:</b> 1 point for each endpoint; 1 for the interference interpretation.</li></ul><h4>Acceptable alternatives</h4><p>Direct matrix multiplication is acceptable after the completeness derivation is stated.</p><h4>Common errors</h4><p>Do not use <i>|A<sub>ii</sub>|<sup>2</sup></i> before the two surviving amplitudes are added.</p>"
 },
 "FRQ-15": {
  "page": 34,
  "why": "<p><b>(a)</b> In the ordered <span class=\"fl-inline\">(+,0,-)</span> basis the swap and phase matrices are</p><span class=\"fl-display\">A=\\begin{pmatrix}0&amp;1&amp;0\\\\1&amp;0&amp;0\\\\0&amp;0&amp;1\\end{pmatrix},</span><span class=\"fl-display\">B=\\begin{pmatrix}1&amp;0&amp;0\\\\0&amp;i&amp;0\\\\0&amp;0&amp;-1\\end{pmatrix}.</span><p>For an input column the rightmost operation acts first, so the requested order is <span class=\"fl-inline\">BA</span>.</p><p><b>(b)</b> The swap sends the positive component into the central channel. The phase device then multiplies the central amplitude by <span class=\"fl-inline\">i</span> and the negative one by <span class=\"fl-inline\">-1</span>,</p><span class=\"fl-display\">A|\\psi\\rangle=\\frac{|0\\rangle+|-\\rangle}{\\sqrt2},</span><span class=\"fl-display\">BA|\\psi\\rangle=\\frac{i|0\\rangle-|-\\rangle}{\\sqrt2}.</span><p><b>(c)</b> Applying <span class=\"fl-inline\">B</span> first leaves the positive component unchanged and reverses the negative one. After the swap,</p><span class=\"fl-display\">AB|\\psi\\rangle=\\frac{|0\\rangle-|-\\rangle}{\\sqrt2}.</span><p>Matching the negative components would require a global factor of one, which cannot turn the central factor <span class=\"fl-inline\">1</span> into <span class=\"fl-inline\">i</span>.</p><p><b>(d)</b> Project each output onto <span class=\"fl-inline\">(|0\\rangle+|-\\rangle)/\\sqrt2</span>. The two probabilities are</p><span class=\"fl-display\">P_{BA}=\\left|\\frac{i-1}{2}\\right|^2=\\frac12,</span><span class=\"fl-display\">P_{AB}=\\left|\\frac{1-1}{2}\\right|^2=0.</span><p>The direct basis populations agree but this coherent test distinguishes the order.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for <i>A</i>; 1 for <i>B</i>; 1 for <i>BA</i>.</li><li><b>Part (b), 3 points:</b> 1 point for each device action; 1 for the normalized result.</li><li><b>Part (c), 3 points:</b> 1 point for reversed order; 1 for the output; 1 for the non-global comparison.</li><li><b>Part (d), 3 points:</b> 1 point for each amplitude; 1 for the two probabilities.</li></ul><h4>Acceptable alternatives</h4><p>Explicit matrices or ket mappings are equally acceptable.</p><h4>Common errors</h4><p>Do not infer that both outputs are equivalent merely because their direct basis probabilities match.</p>"
 },
 "FRQ-16": {
  "page": 35,
  "why": "<p><b>(a)</b> Expand <span class=\"fl-inline\">|\\psi\\rangle=\\sum_i |iS\\rangle c_i</span> using completeness. Left multiplication by <span class=\"fl-inline\">\\langle jT|</span> yields</p><span class=\"fl-display\">c'_j=\\sum_i\\langle jT|iS\\rangle c_i=(Uc)_j.</span><p>This changes the coordinates of the same ket.</p><p><b>(b)</b> Subtract the last column of <span class=\"fl-inline\">U</span> from the first and divide by <span class=\"fl-inline\">\\sqrt2</span>. Both outer rows cancel,</p><span class=\"fl-display\">c'=\\frac1{\\sqrt2}\\begin{pmatrix}1/2-1/2\\\\-1/\\sqrt2-1/\\sqrt2\\\\1/2-1/2\\end{pmatrix}</span><span class=\"fl-display\">=\\begin{pmatrix}0\\\\-1\\\\0\\end{pmatrix}.</span><p><b>(c)</b> The old norm squared was <span class=\"fl-inline\">1/2+1/2=1</span>. The new one is <span class=\"fl-inline\">|-1|^2=1</span>. Only the <span class=\"fl-inline\">0T</span> channel occurs. Its amplitude differs from the conventional unit column by a global sign.</p><p><b>(d)</b> For <span class=\"fl-inline\">c'=Uc</span>, the matrix must satisfy <span class=\"fl-inline\">A'c'=UAc</span> for every input. Unitarity gives <span class=\"fl-inline\">c=U^\\dagger c'</span> and therefore</p><span class=\"fl-display\">A'=UAU^\\dagger,\\qquad c'^\\dagger A'c'=c^\\dagger Ac.</span><p>Transforming both state and observable preserves predictions.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the component definition; 1 for completeness; 1 for matrix form.</li><li><b>Part (b), 3 points:</b> 1 point for each transformed component.</li><li><b>Part (c), 3 points:</b> 1 point for old norm; 1 for new norm; 1 for the certain outcome.</li><li><b>Part (d), 3 points:</b> 1 point for the similarity transform; 1 for consistent convention; 1 for expectation invariance.</li></ul><h4>Acceptable alternatives</h4><p>A conjugate convention earns full credit if the transformation of both state and operator is internally consistent.</p><h4>Common errors</h4><p>Do not transform a passive state column while leaving the same abstract observable's matrix unchanged.</p>"
 },
 "FRQ-17": {
  "page": 36,
  "why": "<p><b>(a)</b> The incident state expressed in the rotated apparatus coordinates has components</p><span class=\"fl-display\">c'=\\frac1{\\sqrt3}\\begin{pmatrix}e^{i\\beta}\\\\1\\\\e^{-i\\beta}\\end{pmatrix}.</span><p>All three phase factors have modulus one, so the direct populations along the common <span class=\"fl-inline\">z</span> axis remain <span class=\"fl-inline\">(1/3,1/3,1/3)</span>.</p><p><b>(b)</b> The diagonal factor on component <span class=\"fl-inline\">m</span> is <span class=\"fl-inline\">e^{im\\beta}</span>. Two successive rotations multiply these factors,</p><span class=\"fl-display\">e^{im\\beta_2}e^{im\\beta_1}=e^{im(\\beta_1+\\beta_2)}.</span><p>The positive component gets the summed angle, the negative component its opposite and the center remains unchanged.</p><p><b>(c)</b> The analyzer's equal-superposition bra takes the sum of the transformed components divided by <span class=\"fl-inline\">\\sqrt3</span>. Hence</p><span class=\"fl-display\">\\mathcal A=\\frac{e^{i\\beta}+1+e^{-i\\beta}}3,</span><span class=\"fl-display\">P=\\frac{(1+2\\cos\\beta)^2}{9}.</span><p><b>(d)</b> At <span class=\"fl-inline\">\\beta=0,\\pi/2,\\pi</span> the amplitudes are <span class=\"fl-inline\">1,1/3,-1/3</span>, so the probabilities are <span class=\"fl-inline\">1,1/9,1/9</span>. The physical test rotates relative to the prepared beam and is sensitive to relative phases. Simply rewriting both the same state and the same test in new coordinates would leave the overlap unchanged.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the components; 1 for the phases; 1 for the population triple.</li><li><b>Part (b), 3 points:</b> 1 point for plus phase; 1 for minus phase; 1 for the summed-angle conclusion.</li><li><b>Part (c), 3 points:</b> 1 point for the overlap; 1 for the cosine simplification; 1 for the squared result.</li><li><b>Part (d), 3 points:</b> 1 point for at least two correct values; 1 for all three; 1 for the relative-phase interpretation.</li></ul><h4>Acceptable alternatives</h4><p>Any consistently rephased <i>z</i>-rotation convention is acceptable.</p><h4>Common errors</h4><p>Do not discard phases before a basis-changing final test.</p>"
 },
 "FRQ-18": {
  "page": 36,
  "why": "<p><b>(a)</b> Insert <span class=\"fl-inline\">C_+=1/\\sqrt2</span> and <span class=\"fl-inline\">C_-=i/\\sqrt2</span> into the two transverse combinations,</p><span class=\"fl-display\">C_x=-\\frac{1-i}{2},\\qquad C_y=-i\\frac{1+i}{2}=\\frac{1-i}{2}.</span><p>The longitudinal component is <span class=\"fl-inline\">C_z=C_0=0</span>.</p><p><b>(b)</b> In magnetic coordinates the squared magnitudes sum to <span class=\"fl-inline\">1/2+0+1/2=1</span>. Since <span class=\"fl-inline\">|1-i|^2=2</span> the Cartesian sum is</p><span class=\"fl-display\">|C_x|^2+|C_y|^2+|C_z|^2=2/4+2/4+0=1.</span><p><b>(c)</b> Substitution of the opposite outer phases gives</p><span class=\"fl-display\">C_x'=-(e^{i\\beta}-i e^{-i\\beta})/2,</span><span class=\"fl-display\">C_y'=(e^{-i\\beta}-i e^{i\\beta})/2.</span><p>For a general state use <span class=\"fl-inline\">C_\\pm=(\\mp C_x+iC_y)/\\sqrt2</span> in the same substitution. Expanding the exponentials into sines and cosines gives</p><span class=\"fl-display\">C_x'=C_x\\cos\\beta+C_y\\sin\\beta,</span><span class=\"fl-display\">C_y'=-C_x\\sin\\beta+C_y\\cos\\beta.</span><p>In both cases <span class=\"fl-inline\">C_z'=C_z</span>, as required for this passive rotation.</p><p><b>(d)</b> These three complex amplitudes carry the Cartesian vector transformation law under spatial rotations. The measured spin projections are still quantum outcomes. Different spin components can fail to commute, so the transformation law supplies no simultaneous assignment of three definite classical spin components.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for each component.</li><li><b>Part (b), 3 points:</b> 1 point for the original norm; 1 for transformed magnitudes; 1 for equality.</li><li><b>Part (c), 3 points:</b> 1 point for explicitly substituting the two phases; 1 for the displayed <i>C<sub>x</sub>',C<sub>y</sub>'</i> planar-rotation formulas; 1 for fixed <i>C<sub>z</sub></i>.</li><li><b>Part (d), 3 points:</b> 1 point for amplitude transformation law; 1 for rejecting a permanent arrow; 1 for noncommuting measurements.</li></ul><h4>Acceptable alternatives</h4><p>A symbolic proof for general <i>C<sub>+</sub>,C<sub>-</sub></i> may replace the numerical substitution in part (c).</p><h4>Common errors</h4><p>Do not identify <i>C<sub>x</sub>,C<sub>y</sub>,C<sub>z</sub></i> with three ordinary probabilities.</p>"
 },
 "FRQ-19": {
  "page": 37,
  "why": "<p><b>(a)</b> A normalized pure state uses <span class=\"fl-inline\">n</span> complex coordinates with one real normalization condition and an unobservable global phase. A general linear apparatus has <span class=\"fl-inline\">n</span> columns, the images of the basis vectors, each with <span class=\"fl-inline\">n</span> entries. That is <span class=\"fl-inline\">n^2</span> complex matrix entries before imposing further physical constraints.</p><p><b>(b)</b> Orthonormal completeness and two insertions around <span class=\"fl-inline\">A</span> give</p><span class=\"fl-display\">\\sum_{i=1}^n|i\\rangle\\langle i|=I_n,</span><span class=\"fl-display\">\\langle\\chi|A|\\phi\\rangle</span><span class=\"fl-display\">=\\sum_{i,j=1}^n\\langle\\chi|j\\rangle A_{ji}\\langle i|\\phi\\rangle.</span><p>The apparatus maps each input component <span class=\"fl-inline\">i</span> to every possible output <span class=\"fl-inline\">j</span>.</p><p><b>(c)</b> For <span class=\"fl-inline\">A</span> followed by <span class=\"fl-inline\">B</span> insert the intermediate identity,</p><span class=\"fl-display\">C_{ji}=\\langle j|BA|i\\rangle=\\sum_k B_{jk}A_{ki}.</span><p>The output index <span class=\"fl-inline\">k</span> of <span class=\"fl-inline\">A</span> is the input index of <span class=\"fl-inline\">B</span>. Summing over it yields <span class=\"fl-inline\">C=BA</span>, with the first operation on the right.</p><p><b>(d)</b> Infinite bases replace finite sums by convergent infinite sums or integrals and require domain care. Orthonormality, completeness, and amplitude composition persist, but the spin-one signed rotation table, three projection values, and vector-component formulas are not universal.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for <i>n</i>; 1 for <i>n<sup>2</sup></i>; 1 for the state constraints.</li><li><b>Part (b), 3 points:</b> 1 point for completeness; 1 for the double sum; 1 for correct limits.</li><li><b>Part (c), 3 points:</b> 1 point for the component rule; 1 for <i>BA</i>; 1 for the intermediate-index meaning.</li><li><b>Part (d), 3 points:</b> 1 point for infinite sum or integral; 1 for mathematical care; 1 for separating universal from spin-specific structure.</li></ul><h4>Acceptable alternatives</h4><p>Dirac-delta normalization in a continuous base is an acceptable infinite-dimensional example.</p><h4>Common errors</h4><p>Do not assume every three-level or <i>n</i>-level system follows spatial angular-momentum rotations.</p>"
 },
 "FRQ-20": {
  "page": 38,
  "why": "<p><b>(a)</b> The source makes three mutually exclusive preparations with equal weights. Put <span class=\"fl-inline\">u_i=\\langle\\chi|iS\\rangle</span>. Average their test probabilities,</p><span class=\"fl-display\">P_{\\rm mix}=\\frac{|u_+|^2+|u_0|^2+|u_-|^2}{3}.</span><p>The sum has no interference between independently prepared subensembles.</p><p><b>(b)</b> Completeness gives <span class=\"fl-inline\">\\sum_i|u_i|^2=\\langle\\chi|\\chi\\rangle=1</span>. Thus <span class=\"fl-inline\">P_{\\rm mix}=1/3</span> for any one normalized test state.</p><p><b>(c)</b> In operator form the equal mixture is</p><span class=\"fl-display\">\\rho=\\tfrac13\\sum_i |iS\\rangle\\langle iS|=I/3.</span><p>Since <span class=\"fl-inline\">U(I/3)U^\\dagger=I/3</span>, resolving it in the <span class=\"fl-inline\">T</span> basis gives the same <span class=\"fl-inline\">\\langle\\chi|\\rho|\\chi\\rangle=1/3</span>. The representation has changed while the mixture has stayed fixed.</p><p><b>(d)</b> For the coherent input, add the three amplitude contributions with their signs,</p><span class=\"fl-display\">\\mathcal A=\\frac{1+1-1}{3}=\\frac13,\\qquad P_{\\rm coh}=\\frac19.</span><p>The direct <span class=\"fl-inline\">S</span> populations look identical for both preparations. This superposition test distinguishes the coherent <span class=\"fl-inline\">1/9</span> from the mixture's <span class=\"fl-inline\">1/3</span>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for separate conditional probabilities; 1 for equal weights; 1 for the averaged expression.</li><li><b>Part (b), 3 points:</b> 1 point for test normalization; 1 for substitution; 1 for one third.</li><li><b>Part (c), 3 points:</b> 1 point for the rotated complete sum; 1 for unitarity or identity; 1 for basis independence.</li><li><b>Part (d), 3 points:</b> 1 point for the mixture result; 1 for coherent amplitude; 1 for <i>1/9</i> and cross-term explanation.</li></ul><h4>Acceptable alternatives</h4><p>A density-matrix proof is fully acceptable.</p><h4>Common errors</h4><p>Do not assign amplitudes <i>1/√(3)</i> to an unpolarized mixture unless a phase-coherent source has actually prepared that pure state.</p>"
 }
});
