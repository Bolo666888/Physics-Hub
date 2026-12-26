Feynman.add('2-08', 'answers', {
 "MCQ-01": {
  "answer": "A",
  "page": 4,
  "why": "<p>Bring each charge in from infinity after the preceding ones are in place. When charge <span class=\"fl-inline\">j</span> arrives it interacts with each charge <span class=\"fl-inline\">i</span> already present. The restriction <span class=\"fl-inline\">i&lt;j</span> records exactly these contributions without any self-interactions.</p>",
  "other": {
   "B": "<p>The terms <span class=\"fl-inline\">U_{12}</span> and <span class=\"fl-inline\">U_{21}</span> represent the same pair. Summing both orders requires a factor of one half.</p>",
   "C": "<p>The restriction <span class=\"fl-inline\">i&lt;j</span> has already removed the repeated order. For just two charges this would give only half their mutual energy.</p>",
   "D": "<p>Consecutive labels need not be neighbors, and electrostatic interactions also include nonconsecutive pairs such as <span class=\"fl-inline\">(1,3)</span>.</p>"
  }
 },
 "MCQ-02": {
  "answer": "C",
  "page": 4,
  "why": "<p>The three unordered pairs are <span class=\"fl-inline\">(1,2)</span>, <span class=\"fl-inline\">(1,3)</span> and <span class=\"fl-inline\">(2,3)</span>. Reversing the order leaves each contribution unchanged. The program generates <span class=\"fl-inline\">3\\times2=6</span> terms, two for each physical interaction.</p><span class=\"fl-display\">U=\\frac12\\sum_{i\\ne j}\\frac{kq_iq_j}{r_{ij}}.</span><p>The factor corrects the two visits per edge even if the three products have different signs.</p>",
  "other": {
   "A": "<p>Three is the number of distinct edges. The program visits each edge in both directions.</p>",
   "B": "<p>The two directions on each edge give equal products and equal distances. They double that edge's energy.</p>",
   "D": "<p>Nine would include the diagonal entries with <span class=\"fl-inline\">i=j</span>, which are excluded and would have zero separation.</p>"
  }
 },
 "MCQ-03": {
  "answer": "D",
  "page": 5,
  "why": "<p>With <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span>, the potential from the first charge at the second is <span class=\"fl-inline\">2kq/r</span>. Multiply by the second charge, including its sign.</p><span class=\"fl-display\">U=(-q)\\frac{2kq}{r}=-\\frac{2kq^2}{r}.</span><p>The result lies below the zero at infinity. Attraction does positive work as the two charges approach.</p>",
  "other": {
   "A": "<p>This uses the magnitudes of both charges. The energy depends on their signed product, which is negative for this pair.</p>",
   "B": "<p>There is only one pair. A second halving would discard the factor of two supplied by the first charge.</p>",
   "C": "<p>Averaging the charges and dropping the minus sign both change the interaction. Multiply the actual charges once.</p>"
  }
 },
 "MCQ-04": {
  "answer": "C",
  "page": 5,
  "why": "<p>For slow separation the work supplied from outside is the increase in potential energy. Going from <span class=\"fl-inline\">-k|q_1q_2|/r</span> to zero therefore costs <span class=\"fl-inline\">k|q_1q_2|/r</span>. Starting twice as close costs twice as much.</p>",
  "other": {
   "A": "<p>The attractive field does negative work during separation. The external agent must supply the opposite work in this slow process.</p>",
   "B": "<p>Work depends on the change from the initial negative energy, even when the chosen endpoint has zero energy.</p>",
   "D": "<p>This gives the magnitude of the force at the initial separation. Integrating the inverse-square force from <span class=\"fl-inline\">r</span> to infinity gives work proportional to <span class=\"fl-inline\">1/r</span>.</p>"
  }
 },
 "MCQ-05": {
  "answer": "D",
  "page": 6,
  "why": "<p>Imagine increasing the final density <span class=\"fl-inline\">\\rho</span> by a common assembly factor from zero to one. At fraction <span class=\"fl-inline\">\\lambda</span> the potential is <span class=\"fl-inline\">\\lambda\\phi</span>. Adding the next increment costs <span class=\"fl-inline\">\\int \\lambda\\phi\\,\\rho\\,dV\\,d\\lambda</span>. Integrating <span class=\"fl-inline\">\\lambda</span> gives one half.</p>",
  "other": {
   "A": "<p>This treats the full final potential as present throughout assembly. The early increments of charge encounter a smaller potential.</p>",
   "B": "<p>The negative sign would give the work by the field for a slow assembly. The question asks for the work supplied to build the distribution.</p>",
   "C": "<p>Three spatial dimensions enter the volume element. The weighting factor comes from integrating the growing potential over the fraction assembled.</p>"
  }
 },
 "MCQ-06": {
  "answer": "B",
  "page": 6,
  "why": "<p>Expand each potential in terms of its source elements. In the first integral each pair contributes <span class=\"fl-inline\">k\\,dq_1\\,dq_2/r_{12}</span>. The second contains the same pair with <span class=\"fl-inline\">1</span> and <span class=\"fl-inline\">2</span> exchanged. Since <span class=\"fl-inline\">r_{12}=r_{21}</span>, the two integrals agree and their half-sum equals either one.</p>",
  "other": {
   "A": "<p>A finite cloud generally samples a varying potential. The equality of the two integrals follows from interchanging the source and observation positions.</p>",
   "C": "<p>Exchanging the elements changes neither their charge product nor the distance. Each pair keeps the same sign.</p>",
   "D": "<p>The two clouds can carry different charges. Each element pair still occurs twice in the sum.</p>"
  }
 },
 "MCQ-07": {
  "answer": "D",
  "page": 7,
  "why": "<p>Build the ball from concentric layers. At radius <span class=\"fl-inline\">r</span> the previously placed charge is <span class=\"fl-inline\">q(r)=Q(r/a)^3</span> and the next layer carries <span class=\"fl-inline\">dq=3Qr^2\\,dr/a^3</span>. The work is</p><span class=\"fl-display\">U=\\int_0^a\\frac{kq(r)}r\\,dq</span><span class=\"fl-display\">=\\frac{3kQ^2}{a^6}\\int_0^a r^4\\,dr=\\frac{3kQ^2}{5a}.</span><p>The <span class=\"fl-inline\">r^4</span> factor comes from the existing charge, the added shell volume and the inverse radius.</p>",
  "other": {
   "A": "<p>This is the energy for a thin shell. A uniform volume distribution has additional field energy inside the ball.</p>",
   "B": "<p>This would multiply all the charge by the final central potential. Charge away from the center samples a smaller potential, and the potential grows during assembly.</p>",
   "C": "<p>This counts only the interior field. The exterior Coulomb field contributes another <span class=\"fl-inline\">kQ^2/(2a)</span>.</p>"
  }
 },
 "MCQ-08": {
  "answer": "A",
  "page": 8,
  "why": "<p>With the total charge held fixed every separation grows in proportion to the radius. Each pair contribution falls inversely with that separation, so <span class=\"fl-inline\">U(2a)/U(a)=1/2</span>. Holding density fixed would change the total charge too.</p>",
  "other": {
   "B": "<p>The force between a given pair falls by four. The interaction energy has one inverse power of separation.</p>",
   "C": "<p>The density falls by eight, but the integration volume grows by eight. The particle separations still enter the potential.</p>",
   "D": "<p>At fixed density the charge would grow by eight, giving a factor <span class=\"fl-inline\">8^2/2</span>. The specified total charge stays fixed.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 8,
  "why": "<p>Outside the two spheres the fields are identical by Gauss’s law. A uniformly charged shell has zero field inside. The solid sphere has a nonzero interior field almost everywhere, so its extra interior field energy is positive.</p>",
  "other": {
   "B": "<p>At any exterior radius both charge distributions give the same radial field <span class=\"fl-inline\">kQ/r^2</span> and the same energy density.</p>",
   "C": "<p>A Gaussian surface entirely inside the shell encloses no charge. Spherical symmetry then requires the interior field to vanish.</p>",
   "D": "<p>Inside the solid sphere, charge occupies a range of potentials. Its surface value alone cannot determine the entire assembly work.</p>"
  }
 },
 "MCQ-10": {
  "answer": "C",
  "page": 9,
  "why": "<p>A shell of radius <span class=\"fl-inline\">a</span> has potential <span class=\"fl-inline\">kQ/a</span> at its surface and energy <span class=\"fl-inline\">kQ^2/(2a)</span>. Dividing the uniform solid sphere’s coefficient <span class=\"fl-inline\">3/5</span> by the shell’s <span class=\"fl-inline\">1/2</span> gives <span class=\"fl-inline\">6/5</span>. The excess is one fifth of the shell energy.</p>",
  "other": {
   "A": "<p>The additional interior energy is one fifth of the shell energy. The ratio of totals must also include the common exterior contribution.</p>",
   "B": "<p>This puts the shell on top of the fraction. The solid sphere's additional interior field makes the requested ratio greater than one.</p>",
   "D": "<p>This is the solid-sphere coefficient in units of <span class=\"fl-inline\">kQ^2/a</span>. The shell energy in those units is <span class=\"fl-inline\">1/2</span>.</p>"
  }
 },
 "MCQ-11": {
  "answer": "D",
  "page": 9,
  "why": "<p>At intermediate charge <span class=\"fl-inline\">q</span> the voltage is <span class=\"fl-inline\">q/C</span>. Moving an additional <span class=\"fl-inline\">dq</span> onto the capacitor requires work <span class=\"fl-inline\">(q/C)\\,dq</span>. Integrating from zero to <span class=\"fl-inline\">Q</span> gives <span class=\"fl-inline\">U=Q^2/(2C)</span>, the area under the voltage-versus-charge line.</p>",
  "other": {
   "A": "<p>Multiplying the whole charge by its final voltage charges even the first increment at the maximum cost.</p>",
   "B": "<p>The voltage averages to half its final value during assembly. The full charge <span class=\"fl-inline\">Q</span> still has to be transferred.</p>",
   "C": "<p>Adding energy for the two plates separately double counts the same transfer of charge between them, and this also uses the final voltage throughout.</p>"
  }
 },
 "MCQ-12": {
  "answer": "B",
  "page": 10,
  "why": "<p>The earliest increments go onto almost uncharged plates and cost little work. The voltage increases linearly from zero to <span class=\"fl-inline\">V=Q/C</span>, so the average voltage during reversible charging is <span class=\"fl-inline\">V/2</span>. Multiplication by <span class=\"fl-inline\">Q</span> gives the stored energy.</p>",
  "other": {
   "A": "<p>The plate voltage is halfway to <span class=\"fl-inline\">V</span> at half the final charge. Taking half of that midpoint value applies the averaging factor twice.</p>",
   "C": "<p>This factor converts a sinusoidal peak to an rms value. Here voltage rises linearly with transferred charge and the mean is arithmetic.</p>",
   "D": "<p>Only the very last increment encounters the full final voltage. Earlier increments require less work per coulomb.</p>"
  }
 },
 "MCQ-13": {
  "answer": "D",
  "page": 10,
  "why": "<p>Use the linear relation <span class=\"fl-inline\">Q=CV</span>. Replacing one factor of <span class=\"fl-inline\">Q</span> in <span class=\"fl-inline\">Q^2/(2C)</span> by <span class=\"fl-inline\">CV</span> gives <span class=\"fl-inline\">QV/2</span>. Replacing the remaining <span class=\"fl-inline\">Q</span> gives <span class=\"fl-inline\">CV^2/2</span>. No physical change has taken place.</p>",
  "other": {
   "A": "<p>These are equal, but all give twice the stored energy because they use the final voltage for the entire charging process.</p>",
   "B": "<p>Replacing <span class=\"fl-inline\">Q</span> by <span class=\"fl-inline\">CV</span> in the middle expression must preserve its factor of one half.</p>",
   "C": "<p>Substituting <span class=\"fl-inline\">V=Q/C</span> into <span class=\"fl-inline\">QV</span> gives <span class=\"fl-inline\">Q^2/C</span>, twice either outside expression.</p>"
  }
 },
 "MCQ-14": {
  "answer": "C",
  "page": 11,
  "why": "<p>For the isolated capacitor, keep <span class=\"fl-inline\">Q</span> in the energy formula. For the connected one, keep <span class=\"fl-inline\">V</span>. The same geometric change then gives</p><span class=\"fl-display\">U_{\\rm iso}'=\\frac{Q^2}{2(2C)}=\\frac U2,</span><span class=\"fl-display\">U_{\\rm fed}'=\\frac12(2C)V^2=2U.</span><p>The connected capacitor draws extra charge from the source. Include the source work as well as the field energy when calculating the mechanical work.</p>",
  "other": {
   "A": "<p>Only the connected capacitor retains its original voltage. The isolated one loses half its voltage at fixed charge.</p>",
   "B": "<p>The connected device receives enough additional charge to hold its voltage fixed. Its field energy increases as the capacitance grows.</p>",
   "D": "<p>These changes have the constraints reversed. At fixed charge the energy is inversely proportional to <span class=\"fl-inline\">C</span>, while at fixed voltage it is proportional to <span class=\"fl-inline\">C</span>.</p>"
  }
 },
 "MCQ-15": {
  "answer": "A",
  "page": 12,
  "why": "<p>Let <span class=\"fl-inline\">x</span> increase in the chosen positive direction. With no charge supplied from outside, electric work <span class=\"fl-inline\">F_x\\,dx</span> comes out of stored energy. Therefore <span class=\"fl-inline\">F_x=-(\\partial U/\\partial x)_Q</span>. The sign follows from energy balance.</p>",
  "other": {
   "B": "<p>This is the force an external agent would apply to hold the system in quasistatic balance against the electric force.</p>",
   "C": "<p>A derivative with respect to charge gives a potential difference in volts. A force requires a derivative with respect to length.</p>",
   "D": "<p>Keeping the voltage fixed generally requires charge transfer. The isolated system follows a different change in energy with displacement.</p>"
  }
 },
 "MCQ-16": {
  "answer": "A",
  "page": 12,
  "why": "<p>The capacitance is <span class=\"fl-inline\">C=\\epsilon_0 A/x</span>. At fixed charge the energy increases linearly with <span class=\"fl-inline\">x</span>. Differentiate while holding <span class=\"fl-inline\">Q</span> constant.</p><span class=\"fl-display\">U=\\frac{Q^2x}{2\\epsilon_0 A},\\qquad</span><span class=\"fl-display\">F_x=-\\left(\\frac{\\partial U}{\\partial x}\\right)_Q=-\\frac{Q^2}{2\\epsilon_0 A}.</span><p>The negative sign means attraction. In this approximation the magnitude is independent of the gap.</p>",
  "other": {
   "B": "<p>The stored energy increases with separation at fixed charge. The electric force opposes that increase and closes the gap.</p>",
   "C": "<p>This multiplies the charge by the entire gap field. Each plate feels only the field due to the opposite plate.</p>",
   "D": "<p>The energy density is fixed but the volume <span class=\"fl-inline\">Ax</span> increases. Differentiating the total energy gives a finite force.</p>"
  }
 },
 "MCQ-17": {
  "answer": "A",
  "page": 13,
  "why": "<p>Since <span class=\"fl-inline\">Q=CV</span>, an increase <span class=\"fl-inline\">dC</span> at fixed voltage requires a charge transfer <span class=\"fl-inline\">dQ=V\\,dC</span>. The battery supplies <span class=\"fl-inline\">V\\,dQ=V^2\\,dC</span>, while the increase in field energy is only <span class=\"fl-inline\">V^2\\,dC/2</span>.</p>",
  "other": {
   "B": "<p>This is the increase of stored field energy. The source must also supply the energy released as mechanical work.</p>",
   "C": "<p>A fixed voltage can still drive a charge increment <span class=\"fl-inline\">dQ=V\\,dC</span>. The source work depends on <span class=\"fl-inline\">dQ</span>.</p>",
   "D": "<p>This is the battery's own energy change. Its work delivered to the rest of the system is positive.</p>"
  }
 },
 "MCQ-18": {
  "answer": "C",
  "page": 13,
  "why": "<p>At fixed voltage the source delivers <span class=\"fl-inline\">W_{\\rm src}=V\\Delta Q=V^2\\Delta C</span>. The field stores only <span class=\"fl-inline\">\\Delta U=V^2\\Delta C/2</span>, or <span class=\"fl-inline\">6\\,\\mathrm{mJ}</span>. With no losses the difference is</p><span class=\"fl-display\">W_{\\rm electric}=W_{\\rm src}-\\Delta U=+6\\,\\mathrm{mJ}.</span><p>Because the electric force does positive work as the gap closes, the plates attract.</p>",
  "other": {
   "A": "<p>The plates move in the direction of attraction. A restraining external force, if present, would do negative work.</p>",
   "B": "<p>A fixed voltage does not fix the stored energy. The battery supplies twice the increase in that energy, leaving work for the moving plates.</p>",
   "D": "<p>Assigning all the battery work to motion neglects the additional field energy in the capacitor.</p>"
  }
 },
 "MCQ-19": {
  "answer": "C",
  "page": 14,
  "why": "<p>Write the <b>signed</b> exterior component as <span class=\"fl-inline\">E_n</span>, with magnitude <span class=\"fl-inline\">E=|E_n|</span>. The interior field of the conductor vanishes. The surface charge density is <span class=\"fl-inline\">\\sigma=\\epsilon_0 E_n</span>, and the field acting on the layer is the average of the two limiting fields, <span class=\"fl-inline\">E_n/2</span>. This average removes the layer's own sheet field.</p><span class=\"fl-display\">p=\\sigma\\frac{E_n}{2}=\\frac{\\epsilon_0 E_n^2}{2}=\\frac{\\epsilon_0 E^2}{2}.</span><p>For negative surface charge the acting field points inward and the force on the charge points outward. Both polarities therefore produce outward pressure.</p>",
  "other": {
   "A": "<p>Multiplying <span class=\"fl-inline\">|\\sigma|</span> by the full exterior field includes the surface element's own field. Use the average field across the surface.</p>",
   "B": "<p>The force uses <span class=\"fl-inline\">E/2</span> but the surface charge magnitude is <span class=\"fl-inline\">\\epsilon_0 E</span>. Halving both factors undercounts the pressure.</p>",
   "D": "<p>The expression with permittivity in the denominator is <span class=\"fl-inline\">\\sigma^2/(2\\epsilon_0)</span>. Replacing <span class=\"fl-inline\">\\sigma</span> by <span class=\"fl-inline\">\\epsilon_0 E</span> restores one factor of permittivity in the numerator.</p>"
  }
 },
 "MCQ-20": {
  "answer": "A",
  "page": 14,
  "why": "<p>Moving a large plate by a small distance sweeps out a volume equal to area times displacement. At fixed charge the field stays constant. The energy change per swept volume is <span class=\"fl-inline\">\\epsilon_0 E^2/2</span>, just the force per area in magnitude.</p>",
  "other": {
   "B": "<p>The field density already includes the factor of one half. The work to add a slice of gap creates only that slice's energy.</p>",
   "C": "<p>There is one change in gap volume. Dividing the stored energy change between the two plates once more introduces a spurious half.</p>",
   "D": "<p>The density stays fixed as the gap widens, but more volume contains that density. Work is required to create the extra volume.</p>"
  }
 },
 "MCQ-21": {
  "answer": "C",
  "page": 15,
  "why": "<p>In an alternating lattice each ion is surrounded first by neighbors of the opposite sign. Further shells can add repulsion. Summing the signed interactions in neutral groups gives a negative total for a bound ionic lattice relative to free ions at infinity.</p>",
  "other": {
   "A": "<p>Net charge sums individual charges. Interaction energy sums products weighted by inverse separation, so neutrality need not cancel it.</p>",
   "B": "<p>Opposite charges contribute negative pair energies. In the alternating lattice they are the closest neighbors.</p>",
   "D": "<p>More distant shells contribute alternating signs. They change the magnitude even when they leave the leading sign unchanged.</p>"
  }
 },
 "MCQ-22": {
  "answer": "B",
  "page": 16,
  "why": "<p>Add the two contributions in the bound configuration before taking the difference between endpoints.</p><span class=\"fl-display\">U_{\\rm bound}=(-7.0+1.5)\\,\\mathrm{eV}=-5.5\\,\\mathrm{eV}.</span><p>The separated state has energy zero. With no kinetic or other energy changes the required work is <span class=\"fl-inline\">0-U_{\\rm bound}=+5.5\\,\\mathrm{eV}</span> per ion pair. The attraction alone would overstate the binding.</p>",
  "other": {
   "A": "<p>This is the energy change on assembling the crystal from free ions. Dissociation reverses the change.</p>",
   "C": "<p>This includes only the Coulomb attraction. Releasing the short-range repulsion supplies part of the work.</p>",
   "D": "<p>The repulsive energy raises the bound state's energy toward zero. It reduces the work required to reach zero.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 16,
  "why": "<p>Factor out the energy scale <span class=\"fl-inline\">q^2/(4\\pi\\epsilon_0 a)</span>, where <span class=\"fl-inline\">a</span> is the nearest-neighbor spacing. Each remaining contribution depends on the sign, number of ions and distance in units of <span class=\"fl-inline\">a</span>. Their signed sum determines the Madelung constant.</p>",
  "other": {
   "A": "<p>The common factor <span class=\"fl-inline\">q^2</span> has been removed from the sum. Changing its magnitude rescales the energy.</p>",
   "C": "<p>Ions beyond the nearest shell still interact. Their distances and signs affect the dimensionless sum.</p>",
   "D": "<p>Short-range repulsion affects the equilibrium spacing. The Madelung sum counts the Coulomb terms for the given geometry.</p>"
  }
 },
 "MCQ-24": {
  "answer": "C",
  "page": 17,
  "why": "<p>Uniform expansion multiplies all distances and <span class=\"fl-inline\">a</span> by the same factor, leaving each ratio unchanged. Changing the crystal structure can change both the coordination number and the distance ratios, so the dimensionless constant can change.</p>",
  "other": {
   "A": "<p>Each ratio <span class=\"fl-inline\">r_{ij}/a</span> remains the same under a uniform dilation. The dimensional energy scale changes.</p>",
   "B": "<p>The energy grows by four and so does the factor <span class=\"fl-inline\">kq^2/a</span> extracted from it.</p>",
   "D": "<p>Every charge product is unchanged by reversing both factors. The relative signs in the sum survive.</p>"
  }
 },
 "MCQ-25": {
  "answer": "B",
  "page": 17,
  "why": "<p>A purely attractive term <span class=\"fl-inline\">-A/a</span> decreases without bound as the spacing <span class=\"fl-inline\">a</span> shrinks. A repulsive term growing faster at small <span class=\"fl-inline\">a</span>, for example <span class=\"fl-inline\">B/a^n</span> with <span class=\"fl-inline\">B&gt;0</span> and <span class=\"fl-inline\">n&gt;1</span>, can turn the curve upward and produce a finite minimum.</p>",
  "other": {
   "A": "<p>An additive constant moves the entire curve up without changing its slope or force.</p>",
   "C": "<p>This makes the short-range attraction still stronger, driving the energy down as the spacing shrinks.</p>",
   "D": "<p>The sum is <span class=\"fl-inline\">(B-A)/a</span>. It is monotonic unless <span class=\"fl-inline\">A=B</span>, when it is flat with no restoring force.</p>"
  }
 },
 "MCQ-26": {
  "answer": "D",
  "page": 18,
  "why": "<p>The force is <span class=\"fl-inline\">-U'(a)</span>, so set the derivative to zero.</p><span class=\"fl-display\">U'(a)=\\frac A{a^2}-\\frac{nB}{a^{n+1}}=0.</span><p>Multiplying by <span class=\"fl-inline\">a^{n+1}</span> gives <span class=\"fl-inline\">Aa_0^{n-1}=nB</span>. Insert this relation into the second derivative.</p><span class=\"fl-display\">U''(a_0)=\\frac{(n-1)A}{a_0^3}&gt;0.</span><p>A small compression produces an outward force and a small expansion produces an inward one.</p>",
  "other": {
   "A": "<p>This locates a zero of the energy, where attraction and repulsion have equal energy magnitudes. Their derivatives differ by the exponent factor.</p>",
   "B": "<p>Differentiating the repulsive term multiplies its magnitude by <span class=\"fl-inline\">n/a</span>. Moving the factor into the denominator inverts its effect.</p>",
   "C": "<p>The two terms of the derivative have opposite signs, so their positive magnitudes must agree at the stationary point.</p>"
  }
 },
 "MCQ-27": {
  "answer": "D",
  "page": 19,
  "why": "<p>Mirror nuclei exchange proton and neutron numbers while keeping the total nucleon count fixed. Closely matching excitation patterns imply that much of the internal interaction changes little under that exchange. A different proton count still changes the electrostatic repulsion.</p>",
  "other": {
   "A": "<p>Excitation energies subtract the ground-state energy. Matching differences leave the absolute baseline undetermined.</p>",
   "B": "<p>Swapping proton and neutron counts generally changes the number of charged pairs even at equal mass number.</p>",
   "C": "<p>A pattern that survives changing the number of proton pairs points toward an important contribution insensitive to that change.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 19,
  "why": "<p>Align corresponding levels and compare their spacings separately from the displacement of the whole pattern. Correcting the absolute mass difference for the proton-neutron rest-mass change lets the remaining offset probe Coulomb energy, subject to smaller nuclear corrections.</p>",
  "other": {
   "A": "<p>Subtracting each ground-state energy has already removed any common displacement of all the levels in that nucleus.</p>",
   "C": "<p>Exchanging protons and neutrons changes the free constituent rest energies. Smaller differences in nuclear interactions can remain too.</p>",
   "D": "<p>Averaging can describe the common spacing scale but removes the information needed to measure an offset between the patterns.</p>"
  }
 },
 "MCQ-29": {
  "answer": "D",
  "page": 20,
  "why": "<p>Each of <span class=\"fl-inline\">Z</span> protons can be paired with <span class=\"fl-inline\">Z-1</span> others. The interaction is symmetric under interchange, so divide the ordered count by two.</p><span class=\"fl-display\">N_{\\rm pairs}=\\frac{Z(Z-1)}2=\\frac{6(5)}2=15.</span><p>Equivalently, the successive protons add <span class=\"fl-inline\">0+1+2+3+4+5</span> new interactions. If the average inverse separation is held fixed, the mutual energy scales with <span class=\"fl-inline\">Z(Z-1)</span>.</p>",
  "other": {
   "A": "<p>The product <span class=\"fl-inline\">6\\times6</span> includes six self-pairs and both orderings of each physical pair.</p>",
   "B": "<p>Choosing six first protons and five partners counts the pair <span class=\"fl-inline\">(1,2)</span> again as <span class=\"fl-inline\">(2,1)</span>.</p>",
   "C": "<p>Counting the upper triangle including its diagonal adds six self-terms to the actual fifteen pairs.</p>"
  }
 },
 "MCQ-30": {
  "answer": "C",
  "page": 20,
  "why": "<p>Test <span class=\"fl-inline\">Z=1</span>. There are no other protons to repel the single proton, so the mutual contribution must vanish. The factor <span class=\"fl-inline\">Z(Z-1)</span> passes this test and approaches <span class=\"fl-inline\">Z^2</span> in relative accuracy for large <span class=\"fl-inline\">Z</span>.</p>",
  "other": {
   "A": "<p>Rest masses enter the mass balance. The change from <span class=\"fl-inline\">Z</span> to <span class=\"fl-inline\">Z-1</span> in the partner count is independent of both masses.</p>",
   "B": "<p>The nuclear size depends on total nucleon count. Excluding one like label from a pair sum changes no radius.</p>",
   "D": "<p>Removing the second ordering introduces a factor of one half. Subtracting <span class=\"fl-inline\">Z</span> from <span class=\"fl-inline\">Z^2</span> removes the diagonal entries.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 21,
  "why": "<p>At approximately constant nucleon number density <span class=\"fl-inline\">n</span>, the mass number <span class=\"fl-inline\">A</span> is proportional to volume. For a nearly spherical nucleus <span class=\"fl-inline\">A=n(4\\pi R^3/3)</span>. Solving gives <span class=\"fl-inline\">R=(3A/4\\pi n)^{1/3}</span>.</p>",
  "other": {
   "A": "<p>A radius proportional to <span class=\"fl-inline\">A</span> would make volume grow as <span class=\"fl-inline\">A^3</span> and number density fall as <span class=\"fl-inline\">A^{-2}</span>.</p>",
   "C": "<p>This holds the number per surface area fixed. The model fixes the number per volume.</p>",
   "D": "<p>This would shrink the volume as nucleons are added, raising the density instead of preserving it.</p>"
  }
 },
 "MCQ-32": {
  "answer": "A",
  "page": 22,
  "why": "<p>At equal number density, volume is proportional to mass number. Divide the two spherical volume equations to cancel the common factors.</p><span class=\"fl-display\">\\left(\\frac{R_2}{R_1}\\right)^3=\\frac{128}{16}=8.</span><p>The radius doubles, so <span class=\"fl-inline\">R_2=2(3.0\\,\\mathrm{fm})=6.0\\,\\mathrm{fm}</span>. Cubing the radius ratio recovers the required volume ratio.</p>",
  "other": {
   "B": "<p>The factor of eight applies to the volume. Multiplying the radius by eight would multiply the volume by <span class=\"fl-inline\">512</span>.</p>",
   "C": "<p>This uses the square root of the number ratio and would keep the number per surface area fixed.</p>",
   "D": "<p>This halves the radius and reduces the volume to one eighth, whereas the second nucleus needs eight times the volume.</p>"
  }
 },
 "MCQ-33": {
  "answer": "A",
  "page": 22,
  "why": "<p>Grow the entire charge distribution by a parameter <span class=\"fl-inline\">\\lambda</span> running from zero to one. At each step the potential is <span class=\"fl-inline\">\\lambda\\phi</span> and the added density is <span class=\"fl-inline\">\\rho\\,d\\lambda</span>. Hence</p><span class=\"fl-display\">U=\\left(\\int_0^1\\lambda\\,d\\lambda\\right)\\int\\rho\\phi\\,dV</span><span class=\"fl-display\">=\\tfrac12(18\\,\\mathrm{mJ})=9\\,\\mathrm{mJ}.</span>",
  "other": {
   "B": "<p>The final potential would apply throughout if it were maintained by fixed external sources. Here it grows with the distribution being assembled.</p>",
   "C": "<p>The integral already contains both orderings of each interaction. Doubling it moves still farther from the single-count energy.</p>",
   "D": "<p>This would reverse the sign of the supplied work. The field formed from zero has positive total energy here.</p>"
  }
 },
 "MCQ-34": {
  "answer": "D",
  "page": 23,
  "why": "<p>Divide the charged matter into small elements <span class=\"fl-inline\">dq=\\rho\\,dV</span>. Add <span class=\"fl-inline\">\\phi\\,dq/2</span> over them to recover the total. This way of computing the total uses only the values of the potential at sources, even when a field extends far beyond them.</p>",
  "other": {
   "A": "<p>The full product treats every increment as if the final source were already present. The self-generated potential rises from zero.</p>",
   "B": "<p>Opposite charges can supply negative local contributions to this sum. Taking absolute values loses the signed cross terms.</p>",
   "C": "<p>This pairs each potential with every cell charge. A neutral capacitor would incorrectly give zero even with a field in its gap.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 23,
  "why": "<p>Substitute <span class=\"fl-inline\">\\rho=\\epsilon_0\\nabla\\cdot\\mathbf E</span> into the energy integral and integrate by parts. For isolated sources the distant boundary term vanishes. Since <span class=\"fl-inline\">\\nabla\\phi=-\\mathbf E</span>, the volume term becomes <span class=\"fl-inline\">(\\epsilon_0/2)\\int |\\mathbf E|^2\\,dV</span>.</p>",
  "other": {
   "B": "<p>Integration by parts contributes a minus sign, but <span class=\"fl-inline\">\\nabla\\phi=-\\mathbf E</span> supplies a second minus sign.</p>",
   "C": "<p>Replacing the charge density by the field divergence does not remove the factor of one half from the assembly integral.</p>",
   "D": "<p>The reciprocal permittivity belongs with <span class=\"fl-inline\">|\\mathbf D|^2</span>. With the electric field, Gauss's law gives <span class=\"fl-inline\">\\rho=\\epsilon_0\\nabla\\cdot\\mathbf E</span>.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 24,
  "why": "<p>Between the plates of a vacuum capacitor the charge density is zero but the electric field is finite. Integrating <span class=\"fl-inline\">\\epsilon_0 E^2/2</span> over the gap volume <span class=\"fl-inline\">Ad</span> gives <span class=\"fl-inline\">CV^2/2</span> when <span class=\"fl-inline\">E=V/d</span> and <span class=\"fl-inline\">C=\\epsilon_0 A/d</span>.</p>",
  "other": {
   "A": "<p>A region can have nonzero <span class=\"fl-inline\">\\mathbf E</span> even if its divergence vanishes. The gap has the field <span class=\"fl-inline\">V/d</span>.</p>",
   "C": "<p>The gap volume multiplies the density <span class=\"fl-inline\">\\epsilon_0 E^2/2</span>. Omitting its half doubles the result.</p>",
   "D": "<p>This is the energy per volume. Multiply by <span class=\"fl-inline\">Ad</span> to get the energy throughout the gap.</p>"
  }
 },
 "MCQ-37": {
  "answer": "A",
  "page": 24,
  "why": "<p>The product rule gives <span class=\"fl-inline\">\\phi\\nabla\\cdot\\mathbf E=\\nabla\\cdot(\\phi\\mathbf E)+E^2</span>. The divergence theorem turns the first term into a surface integral of <span class=\"fl-inline\">\\phi\\mathbf E\\cdot d\\mathbf A</span>. Its value depends on the boundary.</p>",
  "other": {
   "B": "<p>This sign would give the reversed difference <span class=\"fl-inline\">U_E-U_\\rho</span> with the same outward normal.</p>",
   "C": "<p>A closed surface can have nonzero electric flux and nonzero potential. Closure alone does not eliminate their surface integral.</p>",
   "D": "<p>The divergence theorem preserves the prefactor <span class=\"fl-inline\">\\epsilon_0/2</span> already multiplying the volume integral.</p>"
  }
 },
 "MCQ-38": {
  "answer": "A",
  "page": 25,
  "why": "<p>For a localized source at large radius <span class=\"fl-inline\">R</span>, <span class=\"fl-inline\">\\phi</span> falls at least as <span class=\"fl-inline\">1/R</span> and <span class=\"fl-inline\">E</span> at least as <span class=\"fl-inline\">1/R^2</span> when the potential vanishes at infinity. The surface area grows as <span class=\"fl-inline\">R^2</span>, so the integral falls at least as <span class=\"fl-inline\">1/R</span>.</p>",
  "other": {
   "B": "<p>This is the falloff of the integrand before including the sphere's growing area.</p>",
   "C": "<p>The electric flux alone is constant, but the surface integral also contains the decreasing potential.</p>",
   "D": "<p>That is the leading electric field. The potential contributes another inverse power and the area contributes two positive powers.</p>"
  }
 },
 "MCQ-39": {
  "answer": "C",
  "page": 26,
  "why": "<p>A density assigns an energy to any chosen region by integration. In a changing electromagnetic field one can then compare the local change with energy crossing the surface and with work done on matter inside.</p>",
  "other": {
   "A": "<p>A neutral box can gain or lose electromagnetic energy through its surface or through work on its charges.</p>",
   "B": "<p>Electric flux counts enclosed charge through Gauss's law. The energy flux also depends on the magnetic field.</p>",
   "D": "<p>Stored energy is measured in joules. A local rate balance also needs energy crossing the boundary and work per second.</p>"
  }
 },
 "MCQ-40": {
  "answer": "D",
  "page": 26,
  "why": "<p>In vacuum with no current, the material work term vanishes. The increase in electromagnetic energy is the negative of the net outward transfer.</p><span class=\"fl-display\">\\Delta U=-(2-7)\\,\\mathrm{mJ}=5\\,\\mathrm{mJ}.</span><p>The pulse temporarily stores energy in the electric and magnetic fields in the box. When the remaining pulse exits, that contribution leaves with it.</p>",
  "other": {
   "A": "<p>Zero current removes the work term. It still allows unequal incoming and outgoing energy at the boundary.</p>",
   "B": "<p>Energy crossing the exit face reduces the amount stored inside. Adding magnitudes counts both directions as inward.</p>",
   "C": "<p>The net outward transfer is negative, so the stored energy rises by the opposite amount.</p>"
  }
 },
 "MCQ-41": {
  "answer": "C",
  "page": 27,
  "why": "<p>For a point charge the field strength scales as <span class=\"fl-inline\">r^{-2}</span>, so its square scales as <span class=\"fl-inline\">r^{-4}</span>. A spherical shell has volume <span class=\"fl-inline\">4\\pi r^2dr</span>. Its energy therefore scales as <span class=\"fl-inline\">dr/r^2</span>, which is nonintegrable at zero.</p>",
  "other": {
   "A": "<p>At large radius the field falls fast enough that the energy outside a large sphere decreases as <span class=\"fl-inline\">1/r</span>.</p>",
   "B": "<p>The growth of spherical area leaves a radial integrand proportional to <span class=\"fl-inline\">r^{-2}</span>. Its integral converges at infinity.</p>",
   "D": "<p>The energy density contains the squared magnitude. Contributions in opposite directions add when the sphere is integrated.</p>"
  }
 },
 "MCQ-42": {
  "answer": "B",
  "page": 27,
  "why": "<p>The energy density scales as <span class=\"fl-inline\">E^2\\propto r^{-4}</span>. The layer has volume <span class=\"fl-inline\">4\\pi r^2\\,dr</span>. Their product scales as <span class=\"fl-inline\">dr/r^2</span>. With inner and outer radii <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">R</span>, the radial integral is</p><span class=\"fl-display\">\\int_a^R\\frac{dr}{r^2}=\\frac1a-\\frac1R.</span><p>The outer contribution vanishes as <span class=\"fl-inline\">R</span> grows. The inner term is unbounded as <span class=\"fl-inline\">a</span> shrinks.</p>",
  "other": {
   "A": "<p>This includes the squared local field but leaves out the area of the layer.</p>",
   "C": "<p>A factor proportional to <span class=\"fl-inline\">r</span> would correspond to a cylindrical area per fixed length. A spherical layer has area proportional to <span class=\"fl-inline\">r^2</span>.</p>",
   "D": "<p>Multiplying the first power of the field by area removes the radial dependence. For energy one must square the field first.</p>"
  }
 },
 "MCQ-43": {
  "answer": "B",
  "page": 28,
  "why": "<p>Outside radius <span class=\"fl-inline\">r_c</span>, multiply the Coulomb field squared by <span class=\"fl-inline\">\\epsilon_0/2</span> and by shell volume <span class=\"fl-inline\">4\\pi r^2dr</span>. Integrating to infinity gives <span class=\"fl-inline\">U_{\\rm out}=q^2/(8\\pi\\epsilon_0 r_c)</span>. The inner limit sets the scale.</p>",
  "other": {
   "A": "<p>This is the full charge times the potential at the cutoff. The field-energy density includes a factor of one half.</p>",
   "C": "<p>This expression would include the interior energy of a uniformly charged ball in addition to the exterior contribution.</p>",
   "D": "<p>This is the energy inside a uniformly charged ball of the given radius. Only the exterior region is requested.</p>"
  }
 },
 "MCQ-44": {
  "answer": "B",
  "page": 28,
  "why": "<p>Compare the same charge at cutoff radii <span class=\"fl-inline\">r_c</span> and <span class=\"fl-inline\">r_c/2</span>. The newly included interval contributes as much energy as the original exterior, since <span class=\"fl-inline\">1/(r_c/2)-1/r_c=1/r_c</span>. The total doubles.</p>",
  "other": {
   "A": "<p>The radial width has halved relative to the old cutoff, but the energy per unit radius increases sharply nearer the charge.</p>",
   "C": "<p>This is the new total including the original exterior. Subtract the original <span class=\"fl-inline\">U</span> to isolate the added layer.</p>",
   "D": "<p>The field at the inner edge grows by four, but the energy requires a radial integral over the full layer.</p>"
  }
 },
 "MCQ-45": {
  "answer": "D",
  "page": 29,
  "why": "<p>A uniform solid sphere has enclosed charge proportional to <span class=\"fl-inline\">r^3</span> near its center. Its interior field is proportional to <span class=\"fl-inline\">r</span>, so the energy of a small shell scales as <span class=\"fl-inline\">r^4dr</span>. The lower limit is now harmless.</p>",
  "other": {
   "A": "<p>A constant nonzero enclosed charge at arbitrarily small radius is precisely what produces the point-charge divergence.</p>",
   "B": "<p>A Gaussian sphere inside the solid ball encloses some charge at each nonzero radius. The field vanishes only at the center.</p>",
   "C": "<p>The vacuum expression <span class=\"fl-inline\">\\epsilon_0 E^2/2</span> is nonnegative. Convergence follows from the behavior of <span class=\"fl-inline\">E</span> near zero.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 30,
  "why": "<p>A thin shell and a uniform solid sphere with equal charge and radius have identical exterior fields. The shell has no interior field, while the solid sphere does. Their energy coefficients in units of <span class=\"fl-inline\">kQ^2/a</span> are <span class=\"fl-inline\">1/2</span> and <span class=\"fl-inline\">3/5</span> respectively.</p>",
  "other": {
   "B": "<p>The external contribution is common, but the solid sphere stores additional energy in the interior.</p>",
   "C": "<p>At a finite shell radius the field jumps between finite one-sided values. Its square is integrable across that jump.</p>",
   "D": "<p>Both models have a positive exterior contribution proportional to <span class=\"fl-inline\">1/a</span> for fixed nonzero charge. Neither remains finite in the point limit.</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 30,
  "why": "<p>Potential is energy per unit charge. A volt is a joule per coulomb, so a charge times a potential difference is an energy. A factor such as the one half for charging a capacitor changes the amount without changing the units.</p>",
  "other": {
   "A": "<p>Amperes times volts give watts. Multiplying by an elapsed time would convert steady power into energy.</p>",
   "C": "<p>The product <span class=\"fl-inline\">qE</span> is a force in newtons. Work also requires a displacement along the force.</p>",
   "D": "<p>The product <span class=\"fl-inline\">CV</span> is a charge. Multiplying by a further voltage supplies energy units.</p>"
  }
 },
 "MCQ-48": {
  "answer": "D",
  "page": 31,
  "why": "<p>Permittivity in SI has units of farads per meter. Multiplying by squared field in volts squared per meter squared gives <span class=\"fl-inline\">\\mathrm{F\\,V^2/m^3}=\\mathrm{J/m^3}</span>. Integrating the energy density over a volume then gives joules.</p>",
  "other": {
   "A": "<p>Energy per charge is potential, with volt units. The permittivity times field squared still contains an inverse volume.</p>",
   "B": "<p>To get energy per area from a volume density one must integrate through a length.</p>",
   "C": "<p>An energy loss or gain per second would include an additional inverse time. The given combination contains no such rate factor.</p>"
  }
 },
 "MCQ-49": {
  "answer": "C",
  "page": 31,
  "why": "<p>Moving capacitor plates can change both field energy and mechanical energy. If a voltage source stays connected, charge also crosses the terminals. Naming the system decides which changes are internal and which must be counted as work crossing its boundary.</p>",
  "other": {
   "A": "<p>Charge may flow through a fixed voltage. That transfers energy <span class=\"fl-inline\">V\\,dQ</span> across the terminals.</p>",
   "B": "<p>One geometric variable suffices to describe the motion, but changing it can also draw current from the supply.</p>",
   "D": "<p>A support or load can extract work even if the plate has no net kinetic-energy change.</p>"
  }
 },
 "MCQ-50": {
  "answer": "B",
  "page": 32,
  "why": "<p>With only the capacitor inside, <span class=\"fl-inline\">\\Delta U_{\\rm field}=B-W</span>. Including the battery adds <span class=\"fl-inline\">\\Delta U_{\\rm batt}=-B</span>. Therefore</p><span class=\"fl-display\">\\Delta U_{\\rm total}=(B-W)-B=-W.</span><p>Changing the boundary moves the electrical transfer inside the system. The same amount of mechanical work still reaches the external support.</p>",
  "other": {
   "A": "<p>This is the change in field energy alone when the battery supplies <span class=\"fl-inline\">B</span>. The battery's decrease is also internal to the chosen system.</p>",
   "C": "<p>This counts the battery loss as a second outward transfer. Its energy first goes to the capacitor within the system.</p>",
   "D": "<p>Electrical exchange is internal, but the support is outside and receives positive work from the system.</p>"
  }
 },
 "FRQ-01": {
  "page": 33,
  "why": "<p><b>(a)</b> Take the mutual energy to be zero when the charges are infinitely far apart. For finite separations <span class=\"fl-inline\">r_{ij}</span>, each unordered pair contributes once, with <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span>.</p><span class=\"fl-display\">U=\\sum_{i&lt;j}\\frac{kq_iq_j}{r_{ij}}.</span><p><b>(b)</b> For three arbitrary signed charges the complete expression is</p><span class=\"fl-display\">U=k\\left(\\frac{q_1q_2}{r_{12}}+\\frac{q_1q_3}{r_{13}}+\\frac{q_2q_3}{r_{23}}\\right).</span><p><b>(c)</b> Bringing in particle 1 costs nothing. Particle 2 costs the first term. Particle 3 costs the remaining two because it sees both earlier charges. Starting with particle 3 and then 2 gives the last term first, followed by the same other two. Every order therefore gives the same sum.</p><p><b>(d)</b> The energy required to assemble each particle itself is excluded. A term with <span class=\"fl-inline\">i=j</span> would divide by zero for an ideal point. A finite charge profile would permit a separate self-energy calculation.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Infinite-separation reference, Coulomb factor and unordered sum.</li><li><b>(b)</b> Three terms, matching separations and signed products.</li><li><b>(c)</b> Two orders, intermediate work and equal totals.</li><li><b>(d)</b> Excluded diagonal, point singularity and finite-profile alternative.</li></ul><p><b>Check your reasoning.</b> Three charges have three pairs. Six terms need an extra factor of one half.</p><p><b>Alternative approach.</b> Use <span class=\"fl-inline\">\\tfrac12\\sum_iq_i\\phi_{\\rm others}(\\mathbf r_i)</span>, excluding the potential of charge <span class=\"fl-inline\">i</span> at its own location. Each unordered pair then contributes two equal halves. At equal separations <span class=\"fl-inline\">a</span>, charges <span class=\"fl-inline\">q,q,-q</span> give the check <span class=\"fl-inline\">U=-kq^2/a</span>.</p>"
 },
 "FRQ-02": {
  "page": 33,
  "why": "<p><b>(a)</b> At an intermediate stage let the density be <span class=\"fl-inline\">\\lambda\\rho</span> with <span class=\"fl-inline\">0\\le\\lambda\\le1</span>. Linearity makes the potential <span class=\"fl-inline\">\\lambda\\phi</span>. Adding <span class=\"fl-inline\">\\rho\\,d\\lambda</span> in every volume element requires work</p><span class=\"fl-display\">dU=\\lambda\\,d\\lambda\\int \\rho\\phi\\,dV.</span><p>Since <span class=\"fl-inline\">\\int_0^1\\lambda\\,d\\lambda=1/2</span>, the total has the factor one half. Equivalently a sum of potential times charge counts every interaction from both ends.</p><p><b>(b)</b> Put <span class=\"fl-inline\">\\rho=\\rho_1+\\rho_2</span> and <span class=\"fl-inline\">\\phi=\\phi_1+\\phi_2</span>. The two cross integrals are equal by symmetry of the Coulomb interaction. Their halves add to one full mutual term.</p><span class=\"fl-display\">U=U_1+U_2+\\int\\rho_1\\phi_2\\,dV.</span><p>Moving two rigid clouds changes only the mutual term.</p><p><b>(c)</b> Replacing <span class=\"fl-inline\">\\phi</span> by <span class=\"fl-inline\">\\phi+C</span> adds <span class=\"fl-inline\">(C/2)\\int\\rho\\,dV</span>. This vanishes for zero total charge.</p><p><b>(d)</b> Shrinking a charged cloud at fixed charge can make its self-energy grow without limit even when the two centers remain well separated.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Assembly parameter, linear potential growth and integral giving one half.</li><li><b>(b)</b> Two self-energies, two equal cross integrals and one mutual term.</li><li><b>(c)</b> Constant shift, total charge factor and neutral limit.</li><li><b>(d)</b> Shrinking support, fixed charge and diverging self-energy.</li></ul><p><b>Check your reasoning.</b> A pair of clouds with opposite total charges can have a nonzero mutual energy even when the combination is neutral.</p><p><b>Alternative approach.</b> Write the Coulomb double integral and exchange the source and observation coordinates. The two integration orders give equal mutual terms. For a neutral pair translated rigidly together the internal separations stay fixed, so neither self term nor the mutual term changes.</p>"
 },
 "FRQ-03": {
  "page": 34,
  "why": "<p><b>(a)</b> Uniform density means enclosed charge is proportional to enclosed volume. Differentiating with respect to the shell radius gives</p><span class=\"fl-display\">Q_r=Q\\frac{r^3}{a^3},\\qquad dQ_r=\\frac{3Qr^2}{a^3}\\,dr.</span><p><b>(b)</b> Build the sphere from the center outward. At the next shell the existing sphere has potential <span class=\"fl-inline\">kQ_r/r</span>, with <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span>. Each new charge interacts only with what was placed earlier.</p><span class=\"fl-display\">U=\\int_0^a\\frac{kQ_r}{r}\\,dQ_r=\\frac{3kQ^2}{a^6}\\int_0^a r^4\\,dr.</span><p><b>(c)</b> Integrating <span class=\"fl-inline\">r^4</span> from zero to <span class=\"fl-inline\">a</span> gives <span class=\"fl-inline\">a^5/5</span>. One power of the radius remains in the denominator.</p><span class=\"fl-display\">U=\\frac{3kQ^2}{a^6}\\frac{a^5}{5}=\\frac{3kQ^2}{5a}.</span><p>Spreading the same charge over twice the radius halves the energy.</p><p><b>(d)</b> A conducting shell at the same radius has final potential <span class=\"fl-inline\">kQ/a</span> and energy <span class=\"fl-inline\">kQ^2/(2a)</span>. The solid sphere’s energy is larger by a factor <span class=\"fl-inline\">6/5</span>. Only the solid sphere stores field energy inside the radius.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Volume fraction, enclosed charge and differentiated shell charge.</li><li><b>(b)</b> Previous potential, incremental work and fourth-power integrand.</li><li><b>(c)</b> Evaluated integral, coefficient <span class=\"fl-inline\">3/5</span> and inverse radius.</li><li><b>(d)</b> Shell coefficient, ratio <span class=\"fl-inline\">6/5</span> and interior field explanation.</li></ul><p><b>Check your reasoning.</b> Each shell sees the charge already in place. Using the final potential at every stage counts too much work.</p><p><b>Alternative approach.</b> Integrate <span class=\"fl-inline\">\\epsilon_0 E^2/2</span> separately inside and outside. The exterior contributes <span class=\"fl-inline\">kQ^2/(2a)</span> for either distribution. Inside the solid sphere <span class=\"fl-inline\">E=k|Q|r/a^3</span> gives an additional <span class=\"fl-inline\">kQ^2/(10a)</span>, reproducing the assembly result.</p>"
 },
 "FRQ-04": {
  "page": 35,
  "why": "<p><b>(a)</b> At intermediate charge <span class=\"fl-inline\">q</span> the potential difference is <span class=\"fl-inline\">q/C</span>. A small transfer <span class=\"fl-inline\">dq</span> raises the stored energy by <span class=\"fl-inline\">(q/C)\\,dq</span>. Add the increments from the uncharged state.</p><span class=\"fl-display\">U=\\int_0^Q\\frac{q}{C}\\,dq=\\frac{Q^2}{2C}.</span><p><b>(b)</b> Substituting <span class=\"fl-inline\">Q=CV</span> once gives <span class=\"fl-inline\">U=QV/2</span>. Substituting again gives <span class=\"fl-inline\">U=CV^2/2</span>. The average voltage paid during charging is half the final voltage.</p><p><b>(c)</b> Convert the capacitance to <span class=\"fl-inline\">2.0\\times10^{-6}\\,\\mathrm F</span> and use the voltage form. The energy is</p><span class=\"fl-display\">U=\\tfrac12(2.0\\times10^{-6})(12)^2\\,\\mathrm J=144\\,\\mu\\mathrm J.</span><p>Since <span class=\"fl-inline\">\\mathrm F\\,\\mathrm V^2=\\mathrm C\\,\\mathrm V</span>, the result is in joules.</p><p><b>(d)</b> The derivation assumes fixed linear capacitance and reversible incremental charging. A real charging circuit may also dissipate energy. That extra cost is absent from the final stored energy.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Intermediate voltage, work increment and integration limits.</li><li><b>(b)</b> Use of <span class=\"fl-inline\">Q=CV</span>, mixed form and voltage form.</li><li><b>(c)</b> Stated inputs, substitution in SI and joule result.</li><li><b>(d)</b> Linearity, fixed geometry and separation of stored energy from losses.</li></ul><p><b>Check your reasoning.</b> The final charge is <span class=\"fl-inline\">24\\,\\mu\\mathrm C</span>. If the voltage were doubled at fixed capacitance, the stored energy would increase fourfold.</p><p><b>Alternative approach.</b> Plot voltage against charge. The area under the straight line from the origin to <span class=\"fl-inline\">(24\\,\\mu\\mathrm C,12\\,\\mathrm V)</span> is the area of a triangle, <span class=\"fl-inline\">144\\,\\mu\\mathrm J</span>. A constant-voltage source connected through a resistor would supply the full rectangular area, with half dissipated.</p>"
 },
 "FRQ-05": {
  "page": 36,
  "why": "<p><b>(a)</b> For broad plates of area <span class=\"fl-inline\">A</span> and spacing <span class=\"fl-inline\">d</span> in vacuum the field between them is nearly uniform. Thus <span class=\"fl-inline\">V=Qd/(\\epsilon_0 A)</span>, so</p><span class=\"fl-display\">C=\\frac{\\epsilon_0 A}{d},\\qquad U=\\frac{Q^2d}{2\\epsilon_0 A}.</span><p><b>(b)</b> The plates are isolated, so an increase in field energy must come from work done against the field. Taking increasing separation as positive gives</p><span class=\"fl-display\">F_d=-\\left(\\frac{\\partial U}{\\partial d}\\right)_Q=-\\frac{Q^2}{2\\epsilon_0 A}.</span><p>The negative sign means attraction. The magnitude is constant while the field stays uniform.</p><p><b>(c)</b> Write <span class=\"fl-inline\">\\sigma=Q/A</span> and <span class=\"fl-inline\">E=\\sigma/\\epsilon_0</span> in magnitude. The attractive pressure is <span class=\"fl-inline\">|F_d|/A=\\sigma^2/(2\\epsilon_0)=\\epsilon_0 E^2/2</span>.</p><p><b>(d)</b> Charge crowds near real edges and field extends beyond the geometric gap. Keep the gap small relative to both plate dimensions or use the measured <span class=\"fl-inline\">C(d)</span> to include fringing.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Capacitance, fixed charge and energy versus gap.</li><li><b>(b)</b> Negative derivative, magnitude and attractive direction.</li><li><b>(c)</b> Surface density, field relation and pressure.</li><li><b>(d)</b> Fringing, nonuniform charge and small-gap criterion.</li></ul><p><b>Check your reasoning.</b> At fixed charge the ideal plate field is independent of spacing even though the potential difference changes.</p><p><b>Alternative approach.</b> The opposite sheet produces a field of magnitude <span class=\"fl-inline\">\\sigma/(2\\epsilon_0)</span> at a plate. Multiplying by <span class=\"fl-inline\">Q</span> gives <span class=\"fl-inline\">Q^2/(2\\epsilon_0 A)</span> directly. Its direction is toward the other plate for either sign of the charge.</p>"
 },
 "FRQ-06": {
  "page": 37,
  "why": "<p><b>(a)</b> At fixed <span class=\"fl-inline\">V</span>, changing the capacitance by <span class=\"fl-inline\">dC</span> changes the stored field energy by <span class=\"fl-inline\">dU=V^2\\,dC/2</span>.</p><p><b>(b)</b> Since <span class=\"fl-inline\">Q=CV</span>, the source transfers <span class=\"fl-inline\">dQ=V\\,dC</span> and supplies <span class=\"fl-inline\">V\\,dQ=V^2\\,dC</span>. For increasing capacitance it supplies twice the increase of field energy.</p><p><b>(c)</b> The difference is work delivered to the moving plate. In terms of a mechanical coordinate <span class=\"fl-inline\">x</span>,</p><span class=\"fl-display\">\\begin{aligned}dW_{\\rm mech}&amp;=V\\,dQ-dU=\\tfrac12V^2\\,dC,\\\\F_x&amp;=\\tfrac12 V^2\\frac{dC}{dx}.\\end{aligned}</span><p>Taking <span class=\"fl-inline\">x</span> to be a gap gives <span class=\"fl-inline\">dC/dx&lt;0</span> and hence attraction. The external holding force does opposite work.</p><p><b>(d)</b> The apparent paradox comes from differentiating only the field energy at fixed voltage. The source loses energy as the plates come together, leaving enough for both the mechanical work and the larger field energy.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Fixed voltage, stored-energy expression and differential change.</li><li><b>(b)</b> Transferred charge, work per charge and total source work.</li><li><b>(c)</b> Energy balance, capacitance derivative and attractive direction.</li><li><b>(d)</b> Open system, omitted source and corrected force sign.</li></ul><p><b>Check your reasoning.</b> The source supplies twice the gain in field energy when capacitance increases.</p><p><b>Alternative approach.</b> Include the source through the fixed-voltage potential <span class=\"fl-inline\">U-VQ=-CV^2/2</span>. The force <span class=\"fl-inline\">-\\partial_x(U-VQ)</span> at fixed <span class=\"fl-inline\">V</span> is <span class=\"fl-inline\">V^2 C'(x)/2</span>. For <span class=\"fl-inline\">C=\\epsilon_0 A/x</span> the derivative is negative, confirming attraction.</p>"
 },
 "FRQ-07": {
  "page": 37,
  "why": "<p><b>(a)</b> A thin surface layer’s own fields have opposite signs on its two sides. Averaging cancels this self-field, leaving the field due to the rest of the charges. For a conductor the inside field is zero and the outside normal component is <span class=\"fl-inline\">\\sigma/\\epsilon_0</span>. The outward pressure is therefore</p><span class=\"fl-display\">p=\\sigma\\frac{E_{\\rm out}+0}{2}=\\frac{\\sigma^2}{2\\epsilon_0}.</span><p><b>(b)</b> For isolated parallel plates a displacement <span class=\"fl-inline\">dx</span> increases the field volume by <span class=\"fl-inline\">A\\,dx</span> at unchanged field. Equating the required work <span class=\"fl-inline\">pA\\,dx</span> to <span class=\"fl-inline\">u_E A\\,dx</span> gives <span class=\"fl-inline\">p=u_E=\\epsilon_0 E^2/2</span>.</p><p><b>(c)</b> The given field is <span class=\"fl-inline\">E=10^5\\,\\mathrm{V/m}</span>. The pressure is <span class=\"fl-inline\">0.5(8.85\\times10^{-12})(10^5)^2\\simeq0.044\\,\\mathrm{Pa}</span>. The units agree because a joule per cubic meter is a newton per square meter.</p><p><b>(d)</b> This local result assumes a conductor in electrostatic equilibrium with vacuum outside. In material media or with dynamical fields, include the appropriate additional stresses.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Field jump, removal of self-field and outward pressure.</li><li><b>(b)</b> Swept volume, energy change and agreement with pressure.</li><li><b>(c)</b> Chosen field, squared magnitude and result in pascals.</li><li><b>(d)</b> Electrostatic assumption, vacuum condition and example needing extra stresses.</li></ul><p><b>Check your reasoning.</b> Using the full external surface field for the layer’s force includes the layer’s own field.</p><p><b>Alternative approach.</b> Reverse both <span class=\"fl-inline\">\\sigma</span> and the exterior normal field. Their product stays unchanged, so a negatively charged surface also feels outward pressure. A surface patch of <span class=\"fl-inline\">1.0\\,\\mathrm{cm^2}</span> in the stated uniform field feels about <span class=\"fl-inline\">4.4\\,\\mu\\mathrm N</span>.</p>"
 },
 "FRQ-08": {
  "page": 38,
  "why": "<p><b>(a)</b> Six nearest neighbors at distance <span class=\"fl-inline\">a</span> have the opposite sign, and twelve next-nearest neighbors at distance <span class=\"fl-inline\">\\sqrt2 a</span> have the same sign. Their contributions to the central ion's charge times the potential of the others start as</p><span class=\"fl-display\">q_0\\phi_{\\rm others}=\\frac{kq^2}a\\left(-6+\\frac{12}{\\sqrt2}+\\cdots\\right).</span><p>The changing partial sums show why stopping after one or two shells is unreliable.</p><p><b>(b)</b> Let <span class=\"fl-inline\">a</span> be the nearest-neighbor spacing and write each charge as <span class=\"fl-inline\">s_jq</span> with <span class=\"fl-inline\">s_j=\\pm1</span>. For an equivalent pair of sublattices define the positive Madelung constant using a neutral summation prescription.</p><span class=\"fl-display\">\\alpha=-\\sum_{j\\ne0}s_0s_j\\,\\frac{a}{r_{0j}}.</span><p><b>(c)</b> The energy per ion is half its charge times the potential of the others. A neutral pair contains two equivalent ion contributions. Thus</p><span class=\"fl-display\">U_{\\rm pair}=-\\frac{\\alpha ke^2}{a}</span><span class=\"fl-display\">=-\\frac{1.75(1.44)}{0.28}\\,\\mathrm{eV}=-9.0\\,\\mathrm{eV}.</span><p>The negative value gives binding relative to isolated ions in this Coulomb model.</p><p><b>(d)</b> Polarization, vibrations and short-range repulsion can change the total. As an example, add <span class=\"fl-inline\">B/a^{10}</span> to <span class=\"fl-inline\">-A/a</span> with <span class=\"fl-inline\">A=\\alpha kq^2</span>. Setting the derivative of the total to zero gives</p><span class=\"fl-display\">\\frac{A}{a^2}=\\frac{10B}{a^{11}},\\qquad</span><span class=\"fl-display\">\\frac{B}{a^{10}}=\\frac{A}{10a}.</span><p>At the equilibrium spacing the positive correction is one tenth of the Coulomb magnitude in this model.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Nearest-neighbor sign, next-shell sign and distance weighting.</li><li><b>(b)</b> Factored energy scale, dimensionless sum and summation convention.</li><li><b>(c)</b> Pair convention, substitution and signed energy with units.</li><li><b>(d)</b> Missing interaction, direction of correction and estimate or mechanism.</li></ul><p><b>Check your reasoning.</b> Energy per ion is half the energy per neutral pair for the symmetric singly charged lattice.</p><p><b>Alternative approach.</b> Sum the work for a neutral collection of ions and divide by the number of pairs. Both sublattices give the same <span class=\"fl-inline\">q_i\\phi_i</span> product. The factor <span class=\"fl-inline\">1/2</span> in the full energy exactly cancels the two ions per pair.</p>"
 },
 "FRQ-09": {
  "page": 39,
  "why": "<p><b>(a)</b> For <span class=\"fl-inline\">A,B&gt;0</span> and <span class=\"fl-inline\">n&gt;1</span>, the term <span class=\"fl-inline\">-A/a</span> dominates at large separation, while <span class=\"fl-inline\">B/a^n</span> dominates as <span class=\"fl-inline\">a</span> tends to zero. This produces a well between attraction at large distances and resistance to compression at small ones.</p><p><b>(b)</b> Vanishing force means <span class=\"fl-inline\">U'(a_0)=A/a_0^2-nB/a_0^{n+1}=0</span>. Therefore</p><span class=\"fl-display\">a_0=\\left(\\frac{nB}{A}\\right)^{1/(n-1)}.</span><p><b>(c)</b> Differentiating again and using <span class=\"fl-inline\">nB=Aa_0^{n-1}</span> gives <span class=\"fl-inline\">U''(a_0)=(n-1)A/a_0^3&gt;0</span>. If the volume per pair is <span class=\"fl-inline\">\\mathcal V=ca^3</span>, the bulk modulus at equilibrium is</p><span class=\"fl-display\">K=\\mathcal V\\frac{d^2U}{d\\mathcal V^2}=\\frac{U''(a_0)}{9ca_0}.</span><p>At fixed geometry greater curvature means greater stiffness and smaller compressibility <span class=\"fl-inline\">1/K</span>.</p><p><b>(d)</b> The power law approximates the effects of overlapping electron clouds over a limited spacing range. Neither the exponent nor the two-term form is universal.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Positive parameters, long-range attraction and short-range repulsion.</li><li><b>(b)</b> Derivative, zero-force condition and solved spacing.</li><li><b>(c)</b> Positive curvature, conversion to volume stiffness and inverse compressibility relation.</li><li><b>(d)</b> Microscopic origin, restricted range and model dependence.</li></ul><p><b>Check your reasoning.</b> A zero first derivative alone does not distinguish a minimum from a maximum.</p><p><b>Alternative approach.</b> Set the pressure <span class=\"fl-inline\">p=-dU/d\\mathcal V=-U'(a)/(3ca^2)</span> to zero. At that point the term proportional to <span class=\"fl-inline\">U'(a)</span> drops out when computing <span class=\"fl-inline\">-\\mathcal V\\,dp/d\\mathcal V</span>, leaving <span class=\"fl-inline\">U''(a_0)/(9ca_0)</span>.</p>"
 },
 "FRQ-10": {
  "page": 40,
  "why": "<p><b>(a)</b> Compare two nuclei with the same mass number <span class=\"fl-inline\">A</span> and interchanged proton and neutron counts. Matching states with the same spin and parity helps isolate the change in electrical repulsion because the strong interaction is approximately charge symmetric.</p><p><b>(b)</b> Let <span class=\"fl-inline\">\\Delta</span> mean the proton-richer member minus the other and let <span class=\"fl-inline\">\\Delta Z&gt;0</span> be their difference in proton number. For nuclear masses, the residual after removing the change of constituent rest masses is approximately</p><span class=\"fl-display\">\\Delta U_C\\simeq[\\Delta M-\\Delta Z(m_p-m_n)]c^2.</span><p>For neutral atomic masses include <span class=\"fl-inline\">m_e</span> with <span class=\"fl-inline\">m_p</span> and allow for electronic binding if the accuracy requires it.</p><p><b>(c)</b> Assume a common radius <span class=\"fl-inline\">R</span> and uniform proton density with self-pairs excluded. For <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span> the model gives <span class=\"fl-inline\">U_C=3ke^2 Z(Z-1)/(5R)</span>. Subtracting and solving gives</p><span class=\"fl-display\">R\\simeq\\frac{3ke^2\\,\\Delta[Z(Z-1)]}{5\\,\\Delta U_C}.</span><p><b>(d)</b> A mismatch of levels, deformation, shell structure, different charge profiles or a small violation of strong-force charge symmetry all shift the radius inferred from this simple model.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Exchanged proton counts, matched states and approximate strong symmetry.</li><li><b>(b)</b> Mass convention, rest-mass subtraction and Coulomb residual.</li><li><b>(c)</b> Uniform radius assumption, distinct-pair difference and solved radius.</li><li><b>(d)</b> State matching, charge structure and strong-interaction corrections.</li></ul><p><b>Check your reasoning.</b> Atomic and nuclear mass tables differ in their electron contributions.</p><p><b>Alternative approach.</b> For neighboring proton numbers <span class=\"fl-inline\">Z</span> and <span class=\"fl-inline\">Z+1</span>, the pair factor changes by <span class=\"fl-inline\">(Z+1)Z-Z(Z-1)=2Z</span>. Insert this simplification in the difference of the two model energies. Reversing both subtractions must give the same positive radius.</p>"
 },
 "FRQ-11": {
  "page": 41,
  "why": "<p><b>(a)</b> A sum over all proton labels has <span class=\"fl-inline\">Z^2</span> ordered entries. Remove the <span class=\"fl-inline\">Z</span> diagonal entries, since a proton is not its own partner. Halve the remaining <span class=\"fl-inline\">Z(Z-1)</span> to get the number of unordered pairs. The continuum coefficient already includes the halving, so only the square is replaced.</p><p><b>(b)</b> The corrected estimate divided by the continuum value is <span class=\"fl-inline\">(Z-1)/Z</span>. For example, at <span class=\"fl-inline\">Z=8</span> the ratio is <span class=\"fl-inline\">7/8=0.875</span>. At <span class=\"fl-inline\">Z=1</span> there is no proton pair and the corrected estimate vanishes.</p><p><b>(c)</b> With a uniform sphere of radius <span class=\"fl-inline\">R=r_0 A^{1/3}</span> and <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span> the estimate is</p><span class=\"fl-display\">U_C\\simeq\\frac{3ke^2}{5r_0}\\frac{Z(Z-1)}{A^{1/3}}.</span><p><b>(d)</b> At nearly fixed proton fraction, <span class=\"fl-inline\">Z</span> grows roughly like <span class=\"fl-inline\">A</span>. For large <span class=\"fl-inline\">A</span> the Coulomb cost then scales as <span class=\"fl-inline\">A^{5/3}</span>, or <span class=\"fl-inline\">A^{2/3}</span> per nucleon. Repulsion becomes increasingly important relative to short-range nuclear binding.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Ordered count, removed diagonal and factor of two convention.</li><li><b>(b)</b> Ratio, numerical illustration and limiting check.</li><li><b>(c)</b> Radius substitution, finite proton count and Coulomb units.</li><li><b>(d)</b> Proton fraction assumption, mass-number scaling and stability consequence.</li></ul><p><b>Check your reasoning.</b> At <span class=\"fl-inline\">Z=1</span> any mutual proton energy must vanish.</p><p><b>Alternative approach.</b> Add the protons one at a time. The successive numbers of new pairs are <span class=\"fl-inline\">0,1,2,\\ldots,Z-1</span>, which add to <span class=\"fl-inline\">Z(Z-1)/2</span>. Eight protons give 28 distinct pairs and 56 ordered pairs, compared with 64 entries before removing the diagonal.</p>"
 },
 "FRQ-12": {
  "page": 41,
  "why": "<p><b>(a)</b> For a smooth static charge density in vacuum, Poisson’s equation gives <span class=\"fl-inline\">\\rho=-\\epsilon_0\\nabla^2\\phi</span>. Inserting this in the assembly energy over a volume <span class=\"fl-inline\">\\Omega</span> gives</p><span class=\"fl-display\">U=-\\frac{\\epsilon_0}{2}\\int_\\Omega\\phi\\nabla^2\\phi\\,dV.</span><p><b>(b)</b> The product rule gives <span class=\"fl-inline\">\\nabla\\cdot(\\phi\\nabla\\phi)=|\\nabla\\phi|^2+\\phi\\nabla^2\\phi</span>. Apply the divergence theorem with the outward normal to obtain</p><span class=\"fl-display\">\\frac{2U}{\\epsilon_0}=\\int_\\Omega|\\nabla\\phi|^2\\,dV-\\oint_{\\partial\\Omega}\\phi\\,\\nabla\\phi\\cdot d\\mathbf A.</span><p><b>(c)</b> For localized sources choose zero potential at infinity. On a distant sphere <span class=\"fl-inline\">\\phi</span> is at most of order <span class=\"fl-inline\">1/R</span> and the gradient at most of order <span class=\"fl-inline\">1/R^2</span>. The area contributes <span class=\"fl-inline\">R^2</span>, leaving a surface term of order <span class=\"fl-inline\">1/R</span> or smaller.</p><p><b>(d)</b> Let the boundary go to infinity. Since <span class=\"fl-inline\">\\mathbf E=-\\nabla\\phi</span>, the remaining integral gives <span class=\"fl-inline\">U=\\int u_E\\,dV</span> with <span class=\"fl-inline\">u_E=\\epsilon_0|\\mathbf E|^2/2</span>. The positive density includes energy in regions containing no charges.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Charge integral, Poisson sign and substituted expression.</li><li><b>(b)</b> Product rule, outward orientation and surface integral.</li><li><b>(c)</b> Potential falloff, field falloff and area scaling.</li><li><b>(d)</b> Gradient-field relation, positive density and all-space integral.</li></ul><p><b>Check your reasoning.</b> Take the outer limit after evaluating the surface term. An inner singularity may need a separate boundary.</p><p><b>Alternative approach.</b> Begin with <span class=\"fl-inline\">\\nabla\\cdot(\\phi\\mathbf E)=\\phi\\rho/\\epsilon_0-E^2</span> and integrate over the volume. This route puts the field term and outward flux term on the same side and gives the same all-space limit.</p>"
 },
 "FRQ-13": {
  "page": 42,
  "why": "<p><b>(a)</b> Between large parallel plates of area <span class=\"fl-inline\">A</span> separated by a narrow vacuum gap <span class=\"fl-inline\">d</span>, the potential drops by <span class=\"fl-inline\">V</span> nearly uniformly. The field magnitude is <span class=\"fl-inline\">V/d</span> and the volume occupied by that field is approximately <span class=\"fl-inline\">Ad</span>.</p><p><b>(b)</b> The constant density can be taken outside the volume integral, leaving</p><span class=\"fl-display\">U=\\frac{\\epsilon_0}{2}\\left(\\frac Vd\\right)^2 Ad=\\frac{\\epsilon_0 AV^2}{2d}.</span><p><b>(c)</b> Gauss’s law gives <span class=\"fl-inline\">Q=\\epsilon_0 AV/d</span>, so the factor <span class=\"fl-inline\">\\epsilon_0 A/d</span> is the capacitance <span class=\"fl-inline\">C</span>. Thus the local calculation gives the same <span class=\"fl-inline\">CV^2/2</span> as the charging calculation.</p><p><b>(d)</b> For finite plates, some energy lies outside the gap and the field near the edges is nonuniform. Integrate over all space or use the measured capacitance. Adding a separate fringe correction to an energy computed from measured <span class=\"fl-inline\">C</span> would count it twice.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Voltage gradient, uniform-field assumption and gap volume.</li><li><b>(b)</b> Density, integration and dependence on spacing.</li><li><b>(c)</b> Charge relation, capacitance and matching energy.</li><li><b>(d)</b> Exterior field, edge variation and use of measured capacitance.</li></ul><p><b>Check your reasoning.</b> Measured capacitance already accounts for fringing under the measurement conditions.</p><p><b>Alternative approach.</b> Substitute <span class=\"fl-inline\">E=Q/(\\epsilon_0 A)</span> in the volume integral. The result is <span class=\"fl-inline\">Q^2d/(2\\epsilon_0 A)=Q^2/(2C)</span>, which also checks the dependence on the gap at fixed charge.</p>"
 },
 "FRQ-14": {
  "page": 43,
  "why": "<p><b>(a)</b> Define <span class=\"fl-inline\">U_\\rho</span> as the integral of <span class=\"fl-inline\">\\rho\\phi/2</span> over a finite region <span class=\"fl-inline\">\\Omega</span>. With <span class=\"fl-inline\">d\\mathbf A</span> directed outward, integration by parts gives</p><span class=\"fl-display\">U_\\rho=\\frac{\\epsilon_0}{2}\\left[\\int_\\Omega E^2\\,dV+\\oint_{\\partial\\Omega}\\phi\\,\\mathbf E\\cdot d\\mathbf A\\right].</span><p><b>(b)</b> The surface term is positive in this form because <span class=\"fl-inline\">\\mathbf E=-\\nabla\\phi</span>. Written in terms of <span class=\"fl-inline\">\\nabla\\phi</span> it has a minus sign. Choosing an inward area vector would reverse the sign in front of the integral.</p><p><b>(c)</b> Take a spherical box of radius <span class=\"fl-inline\">R</span> surrounding a smaller smooth spherical charge <span class=\"fl-inline\">Q</span>. With zero potential at infinity the surface term equals <span class=\"fl-inline\">\\tfrac12\\phi(R)Q=Q^2/(8\\pi\\epsilon_0R)</span>. This is exactly the energy of the exterior field missing from the volume integral.</p><p><b>(d)</b> Compute all three integrals for two box radii using the same potential reference. The sum on the right should match <span class=\"fl-inline\">U_\\rho</span> at each radius. Doubling <span class=\"fl-inline\">R</span> should halve the missing exterior contribution, while refining the grid should reduce the residual numerical error.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Finite region, field volume term and surface term.</li><li><b>(b)</b> Normal direction, electric-field convention and consistent sign.</li><li><b>(c)</b> Example boundary, nonzero flux contribution and physical interpretation.</li><li><b>(d)</b> Independent integrals, domain scaling and convergence check.</li></ul><p><b>Check your reasoning.</b> A finite spherical box can enclose all the charge while enclosing only part of its field energy.</p><p><b>Alternative approach.</b> A uniform charged ball of radius <span class=\"fl-inline\">a</span> gives a convenient test with known total energy <span class=\"fl-inline\">3kQ^2/(5a)</span>. A box with spherical boundary <span class=\"fl-inline\">R=2a</span> omits <span class=\"fl-inline\">kQ^2/(4a)</span> of field energy. At <span class=\"fl-inline\">R=4a</span> only <span class=\"fl-inline\">kQ^2/(8a)</span> remains outside.</p>"
 },
 "FRQ-15": {
  "page": 44,
  "why": "<p><b>(a)</b> A global balance for an isolated system says the total energy stays constant. A local law must also explain every change inside an arbitrary smaller region. The decrease of field energy there equals energy flowing outward plus work done on matter inside.</p><p>With an outward area vector, the time-dependent electromagnetic balance takes the form</p><span class=\"fl-display\">\\frac{dU_{\\rm em}}{dt}=-\\oint\\mathbf S\\cdot d\\mathbf A</span><span class=\"fl-display\">\\quad-\\int\\mathbf J\\cdot\\mathbf E\\,dV.</span><p>Positive work on matter reduces the field energy if no energy flows in.</p><p><b>(b)</b> Assigning density <span class=\"fl-inline\">\\epsilon_0 E^2/2</span> to a static vacuum field accounts for energy even between separated conductors. In a dynamical theory, a pulse can pass through an empty region, increasing and then decreasing its stored energy as the pulse crosses the boundaries.</p><p><b>(c)</b> Energy contributes to gravity. The location of the energy therefore matters, even where the local charge density vanishes. A relativistic treatment also includes momentum flow and stresses, so the electrostatic density alone cannot determine the full gravitational field.</p><p><b>(d)</b> Electrostatics gives the stored electric part. To compute how energy moves one needs the magnetic field and time-dependent Maxwell equations. In vacuum the resulting electromagnetic energy flux is <span class=\"fl-inline\">\\mathbf S=\\mathbf E\\times\\mathbf B/\\mu_0</span>.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Global total, regional change and work and boundary transport.</li><li><b>(b)</b> Charge-free example, local storage and propagation.</li><li><b>(c)</b> Energy contribution, spatial distribution and gravitational limitations.</li><li><b>(d)</b> Static result, missing dynamics and need for magnetic fields.</li></ul><p><b>Check your reasoning.</b> An unchanged global total places no requirement that the energy in each small region remain constant.</p><p><b>Alternative approach.</b> Divide the volume into two adjoining parts. The internal surface has opposite outward normals for the two parts. Its flux cancels when their balances are added, even if one part is gaining energy from the other.</p>"
 },
 "FRQ-16": {
  "page": 45,
  "why": "<p><b>(a)</b> For <span class=\"fl-inline\">E=|q|/(4\\pi\\epsilon_0 r^2)</span> the field energy per volume is <span class=\"fl-inline\">u_E=\\epsilon_0 E^2/2=q^2/(32\\pi^2\\epsilon_0r^4)</span>.</p><p><b>(b)</b> Integrate over spherical shells, keeping both an inner cutoff <span class=\"fl-inline\">r_c</span> and a finite outer radius <span class=\"fl-inline\">R</span> so the two limiting operations remain visible.</p><span class=\"fl-display\">\\begin{aligned}U&amp;=\\int_{r_c}^R u_E\\,4\\pi r^2\\,dr\\\\&amp;=\\frac{q^2}{8\\pi\\epsilon_0}\\left(\\frac1{r_c}-\\frac1R\\right).\\end{aligned}</span><p><b>(c)</b> Taking <span class=\"fl-inline\">R</span> to infinity removes the second term. Taking <span class=\"fl-inline\">r_c</span> to zero makes the first term unbounded. The singularity is entirely at short distance.</p><p><b>(d)</b> A uniform thin shell of radius <span class=\"fl-inline\">a</span> has the same exterior field and zero interior field by spherical symmetry and Gauss’s law. Its energy is exactly <span class=\"fl-inline\">q^2/(8\\pi\\epsilon_0a)</span>, finite for every positive <span class=\"fl-inline\">a</span>.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Coulomb field, squared dependence and density coefficient.</li><li><b>(b)</b> Shell area, two integration limits and evaluated energy.</li><li><b>(c)</b> Large-radius limit, small-radius limit and divergent endpoint.</li><li><b>(d)</b> Exterior matching, zero interior field and finite shell energy.</li></ul><p><b>Check your reasoning.</b> The radial integration needs the shell area. Integrating density over radius alone gives the wrong power and units.</p><p><b>Alternative approach.</b> Charge a conducting sphere of radius <span class=\"fl-inline\">a</span> slowly from zero to <span class=\"fl-inline\">q</span>. The potential when the charge is <span class=\"fl-inline\">q'</span> is <span class=\"fl-inline\">q'/(4\\pi\\epsilon_0a)</span>. Integrating this potential over <span class=\"fl-inline\">dq'</span> gives the same energy as cutting off the point field at <span class=\"fl-inline\">a</span>.</p>"
 },
 "FRQ-17": {
  "page": 45,
  "why": "<p><b>(a)</b> For charge <span class=\"fl-inline\">Q</span> and common radius <span class=\"fl-inline\">a</span>, write <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span>. A thin spherical shell stores <span class=\"fl-inline\">kQ^2/(2a)</span> and a uniformly charged solid sphere stores <span class=\"fl-inline\">3kQ^2/(5a)</span>.</p><p><b>(b)</b> The exterior fields agree, so subtract the shell energy to isolate the interior. In the solid sphere <span class=\"fl-inline\">E=kQr/a^3</span>. Integrating from the center gives</p><span class=\"fl-display\">U_{\\rm in}=\\frac{\\epsilon_0}{2}\\int_0^a E^2\\,4\\pi r^2\\,dr=\\frac{kQ^2}{10a}.</span><p>This extra tenth explains why the coefficient rises from <span class=\"fl-inline\">1/2</span> to <span class=\"fl-inline\">3/5</span>.</p><p><b>(c)</b> At fixed charge both energies grow as <span class=\"fl-inline\">1/a</span>. Shrinking either profile to a point therefore restores the divergence.</p><p><b>(d)</b> A finite model exhibits which part of the integral is sensitive to small distances. It also shows that a radius inferred from a given energy depends on the assumed profile. A separate measurement would be needed to establish microscopic structure.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Common scale, shell coefficient and solid coefficient.</li><li><b>(b)</b> Exterior agreement, interior field and positive difference.</li><li><b>(c)</b> Fixed charge, inverse radius and divergent limit.</li><li><b>(d)</b> Finite calculation, profile dependence and limits of inference.</li></ul><p><b>Check your reasoning.</b> The radius inferred by fitting one energy is sensitive to the assumed distribution.</p><p><b>Alternative approach.</b> Build the ball in concentric layers. The inner charge is <span class=\"fl-inline\">q(r)=Q(r/a)^3</span>. The incremental work <span class=\"fl-inline\">kq(r)\\,dq/r</span> integrates to <span class=\"fl-inline\">3kQ^2/(5a)</span>, including each interaction with an earlier layer just once.</p>"
 },
 "FRQ-18": {
  "page": 46,
  "why": "<p><b>(a)</b> Mount one plate on a calibrated force sensor and measure gap <span class=\"fl-inline\">x</span> and capacitance <span class=\"fl-inline\">C(x)</span> during slow displacements. Take increasing gap as positive. An uncharged run gives the mechanical background to subtract.</p><p><b>(b)</b> First charge and isolate the plates, verifying negligible leakage. Then repeat with regulated voltage. The two energy balances predict</p><span class=\"fl-display\">\\begin{aligned}F_Q&amp;=\\frac{Q^2}{2C^2}\\frac{dC}{dx},\\\\F_V&amp;=\\frac{V^2}{2}\\frac{dC}{dx}.\\end{aligned}</span><p>Both forces are attractive because capacitance decreases as the gap increases. For ideal parallel plates the first is constant along its run and the second scales as <span class=\"fl-inline\">1/x^2</span>.</p><p><b>(c)</b> Record terminal current into the capacitor. Compare source work <span class=\"fl-inline\">\\int VI\\,dt</span> with the sum of the change in <span class=\"fl-inline\">CV^2/2</span> and the measured work <span class=\"fl-inline\">\\int F\\,dx</span> delivered by the field. For the isolated run the source term should vanish.</p><p><b>(d)</b> Measure fringe and stray capacitance, check alignment and meter loading, repeat at different speeds and reverse the displacement to expose friction or hysteresis. Leakage can turn an intended fixed-charge run into a different experiment.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Apparatus, calibrated coordinate and force baseline.</li><li><b>(b)</b> Isolated run, regulated run and force predictions.</li><li><b>(c)</b> Current polarity, integrated source work and energy balance.</li><li><b>(d)</b> Geometry control, leakage control and reversibility check.</li></ul><p><b>Check your reasoning.</b> The forces agree at matching instantaneous charge and voltage but follow different paths as the gap changes.</p><p><b>Alternative approach.</b> At a common starting gap match <span class=\"fl-inline\">Q=C_0V_0</span> for the two runs. Doubling the gap halves the ideal capacitance. The isolated force stays the same, while the regulated force drops to one quarter. Comparing ratios reduces sensitivity to force calibration.</p>"
 },
 "FRQ-19": {
  "page": 47,
  "why": "<p><b>(a)</b> Both problems sum contributions of size <span class=\"fl-inline\">ke^2/r</span> with <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span>. For a singly charged ionic lattice at spacing <span class=\"fl-inline\">a</span> and a uniform nucleus of radius <span class=\"fl-inline\">R</span>, the corresponding estimates are</p><span class=\"fl-display\">U_{\\rm pair}=-\\alpha\\frac{ke^2}{a},\\qquad U_C\\simeq\\frac35\\frac{ke^2 Z(Z-1)}{R}.</span><p><b>(b)</b> In the lattice, nearby opposite charges lower the energy and short-range repulsion prevents collapse. In the nucleus the charged pairs are all proton pairs and raise the energy. The strong interaction supplies the binding.</p><p><b>(c)</b> Use diffraction spacings and dissociation energies to test the lattice sum, then compressibility to test its curvature. Compare shifts of corresponding mirror levels with independently measured nuclear radii to test the Coulomb term.</p><p><b>(d)</b> The common interaction law supplies the scale. The signs, pair counts, geometry and other forces must be chosen separately. Transferring the stabilizing term of the crystal directly to the nucleus would get the physics wrong.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Common scale, lattice factor and nuclear factor.</li><li><b>(b)</b> Opposite signs, crystal repulsion and nuclear binding.</li><li><b>(c)</b> Lattice observables, nuclear observables and independent model test.</li><li><b>(d)</b> Shared interaction, system-specific terms and consequence of confusing them.</li></ul><p><b>Check your reasoning.</b> The lattice energy refers to a neutral pair while the nuclear estimate refers to a whole nucleus.</p><p><b>Alternative approach.</b> Scale every separation by the same factor <span class=\"fl-inline\">\\lambda</span> while keeping charges and shapes fixed. Both Coulomb sums scale as <span class=\"fl-inline\">1/\\lambda</span>. Their slopes have opposite signs because the lattice sum is negative and the proton sum is positive.</p>"
 },
 "FRQ-20": {
  "page": 48,
  "why": "<p><b>(a)</b> For three separated charges the distances directly give the interaction energy from just three distinct terms,</p><span class=\"fl-display\">U_{\\rm int}=k\\left(\\frac{q_1q_2}{r_{12}}+\\frac{q_1q_3}{r_{13}}+\\frac{q_2q_3}{r_{23}}\\right).</span><p>Known capacitance gives <span class=\"fl-inline\">Q^2/(2C)</span> without reconstructing the surface distribution. Crystal periodicity permits a neutral lattice sum per ion pair. Only the last question asks where the energy lies, so integrate <span class=\"fl-inline\">\\epsilon_0 E^2/2</span> over the specified part of the gap.</p><p><b>(b)</b> In <span class=\"fl-inline\">\\sum_i q_i\\phi_{\\rm others}(\\mathbf r_i)</span>, the interaction of charges 1 and 2 occurs at both endpoints. Divide by two or sum only over <span class=\"fl-inline\">i&lt;j</span>. Similarly, the force on a thin conductor surface must exclude the layer’s own field.</p><p><b>(c)</b> When a battery holds <span class=\"fl-inline\">V</span> fixed, it supplies <span class=\"fl-inline\">V^2dC</span> while the field energy rises by <span class=\"fl-inline\">V^2dC/2</span>. Omitting the battery predicts the wrong direction for the mechanical work.</p><p><b>(d)</b> A point charge has <span class=\"fl-inline\">E^2\\propto r^{-4}</span>. Multiplying by spherical shell volume gives an energy proportional to <span class=\"fl-inline\">dr/r^2</span>, divergent at zero. A finite distribution or cutoff gives a model-dependent value. Finite pair interaction energies alone do not cure the self-energy divergence.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Four cases, efficient representations and reasons tied to observables.</li><li><b>(b)</b> Identified duplication, corrected factor and pair or force example.</li><li><b>(c)</b> Voltage constraint, battery contribution and mechanical consequence.</li><li><b>(d)</b> Divergent integrand, short-distance origin and model-dependent remedy.</li></ul><p><b>Check your reasoning.</b> Before differentiating an energy identify both the fixed variable and the sources able to exchange work.</p><p><b>Alternative approach.</b> In the conductor case use the potential appropriate to a prescribed voltage. Subtract the source work <span class=\"fl-inline\">VQ</span> from <span class=\"fl-inline\">Q^2/(2C)</span> and insert <span class=\"fl-inline\">Q=CV</span> to get <span class=\"fl-inline\">-CV^2/2</span>. The force <span class=\"fl-inline\">-d(U-VQ)/dx</span> then points toward increasing capacitance.</p>"
 }
});
