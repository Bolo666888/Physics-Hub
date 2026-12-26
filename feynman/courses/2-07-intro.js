Feynman.add('2-07', 'intro', {
 "title": "What pulls a displaced electron cloud back?",
 "model": true,
 "groups": [
  {
   "body": "<p>A neutral plasma contains mobile electrons and positive ions. Displace all the electrons a little to the right while the much heavier ions scarcely move. The interior can remain almost neutral, yet the displacement sets up a restoring electric field. The clue is at the two exposed edges.</p>"
  },
  {
   "body": "<p>Model a broad slab with equilibrium electron number density <span class=\"fl-inline\">n</span> and equal positive charge density <span class=\"fl-inline\">ne</span>. Let the cloud shift right by <span class=\"fl-inline\">x</span>, small compared with the slab thickness. At the left is a thin region of uncovered positive charge. At the right is an excess of electrons. Multiplying volume density by the shift gives the approximate charge magnitudes per unit area.</p><span class=\"fl-display\">\\sigma=ne x.</span><p>The two opposite sheets give a nearly uniform field between them. Each contributes <span class=\"fl-inline\">\\sigma/(2\\epsilon_0)</span> in the same direction, from the positive left edge toward the negative right edge. The resulting field is <span class=\"fl-inline\">E=ne x/\\epsilon_0</span> along the displacement. An electron has charge <span class=\"fl-inline\">-e</span> and is pulled back.</p>",
   "heading": "Count the uncovered charge"
  },
  {
   "body": "<p>Newton’s law for the collective displacement becomes</p><span class=\"fl-display\">m_e\\ddot x=-eE=-\\frac{ne^2}{\\epsilon_0}x.</span><p>Divide through by the electron mass. The acceleration is proportional to the displacement with a negative sign. The familiar oscillator equation identifies the electron plasma angular frequency.</p><span class=\"fl-display\">\\ddot x+\\omega_p^2x=0,\\qquad \\omega_p=\\sqrt{\\frac{ne^2}{m_e\\epsilon_0}}.</span><p>At release from rest with displacement <span class=\"fl-inline\">x_0</span>, the solution is <span class=\"fl-inline\">x(t)=x_0\\cos\\omega_pt</span>. The cloud passes through neutrality with maximum speed, overshoots and builds a reversed field. This is why the restoring force produces oscillation in a lossless model.</p><div class=\"fl-lab\"></div>",
   "heading": "Read a frequency from the force"
  },
  {
   "body": "<p>For <span class=\"fl-inline\">n=10^{15}\\,\\mathrm{m^{-3}}</span> the angular frequency is about <span class=\"fl-inline\">1.78\\times10^9</span> rad/s. The ordinary frequency is smaller by <span class=\"fl-inline\">2\\pi</span>, about 284 MHz. Four times the electron density doubles the frequency. A small shift then uncovers four times the charge per unit area and produces four times the restoring acceleration.</p><p>This is a cold, collisionless collective model with fixed ions and a particular slab geometry. Thermal pressure, finite wavelength, collisions and other shapes can change the response. The calculation illustrates how a field fixed by boundary charge can govern motion deep inside matter.</p>",
   "heading": "Understand the density dependence"
  },
  {
   "body": "<p>Two samples have the same density. In the second, release the cloud from twice the initial displacement while remaining within the linear regime. What happens to the frequency and peak speed?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The coefficient of <span class=\"fl-inline\">x</span> in the equation of motion stays fixed, so the frequency is unchanged. Differentiating the cosine gives peak speed <span class=\"fl-inline\">\\omega_p x_0</span>. Doubling the initial displacement doubles the peak speed.</p>"
  }
 ]
});
