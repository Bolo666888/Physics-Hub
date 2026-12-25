Feynman.add('1-48', 'intro', {
 "title": "Why do nearby frequencies produce a slow beat?",
 "model": true,
 "groups": [
  {
   "body": "<p>Two oscillators vibrate at 9 Hz and 11 Hz with equal amplitudes. Put their displacements on the same line and add them. The result varies rapidly, but the size of that rapid motion swells and fades twice each second. Neither oscillator by itself has a 2 Hz displacement. Where does the slow pattern come from?</p>"
  },
  {
   "body": "<p>Each oscillator completes its own number of cycles per second. The faster one gains two full cycles per second on the slower. Starting in phase, they first reach opposite phase after a quarter second. At half a second they align again. The time between alignments is the reciprocal of the frequency difference.</p><p>We can derive the full time record from the cosine addition formulas. Write the mean frequency as <span class=\"fl-inline\">\\bar f=(f_1+f_2)/2</span> and the difference as <span class=\"fl-inline\">\\Delta f=f_2-f_1</span>. The two phase angles are <span class=\"fl-inline\">u-v</span> and <span class=\"fl-inline\">u+v</span>, where <span class=\"fl-inline\">u=2\\pi\\bar f t</span> and <span class=\"fl-inline\">v=\\pi\\Delta f t</span>.</p><span class=\"fl-display\">\\cos(u-v)+\\cos(u+v)=2\\cos u\\cos v.</span><p>The sine terms cancel in the sum. For equal amplitudes <span class=\"fl-inline\">A</span> the resultant is</p><span class=\"fl-display\">x(t)=2A\\cos(\\pi\\Delta f t)\\cos(2\\pi\\bar f t).</span><div class=\"fl-lab\"></div>",
   "heading": "Watch the relative phase accumulate"
  },
  {
   "body": "<p>The fast factor oscillates at 10 Hz. The signed multiplier <span class=\"fl-inline\">2A\\cos(\\pi\\Delta f t)</span> has frequency <span class=\"fl-inline\">|\\Delta f|/2</span>, which here gives 1 Hz. Its sign reverses the phase of the fast motion. The size of that motion is the absolute value of the multiplier, so a negative extreme counts as another large pulse.</p><span class=\"fl-display\">|x|_{\\rm envelope}=2A|\\cos(\\pi\\Delta f t)|,\\qquad f_{\\rm beat}=|\\Delta f|.</span><p>A detector sensitive to a local average of <span class=\"fl-inline\">x^2</span> also sees the difference frequency. Averaging over the fast motion gives a factor close to <span class=\"fl-inline\">1/2</span> from the fast cosine squared. The remaining <span class=\"fl-inline\">\\cos^2(\\pi\\Delta f t)</span> contains a term at <span class=\"fl-inline\">\\Delta f</span>. This interpretation is most useful when the beat period is much longer than the fast cycle.</p>",
   "heading": "Count peaks of the envelope correctly"
  },
  {
   "body": "<p>With two traveling waves the slow factor also depends on position. Its crests obey <span class=\"fl-inline\">\\Delta k\\,x-\\Delta\\omega\\,t=\\text{constant}</span>, so their speed is <span class=\"fl-inline\">\\Delta\\omega/\\Delta k</span>. For a narrow range of nearby waves this approaches the group velocity <span class=\"fl-inline\">d\\omega/dk</span>.</p>",
   "heading": "Extend the idea to a wave train"
  },
  {
   "body": "<p>What changes if the 9 Hz and 11 Hz oscillators have amplitudes 3 and 2 in the same units?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>They still gain two cycles per second relative to one another, so the beat rate stays at 2 Hz. At alignment the amplitudes add to 5. At opposition they leave a residual amplitude of 1. Complete cancellation requires equal magnitudes.</p>"
  }
 ]
});
