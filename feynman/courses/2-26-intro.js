Feynman.add('2-26', 'intro', {
 "title": "Can one observer see an electric field where another sees none?",
 "model": true,
 "groups": [
  {
   "body": "<p>A particle moves to the right with velocity <span class=\"fl-inline\">v\\hat{\\mathbf x}</span> in a laboratory containing a uniform magnetic field <span class=\"fl-inline\">B\\hat{\\mathbf z}</span> and zero electric field. A positive charge curves downward. Look at the same event from a frame moving alongside the particle. Its instantaneous velocity is zero there. How can that observer account for the tendency to accelerate?</p>"
  },
  {
   "body": "<p>For this steady uniform field, choose a scalar potential <span class=\"fl-inline\">\\phi=0</span> and a vector potential with <span class=\"fl-inline\">A_x=-By</span> and <span class=\"fl-inline\">A_y=A_z=0</span>. Taking the curl gives <span class=\"fl-inline\">B_z=-\\partial A_x/\\partial y=B</span>, and the electric field <span class=\"fl-inline\">-\\nabla\\phi-\\partial\\mathbf A/\\partial t</span> vanishes.</p><p>The four-potential has components <span class=\"fl-inline\">(\\phi/c,\\mathbf A)</span>. For a boost of speed <span class=\"fl-inline\">v</span> along <span class=\"fl-inline\">x</span>, use the Lorentz transformation of its first two components. The transverse coordinate is unchanged, so <span class=\"fl-inline\">y'=y</span>.</p><span class=\"fl-display\">\\phi'=\\gamma(\\phi-v A_x)=\\gamma v B y'</span><span class=\"fl-display\">A'_x=\\gamma(A_x-v\\phi/c^2)=-\\gamma B y'.</span>",
   "heading": "Use a quantity that transforms simply"
  },
  {
   "body": "<p>The transformed potentials in this example are time independent. Take the negative gradient of the scalar potential for the electric field and the curl of the vector potential for the magnetic field.</p><span class=\"fl-display\">E'_y=-\\gamma v B,\\qquad B'_z=\\gamma B.</span><p>A positive charge instantaneously at rest now feels a downward electric force <span class=\"fl-inline\">qE'_y</span>. The magnetic term vanishes at that event. Both observers account for the deflection, though their three-force magnitudes need not coincide. Once the particle accelerates, the initial moving frame no longer stays at rest with it.</p><div class=\"fl-lab\"></div>",
   "heading": "Differentiate in the moving frame"
  },
  {
   "body": "<p>An observer moving at <span class=\"fl-inline\">0.6c</span> has <span class=\"fl-inline\">\\gamma=1.25</span>. For <span class=\"fl-inline\">B=1\\,\\mu\\mathrm T</span> the measured magnetic field is <span class=\"fl-inline\">1.25\\,\\mu\\mathrm T</span> and the electric field is about <span class=\"fl-inline\">-225</span> V/m. Expressing the electric field in magnetic units by dividing by <span class=\"fl-inline\">c</span>, the two squared terms combine as</p><span class=\"fl-display\">B'^2-\\frac{E'^2}{c^2}=\\gamma^2B^2(1-\\beta^2)=B^2.</span><p>The invariant is positive in this case. A frame with zero magnetic field would give a nonpositive value and is therefore impossible. The original laboratory already supplies a frame with zero electric field.</p>",
   "heading": "Test the combination that remains fixed"
  },
  {
   "body": "<p>What field would an observer moving parallel to the original magnetic field see in this pure magnetic example?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>A boost along <span class=\"fl-inline\">z</span> mixes the scalar potential with <span class=\"fl-inline\">A_z</span>, both zero in this gauge. The transverse potential <span class=\"fl-inline\">A_x=-By</span> is unchanged. The electric field remains zero and the magnetic field remains <span class=\"fl-inline\">B\\hat{\\mathbf z}</span>. Motion along a magnetic field also produces no magnetic force on a test charge.</p>"
  }
 ]
});
