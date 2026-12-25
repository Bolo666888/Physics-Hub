Feynman.add('3-13', 'intro', {
 "title": "How does a particle move if it can only hop between sites?",
 "model": true,
 "groups": [
  {
   "body": "<p>Imagine a line of equivalent sites spaced by <span class=\"fl-inline\">a</span>. A particle can occupy any site and can transfer between nearest neighbors. An eigenstate of energy can extend over the entire chain. How can such a state tell us about motion from one place to another?</p><p>The key quantity is the phase change between neighboring amplitudes. It determines how the two neighboring contributions add at each site.</p>"
  },
  {
   "body": "<p>Let <span class=\"fl-inline\">c_n</span> be the amplitude on site <span class=\"fl-inline\">n</span>. Assign each isolated site energy <span class=\"fl-inline\">E_0</span> and let the coupling to each nearest neighbor be <span class=\"fl-inline\">-A</span>, with <span class=\"fl-inline\">A&gt;0</span>. Ignore farther transfers. The Schrödinger equation becomes</p><span class=\"fl-display\">i\\hbar\\frac{dc_n}{dt}=E_0c_n-A(c_{n-1}+c_{n+1}).</span><p>For an infinite periodic chain or a large ring, try a state with equal magnitudes and a common phase increment <span class=\"fl-inline\">ka</span> from site to site. Write <span class=\"fl-inline\">c_n=C e^{i(kna-Et/\\hbar)}</span>. The left side is then <span class=\"fl-inline\">Ec_n</span>. The neighboring amplitudes are <span class=\"fl-inline\">c_ne^{-ika}</span> and <span class=\"fl-inline\">c_ne^{ika}</span>.</p>",
   "heading": "Write the equation at one site"
  },
  {
   "body": "<p>Divide by the common amplitude. The neighbor factors add to <span class=\"fl-inline\">2\\cos(ka)</span>, so</p><span class=\"fl-display\">E(k)=E_0-2A\\cos(ka).</span><p>At <span class=\"fl-inline\">ka=0</span> the wave has the same phase at every site and the energy is <span class=\"fl-inline\">E_0-2A</span>. At <span class=\"fl-inline\">ka=\\pi</span> adjacent signs alternate, giving <span class=\"fl-inline\">E_0+2A</span>. The band width is <span class=\"fl-inline\">4A</span>. Increasing <span class=\"fl-inline\">k</span> by <span class=\"fl-inline\">2\\pi/a</span> leaves every site phase unchanged, which is why one interval of length <span class=\"fl-inline\">2\\pi/a</span> suffices.</p><div class=\"fl-lab\"></div>",
   "heading": "Find the allowed band"
  },
  {
   "body": "<p>A localized wave packet combines nearby <span class=\"fl-inline\">k</span> values. The relative phase of two components changes as <span class=\"fl-inline\">\\Delta k\\,x-\\Delta E\\,t/\\hbar</span>. A point of fixed relative phase moves at <span class=\"fl-inline\">\\Delta E/(\\hbar\\Delta k)</span>. Taking the narrow-packet limit gives</p><span class=\"fl-display\">v_g=\\frac{1}{\\hbar}\\frac{dE}{dk}=\\frac{2Aa}{\\hbar}\\sin(ka).</span><p>The group speed vanishes at both band edges and reaches its maximum magnitude midway between them. Near the lower edge <span class=\"fl-inline\">\\cos(ka)\\approx1-(ka)^2/2</span>. The energy above the minimum is approximately <span class=\"fl-inline\">Aa^2k^2</span>. Comparing with <span class=\"fl-inline\">\\hbar^2k^2/(2m^*)</span> identifies the effective mass <span class=\"fl-inline\">m^*=\\hbar^2/(2Aa^2)</span>.</p>",
   "heading": "Turn an energy curve into a velocity"
  },
  {
   "body": "<p>At the top of the band, does zero group velocity imply zero response to a small applied force?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>No. The curvature there is <span class=\"fl-inline\">-2Aa^2</span>. A small change of <span class=\"fl-inline\">k</span> can produce a velocity because the slope changes. The negative curvature gives a negative effective mass in this local description, an important clue to the usefulness of holes in a nearly full band.</p>"
  }
 ]
});
