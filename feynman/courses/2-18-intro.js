Feynman.add('2-18', 'intro', {
 "title": "What crosses the gap in a charging capacitor?",
 "model": true,
 "groups": [
  {
   "body": "<p>Draw a circle around a wire carrying current into one plate of a capacitor. Span the circle with a flat surface cutting the wire. The surface intercepts a conduction current. Now bow the surface outward until it passes between the plates and misses the wire. No charge crosses the insulating gap. Should the magnetic circulation around the original circle change because of an imaginary choice of surface?</p>"
  },
  {
   "body": "<p>The steady-current equation <span class=\"fl-inline\">\\nabla\\times\\mathbf B=\\mu_0\\mathbf J</span> has a hidden requirement. Take its divergence. The divergence of a curl is zero, so the equation requires <span class=\"fl-inline\">\\nabla\\cdot\\mathbf J=0</span>. During charging that condition fails near the plate where charge accumulates.</p><p>Charge conservation gives <span class=\"fl-inline\">\\nabla\\cdot\\mathbf J=-\\partial\\rho/\\partial t</span>. Gauss’s law gives <span class=\"fl-inline\">\\rho=\\epsilon_0\\nabla\\cdot\\mathbf E</span>. Combining them identifies a sum whose divergence vanishes even during charging.</p><span class=\"fl-display\">\\nabla\\cdot\\left(\\mathbf J+\\epsilon_0\\frac{\\partial\\mathbf E}{\\partial t}\\right)=0.</span><p>The Maxwell–Ampère law uses precisely this sum. The extra term is the displacement current density. Charge conservation explains the consistency of this addition. Its full physical content, including waves in vacuum, is tested experimentally.</p>",
   "heading": "Locate the missing term"
  },
  {
   "body": "<p>For plates of area <span class=\"fl-inline\">A</span> in vacuum, ignore fringing and use <span class=\"fl-inline\">E=Q/(\\epsilon_0A)</span> in the gap. Integrate the new term across the entire plate area.</p><span class=\"fl-display\">I_d=\\epsilon_0 A\\frac{dE}{dt}=\\frac{dQ}{dt}=I.</span><p>The bowed surface counts exactly the contribution that the flat surface counted in the wire. No carriers need to travel across the gap.</p><div class=\"fl-lab\"></div>",
   "heading": "Evaluate the second surface"
  },
  {
   "body": "<p>For round plates of radius <span class=\"fl-inline\">R</span>, an integration loop of radius <span class=\"fl-inline\">r&lt;R</span> between the plates captures only fraction <span class=\"fl-inline\">r^2/R^2</span> of the uniform displacement current. Symmetry makes the magnetic field tangential. Divide the enclosed contribution by the circumference using the Maxwell–Ampère law.</p><span class=\"fl-display\">B_\\phi=\\frac{\\mu_0 I}{2\\pi}\\begin{cases}r/R^2,&amp;r\\le R,\\\\1/r,&amp;r\\ge R.\\end{cases}</span><p>At <span class=\"fl-inline\">I=1</span> A and <span class=\"fl-inline\">R=5</span> cm, the edge field is about 4 μT. Inside it grows linearly. Outside the idealized field region the loop encloses the whole current and the magnetic field decreases. This estimate assumes slowly varying currents and the stated symmetric geometry.</p>",
   "heading": "Predict a smaller loop’s reading"
  },
  {
   "body": "<p>A circular loop in the gap has half the plate radius. What fractions of the total displacement current and the edge field does it measure?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Its area is one quarter of the plate area, so it encloses one quarter of the displacement current. Its circumference is one half as large, so the field is <span class=\"fl-inline\">(1/4)/(1/2)=1/2</span> of the edge value.</p>"
  }
 ]
});
