Feynman.add('3-12', 'intro', {
 "title": "Why do four spin states produce two hyperfine energies?",
 "model": true,
 "groups": [
  {
   "body": "<p>In the ground state of hydrogen, the electron and proton each carry spin one half. Choosing a direction gives two projections for each particle and four product states for the pair. At zero applied field the dominant spin coupling groups these four states into a triplet and a singlet. The counting follows from an identity for the square of a vector sum.</p>"
  },
  {
   "body": "<p>Write <span class=\"fl-inline\">\\mathbf S</span> for the electron spin, <span class=\"fl-inline\">\\mathbf I</span> for the proton spin and <span class=\"fl-inline\">\\mathbf F=\\mathbf S+\\mathbf I</span> for their total. Model the ground-state hyperfine interaction by <span class=\"fl-inline\">H=A\\,\\mathbf S\\cdot\\mathbf I/\\hbar^2</span> with positive energy scale <span class=\"fl-inline\">A</span>. The two spins act on different factors of the state space, so their components commute with each other.</p><span class=\"fl-display\">F^2=S^2+I^2+2\\mathbf S\\cdot\\mathbf I.</span><p>For either spin <span class=\"fl-inline\">S^2</span> or <span class=\"fl-inline\">I^2</span> has eigenvalue <span class=\"fl-inline\">3\\hbar^2/4</span>. The total quantum number is <span class=\"fl-inline\">F=1</span> or <span class=\"fl-inline\">F=0</span>, and the corresponding eigenvalue of <span class=\"fl-inline\">F^2</span> is <span class=\"fl-inline\">F(F+1)\\hbar^2</span>. Substitution gives</p><span class=\"fl-display\">E_F=\\frac A2\\left[F(F+1)-\\frac32\\right].</span><p>The three <span class=\"fl-inline\">F=1</span> projections have energy <span class=\"fl-inline\">A/4</span> and the single <span class=\"fl-inline\">F=0</span> state has energy <span class=\"fl-inline\">-3A/4</span>. The gap is <span class=\"fl-inline\">A</span>. The degeneracy-weighted mean is zero, consistent with the chosen energy reference.</p>",
   "heading": "Couple the spins"
  },
  {
   "body": "<p>Both <span class=\"fl-inline\">|\\uparrow\\downarrow\\rangle</span> and <span class=\"fl-inline\">|\\downarrow\\uparrow\\rangle</span> have total projection zero. In this pair the symmetric combination belongs to the triplet and the antisymmetric one to the singlet. Transform the two eigenvalues back to the product basis. Each diagonal is their mean <span class=\"fl-inline\">-A/4</span>, and the off-diagonal is half their difference, <span class=\"fl-inline\">A/2</span>.</p><p>Add a magnetic field that shifts these opposing arrangements by <span class=\"fl-inline\">+\\Delta/2</span> and <span class=\"fl-inline\">-\\Delta/2</span>. The two-state matrix and energies are</p><span class=\"fl-display\">H_0=-\\frac A4 I_2+\\frac12\\begin{pmatrix}\\Delta&amp;A\\\\A&amp;-\\Delta\\end{pmatrix}</span><span class=\"fl-display\">E_\\pm=-\\frac A4\\pm\\frac12\\sqrt{A^2+\\Delta^2}.</span><div class=\"fl-lab\"></div><p>At large bias the eigenstates approach separate product configurations. At zero bias they are equal-weight combinations. The two parallel-spin states are outside the plotted subspace and have their own field shifts. At zero field a transition between the two hyperfine energy levels has frequency <span class=\"fl-inline\">A/h</span>.</p>",
   "heading": "Inspect the two states of zero projection"
  },
  {
   "body": "<p>Does a measurement of total projection zero by itself identify the singlet at zero field?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>No. Both the singlet and the zero-projection triplet give that result. Their relative signs differ. A measurement of total spin squared or of the hyperfine energy distinguishes them, since the two energies differ by <span class=\"fl-inline\">A</span>.</p>"
  }
 ]
});
