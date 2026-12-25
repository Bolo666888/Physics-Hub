Feynman.add('3-11', 'intro', {
 "title": "Can a measurement recover a relative phase?",
 "model": true,
 "groups": [
  {
   "body": "<p>Prepare a spin-half state with equal probabilities for up and down along <span class=\"fl-inline\">z</span>. That information alone cannot tell us whether the same preparation yields a definite result along <span class=\"fl-inline\">x</span>, along <span class=\"fl-inline\">y</span>, or along some other transverse direction. All those possibilities can have identical <span class=\"fl-inline\">z</span> counts. To distinguish them, change the measurement.</p>"
  },
  {
   "body": "<p>After dropping an overall phase, a normalized pure state can be written as</p><span class=\"fl-display\">|\\psi\\rangle=\\begin{pmatrix}a\\\\b\\end{pmatrix}=\\begin{pmatrix}\\cos(\\theta/2)\\\\e^{i\\phi}\\sin(\\theta/2)\\end{pmatrix}.</span><p>The angle <span class=\"fl-inline\">\\theta</span> fixes the two magnitudes. The angle <span class=\"fl-inline\">\\phi</span> is their relative phase. In units where the two spin outcomes are labeled <span class=\"fl-inline\">+1</span> and <span class=\"fl-inline\">-1</span>, the measurement operators are the Pauli matrices.</p><span class=\"fl-display\">\\sigma_x=\\begin{pmatrix}0&amp;1\\\\1&amp;0\\end{pmatrix},\\quad \\sigma_y=\\begin{pmatrix}0&amp;-i\\\\i&amp;0\\end{pmatrix},\\quad \\sigma_z=\\begin{pmatrix}1&amp;0\\\\0&amp;-1\\end{pmatrix}.</span>",
   "heading": "Write down what the amplitudes contain"
  },
  {
   "body": "<p>Apply <span class=\"fl-inline\">\\sigma_x</span> to the column. This swaps <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">b</span>. Take the inner product with the original state by multiplying with the conjugate row <span class=\"fl-inline\">(a^*,b^*)</span>. The result is <span class=\"fl-inline\">a^*b+b^*a=2\\operatorname{Re}(a^*b)</span>. The <span class=\"fl-inline\">y</span> matrix supplies opposite imaginary factors and isolates <span class=\"fl-inline\">2\\operatorname{Im}(a^*b)</span>. The diagonal <span class=\"fl-inline\">z</span> matrix gives <span class=\"fl-inline\">|a|^2-|b|^2</span>.</p><span class=\"fl-display\">\\begin{aligned}\\langle\\sigma_x\\rangle&amp;=\\sin\\theta\\cos\\phi,\\\\\\langle\\sigma_y\\rangle&amp;=\\sin\\theta\\sin\\phi,\\\\\\langle\\sigma_z\\rangle&amp;=\\cos\\theta.\\end{aligned}</span><p>These three averages are the coordinates of the state’s Bloch vector. Their squared sum is one for the pure states considered here.</p><div class=\"fl-lab\"></div>",
   "heading": "Calculate the means by matrix multiplication"
  },
  {
   "body": "<p>For either outcome variable, <span class=\"fl-inline\">\\langle\\sigma\\rangle=P_+-P_-</span> and <span class=\"fl-inline\">P_++P_-=1</span>. Add the two equations to find <span class=\"fl-inline\">P_+=(1+\\langle\\sigma\\rangle)/2</span>. At <span class=\"fl-inline\">\\theta=90^\\circ</span> and <span class=\"fl-inline\">\\phi=0</span>, the <span class=\"fl-inline\">z</span> measurement is split evenly but the <span class=\"fl-inline\">x</span> measurement gives <span class=\"fl-inline\">+1</span> with certainty.</p><p>Use fresh, identically prepared particles for the different settings. Measuring one component can disturb subsequent measurements of another. A statistical mixture can give a Bloch vector shorter than one, which also changes the interpretation of the three averages.</p>",
   "heading": "Turn means into counts"
  },
  {
   "body": "<p>Two pure states have equal up and down magnitudes with phases <span class=\"fl-inline\">+\\pi/2</span> and <span class=\"fl-inline\">-\\pi/2</span>. Which of the three measurements cleanly distinguishes them?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The <span class=\"fl-inline\">y</span> means are <span class=\"fl-inline\">+1</span> and <span class=\"fl-inline\">-1</span>. The states therefore give opposite certain results along <span class=\"fl-inline\">y</span>. Both have zero <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">z</span> means, so those settings give equal probabilities for the two signs in either state.</p>"
  }
 ]
});
