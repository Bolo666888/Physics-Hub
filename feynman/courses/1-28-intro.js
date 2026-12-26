Feynman.add('1-28', 'intro', {
 "title": "Why is a short antenna quiet along its own axis?",
 "model": true,
 "groups": [
  {
   "body": "<p>Charges oscillate up and down in a very short straight antenna. Place two receivers at the same large distance, one directly above the antenna and one to its side. The side receiver picks up a strong radiated wave. The receiver along the axis sees a null in the ideal radiation pattern.</p><p>The answer is hidden in the direction of the electric field. Far from a localized oscillating source, the propagating electric field is transverse to the ray from source to observer.</p>"
  },
  {
   "body": "<p>Let <span class=\"fl-inline\">\\hat{\\mathbf n}</span> point from the source toward the receiver. Split a charge’s acceleration <span class=\"fl-inline\">\\mathbf a</span> into a part along <span class=\"fl-inline\">\\hat{\\mathbf n}</span> and a part perpendicular to it. The longitudinal part is its projection times the direction vector. Subtracting leaves</p><span class=\"fl-display\">\\mathbf a_\\perp=\\mathbf a-(\\mathbf a\\cdot\\hat{\\mathbf n})\\hat{\\mathbf n}.</span><p>If <span class=\"fl-inline\">\\theta</span> is the angle between the oscillation axis and the ray, the size of the transverse acceleration is <span class=\"fl-inline\">|a|\\sin\\theta</span>. The far-field radiation law for a slowly moving charge gives the field magnitude at distance <span class=\"fl-inline\">R</span> as</p><span class=\"fl-display\">|E_{\\rm rad}|=\\frac{|q|}{4\\pi\\epsilon_0c^2 R}\\,|a(t-R/c)|\\sin\\theta.</span><p>The argument <span class=\"fl-inline\">t-R/c</span> means that changes at the source take time to arrive. For a small dipole the individual contributions add coherently with the same angular factor. Terms falling faster than <span class=\"fl-inline\">1/R</span> can still matter close to the antenna.</p>",
   "heading": "Keep the transverse part of the acceleration"
  },
  {
   "body": "<p>The energy flux of a traveling electromagnetic wave is proportional to its squared electric field. Average over a cycle and square the geometric factors. A patch of area <span class=\"fl-inline\">R^2d\\Omega</span> intercepts a fixed solid angle <span class=\"fl-inline\">d\\Omega</span>.</p><span class=\"fl-display\">\\langle S\\rangle\\propto\\frac{\\sin^2\\theta}{R^2},\\qquad \\frac{dP}{d\\Omega}\\propto\\sin^2\\theta.</span><p>The growing patch area exactly compensates for the declining intensity. At <span class=\"fl-inline\">30^\\circ</span> the field amplitude is half its sideways value and the intensity is one quarter.</p><div class=\"fl-lab\"></div>",
   "heading": "Go from field to received power"
  },
  {
   "body": "<p>A polar plot uses the radius to represent power per solid angle. The picture is a slice through the radiation pattern. Rotate the slice around the antenna axis in your imagination. The two side lobes form a single ring of strong emission, with a hole along the axis. The transmitter has no preferred azimuth in this idealization.</p>",
   "heading": "Read the shape in three dimensions"
  },
  {
   "body": "<p>Receiver A is sideways at distance <span class=\"fl-inline\">R</span>. Receiver B is at <span class=\"fl-inline\">30^\\circ</span> to the axis and distance <span class=\"fl-inline\">2R</span>. What fraction of A’s intensity reaches B?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The angular factor gives <span class=\"fl-inline\">\\sin^2 30^\\circ=1/4</span>. The greater distance contributes another <span class=\"fl-inline\">1/4</span>. With the same source and both receivers in the far field, the result is <span class=\"fl-inline\">1/16</span>.</p>"
  }
 ]
});
