Feynman.add('1-50', 'intro', {
 "title": "How does a smooth sum make a sharp corner?",
 "model": true,
 "groups": [
  {
   "body": "<p>Try to represent a periodic profile that jumps from <span class=\"fl-inline\">-1</span> to <span class=\"fl-inline\">+1</span> at the origin and back again at the end of each half cycle. Every sine wave is smooth. Yet by choosing amplitudes carefully, their sum can approximate this discontinuous shape with increasing accuracy away from the jumps.</p><p>The key is to isolate the contribution from one frequency while all the others average away.</p>"
  },
  {
   "body": "<p>Let <span class=\"fl-inline\">x</span> run from <span class=\"fl-inline\">-\\pi</span> to <span class=\"fl-inline\">\\pi</span> and repeat the profile every <span class=\"fl-inline\">2\\pi</span>. Set <span class=\"fl-inline\">f(x)=-1</span> for negative <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">+1</span> for positive <span class=\"fl-inline\">x</span> inside this period. The function is odd. Its average is zero, and the integral of <span class=\"fl-inline\">f(x)\\cos(nx)</span> over this symmetric interval vanishes because the integrand is odd.</p><p>The remaining expansion uses sine terms. To find the coefficient of <span class=\"fl-inline\">\\sin(mx)</span>, multiply the whole expansion by that sine and integrate over one period.</p><span class=\"fl-display\">\\int_{-\\pi}^{\\pi}\\sin(nx)\\sin(mx)\\,dx=\\begin{cases}0&amp;n\\ne m,\\\\ \\pi&amp;n=m.\\end{cases}</span><p>For positive integer indices this follows by writing the product as half the difference of cosines at frequencies <span class=\"fl-inline\">n-m</span> and <span class=\"fl-inline\">n+m</span>. A nonzero integer number of cycles integrates to zero. When the indices match, one cosine becomes the constant 1.</p>",
   "heading": "Use symmetry to remove half the work"
  },
  {
   "body": "<p>All terms except the matching one disappear, leaving <span class=\"fl-inline\">\\pi b_m</span>. The product of the two odd functions <span class=\"fl-inline\">f</span> and <span class=\"fl-inline\">\\sin(mx)</span> is even, so we can double its integral over the positive half.</p><span class=\"fl-display\">b_m=\\frac2\\pi\\int_0^\\pi\\sin(mx)\\,dx=\\frac{2[1-(-1)^m]}{\\pi m}.</span><p>Even harmonics vanish. The odd ones give</p><span class=\"fl-display\">f(x)\\sim\\frac4\\pi\\left(\\sin x+\\frac{\\sin3x}{3}+\\frac{\\sin5x}{5}+\\cdots\\right).</span><div class=\"fl-lab\"></div>",
   "heading": "Recover each coefficient"
  },
  {
   "body": "<p>At the jump <span class=\"fl-inline\">x=0</span> every sine is zero. The series takes the midpoint of the left and right values. Adding more harmonics makes the transition narrower. The small peak beyond the intended height persists near the edge while moving closer to it, an example of the Gibbs phenomenon.</p><p>Orthogonality also lets us account for mean-square size. When the sum is squared and averaged, cross terms vanish. Each sine contributes half the square of its coefficient. The fundamental alone supplies <span class=\"fl-inline\">(4/\\pi)^2/2=8/\\pi^2</span>, about 81% of this profile’s mean square.</p>",
   "heading": "Inspect the troublesome points"
  },
  {
   "body": "<p>Why can no choice of sine coefficients reproduce a nonzero constant offset over the whole period?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Every integer sine harmonic has zero average over one period. Their finite sums also have zero average, and so does their mean-square limit. A constant term is needed to supply a nonzero average independently of the oscillating terms.</p>"
  }
 ]
});
