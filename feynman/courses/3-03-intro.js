Feynman.add('3-03', 'intro', {
 "title": "Does inserting a complete set of alternatives change an experiment?",
 "model": true,
 "groups": [
  {
   "body": "<p>Prepare a horizontally polarized photon and test it with a vertical analyzer. The ideal transmission probability is zero. Now describe the photon in a basis tilted by <span class=\"fl-inline\">45^\\circ</span> and compute the two ways it can reach the analyzer through that basis. Each contribution has nonzero magnitude. How can the result still be zero?</p><p>The answer depends on whether the intermediate alternatives are just part of the calculation or whether a device has recorded which occurred.</p>"
  },
  {
   "body": "<p>Let <span class=\"fl-inline\">|H\\rangle</span> and <span class=\"fl-inline\">|V\\rangle</span> be orthonormal horizontal and vertical polarization states. Turn the intermediate basis through angle <span class=\"fl-inline\">\\theta</span>.</p><span class=\"fl-display\">|u\\rangle=\\cos\\theta\\,|H\\rangle+\\sin\\theta\\,|V\\rangle</span><span class=\"fl-display\">|v\\rangle=-\\sin\\theta\\,|H\\rangle+\\cos\\theta\\,|V\\rangle.</span><p>The minus sign makes the two columns orthogonal. Together they span the whole polarization space. Resolving a state into these components and reassembling it is the identity operation <span class=\"fl-inline\">|u\\rangle\\langle u|+|v\\rangle\\langle v|=I</span>.</p>",
   "heading": "Write the basis in familiar coordinates"
  },
  {
   "body": "<p>The amplitude for horizontal preparation to contribute through <span class=\"fl-inline\">u</span> to a vertical result is the product of its two overlaps. Do the same through <span class=\"fl-inline\">v</span>.</p><span class=\"fl-display\">A_u=\\langle V|u\\rangle\\langle u|H\\rangle=\\sin\\theta\\cos\\theta</span><span class=\"fl-display\">A_v=\\langle V|v\\rangle\\langle v|H\\rangle=-\\cos\\theta\\sin\\theta.</span><p>The sum is zero at every angle. This cancellation is exactly what the identity operator requires. At <span class=\"fl-inline\">45^\\circ</span> the two contributions are <span class=\"fl-inline\">+1/2</span> and <span class=\"fl-inline\">-1/2</span>. Throwing away the signs would change the predicted experiment.</p><div class=\"fl-lab\"></div>",
   "heading": "Multiply along a route and add across routes"
  },
  {
   "body": "<p>Suppose a device leaves a distinct record of <span class=\"fl-inline\">u</span> or <span class=\"fl-inline\">v</span> and both outcomes proceed to the final analyzer. If we ignore the record, the two final states remain distinguishable by it. We must add probabilities for those records.</p><span class=\"fl-display\">P_{\\rm recorded}=|A_u|^2+|A_v|^2=\\tfrac12\\sin^2(2\\theta).</span><p>At <span class=\"fl-inline\">45^\\circ</span> half the incident photons now pass the vertical analyzer. Each intermediate outcome occurs with probability one half and passes the final test with conditional probability one half. A real measurement has removed the cross term even if no observer reads the result.</p>",
   "heading": "Add a real intermediate measurement"
  },
  {
   "body": "<p>What fraction passes if the apparatus transmits only the <span class=\"fl-inline\">u</span> output at <span class=\"fl-inline\">45^\\circ</span> and absorbs <span class=\"fl-inline\">v</span>?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Just one route survives. Its amplitude is <span class=\"fl-inline\">1/2</span>, giving probability <span class=\"fl-inline\">1/4</span> per incident photon. Restricting the sample to photons that already passed <span class=\"fl-inline\">u</span> would instead give the conditional probability <span class=\"fl-inline\">1/2</span>. The denominator matters.</p>"
  }
 ]
});
