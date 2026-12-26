Feynman.add('1-46', 'intro', {
 "title": "Can a tiny ratchet turn thermal noise into work?",
 "model": true,
 "groups": [
  {
   "body": "<p>Imagine a wheel buffeted by molecules on one side of a shaft. A toothed ratchet and a spring-loaded pawl sit on the other side. The teeth seem to permit only forward motion. If the wheel jitters continually, could the device lift a weight forever using one warm bath?</p><p>The pawl itself is made of matter. It also receives thermal kicks. Every process that lets it rise over a tooth has a reverse process in which a fluctuation lifts it and permits a backward step.</p>"
  },
  {
   "body": "<p>Use a deliberately simplified model with a paddle bath at <span class=\"fl-inline\">T_h</span> and a pawl bath at <span class=\"fl-inline\">T_c</span>. Lifting the pawl costs energy <span class=\"fl-inline\">\\epsilon</span>. A forward step must also raise the load by work <span class=\"fl-inline\">w</span>. Model a forward fluctuation as requiring <span class=\"fl-inline\">\\epsilon+w</span> from the hot side, and a backward fluctuation as needing <span class=\"fl-inline\">\\epsilon</span> to lift the pawl from the cold side.</p><p>If the attempt frequencies share a common factor <span class=\"fl-inline\">\\nu</span>, Boltzmann weights give approximate rates</p><span class=\"fl-display\">r_+=\\nu e^{-(\\epsilon+w)/(k_\\mathrm{B}T_h)},\\qquad r_-=\\nu e^{-\\epsilon/(k_\\mathrm{B}T_c)}.</span><p>At equal temperatures and no load the rates match exactly. Adding a load makes the forward step less likely. A weight can then drive the mechanism backward, transferring its energy to the surroundings.</p><div class=\"fl-lab\"></div>",
   "heading": "Count the two activation costs"
  },
  {
   "body": "<p>To reach stall, set the rates equal. Equality of their exponents gives <span class=\"fl-inline\">(\\epsilon+w)/T_h=\\epsilon/T_c</span>. Solve for the work relative to the energy needed for a forward step.</p><span class=\"fl-display\">\\frac w{\\epsilon+w}=1-\\frac{T_c}{T_h}.</span><p>This is the reversible-engine efficiency bound. At exact stall the net step rate vanishes, so approaching this bound costs output power. Positive forward motion in the ideal rate model requires <span class=\"fl-inline\">w</span> below the stall value.</p>",
   "heading": "Find the boundary between forward and reverse"
  },
  {
   "body": "<p>With <span class=\"fl-inline\">\\epsilon/k_\\mathrm{B}=300</span> K, <span class=\"fl-inline\">w/k_\\mathrm{B}=150</span> K and <span class=\"fl-inline\">T_c=300</span> K, the hot side must reach 450 K just to balance the two rates. Above that temperature the forward rate exceeds the backward rate. A real device can also conduct heat directly down the shaft, lowering its efficiency. The two-rate argument isolates the role of the reverse fluctuations.</p>",
   "heading": "Try numbers"
  },
  {
   "body": "<p>An inventor makes the pawl spring much stiffer while keeping both sides at the same temperature. Does suppressing backward slips give a steady forward rotation with no load?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Increasing <span class=\"fl-inline\">\\epsilon</span> raises the barrier for both directions. When <span class=\"fl-inline\">w=0</span> and the bath temperatures agree, each rate has the same factor <span class=\"fl-inline\">e^{-\\epsilon/(k_\\mathrm{B}T)}</span>. Both slow down. The mean net rotation remains zero even though occasional individual steps are possible.</p>"
  }
 ]
});
