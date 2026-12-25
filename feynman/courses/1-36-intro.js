Feynman.add('1-36', 'intro', {
 "title": "How can a visual system emphasize an edge?",
 "model": true,
 "groups": [
  {
   "body": "<p>Imagine a row of light receptors looking at a wall. The left half of the wall is dim and the right half bright. A sensor that reports the local brightness alone gives one steady reading on each side. A second circuit could compare neighboring readings and respond most strongly at the boundary.</p><p>Some retinal circuits have receptive fields with opposing central and surrounding effects. The small model here isolates that spatial comparison. It omits adaptation, noise, time dependence and most of the circuitry involved in perception.</p>"
  },
  {
   "body": "<p>Let <span class=\"fl-inline\">I_j</span> be the reading of receptor <span class=\"fl-inline\">j</span> and give the center a positive weight of one. Suppose the two immediate neighbors have equal negative weight <span class=\"fl-inline\">-a</span>. In a uniform region all three readings equal <span class=\"fl-inline\">I</span>, so the output is <span class=\"fl-inline\">(1-2a)I</span>. To cancel any uniform background, choose <span class=\"fl-inline\">a=1/2</span>.</p><span class=\"fl-display\">R_j=I_j-\\frac{I_{j-1}+I_{j+1}}{2}.</span><p>Adding the same constant to all input readings changes the center and neighbor average by equal amounts. It therefore leaves <span class=\"fl-inline\">R_j</span> unchanged. Negative values represent responses below a baseline in this signed model.</p>",
   "heading": "Build a response that rejects a uniform background"
  },
  {
   "body": "<p>Set the light level to 0.2 for positions below zero and 1.0 from position zero onward. The last dim receptor sees one dim and one bright neighbor. Its response is <span class=\"fl-inline\">0.2-(0.2+1)/2=-0.4</span>. The first bright receptor has the same neighbor average but a center reading of 1.0, so it gives <span class=\"fl-inline\">+0.4</span>. One more step away from the edge on either side gives zero.</p><div class=\"fl-lab\"></div>",
   "heading": "Follow four receptors across a boundary"
  },
  {
   "body": "<p>For a smooth brightness profile and receptor spacing <span class=\"fl-inline\">h</span>, expand the two neighbors about <span class=\"fl-inline\">x</span>. Their first-order slope terms have opposite signs. Their second-order terms both contain <span class=\"fl-inline\">h^2 I''(x)/2</span>. Averaging the neighbors cancels the slope and subtracting the average gives</p><span class=\"fl-display\">R(x)\\approx-\\frac{h^2}{2}\\frac{d^2 I}{dx^2}.</span><p>A linear ramp produces almost no response in this particular circuit. A change in slope stands out. At a sharp step the smooth approximation breaks down, but the original three-receptor formula still gives a precise prediction. Other channels preserve information about average intensity and respond on other spatial scales.</p>",
   "heading": "Connect a sensory mechanism to a derivative"
  },
  {
   "body": "<p>Suppose the center reads 0.6. In one scene both neighbors read 0.3, and in another both read 0.9. What changes even though the center receives the same light?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The response changes from <span class=\"fl-inline\">0.6-0.3=+0.3</span> to <span class=\"fl-inline\">0.6-0.9=-0.3</span>. The same local stimulus can produce different neural signals when the surround changes. This illustrates one part of contextual vision without claiming to predict a complete sensation.</p>"
  }
 ]
});
