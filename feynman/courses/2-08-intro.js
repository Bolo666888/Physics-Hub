Feynman.add('2-08', 'intro', {
 "title": "Why do capacitor plates attract even when the stored energy increases?",
 "model": true,
 "groups": [
  {
   "body": "<p>Pull apart the plates of a charged capacitor. With the capacitor disconnected, the energy in its field increases. With a battery holding the voltage fixed, the field energy decreases. Yet the plates attract in both cases. To resolve the apparent contradiction, follow the charge and identify every source of work.</p>"
  },
  {
   "body": "<p>Use large parallel plates of area <span class=\"fl-inline\">A</span> and separation <span class=\"fl-inline\">d</span>, ignoring edge fields. Opposite charge magnitudes <span class=\"fl-inline\">Q</span> give field <span class=\"fl-inline\">E=Q/(\\epsilon_0 A)</span> and voltage <span class=\"fl-inline\">V=Ed</span>. Thus <span class=\"fl-inline\">C=Q/V=\\epsilon_0A/d</span>.</p><p>While a fixed capacitor is being charged from zero, its instantaneous voltage at charge <span class=\"fl-inline\">q</span> is <span class=\"fl-inline\">q/C</span>. Moving an additional amount <span class=\"fl-inline\">dq</span> onto it takes work <span class=\"fl-inline\">(q/C)dq</span>. Integrating accounts for the lower voltage during the earlier part of the transfer.</p><span class=\"fl-display\">U=\\int_0^Q\\frac qC\\,dq=\\frac{Q^2}{2C}=\\frac12 CV^2.</span>",
   "heading": "Build the stored energy"
  },
  {
   "body": "<p>With <span class=\"fl-inline\">Q</span> fixed, substituting the capacitance gives <span class=\"fl-inline\">U=Q^2d/(2\\epsilon_0A)</span>. Increasing <span class=\"fl-inline\">d</span> requires external work. The electric force in the direction of increasing separation is the negative derivative of this energy.</p><span class=\"fl-display\">F_d=-\\left(\\frac{\\partial U}{\\partial d}\\right)_Q=-\\frac{Q^2}{2\\epsilon_0A}.</span><p>The force is attractive and independent of <span class=\"fl-inline\">d</span> within the parallel-plate approximation. More separation adds more volume of the same field.</p><div class=\"fl-lab\"></div>",
   "heading": "Disconnect the battery"
  },
  {
   "body": "<p>When <span class=\"fl-inline\">V</span> stays fixed, increasing <span class=\"fl-inline\">d</span> decreases <span class=\"fl-inline\">C</span>. A negative change <span class=\"fl-inline\">dC</span> gives <span class=\"fl-inline\">dQ=V\\,dC</span> and <span class=\"fl-inline\">dU=\\tfrac12 V^2dC</span>. The battery does electrical work <span class=\"fl-inline\">V\\,dQ=V^2dC</span> on the capacitor. This is negative, meaning energy flows back to the battery.</p><p>For slow motion the external mechanical work plus the battery work equals the change in field energy. Solve for the mechanical part.</p><span class=\"fl-display\">dW_{\\rm ext}=dU-V\\,dQ=-\\tfrac12 V^2dC&gt;0.</span><p>The pulling agent still does positive work. The battery receives both that work and the energy released from the shrinking field. Since <span class=\"fl-inline\">dC/dd=-\\epsilon_0A/d^2</span>, the electric attraction has magnitude <span class=\"fl-inline\">\\epsilon_0AV^2/(2d^2)</span>.</p>",
   "heading": "Keep the battery connected"
  },
  {
   "body": "<p>A capacitor holds 1 mJ at a 1 mm gap. Double the gap slowly at constant voltage. How much energy reaches the battery and how much work must the pulling agent do?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Capacitance halves, so the field energy falls to 0.5 mJ. The battery receives <span class=\"fl-inline\">-V\\Delta Q=-V^2\\Delta C=1</span> mJ. Half comes from the field and the remaining 0.5 mJ is supplied by the pulling agent.</p>"
  }
 ]
});
