Feynman.add('3-15', 'intro', {
 "title": "Why do six electrons fit so neatly on a ring?",
 "model": true,
 "groups": [
  {
   "body": "<p>Represent the six carbon sites of a benzene ring by six equivalent orbitals, one for each site’s contribution to the π system. In a simple independent-particle model, an electron can transfer between neighboring sites. A single electron then has six possible spatial patterns. The way six electrons fill those patterns gives a reason for the especially stable closed shell in this approximation.</p>"
  },
  {
   "body": "<p>Let <span class=\"fl-inline\">E_0</span> be the energy of each site and <span class=\"fl-inline\">-A</span> the transfer matrix element for neighbors, with <span class=\"fl-inline\">A&gt;0</span>. A pattern <span class=\"fl-inline\">c_n=C e^{in\\phi}</span> gains phase <span class=\"fl-inline\">\\phi</span> at each step. After six steps the amplitude must describe the very same site, so <span class=\"fl-inline\">e^{i6\\phi}=1</span>. The six distinct choices are</p><span class=\"fl-display\">\\phi_m=\\frac{2\\pi m}{6},\\qquad m=0,1,2,3,4,5.</span><p>Adding the two neighbor amplitudes gives <span class=\"fl-inline\">c_n(e^{i\\phi}+e^{-i\\phi})=2c_n\\cos\\phi</span>. Substitute into the one-electron equation and divide by <span class=\"fl-inline\">c_n</span>.</p><span class=\"fl-display\">E_m=E_0-2A\\cos\\phi_m.</span>",
   "heading": "Close the chain into a ring"
  },
  {
   "body": "<p>The <span class=\"fl-inline\">m=0</span> state has energy shift <span class=\"fl-inline\">-2A</span>. The pair <span class=\"fl-inline\">m=1,5</span> have shift <span class=\"fl-inline\">-A</span>. The pair <span class=\"fl-inline\">m=2,4</span> have shift <span class=\"fl-inline\">+A</span>, and <span class=\"fl-inline\">m=3</span> has shift <span class=\"fl-inline\">+2A</span>. Opposite phase increments give equal energies because cosine is even.</p><p>Each spatial orbital can hold two electrons of opposite spin. With six electrons the first three orbitals are full and the next three empty. The highest occupied and lowest empty levels are separated by <span class=\"fl-inline\">2A</span>.</p><div class=\"fl-lab\"></div>",
   "heading": "Count the levels and the spin states"
  },
  {
   "body": "<p>Add the occupied orbital energies, counting each spin. The total for the ring in this model is</p><span class=\"fl-display\">E_{\\rm ring}=2(E_0-2A)+4(E_0-A)=6E_0-8A.</span><p>If we instead had three disconnected identical pairs of sites with the same coupling, each lower orbital would lie at <span class=\"fl-inline\">E_0-A</span> and hold two electrons. The total would be <span class=\"fl-inline\">6E_0-6A</span>. The ring gains <span class=\"fl-inline\">2A</span> by allowing the amplitudes to extend across all six sites.</p><p>This comparison holds the parameters fixed and omits changes in the other bonds, nuclear geometry and explicit electron correlations. It explains one contribution to stabilization. Actual molecular energies require more than this orbital sum.</p>",
   "heading": "Compare two ways to accommodate six electrons"
  },
  {
   "body": "<p>In the same fixed-orbital model, what happens to the total energy if one electron is promoted from the highest occupied orbital to the lowest empty orbital?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>An electron leaves energy <span class=\"fl-inline\">E_0-A</span> and enters <span class=\"fl-inline\">E_0+A</span>. The difference is <span class=\"fl-inline\">2A</span>. No second factor of two is needed because only one electron moved. The estimate neglects how the other electrons and orbitals respond.</p>"
  }
 ]
});
