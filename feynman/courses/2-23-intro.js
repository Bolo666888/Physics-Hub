Feynman.add('2-23', 'intro', {
 "title": "How can an empty metal box resonate?",
 "model": true,
 "groups": [
  {
   "body": "<p>A conventional resonant circuit concentrates much of its electric energy in a capacitor and magnetic energy in a coil. At high frequencies even the distance between components can be comparable to a wavelength. Fields can instead form a standing pattern inside a conducting enclosure. The enclosure dimensions select the permitted frequencies.</p>"
  },
  {
   "body": "<p>Assume perfectly conducting rectangular walls and vacuum inside. The tangential electric field must vanish on each wall. Otherwise the field would keep accelerating charges along an ideal conducting surface.</p><p>Let the cavity span <span class=\"fl-inline\">0&lt;x&lt;a</span> and <span class=\"fl-inline\">0&lt;z&lt;d</span>. Seek a mode whose electric field points along <span class=\"fl-inline\">y</span> and does not vary with <span class=\"fl-inline\">y</span>. At the two <span class=\"fl-inline\">y</span> walls that field is normal, so it can end on surface charge. At the <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">z</span> walls it is tangential and must vanish. A product of two sine functions supplies all four zeros.</p><span class=\"fl-display\">E_y=E_0\\sin\\frac{m\\pi x}{a}\\sin\\frac{n\\pi z}{d}\\cos\\omega t.</span><p>Here <span class=\"fl-inline\">m</span> and <span class=\"fl-inline\">n</span> are positive integers counting half waves across each dimension. This is a particular family of modes. Other orientations give other families.</p>",
   "heading": "Start at a conducting wall"
  },
  {
   "body": "<p>Differentiate the pattern twice in <span class=\"fl-inline\">x</span>. It reproduces itself times <span class=\"fl-inline\">-(m\\pi/a)^2</span>. Two derivatives in <span class=\"fl-inline\">z</span> give the analogous factor for <span class=\"fl-inline\">n</span> and <span class=\"fl-inline\">d</span>. Two time derivatives give <span class=\"fl-inline\">-\\omega^2</span>. Insert these into <span class=\"fl-inline\">\\nabla^2 E_y=c^{-2}\\partial_t^2 E_y</span> and cancel the common pattern.</p><span class=\"fl-display\">\\frac{\\omega^2}{c^2}=\\left(\\frac{m\\pi}{a}\\right)^2+\\left(\\frac{n\\pi}{d}\\right)^2</span><span class=\"fl-display\">f_{mn}=\\frac c2\\sqrt{\\left(\\frac ma\\right)^2+\\left(\\frac nd\\right)^2}.</span><div class=\"fl-lab\"></div>",
   "heading": "Let the wave equation choose the frequency"
  },
  {
   "body": "<p>Take <span class=\"fl-inline\">a=0.20</span> m and <span class=\"fl-inline\">d=0.30</span> m with <span class=\"fl-inline\">m=1</span> and <span class=\"fl-inline\">n=2</span>. The two spatial factors have reciprocal lengths 5 and 6.67 per meter. Their quadratic sum gives a frequency about 1.25 GHz. There is a plane of zero electric field halfway along the long direction. The field on opposite sides points in opposite directions at a given instant.</p><p>Faraday’s law supplies the accompanying magnetic field. Its oscillation is shifted by a quarter cycle, so the energy alternates between electric and magnetic forms. Finite wall resistance dissipates some energy each cycle, broadening a real cavity’s resonances.</p>",
   "heading": "Inspect a mode"
  },
  {
   "body": "<p>If every linear dimension doubles but the same mode counts are used, what happens to the frequency?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Both reciprocal-length terms are halved. Their squares each fall to one quarter, so the square root halves. The resonant frequency is half as large, consistent with twice the distance available for each half wave.</p>"
  }
 ]
});
