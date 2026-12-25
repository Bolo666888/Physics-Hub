Feynman.add('2-36', 'intro', {
 "title": "How can magnetization survive without an applied field?",
 "model": true,
 "groups": [
  {
   "body": "<p>For independent moments in a warm sample, removing the field makes the two orientations equally likely. A ferromagnet can remain ordered below a critical temperature. A useful simplified explanation lets each moment respond to nearby moments as well as to the external field.</p>"
  },
  {
   "body": "<p>Write <span class=\"fl-inline\">m</span> for the average moment per particle divided by the saturation moment <span class=\"fl-inline\">\\mu</span>. Then <span class=\"fl-inline\">-1\\leq m\\leq1</span>. Suppose an effective internal field <span class=\"fl-inline\">B_0m</span> summarizes the tendency of microscopic exchange interactions to align neighboring moments. Here <span class=\"fl-inline\">B_0&gt;0</span> is a model parameter.</p><p>In a two-state thermal model the mean fraction in field <span class=\"fl-inline\">B</span> is <span class=\"fl-inline\">\\tanh(\\mu B/k_\\mathrm BT)</span>. Put in the proposed internal field with zero applied field. The result must agree with the original <span class=\"fl-inline\">m</span>, because the same particles both generate and respond to the effective field.</p><span class=\"fl-display\">m=\\tanh\\left(\\frac{T_c}{T}m\\right),\\qquad T_c=\\frac{\\mu B_0}{k_\\mathrm B}.</span><p>A solution is an intersection of a straight line and the response curve. Zero is always a solution. The question is whether a small incidental imbalance shrinks or grows.</p><div class=\"fl-lab\"></div>",
   "heading": "Let the sample contribute to its own effective field"
  },
  {
   "body": "<p>Near the origin <span class=\"fl-inline\">\\tanh u\\approx u</span>. A small trial value of <span class=\"fl-inline\">m</span> therefore returns approximately <span class=\"fl-inline\">(T_c/T)m</span>. Above <span class=\"fl-inline\">T_c</span> the slope is below one and the response diminishes the imbalance. Below <span class=\"fl-inline\">T_c</span> the slope exceeds one. The response reinforces the imbalance until saturation reduces the slope and a nonzero intersection is reached.</p><p>Both signs are possible because the equation is unchanged when both sides change sign. At <span class=\"fl-inline\">T=0.8T_c</span>, the nonzero roots are approximately <span class=\"fl-inline\">\\pm0.71</span>. The underlying symmetry does not select which sign a particular region adopts.</p>",
   "heading": "Test an infinitesimal imbalance"
  },
  {
   "body": "<p>Set <span class=\"fl-inline\">a=T_c/T</span> and keep the cubic term <span class=\"fl-inline\">\\tanh(am)\\approx am-(am)^3/3</span>. Move the linear term to one side and divide by <span class=\"fl-inline\">m</span> for a nonzero solution.</p><span class=\"fl-display\">m^2\\approx\\frac{3(a-1)}{a^3}.</span><p>Near the transition on the low-temperature side this predicts square-root growth. It is a mean-field estimate that neglects spatial fluctuations. A real specimen can also divide into domains with opposite magnetizations, so a small external reading can coexist with strong local order.</p>",
   "heading": "Estimate how the order first appears"
  },
  {
   "body": "<p>At <span class=\"fl-inline\">T=2T_c</span> a tiny trial magnetization is 0.02. What is the returned value approximately, and what does it say about the zero solution?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The small-signal slope is <span class=\"fl-inline\">T_c/T=1/2</span>. The returned value is about 0.01. Repeated self-consistent adjustment reduces small deviations in this model, so the zero solution is stable there.</p>"
  }
 ]
});
