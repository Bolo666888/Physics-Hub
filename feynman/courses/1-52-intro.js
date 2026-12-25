Feynman.add('1-52', 'intro', {
 "title": "What does a mirror do to angular momentum?",
 "model": true,
 "groups": [
  {
   "body": "<p>Watch an object move counterclockwise in the plane of a page. A vertical mirror reverses the apparent sense of rotation. The angular momentum points perpendicular to the page, so its arrow seems to reverse even though that direction lies parallel to the mirror. How can this be consistent with ordinary reflection?</p><p>The puzzle comes from treating every three-component quantity as if it were built in the same way. Position and momentum are polar vectors. Angular momentum is an axial vector formed from their cross product.</p>"
  },
  {
   "body": "<p>Choose the mirror plane <span class=\"fl-inline\">x=0</span>. A reflected physical arrangement has coordinates <span class=\"fl-inline\">(-x,y,z)</span>. Its momentum transforms to <span class=\"fl-inline\">(-p_x,p_y,p_z)</span>. Evaluate the angular momentum of this new arrangement in the same right-handed laboratory axes.</p><span class=\"fl-display\">L_z=xp_y-yp_x</span><span class=\"fl-display\">L'_z=(-x)p_y-y(-p_x)=-L_z.</span><p>For the other components, <span class=\"fl-inline\">L_x=yp_z-zp_y</span> contains no reflected factor and stays the same. Each term of <span class=\"fl-inline\">L_y=zp_x-xp_z</span> contains one such factor and changes sign. In full,</p><span class=\"fl-display\">(L'_x,L'_y,L'_z)=(L_x,-L_y,-L_z).</span><p>The axial vector keeps the component normal to the mirror and reverses the two parallel components. An ordinary displacement does exactly the reverse.</p><div class=\"fl-lab\"></div>",
   "heading": "Reflect the ingredients first"
  },
  {
   "body": "<p>A proper rotation preserves the orientation of a right-handed set of axes. A reflection reverses it. For an orthogonal transformation <span class=\"fl-inline\">R</span>, the general cross-product rule includes the determinant, which is <span class=\"fl-inline\">+1</span> for a rotation and <span class=\"fl-inline\">-1</span> for a reflection.</p><span class=\"fl-display\">(R\\mathbf a)\\times(R\\mathbf b)=\\det(R)\\,R(\\mathbf a\\times\\mathbf b).</span><p>For complete spatial inversion all three components of both <span class=\"fl-inline\">\\mathbf r</span> and <span class=\"fl-inline\">\\mathbf p</span> reverse. Their cross product stays unchanged because its two minus signs multiply to a plus.</p>",
   "heading": "Compare a reflection with a rotation"
  },
  {
   "body": "<p>A dot product of two polar vectors stays fixed under reflection. A dot product of an axial and a polar vector changes sign. Such a quantity, called a pseudoscalar, can distinguish mirror arrangements. For example, spin dotted with momentum distinguishes the two helicity signs. Whether mirror-related outcomes occur at equal rates is a question for experiment. Weak interactions supply real violations of parity symmetry.</p>",
   "heading": "Ask which physical predictions survive"
  },
  {
   "body": "<p>Under the reflection <span class=\"fl-inline\">x\\mapsto-x</span>, a particle has <span class=\"fl-inline\">\\mathbf r=(1,0,0)</span> m and <span class=\"fl-inline\">\\mathbf p=(0,2,0)</span> kg m/s before reflection. What changes in its kinetic energy and angular momentum?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The momentum magnitude stays 2 kg m/s, so the kinetic energy stays the same. The original cross product points along positive <span class=\"fl-inline\">z</span> with magnitude <span class=\"fl-inline\">2\\,\\mathrm{kg\\,m^2/s}</span>. The reflected position is <span class=\"fl-inline\">(-1,0,0)</span> m, so the cross product now points along negative <span class=\"fl-inline\">z</span> with the same magnitude.</p>"
  }
 ]
});
