Feynman.add('2-41', 'intro', {
 "title": "Why is a pipe’s flow so sensitive to its radius?",
 "model": true,
 "groups": [
  {
   "body": "<p>Double the radius of a pipe and its cross-sectional area grows by four. At fixed pressure drop, steady laminar flow of a viscous fluid through a long pipe can grow by a factor of sixteen. The extra factor comes from a change in speed across the whole section.</p>"
  },
  {
   "body": "<p>Let a horizontal pipe of radius <span class=\"fl-inline\">R</span> and length <span class=\"fl-inline\">L</span> have pressure difference <span class=\"fl-inline\">\\Delta p&gt;0</span> driving motion along its axis. Use a Newtonian fluid of viscosity <span class=\"fl-inline\">\\eta</span> in steady, fully developed, laminar flow. The axial speed <span class=\"fl-inline\">v(r)</span> depends on distance <span class=\"fl-inline\">r</span> from the axis. It is constant along the pipe at any fixed <span class=\"fl-inline\">r</span>.</p><p>Consider the fluid within radius <span class=\"fl-inline\">r</span>. The forward pressure force is <span class=\"fl-inline\">\\Delta p\\,\\pi r^2</span>. The surrounding slower layers exert a resisting shear stress of magnitude <span class=\"fl-inline\">-\\eta\\,dv/dr</span> on side area <span class=\"fl-inline\">2\\pi r L</span>. With no axial acceleration these forces balance.</p><span class=\"fl-display\">\\Delta p\\,\\pi r^2=-\\eta\\frac{dv}{dr}2\\pi r L.</span><p>Divide out the common factors. The speed gradient is <span class=\"fl-inline\">dv/dr=-\\Delta p\\,r/(2\\eta L)</span>. It vanishes at the center by symmetry and is largest in magnitude near the wall.</p>",
   "heading": "Isolate an inner cylinder of fluid"
  },
  {
   "body": "<p>Viscous fluid in ordinary contact with a stationary wall has zero velocity there, the no-slip condition. Integrate the gradient from <span class=\"fl-inline\">r</span> to <span class=\"fl-inline\">R</span> and use <span class=\"fl-inline\">v(R)=0</span>.</p><span class=\"fl-display\">v(r)=\\frac{\\Delta p}{4\\eta L}(R^2-r^2).</span><p>The profile is a parabola. For pressure gradient <span class=\"fl-inline\">\\Delta p/L=1000</span> Pa/m, radius 2 mm and <span class=\"fl-inline\">\\eta=0.01</span> Pa s, the center speed is 0.10 m/s. The mean is smaller because most of the area lies away from the axis.</p><div class=\"fl-lab\"></div>",
   "heading": "Apply the wall condition"
  },
  {
   "body": "<p>A ring of radius <span class=\"fl-inline\">r</span> and width <span class=\"fl-inline\">dr</span> carries volume per time <span class=\"fl-inline\">v(r)2\\pi r\\,dr</span>. Summing these rings weights the outer layers by their larger circumference.</p><span class=\"fl-display\">Q=\\int_0^R v(r)\\,2\\pi r\\,dr=\\frac{\\pi R^4\\Delta p}{8\\eta L}.</span><p>Dividing by <span class=\"fl-inline\">\\pi R^2</span> gives mean speed exactly half the center speed. Doubling <span class=\"fl-inline\">R</span> multiplies both the area and the center speed by four at fixed pressure gradient. This prediction depends on the flow remaining laminar and fully developed. A large increase in speed can invalidate that assumption.</p>",
   "heading": "Integrate the moving rings"
  },
  {
   "body": "<p>The radius falls by 20% and the viscosity doubles. If the pressure drop and length stay fixed, what fraction of the original volume flow remains?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The fourth-power factor gives <span class=\"fl-inline\">0.8^4=0.4096</span>. Doubling viscosity halves that result. The new flow is about 0.205 of the original, assuming the same laminar regime.</p>"
  }
 ]
});
