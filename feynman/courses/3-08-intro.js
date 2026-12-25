Feynman.add('3-08', 'intro', {
 "title": "How does a constant Hamiltonian move an atom between two states?",
 "model": true,
 "groups": [
  {
   "body": "<p>Represent two equivalent arrangements of a molecule by orthogonal states <span class=\"fl-inline\">|L\\rangle</span> and <span class=\"fl-inline\">|R\\rangle</span>. In the ammonia example they correspond to the nitrogen atom on opposite sides of the hydrogen plane. Suppose we prepare the molecule in <span class=\"fl-inline\">|L\\rangle</span>. Can it change arrangements with no time-dependent driving field?</p><p>Yes, if the prepared state is a superposition of different energies. The Hamiltonian matrix tells us which combinations have definite energy and how fast their phases separate.</p>"
  },
  {
   "body": "<p>Use a common energy <span class=\"fl-inline\">E_0</span> for either localized configuration. Let the real coupling between them be <span class=\"fl-inline\">-A</span>, with <span class=\"fl-inline\">A&gt;0</span>. In the ordered basis <span class=\"fl-inline\">(L,R)</span> the matrix is</p><span class=\"fl-display\">H=\\begin{pmatrix}E_0&amp;-A\\\\-A&amp;E_0\\end{pmatrix}.</span><p>Multiply <span class=\"fl-inline\">H</span> by the columns <span class=\"fl-inline\">(1,1)^{\\mathsf T}</span> and <span class=\"fl-inline\">(1,-1)^{\\mathsf T}</span>. In the first case the row contributions subtract, giving <span class=\"fl-inline\">E_0-A</span> times the same column. In the second they add, giving <span class=\"fl-inline\">E_0+A</span>. After normalization,</p><span class=\"fl-display\">|s\\rangle=\\frac{|L\\rangle+|R\\rangle}{\\sqrt2},\\qquad |a\\rangle=\\frac{|L\\rangle-|R\\rangle}{\\sqrt2}.</span><p>The symmetric state lies lower in the chosen phase convention. The splitting is <span class=\"fl-inline\">2A</span>.</p>",
   "heading": "Read the matrix entries"
  },
  {
   "body": "<p>Adding these eigenstates gives <span class=\"fl-inline\">|L\\rangle=(|s\\rangle+|a\\rangle)/\\sqrt2</span>. Evolve them with their own phase factors. Projecting onto <span class=\"fl-inline\">R</span> gives a difference, because <span class=\"fl-inline\">\\langle R|a\\rangle</span> has the opposite sign from <span class=\"fl-inline\">\\langle R|s\\rangle</span>.</p><span class=\"fl-display\">c_R(t)=\\frac{e^{-iE_0t/\\hbar}}{2}\\left(e^{iAt/\\hbar}-e^{-iAt/\\hbar}\\right).</span><p>The bracket is <span class=\"fl-inline\">2i\\sin(At/\\hbar)</span>. The sum instead of the difference gives the cosine for <span class=\"fl-inline\">L</span>. Squared magnitudes yield</p><span class=\"fl-display\">P_R=\\sin^2(At/\\hbar),\\qquad P_L=\\cos^2(At/\\hbar).</span><div class=\"fl-lab\"></div>",
   "heading": "Evolve and recombine"
  },
  {
   "body": "<p>The first complete transfer occurs at <span class=\"fl-inline\">At/\\hbar=\\pi/2</span>, or <span class=\"fl-inline\">t=h/(4A)</span>. For <span class=\"fl-inline\">A/h=10</span> GHz this is 25 ps. The probability returns to its starting value after 50 ps. Each energy population has stayed fixed at one half throughout. Their relative phase has changed by a full turn.</p><p>This two-state approximation isolates a pair of configurations and neglects interactions with the surroundings. A strong measurement of the location during the evolution would change the preparation and the subsequent predictions.</p>",
   "heading": "Connect the oscillation to the energy gap"
  },
  {
   "body": "<p>What if the molecule begins in <span class=\"fl-inline\">|s\\rangle</span> instead? Does the same coupling still cause alternating localized populations?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The symmetric state is already an eigenstate of the full Hamiltonian. It only gains a common phase. Both localized probabilities stay at one half, despite the nonzero coupling and energy splitting.</p>"
  }
 ]
});
