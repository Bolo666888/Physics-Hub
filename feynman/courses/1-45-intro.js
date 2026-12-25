Feynman.add('1-45', 'intro', {
 "title": "Why does water boil at a lower temperature on a mountain?",
 "model": true,
 "groups": [
  {
   "body": "<p>A vapor bubble in a liquid must push against the surrounding pressure. The saturation vapor pressure of water increases with temperature, so lowering the external pressure lets bubbles persist at a lower temperature. We can estimate the size of the effect by considering how two phases stay in equilibrium.</p>"
  },
  {
   "body": "<p>Take one mole of liquid and one mole of vapor at the same pressure <span class=\"fl-inline\">p</span> and temperature <span class=\"fl-inline\">T</span>. At coexistence their molar Gibbs free energies are equal. Otherwise a transfer of matter to the phase with lower molar Gibbs energy would lower the total.</p><p>For a pure substance at fixed amount, <span class=\"fl-inline\">G=U+pV-TS</span>. Differentiate it and insert <span class=\"fl-inline\">dU=T\\,dS-p\\,dV</span> for neighboring equilibrium states. The terms <span class=\"fl-inline\">T\\,dS</span> and <span class=\"fl-inline\">p\\,dV</span> cancel, leaving <span class=\"fl-inline\">dG=V\\,dp-S\\,dT</span>.</p><p>Along the coexistence curve the Gibbs energies must remain equal after the change. Equate their differentials and group vapor-minus-liquid differences.</p><span class=\"fl-display\">(V_v-V_l)\\,dp=(S_v-S_l)\\,dT.</span><p>Vaporizing one mole reversibly at fixed temperature and pressure requires molar latent heat <span class=\"fl-inline\">L=T(S_v-S_l)</span>. This gives the Clapeyron relation.</p><span class=\"fl-display\">\\frac{dp}{dT}=\\frac{L}{T(V_v-V_l)}.</span>",
   "heading": "Follow the coexistence curve"
  },
  {
   "body": "<p>For ordinary boiling well below the critical point, vapor occupies much more volume than liquid. Neglect <span class=\"fl-inline\">V_l</span> and model the vapor as ideal, so <span class=\"fl-inline\">V_v\\approx RT/p</span>. Substituting and dividing by <span class=\"fl-inline\">p</span> gives <span class=\"fl-inline\">dp/p\\approx L\\,dT/(RT^2)</span>. Treat <span class=\"fl-inline\">L</span> as approximately constant over a limited range and integrate.</p><span class=\"fl-display\">\\ln\\frac{p_2}{p_1}\\approx\\frac LR\\left(\\frac1{T_1}-\\frac1{T_2}\\right).</span><div class=\"fl-lab\"></div>",
   "heading": "Turn the slope into a usable pressure estimate"
  },
  {
   "body": "<p>Use the normal boiling point <span class=\"fl-inline\">T_1=373.15</span> K at <span class=\"fl-inline\">p_1=101.325</span> kPa and take <span class=\"fl-inline\">L\\approx40.7</span> kJ/mol. At 90°C, set <span class=\"fl-inline\">T_2=363.15</span> K. The predicted pressure is about 70.6 kPa. Under that external pressure water can boil near 90°C. Adding heat during steady boiling chiefly converts liquid to vapor.</p><p>For precise work the latent heat and vapor equation of state both vary with temperature. The original slope relation also applies to other phase boundaries if their volume and entropy differences are used with consistent signs.</p>",
   "heading": "Estimate an unfamiliar boiling point"
  },
  {
   "body": "<p>For ordinary ice melting near atmospheric pressure, the liquid occupies less volume per mole than the solid. What sign does the melting curve’s slope have?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>For melting the latent heat is positive and <span class=\"fl-inline\">\\Delta V=V_{\\rm liquid}-V_{\\rm ice}&lt;0</span>. The Clapeyron relation gives <span class=\"fl-inline\">dp/dT&lt;0</span>. A small pressure increase therefore lowers the equilibrium melting temperature in that region.</p>"
  }
 ]
});
