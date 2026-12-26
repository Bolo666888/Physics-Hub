Feynman.add('1-34', 'intro', {
 "title": "What sets the color of a moving source?",
 "model": true,
 "groups": [
  {
   "body": "<p>A lamp on a receding spacecraft emits a steady sequence of equally spaced wave crests, as measured on board. A detector on Earth receives them less frequently. Two effects contribute. Successive crests are emitted from different positions, and the spacecraft’s clock and the detector frame assign different intervals to the emissions.</p>"
  },
  {
   "body": "<p>Let <span class=\"fl-inline\">T_0</span> be the time between emissions according to a clock riding with the source. This is a proper time. Suppose the source recedes at constant velocity <span class=\"fl-inline\">v=\\beta c</span> directly along the line of sight. In the detector frame the two emission events are separated by <span class=\"fl-inline\">\\Delta t_{\\rm em}=\\gamma T_0</span>.</p><p>During that interval the source travels an extra distance <span class=\"fl-inline\">v\\Delta t_{\\rm em}</span> away from the detector. The second crest therefore spends an extra <span class=\"fl-inline\">v\\Delta t_{\\rm em}/c</span> in flight. The first crest’s total travel time cancels when the arrival times are subtracted.</p><span class=\"fl-display\">T_{\\rm obs}=\\Delta t_{\\rm em}+\\frac{v\\Delta t_{\\rm em}}{c}=\\gamma T_0(1+\\beta).</span>",
   "heading": "Keep emission and reception events separate"
  },
  {
   "body": "<p>Frequency counts cycles per time, so invert the period ratio. Substitute <span class=\"fl-inline\">\\gamma=1/\\sqrt{1-\\beta^2}</span> and factor the difference of squares.</p><span class=\"fl-display\">\\frac{f_{\\rm obs}}{f_0}=\\frac{\\sqrt{1-\\beta^2}}{1+\\beta}=\\sqrt{\\frac{1-\\beta}{1+\\beta}}.</span><p>Both frames use the same vacuum light speed. The wavelength ratio is consequently the reciprocal of the frequency ratio. Positive recession lengthens a wavelength, producing a redshift. A negative value of <span class=\"fl-inline\">\\beta</span> describes approach and produces a blueshift.</p><div class=\"fl-lab\"></div>",
   "heading": "Convert the timing result to a spectrum"
  },
  {
   "body": "<p>At <span class=\"fl-inline\">0.6c</span> the moving clock contributes a factor 1.25 to the emission interval in the detector frame. The extra travel path contributes a factor 1.6. Together they double the period. A line emitted at 500 nm is received at 1000 nm.</p><p>This result is specifically for motion along the line of sight with constant relative velocity in flat spacetime. For a source moving at an angle, the change of path length involves only the projected motion, while time dilation still depends on the full speed. Interpreting an observed spectrum also requires identifying the line’s rest wavelength.</p>",
   "heading": "Separate the size of the two effects"
  },
  {
   "body": "<p>The detector measures an emitted line at three times its rest wavelength. Assuming purely radial recession, what speed does the model predict?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Square the wavelength ratio to get <span class=\"fl-inline\">9=(1+\\beta)/(1-\\beta)</span>. Multiplication gives <span class=\"fl-inline\">9-9\\beta=1+\\beta</span>, hence <span class=\"fl-inline\">\\beta=0.8</span>. Substitution gives <span class=\"fl-inline\">\\gamma(1+\\beta)=(5/3)(1.8)=3</span>, the required period ratio.</p>"
  }
 ]
});
