Feynman.add('2-01', 'intro', {
 "title": "How can a particle cross two fields without bending?",
 "model": true,
 "groups": [
  {
   "body": "<p>A beam of charged particles enters a region between two plates. The plates would ordinarily deflect the beam up or down. Switch on a magnetic field perpendicular to the beam and one particular speed now passes straight through. The apparatus has become a speed selector.</p><p>To understand the selection, separate two questions. What fields do the sources establish at the particle’s location? What force do those fields exert on this particular moving charge?</p>"
  },
  {
   "body": "<p>Choose <span class=\"fl-inline\">x</span> to the right, <span class=\"fl-inline\">y</span> upward and <span class=\"fl-inline\">z</span> out of the page. The electric field points up, the magnetic field points out of the page and the particles initially travel right. For a particle with charge <span class=\"fl-inline\">q</span>, the Lorentz force law in SI units is</p><span class=\"fl-display\">\\mathbf F=q(\\mathbf E+\\mathbf v\\times\\mathbf B).</span><p>A positive charge feels an electric force along <span class=\"fl-inline\">+\\hat{\\mathbf y}</span>. For the magnetic term, <span class=\"fl-inline\">\\hat{\\mathbf x}\\times\\hat{\\mathbf z}=-\\hat{\\mathbf y}</span>. The two contributions oppose one another. Substituting their components gives</p><span class=\"fl-display\">F_y=qE-qvB=q(E-vB).</span><p>Both forces reverse together for a negative particle. The value of the speed at which they cancel is therefore independent of the sign and magnitude of any nonzero charge.</p><div class=\"fl-lab\"></div>",
   "heading": "Fix the directions before using the magnitudes"
  },
  {
   "body": "<p>A particle with no transverse velocity initially will continue straight if <span class=\"fl-inline\">F_y=0</span> throughout the uniform region. Set the bracket to zero.</p><span class=\"fl-display\">v=\\frac EB.</span><p>For <span class=\"fl-inline\">E=3.0\\times10^3\\,\\mathrm{V/m}</span> and <span class=\"fl-inline\">B=0.10\\,\\mathrm T</span>, the selected speed is <span class=\"fl-inline\">3.0\\times10^4\\,\\mathrm{m/s}</span>. The ratio has velocity units because a tesla can be written as a newton per ampere-meter. Faster positive particles initially turn downward and slower ones upward.</p>",
   "heading": "Translate a straight trajectory into a measurement"
  },
  {
   "body": "<p>The rate at which a force changes a particle’s energy is <span class=\"fl-inline\">\\mathbf F\\cdot\\mathbf v</span>. The cross product is perpendicular to the velocity, so its dot product with velocity is zero.</p><span class=\"fl-display\">\\frac{dK}{dt}=q\\mathbf E\\cdot\\mathbf v.</span><p>A magnetic field can redirect the motion without changing the speed. An electric field can change the speed once the particle has a component of velocity along that field. These statements concern prescribed fields and neglect radiation and collisions.</p>",
   "heading": "Separate turning from energy transfer"
  },
  {
   "body": "<p>Reverse the magnetic field alone while keeping the beam and electric field unchanged. Can any positive speed along the original beam direction still pass undeflected?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The magnetic force now points upward for a positive charge, so <span class=\"fl-inline\">F_y=q(E+vB)</span> with <span class=\"fl-inline\">E,B</span> the positive magnitudes. No positive value of <span class=\"fl-inline\">v</span> cancels the forces. A reversed charge reverses both forces and leaves the same impossibility.</p>"
  }
 ]
});
