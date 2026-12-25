Feynman.add('2-32', 'intro', {
 "title": "How far does a wave penetrate a metal?",
 "model": true,
 "groups": [
  {
   "body": "<p>A good conductor carries current readily. That makes it tempting to assume that an alternating electric field should extend easily through the whole metal. In fact, at sufficiently high frequency the field and current concentrate in a thin region near the surface. We can calculate that depth from Maxwell’s equations and Ohm’s law.</p>"
  },
  {
   "body": "<p>Consider a homogeneous conductor filling <span class=\"fl-inline\">z&gt;0</span> with conductivity <span class=\"fl-inline\">\\sigma</span>, permeability <span class=\"fl-inline\">\\mu</span> and permittivity <span class=\"fl-inline\">\\epsilon</span>. Let the electric field be parallel to the surface and vary with depth. Ohm’s law gives <span class=\"fl-inline\">\\mathbf J=\\sigma\\mathbf E</span>. The magnetic curl equation now has both conduction and displacement terms.</p><p>Take the curl of Faraday’s law. For a transverse field with zero divergence, <span class=\"fl-inline\">\\nabla\\times(\\nabla\\times\\mathbf E)=-\\nabla^2\\mathbf E</span>. Substituting the magnetic curl and taking constant material coefficients gives the one-dimensional equation</p><span class=\"fl-display\">\\frac{\\partial^2 E}{\\partial z^2}=\\mu\\sigma\\frac{\\partial E}{\\partial t}+\\mu\\epsilon\\frac{\\partial^2 E}{\\partial t^2}.</span>",
   "heading": "Include conduction in the wave equation"
  },
  {
   "body": "<p>Try the real part of <span class=\"fl-inline\">E_0 e^{ikz-i\\omega t}</span>. Two space derivatives give <span class=\"fl-inline\">-k^2</span> and the time derivatives give <span class=\"fl-inline\">-i\\omega</span> and <span class=\"fl-inline\">-\\omega^2</span>. After canceling the shared field, we obtain</p><span class=\"fl-display\">k^2=\\mu\\epsilon\\omega^2+i\\mu\\sigma\\omega.</span><p>In a good conductor at the chosen frequency, <span class=\"fl-inline\">\\sigma\\gg\\epsilon\\omega</span>. Drop the smaller term. Since <span class=\"fl-inline\">(1+i)^2=2i</span>, the root with a positive imaginary part is</p><span class=\"fl-display\">k\\simeq\\frac{1+i}{\\delta},\\qquad \\delta=\\sqrt{\\frac{2}{\\mu\\sigma\\omega}}.</span><p>The spatial factor becomes <span class=\"fl-inline\">e^{-z/\\delta}e^{iz/\\delta}</span>. One part shrinks the amplitude while the other delays the phase. The alternative root grows with depth and is excluded for this passive semi-infinite conductor.</p><div class=\"fl-lab\"></div>",
   "heading": "Allow the wavenumber to be complex"
  },
  {
   "body": "<p>One skin depth reduces the amplitude to <span class=\"fl-inline\">1/e\\approx0.368</span> of its surface value. Since the time-averaged power flux contains two fields with the same decay, the remaining fraction is <span class=\"fl-inline\">e^{-2}\\approx0.135</span>. The lost electromagnetic power goes into resistive heating.</p><p>For illustration, use <span class=\"fl-inline\">\\sigma=5.8\\times10^7\\,\\mathrm{S/m}</span>, <span class=\"fl-inline\">\\mu=\\mu_0</span> and <span class=\"fl-inline\">f=1</span> MHz. With <span class=\"fl-inline\">\\omega=2\\pi f</span> the depth is about 66 μm. The simple local conductivity approximation can break down when the response becomes strongly frequency dependent.</p>",
   "heading": "Interpret the depth scale"
  },
  {
   "body": "<p>How much must the frequency change to reduce the skin depth to one third, assuming constant conductivity and permeability?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Depth scales as <span class=\"fl-inline\">1/\\sqrt\\omega</span>. Multiply the frequency by nine to reduce the depth by three. The amplitude at this new depth is still <span class=\"fl-inline\">1/e</span> of its own surface value.</p>"
  }
 ]
});
