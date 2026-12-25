Feynman.add('3-07', 'intro', {
 "title": "How can an energy difference act as a clock?",
 "model": true,
 "groups": [
  {
   "body": "<p>An energy eigenstate accumulates phase in time, yet repeated measurements of its energy give the same result. An equally weighted superposition of two such states can give a time-dependent signal even when the Hamiltonian is constant. The measurable clock is the phase difference between the contributions.</p>"
  },
  {
   "body": "<p>For an eigenstate <span class=\"fl-inline\">|j\\rangle</span> of a time-independent Hamiltonian, <span class=\"fl-inline\">H|j\\rangle=E_j|j\\rangle</span>. Its coefficient satisfies <span class=\"fl-inline\">i\\hbar\\,dc_j/dt=E_jc_j</span>. Divide by <span class=\"fl-inline\">i\\hbar</span> to see that the derivative is <span class=\"fl-inline\">-iE_j/\\hbar</span> times the coefficient itself. The solution is</p><span class=\"fl-display\">c_j(t)=c_j(0)e^{-iE_jt/\\hbar}.</span><p>The exponential has unit length. A single eigenstate therefore acquires a common phase, which leaves every probability for a fixed measurement unchanged.</p>",
   "heading": "Evolve one component"
  },
  {
   "body": "<p>Start with <span class=\"fl-inline\">|\\psi(0)\\rangle=(|1\\rangle+|2\\rangle)/\\sqrt2</span> for orthogonal energy eigenstates. Evolve each coefficient and factor out the first phase. With <span class=\"fl-inline\">\\Delta E=E_2-E_1</span>,</p><span class=\"fl-display\">|\\psi(t)\\rangle=\\frac{e^{-iE_1t/\\hbar}}{\\sqrt2}\\left(|1\\rangle+e^{-i\\Delta E t/\\hbar}|2\\rangle\\right).</span><p>The first factor rotates the entire state. The second rotates one component relative to the other. A measurement of energy still gives the two energies with equal probabilities, but an analyzer that recombines those components can reveal their relative angle.</p><div class=\"fl-lab\"></div>",
   "heading": "Compare two rotations in the complex plane"
  },
  {
   "body": "<p>Project onto the starting state. Orthogonality removes the cross overlaps <span class=\"fl-inline\">\\langle1|2\\rangle</span> and <span class=\"fl-inline\">\\langle2|1\\rangle</span>. After dropping the overall phase, the return amplitude is <span class=\"fl-inline\">(1+e^{-i\\Delta E t/\\hbar})/2</span>. Square its magnitude.</p><span class=\"fl-display\">P_{\\rm return}=\\frac{1+\\cos(\\Delta E t/\\hbar)}2=\\cos^2\\left(\\frac{\\Delta E t}{2\\hbar}\\right).</span><p>A relative phase of <span class=\"fl-inline\">\\pi</span> gives a state orthogonal to the initial superposition. A full phase turn takes <span class=\"fl-inline\">T=2\\pi\\hbar/|\\Delta E|=h/|\\Delta E|</span>. For <span class=\"fl-inline\">\\Delta E/h=1</span> GHz the return probability first reaches zero after 0.5 ns and returns to one after 1 ns. This is one way to measure an energy splitting by counting oscillations.</p>",
   "heading": "Calculate the probability of returning"
  },
  {
   "body": "<p>Add the same 2 eV to both assigned energies while leaving their separation unchanged. How does the return signal change?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Each coefficient gains a common factor <span class=\"fl-inline\">e^{-i(2\\,\\mathrm{eV})t/\\hbar}</span>. That factor has unit magnitude and cancels from the probability. Only the energy difference sets the oscillation period.</p>"
  }
 ]
});
