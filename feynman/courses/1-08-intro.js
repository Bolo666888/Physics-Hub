Feynman.add('1-08', 'intro', {
 "title": "What does the speedometer say at the instant of a turn?",
 "model": true,
 "groups": [
  {
   "body": "<p>A cart moves to the right, slows down, stops and rolls back. An overhead camera records its position along a rail. In meters, with time in seconds, the fitted position is <span class=\"fl-inline\">x(t)=6t-t^2</span> from <span class=\"fl-inline\">t=0</span> to <span class=\"fl-inline\">6</span>. The cart begins and ends at the same place. The video clearly shows motion. How can we extract that motion from just one formula?</p>"
  },
  {
   "body": "<p>Over an interval of length <span class=\"fl-inline\">h</span> starting at time <span class=\"fl-inline\">t</span>, the signed change in position is <span class=\"fl-inline\">x(t+h)-x(t)</span>. Divide by the elapsed time to get the average velocity. Expand the square before canceling the common terms.</p><span class=\"fl-display\">\\frac{x(t+h)-x(t)}{h}=\\frac{6h-2th-h^2}{h}</span><span class=\"fl-display\">v_{\\rm avg}=6-2t-h.</span><p>For every nonzero <span class=\"fl-inline\">h</span> the cancellation is legal. Now let the interval shrink. The resulting instantaneous velocity is <span class=\"fl-inline\">v(t)=6-2t</span>. It is the slope of the tangent to the position graph. Taking a limit has removed dependence on the choice of interval.</p><p>At <span class=\"fl-inline\">t=3</span> the slope vanishes. Just before then it is positive and just after it is negative. The second derivative <span class=\"fl-inline\">a=dv/dt=-2\\,\\mathrm{m/s^2}</span> is still present at the turn. A zero velocity at one instant permits a nonzero change of velocity.</p><div class=\"fl-lab\"></div>",
   "heading": "Shrink the observation interval"
  },
  {
   "body": "<p>During a very short time <span class=\"fl-inline\">dt</span>, the signed change of position is <span class=\"fl-inline\">v(t)\\,dt</span>. Sum these small changes, retaining their signs, to reconstruct displacement. The area below the time axis on a velocity graph counts negatively.</p><span class=\"fl-display\">x(6)-x(0)=\\int_0^6(6-2t)\\,dt=[6t-t^2]_0^6=0.</span><p>For distance traveled we want every segment of the path to count positively. The speed is <span class=\"fl-inline\">|v|</span>. Split at the turn so each part can be integrated with the right sign.</p><span class=\"fl-display\">D=\\int_0^3(6-2t)\\,dt+\\int_3^6(2t-6)\\,dt=18\\ \\mathrm m.</span><p>The cart covers nine meters outward and nine back. Its average speed over the whole trip is 3 m/s, and its average velocity is zero. A motion sensor that only recorded the endpoints would miss the turn entirely.</p>",
   "heading": "Put the trip back together"
  },
  {
   "body": "<p>A student estimates the velocity at 3 s by using the positions at 3 s and 4 s. What do they obtain, and how could they improve it with the same camera?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The forward estimate is <span class=\"fl-inline\">(8-9)/1=-1\\,\\mathrm{m/s}</span>. The object has already begun to move back during the interval. Use positions equally far before and after 3 s. Here <span class=\"fl-inline\">x(2)=x(4)=8</span> m, so the centered estimate is exactly zero. For a general smooth trajectory centering reduces the leading error.</p>"
  }
 ]
});
