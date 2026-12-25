Feynman.add('1-37', 'intro', {
 "title": "When does an unused path change the result?",
 "model": true,
 "groups": [
  {
   "body": "<p>Send electrons through a device with two routes and two outputs. Each electron gives one localized detection. With both routes available, a particular output can go completely dark even though either route alone lets some electrons reach it. The puzzle is what to add when the intermediate route has left no record.</p>"
  },
  {
   "body": "<p>Take a balanced device in which each route contributes an amplitude of magnitude <span class=\"fl-inline\">1/2</span> to output 1. This factor comes from two equal splitting operations, each contributing a factor <span class=\"fl-inline\">1/\\sqrt2</span> in magnitude. A phase shifter in one route changes its contribution by <span class=\"fl-inline\">e^{i\\phi}</span>.</p><span class=\"fl-display\">A_1=\\frac12+\\frac12e^{i\\phi}.</span><p>A probability is the squared magnitude of an amplitude. Multiply by the complex conjugate. The two cross terms combine using <span class=\"fl-inline\">e^{i\\phi}+e^{-i\\phi}=2\\cos\\phi</span>.</p><span class=\"fl-display\">P_1=\\frac14(1+e^{i\\phi})(1+e^{-i\\phi})=\\frac{1+\\cos\\phi}{2}.</span><p>The second output has the relative minus sign, giving <span class=\"fl-inline\">P_2=(1-\\cos\\phi)/2</span>. The probabilities add to one for every phase. At <span class=\"fl-inline\">\\phi=\\pi</span> the two contributions cancel exactly at output 1. Blocking one arm would remove the cancellation as well as removing its own contribution.</p>",
   "heading": "Add the amplitudes for one chosen output"
  },
  {
   "body": "<p>Suppose passage along each route leaves a different state of a marker. Denote the normalized marker states by <span class=\"fl-inline\">|a\\rangle</span> and <span class=\"fl-inline\">|b\\rangle</span>. The amplitude at output 1 now carries the marker along as <span class=\"fl-inline\">\\tfrac12(|a\\rangle+e^{i\\phi}|b\\rangle)</span>. Squaring its length multiplies the cross term by the overlap of those states.</p><p>For simplicity absorb any phase of the overlap into <span class=\"fl-inline\">\\phi</span> and call its magnitude <span class=\"fl-inline\">s</span>, between zero and one. The prediction becomes</p><span class=\"fl-display\">P_1=\\tfrac12(1+s\\cos\\phi).</span><div class=\"fl-lab\"></div>",
   "heading": "Give the routes physical labels"
  },
  {
   "body": "<p>Identical marker states have <span class=\"fl-inline\">s=1</span>. They carry no distinguishing information, so the full interference pattern survives. Perfectly distinguishable states are orthogonal, with <span class=\"fl-inline\">s=0</span>. The output then remains at one half as the phase changes, even if nobody looks at the marker.</p><p>The distinction hinges on the physical state left behind. If the marker is measured in a different basis, selected subsets of detections can show fringes that cancel when all the subsets are combined. Volume III develops the amplitude rules needed to describe those selections.</p>",
   "heading": "What counts as observing the path?"
  },
  {
   "body": "<p>With overlap 0.6, what are the largest and smallest fractions reaching output 1? Where does the remaining probability go?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The extrema occur at <span class=\"fl-inline\">\\cos\\phi=\\pm1</span>. They are <span class=\"fl-inline\">(1+0.6)/2=0.8</span> and <span class=\"fl-inline\">(1-0.6)/2=0.2</span>. Output 2 carries the complementary fraction in each case. A reduced fringe contrast still conserves the total detection probability.</p>"
  }
 ]
});
