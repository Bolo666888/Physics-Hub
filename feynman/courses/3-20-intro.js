Feynman.add('3-20', 'intro', {
 "title": "How can a quantum average obey Newton’s law?",
 "model": true,
 "groups": [
  {
   "body": "<p>Release a wave packet in a uniform force field. Individual position measurements are distributed over a region. Yet the center of that distribution follows the same parabola as a classical point mass. We can derive its motion without solving for the detailed shape of the wave function.</p>"
  },
  {
   "body": "<p>For a normalized state and a time-independent operator <span class=\"fl-inline\">A</span>, the expectation is <span class=\"fl-inline\">\\langle A\\rangle=\\langle\\psi|A|\\psi\\rangle</span>. Time changes the ket and the conjugate bra. The Schrödinger equation gives <span class=\"fl-inline\">|\\dot\\psi\\rangle=-iH|\\psi\\rangle/\\hbar</span>. Taking the adjoint reverses the sign of <span class=\"fl-inline\">i</span> and uses <span class=\"fl-inline\">H^\\dagger=H</span>.</p><span class=\"fl-display\">\\begin{aligned}\\frac{d\\langle A\\rangle}{dt}&amp;=\\langle\\dot\\psi|A|\\psi\\rangle+\\langle\\psi|A|\\dot\\psi\\rangle\\\\&amp;=\\frac{i}{\\hbar}\\langle HA-AH\\rangle.\\end{aligned}</span><p>The difference <span class=\"fl-inline\">[H,A]=HA-AH</span> is a commutator. It measures how the order of operations changes the result. An explicitly time-dependent operator would supply an additional term <span class=\"fl-inline\">\\langle\\partial A/\\partial t\\rangle</span>.</p>",
   "heading": "Differentiate an expectation value"
  },
  {
   "body": "<p>Take <span class=\"fl-inline\">H=p^2/(2m)+V(x)</span> with <span class=\"fl-inline\">p=-i\\hbar\\,d/dx</span>. Acting on a smooth test wave function gives <span class=\"fl-inline\">p(x\\psi)-x(p\\psi)=-i\\hbar\\psi</span>, so <span class=\"fl-inline\">[p,x]=-i\\hbar I</span>. Use the product rule for commutators twice.</p><span class=\"fl-display\">[p^2,x]=p[p,x]+[p,x]p=-2i\\hbar p.</span><p>The potential commutes with position. Applying the ordinary derivative product rule also gives <span class=\"fl-inline\">[V,p]=i\\hbar V'(x)</span>. Substituting both results in the expectation equation yields</p><span class=\"fl-display\">\\frac{d\\langle x\\rangle}{dt}=\\frac{\\langle p\\rangle}{m},\\qquad \\frac{d\\langle p\\rangle}{dt}=-\\langle V'(x)\\rangle.</span><div class=\"fl-lab\"></div>",
   "heading": "Evaluate the needed commutators"
  },
  {
   "body": "<p>With <span class=\"fl-inline\">V=-Fx</span> the force is uniform, so its expectation equals <span class=\"fl-inline\">F</span>. Integrate once for momentum and again for position.</p><span class=\"fl-display\">\\langle x\\rangle_t=\\langle x\\rangle_0+\\frac{\\langle p\\rangle_0}{m}t+\\frac{Ft^2}{2m}.</span><p>The example uses <span class=\"fl-inline\">m=1</span>, initial mean velocity 2 and force <span class=\"fl-inline\">-1</span>. The center turns at time 2 even while the wave packet may be spreading. For a nonlinear force, averaging the force over an extended distribution generally differs from evaluating it at the mean position.</p>",
   "heading": "Decide when the classical prediction is exact"
  },
  {
   "body": "<p>For a harmonic potential <span class=\"fl-inline\">V=kx^2/2</span>, does the packet center obey a closed classical oscillator equation even for a broad packet?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Yes. The force is linear, so <span class=\"fl-inline\">-\\langle V'\\rangle=-k\\langle x\\rangle</span>. Combining the two mean equations gives <span class=\"fl-inline\">m\\,d^2\\langle x\\rangle/dt^2=-k\\langle x\\rangle</span>. This is a statement about the center and leaves the changing width to a separate calculation.</p>"
  }
 ]
});
