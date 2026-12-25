Feynman.add('1-05', 'intro', {
 "title": "How can one clock measure a distance?",
 "model": true,
 "groups": [
  {
   "body": "<p>A station emits a short pulse of light toward a reflector. The station’s clock reads 12 microseconds when the pulse leaves and 22 microseconds when a return is recorded. The reflector has no clock. We can still find its distance by reconstructing the path of the signal.</p>"
  },
  {
   "body": "<p>Both readings belong to events at the station. Subtracting them gives a round-trip time of <span class=\"fl-inline\">10\\,\\mu\\mathrm s</span>, where a microsecond is one millionth of a second. Any constant offset on the clock cancels. An error in how fast the clock ticks would survive.</p><p>Suppose the station and reflector are stationary in the same inertial frame, light travels in vacuum, and the reflection is instantaneous. The outward and return paths have the same length <span class=\"fl-inline\">R</span>. With light speed <span class=\"fl-inline\">c</span>, each leg takes <span class=\"fl-inline\">R/c</span>.</p><span class=\"fl-display\">t_{\\rm return}-t_{\\rm send}=\\frac{R}{c}+\\frac{R}{c}</span><span class=\"fl-display\">R=\\frac{c\\,\\Delta t}{2}.</span><p>The factor of two belongs to the geometry. An observer with a synchronized clock at the far end could instead time a one-way trip. That experiment would require an additional operation, deciding how the distant clocks agree.</p><div class=\"fl-lab\"></div>",
   "heading": "Identify the events the clock actually records"
  },
  {
   "body": "<p>Using <span class=\"fl-inline\">c\\approx3.00\\times10^8\\,\\mathrm{m/s}</span> and <span class=\"fl-inline\">\\Delta t=10^{-5}\\,\\mathrm s</span> gives <span class=\"fl-inline\">R\\approx1500\\,\\mathrm m</span>. Multiplying seconds by meters per second leaves meters. A pulse travels about 30 cm in one nanosecond, so a 1 ns uncertainty in the measured interval corresponds to about 15 cm in range.</p><p>Now put a cable and a detector into the experiment. Suppose together they add a repeatable delay <span class=\"fl-inline\">\\tau</span> between the optical events and the indicated interval. The clock records both the transit and that delay.</p><span class=\"fl-display\">\\Delta t_{\\rm read}=\\frac{2R}{c}+\\tau,\\qquad R=\\frac c2(\\Delta t_{\\rm read}-\\tau).</span><p>A known reflector distance lets us solve for <span class=\"fl-inline\">\\tau</span> first. Repeating an uncalibrated reading many times might reduce random scatter while leaving the whole distance scale biased.</p>",
   "heading": "Read the result and its uncertainty"
  },
  {
   "body": "<p>Very small distances can be encoded in a wave’s phase. Very large ones can be inferred from the changing angle of a distant object as the observing position changes. In each case we need a measured quantity, a physical relation connecting it to the desired length, and a test of that relation’s assumptions.</p>",
   "heading": "Choose the right ruler"
  },
  {
   "body": "<p>The electronics add 40 ns to every round trip. If that correction is ignored, how far off is the range and in which direction?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The instrument attributes the extra delay to extra travel. The range is too large by <span class=\"fl-inline\">c(40\\times10^{-9}\\,\\mathrm s)/2</span>, about 6 m. This is an additive bias independent of the true distance.</p>"
  }
 ]
});
