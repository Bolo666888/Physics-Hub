Feynman.add('3-10', 'intro', {
 "title": "Why do two coupled energy levels avoid crossing?",
 "model": true,
 "groups": [
  {
   "body": "<p>Imagine an electron that can occupy either of two nearby sites. An external control raises the energy of one site and lowers that of the other. If the electron could never move between them, their energies would cross when the two sites became equivalent. Allow a nonzero transfer amplitude and a gap opens instead.</p>"
  },
  {
   "body": "<p>Let the localized states be <span class=\"fl-inline\">|L\\rangle</span> and <span class=\"fl-inline\">|R\\rangle</span>. Subtract their mean energy <span class=\"fl-inline\">E_0</span>, since it shifts both levels equally. Write the remaining diagonal energies as <span class=\"fl-inline\">+\\epsilon</span> and <span class=\"fl-inline\">-\\epsilon</span>. Choose the relative phase so the real off-diagonal matrix element is <span class=\"fl-inline\">-A</span>, with <span class=\"fl-inline\">A\\geq0</span>.</p><span class=\"fl-display\">H-E_0I=\\begin{pmatrix}\\epsilon&amp;-A\\\\-A&amp;-\\epsilon\\end{pmatrix}.</span><p>We seek a nonzero column of coefficients whose image is the same column multiplied by an energy shift <span class=\"fl-inline\">\\lambda=E-E_0</span>. Moving <span class=\"fl-inline\">\\lambda</span> to the diagonal gives two homogeneous linear equations.</p>",
   "heading": "Remove the common energy"
  },
  {
   "body": "<p>Unless the rows are dependent, the only solution is the zero column, which cannot represent a normalized state. Set the determinant to zero. The two opposite diagonal biases eliminate the term linear in <span class=\"fl-inline\">\\lambda</span>.</p><span class=\"fl-display\">(\\epsilon-\\lambda)(-\\epsilon-\\lambda)-A^2=0</span><span class=\"fl-display\">\\lambda^2=\\epsilon^2+A^2,\\qquad E_\\pm=E_0\\pm\\sqrt{\\epsilon^2+A^2}.</span><p>The smallest separation occurs at <span class=\"fl-inline\">\\epsilon=0</span> and is <span class=\"fl-inline\">2A</span>. Without coupling the two localized energies can cross. With coupling, the observed eigenstates change character as the bias sweeps through zero.</p><div class=\"fl-lab\"></div>",
   "heading": "Find the energies that allow a nonzero state"
  },
  {
   "body": "<p>For the lower energy at zero bias, the first row gives <span class=\"fl-inline\">A c_L-A c_R=0</span>. The two coefficients are equal, giving the symmetric combination <span class=\"fl-inline\">(|L\\rangle+|R\\rangle)/\\sqrt2</span>. The higher state has the opposite sign between the components.</p><p>Far from the crossing, take <span class=\"fl-inline\">\\epsilon&gt;0</span> and <span class=\"fl-inline\">\\epsilon\\gg A</span>. Expand the square root as <span class=\"fl-inline\">\\epsilon\\sqrt{1+(A/\\epsilon)^2}\\approx\\epsilon+A^2/(2\\epsilon)</span>. The lower state is mostly on the lower-energy right site, with an additional lowering of about <span class=\"fl-inline\">A^2/(2\\epsilon)</span>. Thus even weak mixing can change a binding energy. Molecular ions and spin systems in tilted fields share this same matrix structure.</p>",
   "heading": "Read the eigenvectors"
  },
  {
   "body": "<p>A spectrum has a minimum separation of 0.80 eV as the bias is swept through zero. At a bias of 0.30 eV what splitting does this model predict?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The minimum is <span class=\"fl-inline\">2A</span>, so <span class=\"fl-inline\">A=0.40</span> eV. The two shifts are <span class=\"fl-inline\">\\pm\\sqrt{0.30^2+0.40^2}=\\pm0.50</span> eV. The total separation is 1.00 eV.</p>"
  }
 ]
});
