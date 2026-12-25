Feynman.add('1-19', 'intro', {
 "title": "Why is it easier to turn a rod about its middle?",
 "model": true,
 "groups": [
  {
   "body": "<p>Hold a ruler at its center and turn it in a horizontal plane. Now hold it at an end and try to give it the same angular acceleration. The mass has stayed the same, but the required torque has changed. Parts of the ruler far from the axis have to cover more distance during every small turn.</p>"
  },
  {
   "body": "<p>A small mass <span class=\"fl-inline\">dm</span> a distance <span class=\"fl-inline\">r</span> from the axis moves at speed <span class=\"fl-inline\">r\\omega</span> when the rod turns at angular speed <span class=\"fl-inline\">\\omega</span>. Its kinetic energy is <span class=\"fl-inline\">\\tfrac12 r^2\\omega^2\\,dm</span>. Every piece has the same angular speed. Summing isolates a purely geometric measure of how the mass is distributed.</p><span class=\"fl-display\">K=\\frac12\\omega^2\\int r^2\\,dm,\\qquad I=\\int r^2\\,dm.</span><p>Take a thin uniform rod of length <span class=\"fl-inline\">L</span> and total mass <span class=\"fl-inline\">M</span>. Put its center at <span class=\"fl-inline\">x=0</span> and the rotation axis perpendicular to the rod through the center. A sliver of length <span class=\"fl-inline\">dx</span> has mass <span class=\"fl-inline\">(M/L)dx</span>, and its squared distance from the axis is <span class=\"fl-inline\">x^2</span>.</p><span class=\"fl-display\">I_{\\rm cm}=\\frac{M}{L}\\int_{-L/2}^{L/2}x^2\\,dx=\\frac{ML^2}{12}.</span><p>The two ends contribute equally because <span class=\"fl-inline\">x^2</span> is even. Mass near the center makes a small contribution even when its share of the total mass is substantial.</p>",
   "heading": "Build the inertia from pieces"
  },
  {
   "body": "<p>Place the new parallel axis at <span class=\"fl-inline\">x=d</span>. The squared distance becomes <span class=\"fl-inline\">(x-d)^2=x^2-2dx+d^2</span>. Each of the three terms can be summed separately.</p><span class=\"fl-display\">I_d=\\int x^2\\,dm-2d\\int x\\,dm+d^2\\int dm.</span><p>The middle term is zero because the origin is the center of mass, so <span class=\"fl-inline\">\\int x\\,dm=Mx_{\\rm cm}=0</span>. This cancellation also works for a nonuniform rod if the origin is at its actual center of mass.</p><span class=\"fl-display\">I_d=I_{\\rm cm}+Md^2.</span><div class=\"fl-lab\"></div>",
   "heading": "Shift the axis without moving any mass"
  },
  {
   "body": "<p>The 3 kg, 2 m rod has central inertia <span class=\"fl-inline\">1\\,\\mathrm{kg\\,m^2}</span>. Turning about an end adds <span class=\"fl-inline\">3(1)^2=3\\,\\mathrm{kg\\,m^2}</span>. For a fixed perpendicular axis, <span class=\"fl-inline\">\\tau=I\\alpha</span>, so the same angular acceleration now takes four times the torque. The available torque from your hand can change as well, which is why the comparison specifies the required angular acceleration.</p>",
   "heading": "Apply the parallel-axis theorem"
  },
  {
   "body": "<p>The rod rotates at 2 rad/s about an axis halfway between its center and one end. What is its rotational energy?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The offset is 0.5 m. The inertia is <span class=\"fl-inline\">1+3(0.5)^2=1.75\\,\\mathrm{kg\\,m^2}</span>. With <span class=\"fl-inline\">K=I\\omega^2/2</span>, the energy is 3.5 J. Substituting the whole rod length as the offset would put the axis beyond the rod.</p>"
  }
 ]
});
