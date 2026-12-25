Feynman.add('1-17', 'intro', {
 "title": "Can the second flash happen first?",
 "model": true,
 "groups": [
  {
   "body": "<p>Two beacons flash at different places. In a laboratory frame the second flash occurs 3 s later and 5 light-seconds farther along the positive <span class=\"fl-inline\">x</span> axis. A light-second is the distance light travels in one second. A signal sent from the first flash at light speed could cover only 3 of the 5 light-seconds available.</p><p>Compare the times assigned by synchronized clocks near the events in different inertial frames. We have already allowed for the time light takes to reach anyone watching from a distance.</p>"
  },
  {
   "body": "<p>Write <span class=\"fl-inline\">X=\\Delta x</span> and <span class=\"fl-inline\">T=c\\Delta t</span>, both lengths. Let a second frame travel at velocity <span class=\"fl-inline\">\\beta c</span> along <span class=\"fl-inline\">x</span> relative to the laboratory. Subtracting the Lorentz coordinates of the two events eliminates any arbitrary origin offsets.</p><span class=\"fl-display\">T'=\\gamma(T-\\beta X),\\qquad X'=\\gamma(X-\\beta T).</span><p>In our example <span class=\"fl-inline\">T=3</span> and <span class=\"fl-inline\">X=5</span> in light-seconds. The factor <span class=\"fl-inline\">\\gamma</span> is positive. The sign of the time difference is therefore the sign of <span class=\"fl-inline\">3-5\\beta</span>. At <span class=\"fl-inline\">\\beta=0.6</span> the flashes are simultaneous in the moving frame. Above that speed the event called “second” occurs earlier in its coordinates.</p><div class=\"fl-lab\"></div>",
   "heading": "Put time and space in the same units"
  },
  {
   "body": "<p>Square both transformation equations. Subtract the spatial square from the time square. The terms <span class=\"fl-inline\">-2\\beta TX</span> cancel, leaving a common factor <span class=\"fl-inline\">1-\\beta^2</span>.</p><span class=\"fl-display\">\\begin{aligned}T'^2-X'^2&amp;=\\gamma^2(1-\\beta^2)(T^2-X^2)\\\\&amp;=T^2-X^2.\\end{aligned}</span><p>The squared interval in this sign convention is <span class=\"fl-inline\">9-25=-16</span> light-seconds squared. Such a separation is <b>spacelike</b>. In the frame with <span class=\"fl-inline\">T'=0</span>, the separation is exactly 4 light-seconds. Since even a light signal cannot link the events, reversing their order cannot reverse cause and effect.</p>",
   "heading": "Derive what the observers share"
  },
  {
   "body": "<p>Move the second beacon so that <span class=\"fl-inline\">X=2</span> light-seconds and keep <span class=\"fl-inline\">T=3</span> light-seconds. The interval is now positive. To make the flashes simultaneous would require <span class=\"fl-inline\">\\beta=3/2</span>, impossible for an inertial observer. Instead a frame with <span class=\"fl-inline\">\\beta=X/T=2/3</span> places both events at one position. A clock traveling between them measures <span class=\"fl-inline\">\\sqrt{9-4}=\\sqrt5</span> seconds.</p>",
   "heading": "Change one fact"
  },
  {
   "body": "<p>What happens to this argument when a signal reaches the other beacon exactly at the second flash, traveling at <span class=\"fl-inline\">c</span> along positive <span class=\"fl-inline\">x</span>?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Then <span class=\"fl-inline\">T=X&gt;0</span>. The interval is zero, and <span class=\"fl-inline\">T'=\\gamma T(1-\\beta)</span> stays positive for every physical boost with <span class=\"fl-inline\">|\\beta|&lt;1</span>. The interval is lightlike. Both observers agree that the emission precedes the arrival and that the signal speed is <span class=\"fl-inline\">c</span>.</p>"
  }
 ]
});
