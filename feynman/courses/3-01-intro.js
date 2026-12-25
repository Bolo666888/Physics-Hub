Feynman.add('3-01', 'intro', {
 "title": "What exactly do we count in a two-slit experiment?",
 "model": true,
 "groups": [
  {
   "body": "<p>A detector covers a small patch of a screen behind two slits. Run the source weakly enough to register separate impacts. For every batch, divide the number of hits on the patch by the number of incident electrons. Imagine that the left slit alone gives 4 hits per hundred and the right slit alone gives 9.</p><p>Can we predict the two-slit count from those two numbers? They tell us the sizes of the two contributions. They leave one crucial piece of information undetermined.</p>"
  },
  {
   "body": "<p>In an ideal two-path model, assume opening either route leaves the contribution along the other unchanged. One alternative with amplitude <span class=\"fl-inline\">a</span> gives probability <span class=\"fl-inline\">|a|^2</span>. We may choose the phase of the left amplitude as the reference. The two separate measurements then give</p><span class=\"fl-display\">a_L=\\sqrt{0.04}=0.2,\\qquad a_R=\\sqrt{0.09}\\,e^{i\\phi}=0.3e^{i\\phi}.</span><p>The relative phase <span class=\"fl-inline\">\\phi</span> includes the propagation phases and any phase introduced by the apparatus. A path difference of one wavelength changes it by <span class=\"fl-inline\">2\\pi</span>. The single-slit counts are insensitive to this angle.</p>",
   "heading": "Reconstruct the allowed amplitudes"
  },
  {
   "body": "<p>If both alternatives lead to the same final state with no distinguishing record, add their amplitudes. Multiply the sum by its complex conjugate to find the probability.</p><span class=\"fl-display\">\\begin{aligned}P&amp;=(0.2+0.3e^{i\\phi})(0.2+0.3e^{-i\\phi})\\\\&amp;=0.13+0.12\\cos\\phi.\\end{aligned}</span><p>At equal phase the probability is 0.25. At opposite phase it is 0.01. The smaller amplitude cannot cancel the larger one entirely. A result of just one hit per hundred is therefore compatible with the original separate counts. Each impact is still a whole detection.</p><div class=\"fl-lab\"></div>",
   "heading": "Predict the extremes before running both slits"
  },
  {
   "body": "<p>If a detector leaves perfectly distinct records of the two passages, the final states include those records. Summing the probabilities of the mutually exclusive records gives <span class=\"fl-inline\">0.04+0.09=0.13</span> at the patch. Randomizing the relative phase uniformly also gives 0.13 after averaging. The same mean count can arise by different physical mechanisms.</p><p>All these probabilities refer to one small patch, with the same incident normalization. To predict the whole pattern, repeat the amplitude calculation for every detector position and include other outcomes such as absorption at the screen containing the slits.</p>",
   "heading": "Decide what the experiment can establish"
  },
  {
   "body": "<p>Both paths are open and the long-run probability at the patch is 0.19. Under the coherent model, does this fix the sign of the phase difference?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Solving <span class=\"fl-inline\">0.19=0.13+0.12\\cos\\phi</span> gives <span class=\"fl-inline\">\\cos\\phi=0.5</span>. Both <span class=\"fl-inline\">+\\pi/3</span> and <span class=\"fl-inline\">-\\pi/3</span> modulo <span class=\"fl-inline\">2\\pi</span> give the same value. An additional phase shift with a known sign could distinguish them.</p>"
  }
 ]
});
