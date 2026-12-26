Feynman.add('2-10', 'intro', {
 "title": "How can an insulator weaken an electric field?",
 "model": true,
 "groups": [
  {
   "body": "<p>A capacitor with isolated charged plates is filled with an insulating material. No conducting path connects the plates, and their free charge stays in place. Yet the voltage falls. The material can respond electrically because opposite charges within its molecules can shift slightly relative to one another.</p>"
  },
  {
   "body": "<p>Let the field point from the positive plate toward the negative one. The positive ends of induced molecular dipoles shift slightly along the field. Their negative ends shift against it. Neighboring opposite ends largely cancel in the bulk of a uniformly polarized slab. An uncompensated layer remains at each face.</p><p>The polarization <span class=\"fl-inline\">\\mathbf P</span> is dipole moment per volume. To see its connection to surface charge, picture number density <span class=\"fl-inline\">n</span> of pairs of charges <span class=\"fl-inline\">\\pm q</span> separated by distance <span class=\"fl-inline\">\\delta</span> along the normal. A surface patch <span class=\"fl-inline\">A</span> has a layer of thickness <span class=\"fl-inline\">\\delta</span> containing <span class=\"fl-inline\">nA\\delta</span> unmatched ends. Dividing their charge by <span class=\"fl-inline\">A</span> gives <span class=\"fl-inline\">nq\\delta=P</span>. More generally the signed bound surface charge is <span class=\"fl-inline\">\\sigma_b=\\mathbf P\\cdot\\hat{\\mathbf n}</span>.</p>",
   "heading": "Count the charges that no longer cancel"
  },
  {
   "body": "<p>Write <span class=\"fl-inline\">\\sigma_f</span> for the positive free charge per area. The bound face adjacent to it is negative, so the bound-charge field opposes the original field. For a uniform slab filling the gap,</p><span class=\"fl-display\">E=\\frac{\\sigma_f-P}{\\epsilon_0}.</span><p>The material responds to the resulting field. In a linear isotropic dielectric, <span class=\"fl-inline\">P=\\epsilon_0\\chi_e E</span>. Substitute this and collect the terms in <span class=\"fl-inline\">E</span>. Define the relative permittivity <span class=\"fl-inline\">\\kappa=1+\\chi_e</span>.</p><span class=\"fl-display\">\\epsilon_0(1+\\chi_e)E=\\sigma_f,\\qquad E=\\frac{\\sigma_f}{\\kappa\\epsilon_0}.</span><div class=\"fl-lab\"></div>",
   "heading": "Add the free and bound fields"
  },
  {
   "body": "<p>If the empty gap had <span class=\"fl-inline\">E_0=1000</span> V/m and <span class=\"fl-inline\">\\kappa=4</span>, the field becomes 250 V/m. The bound faces screen three quarters of the applied free charge. At a fixed gap the voltage <span class=\"fl-inline\">Ed</span> also falls by four, and <span class=\"fl-inline\">C=Q/V</span> quadruples.</p><p>The combination <span class=\"fl-inline\">\\mathbf D=\\epsilon_0\\mathbf E+\\mathbf P</span> is useful because its flux counts free charge. Here <span class=\"fl-inline\">D=\\sigma_f</span> stays fixed throughout. The relation between <span class=\"fl-inline\">\\mathbf D</span> and <span class=\"fl-inline\">\\mathbf E</span> still requires a material model.</p>",
   "heading": "Connect the field calculation to a meter"
  },
  {
   "body": "<p>Repeat the insertion while an ideal battery holds the voltage fixed. What changes in the field and the free charge when <span class=\"fl-inline\">\\kappa=4</span>?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>With gap and voltage fixed, <span class=\"fl-inline\">E=V/d</span> stays at its original value. The required free surface charge <span class=\"fl-inline\">\\sigma_f=\\kappa\\epsilon_0E</span> grows by a factor of four. Charge flows through the battery leads to maintain that voltage.</p>"
  }
 ]
});
