Feynman.add('2-06', 'intro', {
 "title": "Can a fictitious charge predict a real attraction?",
 "model": true,
 "groups": [
  {
   "body": "<p>Place a positive point charge <span class=\"fl-inline\">q</span> a height <span class=\"fl-inline\">a</span> above a large grounded conducting plane. Mobile charge in the conductor redistributes until the plane is at zero potential. The induced charge is spread over the surface. Finding every bit of it before calculating the force would be a difficult detour.</p><p>Instead, construct a simpler field that meets the same conditions in the region where we need the answer.</p>"
  },
  {
   "body": "<p>Let the plane be <span class=\"fl-inline\">z=0</span> and the real charge sit at <span class=\"fl-inline\">z=a</span>. Put a mathematical image charge <span class=\"fl-inline\">-q</span> at <span class=\"fl-inline\">z=-a</span>. At any point on the plane the distances to the two charges are equal, so their scalar potentials cancel. At a point above the plane, a horizontal distance <span class=\"fl-inline\">\\rho</span> from the axis, call the distances to the real charge and the image <span class=\"fl-inline\">r_+</span> and <span class=\"fl-inline\">r_-</span> respectively.</p><span class=\"fl-display\">r_+=\\sqrt{\\rho^2+(z-a)^2},\\quad r_-=\\sqrt{\\rho^2+(z+a)^2}.</span><p>Add the potentials with the signs of the two charges.</p><span class=\"fl-display\">V=\\frac{q}{4\\pi\\epsilon_0}\\left(\\frac1{r_+}-\\frac1{r_-}\\right).</span><p>This potential vanishes on the conductor and at infinity. In the upper half-space its only source is the real charge. The image lies outside the region being solved.</p>",
   "heading": "Make the boundary condition automatic"
  },
  {
   "body": "<p>Subtract any two candidate solutions with the same physical charge and the same boundary values. The singular source terms cancel. Their difference <span class=\"fl-inline\">u</span> solves <span class=\"fl-inline\">\\nabla^2u=0</span> and vanishes on the boundary. Integrating <span class=\"fl-inline\">\\nabla\\cdot(u\\nabla u)=|\\nabla u|^2+u\\nabla^2u</span> over the region gives zero boundary term and therefore <span class=\"fl-inline\">\\int|\\nabla u|^2dV=0</span>. For solutions with the stated decay this forces a constant difference, fixed to zero by the boundary.</p><p>That uniqueness is the license to use the image construction above the plane. Inside the conductor the actual electrostatic field is zero.</p><div class=\"fl-lab\"></div>",
   "heading": "Why matching the boundary is enough"
  },
  {
   "body": "<p>At the charge’s own position omit its self-field. The remaining field is that of a negative charge a distance <span class=\"fl-inline\">2a</span> below. Multiplying by <span class=\"fl-inline\">q</span> gives the force</p><span class=\"fl-display\">F_z=-\\frac{q^2}{16\\pi\\epsilon_0a^2}.</span><p>For <span class=\"fl-inline\">q=1</span> nC and <span class=\"fl-inline\">a=3</span> cm this is about <span class=\"fl-inline\">-2.50\\,\\mu\\mathrm N</span>. The attraction persists when the sign of the real charge is reversed, since the sign of its image reverses too. The tangential field vanishes at the conductor, as required for equilibrium.</p>",
   "heading": "Compute the force and check the sign"
  },
  {
   "body": "<p>If the charge is raised to twice its original height, does the separation used in the image-force calculation increase by a factor of two or three?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The image moves to the mirror location of the new charge. The separation grows from <span class=\"fl-inline\">2a</span> to <span class=\"fl-inline\">4a</span>, a factor of two. The attractive force therefore falls to one quarter. Treating the original image as a fixed physical source would give the wrong answer.</p>"
  }
 ]
});
