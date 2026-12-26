Feynman.add('1-49', 'intro', {
 "title": "Why does a string select particular frequencies?",
 "model": true,
 "groups": [
  {
   "body": "<p>Disturb a stretched string fixed at both ends. A traveling wave reflects from each support. A lasting pattern must satisfy the wave equation in the interior and keep both ends at zero displacement at every instant. These two requirements turn a continuous range of possible traveling wavelengths into a discrete set of standing waves.</p>"
  },
  {
   "body": "<p>Let <span class=\"fl-inline\">x=0</span> and <span class=\"fl-inline\">x=L</span> be the ends. For an ideal string under constant tension, waves of speed <span class=\"fl-inline\">c</span> can travel in either direction. Choose a right-moving term <span class=\"fl-inline\">A\\sin(kx-\\omega t)</span> and a left-moving term <span class=\"fl-inline\">A\\sin(kx+\\omega t)</span>. At the left endpoint they cancel at all times. Their sum is</p><span class=\"fl-display\">y(x,t)=2A\\sin(kx)\\cos(\\omega t).</span><p>The spatial factor gives a fixed pattern. The time factor changes the size and sign of the whole pattern. Inserting either traveling term into the wave equation gives <span class=\"fl-inline\">\\omega=ck</span> for positive <span class=\"fl-inline\">k</span>.</p>",
   "heading": "Satisfy one support first"
  },
  {
   "body": "<p>At <span class=\"fl-inline\">x=L</span>, requiring <span class=\"fl-inline\">2A\\sin(kL)\\cos(\\omega t)=0</span> cannot be accomplished by choosing a special instant. For nonzero amplitude the spatial factor must vanish there. The zeros of sine occur at integer multiples of <span class=\"fl-inline\">\\pi</span>.</p><span class=\"fl-display\">k_n L=n\\pi,\\qquad n=1,2,3,\\ldots</span><p>The choice <span class=\"fl-inline\">n=0</span> produces no displacement. Use <span class=\"fl-inline\">k=2\\pi/\\lambda</span> and <span class=\"fl-inline\">f=c/\\lambda</span> to translate the allowed spatial patterns into frequencies.</p><span class=\"fl-display\">\\lambda_n=\\frac{2L}{n},\\qquad f_n=\\frac{nc}{2L}.</span><div class=\"fl-lab\"></div>",
   "heading": "Satisfy the far support for all times"
  },
  {
   "body": "<p>For the 2 m string in the figure, the fundamental frequency is 10 Hz. Mode 3 vibrates at 30 Hz and has two interior nodes, at one third and two thirds of the length. All other interior points move except when they happen to be momentarily at rest.</p><p>A quarter period after maximum displacement, the entire ideal string passes through its equilibrium line. Only the nodes stay there at all times. Most of the string then has its greatest transverse speed, so the energy of the mode is in motion even though the visible displacement vanishes.</p>",
   "heading": "Distinguish a node from a fleeting zero"
  },
  {
   "body": "<p>A plucked shape generally requires a sum of these patterns. Each mode evolves at its own frequency. The initial displacement and velocity determine how much of each one is present. Similar boundary arguments select modes in cavities and normal motions in sets of coupled oscillators.</p>",
   "heading": "From one mode to many"
  },
  {
   "body": "<p>A point force drives the exact center of the string. Which ideal modes cannot be excited directly by that force?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The center has mode shape <span class=\"fl-inline\">\\sin(n\\pi/2)</span>. It is a node for every even <span class=\"fl-inline\">n</span>. Those modes have zero motion at the force location and receive no work from that ideal point drive. A slightly displaced drive can couple to them.</p>"
  }
 ]
});
