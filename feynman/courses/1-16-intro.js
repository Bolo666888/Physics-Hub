Feynman.add('1-16', 'intro', {
 "title": "Why does adding energy become a poor way to increase speed?",
 "model": true,
 "groups": [
  {
   "body": "<p>An accelerator transfers energy to a particle. At first the familiar rule <span class=\"fl-inline\">K=mv^2/2</span> works well. Extrapolating it far enough would let a massive particle exceed the speed of light. To see how the prediction changes, start from momentum and ask how much work a small increase in speed requires.</p>"
  },
  {
   "body": "<p>Let <span class=\"fl-inline\">m</span> denote invariant mass and <span class=\"fl-inline\">p=\\gamma mv</span> the momentum along a straight track, where <span class=\"fl-inline\">\\gamma=(1-v^2/c^2)^{-1/2}</span>. A force along the track does work <span class=\"fl-inline\">dK=F\\,dx</span>. Since <span class=\"fl-inline\">F=dp/dt</span> and <span class=\"fl-inline\">dx=v\\,dt</span>, the same work equals <span class=\"fl-inline\">v\\,dp</span>.</p><p>Differentiate the factor <span class=\"fl-inline\">\\gamma</span> using the chain rule. Then differentiate the product <span class=\"fl-inline\">mv\\gamma</span>.</p><span class=\"fl-display\">\\frac{d\\gamma}{dv}=\\frac{\\gamma^3v}{c^2}</span><span class=\"fl-display\">\\frac{dp}{dv}=m\\gamma+m\\gamma^3\\frac{v^2}{c^2}=m\\gamma^3.</span><p>The last equality follows from <span class=\"fl-inline\">1+\\gamma^2v^2/c^2=\\gamma^2</span>. A given change of speed requires an increasingly large momentum change as <span class=\"fl-inline\">\\gamma</span> grows.</p>",
   "heading": "Keep mass fixed and differentiate momentum"
  },
  {
   "body": "<p>Substitute the momentum change into the work equation. The factor multiplying <span class=\"fl-inline\">dv</span> has already appeared in the derivative of <span class=\"fl-inline\">\\gamma</span>.</p><span class=\"fl-display\">dK=m\\gamma^3v\\,dv=mc^2\\,d\\gamma.</span><p>At rest <span class=\"fl-inline\">\\gamma=1</span> and kinetic energy is zero. Adding the little increments from rest to the final speed gives</p><span class=\"fl-display\">K=mc^2\\int_1^\\gamma d\\gamma'=(\\gamma-1)mc^2.</span><p>At low speed the expansion <span class=\"fl-inline\">\\gamma\\approx1+v^2/(2c^2)</span> recovers the old kinetic energy. At <span class=\"fl-inline\">0.8c</span> the exact answer is about <span class=\"fl-inline\">0.667mc^2</span>, while the low-speed estimate is only <span class=\"fl-inline\">0.32mc^2</span>.</p><div class=\"fl-lab\"></div>",
   "heading": "Recognize an exact differential"
  },
  {
   "body": "<p>Relativistic total energy includes the rest energy, so <span class=\"fl-inline\">E=K+mc^2=\\gamma mc^2</span>. Square this and subtract <span class=\"fl-inline\">(pc)^2</span>. The factors of velocity combine into <span class=\"fl-inline\">1-v^2/c^2</span>, canceling <span class=\"fl-inline\">\\gamma^2</span>.</p><span class=\"fl-display\">E^2-p^2c^2=m^2c^4.</span><p>An observer can change the measured energy and momentum by moving relative to the particle. This combination keeps the same value. It is particularly useful when analyzing collisions in different frames.</p>",
   "heading": "Relate energy to momentum directly"
  },
  {
   "body": "<p>A massive particle has kinetic energy equal to its rest energy. How fast does it move?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The total energy is <span class=\"fl-inline\">2mc^2</span>, giving <span class=\"fl-inline\">\\gamma=2</span>. Hence <span class=\"fl-inline\">1-v^2/c^2=1/4</span> and <span class=\"fl-inline\">v=(\\sqrt3/2)c\\approx0.866c</span>. Inserting this energy into the low-speed equation would put the particle outside that equation’s range of validity.</p>"
  }
 ]
});
