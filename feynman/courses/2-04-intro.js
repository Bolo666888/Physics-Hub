Feynman.add('2-04', 'intro', {
 "title": "What does the field look like inside a charged ball?",
 "model": true,
 "groups": [
  {
   "body": "<p>A solid insulating sphere carries a fixed, uniformly distributed positive charge <span class=\"fl-inline\">Q</span> through its volume. From outside it produces the same electric field as a point charge at the center. If we carry that point-charge formula all the way inside, the field would diverge at the center. Symmetry gives a conflicting prediction there. Every direction is equivalent, so the central field must vanish.</p>"
  },
  {
   "body": "<p>Take a sphere of radius <span class=\"fl-inline\">R</span> centered at the origin. At a point a distance <span class=\"fl-inline\">r</span> from the center, rotations about the radial line leave the source unchanged. A transverse field would pick a preferred direction and violate that symmetry. Thus the field is radial. Rotations that move one point to another at the same radius also show that the magnitude is constant over a concentric spherical surface.</p><p>Gauss’s law says the total electric flux through this imaginary surface equals the charge inside divided by <span class=\"fl-inline\">\\epsilon_0</span>. Because the field is normal to the surface and has one value there, the integral reduces to area times field.</p><span class=\"fl-display\">4\\pi r^2 E_r(r)=\\frac{Q_{\\rm enc}(r)}{\\epsilon_0}.</span>",
   "heading": "Decide what symmetry actually tells us"
  },
  {
   "body": "<p>For <span class=\"fl-inline\">r\\geq R</span>, all the charge is enclosed. Within the material the charge density is <span class=\"fl-inline\">Q/(4\\pi R^3/3)</span>. Multiply this by the smaller enclosed volume <span class=\"fl-inline\">4\\pi r^3/3</span>. The charge fraction is <span class=\"fl-inline\">(r/R)^3</span>, and dividing by the Gaussian area removes two powers of <span class=\"fl-inline\">r</span>.</p><span class=\"fl-display\">E_r(r)=\\frac{Q}{4\\pi\\epsilon_0}\\begin{cases}r/R^3,&amp;0\\le r\\le R,\\\\ 1/r^2,&amp;r\\ge R.\\end{cases}</span><div class=\"fl-lab\"></div>",
   "heading": "Count how much charge is actually inside"
  },
  {
   "body": "<p>At <span class=\"fl-inline\">r=R/2</span> only one eighth of the charge is enclosed, while the area is one quarter of the surface area. The field is therefore half the surface field. At <span class=\"fl-inline\">r=2R</span> all charge is enclosed, but the area is four times larger. The field is one quarter of its surface value.</p><p>The expressions agree at <span class=\"fl-inline\">R</span>, as expected because the model has no singular sheet of charge on the surface. The slope changes because the volume charge density drops abruptly to zero there. At the center the linear formula gives zero, in agreement with the original symmetry argument.</p>",
   "heading": "Check the join and the limiting cases"
  },
  {
   "body": "<p>The same charge is redistributed uniformly onto an infinitesimally thin spherical shell of radius <span class=\"fl-inline\">R</span>. Which part of the field changes?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Outside the shell both symmetry and enclosed charge are unchanged, so the external field is the same. For <span class=\"fl-inline\">r&lt;R</span> the enclosed charge is now zero. Spherical symmetry then forces the entire interior field to vanish. The ideal surface charge causes a jump in the normal field at the shell.</p>"
  }
 ]
});
