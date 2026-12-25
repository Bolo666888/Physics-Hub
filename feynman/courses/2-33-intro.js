Feynman.add('2-33', 'intro', {
 "title": "Why does a transparent window reflect light?",
 "model": true,
 "groups": [
  {
   "body": "<p>A plane wave in air meets a flat glass surface at normal incidence. The glass absorbs essentially no energy in our model. Nevertheless a reflected wave returns to the air. Its amplitude is fixed by two independent requirements at the boundary. A transmitted wave alone would generally fail to satisfy both.</p>"
  },
  {
   "body": "<p>Let both media be nonmagnetic, lossless and transparent, with indices <span class=\"fl-inline\">n_1</span> and <span class=\"fl-inline\">n_2</span>. The incident and transmitted waves travel along positive <span class=\"fl-inline\">z</span>, the reflected wave along negative <span class=\"fl-inline\">z</span>. Use the same <span class=\"fl-inline\">x</span> direction to measure all electric-field amplitudes, including their signs.</p><p>For a traveling wave the magnetic field magnitude is <span class=\"fl-inline\">nE/c</span>. Its direction follows the propagation direction crossed with the electric direction. With no free surface current and equal permeabilities, both tangential electric and magnetic fields are continuous. The backward wave enters the magnetic equation with a minus sign.</p><span class=\"fl-display\">E_i+E_r=E_t,\\qquad n_1(E_i-E_r)=n_2E_t.</span>",
   "heading": "Keep track of the magnetic field direction"
  },
  {
   "body": "<p>Replace <span class=\"fl-inline\">E_t</span> in the second equation by <span class=\"fl-inline\">E_i+E_r</span>. Collect the reflected terms to get <span class=\"fl-inline\">(n_1+n_2)E_r=(n_1-n_2)E_i</span>. Divide by the incident amplitude, then use the first equation for the transmitted ratio.</p><span class=\"fl-display\">r=\\frac{n_1-n_2}{n_1+n_2},\\qquad t=1+r=\\frac{2n_1}{n_1+n_2}.</span><p>The reflected field reverses phase when <span class=\"fl-inline\">n_2&gt;n_1</span>. For equal indices <span class=\"fl-inline\">r=0</span>, and the incident field continues without any reflected contribution.</p><div class=\"fl-lab\"></div>",
   "heading": "Solve the two constraints"
  },
  {
   "body": "<p>The average energy flux of a nonmagnetic plane wave is proportional to <span class=\"fl-inline\">n|E|^2</span>. Reflection stays in the first medium, so its power fraction is <span class=\"fl-inline\">R=|r|^2</span>. Transmission enters a different medium and needs a factor <span class=\"fl-inline\">n_2/n_1</span>.</p><span class=\"fl-display\">T=\\frac{n_2}{n_1}|t|^2=\\frac{4n_1n_2}{(n_1+n_2)^2}.</span><p>Adding gives <span class=\"fl-inline\">R+T=1</span>. For air with <span class=\"fl-inline\">n_1\\approx1</span> and glass with <span class=\"fl-inline\">n_2=1.5</span>, the reflected amplitude is <span class=\"fl-inline\">-0.2</span> and the transmitted amplitude is <span class=\"fl-inline\">0.8</span>. The reflected power is 4% and the transmitted power 96%. A whole window has a second interface and can exhibit additional reflections and interference.</p>",
   "heading": "Check the energy flow"
  },
  {
   "body": "<p>Reverse the direction of incidence so the beam travels from glass to air at normal incidence. Can the transmitted electric amplitude be greater than the incident amplitude?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Yes. The transmission ratio becomes <span class=\"fl-inline\">2(1.5)/(1.5+1)=1.2</span>. The transmitted power fraction is <span class=\"fl-inline\">(1/1.5)(1.2)^2=0.96</span>. A larger field amplitude is compatible with energy conservation because the medium has changed.</p>"
  }
 ]
});
