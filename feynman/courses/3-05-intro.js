Feynman.add('3-05', 'intro', {
 "title": "How does a tilted spin-one filter divide a beam?",
 "model": true,
 "groups": [
  {
   "body": "<p>Prepare atoms with spin projection <span class=\"fl-inline\">+\\hbar</span> along <span class=\"fl-inline\">z</span>. Send them through a second Stern–Gerlach analyzer tilted by angle <span class=\"fl-inline\">\\theta</span> from the first. Three paths can emerge, labeled <span class=\"fl-inline\">+1,0,-1</span> in units of <span class=\"fl-inline\">\\hbar</span>. The question is how many atoms reach each path.</p><p>A helpful mathematical construction represents spin one by the symmetric states of two spin-half systems. It gives us a manageable derivation of the angle dependence. The construction describes how the state transforms under a rotation, without assuming the atom literally consists of just two spins.</p>"
  },
  {
   "body": "<p>In the analyzer’s basis use <span class=\"fl-inline\">|+\\rangle</span> and <span class=\"fl-inline\">|-\\rangle</span> for spin-half projections. Two positive projections add to <span class=\"fl-inline\">+1</span> and two negative projections add to <span class=\"fl-inline\">-1</span>. For zero projection the symmetric combination is</p><span class=\"fl-display\">|1,0\\rangle=\\frac{|+-\\rangle+|-+\\rangle}{\\sqrt2}.</span><p>The two terms are orthogonal, hence the factor <span class=\"fl-inline\">1/\\sqrt2</span>. The antisymmetric combination belongs to total spin zero and is outside the three-state space used here.</p>",
   "heading": "Build three normalized states"
  },
  {
   "body": "<p>For axes in one plane, an initial spin-half up state resolves into the new basis with coefficient magnitudes <span class=\"fl-inline\">c=\\cos(\\theta/2)</span> and <span class=\"fl-inline\">s=\\sin(\\theta/2)</span>. We choose the phase of the minus state so both coefficients here are positive. The next chapter develops the half-angle rule.</p><p>Expand the product of two identical initial states.</p><span class=\"fl-display\">(c|+\\rangle+s|-\\rangle)^{\\otimes2}=c^2|++\\rangle+cs(|+-\\rangle+|-+\\rangle)+s^2|--\\rangle.</span><p>The middle pair is <span class=\"fl-inline\">\\sqrt2 cs</span> times the normalized zero state. Square the three coefficients to find the output probabilities.</p><span class=\"fl-display\">P_+=c^4,\\qquad P_0=2c^2s^2,\\qquad P_-=s^4.</span><div class=\"fl-lab\"></div>",
   "heading": "Rotate each component and collect like terms"
  },
  {
   "body": "<p>The sum is <span class=\"fl-inline\">(c^2+s^2)^2=1</span>. At zero tilt the analyzer reproduces the initial preparation. At a right angle the fractions are <span class=\"fl-inline\">1/4,1/2,1/4</span>. The expectation of the projection is <span class=\"fl-inline\">\\hbar(P_+-P_-)=\\hbar\\cos\\theta</span>.</p><p>That expectation follows a familiar projection rule, yet the individual measurements remain discrete. A mean of zero at a right angle includes plenty of nonzero results. Recording all three channels distinguishes that mixture from a beam prepared in the zero state of the second analyzer.</p>",
   "heading": "Test the distribution"
  },
  {
   "body": "<p>At a tilt of <span class=\"fl-inline\">60^\\circ</span>, what fraction goes to the zero channel and what is the mean spin projection?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The squared half-angle factors are <span class=\"fl-inline\">c^2=3/4</span> and <span class=\"fl-inline\">s^2=1/4</span>. Hence <span class=\"fl-inline\">P_0=2(3/4)(1/4)=3/8</span>. The other probabilities are <span class=\"fl-inline\">9/16</span> and <span class=\"fl-inline\">1/16</span>, so the mean is <span class=\"fl-inline\">\\hbar(9-1)/16=\\hbar/2</span>.</p>"
  }
 ]
});
