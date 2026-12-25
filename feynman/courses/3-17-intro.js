Feynman.add('3-17', 'intro', {
 "title": "How can a symmetry forbid a transition?",
 "model": true,
 "groups": [
  {
   "body": "<p>A particle can occupy either of two identical sites, left and right. Prepare it in the equal, in-phase superposition. If the Hamiltonian treats the sites identically, the state cannot evolve into the equal superposition with opposite signs. No calculation of a long sequence of tiny time steps is needed. Reflection symmetry settles the question.</p>"
  },
  {
   "body": "<p>Let <span class=\"fl-inline\">P</span> exchange <span class=\"fl-inline\">|L\\rangle</span> and <span class=\"fl-inline\">|R\\rangle</span>. Applying it twice returns the starting state, so <span class=\"fl-inline\">P^2=I</span> and its eigenvalues are <span class=\"fl-inline\">\\pm1</span>. The normalized eigenstates are</p><span class=\"fl-display\">|e\\rangle=\\frac{|L\\rangle+|R\\rangle}{\\sqrt2},\\qquad |o\\rangle=\\frac{|L\\rangle-|R\\rangle}{\\sqrt2}.</span><p>Reflection preserves the even state and reverses the sign of the odd state. Assume the Hamiltonian is invariant under this reflection, <span class=\"fl-inline\">PHP^{-1}=H</span>. Multiplying on the right by <span class=\"fl-inline\">P</span> gives <span class=\"fl-inline\">PH=HP</span>. Reflecting and evolving can be done in either order.</p>",
   "heading": "Represent reflection as an operation"
  },
  {
   "body": "<p>For a constant Hamiltonian the time evolution operator is <span class=\"fl-inline\">U(t)=e^{-iHt/\\hbar}</span>. Because <span class=\"fl-inline\">P</span> commutes with <span class=\"fl-inline\">H</span>, it commutes with every power of <span class=\"fl-inline\">H</span> and therefore with <span class=\"fl-inline\">U</span>. Insert <span class=\"fl-inline\">P^{-1}P</span> into the amplitude for the forbidden change.</p><span class=\"fl-display\">\\begin{aligned}\\langle o|U|e\\rangle&amp;=\\langle o|P^{-1}UP|e\\rangle\\\\&amp;=-\\langle o|U|e\\rangle.\\end{aligned}</span><p>The only number equal to its own negative is zero. An initially even state stays within the even sector. If that sector has several states, the system can still evolve among them.</p><div class=\"fl-lab\"></div>",
   "heading": "Prove the selection rule"
  },
  {
   "body": "<p>Give the left and right sites opposite energy shifts <span class=\"fl-inline\">\\pm bA</span>, with neighboring transfer <span class=\"fl-inline\">-A</span>. In the even and odd basis the Hamiltonian, apart from a common energy, becomes</p><span class=\"fl-display\">H=A\\begin{pmatrix}-1&amp;b\\\\ b&amp;1\\end{pmatrix}.</span><p>Its square is <span class=\"fl-inline\">A^2(1+b^2)I</span>. Separating even and odd powers in the evolution exponential now gives transition probability</p><span class=\"fl-display\">P_o(t)=\\frac{b^2}{1+b^2}\\sin^2\\left(\\frac{At}{\\hbar}\\sqrt{1+b^2}\\right).</span><p>At <span class=\"fl-inline\">b=0</span> the symmetry argument is recovered. At <span class=\"fl-inline\">b=1</span> as much as half the population can become odd. Changing the symmetry changes which outcomes are accessible.</p>",
   "heading": "Break the equality of the sites"
  },
  {
   "body": "<p>Does adding the same energy shift to both sites break the reflection rule?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>A common shift adds a multiple of the identity, which commutes with reflection. It changes only the overall phase of the evolution. The even-to-odd amplitude remains zero.</p>"
  }
 ]
});
