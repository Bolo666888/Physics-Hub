Feynman.add('3-04', 'intro', {
 "title": "What changes when the particles have no labels?",
 "model": true,
 "groups": [
  {
   "body": "<p>Send one particle into each input of a lossless beam splitter. A coincidence means one detection at each output. Imagine two possibilities. Both particles transmit, or both reflect. When can we add their probabilities, and when must we add the amplitudes with an exchange sign?</p>"
  },
  {
   "body": "<p>Let the reflection probability be <span class=\"fl-inline\">R</span> and the transmission probability <span class=\"fl-inline\">T=1-R</span>. Use amplitudes <span class=\"fl-inline\">t=\\sqrt T</span> and <span class=\"fl-inline\">r=i\\sqrt R</span> for a symmetric splitter. Their relative phase makes the columns of the transformation orthogonal, as a lossless device requires. In particular <span class=\"fl-inline\">t^*r+r^*t=0</span>.</p><p>If the particles have distinguishable labels, a coincidence with the first label at one detector and a coincidence with it at the other are different outcomes. Their total probability is</p><span class=\"fl-display\">P_{\\rm dist}=T^2+R^2.</span>",
   "heading": "Calibrate the splitter with one particle"
  },
  {
   "body": "<p>For identical bosons in the same internal state, with matching wave packets arriving together, the two coincidence alternatives lead to the same final state. Exchanging the particles gives a plus sign between amplitudes. The contribution for two reflections already carries a minus sign from <span class=\"fl-inline\">i^2</span>.</p><span class=\"fl-display\">A_{\\rm B}=t^2+r^2=T-R,\\qquad P_{\\rm B}=(T-R)^2.</span><p>For identical fermions in the same internal state, exchanging labels gives an additional minus sign. The coincidence amplitude is then</p><span class=\"fl-display\">A_{\\rm F}=t^2-r^2=T+R=1.</span><p>The same-state exclusion rule prevents both fermions from occupying the same output mode in this ideal model.</p><div class=\"fl-lab\"></div>",
   "heading": "Remove all distinguishing information"
  },
  {
   "body": "<p>At <span class=\"fl-inline\">R=T=1/2</span>, distinguishable particles give a coincidence half the time. Matched bosons give zero coincidences, and matched fermions give a coincidence every time. The missing boson coincidences appear as two detections together in one output or together in the other. Symmetry gives each of those two possibilities probability one half.</p><p>Delaying one incoming boson wave packet can make the alternatives distinguishable by arrival time. Restoring the labels restores the ordinary probability sum in the limit of negligible overlap. The change in rates is an interference effect arising from how final states are counted. No mechanical attraction between the particles was assumed.</p>",
   "heading": "Read the balanced case carefully"
  },
  {
   "body": "<p>With reflection probability 0.25, what are the coincidence probabilities for matched bosons and for distinguishable particles?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The transmission probability is 0.75. Matched bosons give <span class=\"fl-inline\">(0.75-0.25)^2=0.25</span>. Distinguishable particles give <span class=\"fl-inline\">0.75^2+0.25^2=0.625</span>. Their difference is the exchange interference term <span class=\"fl-inline\">2TR</span> in magnitude.</p>"
  }
 ]
});
