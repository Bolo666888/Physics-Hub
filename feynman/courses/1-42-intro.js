Feynman.add('1-42', 'intro', {
 "title": "Why can a small temperature rise speed up a reaction so much?",
 "model": true,
 "groups": [
  {
   "body": "<p>Raise a sample from 300 K to 320 K. Its typical molecular speed rises by only about 3%. Yet a reaction in that sample might proceed several times faster. To understand the difference, count the arrangements capable of crossing an energy barrier.</p>"
  },
  {
   "body": "<p>Imagine two molecular arrangements separated by a higher-energy configuration. To rearrange, a system must briefly reach the barrier region. In thermal equilibrium, the statistical weight of a configuration with additional energy <span class=\"fl-inline\">\\epsilon</span> includes a factor <span class=\"fl-inline\">e^{-\\epsilon/(k_\\mathrm{B}T)}</span>. The temperature matters especially strongly when <span class=\"fl-inline\">\\epsilon</span> is many times <span class=\"fl-inline\">k_\\mathrm{B}T</span>.</p><p>A real reaction also requires a suitable orientation and a pathway to products. In a simple activated-rate model combine these factors and the attempt rate into a prefactor <span class=\"fl-inline\">A</span>. Express the activation energy <span class=\"fl-inline\">E_a</span> per mole and use <span class=\"fl-inline\">R=N_\\mathrm A k_\\mathrm{B}</span>. The Arrhenius approximation then reads</p><span class=\"fl-display\">k(T)=A e^{-E_a/(RT)}.</span><p>This is a model of the rate constant. A complete reaction rate also depends on the concentrations through the appropriate rate law.</p>",
   "heading": "Describe the rare event"
  },
  {
   "body": "<p>Take two temperatures over a narrow enough range that <span class=\"fl-inline\">A</span> and <span class=\"fl-inline\">E_a</span> can be treated as fixed. Divide the two rate constants. The common prefactor cancels and division of exponentials subtracts their exponents.</p><span class=\"fl-display\">\\ln\\frac{k(T_2)}{k(T_1)}=\\frac{E_a}{R}\\left(\\frac1{T_1}-\\frac1{T_2}\\right).</span><p>For a barrier of 50 kJ/mol, convert first to 50,000 J/mol to match <span class=\"fl-inline\">R=8.314\\,\\mathrm{J/(mol\\,K)}</span>. Warming from 300 to 320 K gives a logarithmic ratio near 1.25. Exponentiating gives a rate increase of about 3.5.</p><div class=\"fl-lab\"></div>",
   "heading": "Make a prediction without knowing the prefactor"
  },
  {
   "body": "<p>A liquid molecule near a surface needs enough energy in suitable motion to escape its neighbors. An electron escaping a metal has to overcome a work function. In both cases a rare population above a threshold can change greatly with temperature even when the mean energy changes modestly.</p><p>The exact prefactors differ because the available states and the rate of crossing the surface differ. An exponential trend alone does not identify the microscopic process. Plotting <span class=\"fl-inline\">\\ln k</span> against <span class=\"fl-inline\">1/T</span> gives a straight line of slope <span class=\"fl-inline\">-E_a/R</span> only over a range where one fixed-barrier model applies.</p>",
   "heading": "Find the same idea elsewhere"
  },
  {
   "body": "<p>A catalyst lowers a reaction barrier by 5 kJ/mol. If the prefactor is unchanged, how much faster is the process at 300 K?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>At fixed temperature divide the two Arrhenius factors. The new rate is larger by <span class=\"fl-inline\">\\exp[5000/(8.314\\times300)]\\approx7.4</span>. The pathway has changed without raising the thermal energy of the sample.</p>"
  }
 ]
});
