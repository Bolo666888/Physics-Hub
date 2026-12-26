Feynman.add('2-15', 'intro', {
 "title": "How can an electron respond to flux it never crosses?",
 "model": true,
 "groups": [
  {
   "body": "<p>Split an electron beam into two coherent paths, guide them around opposite sides of a long shielded solenoid and reunite them. In the ideal arrangement the magnetic field is confined inside the solenoid. The classical magnetic force vanishes along the accessible paths. Yet changing the enclosed flux between runs shifts the interference pattern.</p><p>To predict the shift, we need a rule for phase around a closed route.</p>"
  },
  {
   "body": "<p>A magnetic field can be written as <span class=\"fl-inline\">\\mathbf B=\\nabla\\times\\mathbf A</span>. Stokes’s theorem relates the circulation of the vector potential around a loop to the flux of the field through a surface spanning it.</p><span class=\"fl-display\">\\oint\\mathbf A\\cdot d\\boldsymbol\\ell=\\int\\mathbf B\\cdot d\\mathbf S=\\Phi_B.</span><p>A loop can stay entirely outside the solenoid while its spanning surface intersects the magnetic field. The vanishing of the curl on the accessible paths alone does not guarantee zero circulation around a hole in that region.</p>",
   "heading": "Distinguish the field from its potential"
  },
  {
   "body": "<p>Quantum mechanics supplies an additional physical law. For a particle with signed charge <span class=\"fl-inline\">q</span> moving in a static vector potential, the magnetic contribution to the phase along a path is <span class=\"fl-inline\">(q/\\hbar)\\int\\mathbf A\\cdot d\\boldsymbol\\ell</span>. To compare two paths from the same start to the same finish, subtract the integrals. Following the second path backward turns that difference into the closed loop above.</p><span class=\"fl-display\">\\Delta\\phi_{\\rm mag}=\\frac q\\hbar\\oint\\mathbf A\\cdot d\\boldsymbol\\ell=\\frac{q\\Phi_B}{\\hbar}.</span><p>A gauge change <span class=\"fl-inline\">\\mathbf A\\to\\mathbf A+\\nabla\\chi</span> adds the same endpoint difference to both path integrals for a single-valued <span class=\"fl-inline\">\\chi</span>. That contribution cancels in the observable relative phase.</p><div class=\"fl-lab\"></div>",
   "heading": "Compare the two phase contributions"
  },
  {
   "body": "<p>With <span class=\"fl-inline\">q=-e</span> and the chosen positive loop orientation, a balanced output has probability <span class=\"fl-inline\">P=[1+\\cos(\\phi_0-e\\Phi_B/\\hbar)]/2</span>. The phase <span class=\"fl-inline\">\\phi_0</span> collects the other differences between the two arms. Increasing the flux by <span class=\"fl-inline\">2\\pi\\hbar/e=h/e</span> shifts the phase by one full cycle, restoring the same probability.</p><p>For a fixed phase offset of zero, increasing the flux from zero to <span class=\"fl-inline\">h/(2e)</span> takes the output from bright to dark. This static comparison is the magnetic Aharonov–Bohm effect. Changing the flux during the electron’s flight would introduce an induced electric field and require a fuller analysis.</p>",
   "heading": "Predict a full fringe shift"
  },
  {
   "body": "<p>If the electron followed one arm all the way around the flux region twice relative to the other arm, what flux increment would restore the pattern?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The oriented circulation doubles, so the phase change for the same added flux doubles. A change of <span class=\"fl-inline\">h/(2e)</span> now gives a full <span class=\"fl-inline\">2\\pi</span> phase change. The period has changed because the winding number changed.</p>"
  }
 ]
});
