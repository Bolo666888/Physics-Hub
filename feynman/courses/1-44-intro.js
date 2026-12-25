Feynman.add('1-44', 'intro', {
 "title": "Why must a heat engine throw some energy away?",
 "model": true,
 "groups": [
  {
   "body": "<p>A cyclic engine takes heat from a hot reservoir and produces mechanical work. If the engine returns to its original state after each cycle, its own energy cannot supply that work indefinitely. Could all the incoming heat be converted to work while leaving the cold reservoir untouched?</p><p>Energy conservation gives a bookkeeping rule. The second law supplies an additional restriction on possible cycles.</p>"
  },
  {
   "body": "<p>Let <span class=\"fl-inline\">Q_h&gt;0</span> be heat absorbed from the hot reservoir at absolute temperature <span class=\"fl-inline\">T_h</span>. Let <span class=\"fl-inline\">Q_c\\geq0</span> denote the magnitude of heat delivered to the cold reservoir at <span class=\"fl-inline\">T_c</span>. Count work <span class=\"fl-inline\">W</span> delivered by the engine as positive. Over a cycle the change in internal energy is zero.</p><span class=\"fl-display\">0=Q_h-Q_c-W,\\qquad W=Q_h-Q_c.</span><p>The efficiency is the useful work divided by the energy drawn from the hot reservoir.</p><span class=\"fl-display\">\\eta=\\frac{W}{Q_h}=1-\\frac{Q_c}{Q_h}.</span><p>The first law by itself would allow <span class=\"fl-inline\">Q_c=0</span>. To find the smallest possible discharge, examine entropy.</p>",
   "heading": "Close the energy account"
  },
  {
   "body": "<p>An ideal reservoir stays at its temperature while exchanging heat. Its entropy change is the signed heat it receives divided by its temperature. The hot reservoir loses entropy <span class=\"fl-inline\">Q_h/T_h</span> and the cold one gains <span class=\"fl-inline\">Q_c/T_c</span>. The working substance returns to its initial entropy after a cycle. Ideal mechanical work transfers no entropy.</p><span class=\"fl-display\">\\Delta S_{\\rm total}=-\\frac{Q_h}{T_h}+\\frac{Q_c}{T_c}\\geq0.</span><p>Rearrange this inequality to obtain <span class=\"fl-inline\">Q_c/Q_h\\geq T_c/T_h</span>. A reversible cycle produces no entropy and attains equality. Substitute the smallest allowed heat ratio into the efficiency formula.</p><span class=\"fl-display\">\\eta\\leq1-\\frac{T_c}{T_h}.</span><div class=\"fl-lab\"></div>",
   "heading": "Include the reservoirs"
  },
  {
   "body": "<p>For <span class=\"fl-inline\">T_h=600</span> K and <span class=\"fl-inline\">T_c=300</span> K, a reversible engine receiving 1000 J can produce 500 J of work. The other 500 J delivers the same entropy to the cold reservoir that left the hot one. Each joule of heat transfers more entropy at the lower temperature.</p><p>If a real engine produces only 400 J from the same input, its exhaust heat is 600 J. The total entropy increase is <span class=\"fl-inline\">600/300-1000/600\\approx0.333\\,\\mathrm{J/K}</span>. Friction and heat transfer across finite temperature differences are two ways to generate this entropy.</p>",
   "heading": "Calculate the cost of irreversibility"
  },
  {
   "body": "<p>A cyclic engine claims to take 900 J from a 450 K bath, do 400 J of work and reject 500 J to a 300 K bath. Which test rules it out?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The energy account closes because <span class=\"fl-inline\">900=400+500</span>. But the reservoirs together would change entropy by <span class=\"fl-inline\">500/300-900/450=-1/3\\,\\mathrm{J/K}</span>. A reversible engine here can do at most <span class=\"fl-inline\">900(1-300/450)=300</span> J of work. The claim violates the second law for the stated two-reservoir cycle.</p>"
  }
 ]
});
