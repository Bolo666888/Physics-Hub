Feynman.add('3-18', 'answers', {
 "MCQ-01": {
  "answer": "D",
  "page": 3,
  "why": "<p>With the daughter in <span class=\"fl-inline\">j=0</span>, right helicity selects the <span class=\"fl-inline\">+1</span> component along the photon axis. Rotating the initial <span class=\"fl-inline\">m=1</span> state supplies two spin-half factors of <span class=\"fl-inline\">\\cos(\\theta/2)</span>.</p><span class=\"fl-display\">A_R=a\\cos^2(\\theta/2)=a(1+\\cos\\theta)/2.</span><p>Reversing the initial projection exchanges the forward and backward weights, giving <span class=\"fl-inline\">a\\sin^2(\\theta/2)</span> in this convention.</p>",
  "other": {
   "A": "<p>The sine would vanish forward, where the full initial projection can go into a right-helicity photon.</p>",
   "B": "<p>This coefficient selects the opposite initial projection. At <span class=\"fl-inline\">\\theta=0</span> it vanishes.</p>",
   "C": "<p>Angular momentum allows right helicity along the initial axis. Only the backward limit of this channel is forbidden.</p>"
  }
 },
 "MCQ-02": {
  "answer": "B",
  "page": 3,
  "why": "<p>For the prepared <span class=\"fl-inline\">m=1</span> state, the two helicities are distinct outcomes. Set <span class=\"fl-inline\">u=\\cos\\theta</span> and sum their squared amplitudes.</p><span class=\"fl-display\">I=\\frac{|a|^2}{4}[(1+u)^2+(1-u)^2]</span><span class=\"fl-display\">=\\frac{|a|^2}{2}(1+u^2).</span><p>Forward and backward totals agree even though the occupied helicities interchange. A right-helicity filter alone would pass the forward beam and block the backward beam.</p>",
  "other": {
   "A": "<p>A zero along the axis would fit an initial <span class=\"fl-inline\">m=0</span> dipole. The prepared <span class=\"fl-inline\">m=1</span> state radiates along that axis.</p>",
   "C": "<p>The term linear in <span class=\"fl-inline\">\\cos\\theta</span> changes sign between helicities and cancels in their sum.</p>",
   "D": "<p>Averaging an isotropic population over initial projections could remove the angular variation. Here only one projection is prepared.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 3,
  "why": "<p>Inverting coordinates changes the electric dipole operator <span class=\"fl-inline\">\\mathbf d</span> to <span class=\"fl-inline\">-\\mathbf d</span>. For parity eigenstates the matrix element must therefore satisfy</p><span class=\"fl-display\">\\langle f|\\mathbf d|i\\rangle=-\\pi_f\\pi_i\\langle f|\\mathbf d|i\\rangle.</span><p>A nonzero result requires <span class=\"fl-inline\">\\pi_f\\pi_i=-1</span>. An apparent E1 and M1 admixture for one pair of levels would call for checking parity mixing or unresolved lines, since M1 requires equal parities.</p>",
  "other": {
   "B": "<p>The magnetic dipole is axial and even under inversion. The electric dipole has the opposite transformation.</p>",
   "C": "<p>Many transitions connect states of perfectly definite parity. The selection rule specifies their relative signs.</p>",
   "D": "<p>Inversion transforms both states and the operator. A single emission direction determines neither absolute parity.</p>"
  }
 },
 "MCQ-04": {
  "answer": "C",
  "page": 4,
  "why": "<p>For the isotropic dipole scatterer, project the incident polarization onto the selected transverse direction. Only the <span class=\"fl-inline\">x</span> component contributes.</p><span class=\"fl-display\">A_\\parallel=ac\\,\\boldsymbol\\epsilon_\\parallel^*\\!\\cdot\\hat{\\mathbf x}=ac\\cos\\theta.</span><p>At <span class=\"fl-inline\">\\theta=\\pi/2</span> the whole transverse plane is orthogonal to <span class=\"fl-inline\">x</span>. Changing observation angle by <span class=\"fl-inline\">\\delta</span> gives <span class=\"fl-inline\">A_\\parallel\\simeq-ac\\delta</span>, whereas rotating the analyzer alone at that direction keeps the null.</p>",
  "other": {
   "A": "<p>The sine is associated with the analyzer's longitudinal laboratory component. The incident electric field points along <span class=\"fl-inline\">x</span>.</p>",
   "B": "<p>Forward scattering preserves the incident polarization, giving amplitude <span class=\"fl-inline\">ac</span> at zero angle.</p>",
   "D": "<p>This resembles an intensity summed over polarizations. A selected amplitude changes sign across the right-angle null.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 4,
  "why": "<p>Resolve <span class=\"fl-inline\">\\hat{\\mathbf x}</span> into its two circular components. Their projections onto <span class=\"fl-inline\">\\hat{\\mathbf y}</span> are opposite, and both reach the same analyzer output. Their sum is <span class=\"fl-inline\">ac\\,\\hat{\\mathbf y}\\cdot\\hat{\\mathbf x}=0</span>.</p><p>A small incident <span class=\"fl-inline\">y</span> admixture <span class=\"fl-inline\">\\eta</span> gives a leakage amplitude <span class=\"fl-inline\">ac\\eta</span> to first order. Its intensity is proportional to <span class=\"fl-inline\">|\\eta|^2</span>.</p>",
  "other": {
   "A": "<p>Both circular components participate. An analyzer with a nonzero <span class=\"fl-inline\">x</span> projection can detect their contribution away from the dipole axis.</p>",
   "C": "<p>Probabilities for distinct records add. The zero arises from cancellation before the detector records a result.</p>",
   "D": "<p>Elastic scattering can conserve energy into many directions. This null follows from the polarization projection.</p>"
  }
 },
 "MCQ-06": {
  "answer": "D",
  "page": 5,
  "why": "<p>Multiply the amplitude by its complex conjugate. For real <span class=\"fl-inline\">\\theta</span> the two cosine factors give <span class=\"fl-inline\">\\cos^2\\theta</span>, so reversing the sign of <span class=\"fl-inline\">\\cos\\theta</span> leaves the detected intensity unchanged.</p><p>With an extra coherent isotropic amplitude <span class=\"fl-inline\">b</span> in this same channel the intensity becomes</p><span class=\"fl-display\">I\\propto |ac\\cos\\theta+b|^2.</span><p>At a right angle the residual is <span class=\"fl-inline\">|b|^2</span>. Elsewhere the interference term can distinguish the two signs.</p>",
  "other": {
   "A": "<p>This expression can be negative in the backward hemisphere and scales linearly with the amplitude magnitude.</p>",
   "B": "<p>Complex conjugation leaves a real cosine unchanged, so it contributes a second cosine to the product.</p>",
   "C": "<p>This squares the intensity again. Doubling the amplitude would then incorrectly multiply counts by sixteen.</p>"
  }
 },
 "MCQ-07": {
  "answer": "A",
  "page": 5,
  "why": "<p>In the ground state, a singlet has total <span class=\"fl-inline\">J=0</span>. Two back-to-back photons of equal local helicity have zero net projection, and a Bose-symmetric pair can carry <span class=\"fl-inline\">J=0</span>. For <span class=\"fl-inline\">J=1</span> the exchange and rotation requirements exclude two real photons.</p><p>In vacuum the triplet instead decays primarily through three photons. The extra electromagnetic coupling helps account for its longer lifetime.</p>",
  "other": {
   "B": "<p>The triplet has <span class=\"fl-inline\">J=1</span> for all three projections. None removes the two-photon symmetry restriction.</p>",
   "C": "<p>A pure singlet already has the required symmetry. Classical averaging is unnecessary.</p>",
   "D": "<p>The singlet can feed the allowed zero-angular-momentum two-photon combination.</p>"
  }
 },
 "MCQ-08": {
  "answer": "C",
  "page": 5,
  "why": "<p>The opposite flight directions let equal local helicities give zero total projection. The annihilation amplitude fixes the relative minus sign in the lesson's convention. The joint states are orthogonal, so their unscaled difference has squared norm two.</p><p>For <span class=\"fl-inline\">|x\\rangle=(|R\\rangle+|L\\rangle)/\\sqrt2</span> and opposite local circular conventions for the two beams, substitution gives, up to overall phase,</p><span class=\"fl-display\">|\\Psi\\rangle=(|yx\\rangle-|xy\\rangle)/\\sqrt2.</span><p>Thus a common pair of linear analyzers always gives crossed labels.</p>",
  "other": {
   "A": "<p>Opposite local helicities contribute total projection <span class=\"fl-inline\">\\pm2\\hbar</span> here. The proposed coefficients also give norm squared <span class=\"fl-inline\">1/2</span>.</p>",
   "B": "<p>Randomizing the relative phase would allow parallel linear outcomes at equal analyzer angles.</p>",
   "D": "<p>The two unit-length components are orthogonal. Without the factor <span class=\"fl-inline\">1/\\sqrt2</span> the outcome probabilities sum to two.</p>"
  }
 },
 "MCQ-09": {
  "answer": "B",
  "page": 6,
  "why": "<p>Trace out photon 2. The cross term contains <span class=\"fl-inline\">\\langle L|R\\rangle_2=0</span>, so only the two diagonal weights remain.</p><span class=\"fl-display\">\\rho_1=\\tfrac12(|R\\rangle\\langle R|+|L\\rangle\\langle L|)=I/2.</span><p>Any local rank-one analyzer passes half the photons. Changing a distant analyzer without selecting its outcomes leaves this distribution unchanged, so local counts cannot carry a message.</p>",
  "other": {
   "A": "<p>The <span class=\"fl-inline\">LL</span> branch supplies left helicity with probability one-half.</p>",
   "C": "<p>A pure linear state would have a transmitting axis of probability one and nonzero circular-basis coherence.</p>",
   "D": "<p>The reduced density matrix predicts all local counts before the partners compare their records.</p>"
  }
 },
 "MCQ-10": {
  "answer": "C",
  "page": 6,
  "why": "<p>Along a common laboratory <span class=\"fl-inline\">z</span> axis the spin projection of a photon of helicity <span class=\"fl-inline\">\\lambda=\\pm1</span> is <span class=\"fl-inline\">\\hbar\\lambda</span> for propagation along <span class=\"fl-inline\">+z</span> and <span class=\"fl-inline\">-\\hbar\\lambda</span> for propagation along <span class=\"fl-inline\">-z</span>. Thus <span class=\"fl-inline\">RR</span> gives opposite laboratory projections.</p><p>Conversely, fixing the same laboratory spin projection for both beams requires opposite local helicity labels.</p>",
  "other": {
   "A": "<p>A fixed laboratory projection and a helicity projection coincide only for the beam traveling along the chosen positive axis.</p>",
   "B": "<p>Helicity is a spin projection along momentum. Inversion reverses the momentum and flips helicity, exchanging the two labels.</p>",
   "D": "<p>The two directions identify different modes. The photons still obey Bose symmetry under exchange.</p>"
  }
 },
 "MCQ-11": {
  "answer": "D",
  "page": 6,
  "why": "<p>The chapter rotates axes with <span class=\"fl-inline\">R_z(\\phi)=\\exp(+iJ_z\\phi/\\hbar)</span>. Acting on a <span class=\"fl-inline\">J_z</span> eigenket replaces the generator by <span class=\"fl-inline\">m\\hbar</span>. Two successive rotations multiply their phases.</p><span class=\"fl-display\">e^{im\\phi_2}e^{im\\phi_1}=e^{im(\\phi_1+\\phi_2)}.</span><p>A superposition can therefore develop a relative phase even though the projection probabilities stay fixed.</p>",
  "other": {
   "A": "<p>Raising <span class=\"fl-inline\">m</span> requires a ladder operator. A rotation about <span class=\"fl-inline\">z</span> commutes with <span class=\"fl-inline\">J_z</span>.</p>",
   "B": "<p>Rotations commute with <span class=\"fl-inline\">\\mathbf J^2</span>, so each <span class=\"fl-inline\">j</span> sector is preserved.</p>",
   "C": "<p>A single eigenket acquires an overall phase, which need not equal one. For example <span class=\"fl-inline\">m=1</span> and <span class=\"fl-inline\">\\phi=\\pi</span> give a factor of <span class=\"fl-inline\">-1</span>.</p>"
  }
 },
 "MCQ-12": {
  "answer": "A",
  "page": 7,
  "why": "<p>For integer <span class=\"fl-inline\">j</span>, rotating an axially symmetric <span class=\"fl-inline\">m=0</span> state and projecting back gives <span class=\"fl-inline\">d^j_{00}(\\theta)=P_j(\\cos\\theta)</span>. With <span class=\"fl-inline\">x=\\cos\\theta</span>, the first two nonconstant examples are</p><span class=\"fl-display\">d^1_{00}=x,\\qquad d^2_{00}=(3x^2-1)/2.</span><p>At a right angle the latter amplitude is <span class=\"fl-inline\">-1/2</span>, so the return probability is <span class=\"fl-inline\">1/4</span>.</p>",
  "other": {
   "B": "<p>The stretched-state overlap is <span class=\"fl-inline\">\\cos^{2j}(\\theta/2)</span> and varies with angle for <span class=\"fl-inline\">j&gt;0</span>.</p>",
   "C": "<p>At zero angle the diagonal entries are one and the off-diagonal entries vanish. They cannot all be the same function.</p>",
   "D": "<p>The magnetic labels for <span class=\"fl-inline\">j=1/2,3/2,\\ldots</span> skip zero.</p>"
  }
 },
 "MCQ-13": {
  "answer": "A",
  "page": 7,
  "why": "<p>In this convention the factorials have arguments <span class=\"fl-inline\">j+m-t</span>, <span class=\"fl-inline\">t</span>, <span class=\"fl-inline\">m'-m+t</span> and <span class=\"fl-inline\">j-m'-t</span>. Enforce all four inequalities before computing any terms.</p><span class=\"fl-display\">\\max(0,m-m')\\le t\\le\\min(j+m,j-m').</span><p>The bounds are integers even for half-integer spin. For <span class=\"fl-inline\">j=2,m=1,m'=0</span> the loop visits only <span class=\"fl-inline\">t=1,2</span>.</p>",
  "other": {
   "B": "<p>Counting spinor substitutions permits only a finite number of flips. Outside the bounds the factorials are undefined.</p>",
   "C": "<p>A downward change of projection requires at least <span class=\"fl-inline\">m-m'</span> flips. Even an unchanged projection can receive several terms.</p>",
   "D": "<p>Signs of valid terms track amplitudes. Negative factorial arguments identify impossible counts and never define probabilities.</p>"
  }
 },
 "MCQ-14": {
  "answer": "C",
  "page": 7,
  "why": "<p>The two allowed photon helicities, <span class=\"fl-inline\">+1</span> and <span class=\"fl-inline\">-1</span>, are orthogonal final states. The detector counts both. Rotating from the alignment axis to the photon direction gives amplitudes <span class=\"fl-inline\">d^j_{\\lambda,0}(\\theta)</span> of equal magnitude. Their probabilities add.</p><span class=\"fl-display\">I(\\theta)\\propto |d^j_{1,0}|^2+|d^j_{-1,0}|^2</span><p>For <span class=\"fl-inline\">x=\\cos\\theta</span>, each amplitude has magnitude <span class=\"fl-inline\">|P_j^1(x)|/\\sqrt{j(j+1)}</span>. The associated Legendre function satisfies <span class=\"fl-inline\">P_j^1(x)=-\\sqrt{1-x^2}\\,P'_j(x)</span> in the usual phase convention. Thus</p><span class=\"fl-display\">I(\\theta)\\propto\\frac{2(1-x^2)}{j(j+1)}[P'_j(x)]^2</span><p>For <span class=\"fl-inline\">j=1</span> this gives the dipole pattern <span class=\"fl-inline\">\\sin^2\\theta</span>. If two allowed multipoles feed the same resolved final state, add their amplitudes within each helicity before summing the two probabilities. Interference can then change the angular pattern.</p>",
  "other": {
   "A": "<p>This squares the hypothetical helicity-zero amplitude <span class=\"fl-inline\">d^j_{0,0}</span>. A freely propagating photon is transverse.</p>",
   "B": "<p>A Legendre polynomial can change sign. An intensity is a sum of nonnegative probabilities.</p>",
   "D": "<p>Along the axis, rotation through zero preserves the initial projection <span class=\"fl-inline\">m=0</span>, so neither photon helicity can be emitted there. The intensity vanishes at both poles.</p>"
  }
 },
 "MCQ-15": {
  "answer": "B",
  "page": 8,
  "why": "<p>The photon helicity sum contributes <span class=\"fl-inline\">(1-x^2)[P'_2(x)]^2</span> up to normalization. Differentiating <span class=\"fl-inline\">P_2=(3x^2-1)/2</span> gives <span class=\"fl-inline\">3x</span>. Hence</p><span class=\"fl-display\">I_\\gamma\\propto x^2(1-x^2)=\\tfrac14\\sin^2(2\\theta).</span><p>The maxima occur at <span class=\"fl-inline\">45^\\circ</span> and <span class=\"fl-inline\">135^\\circ</span> in polar angle. A full plane through the axis cuts those two cones in four lobes separated by <span class=\"fl-inline\">90^\\circ</span>.</p>",
  "other": {
   "A": "<p>This uses the return amplitude for <span class=\"fl-inline\">m'=0</span>. The emitted transverse photon can carry only helicity <span class=\"fl-inline\">+1</span> or <span class=\"fl-inline\">-1</span>.</p>",
   "C": "<p>This is the familiar dipole pattern from an oriented <span class=\"fl-inline\">j=1,m=1</span> state. It lacks the observed equatorial node.</p>",
   "D": "<p>This factor alone retains polar maxima. Along the axis neither allowed helicity can match the prepared zero projection.</p>"
  }
 },
 "MCQ-16": {
  "answer": "B",
  "page": 8,
  "why": "<p>Start at the largest product projection <span class=\"fl-inline\">j_a+j_b</span>. Removing that multiplet leaves a highest weight one unit lower. Continue down to <span class=\"fl-inline\">|j_a-j_b|</span>. For <span class=\"fl-inline\">j_a=2,j_b=1</span>, this gives <span class=\"fl-inline\">3,2,1</span>.</p><span class=\"fl-display\">7+5+3=15=(2j_a+1)(2j_b+1).</span><p>The dimensions account for every independent product state exactly once.</p>",
  "other": {
   "A": "<p>The stretched multiplet alone has too few states when both constituent spins are nonzero.</p>",
   "C": "<p>The projections and hence the allowed totals come in unit steps with a lower bound fixed by the difference.</p>",
   "D": "<p>The minimum omits the product with both spins maximally aligned whenever both spins are nonzero.</p>"
  }
 },
 "MCQ-17": {
  "answer": "C",
  "page": 9,
  "why": "<p>In a product eigenket the two <span class=\"fl-inline\">z</span> operators act on separate factors. Their sum has eigenvalue <span class=\"fl-inline\">\\hbar(m_a+m_b)</span>, so <span class=\"fl-inline\">M=m_a+m_b</span>.</p><p>Possible <span class=\"fl-inline\">J</span> sectors must lie in the triangle range and have <span class=\"fl-inline\">J\\ge |M|</span>. For <span class=\"fl-inline\">j_a=1,j_b=1/2</span> and <span class=\"fl-inline\">M=1/2</span> either <span class=\"fl-inline\">J=1/2</span> or <span class=\"fl-inline\">3/2</span> can contain this projection.</p>",
  "other": {
   "A": "<p>A nonstretched product can be a superposition of several total-spin eigenstates.</p>",
   "B": "<p>The square of total angular momentum also contains <span class=\"fl-inline\">2\\mathbf J_a\\cdot\\mathbf J_b</span>, which couples product states.</p>",
   "D": "<p>Both factor projections can be certain simultaneously. Adding their unit probabilities would give two.</p>"
  }
 },
 "MCQ-18": {
  "answer": "D",
  "page": 9,
  "why": "<p>With <span class=\"fl-inline\">j_a\\ge j_b</span>, subtract the endpoints of the allowed series and include both ends. The count is <span class=\"fl-inline\">(j_a+j_b)-(j_a-j_b)+1=2j_b+1</span>.</p><p>The equally spaced dimensions <span class=\"fl-inline\">2J+1</span> average to <span class=\"fl-inline\">2j_a+1</span>. Multiplying their mean by the number of multiplets gives the required <span class=\"fl-inline\">(2j_a+1)(2j_b+1)</span> basis states.</p>",
  "other": {
   "A": "<p>The largest angular momentum can be half-integral, while a number of multiplets must be an integer.</p>",
   "B": "<p>This counts all magnetic substates together. A single <span class=\"fl-inline\">J</span> multiplet already contains <span class=\"fl-inline\">2J+1</span> of them.</p>",
   "C": "<p>Product basis vectors can mix within one multiplet and contribute to several different multiplets.</p>"
  }
 },
 "MCQ-19": {
  "answer": "A",
  "page": 9,
  "why": "<p>The parallel products have <span class=\"fl-inline\">M=\\pm1</span> and must lie in <span class=\"fl-inline\">J=1</span>. Lowering the upper stretched state and normalizing fixes the symmetric middle state. Its orthogonal partner supplies the singlet.</p><span class=\"fl-display\">|1,0\\rangle=(|{+}{-}\\rangle+|{-}{+}\\rangle)/\\sqrt2</span><span class=\"fl-display\">|0,0\\rangle=(|{+}{-}\\rangle-|{-}{+}\\rangle)/\\sqrt2</span><p>Exchange preserves the first combination and reverses the sign of the second.</p>",
  "other": {
   "B": "<p>Adding two half-integer projections gives integer <span class=\"fl-inline\">M</span>. A spin-half multiplet would require half-integer <span class=\"fl-inline\">M</span>.</p>",
   "C": "<p>A <span class=\"fl-inline\">J=1</span> multiplet has three states, leaving one more independent vector in the four-dimensional product space.</p>",
   "D": "<p>The maximum available <span class=\"fl-inline\">M</span> is one, so no stretched <span class=\"fl-inline\">M=2</span> state exists.</p>"
  }
 },
 "MCQ-20": {
  "answer": "B",
  "page": 10,
  "why": "<p>Only the product of both highest weights can attain <span class=\"fl-inline\">M=j_a+j_b</span>. It is annihilated by <span class=\"fl-inline\">J_+</span> and starts the maximum-<span class=\"fl-inline\">J</span> ladder.</p><p>For <span class=\"fl-inline\">j_a=1</span> and <span class=\"fl-inline\">j_b=1/2</span>, apply <span class=\"fl-inline\">J_{a-}+J_{b-}</span>. In product notation <span class=\"fl-inline\">|m_a,m_b\\rangle</span>, the two coefficients before normalization are <span class=\"fl-inline\">\\sqrt2\\hbar</span> and <span class=\"fl-inline\">\\hbar</span>.</p><span class=\"fl-display\">|\\tfrac32,\\tfrac12\\rangle_{\\rm coupled}</span><span class=\"fl-display\">=\\sqrt{\\tfrac23}|0,+\\tfrac12\\rangle+\\sqrt{\\tfrac13}|1,-\\tfrac12\\rangle.</span>",
  "other": {
   "A": "<p>A zero projection may belong to several integer-spin multiplets and is absent altogether for half-integer totals.</p>",
   "C": "<p>A single product of the lowest weights could start an upward ladder. An incoherent sum of separate states cannot supply that product.</p>",
   "D": "<p>Parity leaves the magnetic projection unspecified, so it does not select the highest-weight state.</p>"
  }
 },
 "MCQ-21": {
  "answer": "B",
  "page": 10,
  "why": "<p>Lowering the stretched state gives relative coefficients <span class=\"fl-inline\">\\sqrt2:1</span> for the products <span class=\"fl-inline\">(0,+1/2)</span> and <span class=\"fl-inline\">(1,-1/2)</span>. Divide by the length <span class=\"fl-inline\">\\sqrt3</span>. In this order one allowed pair of coupled vectors is</p><span class=\"fl-display\">v_{3/2}=(\\sqrt{2/3},\\sqrt{1/3}),</span><span class=\"fl-display\">v_{1/2}=(\\sqrt{1/3},-\\sqrt{2/3}).</span><p>The inner product vanishes. Both vectors have unit norm, and their squared components give the two possible product probabilities.</p>",
  "other": {
   "A": "<p>These numbers are probabilities. Their squares sum to <span class=\"fl-inline\">5/9</span>, so the proposed vector has insufficient norm.</p>",
   "C": "<p>Equal weights would require equal lowering coefficients for the two spins. Here those coefficients differ by <span class=\"fl-inline\">\\sqrt2</span>.</p>",
   "D": "<p>The vector has squared length five. Even after normalization its amplitude ratio would be two.</p>"
  }
 },
 "MCQ-22": {
  "answer": "D",
  "page": 10,
  "why": "<p>Each of <span class=\"fl-inline\">n</span> up spinors contributes <span class=\"fl-inline\">1/2</span> to the stretched projection. Setting <span class=\"fl-inline\">n/2=j</span> gives <span class=\"fl-inline\">n=2j</span>. For projection <span class=\"fl-inline\">m</span>, choose <span class=\"fl-inline\">j+m</span> up positions among those <span class=\"fl-inline\">2j</span> slots.</p><span class=\"fl-display\">N_m=\\binom{2j}{j+m}.</span><p>For <span class=\"fl-inline\">j=2,m=0</span> the six placements combine into one normalized symmetric state with equal coefficients <span class=\"fl-inline\">1/\\sqrt6</span>.</p>",
  "other": {
   "A": "<p>For half-odd-integer <span class=\"fl-inline\">j</span> this would give a fractional number of factors.</p>",
   "B": "<p>This counts the allowed values of <span class=\"fl-inline\">m</span>. The number of spinors is smaller by one.</p>",
   "C": "<p>The construction fixes the number algebraically once the representation is chosen.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 11,
  "why": "<p>A symmetric tensor of <span class=\"fl-inline\">2j</span> spinors has one independent vector for each allowed up count. Rotations mix these <span class=\"fl-inline\">2j+1</span> vectors just as they mix a spin-<span class=\"fl-inline\">j</span> basis. For instance, the symmetric pair and the three spherical components of an ordinary vector both realize spin one.</p>",
  "other": {
   "A": "<p>Total spin fixes how a system transforms. It cannot determine the numbers and species of particles inside a nucleus.</p>",
   "C": "<p>The construction retains phases, linear superposition and noncommuting rotation generators.</p>",
   "D": "<p>An operator on a formal tensor factor need not correspond to any separately accessible physical measurement.</p>"
  }
 },
 "MCQ-24": {
  "answer": "B",
  "page": 11,
  "why": "<p>Helicity measures spin along momentum. Under parity the axial spin stays fixed and the momentum reverses, so <span class=\"fl-inline\">|R,\\uparrow\\rangle</span> maps into a different mode <span class=\"fl-inline\">|L,\\downarrow\\rangle</span> up to phase. Applying parity twice restores the original ket because <span class=\"fl-inline\">\\mathcal P^2=1</span>.</p><p>With phases chosen so inversion simply swaps the modes, their sum and difference are the two parity eigenvectors.</p>",
  "other": {
   "A": "<p>Inversion reverses momentum and hence the sign of its projection onto a fixed spin.</p>",
   "C": "<p>Parity acts on circular modes by swapping the direction and the helicity. Being mapped to another mode is a valid transformation.</p>",
   "D": "<p>A nonzero eigenket of parity can have only one eigenvalue. A traveling mode has components in both eigenspaces.</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 12,
  "why": "<p>Both orbital and spin angular momentum are axial, so the M1 operator is even. Its matrix element satisfies <span class=\"fl-inline\">M_{fi}=\\pi_f\\pi_i M_{fi}</span>. A nonzero M1 line thus connects equal material parities.</p><p>To investigate an allowed M1 and E2 mixture from aligned nuclei, compare parallel and perpendicular linear counts versus angle. Their normalized difference can contain interference between the two amplitudes in each analyzer.</p>",
  "other": {
   "A": "<p>An E1 operator contains a polar vector and changes sign under inversion. The M1 operator is even.</p>",
   "B": "<p>Definite material parities can be assigned to the levels before and after emission when their Hamiltonian preserves inversion.</p>",
   "C": "<p>Equal parity includes even-to-even as well as odd-to-odd transitions.</p>"
  }
 },
 "MCQ-26": {
  "answer": "C",
  "page": 12,
  "why": "<p>On the forward axis the photon direction and the quantization axis coincide. The daughter carries no projection, so the photon must carry <span class=\"fl-inline\">+\\hbar</span> for the prepared <span class=\"fl-inline\">m=+1</span> state.</p><p>Substituting <span class=\"fl-inline\">\\cos\\theta=1</span> gives <span class=\"fl-inline\">(A_R,A_L)=(a,0)</span>. Reversing the initial projection to <span class=\"fl-inline\">m=-1</span> selects left helicity instead.</p>",
  "other": {
   "A": "<p>A forward left-helicity photon carries the wrong projection for this initial state.</p>",
   "B": "<p>Equal magnitudes occur at right angles, where the two half-angle factors agree.</p>",
   "D": "<p>The axial node is associated with an initial <span class=\"fl-inline\">m=0</span> state. The present source can emit forward.</p>"
  }
 },
 "MCQ-27": {
  "answer": "B",
  "page": 12,
  "why": "<p>The right-helicity filter retains the amplitude <span class=\"fl-inline\">a(1+\\cos\\theta)/2</span>. Square this component alone.</p><span class=\"fl-display\">I_R=|a|^2(1+\\cos\\theta)^2/4.</span><p>Relative to the forward rate, the rates at <span class=\"fl-inline\">90^\\circ</span> and <span class=\"fl-inline\">180^\\circ</span> are <span class=\"fl-inline\">1/4</span> and zero. The backward intensity in an unfiltered measurement is supplied by left helicity.</p>",
  "other": {
   "A": "<p>This is the sum over both orthogonal helicities. The filter discards the left component.</p>",
   "C": "<p>This would predict zero forward counts precisely where the right channel is strongest.</p>",
   "D": "<p>Even after selection the overlap of the initial spin state with the photon-axis basis depends on direction.</p>"
  }
 },
 "MCQ-28": {
  "answer": "A",
  "page": 13,
  "why": "<p>M1 emission connects equal parities because the magnetic dipole is axial. An electric quadrupole contains two coordinate factors, so it is also even. When the angular momentum rules permit both, one resolved line can carry an M1 and E2 mixture without parity violation.</p>",
  "other": {
   "B": "<p>Opposite parities would make the matrix element of an even magnetic dipole vanish.</p>",
   "C": "<p>A simultaneous E2 contribution obeys the same parity rule. Its presence alone gives no evidence of parity violation.</p>",
   "D": "<p>The transformation of the transition operator relates the parities of both material levels.</p>"
  }
 },
 "MCQ-29": {
  "answer": "B",
  "page": 13,
  "why": "<p>At <span class=\"fl-inline\">\\theta=\\pi/2</span> the observation direction is <span class=\"fl-inline\">\\hat{\\mathbf x}</span>. The in-plane analyzer points along <span class=\"fl-inline\">-\\hat{\\mathbf z}</span>, so its overlap with the incident polarization is zero. The probability is the squared modulus of this zero.</p><p>Turning the analyzer toward <span class=\"fl-inline\">\\hat{\\mathbf y}</span> cannot help. Every transverse vector for this direction is perpendicular to <span class=\"fl-inline\">\\hat{\\mathbf x}</span>.</p>",
  "other": {
   "A": "<p>Maximum overlap would require a transverse polarization parallel to <span class=\"fl-inline\">x</span>, unavailable in this direction.</p>",
   "C": "<p>A projection probability is an absolute square and cannot fall below zero.</p>",
   "D": "<p>A pure phase change would leave the count rate unchanged. This projection removes the amplitude.</p>"
  }
 },
 "MCQ-30": {
  "answer": "A",
  "page": 13,
  "why": "<p>If the routes contribute <span class=\"fl-inline\">A</span> and <span class=\"fl-inline\">-(1+\\delta)A</span> to the same perpendicular analyzer, the residual amplitude is <span class=\"fl-inline\">-\\delta A</span>. The detector rate is proportional to <span class=\"fl-inline\">|\\delta|^2|A|^2</span>.</p><p>A dark background makes small departures from equality visible. This intensity alone cannot identify the sign of a real imbalance.</p>",
  "other": {
   "B": "<p>A common normalization rescales both terms equally. It cannot repair an unequal magnitude ratio.</p>",
   "C": "<p>A residual amplitude opens this channel. Other output directions may also continue to scatter.</p>",
   "D": "<p>The analyzer still selects a transverse mode. A change in scattering strength cannot supply a longitudinal free photon.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 14,
  "why": "<p>Write <span class=\"fl-inline\">c=|c|e^{i\\delta}</span>. In an isolated channel the common phase cancels when multiplying the amplitude by its conjugate. The intensity still varies as <span class=\"fl-inline\">|ac|^2\\cos^2\\theta</span>.</p><p>A weak isotropic amplitude <span class=\"fl-inline\">b</span> reaching the same output adds the term <span class=\"fl-inline\">2\\cos\\theta\\,\\mathrm{Re}(b^*ac)</span> as well as <span class=\"fl-inline\">|b|^2</span>. The interference then depends on <span class=\"fl-inline\">\\delta</span>.</p>",
  "other": {
   "A": "<p>The cosine is a geometric projection between real linear polarization directions. The response factor carries the phase.</p>",
   "C": "<p>An amplitude and its complex conjugate multiply to give a real, nonnegative number.</p>",
   "D": "<p>A finite common multiplier still multiplies zero at a right angle. Filling the null requires another contribution.</p>"
  }
 },
 "MCQ-32": {
  "answer": "A",
  "page": 14,
  "why": "<p>In the rest frame one photon cannot carry positive energy and zero total momentum. Two real photons cannot realize the triplet's <span class=\"fl-inline\">J=1</span> with the required exchange symmetry. Three photons allow a momentum triangle and the required spin symmetry.</p><p>The extra electromagnetic vertex compared with singlet two-photon decay suppresses the rate, giving a longer vacuum lifetime.</p>",
  "other": {
   "B": "<p>The singlet has an allowed two-photon amplitude. For the triplet the same channel is forbidden.</p>",
   "C": "<p>In the rest frame the initial total momentum is zero. A single real photon of positive energy always carries momentum.</p>",
   "D": "<p>Three photons already suffice. The ground-state triplet also has odd charge conjugation, whereas four photons have even charge conjugation.</p>"
  }
 },
 "MCQ-33": {
  "answer": "C",
  "page": 15,
  "why": "<p>Write the joint state as <span class=\"fl-inline\">(|RR\\rangle+e^{i\\delta}|LL\\rangle)/\\sqrt2</span>. Uniform phase averaging gives <span class=\"fl-inline\">\\langle e^{i\\delta}\\rangle=0</span>, so the density matrix retains only the diagonal weights <span class=\"fl-inline\">1/2,1/2</span>.</p><p>Each surviving product gives probability <span class=\"fl-inline\">1/4</span> for any particular pair of linear outputs. The mixture therefore gives total same-label probability <span class=\"fl-inline\">1/2</span> at all angles, including equal axes.</p>",
  "other": {
   "A": "<p>The circular populations remain one-half each, since multiplying a component by a phase preserves its magnitude.</p>",
   "B": "<p>The local reduced state was already <span class=\"fl-inline\">I/2</span>. Averaging the joint phase cannot purify either photon.</p>",
   "D": "<p>Both alternatives can carry exactly the same total energy. Randomizing their phase changes interference.</p>"
  }
 },
 "MCQ-34": {
  "answer": "A",
  "page": 15,
  "why": "<p>Projecting photon one onto right helicity removes the <span class=\"fl-inline\">LL</span> component. The remaining unnormalized partner ket is <span class=\"fl-inline\">|R\\rangle_2/\\sqrt2</span>. Its squared norm <span class=\"fl-inline\">1/2</span> is the probability of the first result, and the normalized partner is certainly right-helicity.</p><p>Without knowing which trials were selected, the second observer still sees an equal mixture. The first observer cannot choose the random outcome.</p>",
  "other": {
   "B": "<p>The second beam travels in the opposite direction. Its laboratory spin projection reverses while its local helicity matches.</p>",
   "C": "<p>The mixture describes unsorted trials. Conditioning on the first result retains only the <span class=\"fl-inline\">RR</span> branch.</p>",
   "D": "<p>The second measurement can be compared with the existing first record. Their correlation preserves that result.</p>"
  }
 },
 "MCQ-35": {
  "answer": "C",
  "page": 15,
  "why": "<p>Inversion sends <span class=\"fl-inline\">\\mathbf p\\to-\\mathbf p</span> and leaves the axial spin vector unchanged. The helicity <span class=\"fl-inline\">\\mathbf J\\cdot\\hat{\\mathbf p}/\\hbar</span> changes sign. Thus the mode with laboratory projection <span class=\"fl-inline\">+\\hbar</span> along <span class=\"fl-inline\">z</span> changes from right helicity along <span class=\"fl-inline\">+z</span> to left helicity along <span class=\"fl-inline\">-z</span>.</p><p>Applied to both beams, inversion exchanges the two equal-helicity alternatives up to phase and mode ordering.</p>",
  "other": {
   "A": "<p>The momentum label changes even if the laboratory angular momentum projection stays fixed.</p>",
   "B": "<p>Parity is unitary and preserves the norm of the transformed state.</p>",
   "D": "<p>Inversion preserves mass and transversality. The opposite helicity is still a transverse photon.</p>"
  }
 },
 "MCQ-36": {
  "answer": "D",
  "page": 16,
  "why": "<p>The generator <span class=\"fl-inline\">J_y</span> commutes with <span class=\"fl-inline\">\\mathbf J^2</span> but generally mixes eigenvectors of <span class=\"fl-inline\">J_z</span>. The expansion coefficients after a turn are the entries of one column of <span class=\"fl-inline\">d^j</span>. Unitarity makes their squared magnitudes sum to one.</p><p>Two successive turns about the same axis satisfy</p><span class=\"fl-display\">d^j(\\beta)d^j(\\alpha)=d^j(\\alpha+\\beta).</span><p>Setting <span class=\"fl-inline\">\\beta=-\\alpha</span> recovers the input projection.</p>",
  "other": {
   "A": "<p>A rotation preserves the eigenvalue <span class=\"fl-inline\">j(j+1)\\hbar^2</span> of total angular momentum squared.</p>",
   "B": "<p>For spin one-half a quarter turn of a <span class=\"fl-inline\">z</span> eigenstate gives two nonzero components along <span class=\"fl-inline\">z</span>.</p>",
   "C": "<p>The matrix is unitary, so it redistributes probabilities while preserving total norm.</p>"
  }
 },
 "MCQ-37": {
  "answer": "C",
  "page": 16,
  "why": "<p>The scalar multiplet has just one vector, with <span class=\"fl-inline\">J_y=0</span>. Exponentiating the generator therefore gives <span class=\"fl-inline\">d^0_{00}=1</span> for every angle. The next two integer multiplets have <span class=\"fl-inline\">d^1_{00}=x</span> and <span class=\"fl-inline\">d^2_{00}=(3x^2-1)/2</span> for <span class=\"fl-inline\">x=\\cos\\theta</span>.</p>",
  "other": {
   "A": "<p>The cosine is the zero-to-zero overlap for a vector, which has <span class=\"fl-inline\">j=1</span>.</p>",
   "B": "<p>At a right angle the scalar overlap remains one, so its probability cannot vanish.</p>",
   "D": "<p>Zero is the only allowed projection when the total angular momentum vanishes.</p>"
  }
 },
 "MCQ-38": {
  "answer": "D",
  "page": 16,
  "why": "<p>Here <span class=\"fl-inline\">j-m'-t</span> counts spinor placements remaining after the specified flips. A negative count is impossible. Bound the loop first by <span class=\"fl-inline\">t\\le j-m'</span> and <span class=\"fl-inline\">t\\le j+m</span>, then start at <span class=\"fl-inline\">\\max(0,m-m')</span>.</p><p>For <span class=\"fl-inline\">m'=j</span> the upper bound is zero, leaving only the possible term at <span class=\"fl-inline\">t=0</span>.</p>",
  "other": {
   "A": "<p>Zero factorial is one. A factorial with a negative integer argument is undefined, so inserting zero in the denominator is invalid.</p>",
   "B": "<p>The properly restricted sum already represents a unitary rotation.</p>",
   "C": "<p>Changing <span class=\"fl-inline\">j</span> would leave the original representation and alter all its normalization factors.</p>"
  }
 },
 "MCQ-39": {
  "answer": "D",
  "page": 17,
  "why": "<p>On the alignment axis <span class=\"fl-inline\">d^j_{\\lambda,0}(0)=\\delta_{\\lambda,0}</span>. A spin-zero daughter leaves the photon to carry the axial projection, and neither real helicity has <span class=\"fl-inline\">\\lambda=0</span>. Both amplitudes vanish separately.</p><p>For this daughter the triangle rule fixes the radiation order to <span class=\"fl-inline\">j</span>. In other transitions with multiple allowed orders the amplitudes into a common final channel can interfere and reshape the pattern.</p>",
  "other": {
   "A": "<p>The count reaches zero because each projected amplitude is zero. Detector probabilities remain nonnegative.</p>",
   "B": "<p>The initial state has <span class=\"fl-inline\">\\mathbf J^2=j(j+1)\\hbar^2</span>. Only the specified projection vanishes.</p>",
   "C": "<p>The two orthogonal helicities give additive probabilities. Cancellation between them cannot explain a zero.</p>"
  }
 },
 "MCQ-40": {
  "answer": "C",
  "page": 17,
  "why": "<p>The sine factor vanishes at the two poles and the cosine factor at the equator. Since the intensity is their squared product, either zero suffices.</p><span class=\"fl-display\">\\sin^2\\theta\\cos^2\\theta=\\tfrac14\\sin^2(2\\theta).</span><p>The two maxima at <span class=\"fl-inline\">\\pi/4</span> and <span class=\"fl-inline\">3\\pi/4</span> each trace a cone. A plane through the axis cuts out four equally spaced lobes.</p>",
  "other": {
   "A": "<p>These are roots of <span class=\"fl-inline\">P_2</span>. The transverse photon pattern involves its derivative and a sine factor.</p>",
   "B": "<p>At the other pole the sine vanishes again, and at the equator the cosine vanishes.</p>",
   "D": "<p>Squaring removes a sign change but keeps every zero of the amplitude.</p>"
  }
 },
 "MCQ-41": {
  "answer": "A",
  "page": 17,
  "why": "<p>The largest projection is <span class=\"fl-inline\">1+1/2=3/2</span>. The lowest allowed total is <span class=\"fl-inline\">|1-1/2|=1/2</span>. One unit step connects them.</p><span class=\"fl-display\">(2\\cdot\\tfrac32+1)+(2\\cdot\\tfrac12+1)=4+2=6.</span><p>This agrees with the three spin-one choices times the two spin-half choices.</p>",
  "other": {
   "B": "<p>An integer and a half-integer give half-integer projections, which a <span class=\"fl-inline\">J=1</span> multiplet lacks.</p>",
   "C": "<p>These are the totals for two spin-one systems. The second spin here has only two substates.</p>",
   "D": "<p>The stretched quartet covers four of the six states. Two more states form a doublet.</p>"
  }
 },
 "MCQ-42": {
  "answer": "D",
  "page": 18,
  "why": "<p>The signed projections add, so <span class=\"fl-inline\">M=1-1/2=1/2</span>. For spins one and one-half, both the <span class=\"fl-inline\">3/2</span> quartet and <span class=\"fl-inline\">1/2</span> doublet have a state at this projection. Knowing <span class=\"fl-inline\">M</span> does not separate those two contributions to the product.</p>",
  "other": {
   "A": "<p>This result would require the second spin to point up along the chosen axis.</p>",
   "B": "<p>This retains only the second projection, omitting the first spin's full positive unit.</p>",
   "C": "<p>The product is already an eigenket of <span class=\"fl-inline\">J_{az}+J_{bz}</span>, even if it has no sharp total <span class=\"fl-inline\">J</span>.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 18,
  "why": "<p>The endpoints are <span class=\"fl-inline\">3+1=4</span> and <span class=\"fl-inline\">3-1=2</span>. The intervening <span class=\"fl-inline\">J=3</span> is also allowed, giving three multiplets. Their dimensions exhaust the original space.</p><span class=\"fl-display\">(2\\cdot4+1)+(2\\cdot3+1)+(2\\cdot2+1)</span><span class=\"fl-display\">=9+7+5=21=7\\cdot3.</span>",
  "other": {
   "B": "<p>Seven is the number of magnetic substates of the first spin by itself.</p>",
   "C": "<p>The total <span class=\"fl-inline\">J</span> range is only two units wide, so it cannot accommodate twelve unit-spaced multiplets.</p>",
   "D": "<p>The stretched sector contains nine states. The remaining twelve fill the other two sectors.</p>"
  }
 },
 "MCQ-44": {
  "answer": "C",
  "page": 18,
  "why": "<p>The exchange signs of the spatial and spin factors must multiply to <span class=\"fl-inline\">-1</span>. A symmetric orbital contributes <span class=\"fl-inline\">+1</span>, leaving a minus sign for spin.</p><span class=\"fl-display\">|\\chi\\rangle=(|\\uparrow\\downarrow\\rangle-|\\downarrow\\uparrow\\rangle)/\\sqrt2.</span><p>The plus combination has the same <span class=\"fl-inline\">M=0</span> but lies in the symmetric triplet. Swapping the particle labels distinguishes the two immediately.</p>",
  "other": {
   "A": "<p>A triplet would make the full product of space and spin symmetric under interchange.</p>",
   "B": "<p>Exchange constrains the complete state even when the particles give opposite measured spin projections.</p>",
   "D": "<p>The antisymmetric spin combination provides a valid two-particle state even when the orbitals coincide.</p>"
  }
 },
 "MCQ-45": {
  "answer": "C",
  "page": 19,
  "why": "<p>On a stretched spin-<span class=\"fl-inline\">j</span> factor, <span class=\"fl-inline\">J_-</span> gives <span class=\"fl-inline\">\\hbar\\sqrt{2j}</span> times the adjacent state. Acting with <span class=\"fl-inline\">J_{a-}+J_{b-}</span> on both highest weights gives two terms with relative amplitudes <span class=\"fl-inline\">\\sqrt{2j_a}:\\sqrt{2j_b}</span>.</p><p>For spins one and one-half, the normalized <span class=\"fl-inline\">J=3/2,M=1/2</span> state in the product basis is</p><span class=\"fl-display\">\\sqrt{2/3}|0,+1/2\\rangle+\\sqrt{1/3}|1,-1/2\\rangle.</span>",
  "other": {
   "A": "<p>The two probabilities agree only when the lowering factors have equal magnitudes.</p>",
   "B": "<p>The commutation relations determine the ladder factors in systems with or without radiation.</p>",
   "D": "<p>One common normalization preserves the ratio fixed by the action of the total lowering operator.</p>"
  }
 },
 "MCQ-46": {
  "answer": "D",
  "page": 19,
  "why": "<p>Multiplying a basis ket by <span class=\"fl-inline\">-1</span> multiplies its overlap with every coupled state by <span class=\"fl-inline\">-1</span>. For the <span class=\"fl-inline\">M=1/2</span> columns <span class=\"fl-inline\">(\\sqrt2,1)/\\sqrt3</span> and <span class=\"fl-inline\">(1,-\\sqrt2)/\\sqrt3</span>, reversing the first product changes their first entries together.</p><p>The dot product is still <span class=\"fl-inline\">(\\sqrt2-\\sqrt2)/3=0</span>. Consistently transformed operators and states give the same observable probabilities.</p>",
  "other": {
   "A": "<p>The allowed irreducible representations depend on the two spins. Rephasing cannot add or remove one.</p>",
   "B": "<p>A sign has unit magnitude, so the sum of squared magnitudes stays fixed.</p>",
   "C": "<p>Choosing coordinates in the product space does not alter exchange symmetry or the species of the particles.</p>"
  }
 },
 "MCQ-47": {
  "answer": "D",
  "page": 20,
  "why": "<p>There are <span class=\"fl-inline\">2j=4</span> positions. Their projection is <span class=\"fl-inline\">(r-s)/2=1</span>, so the up count exceeds the down count by two. Solving with <span class=\"fl-inline\">r+s=4</span> gives <span class=\"fl-inline\">(r,s)=(3,1)</span>.</p><p>The one down spinor has four possible positions, each with coefficient <span class=\"fl-inline\">1/2</span> in the normalized symmetric sum.</p>",
  "other": {
   "A": "<p>Three slots would describe the symmetric spin-<span class=\"fl-inline\">3/2</span> construction.</p>",
   "B": "<p>One up and three down gives <span class=\"fl-inline\">m=-1</span>, with the projection reversed.</p>",
   "C": "<p>Four up gives the stretched state with <span class=\"fl-inline\">m=2</span>.</p>"
  }
 },
 "MCQ-48": {
  "answer": "A",
  "page": 20,
  "why": "<p>A massive spin-two particle has five spin components in its rest frame. Four symmetric spinors give five independent up counts. Equivalently, a symmetric spatial tensor has six components and removing its trace leaves five, which transform in the same spin-two representation.</p>",
  "other": {
   "B": "<p>Elementary systems carry rotation representations even in the absence of compositeness.</p>",
   "C": "<p>Proper rotations are defined independently of a theory's behavior under inversion.</p>",
   "D": "<p>The spinor factors are a mathematical way to construct the matrix, without a physical splitting process.</p>"
  }
 },
 "MCQ-49": {
  "answer": "A",
  "page": 20,
  "why": "<p>Let <span class=\"fl-inline\">\\mathcal P|a\\rangle=|b\\rangle</span> and <span class=\"fl-inline\">\\mathcal P|b\\rangle=|a\\rangle</span> for the two orthogonal modes. Acting on a superposition exchanges its two coefficients.</p><span class=\"fl-display\">\\mathcal P\\frac{|a\\rangle\\pm|b\\rangle}{\\sqrt2}=\\pm\\frac{|a\\rangle\\pm|b\\rangle}{\\sqrt2}.</span><p>Applying the operator twice gives the initial state for either sign. The relative phase distinguishes the two eigenvalues.</p>",
  "other": {
   "B": "<p>Inversion carries either traveling ket into an orthogonal ket, so it cannot differ only by a sign.</p>",
   "C": "<p>An equal statistical mixture can be invariant under inversion and still have weight in both parity sectors.</p>",
   "D": "<p>The parity operator preserves photon number but acts within that number sector by changing the mode.</p>"
  }
 },
 "MCQ-50": {
  "answer": "B",
  "page": 21,
  "why": "<p>Pure E1 and M1 require opposite parity relations. Suppose the material levels have parity admixtures and both amplitudes reach the same final state. In a geometry where the circular outputs have amplitudes <span class=\"fl-inline\">E+M</span> and <span class=\"fl-inline\">E-M</span>, the count difference is</p><span class=\"fl-display\">I_+-I_-=4\\,\\mathrm{Re}(E^*M)</span><p>in common intensity units. A helicity asymmetry then probes the relative phase. Summing these two counts erases that interference term.</p>",
  "other": {
   "A": "<p>With definite parity and a parity-conserving interaction the two selection rules are incompatible. The premise allows parity admixtures.</p>",
   "C": "<p>Angular momentum conservation and the requirement of a common detected final state still constrain interference.</p>",
   "D": "<p>A directed traveling photon is still mapped to the opposite direction by parity. Mixing two multipole amplitudes does not reverse that momentum label.</p>"
  }
 },
 "FRQ-01": {
  "page": 21,
  "why": "<p><b>(a)</b> Rotate the initial <span class=\"fl-inline\">m=1</span> state to the photon axis. With a spin-zero daughter, only projections <span class=\"fl-inline\">\\lambda=\\pm1</span> survive. Put <span class=\"fl-inline\">u=\\cos\\theta</span>. In the chapter's E1 phase convention the two half-angle squares give</p><span class=\"fl-display\">A_R=a(1+u)/2,\\qquad A_L=-a(1-u)/2.</span><p><b>(b)</b> The helicities label orthogonal final states. The linear terms cancel on adding the two probabilities.</p><span class=\"fl-display\">I=|A_R|^2+|A_L|^2=\\tfrac12|a|^2(1+u^2).</span><p>As a normalization check, integrating over solid angle gives <span class=\"fl-inline\">8\\pi|a|^2/3</span> in these units.</p><p><b>(c)</b> At <span class=\"fl-inline\">\\theta=0</span> the pair is <span class=\"fl-inline\">(a,0)</span>. At <span class=\"fl-inline\">\\pi</span> it is <span class=\"fl-inline\">(0,-a)</span>. At <span class=\"fl-inline\">\\pi/2</span> the pair is <span class=\"fl-inline\">(a/2,-a/2)</span>, so each helicity supplies one-quarter of the polar rate and the total is half as large.</p><p><b>(d)</b> Inverting all positions reverses the electric dipole. A nonzero matrix element therefore requires <span class=\"fl-inline\">-\\pi_f\\pi_i=1</span>, so the material states have opposite parity.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Selects the two transverse components. Obtains the right amplitude. Obtains the left amplitude with a consistent phase.</li><li><b>Part (b), 3 points.</b> Adds probabilities. Squares each half-angle weight. Cancels the linear terms to obtain the even pattern.</li><li><b>Part (c), 3 points.</b> Identifies the forward helicity. Identifies the backward helicity. Gives equal equatorial weights and the half-rate.</li><li><b>Part (d), 3 points.</b> Identifies a polar vector. Applies inversion to the matrix element. Requires opposite material parities.</li></ul><h4>Alternative approach</h4><p>Use the two extreme rows of the spin-one rotation table and convert their squared half-angle factors to cosines.</p><h4>Common errors</h4><p>Squaring the sum of the two helicity amplitudes would predict a spurious equatorial zero. The detector ignores polarization and counts both orthogonal outcomes.</p>"
 },
 "FRQ-02": {
  "page": 22,
  "why": "<p><b>(a)</b> At each direction project onto the unit right-helicity state defined along the outgoing momentum. This picks the <span class=\"fl-inline\">+1</span> photon-axis coefficient and discards the orthogonal output.</p><p><b>(b)</b> With <span class=\"fl-inline\">u=\\cos\\theta</span>, the projection is <span class=\"fl-inline\">a(1+u)/2</span>. Its rate is <span class=\"fl-inline\">I_R=|a|^2(1+u)^2/4</span>. It peaks forward and vanishes backward.</p><p><b>(c)</b> The left rate is <span class=\"fl-inline\">I_L=|a|^2(1-u)^2/4</span>. The sum is even in <span class=\"fl-inline\">u</span> and their difference is <span class=\"fl-inline\">|a|^2u</span>, giving</p><span class=\"fl-display\">\\frac{I_R-I_L}{I_R+I_L}=\\frac{2u}{1+u^2}.</span><p><b>(d)</b> The <span class=\"fl-inline\">m=-1</span> initial state exchanges the two helicity rates at each angle. The unfiltered rate is unchanged, and the asymmetry changes sign. Both preparations give zero asymmetry at the equator.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Uses the local momentum direction. Projects on helicity <span class=\"fl-inline\">+1</span>. Excludes the left channel.</li><li><b>Part (b), 3 points.</b> Gives the projected amplitude. Squares its magnitude. Identifies the two polar limits.</li><li><b>Part (c), 3 points.</b> Computes the left rate. Takes a signed difference. Divides by the total to obtain the asymmetry.</li><li><b>Part (d), 3 points.</b> Interchanges the two weights. Preserves the total. Reverses the asymmetry.</li></ul><h4>Alternative approach</h4><p>Use <span class=\"fl-inline\">I_L(\\theta)=I_R(\\pi-\\theta)</span> for the original preparation, then compare this reflection with reversal of the initial projection.</p><h4>Common errors</h4><p>A filter transmits one component of the emitted light. Renormalizing that transmitted component to probability one at every angle destroys the requested rate information.</p>"
 },
 "FRQ-03": {
  "page": 23,
  "why": "<p><b>(a)</b> For parity eigenstates write the operator parity as <span class=\"fl-inline\">\\eta</span>. Invariance of a nonzero matrix element requires <span class=\"fl-inline\">\\pi_f\\eta\\pi_i=1</span>. Electric dipole position factors reverse, so <span class=\"fl-inline\">\\eta=-1</span> and the two material parities are opposite.</p><p><b>(b)</b> Magnetic moment is axial. For instance, both factors in <span class=\"fl-inline\">\\mathbf r\\times\\mathbf p</span> reverse. Its operator parity is <span class=\"fl-inline\">+1</span>, so an M1 transition connects equal material parities.</p><p><b>(c)</b> Inversion exchanges opposite direction-helicity modes. Their coherent sum and difference, with phases arranged for simple exchange, give the two parity eigenstates. A single directional measurement omits the partner needed to make this comparison.</p><p><b>(d)</b> E1 and M1 cannot both connect one pair of pure parity levels under parity conservation. If mixing of the material states allows both, resolve the same final level and measure two polarization channels with amplitudes <span class=\"fl-inline\">E\\pm M</span> in a calibrated geometry.</p><span class=\"fl-display\">|E+M|^2-|E-M|^2=4\\,\\mathrm{Re}(E^*M).</span><p>A second projection with a quarter-cycle phase offset can probe the other quadrature. A zero in just the first difference does not rule out mixing.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Transforms both material states. Gives the electric operator sign. Infers opposite parities.</li><li><b>Part (b), 3 points.</b> Identifies the axial moment. Explains the even sign. Infers equal parities.</li><li><b>Part (c), 3 points.</b> Reverses direction. Reverses helicity. Constructs definite-parity combinations.</li><li><b>Part (d), 3 points.</b> States when coherent mixing is possible. Specifies a polarization comparison for a common final state. Relates the measured difference to the relative phase.</li></ul><h4>Alternative approach</h4><p>For good parity, investigate an M1 and E2 mixture in an allowed transition by fitting the linear polarization versus angle to the two multipole amplitudes.</p><h4>Common errors</h4><p>Separate unresolved lines ending in orthogonal material states give additive rates. They cannot produce the interference term in this test.</p>"
 },
 "FRQ-04": {
  "page": 24,
  "why": "<p><b>(a)</b> With <span class=\"fl-inline\">\\mathbf e_\\pm=(\\hat{\\mathbf x}\\pm i\\hat{\\mathbf y})/\\sqrt2</span>, the incident polarization is <span class=\"fl-inline\">(\\mathbf e_++\\mathbf e_-)/\\sqrt2</span>. The two virtual magnetic states lead to the same detected mode. Multiply absorption and emission amplitudes along each route, then add the products.</p><p><b>(b)</b> The analyzer is transverse since <span class=\"fl-inline\">\\sin\\theta\\cos\\theta-\\cos\\theta\\sin\\theta=0</span>. Each circular vector gives in-plane overlap <span class=\"fl-inline\">\\cos\\theta/\\sqrt2</span>. With equal reduced factors their contributions are</p><span class=\"fl-display\">A_\\parallel=ac(\\cos\\theta/2+\\cos\\theta/2)=ac\\cos\\theta.</span><p><b>(c)</b> The <span class=\"fl-inline\">y</span> overlaps have opposite phases. Hence <span class=\"fl-inline\">A_\\perp=ac(i/2-i/2)=0</span>. Both paths are available even though the output is dark.</p><p><b>(d)</b> Square each selected amplitude. In common units <span class=\"fl-inline\">I_\\parallel=|ac|^2\\cos^2\\theta</span> and <span class=\"fl-inline\">I_\\perp=0</span>. At a right angle the in-plane analyzer is <span class=\"fl-inline\">-\\hat{\\mathbf z}</span>, while <span class=\"fl-inline\">x</span> would point along propagation and cannot serve as an analyzer.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Resolves the incident linear state. Identifies two coherent routes. Adds the products before squaring.</li><li><b>Part (b), 3 points.</b> Checks transversality. Projects each route. Obtains the signed cosine.</li><li><b>Part (c), 3 points.</b> Computes the <span class=\"fl-inline\">y</span> projections. Retains the relative minus sign. Finds cancellation.</li><li><b>Part (d), 3 points.</b> Gives the squared cosine. Reports zero perpendicular intensity. Explains the right-angle geometry.</li></ul><h4>Alternative approach</h4><p>Directly project the induced dipole along <span class=\"fl-inline\">x</span> onto each physical output vector using its conjugate dot product.</p><h4>Common errors</h4><p>Treating the two intermediate circular routes as separately recorded would leave a false perpendicular signal.</p>"
 },
 "FRQ-05": {
  "page": 25,
  "why": "<p><b>(a)</b> Let the two coherent contributions to the crossed detector be <span class=\"fl-inline\">u+\\epsilon v</span> and <span class=\"fl-inline\">-u+\\epsilon w</span>. Here <span class=\"fl-inline\">\\epsilon</span> is a small real control parameter and <span class=\"fl-inline\">v,w</span> are complex response coefficients. At zero control the detector is dark.</p><p><b>(b)</b> Add the two routes before detection. The terms of order unity cancel and leave <span class=\"fl-inline\">A_\\perp=\\epsilon(v+w)</span> to first order. A perturbation with <span class=\"fl-inline\">w=-v</span> would preserve the cancellation at this order.</p><p><b>(c)</b> Without a reference the leading rate is <span class=\"fl-inline\">\\epsilon^2|v+w|^2</span>. Add a calibrated coherent reference <span class=\"fl-inline\">r</span> to this same mode. Writing <span class=\"fl-inline\">s=\\epsilon(v+w)</span>, the measured signal becomes</p><span class=\"fl-display\">|r+s|^2=|r|^2+2\\,\\mathrm{Re}(r^*s)+|s|^2.</span><p>The middle term is linear in the small response.</p><p><b>(d)</b> Choose a control that reverses the sample's crossed amplitude while leaving the reference fixed. The difference between the two intensities is <span class=\"fl-inline\">4\\,\\mathrm{Re}(r^*s)</span>. Check the background with the sample removed. For a material with an unoriented axis a half-turn can be equivalent to doing nothing, so verify the reversal independently.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Defines opposite unperturbed routes. Allows independent complex changes. Specifies a small control parameter.</li><li><b>Part (b), 3 points.</b> Adds amplitudes. Obtains the first-order residual. Identifies when it still cancels.</li><li><b>Part (c), 3 points.</b> Squares the perturbation amplitude. Finds quadratic scaling. Shows how a reference supplies a linear signal.</li><li><b>Part (d), 3 points.</b> Reverses a known signed response. Predicts the change relative to fixed leakage. Checks the apparatus background.</li></ul><h4>Alternative approach</h4><p>Rotate a sample with known principal axes through several angles and fit the crossed signal to the projected anisotropy plus a fixed optical background.</p><h4>Common errors</h4><p>Reversing a small amplitude by itself leaves its isolated intensity unchanged. An intensity difference needs a suitable reference or a change in magnitude.</p>"
 },
 "FRQ-06": {
  "page": 25,
  "why": "<p><b>(a)</b> Label each helicity along its own beam. In the chapter's phase convention the equal-helicity alternatives have opposite amplitudes. Their orthogonality fixes the normalization.</p><span class=\"fl-display\">|\\Psi\\rangle=(|RR\\rangle-|LL\\rangle)/\\sqrt2.</span><p><b>(b)</b> In the partial trace, <span class=\"fl-inline\">|RR\\rangle\\langle LL|</span> carries the partner overlap <span class=\"fl-inline\">\\langle L|R\\rangle=0</span>. Each diagonal term contributes one-half, giving <span class=\"fl-inline\">\\rho_1=\\rho_2=I/2</span>. Every local polarization axis has two equally likely outputs.</p><p><b>(c)</b> Projection gives <span class=\"fl-inline\">P(RR)=P(LL)=1/2</span> and <span class=\"fl-inline\">P(RL)=P(LR)=0</span>. Conditioning on the first right-helicity result gives <span class=\"fl-inline\">P(R_2|R_1)=(1/2)/(1/2)=1</span>.</p><p><b>(d)</b> An equal mixture of <span class=\"fl-inline\">RR</span> and <span class=\"fl-inline\">LL</span> gives those same circular data. With matched linear analyzers, however, the coherent state gives zero equal-label coincidences because the two amplitudes cancel. The mixture gives a total of <span class=\"fl-inline\">1/2</span> for those outcomes. Local counts agree in either case.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Defines local helicity axes. Includes the coherent relative sign. Normalizes the two components.</li><li><b>Part (b), 3 points.</b> Traces over the partner. Removes local cross terms. Obtains both unpolarized marginals.</li><li><b>Part (c), 3 points.</b> Computes equal-label probabilities. Excludes unequal labels. Distinguishes conditional probability from joint probability.</li><li><b>Part (d), 3 points.</b> Reproduces circular counts with a mixture. Identifies the missing coherence. Gives a distinguishing linear measurement.</li></ul><h4>Alternative approach</h4><p>Expand both helicities in one laboratory linear basis. The pure state then has only the two crossed terms, while the mixture populates all four outputs.</p><h4>Common errors</h4><p>Equal local helicities on opposite beams carry opposite spin projections on a fixed axis. Treating the two labels as laboratory spin projections reverses the conclusion.</p>"
 },
 "FRQ-07": {
  "page": 26,
  "why": "<p><b>(a)</b> Label each output by <span class=\"fl-inline\">s,t=\\pm1</span>, with the minus sign for the orthogonal port. Reversing the second propagation direction reverses the phase convention for its analyzer.</p><span class=\"fl-display\">|s_\\alpha\\rangle_1=(e^{-i\\alpha}|R\\rangle+s e^{i\\alpha}|L\\rangle)/\\sqrt2</span><span class=\"fl-display\">|t_\\beta\\rangle_2=(e^{i\\beta}|R\\rangle+t e^{-i\\beta}|L\\rangle)/\\sqrt2</span><p><b>(b)</b> Use the conjugated coefficients in each bra. For <span class=\"fl-inline\">\\delta=\\alpha-\\beta</span> the joint amplitude is</p><span class=\"fl-display\">A_{st}=\\frac{e^{i\\delta}-st\\,e^{-i\\delta}}{2\\sqrt2}.</span><p>Thus <span class=\"fl-inline\">P_{++}=P_{--}=\\sin^2\\delta/2</span> and <span class=\"fl-inline\">P_{+-}=P_{-+}=\\cos^2\\delta/2</span>. The four numbers add to one.</p><p><b>(c)</b> Adding mutually exclusive ports yields <span class=\"fl-inline\">P_{\\rm same}=\\sin^2\\delta</span> and <span class=\"fl-inline\">P_{\\rm crossed}=\\cos^2\\delta</span>. Equal axes give crossed labels with certainty. A relative right angle interchanges the two totals.</p><p><b>(d)</b> Sum one row or column of the joint table. Either gives <span class=\"fl-inline\">(\\sin^2\\delta+\\cos^2\\delta)/2=1/2</span>. This agrees with <span class=\"fl-inline\">\\rho_1=\\rho_2=I/2</span>, independent of either setting. The angle dependence is accessible only by comparing records.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Defines both output signs. Normalizes the first analyzer. Uses reversed phases for the second.</li><li><b>Part (b), 3 points.</b> Calculates the signed projection amplitude. Gives each same-label probability. Gives each crossed probability.</li><li><b>Part (c), 3 points.</b> Sums both same-label outcomes. Sums both crossed outcomes. Checks the equal-angle limit.</li><li><b>Part (d), 3 points.</b> Sums over the unobserved partner. Gets one-half in every local port. Explains the absence of remote control of single counts.</li></ul><h4>Alternative approach</h4><p>Rotate the common laboratory axes to set <span class=\"fl-inline\">\\beta=0</span>, use <span class=\"fl-inline\">\\delta</span> for the first analyzer angle and calculate all four projections there.</p><h4>Common errors</h4><p>Omitting conjugation on one bra can turn the angle difference into a sum. Confusing one joint port with two combined ports gives a factor-of-two error.</p>"
 },
 "FRQ-08": {
  "page": 27,
  "why": "<p><b>(a)</b> Take <span class=\"fl-inline\">z</span> along one outgoing photon in the rest frame. Opposite helicities would give <span class=\"fl-inline\">|M|=2</span>, impossible for <span class=\"fl-inline\">J=1</span>. Equal helicities require <span class=\"fl-inline\">M=0</span>. A half-turn about a transverse axis interchanges the two photon directions and multiplies the initial <span class=\"fl-inline\">|1,0\\rangle</span> by <span class=\"fl-inline\">d^1_{00}(\\pi)=-1</span>.</p><p><b>(b)</b> The two equal-helicity photons return to the same unordered pair under that half-turn. Their rotation phases cancel, and Bose exchange gives a plus sign. Rotational invariance then demands</p><span class=\"fl-display\">A=(-1)(+1)A,\\qquad A=0.</span><p>No helicity pair is left for two real photons.</p><p><b>(c)</b> In vacuum a single photon cannot conserve the rest-frame momentum. Three photons can share zero vector momentum without being a back-to-back pair, and a state with the required symmetry exists. This is the leading annihilation channel.</p><p><b>(d)</b> Look for three coincident photons with a continuous sharing of energy, a total energy equal to the initial rest energy and momenta that close. A singlet at rest gives two opposite photons with equal energy. The longer vacuum lifetime of the triplet provides another check.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Excludes <span class=\"fl-inline\">|M|=2</span>. Identifies the remaining zero-projection channel. Obtains the half-turn sign.</li><li><b>Part (b), 3 points.</b> Accounts for the photon phases. Uses symmetric exchange. Infers a vanishing amplitude.</li><li><b>Part (c), 3 points.</b> Excludes a single photon. Identifies three photons. Explains why the two-body restriction no longer applies.</li><li><b>Part (d), 3 points.</b> Specifies threefold coincidences. Distinguishes continuous sharing from the two-body lines. Gives a momentum or lifetime cross-check.</li></ul><h4>Alternative approach</h4><p>For ground-state positronium use charge conjugation <span class=\"fl-inline\">C=(-1)^{L+S}=-1</span>. A two-photon state is even, whereas a three-photon state is odd.</p><h4>Common errors</h4><p>The half-turn sign applies to the remaining <span class=\"fl-inline\">M=0</span> triplet component. Using the same sign for every spin-one state skips the projection argument.</p>"
 },
 "FRQ-09": {
  "page": 28,
  "why": "<p><b>(a)</b> Require <span class=\"fl-inline\">|m|,|m'|\\le j</span> in unit-spaced magnetic lists. Define <span class=\"fl-inline\">N_q=\\sqrt{(j+q)!(j-q)!}</span>. The numerator has factor <span class=\"fl-inline\">N_mN_{m'}</span> and the denominator has</p><span class=\"fl-display\">D_t=(j+m-t)!\\,t!\\,(m'-m+t)!\\,(j-m'-t)!.</span><p>Each factorial argument must be a nonnegative integer. Thus <span class=\"fl-inline\">\\max(0,m-m')\\le t\\le\\min(j+m,j-m')</span>, endpoints included.</p><p><b>(b)</b> Set <span class=\"fl-inline\">c=\\cos(\\theta/2)</span> and <span class=\"fl-inline\">s=\\sin(\\theta/2)</span>. Each up-to-down flip supplies a minus sign, giving</p><span class=\"fl-display\">d^j_{m'm}=N_mN_{m'}\\sum_t\\frac{(-1)^t c^{2j+m-m'-2t}s^{m'-m+2t}}{D_t}.</span><p>The powers add to <span class=\"fl-inline\">2j</span>. For <span class=\"fl-inline\">j=m=1/2</span> and <span class=\"fl-inline\">m'=-1/2</span> only <span class=\"fl-inline\">t=1</span> occurs, giving <span class=\"fl-inline\">-s</span>.</p><p><b>(c)</b> At zero angle no flips survive, so <span class=\"fl-inline\">t=0</span> and <span class=\"fl-inline\">m'=m</span>. The remaining factorials cancel. Test <span class=\"fl-inline\">\\sum_{m'}|d^j_{m'm}|^2=1</span> for every column and use the spin-half off-diagonal entry to test signs. For large <span class=\"fl-inline\">j</span>, recurrences can avoid the loss of precision from cancellation of large terms.</p><p><b>(d)</b> At <span class=\"fl-inline\">m=m'=0</span> one obtains the binomial expansion</p><span class=\"fl-display\">d^j_{00}=\\sum_{t=0}^j(-1)^t\\binom jt^2 c^{2(j-t)}s^{2t}.</span><p>With <span class=\"fl-inline\">c^2=(1+x)/2</span> and <span class=\"fl-inline\">-s^2=(x-1)/2</span> this is <span class=\"fl-inline\">P_j(x)</span> for <span class=\"fl-inline\">x=\\cos\\theta</span>. For <span class=\"fl-inline\">j=1</span> it gives <span class=\"fl-inline\">c^2-s^2=x</span>.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Defines the numerator factorials. Gives all four denominator arguments. Intersects the four bounds with integer indices.</li><li><b>Part (b), 3 points.</b> Tracks the signed flip count. Gives the cosine exponent. Gives the sine exponent.</li><li><b>Part (c), 3 points.</b> Gets the identity. Checks column norms. Tests a convention-sensitive entry.</li><li><b>Part (d), 3 points.</b> Restricts to integer <span class=\"fl-inline\">j</span>. Reduces the factorial ratio to binomial coefficients. Identifies the Legendre polynomial and argument.</li></ul><h4>Alternative approach</h4><p>Derive the zero-to-zero expansion by applying the product rule to Rodrigues' formula for <span class=\"fl-inline\">P_j</span> with <span class=\"fl-inline\">(x^2-1)^j=(x-1)^j(x+1)^j</span>.</p><h4>Common errors</h4><p>The factorial of zero is one, so equality at a bound contributes. Column norms alone cannot reveal all sign mistakes.</p>"
 },
 "FRQ-10": {
  "page": 29,
  "why": "<p><b>(a)</b> The daughter has no spin and the photon has two transverse helicities. Write <span class=\"fl-inline\">A_\\lambda=a_\\lambda d^2_{\\lambda,0}</span>, with <span class=\"fl-inline\">|a_+|=|a_-|=a</span> for a pure multipole. In the chapter's rotation convention,</p><span class=\"fl-display\">d^2_{\\pm1,0}=\\pm\\sqrt{3/2}\\sin\\theta\\cos\\theta.</span><p>There is no helicity-zero photon channel.</p><p><b>(b)</b> Polarization is unobserved, so add squared magnitudes. Using <span class=\"fl-inline\">x=\\cos\\theta</span> and <span class=\"fl-inline\">P'_2(x)=3x</span> gives the same result.</p><span class=\"fl-display\">I_\\gamma=3a^2(1-x^2)x^2.</span><p><b>(c)</b> The transverse factor vanishes at <span class=\"fl-inline\">\\theta=0,\\pi</span>. The derivative of <span class=\"fl-inline\">P_2</span> vanishes at <span class=\"fl-inline\">\\pi/2</span>. At <span class=\"fl-inline\">x^2=1/3</span> the actual intensity is <span class=\"fl-inline\">2a^2/3</span>, even though <span class=\"fl-inline\">P_2</span> itself is zero.</p><p><b>(d)</b> Incomplete alignment adds populations with other <span class=\"fl-inline\">m</span> values. Finite detector aperture averages neighboring directions into a nominal node. Both can fill zeros, so compare the data with a population-weighted pattern integrated over the aperture. For a spin-zero daughter angular momentum fixes the radiation order to two.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Selects the two allowed projections. Gives their rotation factors in a consistent convention. Separates any reduced helicity phases.</li><li><b>Part (b), 3 points.</b> Adds both probabilities. Obtains the transverse factor. Obtains the squared cosine dependence.</li><li><b>Part (c), 3 points.</b> Identifies both polar nodes. Finds the equatorial node. Distinguishes the derivative from the polynomial.</li><li><b>Part (d), 3 points.</b> Describes imperfect alignment. Describes angular averaging. Predicts how the ideal zeros can fill.</li></ul><h4>Alternative approach</h4><p>Substitute <span class=\"fl-inline\">j=2</span> in the associated Legendre formula and retain both helicities. The overall scale can be fixed by the measured total.</p><h4>Common errors</h4><p>Squaring <span class=\"fl-inline\">d^2_{00}</span> would predict light on the axis and zeros at the roots of <span class=\"fl-inline\">P_2</span>. Neither is compatible with the transverse projection.</p>"
 },
 "FRQ-11": {
  "page": 30,
  "why": "<p><b>(a)</b> Set <span class=\"fl-inline\">x=\\cos\\theta</span>. For the quoted functions <span class=\"fl-inline\">I_j</span>, the angular integral is <span class=\"fl-inline\">8\\pi/(2j+1)</span>, so divide by this to get <span class=\"fl-inline\">p_j</span> per unit solid angle. Predict a raw bin count using efficiency <span class=\"fl-inline\">\\epsilon</span>, exposure scale <span class=\"fl-inline\">C</span> and background <span class=\"fl-inline\">B_i</span>.</p><span class=\"fl-display\">\\mu_i=B_i+C\\int_{\\Omega_i}\\epsilon(\\Omega)p_j(\\Omega)\\,d\\Omega.</span><p>For corrected counts, apply the same correction to the model or compare directly in corrected space with the corresponding uncertainties. Use the same bins and one fitted scale per hypothesis. Do not divide by efficiency twice.</p><p><b>(b)</b> All candidates vanish at the poles. At <span class=\"fl-inline\">j=1</span> the derivative is constant and the maximum is equatorial. At <span class=\"fl-inline\">j=2</span> the derivative vanishes at the equator, splitting the pattern into two lobes. Compare their integrated counts after accounting for resolution and background.</p><p>For a graph against <span class=\"fl-inline\">x</span>, integrate over azimuth. The density per unit <span class=\"fl-inline\">x</span> is <span class=\"fl-inline\">f_j(x)=2\\pi p_j(\\theta)</span>. Substituting <span class=\"fl-inline\">P'_1=1</span> and <span class=\"fl-inline\">P'_2=3x</span> gives</p><span class=\"fl-display\">f_1(x)=\\frac34(1-x^2),</span><span class=\"fl-display\">f_2(x)=\\frac{15}{4}x^2(1-x^2).</span><p>The quadrupole peaks at <span class=\"fl-inline\">x=\\pm1/\\sqrt2</span>. Away from the poles the ratio <span class=\"fl-inline\">f_2/f_1=5x^2</span> locates the directions where equally bright sources give the same count density.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-3-18-11.svg\" width=\"720\" height=\"500\" alt=\"The dipole distribution peaks at the equator. The quadrupole distribution has a dark equator between two equal peaks. Both vanish at the poles.\"></button><figcaption>Each curve has unit area in <span class=\"fl-inline\">x=\\cos\\theta</span>. The white dots mark the two interior crossings at <span class=\"fl-inline\">x=\\pm1/\\sqrt5</span>.</figcaption></figure><p><b>(c)</b> The helicity sum removes the relative phase between <span class=\"fl-inline\">A_+</span> and <span class=\"fl-inline\">A_-</span>. Limited coverage or a mixture of initial projections can hide the nodes. If the daughter allows several radiation orders, interference within one helicity can also mimic another shape.</p><p><b>(d)</b> Analyze the two coherent combinations <span class=\"fl-inline\">(A_+\\pm A_-)/\\sqrt2</span>. Their rate difference is <span class=\"fl-inline\">2\\,\\mathrm{Re}(A_+^*A_-)</span>. A second analyzer setting with relative phase <span class=\"fl-inline\">\\pi/2</span> probes the imaginary part, giving constraints absent from the total rate.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Normalizes with solid angle. Treats finite acceptance consistently with the supplied corrections. Fits a common scale across bins for each hypothesis.</li><li><b>Part (b), 3 points.</b> Locates the shared polar zeros. Contrasts two specific derivative patterns. Compares resolved lobe areas.</li><li><b>Part (c), 3 points.</b> Identifies lost phase information. Gives a source of ambiguous shapes. States the limitation on spin inference.</li><li><b>Part (d), 3 points.</b> Selects superpositions of helicities. Derives an interference observable. Adds an independent analyzer setting.</li></ul><h4>Alternative approach</h4><p>Fit relative bin fractions with the total count conditioned on, propagating the correlations introduced by normalization.</p><h4>Common errors</h4><p>Counting dark bins alone ignores finite exposure and backgrounds. Separating the two circular intensities alone cannot recover their relative phase.</p>"
 },
 "FRQ-12": {
  "page": 31,
  "why": "<p><b>(a)</b> The extremes are <span class=\"fl-inline\">j_a+j_b=3</span> and <span class=\"fl-inline\">|j_a-j_b|=1</span>. Unit steps therefore give <span class=\"fl-inline\">J=3,2,1</span>. The smaller spin cannot cancel the larger spin completely.</p><p><b>(b)</b> Count both endpoints. There are <span class=\"fl-inline\">3-1+1=3</span> multiplets, one for each allowed total. This equals <span class=\"fl-inline\">2\\min(j_a,j_b)+1</span>.</p><p><b>(c)</b> Each <span class=\"fl-inline\">J</span> contributes <span class=\"fl-inline\">2J+1</span> projections. The coupled and product dimensions agree.</p><span class=\"fl-display\">7+5+3=15=(2\\cdot2+1)(2\\cdot1+1).</span><p><b>(d)</b> Only one pair reaches <span class=\"fl-inline\">M=3</span>, fixing the normalized stretched ket up to a phase.</p><span class=\"fl-display\">|3,3\\rangle=|2,2\\rangle_a|1,1\\rangle_b.</span><p>Lowering it generates seven states. Orthogonal highest-weight seeds at <span class=\"fl-inline\">M=2</span> and <span class=\"fl-inline\">M=1</span> generate the other two multiplets.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Calculates the maximum. Calculates the minimum. Lists all unit-spaced totals.</li><li><b>Part (b), 3 points.</b> Counts the endpoints. Gives three multiplets. Distinguishes totals from projections.</li><li><b>Part (c), 3 points.</b> Counts each sector. Adds the dimensions. Compares with the product count.</li><li><b>Part (d), 3 points.</b> Reaches the maximum projection. Writes both product factors. Explains uniqueness up to phase.</li></ul><h4>Alternative approach</h4><p>Tabulate the multiplicities at <span class=\"fl-inline\">M=3,2,1,0</span> as <span class=\"fl-inline\">1,2,3,3</span>. Their successive increases count the new multiplets.</p><h4>Common errors</h4><p>Counting only the seven states of the stretched sector misses eight independent vectors. A product with <span class=\"fl-inline\">M=0</span> need not be a singlet.</p>"
 },
 "FRQ-13": {
  "page": 32,
  "why": "<p><b>(a)</b> The only <span class=\"fl-inline\">M=1</span> product is the stretched <span class=\"fl-inline\">J=1</span> state. Lower either factor and divide the sum by <span class=\"fl-inline\">\\sqrt2\\hbar</span> to obtain its neighbor. One further lowering reaches the other stretched product.</p><span class=\"fl-display\">|1,1\\rangle=|{+}{+}\\rangle,\\quad |1,-1\\rangle=|{-}{-}\\rangle</span><span class=\"fl-display\">|1,0\\rangle=(|{+}{-}\\rangle+|{-}{+}\\rangle)/\\sqrt2</span><p><b>(b)</b> The remaining normalized <span class=\"fl-inline\">M=0</span> vector must be orthogonal to the sum. Raising the difference gives two equal terms with opposite signs, so it has no <span class=\"fl-inline\">M=1</span> partner.</p><span class=\"fl-display\">|0,0\\rangle=(|{+}{-}\\rangle-|{-}{+}\\rangle)/\\sqrt2</span><p><b>(c)</b> The middle overlap is <span class=\"fl-inline\">(1-1)/2=0</span>. Each middle norm squared is <span class=\"fl-inline\">(1+1)/2=1</span>. Distinct <span class=\"fl-inline\">M</span> values are already orthogonal. The resulting four states span the <span class=\"fl-inline\">2\\times2</span> space.</p><p><b>(d)</b> Exchange swaps the two middle products. All triplet kets are symmetric and the singlet is antisymmetric. With no further internal factors, identical fermions pair a symmetric orbital with the singlet and an antisymmetric orbital with a triplet. Distinguishable subsystems need no exchange restriction.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identifies both stretched products. Adds the two lowering routes. Normalizes the middle triplet.</li><li><b>Part (b), 3 points.</b> Forms the difference. Normalizes it. Identifies why it is a singlet.</li><li><b>Part (c), 3 points.</b> Evaluates the nontrivial overlap. Checks both norms. Accounts for all four states.</li><li><b>Part (d), 3 points.</b> Determines both spin exchange signs. Pairs symmetric space with the singlet. Pairs antisymmetric space with the triplet.</li></ul><h4>Alternative approach</h4><p>Diagonalize <span class=\"fl-inline\">\\mathbf J^2</span> on the two zero-projection products. In units of <span class=\"fl-inline\">\\hbar^2</span> the block has every entry equal to one, giving eigenvalues two and zero.</p><h4>Common errors</h4><p>The opposite-spin product by itself is neither exchange symmetric nor an eigenstate of total spin. It has components in both sectors.</p>"
 },
 "FRQ-14": {
  "page": 32,
  "why": "<p><b>(a)</b> The triangle range extends from <span class=\"fl-inline\">|1-1/2|=1/2</span> to <span class=\"fl-inline\">1+1/2=3/2</span>. The two totals differ by one.</p><p><b>(b)</b> Write <span class=\"fl-inline\">|m_a,\\pm\\rangle</span> for products with <span class=\"fl-inline\">m_b=\\pm1/2</span>. The unique top state is <span class=\"fl-inline\">|1,+\\rangle</span>. Applying <span class=\"fl-inline\">J_-</span> produces weights <span class=\"fl-inline\">\\sqrt2\\hbar,\\hbar</span>. Dividing by <span class=\"fl-inline\">\\sqrt3\\hbar</span> and continuing down the ladder gives</p><span class=\"fl-display\">|\\tfrac32,\\tfrac12\\rangle=\\frac{\\sqrt2|0,+\\rangle+|1,-\\rangle}{\\sqrt3},</span><span class=\"fl-display\">|\\tfrac32,-\\tfrac12\\rangle=\\frac{\\sqrt2|0,-\\rangle+|-1,+\\rangle}{\\sqrt3}.</span><p>The bottom state is <span class=\"fl-inline\">|-1,-\\rangle</span>.</p><p><b>(c)</b> Swap the two positive weights and change one sign. One consistent choice is</p><span class=\"fl-display\">|\\tfrac12,\\tfrac12\\rangle=\\frac{|0,+\\rangle-\\sqrt2|1,-\\rangle}{\\sqrt3}.</span><p>Its overlap with the quartet is zero. Raising gives <span class=\"fl-inline\">(\\sqrt2-\\sqrt2)\\hbar|1,+\\rangle/\\sqrt3=0</span>, so it starts the doublet. Lowering once gives <span class=\"fl-inline\">(\\sqrt2|-1,+\\rangle-|0,-\\rangle)/\\sqrt3</span>.</p><p><b>(d)</b> The quartet and doublet have <span class=\"fl-inline\">4+2=6</span> independent states, matching the <span class=\"fl-inline\">3\\cdot2</span> product dimension.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Finds the minimum. Finds the maximum. Uses unit spacing.</li><li><b>Part (b), 3 points.</b> Starts from the stretched product. Obtains the normalized lowering weights. Completes the four projections.</li><li><b>Part (c), 3 points.</b> Finds the orthogonal combination. Normalizes it. Checks that raising annihilates the doublet seed.</li><li><b>Part (d), 3 points.</b> Counts the quartet. Counts the doublet. Compares with the product dimension.</li></ul><h4>Alternative approach</h4><p>Diagonalize the two-dimensional block of <span class=\"fl-inline\">\\mathbf J_a\\cdot\\mathbf J_b</span> at <span class=\"fl-inline\">M=1/2</span>. Its eigenvalues in units of <span class=\"fl-inline\">\\hbar^2</span> are <span class=\"fl-inline\">1/2</span> and <span class=\"fl-inline\">-1</span>.</p><h4>Common errors</h4><p>The two probabilities are <span class=\"fl-inline\">2/3</span> and <span class=\"fl-inline\">1/3</span>. Inserting those numbers as amplitudes spoils normalization and the raising test.</p>"
 },
 "FRQ-15": {
  "page": 33,
  "why": "<p><b>(a)</b> Define <span class=\"fl-inline\">C_{pM}=\\langle p|J,M\\rangle</span> for product ket <span class=\"fl-inline\">p</span>. If <span class=\"fl-inline\">|p\\rangle</span> acquires phase <span class=\"fl-inline\">e^{i\\alpha_p}</span> and the multiplet phase is <span class=\"fl-inline\">e^{i\\beta_J}</span>, then</p><span class=\"fl-display\">C'_{pM}=e^{i(\\beta_J-\\alpha_p)}C_{pM}.</span><p>With standard positive ladder factors, all states of that coupled multiplet share the same arbitrary overall phase.</p><p><b>(b)</b> Magnitudes, allowed <span class=\"fl-inline\">J,M</span> and the identity <span class=\"fl-inline\">C^\\dagger C=I</span> for the full basis survive consistent rephasing. Operator matrices must also transform so every transition probability agrees.</p><p><b>(c)</b> With product labels fixed, test adjacent coupled states using</p><span class=\"fl-display\">J_-|J,M\\rangle=\\hbar\\sqrt{(J+M)(J-M+1)}|J,M-1\\rangle.</span><p>Flipping only one of those states reverses the ladder matrix element. This requires a changed ladder convention or a correction in the table.</p><p><b>(d)</b> Compare coherent routes to a common output. Replacing a physical amplitude <span class=\"fl-inline\">B</span> by <span class=\"fl-inline\">-B</span> relative to <span class=\"fl-inline\">A</span> changes the rate by a signed cross term, with <span class=\"fl-inline\">|A+B|^2-|A-B|^2=4\\,\\mathrm{Re}(A^*B)</span>. A common change of basis leaves both rates invariant.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Defines which basis supplies each index. Conjugates the product phase. Identifies the shared multiplet phase.</li><li><b>Part (b), 3 points.</b> Preserves squared magnitudes. Preserves normalization and orthogonality. Transforms operator matrix elements as well.</li><li><b>Part (c), 3 points.</b> Applies the total lowering operator. Gives the ladder magnitude. Detects an inconsistent isolated sign.</li><li><b>Part (d), 3 points.</b> Requires overlapping final outcomes. Identifies a measurable relative phase. Separates a physical phase change from rephasing basis vectors.</li></ul><h4>Alternative approach</h4><p>Follow one product rephasing through <span class=\"fl-inline\">\\langle f|p\\rangle\\langle p|i\\rangle</span>. The two factors acquire reciprocal phases.</p><h4>Common errors</h4><p>A sign difference in one printed entry alone cannot establish a contradiction. Compare the whole basis and the ladder matrices in the same convention.</p>"
 },
 "FRQ-16": {
  "page": 34,
  "why": "<p><b>(a)</b> The symmetric spin-two representation uses <span class=\"fl-inline\">2j=4</span> spinors. Their up and down counts satisfy <span class=\"fl-inline\">r+s=4</span> and <span class=\"fl-inline\">(r-s)/2=0</span>, giving <span class=\"fl-inline\">r=s=2</span>.</p><p><b>(b)</b> Choose the two up slots. Swapping the two ups or the two downs gives no new product, so there are <span class=\"fl-inline\">\\binom42=4!/(2!2!)=6</span> distinct placements.</p><p><b>(c)</b> Let <span class=\"fl-inline\">|ij\\rangle</span> denote the product with ups at positions <span class=\"fl-inline\">i,j</span> and downs elsewhere. Then</p><span class=\"fl-display\">|2,0\\rangle=\\frac1{\\sqrt6}\\sum_{1\\le i&lt;j\\le4}|ij\\rangle.</span><p>Any two different strings differ in at least one orthogonal factor. The unscaled sum has squared norm six. Every permutation just rearranges its terms.</p><p><b>(d)</b> Up counts zero through four give five normalized symmetric kets with projections <span class=\"fl-inline\">-2</span> through <span class=\"fl-inline\">2</span>. Rotation acts on these kets as spin two. The spinors serve to construct this representation and imply no particular internal composition.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Finds the number of factors. Uses the signed projection. Solves for both populations.</li><li><b>Part (b), 3 points.</b> Chooses the up slots. Removes duplicate permutations. Finds six distinct strings.</li><li><b>Part (c), 3 points.</b> Includes each placement once. Uses product orthogonality for normalization. Shows exchange symmetry of the full sum.</li><li><b>Part (d), 3 points.</b> Counts five symmetric states. Identifies the spin-two representation. Distinguishes formal factors from detectable constituents.</li></ul><h4>Alternative approach</h4><p>Lower the all-up state twice. Each unordered pair of flipped slots appears in both orders with the same coefficient, recovering the equal sum.</p><h4>Common errors</h4><p>Six is the number of product placements at one projection. Their symmetric sum supplies a single basis vector in the five-dimensional multiplet.</p>"
 },
 "FRQ-17": {
  "page": 35,
  "why": "<p><b>(a)</b> Put <span class=\"fl-inline\">c=\\cos(\\theta/2)</span> and <span class=\"fl-inline\">s=\\sin(\\theta/2)</span>. For a change of axes the single factors transform as</p><span class=\"fl-display\">|+\\rangle\\mapsto c|+\\rangle-s|-\\rangle,</span><span class=\"fl-display\">|-\\rangle\\mapsto s|+\\rangle+c|-\\rangle.</span><p>Apply the same matrix independently to all <span class=\"fl-inline\">2j</span> slots.</p><p><b>(b)</b> Start with <span class=\"fl-inline\">r=j+m</span> ups and <span class=\"fl-inline\">q=j-m</span> downs. If <span class=\"fl-inline\">t</span> ups and <span class=\"fl-inline\">u</span> downs flip, the new up count is <span class=\"fl-inline\">r-t+u=j+m'</span>. Hence <span class=\"fl-inline\">u=m'-m+t</span>. The amplitude for any one such route is <span class=\"fl-inline\">(-1)^t c^{2j-t-u}s^{t+u}</span>.</p><p><b>(c)</b> Write <span class=\"fl-inline\">N_m=\\binom{2j}{j+m}</span> here for the number of initial strings. Each initial string has <span class=\"fl-inline\">\\binom rt\\binom qu</span> choices. Multiplying by <span class=\"fl-inline\">N_m</span> and dividing by both symmetric-state square roots yields</p><span class=\"fl-display\">d^j_{m'm}=\\sqrt{\\frac{N_m}{N_{m'}}}</span><span class=\"fl-display\">{}\\times\\sum_t\\binom rt\\binom qu(-1)^t c^{2j-t-u}s^{t+u}.</span><p>Expanding the binomials gives the factorial formula. Only <span class=\"fl-inline\">0\\le t\\le r</span> and <span class=\"fl-inline\">0\\le u\\le q</span> enter the coherent sum.</p><p><b>(d)</b> For two initial ups the rotated product has two identical cross terms. Projecting onto the symmetric spin-one basis gives <span class=\"fl-inline\">(c^2,-\\sqrt2cs,s^2)</span>. Its entries are <span class=\"fl-inline\">(1+\\cos\\theta)/2</span>, <span class=\"fl-inline\">-\\sin\\theta/\\sqrt2</span> and <span class=\"fl-inline\">(1-\\cos\\theta)/2</span>, and the squared norm is <span class=\"fl-inline\">(c^2+s^2)^2=1</span>.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> States the half angles. Uses the two signed spinor transformations. Rotates all slots identically.</li><li><b>Part (b), 3 points.</b> Counts both kinds of flips. Enforces the required final projection. Tracks the sign and half-angle powers.</li><li><b>Part (c), 3 points.</b> Counts the routes from one string. Includes both state normalizations. Restricts the sum to valid flip counts.</li><li><b>Part (d), 3 points.</b> Combines the two cross terms. Obtains the signed spin-one column. Checks normalization.</li></ul><h4>Alternative approach</h4><p>Expand the two binomials for the initially up and down populations, then extract the coefficient of the power corresponding to <span class=\"fl-inline\">j+m'</span> final ups.</p><h4>Common errors</h4><p>The number of strings and the factorial normalization used in the rotation table are different quantities. Reversing the initial and final string ratio misweights the middle spin-one amplitude.</p>"
 },
 "FRQ-18": {
  "page": 36,
  "why": "<p><b>(a)</b> Denote <span class=\"fl-inline\">|R,\\uparrow\\rangle</span> by <span class=\"fl-inline\">|a\\rangle</span> and <span class=\"fl-inline\">|L,\\downarrow\\rangle</span> by <span class=\"fl-inline\">|b\\rangle</span>. Momentum reverses while axial spin remains unchanged. The local helicity flips, giving <span class=\"fl-inline\">\\mathcal P|a\\rangle=\\eta|b\\rangle</span> with <span class=\"fl-inline\">|\\eta|=1</span>.</p><p><b>(b)</b> Choose the phase explicitly in the partner term. The two orthogonal normalized combinations are</p><span class=\"fl-display\">|\\pm\\rangle=(|a\\rangle\\pm\\eta|b\\rangle)/\\sqrt2.</span><p>Their parity eigenvalues are <span class=\"fl-inline\">+1</span> and <span class=\"fl-inline\">-1</span> respectively.</p><p><b>(c)</b> The identity <span class=\"fl-inline\">\\mathcal P^2=I</span> requires <span class=\"fl-inline\">\\mathcal P|b\\rangle=\\eta^*|a\\rangle</span>. Acting twice multiplies each ket by <span class=\"fl-inline\">\\eta^*\\eta=1</span>. Acting once on either combination above now verifies its sign.</p><p><b>(d)</b> For a parity-conserving transition the initial material parity equals the product of the daughter parity and the full radiation parity. An E1 multipole is odd, so <span class=\"fl-inline\">\\pi_f=-\\pi_i</span>. An M1 multipole is even, so <span class=\"fl-inline\">\\pi_f=\\pi_i</span>.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Reverses the momentum. Keeps axial spin fixed. Gives the opposite helicity with a possible phase.</li><li><b>Part (b), 3 points.</b> Retains the relative phase. Normalizes the orthogonal modes. Identifies both eigenvalues.</li><li><b>Part (c), 3 points.</b> Finds the inverse phase. Checks the second inversion. Verifies the eigenket signs.</li><li><b>Part (d), 3 points.</b> Relates all three parities. Gives the E1 rule. Gives the M1 rule.</li></ul><h4>Alternative approach</h4><p>Redefine the second ket to absorb <span class=\"fl-inline\">\\eta</span>, making inversion a simple two-by-two exchange matrix.</p><h4>Common errors</h4><p>A directional helicity ket has no parity eigenvalue by itself. If the two exchange phases are taken equal, their square must be one.</p>"
 },
 "FRQ-19": {
  "page": 37,
  "why": "<p><b>(a)</b> A parity eigenvector must be mapped back onto its own ray. The upward and downward momentum modes are orthogonal, so for the upward ket <span class=\"fl-inline\">|u\\rangle</span> the overlap <span class=\"fl-inline\">\\langle u|\\mathcal P|u\\rangle</span> is zero. An even eigenket would give one.</p><p><b>(b)</b> The omitted mode is <span class=\"fl-inline\">|d\\rangle=\\mathcal P|u\\rangle</span>. It has the opposite momentum and the opposite helicity relative to that momentum. Its spin projection on the fixed laboratory axis is unchanged.</p><p><b>(c)</b> In this phase choice <span class=\"fl-inline\">\\mathcal P|d\\rangle=|u\\rangle</span>. The parity basis is <span class=\"fl-inline\">|\\pm\\rangle=(|u\\rangle\\pm|d\\rangle)/\\sqrt2</span>. Inverting the basis transformation shows that a directional detector couples to both sectors.</p><span class=\"fl-display\">|u\\rangle=(|+\\rangle+|-\\rangle)/\\sqrt2.</span><p><b>(d)</b> The upward probability for either normalized parity eigenstate is <span class=\"fl-inline\">1/2</span>. A one-sided detector therefore cannot determine its sign. Compare inversion-related preparations and outputs with calibrated acceptances to test a symmetry, or coherently recombine the modes to measure their relative sign.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> States the eigenvector condition. Uses orthogonal momenta. Contradicts the proposed positive eigenvalue.</li><li><b>Part (b), 3 points.</b> Reverses propagation. Flips helicity. Preserves the laboratory spin projection.</li><li><b>Part (c), 3 points.</b> Closes the pair under inversion. Forms normalized eigenvectors. Expands the original mode in the new basis.</li><li><b>Part (d), 3 points.</b> Computes equal one-sided probabilities. Explains what the detector misses. Specifies a meaningful symmetry or interference test.</li></ul><h4>Alternative approach</h4><p>The projector <span class=\"fl-inline\">|u\\rangle\\langle u|</span> transforms into <span class=\"fl-inline\">|d\\rangle\\langle d|</span>. An instrument that resolves just the first mode does not measure parity.</p><h4>Common errors</h4><p>Unequal raw counts at different acceptances need no violation of parity. Even equal counts do not distinguish an even superposition from an odd one.</p>"
 },
 "FRQ-20": {
  "page": 38,
  "why": "<p><b>(a)</b> Fix the preparation axis and use the chapter's passive rotation to express the initial <span class=\"fl-inline\">|j,m\\rangle</span> along the photon direction. Take daughter and radiation projections on that common axis. Label the daughter by <span class=\"fl-inline\">j_f,m_f</span>, the photon by helicity <span class=\"fl-inline\">\\lambda=\\pm1</span> and the radiation multipole order by <span class=\"fl-inline\">L</span>.</p><p><b>(b)</b> In the reference plane put <span class=\"fl-inline\">\\mu=m_f+\\lambda</span>. For each permitted order combine the initial overlap with the coupling coefficient and a reduced helicity amplitude <span class=\"fl-inline\">h_{L\\lambda}</span>.</p><span class=\"fl-display\">A_{m_f\\lambda}=d^j_{\\mu m}(\\theta)</span><span class=\"fl-display\">{}\\times\\sum_L h_{L\\lambda}\\langle j_f m_f,L\\lambda|j\\mu\\rangle.</span><p>Include the corresponding azimuthal rotation for other planes. Only contributions to the same complete output interfere.</p><p><b>(c)</b> Let <span class=\"fl-inline\">u_\\lambda</span> be the analyzer ket components. Project the photon first. For an unresolved daughter spin the selected intensity is</p><span class=\"fl-display\">I_u=\\sum_{m_f}\\left|\\sum_\\lambda u_\\lambda^*A_{m_f\\lambda}\\right|^2.</span><p>Sum both orthogonal analyzer outputs for an unpolarized detector. Integrate against the efficiency and solid angle of each detector bin to predict counts.</p><p><b>(d)</b> Check rotation column norms, coupled and product dimensions, allowed parities and any exchange constraints. Rephase the basis consistently and verify unchanged counts. For <span class=\"fl-inline\">j_f=0</span>, <span class=\"fl-inline\">j=m=L=1</span> and equal reduced magnitudes, recover the even <span class=\"fl-inline\">1+\\cos^2\\theta</span> shape and equal totals at both poles.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Fixes axes and rotation convention. Labels the daughter and photon. Distinguishes radiation order from helicity.</li><li><b>Part (b), 3 points.</b> Enforces projection addition. Includes rotation and coupling factors. Adds allowed multipoles coherently.</li><li><b>Part (c), 3 points.</b> Projects onto the chosen analyzer. Adds probabilities over orthogonal records. Folds the prediction through acceptance.</li><li><b>Part (d), 3 points.</b> Checks normalization and dimensions. Checks symmetry and phase invariance. Recovers an explicit low-spin angular limit.</li></ul><h4>Alternative approach</h4><p>Start with the spin density matrix, rotate it into the photon frame, then trace the final density matrix against the analyzer projector and identity on the unresolved daughter.</p><h4>Common errors</h4><p>Summing daughter amplitudes across orthogonal spin states produces false interference. Treating analyzer components as separate records erases genuine phase dependence.</p>"
 }
});
