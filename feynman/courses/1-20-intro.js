Feynman.add('1-20', 'intro', {
 "title": "Which part of a force changes a spin?",
 "model": true,
 "groups": [
  {
   "body": "<p>Put a wrench on a bolt and push along the handle directly toward the bolt. You can push hard and still have little tendency to turn it. Move your hand to the same point and push sideways. The result depends on both the force and where its line of action lies relative to the pivot.</p>"
  },
  {
   "body": "<p>For a particle at position <span class=\"fl-inline\">\\mathbf r</span> relative to a fixed origin in an inertial frame, define angular momentum by the cross product <span class=\"fl-inline\">\\mathbf L=\\mathbf r\\times\\mathbf p</span>. Its direction is perpendicular to the plane formed by position and momentum. Use the right-hand rule to assign its sign.</p><p>Both <span class=\"fl-inline\">\\mathbf r</span> and <span class=\"fl-inline\">\\mathbf p</span> can change. Differentiate their product in its original order.</p><span class=\"fl-display\">\\frac{d\\mathbf L}{dt}=\\mathbf v\\times\\mathbf p+\\mathbf r\\times\\frac{d\\mathbf p}{dt}.</span><p>For an ordinary particle <span class=\"fl-inline\">\\mathbf p=m\\mathbf v</span>, so the first cross product vanishes. Newton’s momentum equation replaces the second derivative factor by the force. This identifies the quantity that changes angular momentum.</p><span class=\"fl-display\">\\frac{d\\mathbf L}{dt}=\\mathbf r\\times\\mathbf F=\\boldsymbol\\tau.</span><p>For several particles the same reasoning applies to their sum. Equal and opposite internal forces along the lines joining the particles give canceling internal torques.</p>",
   "heading": "Start with the change in angular momentum"
  },
  {
   "body": "<p>If <span class=\"fl-inline\">\\theta</span> is the angle from the handle to the applied force in its plane, the signed torque normal to the plane is <span class=\"fl-inline\">rF\\sin\\theta</span>. You can group the factors in either of two ways.</p><span class=\"fl-display\">\\tau_z=r(F\\sin\\theta)=(r\\sin\\theta)F.</span><p>The first form uses the force perpendicular to the handle. The second uses the signed lever arm of the full force. With <span class=\"fl-inline\">r=0.30</span> m, <span class=\"fl-inline\">F=10</span> N and <span class=\"fl-inline\">\\theta=30^\\circ</span>, either calculation gives <span class=\"fl-inline\">1.5\\,\\mathrm{N\\,m}</span>.</p><div class=\"fl-lab\"></div>",
   "heading": "Give the cross product a physical meaning"
  },
  {
   "body": "<p>A spinning wheel can have substantial angular momentum along its axle. If the applied torque is perpendicular to that angular momentum, the short increment <span class=\"fl-inline\">d\\mathbf L=\\boldsymbol\\tau\\,dt</span> lies sideways. It changes the direction of <span class=\"fl-inline\">\\mathbf L</span> to first order while its magnitude stays fixed. A sustained sideways torque can therefore cause precession, the turning of the spin axis itself.</p>",
   "heading": "Extend the idea to a gyroscope"
  },
  {
   "body": "<p>A wrench lies along positive <span class=\"fl-inline\">x</span>. A force points partly along positive <span class=\"fl-inline\">x</span> and partly along negative <span class=\"fl-inline\">y</span>. Which direction does the torque point?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Only the negative <span class=\"fl-inline\">y</span> component contributes. Since <span class=\"fl-inline\">\\hat{\\mathbf x}\\times\\hat{\\mathbf y}=\\hat{\\mathbf z}</span>, the torque points along negative <span class=\"fl-inline\">z</span>, into the page in a standard right-handed drawing. Moving the point of application closer to the pivot reduces its magnitude.</p>"
  }
 ]
});
