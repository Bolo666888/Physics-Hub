Feynman.add('1-11', 'intro', {
 "title": "What changes when you turn the graph paper?",
 "model": true,
 "groups": [
  {
   "body": "<p>A displacement takes you 4 m east and 3 m north. You and a friend draw the trip on different maps. Your map has north at the top. Your friend has rotated the coordinate grid until one axis points along the trip. You report two nonzero components and your friend reports only one. Both agree that the trip spans 5 m.</p><p>The displacement is the physical arrow. A component is the signed length of its shadow on a chosen axis. We can predict all the component changes by working out where the new unit arrows point.</p>"
  },
  {
   "body": "<p>Rotate the pair of axes counterclockwise through <span class=\"fl-inline\">\\theta</span> while the physical arrow stays fixed. Seen in the old frame, the new horizontal unit vector makes angle <span class=\"fl-inline\">\\theta</span> with the old horizontal. The new vertical direction makes angle <span class=\"fl-inline\">\\theta+90^\\circ</span>.</p><span class=\"fl-display\">\\hat{\\mathbf e}_{x'}=(\\cos\\theta,\\sin\\theta),\\qquad \\hat{\\mathbf e}_{y'}=(-\\sin\\theta,\\cos\\theta).</span><p>The minus sign records that, for a small positive turn, the new vertical arrow leans left. Project the vector <span class=\"fl-inline\">\\mathbf r=(x,y)</span> onto each new axis using the dot product. Each old component contributes its signed shadow.</p><span class=\"fl-display\">x'=x\\cos\\theta+y\\sin\\theta</span><span class=\"fl-display\">y'=-x\\sin\\theta+y\\cos\\theta.</span><div class=\"fl-lab\"></div>",
   "heading": "Express the new directions in the old frame"
  },
  {
   "body": "<p>Square the two equations and add. The cross terms are <span class=\"fl-inline\">+2xy\\sin\\theta\\cos\\theta</span> and <span class=\"fl-inline\">-2xy\\sin\\theta\\cos\\theta</span>. They cancel. The coefficients of <span class=\"fl-inline\">x^2</span> and <span class=\"fl-inline\">y^2</span> each add to <span class=\"fl-inline\">\\cos^2\\theta+\\sin^2\\theta=1</span>. Therefore</p><span class=\"fl-display\">x'^2+y'^2=x^2+y^2.</span><p>For the trip above, <span class=\"fl-inline\">\\tan\\theta=3/4</span> puts the new horizontal axis along the displacement. With <span class=\"fl-inline\">\\cos\\theta=4/5</span> and <span class=\"fl-inline\">\\sin\\theta=3/5</span>, the transformed components are 5 m and 0 m. At <span class=\"fl-inline\">90^\\circ</span> they are 3 m and <span class=\"fl-inline\">-4</span> m.</p><p>The same cancellation leaves a dot product unchanged when both of its vector arguments are expressed in the new axes. This is why two observers using rotated coordinates obtain the same work <span class=\"fl-inline\">\\mathbf F\\cdot\\Delta\\mathbf r</span> from the same force and displacement. A scalar physical prediction can be constructed from components that depend on the map.</p>",
   "heading": "Find what both observers agree on"
  },
  {
   "body": "<p>Without moving the arrow, rotate the axes through <span class=\"fl-inline\">180^\\circ</span>. Could the length stay fixed if both measured components change sign?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Yes. Each new unit vector points opposite its old direction, so the components become <span class=\"fl-inline\">(-4,-3)</span> m. Squaring removes both signs. In the reconstruction <span class=\"fl-inline\">\\mathbf r=x'\\hat{\\mathbf e}_{x'}+y'\\hat{\\mathbf e}_{y'}</span> the reversed unit vectors also reverse the signs a second time, recovering the original arrow.</p>"
  }
 ]
});
