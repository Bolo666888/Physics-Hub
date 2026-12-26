Feynman.add('1-07', 'intro', {
 "title": "Can a year tell us how strong gravity is?",
 "model": true,
 "groups": [
  {
   "body": "<p>A distant body circles a star. We can measure the size of the orbit and time each circuit without touching either object. These two measurements already tell us the inward acceleration needed to hold the body on its path. Compare many orbits and we can infer how the force changes with distance.</p>"
  },
  {
   "body": "<p>Start with uniform circular motion of radius <span class=\"fl-inline\">r</span>, speed <span class=\"fl-inline\">v</span> and period <span class=\"fl-inline\">T</span>. Over a short time <span class=\"fl-inline\">\\Delta t</span>, the body traces an arc of length <span class=\"fl-inline\">v\\Delta t</span>. Its radius sweeps an angle <span class=\"fl-inline\">\\Delta\\theta=v\\Delta t/r</span> in radians.</p><p>The velocity is tangent to the circle. As the radius turns, the velocity arrow rotates through exactly the same angle. Place the two velocity arrows tail to tail. The short chord joining their tips has length <span class=\"fl-inline\">2v\\sin(\\Delta\\theta/2)</span>. For a very small angle this approaches <span class=\"fl-inline\">v\\Delta\\theta</span>. Its direction approaches the inward radius at the midpoint of the arc.</p><span class=\"fl-display\">a=\\lim_{\\Delta t\\to0}\\frac{|\\Delta\\mathbf v|}{\\Delta t}=\\frac{v^2}{r}.</span><p>The speed is constant while the velocity changes. Replacing <span class=\"fl-inline\">v</span> by the circumference divided by one period gives an acceleration expressed entirely in terms of observations.</p><span class=\"fl-display\">a=\\frac{4\\pi^2r}{T^2}.</span>",
   "heading": "Calculate the change of direction"
  },
  {
   "body": "<p>Kepler found that orbital period squared scales with the cube of the semimajor axis for planets around the Sun. For our circular approximation that axis is <span class=\"fl-inline\">r</span>. Write <span class=\"fl-inline\">T^2=Cr^3</span> and substitute into the acceleration.</p><span class=\"fl-display\">a=\\frac{4\\pi^2}{C}\\frac{1}{r^2}.</span><p>The inverse square has emerged from a timing law and geometry. Newtonian gravity identifies the constant <span class=\"fl-inline\">4\\pi^2/C</span> as <span class=\"fl-inline\">GM</span> when the planet is much lighter than the central mass <span class=\"fl-inline\">M</span>. This explains why different stars give different values of <span class=\"fl-inline\">C</span>.</p><div class=\"fl-lab\"></div>",
   "heading": "Read a force law from the data"
  },
  {
   "body": "<p>At four times Earth’s orbital radius around a Sun-like star the period is <span class=\"fl-inline\">\\sqrt{4^3}=8</span> years. The path is four times longer and the orbital speed is half as large. Both changes contribute to the longer year.</p><p>For a pair of stars of comparable mass, both move. Apply the force law to each and subtract their accelerations. The relative orbit depends on <span class=\"fl-inline\">G(M+m)</span>, since each object accelerates toward the other. A period and a relative orbital size then measure the sum of the two masses.</p>",
   "heading": "Check the mass assumption"
  },
  {
   "body": "<p>Two planets have the same orbital radius but orbit different stars. The first completes a circuit in half the time. How do the stellar masses compare if both planet masses are negligible?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The inferred mass is <span class=\"fl-inline\">M=4\\pi^2r^3/(GT^2)</span>. The first star has four times the mass. At the same radius the first planet must travel twice as fast, so its required inward acceleration is four times as large.</p>"
  }
 ]
});
