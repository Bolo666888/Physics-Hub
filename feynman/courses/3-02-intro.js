Feynman.add('3-02', 'intro', {
 "title": "What happens to momentum when we squeeze a wave packet?",
 "model": true,
 "groups": [
  {
   "body": "<p>A state with one sharply specified momentum has a spatial amplitude proportional to <span class=\"fl-inline\">e^{ipx/\\hbar}</span>. Its magnitude is the same everywhere. To concentrate probability near one position, combine several momenta so that their phases agree there and largely cancel farther away. We can see the tradeoff quantitatively with a Gaussian packet.</p>"
  },
  {
   "body": "<p>At one instant let the position probability density be a normal distribution centered at zero with standard deviation <span class=\"fl-inline\">\\sigma</span>. An amplitude must have squared magnitude equal to that density. Take the positive square root and multiply by a phase with central momentum <span class=\"fl-inline\">p_0</span>.</p><span class=\"fl-display\">\\psi(x)=\\frac{1}{(2\\pi\\sigma^2)^{1/4}}\\exp\\left(-\\frac{x^2}{4\\sigma^2}+\\frac{ip_0x}{\\hbar}\\right).</span><p>Squaring removes the phase and doubles the negative exponent. This gives a normalized density with <span class=\"fl-inline\">\\Delta x=\\sigma</span>. Changing <span class=\"fl-inline\">p_0</span> changes how fast the phase winds without changing the position distribution.</p>",
   "heading": "Choose the probability width first"
  },
  {
   "body": "<p>The amplitude for momentum <span class=\"fl-inline\">p</span> is the Fourier component obtained by multiplying by <span class=\"fl-inline\">e^{-ipx/\\hbar}</span> and integrating. Set <span class=\"fl-inline\">q=(p-p_0)/\\hbar</span> and temporarily omit constants independent of <span class=\"fl-inline\">p</span>.</p><span class=\"fl-display\">F(q)=\\int_{-\\infty}^{\\infty}e^{-x^2/(4\\sigma^2)}e^{-iqx}\\,dx.</span><p>To find the shape, differentiate with respect to <span class=\"fl-inline\">q</span>. The factor <span class=\"fl-inline\">-ix</span> that appears can be replaced by <span class=\"fl-inline\">2i\\sigma^2</span> times the derivative of the Gaussian with respect to <span class=\"fl-inline\">x</span>. Integration by parts moves that derivative onto <span class=\"fl-inline\">e^{-iqx}</span>, with the Gaussian killing the endpoints. Thus <span class=\"fl-inline\">F'(q)=-2\\sigma^2 q F(q)</span> and <span class=\"fl-inline\">F(q)=F(0)e^{-\\sigma^2q^2}</span>.</p>",
   "heading": "Resolve the packet into its momenta"
  },
  {
   "body": "<p>The momentum density is proportional to <span class=\"fl-inline\">|F|^2</span>. Compare its exponent <span class=\"fl-inline\">-2\\sigma^2(p-p_0)^2/\\hbar^2</span> with the standard Gaussian exponent <span class=\"fl-inline\">-(p-p_0)^2/[2(\\Delta p)^2]</span>. Matching coefficients gives</p><span class=\"fl-display\">\\Delta p=\\frac{\\hbar}{2\\sigma},\\qquad \\Delta x\\,\\Delta p=\\frac{\\hbar}{2}.</span><div class=\"fl-lab\"></div><p>This packet realizes the lower bound. Other shapes or additional position-dependent phase variations can give a larger product. The calculation describes the distributions in a prepared state, even if we use separate, identically prepared ensembles for position and momentum measurements.</p>",
   "heading": "Read the standard deviations"
  },
  {
   "body": "<p>Halve <span class=\"fl-inline\">\\sigma</span> but keep the plane-wave phase <span class=\"fl-inline\">e^{ip_0x/\\hbar}</span> unchanged. What happens to the mean momentum and the spread?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The Fourier component still peaks symmetrically at <span class=\"fl-inline\">p_0</span>, so the mean is unchanged. Its standard deviation doubles because the narrower position envelope requires a wider range of momenta. The product of the spreads remains <span class=\"fl-inline\">\\hbar/2</span>.</p>"
  }
 ]
});
