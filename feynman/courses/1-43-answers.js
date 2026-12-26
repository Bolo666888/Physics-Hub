Feynman.add('1-43', 'answers', {
 "MCQ-01": {
  "answer": "D",
  "page": 3,
  "why": "<p>The fraction <span class=\"fl-inline\">dt/\\tau</span> applies to molecules still collision free. The surviving fraction <span class=\"fl-inline\">S(t)</span> therefore loses <span class=\"fl-inline\">S(t)\\,dt/\\tau</span> in the next short interval,</p><span class=\"fl-display\">\\frac{dS}{dt}=-\\frac{S}{\\tau},\\qquad S(0)=1.</span><p>Integration gives <span class=\"fl-inline\">S(t)=e^{-t/\\tau}</span>.</p>",
  "other": {
   "A": "<p>Survival must decrease from one. Even the short-time expansion starts with <span class=\"fl-inline\">1-t/\\tau</span>.</p>",
   "B": "<p>A positive exponent gives increasing probabilities greater than one.</p>",
   "C": "<p>This diverges at the start of the flight, where survival must be exactly one.</p>"
  }
 },
 "MCQ-02": {
  "answer": "B",
  "page": 3,
  "why": "<p>A constant hazard gives an exponential distribution with mean and standard deviation both equal to <span class=\"fl-inline\">\\tau</span>. For example, a fraction <span class=\"fl-inline\">e^{-2}\\simeq0.135</span> of the flights last longer than twice the mean time.</p>",
  "other": {
   "A": "<p>Identical intervals would give zero variance and a predictable time of the next collision.</p>",
   "C": "<p>The exponential tail remains positive at every finite time beyond <span class=\"fl-inline\">\\tau</span>.</p>",
   "D": "<p>A continuous waiting-time density can be highest at zero while the probability of an exactly zero interval is zero.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 4,
  "why": "<p>Set <span class=\"fl-inline\">t=\\tau</span> in the survival probability. The time units cancel and</p><span class=\"fl-display\">S(\\tau)=e^{-\\tau/\\tau}=\\frac1e\\simeq0.368.</span><p>About 63 percent of the molecules have already collided by the mean free time.</p>",
  "other": {
   "B": "<p>One half survive to the median <span class=\"fl-inline\">\\tau\\ln2</span>, which is shorter than the mean.</p>",
   "C": "<p>A finite interval never exhausts the entire exponential tail.</p>",
   "D": "<p>A survival fraction cannot exceed one. The sign of the hazard in the exponent is negative.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 4,
  "why": "<p>The median <span class=\"fl-inline\">t_{1/2}</span> leaves half the flights unfinished. Set <span class=\"fl-inline\">e^{-t_{1/2}/\\tau}=1/2</span> and take logarithms,</p><span class=\"fl-display\">t_{1/2}=\\tau\\ln2\\simeq0.693\\tau.</span><p>The long tail makes the mean larger than the median.</p>",
  "other": {
   "A": "<p>Only <span class=\"fl-inline\">e^{-2}\\simeq0.135</span> of flights survive that long.</p>",
   "C": "<p>At <span class=\"fl-inline\">t=\\tau/e</span> the surviving fraction is <span class=\"fl-inline\">e^{-1/e}\\simeq0.692</span>, still above one half.</p>",
   "D": "<p>At that time the surviving fraction is <span class=\"fl-inline\">1/10</span>, so 90 percent have ended.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 5,
  "why": "<p>Let <span class=\"fl-inline\">S(t)=e^{-t/\\tau}</span>. Given survival to age <span class=\"fl-inline\">s</span>, the probability of lasting at least an additional time <span class=\"fl-inline\">t</span> is</p><span class=\"fl-display\">\\frac{S(s+t)}{S(s)}=\\frac{e^{-(s+t)/\\tau}}{e^{-s/\\tau}}=e^{-t/\\tau}.</span><p>The original age cancels from the prediction.</p>",
  "other": {
   "A": "<p>A predictable schedule would make the time already elapsed informative about the next event.</p>",
   "C": "<p>The additional waiting time has the original mean <span class=\"fl-inline\">\\tau</span>, independent of when observation begins.</p>",
   "D": "<p>A long flight has the same short-interval hazard as a new flight, so a collision is never due at a deadline.</p>"
  }
 },
 "MCQ-06": {
  "answer": "D",
  "page": 5,
  "why": "<p>A collision in <span class=\"fl-inline\">[t,t+dt]</span> removes probability from the survival curve. Its density is the negative derivative,</p><span class=\"fl-display\">p(t)=-S'(t)=\\tau^{-1}e^{-t/\\tau}.</span><p>The area under <span class=\"fl-inline\">p</span> on the positive half-line is <span class=\"fl-inline\">S(0)-S(\\infty)=1</span>.</p>",
  "other": {
   "A": "<p>This grows with time and has units of time, so it cannot normalize as a density.</p>",
   "B": "<p>The hazard is constant, but fewer flights remain to end at later times. A constant density would have infinite area.</p>",
   "C": "<p>This is the dimensionless survival function. Differentiation supplies the required factor with units of inverse time.</p>"
  }
 },
 "MCQ-07": {
  "answer": "C",
  "page": 6,
  "why": "<p>At constant rate <span class=\"fl-inline\">1/\\tau</span>, each short observation interval <span class=\"fl-inline\">dt</span> contributes <span class=\"fl-inline\">dt/\\tau</span> to the expected count. Summing those expectations yields</p><span class=\"fl-display\">\\langle N(T)\\rangle=\\int_0^T\\frac{dt}{\\tau}=\\frac{T}{\\tau}.</span>",
  "other": {
   "A": "<p>This decreases as the observation grows longer, even though the cumulative count can only increase.</p>",
   "B": "<p>A product of two times has units of time squared, while a count is dimensionless.</p>",
   "D": "<p>This is the probability of recording no collisions in the constant-hazard model.</p>"
  }
 },
 "MCQ-08": {
  "answer": "A",
  "page": 7,
  "why": "<p>Suppose equal numbers start with collision rates <span class=\"fl-inline\">\\lambda</span> and <span class=\"fl-inline\">3\\lambda</span> and remain in their groups until the first collision. Then</p><span class=\"fl-display\">S(t)=\\tfrac12 e^{-\\lambda t}+\\tfrac12 e^{-3\\lambda t}.</span><p>The fast-colliding group is depleted sooner, so the remaining population has a decreasing effective hazard.</p>",
  "other": {
   "B": "<p>The original average rate applies at the start. The relative population of each surviving group changes with time.</p>",
   "C": "<p>Different speeds can produce different collision rates even at the same positive cross section.</p>",
   "D": "<p>The mean time in the example is <span class=\"fl-inline\">\\tfrac12(1/\\lambda+1/(3\\lambda))</span>, a finite value.</p>"
  }
 },
 "MCQ-09": {
  "answer": "C",
  "page": 7,
  "why": "<p>At any current flight age <span class=\"fl-inline\">s</span>, exponential survival gives <span class=\"fl-inline\">P(T&gt;s+t\\mid T&gt;s)=e^{-t/\\tau}</span>. Thus the remaining time has mean</p><span class=\"fl-display\">\\int_0^\\infty e^{-t/\\tau}\\,dt=\\tau.</span><p>Averaging over the unknown age leaves this mean unchanged.</p>",
  "other": {
   "A": "<p>Equal-length intervals of duration <span class=\"fl-inline\">\\tau</span> observed at random phases would have mean remaining time <span class=\"fl-inline\">\\tau/2</span>.</p>",
   "B": "<p>The argument assumes passive observation and uses only the waiting-time distribution.</p>",
   "D": "<p>Observation need not occur at a midpoint. The residual distribution is the same for any elapsed age.</p>"
  }
 },
 "MCQ-10": {
  "answer": "B",
  "page": 8,
  "why": "<p>At fixed speed <span class=\"fl-inline\">v</span> a flight of duration <span class=\"fl-inline\">t</span> travels distance <span class=\"fl-inline\">vt</span>. Averaging over the flight times gives</p><span class=\"fl-display\">\\ell=\\langle vt\\rangle=v\\langle t\\rangle=v\\tau.</span><p>If speed varies among flights one must account for possible correlations with duration.</p>",
  "other": {
   "A": "<p>Time divided by speed has units of time squared per length.</p>",
   "C": "<p>Speed divided by time has units of acceleration.</p>",
   "D": "<p>This squares the mean path and has units of area.</p>"
  }
 },
 "MCQ-11": {
  "answer": "C",
  "page": 8,
  "why": "<p>Along a short path <span class=\"fl-inline\">dx</span> the swept volume is <span class=\"fl-inline\">\\sigma_c\\,dx</span>. Its expected number of target centers is <span class=\"fl-inline\">n_0\\sigma_c\\,dx</span>. Equate that to the first-order collision probability <span class=\"fl-inline\">dx/\\ell</span>,</p><span class=\"fl-display\">\\frac1\\ell=n_0\\sigma_c,\\qquad \\ell=\\frac1{n_0\\sigma_c}.</span>",
  "other": {
   "A": "<p>This quotient has units of length to the fifth power. A larger target area should shorten the path.</p>",
   "B": "<p>The product is the probability per unit distance to leading order, with dimensions of inverse length.</p>",
   "D": "<p>This expression has dimensions of inverse length to the fifth power and grows with target density.</p>"
  }
 },
 "MCQ-12": {
  "answer": "C",
  "page": 9,
  "why": "<p>Multiply the swept distance by the cross section to get a volume. For randomly placed stationary centers the mean encounter count along length <span class=\"fl-inline\">x</span> is</p><span class=\"fl-display\">\\langle N\\rangle=n_0\\sigma_c x.</span><p>The count is dimensionless, so <span class=\"fl-inline\">\\sigma_c</span> must have units of area.</p>",
  "other": {
   "A": "<p>A molecular volume times a distance would have units of length to the fourth power.</p>",
   "B": "<p>The mean collision time describes the duration between events and depends on speed as well as target density.</p>",
   "D": "<p>A cross section counts trajectories that interact. Even a point projectile hitting a hard sphere samples its projected disk.</p>"
  }
 },
 "MCQ-13": {
  "answer": "A",
  "page": 10,
  "why": "<p>In a frame centered on one sphere, contact first occurs when the centers are <span class=\"fl-inline\">r_1+r_2</span> apart. All incident trajectories with impact parameter below that sum lie in the collision disk,</p><span class=\"fl-display\">\\sigma_c=\\pi(r_1+r_2)^2.</span>",
  "other": {
   "B": "<p>Summing the full surface areas ignores the disk of allowed impact parameters.</p>",
   "C": "<p>Equal spheres would have zero collision area under this formula even though they meet at center separation <span class=\"fl-inline\">2r</span>.</p>",
   "D": "<p>Cubing a length gives volume. The relevant incident trajectories occupy a two-dimensional area.</p>"
  }
 },
 "MCQ-14": {
  "answer": "D",
  "page": 10,
  "why": "<p>For a fixed area <span class=\"fl-inline\">\\sigma_c</span>, tripling target density triples the expected encounters per unit distance. Inverting that rate gives</p><span class=\"fl-display\">\\frac{\\ell'}{\\ell}=\\frac{n_0}{3n_0}=\\frac13.</span>",
  "other": {
   "A": "<p>More targets shorten the typical free flight because each segment sweeps past more centers.</p>",
   "B": "<p>The target count is linear in number density. There is no squared density in a single test particle’s collision probability.</p>",
   "C": "<p>A fixed cross section fixes the size of the swept tube, but the number of targets inside it changes.</p>"
  }
 },
 "MCQ-15": {
  "answer": "A",
  "page": 11,
  "why": "<p>Let <span class=\"fl-inline\">S(x)</span> be the fraction of particles that reach distance <span class=\"fl-inline\">x</span> without a collision. Of these, a fraction <span class=\"fl-inline\">dx/\\ell</span> collide in the next short segment. Thus</p><span class=\"fl-display\">\\frac{dS}{dx}=-\\frac{S}{\\ell},\\qquad S(0)=1.</span><p>Its solution is <span class=\"fl-inline\">S(x)=e^{-x/\\ell}</span>.</p>",
  "other": {
   "B": "<p>For small <span class=\"fl-inline\">x</span> this estimates the probability of a collision. Survival starts at one.</p>",
   "C": "<p>The increasing exponential exceeds one at positive <span class=\"fl-inline\">x</span>, while survival decreases.</p>",
   "D": "<p>This expression is singular at zero and greater than one for distances less than <span class=\"fl-inline\">\\ell</span>.</p>"
  }
 },
 "MCQ-16": {
  "answer": "B",
  "page": 11,
  "why": "<p>Each velocity component in a Maxwell gas has variance <span class=\"fl-inline\">kT/m</span>. For two independent identical molecules the difference has twice that variance. The mean relative speed therefore exceeds the mean single-particle speed by <span class=\"fl-inline\">\\sqrt2</span>. With speed-independent hard-sphere cross section,</p><span class=\"fl-display\">\\ell=\\frac{\\bar v}{n\\sigma_c\\langle v_{\\rm rel}\\rangle}=\\frac1{\\sqrt2\\,n\\sigma_c}.</span>",
  "other": {
   "A": "<p>Changing the radius would change the squared geometric area. The correction remains with unchanged radii.</p>",
   "C": "<p>Both calculations use the same target count per volume. Motion changes the relative rate of encounters.</p>",
   "D": "<p>Elastic hard spheres already exhibit the correction. The approach velocities determine the number of encounters.</p>"
  }
 },
 "MCQ-17": {
  "answer": "D",
  "page": 12,
  "why": "<p>The effective scattering area describes which trajectories meet a specified collision criterion. For a monoenergetic beam crossing stationary dilute targets one can infer</p><span class=\"fl-display\">\\sigma_c(v)=\\frac1{n_0\\ell(v)}.</span><p>Forces can deflect a slow projectile more strongly than a fast one, and quantum scattering can also depend on energy.</p>",
  "other": {
   "A": "<p>A positive cross section can vary with speed while the path remains positive.</p>",
   "B": "<p>The geometric disk is an idealization for hard spheres. Real interactions can extend beyond a nominal radius.</p>",
   "C": "<p>Number density keeps units of inverse volume. A velocity-dependent area still has units of area.</p>"
  }
 },
 "MCQ-18": {
  "answer": "A",
  "page": 12,
  "why": "<p>The velocity increment after a time <span class=\"fl-inline\">a</span> since the last complete reset is <span class=\"fl-inline\">Fa/m</span>. At an independent observation time the mean age of an exponential flight process is <span class=\"fl-inline\">\\tau</span>. Averaging therefore gives</p><span class=\"fl-display\">v_d=\\frac Fm\\langle a\\rangle=\\frac{F\\tau}m.</span>",
  "other": {
   "B": "<p>The impulse <span class=\"fl-inline\">F\\tau</span> gives a momentum change. Divide by mass to obtain velocity.</p>",
   "C": "<p>An inverse force would predict divergent drift as the drive is turned off.</p>",
   "D": "<p>Dividing acceleration by time gives a rate of change of acceleration. Velocity accumulates over the waiting interval.</p>"
  }
 },
 "MCQ-19": {
  "answer": "B",
  "page": 13,
  "why": "<p>A flight of duration <span class=\"fl-inline\">T</span> contributes drift displacement <span class=\"fl-inline\">FT^2/(2m)</span>. Divide the mean displacement per flight by the mean time per flight. For exponential durations <span class=\"fl-inline\">\\langle T^2\\rangle=2\\tau^2</span>, giving</p><span class=\"fl-display\">v_d=\\frac{F\\langle T^2\\rangle}{2m\\langle T\\rangle}=\\frac{F\\tau}{m}.</span><p>Longer flights occupy more of the observation time.</p>",
  "other": {
   "A": "<p>The derivation uses Newton’s law throughout each free flight. The error lies in the averaging.</p>",
   "C": "<p>Thermal velocities can be large. Their signed average vanishes under unbiased randomization.</p>",
   "D": "<p>The force stays constant. A midpoint estimate would work for fixed-length time intervals, unlike the exponential intervals here.</p>"
  }
 },
 "MCQ-20": {
  "answer": "C",
  "page": 14,
  "why": "<p>Define the momentum relaxation time <span class=\"fl-inline\">\\tau_p</span> by a drag coefficient <span class=\"fl-inline\">m/\\tau_p</span>. At terminal drift <span class=\"fl-inline\">F=(m/\\tau_p)v_d</span>, so the response per applied force is</p><span class=\"fl-display\">\\mu=\\frac{v_d}{F}=\\frac{\\tau_p}{m}.</span>",
  "other": {
   "A": "<p>Force per drift velocity measures drag, the reciprocal of mobility.</p>",
   "B": "<p>The momentum relaxation time already measures the decay of the drift. A second factor of one half would incorrectly shorten the response time.</p>",
   "D": "<p>Multiplying the force mobility by <span class=\"fl-inline\">|q|</span> gives drift speed per unit electric field. The question asks for response per unit force.</p>"
  }
 },
 "MCQ-21": {
  "answer": "B",
  "page": 14,
  "why": "<p>A heavy tracer can lose only a small fraction of its directed momentum at each impact. If each collision removes one percent of that momentum on average, about a hundred impacts are needed to reduce the mean to <span class=\"fl-inline\">1/e</span> of its initial value. The relevant time is the momentum relaxation time <span class=\"fl-inline\">\\tau_p</span>.</p>",
  "other": {
   "A": "<p>The first impact only partly decorrelates the velocity, so the drift persists through later impacts.</p>",
   "C": "<p>A large mass can lengthen momentum memory because a single impulse changes its velocity only slightly.</p>",
   "D": "<p>The response is set by interactions between the tracer and the surrounding medium once steady conditions hold.</p>"
  }
 },
 "MCQ-22": {
  "answer": "D",
  "page": 15,
  "why": "<p>In a weak field the velocity distribution is shifted slightly along the force. If <span class=\"fl-inline\">v_x=u_x+v_d</span> with <span class=\"fl-inline\">\\langle u_x\\rangle=0</span>, then</p><span class=\"fl-display\">\\langle v_x\\rangle=v_d,\\qquad\\langle v_x^2\\rangle=\\langle u_x^2\\rangle+v_d^2.</span><p>A large thermal spread can coexist with a small signed drift.</p>",
  "other": {
   "A": "<p>Ions in a warm gas have nonzero velocity fluctuations in all directions.</p>",
   "B": "<p>A steady force balances mean drag in the steady state. It does not cancel each independent molecular impulse.</p>",
   "C": "<p>Thermal speed measures a typical fluctuation. Drift measures the directed mean after opposing velocities cancel.</p>"
  }
 },
 "MCQ-23": {
  "answer": "A",
  "page": 15,
  "why": "<p>Hold the background state and scalar mobility fixed. Linear response gives <span class=\"fl-inline\">v_d(F)=\\mu F</span>, hence</p><span class=\"fl-display\">v_d(-F)=-v_d(F).</span><p>After the transient the mean velocity has the opposite sign and the same magnitude.</p>",
  "other": {
   "B": "<p>A squared force could describe a heating rate. The signed drift is first order in the force.</p>",
   "C": "<p>The drift may pass through zero during reversal, but the new nonzero force produces a new steady drift.</p>",
   "D": "<p>Momentum relaxation removes the old bias over a finite time.</p>"
  }
 },
 "MCQ-24": {
  "answer": "C",
  "page": 16,
  "why": "<p>At weak drive the background fixes the relaxation time. A strong drive can heat carriers and change their collision energies and scattering probabilities. The drift can then take the form</p><span class=\"fl-display\">v_d(F)=\\frac{\\tau_p(F)}m F.</span><p>The coefficient multiplying the force need no longer be constant.</p>",
  "other": {
   "A": "<p>The same particle mass can have different relaxation times at different energies.</p>",
   "B": "<p>A nonconstant response can arise at fixed charge because the carrier distribution changes.</p>",
   "D": "<p>Energy-dependent collisions are precisely what a constant drag coefficient cannot represent over a broad range.</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 16,
  "why": "<p>Force mobility relates signed drift to force, <span class=\"fl-inline\">v_d=\\mu F</span>. Insert <span class=\"fl-inline\">F=qE</span> and divide magnitudes to get</p><span class=\"fl-display\">\\mu_E=\\frac{|v_d|}{|E|}=|q|\\mu.</span><p>For a negative carrier, the signed velocity still points opposite the electric field.</p>",
  "other": {
   "A": "<p>A force has units of newtons and an electric field has units of newtons per coulomb. Their response coefficients differ in units.</p>",
   "B": "<p>A larger charge magnitude produces a larger force at fixed field, so the response per field increases with charge magnitude.</p>",
   "C": "<p>A second charge factor appears only when converting the particle flux to an electrical current.</p>"
  }
 },
 "MCQ-26": {
  "answer": "C",
  "page": 17,
  "why": "<p>In the simple relaxation equation the effects of collisions on the directed velocity are represented by</p><span class=\"fl-display\">\\frac{dv_d}{dt}=\\frac Fm-\\frac{v_d}{\\tau_p}.</span><p>After removing the drive, <span class=\"fl-inline\">v_d</span> decays exponentially. A thermal distribution with nonzero variance remains.</p>",
  "other": {
   "A": "<p>Collisions provide the mechanism for a finite momentum relaxation time.</p>",
   "B": "<p>With no external drive an isotropic thermal bath gives a vanishing mean drift.</p>",
   "D": "<p>Erasing a directional bias still leaves random velocities. Removing those too would violate thermal equilibrium.</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 18,
  "why": "<p>Multiply the number flux <span class=\"fl-inline\">nv_d</span> by the signed charge <span class=\"fl-inline\">q</span>. The field supplies another factor of <span class=\"fl-inline\">q</span> in the force,</p><span class=\"fl-display\">j=nq(\\mu qE)=nq^2\\mu E.</span><p>The coefficient of <span class=\"fl-inline\">E</span> is the conductivity.</p>",
  "other": {
   "B": "<p>Independent carriers contribute in parallel, so more carriers increase the conductivity.</p>",
   "C": "<p>The charge enters through both the force and the transported charge per particle. A field mobility convention would absorb one factor.</p>",
   "D": "<p>Larger mobility increases drift at the same field and hence increases current density.</p>"
  }
 },
 "MCQ-28": {
  "answer": "A",
  "page": 18,
  "why": "<p>For a negative ion, <span class=\"fl-inline\">v_d=\\mu qE</span> points against the field. Its contribution to conventional current is</p><span class=\"fl-display\">j=nqv_d=n\\mu q^2 E.</span><p>Both the velocity and the charge reverse sign compared with a positive carrier of the same mobility and charge magnitude.</p>",
  "other": {
   "B": "<p>The field changes motion while the negative ion retains its charge.</p>",
   "C": "<p>Negative ions do move. Their particle flux points opposite the conventional current.</p>",
   "D": "<p>Every mobile species contributes to conductivity. The signed product of velocity and charge already supplies the proper direction.</p>"
  }
 },
 "MCQ-29": {
  "answer": "D",
  "page": 19,
  "why": "<p>Across a uniform gap, the potential difference in magnitude is the field magnitude integrated over the distance between the plates,</p><span class=\"fl-display\">|V|=\\int_0^b |E|\\,dx=|E|b.</span><p>Divide by the spacing to obtain volts per meter.</p>",
  "other": {
   "A": "<p>Inverse-square variation describes an isolated point source in space. Here the uniform field acts through one gap distance.</p>",
   "B": "<p>At fixed voltage a wider gap spreads the same potential change over more distance, reducing the field.</p>",
   "C": "<p>The reciprocal has units of meters per volt and decreases with increasing voltage.</p>"
  }
 },
 "MCQ-30": {
  "answer": "A",
  "page": 19,
  "why": "<p>The uniform field is <span class=\"fl-inline\">V/b</span>, and the one-species conductivity for mobility per force is <span class=\"fl-inline\">nq^2\\mu</span>. Multiply the current density by plate area to get</p><span class=\"fl-display\">I=jA=nq^2\\mu\\frac Ab V.</span><p>At fixed applied voltage, doubling the area doubles the current.</p>",
  "other": {
   "B": "<p>Increasing the separation reduces the field. Increasing the plate area adds carriers to each crossing interval.</p>",
   "C": "<p>With mobility per force, both the drift response and the charge flux supply a factor of <span class=\"fl-inline\">q</span>.</p>",
   "D": "<p>Charge times voltage is an energy per carrier. A current measures charge transferred per time.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 20,
  "why": "<p>At fixed conductivity <span class=\"fl-inline\">\\sigma</span> and separation <span class=\"fl-inline\">b</span>, the conductance is <span class=\"fl-inline\">G=I/V=\\sigma A/b</span>. Doubling <span class=\"fl-inline\">A</span> doubles the number of carriers crossing in a given time under the same field.</p>",
  "other": {
   "A": "<p>Resistance halves when the area doubles. Conductance is its reciprocal.</p>",
   "C": "<p>Conductivity stays fixed because the material is unchanged. Conductance includes the geometry.</p>",
   "D": "<p>Doubling both linear dimensions of a rectangular plate would quadruple the area. The question doubles the area itself.</p>"
  }
 },
 "MCQ-32": {
  "answer": "B",
  "page": 20,
  "why": "<p>Each species responds to the same field and contributes <span class=\"fl-inline\">j_s=n_s q_s^2\\mu_s E</span> for a positive mobility per unit force. Add the currents and divide by the field,</p><span class=\"fl-display\">\\sigma=\\sum_s n_s q_s^2\\mu_s.</span>",
  "other": {
   "A": "<p>Products of conductivities have the wrong dimensions. The carriers provide parallel current contributions.</p>",
   "C": "<p>Neutrality constrains the charge density <span class=\"fl-inline\">\\sum_s n_s q_s</span>, while the conductivity depends on charge squared.</p>",
   "D": "<p>A lighter and more mobile species can supply most of the current even at a smaller density.</p>"
  }
 },
 "MCQ-33": {
  "answer": "D",
  "page": 21,
  "why": "<p>In the uniform one-species model,</p><span class=\"fl-display\">\\frac IV=nq^2\\mu\\frac Ab.</span><p>A large voltage can heat carriers, create new ions or build up space charge. The inferred conductance can then depend on voltage through the carrier distribution or the internal field.</p>",
  "other": {
   "A": "<p>Nonzero charge and fixed mobility are consistent with the ordinary linear current law.</p>",
   "B": "<p>The Ohmic law <span class=\"fl-inline\">I=GV</span> already predicts a change of current sign at reversed bias.</p>",
   "C": "<p>Proportional growth is the expected behavior under the Ohmic model, so it offers no evidence of a breakdown.</p>"
  }
 },
 "MCQ-34": {
  "answer": "D",
  "page": 21,
  "why": "<p>In a dilute isothermal mixture the number flux in the laboratory can be written</p><span class=\"fl-display\">J_x=n u_x-D\\frac{dn}{dx}.</span><p>The first term carries the species along with the bulk flow. The second gives net spreading relative to that flow even in a stationary fluid.</p>",
  "other": {
   "A": "<p>The bulk wind supplies the convective term <span class=\"fl-inline\">nu_x</span>.</p>",
   "B": "<p>Molecules can cross a plane unequally from the two sides of a resting fluid when the concentration differs.</p>",
   "C": "<p>Random molecular motion supplies crossings in both directions. Their rates differ in a concentration gradient.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 22,
  "why": "<p>A small positive density gradient means more particles arrive from the right. The local flux therefore points toward decreasing <span class=\"fl-inline\">x</span>. For <span class=\"fl-inline\">D&gt;0</span> Fick’s first law is</p><span class=\"fl-display\">J_x=-D\\frac{dn}{dx}.</span>",
  "other": {
   "B": "<p>This predicts flow even at constant density and lacks the required units of number per area per time.</p>",
   "C": "<p>With constant <span class=\"fl-inline\">D</span> the second derivative gives <span class=\"fl-inline\">\\partial n/\\partial t</span> through conservation of particles.</p>",
   "D": "<p>A positive coefficient here would drive particles up the concentration gradient and amplify inhomogeneity.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 23,
  "why": "<p>If <span class=\"fl-inline\">dn/dx&gt;0</span>, the concentration rises toward the right. Fick’s law <span class=\"fl-inline\">J_x=-D\\,dn/dx</span> with <span class=\"fl-inline\">D&gt;0</span> gives <span class=\"fl-inline\">J_x&lt;0</span>, a net flow toward smaller <span class=\"fl-inline\">x</span>.</p>",
  "other": {
   "A": "<p>Moving toward positive <span class=\"fl-inline\">x</span> would transport particles into the more concentrated region.</p>",
   "C": "<p>A nonzero gradient unbalances the opposing crossing rates and gives a net current.</p>",
   "D": "<p>With variation only along <span class=\"fl-inline\">x</span> and isotropic diffusion there is no transverse gradient to drive such a current.</p>"
  }
 },
 "MCQ-37": {
  "answer": "D",
  "page": 23,
  "why": "<p>At fixed speed <span class=\"fl-inline\">v</span> with an exponential direction-memory time <span class=\"fl-inline\">\\tau</span>, the component correlation contributes <span class=\"fl-inline\">D=\\langle v_x^2\\rangle\\tau</span>. Isotropy gives <span class=\"fl-inline\">\\langle v_x^2\\rangle=v^2/3</span>. Substituting <span class=\"fl-inline\">\\ell=v\\tau</span> yields</p><span class=\"fl-display\">D=\\frac{v^2\\tau}{3}=\\frac{\\ell v}{3}.</span>",
  "other": {
   "A": "<p>Multiplying length by speed squared gives cubic length per time squared. Diffusion requires area per time.</p>",
   "B": "<p>The quotient <span class=\"fl-inline\">\\ell/v</span> is a flight time. Multiplying it by three still leaves a time.</p>",
   "C": "<p>Isotropic averaging supplies the factor of one third, but dividing the path by speed gives the wrong units.</p>"
  }
 },
 "MCQ-38": {
  "answer": "D",
  "page": 24,
  "why": "<p>For isotropic velocities <span class=\"fl-inline\">x,y,z</span> are equivalent. Add their mean squares to obtain</p><span class=\"fl-display\">\\langle v^2\\rangle=3\\langle v_x^2\\rangle.</span><p>Transport across a plane depends on the normal component, which accounts for the one-third factor.</p>",
  "other": {
   "A": "<p>The factor already occurs when collisions involve only two partners.</p>",
   "B": "<p>A molecule can have all three velocity components. Averaging over directions gives equal mean squares.</p>",
   "C": "<p>The mean path is determined by collision statistics and can be much smaller than the container size.</p>"
  }
 },
 "MCQ-39": {
  "answer": "C",
  "page": 24,
  "why": "<p>The equilibrium Boltzmann profile satisfies <span class=\"fl-inline\">dn/dx=nF/(kT)</span> under a weak conservative force. Requiring zero total number flux gives</p><span class=\"fl-display\">-D\\frac{nF}{kT}+n\\mu F=0.</span><p>Canceling a nonzero test force and density yields <span class=\"fl-inline\">D=\\mu kT</span>.</p>",
  "other": {
   "A": "<p>The density gradient needed to balance a given force decreases on heating, so the required diffusion coefficient increases at fixed mobility.</p>",
   "B": "<p>At fixed temperature more mechanical mobility means greater diffusion, while this expression gives the opposite trend.</p>",
   "D": "<p>Mass times force mobility gives the momentum relaxation time in the simple model.</p>"
  }
 },
 "MCQ-40": {
  "answer": "B",
  "page": 25,
  "why": "<p>In gravity, an isothermal gas can be denser at low heights. Upward diffusion then opposes downward drift. Its total particle current vanishes when</p><span class=\"fl-display\">-D\\frac{dn}{dx}+n\\mu F=0.</span><p>Individual molecules continue moving in both directions.</p>",
  "other": {
   "A": "<p>Thermal velocities remain distributed at any finite temperature in the classical model.</p>",
   "C": "<p>The diffusion coefficient can stay positive. The force supplies a second current that cancels the diffusive contribution.</p>",
   "D": "<p>The factor <span class=\"fl-inline\">e^{-U(x)/(kT)}</span> varies with position when <span class=\"fl-inline\">U</span> varies. This is the source of the equilibrium density gradient.</p>"
  }
 },
 "MCQ-41": {
  "answer": "A",
  "page": 25,
  "why": "<p>Local conservation equates the rate of accumulation to minus the spatial derivative of the flux. Substitute <span class=\"fl-inline\">J_x=-D\\,\\partial n/\\partial x</span> for constant <span class=\"fl-inline\">D</span>,</p><span class=\"fl-display\">\\frac{\\partial n}{\\partial t}=-\\frac{\\partial J_x}{\\partial x}=D\\frac{\\partial^2 n}{\\partial x^2}.</span><p>At a smooth density peak the curvature is negative, so diffusion lowers the peak.</p>",
  "other": {
   "B": "<p>A uniform population would decay with no outward flux. That violates particle conservation in this closed model.</p>",
   "C": "<p>The first gradient controls the flux. A second spatial derivative is needed for the difference of fluxes into and out of a small volume.</p>",
   "D": "<p>The diffusion coefficient has units of area per time and cannot equal a density’s second time derivative.</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 26,
  "why": "<p>Over a distance <span class=\"fl-inline\">L</span> the second spatial derivative has scale <span class=\"fl-inline\">n/L^2</span>. Equating the magnitudes in the diffusion equation gives</p><span class=\"fl-display\">\\frac n{t_{\\rm diff}}\\sim D\\frac n{L^2},\\qquad t_{\\rm diff}\\sim\\frac{L^2}D.</span><p>Doubling the distance makes the process about four times slower.</p>",
  "other": {
   "A": "<p>This has units of time squared per cubic length. It also gives only a linear dependence on distance.</p>",
   "B": "<p>This is an inverse time, the characteristic decay rate of a concentration variation.</p>",
   "D": "<p>A larger diffusion coefficient shortens the required time. Multiplying by <span class=\"fl-inline\">D</span> reverses that trend.</p>"
  }
 },
 "MCQ-43": {
  "answer": "D",
  "page": 27,
  "why": "<p>In the lecture’s estimate the mean energy changes by <span class=\"fl-inline\">k\\Delta T/(\\gamma-1)</span> per molecule. A flight samples <span class=\"fl-inline\">\\Delta T</span> of order <span class=\"fl-inline\">\\ell|\\nabla T|</span>, and the molecular crossing flux scales as <span class=\"fl-inline\">nv</span>. Combining them gives the conductivity scale</p><span class=\"fl-display\">\\kappa\\sim\\frac{k n\\ell v}{\\gamma-1}.</span><p>Detailed angular and collision averages can change the numerical coefficient.</p>",
  "other": {
   "A": "<p>This has the reciprocal dimensions of a thermal conductivity. A greater ability to transport energy should increase <span class=\"fl-inline\">\\kappa</span>.</p>",
   "B": "<p>Dividing by <span class=\"fl-inline\">\\ell v</span> removes the transport factor from the numerator. A longer free flight samples a larger temperature difference.</p>",
   "C": "<p><span class=\"fl-inline\">kT</span> is an energy scale. Thermal conductivity needs energy per time, length and temperature.</p>"
  }
 },
 "MCQ-44": {
  "answer": "A",
  "page": 27,
  "why": "<p>In the stationary-target estimate <span class=\"fl-inline\">\\ell=1/(n\\sigma_c)</span>. At fixed temperature and cross section, the product of the number density and mean path becomes</p><span class=\"fl-display\">n\\ell=\\frac1{\\sigma_c}.</span><p>More carriers transport energy over shorter distances. Both changes compensate while many collisions still occur across the apparatus.</p>",
  "other": {
   "B": "<p>At a fixed temperature the thermal speed of an ideal gas is fixed by mass and temperature.</p>",
   "C": "<p>The imposed temperature difference can stay fixed as the gas density changes.</p>",
   "D": "<p>The cancellation already occurs at constant cross section. A density-dependent cross section could spoil it.</p>"
  }
 },
 "MCQ-45": {
  "answer": "C",
  "page": 28,
  "why": "<p>The bulk estimate assumes a molecule usually collides with others before reaching a wall. On evacuation <span class=\"fl-inline\">\\ell</span> grows until <span class=\"fl-inline\">\\ell/L</span> is of order one. Wall spacing and thermal accommodation then control the energy transferred per trajectory, and fewer molecules mean less gas-mediated transport.</p>",
  "other": {
   "A": "<p>Chamber size can be fixed while the molecular path length increases with dilution.</p>",
   "B": "<p>The physical constant is unchanged. Pumping alters the density of carriers and their flight statistics.</p>",
   "D": "<p>Lowering the density reduces collision probability per length and makes the free path longer.</p>"
  }
 },
 "MCQ-46": {
  "answer": "B",
  "page": 28,
  "why": "<p>A molecular mean free path <span class=\"fl-inline\">\\ell</span> is compared with the macroscopic distance <span class=\"fl-inline\">L</span> over which conditions vary. Their dimensionless ratio is</p><span class=\"fl-display\">\\mathrm{Kn}=\\frac{\\ell}{L}.</span><p>A small value corresponds to many flights across that distance.</p>",
  "other": {
   "A": "<p>This has units of inverse length. Both lengths must enter to the same power.</p>",
   "C": "<p>Energy divided by length is force. The Knudsen number measures a ratio of distances.</p>",
   "D": "<p>The product is an inverse path length in the stationary-target model. A geometric scale is still needed.</p>"
  }
 },
 "MCQ-47": {
  "answer": "C",
  "page": 29,
  "why": "<p>With <span class=\"fl-inline\">\\mathrm{Kn}=\\ell/L\\ll1</span>, many collisions occur over a macroscopic variation length. A small sampling volume can then contain enough collisions for local equilibration while remaining small relative to the gradient scale.</p>",
  "other": {
   "A": "<p>Large Knudsen numbers indicate particles cross the region with few collisions, so their histories can depend on distant walls.</p>",
   "B": "<p>Both the mean free path and characteristic length are positive.</p>",
   "D": "<p>Without collisions, the local Maxwell distribution needed by this continuum estimate cannot generally be maintained.</p>"
  }
 },
 "MCQ-48": {
  "answer": "B",
  "page": 29,
  "why": "<p>In the bulk estimate <span class=\"fl-inline\">n\\ell\\simeq1/\\sigma_c</span> and the speed scale is <span class=\"fl-inline\">v\\propto\\sqrt{kT/m}</span>. For a fixed gas with nearly constant cross section and heat capacity,</p><span class=\"fl-display\">\\frac{\\kappa(T_2)}{\\kappa(T_1)}\\simeq\\sqrt{\\frac{T_2}{T_1}}.</span><p>Quadrupling the absolute temperature then doubles the conductivity.</p>",
  "other": {
   "A": "<p>This steep decrease is inconsistent with the faster molecular transport expected on heating at fixed cross section.</p>",
   "C": "<p>The density drops out but the characteristic molecular speed remains.</p>",
   "D": "<p>The model contains no activation barrier that would supply an exponential temperature scale.</p>"
  }
 },
 "MCQ-49": {
  "answer": "C",
  "page": 30,
  "why": "<p>Fourier’s law <span class=\"fl-inline\">\\mathbf j_Q=-\\kappa\\nabla T</span> uses positive <span class=\"fl-inline\">\\kappa</span>. Taking the dot product with the gradient gives</p><span class=\"fl-display\">\\mathbf j_Q\\cdot\\nabla T=-\\kappa|\\nabla T|^2\\le0.</span><p>Thus a nonzero flux points toward decreasing temperature in an isotropic passive medium.</p>",
  "other": {
   "A": "<p>The sign concerns a spatial difference and is independent of the temperature zero.</p>",
   "B": "<p>A negative conductivity in this equation would reverse the heat flow and send energy uphill in temperature.</p>",
   "D": "<p>Area and duration are positive measures. The direction comes from the spatial temperature gradient.</p>"
  }
 },
 "MCQ-50": {
  "answer": "C",
  "page": 31,
  "why": "<p>In the local fluid frame the number flux is <span class=\"fl-inline\">-D\\nabla n</span>. A laboratory observer also sees the particles carried along at bulk velocity <span class=\"fl-inline\">\\mathbf u</span>. Adding the contributions gives</p><span class=\"fl-display\">\\mathbf J=n\\mathbf u-D\\nabla n.</span><p>A uniform concentration moving with the fluid still produces the first contribution.</p>",
  "other": {
   "A": "<p>Diffusivity times velocity has the wrong dimensions for number flux. The bulk velocity must multiply number density.</p>",
   "B": "<p>Cancellation requires a special relation between bulk flow and concentration gradient. It does not follow from their coexistence.</p>",
   "D": "<p>Passive diffusion is down the density gradient, requiring the opposite sign for the final term.</p>"
  }
 },
 "FRQ-01": {
  "page": 32,
  "why": "<p><b>(a)</b> Among flights that reach age <span class=\"fl-inline\">t</span>, the fraction lost in the next <span class=\"fl-inline\">dt</span> is <span class=\"fl-inline\">dt/\\tau</span> to first order. If <span class=\"fl-inline\">N</span> counts surviving flights in a large ensemble, the expected loss gives</p><span class=\"fl-display\">dN=-N\\,\\frac{dt}{\\tau},\\qquad \\dot N=-\\frac{N}{\\tau}.</span><p><b>(b)</b> Integrate <span class=\"fl-inline\">dN/N=-dt/\\tau</span> starting at <span class=\"fl-inline\">N(0)=N_0</span>. The survival probability is the fraction left,</p><span class=\"fl-display\">S(t)=\\frac{N(t)}{N_0}=e^{-t/\\tau}\\quad(t\\ge0).</span><p><b>(c)</b> The density is the rate of loss of survival probability. It has units of inverse time and integrates to one,</p><span class=\"fl-display\">p(t)=-S'(t)=\\frac{1}{\\tau}e^{-t/\\tau},</span><span class=\"fl-display\">\\int_0^\\infty p(t)\\,dt=S(0)-S(\\infty)=1.</span><p><b>(d)</b> Integrate <span class=\"fl-inline\">-tS'(t)</span> by parts. The boundary term vanishes since <span class=\"fl-inline\">tS(t)</span> tends to zero at both ends.</p><span class=\"fl-display\">\\langle T\\rangle=\\int_0^\\infty S(t)\\,dt=\\tau.</span>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Translates the hazard into the correct loss equation.</li><li><b>Part (b), 3 points:</b> Solves and normalizes survival.</li><li><b>Part (c), 3 points:</b> Differentiates, units, and normalizes the density.</li><li><b>Part (d), 3 points:</b> Evaluates the first moment or gives a valid equivalent proof.</li></ul><p><b>Acceptable alternatives.</b> A discrete short-time survival product followed by a continuous limit is equivalent. The hazard-function derivation is also acceptable.</p><p><b>Common errors.</b> Using survival itself as a density without inverse-time units, selecting a growing exponential, or failing to apply the initial condition.</p><p><b>Further check.</b> The next moment follows by the same integration by parts. Since <span class=\"fl-inline\">\\langle T^2\\rangle=2\\int_0^\\infty tS(t)\\,dt=2\\tau^2</span>, the standard deviation equals the mean.</p>"
 },
 "FRQ-02": {
  "page": 32,
  "why": "<p><b>(a)</b> Survival through time <span class=\"fl-inline\">t</span> means no collision yet. Measure both times in nanoseconds to form the exponent.</p><span class=\"fl-display\">S(6)=e^{-6/4}=0.223.</span><p><b>(b)</b> At the median half the original flights survive. Take logarithms of <span class=\"fl-inline\">S(t_{1/2})=1/2</span>,</p><span class=\"fl-display\">t_{1/2}=\\tau\\ln 2=2.77\\,\\mathrm{ns}.</span><p><b>(c)</b> Only flights that have reached 6 ns form the new denominator. Those lasting to 8 ns form the numerator,</p><span class=\"fl-display\">\\frac{S(8)}{S(6)}=\\frac{e^{-8/4}}{e^{-6/4}}=e^{-2/4}</span><span class=\"fl-display\">=0.607.</span><p>This equals the two-nanosecond survival probability of a fresh flight.</p><p><b>(d)</b> The exponential distribution is right skewed. Numerous short intervals place the median below the mean, while rare long intervals pull the arithmetic mean up to <i>4.00 ns</i>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Computes exponential survival.</li><li><b>Part (b), 3 points:</b> Solves the logarithmic median.</li><li><b>Part (c), 3 points:</b> Uses conditional probability or memorylessness.</li><li><b>Part (d), 3 points:</b> Explains skew and long-tail weighting.</li></ul><p><b>Acceptable alternatives.</b> Direct use of the memoryless identity is acceptable in part (c). Numerical answers within normal rounding tolerance receive full credit.</p><p><b>Common errors.</b> Using <i>1-P</i> for survival, setting the median equal to the mean, or claiming previous survival makes collision certain.</p><p><b>Further check.</b> After two median intervals the fraction still on its original flight is <span class=\"fl-inline\">(1/2)^2=1/4</span>. An exponential law has no finite time by which every flight must have ended.</p>"
 },
 "FRQ-03": {
  "page": 33,
  "why": "<p><b>(a)</b> Multiply the stationary impact rate by the observation time, converting both time scales to seconds.</p><span class=\"fl-display\">\\mu=\\langle N\\rangle=\\frac{T}{\\tau}=\\frac{10^{-6}}{2.50\\times10^{-10}}=4000.</span><p><b>(b)</b> A Poisson count has variance equal to its mean. The standard deviation is therefore</p><span class=\"fl-display\">\\sigma_N=\\sqrt{\\mu}=\\sqrt{4000}\\simeq63.2</span><p>collisions in one observation window.</p><p><b>(c)</b> Dividing by the expected count gives a dimensionless measure of the scatter,</p><span class=\"fl-display\">\\frac{\\sigma_N}{\\mu}=\\frac{1}{\\sqrt{\\mu}}=0.0158</span><p>or about <span class=\"fl-inline\">1.58\\%</span>.</p><p><b>(d)</b> The count constrains only the total number over the interval. Exponential waiting times fluctuate, and many different sequences of short and long flights can produce the same total count.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Uses rate times duration.</li><li><b>Part (b), 3 points:</b> Uses Poisson variance correctly.</li><li><b>Part (c), 3 points:</b> Computes and interprets relative fluctuation.</li><li><b>Part (d), 3 points:</b> Separates an average rate from individual intervals.</li></ul><p><b>Acceptable alternatives.</b> The Poisson extension is acceptable because constant independent hazard was specified. Part (a) does not require the Poisson assumption beyond stationarity.</p><p><b>Common errors.</b> Inverting the count, using the mean as the standard deviation, or treating aggregate count as a fixed collision schedule.</p><p><b>Further check.</b> At fixed rate a fourfold increase in observation time gives <span class=\"fl-inline\">16000</span> expected impacts. The absolute scatter doubles while the relative scatter falls to <span class=\"fl-inline\">0.791\\%</span>.</p>"
 },
 "FRQ-04": {
  "page": 34,
  "why": "<p><b>(a)</b> In a short advance <span class=\"fl-inline\">dx</span> the molecule samples volume <span class=\"fl-inline\">\\sigma_c\\,dx</span>. The targets are distributed independently of the flight history. Multiple hits are negligible to first order, so the conditional chance of a hit is the expected target count,</p><span class=\"fl-display\">dP_{\\rm hit}=n_0\\sigma_c\\,dx.</span><p><b>(b)</b> This probability per unit length is constant. The survival law is exponential with length scale</p><span class=\"fl-display\">\\ell=\\frac{1}{n_0\\sigma_c}=\\frac{1}{6.00\\times10^6\\,\\mathrm{m^{-1}}}</span><span class=\"fl-display\">=1.67\\times10^{-7}\\,\\mathrm{m}.</span><p><b>(c)</b> Speed stays fixed between collisions, so averaging the distance <span class=\"fl-inline\">vT</span> gives</p><span class=\"fl-display\">\\tau=\\frac{\\ell}{v}=2.78\\times10^{-10}\\,\\mathrm{s}.</span><p><b>(d)</b> Integrating the distance hazard gives <span class=\"fl-inline\">P(X&gt;x)=e^{-x/\\ell}</span>. The probability of surviving three successive lengths is the cube of the probability for one.</p><span class=\"fl-display\">P(X&gt;3\\ell)=e^{-3}\\simeq0.0498.</span>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Uses swept volume and density.</li><li><b>Part (b), 3 points:</b> Computes mean free path with units.</li><li><b>Part (c), 3 points:</b> Converts distance to time.</li><li><b>Part (d), 3 points:</b> Applies exponential distance survival.</li></ul><p><b>Acceptable alternatives.</b> A moving-target correction may be discussed but should not be inserted because the problem defines the stated simple test-target model.</p><p><b>Common errors.</b> Treating cross section times density as dimensionless rather than inverse length, multiplying instead of dividing for <i>l</i>, or using <i>1-e<sup>−3</sup></i> for survival.</p><p><b>Further check.</b> Doubling the speed halves <span class=\"fl-inline\">\\tau</span> with fixed cross section and fixed targets. The cylinder swept out per meter is unchanged, so the path distribution is unchanged.</p>"
 },
 "FRQ-05": {
  "page": 34,
  "why": "<p><b>(a)</b> The collision probability per unit path length is <span class=\"fl-inline\">n_0\\sigma_c=1/\\ell</span>. Invert that relation to infer an area from the measured length,</p><span class=\"fl-display\">\\sigma_c=\\frac{1}{n_0\\ell}=2.50\\times10^{-19}\\,\\mathrm{m^2}.</span><p><b>(b)</b> A grazing collision occurs when the centers pass at separation <span class=\"fl-inline\">2r</span>. All impact parameters below this threshold lead to contact, so</p><span class=\"fl-display\">\\sigma_c=\\pi(2r)^2=4\\pi r^2.</span><p><b>(c)</b> The inferred radius of each sphere is half the impact radius,</p><span class=\"fl-display\">r=\\frac12\\sqrt{\\frac{\\sigma_c}{\\pi}}</span><span class=\"fl-display\">=1.41\\times10^{-10}\\,\\mathrm m.</span><p><b>(d)</b> Real interactions can be long ranged, quantum mechanical, energy dependent, anisotropic, or inelastic. Target motion also alters the relation between measured rate and a stationary-target cross section.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Solves for effective area.</li><li><b>Part (b), 3 points:</b> Uses the equal-sphere impact geometry.</li><li><b>Part (c), 3 points:</b> Computes radius with units.</li><li><b>Part (d), 3 points:</b> Names two concrete dynamical or quantum limitations.</li></ul><p><b>Acceptable alternatives.</b> Reporting the effective collision diameter <i>2r</i> is acceptable if clearly labeled. Inclusion of a square-root-of-two moving-target correction is acceptable only if applied consistently and declared.</p><p><b>Common errors.</b> Using <i>4π r<sup>2</sup></i> without explaining why it arises here, forgetting two radii in the impact distance, or presenting the result as an exact hard boundary.</p><p><b>Further check.</b> Repeat the beam measurement at twice the density. If the inferred cross section stays fixed the mean free path falls to <span class=\"fl-inline\">2.00\\times10^{-7}\\,\\mathrm m</span>. A different scaling would call the independent-target model into question.</p>"
 },
 "FRQ-06": {
  "page": 35,
  "why": "<p><b>(a)</b> If the last impact occurred <span class=\"fl-inline\">a</span> seconds ago, the impulse accumulated since then is <span class=\"fl-inline\">Fa</span>. The random velocity just after impact has zero mean along the force. The added component is</p><span class=\"fl-display\">v_F(a)=Fa/m.</span><p><b>(b)</b> For a stationary Poisson process, age exceeds <span class=\"fl-inline\">a</span> exactly when no collision occurred during the preceding <span class=\"fl-inline\">a</span> seconds. Thus <span class=\"fl-inline\">P(A&gt;a)=e^{-a/\\tau}</span> and</p><span class=\"fl-display\">\\langle A\\rangle=\\int_0^\\infty e^{-a/\\tau}da=\\tau,</span><span class=\"fl-display\">v_d=\\langle v_F\\rangle=F\\tau/m.</span><p><b>(c)</b> Each flight of duration <span class=\"fl-inline\">T</span> contributes area <span class=\"fl-inline\">T^2/2</span> under its age ramp. A time average divides the total area by total duration,</p><span class=\"fl-display\">\\langle A\\rangle=\\frac{\\langle T^2\\rangle}{2\\langle T\\rangle}.</span><p>Equal flights would give <span class=\"fl-inline\">\\tau/2</span>. Exponential flights have <span class=\"fl-inline\">\\langle T^2\\rangle=2\\tau^2</span> because long flights contribute disproportionately to the area.</p><p><b>(d)</b> If each impact removes a mean fraction <span class=\"fl-inline\">f</span> of the current drift momentum, with <span class=\"fl-inline\">0&lt;f\\le1</span>, its rate of removal is <span class=\"fl-inline\">fmv_d/\\tau</span>. Balancing that loss against <span class=\"fl-inline\">F</span> gives</p><span class=\"fl-display\">\\tau_p=\\tau/f,\\qquad v_d=F\\tau_p/m.</span><p>The force mobility is <span class=\"fl-inline\">\\tau_p/m</span>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Writes acceleration times age.</li><li><b>Part (b), 3 points:</b> Uses the correct stationary mean age.</li><li><b>Part (c), 3 points:</b> Identifies observation weighting as the half-factor error.</li><li><b>Part (d), 3 points:</b> Introduces and interprets momentum-relaxation time.</li></ul><p><b>Acceptable alternatives.</b> A formal renewal-process age distribution or a relaxation equation <i>m dv<sub>d</sub>/dt=F-mv<sub>d</sub>/τ<sub>p</sub></i> is acceptable.</p><p><b>Common errors.</b> Averaging over a fixed interval, calling random thermal velocity zero for every molecule, or using literal collision time when momentum persists.</p><p><b>Further check.</b> Half the momentum lost per impact doubles the steady drift at fixed force and collision rate. At <span class=\"fl-inline\">f=0</span> there is no steady drift for nonzero force in this model.</p>"
 },
 "FRQ-07": {
  "page": 36,
  "why": "<p><b>(a)</b> In steady drift the force balances the loss of directed momentum <span class=\"fl-inline\">mv_d/\\tau_p</span>. The velocity response per unit force is</p><span class=\"fl-display\">\\mu=\\frac{\\tau_p}{m}=2.50\\times10^{15}\\,\\mathrm{s\\,kg^{-1}}.</span><p>These units are also meters per second per newton.</p><p><b>(b)</b> An electric field produces force of magnitude <span class=\"fl-inline\">eE</span>. The response per unit field has one extra factor of charge,</p><span class=\"fl-display\">\\mu_E=e\\mu\\simeq4.01\\times10^{-4}\\,\\mathrm{m^2\\,V^{-1}s^{-1}}.</span><p><b>(c)</b> Multiply the unrounded field mobility by the field strength to obtain</p><span class=\"fl-display\">|v_d|=e\\mu E=0.801\\,\\mathrm{m\\,s^{-1}}.</span><p><b>(d)</b> The ratio <span class=\"fl-inline\">|v_d|/(500\\,\\mathrm{m\\,s^{-1}})=0.00160</span> is just <span class=\"fl-inline\">0.160\\%</span>. The drift describes a small bias in a population whose typical individual speeds are much larger.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Computes force mobility and units.</li><li><b>Part (b), 3 points:</b> Converts mobility with one charge factor.</li><li><b>Part (c), 3 points:</b> Uses field response once.</li><li><b>Part (d), 3 points:</b> Computes a ratio and interprets drift as a small bias.</li></ul><p><b>Acceptable alternatives.</b> Signed drift may be reported for a specified charge sign and field direction; magnitudes were requested here.</p><p><b>Common errors.</b> Using collision frequency rather than time, adding an extra charge after using electric mobility, or interpreting drift as every ion's speed.</p><p><b>Further check.</b> Reversing the charge while holding <span class=\"fl-inline\">m</span> and <span class=\"fl-inline\">\\tau_p</span> fixed reverses the drift velocity. The magnitudes of both mobilities stay the same.</p>"
 },
 "FRQ-08": {
  "page": 36,
  "why": "<p><b>(a)</b> The field exerts force <span class=\"fl-inline\">qE</span>, giving drift <span class=\"fl-inline\">v_d=\\mu qE</span>. Multiplying the charge per unit volume by the signed velocity gives</p><span class=\"fl-display\">j=n_iqv_d=n_iq^2\\mu E.</span><p>Thus either sign of mobile ion gives positive conductivity.</p><p><b>(b)</b> The material coefficient is</p><span class=\"fl-display\">\\sigma=n_ie^2\\mu=1.28\\times10^{-7}\\,\\mathrm{S\\,m^{-1}}.</span><p>Use <span class=\"fl-inline\">I=jA</span> and <span class=\"fl-inline\">E=V/b</span> to include the geometry,</p><span class=\"fl-display\">G=\\frac{I}{V}=\\frac{\\sigma A}{b}=2.57\\times10^{-8}\\,\\mathrm S.</span><p><b>(c)</b> At the stated voltage, using the unrounded conductance gives</p><span class=\"fl-display\">I=G(50.0\\,\\mathrm{V})=1.28\\,\\mu\\mathrm A.</span><p><b>(d)</b> Space charge can change the field profile with voltage. Recombination can make the mobile density voltage dependent. At high fields, heating can make the mobility depend on the field itself. Each effect can change the slope of the current–voltage curve.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Derives conductivity from drift and charge flux.</li><li><b>Part (b), 3 points:</b> Computes material and geometric responses.</li><li><b>Part (c), 3 points:</b> Calculates current with units.</li><li><b>Part (d), 3 points:</b> Names three specific non-Ohmic mechanisms.</li></ul><p><b>Acceptable alternatives.</b> One-step substitution into <i>I=nq<sup>2</sup>μ(A/b)V</i> is acceptable if the derivation in part (a) is still explained.</p><p><b>Common errors.</b> Using <i>q</i> rather than <i>q<sup>2</sup></i> with force mobility, reversing area and length, or omitting field- and density-dependent caveats.</p><p><b>Further check.</b> Doubling the plate spacing at fixed voltage halves the field and halves the current to <span class=\"fl-inline\">0.642\\,\\mu\\mathrm A</span>. The material conductivity stays fixed.</p>"
 },
 "FRQ-09": {
  "page": 37,
  "why": "<p><b>(a)</b> Each ion drifts in the direction of the electric force on it. With <span class=\"fl-inline\">v=\\mu qE</span>, the signed velocities are</p><span class=\"fl-display\">v_+=\\mu_+eE,\\qquad v_-=-\\mu_- eE.</span><p><b>(b)</b> Multiply each velocity by its own signed charge density. The negative species contributes two minus signs,</p><span class=\"fl-display\">j_+=n_+e v_+=n_+e^2\\mu_+E,</span><span class=\"fl-display\">j_-=-n_-e v_-=n_-e^2\\mu_-E.</span><p><b>(c)</b> Add the currents and factor out the common field. The coefficient of <span class=\"fl-inline\">E</span> is the conductivity,</p><span class=\"fl-display\">\\sigma=e^2(n_+\\mu_++n_-\\mu_-).</span><p><b>(d)</b> Negative ions move opposite positive ions, but they carry negative charge. Reversing both velocity and charge leaves their charge flux in the same conventional-current direction.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Uses signed force response for both species.</li><li><b>Part (b), 3 points:</b> Forms signed charge fluxes correctly.</li><li><b>Part (c), 3 points:</b> Sums and identifies total conductivity.</li><li><b>Part (d), 3 points:</b> Explains the two sign reversals verbally.</li></ul><p><b>Acceptable alternatives.</b> Using conventional electric mobilities gives <i>σ=e(n<sub>+</sub>μ<sub>E,+</sub>+n<sub>-</sub>μ<sub>E,-</sub>)</i> and is equivalent when definitions are declared.</p><p><b>Common errors.</b> Adding signed conductivities destructively, omitting the charge sign in velocity, or mixing force and field mobility formulas.</p><p><b>Further check.</b> With equal density <span class=\"fl-inline\">n</span> and equal mobility <span class=\"fl-inline\">\\mu</span>, the net particle flux vanishes while <span class=\"fl-inline\">j=2ne^2\\mu E</span>. Charge neutrality also holds and does not prevent conduction.</p>"
 },
 "FRQ-10": {
  "page": 37,
  "why": "<p><b>(a)</b> The electric force is <span class=\"fl-inline\">F=qE</span>, so the responses are related by</p><span class=\"fl-display\">v_d=bqE,\\qquad u=qb.</span><p>If a table quotes a positive magnitude only, its entry is <span class=\"fl-inline\">|u|=|q|b</span>.</p><p><b>(b)</b> Charge flux is <span class=\"fl-inline\">j=nqv_d</span>. Substituting the force response gives</p><span class=\"fl-display\">j=nq^2bE,\\qquad \\sigma=nq^2b.</span><p><b>(c)</b> Substituting the field response instead gives</p><span class=\"fl-display\">\\sigma=nqu=n|q|\\,|u|.</span><p>The signed <span class=\"fl-inline\">q</span> and <span class=\"fl-inline\">u</span> reverse together when the carrier sign changes.</p><p><b>(d)</b> Force mobility has units <span class=\"fl-inline\">\\mathrm{s\\,kg^{-1}}</span>, whereas field mobility has units <span class=\"fl-inline\">\\mathrm{m^2\\,V^{-1}s^{-1}}</span>. Thus <span class=\"fl-inline\">nqu</span> has units <span class=\"fl-inline\">\\mathrm{C/(V\\,m\\,s)}=\\mathrm{S/m}</span>. Writing <span class=\"fl-inline\">nq^2u</span> would leave an extra coulomb.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Converts using electric force.</li><li><b>Part (b), 3 points:</b> Derives the force-mobility conductivity.</li><li><b>Part (c), 3 points:</b> Derives and reconciles the field-mobility form.</li><li><b>Part (d), 3 points:</b> Performs a meaningful dimensional and sign diagnostic.</li></ul><p><b>Acceptable alternatives.</b> Signed mobility conventions are acceptable if every vector direction and sign is handled consistently.</p><p><b>Common errors.</b> Calling the two mobilities numerically identical, using both charge factors at once, or relying on symbols without unit definitions.</p><p><b>Further check.</b> Units alone cannot detect using a signed negative charge with an unsigned mobility. For a passive Ohmic conductor <span class=\"fl-inline\">jE=\\sigma E^2\\ge0</span> provides the independent sign test.</p>"
 },
 "FRQ-11": {
  "page": 38,
  "why": "<p><b>(a)</b> At a plane <span class=\"fl-inline\">x</span>, right movers bring information from lower <span class=\"fl-inline\">x</span> and left movers from higher <span class=\"fl-inline\">x</span>. For a pair of opposite directions with <span class=\"fl-inline\">c=|\\cos\\theta|</span>, the typical upstream positions are <span class=\"fl-inline\">x\\mp\\ell c</span>. The angle is measured from the plane normal.</p><p><b>(b)</b> Write <span class=\"fl-inline\">n'=dn/dx</span>. Keeping only the linear variation gives</p><span class=\"fl-display\">n(x\\mp\\ell c)\\simeq n(x)\\mp\\ell c\\,n',</span><p>so the density sampled from the left minus that from the right is <span class=\"fl-inline\">-2\\ell c\\,n'</span>. Normal flights have <span class=\"fl-inline\">c=1</span>.</p><p><b>(c)</b> In an isotropic distribution the signed direction cosine is uniform on <span class=\"fl-inline\">[-1,1]</span>. Weight each pair by normal speed <span class=\"fl-inline\">vc</span> and angular fraction <span class=\"fl-inline\">dc/2</span>,</p><span class=\"fl-display\">J_x=\\int_0^1 vc(-2\\ell c\\,n')\\frac{dc}{2}</span><span class=\"fl-display\">=-D n',\\qquad D=\\ell v/3.</span><p><b>(d)</b> One cosine projects the sampled path onto the normal. The other projects velocity onto that same axis. Their mean product is <span class=\"fl-inline\">\\int_0^1 c^2dc=1/3</span>. Higher density upstream gives the larger incoming flux, so the net flow goes down the gradient.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Identifies source regions for both crossing populations.</li><li><b>Part (b), 3 points:</b> Uses a correct first-order expansion.</li><li><b>Part (c), 3 points:</b> States Fick's law and diffusion coefficient.</li><li><b>Part (d), 3 points:</b> Explains both the sign and angular factor.</li></ul><p><b>Acceptable alternatives.</b> A more formal velocity-distribution integral is acceptable and may bypass the rough factor-two intermediate estimate.</p><p><b>Common errors.</b> Sampling both sides at the same density, using a second derivative in Fick's first law, or reversing the flux sign.</p><p><b>Further check.</b> At uniform density each one-way flux is <span class=\"fl-inline\">nv\\int_0^1 c\\,dc/2=nv/4</span>. Those equal positive crossing rates cancel in the signed flux.</p>"
 },
 "FRQ-12": {
  "page": 39,
  "why": "<p><b>(a)</b> Multiply the mean path by the speed and average the squared direction cosine in three dimensions,</p><span class=\"fl-display\">D=\\frac{\\ell v}{3}=3.00\\times10^{-5}\\,\\mathrm{m^2\\,s^{-1}}.</span><p><b>(b)</b> Fick's law gives the signed flux per unit area. The positive gradient makes this quantity negative,</p><span class=\"fl-display\">J_x=-D\\,\\frac{dn}{dx}</span><span class=\"fl-display\">=-9.00\\times10^{15}\\,\\mathrm{m^{-2}s^{-1}}.</span><p><b>(c)</b> Convert the area to <span class=\"fl-inline\">5.00\\times10^{-4}\\,\\mathrm{m^2}</span>. Over <span class=\"fl-inline\">2.00\\,\\mathrm s</span> the rightward count minus the leftward count is</p><span class=\"fl-display\">N_+-N_-=J_xAt=-9.00\\times10^{12}.</span><p><b>(d)</b> The excess is <span class=\"fl-inline\">9.00\\times10^{12}</span> particles moving toward decreasing <span class=\"fl-inline\">x</span>. The gradient fixes the small difference of the two crossing counts. To infer their much larger sum would also require the local density.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Calculates diffusion coefficient and units.</li><li><b>Part (b), 3 points:</b> Applies Fick's sign correctly.</li><li><b>Part (c), 3 points:</b> Converts area and integrates flux.</li><li><b>Part (d), 3 points:</b> Explains down-gradient net versus gross traffic.</li></ul><p><b>Acceptable alternatives.</b> A signed net number <i>-9.00×10<sup>12</sup></i> relative to positive <i>x</i> is acceptable if direction is clearly defined.</p><p><b>Common errors.</b> Using square centimetres without conversion, dropping one third, or interpreting net flux as the total number of molecular crossings.</p><p><b>Further check.</b> Reversing the gradient and halving the area gives <span class=\"fl-inline\">+4.50\\times10^{12}</span> net crossings in the same time. The diffusion coefficient is unchanged.</p>"
 },
 "FRQ-13": {
  "page": 39,
  "why": "<p><b>(a)</b> Isotropy gives <span class=\"fl-inline\">D=v^2\\tau/3</span> in this model. Use equipartition <span class=\"fl-inline\">mv^2=3kT</span> and the drift result <span class=\"fl-inline\">\\mu=\\tau/m</span>,</p><span class=\"fl-display\">D=\\frac{3kT}{m}\\frac{\\tau}{3}=\\mu kT.</span><p><b>(b)</b> The diffusive flux points down the density gradient and the directed flux follows the force. In one dimension the two number currents are</p><span class=\"fl-display\">J_d=-D\\,\\frac{dn}{dx},\\qquad J_F=n\\mu F.</span><p><b>(c)</b> In a potential <span class=\"fl-inline\">U(x)</span>, <span class=\"fl-inline\">n=n_0e^{-U/(kT)}</span> and <span class=\"fl-inline\">F=-dU/dx</span>. The two negative signs cancel when differentiating,</p><span class=\"fl-display\">\\frac{dn}{dx}=-\\frac{n}{kT}\\frac{dU}{dx}=\\frac{nF}{kT}.</span><p><b>(d)</b> Substitute into <span class=\"fl-inline\">J_d+J_F=0</span> at equilibrium to find</p><span class=\"fl-display\">nF\\left(\\mu-\\frac{D}{kT}\\right)=0.</span><p>Since balance must hold even for a weak nonzero force, <span class=\"fl-inline\">D=\\mu kT</span>. This second derivation needs Boltzmann equilibrium and linear response but no collision cross section.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Combines all three kinetic relations correctly.</li><li><b>Part (b), 3 points:</b> Writes both flux contributions.</li><li><b>Part (c), 3 points:</b> Differentiates the Boltzmann profile with force convention.</li><li><b>Part (d), 3 points:</b> Balances total flux and interprets generality.</li></ul><p><b>Acceptable alternatives.</b> A Fokker-Planck derivation is acceptable. Students may denote mobility by <i>b</i> if they define it as speed per force.</p><p><b>Common errors.</b> Using electric mobility without a charge conversion, losing the force sign in the Boltzmann derivative, or setting each flux separately to zero.</p><p><b>Further check.</b> A uniform density in zero force makes both terms zero for every value of <span class=\"fl-inline\">D</span>. To measure the ratio <span class=\"fl-inline\">D/\\mu</span> from a stationary profile one needs a known nonzero force and the slope of <span class=\"fl-inline\">\\ln n</span>.</p>"
 },
 "FRQ-14": {
  "page": 40,
  "why": "<p><b>(a)</b> With the potential set to zero at the origin, <span class=\"fl-inline\">U=m_bgz</span>. The Boltzmann weight gives</p><span class=\"fl-display\">n(z)=n(0)e^{-m_bgz/(kT)}.</span><p><b>(b)</b> The logarithmic slope is constant and negative. Differentiating the profile gives</p><span class=\"fl-display\">\\frac{dn}{dz}=-\\frac{m_bg}{kT}n=\\frac{nF_z}{kT}.</span><p><b>(c)</b> The downward drift <span class=\"fl-inline\">n\\mu F_z</span> must cancel the upward diffusive flux. Setting their sum to zero gives</p><span class=\"fl-display\">0=nF_z\\left(\\mu-\\frac{D}{kT}\\right).</span><p>For nonzero density and buoyant weight this requires <span class=\"fl-inline\">D=\\mu kT</span>, where <span class=\"fl-inline\">\\mu</span> is velocity per unit force.</p><p><b>(d)</b> Define <span class=\"fl-inline\">H</span> by <span class=\"fl-inline\">n(z+H)/n(z)=e^{-1}</span>. Comparing exponents gives</p><span class=\"fl-display\">H=\\frac{kT}{m_bg}.</span><p>A higher temperature increases the distance needed for the same fractional fall in density. Greater buoyant weight shortens that distance.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Writes the Boltzmann profile with correct potential.</li><li><b>Part (b), 3 points:</b> Differentiates and relates gradient to force.</li><li><b>Part (c), 3 points:</b> Balances fluxes and derives the coefficient relation.</li><li><b>Part (d), 3 points:</b> Defines and interprets the scale height.</li></ul><p><b>Acceptable alternatives.</b> A centrifugal potential or electric potential derivation is equivalent if all force signs are consistent.</p><p><b>Common errors.</b> Using ordinary mass instead of stated buoyant effective mass, predicting density grows upward for positive weight, or balancing velocities instead of fluxes.</p><p><b>Further check.</b> A measured density ratio <span class=\"fl-inline\">n(z+h)/n(z)=1/2</span> gives <span class=\"fl-inline\">H=h/\\ln 2</span>. If the tracer becomes neutrally buoyant the slope vanishes and the profile is uniform.</p>"
 },
 "FRQ-15": {
  "page": 41,
  "why": "<p><b>(a)</b> Conservation states that a region loses particles when more leave than enter. Combine the local continuity equation with Fick's law,</p><span class=\"fl-display\">\\partial_t n=-\\partial_x J,\\qquad J=-D\\partial_x n,</span><span class=\"fl-display\">\\partial_t n=D\\,\\partial_x^2 n.</span><p><b>(b)</b> For a density variation of amplitude <span class=\"fl-inline\">\\delta n</span> over length <span class=\"fl-inline\">L</span>, compare <span class=\"fl-inline\">\\delta n/t_D</span> with <span class=\"fl-inline\">D\\,\\delta n/L^2</span>. Cancel the amplitude to obtain the characteristic time <span class=\"fl-inline\">t_D\\sim L^2/D</span>.</p><p><b>(c)</b> Converting centimeters to meters gives the scale</p><span class=\"fl-display\">\\frac{L^2}{D}=\\frac{(0.0200\\,\\mathrm m)^2}{10^{-5}\\,\\mathrm{m^2/s}}</span><span class=\"fl-display\">=40.0\\,\\mathrm s.</span><p>An exact decay time requires a specified spatial profile and boundaries.</p><p><b>(d)</b> Reflecting walls impose <span class=\"fl-inline\">J=0</span> and conserve the total number. Perfectly absorbing walls impose <span class=\"fl-inline\">n=0</span> there and allow loss. A reservoir held at a prescribed concentration can supply or remove particles. These conditions select different long-time states and modes.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Combines continuity and Fick with correct signs.</li><li><b>Part (b), 3 points:</b> Derives the length-squared time scale.</li><li><b>Part (c), 3 points:</b> Evaluates the numerical scale.</li><li><b>Part (d), 3 points:</b> Names two boundary types and their physical effects.</li></ul><p><b>Acceptable alternatives.</b> A Gaussian width argument is acceptable for the scaling. Exact factors for a stated boundary problem may supplement but are not required.</p><p><b>Common errors.</b> Missing the second derivative, using <i>L/D</i>, failing centimetre conversion, or treating every boundary as reflecting.</p><p><b>Further check.</b> In an interval with absorbing ends a profile proportional to <span class=\"fl-inline\">\\sin(\\pi x/L)</span> decays as <span class=\"fl-inline\">\\exp(-\\pi^2Dt/L^2)</span>. Its decay time is <span class=\"fl-inline\">40.0/\\pi^2=4.05\\,\\mathrm s</span>, illustrating the numerical factor absent from the scale estimate.</p>"
 },
 "FRQ-16": {
  "page": 41,
  "why": "<p><b>(a)</b> The moving gas carries density <span class=\"fl-inline\">n</span> with velocity <span class=\"fl-inline\">\\mathbf u</span>. Diffusion relative to the gas adds a second flux,</p><span class=\"fl-display\">\\mathbf J=n\\mathbf u-D\\nabla n.</span><p><b>(b)</b> In the coordinate <span class=\"fl-inline\">x-ut</span> the flow disappears. The center advances uniformly, while the variance adds the diffusive contribution,</p><span class=\"fl-display\">\\bar x(t)=\\bar x(0)+ut,</span><span class=\"fl-display\">s_x^2(t)=s_x^2(0)+2Dt.</span><p>The rms width is the square root of this variance.</p><p><b>(c)</b> For the displacement <span class=\"fl-inline\">\\Delta x</span> of a tagged particle, the second moment is the variance plus the squared mean,</p><span class=\"fl-display\">\\langle(\\Delta x)^2\\rangle=2Dt+u^2t^2.</span><p>At long times the quadratic term can make ordinary diffusion look superdiffusive.</p><p><b>(d)</b> Track inert background markers or the ensemble center to estimate <b><i>u</i></b>, subtract common motion, analyze central variance, reverse apparatus orientation, suppress thermal gradients, and compare multiple cloud sizes and lag times.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Writes both flux terms.</li><li><b>Part (b), 3 points:</b> Separates first moment and central variance.</li><li><b>Part (c), 3 points:</b> Identifies the quadratic uncorrected drift contribution.</li><li><b>Part (d), 3 points:</b> Provides a workable common-flow control and variance analysis.</li></ul><p><b>Acceptable alternatives.</b> Solving the advection-diffusion equation for a translated Gaussian is acceptable. Any robust common-flow measurement earns full credit.</p><p><b>Common errors.</b> Calling center motion diffusion, subtracting only speed magnitude without direction, or using raw mean-square displacement as width.</p><p><b>Further check.</b> Reverse the flow at unchanged speed in a second run. The fitted center velocity should reverse sign, while the slope of the central variance should remain <span class=\"fl-inline\">2D</span>. A change in this slope suggests an additional spreading mechanism.</p>"
 },
 "FRQ-17": {
  "page": 42,
  "why": "<p><b>(a)</b> At a plane normal to <span class=\"fl-inline\">z</span>, equal numbers cross in opposite directions on average. The molecules last equilibrated at different temperatures. The hotter side sends more energy per molecule. Over a typical path the energy difference has scale</p><span class=\"fl-display\">|\\Delta\\epsilon|\\sim\\frac{k}{\\gamma-1}\\ell\\,|dT/dz|.</span><p><b>(b)</b> Multiply by a crossing rate per unit area of order <span class=\"fl-inline\">nv</span>. Omitting factors of order unity from the path and angle averages gives</p><span class=\"fl-display\">\\kappa\\sim\\frac{kn\\ell v}{\\gamma-1}.</span><p><b>(c)</b> For a fixed effective collision cross section <span class=\"fl-inline\">\\sigma_c</span>, use <span class=\"fl-inline\">\\ell\\sim1/(n\\sigma_c)</span> to obtain</p><span class=\"fl-display\">\\kappa\\sim\\frac{kv}{\\sigma_c(\\gamma-1)}.</span><p>Fewer carriers at lower density sample a proportionally larger temperature difference while the gas remains in the bulk regime.</p><p><b>(d)</b> The units are <span class=\"fl-inline\">(\\mathrm{J/K})(\\mathrm{m/s})/\\mathrm{m^2}=\\mathrm{W/(m\\,K)}</span>. Fourier's law <span class=\"fl-inline\">q_z=-\\kappa\\,dT/dz</span> gives a negative flux if temperature rises with <span class=\"fl-inline\">z</span>, as required for transport from hot to cold.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Explains unequal energy sampling across the plane.</li><li><b>Part (b), 3 points:</b> Builds the transport-coefficient scaling.</li><li><b>Part (c), 3 points:</b> Eliminates density with the mean-free-path relation.</li><li><b>Part (d), 3 points:</b> Checks units and heat-flow direction.</li></ul><p><b>Acceptable alternatives.</b> A factor of one third may appear in alternate kinetic conventions tied to the definition of representative speed and heat capacity. Full credit requires internal consistency and recognition that the lecture emphasizes approximate coefficients.</p><p><b>Common errors.</b> Using energy rather than its temperature derivative, omitting mean free path, or making heat flow up the gradient without an active process.</p><p><b>Further check.</b> At constant cross section and fixed internal degrees of freedom, <span class=\"fl-inline\">v\\propto\\sqrt T</span>. Doubling the absolute temperature increases this estimate of <span class=\"fl-inline\">\\kappa</span> by a factor of <span class=\"fl-inline\">\\sqrt2</span>.</p>"
 },
 "FRQ-18": {
  "page": 43,
  "why": "<p><b>(a)</b> The Knudsen number compares the collision length with the size of the cell. In meters the initial ratio is</p><span class=\"fl-display\">\\mathrm{Kn}_0=\\frac{10^{-6}}{10^{-2}}=10^{-4}.</span><p><b>(b)</b> Since <span class=\"fl-inline\">n\\ell</span> is constant, reducing the density by a factor of <span class=\"fl-inline\">100</span> multiplies the mean free path by that factor,</p><span class=\"fl-display\">\\ell_1=10^{-4}\\,\\mathrm m,\\qquad \\mathrm{Kn}_1=0.010.</span><p><b>(c)</b> The other run uses the initial mean free path again,</p><span class=\"fl-display\">\\ell_2=10^5\\ell_0=0.10\\,\\mathrm m,</span><span class=\"fl-display\">\\mathrm{Kn}_2=\\ell_2/L=10.</span><p><b>(d)</b> The first two cases allow many collisions across a cell, although wall corrections become more visible in the second. Bulk conductivity is roughly density independent there. In the last case particles often cross directly between walls. The heat current then depends on the walls and the number of available carriers, and falls with further evacuation.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Computes initial dimensionless ratio.</li><li><b>Part (b), 3 points:</b> Updates free path and ratio for <i>10<sup>2</sup></i> reduction.</li><li><b>Part (c), 3 points:</b> Updates them for <i>10<sup>5</sup></i> reduction.</li><li><b>Part (d), 3 points:</b> Connects regimes to the validity and failure of density cancellation.</li></ul><p><b>Acceptable alternatives.</b> Regime labels may use continuum, slip, transition, and free-molecular terminology if thresholds are identified as approximate.</p><p><b>Common errors.</b> Forgetting the inverse-density scaling of mean free path, comparing with centimetres without conversion, or extending density cancellation to the final case.</p><p><b>Further check.</b> For a straight path of length <span class=\"fl-inline\">L</span> the probability of no gas collision is <span class=\"fl-inline\">e^{-1/\\mathrm{Kn}}</span>. It is <span class=\"fl-inline\">e^{-100}</span> in the second case but about <span class=\"fl-inline\">0.905</span> in the last.</p>"
 },
 "FRQ-19": {
  "page": 43,
  "why": "<p><b>(a)</b> The field produces drift velocity <span class=\"fl-inline\">\\mu qE</span>. Add the directed number flux to the flux down the concentration gradient,</p><span class=\"fl-display\">J_n=n\\mu qE-D\\frac{dn}{dx}.</span><p><b>(b)</b> Every tracer carries charge <span class=\"fl-inline\">q</span> regardless of how it crossed the plane, so</p><span class=\"fl-display\">j=qJ_n=n\\mu q^2E-qD\\frac{dn}{dx}.</span><p>Only the field term contains the square of the charge.</p><p><b>(c)</b> Heat conduction in the background obeys Fourier's law,</p><span class=\"fl-display\">J_Q=-\\kappa\\,\\frac{dT}{dx}.</span><p>Here <span class=\"fl-inline\">\\kappa</span> is the background thermal conductivity, of order <span class=\"fl-inline\">kn_{\\rm gas}\\ell v/(\\gamma-1)</span> in the dilute bulk model.</p><p><b>(d)</b> Assume local thermal equilibrium, gradients weak over a mean free path, linear response to the field, tracers dilute enough to leave the background unchanged and negligible thermal diffusion of the tracer. The stated rest frame removes the convective flux.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Combines drift and Fick flux with correct signs.</li><li><b>Part (b), 3 points:</b> Converts number flux to charge current and identifies field response.</li><li><b>Part (c), 3 points:</b> States Fourier heat conduction.</li><li><b>Part (d), 3 points:</b> Names five specific linear-response or scale-separation assumptions.</li></ul><p><b>Acceptable alternatives.</b> Vector forms and multi-species sums are acceptable. Cross effects may be mentioned as omissions but should not be inserted without coefficients.</p><p><b>Common errors.</b> Mixing number and charge flux, using electric mobility as force mobility, or superposing laws despite strong gradients or Knudsen failure.</p><p><b>Further check.</b> At zero tracer current, <span class=\"fl-inline\">dn/dx=n\\mu qE/D</span>. A temperature gradient may still sustain a heat flux even with zero tracer flux.</p>"
 },
 "FRQ-20": {
  "page": 44,
  "why": "<p><b>(a)</b> For a constant spatial collision rate, a free path <span class=\"fl-inline\">X</span> has survival law</p><span class=\"fl-display\">P(X&gt;x)=e^{-x/\\ell}.</span><p>The mean is <span class=\"fl-inline\">\\ell</span>, yet a fraction <span class=\"fl-inline\">e^{-1}</span> travel farther than this before their first collision.</p><p><b>(b)</b> A random instant is more likely to land in a long flight. Complete resets at Poisson times give mean age <span class=\"fl-inline\">\\tau</span>, so</p><span class=\"fl-display\">v_d=\\frac{F\\tau}{m}.</span><p>The half factor describes identical flight durations observed at random phases.</p><p><b>(c)</b> The cancellation of density against mean path in <span class=\"fl-inline\">\\kappa\\propto n\\ell</span> assumes <span class=\"fl-inline\">\\ell/L\\ll1</span>. As this ratio approaches or exceeds unity, walls limit the distance over which energy is carried. Further evacuation eventually reduces heat transfer at fixed wall temperatures.</p><p><b>(d)</b> Plot the logarithm of the surviving flight fraction against distance and test for slope <span class=\"fl-inline\">-1/\\ell</span>. Reverse a weak applied force and fit the signed drift slope <span class=\"fl-inline\">\\tau/m</span> using an independently measured collision time. Finally vary gas pressure at fixed wall temperatures and plot heat flux against <span class=\"fl-inline\">\\ell/L</span> to find where the bulk plateau ends.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> States the distributional meaning of mean free path.</li><li><b>Part (b), 3 points:</b> Explains the observation-weighting correction to drift.</li><li><b>Part (c), 3 points:</b> Uses the Knudsen criterion to limit density independence.</li><li><b>Part (d), 3 points:</b> Provides three distinct, measurable tests aligned with the three claims.</li></ul><p><b>Acceptable alternatives.</b> Other experiments are acceptable if one targets each corrected claim separately and includes calibration or uncertainty controls.</p><p><b>Common errors and transfer check.</b> Do not replace one universal claim with another, use means without distributions, or vary pressure without tracking temperature and walls. For transfer, alter one regime assumption and name the observable that would reveal its failure.</p><p><b>Further check.</b> Repeat the pressure scan with twice the wall separation. At the same temperature and cross section, reaching <span class=\"fl-inline\">\\ell/L=1</span> now requires twice the mean free path and therefore half the original pressure.</p>"
 }
});
