Feynman.add('1-30', 'intro', {
 "title": "Why do more slits make a sharper pattern?",
 "model": true,
 "groups": [
  {
   "body": "<p>Shine a monochromatic plane wave straight onto a row of equally spaced narrow slits. Each slit sends a wave toward a distant screen. With two slits the bright regions are broad. With many slits the picture changes into a row of sharp peaks. We can predict the narrowing by adding arrows in the complex plane.</p>"
  },
  {
   "body": "<p>Let the slit separation be <span class=\"fl-inline\">d</span> and the viewing angle from the normal be <span class=\"fl-inline\">\\theta</span>. Far enough away, the rays from neighboring slits are nearly parallel. Project the separation onto the ray direction. The extra path is <span class=\"fl-inline\">d\\sin\\theta</span>, corresponding to a phase advance or delay of magnitude</p><span class=\"fl-display\">\\delta=\\frac{2\\pi d\\sin\\theta}{\\lambda}.</span><p>Choose a sign for ordering the slits and represent the first contribution by amplitude <span class=\"fl-inline\">A</span>. Each next contribution is rotated by <span class=\"fl-inline\">\\delta</span>, which is multiplication by <span class=\"fl-inline\">e^{i\\delta}</span>. The sum for <span class=\"fl-inline\">N</span> equal slits is</p><span class=\"fl-display\">S=A(1+e^{i\\delta}+\\cdots+e^{i(N-1)\\delta}).</span>",
   "heading": "Find the angle between successive arrows"
  },
  {
   "body": "<p>Multiply the series by <span class=\"fl-inline\">e^{i\\delta}</span>. Every term shifts one place. Subtract the shifted series from the original and all the intermediate arrows cancel algebraically, leaving <span class=\"fl-inline\">(1-e^{i\\delta})S=A(1-e^{iN\\delta})</span>.</p><p>The distance between two points on a unit circle differing in angle by <span class=\"fl-inline\">\\phi</span> is <span class=\"fl-inline\">|1-e^{i\\phi}|=2|\\sin(\\phi/2)|</span>. Use this in numerator and denominator, then square the magnitude for intensity.</p><span class=\"fl-display\">\\frac{I}{I_{\\rm one}}=\\left[\\frac{\\sin(N\\delta/2)}{\\sin(\\delta/2)}\\right]^2.</span><p>Where the formula looks like <span class=\"fl-inline\">0/0</span>, return to the original sum. All arrows agree when <span class=\"fl-inline\">\\delta</span> is an integer multiple of <span class=\"fl-inline\">2\\pi</span>, so the amplitude is <span class=\"fl-inline\">NA</span> and the intensity is <span class=\"fl-inline\">N^2I_{\\rm one}</span>.</p><div class=\"fl-lab\"></div>",
   "heading": "Make the middle terms disappear"
  },
  {
   "body": "<p>Starting at the central maximum, the first cancellation occurs when the arrows go once around a closed polygon. Adjacent arrows then differ by <span class=\"fl-inline\">2\\pi/N</span>. Substituting into the path relation gives</p><span class=\"fl-display\">d\\sin\\theta_{\\rm zero}=\\frac{\\lambda}{N}.</span><p>For eight slits the first zero is at a path difference of one eighth of a wavelength. Doubling the number halves that width in path difference. A finite width for each slit adds its own broad envelope to this narrow structure.</p>",
   "heading": "Locate the first dark direction"
  },
  {
   "body": "<p>Four equal slits have a path difference of half a wavelength between neighbors. What do the individual arrows predict?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>A half wavelength rotates each arrow by <span class=\"fl-inline\">\\pi</span>. The sum is <span class=\"fl-inline\">A-A+A-A=0</span>. With a fifth slit the last arrow would remain unpaired, leaving the intensity of one slit.</p>"
  }
 ]
});
