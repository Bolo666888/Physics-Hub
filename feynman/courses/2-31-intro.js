Feynman.add('2-31', 'intro', {
 "title": "What if a dipole points away from the applied field direction?",
 "model": true,
 "groups": [
  {
   "body": "<p>In an isotropic material a weak electric field can induce a dipole proportional to that field. The proportionality is one number. In a crystal the charges can move more easily in one direction than another. The dipole may tilt away from the field. What information replaces the single proportionality constant?</p>"
  },
  {
   "body": "<p>Work in a plane. Apply a unit electric field along <span class=\"fl-inline\">x</span> and record both components of the induced dipole. Those two readings form the first column of a matrix. Repeat along <span class=\"fl-inline\">y</span> for the second column. If the response is linear, an arbitrary field is a weighted sum of the two test fields and the response is the same weighted sum of the two measured columns.</p><span class=\"fl-display\">\\begin{pmatrix}p_x\\\\p_y\\end{pmatrix}=\\begin{pmatrix}\\alpha_{xx}&amp;\\alpha_{xy}\\\\\\alpha_{yx}&amp;\\alpha_{yy}\\end{pmatrix}\\begin{pmatrix}E_x\\\\E_y\\end{pmatrix}.</span><p>The first index names the measured component. The second names the driving component. The polarizability tensor represents this physical map between vectors.</p>",
   "heading": "Measure the response to two independent inputs"
  },
  {
   "body": "<p>For a real symmetric static polarizability, choose perpendicular eigenvectors as the axes. Each such direction responds along itself, so the matrix is diagonal in that frame. Let the two diagonal coefficients be 2 and 1 in chosen units. For a unit field making angle <span class=\"fl-inline\">\\theta</span> with the first axis,</p><span class=\"fl-display\">\\mathbf E=(\\cos\\theta,\\sin\\theta),\\qquad \\mathbf p=(2\\cos\\theta,\\sin\\theta).</span><p>The endpoint of the field arrow traces a circle. The dipole endpoint satisfies <span class=\"fl-inline\">(p_x/2)^2+p_y^2=1</span>, an ellipse. At <span class=\"fl-inline\">45^\\circ</span> the ratio <span class=\"fl-inline\">p_y/p_x=1/2</span> gives a dipole angle about <span class=\"fl-inline\">26.6^\\circ</span>. The stronger horizontal response pulls the resultant closer to the horizontal axis.</p><div class=\"fl-lab\"></div>",
   "heading": "Use the principal directions"
  },
  {
   "body": "<p>Let an orthogonal matrix <span class=\"fl-inline\">R</span> convert old vector components into new ones. Then <span class=\"fl-inline\">\\mathbf E'=R\\mathbf E</span> and <span class=\"fl-inline\">\\mathbf p'=R\\mathbf p</span>. Invert the first relation using <span class=\"fl-inline\">R^{-1}=R^{\\mathsf T}</span> and substitute into the response equation.</p><span class=\"fl-display\">\\mathbf p'=R\\alpha R^{\\mathsf T}\\mathbf E',\\qquad \\alpha'=R\\alpha R^{\\mathsf T}.</span><p>The two matrix factors have different jobs. One re-expresses the input in the original axes and the other converts the output to the new axes. The physical response is unchanged even if off-diagonal components appear.</p>",
   "heading": "Rotate the coordinates without rotating the crystal"
  },
  {
   "body": "<p>With the same unit field, at which angles in the first quadrant is the dipole exactly parallel to it when the two principal coefficients differ?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The perpendicular component is <span class=\"fl-inline\">\\mathbf p\\cdot(-\\sin\\theta,\\cos\\theta)=-\\sin\\theta\\cos\\theta</span>. It vanishes at <span class=\"fl-inline\">0^\\circ</span> and <span class=\"fl-inline\">90^\\circ</span>, the two principal axes. If the coefficients were equal, every direction would give parallel response.</p>"
  }
 ]
});
