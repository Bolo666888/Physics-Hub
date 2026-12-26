Feynman.add('1-27', 'intro', {
 "title": "Where must a screen go to catch a sharp image?",
 "model": true,
 "groups": [
  {
   "body": "<p>Place a small illuminated arrow in front of a thin converging lens. A bright blur appears on a screen behind it. Move the screen and the arrow snaps into focus, upside down. The lens has redirected light from each point on the object toward its own image point. To predict the screen position, follow just two rays from the tip.</p>"
  },
  {
   "body": "<p>Let the object be a distance <span class=\"fl-inline\">u</span> to the left of the lens and height <span class=\"fl-inline\">h</span> above the optical axis. Let a real image form a distance <span class=\"fl-inline\">v</span> to the right, with its tip a positive distance <span class=\"fl-inline\">H</span> below the axis. Assume a thin lens, small ray angles and a positive focal length <span class=\"fl-inline\">f</span>.</p><p>A ray through the optical center continues essentially straight. Its slope is the same on both sides of the lens, giving <span class=\"fl-inline\">H/h=v/u</span>. A second ray starts parallel to the axis at height <span class=\"fl-inline\">h</span>. The lens redirects it through the far focal point. It falls by <span class=\"fl-inline\">h</span> over distance <span class=\"fl-inline\">f</span> and then by <span class=\"fl-inline\">H</span> over distance <span class=\"fl-inline\">v-f</span>.</p><span class=\"fl-display\">\\frac{H}{h}=\\frac{v}{u},\\qquad \\frac{H}{h}=\\frac{v-f}{f}.</span><p>Equate the ratios, divide by <span class=\"fl-inline\">v</span> and move <span class=\"fl-inline\">1/v</span> to the left. The result connects all three distances. The signed magnification is negative because the image tip is below the axis.</p><span class=\"fl-display\">\\frac1u+\\frac1v=\\frac1f,\\qquad m=-\\frac vu.</span><div class=\"fl-lab\"></div>",
   "heading": "Use two triangles with a shared image"
  },
  {
   "body": "<p>Take <span class=\"fl-inline\">f=10</span> cm and <span class=\"fl-inline\">u=30</span> cm. Subtraction gives <span class=\"fl-inline\">1/v=1/10-1/30=1/15</span> per centimeter. Place the screen 15 cm beyond the lens. The magnification is <span class=\"fl-inline\">-1/2</span>, so a 4 cm arrow produces a 2 cm inverted image.</p><p>Bring the object toward the focal point. Solving gives <span class=\"fl-inline\">v=fu/(u-f)</span>, so the image recedes rapidly as <span class=\"fl-inline\">u</span> approaches <span class=\"fl-inline\">f</span> from above. At <span class=\"fl-inline\">u=f</span> the outgoing rays from a point are parallel. Put the object still closer and <span class=\"fl-inline\">v</span> becomes negative in this convention. Extending the diverging rays backward locates a virtual image on the object side.</p>",
   "heading": "Predict the size before moving the screen"
  },
  {
   "body": "<p>Two intersecting lines determine a point, but a sharp image also requires all the other rays from the same tip to arrive there. Real lenses depart from this ideal through aberrations, and even a perfect finite aperture produces a small diffraction pattern. The two-ray construction locates the predicted center of that image.</p>",
   "heading": "Know why the construction works"
  },
  {
   "body": "<p>Where should a 10 cm lens be placed relative to an object to make an inverted image of the same size?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Equal sizes require <span class=\"fl-inline\">|m|=1</span>, hence <span class=\"fl-inline\">v=u</span>. The lens equation becomes <span class=\"fl-inline\">2/u=1/f</span>. Both distances are 20 cm, so the lens is halfway between object and screen.</p>"
  }
 ]
});
