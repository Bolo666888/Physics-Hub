Feynman.add('1-33', 'intro', {
 "title": "Can an extra filter let more light through?",
 "model": true,
 "groups": [
  {
   "body": "<p>A beam polarized horizontally meets a vertical polarizer. An ideal device transmits none of it. Now insert a third sheet between the horizontal preparation and the vertical analyzer, with its transmission axis at <span class=\"fl-inline\">45^\\circ</span>. Some light reaches the detector. To see why, track the direction of the field after each sheet.</p>"
  },
  {
   "body": "<p>Let <span class=\"fl-inline\">\\hat{\\mathbf u}</span> be a unit vector along the transmission axis. Decompose the incident electric field into components parallel and perpendicular to it. The ideal polarizer passes the parallel component. The field leaving it lies along <span class=\"fl-inline\">\\hat{\\mathbf u}</span>.</p><span class=\"fl-display\">\\mathbf E_{\\rm out}=(\\mathbf E_{\\rm in}\\cdot\\hat{\\mathbf u})\\hat{\\mathbf u}.</span><p>For linear polarization at angle <span class=\"fl-inline\">\\theta</span> to the axis, the transmitted amplitude is the incident amplitude times <span class=\"fl-inline\">\\cos\\theta</span> with a signed phase convention. Intensity is proportional to mean squared field, so the transmitted fraction is <span class=\"fl-inline\">\\cos^2\\theta</span>. This is Malus’s law.</p>",
   "heading": "Project the field onto one allowed direction"
  },
  {
   "body": "<p>Call the intensity just after the first horizontal polarizer <span class=\"fl-inline\">I_0</span>. Let the middle axis make angle <span class=\"fl-inline\">\\alpha</span> with horizontal. It transmits <span class=\"fl-inline\">I_1=I_0\\cos^2\\alpha</span> and sets the new polarization direction. The last filter now makes angle <span class=\"fl-inline\">90^\\circ-\\alpha</span> with the field it actually receives.</p><span class=\"fl-display\">\\begin{aligned}I_2&amp;=I_0\\cos^2\\alpha\\cos^2(90^\\circ-\\alpha)\\\\&amp;=I_0\\cos^2\\alpha\\sin^2\\alpha\\\\&amp;=\\tfrac14 I_0\\sin^2(2\\alpha).\\end{aligned}</span><div class=\"fl-lab\"></div>",
   "heading": "Do the projections in their physical order"
  },
  {
   "body": "<p>If the middle filter is horizontal, the last sheet blocks the entire emerging beam. If the middle filter is vertical, the beam is already blocked there. At <span class=\"fl-inline\">45^\\circ</span> each of the two projections transmits half the intensity it receives, so the final signal is <span class=\"fl-inline\">I_0/4</span>.</p><p>There is no energy gain in the intermediate sheet. It discards part of the original field and passes a component that has a vertical projection. Removing the sheet changes the sequence of projections and restores complete extinction.</p><p>For an initially unpolarized beam there is a further factor of one half from the first sheet. This follows by averaging <span class=\"fl-inline\">\\cos^2\\theta</span> over all linear polarization angles, or by dividing the mean intensity equally between two orthogonal components.</p>",
   "heading": "Check three orientations"
  },
  {
   "body": "<p>An unpolarized 80-unit beam encounters filters at <span class=\"fl-inline\">0^\\circ</span>, <span class=\"fl-inline\">30^\\circ</span> and <span class=\"fl-inline\">90^\\circ</span> in that order. What reaches the detector?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The first sheet leaves 40 units. The next transmits <span class=\"fl-inline\">\\cos^2 30^\\circ=3/4</span>, leaving 30. The angle from the second to the third is <span class=\"fl-inline\">60^\\circ</span>, giving another factor <span class=\"fl-inline\">1/4</span>. The detector receives 7.5 units.</p>"
  }
 ]
});
