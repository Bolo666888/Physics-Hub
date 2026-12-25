Feynman.add('3-14', 'intro', {
 "title": "How can a missing electron carry positive current?",
 "model": true,
 "groups": [
  {
   "body": "<p>In a completely filled band the states at <span class=\"fl-inline\">k</span> and <span class=\"fl-inline\">-k</span> have equal energies and opposite group velocities. Their electric currents cancel. Remove one electron from a state of velocity <span class=\"fl-inline\">\\mathbf v</span>. The remaining band now carries the negative of that electron’s missing current. This change can be described as the current of a positive carrier.</p>"
  },
  {
   "body": "<p>Let <span class=\"fl-inline\">e</span> be the positive elementary charge. An electron in the removed state would contribute <span class=\"fl-inline\">-e\\mathbf v</span> to the charge-velocity sum. The change is <span class=\"fl-inline\">+e\\mathbf v</span>. We describe it as a hole with charge <span class=\"fl-inline\">+e</span> and velocity <span class=\"fl-inline\">\\mathbf v</span>.</p><p>Near a band maximum the electron energy can be approximated by <span class=\"fl-inline\">E_v-\\hbar^2k^2/(2m_h)</span> with <span class=\"fl-inline\">m_h&gt;0</span>. Removing an electron farther below the maximum costs extra energy <span class=\"fl-inline\">E_v-E(k)=\\hbar^2k^2/(2m_h)</span>. The hole energy thus has positive curvature. Assigning the missing state’s opposite crystal momentum to the hole also gives the correct velocity.</p>",
   "heading": "Account for the sign and the motion"
  },
  {
   "body": "<p>Consider a slab carrying conventional current along <span class=\"fl-inline\">x</span> in a magnetic field along <span class=\"fl-inline\">z</span>. For a single type of mobile carrier of signed charge <span class=\"fl-inline\">q</span>, density <span class=\"fl-inline\">n</span> and drift velocity <span class=\"fl-inline\">v_x</span>, the current density is <span class=\"fl-inline\">J_x=nqv_x</span>.</p><p>The magnetic force pushes carriers sideways until charge buildup creates a balancing electric field. Since <span class=\"fl-inline\">(\\mathbf v\\times\\mathbf B)_y=-v_xB_z</span>, the steady condition is</p><span class=\"fl-display\">q(E_y-v_xB_z)=0,\\qquad E_y=\\frac{J_xB_z}{nq}.</span><p>For slab width <span class=\"fl-inline\">w</span> and thickness <span class=\"fl-inline\">t</span> along the magnetic field, <span class=\"fl-inline\">J_x=I/(wt)</span>. Define the Hall voltage as the potential on the negative-<span class=\"fl-inline\">y</span> edge minus that on the positive-<span class=\"fl-inline\">y</span> edge. It is <span class=\"fl-inline\">E_yw</span> for a uniform field.</p><span class=\"fl-display\">V_H=\\frac{IB_z}{nqt}.</span><div class=\"fl-lab\"></div>",
   "heading": "Use a transverse voltage to test the sign"
  },
  {
   "body": "<p>For <span class=\"fl-inline\">I=10</span> mA, <span class=\"fl-inline\">B_z=0.5</span> T, <span class=\"fl-inline\">t=0.5</span> mm and <span class=\"fl-inline\">n=2\\times10^{22}\\,\\mathrm{m^{-3}}</span>, the single-carrier model predicts about <span class=\"fl-inline\">+3.12</span> mV for holes and <span class=\"fl-inline\">-3.12</span> mV for electrons. The width cancels. Switching field direction reverses the transverse signal, which helps distinguish it from a stray longitudinal voltage.</p><p>When both electrons and holes contribute, the simple formula for extracting density is insufficient. Their different mobilities affect the Hall coefficient. The hole description captures the collective response of an almost filled band without requiring a new positively charged elementary particle.</p>",
   "heading": "Interpret the voltage"
  },
  {
   "body": "<p>In the single-carrier model the current is fixed and the carrier density doubles. Why does the Hall voltage fall by half?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>To carry the same <span class=\"fl-inline\">J_x=nqv_x</span>, the drift speed must halve. The sideways magnetic force per carrier therefore halves. The balancing field and its voltage across the same width also halve.</p>"
  }
 ]
});
