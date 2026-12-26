Feynman.add('3-12', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 3,
  "why": "<p>Each of the two electron labels can accompany either proton label. The ordered basis is <span class=\"fl-inline\">|++\\rangle,|+-\\rangle,|-+\\rangle,|--\\rangle</span>. It requires four complex amplitudes. Normalization and removal of one common phase then reduce eight real coordinates to six independent real parameters for a pure state.</p>",
  "other": {
   "A": "<p>One complex number per particle cannot record independent amplitudes for the four joint alternatives.</p>",
   "B": "<p>Three probabilities omit phases and do not specify a general pure state.</p>",
   "D": "<p>Eight probabilities overcount outcomes and still fail to encode relative phases.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 3,
  "why": "<p>The first sign records the electron projection and the second records the proton projection. For example, <span class=\"fl-inline\">|++\\rangle</span> and <span class=\"fl-inline\">|+-\\rangle</span> both have electron eigenvalue <span class=\"fl-inline\">+1</span> under <span class=\"fl-inline\">\\sigma_{ez}</span>, while <span class=\"fl-inline\">\\sigma_{pz}</span> gives opposite signs.</p>",
  "other": {
   "A": "<p>The chapter explicitly orders the electron sign first; this answer reverses the convention.</p>",
   "B": "<p>The first sign labels a subsystem projection, not the coupled total-spin quantum number.</p>",
   "C": "<p>The ground-orbital label is not one of the two signs in this spin ket.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 3,
  "why": "<p>In electron-first order, the operator <span class=\"fl-inline\">\\sigma_x\\otimes I</span> applies <span class=\"fl-inline\">\\sigma_x</span> only to the first spin. Its action on <span class=\"fl-inline\">|++\\rangle</span> gives <span class=\"fl-inline\">|-+\\rangle</span>. Physical electron spin <span class=\"fl-inline\">S_{ex}</span> includes the extra factor <span class=\"fl-inline\">\\hbar/2</span>.</p>",
  "other": {
   "B": "<p>The nonidentity factor is in the second slot, so this flips the proton.</p>",
   "C": "<p>Adding two single-spin matrices still gives a two-by-two matrix. The joint operator acts in four dimensions.</p>",
   "D": "<p>Multiplying two Pauli matrices on one spin gives <span class=\"fl-inline\">-i\\sigma_y</span>, without the required proton identity factor.</p>"
  }
 },
 "MCQ-04": {
  "answer": "D",
  "page": 3,
  "why": "<p>The tensor-product rule gives exactly the same matrix in either order.</p><span class=\"fl-display\">(\\sigma_i\\otimes I)(I\\otimes\\sigma_j)=\\sigma_i\\otimes\\sigma_j</span><span class=\"fl-display\">=(I\\otimes\\sigma_j)(\\sigma_i\\otimes I).</span><p>This commutation is independent of the field and the two-spin state.</p>",
  "other": {
   "A": "<p>Pauli operators on different tensor factors commute; blanket anticommutation is false.</p>",
   "B": "<p>Their commutation follows from tensor slots at every field, not only at zero field.</p>",
   "C": "<p>Commutation is an operator identity on the whole space, not a property confined to the singlet.</p>"
  }
 },
 "MCQ-05": {
  "answer": "D",
  "page": 4,
  "why": "<p>Rotate both spin vectors by the same orthogonal matrix <span class=\"fl-inline\">R</span>. Their scalar product contains <span class=\"fl-inline\">R^TR=I</span> and is unchanged.</p><span class=\"fl-display\">(R\\boldsymbol\\sigma_e)\\cdot(R\\boldsymbol\\sigma_p)=\\boldsymbol\\sigma_e\\cdot\\boldsymbol\\sigma_p.</span><p>Equal coupling of all three axes makes this interaction rotationally invariant.</p>",
  "other": {
   "A": "<p><i>Aσ<sub>ez</sub></i> singles out z and is not rotationally invariant.</p>",
   "B": "<p><i>Aσ<sub>ex</sub></i> singles out x and likewise breaks rotational symmetry.</p>",
   "C": "<p>Although this term involves both spins, rotating <span class=\"fl-inline\">z</span> into <span class=\"fl-inline\">x</span> changes it into a different interaction.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 4,
  "why": "<p>All three triplet states are symmetric under spin-label exchange <span class=\"fl-inline\">P</span>. The operator <span class=\"fl-inline\">A(2P-I)</span> therefore gives <span class=\"fl-inline\">A</span> on each one. For the zero-projection triplet the same result follows from the middle block,</p><span class=\"fl-display\">A\\begin{pmatrix}-1&amp;2\\\\2&amp;-1\\end{pmatrix}\\binom11=A\\binom11.</span>",
  "other": {
   "B": "<p>The opposite-sign combination has this singlet energy.</p>",
   "C": "<p>The flip coupling equals <span class=\"fl-inline\">2A</span>. Its contribution combines with a diagonal <span class=\"fl-inline\">-A</span> for the symmetric column.</p>",
   "D": "<p>Zero is the trace average, not the energy of each triplet member.</p>"
  }
 },
 "MCQ-07": {
  "answer": "B",
  "page": 4,
  "why": "<p>A transition measures the difference of stationary energies. For positive hyperfine coupling, the triplet lies above the singlet by</p><span class=\"fl-display\">\\Delta E=E_T-E_S=A-(-3A)=4A.</span><p>Adding the same orbital energy to both levels leaves this gap fixed.</p>",
  "other": {
   "A": "<p>This is the triplet energy relative to the chosen reference. The singlet lies below that reference.</p>",
   "C": "<p>This is the off-diagonal flip coupling, half the spectral gap.</p>",
   "D": "<p>The triplet lies at <span class=\"fl-inline\">+A</span>, not <span class=\"fl-inline\">+3A</span>, so the two levels are not centered at zero.</p>"
  }
 },
 "MCQ-08": {
  "answer": "A",
  "page": 5,
  "why": "<p>For total projection zero, only <span class=\"fl-inline\">|+-\\rangle</span> and <span class=\"fl-inline\">|-+\\rangle</span> can occur. The triplet requires equal amplitudes under exchange. Normalizing the sum gives the coefficients <span class=\"fl-inline\">1/\\sqrt2</span> and <span class=\"fl-inline\">1/\\sqrt2</span>.</p>",
  "other": {
   "B": "<p>The minus combination is antisymmetric and is the singlet.</p>",
   "C": "<p>A bare antiparallel product is a superposition of triplet-zero and singlet.</p>",
   "D": "<p>This normalized superposition belongs to the triplet sector but a projection measurement gives <span class=\"fl-inline\">+1</span> or <span class=\"fl-inline\">-1</span> in units of <span class=\"fl-inline\">\\hbar</span>, never zero.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 5,
  "why": "<p>The scalar spin interaction commutes with common rotations, including the total angular momentum generators. Lowering the projection of the <span class=\"fl-inline\">m=+1</span> state produces the other members of the same multiplet without changing their energy. All three therefore lie at <span class=\"fl-inline\">A</span>.</p>",
  "other": {
   "B": "<p>Triplet members have different product labels; equality of labels cannot explain degeneracy.</p>",
   "C": "<p>The probability postulate does not set Hamiltonian eigenvalues.</p>",
   "D": "<p>The proton has spin one-half; setting it to zero destroys the two-spin model.</p>"
  }
 },
 "MCQ-10": {
  "answer": "D",
  "page": 5,
  "why": "<p>A photon travels one vacuum wavelength per period, giving <span class=\"fl-inline\">\\nu=c/\\lambda</span>. Hence</p><span class=\"fl-display\">\\Delta E=h\\nu=\\frac{hc}{\\lambda}.</span><p>The units are <span class=\"fl-inline\">\\mathrm{J\\,s}\\times\\mathrm{m\\,s^{-1}}/\\mathrm m=\\mathrm J</span>. A wavelength near <span class=\"fl-inline\">0.211\\,\\mathrm m</span> gives a frequency near <span class=\"fl-inline\">1.42\\,\\mathrm{GHz}</span>.</p>",
  "other": {
   "A": "<p>The ratio <span class=\"fl-inline\">\\lambda/c</span> is a period. Multiplying it by <span class=\"fl-inline\">h</span> gives the wrong units.</p>",
   "B": "<p>The frequency <span class=\"fl-inline\">c/\\lambda</span> must be multiplied by Planck's constant to get energy.</p>",
   "C": "<p>Four times a wavelength is still a length. The factor four relates the gap to the energy coefficient <span class=\"fl-inline\">A</span>.</p>"
  }
 },
 "MCQ-11": {
  "answer": "D",
  "page": 5,
  "why": "<p>The outer products <span class=\"fl-inline\">|++\\rangle</span> and <span class=\"fl-inline\">|--\\rangle</span> have unique total <span class=\"fl-inline\">z</span> projections <span class=\"fl-inline\">+\\hbar</span> and <span class=\"fl-inline\">-\\hbar</span>. The first and fourth Hamiltonian columns have no off-diagonal entries. Only the two zero-projection products have a partner in their own sector.</p>",
  "other": {
   "A": "<p>The antiparallel products are precisely the pair coupled by the transverse hyperfine terms.</p>",
   "B": "<p>The parallel products remain exact eigenstates, so at least two states stay unmixed.</p>",
   "C": "<p>A general superposition contains several energy phases. In particular, the two antiparallel products are coupled.</p>"
  }
 },
 "MCQ-12": {
  "answer": "B",
  "page": 6,
  "why": "<p>For positive moment magnitudes the magnetic term is <span class=\"fl-inline\">\\mu B\\sigma_{ez}-\\mu_p B\\sigma_{pz}</span>. In electron-first order its diagonal entries are</p><span class=\"fl-display\">(d,b,-b,-d),\\quad d=(\\mu-\\mu_p)B,\\quad b=(\\mu+\\mu_p)B.</span><p>Using a common sign would exchange the roles of the sum and difference.</p>",
  "other": {
   "A": "<p>Hermiticity requires real diagonal energies, not equal signs for physically different moments.</p>",
   "C": "<p>Hydrogen as a whole is neutral. Its constituents carry opposite charges and both have spin magnetic moments.</p>",
   "D": "<p>Zeeman signs alter diagonal detuning and therefore change the mixed eigenvectors.</p>"
  }
 },
 "MCQ-13": {
  "answer": "C",
  "page": 6,
  "why": "<p>With <span class=\"fl-inline\">b=(\\mu+\\mu_p)B</span>, the coupled pair is separated by</p><span class=\"fl-display\">E_+-E_-=2\\sqrt{4A^2+b^2}.</span><p>At <span class=\"fl-inline\">b=0</span> the two product energies coincide on the diagonal, yet the off-diagonal <span class=\"fl-inline\">2A</span> leaves a minimum gap <span class=\"fl-inline\">4|A|</span>.</p>",
  "other": {
   "A": "<p>Equal offsets translate both curves together, preserving their separation.</p>",
   "B": "<p>Opposite diagonal slopes allow the bare energies to meet. A nonzero coupling is required to keep them apart here.</p>",
   "D": "<p>Orthogonal basis kets can still have equal energies. The matrix element between them controls the avoided crossing.</p>"
  }
 },
 "MCQ-14": {
  "answer": "A",
  "page": 6,
  "why": "<p>Put <span class=\"fl-inline\">b=(\\mu+\\mu_p)B</span> and expand near zero for <span class=\"fl-inline\">A&gt;0</span>.</p><span class=\"fl-display\">\\sqrt{4A^2+b^2}=2A+\\frac{b^2}{4A}+O(B^4).</span><p>Substituting into <span class=\"fl-inline\">-A\\pm\\sqrt{4A^2+b^2}</span> gives opposite quadratic shifts. The derivative of either root vanishes at <span class=\"fl-inline\">B=0</span>.</p>",
  "other": {
   "B": "<p>The two mixed branches have zero linear slope at the origin, not identical linear shifts.</p>",
   "C": "<p>Their exact square roots produce nonzero even-order corrections.</p>",
   "D": "<p>Static Hermitian evolution shifts energies; exponential decay is not the weak-field spectrum.</p>"
  }
 },
 "MCQ-15": {
  "answer": "C",
  "page": 7,
  "why": "<p>Subtract the mean energy and divide by <span class=\"fl-inline\">|b|</span>, where <span class=\"fl-inline\">b=(\\mu+\\mu_p)B</span>. The off-diagonal entries <span class=\"fl-inline\">2A/|b|</span> vanish in the large-field limit, while the diagonal entries approach opposite signs. The eigenvectors therefore approach the two product columns.</p>",
  "other": {
   "A": "<p>Orthogonal eigenstates cannot become the same normalized ket.</p>",
   "B": "<p>Increasing field changes eigenvectors within the same four-dimensional space.</p>",
   "D": "<p>Large detuning suppresses the minority component, so equal mixing does not persist.</p>"
  }
 },
 "MCQ-16": {
  "answer": "B",
  "page": 7,
  "why": "<p>If <span class=\"fl-inline\">r=C_3/C_2</span> is finite, choose <span class=\"fl-inline\">C_2</span> real and positive. Normalization gives</p><span class=\"fl-display\">(C_2,C_3)=\\frac{(1,r)}{\\sqrt{1+|r|^2}}.</span><p>For <span class=\"fl-inline\">r=2i</span> the weights are <span class=\"fl-inline\">1/5</span> and <span class=\"fl-inline\">4/5</span>. A common phase leaves both weights and the relative phase unchanged.</p>",
  "other": {
   "A": "<p>A squared ratio is only a relative weight and need not sum with the other weight to one.</p>",
   "C": "<p>Setting both coefficients to one gives an unnormalized vector and discards the calculated ratio.</p>",
   "D": "<p>A small but finite component may not be discarded before stating an approximation and its error.</p>"
  }
 },
 "MCQ-17": {
  "answer": "D",
  "page": 7,
  "why": "<p>For <span class=\"fl-inline\">H=\\delta\\sigma_z+g\\sigma_x</span> with fixed <span class=\"fl-inline\">g&gt;0</span>, the upper eigenvalue is <span class=\"fl-inline\">+\\sqrt{\\delta^2+g^2}</span>. Its first component has weight</p><span class=\"fl-display\">P_1=\\tfrac12\\left(1+\\frac{\\delta}{\\sqrt{\\delta^2+g^2}}\\right).</span><p>It passes continuously through <span class=\"fl-inline\">1/2</span>. The dominant basis ket changes sides while the upper eigenbranch remains continuous.</p>",
  "other": {
   "A": "<p>When the dominant basis ket switches, keeping that ket would switch branches.</p>",
   "B": "<p>An arbitrary phase can reverse a coefficient's sign without changing the state.</p>",
   "C": "<p>The finite coupling opens a gap. The uncoupled energy can run straight across it without being an eigenvalue.</p>"
  }
 },
 "MCQ-18": {
  "answer": "B",
  "page": 8,
  "why": "<p>In the ordered pair <span class=\"fl-inline\">|+-\\rangle,|-+\\rangle</span> the electron Pauli operator is diagonal with entries <span class=\"fl-inline\">+1,-1</span>. Thus</p><span class=\"fl-display\">\\langle\\sigma_{ez}\\rangle=|C_2|^2-|C_3|^2.</span><p>An actual angular momentum measurement has mean <span class=\"fl-inline\">\\hbar/2</span> times this difference. Equal weights give zero regardless of relative phase.</p>",
  "other": {
   "A": "<p>A common phase changes this sum, while an expectation value is invariant.</p>",
   "C": "<p>This expression contains a cross term. The two proton states are orthogonal, and the operator does not mix them.</p>",
   "D": "<p>The sum is the norm squared. It assigns the same sign to both electron projections.</p>"
  }
 },
 "MCQ-19": {
  "answer": "A",
  "page": 8,
  "why": "<p>The symmetric states have <span class=\"fl-inline\">m=1,0,-1</span>. The collective lowering operator connects them, starting with</p><span class=\"fl-display\">J_-|++\\rangle=\\sqrt2\\,\\hbar|1,0\\rangle.</span><p>The next step reaches <span class=\"fl-inline\">|--\\rangle</span>. These are the three projections of one spin-one multiplet.</p>",
  "other": {
   "B": "<p>The symmetric dimension-three sector is irreducible spin one, not another spin-half doublet.</p>",
   "C": "<p>A scalar representation is one-dimensional and cannot describe three mixed triplet components.</p>",
   "D": "<p>Common rotations act unitarily on the triplet; the representation is not absent.</p>"
  }
 },
 "MCQ-20": {
  "answer": "C",
  "page": 8,
  "why": "<p>For a rotation about <span class=\"fl-inline\">y</span> the generator is <span class=\"fl-inline\">S_y=\\hbar\\sigma_y/2</span>. Using <span class=\"fl-inline\">\\sigma_y^2=I</span> gives</p><span class=\"fl-display\">U_y(\\theta)=I\\cos\\tfrac\\theta2-i\\sigma_y\\sin\\tfrac\\theta2.</span><p>Two turns of <span class=\"fl-inline\">\\pi</span> give <span class=\"fl-inline\">(-i\\sigma_y)^2=-I</span> on a single spinor, though the physical apparatus returns to its starting direction.</p>",
  "other": {
   "A": "<p>The apparatus rotates through the full physical angle; the half-angle belongs to spinor representation theory.</p>",
   "B": "<p>Probabilities are squared amplitudes but do not require dividing every geometric angle by two.</p>",
   "D": "<p>The half-angle follows from the spin generator even for an isolated spin with no hyperfine interaction.</p>"
  }
 },
 "MCQ-21": {
  "answer": "C",
  "page": 9,
  "why": "<p>Suppose <span class=\"fl-inline\">U|+\\rangle=a|+\\rangle+c|-\\rangle</span> and <span class=\"fl-inline\">U|-\\rangle=b|+\\rangle+d|-\\rangle</span>. In the rotated singlet the <span class=\"fl-inline\">|++\\rangle</span> amplitude is proportional to <span class=\"fl-inline\">ab-ba=0</span>, and the <span class=\"fl-inline\">|--\\rangle</span> amplitude cancels as well. The remaining numerator is</p><span class=\"fl-display\">(ad-bc)(|+-\\rangle-|-+\\rangle).</span>",
  "other": {
   "A": "<p>The trace gives two for the identity, which must leave the singlet unchanged.</p>",
   "B": "<p>This vanishes for the identity. The coefficient of each antiparallel ket involves one factor from each row.</p>",
   "D": "<p>Squared diagonal entries would give a factor of two even for the identity rotation.</p>"
  }
 },
 "MCQ-22": {
  "answer": "A",
  "page": 9,
  "why": "<p>A <span class=\"fl-inline\">z</span> rotation on the electron alone multiplies the two antiparallel products by opposite phases. Recombining them gives</p><span class=\"fl-display\">|s\\rangle\\to\\cos(\\theta/2)|s\\rangle</span><span class=\"fl-display\">\\qquad-i\\sin(\\theta/2)|1,0\\rangle.</span><p>At <span class=\"fl-inline\">\\theta=\\pi</span> the triplet probability is one. A common rotation would have left the singlet intact.</p>",
  "other": {
   "B": "<p>Singlet invariance requires one common rotation; unrelated local rotations generally create triplet amplitude.</p>",
   "C": "<p>Unitary local rotations preserve the four-dimensional product space instead of collapsing it.</p>",
   "D": "<p>Rotating different tensor slots gives commuting operations. Two rotations about different axes on the same spin can still fail to commute.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 9,
  "why": "<p>A gap gives the resonance condition <span class=\"fl-inline\">\\hbar\\omega=E_f-E_i</span> for absorption. For a fixed weak drive, the upward rate on resonance contains the factor</p><span class=\"fl-display\">p_i|\\langle f|V|i\\rangle|^2.</span><p>With equal initial populations, doubling the transition amplitude quadruples that factor. A zero matrix element gives a dark transition even at resonance.</p>",
  "other": {
   "A": "<p>Different gaps can have forbidden or weak matrix elements, so they need not be equally bright.</p>",
   "C": "<p>Nonzero drive matrix elements allow transitions; the level diagram does not prohibit them all.</p>",
   "D": "<p>Intensity depends on populations and coupling, not on the numerical energy label alone.</p>"
  }
 },
 "MCQ-24": {
  "answer": "C",
  "page": 9,
  "why": "<p>With permutation matrix <span class=\"fl-inline\">P</span>, the new Hamiltonian is <span class=\"fl-inline\">PHP^\\dagger</span>. If <span class=\"fl-inline\">Hc=Ec</span>, then <span class=\"fl-inline\">(PHP^\\dagger)Pc=E(Pc)</span>. For analyzer <span class=\"fl-inline\">a</span> the overlap also survives,</p><span class=\"fl-display\">|(Pa)^\\dagger Pc|^2=|a^\\dagger c|^2.</span>",
  "other": {
   "A": "<p>A component's row number changes under permutation and is not an invariant.</p>",
   "B": "<p>A permutation can move an entry to a different row and column. A diagonal matrix with unequal entries already illustrates this.</p>",
   "D": "<p>Interchanging the second and third products interchanges their coefficients, which can have different magnitudes and phases.</p>"
  }
 },
 "MCQ-25": {
  "answer": "B",
  "page": 10,
  "why": "<p>The <span class=\"fl-inline\">x</span> factors flip both spins without a phase, giving <span class=\"fl-inline\">|-+\\rangle</span>. The <span class=\"fl-inline\">y</span> factors give</p><span class=\"fl-display\">(i|-\\rangle)\\otimes(-i|+\\rangle)=|-+\\rangle.</span><p>The two contributions add to <span class=\"fl-inline\">2A|-+\\rangle</span>. On parallel spins, the two <span class=\"fl-inline\">y</span> phases would instead have product <span class=\"fl-inline\">-1</span>.</p>",
  "other": {
   "A": "<p>Ignoring the transverse terms guarantees the factor of two will be missed rather than detected.</p>",
   "C": "<p>The trace stays zero even if the off-diagonal coupling is wrong, so it is an insufficient check.</p>",
   "D": "<p>Assuming the target gap is circular reasoning and cannot audit the matrix element.</p>"
  }
 },
 "MCQ-26": {
  "answer": "B",
  "page": 10,
  "why": "<p>For a fixed pure electron state <span class=\"fl-inline\">|u\\rangle</span>, the joint ket factors as <span class=\"fl-inline\">|u\\rangle\\otimes(a|+\\rangle+b|-\\rangle)</span>. Only <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">b</span> remain to be specified before imposing the normalization and phase conventions on the proton spinor.</p>",
  "other": {
   "A": "<p>Fixing one spin leaves a two-dimensional state, not four independent probabilities.</p>",
   "C": "<p>A general remaining spinor needs two amplitudes before normalization, not one.</p>",
   "D": "<p>Six amplitudes exceed the dimension of the unfixed one-spin space.</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 10,
  "why": "<p>Reversing the convention exchanges entries 2 and 3 of the product-state column. If <span class=\"fl-inline\">Q</span> makes that exchange, the same operator has matrix <span class=\"fl-inline\">H'=QHQ^\\dagger</span>. Thus a diagonal block <span class=\"fl-inline\">\\operatorname{diag}(a,b)</span> becomes <span class=\"fl-inline\">\\operatorname{diag}(b,a)</span> while its characteristic polynomial stays <span class=\"fl-inline\">(a-E)(b-E)</span>.</p>",
  "other": {
   "B": "<p>A basis permutation cannot change invariant eigenvalues merely by relabeling coordinates.</p>",
   "C": "<p>Some special matrices look identical after exchange. For distinct diagonal entries on the antiparallel states the printed entries swap.</p>",
   "D": "<p>A unitary permutation preserves Hermiticity; it cannot make a Hermitian matrix non-Hermitian.</p>"
  }
 },
 "MCQ-28": {
  "answer": "C",
  "page": 11,
  "why": "<p>The proton occupies the second tensor slot. The operator <span class=\"fl-inline\">I\\otimes\\sigma_x</span> sends <span class=\"fl-inline\">|++\\rangle</span> to <span class=\"fl-inline\">|+-\\rangle</span> without changing the electron. Multiplication by <span class=\"fl-inline\">\\hbar/2</span> gives the physical proton spin component.</p>",
  "other": {
   "A": "<p>Acting on <span class=\"fl-inline\">|++\\rangle</span>, this flips the first spin and gives <span class=\"fl-inline\">|-+\\rangle</span>. In the electron-first basis that changes the electron, leaving the proton unchanged.</p>",
   "B": "<p>The identity sends <span class=\"fl-inline\">|++\\rangle</span> back to itself. The proton's <span class=\"fl-inline\">x</span> Pauli operator must reverse the second <span class=\"fl-inline\">z</span> label.</p>",
   "D": "<p>This diagonal product reads the correlation of the two <span class=\"fl-inline\">z</span> labels. It cannot flip either one.</p>"
  }
 },
 "MCQ-29": {
  "answer": "B",
  "page": 11,
  "why": "<p>Electron <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">y</span> act on the same first factor. Their products contain <span class=\"fl-inline\">\\sigma_x\\sigma_y=i\\sigma_z</span> and <span class=\"fl-inline\">\\sigma_y\\sigma_x=-i\\sigma_z</span>, respectively, so</p><span class=\"fl-display\">[\\sigma_{ex},\\sigma_{ey}]=2i\\sigma_z\\otimes I.</span><p>The untouched proton factor does not remove the commutator.</p>",
  "other": {
   "A": "<p>Electron x and y satisfy <i>[σ<sub>x</sub>,σ<sub>y</sub>]=2iσ<sub>z</sub></i>, so they do not commute.</p>",
   "C": "<p>Changing field strength does not turn two Pauli components into commuting operators.</p>",
   "D": "<p>The x and y Pauli matrices are distinct and have a nonzero commutator.</p>"
  }
 },
 "MCQ-30": {
  "answer": "A",
  "page": 11,
  "why": "<p>A common rotation carrying <span class=\"fl-inline\">z</span> into <span class=\"fl-inline\">x</span> sends <span class=\"fl-inline\">A\\sigma_{ez}\\sigma_{pz}</span> to <span class=\"fl-inline\">A\\sigma_{ex}\\sigma_{px}</span>. The first term leaves <span class=\"fl-inline\">|++\\rangle</span> proportional to itself, whereas the second sends it to <span class=\"fl-inline\">A|--\\rangle</span>. The two operators differ.</p>",
  "other": {
   "B": "<p>Keeping only z makes the interaction anisotropic, not more symmetric.</p>",
   "C": "<p>The z-product Hamiltonian splits parallel and antiparallel products, so degeneracy is not guaranteed.</p>",
   "D": "<p>Changing the interaction does not remove either tensor factor from the Hilbert space.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 12,
  "why": "<p>The singlet changes sign under spin-label exchange, so <span class=\"fl-inline\">A(2P-I)</span> yields <span class=\"fl-inline\">A(-2-1)=-3A</span>. Direct multiplication by the antiparallel block verifies</p><span class=\"fl-display\">A\\begin{pmatrix}-1&amp;2\\\\2&amp;-1\\end{pmatrix}\\binom1{-1}=-3A\\binom1{-1}.</span>",
  "other": {
   "A": "<p>The symmetric triplet has exchange eigenvalue <span class=\"fl-inline\">+1</span> and energy <span class=\"fl-inline\">A</span>.</p>",
   "C": "<p>The middle diagonal entry leaves out the coupling to the opposite arrangement.</p>",
   "D": "<p>The two transverse flips contribute <span class=\"fl-inline\">-2A</span> to the antisymmetric combination, reinforcing the negative diagonal entry.</p>"
  }
 },
 "MCQ-32": {
  "answer": "B",
  "page": 12,
  "why": "<p>The ordinary line frequency is <span class=\"fl-inline\">\\nu=4A/h</span>. On replacing <span class=\"fl-inline\">A</span> by <span class=\"fl-inline\">2A</span>, the new frequency is <span class=\"fl-inline\">8A/h=2\\nu</span>. The corresponding vacuum wavelength halves.</p>",
  "other": {
   "A": "<p>The gap and photon frequency are proportional, so doubling A cannot halve the frequency.</p>",
   "C": "<p>Holding frequency fixed would contradict <i>hν=4A</i>.</p>",
   "D": "<p>A real doubled coupling gives a real doubled frequency, not an imaginary one.</p>"
  }
 },
 "MCQ-33": {
  "answer": "D",
  "page": 12,
  "why": "<p>Interchanging the two spin labels sends <span class=\"fl-inline\">|+-\\rangle-|-+\\rangle</span> to its negative. Dividing by <span class=\"fl-inline\">\\sqrt2</span> gives the normalized antisymmetric state, the sole singlet ray. Its total projection and total spin both vanish.</p>",
  "other": {
   "A": "<p>The plus combination is symmetric and belongs to the triplet.</p>",
   "B": "<p>The parallel ket has total projection plus one and cannot be the spin-zero singlet.</p>",
   "C": "<p>An incoherent mixture is not the pure antisymmetric singlet ket.</p>"
  }
 },
 "MCQ-34": {
  "answer": "A",
  "page": 12,
  "why": "<p>A field along <span class=\"fl-inline\">z</span> adds opposite slopes to the parallel branches. At zero field,</p><span class=\"fl-display\">\\frac{dE_{++}}{dB}=\\mu-\\mu_p,\\quad\\frac{dE_{--}}{dB}=-(\\mu-\\mu_p).</span><p>The zero-projection triplet branch has zero initial slope. These different shifts lift the threefold degeneracy.</p>",
  "other": {
   "B": "<p>Normalization changes vector length, not the Hamiltonian's rotational symmetry.</p>",
   "C": "<p>A basis relabeling cannot split an invariant spectrum.</p>",
   "D": "<p>One common phase leaves every energy and degeneracy unchanged.</p>"
  }
 },
 "MCQ-35": {
  "answer": "D",
  "page": 13,
  "why": "<p>At fixed <span class=\"fl-inline\">h</span> and <span class=\"fl-inline\">c</span> the ratio of two photon energies is the inverse ratio of their vacuum wavelengths. For example, changing from <span class=\"fl-inline\">600\\,\\mathrm{nm}</span> to <span class=\"fl-inline\">400\\,\\mathrm{nm}</span> multiplies the energy by <span class=\"fl-inline\">600/400=1.5</span>.</p>",
  "other": {
   "A": "<p>Photon energy varies inversely with wavelength, so it cannot decrease when wavelength shortens.</p>",
   "B": "<p>A wavelength change necessarily changes <i>hc/λ</i>.</p>",
   "C": "<p>Photon energy is an observable energy, not a probability.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 13,
  "why": "<p>Consider <span class=\"fl-inline\">|+-\\rangle</span>. The <span class=\"fl-inline\">x</span> product gives <span class=\"fl-inline\">|-+\\rangle</span>, and the <span class=\"fl-inline\">y</span> product gives <span class=\"fl-inline\">i(-i)|-+\\rangle</span>. Adding them gives the matrix element <span class=\"fl-inline\">2A</span> for a simultaneous spin flip within the zero-projection sector.</p>",
  "other": {
   "A": "<p>A magnetic field changes diagonal energies but does not destroy normalization.</p>",
   "C": "<p>Both antiparallel products have total z projection zero, so this claim reverses the conservation argument.</p>",
   "D": "<p>The identity leaves a state unchanged and cannot swap the antiparallel products.</p>"
  }
 },
 "MCQ-37": {
  "answer": "D",
  "page": 13,
  "why": "<p>For fixed laboratory spin labels the entire Zeeman operator is <span class=\"fl-inline\">B(\\mu\\sigma_{ez}-\\mu_p\\sigma_{pz})</span>. Substituting <span class=\"fl-inline\">-B</span> negates every diagonal contribution. The exact mixed energies can still be even in <span class=\"fl-inline\">B</span> because they depend on its square.</p>",
  "other": {
   "A": "<p>A diagonal entry and an eigenvalue of the complete coupled block can have different field dependence.</p>",
   "B": "<p>The proton term contains the same directed field, so it changes sign as well.</p>",
   "C": "<p>The electron contribution also depends linearly on the field and reverses.</p>"
  }
 },
 "MCQ-38": {
  "answer": "C",
  "page": 14,
  "why": "<p>Setting <span class=\"fl-inline\">A=0</span> leaves the antiparallel block <span class=\"fl-inline\">\\operatorname{diag}(b,-b)</span>, where <span class=\"fl-inline\">b=(\\mu+\\mu_p)B</span>. Both the coupling and the minimum gap vanish. The two product levels meet at zero field without any mixing.</p>",
  "other": {
   "A": "<p>Removing A removes the gap rather than making it larger.</p>",
   "B": "<p>Setting the spin coupling to zero does not eliminate the applied magnetic field.</p>",
   "D": "<p>The state space still contains four product states when the interaction vanishes.</p>"
  }
 },
 "MCQ-39": {
  "answer": "A",
  "page": 14,
  "why": "<p>Both zero-field states have equal probabilities on <span class=\"fl-inline\">|+-\\rangle</span> and <span class=\"fl-inline\">|-+\\rangle</span>. The diagonal shifts therefore average to <span class=\"fl-inline\">b/2-b/2=0</span>. The field preserves total <span class=\"fl-inline\">z</span> projection, so the other two zero-field triplet members introduce no first-order mixing with <span class=\"fl-inline\">T_0</span>.</p>",
  "other": {
   "B": "<p>Their energies <span class=\"fl-inline\">A</span> and <span class=\"fl-inline\">-3A</span> are well defined. A zero slope is compatible with a nonzero energy.</p>",
   "C": "<p>Each contains a spin-one-half electron and a spin-one-half proton. The average magnetic shifts cancel.</p>",
   "D": "<p>The first-order coefficient vanishes by expectation value, not by assuming the applied field is zero.</p>"
  }
 },
 "MCQ-40": {
  "answer": "D",
  "page": 14,
  "why": "<p>For <span class=\"fl-inline\">b=\\mu' B&gt;0</span> and <span class=\"fl-inline\">b\\gg2A&gt;0</span>, the upper level approaches the first product ket. The other row gives</p><span class=\"fl-display\">\\frac{C_3}{C_2}=\\frac{2A}{\\sqrt{4A^2+b^2}+b}\\simeq\\frac{A}{b}.</span><p>For either sign of field the minority amplitude magnitude scales as <span class=\"fl-inline\">A/|b|</span>, while the minority probability scales as <span class=\"fl-inline\">A^2/b^2</span>.</p>",
  "other": {
   "A": "<p><i>μ'B/A</i> grows with field and therefore describes the inverse of the small mixing parameter.</p>",
   "B": "<p>Equal weights occur at zero field and shrink asymmetrically with increasing bias.</p>",
   "C": "<p>This gives the leading minority probability after squaring the amplitude.</p>"
  }
 },
 "MCQ-41": {
  "answer": "B",
  "page": 14,
  "why": "<p>At <span class=\"fl-inline\">C_3/C_2=-1</span>, choose <span class=\"fl-inline\">C_2=1/\\sqrt2</span>. This gives</p><span class=\"fl-display\">|s\\rangle=\\frac{|+-\\rangle-|-+\\rangle}{\\sqrt2}.</span><p>Exchanging the spin slots multiplies the ket by <span class=\"fl-inline\">-1</span>. Its overlap with the symmetric zero-projection triplet vanishes.</p>",
  "other": {
   "A": "<p>Ratio minus one produces the antisymmetric combination, not the plus-sign triplet.</p>",
   "C": "<p>A parallel product has total projection plus or minus one, outside the mixed block.</p>",
   "D": "<p>The vector with ratio minus one is nonzero and becomes physical after normalization.</p>"
  }
 },
 "MCQ-42": {
  "answer": "A",
  "page": 15,
  "why": "<p>In the sudden limit the state scarcely changes during the sweep. Suppose the new upper ket is <span class=\"fl-inline\">\\cos\\alpha\\,|u\\rangle+\\sin\\alpha\\,|l\\rangle</span> in the old eigenbasis. For a system initially in <span class=\"fl-inline\">|u\\rangle</span>,</p><span class=\"fl-display\">P_{\\rm upper}=\\cos^2\\alpha,\\quad P_{\\rm lower}=\\sin^2\\alpha.</span><p>At <span class=\"fl-inline\">\\alpha=\\pi/4</span> both branches receive half the probability.</p>",
  "other": {
   "B": "<p>A rapid sweep is the opposite of the slow change required for guaranteed adiabatic following.</p>",
   "C": "<p>Unitary time evolution conserves total probability even when branches exchange population.</p>",
   "D": "<p>A field sweep changes amplitudes, not the dimension of the tensor-product space.</p>"
  }
 },
 "MCQ-43": {
  "answer": "C",
  "page": 15,
  "why": "<p>Each product ket carries opposite electron and proton projections. Hence <span class=\"fl-inline\">J_z=S_{ez}+S_{pz}</span> obeys</p><span class=\"fl-display\">J_z|+-\\rangle=J_z|-+\\rangle=0.</span><p>Linearity gives zero for every superposition in their span. Both the mean and the variance of total <span class=\"fl-inline\">J_z</span> vanish.</p>",
  "other": {
   "A": "<p>Every basis ket in this subspace has total z projection zero, so the result cannot be one.</p>",
   "B": "<p>The weight of the first product state is a probability. Its total projection is already zero.</p>",
   "D": "<p>Neither ket has a nonzero matrix element of <span class=\"fl-inline\">J_z</span> to the other, so the relative phase cannot contribute.</p>"
  }
 },
 "MCQ-44": {
  "answer": "C",
  "page": 15,
  "why": "<p>Acting with <span class=\"fl-inline\">U</span> on both slots of the antisymmetric pair gives</p><span class=\"fl-display\">(U\\otimes U)|s\\rangle=(\\det U)|s\\rangle.</span><p>The terms with identical spins cancel and the cross terms give the determinant. For any spin rotation <span class=\"fl-inline\">\\det U=1</span>, so the singlet transforms as a scalar.</p>",
  "other": {
   "A": "<p>Spin two would require five magnetic projections, not one singlet component.</p>",
   "B": "<p>A vector needs three components, which are supplied by the triplet.</p>",
   "D": "<p>Spin one half has two magnetic projections. The singlet has only one.</p>"
  }
 },
 "MCQ-45": {
  "answer": "A",
  "page": 16,
  "why": "<p>Write <span class=\"fl-inline\">c=\\cos(\\theta/2)</span> and <span class=\"fl-inline\">s=\\sin(\\theta/2)</span> for a common <span class=\"fl-inline\">y</span> rotation. The two paths back to the symmetric <span class=\"fl-inline\">m=0</span> ket give</p><span class=\"fl-display\">d^1_{00}=c^2-s^2=\\cos\\theta.</span><p>The minus sign comes from the product of the two off-diagonal spinor entries.</p>",
  "other": {
   "B": "<p>The triplet matrix is derived from, not independent of, the constituent rotations.</p>",
   "C": "<p>Trigonometric products generate full angles without any unit conversion.</p>",
   "D": "<p>The triplet amplitudes themselves transform with full-angle combinations before probabilities are formed.</p>"
  }
 },
 "MCQ-46": {
  "answer": "C",
  "page": 16,
  "why": "<p>For a <span class=\"fl-inline\">y</span> rotation write <span class=\"fl-inline\">c=\\cos(\\theta/2)</span> and <span class=\"fl-inline\">s=\\sin(\\theta/2)</span>. Its determinant is</p><span class=\"fl-display\">\\det\\begin{pmatrix}c&amp;-s\\\\s&amp;c\\end{pmatrix}=c^2+s^2=1.</span><p>Every <span class=\"fl-inline\">SU(2)</span> rotation has determinant one. This leaves the singlet amplitude, including its phase, unchanged under a common rotation.</p>",
  "other": {
   "A": "<p>Zero would annihilate a normalized singlet and violate unitarity.</p>",
   "B": "<p>A full turn gives a sign on each individual spinor. Their two signs multiply to plus one.</p>",
   "D": "<p>The zero-projection triplet can have this return amplitude for a <span class=\"fl-inline\">y</span> rotation. The singlet is invariant for every angle.</p>"
  }
 },
 "MCQ-47": {
  "answer": "D",
  "page": 16,
  "why": "<p>The exchange operator <span class=\"fl-inline\">P</span> obeys <span class=\"fl-inline\">P(U\\otimes U)=(U\\otimes U)P</span>. If <span class=\"fl-inline\">P|\\psi\\rangle=|\\psi\\rangle</span>, the rotated ket is therefore symmetric too. Its three triplet coordinates determine the entire output without any singlet component.</p>",
  "other": {
   "A": "<p>Unrelated local controls can mix singlet and triplet and therefore require the full product representation.</p>",
   "B": "<p>The zero-projection subspace contains the singlet as well as a triplet state.</p>",
   "C": "<p>Equal angles about different axes need not preserve exchange symmetry. For example, opposite <span class=\"fl-inline\">z</span> rotations can mix the zero-projection triplet with the singlet.</p>"
  }
 },
 "MCQ-48": {
  "answer": "C",
  "page": 17,
  "why": "<p>Compare two drives on the electron in the product basis. A transverse drive gives <span class=\"fl-inline\">\\langle-+|\\sigma_{ex}|++\\rangle=1</span>, while a longitudinal drive gives <span class=\"fl-inline\">\\langle-+|\\sigma_{ez}|++\\rangle=0</span>. The perturbation determines the overlap even when the energy diagram is unchanged.</p>",
  "other": {
   "A": "<p>Printed vertical order supplies energies but not which states the drive operator connects.</p>",
   "B": "<p>A global phase cancels from every transition probability.</p>",
   "D": "<p>The trace of the identity gives the space dimension, not a transition selection rule.</p>"
  }
 },
 "MCQ-49": {
  "answer": "D",
  "page": 17,
  "why": "<p>Under a reordering <span class=\"fl-inline\">P</span> the state becomes <span class=\"fl-inline\">Pc</span> and each analyzer ket becomes <span class=\"fl-inline\">Pa</span>. The Hamiltonian and the analyzer projector transform by the same rule,</p><span class=\"fl-display\">H'=PHP^\\dagger,</span><span class=\"fl-display\">\\Pi'_a=P|a\\rangle\\langle a|P^\\dagger.</span><p>This preserves the equation of motion and every measured probability.</p>",
  "other": {
   "A": "<p>Reordering the state alone can give the wrong expectation of a diagonal operator.</p>",
   "B": "<p>Leaving the state coordinates fixed can attach amplitudes to the wrong product kets.</p>",
   "C": "<p>A fixed analyzer column can then represent a different direction in the product space and yield different probabilities.</p>"
  }
 },
 "MCQ-50": {
  "answer": "B",
  "page": 17,
  "why": "<p>Let <span class=\"fl-inline\">b</span> be the real flip element in the zero-projection block with diagonal entries <span class=\"fl-inline\">-A</span>. The symmetric and antisymmetric energies are</p><span class=\"fl-display\">E_\\pm=-A\\pm b.</span><p>At <span class=\"fl-inline\">b=2A</span> the difference is <span class=\"fl-inline\">4A</span>. Using <span class=\"fl-inline\">b=A</span> gives only <span class=\"fl-inline\">2A</span> and also breaks the degeneracy with the parallel triplet states at <span class=\"fl-inline\">A</span>.</p>",
  "other": {
   "A": "<p>The symmetric and antisymmetric combinations shift in opposite directions when the flip element changes.</p>",
   "C": "<p>The trace depends only on diagonal entries, which are unchanged in this test.</p>",
   "D": "<p>The flip element connects only the two antiparallel products. Both parallel states remain at energy <span class=\"fl-inline\">A</span>.</p>"
  }
 },
 "FRQ-01": {
  "page": 18,
  "why": "<p><b>(a)</b> Put the electron in the first slot. In order, the four kets are <span class=\"fl-inline\">|++\\rangle</span>, <span class=\"fl-inline\">|+-\\rangle</span>, <span class=\"fl-inline\">|-+\\rangle</span> and <span class=\"fl-inline\">|--\\rangle</span>. With <span class=\"fl-inline\">I</span> the two-dimensional identity,</p><span class=\"fl-display\">\\sigma_{ei}=\\sigma_i\\otimes I,\\quad \\sigma_{pj}=I\\otimes\\sigma_j.</span><p><b>(b)</b> In either order, <span class=\"fl-inline\">\\sigma_{ei}\\sigma_{pj}</span> gives <span class=\"fl-inline\">\\sigma_i\\otimes\\sigma_j</span>, so the cross commutator vanishes. Within the electron slot,</p><span class=\"fl-display\">[\\sigma_{ex},\\sigma_{ey}]=[\\sigma_x,\\sigma_y]\\otimes I</span><span class=\"fl-display\">=2i\\,\\sigma_z\\otimes I=2i\\sigma_{ez}.</span><p><b>(c)</b> For a nonzero input vector choose <span class=\"fl-inline\">N&gt;0</span> with <span class=\"fl-inline\">N^2=\\sum_j|c_j|^2</span>. The normalized coefficient vector is <span class=\"fl-inline\">u=c/N</span>. Projection gives <span class=\"fl-inline\">p_{++}=|c_{++}|^2/N^2</span>, and summing the four probabilities gives one.</p><p><b>(d)</b> Reorder with <span class=\"fl-inline\">u'=Qu</span>, <span class=\"fl-inline\">H'=QHQ^\\dagger</span> and <span class=\"fl-inline\">\\Pi'=Q\\Pi Q^\\dagger</span>. The permutation satisfies <span class=\"fl-inline\">Q^\\dagger Q=I_4</span>, so</p><span class=\"fl-display\">u'^\\dagger\\Pi'u'=u^\\dagger Q^\\dagger Q\\Pi Q^\\dagger Qu</span><span class=\"fl-display\">=u^\\dagger\\Pi u.</span>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Give the four products in order. Place the electron operator on the first factor. Place the proton operator on the second.</li><li><b>Part (b), 3 points.</b> Multiply operators on distinct factors. Deduce their zero commutator. Obtain the same-slot commutator with its factor of <span class=\"fl-inline\">2i</span>.</li><li><b>Part (c), 3 points.</b> Compute the squared norm. Divide amplitudes by its square root. Give the normalized joint probability.</li><li><b>Part (d), 3 points.</b> Transform state coordinates. Conjugate both Hamiltonian and projector. Cancel adjacent inverse permutations in the probability.</li></ul><h4>Alternative approach</h4><p>A consistent proton-first ordering earns full credit if a permutation matrix is shown and every operator and projector is transformed with it.</p><h4>Common errors</h4><p>Common errors are reversing the tensor slots without permuting matrices, normalizing probabilities instead of amplitudes, or transforming the state but not the measurement projector.</p>"
 },
 "FRQ-02": {
  "page": 19,
  "why": "<p><b>(a)</b> In the order <span class=\"fl-inline\">++,+-,-+,--</span>, form the columns by acting on the four product kets. The transverse flips cancel for parallel spins because their <span class=\"fl-inline\">y</span> phases have product <span class=\"fl-inline\">-1</span>. The result is</p><span class=\"fl-display\">H=A\\begin{pmatrix}1&amp;0&amp;0&amp;0\\\\0&amp;-1&amp;2&amp;0\\\\0&amp;2&amp;-1&amp;0\\\\0&amp;0&amp;0&amp;1\\end{pmatrix}.</span><p><b>(b)</b> On <span class=\"fl-inline\">|+-\\rangle</span> the <span class=\"fl-inline\">z</span> product gives <span class=\"fl-inline\">(+1)(-1)=-1</span>. The <span class=\"fl-inline\">x</span> product gives <span class=\"fl-inline\">|-+\\rangle</span> and the <span class=\"fl-inline\">y</span> product gives <span class=\"fl-inline\">i(-i)|-+\\rangle</span>. Thus</p><span class=\"fl-display\">H|+-\\rangle=-A|+-\\rangle+2A|-+\\rangle.</span><p><b>(c)</b> The matrix is real symmetric for real <span class=\"fl-inline\">A</span>, and its trace is <span class=\"fl-inline\">A(1-1-1+1)=0</span>. Since <span class=\"fl-inline\">J_z/\\hbar=\\operatorname{diag}(1,0,0,-1)</span>, every nonzero <span class=\"fl-inline\">H_{ij}</span> connects equal projections and <span class=\"fl-inline\">[H,J_z]=0</span>.</p><p><b>(d)</b> The symmetric and antisymmetric block eigenvalues are <span class=\"fl-inline\">-A+2A=A</span> and <span class=\"fl-inline\">-A-2A=-3A</span>. The first joins the two parallel states. The singlet lies lower for <span class=\"fl-inline\">A&gt;0</span> and the triplet lies lower for <span class=\"fl-inline\">A&lt;0</span>. Reversing the overall factor preserves the eigenbasis. At <span class=\"fl-inline\">A=0</span> all four levels coincide.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify the ordered basis. Place all diagonal terms. Give the two equal flip entries and zero remaining entries.</li><li><b>Part (b), 3 points.</b> Find the negative diagonal sign. Apply both <span class=\"fl-inline\">x</span> flips. Multiply both <span class=\"fl-inline\">y</span> phases and add the contributions.</li><li><b>Part (c), 3 points.</b> Verify Hermiticity. Sum the trace. Check the projections at the coupled indices.</li><li><b>Part (d), 3 points.</b> Compare the two energies. Reverse the ordering for negative <span class=\"fl-inline\">A</span>. Explain why the same eigenvectors work.</li></ul><h4>Alternative approach</h4><p>The matrix may be constructed column by column or from the exchange identity; either route must reproduce the same antiparallel block.</p><h4>Common errors</h4><p>Do not omit the y-product contribution: its two imaginary phases multiply to a positive flip amplitude, producing the second A in the off-diagonal entry.</p>"
 },
 "FRQ-03": {
  "page": 19,
  "why": "<p><b>(a)</b> The swap <span class=\"fl-inline\">P</span> fixes <span class=\"fl-inline\">|++\\rangle</span>, <span class=\"fl-inline\">|--\\rangle</span> and the symmetric sum of antiparallel products. It reverses the sign of their antisymmetric difference. These are the <span class=\"fl-inline\">+1</span> triplet and <span class=\"fl-inline\">-1</span> singlet sectors.</p><p><b>(b)</b> Insert the two exchange eigenvalues into <span class=\"fl-inline\">A(2P-I)</span> to obtain</p><span class=\"fl-display\">E_T=A(2-1)=A,</span><span class=\"fl-display\">E_S=A(-2-1)=-3A.</span><p><b>(c)</b> Because <span class=\"fl-inline\">P^2=I</span>, the operators <span class=\"fl-inline\">\\Pi_T=(I+P)/2</span> and <span class=\"fl-inline\">\\Pi_S=(I-P)/2</span> square to themselves, sum to <span class=\"fl-inline\">I</span> and multiply to zero. The swap fixes two basis kets and interchanges the other two, so <span class=\"fl-inline\">\\operatorname{tr}P=2</span>. The ranks are <span class=\"fl-inline\">(4+2)/2=3</span> and <span class=\"fl-inline\">(4-2)/2=1</span>.</p><p><b>(d)</b> For <span class=\"fl-inline\">V=u\\sigma_{ez}+v\\sigma_{pz}</span>, exchange interchanges <span class=\"fl-inline\">u</span> and <span class=\"fl-inline\">v</span>. On the symmetric and antisymmetric zero-projection states,</p><span class=\"fl-display\">V|T_0\\rangle=(u-v)|S\\rangle,</span><span class=\"fl-display\">V|S\\rangle=(u-v)|T_0\\rangle.</span><p>Thus unequal local coefficients break exchange symmetry and mix those two states. The parallel products still have distinct total projections and cannot enter this block.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Apply exchange to parallel products. Identify the symmetric zero-projection combination. Identify the antisymmetric sector and sign.</li><li><b>Part (b), 3 points.</b> Use the exchange identity. Compute the triplet energy. Compute the singlet energy.</li><li><b>Part (c), 3 points.</b> Construct both projectors. Obtain the trace of the swap. Compute both ranks and verify completeness.</li><li><b>Part (d), 3 points.</b> Show how the field term transforms. Identify the mixed pair and coupling. Explain why the parallel products stay separate.</li></ul><h4>Alternative approach</h4><p>Direct diagonalization of the four-by-four Pauli-product matrix is equivalent to the exchange-projector method when the symmetry labels are identified.</p><h4>Common errors</h4><p>Do not apply exchange eigenvalues to a Hamiltonian containing unequal local terms; exchange is then no longer a symmetry of the full operator.</p>"
 },
 "FRQ-04": {
  "page": 20,
  "why": "<p><b>(a)</b> The two antiparallel products are orthogonal. The squared norm of either their sum or difference is two. Thus</p><span class=\"fl-display\">|T_0\\rangle=\\frac{|+-\\rangle+|-+\\rangle}{\\sqrt2},</span><span class=\"fl-display\">|S\\rangle=\\frac{|+-\\rangle-|-+\\rangle}{\\sqrt2}.</span><p><b>(b)</b> In antiparallel coordinates a vector <span class=\"fl-inline\">(1,\\pm1)^T</span> is returned multiplied by <span class=\"fl-inline\">-A\\pm2A</span>. The symmetric state has energy <span class=\"fl-inline\">A</span> and the antisymmetric state has energy <span class=\"fl-inline\">-3A</span>.</p><p><b>(c)</b> The inner product is <span class=\"fl-inline\">(1-1)/2=0</span>. Both kets give weights <span class=\"fl-inline\">1/2,1/2</span> for the two antiparallel products. Hence <span class=\"fl-inline\">\\langle\\sigma_{ez}\\rangle=\\langle\\sigma_{pz}\\rangle=0</span> for each ket, although the individual spin results are perfectly anticorrelated along <span class=\"fl-inline\">z</span>.</p><p><b>(d)</b> Write <span class=\"fl-inline\">x=At/\\hbar</span>. The initial ket has two equal positive coefficients in the energy basis, giving</p><span class=\"fl-display\">|\\psi(t)\\rangle=\\frac{e^{-ix}|T_0\\rangle+e^{3ix}|S\\rangle}{\\sqrt2}.</span><p>Projection onto <span class=\"fl-inline\">|-+\\rangle</span> gives <span class=\"fl-inline\">(e^{-ix}-e^{3ix})/2</span>. Thus</p><span class=\"fl-display\">P_{-+}=\\sin^2(2x),\\quad P_{+-}=\\cos^2(2x).</span><p>The probabilities sum to one and oscillate at angular frequency <span class=\"fl-inline\">4|A|/\\hbar</span>.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Choose the symmetric triplet. Choose the antisymmetric singlet. Normalize both.</li><li><b>Part (b), 3 points.</b> Act with the two rows. Obtain <span class=\"fl-inline\">E_T</span>. Obtain <span class=\"fl-inline\">E_S</span>.</li><li><b>Part (c), 3 points.</b> Compute the overlap. Evaluate the electron mean for both states. Evaluate the proton mean for both states.</li><li><b>Part (d), 3 points.</b> Expand the input. Evolve with the two signed phases. Demonstrate oscillating product probabilities.</li></ul><h4>Alternative approach</h4><p>Solving the two coupled amplitude equations is equivalent to using normalized symmetric and antisymmetric vectors.</p><h4>Common errors</h4><p>A single antiparallel product is not an eigenket for nonzero coupling. The two energy amplitudes must interfere before probabilities are formed.</p>"
 },
 "FRQ-05": {
  "page": 21,
  "why": "<p><b>(a)</b> Use <span class=\"fl-inline\">21\\,\\mathrm{cm}=0.21\\,\\mathrm m</span>. Adjacent hyperfine multiplets differ by <span class=\"fl-inline\">A-(-3A)=4A</span> for <span class=\"fl-inline\">A&gt;0</span>, so</p><span class=\"fl-display\">\\nu=c/\\lambda,\\quad\\Delta E=h\\nu,\\quad A=\\Delta E/4.</span><p><b>(b)</b> Divide the speed of light by the wavelength in meters. Multiply the resulting frequency in hertz by <span class=\"fl-inline\">h</span> in <span class=\"fl-inline\">\\mathrm{eV\\,s}</span> to get the energy in electron-volts. Dividing by <span class=\"fl-inline\">k</span> in <span class=\"fl-inline\">\\mathrm{eV/K}</span> gives the equivalent temperature.</p><span class=\"fl-display\">\\nu=\\frac{3.00\\times10^8}{0.21}\\,\\mathrm{Hz}\\approx1.43\\,\\mathrm{GHz},</span><span class=\"fl-display\">\\Delta E\\simeq5.91\\times10^{-6}\\,\\mathrm{eV},</span><span class=\"fl-display\">\\frac{\\Delta E}{k}\\simeq0.0686\\,\\mathrm K.</span><p>The splitting is four times the coupling. This gives <span class=\"fl-inline\">A=\\Delta E/4\\simeq1.48\\,\\mu\\mathrm{eV}</span>.</p><p><b>(c)</b> Multiplying <span class=\"fl-inline\">\\mathrm{eV\\,s}</span> by <span class=\"fl-inline\">\\mathrm{s^{-1}}</span> gives <span class=\"fl-inline\">\\mathrm{eV}</span>. A gigahertz times <span class=\"fl-inline\">4\\times10^{-15}\\,\\mathrm{eV\\,s}</span> gives a few microelectron-volts. Reversing the thermal conversion gives <span class=\"fl-inline\">(8.6\\times10^{-5})(0.069)\\,\\mathrm{eV}\\approx5.9\\,\\mu\\mathrm{eV}</span>, consistent with the photon energy.</p><p><b>(d)</b> The exact relation <span class=\"fl-inline\">\\lambda=hc/(4A)</span> gives</p><span class=\"fl-display\">\\frac{\\lambda'-\\lambda}{\\lambda}=\\frac1{1+\\varepsilon}-1</span><span class=\"fl-display\">=-\\varepsilon+O(\\varepsilon^2).</span><p>A stronger positive coupling shortens the wavelength. In particular, a one percent increase in the gap corresponds to approximately a one percent decrease in wavelength.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Convert the wavelength to meters. Relate frequency to wavelength and photon energy. Extract one quarter of the gap.</li><li><b>Part (b), 3 points.</b> Estimate the frequency in hertz. Find the gap in electron-volts. Divide by the supplied thermal constant to get kelvin.</li><li><b>Part (c), 3 points.</b> Check the time units. Check the energy scale. Recover the gap from the equivalent temperature.</li><li><b>Part (d), 3 points.</b> Establish the inverse dependence. Form the fractional difference. Obtain the negative first-order term.</li></ul><h4>Alternative approach</h4><p>Compute the gap in joules first and convert the energy and thermal constant to a common system of units.</p><h4>Common errors</h4><p>The most frequent mistakes are leaving centimeters unconverted, using <i>hλ</i> instead of <i>hc/λ</i>, and forgetting that the gap equals 4A.</p>"
 },
 "FRQ-06": {
  "page": 22,
  "why": "<p><b>(a)</b> The symmetric kets <span class=\"fl-inline\">|++\\rangle,|T_0\\rangle,|--\\rangle</span> carry <span class=\"fl-inline\">j=1</span> with <span class=\"fl-inline\">m=1,0,-1</span> in that order. The antisymmetric singlet has <span class=\"fl-inline\">j=m=0</span>.</p><p><b>(b)</b> Rotational invariance implies <span class=\"fl-inline\">[H,J_-]=0</span>. If <span class=\"fl-inline\">H|1,1\\rangle=E|1,1\\rangle</span>, then</p><span class=\"fl-display\">HJ_-|1,1\\rangle=EJ_-|1,1\\rangle.</span><p>The first lowering gives a nonzero multiple of <span class=\"fl-inline\">|1,0\\rangle</span>, and a second reaches <span class=\"fl-inline\">|1,-1\\rangle</span>. All three share the same energy <span class=\"fl-inline\">A</span>.</p><p><b>(c)</b> For <span class=\"fl-inline\">U=\\begin{pmatrix}a&amp;b\\\\c&amp;d\\end{pmatrix}</span> the parallel terms in the transformed singlet cancel as <span class=\"fl-inline\">ab-ba</span> and <span class=\"fl-inline\">cd-dc</span>. The antiparallel coefficients are opposite, giving</p><span class=\"fl-display\">(U\\otimes U)|S\\rangle=(ad-bc)|S\\rangle.</span><p>Since <span class=\"fl-inline\">U\\in SU(2)</span>, this factor equals one, including its phase.</p><p><b>(d)</b> A <span class=\"fl-inline\">z</span> field retains axial symmetry and conserves <span class=\"fl-inline\">m</span>. The <span class=\"fl-inline\">m=\\pm1</span> triplet levels shift oppositely for hydrogen, lifting the threefold degeneracy. The unequal electron and proton couplings break exchange symmetry, so the two <span class=\"fl-inline\">m=0</span> kets can mix while the parallel states stay separate.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the triplet spin. Match its three projections. Label the singlet.</li><li><b>Part (b), 3 points.</b> Connect symmetry to commutation. Lower one eigenket at fixed energy. Extend to all three projections.</li><li><b>Part (c), 3 points.</b> Cancel both parallel amplitudes. Collect the determinant. Use the unit determinant of spin rotations.</li><li><b>Part (d), 3 points.</b> State the residual axial symmetry. Describe the splitting. Explain mixing at fixed <span class=\"fl-inline\">m=0</span>.</li></ul><h4>Alternative approach</h4><p>The degeneracy may be justified with angular-momentum irreducible representations or by constructing the common-rotation matrices explicitly.</p><h4>Common errors</h4><p>Common rotations have the same matrix on both factors. A rotation of just one spin need not leave the singlet fixed.</p>"
 },
 "FRQ-07": {
  "page": 23,
  "why": "<p><b>(a)</b> With <span class=\"fl-inline\">\\mu,\\mu_p</span> both positive, the electron magnetic moment points opposite its spin, and the proton moment points along its spin. Using the negative moment–field interaction gives</p><span class=\"fl-display\">H=A\\,\\boldsymbol\\sigma_e\\cdot\\boldsymbol\\sigma_p</span><span class=\"fl-display\">\\qquad+\\mu B\\sigma_{ez}-\\mu_pB\\sigma_{pz}.</span><p><b>(b)</b> Put <span class=\"fl-inline\">D=\\mu-\\mu_p</span> and <span class=\"fl-inline\">\\mu'=\\mu+\\mu_p</span>. The one-dimensional parallel blocks have <span class=\"fl-inline\">E_{++}=A+DB</span> and <span class=\"fl-inline\">E_{--}=A-DB</span>. For <span class=\"fl-inline\">|+-\\rangle,|-+\\rangle</span> the field contributions reinforce one another within each product, giving</p><span class=\"fl-display\">H_0=\\begin{pmatrix}-A+\\mu'B&amp;2A\\\\2A&amp;-A-\\mu'B\\end{pmatrix}.</span><p><b>(c)</b> Solving <span class=\"fl-inline\">(E+A)^2=(\\mu'B)^2+4A^2</span> gives</p><span class=\"fl-display\">E_\\pm=-A\\pm\\sqrt{4A^2+(\\mu'B)^2}.</span><p>At zero field the spectrum is <span class=\"fl-inline\">A,A,A,-3A</span>. Under <span class=\"fl-inline\">B\\to-B</span> the parallel energies interchange and both mixed energies stay fixed. Their sum is <span class=\"fl-inline\">-2A</span>, canceling the parallel sum <span class=\"fl-inline\">2A</span>.</p><p><b>(d)</b> With <span class=\"fl-inline\">\\mu_p=0</span> both <span class=\"fl-inline\">D</span> and <span class=\"fl-inline\">\\mu'</span> become <span class=\"fl-inline\">\\mu</span>. The parallel energies reduce to <span class=\"fl-inline\">A\\pm\\mu B</span> and the mixed energies to <span class=\"fl-inline\">-A\\pm\\sqrt{4A^2+\\mu^2 B^2}</span>. The zero-field gap is unchanged, while the slopes and finite-field transition frequencies generally change.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Include the scalar interaction. Set the electron sign. Set the proton sign.</li><li><b>Part (b), 3 points.</b> Isolate the two parallel energies. Put the moment sum on the two signed diagonals. Retain both flip entries.</li><li><b>Part (c), 3 points.</b> Solve the mixed block. Give the zero-field degeneracies. Check reversal for all branches.</li><li><b>Part (d), 3 points.</b> Replace both moment combinations. Give both families of energies. Compare the zero-field and finite-field effects.</li></ul><h4>Alternative approach</h4><p>Any sign convention for magnetic moments is acceptable if it is declared and produces the same four physical energies after conversion.</p><h4>Common errors</h4><p>The proton term carries a minus sign. It subtracts on parallel products and adds to the electron contribution on antiparallel products.</p>"
 },
 "FRQ-08": {
  "page": 23,
  "why": "<p><b>(a)</b> The total projection is conserved. The <span class=\"fl-inline\">m=1</span> and <span class=\"fl-inline\">m=-1</span> subspaces are each one-dimensional. A flip would have to lower one spin and raise the other, which annihilates either parallel product.</p><p><b>(b)</b> Both parallel products have <span class=\"fl-inline\">\\sigma_{ez}\\sigma_{pz}=1</span>. With <span class=\"fl-inline\">D=\\mu-\\mu_p</span>, their opposite signed field contributions give the exact energies</p><span class=\"fl-display\">E_{++}=A+DB,\\quad E_{--}=A-DB.</span><p><b>(c)</b> Differentiate at fixed laboratory labels. The slopes are <span class=\"fl-inline\">+D</span> for <span class=\"fl-inline\">++</span> and <span class=\"fl-inline\">-D</span> for <span class=\"fl-inline\">--</span>. The physical moment along the field axis is the <b>negative</b> energy derivative,</p><span class=\"fl-display\">M_z=-\\frac{\\partial E}{\\partial B}.</span><p>Thus <span class=\"fl-inline\">M_{z,++}=-D</span> and <span class=\"fl-inline\">M_{z,--}=+D</span>. A moment aligned with positive <span class=\"fl-inline\">B</span> lowers the energy as <span class=\"fl-inline\">B</span> increases.</p><p><b>(d)</b> Substituting <span class=\"fl-inline\">-B</span> gives <span class=\"fl-inline\">E_{++}(-B)=E_{--}(B)</span> and <span class=\"fl-inline\">E_{--}(-B)=E_{++}(B)</span>. The energy values interchange. The ket labeled <span class=\"fl-inline\">++</span> still has two positive projections on the laboratory axis.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> State projection conservation. Count the two extremal subspaces. Exclude transverse mixing.</li><li><b>Part (b), 3 points.</b> Evaluate the shared scalar contribution. Include the proton correction. Give both signed energies.</li><li><b>Part (c), 3 points.</b> Differentiate each branch. Use the negative derivative for the moment. Assign both moments to fixed labels.</li><li><b>Part (d), 3 points.</b> Reverse the field at fixed axis. Establish both energy relations. Distinguish energy interchange from ket relabeling.</li></ul><h4>Alternative approach</h4><p>The slopes may be read from diagonal expectation values or obtained by differentiating the exact energy functions.</p><h4>Common errors</h4><p>The parallel states are exact, so calling their energies approximate or mixing them with the zero-projection block loses an important structural fact.</p>"
 },
 "FRQ-09": {
  "page": 24,
  "why": "<p><b>(a)</b> The trace is <span class=\"fl-inline\">-2A</span>, so the center of this two-state block is <span class=\"fl-inline\">-A</span>. Define <span class=\"fl-inline\">b=\\mu'B</span> and remove the center to obtain</p><span class=\"fl-display\">K=H_0+AI=\\begin{pmatrix}b&amp;2A\\\\2A&amp;-b\\end{pmatrix}.</span><p><b>(b)</b> The off-diagonal terms in <span class=\"fl-inline\">K^2</span> vanish because <span class=\"fl-inline\">2Ab-2Ab=0</span>. Both diagonal entries equal <span class=\"fl-inline\">b^2+4A^2</span>. The traceless matrix has opposite roots. Restoring the center gives</p><span class=\"fl-display\">E_\\pm=-A\\pm\\sqrt{b^2+4A^2}.</span><p><b>(c)</b> Subtraction cancels the center. The separation is <span class=\"fl-inline\">2\\sqrt{b^2+4A^2}\\ge4|A|</span>, with equality at <span class=\"fl-inline\">b=0</span>. For nonzero <span class=\"fl-inline\">\\mu'</span> this means <span class=\"fl-inline\">B=0</span>. The minimum separation is twice the magnitude of the flip element.</p><p><b>(d)</b> As <span class=\"fl-inline\">A\\to0</span> the coupling vanishes. The product energies <span class=\"fl-inline\">b</span> and <span class=\"fl-inline\">-b</span> cross at zero. In contrast, ordering by energy gives the upper envelope <span class=\"fl-inline\">|b|</span> and lower envelope <span class=\"fl-inline\">-|b|</span>. The cusp records a change of dominant product label across the crossing.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Compute the mean from the trace. Shift both diagonals. Exhibit the traceless matrix with its coupling.</li><li><b>Part (b), 3 points.</b> Show the off-diagonal cancellation. Obtain the common squared eigenvalue. Take both signs and restore the mean.</li><li><b>Part (c), 3 points.</b> Subtract the roots. Prove the lower bound. Locate the minimum.</li><li><b>Part (d), 3 points.</b> Remove the flip coupling. Identify the two crossing product energies. Explain the absolute value in the ordered roots.</li></ul><h4>Alternative approach</h4><p>The roots may be obtained from the characteristic polynomial or by squaring the traceless Pauli-vector form of the block.</p><h4>Common errors</h4><p>Subtracting the wrong block center changes both roots, while setting the off-diagonal 2A to zero incorrectly converts the avoided crossing into a crossing.</p>"
 },
 "FRQ-10": {
  "page": 25,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">x=\\mu'B/(2A)</span> with <span class=\"fl-inline\">A&gt;0</span>. The scale <span class=\"fl-inline\">|\\mu'B|</span> must be small compared with <span class=\"fl-inline\">2A</span>, so <span class=\"fl-inline\">|x|\\ll1</span> for a low-order truncation.</p><p><b>(b)</b> Factor <span class=\"fl-inline\">2A</span> from the square root and use <span class=\"fl-inline\">\\sqrt{1+x^2}=1+x^2/2+O(x^4)</span>. Thus</p><span class=\"fl-display\">E_+=A+\\frac{(\\mu'B)^2}{4A}+O(B^4),</span><span class=\"fl-display\">E_-=-3A-\\frac{(\\mu'B)^2}{4A}+O(B^4).</span><p>The shifts sum to zero, as required by the field-independent trace.</p><p><b>(c)</b> In the zero-projection subspace the perturbation is <span class=\"fl-inline\">\\mu'B\\,\\operatorname{diag}(1,-1)</span>. The singlet and the zero-projection triplet each have equal product weights. Both diagonal perturbation averages are <span class=\"fl-inline\">\\mu'B(1/2-1/2)=0</span>. Conservation of projection prevents coupling to the degenerate parallel triplets.</p><p><b>(d)</b> The next term inside the dimensionless square root expansion is <span class=\"fl-inline\">-x^4/8</span>. The error relative to the zero-field splitting is of order <span class=\"fl-inline\">x^4</span>, or order <span class=\"fl-inline\">x^2</span> relative to the quadratic shift alone. Use the exact roots when <span class=\"fl-inline\">|x|</span> approaches one or the omitted term exceeds the required accuracy.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Form the dimensionless ratio. Compare the two energy scales. State the small-parameter condition.</li><li><b>Part (b), 3 points.</b> Expand the square root. Give the upper branch with its positive shift. Give the lower branch with its negative shift.</li><li><b>Part (c), 3 points.</b> Specify the perturbation. Compute both zero first-order shifts. Explain why the other triplet projections do not interfere.</li><li><b>Part (d), 3 points.</b> Identify the quartic term. State the reference scale for fractional error. Set a criterion for using the exact result.</li></ul><h4>Alternative approach</h4><p>Ordinary Taylor expansion or second-order perturbation theory are both acceptable routes to the quadratic shift.</p><h4>Common errors</h4><p>Retaining a term linear in <span class=\"fl-inline\">B</span> would violate the even field dependence of each mixed energy.</p>"
 },
 "FRQ-11": {
  "page": 26,
  "why": "<p><b>(a)</b> Put <span class=\"fl-inline\">b=\\mu'B</span> with <span class=\"fl-inline\">\\mu'&gt;0</span>. The two diagonal entries differ by <span class=\"fl-inline\">2b</span>, while the coupling is <span class=\"fl-inline\">2A</span>. When <span class=\"fl-inline\">|A/b|\\ll1</span>, the products are good starting states and the small admixture can be calculated perturbatively.</p><p><b>(b)</b> For <span class=\"fl-inline\">b&gt;0</span> write <span class=\"fl-inline\">\\sqrt{b^2+4A^2}=b\\sqrt{1+4A^2/b^2}</span>. The first correction yields</p><span class=\"fl-display\">E_\\pm=-A\\pm\\left(b+\\frac{2A^2}{b}\\right)</span><span class=\"fl-display\">\\qquad{}+O(A^4/b^3).</span><p><b>(c)</b> Divide the coupling by the signed unperturbed energy difference. With <span class=\"fl-inline\">r=A/b</span>, the leading vectors in the order <span class=\"fl-inline\">|+-\\rangle,|-+\\rangle</span> are proportional to <span class=\"fl-inline\">(1,r)</span> and <span class=\"fl-inline\">(-r,1)</span>. Dividing each by <span class=\"fl-inline\">\\sqrt{1+r^2}</span> gives minority probability <span class=\"fl-inline\">r^2/(1+r^2)</span> in this approximation. Thus the amplitude magnitude falls as <span class=\"fl-inline\">1/|B|</span> and the probability as <span class=\"fl-inline\">1/B^2</span>.</p><p><b>(d)</b> At large positive <span class=\"fl-inline\">B</span> the upper level approaches <span class=\"fl-inline\">|+-\\rangle</span> and the lower approaches <span class=\"fl-inline\">|-+\\rangle</span>. At large negative <span class=\"fl-inline\">B</span> the upper approaches <span class=\"fl-inline\">|-+\\rangle</span> and the lower <span class=\"fl-inline\">|+-\\rangle</span>. This follows the separated eigenvalues continuously for <span class=\"fl-inline\">A\\ne0</span>.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the diagonal separation. Compare the coupling to it. Motivate the product basis.</li><li><b>Part (b), 3 points.</b> Factor the positive detuning. Obtain the coefficient of <span class=\"fl-inline\">A^2/b</span>. Restore the center and both signs.</li><li><b>Part (c), 3 points.</b> Derive both signed admixtures. Normalize the approximate vectors. Distinguish the amplitude and probability scalings.</li><li><b>Part (d), 3 points.</b> Identify the dominant products at positive field. Exchange the products for negative field. Keep upper and lower labels continuous.</li></ul><h4>Alternative approach</h4><p>Nondegenerate perturbation theory in the product basis is equivalent to expanding the exact eigenvalues and eigenvector ratios.</p><h4>Common errors</h4><p>Replacing <span class=\"fl-inline\">\\sqrt{b^2}</span> by <span class=\"fl-inline\">b</span> at negative field exchanges the ordered branches. The small component must be squared to get its probability.</p>"
 },
 "FRQ-12": {
  "page": 27,
  "why": "<p><b>(a)</b> Take <span class=\"fl-inline\">b=\\mu'B</span>, <span class=\"fl-inline\">A\\ne0</span>, and write <span class=\"fl-inline\">r=C_2/C_3</span>. The first row gives <span class=\"fl-inline\">(E+A-b)C_2=2AC_3</span>, and the second gives <span class=\"fl-inline\">2AC_2=(E+A+b)C_3</span>. Thus</p><span class=\"fl-display\">r=\\frac{2A}{E+A-b}=\\frac{E+A+b}{2A}.</span><p><b>(b)</b> Fix the global phase by choosing <span class=\"fl-inline\">C_3</span> real and positive. Enforcing a unit sum of weights gives</p><span class=\"fl-display\">(C_2,C_3)=\\frac{(r,1)}{\\sqrt{1+|r|^2}}.</span><p><b>(c)</b> Use the first expression in the second row. The common normalization cancels, leaving <span class=\"fl-inline\">4A^2/(E+A-b)=E+A+b</span>. Multiplication gives <span class=\"fl-inline\">(E+A)^2-b^2=4A^2</span>, precisely the characteristic equation.</p><p><b>(d)</b> For <span class=\"fl-inline\">A&gt;0</span>, <span class=\"fl-inline\">B=0</span> gives <span class=\"fl-inline\">r_+=1</span> for <span class=\"fl-inline\">T_0</span> and <span class=\"fl-inline\">r_-=-1</span> for <span class=\"fl-inline\">S</span>. At large positive <span class=\"fl-inline\">b</span>, <span class=\"fl-inline\">|r_+|\\to\\infty</span> and <span class=\"fl-inline\">r_-\\to0</span>, selecting <span class=\"fl-inline\">|+-\\rangle</span> and <span class=\"fl-inline\">|-+\\rangle</span> respectively. At large negative <span class=\"fl-inline\">b</span>, <span class=\"fl-inline\">r_+\\to0</span> and <span class=\"fl-inline\">|r_-|\\to\\infty</span>, interchanging the two products. Negative <span class=\"fl-inline\">A</span> interchanges the zero-field energy ordering.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Write both component equations. Solve the first for the requested ratio. Give the second expression.</li><li><b>Part (b), 3 points.</b> Specify the phase. Preserve the component order. Normalize by the modulus squared.</li><li><b>Part (c), 3 points.</b> Use the other row. Eliminate the common factor. Recover the determinant condition.</li><li><b>Part (d), 3 points.</b> Connect the two zero-field ratios to symmetry. Extract both positive-field limits. Extract both negative-field limits.</li></ul><h4>Alternative approach</h4><p>A mixing-angle parametrization is equivalent to the component-ratio method if its quadrant and branch conventions are declared.</p><h4>Common errors</h4><p>A component ratio is not normalized, and choosing the reciprocal without also exchanging component labels changes the stated eigenvector.</p>"
 },
 "FRQ-13": {
  "page": 28,
  "why": "<p><b>(a)</b> Assume the two coefficients are normalized. In the partial trace of <span class=\"fl-inline\">|\\psi\\rangle\\langle\\psi|</span> each cross term carries a proton overlap <span class=\"fl-inline\">\\langle+|-\\rangle</span> or its conjugate, both zero. Thus, in the electron <span class=\"fl-inline\">z</span> basis,</p><span class=\"fl-display\">\\rho_e=\\begin{pmatrix}|C_2|^2&amp;0\\\\0&amp;|C_3|^2\\end{pmatrix}.</span><p><b>(b)</b> Equal magnitudes give <span class=\"fl-inline\">\\rho_e=I/2</span>, with purity <span class=\"fl-inline\">\\operatorname{tr}\\rho_e^2=1/2</span>. This is the smallest possible one-spin purity. Since the joint state is pure, the two equal Schmidt weights imply maximal entanglement.</p><p><b>(c)</b> With <span class=\"fl-inline\">\\sigma_{ez}</span> diagonal in these coordinates,</p><span class=\"fl-display\">\\langle\\sigma_{ez}\\rangle=|C_2|^2-|C_3|^2.</span><p>It measures the probability imbalance. The proton polarization is its negative because both products have total projection zero.</p><p><b>(d)</b> For an eigenstate put <span class=\"fl-inline\">b=\\mu'B</span>. The magnitude of this imbalance is <span class=\"fl-inline\">|b|/\\sqrt{b^2+4A^2}</span>. The smaller weight is therefore</p><span class=\"fl-display\">p_{\\min}=\\tfrac12\\left(1-\\frac{|b|}{\\sqrt{b^2+4A^2}}\\right).</span><p>It decreases with <span class=\"fl-inline\">|B|</span> yet stays positive for finite <span class=\"fl-inline\">B</span> and <span class=\"fl-inline\">A\\ne0</span>. Only as <span class=\"fl-inline\">|B|\\to\\infty</span> does either eigenket approach an unentangled product.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Trace over the proton states. Show why cross terms vanish. Obtain the ordered diagonal weights.</li><li><b>Part (b), 3 points.</b> Normalize the equal weights. Identify a maximally mixed electron state. Use purity of the joint state to infer entanglement.</li><li><b>Part (c), 3 points.</b> Use the signed eigenvalues. Give the difference of probabilities. Relate the result to the electron population imbalance.</li><li><b>Part (d), 3 points.</b> Link the field to the component weights. Show positive minority weight at finite field. Describe the limit of entanglement.</li></ul><h4>Alternative approach</h4><p>Entanglement may be quantified by reduced-state entropy or purity in addition to the component probabilities.</p><h4>Common errors</h4><p>The proton overlap removes coherence from the reduced matrix. The full two-spin state retains its relative phase.</p>"
 },
 "FRQ-14": {
  "page": 28,
  "why": "<p><b>(a)</b> Subtract <span class=\"fl-inline\">E</span> from both diagonal elements. The determinant vanishes when <span class=\"fl-inline\">(E+A)^2-(\\mu'B)^2-4A^2=0</span>. Thus</p><span class=\"fl-display\">E_\\pm=-A\\pm\\sqrt{4A^2+(\\mu'B)^2}.</span><p>The upper branch has a rounded minimum at <span class=\"fl-inline\">-A+2|A|</span> and the lower has a rounded maximum at <span class=\"fl-inline\">-A-2|A|</span>. At <span class=\"fl-inline\">B=0</span> their minimum separation is <span class=\"fl-inline\">4|A|</span>.</p><p>At large <span class=\"fl-inline\">|B|</span> compare the two diagonal entries. The first is higher for <span class=\"fl-inline\">B&gt;0</span>, the second for <span class=\"fl-inline\">B&lt;0</span>. The upper branch therefore changes from predominantly <span class=\"fl-inline\">|{-}{+}\\rangle</span> to predominantly <span class=\"fl-inline\">|{+}{-}\\rangle</span> as the field increases. The lower branch exchanges the two states in reverse order.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-3-12-14.svg\" width=\"720\" height=\"541\" alt=\"The upper and lower energy branches have a minimum gap of four times the absolute value of A at zero field. At negative fields the upper arm is mostly minus plus. At positive fields the upper arm is mostly plus minus.\"></button><figcaption>The labels give the dominant electron and proton projections, in that order. A slow sweep follows the upper curve. A sudden sweep preserves the initial product state in the strong-field limit.</figcaption></figure><p><b>(b)</b> The signed separation of the uncoupled energies is <span class=\"fl-inline\">\\delta=2\\mu'B</span>. Write <span class=\"fl-inline\">v=|\\dot\\delta|</span> and <span class=\"fl-inline\">g=4|A|</span>. The crossing time scale <span class=\"fl-inline\">g/v</span> must greatly exceed the quantum time scale <span class=\"fl-inline\">\\hbar/g</span>, giving the adiabatic scaling condition</p><span class=\"fl-display\">\\hbar v\\ll g^2.</span><p><b>(c)</b> In order <span class=\"fl-inline\">(P_{+-},P_{-+})</span> the input approaches <span class=\"fl-inline\">(0,1)</span>. Slow following of the upper branch gives <span class=\"fl-inline\">(1,0)</span> at the far end. A sudden change leaves the lab amplitudes essentially frozen, so the output tends to <span class=\"fl-inline\">(0,1)</span> on the lower branch. Both results conserve probability.</p><p><b>(d)</b> Energy exchange can relax the populations, environmental phase noise reduces coherence, and collisions can transfer amplitude out of the tracked manifold. A closed four-state unitary evolution cannot by itself model these irreversible effects. One may trace over the environment and evolve a reduced density matrix with relaxation and dephasing terms.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Describe or plot both curves. Label the minimum gap. Assign both asymptotic products on each side.</li><li><b>Part (b), 3 points.</b> Use the rate of diabatic separation. Identify the minimum gap. Compare the two timescales or give the equivalent inequality.</li><li><b>Part (c), 3 points.</b> Identify the initial product. Predict the slow output. Predict the sudden output in the same basis.</li><li><b>Part (d), 3 points.</b> Name three omitted processes. Relate each to a measured effect. Explain the need to model environmental degrees of freedom.</li></ul><h4>Alternative approach</h4><p>A qualitative slow-versus-fast comparison earns full credit only when it is tied to the minimum gap and a definite sweep timescale.</p><h4>Common errors</h4><p>The static spectrum alone cannot prove adiabatic following, and unitary nonadiabatic transfer must not be described as lost total probability.</p>"
 },
 "FRQ-15": {
  "page": 29,
  "why": "<p><b>(a)</b> Write the drive field as <span class=\"fl-inline\">B_1\\cos\\omega t</span> along <span class=\"fl-inline\">x</span>. Keeping both positive moment magnitudes gives</p><span class=\"fl-display\">V(t)=B_1\\cos\\omega t\\,D_x,</span><span class=\"fl-display\">D_x=\\mu\\sigma_{ex}-\\mu_p\\sigma_{px}.</span><p><b>(b)</b> In the eigenbasis of the static Hamiltonian form <span class=\"fl-inline\">M_{fi}=\\langle f|D_x|i\\rangle</span>. For instance, <span class=\"fl-inline\">D_x|++\\rangle=\\mu|-+\\rangle-\\mu_p|+-\\rangle</span>, so <span class=\"fl-inline\">\\langle S|D_x|++\\rangle=-(\\mu+\\mu_p)/\\sqrt2</span>. The first-order strength is proportional to <span class=\"fl-inline\">|M_{fi}|^2</span> and vanishes if the amplitude cancels.</p><p><b>(c)</b> Resonance requires <span class=\"fl-inline\">E_f-E_i=\\hbar\\omega</span> for absorption. In weak, unsaturated spectroscopy the net integrated absorption for a resolved pair scales as <span class=\"fl-inline\">(p_i-p_f)B_1^2|M_{fi}|^2</span> for fixed detection conditions. A normalized line shape can broaden and lower the peak while preserving the area.</p><p><b>(d)</b> Choose <span class=\"fl-inline\">\\mathbf B_1(t)=B_1(\\hat x\\cos\\omega t+\\hat y\\sin\\omega t)</span>. With <span class=\"fl-inline\">\\sigma_\\pm=(\\sigma_x\\pm i\\sigma_y)/2</span>, the absorption term proportional to <span class=\"fl-inline\">e^{-i\\omega t}</span> contains</p><span class=\"fl-display\">\\mu\\sigma_{e+}-\\mu_p\\sigma_{p+}.</span><p>It selects <span class=\"fl-inline\">\\Delta m=+1</span>, suppressing the lowering lines. Reversing the handedness selects <span class=\"fl-inline\">\\Delta m=-1</span>. Linear polarization includes both components.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Include the oscillating field. Couple the electron transverse spin. Retain the opposite proton contribution.</li><li><b>Part (b), 3 points.</b> Use the static eigenstates. Evaluate or specify the drive amplitude. Relate its squared magnitude to strength.</li><li><b>Part (c), 3 points.</b> Give the photon energy condition. Include populations and drive strength. Distinguish integrated line strength from peak height.</li><li><b>Part (d), 3 points.</b> Declare the circular field convention. Extract the resonant spin component. Predict which projection changes survive.</li></ul><h4>Alternative approach</h4><p>Selection rules may be derived with raising and lowering operators or by direct multiplication of the four-state matrices.</p><h4>Common errors</h4><p>Matching an energy gap does not guarantee a line. The chosen drive can have a zero matrix element or the two populations can cancel in net absorption.</p>"
 },
 "FRQ-16": {
  "page": 30,
  "why": "<p><b>(a)</b> Write <span class=\"fl-inline\">|1\\rangle=|++\\rangle</span>, <span class=\"fl-inline\">|0\\rangle=(|+-\\rangle+|-+\\rangle)/\\sqrt2</span> and <span class=\"fl-inline\">|-1\\rangle=|--\\rangle</span>. Each factor transforms separately. For example, transforming <span class=\"fl-inline\">|++\\rangle</span> produces</p><span class=\"fl-display\">a^2|++\\rangle+ac(|+-\\rangle+|-+\\rangle)+c^2|--\\rangle</span><p>The two mixed terms combine to give <span class=\"fl-inline\">\\sqrt2 ac\\,|0\\rangle</span>. Applying the same rule to <span class=\"fl-inline\">|--\\rangle</span> gives coefficients <span class=\"fl-inline\">b^2,\\sqrt2 bd,d^2</span>. For <span class=\"fl-inline\">|0\\rangle</span> the two input products contribute equally to the outer states. Each mixed output receives one <span class=\"fl-inline\">ad</span> and one <span class=\"fl-inline\">bc</span> term.</p><p><b>(b)</b> Each transformed basis ket fills a column. In the order just defined, the matrix is</p><span class=\"fl-display\">\\begin{pmatrix}a^2&amp;\\sqrt2 ab&amp;b^2\\\\\\sqrt2 ac&amp;ad+bc&amp;\\sqrt2 bd\\\\c^2&amp;\\sqrt2 cd&amp;d^2\\end{pmatrix}</span><p>For instance, the upper middle element is <span class=\"fl-inline\">\\sqrt2 ab</span> because either term of the normalized <span class=\"fl-inline\">|0\\rangle</span> can lead to <span class=\"fl-inline\">|++\\rangle</span>.</p><p><b>(c)</b> The full operation <span class=\"fl-inline\">U\\otimes U</span> is unitary since its adjoint times itself is <span class=\"fl-inline\">(U^\\dagger U)\\otimes(U^\\dagger U)=I</span>. It commutes with interchange of the two spins, so no symmetric state leaves the triplet. Its three transformed columns therefore have unit norms and zero mutual overlaps within this basis.</p><p><b>(d)</b> Acting on both spins with <span class=\"fl-inline\">U_1</span> and then <span class=\"fl-inline\">U_2</span> acts on each individual spin by <span class=\"fl-inline\">U_2U_1</span>. The intermediate state stays in the triplet. Taking its three amplitudes after each step gives</p><span class=\"fl-display\">D^{(1)}(U_2 U_1)=D^{(1)}(U_2)D^{(1)}(U_1)</span>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Spin-one matrix derivation: 1 point for the ordered basis, 1 for the Hamiltonian structure, and 1 for correct conventions.</li><li><b>Part (b), 3 points:</b> For Spin-one matrix derivation: 1 point for a valid starting equation, 1 for correct algebra, and 1 for the explicit result.</li><li><b>Part (c), 3 points:</b> For Spin-one matrix derivation: 1 point for the observable, 1 for a normalization or limit check, and 1 for interpretation.</li><li><b>Part (d), 3 points:</b> For Spin-one matrix derivation: 1 point for implementing the change, 1 for the consequence, and 1 for a stated validity limit.</li></ul><h4>Acceptable alternatives</h4><p>Deriving columns from transformed basis kets or restricting <i>U</i> ⊗ <i>U</i> with triplet projectors are equivalent under the same active convention. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>The most serious error is mixing active and passive conventions, which transposes the matrix while leaving the verbal basis order unchanged.</p>"
 },
 "FRQ-17": {
  "page": 31,
  "why": "<p><b>(a)</b> Define <span class=\"fl-inline\">C=\\cos(\\alpha/2)</span> and <span class=\"fl-inline\">S=\\sin(\\alpha/2)</span>. A single up spin becomes <span class=\"fl-inline\">C|+\\rangle+S|-\\rangle</span>. Rotating both factors of <span class=\"fl-inline\">|++\\rangle</span> gives the first column <span class=\"fl-inline\">(C^2,\\sqrt2 CS,S^2)^T</span>. The minus sign in the second spinor column gives the last column <span class=\"fl-inline\">(S^2,-\\sqrt2 CS,C^2)^T</span>. The two alternatives contributing to the middle diagonal entry give <span class=\"fl-inline\">C^2-S^2</span>.</p><p><b>(b)</b> Put <span class=\"fl-inline\">u=\\sin\\alpha/\\sqrt2=\\sqrt2 CS</span>. Rotating the normalized symmetric middle state supplies the remaining column. The result is</p><span class=\"fl-display\">D_y(\\alpha)=\\begin{pmatrix}C^2&amp;-u&amp;S^2\\\\u&amp;\\cos\\alpha&amp;-u\\\\S^2&amp;u&amp;C^2\\end{pmatrix}</span><p><b>(c)</b> At zero, <span class=\"fl-inline\">C=1</span> and <span class=\"fl-inline\">S=u=0</span>, giving the identity. At a quarter turn let <span class=\"fl-inline\">q=1/\\sqrt2</span>. Then</p><span class=\"fl-display\">D_y(\\pi/2)=\\begin{pmatrix}1/2&amp;-q&amp;1/2\\\\q&amp;0&amp;-q\\\\1/2&amp;q&amp;1/2\\end{pmatrix}</span><p>At a half turn <span class=\"fl-inline\">C=u=0</span>, <span class=\"fl-inline\">S=1</span>. Both outer states reverse their spin projection. The middle state picks up a minus sign.</p><span class=\"fl-display\">D_y(\\pi)=\\begin{pmatrix}0&amp;0&amp;1\\\\0&amp;-1&amp;0\\\\1&amp;0&amp;0\\end{pmatrix}</span><p><b>(d)</b> Read the second column for initial <span class=\"fl-inline\">m=0</span> and square the magnitudes. Each outer outcome has probability <span class=\"fl-inline\">\\tfrac12\\sin^2\\alpha</span> and the middle one has probability <span class=\"fl-inline\">\\cos^2\\alpha</span>. Their sum is <span class=\"fl-inline\">\\sin^2\\alpha+\\cos^2\\alpha=1</span>. At a quarter turn only the outer outcomes occur, with equal probability.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Y-axis triplet rotation: 1 point for the ordered basis, 1 for the Hamiltonian structure, and 1 for correct conventions.</li><li><b>Part (b), 3 points:</b> For Y-axis triplet rotation: 1 point for a valid starting equation, 1 for correct algebra, and 1 for the explicit result.</li><li><b>Part (c), 3 points:</b> For Y-axis triplet rotation: 1 point for the observable, 1 for a normalization or limit check, and 1 for interpretation.</li><li><b>Part (d), 3 points:</b> For Y-axis triplet rotation: 1 point for implementing the change, 1 for the consequence, and 1 for a stated validity limit.</li></ul><h4>Acceptable alternatives</h4><p>A passive rotation matrix is acceptable if it is identified as the adjoint of the active matrix and all analyzer amplitudes use it consistently. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Do not confuse the half-angle symbol c with the matrix entry c; define the trigonometric abbreviations before simplifying the nine entries.</p>"
 },
 "FRQ-18": {
  "page": 32,
  "why": "<p><b>(a)</b> Use <span class=\"fl-inline\">U|+\\rangle=a|+\\rangle+c|-\\rangle</span> and <span class=\"fl-inline\">U|-\\rangle=b|+\\rangle+d|-\\rangle</span>. In the order <span class=\"fl-inline\">++,+-,-+,--</span>, the two transformed products have coefficient columns</p><span class=\"fl-display\">u=(ab,ad,cb,cd)^T,</span><span class=\"fl-display\">v=(ba,bc,da,dc)^T.</span><p>The transformed singlet has column <span class=\"fl-inline\">(u-v)/\\sqrt2</span>.</p><p><b>(b)</b> The parallel entries vanish since <span class=\"fl-inline\">ab-ba=cd-dc=0</span>. The two central entries give</p><span class=\"fl-display\">\\frac{(ad-bc,bc-ad)^T}{\\sqrt2}.</span><p>Factoring out <span class=\"fl-inline\">ad-bc</span> leaves precisely the singlet coordinates.</p><p><b>(c)</b> Unitarity preserves the norm and gives <span class=\"fl-inline\">|\\det U|=1</span>. A proper spin rotation also has <span class=\"fl-inline\">\\det U=1</span>. Thus <span class=\"fl-inline\">(U\\otimes U)|S\\rangle=|S\\rangle</span>, with no residual phase.</p><p><b>(d)</b> If the second matrix has entries <span class=\"fl-inline\">a',b',c',d'</span>, the <span class=\"fl-inline\">++</span> coefficient becomes <span class=\"fl-inline\">(ab'-ba')/\\sqrt2</span>. It need not vanish. For <span class=\"fl-inline\">U=I</span> and a <span class=\"fl-inline\">\\pi</span> turn <span class=\"fl-inline\">U'=-i\\sigma_x</span>, the output is <span class=\"fl-inline\">-i(|++\\rangle-|--\\rangle)/\\sqrt2</span>, entirely in the triplet sector.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Declare the constituent columns. Expand the first product. Expand the second and form the normalized difference.</li><li><b>Part (b), 3 points.</b> Cancel both parallel terms. Find opposite central entries. Identify the determinant factor.</li><li><b>Part (c), 3 points.</b> Establish unit modulus. Use the stronger unit determinant. Show invariance of the singlet ket.</li><li><b>Part (d), 3 points.</b> Introduce distinct local matrices. Show which cancellation can fail. Demonstrate a nonzero triplet projection.</li></ul><h4>Alternative approach</h4><p>The singlet proof may use explicit cancellation or the invariant antisymmetric tensor; both must display the determinant factor.</p><h4>Common errors</h4><p>Unit norm alone does not prove singlet invariance; the cancellation and the common unit-determinant transformation are both required.</p>"
 },
 "FRQ-19": {
  "page": 33,
  "why": "<p><b>(a)</b> Exchange is Hermitian and satisfies <span class=\"fl-inline\">P^2=I</span>. Hence <span class=\"fl-inline\">P_T=(I+P)/2</span> and <span class=\"fl-inline\">P_S=(I-P)/2</span> are Hermitian. Their squares obey</p><span class=\"fl-display\">\\left(\\frac{I\\pm P}{2}\\right)^2=\\frac{2I\\pm2P}{4}=\\frac{I\\pm P}{2}.</span><p>Their product is <span class=\"fl-inline\">(I-P^2)/4=0</span> and their sum is <span class=\"fl-inline\">I</span>.</p><p><b>(b)</b> Only the parallel kets contribute to <span class=\"fl-inline\">\\operatorname{tr}P=2</span>. Projector rank equals trace, so the dimensions are <span class=\"fl-inline\">\\operatorname{tr}P_T=(4+2)/2=3</span> and <span class=\"fl-inline\">\\operatorname{tr}P_S=(4-2)/2=1</span>.</p><p><b>(c)</b> Assign energy <span class=\"fl-inline\">A</span> to the triplet subspace and <span class=\"fl-inline\">-3A</span> to the singlet. Insert <span class=\"fl-inline\">P_T=(I+P)/2</span> and <span class=\"fl-inline\">P_S=(I-P)/2</span>. The coefficients of <span class=\"fl-inline\">I</span> and <span class=\"fl-inline\">P</span> become <span class=\"fl-inline\">-A</span> and <span class=\"fl-inline\">2A</span>, respectively, which recovers the exchange Hamiltonian.</p><span class=\"fl-display\">AP_T-3AP_S=A(2P-I)=H.</span><p>On a triplet ket <span class=\"fl-inline\">P_T</span> acts as the identity and <span class=\"fl-inline\">P_S</span> annihilates it. The actions reverse on a singlet. Hence the four energies are <span class=\"fl-inline\">A,A,A,-3A</span>.</p><p><b>(d)</b> Take <span class=\"fl-inline\">V=\\delta(\\sigma_{ez}-\\sigma_{pz})</span> for nonzero <span class=\"fl-inline\">\\delta</span>. It commutes with <span class=\"fl-inline\">J_z</span> but sends <span class=\"fl-inline\">|T_0\\rangle</span> to <span class=\"fl-inline\">2\\delta|S\\rangle</span> and <span class=\"fl-inline\">|S\\rangle</span> to <span class=\"fl-inline\">2\\delta|T_0\\rangle</span>. The two kets have different <span class=\"fl-inline\">J^2</span> eigenvalues, so <span class=\"fl-inline\">[H+V,J^2]\\ne0</span> and total spin no longer labels all energy eigenkets.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Construct both Hermitian projectors. Verify idempotence. Verify orthogonality and completeness.</li><li><b>Part (b), 3 points.</b> Count the fixed products. Find the triplet rank. Find the singlet rank.</li><li><b>Part (c), 3 points.</b> Recover the exchange Hamiltonian. Evaluate its action on both sectors. Give energies with multiplicities.</li><li><b>Part (d), 3 points.</b> Specify an unequal local term. Check conservation of total projection. Demonstrate mixing of different total spins.</li></ul><h4>Alternative approach</h4><p>Clebsch-Gordan decomposition and exchange projectors are equivalent descriptions of the three-plus-one rotational decomposition.</p><h4>Common errors</h4><p>Projector traces count states. Energy values come from the coefficients multiplying the projectors in the Hamiltonian.</p>"
 },
 "FRQ-20": {
  "page": 33,
  "why": "<p><b>(a)</b> The parallel kets are exact eigenstates at every field. For <span class=\"fl-inline\">A&gt;0</span>, the upper and lower mixed branches at <span class=\"fl-inline\">B=0</span> are <span class=\"fl-inline\">T_0</span> and <span class=\"fl-inline\">S</span>. At strong positive field they approach <span class=\"fl-inline\">|+-\\rangle</span> and <span class=\"fl-inline\">|-+\\rangle</span>, respectively. The limiting products interchange at strong negative field.</p><p><b>(b)</b> The parallel products have opposite moment contributions. In the antiparallel block the moment magnitudes add and the flip element is <span class=\"fl-inline\">2A</span>. Consequently</p><span class=\"fl-display\">E_{++}=A+(\\mu-\\mu_p)B,</span><span class=\"fl-display\">E_{--}=A-(\\mu-\\mu_p)B,</span><span class=\"fl-display\">E_\\pm=-A\\pm\\sqrt{4A^2+(\\mu+\\mu_p)^2B^2}.</span><p><b>(c)</b> The two sums <span class=\"fl-inline\">2A</span> and <span class=\"fl-inline\">-2A</span> cancel. At zero field the levels are <span class=\"fl-inline\">A,A,A,-3A</span>. Reversal interchanges the two straight-line values and preserves each square-root value. The mixed separation obeys</p><span class=\"fl-display\">E_+-E_-\\ge4|A|,</span><p>with equality at zero field, so nonzero <span class=\"fl-inline\">A</span> excludes a crossing of those two levels.</p><p><b>(d)</b> The gaps locate candidate lines. To estimate strengths, supply the state populations, drive polarization and field amplitude, and the interaction matrix elements. Relaxation, loss of coherence, Doppler shifts and field variations determine the line shapes. The measured widths also include the instrument response.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the parallel products. Label the two zero-field mixed branches. Track both strong-field limits.</li><li><b>Part (b), 3 points.</b> Give both straight branches. Use the moment sum inside the radical. Restore the negative center and both square-root signs.</li><li><b>Part (c), 3 points.</b> Check trace and zero-field degeneracy. Account for reversal at fixed labels. Find the minimum gap and its location.</li><li><b>Part (d), 3 points.</b> Specify initial populations. Specify polarization and drive matrix elements. Include intrinsic, environmental and instrumental broadening.</li></ul><h4>Alternative approach</h4><p>A numerical plot is acceptable as a supplement, but it must be supported by the exact formulas and analytic checks requested.</p><h4>Common errors</h4><p>The mixed branches are even in the field. The two straight branches have fixed opposite slopes and exchange energy values when the field reverses.</p>"
 }
});
