Feynman.add('2-27', 'intro', {
 "title": "Where does the power in a cable travel?",
 "model": true,
 "groups": [
  {
   "body": "<p>An ideal coaxial cable carries a steady current from a source to a load. One conductor runs down the center and a surrounding cylinder carries the return current. In the insulating gap there is essentially no conduction current. Nevertheless that gap contains both an electric field and a magnetic field. Their product tells us how much energy crosses the cable’s cross section each second.</p>"
  },
  {
   "body": "<p>Let the inner and outer radii be <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">b</span>. Take the inner conductor to be at voltage <span class=\"fl-inline\">V&gt;0</span> relative to the outer, with current <span class=\"fl-inline\">I</span> along positive <span class=\"fl-inline\">z</span>. Neglect losses and end effects. Cylindrical symmetry and Gauss’s law give a radial electric field of the form <span class=\"fl-inline\">E_r=C/r</span>. Integrate across the gap to determine <span class=\"fl-inline\">C</span> from the voltage.</p><span class=\"fl-display\">V=\\int_a^b E_r\\,dr=C\\ln(b/a),\\qquad E_r=\\frac{V}{r\\ln(b/a)}.</span><p>A circle of radius <span class=\"fl-inline\">r</span> in the gap encloses the outgoing current and none of the return. Ampère’s law gives the azimuthal magnetic field <span class=\"fl-inline\">B_\\phi=\\mu_0I/(2\\pi r)</span> for a nonmagnetic gap.</p>",
   "heading": "Find the two fields in the gap"
  },
  {
   "body": "<p>The electromagnetic energy flux density is the Poynting vector <span class=\"fl-inline\">\\mathbf S=\\mathbf E\\times\\mathbf B/\\mu_0</span>. Since <span class=\"fl-inline\">\\hat{\\mathbf r}\\times\\hat{\\boldsymbol\\phi}=\\hat{\\mathbf z}</span>, the flux points down the cable toward the load.</p><span class=\"fl-display\">S_z(r)=\\frac{VI}{2\\pi r^2\\ln(b/a)}.</span><p>A thin annulus has area <span class=\"fl-inline\">2\\pi r\\,dr</span>. It transmits <span class=\"fl-inline\">S_z</span> times that area in watts. Integrate from the inner surface to an intermediate radius <span class=\"fl-inline\">R</span>.</p><span class=\"fl-display\">P(a,R)=\\frac{VI}{\\ln(b/a)}\\int_a^R\\frac{dr}{r}=VI\\frac{\\ln(R/a)}{\\ln(b/a)}.</span><div class=\"fl-lab\"></div>",
   "heading": "Multiply locally, then add the area elements"
  },
  {
   "body": "<p>At <span class=\"fl-inline\">R=b</span>, the logarithms cancel and the total power is <span class=\"fl-inline\">VI</span>. A 10 V line carrying 2 A therefore transmits 20 W. The flux density is largest close to the inner conductor. Equal ratios of radii contribute equal amounts of power.</p><p>The conductors set the boundary conditions and supply the charge and current that create these fields. At a real resistive load the fields direct power into the material, where the local transfer rate per volume is <span class=\"fl-inline\">\\mathbf J\\cdot\\mathbf E</span>.</p>",
   "heading": "Compare with the circuit calculation"
  },
  {
   "body": "<p>At what radius has half the total power been counted for radii <span class=\"fl-inline\">a=1</span> mm and <span class=\"fl-inline\">b=5</span> mm?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Set <span class=\"fl-inline\">\\ln(R/a)=\\tfrac12\\ln(b/a)</span>. Exponentiating gives <span class=\"fl-inline\">R/a=\\sqrt{b/a}</span>, so <span class=\"fl-inline\">R=\\sqrt{ab}=\\sqrt5</span> mm, about 2.24 mm. The halfway point in power is the geometric mean of the radii.</p>"
  }
 ]
});
