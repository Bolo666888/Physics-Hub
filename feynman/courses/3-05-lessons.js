Feynman.add('3-05', 'lessons', [
 {
  "id": "1",
  "title": "Filtering atoms with a Stern-Gerlach apparatus",
  "page": 3,
  "groups": [
   {
    "body": "<p>How can a nonuniform magnetic field separate a beam of spin-one atoms into three discrete components and prepare a chosen spin state?</p>"
   },
   {
    "body": "<p>Consider neutral atoms with total angular momentum <span class=\"fl-inline\">j=1</span> and magnetic moment <span class=\"fl-inline\">\\boldsymbol\\mu=\\gamma\\mathbf S</span>. Take the analyzer axis to be <span class=\"fl-inline\">\\hat{\\mathbf n}</span>. The spin projection <span class=\"fl-inline\">S_S=\\mathbf S\\cdot\\hat{\\mathbf n}</span> has three eigenvalues <span class=\"fl-inline\">m\\hbar</span> with <span class=\"fl-inline\">m=+1,0,-1</span>. An ideal analyzer separates these components in space. A filter transmits a chosen component and blocks the rest.</p><span class=\"fl-display\">S_S|mS\\rangle =m\\hbar |mS\\rangle ,\\quad m=+1,0,-1,\\quad P(+S\\mid+S)=P(0S\\mid0S)=P(-S\\mid-S)=1</span>",
    "heading": "Apparatus, states, and notation"
   },
   {
    "body": "<p>The magnetic interaction energy is <span class=\"fl-inline\">-\\boldsymbol\\mu\\cdot\\mathbf B</span>. Suppose the atom follows a field direction that stays nearly parallel to the analyzer axis and its projection is conserved. Write <span class=\"fl-inline\">z</span> for distance along that axis. In the linear Zeeman approximation,</p><span class=\"fl-display\">U_m(z)=-\\gamma m\\hbar B(z),</span><span class=\"fl-display\">F_z=-\\frac{dU_m}{dz}=\\gamma m\\hbar\\frac{dB}{dz}.</span><p>A uniform field can shift energies while producing no splitting force. In a gradient, the middle channel has zero first-order force and the outer two have opposite forces. Which one goes upward depends on the signs of <span class=\"fl-inline\">\\gamma</span> and the gradient.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The first magnet deflects the three components into separate paths. A longer reversed magnet bends them back toward the axis and the third magnet cancels the remaining transverse motion. In the ideal construction, common acceleration and deceleration stages let atoms start and finish at rest at specified points.</p><p>Place a mask where the paths are separate. Passing a single path prepares its spin eigenstate. With the mask removed, the device can restore the initial spin state if the three packets leave in the same motional mode, no path record persists and the phases are equal. Diffraction, unequal fields or other disturbances can spoil this result.</p>",
    "heading": "Splitting and bringing the paths back together"
   },
   {
    "body": "<p>Passing channel <span class=\"fl-inline\">m</span> applies the projector <span class=\"fl-inline\">\\Pi_m=|mS\\rangle\\langle mS|</span>. For an input <span class=\"fl-inline\">|\\psi\\rangle</span> its transmission probability is <span class=\"fl-inline\">\\|\\Pi_m|\\psi\\rangle\\|^2</span>. For a transmitted atom the normalized output is <span class=\"fl-inline\">|mS\\rangle</span> up to an overall phase. An identical second analyzer then returns the same projection with certainty.</p>",
    "heading": "Selecting one channel"
   },
   {
    "body": "<p>Every entry in the nine-element table for two identical orientations follows from <span class=\"fl-inline\">\\langle jS|mS\\rangle=\\delta_{jm}</span>. Passing different channels in succession gives zero. Passing the same channel twice repeats the selection, since <span class=\"fl-inline\">\\Pi_m^2=\\Pi_m</span>.</p><p>With all paths open and balanced, the amplitudes recombine through</p><span class=\"fl-display\">\\Pi_++\\Pi_0+\\Pi_-=I.</span><p>A phase shift in a single channel changes the corresponding coefficient, so the sum can differ from the identity even when every atom is transmitted. A later tilted analyzer can detect that change.</p>",
    "heading": "Comparing a second mask with an open device"
   },
   {
    "body": "<p>The apparatus performs both analysis and preparation. An incoming state determines three channel probabilities, while selection of one channel creates a new state with a definite projection along that analyzer axis. The central zero-deflection channel is a genuine spin-one outcome, not atoms that failed to interact.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Channel probabilities are nonnegative and sum to one. Repeating the same ideal filter immediately transmits the selected channel with probability one. Reversing the field gradient reverses spatial deflections but does not change the abstract projection eigenvalues. A spin-one-half beam would show two channels, not three.</p>",
    "heading": "Checks and limiting cases"
   },
   {
    "body": "<p>Real analyzers have finite gradients, transit-time effects, nonadiabatic transitions, velocity spread, overlapping spots, and state-dependent loss. The ideal filter assumes channels are resolved and selection does not mix them.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Spin one does not mean a classical arrow with only three allowed physical orientations. It means a three-dimensional quantum state space for projection along any chosen axis.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Stern-Gerlach filters prepare and analyze atomic spin, molecular rotation, polarized beams, magnetic resonance states, and three-level quantum systems.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-05T-05-19.webp\" alt=\"Stern Gerlach Split · +1 · 0 · -1 · a field gradient maps three spin-one projections to three separated beams\"></button><figcaption>A nonuniform magnetic field separates a spin-one beam into plus, zero, and minus projection channels.</figcaption></figure>",
    "heading": "Application"
   },
   {
    "body": "<p>A spin-one Stern–Gerlach analyzer separates a beam into three paths. In one run the <span class=\"fl-inline\">+,0,-</span> counters record 360, 240 and 120 atoms. Their efficiencies are 90, 60 and 30 percent, respectively. Estimate the fraction entering each path and the rate expected after selecting the zero path.</p><p>Divide each recorded count by its detection efficiency. Assuming negligible background and no other losses, the corrected numbers are</p><span class=\"fl-display\">(360/0.90,\\ 240/0.60,\\ 120/0.30)=(400,400,400).</span><p>The three input fractions are therefore all <span class=\"fl-inline\">1/3</span>. An ideal zero-path selector would transmit about 400 atoms in an equivalent run, even though the original zero counter registered only 240. Equal corrected populations along one axis still leave phase information undetermined.</p>",
    "heading": "Worked example - Inferring beam populations with unequal counters",
    "kind": "example"
   },
   {
    "body": "<p>Send the selected atoms through a second analyzer aligned with the first and use a zero counter of efficiency 80 percent. What count is expected? Does a missed click imply a spin change?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The selected state has zero projection along that axis with probability one. The expected detected number is <span class=\"fl-inline\">400(0.80)=320</span>. The remaining 80 atoms are missed on average by the imperfect counter. No change of spin is needed to explain them.</p>"
   },
   {
    "heading": "Worked example - Bringing three trajectories back to one exit",
    "kind": "example",
    "body": "<p>In a piecewise constant gradient model an outer beam experiences transverse acceleration <span class=\"fl-inline\">a</span> for time <span class=\"fl-inline\">\\tau</span>, then <span class=\"fl-inline\">-a</span> for <span class=\"fl-inline\">2\\tau</span>, then <span class=\"fl-inline\">a</span> for <span class=\"fl-inline\">\\tau</span>. It starts at <span class=\"fl-inline\">z=0</span> with zero transverse speed. Does it return to the central beam with the same transverse velocity?</p><p><b>Solution.</b> In a stage with constant transverse acceleration <span class=\"fl-inline\">a_j</span> and duration <span class=\"fl-inline\">t_j</span>, update the velocity and use the mean of the endpoint velocities for the displacement.</p><span class=\"fl-display\">v_j=v_{j-1}+a_jt_j,\\qquad \\Delta z_j=\\frac{v_{j-1}+v_j}{2}t_j.</span><p>The first stage ends at <span class=\"fl-inline\">v_1=a\\tau</span> and contributes <span class=\"fl-inline\">a\\tau^2/2</span>. Over the middle stage the velocity changes from <span class=\"fl-inline\">a\\tau</span> to <span class=\"fl-inline\">-a\\tau</span>, so its mean is zero. The last stage ends at rest and contributes <span class=\"fl-inline\">-a\\tau^2/2</span>.</p><span class=\"fl-display\">v_f=a\\tau-2a\\tau+a\\tau=0,\\qquad z_f=\\frac12a\\tau^2+0-\\frac12a\\tau^2=0.</span><p>Reversing the accelerations brings the other outer beam back as well. These calculations match the packet centers and transverse velocities. Coherent recombination also depends on the packet shapes and relative phases.</p>"
   },
   {
    "heading": "Self-check · Zero net impulse",
    "kind": "check",
    "body": "<p>Use just two stages, with accelerations <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">-a</span>, each lasting <span class=\"fl-inline\">\\tau</span>. Do the outgoing paths overlap the central one when they leave the second stage?</p>",
    "answer": "<p>The outgoing velocities agree, but the paths are still separated. For the upper beam the first stage gives displacement <span class=\"fl-inline\">a\\tau^2/2</span> and velocity <span class=\"fl-inline\">a\\tau</span>. During the second stage it slows to rest while continuing in the same direction.</p><span class=\"fl-display\">z_f=\\frac{a\\tau^2}{2}+\\left(a\\tau^2-\\frac{a\\tau^2}{2}\\right)=a\\tau^2.</span><p>The other outer path ends at <span class=\"fl-inline\">-a\\tau^2</span>. The two beams leave parallel to the central beam, with separation <span class=\"fl-inline\">2a\\tau^2</span> between them.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Experiments with filtered atoms",
  "page": 5,
  "groups": [
   {
    "body": "<p>What do repeated and rotated analyzer experiments reveal about state preparation, measurement probabilities, and the failure of a classical orientation model?</p>"
   },
   {
    "body": "<p>Prepare one channel <span class=\"fl-inline\">i</span> of analyzer <span class=\"fl-inline\">S</span> and send the selected atoms through a second analyzer <span class=\"fl-inline\">T</span>. The amplitude <span class=\"fl-inline\">T_{ji}</span> gives the component of the prepared state along channel <span class=\"fl-inline\">j</span> of the new analyzer. The three probabilities in a column must sum to one.</p><span class=\"fl-display\">T_{ji}=\\langle  jT|iS\\rangle ,\\quad\\sum_{j=+,0,-}|T_{ji}|^2=1,\\quad P(jT\\mid iS)=|T_{ji}|^2</span>",
    "heading": "Apparatus, states, and notation"
   },
   {
    "body": "<p>For an input <span class=\"fl-inline\">|{+}S\\rangle</span> and a tilt <span class=\"fl-inline\">\\alpha</span> about <span class=\"fl-inline\">y</span>, the spin-one transformation gives the following amplitudes in the <span class=\"fl-inline\">+T,0T,-T</span> order. We use the same signs as the full transformation in Section 5-7.</p><span class=\"fl-display\">A_+=\\frac{1+\\cos\\alpha}{2},\\quad A_0=-\\frac{\\sin\\alpha}{\\sqrt2},</span><span class=\"fl-display\">A_-=\\frac{1-\\cos\\alpha}{2}.</span><p>The outer terms are <span class=\"fl-inline\">\\cos^2(\\alpha/2)</span> and <span class=\"fl-inline\">\\sin^2(\\alpha/2)</span>. Squaring all three amplitudes gives</p><span class=\"fl-display\">P_+=\\cos^4(\\alpha/2),\\quad P_0=\\tfrac12\\sin^2\\alpha,</span><span class=\"fl-display\">P_-=\\sin^4(\\alpha/2).</span>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The outer probabilities sum to <span class=\"fl-inline\">(1+\\cos^2\\alpha)/2</span>. Adding <span class=\"fl-inline\">\\sin^2\\alpha/2</span> gives one for every angle. Their difference is especially simple.</p><span class=\"fl-display\">P_+-P_-=\\frac{(1+\\cos\\alpha)^2-(1-\\cos\\alpha)^2}{4}</span><span class=\"fl-display\">=\\cos\\alpha.</span><p>This difference equals the mean projection in units of <span class=\"fl-inline\">\\hbar</span>. Its smooth variation with angle arises from the fractions arriving in three discrete channels.</p>",
    "heading": "What the three counters can establish"
   },
   {
    "body": "<p>Repeat the preparation with <span class=\"fl-inline\">|0S\\rangle</span> and <span class=\"fl-inline\">|{-}S\\rangle</span> to obtain the other two columns of the probability table. A lossless change of basis requires normalized columns of <b>amplitudes</b> that are also mutually orthogonal. Count rates alone do not determine their complex phases.</p>",
    "heading": "All three input columns"
   },
   {
    "body": "<p>At zero tilt the original positive label is certain. At <span class=\"fl-inline\">\\alpha=\\pi/2</span> the probabilities are <span class=\"fl-inline\">(1/4,1/2,1/4)</span>. At <span class=\"fl-inline\">\\pi</span> the negative label is certain. For a right-angle tilt, the first and third amplitude columns are</p><span class=\"fl-display\">u=(1/2,-1/\\sqrt2,1/2)^{\\mathsf T},</span><span class=\"fl-display\">v=(1/2,1/\\sqrt2,1/2)^{\\mathsf T}.</span><p>Their overlap is <span class=\"fl-inline\">1/4-1/2+1/4=0</span>. Removing the minus sign from just the middle entry of <span class=\"fl-inline\">u</span> would give identical columns. It would preserve every single-column count and violate orthogonality. A change of basis phase must be made consistently throughout the apparatus.</p>",
    "heading": "A sign that matters on recombination"
   },
   {
    "body": "<p>A filtered state is sharp only for the selected analyzer component. Rotating the analyzer creates a new three-outcome distribution. The state is not ignorance about one fixed three-dimensional arrow; different axes correspond to different bases whose components interfere in later experiments.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>The three displayed probabilities sum to one by trigonometric identity. Endpoint angles give deterministic relabelling. Symmetry at <i>90<sup>°</sup></i> makes the outer probabilities equal. Repeating the same analyzer after selection reproduces the selected outcome.</p>",
    "heading": "Checks and limiting cases"
   },
   {
    "body": "<p>The formulas assume a pure selected input and a rotation in a plane with irrelevant azimuthal phase for probabilities. Imperfect selection, field noise, mixed states, and unresolved channels alter observed fractions.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Filtering along <i>z</i> does not reveal what the atom \"really was\" along every other axis. It prepares a state whose other-axis probabilities must be calculated.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Rotated-filter experiments calibrate spin rotations, test state purity, perform quantum-state tomography, and build qutrit control sequences.</p>",
    "heading": "Application"
   },
   {
    "body": "<p>Prepare <span class=\"fl-inline\">|+z\\rangle</span> and turn a second analyzer through an angle <span class=\"fl-inline\">\\theta</span> between zero and <span class=\"fl-inline\">\\pi</span>. Among 1600 incident atoms, about 900 emerge in its positive channel. What angle is consistent with the observation, and what counts should appear in the other two channels?</p><p>For spin one the positive-to-positive amplitude has magnitude <span class=\"fl-inline\">(1+\\cos\\theta)/2</span>. Take the positive square root of the measured probability.</p><span class=\"fl-display\">\\frac{1+\\cos\\theta}{2}=\\sqrt{900/1600}=\\frac34.</span><p>Thus <span class=\"fl-inline\">\\cos\\theta=1/2</span> and <span class=\"fl-inline\">\\theta=60^\\circ</span>. The negative probability is <span class=\"fl-inline\">[(1-\\cos\\theta)/2]^2=1/16</span>, giving 100 atoms. The remaining 600 are in the zero channel, in agreement with <span class=\"fl-inline\">\\sin^2\\theta/2=3/8</span>.</p>",
    "heading": "Worked example - Estimating an analyzer angle from spin-one data",
    "kind": "example"
   },
   {
    "body": "<p>If you only measured the zero count, which other angle between zero and <span class=\"fl-inline\">\\pi</span> would fit? How could the two cases be distinguished?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The angles <span class=\"fl-inline\">60^\\circ</span> and <span class=\"fl-inline\">120^\\circ</span> have the same sine. Their cosines have opposite signs, so the positive and negative counts exchange places. Measuring either signed outer channel resolves the ambiguity.</p>"
   },
   {
    "heading": "Self-check · A mean that hides the preparation",
    "kind": "check",
    "body": "<p>At right angles a prepared <span class=\"fl-inline\">|{+}S\\rangle</span> gives zero mean projection along <span class=\"fl-inline\">T</span>. Does every atom leave through the middle channel? Calculate the variance of the measured projection.</p>",
    "answer": "<p>The two outer channels each receive a quarter of the atoms, and their opposite signed contributions cancel in the mean. Both contribute positively to the second moment.</p><span class=\"fl-display\">\\langle S_T^2\\rangle=\\tfrac14\\hbar^2+\\tfrac14\\hbar^2=\\hbar^2/2.</span><p>With zero mean this is also the variance. A beam prepared in <span class=\"fl-inline\">|0T\\rangle</span> would have the same mean and zero variance.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Stern-Gerlach filters in series",
  "page": 7,
  "groups": [
   {
    "body": "<p>Why does inserting an intermediate analyzer change later outcomes, and when must intermediate channel amplitudes be added coherently rather than treated as measured probabilities?</p>"
   },
   {
    "body": "<p>An ideal sequence alternates state preparation, unitary propagation, and projection. If one intermediate channel is selected, the outgoing state is that eigenstate. If all intermediate channels are kept spatially coherent and recombined with their relative phases preserved, they are alternative amplitudes for a later event. If channel information remains recorded or beams are irreversibly separated, the later unsorted state is a mixture.</p><span class=\"fl-display\">P(rR,tT\\mid sS)=|\\langle  rR|tT\\rangle |^2|\\langle  tT|sS\\rangle |^2,\\quad\\frac{P(rR,tT\\mid sS)}{P(qR,tT\\mid sS)}=\\frac{|\\langle  rR|tT\\rangle |^2}{|\\langle  qR|tT\\rangle |^2}</span>",
    "heading": "Apparatus, states, and notation"
   },
   {
    "body": "<p>For each intermediate channel <span class=\"fl-inline\">t</span>, let the amplitude for the two stages be</p><span class=\"fl-display\">A_t=\\langle rR|tT\\rangle\\langle tT|sS\\rangle.</span><p>A mask selecting one <span class=\"fl-inline\">t</span> leaves just <span class=\"fl-inline\">|A_t|^2</span> as the probability per incident atom. When the paths recombine coherently with equal phases and no loss, insert <span class=\"fl-inline\">\\sum_t|tT\\rangle\\langle tT|=I</span>.</p><span class=\"fl-display\">\\left|\\sum_t A_t\\right|^2=|\\langle rR|sS\\rangle|^2.</span><p>When orthogonal records survive, the unsorted probability is <span class=\"fl-inline\">\\sum_t|A_t|^2</span>. This last expression can differ even if the counter at <span class=\"fl-inline\">R</span> never reads the path record.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Let the transmission into one selected state <span class=\"fl-inline\">|tT\\rangle</span> be <span class=\"fl-inline\">p_t=|\\langle tT|sS\\rangle|^2</span>. The joint probability for that selection and a result <span class=\"fl-inline\">r</span> at <span class=\"fl-inline\">R</span> is <span class=\"fl-inline\">p_t|\\langle rR|tT\\rangle|^2</span>. For <span class=\"fl-inline\">p_t&gt;0</span> the conditional fraction is</p><span class=\"fl-display\">\\frac{P(rR,tT\\mid sS)}{p_t}=|\\langle rR|tT\\rangle|^2.</span><p>All dependence on the source preparation cancels in this fraction. The source still controls the number of atoms reaching the selected channel. For <span class=\"fl-inline\">p_t=0</span> there is no transmitted sample on which to condition.</p>",
    "heading": "Why a selected state loses its preparation history"
   },
   {
    "body": "<p>The incident count is the denominator for overall throughput. The count just after a mask is the denominator for the next conditional probability. A rank-one mask leaves a definite spin state. A coherent pair of open paths can instead preserve a relative amplitude that depends on the preparation.</p>",
    "heading": "Which atoms form the denominator?"
   },
   {
    "body": "<p>Suppose <span class=\"fl-inline\">P(0T\\mid{+}S)=1/2</span> and <span class=\"fl-inline\">P({+}R\\mid0T)=1/3</span>. Out of 600 incident atoms expect 300 after the mask and 100 in the final selected output.</p><span class=\"fl-display\">P({+}R,0T\\mid{+}S)=\\tfrac12\\cdot\\tfrac13=\\tfrac16.</span><p>The fraction among the 300 transmitted atoms is <span class=\"fl-inline\">100/300=1/3</span>. A different input that sends just 120 atoms through the same mask gives 40 final counts on average and the same conditional fraction.</p>",
    "heading": "Counting the selected atoms"
   },
   {
    "body": "<p>Order matters because spin components along different axes have different eigenbases. A <i>+z</i> filter followed by an <i>x</i> analyzer gives three outputs, and selection of one changes a subsequent <i>z</i> distribution. The intermediate device creates a new preparation rather than merely uncovering a dormant value.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>With all coherent channels recombined by the exact inverse, the original state returns. Blocking every channel gives zero transmission. Passing all channels but preserving a path record removes cross terms and need not reproduce coherent output. Probabilities across final exhaustive channels normalize.</p>",
    "heading": "Checks and limiting cases"
   },
   {
    "body": "<p>Perfect recombination requires phase stability and mode matching. Fringing fields, path-dependent phases, loss, finite resolution, and uncontrolled path records can make an intended unitary sequence partially decoherent.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Adding intensities from split beams is wrong if the beams are later coherently recombined; adding amplitudes is wrong if orthogonal channel records remain.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Series filters model interferometers, quantum circuits, sequential measurements, state-reset operations, and coherence diagnostics.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-05T-09-22.webp\" alt=\"Filter Sequence · Selected channel Coherent all paths Recorded, unread · projector -&gt; pure state amplitudes -&gt; identity · D+ · D0 · D- · mix · probabilities -&gt; mixture · selection, coherent recombination, and unread records are three different maps\"></button><figcaption>Sequential selection, coherent recombination, and recorded channels implement different quantum maps.</figcaption></figure>",
    "heading": "Application"
   },
   {
    "body": "<p>Start with <span class=\"fl-inline\">|+z\\rangle</span> and separate the three <span class=\"fl-inline\">x</span> channels. Block the <span class=\"fl-inline\">0x</span> path and recombine the two outer paths with their phases restored. What is the probability per incident atom of reaching a final <span class=\"fl-inline\">+z</span> detector?</p><p>For each returning path, the forward and reverse amplitudes are conjugates. Their product is the probability of that <span class=\"fl-inline\">x</span> channel, namely <span class=\"fl-inline\">1/4</span> for each outer channel and <span class=\"fl-inline\">1/2</span> for the blocked one. The two surviving amplitudes reach the same final state.</p><span class=\"fl-display\">P(+z\\text{ and passes})=|1/4+1/4|^2=1/4.</span><p>Half of all atoms pass the blocker. Among those that pass, the conditional probability of <span class=\"fl-inline\">+z</span> is <span class=\"fl-inline\">(1/4)/(1/2)=1/2</span>. The choice of denominator matters when comparing detector rates.</p>",
    "heading": "Worked example - Reopening two paths after filtering out one",
    "kind": "example"
   },
   {
    "body": "<p>Add distinct path records to the two surviving channels without changing the probability that each is transmitted. What fraction of the incident atoms now reaches the final positive detector?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Orthogonal records prevent the two returning paths from interfering in the unsorted detector. Each path still contributes a product amplitude of magnitude <span class=\"fl-inline\">1/4</span>. Add their squared magnitudes,</p><span class=\"fl-display\">P(+z\\text{ and passes})=\\left|\\tfrac14\\right|^2+\\left|\\tfrac14\\right|^2=\\tfrac18.</span><p>The blocker still passes <span class=\"fl-inline\">1/2</span> of all atoms. Among transmitted atoms the positive fraction is <span class=\"fl-inline\">(1/8)/(1/2)=1/4</span>. The changed probability comes from the lost cross term.</p>"
   },
   {
    "heading": "Self-check · Why a ratio can fail",
    "kind": "check",
    "body": "<p>A final analyzer is aligned with a mask that passes <span class=\"fl-inline\">|0T\\rangle</span>. Its positive and negative outputs both have probability zero. Is the ratio of positive to negative counts evidence that the incoming state still matters?</p>",
    "answer": "<p>The ratio is <span class=\"fl-inline\">0/0</span> and supplies no information. For a nonempty transmitted sample the normalized output distribution is well defined as <span class=\"fl-inline\">(0,1,0)</span>. The center output is certain for every initial state that can pass the mask.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Base states",
  "page": 9,
  "groups": [
   {
    "body": "<p>How can three spin-one eigenstates along one axis serve as coordinates for every possible spin state?</p>"
   },
   {
    "body": "<p>Use the three <span class=\"fl-inline\">z</span>-projection states of a spin-one atom as an orthonormal basis. A normalized pure state has three complex components. Normalization imposes one real condition and a common phase is unobservable. Four independent real parameters remain. The three overlap identities below apply to any orthonormal basis of this space.</p><span class=\"fl-display\">\\langle  j|i\\rangle =\\delta _{ij},\\quad\\langle \\chi |\\phi \\rangle =\\sum_i\\langle \\chi |i\\rangle \\langle  i|\\phi \\rangle ,\\quad\\langle \\phi |\\chi \\rangle =\\langle \\chi |\\phi \\rangle ^*</span>",
    "heading": "Apparatus, states, and notation"
   },
   {
    "body": "<p>Completeness means that <span class=\"fl-inline\">\\sum_i|i\\rangle\\langle i|=I</span>. Acting on a state <span class=\"fl-inline\">|\\psi\\rangle</span> gives</p><span class=\"fl-display\">|\\psi\\rangle=\\sum_i|i\\rangle c_i,\\qquad c_i=\\langle i|\\psi\\rangle.</span><p>The <span class=\"fl-inline\">z</span> analyzer measures the populations <span class=\"fl-inline\">|c_i|^2</span>. It is insensitive to each component's phase. A different analyzer can mix the components and make their relative phases observable.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>An ideal filter selecting state <span class=\"fl-inline\">|i\\rangle</span> passes every atom from a preceding selection of that same state and rejects the other two basis states. This tests orthogonality and repeatability. Completeness adds a condition about the space being tested. Every possible spin input must be expressible using the accepted basis states.</p><p>Real diffraction, unresolved internal states and incomplete separation can prevent a device from preparing a pure spin state. Conversely, an observed three-way split can arise either from a coherent superposition or from an ensemble with randomly prepared inputs. The output counts in one basis cannot settle this distinction.</p>",
    "heading": "What makes a complete filter basis?"
   },
   {
    "body": "<p>Exchanging the bra and ket in an overlap conjugates the amplitude. For a device described by a unitary matrix <span class=\"fl-inline\">U</span>, the full relation is</p><span class=\"fl-display\">\\langle f|U|i\\rangle^*=\\langle i|U^\\dagger|f\\rangle.</span><p>The right side uses the inverse evolution. Simply entering the same device with <span class=\"fl-inline\">|f\\rangle</span> need not undo its action. For <span class=\"fl-inline\">U=I</span> the relation reduces to conjugate symmetry of the inner product.</p>",
    "heading": "Overlaps and reversed dynamics"
   },
   {
    "body": "<p>Take the overlap of a normalized state with itself, inserting the complete basis between the two copies. The first factor is the complex conjugate of the second.</p><span class=\"fl-display\">1=\\sum_i\\langle\\psi|i\\rangle\\langle i|\\psi\\rangle</span><span class=\"fl-display\">=\\sum_i c_i^*c_i=\\sum_i|c_i|^2.</span><p>Leaving out one channel makes its population appear lost. A unitary change of basis preserves this sum and every inner product. A balanced, coherent intermediate analyzer with all paths open also preserves the state. A furnace beam prepared as an incoherent mixture requires a separate probability average over the different inputs.</p>",
    "heading": "Why probabilities sum to one"
   },
   {
    "body": "<p>A basis is a coordinate choice in state space, not a claim that the state secretly occupies one basis vector. The same state has different component triples in <i>x</i>, <i>y</i>, or any rotated basis, just as one geometric vector has different coordinates-except that quantum probabilities use complex inner products.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Basis kets are orthonormal and complete. Component probabilities sum to one. Rephasing basis kets changes component phases inversely and leaves the state and predictions unchanged. If one coefficient has magnitude one, the other two must vanish.</p>",
    "heading": "Checks and limiting cases"
   },
   {
    "body": "<p>Pure-state components do not describe classical mixture weights. A mixed beam requires a density matrix. The spin-only model assumes motional and internal degrees of freedom are factored or controlled.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Three complex components are not three simultaneous classical projection values. They are amplitudes relative to one chosen measurement basis.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>State-vector coordinates support qutrits, polarization analogies, angular-momentum coupling, tomography, and matrix mechanics.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-05T-11-20.webp\" alt=\"Spin One Base States · |+1&gt; · basis state · |0&gt; · basis state · |-1&gt; · basis state · a complete orthonormal basis supplies three amplitudes for every spin-one state\"></button><figcaption>Three orthonormal spin-one base states provide complex coordinates for every pure state.</figcaption></figure>",
    "heading": "Application"
   },
   {
    "body": "<p>In the ordered <span class=\"fl-inline\">+,0,-</span> basis, two normalized states have components <span class=\"fl-inline\">u=(1,i,0)/\\sqrt2</span> and <span class=\"fl-inline\">v=(0,0,1)</span>. Find a normalized state orthogonal to both, and check the probability that an atom prepared in the first base state passes its filter.</p><p>Write the missing column as <span class=\"fl-inline\">w=(a,b,c)</span>. Orthogonality to <span class=\"fl-inline\">v</span> requires <span class=\"fl-inline\">c=0</span>. The bra of <span class=\"fl-inline\">u</span> contains the conjugate of <span class=\"fl-inline\">i</span>, giving</p><span class=\"fl-display\">\\langle u|w\\rangle=(a-ib)/\\sqrt2=0.</span><p>Choose <span class=\"fl-inline\">a=1/\\sqrt2</span> real, so <span class=\"fl-inline\">b=-i/\\sqrt2</span>. The norm is one. The first base state overlaps <span class=\"fl-inline\">w</span> with magnitude <span class=\"fl-inline\">1/\\sqrt2</span>, so its probability of passing the <span class=\"fl-inline\">w</span> filter is <span class=\"fl-inline\">1/2</span>. The remaining half would pass the orthogonal <span class=\"fl-inline\">u</span> output.</p>",
    "heading": "Worked example - Finding a third direction in state space",
    "kind": "example"
   },
   {
    "body": "<p>If the condition were written as <span class=\"fl-inline\">a+ib=0</span> without conjugating <span class=\"fl-inline\">u</span>, which state would you accidentally recover?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>With real <span class=\"fl-inline\">a=1/\\sqrt2</span> that equation gives <span class=\"fl-inline\">b=i/\\sqrt2</span>. It reproduces <span class=\"fl-inline\">u</span> itself, whose inner product with <span class=\"fl-inline\">u</span> is one. Conjugation is essential for the complex inner product to give a positive norm.</p>"
   },
   {
    "heading": "Self-check · Reversing a cyclic device",
    "kind": "check",
    "body": "<p>A device sends <span class=\"fl-inline\">|+\\rangle</span> to <span class=\"fl-inline\">|0\\rangle</span>, <span class=\"fl-inline\">|0\\rangle</span> to <span class=\"fl-inline\">|-\\rangle</span> and <span class=\"fl-inline\">|-\\rangle</span> to <span class=\"fl-inline\">|+\\rangle</span>. The amplitude <span class=\"fl-inline\">\\langle0|U|+\\rangle</span> is one. Is <span class=\"fl-inline\">\\langle+|U|0\\rangle</span> also one? Which operator gives the conjugate amplitude?</p>",
    "answer": "<p>Applying <span class=\"fl-inline\">U</span> to <span class=\"fl-inline\">|0\\rangle</span> produces <span class=\"fl-inline\">|-\\rangle</span>, orthogonal to <span class=\"fl-inline\">|+\\rangle</span>. Thus <span class=\"fl-inline\">\\langle+|U|0\\rangle=0</span>. Taking the conjugate of the given amplitude also takes the adjoint of the operator,</p><span class=\"fl-display\">\\langle0|U|+\\rangle^*=\\langle+|U^\\dagger|0\\rangle=1.</span><p>Here the inverse cycle sends <span class=\"fl-inline\">|0\\rangle</span> back to <span class=\"fl-inline\">|+\\rangle</span>. In fact <span class=\"fl-inline\">U^\\dagger=U^2</span> because three applications restore every input.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Interfering amplitudes",
  "page": 11,
  "groups": [
   {
    "body": "<p>How do relative phases among three spin channels affect a final analyzer even when the separate-channel probabilities are unchanged?</p>"
   },
   {
    "body": "<p>Split a spin-one beam into three paths, transmit each with a controlled phase and attenuation, then recombine before the final projection. Direct counts in the separated paths reveal only the populations <span class=\"fl-inline\">|c_m|^2</span>. The recombined result also depends on the relative phases.</p><p>For an input <span class=\"fl-inline\">|{+}S\\rangle</span> and a balanced intermediate analyzer <span class=\"fl-inline\">T</span>, the two sums below give amplitudes in final channels <span class=\"fl-inline\">0S</span> and <span class=\"fl-inline\">+S</span>.</p><span class=\"fl-display\">\\sum_i\\langle  0S|iT\\rangle \\langle  iT|{+}S\\rangle =0,\\quad\\sum_i\\langle {+}S|iT\\rangle \\langle  iT|{+}S\\rangle =1</span>",
    "heading": "Apparatus, states, and notation"
   },
   {
    "body": "<p>Let <span class=\"fl-inline\">g_m</span> include the phase and attenuation on path <span class=\"fl-inline\">m</span>. Multiply the entrance, transmission and exit amplitudes for that path, then sum over the paths that reach the same final event with no distinguishing record.</p><span class=\"fl-display\">A_f=\\sum_m\\langle f|mT\\rangle g_m\\langle mT|{+}S\\rangle.</span><p>When <span class=\"fl-inline\">g_m=1</span> for each path, completeness gives <span class=\"fl-inline\">A_f=\\langle f|{+}S\\rangle</span>. A common phase multiplies that result by the same phase and preserves all detection probabilities.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Tilt <span class=\"fl-inline\">T</span> by <span class=\"fl-inline\">90^\\circ</span> about <span class=\"fl-inline\">y</span>. The incident amplitudes in <span class=\"fl-inline\">+T,0T,-T</span> order are <span class=\"fl-inline\">(1/2,-1/\\sqrt2,1/2)</span>. The exit overlaps with <span class=\"fl-inline\">0S</span> are <span class=\"fl-inline\">(1/\\sqrt2,0,-1/\\sqrt2)</span>. Multiplying along each path gives</p><span class=\"fl-display\">A_{0S}=\\frac{g_+-g_-}{2\\sqrt2}.</span><p>The middle path contributes zero. With only the positive path open the probability is <span class=\"fl-inline\">1/8</span>. Reopening the negative path with the same phase makes that probability vanish.</p><p>For return to <span class=\"fl-inline\">+S</span>, the exit overlaps are the conjugates of the entrance factors.</p><span class=\"fl-display\">A_{+S}=\\frac{g_+}{4}+\\frac{g_0}{2}+\\frac{g_-}{4}.</span><p>With all three paths open and balanced this amplitude is one. The missing counts in <span class=\"fl-inline\">0S</span> have a definite destination.</p>",
    "heading": "Why a final output can go dark"
   },
   {
    "body": "<p>Blocking a path sets its <span class=\"fl-inline\">g_m</span> to zero. Recording a path while still transmitting it can leave <span class=\"fl-inline\">|g_m|=1</span>. If the records are orthogonal, cross terms vanish but each path still contributes its own probability. With all three paths recorded and no loss, the unsorted <span class=\"fl-inline\">0S</span> probability becomes <span class=\"fl-inline\">1/8+0+1/8=1/4</span>.</p>",
    "heading": "Blocking a path and recording a path"
   },
   {
    "body": "<p>For coherent recombination into a common motional mode, the probability of reaching any final channel is</p><span class=\"fl-display\">\\sum_f|A_f|^2=\\sum_m|g_m|^2|\\langle mT|{+}S\\rangle|^2.</span><p>To see why, expand the square and sum over a complete set of final outputs. The sum over <span class=\"fl-inline\">f</span> sets the two intermediate indices equal. The total is independent of relative phases even when individual channels show strong interference.</p>",
    "heading": "Summing over the final channels"
   },
   {
    "body": "<p>Interference belongs to alternative histories leading to one complete event, not to material beams exerting forces on one another. Three-path interference remains pairwise in the standard absolute-square rule: the probability expansion contains self terms and pair cross terms, although all three amplitudes contribute to the total phasor.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>A common phase is invisible. Setting all phases to those of the inverse splitter must recover the expected input in an ideal interferometer. Summing final probabilities gives one under unitary evolution. Orthogonal path records remove cross terms.</p>",
    "heading": "Checks and limiting cases"
   },
   {
    "body": "<p>Phase noise, magnetic-field inhomogeneity, unequal path loss, imperfect recombination, and entanglement with motion reduce contrast. A density matrix is needed for partial coherence.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Equal separated beam intensities do not imply a unique state; different relative phases can produce entirely different final analyzer statistics.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Spin-channel interference enables phase sensing, Ramsey spectroscopy, geometric-phase measurements, coherent control, and qutrit gates.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-05T-13-19.webp\" alt=\"Interfering Amplitudes · S · +1 · 0 · -1 · D · when intermediate alternatives are recombined coherently, their phases matter\"></button><figcaption>Channel phases rotate three phasors whose sum determines a final analyzer probability.</figcaption></figure>",
    "heading": "Application"
   },
   {
    "body": "<p>Prepare the spin-one state <span class=\"fl-inline\">(|+z\\rangle+e^{i\\delta}|-z\\rangle)/\\sqrt2</span>. The <span class=\"fl-inline\">z</span> populations stay at <span class=\"fl-inline\">1/2,0,1/2</span>. What does a <span class=\"fl-inline\">0x</span> filter measure? Use the signed overlap row <span class=\"fl-inline\">(-1/\\sqrt2,0,1/\\sqrt2)</span>.</p><p>Multiply each occupied component by its overlap with the output and add.</p><span class=\"fl-display\">\\begin{aligned}\\mathcal A_{0x}&amp;=\\frac{-1+e^{i\\delta}}2,\\\\P_{0x}&amp;=\\frac{2-2\\cos\\delta}{4}=\\sin^2(\\delta/2).\\end{aligned}</span><p>At <span class=\"fl-inline\">\\delta=0</span> the filter transmits nothing. At <span class=\"fl-inline\">\\delta=\\pi</span> every atom passes. Measuring along <span class=\"fl-inline\">x</span> converts the phase difference between the two <span class=\"fl-inline\">z</span> components into a change in population.</p>",
    "heading": "Worked example - Detecting a phase that population measurements miss",
    "kind": "example"
   },
   {
    "body": "<p>Randomly choose <span class=\"fl-inline\">\\delta=0</span> or <span class=\"fl-inline\">\\pi</span> with equal probability independently for each atom. What will the zero channel show on average? Would a fixed <span class=\"fl-inline\">\\delta=\\pi/2</span> give the same average?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Averaging the two probabilities gives <span class=\"fl-inline\">(0+1)/2=1/2</span>. A fixed phase of <span class=\"fl-inline\">\\pi/2</span> also gives <span class=\"fl-inline\">1/2</span>. A calibrated extra phase of <span class=\"fl-inline\">\\pi/2</span> before the analyzer would make the fixed state transmit with certainty while the random preparation would still average to one half.</p>"
   },
   {
    "heading": "Self-check · A phase on the middle path",
    "kind": "check",
    "body": "<p>With <span class=\"fl-inline\">T</span> still at right angles, leave both outer transmissions at one and insert a phase of <span class=\"fl-inline\">\\pi</span> in the middle path. What fractions reach <span class=\"fl-inline\">0S</span>, <span class=\"fl-inline\">+S</span> and <span class=\"fl-inline\">-S</span>?</p>",
    "answer": "<p>The transmissions in <span class=\"fl-inline\">(+T,0T,-T)</span> order are <span class=\"fl-inline\">(1,-1,1)</span>. The outer paths cancel at <span class=\"fl-inline\">0S</span>. The middle path now reverses its contribution to each of the other two amplitudes,</p><span class=\"fl-display\">A_{+S}=\\tfrac14-\\tfrac12+\\tfrac14=0,\\qquad A_{-S}=\\tfrac14+\\tfrac12+\\tfrac14=1.</span><p>The probabilities in the requested order <span class=\"fl-inline\">(0S,+S,-S)</span> are <span class=\"fl-inline\">(0,0,1)</span>. Their sum is one because the phase plate redirects the beam without absorbing it.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "The machinery of quantum mechanics",
  "page": 13,
  "groups": [
   {
    "body": "<p>What compact mathematical machinery turns preparations, transformations, and measurements into quantitative spin-one predictions?</p>"
   },
   {
    "body": "<p>A pure spin-one state is a normalized column of three complex amplitudes. Isolated evolution preserves inner products and is unitary. A Hermitian observable has real eigenvalues and an orthonormal eigenbasis. A measurement selects an eigenspace, which can contain several independent states when the eigenvalue is degenerate.</p><p>The matrix <span class=\"fl-inline\">A</span> below describes a device acting on amplitudes. A second device <span class=\"fl-inline\">B</span> follows it.</p><span class=\"fl-display\">\\langle \\chi |A|\\phi \\rangle =\\sum_{i,j}\\langle \\chi |j\\rangle  A_{ji}\\langle  i|\\phi \\rangle ,\\quad C_{ji}=\\sum_k B_{jk} A_{ki},\\quad C=BA</span>",
    "heading": "Apparatus, states, and notation"
   },
   {
    "body": "<p>Choose basis states <span class=\"fl-inline\">|i\\rangle</span> for inputs and <span class=\"fl-inline\">|j\\rangle</span> for outputs. When a single linear amplitude map describes the transmitted spin, nine complex numbers <span class=\"fl-inline\">A_{ji}=\\langle j|A|i\\rangle</span> specify that map. Inserting a complete basis before the apparatus gives</p><span class=\"fl-display\">\\langle j|A|\\phi\\rangle=\\sum_i A_{ji}\\langle i|\\phi\\rangle.</span><p>Projecting this output column onto the final test state gives the double sum above. Each output amplitude is multiplied by the conjugate of the corresponding test-state component.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>For input <span class=\"fl-inline\">i</span> and final output <span class=\"fl-inline\">j</span>, insert a complete set <span class=\"fl-inline\">|k\\rangle</span> between the devices.</p><span class=\"fl-display\">\\langle j|BA|i\\rangle=\\sum_k\\langle j|B|k\\rangle\\langle k|A|i\\rangle.</span><p>The rightmost factor in <span class=\"fl-inline\">BA</span> acts first on the initial column. Reversing the order changes the transformation to <span class=\"fl-inline\">AB</span>, which can give a different result even if both devices are lossless.</p>",
    "heading": "Composing two devices"
   },
   {
    "body": "<p>A unitary <span class=\"fl-inline\">U</span> satisfies <span class=\"fl-inline\">U^\\dagger U=I</span>, so <span class=\"fl-inline\">\\|U|\\phi\\rangle\\|^2=1</span>. A mask can instead have transmission probability <span class=\"fl-inline\">p=\\|A|\\phi\\rangle\\|^2&lt;1</span>. For <span class=\"fl-inline\">p&gt;0</span> the transmitted state is <span class=\"fl-inline\">A|\\phi\\rangle/\\sqrt p</span>. Retain <span class=\"fl-inline\">p</span> when computing counts per incident atom.</p><p>If several unresolved outcomes leave orthogonal records, each can have its own matrix <span class=\"fl-inline\">A_r</span>. The probability of passing the final test for <span class=\"fl-inline\">\\chi</span> is then <span class=\"fl-inline\">\\sum_r|\\langle\\chi|A_r|\\phi\\rangle|^2</span>. Adding the amplitudes first would introduce cross terms between distinct records.</p>",
    "heading": "Probabilities with and without selection"
   },
   {
    "body": "<p>A measurement of <span class=\"fl-inline\">S_z^2</span> has only two possible readings for spin one. Both <span class=\"fl-inline\">|+\\rangle</span> and <span class=\"fl-inline\">|-\\rangle</span> give <span class=\"fl-inline\">\\hbar^2</span>. If the ideal instrument resolves only the square, the projector for this reading is</p><span class=\"fl-display\">P=|+\\rangle\\langle+|+|-\\rangle\\langle-|.</span><p>The projected state can retain coherence between its two components. Resolving the sign and discarding the record later gives the same frequencies of the squared readings but can change a subsequent interference measurement.</p>",
    "heading": "Measuring a degenerate observable"
   },
   {
    "body": "<p>The formalism is a disciplined map from apparatus to statistics. State, operator, and basis play different roles: the state encodes preparation; the operator and its eigenvectors encode possible outcomes; the basis supplies coordinates. An expectation value summarizes many trials and need not coincide with any single eigenvalue outcome.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Probabilities normalize, Hermitian eigenvalues are real, and unitary transformations preserve inner products. Reordering noncommuting matrices generally changes predictions, matching order-dependent filter experiments. Global phase cancels.</p>",
    "heading": "Checks and limiting cases"
   },
   {
    "body": "<p>Not every laboratory device is a closed unitary on spin alone. Loss, postselection, decoherence, and measurement require enlarged systems or quantum operations. Infinite-dimensional and relativistic systems require further mathematical care.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A column of amplitudes is not a classical probability vector: phases matter, and transformations act before absolute squaring.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>This machinery generalizes immediately to all finite-level quantum systems, quantum computation, spectroscopy, and angular momentum.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-05T-15-20.webp\" alt=\"State Vector Machinery · Preparation · state vector · Operator · matrix action · Measurement · probabilities · state, transformation, and projection form one predictive chain\"></button><figcaption>Preparation vectors, unitary transformations, Hermitian observables, and projections form a complete prediction chain.</figcaption></figure>",
    "heading": "Application"
   },
   {
    "body": "<p>An ideal device <span class=\"fl-inline\">S</span> swaps <span class=\"fl-inline\">|+\\rangle</span> and <span class=\"fl-inline\">|0\\rangle</span> while leaving <span class=\"fl-inline\">|-\\rangle</span> unchanged. A second device <span class=\"fl-inline\">D</span> reverses only the sign of <span class=\"fl-inline\">|0\\rangle</span>. Feed in <span class=\"fl-inline\">(|+\\rangle+|-\\rangle)/\\sqrt2</span>. Does it matter which device acts first?</p><p>Applying <span class=\"fl-inline\">D</span> first leaves the input unchanged. The swap then gives the equal sum of the zero and negative states. Applying the swap first puts an amplitude where the phase plate can act.</p><span class=\"fl-display\">\\begin{aligned}SD|\\psi\\rangle&amp;=(|0\\rangle+|-\\rangle)/\\sqrt2,\\\\DS|\\psi\\rangle&amp;=(-|0\\rangle+|-\\rangle)/\\sqrt2.\\end{aligned}</span><p>The two outputs are orthogonal. A filter matched to the first transmits that state with probability one and rejects the second. The rightmost operator in each product describes the first physical action.</p>",
    "heading": "Worked example - When the order of two devices can be measured",
    "kind": "example"
   },
   {
    "body": "<p>Could an ordinary analyzer in the original <span class=\"fl-inline\">+,0,-</span> basis distinguish these two output states? Why was the untouched negative component useful?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The original analyzer sees the same populations <span class=\"fl-inline\">(0,1/2,1/2)</span> in both cases. The negative component supplies a phase reference. Without it, changing only the sign of a lone zero component would produce a common phase with no observable effect on that state.</p>"
   },
   {
    "heading": "Self-check · Measuring only the square",
    "kind": "check",
    "body": "<p>Prepare <span class=\"fl-inline\">(|+\\rangle+|-\\rangle)/\\sqrt2</span>. Compare the probability of returning to this state after an ideal measurement of <span class=\"fl-inline\">S_z^2</span> alone and after a measurement that also records the sign but leaves the sign unread.</p>",
    "answer": "<p>The state lies entirely in the <span class=\"fl-inline\">\\hbar^2</span> eigenspace of <span class=\"fl-inline\">S_z^2</span>. The projector onto that whole space preserves both amplitudes and their relative phase, so the return probability is one.</p><p>Recording the sign leaves two orthogonal records. Ignoring the records means averaging the two return probabilities,</p><span class=\"fl-display\">P_{\\rm return}=\\tfrac12|\\langle\\psi|+\\rangle|^2+\\tfrac12|\\langle\\psi|-\\rangle|^2=\\tfrac12.</span><p>The squared spin has the same value in both experiments. The sign measurement removes the coherence inside that eigenspace.</p>"
   }
  ]
 },
 {
  "id": "7",
  "title": "Transforming to a different base",
  "page": 15,
  "groups": [
   {
    "body": "<p>How are state components and operator matrices changed between spin bases without changing physical predictions?</p>"
   },
   {
    "body": "<p>Put the old basis <span class=\"fl-inline\">S</span> in column order <span class=\"fl-inline\">+,0,-</span> and the new basis <span class=\"fl-inline\">T</span> in the same row order. The overlap matrix is <span class=\"fl-inline\">U_{mr}=\\langle mT|rS\\rangle</span>. For a passive change of axes through angle <span class=\"fl-inline\">\\alpha</span> about <span class=\"fl-inline\">y</span>, define</p><span class=\"fl-display\">a=\\frac{1+\\cos\\alpha}{2},\\quad q=\\frac{1-\\cos\\alpha}{2},</span><span class=\"fl-display\">b=\\frac{\\sin\\alpha}{\\sqrt2},\\quad c=\\cos\\alpha.</span><p>The three rows of the real matrix <span class=\"fl-inline\">U=d(\\alpha)</span> are</p><span class=\"fl-display\">(d_{++},d_{+0},d_{+-})=(a,b,q),\\quad (d_{0+},d_{00},d_{0-})=(-b,c,b),\\quad (d_{-+},d_{-0},d_{--})=(q,-b,a)</span>",
    "heading": "Apparatus, states, and notation"
   },
   {
    "body": "<p>Insert the old basis between <span class=\"fl-inline\">\\langle mT|</span> and <span class=\"fl-inline\">|\\psi\\rangle</span>. The component <span class=\"fl-inline\">C'_m=\\langle mT|\\psi\\rangle</span> becomes</p><span class=\"fl-display\">C'_m=\\sum_r\\langle mT|rS\\rangle C_r.</span><p>Thus <span class=\"fl-inline\">C'=UC</span>. Completeness of the new basis gives <span class=\"fl-inline\">U^\\dagger U=I</span>. Applying the same rule to <span class=\"fl-inline\">A|\\psi\\rangle</span> shows that <span class=\"fl-inline\">A'C'=UAC</span>, hence</p><span class=\"fl-display\">A'=UAU^\\dagger.</span><p>Consequently <span class=\"fl-inline\">(C')^\\dagger A'C'=C^\\dagger AC</span>. Rotating the coordinate axes leaves a physical prediction unchanged when all components are transformed together.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A different set of components makes the vector character of spin one explicit. Define</p><span class=\"fl-display\">C_x=-\\frac{C_+-C_-}{\\sqrt2},\\qquad C_z=C_0,</span><span class=\"fl-display\">C_y=-\\frac{i(C_++C_-)}{\\sqrt2}.</span><p>Subtracting the outer rows of <span class=\"fl-inline\">d(\\alpha)</span> and using <span class=\"fl-inline\">a-q=c</span> gives <span class=\"fl-inline\">C'_x=cC_x-\\sin\\alpha\\,C_z</span>. Adding those rows leaves <span class=\"fl-inline\">C_y</span> fixed because <span class=\"fl-inline\">a+q=1</span>. The middle row gives <span class=\"fl-inline\">C'_z=\\sin\\alpha\\,C_x+cC_z</span>. These are precisely the component changes for a passive rotation about <span class=\"fl-inline\">y</span>.</p>",
    "heading": "A Cartesian check on the rotation signs"
   },
   {
    "body": "<p>In this convention a passive rotation of the analyzer through <span class=\"fl-inline\">\\beta</span> about <span class=\"fl-inline\">z</span> gives</p><span class=\"fl-display\">U_z(\\beta)=\\operatorname{diag}(e^{i\\beta},1,e^{-i\\beta}).</span><p>The three original populations stay fixed while their phases change. One can compose <span class=\"fl-inline\">z</span> and <span class=\"fl-inline\">y</span> rotations to describe other orientations. An active rotation of the state by the same angle about the fixed axis uses the inverse matrix. Distinguish the two before interpreting a later projection.</p>",
    "heading": "A turn about the original axis"
   },
   {
    "body": "<p>At <span class=\"fl-inline\">\\alpha=\\pi/2</span> we have <span class=\"fl-inline\">a=q=1/2</span>, <span class=\"fl-inline\">b=1/\\sqrt2</span> and <span class=\"fl-inline\">c=0</span>. The first and third rows each have squared length <span class=\"fl-inline\">1/4+1/2+1/4=1</span>. Their dot product is <span class=\"fl-inline\">1/4-1/2+1/4=0</span>. The middle row has opposite outer entries and a zero center, making it orthogonal to both. Checking the signs this way catches errors that a table of populations would miss.</p>",
    "heading": "Testing the signed rows"
   },
   {
    "body": "<p>A basis transformation can mean passive coordinate change or active physical rotation; the matrices may appear inverse depending on which is intended. Declaring the operation prevents sign and order errors. Physical probabilities are invariant when state, operator, and basis are transformed consistently.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>At <i>θ=0</i>, <i>U=I</i>. Unitarity preserves component norm. Applying a transform and its inverse restores the original components. The <i>+z</i> rotation probabilities sum to one and exchange the outer channels at <i>θ=π</i>.</p>",
    "heading": "Checks and limiting cases"
   },
   {
    "body": "<p>The simple polar-angle column omits azimuthal phases. General rotations use three angles and spin-one rotation matrices. Degenerate subspaces permit extra basis freedom without changing the observable.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Changing coordinates is not the same as physically rotating the state relative to a fixed analyzer. Confusing passive and active transformations reverses matrix order.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Basis changes connect Stern-Gerlach axes, polarization bases, energy and position representations, rotating frames, and quantum-gate descriptions.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-05T-17-20.webp\" alt=\"Basis Transform · x · z · state · x&#x27; · z&#x27; · same state · changing basis changes components, not the physical state\"></button><figcaption>A unitary overlap matrix changes state and operator coordinates while preserving physical probabilities.</figcaption></figure>",
    "heading": "Application"
   },
   {
    "body": "<p>Let <span class=\"fl-inline\">P=|+S\\rangle\\langle+S|</span> and express it in a basis <span class=\"fl-inline\">T</span> obtained by rotating the analyzer through <span class=\"fl-inline\">90^\\circ</span> about <span class=\"fl-inline\">y</span>. Using this lesson's table, the <span class=\"fl-inline\">+S</span> column in the new coordinates is <span class=\"fl-inline\">u=(1/2,-1/\\sqrt2,1/2)^{\\mathsf T}</span>. What is the probability of passing <span class=\"fl-inline\">P</span> for an atom prepared in <span class=\"fl-inline\">|0T\\rangle</span>?</p><p>The projector in <span class=\"fl-inline\">T</span> coordinates is <span class=\"fl-inline\">P'=uu^\\dagger</span>. This outer product acts on a column by taking its overlap with <span class=\"fl-inline\">u</span> and multiplying by <span class=\"fl-inline\">u</span>. The zero state in these coordinates is <span class=\"fl-inline\">e_0=(0,1,0)^{\\mathsf T}</span>.</p><span class=\"fl-display\">e_0^\\dagger P'e_0=|u^\\dagger e_0|^2=|-1/\\sqrt2|^2=\\tfrac12.</span><p>Keeping the old diagonal projector while changing the state coordinates would silently select the <span class=\"fl-inline\">+T</span> channel and give zero for a different experiment.</p>",
    "heading": "Worked example - Transforming a projector along with the state",
    "kind": "example"
   },
   {
    "body": "<p>Apply the transformed projector twice to the same column without renormalizing between applications. How does the result compare with applying it once?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Since <span class=\"fl-inline\">u^\\dagger u=1</span>, the product <span class=\"fl-inline\">(uu^\\dagger)(uu^\\dagger)</span> reduces to <span class=\"fl-inline\">uu^\\dagger</span>. The transmitted amplitude and total probability are unchanged on the second ideal selection. This idempotence holds in every orthonormal basis.</p>"
   },
   {
    "heading": "Self-check · Rotating complex Cartesian components",
    "kind": "check",
    "body": "<p>Start with <span class=\"fl-inline\">C_+=1</span> and <span class=\"fl-inline\">C_0=C_-=0</span>. The axes turn through <span class=\"fl-inline\">\\beta=\\pi/2</span> about <span class=\"fl-inline\">z</span>. Compute <span class=\"fl-inline\">C'_x</span> and <span class=\"fl-inline\">C'_y</span> both from the diagonal phase matrix and by rotating the Cartesian components.</p>",
    "answer": "<p>The positive component gains <span class=\"fl-inline\">e^{i\\pi/2}=i</span>, giving <span class=\"fl-inline\">(i,0,0)</span> in spin coordinates. Substitution in the Cartesian definitions gives</p><span class=\"fl-display\">C'_x=-\\frac i{\\sqrt2},\\qquad C'_y=-\\frac{i(i)}{\\sqrt2}=\\frac1{\\sqrt2}.</span><p>The original Cartesian pair was <span class=\"fl-inline\">(-1/\\sqrt2,-i/\\sqrt2)</span>. A passive quarter turn about <span class=\"fl-inline\">z</span> sends <span class=\"fl-inline\">(C_x,C_y)</span> to <span class=\"fl-inline\">(C_y,-C_x)</span>, reproducing both signs.</p>"
   }
  ]
 },
 {
  "id": "8",
  "title": "Other situations",
  "page": 17,
  "groups": [
   {
    "body": "<p>Which parts of the spin-one analysis are special to angular momentum, and which apply to every three-state quantum system?</p>"
   },
   {
    "body": "<p>A spin-one atom, a particle in three distinct paths and a three-level atom can all have three-component state vectors. The physical meanings of the basis states differ. For an incoherent source that prepares the three orthonormal inputs with equal probabilities, the probability of passing the test for <span class=\"fl-inline\">|\\chi\\rangle</span> after a device <span class=\"fl-inline\">A</span> is the average below.</p><span class=\"fl-display\">P(\\chi )=\\frac13\\sum_{i=1}^3 |\\langle \\chi |A|i\\rangle |^2,\\quad\\sum_{i=1}^n|i\\rangle \\langle  i|=I_n</span>",
    "heading": "Apparatus, states, and notation"
   },
   {
    "body": "<p>For spin one the <b>squared</b> angular momentum has eigenvalue <span class=\"fl-inline\">j(j+1)\\hbar^2=2\\hbar^2</span>. Its components satisfy <span class=\"fl-inline\">[S_x,S_y]=i\\hbar S_z</span> and cyclic permutations. For a magnetic moment proportional to spin, <span class=\"fl-inline\">H=-\\boldsymbol\\mu\\cdot\\mathbf B</span> generates precession in a uniform field. A generic three-state system need not obey this particular rotation law.</p><p>The rules for evolving amplitudes still apply. A time-independent Hermitian Hamiltonian has orthonormal energy eigenstates. In that basis each component evolves by <span class=\"fl-inline\">e^{-iE_jt/\\hbar}</span>. Transforming back can give a time-dependent distribution over the three original states.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>An ideal unpolarized furnace beam has density matrix</p><span class=\"fl-display\">\\rho=\\frac13\\sum_{i=1}^3|i\\rangle\\langle i|=\\frac I3.</span><p>Any unitary change of basis gives <span class=\"fl-inline\">U\\rho U^\\dagger=I/3</span>. Equivalently, insert completeness into the probability sum at the start of this section.</p><span class=\"fl-display\">P(\\chi)=\\frac13\\langle\\chi|AA^\\dagger|\\chi\\rangle.</span><p>If <span class=\"fl-inline\">A</span> is unitary and <span class=\"fl-inline\">\\chi</span> is normalized, the result is <span class=\"fl-inline\">1/3</span>. For a filter with loss, retain <span class=\"fl-inline\">AA^\\dagger</span> when calculating the probability per incident atom.</p>",
    "heading": "Why the unpolarized beam looks the same in every basis"
   },
   {
    "body": "<p>For a system with <span class=\"fl-inline\">n</span> orthogonal basis states, expand the pure state into <span class=\"fl-inline\">n</span> components. A linear device acting within the same space has an <span class=\"fl-inline\">n\\times n</span> matrix. A uniform incoherent mixture has density matrix <span class=\"fl-inline\">I_n/n</span>. A mixture with unequal populations <span class=\"fl-inline\">w_i</span> instead gives</p><span class=\"fl-display\">P(\\chi)=\\sum_i w_i|\\langle\\chi|A|i\\rangle|^2.</span><p>Changing coordinates still preserves physical probabilities. The numerical density matrix for unequal weights can change under that transformation.</p>",
    "heading": "Extending to more states"
   },
   {
    "body": "<p>A coherent equal-weight input has amplitudes <span class=\"fl-inline\">e^{i\\phi_i}/\\sqrt3</span>. Applying the device and testing for <span class=\"fl-inline\">\\chi</span> now gives</p><span class=\"fl-display\">P_{\\rm coh}(\\chi)=\\frac13\\left|\\sum_i e^{i\\phi_i}\\langle\\chi|A|i\\rangle\\right|^2.</span><p>The extra cross terms can enhance or cancel the output. A phase-sensitive experiment can therefore distinguish two sources whose populations agree in the original basis.</p>",
    "heading": "When equal counts hide a difference"
   },
   {
    "body": "<p>The power of quantum machinery lies in its abstraction: systems with different laboratory embodiments share the same state-space calculations. The physical interpretation returns through how devices prepare states, implement transformations, and register outcomes.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>The Casimir value has units of angular momentum squared. Commutators cycle under coordinate rotation. A Hamiltonian proportional to identity produces only global phase. Hermitian Hamiltonians generate unitary evolution.</p>",
    "heading": "Checks and limiting cases"
   },
   {
    "body": "<p>An effective three-state model fails when leakage to other levels, strong driving, decay, or unresolved motional coupling becomes important. Open systems need more than Schrödinger evolution on three components.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Mathematical equivalence of three-dimensional state spaces does not make all qutrits physically identical; allowed controls, noise, and observables depend on implementation.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Spin-one methods transfer to qutrit computing, three-level spectroscopy, polarization of vector particles, rotational states, and coherent population transfer.</p>",
    "heading": "Application"
   },
   {
    "body": "<p>A particle can occupy three equivalent sites <span class=\"fl-inline\">|1\\rangle,|2\\rangle,|3\\rangle</span>. An ideal collector accepts the symmetric state <span class=\"fl-inline\">|s\\rangle=(|1\\rangle+|2\\rangle+|3\\rangle)/\\sqrt3</span>. A source prepares equal magnitudes with phases <span class=\"fl-inline\">0,2\\pi/3,4\\pi/3</span>. What fraction reaches the collector?</p><p>Write <span class=\"fl-inline\">w=e^{2\\pi i/3}</span>. Each preparation amplitude has magnitude <span class=\"fl-inline\">1/\\sqrt3</span> and each collection overlap is <span class=\"fl-inline\">1/\\sqrt3</span>. The total amplitude is</p><span class=\"fl-display\">\\langle s|\\psi\\rangle=\\frac{1+w+w^2}{3}=0.</span><p>The sum vanishes because <span class=\"fl-inline\">w^3=1</span> and <span class=\"fl-inline\">w\\ne1</span>. Every individual site has a nonzero coupling to the collector, yet the coherent state is completely dark at that output. The argument needs only three orthogonal states and a projection.</p>",
    "heading": "Worked example - A three-site system with a dark output",
    "kind": "example"
   },
   {
    "body": "<p>A randomizer now prepares one definite site with equal probability on each run. The site populations are unchanged. What is the new collection probability?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Each definite site has squared overlap <span class=\"fl-inline\">1/3</span> with the symmetric state. Averaging these three probabilities gives <span class=\"fl-inline\">1/3</span>. The original dark result required the phase relation among the three preparation amplitudes, which the random choice removes.</p>"
   },
   {
    "heading": "Self-check · A mask in an unpolarized beam",
    "kind": "check",
    "body": "<p>A mask passes two of three basis states of an unpolarized beam. After the mask, a detector accepts the normalized equal sum of those two states. What fraction of the incident beam arrives, and what fraction of the transmitted beam?</p>",
    "answer": "<p>The two transmitted inputs are incoherent and each has initial weight <span class=\"fl-inline\">1/3</span>. The final detector has squared overlap <span class=\"fl-inline\">1/2</span> with each one. The probability per incident particle is</p><span class=\"fl-display\">P_{\\rm incident}=2\\left(\\frac13\\right)\\left(\\frac12\\right)=\\frac13.</span><p>The mask transmits <span class=\"fl-inline\">2/3</span>, so the probability conditional on transmission is <span class=\"fl-inline\">(1/3)/(2/3)=1/2</span>. The mask leaves an equal mixture of the two states. A pure equal superposition with the detector's phase would instead pass that last test with certainty.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 18,
  "groups": [
   {
    "body": "<p><b>Problem.</b> A pure spin-one beam enters an ideal Stern–Gerlach analyzer along <span class=\"fl-inline\">z</span>. What projection values and spatial channels are possible?</p><p><b>Solution.</b> Expand the spin state as <span class=\"fl-inline\">c_+|{+}z\\rangle+c_0|0z\\rangle+c_-|{-}z\\rangle</span>. The analyzer separates the eigenvalues of <span class=\"fl-inline\">S_z</span>.</p><span class=\"fl-display\">S_z|mz\\rangle=m\\hbar|mz\\rangle,\\qquad m=+1,0,-1.</span><p>The three possible channels carry fractions <span class=\"fl-inline\">|c_+|^2,|c_0|^2,|c_-|^2</span>. The central beam represents a measured zero projection. A channel with zero coefficient is empty.</p><p><b>Check.</b> Normalization makes the fractions sum to one. The same count <span class=\"fl-inline\">2s+1</span> gives two possible beams for spin one-half.</p>",
    "heading": "Worked Example 1 - Three Stern-Gerlach channels",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Atoms selected in <span class=\"fl-inline\">|0z\\rangle</span> immediately enter another ideal <span class=\"fl-inline\">z</span> analyzer. What fractions reach the three outputs?</p><p><b>Solution.</b> The first filter prepares a normalized eigenstate. Orthogonality of the second analyzer’s basis gives</p><span class=\"fl-display\">P(mz\\mid0z)=|\\langle mz|0z\\rangle|^2=\\delta_{m0}.</span><p>In the order <span class=\"fl-inline\">+,0,-</span> the fractions are <span class=\"fl-inline\">(0,1,0)</span>. These are fractions of the selected beam.</p><p><b>Check.</b> If only 30% of the original atoms passed the first filter, 30% of the original beam reaches the second central port. A rotation or stray field between devices could change that result.</p>",
    "heading": "Worked Example 2 - Repeat a selected filter",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Prepare <span class=\"fl-inline\">|{+}z\\rangle</span> and analyze along <span class=\"fl-inline\">x</span>. What are the three probabilities?</p><p><b>Solution.</b> For an axis at angle <span class=\"fl-inline\">\\theta</span> the first column of the chapter’s spin-one basis transformation gives amplitudes</p><span class=\"fl-display\">\\left(\\frac{1+\\cos\\theta}{2},-\\frac{\\sin\\theta}{\\sqrt2},\\frac{1-\\cos\\theta}{2}\\right).</span><p>At <span class=\"fl-inline\">\\theta=\\pi/2</span> these are <span class=\"fl-inline\">(1/2,-1/\\sqrt2,1/2)</span>. Squaring gives <span class=\"fl-inline\">(1/4,1/2,1/4)</span>, symmetric in the outer channels and summing to one.</p><p><b>Extension.</b> An incoherent mixture of the three <span class=\"fl-inline\">x</span> states in these proportions passes the same <span class=\"fl-inline\">x</span> test. Its <span class=\"fl-inline\">+z</span> probability is <span class=\"fl-inline\">(1/4)^2+(1/2)^2+(1/4)^2=3/8</span>, whereas the original preparation gives one.</p>",
    "heading": "Worked Example 3 - Rotate a plus state by ninety degrees",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Prepare <span class=\"fl-inline\">|{+}z\\rangle</span> and analyze along <span class=\"fl-inline\">\\mathbf n=-\\hat{\\mathbf z}</span>. Which projection label is certain?</p><p><b>Solution.</b> Reversing the axis changes the projection operator to <span class=\"fl-inline\">S_{\\mathbf n}=-S_z</span>. Hence</p><span class=\"fl-display\">S_{\\mathbf n}|{+}z\\rangle=-\\hbar|{+}z\\rangle.</span><p>The label is <span class=\"fl-inline\">m_{\\mathbf n}=-1</span>. Equivalently, the spin-one column at <span class=\"fl-inline\">\\theta=\\pi</span> gives probabilities <span class=\"fl-inline\">(0,0,1)</span> in descending order of <span class=\"fl-inline\">m_{\\mathbf n}</span>.</p><p><b>Check.</b> Reversing only the field gradient while keeping the quantization axis fixed reverses the spatial deflections. The projection eigenvalue referred to that fixed axis is unchanged.</p>",
    "heading": "Worked Example 4 - Reverse analyzer axis",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Send a beam selected in <span class=\"fl-inline\">|0x\\rangle</span> into a <span class=\"fl-inline\">z</span> analyzer. Find the three output probabilities.</p><p><b>Solution.</b> Up to a common phase write <span class=\"fl-inline\">|0x\\rangle=(|{+}z\\rangle-|{-}z\\rangle)/\\sqrt2</span>. Squaring the components in <span class=\"fl-inline\">+,0,-</span> order gives</p><span class=\"fl-display\">(P_+,P_0,P_-)=(1/2,0,1/2).</span><p><b>Extension.</b> Insert <span class=\"fl-inline\">e^{i\\delta}</span> on the negative component. The <span class=\"fl-inline\">z</span> fractions stay fixed, but projection back onto <span class=\"fl-inline\">|0x\\rangle</span> gives <span class=\"fl-inline\">|(1+e^{i\\delta})/2|^2=\\cos^2(\\delta/2)</span>. A phase of <span class=\"fl-inline\">\\pi</span> closes that return channel.</p>",
    "heading": "Worked Example 5 - Select zero along x then analyze z",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Split <span class=\"fl-inline\">|{+}z\\rangle</span> into the three <span class=\"fl-inline\">x</span> components and recombine with the inverse device. How often does a final <span class=\"fl-inline\">z</span> test return the input?</p><p><b>Solution.</b> With all channels coherent and correctly phased, inserting the <span class=\"fl-inline\">x</span> channels is a resolution of the identity.</p><span class=\"fl-display\">\\sum_m|mx\\rangle\\langle mx|{+}z\\rangle=|{+}z\\rangle.</span><p>The return probability is one. The three return amplitudes are the squared overlaps <span class=\"fl-inline\">1/4,1/2,1/4</span>.</p><p><b>Extension.</b> Blocking <span class=\"fl-inline\">0x</span> leaves return amplitude <span class=\"fl-inline\">1/4+1/4=1/2</span>. Thus <span class=\"fl-inline\">1/4</span> of the original beam returns. Only half the input survives the block, so the return probability among survivors is <span class=\"fl-inline\">1/2</span>.</p>",
    "heading": "Worked Example 6 - Coherent completeness restoration",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Normalize the column <span class=\"fl-inline\">(1,i,2)^{\\mathsf T}</span> in the ordered <span class=\"fl-inline\">z</span> basis and find the channel probabilities.</p><p><b>Solution.</b> The inner product conjugates the first copy of the vector, so <span class=\"fl-inline\">(-i)i=1</span>. The squared norm is <span class=\"fl-inline\">1+1+4=6</span>.</p><span class=\"fl-display\">c=\\frac{1}{\\sqrt6}\\begin{pmatrix}1\\\\i\\\\2\\end{pmatrix},\\qquad (P_+,P_0,P_-)=(1/6,1/6,2/3).</span><p><b>Check.</b> The fractions add to one. Replacing <span class=\"fl-inline\">c</span> by <span class=\"fl-inline\">e^{i\\chi}c</span> preserves the probability of any projection because every amplitude acquires the same factor. A change confined to the middle component can be detected after mixing.</p>",
    "heading": "Worked Example 7 - Normalize a qutrit state",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For the state <span class=\"fl-inline\">(1,i,2)^{\\mathsf T}/\\sqrt6</span>, find the mean and variance of <span class=\"fl-inline\">S_z</span>.</p><p><b>Solution.</b> Weight the eigenvalues and their squares by the probabilities <span class=\"fl-inline\">1/6,1/6,4/6</span>.</p><span class=\"fl-display\">\\begin{aligned}\\langle S_z\\rangle&amp;=\\hbar(1/6-4/6)=-\\hbar/2,\\\\\\langle S_z^2\\rangle&amp;=\\hbar^2(1/6+4/6)=5\\hbar^2/6.\\end{aligned}</span><span class=\"fl-display\">(\\Delta S_z)^2=\\langle S_z^2\\rangle-\\langle S_z\\rangle^2=\\tfrac7{12}\\hbar^2.</span><p><b>Check.</b> The negative mean reflects the more heavily occupied <span class=\"fl-inline\">-\\hbar</span> channel. A single measurement still gives one of <span class=\"fl-inline\">+\\hbar,0,-\\hbar</span>.</p>",
    "heading": "Worked Example 8 - Expectation of the z-spin component",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Three coherent channels each contribute <span class=\"fl-inline\">A</span> to one output. What happens if a phase <span class=\"fl-inline\">\\pi</span> is put on one channel?</p><p><b>Solution.</b> Before the phase shift the total amplitude is <span class=\"fl-inline\">3A</span>. Since <span class=\"fl-inline\">e^{i\\pi}=-1</span>, the shifted amplitude is <span class=\"fl-inline\">A+A-A=A</span>.</p><span class=\"fl-display\">P_{\\rm before}=9|A|^2,\\qquad P_{\\rm after}=|A|^2.</span><p>For nonzero <span class=\"fl-inline\">A</span> the selected count drops by a factor of nine even though no individual channel intensity changes.</p><p><b>Check.</b> A common phase preserves the original result. With three orthogonal records the unsorted probability is instead <span class=\"fl-inline\">3|A|^2</span> for either phase setting.</p>",
    "heading": "Worked Example 9 - One-channel phase shift",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A normalized component column <span class=\"fl-inline\">c</span> is transformed to <span class=\"fl-inline\">Uc</span> by a unitary matrix. Show that it remains normalized.</p><p><b>Solution.</b> Hermitian conjugation reverses the order of factors. Apply <span class=\"fl-inline\">U^\\dagger U=I</span> between the two copies of <span class=\"fl-inline\">c</span>.</p><span class=\"fl-display\">(Uc)^\\dagger(Uc)=c^\\dagger U^\\dagger Uc=c^\\dagger c=1.</span><p>Replacing the left copy by another column <span class=\"fl-inline\">b</span> proves that <span class=\"fl-inline\">(Ub)^\\dagger(Uc)=b^\\dagger c</span> as well.</p><p><b>Check.</b> A filter passing only the middle channel has <span class=\"fl-inline\">F=\\operatorname{diag}(0,1,0)</span>. Its output norm squared is <span class=\"fl-inline\">|c_0|^2</span>, the transmission probability. Divide by the output norm to describe the surviving state when transmission is nonzero.</p>",
    "heading": "Worked Example 10 - Unitary norm preservation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Prepare <span class=\"fl-inline\">|{+}z\\rangle</span> and choose an analyzer axis at <span class=\"fl-inline\">60^\\circ</span> to <span class=\"fl-inline\">z</span>. Find all three probabilities.</p><p><b>Solution.</b> At <span class=\"fl-inline\">\\theta=60^\\circ</span> the outer amplitudes have magnitudes <span class=\"fl-inline\">(1\\pm\\cos\\theta)/2</span>, giving <span class=\"fl-inline\">3/4</span> and <span class=\"fl-inline\">1/4</span>. The middle magnitude is <span class=\"fl-inline\">\\sin\\theta/\\sqrt2</span>.</p><span class=\"fl-display\">P_+=\\frac9{16},\\qquad P_0=\\frac12\\sin^2 60^\\circ=\\frac38,\\qquad P_-=\\frac1{16}.</span><p><b>Check.</b> The numerators over sixteen add to <span class=\"fl-inline\">9+6+1=16</span>. Rotating the analyzer azimuth about <span class=\"fl-inline\">z</span> leaves the fractions unchanged because the prepared <span class=\"fl-inline\">S_z</span> eigenstate acquires only a common phase under rotations about that axis.</p>",
    "heading": "Worked Example 11 - Basis probabilities for a tilted analyzer",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A three-state system has <span class=\"fl-inline\">H=E_0I</span>. Find its evolution and the effect on measurement probabilities.</p><p><b>Solution.</b> Every component obeys the same equation <span class=\"fl-inline\">i\\hbar\\dot c_j=E_0c_j</span>. Thus</p><span class=\"fl-display\">|\\psi(t)\\rangle=e^{-iE_0t/\\hbar}|\\psi(0)\\rangle.</span><p>The multiplier has unit modulus. Its phase cancels from every fixed projection probability.</p><p><b>Extension.</b> Give two channels energies <span class=\"fl-inline\">E_1,E_2</span> and start with their equal superposition. Projecting back gives</p><span class=\"fl-display\">P_{\\rm return}=\\left|\\frac{e^{-iE_1t/\\hbar}+e^{-iE_2t/\\hbar}}2\\right|^2=\\cos^2\\!\\left(\\frac{(E_2-E_1)t}{2\\hbar}\\right).</span><p>For equal energies this reduces to one at all times.</p>",
    "heading": "Worked Example 12 - Hamiltonian global phase",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two inputs reach <span class=\"fl-inline\">0T</span> with probabilities <span class=\"fl-inline\">0.20</span> and <span class=\"fl-inline\">0.45</span>. From <span class=\"fl-inline\">0T</span> a final analyzer gives <span class=\"fl-inline\">P({+}R)=1/4</span> and <span class=\"fl-inline\">P(0R)=1/2</span>. Compare joint and conditional results.</p><p><b>Solution.</b> Write <span class=\"fl-inline\">p</span> for the first transmission fraction. Multiply by each final fraction to obtain probabilities per incident atom.</p><span class=\"fl-display\">\\big(P(0T,{+}R),P(0T,0R)\\big)=p(1/4,1/2).</span><p>The pairs are <span class=\"fl-inline\">(0.05,0.10)</span> and <span class=\"fl-inline\">(0.1125,0.225)</span>. Dividing each pair by its own <span class=\"fl-inline\">p</span> restores <span class=\"fl-inline\">(1/4,1/2)</span>. The first-to-second ratio is <span class=\"fl-inline\">1/2</span> for both inputs.</p><p><b>Extension.</b> With two coherent middle paths, an output can have amplitude <span class=\"fl-inline\">a_1b_1+a_2b_2</span>. For equal <span class=\"fl-inline\">b_1,b_2</span>, changing the input from <span class=\"fl-inline\">a_2=a_1</span> to <span class=\"fl-inline\">a_2=-a_1</span> closes that output, even at the same total transmitted norm.</p>",
    "heading": "Worked Example 13 - Selected-channel conditional ratio",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Rotate a wide-open <span class=\"fl-inline\">T</span> apparatus through <span class=\"fl-inline\">90^\\circ</span> about <span class=\"fl-inline\">y</span>. With input <span class=\"fl-inline\">+S</span> and final test <span class=\"fl-inline\">0S</span>, find the channel products and the effect of a phase <span class=\"fl-inline\">\\delta</span> on <span class=\"fl-inline\">-T</span>.</p><p><b>Solution.</b> In the signed rotation table, multiply the <span class=\"fl-inline\">+S</span> column by the conjugated <span class=\"fl-inline\">0S</span> column entry by entry. In <span class=\"fl-inline\">+T,0T,-T</span> order this gives</p><span class=\"fl-display\">\\left(\\frac1{2\\sqrt2},\\,0,\\,-\\frac1{2\\sqrt2}\\right).</span><p>The middle product vanishes. The first path alone contributes probability <span class=\"fl-inline\">1/8</span> per incident atom. Opening the last path with no phase shift cancels the first.</p><span class=\"fl-display\">P(0S)=\\left|\\frac{1-e^{i\\delta}}{2\\sqrt2}\\right|^2=\\frac{1-\\cos\\delta}{4}.</span><p><b>Check.</b> The result reaches <span class=\"fl-inline\">1/2</span> at <span class=\"fl-inline\">\\delta=\\pi</span>. Choosing the opposite phase for the final <span class=\"fl-inline\">0S</span> bra reverses both nonzero signs, as in the practice problem, and leaves the same fringe.</p>",
    "heading": "Worked Example 14 - Opening all channels can close one output",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Device <span class=\"fl-inline\">A</span> swaps <span class=\"fl-inline\">+S</span> and <span class=\"fl-inline\">0S</span>. Device <span class=\"fl-inline\">B</span> applies factors <span class=\"fl-inline\">(1,i,-1)</span> in <span class=\"fl-inline\">+,0,-</span> order. Find the series matrix and a test that distinguishes the two orders.</p><p><b>Solution.</b> Acting on <span class=\"fl-inline\">(x,y,z)^{\\mathsf T}</span>, the swap followed by the phases gives <span class=\"fl-inline\">(y,ix,-z)^{\\mathsf T}</span>. The opposite order gives <span class=\"fl-inline\">(iy,x,-z)^{\\mathsf T}</span>.</p><span class=\"fl-display\">BA=\\begin{pmatrix}0&amp;1&amp;0\\\\i&amp;0&amp;0\\\\0&amp;0&amp;-1\\end{pmatrix},\\qquad AB=\\begin{pmatrix}0&amp;i&amp;0\\\\1&amp;0&amp;0\\\\0&amp;0&amp;-1\\end{pmatrix}.</span><p><b>Check.</b> Send in <span class=\"fl-inline\">(1,1,0)^{\\mathsf T}/\\sqrt2</span>. The two normalized outputs are proportional to <span class=\"fl-inline\">(1,i,0)</span> and <span class=\"fl-inline\">(i,1,0)</span>, with inner product <span class=\"fl-inline\">(i-i)/2=0</span>. Projection onto the first output therefore identifies the order with certainty.</p>",
    "heading": "Worked Example 15 - Compose two apparatus matrices",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Evaluate the spin-one <span class=\"fl-inline\">y</span>-axis basis transformation at <span class=\"fl-inline\">\\alpha=\\pi/2</span>. What is the result of applying it twice?</p><p><b>Solution.</b> With rows in the new basis, put <span class=\"fl-inline\">a=q=1/2</span>, <span class=\"fl-inline\">b=1/\\sqrt2</span> and <span class=\"fl-inline\">c=0</span> into the signed table.</p><span class=\"fl-display\">D=\\begin{pmatrix}1/2&amp;1/\\sqrt2&amp;1/2\\\\-1/\\sqrt2&amp;0&amp;1/\\sqrt2\\\\1/2&amp;-1/\\sqrt2&amp;1/2\\end{pmatrix}.</span><p>All rows have unit norm. The first two have dot product <span class=\"fl-inline\">-1/(2\\sqrt2)+1/(2\\sqrt2)=0</span>, and the other pairs also cancel. Multiplication gives</p><span class=\"fl-display\">D^2=\\begin{pmatrix}0&amp;0&amp;1\\\\0&amp;-1&amp;0\\\\1&amp;0&amp;0\\end{pmatrix}=D_y(\\pi).</span><p>The outer channels exchange and the central amplitude changes sign, a phase that a later recombination can reveal.</p>",
    "heading": "Worked Example 16 - Signed spin-one rotation at ninety degrees",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A test bra has components <span class=\"fl-inline\">(1,1,-1)/\\sqrt3</span>. Compare its success probability for an unpolarized mixture and a coherent equal superposition of the three basis states.</p><p><b>Solution.</b> The mixture chooses each basis state with probability <span class=\"fl-inline\">1/3</span>. For the coherent input each amplitude is <span class=\"fl-inline\">1/\\sqrt3</span>, so the three products must be added first.</p><span class=\"fl-display\">P_{\\rm mix}=\\tfrac13(\\tfrac13+\\tfrac13+\\tfrac13)=\\tfrac13,\\qquad P_{\\rm pure}=\\left|\\frac{1+1-1}{3}\\right|^2=\\tfrac19.</span><p><b>Check.</b> Change the final minus sign to plus. The mixture still gives <span class=\"fl-inline\">1/3</span> while the pure state now passes with probability one, despite identical direct-basis populations.</p>",
    "heading": "Worked Example 17 - Unpolarized mixture versus equal superposition",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> How many ideal outputs does a spin-one Stern-Gerlach analyzer have?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Three channels are available because <span class=\"fl-inline\">m</span> takes the three values <span class=\"fl-inline\">+1,0,-1</span>. A particular input may leave some channels empty. Visibility of all three spots depends on preparation and spatial resolution.</p>"
   },
   {
    "body": "<p><b>Question.</b> What does selecting one channel do?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> It prepares the corresponding normalized analyzer eigenstate among the transmitted atoms. The fraction transmitted is the incoming squared projection on that channel. A downstream probability conditioned on transmission uses only those survivors.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why can an intermediate analyzer alter a later result?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Selecting <span class=\"fl-inline\">0x</span> prepares a new state with equal probabilities for <span class=\"fl-inline\">+z</span> and <span class=\"fl-inline\">-z</span>. Recording all <span class=\"fl-inline\">x</span> channels also destroys their relative coherence in the unsorted beam. Perfect coherent recombination without a record can recover the original state.</p>"
   },
   {
    "body": "<p><b>Question.</b> What is a base state?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A basis state is one member of a complete orthonormal set. Each overlap <span class=\"fl-inline\">c_j=\\langle j|\\psi\\rangle</span> gives the coefficient of <span class=\"fl-inline\">|j\\rangle</span> in the expansion <span class=\"fl-inline\">|\\psi\\rangle=\\sum_j c_j|j\\rangle</span>.</p>"
   },
   {
    "body": "<p><b>Question.</b> Do equal channel intensities fix the state?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Intensities give <span class=\"fl-inline\">|c_j|^2</span> but omit relative phases. Changing one sign can leave all separated counts unchanged and cut a recombined count by a factor of nine for three equal contributions.</p>"
   },
   {
    "body": "<p><b>Question.</b> What does a unitary matrix preserve?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A unitary transformation preserves inner products because <span class=\"fl-inline\">U^\\dagger U=I</span>. Taking the two input vectors equal proves conservation of total probability. Taking them orthogonal shows that they remain perfectly distinguishable.</p>"
   },
   {
    "body": "<p><b>Question.</b> How do passive and active rotations differ?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A passive rotation expresses the same state in rotated axes. An active rotation changes the state relative to fixed axes. If the new basis kets are <span class=\"fl-inline\">U|j\\rangle</span>, the passive component map is <span class=\"fl-inline\">U^\\dagger</span>, inverse to the active map <span class=\"fl-inline\">U</span>.</p>"
   },
   {
    "body": "<p><b>Question.</b> What transfers from spin one to any qutrit?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Any three-level system uses normalized complex columns, orthonormal bases, Hermitian observables and unitary closed evolution. Projection probabilities follow from squared overlaps. The particular spin rotation table requires the spin-one representation.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 28,
  "groups": [
   {
    "body": "<p>Spin one is not a classical arrow restricted to three orientations; it is a three-dimensional quantum representation for every analyzer axis. The zero SG channel is a genuine eigenvalue, not a failed interaction. A selected filter changes preparation, while a coherent splitter whose channels are perfectly recombined need not act as a measurement. Equal channel intensities do not specify relative phases. A component column is not a classical probability vector, and an expectation value need not be a possible single-shot outcome. Finally, passive coordinate transformation and active physical rotation are different operations and must not be mixed.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>A spin-one analyzer yields three projection outcomes and can select any one as a downstream preparation. Rotated axes give characteristic three-channel probabilities, and serial filters expose noncommuting bases. Coherent intermediate channels add as amplitudes; recorded channels form mixtures. Every pure state is a normalized three-component complex vector in any chosen base. Hermitian operators define observables, unitary matrices define closed transformations, and projection amplitudes produce probabilities. Unitary basis changes preserve the abstract state and all predictions. These rules transfer to general qutrits, while angular-momentum rotations and commutators remain spin-specific.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">S_S|mS\\rangle =m\\hbar |mS\\rangle ,\\quad m=+1,0,-1,\\quad P(+S\\mid+S)=P(0S\\mid0S)=P(-S\\mid-S)=1</span>",
    "heading": "5-1 Filtering atoms with a Stern-Gerlach apparatus"
   },
   {
    "body": "<span class=\"fl-display\">T_{ji}=\\langle  jT|iS\\rangle ,\\quad\\sum_{j=+,0,-}|T_{ji}|^2=1,\\quad P(jT\\mid iS)=|T_{ji}|^2</span>",
    "heading": "5-2 Experiments with filtered atoms"
   },
   {
    "body": "<span class=\"fl-display\">P(rR,tT\\mid sS)=|\\langle  rR|tT\\rangle |^2|\\langle  tT|sS\\rangle |^2,\\quad\\frac{P(rR,tT\\mid sS)}{P(qR,tT\\mid sS)}=\\frac{|\\langle  rR|tT\\rangle |^2}{|\\langle  qR|tT\\rangle |^2}</span>",
    "heading": "5-3 Stern-Gerlach filters in series"
   },
   {
    "body": "<span class=\"fl-display\">\\langle  j|i\\rangle =\\delta _{ij},\\quad\\langle \\chi |\\phi \\rangle =\\sum_i\\langle \\chi |i\\rangle \\langle  i|\\phi \\rangle ,\\quad\\langle \\phi |\\chi \\rangle =\\langle \\chi |\\phi \\rangle ^*</span>",
    "heading": "5-4 Base states"
   },
   {
    "body": "<span class=\"fl-display\">\\sum_i\\langle  0S|iT\\rangle \\langle  iT|{+}S\\rangle =0,\\quad\\sum_i\\langle {+}S|iT\\rangle \\langle  iT|{+}S\\rangle =1</span>",
    "heading": "5-5 Interfering amplitudes"
   },
   {
    "body": "<span class=\"fl-display\">\\langle \\chi |A|\\phi \\rangle =\\sum_{i,j}\\langle \\chi |j\\rangle  A_{ji}\\langle  i|\\phi \\rangle ,\\quad C_{ji}=\\sum_k B_{jk} A_{ki},\\quad C=BA</span>",
    "heading": "5-6 The machinery of quantum mechanics"
   },
   {
    "body": "<span class=\"fl-display\">(d_{++},d_{+0},d_{+-})=(a,b,q),\\quad (d_{0+},d_{00},d_{0-})=(-b,c,b),\\quad (d_{-+},d_{-0},d_{--})=(q,-b,a)</span>",
    "heading": "5-7 Transforming to a different base"
   },
   {
    "body": "<span class=\"fl-display\">P(\\chi )=\\frac13\\sum_{i=1}^3 |\\langle \\chi |A|i\\rangle |^2,\\quad\\sum_{i=1}^n|i\\rangle \\langle  i|=I_n</span>",
    "heading": "5-8 Other situations"
   },
   {
    "body": "<ul><li><b>Stern-Gerlach analyzer.</b> A nonuniform magnetic apparatus spatially separating magnetic-moment projection eigenstates.</li><li><b>Spin one.</b> The angular-momentum representation with <i>j=1</i> and three component outcomes.</li><li><b>Filter.</b> An analyzer plus channel selection that transmits and prepares one outcome.</li><li><b>Base states.</b> An orthonormal complete set used as coordinates for a state.</li><li><b>Completeness.</b> The identity resolution obtained by summing projectors over a full basis.</li><li><b>State vector.</b> A normalized complex vector encoding preparation amplitudes.</li><li><b>Projector.</b> An operator selecting an outcome subspace.</li><li><b>Hermitian operator.</b> An observable operator with real eigenvalues and orthogonal eigenspaces.</li><li><b>Unitary operator.</b> A norm- and inner-product-preserving closed transformation.</li><li><b>Expectation value.</b> The ensemble mean ⟨<i>ψ|A|ψ</i>⟩.</li><li><b>Relative phase.</b> A component-phase difference observable after basis mixing.</li><li><b>Coherent recombination.</b> Rejoining alternative channels while preserving their phase relationship and erasing path distinction.</li><li><b>Basis transformation.</b> A unitary change of state and operator coordinates.</li><li><b>Active rotation.</b> A physical transformation of the state relative to fixed apparatus.</li><li><b>Qutrit.</b> A general three-level quantum information system.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
