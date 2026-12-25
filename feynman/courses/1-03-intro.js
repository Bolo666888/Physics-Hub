Feynman.add('1-03', 'intro', {
 "title": "Why does a larger cell face a supply problem?",
 "model": true,
 "groups": [
  {
   "body": "<p>A cell can take up material across its membrane and use it throughout its interior. Enlarge a perfectly spherical cell until its radius doubles. Its membrane looks much larger, so it can collect more. Yet it can be harder for the enlarged cell to supply its interior. Geometry alone can tell us why.</p><p>This is a small example of how physics enters another science. We use biology to decide which processes matter, physics to count the flows, and an observation to find out where our simplified account fails.</p>"
  },
  {
   "body": "<p>Let <span class=\"fl-inline\">j</span> be the number of units of material entering each square micrometer of membrane per second. Suppose the surroundings are well mixed and the membrane has the same properties everywhere. A sphere of radius <span class=\"fl-inline\">r</span> has area <span class=\"fl-inline\">4\\pi r^2</span>. Adding the contributions of all its little surface patches gives an input rate</p><span class=\"fl-display\">S=4\\pi r^2 j.</span><p>Let <span class=\"fl-inline\">q</span> be the consumption rate per cubic micrometer inside. A thin shell of radius <span class=\"fl-inline\">s</span> and thickness <span class=\"fl-inline\">ds</span> uses <span class=\"fl-inline\">q\\,4\\pi s^2 ds</span> per second. Summing shells from the center to the membrane gives the total demand.</p><span class=\"fl-display\">D=\\int_0^r 4\\pi q s^2\\,ds=\\frac{4\\pi}{3}q r^3.</span><p>Doubling the radius multiplies the supply by four and the demand by eight. The available supply per unit of demand therefore falls by half.</p>",
   "heading": "Separate the two rates"
  },
  {
   "body": "<p>The difference <span class=\"fl-inline\">S-D</span> is the rate of change of the amount stored inside, if these are the only two processes. A cell can temporarily draw on reserves when this is negative. For steady operation without depletion, supply must at least meet demand. Cancel the common factor <span class=\"fl-inline\">4\\pi r^2</span> for a positive radius.</p><span class=\"fl-display\">j\\geq \\frac{qr}{3}\\quad\\Longrightarrow\\quad r\\leq\\frac{3j}{q}.</span><p>The ratio <span class=\"fl-inline\">j/q</span> has units of length, as it should. In the plot take <span class=\"fl-inline\">j=1</span> unit per square micrometer per second and <span class=\"fl-inline\">q=1</span> unit per cubic micrometer per second.</p><div class=\"fl-lab\"></div>",
   "heading": "Locate the crossover"
  },
  {
   "body": "<p>At <span class=\"fl-inline\">r=3\\,\\mu\\mathrm{m}</span> both rates are about 113 units per second. If a much larger cell thrives under apparently similar conditions, check the premises. A folded membrane can increase the area without much increase in volume. Active transport can change <span class=\"fl-inline\">j</span>. Internal regions can also have very different demands.</p><p>Geometry predicts a pressure on the design of a cell. To learn which responses actually evolved, we need measurements and history. The same distinction comes up when we infer the contents of a star from light or reconstruct a geological event from the present state of the Earth.</p>",
   "heading": "Decide what the result means"
  },
  {
   "body": "<p>A cell acquires folds that double the effective membrane area at any given radius. Assume <span class=\"fl-inline\">j</span> and <span class=\"fl-inline\">q</span> stay fixed. How does the limiting radius change?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The supply becomes <span class=\"fl-inline\">8\\pi r^2 j</span>. Balancing it with the same volume demand gives <span class=\"fl-inline\">r=6j/q</span>. The limiting radius doubles. This conclusion assumes each fold has access to fresh material. If adjacent folds deplete the same small pocket, the flux per area can fall.</p>"
  }
 ]
});
