Feynman.add('2-29', 'intro', {
 "title": "How can a curved track reveal momentum?",
 "model": true,
 "groups": [
  {
   "body": "<p>A charged particle leaves a curved track in a known uniform magnetic field. A photograph can show the radius of the curve without telling us how long the particle took to trace it. That radius is already enough to measure momentum per unit charge.</p>"
  },
  {
   "body": "<p>Take a uniform field <span class=\"fl-inline\">\\mathbf B</span> with no electric field and neglect radiation and collisions. The force <span class=\"fl-inline\">q\\mathbf v\\times\\mathbf B</span> is perpendicular to both the velocity and the field. Its power is zero, so the energy and speed stay constant. Its component along <span class=\"fl-inline\">\\mathbf B</span> is also zero, so the parallel momentum stays fixed.</p><p>The perpendicular momentum therefore rotates with constant magnitude <span class=\"fl-inline\">p_\\perp</span>. Looking along the field, the particle follows a circle. In three dimensions a nonzero parallel velocity carries that circle along its axis, producing a helix.</p>",
   "heading": "Find what the magnetic force preserves"
  },
  {
   "body": "<p>In time <span class=\"fl-inline\">dt</span> the projected path covers arc length <span class=\"fl-inline\">v_\\perp dt</span>. A circle of radius <span class=\"fl-inline\">R</span> turns the tangent by <span class=\"fl-inline\">d\\theta=v_\\perp dt/R</span>. The momentum arrow turns through the same angle, so the magnitude of its small change is <span class=\"fl-inline\">p_\\perp d\\theta</span>.</p><span class=\"fl-display\">\\left|\\frac{d\\mathbf p}{dt}\\right|=\\frac{p_\\perp v_\\perp}{R}.</span><p>Set this equal to the magnetic force magnitude <span class=\"fl-inline\">|q|v_\\perp B</span>. For nonzero transverse speed it cancels on both sides.</p><span class=\"fl-display\">R=\\frac{p_\\perp}{|q|B}.</span><p>We never used <span class=\"fl-inline\">p=mv</span>. The result also holds with <span class=\"fl-inline\">p=\\gamma mv</span> at relativistic speeds provided other forces and radiation losses are negligible.</p><div class=\"fl-lab\"></div>",
   "heading": "Use the turning angle of the momentum arrow"
  },
  {
   "body": "<p>For a particle with one elementary charge, <span class=\"fl-inline\">p_\\perp</span> in MeV/<span class=\"fl-inline\">c</span> is about <span class=\"fl-inline\">299.8\\,B[\\mathrm T]R[\\mathrm m]</span>. A 0.30 m radius at 1 T gives about 90 MeV/<span class=\"fl-inline\">c</span>. The field direction and the direction of travel together determine the sign of the charge from the direction of the bend.</p><p>Mass needs another measurement. A heavy and a light particle with equal momentum magnitude and equal charge magnitude have the same radius. Measuring speed, for example by timing travel between two points, supplies information about mass that the orbit alone lacks.</p>",
   "heading": "Interpret a track"
  },
  {
   "body": "<p>A track has the same radius as before but now rises along the field by a fixed amount per turn. What part of the momentum does the unchanged radius establish?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>It establishes the same <span class=\"fl-inline\">p_\\perp</span> for the same charge and field. The new pitch indicates a nonzero <span class=\"fl-inline\">p_\\parallel</span>. The total magnitude <span class=\"fl-inline\">\\sqrt{p_\\perp^2+p_\\parallel^2}</span> is larger than the transverse component. A radius by itself cannot determine the pitch.</p>"
  }
 ]
});
