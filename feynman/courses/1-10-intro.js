Feynman.add('1-10', 'intro', {
 "title": "What survives when two carts stick together?",
 "model": true,
 "groups": [
  {
   "body": "<p>A 2 kg cart moves to the right at 3 m/s. A second cart of mass 1 kg moves to the left at 3 m/s. They meet and latch. Their speeds match before impact, but they do not stop together. To find the outcome we must count both the amount of matter moving and the direction of its motion.</p>"
  },
  {
   "body": "<p>Call the two momenta <span class=\"fl-inline\">p_1</span> and <span class=\"fl-inline\">p_2</span>. While the carts touch, cart 2 exerts a strongly time-dependent force <span class=\"fl-inline\">F_{12}</span> on cart 1. Cart 1 exerts <span class=\"fl-inline\">F_{21}=-F_{12}</span> on cart 2. Adding their momentum equations gives</p><span class=\"fl-display\">\\frac{d}{dt}(p_1+p_2)=F_{12}+F_{21}+F_{\\rm ext}=F_{\\rm ext}.</span><p>Integrate over the short collision. If the external horizontal impulse <span class=\"fl-inline\">\\int F_{\\rm ext}\\,dt</span> is negligible, the combined momentum immediately after impact equals the combined momentum just before it. We never needed to know the peak force or exactly how the latch deformed.</p>",
   "heading": "Let the unknown collision forces cancel"
  },
  {
   "body": "<p>Momentum conservation alone gives one equation for two outgoing velocities. The latch supplies a second condition. Both carts must leave with the same velocity <span class=\"fl-inline\">V</span>. Writing the incoming velocities as <span class=\"fl-inline\">u_1,u_2</span> gives</p><span class=\"fl-display\">m_1u_1+m_2u_2=(m_1+m_2)V.</span><p>Taking right as positive, the initial momentum is <span class=\"fl-inline\">2(3)+1(-3)=3\\,\\mathrm{kg\\,m/s}</span>. Divide by the combined mass of 3 kg. The carts leave moving right at 1 m/s, which was also the velocity of their center of mass before contact.</p><div class=\"fl-lab\"></div>",
   "heading": "Use the extra information supplied by the latch"
  },
  {
   "body": "<p>The initial kinetic energy is <span class=\"fl-inline\">9+4.5=13.5</span> J. The joined carts retain only 1.5 J of translational kinetic energy. To find the general loss, subtract the final kinetic energy from the initial one and insert the expression for <span class=\"fl-inline\">V</span>. Expanding the square leaves</p><span class=\"fl-display\">K_i-K_f=\\frac12\\frac{m_1m_2}{m_1+m_2}(u_1-u_2)^2.</span><p>The expression vanishes for equal velocities. It measures the energy of motion relative to the center of mass. In the collision, that energy goes into deformation, vibration, heating and possibly sound. The motion of the center of mass continues through the collision.</p>",
   "heading": "Trace the energy of relative motion"
  },
  {
   "body": "<p>What velocity would make the second cart bring the pair to rest? How much translational kinetic energy would disappear?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The second cart must carry <span class=\"fl-inline\">-6\\,\\mathrm{kg\\,m/s}</span>, hence it needs <span class=\"fl-inline\">u_2=-6\\,\\mathrm{m/s}</span>. The final kinetic energy is zero. The initial <span class=\"fl-inline\">9+18=27</span> J passes to other forms. Zero total momentum is perfectly compatible with a large initial kinetic energy.</p>"
  }
 ]
});
