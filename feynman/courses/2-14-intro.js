Feynman.add('2-14', 'intro', {
 "title": "How do currents on opposite sides of a loop cooperate?",
 "model": true,
 "groups": [
  {
   "body": "<p>A circular loop carrying steady current creates a field at its center. At a point away from the center but still on the axis, every little piece of wire is seen at a tilt. Why does the total field still point along the axis, and how quickly does it fall away?</p>"
  },
  {
   "body": "<p>Let the loop be in the <span class=\"fl-inline\">xy</span> plane with radius <span class=\"fl-inline\">a</span> and current <span class=\"fl-inline\">I</span> counterclockwise as viewed from positive <span class=\"fl-inline\">z</span>. The observation point is on the axis at height <span class=\"fl-inline\">z</span>. Its distance from every current element is <span class=\"fl-inline\">s=\\sqrt{a^2+z^2}</span>.</p><p>The Biot–Savart law assigns a field contribution to a small directed arc <span class=\"fl-inline\">d\\boldsymbol\\ell</span>. The vector <span class=\"fl-inline\">\\hat{\\mathbf s}</span> points from that arc toward the observer.</p><span class=\"fl-display\">d\\mathbf B=\\frac{\\mu_0I}{4\\pi}\\frac{d\\boldsymbol\\ell\\times\\hat{\\mathbf s}}{s^2}.</span><p>The tangent to the loop is perpendicular to the plane containing the loop radius and the axis. It is therefore perpendicular to <span class=\"fl-inline\">\\hat{\\mathbf s}</span>, so the magnitude of the cross product is <span class=\"fl-inline\">d\\ell</span>. The radial field components from diametrically opposed arcs cancel. Their axial components have the same sign.</p>",
   "heading": "Keep the vector directions during the sum"
  },
  {
   "body": "<p>The right triangle formed by <span class=\"fl-inline\">a</span>, <span class=\"fl-inline\">z</span> and <span class=\"fl-inline\">s</span> gives an axial fraction <span class=\"fl-inline\">a/s</span> of each field contribution. For example, at the point <span class=\"fl-inline\">(a,0,0)</span>, the tangent is along <span class=\"fl-inline\">y</span>, and the cross product with <span class=\"fl-inline\">(-a,0,z)/s</span> has <span class=\"fl-inline\">z</span> component <span class=\"fl-inline\">a/s</span>.</p><span class=\"fl-display\">dB_z=\\frac{\\mu_0 I a}{4\\pi s^3}\\,d\\ell.</span><p>All factors except arc length are the same around the loop. Integrate <span class=\"fl-inline\">d\\ell</span> to get <span class=\"fl-inline\">2\\pi a</span>.</p><span class=\"fl-display\">B_z(z)=\\frac{\\mu_0 I a^2}{2(a^2+z^2)^{3/2}}.</span><div class=\"fl-lab\"></div>",
   "heading": "Project onto the axis"
  },
  {
   "body": "<p>At the center <span class=\"fl-inline\">B_z=\\mu_0I/(2a)</span>. A loop of radius 5 cm carrying 10 A produces about 126 μT there. At one radius away the field is smaller by <span class=\"fl-inline\">2^{3/2}</span>, giving about 44.4 μT.</p><p>Far away the denominator approaches <span class=\"fl-inline\">|z|^3</span>. In terms of the magnetic moment <span class=\"fl-inline\">\\mu=I\\pi a^2</span>, the leading field is <span class=\"fl-inline\">\\mu_0\\mu/(2\\pi|z|^3)</span>. The loop behaves as a magnetic dipole. Contributions that would individually fall as <span class=\"fl-inline\">1/s^2</span> have partly canceled in the vector sum.</p>",
   "heading": "Check both ends of the formula"
  },
  {
   "body": "<p>The observer moves from <span class=\"fl-inline\">z=a</span> to <span class=\"fl-inline\">z=-a</span> without changing the current. Does the field reverse?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The axial expression is even in <span class=\"fl-inline\">z</span>. The transverse contributions reverse their tilts but still cancel. Both axial fields point toward positive <span class=\"fl-inline\">z</span> for the stated current direction. Reversing the current would reverse both fields.</p>"
  }
 ]
});
