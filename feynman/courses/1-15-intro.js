Feynman.add('1-15', 'intro', {
 "title": "How long is a tick on a moving clock?",
 "model": true,
 "groups": [
  {
   "body": "<p>Build an ideal clock from two parallel mirrors a distance <span class=\"fl-inline\">L</span> apart. A light pulse bounces between them. Each return to the lower mirror marks a tick. In the clock’s own frame the pulse travels a distance <span class=\"fl-inline\">2L</span> at speed <span class=\"fl-inline\">c</span>. Its tick interval is <span class=\"fl-inline\">\\Delta\\tau=2L/c</span>.</p><p>Now watch that clock move horizontally at constant speed <span class=\"fl-inline\">v</span> past a station. The mirrors face up and down. The pulse must travel diagonally to meet the upper mirror as it moves. Can a longer path still take the same time?</p>"
  },
  {
   "body": "<p>Use the emission from the lower mirror and the return to that mirror as the ends of one tick. These events occur at the same place in the clock’s rest frame, so a single clock measures their <b>proper time</b> <span class=\"fl-inline\">\\Delta\\tau</span>. In the station frame the events are at different places. Station time <span class=\"fl-inline\">\\Delta t</span> is read using synchronized clocks fixed along the track.</p><p>Each half trip takes <span class=\"fl-inline\">\\Delta t/2</span> by symmetry. The mirror separation is perpendicular to the motion and has the same value in both frames. During the first half trip the mirror moves horizontally by <span class=\"fl-inline\">v\\Delta t/2</span>. Light covers the hypotenuse at the same vacuum speed <span class=\"fl-inline\">c</span> in either inertial frame.</p><span class=\"fl-display\">\\left(\\frac{c\\Delta t}{2}\\right)^2=L^2+\\left(\\frac{v\\Delta t}{2}\\right)^2.</span>",
   "heading": "Compare the same two events"
  },
  {
   "body": "<p>Subtract the horizontal term, factor out the common time squared, and use <span class=\"fl-inline\">2L=c\\Delta\\tau</span>. Take the positive root since both elapsed times are positive.</p><span class=\"fl-display\">(c^2-v^2)\\Delta t^2=c^2\\Delta\\tau^2</span><span class=\"fl-display\">\\Delta t=\\gamma\\Delta\\tau,\\qquad \\gamma=\\frac{1}{\\sqrt{1-v^2/c^2}}.</span><p>The same ratio applies to one half of a tick, which is what the diagram shows. The mirrors are separated by one light-nanosecond, about 30 cm.</p><div class=\"fl-lab\"></div>",
   "heading": "Solve the geometry"
  },
  {
   "body": "<p>At <span class=\"fl-inline\">v=0.6c</span> the factor is <span class=\"fl-inline\">1/0.8=1.25</span>. A 2 ns complete round trip on the moving clock spans 2.5 ns of station time. Multiplying the light speed by 1.25 gives the wrong account. The extra travel is accommodated by extra elapsed time in the station frame.</p><p>If another good clock carried alongside the mirrors drifted relative to them solely because of their common uniform motion, a sealed laboratory could detect absolute motion by comparing clocks. The relativity principle rules that out. The reasoning therefore has consequences for all good clocks.</p>",
   "heading": "Interpret the comparison"
  },
  {
   "body": "<p>If the station times 10 μs between two complete-tick events on a clock moving at <span class=\"fl-inline\">0.8c</span>, how much time does that clock record?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Here <span class=\"fl-inline\">\\sqrt{1-0.8^2}=0.6</span>. The events occur at one place on the moving clock, so its proper time is <span class=\"fl-inline\">\\Delta t/\\gamma=6\\,\\mu\\mathrm s</span>. The larger interval belongs to the frame in which those two events occur at different places.</p>"
  }
 ]
});
