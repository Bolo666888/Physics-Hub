Feynman.add('2-05', 'intro', {
 "title": "Why does the field of a long wire fall as one over distance?",
 "model": true,
 "groups": [
  {
   "body": "<p>Double the distance from an isolated point charge and its electric field drops to one quarter. Double the distance from a very long uniformly charged wire and the field drops only to one half. The same inverse-square force law between individual charges underlies both observations.</p><p>A useful way to predict the difference is to count how rapidly the area carrying a fixed amount of electric flux grows.</p>"
  },
  {
   "body": "<p>Idealize the wire as an infinite line with uniform charge per unit length <span class=\"fl-inline\">\\lambda</span>. There is no distinguished position along the line or direction around it. Reflection in a plane perpendicular to the wire removes any preferred axial direction. Reflection in a plane through the wire removes an azimuthal component. The field must be radial and its magnitude can depend only on the distance <span class=\"fl-inline\">r</span> to the line.</p><p>Choose a closed cylinder coaxial with the line, of radius <span class=\"fl-inline\">r</span> and length <span class=\"fl-inline\">L</span>. On the curved side, the field is normal to the surface and constant in magnitude. On the two flat caps it lies parallel to the surfaces, so their flux is zero.</p><span class=\"fl-display\">\\oint\\mathbf E\\cdot d\\mathbf A=E_r(2\\pi rL).</span>",
   "heading": "Choose a boundary that fits the source"
  },
  {
   "body": "<p>The cylinder encloses a length <span class=\"fl-inline\">L</span> of charge, giving <span class=\"fl-inline\">Q_{\\rm enc}=\\lambda L</span>. Apply Gauss’s law and divide by the curved area. The length cancels, so stretching the cylinder has no effect on the inferred field.</p><span class=\"fl-display\">E_r(2\\pi rL)=\\frac{\\lambda L}{\\epsilon_0},\\qquad E_r=\\frac{\\lambda}{2\\pi\\epsilon_0r}.</span><p>For positive line charge the field points outward. A negative value of <span class=\"fl-inline\">\\lambda</span> reverses it. The cylindrical area grows linearly with <span class=\"fl-inline\">r</span>. A sphere around a point charge grows in area as <span class=\"fl-inline\">r^2</span>. That geometric difference explains the two powers.</p><div class=\"fl-lab\"></div>",
   "heading": "Insert the enclosed charge"
  },
  {
   "body": "<p>For <span class=\"fl-inline\">\\lambda=2</span> nC/m at <span class=\"fl-inline\">r=2</span> cm the model predicts about 1800 V/m. At 4 cm it predicts about 900 V/m. A very long real wire can approximate the line near its middle, with distances large compared with its radius and small compared with its distance to the ends.</p><p>At distances far larger than the entire finite wire, the total charge is localized and its leading field has the usual inverse-square dependence. Gauss’s law remains valid throughout. It is the symmetry argument used to take the field out of the integral that fails near the ends.</p>",
   "heading": "Test where the approximation fails"
  },
  {
   "body": "<p>If the Gaussian cylinder becomes twice as long at the same radius, which quantities double and which stay unchanged?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Enclosed charge, curved area and total outward flux all double. The field on the curved side stays fixed because the flux and the area increase in the same proportion. The caps continue to contribute zero in the infinite-line model.</p>"
  }
 ]
});
