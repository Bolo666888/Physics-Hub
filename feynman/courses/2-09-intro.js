Feynman.add('2-09', 'intro', {
 "title": "Why doesn’t the atmospheric electric field simply leak away?",
 "model": true,
 "groups": [
  {
   "body": "<p>Even away from thunderstorms, the lower atmosphere can carry a weak electric current. Air contains a small population of mobile ions. If Earth and an upper conducting region held separated charge with a slightly conducting atmosphere between them, that current would gradually remove the separation. A persistent field suggests a continuing source of charge separation.</p>"
  },
  {
   "body": "<p>Imagine a vertical column of uniform conductivity <span class=\"fl-inline\">\\sigma</span>, height <span class=\"fl-inline\">h</span> and cross-sectional area <span class=\"fl-inline\">A</span>. Treat its ends as plates and neglect edge effects. Let <span class=\"fl-inline\">E</span> denote the magnitude of the downward field. The voltage difference has magnitude <span class=\"fl-inline\">Eh</span> and the charge magnitude on either end is <span class=\"fl-inline\">Q=\\epsilon_0AE</span>.</p><p>In the weak-field Ohmic model, the conduction current density is <span class=\"fl-inline\">J=\\sigma E</span>, so the current through the column has magnitude <span class=\"fl-inline\">I=\\sigma AE</span>. Disconnect the charging process. Conduction removes charge, giving <span class=\"fl-inline\">dQ/dt=-I</span>.</p><span class=\"fl-display\">\\epsilon_0 A\\frac{dE}{dt}=-\\sigma AE.</span>",
   "heading": "Replace a patch of atmosphere by a column"
  },
  {
   "body": "<p>Cancel <span class=\"fl-inline\">A</span> and divide by <span class=\"fl-inline\">E</span>. The fractional loss per second is <span class=\"fl-inline\">\\sigma/\\epsilon_0</span>. Integrating gives the decay law and its time constant.</p><span class=\"fl-display\">E(t)=E(0)e^{-t/\\tau},\\qquad \\tau=\\frac{\\epsilon_0}{\\sigma}.</span><p>We can check the answer using a circuit analogy. The column resistance is <span class=\"fl-inline\">R=h/(\\sigma A)</span> and its capacitance is <span class=\"fl-inline\">C=\\epsilon_0A/h</span>. In the product <span class=\"fl-inline\">RC</span> both geometric factors cancel. Making the patch wider increases its leakage current and the stored charge by the same factor.</p><div class=\"fl-lab\"></div>",
   "heading": "Identify the leakage time"
  },
  {
   "body": "<p>At <span class=\"fl-inline\">\\sigma=10^{-14}\\,\\mathrm{S/m}</span> the model gives a time constant of about 885 s, or 14.8 minutes. An initial field of 100 V/m gives <span class=\"fl-inline\">J=10^{-12}\\,\\mathrm{A/m^2}</span>. A small current density acting over an enormous area can transfer considerable charge.</p><p>To support a steady field, a generator must supply the charge lost by conduction. Electrified clouds and thunderstorms contribute to the global atmospheric circuit. The real conductivity varies greatly with height and local conditions. This calculation illustrates the need for a source and gives a local relaxation scale. It cannot by itself predict a detailed atmospheric profile or when lightning occurs.</p>",
   "heading": "Estimate the missing current"
  },
  {
   "body": "<p>Suppose the uniform column has twice the conductivity while its initial field stays fixed. How do the initial current density and the time to fall to half field change?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Ohm’s law doubles the initial current density. The half-time is <span class=\"fl-inline\">\\tau\\ln2=\\epsilon_0\\ln2/\\sigma</span>, so it halves. The same initial surface charge is being drained more rapidly.</p>"
  }
 ]
});
