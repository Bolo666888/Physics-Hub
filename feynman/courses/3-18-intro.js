Feynman.add('3-18', 'intro', {
 "title": "How can two nonzero spins add to exactly zero?",
 "model": true,
 "groups": [
  {
   "body": "<p>Two spin-half particles can be prepared with total angular momentum zero. If their spin components are measured along the same axis, the two signs always oppose. More surprisingly, this is true whatever common axis the experimenters choose. A specific relative sign in the two-particle amplitude makes the prediction possible.</p>"
  },
  {
   "body": "<p>The two product states <span class=\"fl-inline\">|+-\\rangle</span> and <span class=\"fl-inline\">|-+\\rangle</span> both have total <span class=\"fl-inline\">z</span> projection zero. That fact alone leaves two independent possibilities. A state with total spin zero must also be annihilated by the total raising operator <span class=\"fl-inline\">J_+=S_{1+}+S_{2+}</span>.</p><p>Act on <span class=\"fl-inline\">|+-\\rangle</span>. Only the second spin can be raised, giving <span class=\"fl-inline\">\\hbar|++\\rangle</span>. Acting on <span class=\"fl-inline\">|-+\\rangle</span> gives the same result from the first spin. The two raised contributions cancel only if the initial amplitudes have opposite signs and equal magnitudes.</p><span class=\"fl-display\">|s\\rangle=\\frac{|+-\\rangle-|-+\\rangle}{\\sqrt2}.</span><p>The total lowering operator annihilates this state as well. All components of the total angular momentum vanish on it. A common rotation of both spin axes leaves the singlet unchanged, which lets us choose the first analyzer’s direction as the reference axis.</p>",
   "heading": "Identify the state with total spin zero"
  },
  {
   "body": "<p>The first measurement gives either sign with probability one half. Given a positive result, the conditional state of the second particle is down along that first axis. An analyzer rotated through angle <span class=\"fl-inline\">\\theta</span> gives a positive result from that state with probability <span class=\"fl-inline\">\\sin^2(\\theta/2)</span>. The same matching probability holds when the first sign is negative.</p><span class=\"fl-display\">P_{\\rm same}=\\sin^2\\frac\\theta2,\\qquad P_{\\rm opposite}=\\cos^2\\frac\\theta2.</span><p>Label each result by <span class=\"fl-inline\">+1</span> or <span class=\"fl-inline\">-1</span>. Their product is positive for matches and negative for opposite signs. Its average is</p><span class=\"fl-display\">\\langle ab\\rangle=P_{\\rm same}-P_{\\rm opposite}=-\\cos\\theta.</span><div class=\"fl-lab\"></div>",
   "heading": "Rotate the other analyzer"
  },
  {
   "body": "<p>At <span class=\"fl-inline\">60^\\circ</span> the matching fraction is <span class=\"fl-inline\">1/4</span> and the opposite fraction is <span class=\"fl-inline\">3/4</span>. Their correlation is <span class=\"fl-inline\">-1/2</span>. Nevertheless the individual counts at either analyzer are still divided equally between signs. To see this for the second analyzer, average its conditional positive probabilities over the two equally likely first outcomes. The result is <span class=\"fl-inline\">(\\sin^2(\\theta/2)+\\cos^2(\\theta/2))/2=1/2</span>.</p>",
   "heading": "Check a tilted pair"
  },
  {
   "body": "<p>The second analyzer is turned through <span class=\"fl-inline\">180^\\circ</span> relative to the first. Does a singlet now produce opposite labels or matching labels?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The axes themselves are opposite. A spin that is negative relative to the first direction is positive relative to the reversed direction. The formula gives <span class=\"fl-inline\">P_{\\rm same}=\\sin^2(90^\\circ)=1</span>. The physical spin correlation and the conventions for labeling the outputs are consistent.</p>"
  }
 ]
});
