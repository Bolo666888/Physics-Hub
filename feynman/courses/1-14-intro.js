Feynman.add('1-14', 'intro', {
 "title": "Can an energy graph predict which way a particle moves?",
 "model": true,
 "groups": [
  {
   "body": "<p>Imagine a bead on a horizontal rail. A hidden mechanism applies a force depending only on position. You are given a graph of its potential energy <span class=\"fl-inline\">U(x)</span> and asked what happens when the bead is released. A low value of <span class=\"fl-inline\">U</span> alone tells you little about the immediate acceleration. The neighboring values hold the clue.</p>"
  },
  {
   "body": "<p>For a conservative force the work it does during a displacement is the decrease in potential energy. Take a short step <span class=\"fl-inline\">\\Delta x</span> over which the force changes very little. The work is approximately <span class=\"fl-inline\">F(x)\\Delta x</span>. Compare it with the energy change.</p><span class=\"fl-display\">F(x)\\Delta x\\simeq-[U(x+\\Delta x)-U(x)].</span><p>Divide by the signed step and let it shrink to zero. That quotient defines a derivative.</p><span class=\"fl-display\">F(x)=-\\frac{dU}{dx}.</span><p>If the graph rises toward the right, the force points to the left. A bead launched to the right can still climb that rise while it slows. The force fixes the acceleration. Velocity also depends on the bead’s history.</p>",
   "heading": "Use a very small displacement"
  },
  {
   "body": "<p>Try a potential with two valleys. Use <span class=\"fl-inline\">q=x/a</span> to measure position in units of length <span class=\"fl-inline\">a</span>, and let <span class=\"fl-inline\">U_0</span> set the energy scale. The chain rule contributes a factor <span class=\"fl-inline\">1/a</span> because <span class=\"fl-inline\">q</span> changes by that much per unit distance.</p><span class=\"fl-display\">U=U_0(q^2-1)^2,\\qquad F=\\frac{4U_0}{a}q(1-q^2).</span><p>The force vanishes at <span class=\"fl-inline\">q=-1,0,1</span>. Near <span class=\"fl-inline\">q=0</span> a small positive displacement produces a positive force that drives the bead farther away. Just to the right of <span class=\"fl-inline\">q=1</span>, the force is negative and pushes the bead back toward the valley. A small displacement distinguishes unstable and stable equilibria.</p><div class=\"fl-lab\"></div>",
   "heading": "Distinguish three places where the force vanishes"
  },
  {
   "body": "<p>In the graph <span class=\"fl-inline\">a=1</span> m and <span class=\"fl-inline\">U_0=1</span> J. With total energy <span class=\"fl-inline\">E</span> the bead has kinetic energy <span class=\"fl-inline\">K=E-U(x)</span>. A region with <span class=\"fl-inline\">U&gt;E</span> is inaccessible in this classical model because a real speed gives <span class=\"fl-inline\">K\\geq0</span>.</p><p>A bead in the left valley with 0.6 J cannot cross the 1 J barrier. Increasing its energy above 1 J allows passage. Changing the zero of energy shifts <span class=\"fl-inline\">U</span> and <span class=\"fl-inline\">E</span> together and leaves this test unchanged. In several dimensions the same small-step argument gives <span class=\"fl-inline\">\\mathbf F=-\\nabla U</span> when work is independent of path.</p>",
   "heading": "Use the height as well as the slope"
  },
  {
   "body": "<p>A bead sits exactly at the central peak with zero velocity. Does a negative second derivative of <span class=\"fl-inline\">U</span> force it to begin moving immediately?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>At the exact peak <span class=\"fl-inline\">U'=0</span>, so the force vanishes and the ideal unperturbed bead can stay there. Negative curvature means a small displacement makes the force point away from the peak. It describes the response to a disturbance.</p>"
  }
 ]
});
