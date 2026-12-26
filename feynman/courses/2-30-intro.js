Feynman.add('2-30', 'intro', {
 "title": "How can a beam measure spacing inside a crystal?",
 "model": true,
 "groups": [
  {
   "body": "<p>A crystal contains a repeating arrangement of atoms. A microscope using ordinary visible light cannot resolve most atomic spacings. A wave with a wavelength comparable to the spacing can instead reveal the repetition through the directions in which scattered contributions reinforce.</p><p>The geometry of parallel planes gives a way to infer those spacings without forming a direct image.</p>"
  },
  {
   "body": "<p>Select one family of parallel lattice planes a distance <span class=\"fl-inline\">d</span> apart. Let a beam of wavelength <span class=\"fl-inline\">\\lambda</span> meet a plane at a glancing angle <span class=\"fl-inline\">\\theta</span>, measured from the plane itself. Look at the direction that makes the same angle on the outgoing side, the direction of mirror-like reflection.</p><p>Consider one ray scattered at an upper plane and another at the next plane down. To compare their phases, start both rays on the same incoming wavefront and end on a common outgoing wavefront. The displacement from one plane to the next projects a length <span class=\"fl-inline\">d\\sin\\theta</span> along the incoming direction. The outgoing leg contributes the same extra distance.</p><span class=\"fl-display\">\\Delta\\ell=2d\\sin\\theta.</span>",
   "heading": "Compare scattering from neighboring planes"
  },
  {
   "body": "<p>A path increase of one wavelength advances or delays a wave by one full phase turn. Successive planes reinforce when the extra path is an integer number of wavelengths. This is Bragg’s condition.</p><span class=\"fl-display\">2d\\sin\\theta=n\\lambda,\\qquad n=1,2,\\ldots</span><p>If this is satisfied for one adjacent pair it is satisfied geometrically for the whole family. Away from those angles successive complex amplitudes turn through different phases, so many of them cancel.</p><div class=\"fl-lab\"></div>",
   "heading": "Turn a path difference into a peak angle"
  },
  {
   "body": "<p>For <span class=\"fl-inline\">\\lambda=0.10</span> nm and <span class=\"fl-inline\">d=0.20</span> nm, first order requires <span class=\"fl-inline\">\\sin\\theta=0.25</span>. The glancing angle is about <span class=\"fl-inline\">14.5^\\circ</span>. The detector, measured relative to the original direction of travel, moves through twice that angle, about <span class=\"fl-inline\">29.0^\\circ</span>.</p><p>For a simple cubic lattice with edge length <span class=\"fl-inline\">a</span>, planes parallel to a cube face can be spaced by <span class=\"fl-inline\">a</span>. Other families have different spacings and yield different peaks. Comparing several peak positions can determine a lattice geometry. Relative peak intensities also depend on which atoms occupy the repeating unit and on their positions. Internal interference can suppress a geometrically allowed reflection.</p>",
   "heading": "Read the instrument correctly"
  },
  {
   "body": "<p>A first-order peak lies at detector angle <span class=\"fl-inline\">60^\\circ</span> for wavelength 0.12 nm. What spacing does it indicate, and is a third-order reflection geometrically possible?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The glancing angle is <span class=\"fl-inline\">30^\\circ</span>. Thus <span class=\"fl-inline\">d=\\lambda/(2\\sin30^\\circ)=0.12</span> nm. Third order would require <span class=\"fl-inline\">\\sin\\theta=3(0.12)/(2\\times0.12)=1.5</span>, which is impossible. Only orders with <span class=\"fl-inline\">n\\lambda\\leq2d</span> can satisfy the geometric condition.</p>"
  }
 ]
});
