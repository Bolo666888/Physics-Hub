Feynman.add('1-12', 'intro', {
 "title": "Why does a box wait before it starts to slide?",
 "model": true,
 "groups": [
  {
   "body": "<p>When a board is level, a box resting on it needs no sideways force to stay put. Tilt the board a little. Gravity now pulls the box down the slope, yet the box can remain still. The contact has adjusted to balance the pull. Increase the tilt far enough and that adjustment becomes impossible.</p>"
  },
  {
   "body": "<p>Resolve the weight <span class=\"fl-inline\">mg</span> along the board and perpendicular to it. If the board makes angle <span class=\"fl-inline\">\\theta</span> with the horizontal, the weight makes the same angle with the inward normal. Its component into the board is <span class=\"fl-inline\">mg\\cos\\theta</span> and its downhill component is <span class=\"fl-inline\">mg\\sin\\theta</span>.</p><p>While contact is maintained and there is no perpendicular acceleration, the board supplies an outward normal force <span class=\"fl-inline\">N=mg\\cos\\theta</span>. For the box to stay at rest, an uphill friction force must balance the downhill component.</p><span class=\"fl-display\">f_{\\rm required}=mg\\sin\\theta.</span>",
   "heading": "Choose directions that follow the board"
  },
  {
   "body": "<p>For many dry contacts a useful empirical model bounds the magnitude of static friction by <span class=\"fl-inline\">\\mu_sN</span>. The coefficient <span class=\"fl-inline\">\\mu_s</span> depends on the materials and their condition. Any force from zero up to that limit can occur, depending on the other forces.</p><span class=\"fl-display\">mg\\sin\\theta\\leq\\mu_s mg\\cos\\theta.</span><p>For tilts below <span class=\"fl-inline\">90^\\circ</span>, <span class=\"fl-inline\">mg\\cos\\theta</span> is positive, so divide both sides by it without reversing the inequality.</p><span class=\"fl-display\">\\tan\\theta\\leq\\mu_s,\\qquad \\theta_{\\rm crit}=\\arctan\\mu_s.</span><div class=\"fl-lab\"></div>",
   "heading": "Compare a requirement with a limit"
  },
  {
   "body": "<p>For a 2 kg box at <span class=\"fl-inline\">20^\\circ</span> and <span class=\"fl-inline\">\\mu_s=0.5</span>, the required force is about 6.70 N. The limit is about 9.21 N. The actual friction is 6.70 N uphill. Inserting the limit as the actual force would predict spontaneous acceleration uphill.</p><p>At about <span class=\"fl-inline\">26.6^\\circ</span> the required and available forces meet. Once sliding begins, a different coefficient <span class=\"fl-inline\">\\mu_k</span> often gives a reasonable estimate of the sliding friction. With the positive axis downhill and the box moving downhill, Newton’s law becomes</p><span class=\"fl-display\">a=g(\\sin\\theta-\\mu_k\\cos\\theta).</span><p>The idealized coefficient model hides microscopic deformation and adhesion at the surfaces. Its usefulness depends on whether experiments in the range of loads and speeds of interest support it.</p>",
   "heading": "Examine both sides of the threshold"
  },
  {
   "body": "<p>A second identical box is secured directly on top of the first. Assuming the same contact coefficient and no tipping, what happens to the critical angle?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Both the downhill weight component and the normal load double. The maximum available friction doubles with the normal load, so their ratio and the critical angle stay the same. This conclusion depends on the assumed linear relation between the friction limit and the load.</p>"
  }
 ]
});
