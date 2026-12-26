Feynman.add('3-06', 'intro', {
 "title": "What changes after a full turn of a spin-half state?",
 "model": true,
 "groups": [
  {
   "body": "<p>A spin-half particle prepared up along <span class=\"fl-inline\">z</span> is rotated about <span class=\"fl-inline\">y</span> through <span class=\"fl-inline\">360^\\circ</span>. A subsequent <span class=\"fl-inline\">z</span> measurement gives up with certainty. Yet if we rotate only one arm of an interferometer, a phase change can still be detected. The distinction is between a spin probability and the sign of an amplitude compared with a reference.</p>"
  },
  {
   "body": "<p>A rotation by angle <span class=\"fl-inline\">\\theta</span> about <span class=\"fl-inline\">y</span> acts through <span class=\"fl-inline\">U_y(\\theta)=\\exp(-i\\theta S_y/\\hbar)</span>. For spin one half, <span class=\"fl-inline\">S_y=(\\hbar/2)\\sigma_y</span>, with the Pauli matrix</p><span class=\"fl-display\">\\sigma_y=\\begin{pmatrix}0&amp;-i\\\\i&amp;0\\end{pmatrix},\\qquad \\sigma_y^2=I.</span><p>The square property makes the exponential simple. In its power series all even powers of <span class=\"fl-inline\">\\sigma_y</span> give the identity and all odd powers give <span class=\"fl-inline\">\\sigma_y</span>. The alternating even powers of the angle sum to a cosine, while the odd ones give a sine.</p><span class=\"fl-display\">U_y(\\theta)=I\\cos\\frac{\\theta}{2}-i\\sigma_y\\sin\\frac{\\theta}{2}.</span><p>The half angle comes directly from the spin eigenvalues in the generator. Apply the matrix to the up column <span class=\"fl-inline\">(1,0)^{\\mathsf T}</span>.</p><span class=\"fl-display\">U_y(\\theta)|+\\rangle=\\cos\\frac{\\theta}{2}|+\\rangle+\\sin\\frac{\\theta}{2}|-\\rangle.</span><div class=\"fl-lab\"></div>",
   "heading": "Start from the generator of rotations"
  },
  {
   "body": "<p>At <span class=\"fl-inline\">180^\\circ</span> the up amplitude vanishes and the state is down. At <span class=\"fl-inline\">360^\\circ</span> the down amplitude vanishes and the up amplitude is <span class=\"fl-inline\">-1</span>. At <span class=\"fl-inline\">720^\\circ</span> the up amplitude returns to <span class=\"fl-inline\">+1</span>. A direct up measurement gives probability <span class=\"fl-inline\">\\cos^2(\\theta/2)</span>, so it cannot distinguish the last two cases.</p>",
   "heading": "Compare three rotations"
  },
  {
   "body": "<p>Split a coherent beam into two equal paths. Rotate the spin in only one arm and tune the other phases so that one output is bright before rotation. Its spin amplitude at recombination is <span class=\"fl-inline\">(|+\\rangle+U_y|+\\rangle)/2</span>. Taking the squared norm, including both final spin components, gives</p><span class=\"fl-display\">P_{\\rm bright}=\\tfrac12\\left(1+\\cos\\frac\\theta2\\right).</span><p>At one full turn the two arms cancel at this output. At two turns they reinforce. The sign is observable because it belongs to one branch relative to the other. A global phase multiplying the entire state would cancel out of every probability.</p>",
   "heading": "Supply a phase reference"
  },
  {
   "body": "<p>What happens at the bright port if both arms undergo identical <span class=\"fl-inline\">360^\\circ</span> rotations?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Both arms acquire the same factor <span class=\"fl-inline\">-1</span>. Their relative phase is unchanged, so they still add constructively at the original bright port. The combined state has only an overall sign change.</p>"
  }
 ]
});
