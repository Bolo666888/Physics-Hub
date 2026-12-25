Feynman.add('2-16', 'intro', {
 "title": "Where does a generator’s resistance to motion come from?",
 "model": true,
 "groups": [
  {
   "body": "<p>A conducting rod slides to the right on two horizontal rails. A resistor connects the left ends, forming a rectangular circuit. A uniform magnetic field points into the page. Pulling the rod drives current through the resistor. Once current flows, maintaining a steady speed takes a continuous pulling force.</p>"
  },
  {
   "body": "<p>Let the rod length across the rails be <span class=\"fl-inline\">\\ell</span> and its speed be <span class=\"fl-inline\">v</span>. A positive test charge carried rightward feels <span class=\"fl-inline\">q\\mathbf v\\times\\mathbf B</span> upward along the rod. The magnetic force per unit charge associated with that motion has magnitude <span class=\"fl-inline\">vB</span>. Integrate it along the rod to find the motional emf.</p><span class=\"fl-display\">\\mathcal E=B\\ell v.</span><p>The circuit area grows at rate <span class=\"fl-inline\">\\ell v</span>. The inward flux magnitude grows at rate <span class=\"fl-inline\">B\\ell v</span>, giving the same emf magnitude. The current runs upward in the rod and around the circuit counterclockwise. Its own field opposes the increase in inward flux.</p>",
   "heading": "Follow a charge moving with the rod"
  },
  {
   "body": "<p>With total resistance <span class=\"fl-inline\">R</span> and negligible inductive transient, the current is <span class=\"fl-inline\">I=\\mathcal E/R</span>. A conductor carrying that upward current in a field into the page feels a leftward magnetic force. To hold the speed constant, the external pull must balance its magnitude.</p><span class=\"fl-display\">F_{\\rm pull}=I\\ell B=\\frac{B^2\\ell^2v}{R}.</span><p>The speed appears once in this force. Double the speed and the emf doubles, the current doubles, and the opposing force doubles.</p><div class=\"fl-lab\"></div>",
   "heading": "Follow the current back to the rod"
  },
  {
   "body": "<p>Multiply the pulling force by the speed. Then group the factors into current and emf.</p><span class=\"fl-display\">P_{\\rm mech}=F_{\\rm pull}v=I(B\\ell v)=I\\mathcal E=I^2R.</span><p>For <span class=\"fl-inline\">\\ell=0.50</span> m, <span class=\"fl-inline\">B=1</span> T, <span class=\"fl-inline\">v=4</span> m/s and <span class=\"fl-inline\">R=2\\,\\Omega</span>, the emf is 2 V and the current is 1 A. A pull of 0.50 N supplies 2 W, exactly the resistive heat rate.</p><p>How can this happen when a magnetic force on a point charge is perpendicular to its velocity? A carrier has both bulk motion with the rod and drift along it. Magnetic force couples these motions, and the moving conductor exchanges forces with the carriers. The energy source is the agent pulling the rod.</p>",
   "heading": "Match mechanical power to heating"
  },
  {
   "body": "<p>Open the circuit while the rod continues at the same speed. What remains of the voltage and the magnetic braking force after charge rearrangement?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Charges separate until their electric field balances the magnetic push along the rod. The open-circuit voltage has magnitude <span class=\"fl-inline\">B\\ell v</span>. With no sustained current, the <span class=\"fl-inline\">I\\ell B</span> braking force vanishes in this ideal model.</p>"
  }
 ]
});
