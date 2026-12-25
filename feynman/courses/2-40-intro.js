Feynman.add('2-40', 'intro', {
 "title": "Why is the pressure lower in the narrow part of a pipe?",
 "model": true,
 "groups": [
  {
   "body": "<p>A horizontal pipe carries a steady stream of water. A narrow throat makes the water move faster, but what supplies the additional kinetic energy? The answer comes from the unequal work done by pressure at the two ends of a moving parcel.</p>"
  },
  {
   "body": "<p>Take an incompressible fluid with density <span class=\"fl-inline\">\\rho</span>. In time <span class=\"fl-inline\">dt</span>, the volume passing a cross section of area <span class=\"fl-inline\">A</span> at speed <span class=\"fl-inline\">v</span> is <span class=\"fl-inline\">Av\\,dt</span> for a uniform profile. In steady flow no water accumulates in the section between the inlet and throat. The volume flow rates must agree.</p><span class=\"fl-display\">A_1v_1=A_2v_2,\\qquad v_2=v_1\\frac{A_1}{A_2}.</span><p>Halving the area therefore doubles the speed. This relation alone does not tell us the required pressure difference. For that, follow the energy transferred with a small volume <span class=\"fl-inline\">dV</span>.</p>",
   "heading": "First conserve the amount of water"
  },
  {
   "body": "<p>During a short interval the inlet pressure pushes the entering volume forward. Its force is <span class=\"fl-inline\">p_1A_1</span> and its displacement is <span class=\"fl-inline\">dV/A_1</span>, giving work <span class=\"fl-inline\">p_1dV</span>. The outlet pressure opposes the exiting volume and does work <span class=\"fl-inline\">-p_2dV</span>. The net pressure work equals <span class=\"fl-inline\">(p_1-p_2)dV</span>.</p><p>For steady inviscid flow with no pump between the sections, this work changes the kinetic and gravitational energy of the mass <span class=\"fl-inline\">\\rho dV</span>. Along a streamline,</p><span class=\"fl-display\">(p_1-p_2)dV=\\rho dV\\left[\\frac{v_2^2-v_1^2}{2}+g(z_2-z_1)\\right].</span><p>Divide by the common volume and group quantities at each location. This is Bernoulli’s relation.</p><span class=\"fl-display\">p_1+\\tfrac12\\rho v_1^2+\\rho gz_1=p_2+\\tfrac12\\rho v_2^2+\\rho gz_2.</span><div class=\"fl-lab\"></div>",
   "heading": "Count the pressure work at both ends"
  },
  {
   "body": "<p>For water of density <span class=\"fl-inline\">1000\\,\\mathrm{kg/m^3}</span> flowing horizontally from 2 m/s to 4 m/s, the pressure drop is <span class=\"fl-inline\">\\tfrac12(1000)(16-4)=6000</span> Pa. The lower pressure downstream of the accelerating region provides the net forward force that speeds the fluid up.</p><p>A real pipe loses mechanical energy to viscosity and may have a strongly nonuniform velocity profile. The ideal calculation assumes these effects are small. In a widening section, an ideal flow can turn some kinetic energy back into pressure. Flow separation can spoil that recovery.</p>",
   "heading": "Read a pressure measurement"
  },
  {
   "body": "<p>At fixed inlet speed the throat diameter is halved. By what factor does the throat speed change, and what pressure drop follows for the same 2 m/s water inlet?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Area scales as diameter squared, so the throat area becomes one quarter and the speed rises to 8 m/s. The horizontal pressure drop is <span class=\"fl-inline\">\\tfrac12(1000)(64-4)=30{,}000</span> Pa, or 30 kPa.</p>"
  }
 ]
});
