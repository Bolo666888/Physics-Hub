Feynman.add('1-39', 'intro', {
 "title": "Does a heavier molecule hit the wall harder?",
 "model": true,
 "groups": [
  {
   "body": "<p>Two sealed vessels contain helium and nitrogen at the same temperature and the same number of molecules per unit volume. A nitrogen molecule has about seven times the mass of a helium atom. Why do the two ideal gases nevertheless have the same pressure?</p><p>Mass matters in a collision. The missing information is how the speed distribution changes with mass when the gases come to thermal equilibrium.</p>"
  },
  {
   "body": "<p>Take a wall of area <span class=\"fl-inline\">A</span> perpendicular to <span class=\"fl-inline\">x</span>. Let <span class=\"fl-inline\">n=N/V</span> be the number density. Consider a group with a particular positive velocity component <span class=\"fl-inline\">v_x</span> toward the wall. In time <span class=\"fl-inline\">dt</span> only those initially within distance <span class=\"fl-inline\">v_xdt</span> can arrive. If their fraction is <span class=\"fl-inline\">f</span>, the number reaching the wall is <span class=\"fl-inline\">nfAv_xdt</span>.</p><p>Each elastic reflection gives the wall momentum <span class=\"fl-inline\">2mv_x</span>. Multiply by the count and divide by area and time. This group contributes pressure <span class=\"fl-inline\">2nmf v_x^2</span>. Sum over the incoming groups. In equilibrium the outgoing half has the same distribution of squared components, so the factor of two converts the half-distribution sum into the full average.</p><span class=\"fl-display\">p=nm\\langle v_x^2\\rangle.</span>",
   "heading": "Count the molecules that can reach the wall"
  },
  {
   "body": "<p>In a gas with no bulk motion and no preferred direction, the three component averages are equal. Since <span class=\"fl-inline\">v^2=v_x^2+v_y^2+v_z^2</span>, each average is one third of <span class=\"fl-inline\">\\langle v^2\\rangle</span>.</p><span class=\"fl-display\">p=\\frac13nm\\langle v^2\\rangle=\\frac23n\\langle K_{\\rm trans}\\rangle.</span><p>The ideal gas law independently relates pressure and absolute temperature by <span class=\"fl-inline\">p=nk_\\mathrm{B}T</span>. Equating these expressions tells us what a thermometer measures in this model.</p><span class=\"fl-display\">\\langle K_{\\rm trans}\\rangle=\\tfrac32 k_\\mathrm{B}T,\\qquad v_{\\rm rms}=\\sqrt{\\frac{3k_\\mathrm{B}T}{m}}.</span><div class=\"fl-lab\"></div>",
   "heading": "Use symmetry before using temperature"
  },
  {
   "body": "<p>At 300 K, helium has an rms speed near 1370 m/s, nitrogen about 517 m/s. The ratio is <span class=\"fl-inline\">\\sqrt7</span>. The heavier particle transfers a larger typical momentum per impact but reaches the wall less often. In the product <span class=\"fl-inline\">m\\langle v_x^2\\rangle</span> the mass dependence cancels at equal temperature.</p><p>A nitrogen molecule can also rotate and vibrate. Those internal motions affect how much heat it takes to change the temperature. In the dilute ideal-gas pressure calculation it is the center-of-mass translation that delivers the wall impulse.</p>",
   "heading": "Reconcile the collision picture"
  },
  {
   "body": "<p>A gas contains equal numbers of two species whose molecular masses differ by a factor of four. They share a temperature and a volume. Compare their rms speeds and partial pressures.</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The heavier molecules have half the rms speed because speed scales as <span class=\"fl-inline\">1/\\sqrt m</span>. Each species contributes <span class=\"fl-inline\">n_i k_\\mathrm{B}T</span>. Equal number densities therefore give equal partial pressures, despite their different speeds.</p>"
  }
 ]
});
