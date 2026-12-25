Feynman.add('3-16', 'intro', {
 "title": "Why is a wave function squared before it is integrated?",
 "model": true,
 "groups": [
  {
   "body": "<p>Put a particle in a one-dimensional box with perfectly confining walls at 0 and <span class=\"fl-inline\">L</span>. At a given position the wave function can be positive, negative or complex. A detector operating over a short interval must nevertheless give a nonnegative probability. The link between amplitudes and detector counts also determines the normalization and units of the wave function.</p>"
  },
  {
   "body": "<p>Divide the line into small cells of width <span class=\"fl-inline\">\\Delta x</span>. If <span class=\"fl-inline\">c_j</span> is the amplitude for cell <span class=\"fl-inline\">j</span>, its probability is <span class=\"fl-inline\">|c_j|^2</span>. To obtain a finite probability density in the continuum, set <span class=\"fl-inline\">c_j\\approx\\psi(x_j)\\sqrt{\\Delta x}</span>. Then the sum over cells inside a region becomes</p><span class=\"fl-display\">\\sum_{j\\ \\mathrm{in\\ region}}|c_j|^2\\longrightarrow\\int_{\\rm region}|\\psi(x)|^2\\,dx.</span><p>The total probability must be one. In one dimension the density therefore has units of inverse length, and <span class=\"fl-inline\">\\psi</span> has units of inverse square root length. A density can exceed one in suitable units without any probability exceeding one.</p>",
   "heading": "Pass from cells to a continuous coordinate"
  },
  {
   "body": "<p>Inside the box take the potential to be zero. A state of definite energy satisfies <span class=\"fl-inline\">-\\hbar^2\\psi''/(2m)=E\\psi</span>. Define <span class=\"fl-inline\">k^2=2mE/\\hbar^2</span>. The general solution for positive energy is a sine plus a cosine. The wall condition <span class=\"fl-inline\">\\psi(0)=0</span> removes the cosine. The second condition <span class=\"fl-inline\">\\psi(L)=0</span> requires <span class=\"fl-inline\">kL=n\\pi</span> for a nonzero sine.</p><p>The integral of <span class=\"fl-inline\">\\sin^2(n\\pi x/L)</span> over the box is <span class=\"fl-inline\">L/2</span>. Use that to fix the amplitude, and use <span class=\"fl-inline\">E=\\hbar^2k^2/(2m)</span> for the energy.</p><span class=\"fl-display\">\\psi_n=\\sqrt{\\frac2L}\\sin\\frac{n\\pi x}{L},\\qquad E_n=\\frac{n^2\\pi^2\\hbar^2}{2mL^2}.</span><div class=\"fl-lab\"></div>",
   "heading": "Solve the spatial equation in the box"
  },
  {
   "body": "<p>For a detector spanning the left wall to position <span class=\"fl-inline\">x</span>, integrate the density using <span class=\"fl-inline\">2\\sin^2u=1-\\cos2u</span>. The result is</p><span class=\"fl-display\">P(0&lt;X&lt;x)=\\frac{x}{L}-\\frac{\\sin(2n\\pi x/L)}{2n\\pi}.</span><p>In the second level the density at the center is zero, yet the probability anywhere in the left half is exactly one half. A node describes a point in the spatial pattern. An actual detector covers a finite region and must be modeled by an integral over that region.</p>",
   "heading": "Predict what a position detector sees"
  },
  {
   "body": "<p>In the ground state, is a detection in the first quarter of the box as likely as a uniform spatial distribution would predict?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Put <span class=\"fl-inline\">n=1</span> and <span class=\"fl-inline\">x=L/4</span>. The probability is <span class=\"fl-inline\">1/4-1/(2\\pi)\\approx0.091</span>. This is smaller than <span class=\"fl-inline\">1/4</span> because the wave function is forced to zero at the wall and the ground-state density concentrates near the middle.</p>"
  }
 ]
});
